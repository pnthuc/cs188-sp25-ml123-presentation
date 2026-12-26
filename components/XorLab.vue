<script setup lang="ts">
import { computed,ref } from 'vue'
const data = [[0,0],[1,1],[0,1],[1,0]]
const nonlinear=ref(true)
const init=()=>[1,-1,-.15,-1,1,-.15,.6,.6,-.2]
const weights=ref(init())
const epoch=ref(0)
function reset(mode:boolean){nonlinear.value=mode;weights.value=init();epoch.value=0}
function forward(x:number,y:number){
 const [a,b,c,d,e,f,u,v,t]=weights.value
 const g=nonlinear.value?Math.tanh:(z:number)=>z
 const h=g(a*x+b*y+c), k=g(d*x+e*y+f)
 const z=u*h+v*k+t
 return {h,k,z,p:1/(1+Math.exp(-z))}
}
function train(n:number){
 for(let i=0;i<n;i++){
  const gradient=Array(9).fill(0)
  for(const [x,y] of data){
   const {h,k,p}=forward(x,y)
   const r=(x^y)-p
   const dh=r*weights.value[6]*(nonlinear.value?1-h*h:1)
   const dk=r*weights.value[7]*(nonlinear.value?1-k*k:1)
   const partials=[dh*x,dh*y,dh,dk*x,dk*y,dk,r*h,r*k,r]
   partials.forEach((val,j)=>gradient[j]+=val)
  }
  weights.value=weights.value.map((w,j)=>w+gradient[j]/4)
  epoch.value++
 }
}
const rows=computed(()=>data.map(([x,y])=>({x,y,label:x^y,...forward(x,y)})))
const correct=computed(()=>rows.value.filter(q=>Number(q.p>=.5)===q.label).length)
const fmt=(v:number)=>v.toFixed(3).replace('.',',')
function showProbability(p:number){
 if(p!==0.5 && fmt(p)==='0,500') return p<0.5 ? '< 0,500' : '> 0,500'
 return fmt(p)
}
const mean=computed(()=>rows.value.reduce((s,q)=>s-Math.log1p(Math.exp(q.label?-q.z:q.z))/4,0))
const cells=computed(()=>Array.from({length:36*36},(_,i)=>{
 const x=i%36,y=Math.floor(i/36)
 const {p}=forward((x-5.5)/24,(29.5-y)/24)
 return {x:x*9,y:y*9,fill:p>=.5?'#264cbd':'#c35211',opacity:.1+.62*Math.abs(p-.5)}
}))
</script>
<template>
<div class="xorlab">
<svg viewBox="0 0 410 390" role="img" aria-label="Miền dự đoán theo hai đầu vào và nhãn thật ở bốn góc">
<g transform="translate(50 8)">
<rect v-for="(c,i) in cells" :key="i" :x="c.x" :y="c.y" width="9" height="9" :fill="c.fill" :opacity="c.opacity"/>
<path d="M54 54V270H270" class="axis"/>
<g v-for="q in rows" :key="q.x+2*q.y" :transform="'translate('+(54+216*q.x)+' '+(270-216*q.y)+')'">
<circle v-if="q.label" r="14" fill="#264cbd" stroke="white" stroke-width="3"/>
<rect v-else x="-13" y="-13" width="26" height="26" fill="#b4490b" stroke="white" stroke-width="3"/>
</g>
<text x="44" y="353">0</text><text x="264" y="353">1</text><text x="314" y="353">x₁</text>
<text x="-28" y="62">1</text><text x="-28" y="278">0</text><text x="-36" y="17">x₂</text>
</g></svg>
<div>
<div class="actions"><button :aria-pressed="nonlinear" @click.stop="reset(true)">Tanh</button><button :aria-pressed="!nonlinear" @click.stop="reset(false)">Tuyến tính</button><button @click.stop="reset(nonlinear)">Đặt lại</button></div>
<table><thead><tr><th>(x₁, x₂)</th><th>Nhãn thật</th><th>p(lớp 1)</th><th>Dự đoán</th></tr></thead>
<tbody><tr v-for="q in rows" :key="q.x+2*q.y"><td>({{q.x}}, {{q.y}})</td><td>{{q.label}}</td><td>{{showProbability(q.p)}}</td><td :style="{color:Number(q.p>=.5)===q.label?'#1542a4':'#b4490b'}">{{Number(q.p>=.5)}}</td></tr></tbody></table>
<p aria-live="polite">Vòng {{epoch}}　 Đúng {{correct}}/4　 ℓ trung bình {{fmt(mean)}}</p>
<div class="actions"><button v-for="n in [1,10,50]" :key="n" class="go" @click.stop="train(n)">+{{n}} vòng</button></div>
</div>
</div>
</template>
