<script setup lang="ts">
import { computed, ref } from 'vue'

const words = ['nhận', 'quà', 'ngay', 'lịch']
const classes = [
  { name: 'Thư rác', counts: [4, 5, 0, 1] },
  { name: 'Thư thường', counts: [1, 1, 2, 6] },
]
const extra = ref(false)
const k = ref(0)
const message = computed(() => words.slice(0, extra.value ? 3 : 2).join(' '))
const rows = computed(() => classes.map(({name, counts}) => {
  const total = counts.reduce((a,b) => a+b, 0)
  const denominator = total + k.value * words.length
  const factors = counts.slice(0, extra.value ? 3 : 2).map(c => c+k.value)
  const score = factors.reduce((s,c) => s * c / denominator, 0.5)
  return {name, denominator, factors, score}
}))
const prob = computed(() => {
  const [spam, ham] = rows.value
  return spam.score / (spam.score + ham.score)
})
const fmt = (n:number, d=5) => n.toFixed(d).replace('.', ',')
function reset() {
  extra.value = false
  k.value = 0
}
</script>

<template>
  <div class="mail-lab">
    <div class="controls" @mousedown.prevent>
      <span>Thư thử nghiệm <strong>“{{message}}”</strong></span>
      <button @click.stop="extra = !extra">{{extra ? 'Bỏ' : 'Thêm'}} “ngay”</button>
      <div class="choices" role="group" aria-label="Hệ số làm trơn">
        Làm trơn <i>k</i> =
        <button v-for="value in [0,1,100]" :key="value"
          :aria-pressed="k===value" @click.stop="k=value">{{value}}</button>
      </div>
      <button @click.stop="reset">Đặt lại</button>
    </div>

    <div class="columns">
      <section>
        <h3>Số lượt từ trong tập huấn luyện</h3>
        <table>
          <thead><tr><th>Từ</th><th v-for="c in classes" :key="c.name">{{c.name}}</th></tr></thead>
          <tbody>
            <tr v-for="(word,i) in words" :key="word" :class="{focus:extra && i===2}">
              <td>{{word}}</td>
              <td v-for="c in classes" :key="c.name">{{c.counts[i]}}</td>
            </tr>
          </tbody>
        </table>
        <div>Mỗi lớp có 10 lượt từ. Với số đếm <i>c</i>, xác suất của từ trong lớp là</div>
        <div class="formula">(c + k) / (10 + 4k)</div>
      </section>

      <section aria-live="polite">
        <h3>Tính điểm cho từng lớp</h3>
        <div v-for="row in rows" :key="row.name" class="calculation">
          <div>{{row.name}}</div>
          <div class="product">
            0,5
            <template v-for="(count,i) in row.factors" :key="i">
              × <span class="fraction" :class="{accent: i===2}"><span>{{count}}</span><span>{{row.denominator}}</span></span>
            </template>
            ≈ <b>{{fmt(row.score)}}</b>
          </div>
        </div>
        <div class="result">
          <span>P(thư rác ∣ thư) = </span>
          <span class="fraction ratio">
            <span>Điểm thư rác</span>
            <span>Tổng hai điểm</span>
          </span>
          <span>≈</span>
          <strong>{{fmt(prob*100,1)}}%</strong>
        </div>
        <div class="rail"><div :style="{width:prob*100+'%'}"></div></div>
        <div class="hint" v-if="!extra">Nếu thêm “ngay”, thừa số nào sẽ bằng 0 khi k = 0?</div>
        <div class="hint" v-else-if="k===0">“ngay” chưa xuất hiện trong thư rác. Tích bên đó bằng 0. Thử k = 1.</div>
        <div class="hint" v-else-if="k===1">Xác suất của “ngay” trong thư rác tăng từ 0 lên 1/14. Thử tiếp k = 100.</div>
        <div class="hint" v-else>Hai lớp có xác suất từng từ gần 1/4. Dự đoán tiến gần mức ban đầu 50%.</div>
      </section>
    </div>
  </div>
</template>

<style scoped>
.mail-lab { font-size:21px; line-height:1.24; font-variant-numeric:tabular-nums }
.controls,.choices,.result,.product {display:flex;align-items:center}
.controls {justify-content:space-between; border-bottom:1px solid #bdc8e3;padding-bottom:16px}
.controls>span {width:310px;font-size:22px}
.choices {gap:8px}
.mail-lab button {font:inherit;padding:5px 12px;min-width:48px}
.columns {display:grid;grid-template-columns:425px 1fr;gap:54px}
.mail-lab h3 {font-size:25px;margin:17px 0 10px}
.mail-lab table {margin:8px 0 14px}
.slidev-layout .mail-lab table :is(td,th) {padding:5px 9px}
.mail-lab tr :not(:first-child) {text-align:center}
.focus {background:#fff2e6;color:#9c3a07}
.formula,.product {font-family:Cambria,serif;font-size:25px}
.formula {text-align:center;margin-top:9px;font-style:italic}
.calculation {display:grid;grid-template-columns:119px 1fr;align-items:center;height:76px}
.product {gap:9px;white-space:nowrap}
.product b {font-weight:400}
.fraction {display:inline-flex;flex-direction:column;text-align:center;line-height:1.1;min-width:31px}
.fraction span:first-child {border-bottom:1.5px solid}
.accent {color:#a33906}
.result {justify-content:space-between;font-size:24px;margin:14px 0 7px}
.ratio {font-size:20px}
.result strong {font-size:32px}
.rail {height:8px;background:#dce2f0}
.rail div {height:100%;background:#1c42ae}
.hint {margin-top:14px}
</style>
