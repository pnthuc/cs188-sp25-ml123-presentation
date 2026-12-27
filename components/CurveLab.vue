<script setup lang="ts">
import {computed, onBeforeUnmount, ref, shallowRef} from 'vue'
import {onSlideLeave} from '@slidev/client'
import {duelSizes, predict, modes, createNet, measure, choose, epochs, tolerance} from '../curve.mjs'
import CurveWorker from '../curve-worker.mjs?worker&inline'

const props = defineProps<{duel?:boolean}>()
type Point = [number, number]
const samples = 128
const left = 40, top = 14, width = 612, height = 272
const places = Array.from({length:samples+1}, (_,i)=>2*i/samples-1)
const examples = [
  {name:'Sóng sin', fn:(x:number)=>.68*Math.sin(1.5*Math.PI*x)},
  {name:'Chữ V', fn:(x:number)=>1.4*Math.abs(x)-.7},
  {name:'Hai chu kỳ', fn:(x:number)=>.72*Math.sin(2*Math.PI*x)}
]
const example = ref(0)
const drawing = ref(false)
const mode = ref(0)
const sizes = computed(()=>props.duel ? duelSizes : modes[mode.value].sizes)
const selected = ref(0)
const epoch = ref(0)
const playing = ref(false)
type Score = {weights?:Float64Array[],count:number, values:number[], rmse:number}
const scores = shallowRef<Score[]>([])
const times = shallowRef<number[]>([])
const domain = ref([0,1])
const stroke = ref<Point[]>([])
const warning = ref(false)
const failed = ref(false)
let points:Point[] = []
let worker:Worker | undefined
let pinned = false
const fmt=(n:number)=>n.toLocaleString('vi-VN')
const architecture=(i:number)=>sizes.value[i][0]+' × '+fmt(sizes.value[i][1])
const timeLabel=(ms:number)=>ms===0?'—':ms<10?'<0,01':(ms/1000).toFixed(2).replace('.',',')
function path(coords:Point[]) {
  return coords.map(([u,y],i)=>(i?'L':'M')+(u*width).toFixed(2)+' '+((1-y)*height/2).toFixed(2)).join(' ')
}
const target = ref('')
function predictionFor(index:number){
  if (!scores.value.length || drawing.value) return ''
  const [start,end] = domain.value
  const values = scores.value[index].values
  return path(places.map((x,i)=>[start+(x+1)/2*(end-start),values[i]]))
}
const prediction = computed(()=>predictionFor(selected.value))
const probe = ref(44)
const position = computed(()=>domain.value[0]+probe.value/samples*(domain.value[1]-domain.value[0]))
const decimal=(n:number,digits=2)=>n.toFixed(digits).replace('.',',').replace('-','−')
const zoom=ref(-1)
function weightText(w:number){return decimal(Math.abs(w)<.005 ? 0 : w)}
const inks=['#b74808','#00765f']
const diagrams=computed(()=>!props.duel ? [] : scores.value.map((score,index)=>{
  const [depth,size]=duelSizes[index]
  const model=createNet(depth,size)
  score.weights!.forEach((w,i)=>model.layers[i].p.set(w))
  const output=predict(model,places[probe.value])
  const nodes:{x:number,y:number,value:number,io:string,bias?:number}[]=[]
  const edges:{w:number,labelX:number,labelY:number,path:string}[]=[]
  let prev=[{x:index?150:16,y:index?13:112,value:places[probe.value],io:'x'}]
  nodes.push(...prev)
  for(let l=0;l<=depth;l++){
    const layer=model.layers[l]
    const next=Array.from(layer.out,(value:number,j:number)=>{
      const x=index ? (l===depth?150:78+144*j) : l===depth?283:110
      const y=index ? [48,91,133,176,211][l] : l===depth?112:14+28*j
      prev.forEach((from,i)=>{
        const mid=index && from.x!==x && l>0 && l<depth ? .29 : .5
        const labelX=index ? from.x+(x-from.x)*mid : l===0?72:213
        const labelY=index ? from.y+(y-from.y)*mid : l===0?y:from.y
        const bend=index ? '' : l===0 ? 'L48 '+y : 'L245 '+from.y
        const path='M'+from.x+' '+from.y+bend+'L'+x+' '+y
        edges.push({w:layer.p[j*(layer.n+1)+i],labelX,labelY,path})
      })
      return {x,y,value,bias:layer.p[j*(layer.n+1)+layer.n],io:l===depth?'ŷ':''}
    })
    nodes.push(...next)
    prev=next
  }
  return {nodes,edges,output,outputBias:model.layers[depth].p[size],rmse:score.rmse,ink:inks[index],curve:predictionFor(index)}
}))
const pick = computed(()=>choose(scores.value.map(s=>s.rmse),mode.value===0))
const result = computed(()=>{
  if (epoch.value < epochs) return ''
  const i=pick.value
  if(props.duel){
    if(decimal(scores.value[0].rmse,4)===decimal(scores.value[1].rmse,4)) return 'Hai mạng có RMSE bằng nhau khi làm tròn đến 4 chữ số.'
    return (i===0?'Mạng rộng':'Mạng sâu')+' có RMSE thấp hơn trong lần thử này.'
  }
  const id=architecture(i)
  if(mode.value===0 || scores.value[i].rmse>tolerance)
    return 'RMSE thấp nhất lần này: '+id+' ('+fmt(scores.value[i].count)+' tham số).'
  return 'Mạng nhỏ nhất đạt RMSE ≤ 0,04 trong lần thử này: '+id+'.'
})
function pause(){
  if(playing.value) worker?.postMessage({pause:true})
  playing.value=false
}
function reset(){
  worker?.terminate()
  worker=undefined
  playing.value=false
  failed.value=false
  epoch.value=0
  pinned=false
  selected.value=mode.value===1?2:0
  warning.value=false
  scores.value=sizes.value.map(([d,w])=>measure(createNet(d,w),points))
  times.value=sizes.value.map(()=>0)
}
function changeMode(i:number){
  if(mode.value===i || drawing.value) return
  const rerun=playing.value || epoch.value>0
  mode.value=i
  reset()
  if(rerun) play()
}
function play(){
  if(playing.value) return pause()
  if(epoch.value===epochs || failed.value) reset()
  if(drawing.value) return
  playing.value=true
  if(worker){worker.postMessage({});return}
  try {
    const task=new CurveWorker()
    worker=task
    task.onmessage=({data}:MessageEvent)=>{
      if(task!==worker) return
      scores.value=data.scores
      times.value=data.times
      epoch.value=data.epoch
      if(epoch.value===epochs){
        if(!pinned) selected.value=pick.value
        playing.value=false
        task.terminate()
        worker=undefined
      }
    }
    task.onerror=()=>{
      if(worker===task){playing.value=false; failed.value=true}
    }
    task.postMessage({sizes:sizes.value,points,duel:props.duel})
  } catch {
    playing.value=false
    failed.value=true
  }
}
function setExample(i:number){
  example.value=i
  domain.value=[0,1]
  points=places.map(x=>[x,examples[i].fn(x)])
  target.value=path(points.map(([x,y])=>[(x+1)/2,y]))
  reset()
}
setExample(0)
function inspect(i:number){
  selected.value=i
  pinned=true
}

