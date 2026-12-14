"use strict";
/* Moving stick-figure pictures: each move goes between a start pose and a finish pose.
   Pose = "head neck hip elbow hand knee foot" then optionally "| elbow hand knee foot" for the far side. */
const FIG=(()=>{
const FLOOR='<path d="M8 152H232" class="fl"/>';
const box=(x,y,w,h)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" class="kit"/>`;
const line=d=>`<path d="${d}" class="kitl"/>`;
const bench=(x,y,w=60)=>box(x,y,w,7)+line(`M${x+8} ${y+7}V152M${x+w-8} ${y+7}V152`);
const STAND='120,28 120,44 120,88 122,68 123,90 121,120 120,150';
const FRONT='120,26 120,42 120,90 100,62 92,86 110,120 106,150 | 140,62 148,86 130,120 134,150';

/* side-on standing variations */
const hingeB='166,56 152,62 106,92 154,86 155,108 122,120 116,150';
const squatA='120,28 120,44 120,88 134,64 134,48 122,120 120,150';
const squatB='134,56 128,72 100,114 142,92 140,76 134,122 118,150';
const toes='120,20 120,36 120,80 122,60 123,82 121,112 120,142';
/* floor work */
const supine=(legs,arms)=>`52,140 68,142 112,142 ${arms} ${legs}`;
const allFours='62,88 78,94 130,96 76,122 76,150 134,150 176,150';

const M={
bike:['152,44 144,58 108,96 162,76 180,84 142,100 134,128 | 162,76 180,84 120,130 108,134','152,44 144,58 108,96 162,76 180,84 134,128 110,132 | 162,76 180,84 142,100 136,128',line('M118 100L108 96M180 84L168 150M108 100L122 132L168 150M70 150H180')+'<circle cx="122" cy="132" r="18" class="kitl"/>'],
cross:['122,30 120,46 116,92 140,66 160,62 136,118 150,142 | 112,72 144,82 98,120 84,142','122,30 120,46 116,92 112,72 144,82 98,120 84,142 | 140,66 160,62 136,118 150,142',line('M160 40L150 150M70 150H190')],
circles:['120,26 120,42 120,90 92,42 64,42 110,120 106,150 | 148,42 176,42 130,120 134,150','120,26 120,42 120,90 94,30 72,14 110,120 106,150 | 146,30 168,14 130,120 134,150',''],
catcow:['66,104 80,94 128,76 78,122 76,150 134,150 176,150','64,74 80,90 128,108 78,120 76,150 134,150 176,150',''],
catsit:['146,44 130,56 106,108 138,82 150,104 148,110 148,150','122,36 112,52 108,108 126,82 148,106 148,110 148,150',bench(80,112)],
hinge:[STAND,hingeB,''],
openbook:['56,132 72,136 120,138 96,144 122,144 146,120 118,148 | 98,144 124,142 150,124 122,150','56,132 72,136 120,138 50,110 30,100 146,120 118,148 | 98,144 124,142 150,124 122,150',''],
turn:['120,28 120,46 120,92 92,66 112,62 110,122 104,150 | 148,66 128,62 130,122 136,150','118,28 120,46 120,92 96,52 74,56 112,122 104,150 | 122,72 104,60 132,122 136,150','','club'],
swingw:['128,32 122,48 108,90 140,66 118,68 118,120 114,150 | 100,62 128,70 126,120 124,150','134,36 124,50 108,90 108,62 126,50 118,120 114,150 | 98,54 112,44 126,120 124,150','','club'],
legpress:['62,62 72,76 100,122 84,102 96,124 118,86 148,100','60,62 70,76 98,122 82,102 94,124 132,110 172,92',line('M56 66L94 132H122M76 134V152M118 134V152'),'plate'],
sitstand:['112,56 104,72 96,110 128,82 150,88 130,112 128,150','120,28 120,44 120,88 136,66 156,62 124,120 122,150',bench(62,116,44)],
rdl:['120,28 120,44 120,88 121,66 122,90 122,120 120,150','170,60 156,66 100,90 154,90 152,112 122,118 116,150','','db'],
pullthrough:['158,60 144,66 102,92 122,86 98,100 126,120 122,150','124,28 122,44 120,90 124,68 120,92 122,120 122,150',box(20,20,10,132),'cable:30,140'],
bridge:[supine('140,118 156,150','88,148 112,150'),'52,140 68,140 108,112 88,148 112,150 146,110 156,150',''],
bridge2:[supine('140,118 156,150','88,148 112,150'),'52,140 68,141 110,126 88,148 112,150 144,114 156,150',''],
legcurl:['84,44 88,60 94,108 100,84 122,96 134,108 174,108','84,44 88,60 94,108 100,84 122,96 134,108 120,144',line('M72 52L80 112H122M96 114V152'),'pad'],
bandcurl:['116,30 116,46 116,90 138,66 160,70 114,120 112,150 | 138,66 160,70 118,120 120,150','116,30 116,46 116,90 138,66 160,70 114,120 112,150 | 138,66 160,70 118,120 92,104',line('M162 40V152')],
calf:[STAND,toes,line('M150 50V152M122 90H150')],
calfsit:['100,44 100,60 100,106 112,84 132,100 136,108 136,150','100,44 100,60 100,106 112,84 132,96 136,100 138,142',bench(74,110,40),'db'],
pallof:['120,28 120,44 120,90 100,62 118,68 108,120 104,150 | 140,62 122,68 132,120 136,150','120,28 120,44 120,90 134,58 160,58 108,120 104,150 | 140,66 160,60 132,120 136,150',box(16,20,10,132),'cable:26,60'],
deadbug:['52,140 68,142 116,142 68,116 68,90 116,108 146,108 | 72,116 72,90 122,108 152,108','52,140 68,142 116,142 46,134 22,132 144,134 176,136 | 72,116 72,90 122,108 152,108',''],
heeltap:['52,140 68,142 116,142 68,116 68,90 116,108 146,108 | 72,116 72,90 122,108 152,108','52,140 68,142 116,142 68,116 68,90 138,120 148,150 | 72,116 72,90 122,108 152,108',''],
birddog:[allFours+' | 80,122 80,150 138,150 180,150','62,88 78,94 130,96 52,92 26,90 164,96 198,96 | 80,122 80,150 134,150 176,150',''],
benchdog:['76,62 92,70 140,88 92,92 92,112 142,120 140,150 | 96,92 96,112 144,120 144,150','76,62 92,70 140,88 92,92 92,112 172,90 204,88 | 96,92 96,112 144,120 144,150',bench(70,114,44)],
chest:['86,44 88,60 90,108 72,76 100,74 124,112 124,150','86,44 88,60 90,108 114,66 142,66 124,112 124,150',line('M76 40V114H108M92 116V152'),'bar'],
incline:['96,42 108,54 134,94 124,70 150,78 150,122 164,150','120,54 132,64 148,100 134,92 150,78 158,124 164,150',line('M150 78H196M186 78V152')],
row:['96,46 108,60 100,108 128,82 154,84 134,104 166,128','90,44 92,60 96,108 72,84 100,86 132,104 166,128',bench(70,112)+box(212,60,10,92)+line('M168 118L174 144'),'cable:212,92'],
machinerow:['116,46 112,62 96,108 136,70 164,68 130,112 130,150','110,44 106,60 96,108 82,78 112,72 130,112 130,150',bench(72,112,44)+line('M124 62L130 108'),'bar'],
pulldown:['104,46 106,62 104,110 118,38 124,14 134,112 134,150','98,48 102,64 104,110 92,88 116,66 134,112 134,150',bench(82,114,42),'cable:128,2'],
press:['120,48 120,64 120,112 94,80 92,52 100,116 96,150 | 146,80 148,52 140,116 144,150','120,48 120,64 120,112 102,40 108,14 100,116 96,150 | 138,40 132,14 140,116 144,150',bench(92,116,56),'db2'],
landmine:['118,30 118,46 116,90 132,68 140,50 114,120 108,150 | 134,70 144,54 126,120 130,150','122,30 122,46 118,90 144,44 164,24 114,120 108,150 | 146,48 166,28 126,120 130,150','','cable:214,150'],
facepull:['110,28 110,44 110,90 136,48 162,52 104,120 98,150 | 136,52 162,56 116,120 122,150','108,28 108,44 108,90 92,36 116,30 104,120 98,150 | 94,40 118,36 116,120 122,150',box(214,10,10,142),'cable:214,30'],
apart:['120,26 120,42 120,90 118,60 108,52 110,120 106,150 | 122,60 132,52 130,120 134,150','120,26 120,42 120,90 92,46 64,46 110,120 106,150 | 148,46 176,46 130,120 134,150','','band'],
curl:[STAND,'120,28 120,44 120,88 122,68 138,52 121,120 120,150','','db'],
wrist:['96,42 102,58 90,106 108,88 140,102 130,108 132,150','96,42 102,58 90,106 108,88 136,86 130,108 132,150',bench(68,110,44),'db'],
towel:['120,28 120,44 120,90 108,66 116,78 112,120 108,150 | 132,66 124,62 128,120 132,150','120,28 120,44 120,90 108,66 116,62 112,120 108,150 | 132,66 124,78 128,120 132,150','','band'],
chop:['116,28 118,44 120,90 134,38 152,22 106,120 98,150 | 146,44 154,26 134,120 142,150','124,34 122,48 120,90 108,78 88,100 106,120 100,150 | 120,82 94,104 132,122 138,150',box(214,8,10,144),'cable:214,18'],
lift:['116,34 118,48 120,90 132,74 152,100 106,120 98,150 | 142,72 154,104 134,120 142,150','112,28 116,44 120,90 96,40 84,20 106,120 100,150 | 108,48 88,24 132,120 142,150',box(214,20,10,132),'cable:214,136'],
diag:['116,34 118,48 120,90 132,74 152,100 106,120 98,150 | 142,72 154,104 134,120 142,150','112,28 116,44 120,90 96,40 84,20 106,120 100,150 | 108,48 88,24 132,120 142,150','','db'],
toss:['116,32 116,48 114,92 100,70 84,86 100,120 92,150 | 108,74 88,90 128,120 140,150','128,32 124,48 118,92 148,62 170,60 106,120 92,150 | 146,68 170,66 130,120 140,150',box(218,10,8,142),'ball'],
goblet:[squatA,squatB,'','db'],
boxsquat:[squatA,squatB,bench(70,118,42)],
step:['104,32 104,48 104,92 106,72 108,94 134,104 146,132 | 106,72 108,94 100,122 98,150','146,14 146,30 146,74 148,54 148,76 148,104 148,132 | 148,54 148,76 132,100 134,126',box(134,134,56,18)],
split:['120,28 120,44 120,88 138,66 160,72 140,118 140,150 | 138,66 160,72 100,116 76,148','122,48 122,64 122,108 140,86 160,76 150,126 140,150 | 140,86 160,76 112,142 78,148',line('M162 60V152')],
carry:['116,28 116,44 116,88 116,68 116,92 130,116 146,148 | 116,68 116,92 104,120 88,148','124,28 124,44 124,88 124,68 124,92 112,120 96,148 | 124,68 124,92 138,116 154,148','','db'],
farmer:[STAND,'120,30 120,46 120,88 122,70 123,92 121,120 120,150','','db'],
incwalk:['126,26 122,42 116,86 132,66 144,82 138,114 150,136 | 106,64 98,84 100,116 80,146','126,26 122,42 116,86 106,64 98,84 100,116 80,146 | 132,66 144,82 138,114 150,136',line('M50 156L200 134M184 136L192 60H172')],
rower:['132,56 124,70 104,116 150,84 176,92 140,94 156,128','64,62 74,76 94,116 60,104 86,96 130,114 166,128',line('M40 124H190M52 124V152M176 124V152')+'<circle cx="208" cy="112" r="18" class="kitl"/>','cable:208,108'],
hipflex:['110,48 110,64 108,108 118,86 134,100 144,116 144,150 | 118,86 134,100 100,148 68,148','126,50 124,66 120,110 132,88 148,104 154,120 144,150 | 132,88 148,104 104,148 70,148',''],
hipstand:['120,28 120,44 120,88 130,66 122,86 140,116 142,150 | 130,66 122,86 104,120 84,150','128,36 128,52 128,96 138,74 130,94 148,122 142,150 | 138,74 130,94 110,126 84,150',''],
ham:['108,28 108,44 104,88 114,68 122,86 134,104 166,128 | 114,68 122,86 102,120 100,150','150,60 136,66 100,92 148,86 162,108 134,108 166,128 | 148,86 162,108 100,122 100,150',box(150,130,44,22)],
hamsit:['90,44 92,60 90,108 108,82 124,98 134,112 172,148 | 108,82 124,98 120,108 120,150','122,58 112,70 90,108 132,88 150,112 134,112 172,148 | 132,88 150,112 120,108 120,150',bench(66,112,40)],
fig4:['90,42 92,58 90,106 108,80 124,90 130,86 120,118 | 108,80 124,90 128,108 128,150','122,54 112,66 90,106 128,86 138,98 130,90 116,120 | 128,86 138,98 128,108 128,150',bench(66,110,44)],
fig4lie:[supine('138,114 114,112','96,134 122,124')+' | 96,134 122,124 142,120 158,150','52,140 68,142 112,142 92,118 110,102 108,100 90,94 | 92,118 110,102 118,108 146,118',''],
thread:['62,88 78,94 130,96 70,122 62,150 134,150 176,150 | 80,122 80,150 138,150 180,150','62,136 80,130 130,96 108,146 140,148 134,150 176,150 | 66,144 46,150 138,150 180,150',''],
seatrot:['116,44 116,60 116,106 98,80 128,72 142,108 142,150 | 134,82 106,70 136,112 134,150','104,44 112,60 116,106 90,70 118,82 142,108 142,150 | 126,70 94,76 136,112 134,150',bench(92,110,44)],
doorway:['116,28 116,44 116,88 142,50 146,24 118,120 116,150','134,30 130,46 122,88 146,50 146,24 130,120 116,150',line('M150 8V152')],
breathe:[FRONT,'120,24 120,38 120,90 98,56 90,80 110,120 106,150 | 142,56 150,80 130,120 134,150','']
};
/* app exercise key (swap moves end _alt) -> picture */
const KEY={bike_alt:'cross',catcow_alt:'catsit',openbook_alt:'turn',legpress_alt:'sitstand',rdl_alt:'pullthrough',bridge_alt:'bridge2',legcurl_alt:'bandcurl',calf_alt:'calfsit',pallof_alt:'pallof',deadbug_alt:'heeltap',birddog_alt:'benchdog',chest_alt:'incline',row_alt:'machinerow',pulldown_alt:'pulldown',shoulder:'press',shoulder_alt:'landmine',facepull_alt:'apart',curl_alt:'curl',wrist_alt:'towel',chop_alt:'chop',lift_alt:'diag',toss_alt:'turn',goblet_alt:'boxsquat',step_alt:'split',carry_alt:'farmer',incline:'incwalk',incline_alt:'bike',rower_alt:'cross',intervals:'bike',intervals_alt:'cross',hipflex_alt:'hipstand',ham_alt:'hamsit',fig4_alt:'fig4lie',thread_alt:'seatrot'};

/* ---------- 3D drawing: the poses get depth, a body, a floor and a camera you can spin ---------- */
const FRONTAL=new Set(['circles','turn','press','apart','breathe']);   // drawn facing us, not side-on
const TWOHAND=new Set(['rdl_','pullthrough','goblet','boxsquat','diag','chop','lift','pallof','row','facepull','toss','landmine','towel']);
const ONE=new Set(['carry']);                                          // weight in one hand only
const parse=s=>s.replace('|',' ').trim().split(/\s+/).map(p=>p.split(',').map(Number));

/* Turn the flat kit drawings (boxes, lines, wheels) into solid 3D pieces. */
function kit(svg){
 const boxes=[],lines=[],wheels=[];
 for(const m of svg.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"/g))boxes.push(m.slice(1).map(Number));
 for(const m of svg.matchAll(/<circle cx="([\d.]+)" cy="([\d.]+)" r="([\d.]+)"/g))wheels.push(m.slice(1).map(Number));
 for(const m of svg.matchAll(/<path d="([^"]+)"/g)){
  let x=0,y=0;
  for(const c of m[1].matchAll(/([MLHV])([^MLHV]+)/g)){
   const n=c[2].trim().split(/[ ,]+/).map(Number),from=[x,y];
   if(c[1]==='H')x=n[0];else if(c[1]==='V')y=n[0];else{x=n[0];y=n[1]}
   if(c[1]!=='M')lines.push([from,[x,y]]);
   for(let i=2;i+1<n.length;i+=2){const f=[x,y];x=n[i];y=n[i+1];lines.push([f,[x,y]])}
  }
 }
 return {boxes,lines,wheels};
}

/* Pose -> named 3D joints. z is towards the viewer. */
function joints(P,name){
 const front=FRONTAL.has(name),far=P.length>7;
 const [h,n,p,e,w,k,f]=P,e2=far?P[7]:e,w2=far?P[8]:w,k2=far?P[9]:k,f2=far?P[10]:f;
 const at=(q,z,dx=0)=>[q[0]+dx,q[1],z];
 const hand=TWOHAND.has(name)?4:13;
 if(front){
  const s=far?1:0;   // near arm is drawn on the left of the picture
  return {head:at(h,0),neck:at(n,0),hipc:at(p,0),
   sh:[at(n,0,-13*s),at(n,0,13*s)],hip:[at(p,0,-8),at(p,0,8)],
   el:[at(e,4),at(e2,4)],ha:[at(w,8),at(w2,8)],kn:[at(k,0),at(k2,0)],ft:[at(f,0),at(f2,0)]};
 }
 return {head:at(h,0),neck:at(n,0),hipc:at(p,0),
  sh:[at(n,13),at(n,-13)],hip:[at(p,8),at(p,-8)],
  el:[at(e,TWOHAND.has(name)?11:16),at(e2,TWOHAND.has(name)?-11:-16)],ha:[at(w,hand),at(w2,-hand)],
  kn:[at(k,10),at(k2,-10)],ft:[at(f,10),at(f2,-10)]};
}
const mix=(a,b,t)=>Array.isArray(a)?a.map((v,i)=>mix(v,b[i],t)):typeof a==='object'?Object.fromEntries(Object.keys(a).map(k=>[k,mix(a[k],b[k],t)])):a+(b-a)*t;

const view={},CYCLE=4200;
function paint(cv,now){
 const key=cv.dataset.k,name=KEY[key]||key,m=M[name];if(!m)return;
 const wpx=cv.clientWidth,hpx=Math.round(wpx*.72),dpr=Math.min(2,window.devicePixelRatio||1);
 if(!wpx)return;
 if(cv.width!==Math.round(wpx*dpr)){cv.width=Math.round(wpx*dpr);cv.height=Math.round(hpx*dpr)}
 const g=cv.getContext('2d');
 g.setTransform(cv.width/240,0,0,cv.height/172.8,0,0);g.clearRect(0,0,240,173);g.lineCap=g.lineJoin='round';
 /* start, move, hold the finish, move back */
 const u=(now%CYCLE)/CYCLE,ease=x=>x*x*(3-2*x);
 const t=u<.2?0:u<.45?ease((u-.2)/.25):u<.7?1:u<.95?1-ease((u-.7)/.25):0;
 const v=view[key]||(view[key]={yaw:FRONTAL.has(name)?.42:.62,held:false});
 const yaw=v.yaw+(v.held?0:Math.sin(now/2600)*.12),pitch=.26;
 const cy=Math.cos(yaw),sy=Math.sin(yaw),cp=Math.cos(pitch),sp=Math.sin(pitch);
 const pr=q=>{const x=q[0]-120,y=q[1]-100,z=q[2]||0,X=x*cy-z*sy,Z=x*sy+z*cy,Y=y*cp+Z*sp,d=Z*cp-y*sp,s=1+d/900;return [120+X*s,103+Y*s,d,s]};
 const path=(pts,close)=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));if(close)g.closePath()};

 /* floor grid */
 g.fillStyle='rgba(255,255,255,.035)';path([[12,152,-55],[228,152,-55],[228,152,55],[12,152,55]].map(pr),1);g.fill();
 g.strokeStyle='rgba(169,191,174,.2)';g.lineWidth=.8;
 for(let x=12;x<=228;x+=27){path([pr([x,152,-55]),pr([x,152,55])]);g.stroke()}
 for(let z=-55;z<=55;z+=22){path([pr([12,152,z]),pr([228,152,z])]);g.stroke()}

 const A=joints(parse(m[0]),name),B=joints(parse(m[1]),name),J=mix(A,B,t);
 /* shadow under the body */
 g.strokeStyle='rgba(0,0,0,.28)';g.lineWidth=13;
 const sh=q=>pr([q[0],152,q[2]]);
 [[J.neck,J.hipc],[J.hip[0],J.kn[0]],[J.kn[0],J.ft[0]],[J.hip[1],J.kn[1]],[J.kn[1],J.ft[1]]].forEach(l=>{path(l.map(sh));g.stroke()});

 const items=[];
 const add=(depth,fn)=>items.push([depth,fn]);
 /* a shaded tube: dark edge, main colour, light stripe on top */
 const tube=(a,b,r,c,bias=0)=>{const p=pr(a),q=pr(b);add((p[2]+q[2])/2+bias,()=>{
  const w=r*(p[3]+q[3])/2;
  [[c[0],w*2,0],[c[1],w*1.5,-w*.14],[c[2],w*.55,-w*.42]].forEach(([col,lw,o])=>{g.strokeStyle=col;g.lineWidth=lw;g.beginPath();g.moveTo(p[0]+o,p[1]+o);g.lineTo(q[0]+o,q[1]+o);g.stroke()});
 })};
 const ball=(a,r,c,bias=0)=>{const p=pr(a);add(p[2]+bias,()=>{
  const R=r*p[3],gr=g.createRadialGradient(p[0]-R*.4,p[1]-R*.45,R*.1,p[0],p[1],R);
  gr.addColorStop(0,c[2]);gr.addColorStop(.55,c[1]);gr.addColorStop(1,c[0]);g.fillStyle=gr;g.beginPath();g.arc(p[0],p[1],R,0,7);g.fill();
 })};
 const face=(pts,col,bias=0)=>{const q=pts.map(pr);add(q.reduce((s,p)=>s+p[2],0)/q.length+bias,()=>{g.fillStyle=col;g.strokeStyle='rgba(0,0,0,.3)';g.lineWidth=.8;path(q,1);g.fill();g.stroke()})};

 const SKIN=['#8a5a3c','#d39a72','#f3c9a6'],SHIRT=['#4f7a12','#9fd12f','#dbff8a'],SHORTS=['#1d3557','#3f6fb0','#8fb8ee'],
  SHOE=['#777','#e8e8e8','#fff'],HAIR=['#1c120c','#3b2a1e','#6b5140'],IRON=['#111','#3a3f45','#aab2bb'],PAD=['#1f3d2b','#3f6b50','#7fae8f'];
 /* far side a shade darker so left and right are easy to tell apart */
 const dim=c=>c.map(h=>'#'+[1,3,5].map((i)=>{const s=h.length===4?h[(i+1)/2].repeat(2):h.substr(i,2);return Math.round(parseInt(s,16)*.68).toString(16).padStart(2,'0')}).join(''));
 [0,1].forEach(i=>{
  const c=x=>i?dim(x):x,elb=J.el[i],han=J.ha[i],kn=J.kn[i],ft=J.ft[i];
  tube(J.sh[i],elb,5.6,c(SHIRT));tube(elb,han,4.3,c(SKIN));ball(han,4.6,c(SKIN),.3);
  tube(J.hip[i],kn,7.4,c(SHORTS));tube(kn,ft,5,c(SKIN));
  const toe=FRONTAL.has(name)?[ft[0],ft[1],ft[2]+11]:[ft[0]+11,ft[1],ft[2]];
  tube(ft,toe,4.4,c(SHOE),.5);
 });
 face([J.sh[0],J.sh[1],J.hip[1],J.hip[0]],'#86b527');
 tube(J.sh[0],J.sh[1],6,SHIRT);tube(J.hip[0],J.hip[1],7,SHORTS);
 tube(J.sh[0],J.hip[0],6.4,SHIRT);tube(J.sh[1],J.hip[1],6.4,dim(SHIRT));tube(J.neck,J.hipc,9.5,SHIRT,.2);
 tube(J.neck,J.head,4,SKIN,-.2);
 ball(J.head,11,SKIN,.5);
 const face_=FRONTAL.has(name)?[0,0,9]:[8,1,0];
 ball([J.head[0]+face_[0],J.head[1]+face_[1],face_[2]],2.6,SKIN,2);      // nose shows which way to face
 const back=FRONTAL.has(name)?[0,-6,-3]:[-3,-6,0];
 ball([J.head[0]+back[0],J.head[1]+back[1],back[2]],9,HAIR,.2);

 /* gym kit */
 const K=kit(m[2]);
 K.boxes.forEach(([x,y,w,h])=>{
  const d=h>40?16:24,c=(z)=>[[x,y,z],[x+w,y,z],[x+w,y+h,z],[x,y+h,z]];
  face(c(-d),'#2f5540',-6);face(c(d),'#3f6b50',-6);
  face([[x,y,-d],[x+w,y,-d],[x+w,y,d],[x,y,d]],'#5d9273',-6);
  face([[x,y,-d],[x,y,d],[x,y+h,d],[x,y+h,-d]],'#35604a',-6);
  face([[x+w,y,-d],[x+w,y,d],[x+w,y+h,d],[x+w,y+h,-d]],'#35604a',-6);
 });
 K.lines.forEach(([a,b])=>[-18,18].forEach(z=>tube([a[0],a[1],z],[b[0],b[1],z],2.6,PAD,-7)));
 K.wheels.forEach(([x,y,r])=>{const q=[];for(let a=0;a<=20;a++)q.push(pr([x+r*Math.cos(a*.314),y+r*Math.sin(a*.314),0]));
  add(q[0][2]-8,()=>{g.strokeStyle='#5d9273';g.lineWidth=4.5;path(q);g.stroke()})});

 /* things held */
 const ex=m[3]||'',mid=[0,1,2].map(i=>(J.ha[0][i]+J.ha[1][i])/2);
 const bell=p=>{tube([p[0],p[1],p[2]-7],[p[0],p[1],p[2]+7],2.2,IRON,1);ball([p[0],p[1],p[2]-7],6,IRON,1);ball([p[0],p[1],p[2]+7],6,IRON,1)};
 const LIME=['#6a8f14','#c6f24e','#f0ffc4'];
 if(ex==='db'||ex==='db2'){ if(TWOHAND.has(name))bell(mid);else J.ha.slice(0,ONE.has(name)?1:2).forEach(bell)}
 if(ex==='ball')ball(mid,10,['#7a3b00','#f0902a','#ffd29a'],3);
 if(ex==='bar')tube(J.ha[0],J.ha[1],2.4,IRON,1);
 if(ex==='pad')tube([J.ft[0][0],J.ft[0][1],-18],[J.ft[0][0],J.ft[0][1],18],6,PAD,1);
 if(ex==='plate')face([[J.ft[0][0]+6,J.ft[0][1]-18,-22],[J.ft[0][0]+6,J.ft[0][1]-18,22],[J.ft[0][0]+10,J.ft[0][1]+18,22],[J.ft[0][0]+10,J.ft[0][1]+18,-22]],'#8a9299',1);
 if(ex==='club'){const a=J.ha[0],b=J.ha[1];tube(a,b,1.8,LIME,2)}
 if(ex==='band')tube(J.ha[0],J.ha[1],1.6,LIME,2);
 if(ex.startsWith('cable:')){const c=ex.slice(6).split(',').map(Number),to=name==='pulldown'?null:mid;
  if(name==='pulldown'){const l=[mid[0],mid[1],26],r=[mid[0],mid[1],-26];tube(l,r,2.4,IRON,2);tube([c[0],c[1],0],mid,1.1,LIME,1)}
  else{tube([c[0],c[1],0],to,1.1,LIME,1);ball(mid,3.6,IRON,2)}
  ball([c[0],c[1],0],4,IRON)}

 items.sort((a,b)=>a[0]-b[0]).forEach(i=>i[1]());

 /* caption */
 g.font='700 10px system-ui,sans-serif';g.fillStyle=t<.5?'#f2f6f0':'#c6f24e';g.textAlign='left';
 g.fillText(t===0?'START':t===1?'FINISH':'',9,15);
 if(!v.held){g.textAlign='right';g.font='9px system-ui,sans-serif';g.fillStyle='#a9bfae';g.fillText('drag to turn ↔',231,15)}
}

/* drag a picture sideways to spin it */
let drag=null;
document.addEventListener('pointerdown',e=>{const c=e.target.closest&&e.target.closest('canvas.fig');if(c&&view[c.dataset.k])drag={v:view[c.dataset.k],x:e.clientX,yaw:view[c.dataset.k].yaw}});
document.addEventListener('pointermove',e=>{if(drag&&Math.abs(e.clientX-drag.x)>3){drag.v.held=true;drag.v.yaw=drag.yaw+(e.clientX-drag.x)*.012}});
['pointerup','pointercancel'].forEach(n=>document.addEventListener(n,()=>drag=null));

/* redraw only the pictures that are on screen */
function loop(now){
 document.querySelectorAll('canvas.fig').forEach(c=>{const r=c.getBoundingClientRect();if(r.bottom>-20&&r.top<innerHeight+20)paint(c,window.figTime??now)});
 requestAnimationFrame(loop);
}
if(typeof requestAnimationFrame==='function')requestAnimationFrame(loop);

return (key,label)=>M[KEY[key]||key]?`<canvas class="fig" data-k="${key}" role="img" aria-label="How to do: ${label||''}"></canvas>`:'';
})();
