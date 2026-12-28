<script setup lang="ts">
import { computed,ref } from 'vue'
import katex from 'katex'
import { data, forward as predict, step, logProb } from '../xor.mjs'
// Each hidden unit stores its two weights followed by its bias.
const init=()=>[1,-1,0,.5,1,0,2,2,-3]
const weights=ref(init())
const epoch=ref(0)
function reset(){weights.value=init();epoch.value=0}
const forward=(x:number,y:number)=>predict(weights.value,'relu',x,y)
function train(n:number){
 for(let i=0;i<n;i++){
  weights.value=step(weights.value, 'relu', 0.1)
  epoch.value++
 }
}
const rows=computed(()=>data.map(([x,y])=>({x,y,label:x^y,...forward(x,y)})))
const correct=computed(()=>rows.value.filter(q=>Number(q.p>=.5)===q.label).length)
const fmt=(v:number)=>v.toFixed(3).replace('.',',')
const num=(v:number)=>v.toFixed(3).replace(/^-0\.000$/,'0.000').replace('.','{,}')
const math=(tex:string)=>katex.renderToString(tex,{displayMode:false})
function showProbability(p:number){
 if(p!==0.5 && fmt(p)==='0,500') return p<0.5 ? '< 0,500' : '> 0,500'
 return fmt(p)
}
const mean=computed(()=>rows.value.reduce((s,q)=>s+logProb(q.z,q.label)/data.length,0))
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
<table><thead><tr><th><span v-html="math('(x_1, x_2)')" /></th><th>Nhãn thật <span v-html="math('y')" /></th><th><span v-html="math('p')" /> (sáng)</th><th>Dự đoán</th></tr></thead>
<tbody><tr v-for="q in rows" :key="q.x+2*q.y"><td>({{q.x}}, {{q.y}})</td><td>{{q.label}}</td><td>{{showProbability(q.p)}}</td><td :style="{color:Number(q.p>=.5)===q.label?'#1542a4':'#b4490b'}">{{Number(q.p>=.5)}}</td></tr></tbody></table>
<p aria-live="polite">Epoch {{epoch}}　 Đúng {{correct}}/4　 <span v-html="math('\\bar{\\ell} = ' + num(mean))" /></p>
<div class="actions"><button v-for="n in [1,10,50]" :key="n" class="go" @click.stop="train(n)">+{{n}} epoch</button><button @click.stop="reset()">Đặt lại</button></div>
</div>
</div>
</template>
