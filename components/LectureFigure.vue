<script setup lang="ts">
import { computed } from 'vue'
const vExpandParam = {
  mounted(suffix: SVGTSpanElement) {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const text = suffix.parentNode as SVGTextElement
    const width = suffix.getComputedTextLength()
    const hidden = 'inset(-10px ' + width + 'px -10px -10px) fill-box'
    text.animate([
      { translate: width / 2 / 1.045 + 'px 0', clipPath: hidden },
      { translate: '0px 0', clipPath: hidden, offset: 0.45 },
      { translate: '0px 0', clipPath: 'inset(-10px -10px -10px -10px) fill-box' },
    ], { duration: 800, easing: 'cubic-bezier(.4,0,.3,1)' })
  },
}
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
const net=computed(()=>props.step>=13?updated:old)
const fmt=(value:number)=>String(+value.toFixed(4)).replace('.',',').replace('-','−')
const sigmoid=Array.from({length:201},(_,i)=>[48+i*2.4,305-260/(1+Math.exp(5-i/20))].join(',')).join(' ')
const points=[[0,0],[1,1],[1,0],[0,1]]
const reverseEdges = [
  [815,135,46,0], [695,135,52,0], [520,95,113,15.73],
  [368,86,85,0], [243,86,61,0],
]
const stages=['Đầu vào','Tầng ẩn','Điểm','Xác suất']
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
</svg>
<svg v-else-if="kind==='network'||kind==='linear'" viewBox="0 0 1000 232" role="img" aria-label="Từ hai đầu vào qua điểm số và sigmoid đến xác suất">
<rect v-if="kind==='network'" x="279" y="2" width="266" height="228" rx="8" fill="#f4f7ff" stroke="#4969b8" stroke-width="2"/>
<g v-for="(name,i) in stages" :key="name"><g :class="{shiftP:showTarget && i===3,shiftZ:showTarget && i===2}"><text v-if="i!==1||kind==='network'" :x="[98,407,693,showTarget?781:905][i]" y="25" text-anchor="middle">{{name}}</text></g></g>
<g fill="none" stroke="#6b7f9d" stroke-width="2.5">
<path v-if="kind==='network'" d="M98 86L336 86H487M98 186L336 186H487M98 86L336 186M98 186L336 86"/><path v-if="kind==='network'" :class="{toZ:showTarget}" d="M487 86L693 135L487 186"/>
<path v-else d="M98 86L693 135L98 186"/>
<path class="shorten" v-if="showTarget" d="M661 135H747"/><g v-if="showTarget" class="shiftP"><path v-if="step<7 || step>=13" d="M735 128L747 135L735 142"/></g>
<g v-if="!showTarget"><path d="M693 135H903"/><path d="M857 128L869 135L857 142" fill="#6b7f9d"/></g>
</g>
<g v-for="i in [1,2]" :key="i">
<circle cx="98" :cy="i*100-14" r="33" fill="white" stroke="#1945b5" stroke-width="3"/>
<text x="98" :y="i*100-(step>=1?19:6)" text-anchor="middle">{{i===1?'x₁':'x₂'}}</text>
<text v-if="step>=1" x="98" :y="i*100+7" text-anchor="middle" fill="#143eac" class="node-number">{{fmt(x[i-1])}}</text>
<g v-if="kind==='network'"><circle cx="336" :cy="i*100-14" r="31" fill="white" stroke="#1945b5" stroke-width="3"/>
<text x="336" :y="i*100-(step>=2?19:6)" text-anchor="middle">{{i===1?'t₁':'t₂'}}</text>
<text v-if="step>=2" x="336" :y="i*100+7" text-anchor="middle" fill="#143eac" class="node-number">{{fmt(net.t[i-1])}}</text>
<path v-if="(i===2 && step<11) || step<9 || step>=13" :d="'M441 '+(i*100-21)+'l10 7 -10 7'" stroke="#1945b5" stroke-width="3" fill="none"/>
<text x="410" :y="i*100-27" text-anchor="middle">g<tspan v-if="step>=1" v-expand-param> = ReLU</tspan></text>
<circle cx="487" :cy="i*100-14" r="33" fill="#fff2eb" stroke="#b4490b" stroke-width="3"/><text x="487" :y="i*100-(step>=3?19:6)" text-anchor="middle">{{i===1?'h₁':'h₂'}}</text>
<text v-if="step>=3" x="487" :y="i*100+7" text-anchor="middle" fill="#143eac" class="node-number">{{fmt(net.h[i-1])}}</text></g></g>
<g v-if="kind==='network'" fill="#183b99" text-anchor="middle" :class="{'new-params':step>=13}">
<text x="336" y="44">c₁<tspan v-if="step>=1" v-expand-param>={{fmt(net.c[0])}}</tspan></text>
<text x="336" y="143">c₂<tspan v-if="step>=1" v-expand-param>={{fmt(net.c[1])}}</tspan></text>
<g style="font-size:17px">
  <text x="217" y="74">a₁₁<tspan v-if="step>=1" v-expand-param>={{fmt(net.weights[0][0])}}</tspan></text>
  <text x="204" y="172">a₁₂<tspan v-if="step>=1" v-expand-param>={{fmt(net.weights[0][1])}}</tspan></text>
  <text x="204" y="110">a₂₁<tspan v-if="step>=1" v-expand-param>={{fmt(net.weights[1][0])}}</tspan></text>
  <text x="217" y="210">a₂₂<tspan v-if="step>=1" v-expand-param>={{fmt(net.weights[1][1])}}</tspan></text>
