<script setup lang="ts">
import { computed, ref } from 'vue'
import katex from 'katex'
const alpha = ref(1)
const path = ref([0])
const b = computed(() => path.value[path.value.length - 1])
const prob = (t:number) => 1/(1+Math.exp(-t))
const score = (t:number) => -2*Math.log1p(Math.exp(-t))-Math.log1p(Math.exp(t))
const grad = computed(() => 2-3*prob(b.value))
const next = computed(() => b.value+alpha.value*grad.value)
const x = (t:number) => 54+57*(t+4)
const y = (t:number) => 45+39*(-score(t)-1.8)
const curve = Array.from({length:181},(_,i)=>[x(i/20-4),y(i/20-4)].join(',')).join(' ')
const fmt = (v:number) => v.toFixed(3).replace('.',',').replace('-','−')
const num = (v:number) => v.toFixed(3).replace(/^-0\.000$/, '0.000').replace('.', '{,}')
const math = (tex:string) => katex.renderToString(tex, { displayMode: false })
function reset(a:number) {alpha.value=a;path.value=[0]}
</script>
<template>
<div class="labrow">
<svg viewBox="0 0 600 380" role="img" aria-label="Log-likelihood theo b. Chấm cam biểu diễn bước hiện tại.">
 <path d="M54 24V320H577" class="axis"/>
 <text x="8" y="25">ℓ(b)</text><text x="572" y="349">b</text>
 <g v-for="t in [-4,-2,0,2,4]" :key="t"><text :x="x(t)" y="349" text-anchor="middle">{{String(t).replace('-','−')}}</text></g>
 <g v-for="v in [2,4,6,8]" :key="v"><path :d="'M54 '+(45+39*(v-1.8))+'h515'" stroke="#dae0ed"/><text x="14" :y="52+39*(v-1.8)">−{{v}}</text></g>
 <polyline :points="curve" fill="none" stroke="#1846bc" stroke-width="4"/>
 <path :d="'M'+x(Math.log(2))+' 53V320'" stroke="#526387" stroke-dasharray="6 5"/>
 <text :x="x(Math.log(2))" y="29" text-anchor="middle">Đỉnh tại b ≈ 0,693</text>
 <polyline :points="path.map(t=>[x(t),y(t)].join(',')).join(' ')" fill="none" stroke="#bb490b" stroke-width="2"/>
 <circle v-for="(t,i) in path" :key="i" :cx="x(t)" :cy="y(t)" r="5" fill="#bd480d"/>
 <circle :cx="x(b)" :cy="y(b)" r="9" fill="#bd480d" stroke="white" stroke-width="2"/>
</svg>
<div aria-live="polite">
<h3>Chọn <span v-html="math('\\alpha')" /> để bắt đầu lại</h3>
<div class="actions"><button v-for="a in [0.1,1,4]" :key="a" :aria-pressed="alpha===a" @click.stop="reset(a)">{{String(a).replace('.',',')}}</button></div>
<p style="color:#a33e08">{{alpha===0.1?'Bước ngắn → tiến chậm về đỉnh.':alpha===1?'Các bước ngắn dần khi gần đỉnh.':'Bước quá dài → dao động quanh đỉnh.'}}</p>
<p>Bước {{path.length-1}}　 <span v-html="math('b=' + num(b))" /><br><span v-html="math('p=' + num(prob(b)))" />　 <span v-html="math('\\ell=' + num(score(b)))" /></p>
<p>Độ dốc <span v-html="math('\\ell\'(b)=2-3p=' + num(grad))" /><br><strong v-html="math('b_{\\text{mới}}\\approx ' + num(next))" /></p>
<div class="actions"><button class="go" @click.stop="path.push(next)">Đi một bước</button><button @click.stop="reset(alpha)">Đặt lại</button></div>
</div>
</div>
</template>
