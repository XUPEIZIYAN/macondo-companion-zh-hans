const tj=require('topojson-client'),fs=require('fs');
function paths(file,obj,box,W,H,dec){
  const t=JSON.parse(fs.readFileSync(require.resolve('world-atlas/package.json').replace('package.json','')+file));
  const f=tj.feature(t,t.objects[obj]);
  const [x0,x1,y0,y1]=box, pad=.6;
  const px=l=>((Math.min(Math.max(l,x0-pad),x1+pad)-x0)/(x1-x0)*W), py=l=>((y1-Math.min(Math.max(l,y0-pad),y1+pad))/(y1-y0)*H);
  let out=[];
  const polys=f.features.flatMap(g=>g.geometry.type==='Polygon'?[g.geometry.coordinates]:g.geometry.coordinates);
  for(const poly of polys)for(const ring of poly){
    let bx=[1e9,-1e9,1e9,-1e9];for(const[a,b]of ring){bx[0]=Math.min(bx[0],a);bx[1]=Math.max(bx[1],a);bx[2]=Math.min(bx[2],b);bx[3]=Math.max(bx[3],b);}
    if(bx[1]<x0-pad||bx[0]>x1+pad||bx[3]<y0-pad||bx[2]>y1+pad)continue;
    let s='',lx=-1e9,ly=-1e9;for(const[a,b]of ring){const X=px(a),Y=py(b);if(Math.hypot(X-lx,Y-ly)<1.6)continue;s+=(s?'L':'M')+X.toFixed(dec)+' '+Y.toFixed(dec);lx=X;ly=Y;}
    out.push(s+'Z');
  }
  return out.join('');
}
const R=paths('land-10m.json','land',[-75.5,-71.4,9.85,12.55],1000,Math.round(1000*(2.7/4.1)/Math.cos(11.2*Math.PI/180)),1);
const Wd=paths('land-110m.json','land',[-180,180,-58,80],1000,383,0);
fs.writeFileSync('src/geo.js',`const GEO_REGION=${JSON.stringify(R)};const GEO_WORLD=${JSON.stringify(Wd)};`);
console.log(R.length,Wd.length, Math.round(1000*(2.7/4.1)/Math.cos(11.2*Math.PI/180)));