</g>
<g :class="{shiftV:showTarget}"><text x="589" y="92">v₁<tspan v-if="step>=1" v-expand-param>={{fmt(net.v[0])}}</tspan></text><text x="589" y="193">v₂<tspan v-if="step>=1" v-expand-param>={{fmt(net.v[1])}}</tspan></text></g><g :class="{shiftZ:showTarget}"><text x="693" y="85">b<tspan v-if="step>=1" v-expand-param>={{fmt(net.b)}}</tspan></text></g>
</g>
<g :class="{shiftZ:showTarget}"><circle cx="693"  cy="135" r="33" fill="white" stroke="#1945b5" stroke-width="3"/>
<text x="693" :y="step>=4?130:142" text-anchor="middle">z</text><text v-if="step>=4" x="693" y="156" class="node-number" :style="step>=13?'font-size:16px':''" text-anchor="middle">{{fmt(net.z)}}</text></g><g :class="{shiftSigma:showTarget}"><text :x="showTarget?721:795" y="118" text-anchor="middle">σ</text></g>
<g :class="{shiftP:showTarget}" :transform="showTarget?'translate(-124 0)':undefined">
<g :class="{pulseP:showTarget}"><circle cx="905" cy="135" r="33" fill="#1945b5"/><text x="905" :y="step>=5?130:142" text-anchor="middle" fill="white">p</text><text v-if="step>=5" x="905" :y="step>=13?151:156" :style="step>=13?'font-size:16px':''" fill="white" class="node-number" text-anchor="middle">{{fmt(net.probability)}}</text>
</g></g>
<g v-if="showTarget" class="score-target" text-anchor="middle">
  <text x="894" y="25">Mục tiêu</text>
  <path d="M850 46V185" stroke="#9aaac7" stroke-dasharray="4 4"/>
  <path d="M814 135H860" stroke="#6b7f9d" stroke-width="2.5"/><path v-if="step>=1" d="M901 197V167M895 177L901 167L907 177" fill="none" stroke="#6b7f9d" stroke-width="2.5"/>
  <path v-if="step<6 || step>=13" d="M851 129L860 135L851 141" stroke="#6b7f9d" stroke-width="2.5" fill="none"/>
  <g class="pop-score"><rect x="862" y="105" width="78" height="60" rx="6" fill="#fff4e8" stroke="#b4490b" stroke-width="2"/>
  <text x="901" :y="step>=5?128:142" fill="#984008">s</text>
  <text v-if="step>=5" x="901" y="153" style="font-size:18px" class="node-number">{{fmt(net.score)}}</text></g>
  </g><g v-if="step>=1"><text x="940" y="220" text-anchor="end" fill="#183b99">Nhãn thật y = {{label}}</text>
