import {createNet, epochs, train, measure} from './curve.mjs'

// Train off the UI thread. Only charge each network for its own updates.
let nets, points, times, timer, last, elapsed, lastReport
function run(){
  const now=performance.now()
  elapsed+=Math.min(100,now-last)
  last=now
  const target=Math.floor(epochs*Math.min(1,elapsed/8000)**2)
  const start=nets[0].epoch
  const end=Math.min(target,start+8)
  if(end>start){
    for(let i=0;i<nets.length;i++){
      const before=performance.now()
      for(let t=start;t<end;t++) train(nets[i],points)
      times[i]+=performance.now()-before
    }
    if(now-lastReport>=65 || end===epochs){
      report()
      lastReport=now
    }
  }
  if(end<epochs) timer=setTimeout(run, end<target?0:12)
}

function report(){
  postMessage({epoch:nets[0].epoch, times, scores:nets.map(net=>measure(net,points))})
}

// One clock for both contestants. Use movement of the predictions, not
// the loss level: a plateau can occur even if the fit is poor.
let previous, motion, due
function duelFrame(){
  const now=performance.now()
  elapsed+=Math.min(60,now-last)
  last=now
  let changed=false
  while(elapsed>=due && nets[0].epoch<epochs){
    let maxChange=0
    for(let i=0;i<nets.length;i++){
      const before=performance.now()
      train(nets[i],points)
      times[i]+=performance.now()-before
      const next=measure(nets[i],points)
      const squareDiff=next.values.reduce((sum,y,j)=>sum+(y-previous[i].values[j])**2,0)
      maxChange=Math.max(maxChange,Math.sqrt(squareDiff/points.length))
      previous[i]=next
    }
    motion=Math.max(maxChange,motion*.8)
    const delay=3.5+400*motion**2/(motion**2+.028**2)
    due+=delay
    changed=true
  }
  if(changed) postMessage({epoch:nets[0].epoch,times,scores:previous})
  if(nets[0].epoch<epochs) timer=setTimeout(duelFrame,Math.max(16,Math.min(48,due-elapsed)))
}

self.onmessage=({data})=>{
  clearTimeout(timer)
  if(data.sizes){
    nets=data.sizes.map(([d,w])=>createNet(d,w))
    points=data.points
    times=nets.map(()=>0)
    elapsed=0
    previous=data.duel ? nets.map(n=>measure(n,points)) : null
    motion=0
    due=350
  }
  if(data.pause){report();return}
  lastReport=last=performance.now()
  if(previous) duelFrame()
  else run()
}