// Keep one ordinate per abscissa. A return stroke overwrites the portion retraced.
let pointer=-1
const grid=Array<number>(width+1)
let lastX=0, lastY=0
function start(e:PointerEvent){
  if(pointer!==-1 || e.button!==0) return
  pause()
  warning.value=false
  pointer=e.pointerId
  ;(e.currentTarget as SVGRectElement).setPointerCapture(pointer)
  drawing.value=true
  grid.fill(NaN)
  stroke.value=[]
  move(e)
}
function move(e:PointerEvent){
  if(pointer!==e.pointerId)return
  const rect=(e.currentTarget as SVGRectElement).getBoundingClientRect()
  const x=Math.round(width*Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width)))
  const y=Math.max(-1,Math.min(1,1-2*(e.clientY-rect.top)/rect.height))
  if(stroke.value.length && x!==lastX){
    for(let i=Math.min(x,lastX);i<=Math.max(x,lastX);i++)
      grid[i]=lastY+(y-lastY)*(i-lastX)/(x-lastX)
  }
  grid[x]=y
  lastX=x
  lastY=y
  const line:Point[]=[]
  grid.forEach((v,i)=>{if(Number.isFinite(v))line.push([i/width,v])})
  stroke.value=line
}
function cancel(){
  pointer=-1
  drawing.value=false
}
function finish(e:PointerEvent){
  if(pointer!==e.pointerId)return
  move(e)
  cancel()
  const line=stroke.value
  if(line.length<24){warning.value=true;return}
  example.value=-1
  domain.value=[line[0][0],line[line.length-1][0]]
  target.value=path(line)
  points=places.map(x=>[x,line[Math.round((x+1)/2*(line.length-1))][1]])
  reset()
  play()
}
onSlideLeave(()=>{pause(); cancel()})
onBeforeUnmount(()=>worker?.terminate())
</script>