</g>
<g v-if="step>=6 && step<13" fill="none" stroke="#bd4700" stroke-width="3.5">
  <g v-for="([u,v,length,angle],j) in reverseEdges.slice(0,step-5)" :key="j"
     :transform="'translate('+u+' '+v+') rotate('+angle+')'">
    <path :d="'M'+length+' 0H0'" pathLength="1" :class="{travel:step===j+6}"/>
    <path d="M8 -5L1 0L8 5" :class="{arrival:step===j+6}"/>
  </g>
  <g v-if="step>=11">
    <path d="M629 145L520 178M454 186H368M308 174L190 125" class="travel" pathLength="1"/>
    <path d="M529 170L520 178L532 181M377 180L368 186L377 192M201 123L190 125L196 135" class="arrival"/>
    <rect x="168" y="92" width="72" height="23" rx="4" stroke-width="2" class="arrival"/>
  </g>
  <g :key="Math.min(step, 10)" class="arrival">
    <circle v-if="step<10" :cx="[781,661,487,336][step-6]" :cy="step<8?135:86" :r="step===9?31:33"/>
    <rect v-else x="191" y="54" width="52" height="26" rx="4" stroke-width="2"/>
  </g>
</g>
</svg>
<svg v-else viewBox="0 0 460 350" role="img" aria-label="Đường đồng mức và hướng gradient vuông góc với đường đồng mức">
<path d="M49 20V303H432" class="axis"/>
<g transform="translate(266 150) rotate(-28)" stroke="#426bc4" stroke-width="2" fill="none">
<ellipse v-for="n in [1,2,3,4]" :key="n" :rx="n*45" :ry="n*27"/>
</g>
<circle cx="266" cy="150" r="6" fill="#1746bf"/><text x="254" y="142">Đỉnh</text>
<g transform="translate(266 150) rotate(-28)"><circle cx="-135" cy="0" r="7" fill="#b4490b"/><path d="M-135 0H-64M-78 -8L-64 0L-78 8" stroke="#b4490b" stroke-width="5" fill="none"/></g>
<text x="64" y="286">Hiện tại</text><text x="188" y="226" fill="#b4490b">∇ℓ</text><text x="25" y="24">b</text><text x="426" y="330">w</text>
</svg>
</template>

<style scoped>
.new-params text {fill:#087244}
.new-params text[x="204"][y="172"],.new-params text[y="210"] {fill:#183b99}
.new-params text[x="589"] {font-size:18px}

.node-number{font-weight:700}
.shiftZ{transform:translateX(-32px)}
.shiftV{transform:translateX(-16px)}
.toZ{transform-origin:487px 135px;transform:scaleX(.84466)}
@media (prefers-reduced-motion:no-preference){
 .shiftZ,.shiftV,.toZ,.shiftP,.shiftSigma,.shorten{animation:slide-output 1.35s .35s cubic-bezier(.42,0,.28,1) backwards}
 .shiftZ,.shiftV,.toZ{animation-name:move-left}
 @keyframes move-left{from{transform:none}}
 .shiftSigma{--offset:74px}
 .shorten{transform-origin:661px 135px;animation-name:shorten-edge}
 .pulseP{transform-origin:905px 135px;animation:windup .7s 1.14s ease-in-out backwards}
 @keyframes windup{0%,100%{transform:scale(1)}45%{transform:scale(.86,1.06)}70%{transform:scale(1.07,.95)}}
 .score-target{animation:reveal-score .38s 1.48s ease-out backwards}
 .pop-score{transform-origin:901px 135px;animation:launch .85s 1.47s cubic-bezier(.22,.7,.36,1) backwards}
 @keyframes launch{
  0%{transform:translateX(-89px) scale(.08);opacity:0}
  52%{transform:translate(3px,-5px) scale(1.08);opacity:1}
  74%{transform:translate(-1px,2px) scale(.97,1.03)}
  100%{transform:none}
 }
 @keyframes slide-output{from{translate:var(--offset,124px) 0}to{translate:0 0}}
 @keyframes shorten-edge{from{transform:translateX(32px) scaleX(2.0698)}to{transform:scaleX(1)}}
 @keyframes reveal-score{from{opacity:0;translate:0 0}to{opacity:1;translate:0 0}}
  .new-params{animation:fill-node .4s ease-out}
 .travel{animation:reverse-edge .55s ease-out}
 .arrival{animation:reverse-arrival .18s .46s backwards}
 @keyframes reverse-edge{from{stroke-dasharray:1;stroke-dashoffset:1}to{stroke-dasharray:1;stroke-dashoffset:0}}
 @keyframes reverse-arrival{from{opacity:0}to{opacity:1}}
 .node-number{animation:fill-node .35s ease-out}
 @keyframes fill-node{from{opacity:0;transform:translateY(5px)}}
}
</style>
