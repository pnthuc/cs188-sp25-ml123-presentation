<script setup lang="ts">
import { computed } from 'vue'
import LikelihoodSurface from './LikelihoodSurface.vue'
const props=withDefaults(defineProps<{kind:string,showTarget?:boolean,step?:number}>(),{step:0})
const x=[1,0], label=1, alpha=0.1
function forward(weights:number[][], c:number[], v:number[], b:number){
  const t=weights.map(([u,w],i)=>u*x[0]+w*x[1]+c[i])
  const h=t.map(value=>Math.max(0,value))
  const z=v[0]*h[0]+v[1]*h[1]+b
  const probability=1/(1+Math.exp(-z))
  const score=Math.log(label===1?probability:1-probability)
  return {weights,c,v,b,t,h,z,probability,score}
}
const old=forward([[1,-1],[0.5,1]],[0,0],[2,2],-3)
const dz=label-old.probability
const dt=old.t.map((value,i)=>dz*old.v[i]*Number(value>0))
// One simultaneous ascent step on this sample, always from the original state.
const updated=forward(
  old.weights.map((row,i)=>row.map((w,j)=>w+alpha*dt[i]*x[j])),
  old.c.map((bias,i)=>bias+alpha*dt[i]),
  old.v.map((w,i)=>w+alpha*dz*old.h[i]),
  old.b+alpha*dz,
)
// At click 14 only the inputs remain valid. Replay stages 2–6 on clicks 15–19.
const stage=computed(()=>props.step>=14?props.step-13:props.step)
const net=computed(()=>props.step>=14?updated:old)
const fmt=(value:number)=>String(+value.toFixed(4)).replace('.',',').replace('-','−')
const sigmoid=Array.from({length:201},(_,i)=>[48+i*2.4,305-260/(1+Math.exp(5-i/20))].join(',')).join(' ')
const points=[[0,0],[1,1],[1,0],[0,1]]
const nodes=computed(()=>[
  {x:50,y:92,name:'x₁',at:1,value:x[0]},
  {x:50,y:210,name:'x₂',at:1,value:x[1]},
  {x:290,y:92,name:'t₁',at:2,value:net.value.t[0],back:10},
  {x:290,y:210,name:'t₂',at:2,value:net.value.t[1],back:12},
  {x:458,y:92,name:'h₁',at:3,value:net.value.h[0],back:9},
  {x:458,y:210,name:'h₂',at:3,value:net.value.h[1],back:12},
  {x:645,y:151,name:'z',at:4,value:net.value.z,back:8},
  {x:800,y:151,name:'p',at:5,value:net.value.probability,back:7},
  {x:974,y:151,name:'ℓᵢ',at:6,value:net.value.score},
].slice(0,props.showTarget?9:8))
// Each connection is clipped to the perimeter of its two nodes.
const edges=[
  [0,2,2,11],[1,2,2,0],[0,3,2,12],[1,3,2,0],
  [2,4,3,10],[3,5,3,12],[4,6,4,9],[5,6,4,12],
  [6,7,5,8],[7,8,6,7]
]
function line(i:number,j:number){
  const a=nodes.value[i], b=nodes.value[j]
  const angle=Math.atan2(b.y-a.y,b.x-a.x)
  const length=Math.hypot(b.y-a.y,b.x-a.x)
  const start=i===8?54:39, end=j===8?54:39
  return {transform:'translate('+a.x+' '+a.y+') rotate('+angle*180/Math.PI+')',start,end:length-end}
}
const paths=computed(()=>edges.slice(0,props.showTarget?10:9).map(([i,j,f,r])=>{
  const back=!!r && props.step>=r && props.step<14
  const segment=back?line(j,i):line(i,j)
  const tip=back && i===0 ? (j===2?120:142) : segment.end
  return {...segment,tip,back,active:stage.value===(back?r:f)}
}))
const params=computed(()=>{
  const {weights:w,c,v,b}=net.value
  return [
    [170,77,'a₁₁',w[0][0],11],[119,181,'a₁₂',w[0][1],0],
    [119,131,'a₂₁',w[1][0],12],[170,237,'a₂₂',w[1][1],0],
    [290,46,'c₁',c[0],2],[290,165,'c₂',c[1],2],
    [550,98,'v₁',v[0],4],[550,216,'v₂',v[1],4],[645,101,'b',b,4]
  ] as [number,number,string,number,number][]
})
</script>
<template>
<svg v-if="kind==='sigmoid'" viewBox="0 0 560 380" role="img" aria-label="Hàm sigmoid tăng từ 0 đến 1 và đi qua (0, 0,5)">
<path d="M48 45H528M48 175H528" stroke="#9aabc3" stroke-dasharray="6 6"/>
<path d="M48 27V305H540M288 45V305" class="axis"/>
<polyline :points="sigmoid" fill="none" stroke="#1945b5" stroke-width="5"/>
<g v-for="z in [0.1,3]" :key="z" :transform="'translate('+(288+48*z)+' '+(305-260/(1+Math.exp(-z)))+')'">
<path :d="'M0 0v'+260/(1+Math.exp(-z))" stroke="#ba4809" stroke-dasharray="5 5"/>
<circle r="8" fill="#ba4809"/><text x="18" :y="z===3?36:5" fill="#aa4000">{{z===3?'95,3%':'52,5%'}}</text></g>
<text x="16" y="52">1</text><text x="4" y="181">0,5</text><text x="18" y="311">0</text><text x="16" y="19">p</text><text v-if="step>=5" x="905" y="156" fill="white" class="node-number" text-anchor="middle">{{fmt(net.probability)}}</text><text x="546" y="321">z</text>
<text v-for="z in [-4,-2,0,3,5]" :key="z" :x="288+48*z" y="334" text-anchor="middle">{{z}}</text>
</svg>
<svg v-else-if="kind==='xor'||kind==='hidden'" viewBox="0 0 460 370" role="img" :aria-label="kind==='xor'?'Hai đường chéo nối các điểm cùng lớp cắt nhau':'Hai lớp tách được trong không gian ẩn'">
<path d="M84 16V296H398" class="axis"/>
<path v-if="kind==='xor'" d="M84 296L330 50M84 50L330 296" stroke="#586477" stroke-width="3" stroke-dasharray="8 6"/>
<g v-else><path d="M70 159L221 310" stroke="#202631" stroke-width="3"/><text x="183" y="199">h₁ + h₂ = 0,5</text><path d="M100 310L127 337H143" stroke="#b4490b" fill="none" stroke-width="2"/><text x="151" y="348" fill="#a53e08">2 mẫu</text></g>
<text x="77" y="332">0</text><text x="324" y="332">1</text><text x="49" y="57">1</text><text x="43" y="22">{{kind==='xor'?'x₂':'h₂'}}</text><text x="400" y="321">{{kind==='xor'?'x₁':'h₁'}}</text>
<g v-for="([a,b],i) in points" :key="i" :transform="'translate('+(84+246*(kind==='hidden'?Math.max(0,a-b):a))+' '+(296-246*(kind==='hidden'?Math.max(0,b-a):b))+')'">
<circle v-if="a!==b" r="14" fill="#2149bc"/><rect v-else x="-13" y="-13" width="26" height="26" fill="#b4490b"/>
</g>
<g class="coord-lbl">
  <text x="63" y="302" text-anchor="end" fill="#b4490b">(0,0)</text>
  <text x="108" y="48" fill="#2149bc">(0,1)</text>
  <text x="352" y="286" fill="#2149bc">(1,0)</text>
  <text v-if="kind==='xor'" x="352" y="57" fill="#b4490b">(1,1)</text>