<template>
<div class="fit" :class="{duel}" @click.stop @pointerdown.stop @mousedown.stop.prevent @touchstart.stop @touchmove.stop @touchend.stop>
  <div class="topline">
    <div v-if="duel" class="legend key"><i/> Mẫu <i class="guess"/> Mạng rộng <i class="deep"/> Mạng sâu</div>
    <div v-else class="modes" aria-label="Chế độ so sánh">
      <button v-for="(item,i) in modes" :key="i" :aria-pressed="mode===i" @click="changeMode(i)">{{item.name}}</button>
    </div>
    <div class="examples">
      <button v-for="(item,i) in examples" :key="i" :aria-pressed="example===i" @click="setExample(i)">{{item.name}}</button>
    </div>
  </div>
  <div class="lesson">
    <div class="plot">
    <div v-if="!duel" class="legend"><i/> Đường mẫu <i class="guess"/> Dự đoán {{architecture(selected)}}</div>
    <svg class="graph" viewBox="0 0 672 323" aria-label="Vùng vẽ hàm số và đường dự đoán của mạng ReLU">
      <g :transform="'translate('+left+' '+top+')'">
        <rect :width="width" :height="height" fill="#fafbff" stroke="#bac9df"/>
        <path v-for="i in 7" :key="'v'+i" :d="'M'+width*i/8+' 0v'+height" stroke="#dfe5f0"/>
        <path v-for="i in 7" :key="'h'+i" :d="'M0 '+height*i/8+'h'+width" stroke="#dfe5f0"/>
        <path :d="'M0 136H612M306 0V272'" stroke="#91a3bf" stroke-width="1.6"/>
        <g fill="#485b79">
          <text v-for="n in [-1,0,1]" :key="n" x="-10" :y="(1-n)*136+6" text-anchor="end">{{n}}</text>
          <text v-for="n in [-1,0,1]" :key="n" :x="(n+1)*306" y="298" text-anchor="middle">{{n}}</text>
          <text x="317" y="22" font-style="italic">y</text><text x="591" y="126" font-style="italic">x</text>
        </g>
        <svg :width="width" :height="height" style="overflow:hidden">
          <g fill="none" stroke-linecap="round" stroke-linejoin="round">
            <path :d="drawing?path(stroke):target" stroke="#1e46ba" stroke-width="5"/>
            <template v-if="duel && !drawing">
              <path v-for="(net,i) in diagrams" :key="i" :d="net.curve" :stroke="net.ink" stroke-width="3.8" :stroke-dasharray="i?'2 7':'11 7'"/>
              <path :d="'M'+position*width+' 0v272'" stroke="#526581" stroke-width="1.6" stroke-dasharray="4 4"/>
              <circle v-for="(net,i) in diagrams" :key="'dot'+i" :cx="position*width" :cy="(1-net.output)*height/2" r="6.5" :fill="net.ink" stroke="white" stroke-width="2"/>
            </template>
            <path v-else-if="prediction" :d="prediction" stroke="#c14b06" stroke-width="4" stroke-dasharray="9 8"/>
          </g>
        </svg>
        <rect class="pad" :width="width" :height="height" fill="transparent"
          @pointerdown.prevent="start" @pointermove="move" @pointerup="finish" @pointercancel="cancel" @lostpointercapture="cancel"/>
      </g>
    </svg>
    <label v-if="duel" class="probe">
      Kéo x <input type="range" min="0" :max="samples" v-model.number="probe" aria-label="Vị trí x trên nét vẽ"
        @mousedown.stop @pointerup="($event.currentTarget as HTMLInputElement).blur()" @keydown.stop>
      <span>{{decimal(position*2-1)}}</span>
    </label>
    </div>
    <div v-if="duel" class="twins" :class="{expanded:zoom>=0}">
      <div v-for="(net,i) in diagrams" :key="i" v-show="zoom===-1 || zoom===i" class="network" role="button" tabindex="0"
        :aria-expanded="zoom===i" :aria-label="(zoom===i?'Thu nhỏ':'Phóng to')+(i?' mạng sâu':' mạng rộng')"
        @click="zoom=zoom===i?-1:i" @keydown.enter.stop.prevent="zoom=zoom===i?-1:i"
        @keydown.space.stop.prevent="zoom=zoom===i?-1:i" :style="{color:net.ink}">
        <div class="netlabel">{{i?'Sâu':'Rộng'}} · {{architecture(i)}} <small>{{zoom===i?'↙':'↗'}}</small></div>
        <svg class="circuit" viewBox="0 0 300 224" role="img" :aria-label="i?'Bốn tầng ẩn, mỗi tầng hai nơ-ron':'Một tầng ẩn tám nơ-ron'">
          <path v-for="(edge,k) in net.edges" :key="k" :d="edge.path" fill="none" stroke-linejoin="round"
            stroke="currentColor" :stroke-width=".9+4*Math.abs(edge.w)/(.8+Math.abs(edge.w))"
            :stroke-opacity=".28+.56*Math.min(1,Math.abs(edge.w))"/>
          <text v-for="(edge,k) in net.edges" :key="'w'+k" class="weight-number" :x="edge.labelX" :y="edge.labelY+5" text-anchor="middle">{{weightText(edge.w)}}</text>
          <g v-for="(node,k) in net.nodes" :key="'n'+k" :transform="'translate('+node.x+' '+node.y+')'">
            <circle :r="node.io?(i?12:14):10" fill="white" stroke="currentColor" stroke-width="2"/>
            <text v-if="node.io" y="6" fill="currentColor" text-anchor="middle">{{node.io}}</text>
            <circle v-else-if="node.value>0" r="9" fill="currentColor" :opacity=".25+.75*node.value/(node.value+.8)"/>
            <text v-if="!node.io && node.bias!==undefined" class="bias-number"
              :x="i && node.x<150 ? -15:15" y="5"
              :text-anchor="i && node.x<150 ? 'end':'start'">b={{weightText(node.bias)}}</text>
          </g>
        </svg>
        <div class="netread"><span class="bias-number">b<sub>ra</sub> = {{weightText(net.outputBias)}}</span><span>ŷ = {{decimal(net.output,3)}}</span></div>
        <div class="neterror">RMSE {{decimal(net.rmse,4)}}</div>
      </div>
    </div>
    <div class="scores">
      <template v-if="!duel">
      <div class="head"><span>Tầng × nút</span><span>Tham số</span><span>RMSE</span><span>Giây</span></div>
      <button v-for="(score,i) in scores" :key="i" class="row" :aria-pressed="selected===i" @click="inspect(i)">
        <span>{{architecture(i)}}</span><span>{{fmt(score.count)}}</span>
        <span>{{drawing?'—':score.rmse.toFixed(4).replace('.',',')}}</span><span>{{timeLabel(times[i])}}</span>
      </button>
      </template>
      <div class="progress">Epoch {{epoch}} / {{epochs}}</div>
      <div class="track"><div :style="{width:100*epoch/epochs+'%'}"/></div>
      <div class="buttons">
        <button class="go" @click="play">{{playing?'Tạm dừng':epoch===epochs?'Chạy lại':epoch?'Tiếp tục':'So sánh'}}</button>
        <button @click="reset">Đặt lại</button>
      </div>
    </div>
  </div>
  <div class="hint" aria-live="polite">
    <template v-if="failed">Không chạy được mô hình. Hãy tải lại trang.</template>
    <template v-else-if="warning">Hãy kéo nét vẽ dài hơn theo chiều ngang.</template>
    <template v-else-if="drawing">Thả tay để các mạng cùng học nét vẽ của bạn.</template>
    <template v-else-if="duel && result">{{result}} Kéo x để xem hai dự đoán.</template>
    <template v-else-if="duel">Số trên cạnh là trọng số, b là độ lệch của từng nút. Bấm vào mạng để phóng to.</template>
    <template v-else-if="result">{{result}} Chọn từng hàng để xem.</template>
    <template v-else>Tầng × nút = số tầng ẩn × số nơ-ron mỗi tầng. Chọn từng hàng để xem đường dự đoán.</template>
  </div>
