export const data = [[0,0],[1,1],[0,1],[1,0]]
export const init = () => [1,-1,-.15,-1,1,-.15,.6,.6,-.2]

export function forward(weights, nonlinear, x, y) {
  const [a,b,c,d,e,f,u,v,t] = weights
  const g = nonlinear === 'relu' ? z => Math.max(0,z) : nonlinear ? Math.tanh : z => z
  const h = g(a*x+b*y+c), k = g(d*x+e*y+f)
  const z = u*h+v*k+t
  const exp = Math.exp(-Math.abs(z))
  return {h,k,z,p:z>=0 ? 1/(1+exp) : exp/(1+exp)}
}

export function logProb(z, label) {
  const margin = label ? z : -z
  return Math.min(0,margin) - Math.log1p(Math.exp(-Math.abs(margin)))
}

export function gradient(weights, nonlinear) {
  const sum = Array(9).fill(0)
  for (const [x,y] of data) {
    const {h,k,p} = forward(weights, nonlinear, x, y)
    const r = (x^y)-p
    const dh = r*weights[6]*(nonlinear === 'relu' ? Number(h>0) : nonlinear ? 1-h*h : 1)
    const dk = r*weights[7]*(nonlinear === 'relu' ? Number(k>0) : nonlinear ? 1-k*k : 1)
    const partials = [dh*x,dh*y,dh,dk*x,dk*y,dk,r*h,r*k,r]
    partials.forEach((value,j) => sum[j]+=value)
  }
  return sum.map(v => v/data.length)
}

export function step(weights, nonlinear, alpha=1) {
  const grad = gradient(weights, nonlinear)
  return weights.map((w,j) => w+alpha*grad[j])
}
