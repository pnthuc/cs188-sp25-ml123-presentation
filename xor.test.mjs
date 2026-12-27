import assert from 'node:assert/strict'
import { init, gradient, step, logProb, forward } from './xor.mjs'
const samples = [[0,0,0],[1,1,0],[0,1,1],[1,0,1]]
for (const mode of [false,true]) {
  const g = mode ? Math.tanh : x => x
  function objective([a,b,c,d,e,f,u,v,t]) {
    return samples.reduce((sum,[x,y,label])=>{
      const score = t+u*g(c+a*x+b*y)+v*g(f+d*x+e*y)
      return sum-Math.log(1+Math.exp((1-2*label)*score))/4
    },0)
  }
  let w = init(), maxError = 0
  for(let n=0;n<=1000;n++){
    const next = step(w,mode)
    assert(next.every(Number.isFinite))
    if([0,1,10,50].includes(n)){
      const grad = gradient(w,mode)
      for(let j=0;j<9;j++){
        const at = delta=>objective(w.map((v,i)=>i===j?v+delta:v))
        const diff = (at(1e-5)-at(-1e-5))/2e-5
        maxError = Math.max(maxError,Math.abs(diff-grad[j]))
        assert(Math.abs(next[j]-w[j]-diff)<1e-8)
      }
    }
    if(n===50){
      const probs=samples.map(([x,y])=>forward(w,mode,x,y).p)
      const correct=probs.filter((p,i)=>Number(p>=.5)===samples[i][2]).length
      console.log({mode,probs,correct,mean:objective(w),maxError})
      assert(mode?correct===4:correct<4)
    }
    w=next
  }
}
assert.equal(logProb(1000,0),-1000)
assert.equal(logProb(-1000,1),-1000)
