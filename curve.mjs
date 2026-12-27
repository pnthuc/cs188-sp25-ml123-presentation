// Scalar regression on a stroke rescaled to [-1, 1]. Each pair is
// [hidden layer count, neurons per hidden layer]. The output is linear.
export const modes = [
  { name:'Rộng vs sâu', sizes:[[1,1000],[2,53],[3,38],[4,30]] },
  { name:'Độ rộng', sizes:[1,3,10,50,1000].map(w=>[1,w]) },
  { name:'Độ sâu', sizes:[1,2,3,5,10].map(d=>[d,10]) }
]
export const duelSizes = [[1,8],[4,2]]
export const epochs = 1200
export const tolerance = .04

export function createNet(depth, width) {
  // Reproducible initial weights. Shared first-layer hinges at fixed width.
  let seed=731
  function random(){
    seed = (Math.imul(1664525,seed)+1013904223)>>>0
    return seed/4294967296
  }
  const layers=[]
  let count=0
  for(let l=0;l<=depth;l++){
    const n=l===0?1:width, size=l===depth?1:width
    const p=new Float64Array(size*(n+1))
    const buffer=()=>new Float64Array(p.length)
    for(let j=0;j<size;j++){
      const k=j*(n+1)
      if(l===0){
        const knot=width===1 ? 0 : (width===2 ? .30:1.9)*(j/(width-1)-.5)
        p[k]=(j%2?-2:2)
        p[k+1]=-knot*p[k]
      }else if(l===depth){
        for(let i=0;i<n;i++) p[i]=.04*Math.cos(i*2.4)/Math.sqrt(n)
      }else if(width===2){
        // Keep both signal paths open in the narrow stack at initialization.
        for(let i=0;i<n;i++) p[k+i]=(i===j?1:0)+.3*(random()-.5)
        p[k+n]=.025
      }else{
        for(let i=0;i<n;i++) p[k+i]=(2*random()-1)*Math.sqrt(6/n)
        p[k+n]=.025
      }
    }
    count+=p.length
    layers.push({n,size,p,g:buffer(),m:buffer(),v:buffer(),
      out:new Float64Array(size),delta:new Float64Array(size)})
  }
  return {depth,width,count,layers,epoch:0}
}

export function predict(net,x){
  const {layers,width,depth}=net
  const first=layers[0]
  for(let i=0;i<width;i++) first.out[i]=Math.max(0,first.p[2*i]*x+first.p[2*i+1])
  for(let l=1;l<=depth;l++){
    const input=layers[l-1].out
    const {p,out,size}=layers[l]
    let k=0
    for(let j=0;j<size;j++){
      let sum=0
      for(let i=0;i<width;i++) sum+=p[k++]*input[i]
      sum+=p[k++]
      out[j]=l===depth?sum:Math.max(0,sum)
    }
  }
  return layers[depth].out[0]
}

export function measure(net,points){
  let total=0
  const values=points.map(([x,y])=>{
    const prediction=predict(net,x)
    total+=(prediction-y)**2
    return prediction
  })
  const weights = net.depth*net.width===8 ? net.layers.map(l=>l.p.slice()) : undefined
  return {count:net.count,values,rmse:Math.sqrt(total/points.length),weights}
}

// Accumulate full-batch MSE gradients before changing any parameter.
export function backward(net,points){
  const {layers,width,depth}=net
  for(const layer of layers) layer.g.fill(0)
  for(const [x,y] of points){
    layers[depth].delta[0]=2*(predict(net,x)-y)/points.length
    for(let l=depth;l>0;l--){
      const prev=layers[l-1]
      const {p,g,delta,out,size}=layers[l]
      prev.delta.fill(0)
      for(let j=0;j<size;j++){
        if(l!==depth && out[j]<=0) continue
        let k=j*(width+1)
        const d=delta[j]
        for(let i=0;i<width;i++){
          g[k]+=d*prev.out[i]
          prev.delta[i]+=d*p[k++]
        }
        g[k]+=d
      }
    }
    const first=layers[0]
    for(let j=0;j<width;j++) if(first.out[j]>0){
      first.g[2*j]+=first.delta[j]*x
      first.g[2*j+1]+=first.delta[j]
    }
  }
}

export function train(net,points){
  backward(net,points)
  const t=++net.epoch
  const lr=.028*(.15+.85*Math.cos(Math.PI*t/(2*epochs))**2)
  const rate=lr*Math.sqrt(1-.999**t)/(1-.9**t)
  for(let l=0;l<=net.depth;l++){
    const {p,g,m,v,n}=net.layers[l]
    const layerRate=rate/(l===0?4:Math.sqrt(n))
    for(let k=0;k<p.length;k++){
      m[k]=.9*m[k]+.1*g[k]
      v[k]=.999*v[k]+.001*g[k]**2
      const step=l===net.depth && k===n?rate:layerRate
      p[k]-=step*m[k]/(Math.sqrt(v[k])+1e-8)
    }
  }
}

export function choose(errors,matchBudget){
  const enough=errors.findIndex(e=>e<=tolerance)
  return !matchBudget && enough>=0 ? enough : errors.indexOf(Math.min(...errors))
}

