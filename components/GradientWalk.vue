<script setup lang="ts">
import { computed, ref } from 'vue'
import katex from 'katex'
import LikelihoodSurface from './LikelihoodSurface.vue'
import { gradient, logL } from '../likelihood.mjs'

const alpha = 1
const tolerance = 0.01
const path = [[0,0]]
for (let i=0; i<1000; i++) {
  const [w,b] = path[i]
  const [dw,db] = gradient(w,b)
  if (Math.hypot(dw,db)<tolerance) break
  path.push([w+alpha*dw,b+alpha*db])
}
const step = ref(0)
const topView = ref(true)
const finished = computed(()=>step.value===path.length-1)
const current = computed(()=>path[step.value])
const slope = computed(()=>gradient(current.value[0],current.value[1]))
const rounded = (v:number)=>v.toFixed(3).replace(/^-0\.000$/, '0.000')
const fmt = (v:number)=>rounded(v).replace('.',',').replace('-','−')
const num = (v:number)=>rounded(v).replace('.', '{,}')
const pair = (v:number[])=>'('+v.map(x=>num(x)).join(';')+')'
const math = (tex:string,displayMode=true)=>katex.renderToString(tex,{displayMode})
const magnitude = computed(()=>Math.hypot(...slope.value))
const norm = computed(()=>math('\\lVert\\nabla\\ell\\rVert_2'+(step.value?'\\approx ':'=')+num(magnitude.value),false))
const formulas = computed(()=>{
  const [w,b]=current.value
  const [dw,db]=slope.value
  return {
    at: math('(w,b)='+pair([w,b]),false),
    w: math(String.raw`\frac{\partial\ell}{\partial w}=1-3p_1\approx `+num(dw)),
    b: math(String.raw`\frac{\partial\ell}{\partial b}=(2-3p_0)+(1-3p_1)\approx `+num(db)),
    update: math(pair([w,b])+'+'+alpha+'\\cdot '+pair([dw,db])+String.raw`\approx `+pair([w+alpha*dw,b+alpha*db]))
  }
})
function advance(){
  if(!finished.value) step.value++
}
</script>
<template>
<div>
  <div class="lesson-split">
    <div class="plot">
      <LikelihoodSurface :top-view="topView" :path="path" :step="step" />
      <button class="view" @mousedown.prevent @click.stop="topView = !topView">
        {{ topView ? 'Xem 3D' : 'Xem 2D' }}
      </button>
    </div>
    <div v-if="step===0" class="initial"><slot /></div>
    <div v-else class="live">
      <h3>Gradient tại <span v-html="formulas.at" /></h3>
      <div v-html="formulas.w" />
      <div v-html="formulas.b" />
      <template v-if="finished">
        <h3>Gradient đã đủ nhỏ để dừng</h3>
        <p>Độ lớn gradient đã xuống dưới ngưỡng {{fmt(tolerance)}}.</p>
      </template>
      <template v-else>
      <h3>Với α = {{alpha}}, đi {{ slope[1]>0 ? 'chếch lên' : 'chếch xuống' }} {{ slope[0]<0 ? 'sang trái' : 'sang phải' }}</h3>
      <div class="update" v-html="formulas.update" />
      </template>
    </div>
  </div>
  <div class="walk" @click.stop @mousedown.prevent>
    <div class="readout" aria-live="polite">
      <strong>Bước {{step}}</strong>
      <span v-html="math('w=' + num(current[0]), false)" />
      <span v-html="math('b=' + num(current[1]), false)" />
      <span v-html="math('\\ell=' + num(logL(current[0],current[1])), false)" />
      <span class="norm" :class="{done:finished}" v-html="norm" />
    </div>
    <div class="actions">
      <button class="go" :disabled="finished" @click="advance">Đi một bước</button>
      <button @click="step=0">Đặt lại</button>
    </div>
  </div>
</div>
</template>
<style scoped>
.plot {position:relative}
.plot .view {position:absolute;right:0;top:0;padding:3px 12px;font-size:19px}
.live,.initial {min-width:0}
.initial :deep(p:last-child) {font-size:18px}
.update {font-size:18px}
.walk,.readout {display:flex;align-items:center;justify-content:space-between}
.walk {border-top:2px solid #cad3e6;margin-top:14px;padding-top:14px}
.readout {width:72%;font-variant-numeric:tabular-nums}
.readout strong {color:#ac4000;min-width:80px}
.norm {color:#2226a3;font-size:21px}
.norm.done {color:#087244}
.walk button:disabled {opacity:.5;cursor:default}
</style>
