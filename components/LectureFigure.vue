<script setup lang="ts">
defineProps<{kind:string}>()
const sigmoid=Array.from({length:201},(_,i)=>[48+i*2.4,305-260/(1+Math.exp(5-i/20))].join(',')).join(' ')
const points=[[0,0],[1,1],[1,0],[0,1]]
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
<text x="16" y="52">1</text><text x="4" y="181">0,5</text><text x="18" y="311">0</text><text x="16" y="19">p</text><text x="546" y="321">z</text>
<text v-for="z in [-4,-2,0,3,5]" :key="z" :x="288+48*z" y="334" text-anchor="middle">{{z}}</text>
</svg>
<svg v-else-if="kind==='xor'||kind==='hidden'" viewBox="0 0 460 370" role="img" :aria-label="kind==='xor'?'Hai đường chéo nối các điểm cùng lớp cắt nhau':'Hai lớp tách được trong không gian ẩn'">
<path d="M84 16V296H398" class="axis"/>
<path v-if="kind==='xor'" d="M84 296L330 50M84 50L330 296" stroke="#586477" stroke-width="3" stroke-dasharray="8 6"/>
<g v-else><path d="M58 147L233 322" stroke="#202631" stroke-width="3"/><text x="183" y="199">h₁ + h₂ = 0,5</text><text x="107" y="279">2 mẫu</text></g>
<text x="77" y="332">0</text><text x="324" y="332">1</text><text x="49" y="57">1</text><text x="43" y="22">{{kind==='xor'?'x₂':'h₂'}}</text><text x="400" y="321">{{kind==='xor'?'x₁':'h₁'}}</text>
<g v-for="([a,b],i) in points" :key="i" :transform="'translate('+(84+246*(kind==='hidden'?Math.max(0,a-b):a))+' '+(296-246*(kind==='hidden'?Math.max(0,b-a):b))+')'">
<circle v-if="a!==b" r="14" fill="#2149bc"/><rect v-else x="-13" y="-13" width="26" height="26" fill="#b4490b"/>
</g>
</svg>
<svg v-else-if="kind==='network'||kind==='linear'" viewBox="0 0 1000 232" role="img" aria-label="Từ hai đầu vào qua điểm số và sigmoid đến xác suất">
<g v-for="(name,i) in stages" :key="name"><text v-if="i!==1||kind==='network'" :x="[98,407,693,905][i]" y="25" text-anchor="middle">{{name}}</text></g>
<g fill="none" stroke="#6b7f9d" stroke-width="2.5">
<path v-if="kind==='network'" d="M98 86L407 86L693 135M98 186L407 186L693 135M98 86L407 186M98 186L407 86"/>
<path v-else d="M98 86L693 135L98 186"/>
<path d="M693 135H903"/><path d="M857 128L869 135L857 142" fill="#6b7f9d"/>
</g>
<g v-for="i in [1,2]" :key="i">
<circle cx="98" :cy="i*100-14" r="33" fill="white" stroke="#1945b5" stroke-width="3"/>
<text x="98" :y="i*100-6" text-anchor="middle">{{i===1?'x₁':'x₂'}}</text>
<g v-if="kind==='network'"><circle cx="407" :cy="i*100-14" r="33" fill="#fff2eb" stroke="#b4490b" stroke-width="3"/><text x="407" :y="i*100-6" text-anchor="middle">{{i===1?'h₁':'h₂'}}</text></g></g>
<g v-if="kind==='network'" fill="#183b99" text-anchor="middle">
<text x="238" y="67">a₁₁, a₁₂</text><text x="238" y="213">a₂₁, a₂₂</text>
<text v-for="i in 2" :key="i" x="476" :y="i===1?69:212">{{i===1?'c₁, g':'c₂, g'}}</text>
<text x="565" y="92">v₁</text><text x="565" y="193">v₂</text><text x="693" y="85">+ b</text>
</g>
<circle cx="693"  cy="135" r="33" fill="white" stroke="#1945b5" stroke-width="3"/>
<text x="693" y="142" text-anchor="middle">z</text><text x="795" y="118" text-anchor="middle">σ</text>
<circle cx="905" cy="135" r="33" fill="#1945b5"/><text x="905" y="142" text-anchor="middle" fill="white">p</text>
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
