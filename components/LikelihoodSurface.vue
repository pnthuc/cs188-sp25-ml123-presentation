<script setup lang="ts">
import { computed, ref, watch, onBeforeUnmount } from 'vue'
const props = defineProps<{ topView:boolean, path?:number[][], step?:number }>()
import { X, Y, floor, summit, peakW, peakB, levels, logL, gradient, cameraAt, surface } from '../likelihood.mjs'

const progress = ref(props.topView ? 1 : 0)
let frame = 0
watch(()=>props.topView, top=>{
  cancelAnimationFrame(frame)
  const from = progress.value, to = top ? 1 : 0
  if (from===to || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    progress.value=to
    return
  }
  const start=performance.now()
  function tick(now:number){
    const t=Math.min(1,Math.max(0,(now-start)/(props.path ? 900 : 1650)))
    progress.value=from+(to-from)*t*t*(3-2*t)
    if(t<1) frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
})
onBeforeUnmount(()=>cancelAnimationFrame(frame))

const camera = computed(()=>cameraAt(progress.value))
const graph = computed(()=>surface(camera.value,progress.value<1))
const trail = computed(()=>props.path?.slice(0,(props.step??0)+1) ?? [[0,0]])
const point = computed(()=>trail.value[trail.value.length-1])
function project([w,b]:number[]){
  return camera.value.project(X(w),Y(b),logL(w,b))
}
// Lift the entire step onto the surface before projecting it.
function segment(from:number[],to:number[]){
  const count=progress.value===1 ? 1 : 24
  return Array.from({length:count+1},(_,i)=>
    project(from.map((v,k)=>v+(to[k]-v)*i/count)))
}
const projected = computed(()=>trail.value.map(project))
const arrow = computed(()=>{
  const [w,b]=point.value
  const [dw,db]=gradient(w,b)
  const pts=segment([w,b],[w+dw,b+db])
  const [x,y]=pts[pts.length-1]
  const [u,v]=pts[pts.length-2]
  const length=Math.hypot(x-pts[0][0],y-pts[0][1])
  const head=Math.min(10,length*0.38)
  return {
    transform:'translate('+x+' '+y+') rotate('+Math.atan2(y-v,x-u)*180/Math.PI+')',
    d:'M'+pts.join('L'),
    tip:'M'+(-head)+' '+(-head*0.68)+'L0 0l'+(-head)+' '+head*0.68,
    width:Math.min(4,length*0.17)
  }
})
const peak = computed(()=>camera.value.project(X(peakW),Y(peakB),summit))
const sample = computed(()=>project(point.value))
// Keep the zero plane distinct from the surface point at w=b=0.
const ticks = computed(()=>[0,-1,-2,-3,-4].map(z=>({
  z, xy:camera.value.project(X(0),Y(0),z)
})))
const axes = computed(()=>{
  const at=(w:number,b:number,z=0)=>camera.value.project(X(w),Y(b),z)
  return [
    {label:'w', start:at(-4,0), end:at(1.25,0), offset:[9,7]},
    {label:'b', start:at(0,-1.08), end:at(0,2.5), offset:[10,10]},
    {label:'ℓ', start:at(0,0,floor-0.55), end:at(0,0,1.12), offset:[-6,-8]}
  ].map(axis=>({...axis, angle:Math.atan2(axis.end[1]-axis.start[1],axis.end[0]-axis.start[0])*180/Math.PI}))
})
</script>
<template>
<svg viewBox="0 0 480 350" role="img" :aria-label="path ? 'Đường đi của Gradient Ascent trên sáu email' : topView ? 'Đường đồng mức của sáu email, gradient tại gốc hướng sang trái' : 'Bề mặt log-likelihood của sáu email theo w và b'">
<text x="2" y="17" fill="#475674" style="font-size:19px">{{progress<0.5 ? 'Bề mặt ℓ(w, b)' : 'Đường đồng mức của ℓ(w, b)'}}</text>
<polygon v-for="band in graph.bands" :key="band.value" :points="band.points" :fill="band.fill"/>
<path :d="graph.grid" :opacity="0.5*(1-progress)" stroke="#4677a8" stroke-width="0.9" fill="none"/>
<path v-for="band in graph.bands" :key="'line'+band.value" :d="band.line" stroke="#3267a8" stroke-width="1.45" fill="none"/>
<g v-for="axis in axes" :key="axis.label" :opacity="axis.label==='ℓ'?Math.max(0,1-2*progress):1">
  <path :d="'M'+axis.start+'L'+axis.end" stroke="#445878" stroke-width="1.6"/>
  <path d="M-9 -5L0 0L-9 5" :transform="'translate('+axis.end+') rotate('+axis.angle+')'" stroke="#445878" stroke-width="1.8" fill="none"/>
  <text :x="axis.end[0]+axis.offset[0]" :y="axis.end[1]+axis.offset[1]" fill="#183562">{{axis.label}}</text>
</g>
<g :opacity="Math.max(0,1-3*progress)" fill="#233854">
  <g v-for="tick in ticks" :key="tick.z" :transform="'translate('+tick.xy+')'">
    <path d="M-4 0h8" stroke="#445878" stroke-width="1.5"/>
    <text :x="tick.z===0?-12:10" :y="tick.z===0?-8:4" :text-anchor="tick.z===0?'end':'start'" style="font-size:17px" stroke="white" stroke-width="3" paint-order="stroke">{{ String(tick.z).replace('-', '−') }}</text>
  </g>
  <circle :cx="ticks[0].xy[0]" :cy="ticks[0].xy[1]" r="3.5"/>
</g>
<g :opacity="Math.max(0,progress*5-4)">
<g stroke="#566982" stroke-width="1.6" fill="none">

  <path v-for="w in [-3,-2,-1,1]" :key="w" :d="'M'+X(w)+' 187v10'"/>
  <path v-for="b in [-1,1,2]" :key="b" :d="'M336 '+Y(b)+'h10'"/>
</g>
<g fill="#233854" stroke="white" stroke-width="3" paint-order="stroke">
  <text v-for="w in [-3,-2,-1,1]" :key="w" :x="X(w)" y="217" text-anchor="middle">{{String(w).replace('-','−')}}</text>
  <text v-for="b in [-1,1,2]" :key="b" x="351" :y="Y(b)+7">{{String(b).replace('-','−')}}</text>
  <text x="350" y="216">0</text>
</g>
</g>
<circle :cx="peak[0]" :cy="peak[1]" r="6" fill="#173fb7"/>
<text :x="peak[0]" :y="peak[1]-13" text-anchor="middle" fill="#162b56" stroke="white" stroke-width="3" paint-order="stroke">Đỉnh</text>
<g :opacity="path ? 1 : Math.max(0,progress*6-5)">
<g v-if="path" stroke="#a8440c" fill="white">
  <g v-for="(pt,i) in trail.slice(1)" :key="i">
    <path :d="'M'+segment(trail[i],pt).join('L')" stroke-width="2.7" pathLength="1" class="segment"/>
    <circle :cx="projected[i][0]" :cy="projected[i][1]" :r="i<5?3:1.5" stroke-width="1.5"/>
  </g>
</g>
<g :key="step" :class="{nextArrow:step}" stroke="#b4490b" :stroke-width="arrow.width" stroke-linejoin="round" fill="none">
  <path :d="arrow.d"/>
  <path :d="arrow.tip" :transform="arrow.transform"/>
</g>
<text v-if="!step" :opacity="Math.max(0,progress*6-5)" x="303" y="177" fill="#992f04" stroke="white" stroke-width="3" paint-order="stroke">∇ℓ</text>
</g>
<text v-if="!step" :opacity="Math.max(0,1-3*progress)" :x="sample[0]+44" :y="sample[1]+18" fill="#992f04" stroke="white" stroke-width="3" paint-order="stroke" style="font-size:18px">−4,159</text>
<path v-if="!step" :opacity="Math.max(0,1-3*progress)" :d="'M'+sample+'l40 13'" stroke="#b4490b" stroke-width="1.5"/>
<circle v-if="path" :class="{moving:progress===1 || progress===0}" :style="{transform:'translate('+sample[0]+'px,'+sample[1]+'px)'}" :r="(step??0)>5?3:5" fill="#b4490b" stroke="white" stroke-width="1.2"/>
<circle v-else :cx="sample[0]" :cy="sample[1]" r="6" fill="#b4490b"/>
<g fill="#183562">
  <text x="240" y="345" text-anchor="middle" style="font-size:17px">Chỉ hiển thị phần có ℓ ≥ −4,5</text>
  <text x="90" y="317" text-anchor="end">Thấp</text>
  <rect v-for="(level,i) in levels" :key="level.value" :x="104+i*68" y="301" width="66" height="16" :fill="level.fill"/>
  <text x="388" y="317">Cao</text>
</g>
</svg>
</template>

<style scoped>
@media (prefers-reduced-motion:no-preference) {
  .moving {transition:transform .48s ease-in-out}
  .segment {animation:draw-step .48s ease-in-out}
  .nextArrow {animation:show-next .12s .48s backwards}
  @keyframes draw-step {from {stroke-dasharray:1;stroke-dashoffset:1} to {stroke-dasharray:1;stroke-dashoffset:0}}
  @keyframes show-next {from {opacity:0} to {opacity:1}}
}
</style>
