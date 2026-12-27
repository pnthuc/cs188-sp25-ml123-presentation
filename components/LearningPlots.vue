<script setup lang="ts">
defineProps<{kind:string}>()
const curves = [
 ['ReLU', 'max(0, t)', 'Không khả vi tại 0', (x:number)=>Math.max(0,x), 26],
 ['Tanh', '(eᵗ − e⁻ᵗ)/(eᵗ + e⁻ᵗ)', 'Giá trị trong (−1, 1)', Math.tanh, 58],
 ['Sigmoid', '1/(1 + e⁻ᵗ)', 'Giá trị trong (0, 1)', (x:number)=>1/(1+Math.exp(-x)), 95]
] as const
const series=[[.65,.48,.35,.26,.18],[.67,.53,.44,.47,.52]]
const Y=(loss:number)=>320-360*loss
</script>
<template>
<svg v-if="kind==='activation'" viewBox="0 0 1032 244" role="img" aria-label="Ba hàm kích hoạt trên đoạn từ âm 4 đến 4">
 <g v-for="([name,formula,detail,f,k],j) in curves" :key="name" :transform="'translate('+(172+344*j)+' 0)'">
  <text y="23" text-anchor="middle" fill="#2226a3">{{name}} · {{formula}}</text>
  <g :transform="'translate(0 '+[150,119,160][j]+')'">
   <path d="M-136 0H136" class="axis"/>
   <path :d="'M0 '+(-k- (j===0?82:13))+'V'+(j===1?70:30)" class="axis"/>
   <text x="-24" :y="-k+6">1</text><text x="-20" y="22">0</text>
   <text x="142" y="6">t</text><text x="-141" y="23">−4</text><text x="121" y="23">4</text>
   <path :d="'M-5 '+(-k)+'h10'" stroke="#333"/>
   <polyline :points="Array.from({length:161},(_,i)=>[(i-80)*1.6,-k*f(i/20-4)].join(',')).join(' ')" stroke="#1649b5" stroke-width="4" fill="none"/>
  </g>
  <text y="231" text-anchor="middle">{{detail}}</text>
 </g>
</svg>
<svg v-else viewBox="0 0 500 345" role="img" aria-label="Loss minh họa, kiểm định tốt nhất ở epoch 3, dừng ở 5">
 <text x="0" y="23">Loss</text><text x="90" y="23" fill="#1649b5">● Train</text><text x="210" y="23" fill="#b4490b">■ Validation</text>
 <path d="M59 38V290H469" class="axis"/>
 <g v-for="k in [2,4,6]" :key="k"><path :d="'M59 '+Y(k/10)+'h411'" stroke="#ccd4e6"/><text x="12" :y="Y(k/10)+6">0,{{k}}</text></g>
 <path d="M270 161V290M450 133V290" stroke="#666" stroke-dasharray="6 4"/>
 <g v-for="(line,j) in series" :key="j" :fill="j?'#b4490b':'#1649b5'">
  <polyline :points="line.map((v,i)=>[90+i*90,Y(v)].join(',')).join(' ')" :stroke="j?'#b4490b':'#1649b5'" stroke-width="4" fill="none"/>
  <g v-for="(v,i) in line" :key="i" :transform="'translate('+(90+i*90)+' '+Y(v)+')'">
   <rect v-if="j" x="-6" y="-6" width="12" height="12"/><circle v-else r="6"/>
  </g>
 </g>
 <text x="220" y="126">Tốt nhất</text><text x="404" y="107">Dừng</text>
 <text v-for="n in 5" :key="n" :x="90*n-6" y="314">{{n}}</text>
 <text x="137" y="341">Epoch · Số liệu minh họa</text>
</svg>
</template>
