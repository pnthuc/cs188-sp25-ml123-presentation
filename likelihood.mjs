// Six emails. Group x=0 has two spam labels, group x=1 has one.
export const peakW = -2*Math.LN2, peakB = Math.LN2
export const floor = -4.5
const softplus = x => Math.max(x,0) + Math.log1p(Math.exp(-Math.abs(x)))
const sigmoid = x => 1/(1+Math.exp(-x))
export function logL(w,b) {
  return 2*b + (w+b) - 3*(softplus(b) + softplus(w+b))
}
export function gradient(w,b) {
  const g1 = 1-3*sigmoid(w+b)
  return [g1, 2-3*sigmoid(b)+g1]
}
export const summit = logL(peakW,peakB)
export const scale = 72, vertical = 34
export const X = w => 341+scale*w
export const Y = b => 192-scale*b

function point(w,b) {
  const [gw,gb]=gradient(w,b)
  return {w,b,z:logL(w,b),gw,gb}
}

// Strict concavity gives one crossing per ray out from the maximum.
// The first ray passes through (0,0).
function contour(level) {
  const n=1440
  return Array.from({length:n}, (_,i) => {
    const angle = Math.atan2(-peakB,-peakW) + 2*Math.PI*i/n
    const dw = Math.cos(angle), db = Math.sin(angle)
    let lo = 0, hi = 1
    const at = r => logL(peakW+r*dw,peakB+r*db)
    while (at(hi) > level) hi *= 2
    for (let k=0;k<48;k++) {
      const r = (lo+hi)/2
      if (at(r)>level) lo=r
      else hi=r
    }
    return point(peakW+lo*dw,peakB+lo*db)
  })
}

export const levels = [floor, logL(0,0), -4, -3.87].map((value,i) => ({
  value, fill:['#e2efff','#9ddaff','#51d4c3','#ffe17a'][i], curve:contour(value)
}))

// The projection of each convex hypograph above a cut is convex.
// Its boundary consists of the cut and the tangent outline above that cut.
function hull(points) {
  points.sort((p,q)=>p[0]-q[0] || p[1]-q[1])
  const half = coords => {
    const out=[]
    for (const p of coords) {
      while (out.length>1) {
        const a=out[out.length-2], b=out[out.length-1]
        if ((b[0]-a[0])*(p[1]-a[1]) > (b[1]-a[1])*(p[0]-a[0])) break
        out.pop()
      }
      out.push(p)
    }
    out.pop()
    return out
  }
  return half(points).concat(half(points.reverse()))
}

export function cameraAt(progress) {
  const tilt=1-progress, yaw=0.22*tilt, pitch=1.19*tilt
  const a=Math.cos(yaw), c=-Math.sin(yaw)
  const cos=Math.cos(pitch), sin=Math.sin(pitch)
  const b=-c*cos, d=a*cos
  const cx=X(peakW), cy=Y(peakB)
  const tx=cx+tilt*(240-cx)-a*cx-c*cy
  const ty=cy+tilt*(211-cy) + 14*Math.sin(Math.PI*tilt)-b*cx-d*cy
  const height=z=>sin*vertical*(z-floor)
  const project=(x,y,z)=>[a*x+c*y+tx,b*x+d*y+ty-height(z)]
  const screen=p=>project(X(p.w),Y(p.b),p.z)
  // Surface normal dotted with the viewing direction. Back-facing
  // points are occluded because the log likelihood is strictly concave.
  const facing=p=>scale*cos+sin*vertical*(c*p.gw+a*p.gb)
  const outline=[]
  if (sin>0 && scale*cos < sin*vertical*(2*c+3*a)) {
    // Solve facing=0 for p0 given p1, then invert both sigmoids.
    const k=scale*cos/(vertical*sin)
    const lo=Math.max(0,(c+k)/(3*(a+c)))
    const hi=Math.min(1,(3*a+c+k)/(3*(a+c)))
    const logit=p=>Math.log(p/(1-p))
    for (let i=1;i<1800;i++) {
      const p1=lo+(hi-lo)*i/1800
      const p0=(3*a+c+k-3*(a+c)*p1)/(3*a)
      const bias=logit(p0)
      const p=point(logit(p1)-bias,bias)
      if (p.z>=floor) outline.push(p)
    }
  }
  return {project,screen,facing,outline}
}

const grid=[]
for (let w=-3.5;w<=0.5;w+=0.5)
  grid.push(Array.from({length:351},(_,i)=>point(w,-1+i/100)))
for (let b=-0.5;b<=2;b+=0.5)
  grid.push(Array.from({length:501},(_,i)=>point(-4+i/100,b)))

export function surface(cam,showGrid) {
  const format=p=>p[0].toFixed(4)+','+p[1].toFixed(4)
  function visiblePath(points,closed=false) {
    let path='',pen=false
    for (let i=0;i<points.length+Number(closed);i++) {
      const p=points[i%points.length]
      if (cam.facing(p)<0 || (!closed && p.z<floor)) {pen=false;continue}
      path+=(pen?'L':'M')+format(cam.screen(p))
      pen=true
    }
    return path
  }
  const bands=levels.map(({value,curve,fill})=>{
    const coords=curve.map(cam.screen)
    const rim=cam.outline.filter(p=>p.z>=value).map(cam.screen)
    const boundary=rim.length ? hull(coords.concat(rim)) : coords
    return {value,fill,points:boundary.map(format).join(' '),line:visiblePath(curve,true)}
  })
  return {bands,grid:showGrid?grid.map(line=>visiblePath(line)).join(''):''}
}