</div>
</template>

<style scoped>
.fit {color:#172d50;user-select:none}
.topline,.legend,.examples,.modes,.buttons {display:flex;align-items:center;justify-content:space-between}
.topline {margin:0 0 10px}
.legend {gap:10px;font-size:21px;justify-content:center;white-space:nowrap}
.legend i {width:34px;border-top:4px solid #1e46ba}
.legend .guess {margin-left:15px;border-top:4px dashed #c14b06}
.examples,.buttons {gap:9px}
.fit button {padding:5px 14px;font-size:21px;line-height:1.25;border-radius:4px}
.fit .modes button {border-radius:0;border:none;border-bottom:3px solid #d4deeb;background:white;color:#475b77;font-weight:600}
.fit .modes button[aria-pressed=true] {color:#1934a8;border-color:#1934a8}
.fit button:focus-visible {outline:3px solid #ea8b32;outline-offset:2px}
.lesson {display:grid;grid-template-columns:minmax(0,1fr) 405px;gap:23px}
.plot {min-width:0;align-self:center}
.fit .graph {width:100%;height:auto;touch-action:none}
.graph text {font-size:21px}
.pad {cursor:crosshair;touch-action:none}
.scores {display:flex;flex-direction:column;font-variant-numeric:tabular-nums}
.head,.scores .row {display:grid;grid-template-columns:1.2fr 1fr 1fr .8fr;text-align:right;align-items:center;padding:5px 9px;font-size:21px}
.scores span:first-child{text-align:left}
.head {border-bottom:2px solid #21389a;color:#18398d;font-weight:600}
.scores .row {width:100%;height:35px;border:0;border-radius:0;border-bottom:1px solid #d1daec;color:#23395c;flex-grow:1;background:white}
.scores .row:hover {background:#edf2ff}
.scores .row[aria-pressed=true] {color:#9d3c00;background:#fff1e6;box-shadow:inset 4px 0 #c14b06;font-weight:700}
.progress {font-size:20px;margin:9px 0 6px}
.track {height:4px;background:#dfe6f4}
.track div {height:100%;background:#2146b8}
.buttons {margin-top:13px}
.buttons button {flex:1}
.hint {border-top:1px solid #c9d5e8;padding-top:12px;margin-top:6px;text-align:center;font-size:22px;color:#163886}
.duel .lesson {grid-template-columns:437px 1fr;gap:8px 10px}
.duel .deep {margin-left:15px;border-top:4px dotted #00765f}
.duel .scores {grid-column:1/-1;display:grid;grid-template-columns:auto 1fr 300px;gap:22px;align-items:center}
.duel .buttons,.duel .progress {margin:0}
.duel .hint {padding-top:8px;margin-top:10px}
.duel .graph text {font-size:24px}
.twins {display:grid;grid-template-columns:1fr 1fr;align-items:center;text-align:center;gap:8px}
.network {min-width:0;font-variant-numeric:tabular-nums}
.network + .network {border-left:1px solid #ccd5e8}
.netlabel,.neterror {font-size:22px;font-weight:600}
.duel .circuit {width:100%;height:217px;display:block}
.duel .circuit text {font-size:19px;font-style:italic}
.netread {display:flex;align-items:baseline;justify-content:center;gap:16px;font-size:19px;margin:2px 0}
.twins.expanded .netread {flex-direction:column;align-items:center;gap:2px;margin:8px 0}
.probe {display:flex;align-items:center;gap:10px;font-size:20px;margin-left:30px}
.probe input {flex:1;min-width:0;accent-color:#21389a;cursor:ew-resize;touch-action:none}
.probe span {width:52px;font-variant-numeric:tabular-nums}
.duel .circuit .weight-number {font:600 16px Calibri,Arial,sans-serif;fill:#162b46;stroke:white;stroke-width:4px;paint-order:stroke;stroke-linejoin:round;font-variant-numeric:tabular-nums}
.duel .circuit .bias-number {font:600 15px Calibri,Arial,sans-serif;fill:currentColor;stroke:white;stroke-width:4px;paint-order:stroke;font-variant-numeric:tabular-nums}
.network {cursor:zoom-in}
.network:focus-visible {outline:2px solid #2047ba}
.network small {font-size:.78em}
.twins.expanded {grid-template-columns:1fr}
.twins.expanded .network {cursor:zoom-out;border:none;display:grid;grid-template-columns:1fr 130px;align-items:center;grid-template-rows:1fr auto 1fr}
.twins.expanded .circuit {grid-column:1;grid-row:1/4;height:300px;max-height:none}
.twins.expanded .netlabel {align-self:end}
.twins.expanded .neterror {align-self:start;font-size:20px}
</style>