</g>
</svg>
<svg v-else-if="kind==='network'" class="net" :viewBox="showTarget?'0 0 1032 262':'-42 0 940 262'" role="img" aria-label="Mạng nơ-ron hai đầu vào, hai nơ-ron ẩn và đầu ra Logistic" text-anchor="middle">
  <rect x="242" y="6" width="264" height="248" rx="16" fill="#eef3ff"/>
  <g class="titles">
    <text x="50" y="26">Đầu vào</text><text x="374" y="26">Tầng ẩn</text>
    <text x="645" y="26">Điểm</text><text x="800" y="26">Xác suất</text>
    <text v-if="showTarget" class="score-title" x="974" y="26">Mục tiêu</text>
  </g>
  <g v-for="(e,i) in paths" :key="i" :transform="e.transform" :class="['wire',{'score-link':i===9,back:e.back,active:e.active}]">
    <line v-if="e.tip!==e.end" :x1="e.tip" :x2="e.end" stroke="#8a9dbc" stroke-width="2.2"/>
    <path :d="'M'+e.start+' 0H'+e.tip" pathLength="1"/>
    <path :d="'M'+(e.tip-8)+' -5l8 5 -8 5'"/>
  </g>
  <g v-for="(n,i) in nodes" :key="i" :transform="'translate('+n.x+' '+n.y+')'">
    <g :class="['neuron',{'score-node':i===8,focus:stage===n.at && step!==14 && step!==19,reverse:step===n.back,output:i===7,updated:step===19 && i>=2}]">
    <circle v-if="i!==8" r="35"/>
    <rect v-else x="-50" y="-35" width="100" height="70" rx="13"/>
    <text :y="stage>=n.at?-5:8">{{n.name}}</text>
    <text v-if="stage>=n.at" :key="fmt(n.value)" y="20" class="value" :class="{long:fmt(n.value).length>=6}">{{fmt(n.value)}}</text>
    </g>
  </g>
  <g class="weights">
    <g v-for="([u,v,k,w,at],i) in params" :key="k" :transform="'translate('+u+' '+v+')'">
      <text :class="{diagonal:i===1 || i===2,hot:step===at && at>=11,changed:step===14 && i!==1 && i!==3}">{{k}}{{step?' = '+fmt(w):''}}</text>
    </g>
    <text v-for="y in [76,194]" :key="y" x="374" :y="y">{{step?'g = ReLU':'g'}}</text>
    <text x="722" y="136">σ</text>
    <g v-if="showTarget && step">
      <path d="M974 216V192m-5 8 5-8 5 8" stroke="#8094b8" stroke-width="2" fill="none"/>
      <text x="1027" y="241" text-anchor="end">Nhãn thật y = {{label}}</text>
    </g>
  </g>
</svg>
<LikelihoodSurface v-else :top-view="step > 0" />
</template>

<style scoped>
.coord-lbl text {font-size:21px;paint-order:stroke;stroke:white;stroke-width:4px;stroke-linejoin:round}
.net .titles text {font-size:21px;font-weight:600;fill:#233959}
.net .wire {stroke:#8a9dbc;stroke-width:2.2;stroke-linecap:round;stroke-linejoin:round;fill:none}
.net .wire.back {stroke:#d79568}
.net .wire.active {stroke:#204ac2;stroke-width:4}
.net .wire.active.back {stroke:#c14a04}
.net .neuron {fill:white;stroke:#496fbf;stroke-width:2.5}
.net .neuron text {stroke:none;fill:#16397e;font-size:25px;font-weight:600}
.net .neuron .value {font-size:22px;font-weight:700}
.net .neuron .long {font-size:18px}
.net .output,.net .focus {fill:#2047ba;stroke:#2047ba}
.net .updated {fill:#e5f7f0;stroke:#087244}
.net .updated text {fill:#076240}
.net .reverse {fill:#b4490b;stroke:#b4490b}
.net :is(.focus,.output:not(.updated),.reverse) text {fill:white}
.net .weights text {font-size:22px;font-weight:500;fill:#314d7b;stroke:none}
.net .weights .diagonal {paint-order:stroke;stroke:white;stroke-width:10px;stroke-linejoin:round}
.net .weights .hot {fill:#b4490b;font-weight:700}
.net .weights .changed {fill:#087244;font-weight:700}
@media screen and (prefers-reduced-motion:no-preference){
 .wire.active path:first-of-type {animation:trace .42s ease-out}
 .wire.active path:last-child {animation:reveal .12s .32s backwards}
 .neuron .value {animation:reveal .22s ease-out}
 .neuron {transition:fill .2s,stroke .2s}
 @keyframes trace {from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}
 @keyframes reveal {from{opacity:0}}
}
</style>
