{
'use strict';
const D2R=Math.PI/180,EYE=1.6;
const AN=t=>'<b>Picture it.</b> '+t;
const S={
p01:{k:'Stop 1 of 18',zh:'大门',en:'The main gate',p:[0,-8],arr:0.0,
 p:'This is Yongling (永陵, “Eternal Tomb”), resting place of Wang Jian (847–918). After the Tang dynasty fell, he founded the Former Shu kingdom here in Sichuan.',
 a:'The gate is the cover of a book. The real story is under the green hill at the far end of the path inside.',
 links:{p02:0.12}},
p02:{k:'Stop 2',zh:'入园',en:'Inside the gate',p:[0,4],
 p:'The long straight path ahead is the tomb’s main line. The gate, the path, the mound and the emperor’s statue deep inside all sit on it.',
 a:'An aisle in a cathedral. Everything leads your eye to the one important thing at the end.',
 links:{p01:0.07,p03:0.57},hot:[{u:.41,v:.5,info:'ani'},{u:.7,v:.5,info:'ani'}]},
p03:{k:'Stop 3',zh:'神道',en:'The spirit road',p:[0,14],
 p:'Stone animals and figures line both sides of the path, as if standing guard for the emperor. Most were carved in 2001 to copy Tang-style tombs; only one is original.',
 a:'An honour guard lining the route at a state funeral.',
 links:{p02:0.812,p04:0.312},hot:[{u:.08,v:.5,info:'ani'},{u:.575,v:.5,info:'ani'}]},
p04:{k:'Stop 4',zh:'神道',en:'Halfway along',p:[0,24],
 p:'The halls on both sides tell the story of Wang Jian and how his tomb was found. The main museum is in the big hall behind the mound. Keep going straight: the tomb door is just ahead, at the foot of the mound.',
 a:'A museum foyer. The halls set the scene; the main exhibit is the building in the hill.',
 links:{p03:0.806,p05:0.306},hot:[{u:.56,v:.52,info:'ani'},{u:.225,v:.5,info:'off'}]},
p05:{k:'Stop 5',zh:'文臣像',en:'Stone officials',p:[0,34],
 p:'Tall stone officials hold tablets in both hands, the pose of a courtier waiting for orders. The one under the little roof is the only original, about 1,100 years old.',
 a:'Staff lined up outside a boss’s office, still waiting a thousand years later.',
 links:{p04:0.568,p06:0.068},hot:[{u:.19,v:.53,info:'off'},{u:.94,v:.53,info:'off'}],ring:true},
p06:{k:'Stop 6',zh:'陵前',en:'In front of the mound',p:[0,42],
 p:'The low entrance on the left leads into the mound. The mound is about 15 m high and about 80 m across.',
 a:'15 m is about a five-storey building. 80 m across is roughly three-quarters of a football pitch.',
 links:{p05:0.56,p07:0.06},hot:[{u:.08,v:.42,info:'mound'}],ring:true},
p07:{k:'Stop 7',zh:'地宫入口',en:'The way in',p:[0,48],
 p:'You’re at the foot of the mound. The tomb rooms sit at the very bottom of it, right in the middle.',
 a:'The stone inside a peach: a hard room hidden in the middle of soft earth.',
 links:{p06:0.479,p08:0.055},ring:true},
p08:{k:'Stop 8',zh:'通道',en:'The passage',p:[0,55],
 p:'This lit passage is today’s visitor route through the side of the mound to the original tomb door. It was dug in 2015.',
 a:'Walking into a hill through a tunnel, like a mine. The soil above you is part of the mound.',
 links:{p07:0.631,p09:0.13}},
p09:{k:'Stop 9',zh:'通道',en:'Arches everywhere',p:[0,64],
 p:'Even this passage has a rounded roof. Arches turn up everywhere here because they are the strongest simple shape for holding up heavy earth.',
 a:'An egg is hard to crush end-on for the same reason. The curve spreads the push around instead of letting it snap the middle.',
 links:{p08:0.507,p10:0.972},hot:[{u:.045,v:.4,info:'how'}]},
p10:{k:'Stop 10',zh:'墓门',en:'The tomb door',p:[0,71],
 p:'The tomb was found in 1940 and was first thought to be the “lute platform” of the Han poet Sima Xiangru. Then, in 1942, jade books carrying his imperial title were dug up, proving it was Wang Jian’s. Robbers had got in long before, through a hole dug down just above and to the left of the door.',
 a:'A mystery solved by a name tag: the jade book did what a label on a parcel does.',
 links:{p09:0.553,p11:0.053},hot:[{u:.28,v:.52,info:'board'},{u:.84,v:.52,info:'board'}]},
p11:{k:'Stop 11',zh:'墓门',en:'Through the red doors',p:[0,74],
 p:'Past the studded red doors (a modern copy of the originals) you enter the tomb itself: three rooms in a row, front, middle and rear, about 23.4 m long inside.',
 a:'23.4 m is about two city buses parked end to end.',
 links:{p10:0.627,p12:0.127},hot:[{u:.36,v:.5,info:'doors'}]},
p12:{k:'Stop 12',zh:'前室',en:'Front room',p:[0,78],
 p:'Here is the key idea of this tomb: these rooms were built on the ground, not dug down. Yongling is the only known emperor’s tomb with its chamber above ground. The earth was piled on top afterwards.',
 a:'Most emperors dug a basement. Wang Jian built a ground floor, then buried the whole building under a man-made hill.',
 links:{p11:0.566,p13:0.066},hot:[{u:.55,v:.17,info:'how'}],how:true},
p13:{k:'Stop 13',zh:'中室',en:'Middle room',p:[0,82],
 p:'The middle room is the biggest. It holds the stone coffin platform. Its east, west and south sides are carved with 24 women performers: 22 musicians and 2 dancers.',
 a:'A palace band frozen mid-performance, playing around the emperor forever.',
 links:{p12:0.492,p14:0.992,p18:0.076},hot:[{u:.94,v:.72,ph:'3839'},{u:.5,v:.18,info:'how'}],how:true},
p14:{k:'Stop 14',zh:'中室西侧',en:'West side of the platform',p:[-2.6,86],
 p:'Look down at the base of the platform. On this side the musicians play pan-pipes, a mouth-organ, a zither, a harp, cymbals and a drum. Historians use them to study what a 10th-century palace band looked like.',
 a:'A photo of a band, but in stone. 1,100 years later we can still see who played what.',
 links:{p13:0.071,p15:0.571},hot:[{u:.79,v:.73,ph:'3855'},{u:.9,v:.76,ph:'3841'}]},
p18:{k:'Stop 15',zh:'中室东侧',en:'East side of the platform',p:[2.6,86],
 p:'Half-figures of armoured warriors rise from the floor beside the platform, as if buried to the thigh, with their hands under it as if lifting the coffin.',
 a:'Pallbearers who never put the coffin down.',
 links:{p13:0.072,p153:0.572},hot:[{u:.31,v:.8,ph:'3860'},{u:.42,v:.74,ph:'3854'},{u:.37,v:.7,ph:'3840'}]},
p15:{k:'Stop 16',zh:'中室西侧',en:'North end, west',p:[-2.6,93],
 p:'Look up: the ceiling is a long row of stone arches, one after another. They carry the weight of the mound down into the side walls.',
 a:'The ribs of an upside-down boat. Each rib shares the load, so no single one has to hold it all.',
 links:{p14:0.346,p153:0.87},hot:[{u:.12,v:.75,ph:'3857'},{u:.3,v:.16,info:'how'}],how:true},
p153:{k:'Stop 18 of 18',zh:'后室',en:'Rear room: Wang Jian',p:[0,99],
 p:'The seated statue of Wang Jian, about 86 cm tall, carved from red sandstone. It sits on a stone bed that stands for the emperor’s own bed. The museum calls it the only true-to-life portrait of an emperor found in a Chinese tomb.',
 a:'A portrait photo before cameras: carvers tried to show what he really looked like, not an idealised face.',
 face:.555,links:{p15:0.064,p18:0.888},hot:[{u:.555,v:.6,ph:'3862'},{u:.975,v:.66,ph:'3849'}]}
};
const RING=['p192','p20','p21','p22','p24','p26','p27','p28','p29'];
const RL={p192:{p20:0.075},p20:{p192:0.001,p21:0.567},p21:{p20:0.549,p22:0},p22:{p21:.78,p24:.32},p24:{p22:.02,p26:.6},p26:{p24:0.535,p27:0.035},p27:{p26:0.564,p28:0.034},p28:{p27:.17,p29:0.73},p29:{p28:0.804}};
const RT=[
 ['墓冢环道','Path round the mound','This garden path loops round the base of the mound. You are walking around the outside of the building you just stood inside.','A cake in a tin: the soil is the cake, and the stone walls at the bottom are the tin that keeps it in shape.'],
 ['挡土墙','Retaining walls','The stepped stone walls hold back the earth of the mound so it doesn’t slide onto the path. Most of what you see was rebuilt in 1983, copying a short original stretch.','Stacking sand against a box: without the box, the sand spreads flat.'],
 ['墓冢','The mound','Everything on your right is man-made: earth heaped over the stone rooms after they were finished.','A giant blanket of soil tucked over the tomb.'],
 ['墓冢环道','Halfway round','Pines and other trees have been planted on the mound. Their roots help hold the soil together.','The roots work like steel mesh in concrete, tying the earth together.'],
 ['墓冢','Behind the mound','The tomb chamber is right under the middle of this hill, about 30–40 m from where you stand.','A pit inside a peach. You are walking round the fruit.'],
 ['挡土墙','Old and new walls','Most of these walls were rebuilt in 1983, copying a short original stretch. Differences in the stone show old and new work.','A patched pair of jeans: each patch shows a later fix.'],
 ['墓冢环道','Coming round','Keep the mound on your right. The path brings you back towards the spirit road.','Walking a lap of a running track around the infield.'],
 ['墓冢环道','Nearly back','Through the trees on the left are the exhibition halls beside the spirit road.','Coming back round to the start of a roundabout.'],
 ['神道旁','Back by the spirit road','You’re back beside the main path. Use the button to rejoin the walk to the tomb, or the map to jump anywhere.','The end of a lap: back at the start line.']];
RING.forEach((id,i)=>{const ang=(215+i*36.25)*D2R;S[id]={face:id==='p29'?.3:undefined,k:'Garden path '+(i+1)+' of 9',zh:RT[i][0],en:RT[i][1],p:[Math.sin(ang)*45,90+Math.cos(ang)*45],
 p:RT[i][2],a:RT[i][3],links:RL[id],ringStop:true}});
// fix text (p was overwritten above for main stops)
const MAIN=['p01','p02','p03','p04','p05','p06','p07','p08','p09','p10','p11','p12','p13','p14','p18','p15','p153'];
const INFO={
 ani:['石兽','Stone animals','Stone beasts line both sides of the spirit road. They were carved in 2001 in the Tang style.','Statues outside a palace gate, there to show power and keep watch.'],
 off:['石像','Stone official','A tall stone figure stands under a little shelter that protects it from rain.','An umbrella over an old painting: the shelter slows down weathering.'],
 mound:['墓冢','The mound','About 15 m high and about 80 m across, heaped over the tomb rooms.','A five-storey building of soil.'],
 board:['展板','Introduction boards','The two boards (Chinese and English) summarise the tomb’s history and show a plan of the three rooms.','The “you are here” map at a shopping centre.'],
 doors:['墓门','Red doors','Big studded red doors mark the way into the tomb rooms. They are modern copies; the wooden originals rotted away.','A palace front door: red with gold studs meant important and imperial.'],
 how:['石券','The arches','Tap to see how the arches carry the weight of the mound.','Opens the 4-step explainer.']};
const PH={
 '3839':['南面伎乐','South face of the platform','The south end of the coffin platform: two dancers in the middle, with a pipa player and a clapper player, in panels between bands of flowers.','A stage front with the band in a row.'],
 '3855':['伎乐','Musicians','Each panel shows one performer. On this long side all ten play instruments; the two dancers are at the south end.','Frames of a comic strip, each with one band member.'],
 '3841':['抬棺力士','Corner of the platform','Beside the platform you can see a warrior half-figure bracing it from below.','A weightlifter holding a bar over his head.'],
 '3860':['抬棺力士','Warrior figure','A warrior half-figure rises from the floor beside the platform, arms raised as if carrying the coffin.','A pallbearer who never gets to put it down.'],
 '3854':['伎乐','Carved panels','Musicians carved into the long east side of the platform.','A frozen concert.'],
 '3857':['伎乐','More musicians','The carvings run the full length of the platform.','A long film strip in stone.'],
 '3849':['石缸（长明灯）','Lamp vat','A big stone vat stands near the north end of the platform. It once held an oil lamp kept burning for the emperor.','An eternal flame, like the ones at war memorials today.'],
 '3840':['棺床','The coffin platform','The platform from the side: carved base, stone top slab, and the robbed, broken remains on top.','A table with an ornate base whose top has been ransacked.'],
 '3862':['王建像','Statue of Wang Jian','Red sandstone, about 86 cm tall: cap, long robe, jade belt. The museum says its face matches the way old histories describe him: high brows, broad forehead.','A portrait before photography: an attempt at what he really looked like.']};
/* restore main stop text (object literal used p twice) */

/* positions (separate from text) */
const POS={p01:[0,-8],p02:[0,4],p03:[0,14],p04:[0,24],p05:[0,34],p06:[0,42],p07:[0,48],p08:[0,56],p09:[0,64],p10:[0,71],p11:[0,74],p12:[0,78],p13:[0,82],p14:[-2.6,86],p18:[2.6,86],p15:[-2.6,93],p153:[0,99]};
RING.forEach((id,i)=>{const ang=(215+i*36.25)*D2R;POS[id]=[Math.sin(ang)*45,88+Math.cos(ang)*45]});
const ALL=MAIN.concat(RING);
/* estimate which u points "up the map" for each spot, from its links */
ALL.forEach(id=>{const s=S[id];let sx=0,sy=0;for(const t in s.links){const a=POS[id],b=POS[t];const br=Math.atan2(b[0]-a[0],b[1]-a[1])/D2R;const un=(s.links[t]-br/360)*2*Math.PI;sx+=Math.cos(un);sy+=Math.sin(un)}
 s.uN=((Math.atan2(sy,sx)/(2*Math.PI))%1+1)%1;});


const TUN=['p08','p09'],TOMB=['p10','p11','p12','p13','p14','p15','p153','p18'];
function env(id){if(TUN.includes(id))return{R:1.7,H:1.5,D:3.2};if(id==='p10')return{R:2.4,H:2.6,D:2.6};if(TOMB.includes(id))return{R:3.1,H:3.4,D:2.8};if(RING.includes(id))return{R:9,H:0,D:5.5};return{R:15,H:0,D:7}}
const $=i=>document.getElementById(i),clamp01=t=>Math.max(0,Math.min(1,t)),smooth=t=>t*t*(3-2*t),ease=t=>t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2;
function esc(s){return String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))}
function uAt(y,a){return(((.75+(y+a)/360)%1)+1)%1}
function yawOf(u,a){return(u-.75)*360-a}
function adiff(a,b){return((b-a)%360+540)%360-180}
const inside=id=>TOMB.includes(id)||TUN.includes(id);
const startId=(location.hash||'').slice(1),first=S[startId]?startId:'p01';
const RM=matchMedia('(prefers-reduced-motion:reduce)').matches,isPh=()=>innerWidth<=700;
const small=Math.min(screen.width,screen.height)<=700||(navigator.deviceMemory||8)<=4;
const anims=new Set(),animate=f=>{anims.add(f)};
/* ---------- renderer: WebGL2 by hand, nothing to download ---------- */
const canvas=$('c');
function fatal(t,p){if(!document.querySelector('.err'))document.body.insertAdjacentHTML('beforeend','<div class="err" role="alert"><b>'+t+'</b><p>'+p+'</p><button onclick="location.reload()">Try again</button></div>')}
const gl=canvas.getContext('webgl2',{antialias:false,alpha:false,depth:false,stencil:false,powerPreference:'high-performance',desynchronized:false});
if(!gl){fatal('The gate would not open','This tour needs 3D graphics (WebGL 2). Turn on hardware acceleration, or try an up-to-date browser.');throw new Error('no webgl2')}
let P={},ANI=null,anisoMax=1;
const VS=`#version 300 es
void main(){vec2 p=vec2(float((gl_VertexID<<1)&2),float(gl_VertexID&2));gl_Position=vec4(p*2.-1.,0.,1.);}`;
function prog(vs,fs){const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,vs],[gl.FRAGMENT_SHADER,fs]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);gl.attachShader(p,h)}gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS)&&!gl.isContextLost()){const l=gl.getAttachedShaders(p).map(h=>gl.getShaderInfoLog(h)).join('\n')+gl.getProgramInfoLog(p);throw new Error(l)}
 const u={},n=gl.getProgramParameter(p,gl.ACTIVE_UNIFORMS)||0;for(let i=0;i<n;i++){const a=gl.getActiveUniform(p,i),k=a.name.replace('[0]','');u[k]=gl.getUniformLocation(p,a.name)}return{p,u}}
const PANO=`#version 300 es
precision highp float;precision highp int;
uniform sampler2D tA,tB;uniform mat3 M;uniform vec4 pj;uniform vec2 res;uniform float hq,rA,rB,mixv;uniform vec3 cam,cB;uniform vec4 eA,eB;out vec4 O;
const float PI=3.14159265359;
/* walk by moving inside a simple room (floor, round wall, ceiling) that carries the photo */
vec3 proxy(vec3 o,vec3 d,vec4 e){if(dot(o,o)<1e-6)return d;float t=-1.;
 if(d.y<-1e-4){float tf=(-e.z-o.y)/d.y;vec3 h=o+d*tf;if(dot(h.xz,h.xz)<e.x*e.x)t=tf;}
 if(t<0.){float a=dot(d.xz,d.xz);
  if(a>1e-6){float b=dot(o.xz,d.xz),c=dot(o.xz,o.xz)-e.x*e.x;t=(-b+sqrt(max(b*b-a*c,0.)))/a;float hy=o.y+d.y*t;if(e.y>0.&&hy>e.y&&d.y>1e-4)t=(e.y-o.y)/d.y;}
  else t=d.y>0.?(e.y>0.?(e.y-o.y)/d.y:1e4):(-e.z-o.y)/d.y;}
 return normalize(o+d*t);}
vec3 tx(sampler2D t,ivec2 p,ivec2 s){return texelFetch(t,ivec2((p.x%s.x+s.x)%s.x,clamp(p.y,0,s.y-1)),0).rgb;}
float lu(vec3 c){return c.g+.5*(c.r+c.b);}
void dirSet(inout vec2 dir,inout float len,float w,float a,float b,float c,float d,float e){
 float dx=d-b,lx=max(abs(d-c),abs(c-b));lx=clamp(abs(dx)/max(lx,1e-5),0.,1.);float dy=e-a,ly=max(abs(e-c),abs(c-a));ly=clamp(abs(dy)/max(ly,1e-5),0.,1.);dir+=vec2(dx,dy)*w;len+=(lx*lx+ly*ly)*w;}
void tap(inout vec3 ac,inout float aw,vec2 off,vec2 dir,vec2 l2,float lob,float clp,vec3 c){
 vec2 v=vec2(dot(off,dir),dot(off,vec2(-dir.y,dir.x)))*l2;float d2=min(dot(v,v),clp);float wb=.4*d2-1.,wa=lob*d2-1.;wb*=wb;wa*=wa;wb=1.5625*wb-.5625;float w=wb*wa;ac+=c*w;aw+=w;}
/* edge-adaptive upscaling (the idea behind AMD FSR 1): the filter turns to follow each edge, so carving and tile lines stay crisp instead of stair-stepped. It only uses pixels that are in the photo. */
vec3 crisp(sampler2D t,vec2 uv,ivec2 s){vec2 pp=uv*vec2(s)-.5,fp=floor(pp);pp-=fp;ivec2 q=ivec2(fp);
 vec3 b=tx(t,q+ivec2(0,-1),s),c=tx(t,q+ivec2(1,-1),s),e=tx(t,q+ivec2(-1,0),s),f=tx(t,q,s),g=tx(t,q+ivec2(1,0),s),h=tx(t,q+ivec2(2,0),s),i=tx(t,q+ivec2(-1,1),s),j=tx(t,q+ivec2(0,1),s),k=tx(t,q+ivec2(1,1),s),l=tx(t,q+ivec2(2,1),s),n=tx(t,q+ivec2(0,2),s),o=tx(t,q+ivec2(1,2),s);
 float bL=lu(b),cL=lu(c),eL=lu(e),fL=lu(f),gL=lu(g),hL=lu(h),iL=lu(i),jL=lu(j),kL=lu(k),lL=lu(l),nL=lu(n),oL=lu(o);
 vec2 dir=vec2(0.);float len=0.;
 dirSet(dir,len,(1.-pp.x)*(1.-pp.y),bL,eL,fL,gL,jL);dirSet(dir,len,pp.x*(1.-pp.y),cL,fL,gL,hL,kL);dirSet(dir,len,(1.-pp.x)*pp.y,fL,iL,jL,kL,nL);dirSet(dir,len,pp.x*pp.y,gL,jL,kL,lL,oL);
 float dr=dot(dir,dir);dir=dr<3e-5?vec2(1.,0.):dir*inversesqrt(dr);len=len*.5;len*=len;
 float st=1./max(abs(dir.x),abs(dir.y));vec2 l2=vec2(1.+(st-1.)*len,1.-.5*len);float lob=.5-.29*len,clp=1./lob;
 vec3 ac=vec3(0.);float aw=0.;
 tap(ac,aw,vec2(0.,-1.)-pp,dir,l2,lob,clp,b);tap(ac,aw,vec2(1.,-1.)-pp,dir,l2,lob,clp,c);tap(ac,aw,vec2(-1.,1.)-pp,dir,l2,lob,clp,i);tap(ac,aw,vec2(0.,1.)-pp,dir,l2,lob,clp,j);tap(ac,aw,-pp,dir,l2,lob,clp,f);tap(ac,aw,vec2(-1.,0.)-pp,dir,l2,lob,clp,e);
 tap(ac,aw,vec2(1.,1.)-pp,dir,l2,lob,clp,k);tap(ac,aw,vec2(2.,1.)-pp,dir,l2,lob,clp,l);tap(ac,aw,vec2(2.,0.)-pp,dir,l2,lob,clp,h);tap(ac,aw,vec2(1.,0.)-pp,dir,l2,lob,clp,g);tap(ac,aw,vec2(1.,2.)-pp,dir,l2,lob,clp,o);tap(ac,aw,vec2(0.,2.)-pp,dir,l2,lob,clp,n);
 return clamp(ac/aw,min(min(f,g),min(j,k)),max(max(f,g),max(j,k)));}
/* on the move: a smooth curve through 16 pixels in five fetches, so enlarged edges stay clean lines instead of little steps */
vec3 fluid(sampler2D t,vec2 uv,vec2 z){vec2 p=uv*z-.5,f=fract(p),b=p-f+.5;vec2 f2=f*f,f3=f2*f;
 vec2 w0=-.4*f3+.8*f2-.4*f,w1=1.6*f3-2.6*f2+1.,w2=-1.6*f3+2.2*f2+.4*f,w3=.4*f3-.4*f2;w0+=.03*(1.-f);w3+=.03*f;w1-=.03*(1.-f);w2-=.03*f;
 vec2 g=w1+w2,m=(b+w2/g)/z,l=(b-1.)/z,h=(b+2.)/z;
 vec4 c=vec4(textureLod(t,m,0.).rgb,1.)*(g.x*g.y)+vec4(textureLod(t,vec2(m.x,l.y),0.).rgb,1.)*(g.x*w0.y)+vec4(textureLod(t,vec2(l.x,m.y),0.).rgb,1.)*(w0.x*g.y)+vec4(textureLod(t,vec2(h.x,m.y),0.).rgb,1.)*(w3.x*g.y)+vec4(textureLod(t,vec2(m.x,h.y),0.).rgb,1.)*(g.x*w3.y);return max(c.rgb/c.a,0.);}
vec3 look(sampler2D t,vec3 v,float r){vec2 uv=vec2(.75+(atan(v.x,-v.z)+r)/(2.*PI),.5-asin(clamp(v.y,-1.,1.))/PI);
 vec2 dx=dFdx(uv),dy=dFdy(uv);dx.x-=round(dx.x);dy.x-=round(dy.x);ivec2 s=textureSize(t,0);
 float m=max(length(dx*vec2(s)),length(dy*vec2(s))),near=1.-smoothstep(.8,1.1,m),w=hq*near;
 vec3 c=vec3(0.);if(w<.999){if(near<.999)c=textureGrad(t,uv,dx,dy).rgb;if(near>.001)c=mix(c,fluid(t,uv,vec2(s)),near);}if(w>.001)c=mix(c,crisp(t,vec2(fract(uv.x),uv.y),s),w);return c;}
void main(){vec2 n=gl_FragCoord.xy/res*2.-1.;vec3 d=normalize(M*vec3((n.x+pj.y)*pj.x,(n.y+pj.w)*pj.z,-1.));
 vec3 a=look(tA,proxy(cam,d,eA),rA);if(mixv>.001)a=mix(a,look(tB,proxy(cam-cB,d,eB),rB),mixv);O=vec4(a,1.);}`;
/* while walking, each photo is laid over the real shape of its place, so near things pass quicker than far ones */
const WVS=`#version 300 es
precision highp float;precision highp int;uniform highp sampler2D dep;uniform ivec2 at;uniform vec4 pj,rot;uniform vec3 cam;uniform float r,eye;out vec3 vp,vw;
float inv(int i,int j){ivec2 q=ivec2(texelFetch(dep,at+ivec2(i%192,clamp(j,0,95)),0).rg*255.+.5);float s=float(q.x*8+q.y/32)/2047.;return max(s*s*1.43,1./70.);}
void main(){int i=gl_VertexID%193,j=gl_VertexID/193-1;float u=(float(i)+.5)/192.,la=(.5-clamp((float(j)+.5)/96.,0.,1.))*3.14159265,th=(u-.75)*6.2831853-r,c=cos(la);
 vec3 d=vec3(c*sin(th),sin(la),-c*cos(th));float n=inv(i,j);if(d.y<0.)n=max(n,-d.y/eye);vp=d/n;vec3 w=vp-cam;vw=w;
 float x=w.x*rot.x+w.z*rot.y,z=-w.x*rot.y+w.z*rot.x,y=w.y*rot.z+z*rot.w,zz=-w.y*rot.w+z*rot.z;gl_Position=vec4(x/pj.x+pj.y*zz,y/pj.z+pj.w*zz,-zz-.06,-zz);}`;
const WFS=PANO.slice(0,PANO.indexOf('void main'))+'in vec3 vp,vw;uniform float al;uniform vec4 go;void main(){float a=al;if(al<1.){float g=acos(clamp(dot(normalize(vw),go.xyz),-1.,1.));a=smoothstep(0.,1.,clamp((al*(go.w+.34)-g)/.34,0.,1.));if(a<.004)discard;}O=vec4(look(tA,normalize(vp),rA),a);}';
const BLIT=`#version 300 es
precision highp float;uniform sampler2D t;uniform vec4 dst,src,fe;uniform float cub,al;out vec4 O;
void main(){vec2 u=src.xy+(gl_FragCoord.xy-dst.xy)/dst.zw*src.zw;if(cub<.5){vec4 e=mix(vec4(1.),smoothstep(vec4(0.),vec4(.42),vec4(u.x,1.-u.x,u.y,1.-u.y)),fe);O=vec4(texture(t,u).rgb,al*e.x*e.y*e.z*e.w);return;}
 vec2 z=vec2(textureSize(t,0)),p=u*z-.5,f=fract(p);p-=f;vec2 f2=f*f,f3=f2*f,w0=(1.-f)*(1.-f)*(1.-f)/6.,w1=(4.-6.*f2+3.*f3)/6.,w2=(1.+3.*f+3.*f2-3.*f3)/6.,w3=f3/6.,g0=w0+w1,g1=w2+w3,h0=(p-.5+w1/g0)/z,h1=(p+1.5+w3/g1)/z;
 O=vec4((texture(t,vec2(h0.x,h0.y)).rgb*g0.x+texture(t,vec2(h1.x,h0.y)).rgb*g1.x)*g0.y+(texture(t,vec2(h0.x,h1.y)).rgb*g0.x+texture(t,vec2(h1.x,h1.y)).rgb*g1.x)*g1.y,al);}`;
const BLUR=`#version 300 es
precision highp float;uniform sampler2D t;uniform vec2 res,dv,uvS;out vec4 O;
void main(){vec2 u=gl_FragCoord.xy/res;vec3 c=vec3(0.);float w=0.;for(int i=-6;i<=6;i++){float k=exp(-float(i*i)/14.);c+=texture(t,clamp((u+dv*float(i)),.002,.998)*uvS).rgb*k;w+=k;}O=vec4(c/w,1.);}`;
const COMP=`#version 300 es
precision highp float;uniform sampler2D t,g;uniform vec2 res,uvS,tpx,ctr;uniform float off,k,mb,dim,ind,ngt,dpr;uniform vec4 R[6];uniform vec2 Q[6];out vec4 O;
vec2 lim;vec3 s(vec2 u){return texture(t,clamp(u,vec2(0.),vec2(1.)-tpx)*uvS).rgb;}
float hash(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
float lm(vec3 c){return dot(c,vec3(.3,.59,.11));}
vec3 grade(vec3 col,float r2,vec2 q){float l=lm(col);
 vec3 o=pow(col,vec3(.95));o=mix(o,o*o*(3.-2.*o),.24);o=mix(vec3(lm(o)),o,1.12);o*=1.-.07*smoothstep(.3,1.2,r2);
 vec3 u=pow(col,vec3(.93));float lamp=exp(-r2*1.3);u*=mix(vec3(.95),vec3(1.04),lamp);
 vec3 c=mix(o,u,ind);
 if(ngt>.001){float pool=exp(-dot(q*vec2(.9,1.25),q*vec2(.9,1.25))*3.4);vec3 n=pow(col,vec3(1.4))*mix(vec3(.06,.072,.11),vec3(1.0,.66,.38),pool);c=mix(c,n,ngt);}
 return c;}
float box(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
void main(){vec2 vU=gl_FragCoord.xy/res;float n=hash(gl_FragCoord.xy);vec3 col;float asp=res.x/res.y;
 if(mb>.004){vec2 d=vU-ctr;col=vec3(0.);for(int i=0;i<6;i++)col+=s(ctr+d*(1.-mb*.05*(float(i)+n)/6.));col/=6.;}
 else if(k>.01){vec2 o=tpx*off;vec3 c=s(vU),a=s(vU-vec2(o.x,0.)),b=s(vU-vec2(0.,o.y)),d=s(vU+vec2(o.x,0.)),e=s(vU+vec2(0.,o.y));vec3 mn=min(min(min(a,b),min(d,e)),c),mx=max(max(max(a,b),max(d,e)),c);
  vec3 w=sqrt(clamp(min(mn,1.-mx)/max(mx,1e-4),0.,1.))*(-.15*k);col=clamp((a*w+b*w+d*w+e*w+c)/(1.+4.*w),0.,1.);}
 else col=s(vU);
 vec2 q=(vU-ctr)*vec2(min(asp,1.6),max(1.,min(1./asp,1.35)));float r2=dot(q,q);col=grade(col,r2,q);
 /* glass: the view behind it, softened, bent at the rim, with one light from above left */
 vec2 p=vec2(vU.x,1.-vU.y)*res/dpr;
 for(int i=0;i<6;i++){float al=Q[i].y;if(al<.004)continue;vec2 h=R[i].zw*.5,c=p-R[i].xy-h;float r=min(Q[i].x,min(h.x,h.y)),d=box(c,h,r);
  if(d>60.)continue;col*=1.-.34*al*exp(-max(box(c-vec2(0.,10.),h,r),0.)/20.)*step(0.,d);
  if(d<1.5){vec2 e=vec2(.75,0.);vec2 nn=normalize(vec2(box(c+e.xy,h,r)-box(c-e.xy,h,r),box(c+e.yx,h,r)-box(c-e.yx,h,r))+1e-5);
   float rim=exp(d/9.);vec2 bu=vU-vec2(nn.x,-nn.y)*rim*26.*dpr/res;vec3 bg=grade(texture(g,clamp(bu,.004,.996)).rgb,r2,q);
   float ty=clamp((c.y+h.y)/max(h.y*2.,1.),0.,1.);vec3 gs=bg*(.36+.10*rim)+vec3(.030,.024,.020)+vec3(.030,.026,.020)*(1.-ty)*(1.-ty);
   float li=pow(max(dot(nn,normalize(vec2(-.45,-.9))),0.),2.)*.62+pow(max(dot(nn,normalize(vec2(.45,.9))),0.),3.)*.26+.13;gs+=vec3(1.,.86,.62)*li*exp(-abs(d+.9)*1.5);
   col=mix(col,gs,smoothstep(.7,-.7,d)*al);}}
 O=vec4(col*(1.-dim)+(n-.5)*.007,1.);}`;
/* marks on the ground */
const OVS=`#version 300 es
uniform vec4 a,pj,rot;uniform float eye;out vec2 v;
void main(){vec2 c=vec2(float(gl_VertexID&1),float(gl_VertexID>>1));v=vec2(c.x,1.-c.y);c=(c-.5)*a.z;float s=sin(a.x),k=cos(a.x);vec3 w=vec3(s*(a.y+c.y)+k*c.x,-eye,-k*(a.y+c.y)+s*c.x);
 float x=w.x*rot.x+w.z*rot.y,z=-w.x*rot.y+w.z*rot.x,y=w.y*rot.z+z*rot.w,zz=-w.y*rot.w+z*rot.z;gl_Position=vec4(x/pj.x+pj.y*zz,y/pj.z+pj.w*zz,0.,-zz);}`;
const OFS=`#version 300 es
precision highp float;uniform sampler2D t;uniform float al;in vec2 v;out vec4 O;void main(){O=texture(t,v)*al;}`;
let depT=null,depB=null,walkIx=null,walkN=0;
function depthIn(b){if(b)depB=b;if(!depB||depT||ctxLost)return;const t=mkTex(768,672,1);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.NEAREST);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.NEAREST);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,depB);
 const a=new Uint32Array(192*97*6);let k=0;for(let j=0;j<97;j++)for(let i=0;i<192;i++){const p=j*193+i,q=p+193;a[k++]=p;a[k++]=q;a[k++]=p+1;a[k++]=p+1;a[k++]=q;a[k++]=q+1}walkN=k;walkIx=gl.createBuffer();gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,walkIx);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,a,gl.STATIC_DRAW);depT=t}
let rt=null,g1=null,g2=null,vao=null,arrowT=null,puckT=null;
function mkTex(w,h,lv,f){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texStorage2D(gl.TEXTURE_2D,lv||1,gl.RGBA8,w,h);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,f?gl.REPEAT:gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return t}
function mkRT(w,h,lv,f){const t=mkTex(w,h,lv,f),b=gl.createFramebuffer();gl.bindFramebuffer(gl.FRAMEBUFFER,b);gl.framebufferTexture2D(gl.FRAMEBUFFER,gl.COLOR_ATTACHMENT0,gl.TEXTURE_2D,t,0);gl.clearColor(.035,.026,.02,1);gl.clear(gl.COLOR_BUFFER_BIT);return{t,b,w,h}}
function addZ(r){r.z=gl.createRenderbuffer();gl.bindRenderbuffer(gl.RENDERBUFFER,r.z);gl.renderbufferStorage(gl.RENDERBUFFER,gl.DEPTH_COMPONENT24,r.w,r.h);gl.bindFramebuffer(gl.FRAMEBUFFER,r.b);gl.framebufferRenderbuffer(gl.FRAMEBUFFER,gl.DEPTH_ATTACHMENT,gl.RENDERBUFFER,r.z);return r}
function rmRT(r){if(r){if(r.z)gl.deleteRenderbuffer(r.z);gl.deleteTexture(r.t);gl.deleteFramebuffer(r.b)}}
function markTex(draw){const c=document.createElement('canvas');c.width=c.height=512;draw(c.getContext('2d'));const t=mkTex(512,512,10);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,c);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);if(ANI)gl.texParameterf(gl.TEXTURE_2D,ANI.TEXTURE_MAX_ANISOTROPY_EXT,anisoMax);return t}
function initGL(){ANI=gl.getExtension('EXT_texture_filter_anisotropic');anisoMax=ANI?Math.min(8,gl.getParameter(ANI.MAX_TEXTURE_MAX_ANISOTROPY_EXT)):1;vao=gl.createVertexArray();gl.bindVertexArray(vao);
 P={pano:prog(VS,PANO),blit:prog(VS,BLIT),blur:prog(VS,BLUR),comp:prog(VS,COMP),mark:prog(OVS,OFS),walk:prog(WVS,WFS)};walkIx=null;depT=null;if(depB)depthIn();
 /* a bronze medallion set into the floor */
 arrowT=markTex(x=>{x.translate(256,256);let g=x.createRadialGradient(0,0,40,0,0,214);g.addColorStop(0,'rgba(10,7,5,.62)');g.addColorStop(.86,'rgba(10,7,5,.42)');g.addColorStop(1,'rgba(10,7,5,.28)');x.fillStyle=g;x.beginPath();x.arc(0,0,214,0,7);x.fill();
  x.shadowColor='rgba(0,0,0,.6)';x.shadowBlur=14;const c=x.createConicGradient?x.createConicGradient(-.7,0,0):x.createLinearGradient(-200,-200,200,200);[[0,'#fff3d2'],[.16,'#b98d4a'],[.36,'#f3d9a2'],[.52,'#8f6630'],[.7,'#f7e4b8'],[.86,'#a97c3d'],[1,'#fff3d2']].forEach(a=>c.addColorStop(a[0],a[1]));
  x.strokeStyle=c;x.lineWidth=11;x.beginPath();x.arc(0,0,212,0,7);x.stroke();x.lineWidth=2.5;x.globalAlpha=.75;x.beginPath();x.arc(0,0,190,0,7);x.stroke();x.globalAlpha=1;
  const f=x.createLinearGradient(0,-90,0,60);f.addColorStop(0,'#fffaf0');f.addColorStop(1,'#ecd2a0');x.strokeStyle=f;x.lineWidth=27;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-82,36);x.lineTo(0,-52);x.lineTo(82,36);x.stroke()});
 puckT=markTex(x=>{x.translate(256,256);x.strokeStyle='rgba(255,246,226,.95)';x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=12;x.lineWidth=9;x.beginPath();x.arc(0,0,190,0,7);x.stroke();x.fillStyle='rgba(255,246,226,.12)';x.fill();x.fillStyle='rgba(255,246,226,.95)';x.beginPath();x.arc(0,0,13,0,7);x.fill()})}
initGL();
function use(p){gl.useProgram(p.p);return p.u}
function target(r,w,h){gl.bindFramebuffer(gl.FRAMEBUFFER,r?r.b:null);gl.viewport(0,0,w||(r?r.w:canvas.width),h||(r?r.h:canvas.height))}
function tex(i,t,u){gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,t);gl.uniform1i(u,i)}
const tri=()=>gl.drawArrays(gl.TRIANGLES,0,3);
/* ---------- photos ----------
   Every stop is one picture kept on the graphics card (a "plate"). A small preview goes down first, then 32 sharp tiles are laid on top,
   starting with the ones you are looking at. So the part in front of you is sharp long before the whole photo has arrived. */
/* full size is 5152 x 2576; the few devices that cannot hold that get half */
const HD=gl.getParameter(gl.MAX_TEXTURE_SIZE)>=6000&&(navigator.deviceMemory||8)>2,TW=HD?5152:2576,TH=TW/2,NC=8,NR=4,TL=TW/NC,HW=1288,PRE=window.__pre||{},net=window.__net,T={},jobs=[],ups=[],flying=new Map();
/* the shape of every place, one small file */
let depAsk=false,warm=0;function getDepth(){if(depAsk)return;depAsk=true;net('md/depth.webp?v=15').then(b=>createImageBitmap(b,{premultiplyAlpha:'none',colorSpaceConversion:'none'})).then(b=>{depthIn(b);warm=1}).catch(()=>{})}
let tgt=null,gaze=null,dirR=1,kbps=0,decoding=0,imgMode=false,netOK=false,dirty=true,ctxLost=false,focusAt=performance.now(),loadLog={};
const conn=navigator.connection||{},saving=()=>!!conn.saveData;
function st(id){return T[id]||(T[id]={lo:nw(),md:nw(),t:Array.from({length:NC*NR},nw),pl:null})}
function nw(){return{s:0,n:0,r:0,b:null}}
const url=(id,k)=>k==='lo'?'th/'+id+'.jpg'+net.v(id):k==='md'?'md/'+id+'.webp'+net.v(id):'pano/'+id+'/'+((k/NC)|0)+(k%NC)+(net.ext||'.webp')+net.v(id);
const slotOf=(id,k)=>k==='lo'||k==='md'?st(id)[k]:st(id).t[k];
function nextOf(id,d=dirR){const L=MAIN.includes(id)?MAIN:RING;return L[L.indexOf(id)+d]}
/* direction you will face on arriving at `to` from `from` */
function arriveU(to,from){const l=S[to].links,b=l[from];if(b!==undefined)return(b+.5)%1;return S[to].face??l[MAIN[MAIN.indexOf(to)+1]]??Object.values(l).pop()??0}
function tilesBy(u,v,hf,vf){const a=[];for(let k=0;k<NC*NR;k++){const c=(k%NC+.5)/NC,r=(((k/NC)|0)+.5)/NR;let du=Math.abs(c-u);du=Math.min(du,1-du)*360;const dv=Math.abs(r-v)*180,cs=Math.max(.35,Math.cos((r-.5)*Math.PI));a.push({k,d:Math.hypot(du*cs,dv*1.15),v:du*cs<hf/2+20&&dv<vf/2+20})}return a.sort((x,y)=>x.d-y.d)}
function gazeOf(id){if(id===cur&&!tgt)return[uAt(yaw,aCur),.5-pitch/180];if(gaze&&gaze.id===id)return[gaze.u,.52];return[arriveU(id,cur||''),.52]}
const hfov=()=>2*Math.atan(Math.tan(fov/2*D2R)*W/H)/D2R;
const has=(id,k)=>slotOf(id,k).s>=2;
function good(id){const q=st(id);if(!q.pl)return false;if(q.md.s===4)return true;const[u,v]=gazeOf(id);const a=tilesBy(u,v,hfov(),fov).filter(x=>x.v).slice(0,6);return a.every(x=>q.t[x.k].s===4)}
function sharpNow(){if(!cur)return false;const[u,v]=gazeOf(cur);return tilesBy(u,v,hfov(),fov).filter(x=>x.v&&x.d<Math.max(hfov(),fov)/2+8).every(x=>st(cur).t[x.k].on)}
function want(){const f=tgt||cur||first,L=[],seen=new Set(),add=(id,k,t,foc)=>{if(!id||!S[id]||seen.has(id+k))return;seen.add(id+k);L.push({id,k,key:id+'/'+k,tex:!!t,f:!!foc})};
 const[u,v]=gazeOf(f),A=tilesBy(u,v,hfov(),fov),vis=A.filter(x=>x.v),nx=nextOf(f),ln=[...new Set([nx,...Object.keys(S[f].links)].filter(Boolean))],fast=kbps>8000;
 if(st(f).md.s!==4)add(f,'lo',1,1);add(f,'md',1,1);if(nx)add(nx,'lo',1,1);
 vis.slice(0,6).forEach(x=>add(f,x.k,1,1));add(f,'md',1,1);ln.forEach(i=>add(i,'lo',1,1));if(picked)add(picked,'lo',0,1);vis.forEach(x=>add(f,x.k,1,1));
 if(nx){add(nx,'md',1);tilesBy(arriveU(nx,f),.52,hfov(),fov).slice(0,6).forEach(x=>add(nx,x.k,isFull(nx)))}
 A.forEach(x=>add(f,x.k,1));
 if(!saving()){ln.forEach(i=>add(i,'md',1));if(nx)tilesBy(arriveU(nx,f),.52,hfov(),fov).filter(x=>x.v).forEach(x=>add(nx,x.k,isFull(nx)));ln.forEach(i=>tilesBy(arriveU(i,f),.52,hfov(),fov).slice(0,6).forEach(x=>add(i,x.k,0)));
  const m=MAIN.indexOf(f),R=m>=0?MAIN.slice(m).concat(MAIN.slice(0,m).reverse(),RING):RING.concat(MAIN);R.forEach(i=>add(i,'lo',0));if(fast||m>=0)R.slice(0,fast?99:6).forEach(i=>add(i,'md',0));
  /* nothing more to do for this spot: quietly fetch the rest of the walk, nearest stop first, so every later step is already here */
  if(whole()&&cur&&!tgt&&opened&&vis.every(x=>has(f,x.k))){R.forEach(i=>add(i,'md',0));R.forEach(i=>tilesBy(arriveU(i,''),.52,hfov(),fov).slice(0,8).forEach(x=>add(i,x.k,0)));R.forEach(i=>{for(let k=0;k<NC*NR;k++)add(i,k,0)})}}
 return L}
const whole=()=>{const c=navigator.connection;return!(c&&(c.type==='cellular'||/2g/.test(c.effectiveType||'')))};
let pumpT=0;const pumpSoon=ms=>{clearTimeout(pumpT);pumpT=setTimeout(pump,ms||0)};
function pump(){if(ctxLost)return;const L=want(),now=performance.now(),ix=new Map(L.map((w,i)=>[w.key,i])),f=tgt||cur||first,fast=kbps>8000,max=fast?12:kbps&&kbps<500?4:6;
 /* plates: full size where you are, half size next door, the rest given back */
 const near=new Set([f,cur,nextOf(f),...Object.keys(S[f].links)]);
 if(!moving)for(const id in T){const q=T[id];if(q.pl&&!near.has(id)&&q.pl!==pA&&q.pl!==pB)dropPlate(id)}
 if(!st(f).pl||st(f).pl.w<TW)growPlate(f);
 const urgent=L.some(w=>w.f&&slotOf(w.id,w.k).s<2&&slotOf(w.id,w.k).n<3);
 flying.forEach((a,key)=>{const i=ix.get(key);if(a.ac&&(i===undefined||(urgent&&!fast&&!L[i].f&&L[i].id!==f&&L[i].id!==nextOf(f))))a.ac.abort()});
 for(const w of L){if(decoding>=4)break;if(!w.tex||(typeof w.k==='number'&&w.id!==f&&!isFull(w.id)))continue;const s=slotOf(w.id,w.k);if(s.s===2){if(!st(w.id).pl)growPlate(w.id,true);decode(w,s)}}
 let wake=0,skipped=0,local=0;flying.forEach(a=>{if(a.c)local++});for(const w of L){const s=slotOf(w.id,w.k);if(s.s)continue;if(s.r>now){wake=Math.min(wake||1e9,s.r-now);continue}const mine=!!(net.has&&net.has(url(w.id,w.k)));if(mine?local>=14||(urgent&&!w.f):flying.size-local>=max||(urgent&&!w.f&&!fast)){if(++skipped>60)break;continue}if(mine)local++;get(w,s,mine)}
 if(wake)pumpSoon(wake+20);progress()}
function get(w,s,c){s.s=1;const a={c:c?1:0,ac:window.AbortController?new AbortController():null,p:0,t:performance.now()};flying.set(w.key,a);
 blobOf(w,a).then(b=>{s.b=b;s.s=2;s.n=0;if(!a.c)rate(b.size||0);if(w.k==='lo')thumbsIn(w.id)}).catch(e=>{s.s=0;if(e&&e.name==='AbortError'){s.r=performance.now()+350;return}s.n++;s.r=performance.now()+Math.min(20000,600*Math.pow(2,s.n))}).then(()=>{flying.delete(w.key);pump()})}
/* real speed: bytes finished over the last few seconds of busy time */
let bN=0,bT=performance.now();function rate(n){const t=performance.now();bN+=n;const d=t-bT;if(d>250&&bN>4e4){const r=bN*8/d;kbps=kbps?kbps*.5+r*.5:r;bN=0;bT=t}}
function b64(b){const x=atob(b),a=new Uint8Array(x.length);for(let i=0;i<a.length;i++)a[i]=x.charCodeAt(i);return new Blob([a],{type:'image/jpeg'})}
async function blobOf(w,a){const u=url(w.id,w.k);
 if(PRE[u]){const p=PRE[u];delete PRE[u];try{const b=await p;netOK=true;return b}catch(e){}}
 if(!imgMode&&window.fetch){try{const b=await net(u,a.ac&&a.ac.signal,w.f);netOK=true;a.p=1;return b}catch(e){if(e.name==='AbortError'||netOK||/^http/.test(e.message))throw e}}
 const im=await new Promise((y,n)=>{const i=new Image();i.onload=()=>y(i);i.onerror=n;i.src=u});imgMode=true;return im}
let ibo={premultiplyAlpha:'none',colorSpaceConversion:'none'};
async function bitmap(b){if(b instanceof Image){if(b.decode)await b.decode().catch(()=>{});return b}
 if(window.createImageBitmap){try{return ibo?await createImageBitmap(b,ibo):await createImageBitmap(b)}catch(e){if(ibo){ibo=null;return bitmap(b)}}}
 const u=URL.createObjectURL(b),i=new Image();i.src=u;try{await(i.decode?i.decode():new Promise((y,n)=>{i.onload=y;i.onerror=n}))}finally{setTimeout(()=>URL.revokeObjectURL(u),3000)}return i}
function decode(w,s){s.s=3;decoding++;bitmap(s.b).then(b=>{ups.push({w,s,b})},()=>{if(/avif/.test(net.ext||''))net.ext='.webp';s.b=null;s.s=0;s.n++;s.r=performance.now()+800*Math.pow(2,s.n)}).then(()=>{decoding--;if(!ups.length)pump();wakeUp()})}
/* lay finished pieces on the plate: a couple per frame, each one fading in over what is already there */
function layPieces(now){let n=0;while(ups.length&&n<(moving?1:3)){const{w,s,b}=ups.shift(),q=st(w.id);n++;const pl=q.pl;if(!pl||(typeof w.k==='number'&&pl.w<TW)){s.s=2;if(b.close)b.close();continue}
  const bw=b.width||b.naturalWidth,bh=b.height||b.naturalHeight,t=mkTex(bw,bh,1,typeof w.k!=="number");gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,false);gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL,false);gl.texSubImage2D(gl.TEXTURE_2D,0,0,0,gl.RGBA,gl.UNSIGNED_BYTE,b);if(b.close)b.close();
  const shown=(pl===pA||pl===pB)&&pl.has;jobs.push({pl,q,t,id:w.id,k:w.k,t0:now,d:typeof w.k==='number'?620:shown?520:0,kp:0,wait:typeof w.k==='number'});s.s=4;if(cur===w.id&&typeof w.k==='number'&&!loadLog.first)loadLog.first=now}
 if(n&&!ups.length)pumpSoon();
 /* never a sharp square inside a soft view: tiles in sight wait for each other, then the whole view resolves at once */
 if(jobs.some(j=>j.wait)){for(const id of new Set(jobs.filter(j=>j.wait).map(j=>j.id))){const q=st(id),m=jobs.filter(j=>j.wait&&j.q===q),seenNow=q.pl===pA||q.pl===pB;const[gu,gv]=gazeOf(id),V=new Set(tilesBy(gu,gv,hfov(),fov).filter(x=>x.v).map(x=>x.k)),all=[...V].every(k=>q.t[k].s===4||q.t[k].n>2);for(const j of m)if(all||!V.has(j.k)){j.wait=false;j.t0=now;if(!V.has(j.k)||!seenNow)j.d=0}}}
 /* a sharp tile never goes down before the soft picture under it: its feathered rim needs something to melt into */
 for(const j of jobs)if(typeof j.k==='number'&&!j.wait&&!j.rel&&based(j.q)){j.rel=1;j.q.t[j.k].on=1;j.fresh=1}
 for(const j of jobs.slice())if(j.fresh){j.fresh=0;j.fe=rim(j.q,j.k);for(const n of around(j.k)){const e=j.q.ed&&j.q.ed.get(n);if(e){j.q.ed.delete(n);jobs.push({pl:j.pl,q:j.q,t:e,k:n,t0:now,d:480,kp:0,rel:1,fe:rim(j.q,n)})}}}
 if(jobs.some(j=>!j.wait&&(j.rel||typeof j.k!=='number'))){const u=use(P.blit);gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE);
  for(let i=0;i<jobs.length;i++){const j=jobs[i];if(!j.pl.dead&&typeof j.k==='number'&&!j.rel)continue;if(j.pl.dead){gl.deleteTexture(j.t);jobs.splice(i--,1);continue}
   const e=j.d?smooth(clamp01((now-j.t0)/j.d)):1,a=e>=1?1:(e-j.kp)/(1-j.kp);j.kp=e;const pl=j.pl,sx=pl.w/TW;target(pl);tex(0,j.t,u.t);gl.uniform1f(u.al,a);gl.uniform4fv(u.fe,j.fe||[0,0,0,0]);
   if(typeof j.k==='number'){const x=(j.k%NC)*TL,y=((j.k/NC)|0)*TL;gl.uniform4f(u.src,0,0,1,1);gl.uniform4f(u.dst,x,y,TL,TL);gl.uniform1f(u.cub,0);gl.viewport(x,y,TL,TL);tri()}
   else{gl.uniform4f(u.src,0,0,1,1);gl.uniform4f(u.dst,0,0,pl.w,pl.h);gl.uniform1f(u.cub,1);const full=pl.w===TW;gl.enable(gl.SCISSOR_TEST);for(let k=0;k<NC*NR;k++){if(full&&j.q.t[k].on)continue;if(j.k==='lo'&&j.q.md.s===4)continue;gl.scissor(Math.round((k%NC)*TL*sx),Math.round(((k/NC)|0)*TL*sx),Math.round(TL*sx),Math.round(TL*sx));tri()}gl.disable(gl.SCISSOR_TEST);j.q.base=1}
   pl.has=true;if(pl.mip){gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,pl.t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,0)}pl.mip=0;pl.at=now;if(pl===pA||pl===pB)dirty=true;if(e>=1){let keep=false;if(j.fe&&j.fe.some(x=>x)&&!j.pl.dead){const r=rim(j.q,j.k);if(r.some((x,n)=>x<j.fe[n])){j.fe=r;j.t0=now;j.d=420;j.kp=0;keep=true}else(j.q.ed||(j.q.ed=new Map())).set(j.k,j.t)}else gl.deleteTexture(j.t);if(!keep)jobs.splice(i--,1)}}
  gl.disable(gl.BLEND);onPiece();if(!ups.length)pumpSoon()}}
const based=q=>q.base||(q.lo.n>1&&q.md.n>1);
/* a tile next to one that has not arrived fades out towards it, and is finished off when it does */
function around(k){const c=k%NC,r=(k/NC)|0,a=[r*NC+(c+NC-1)%NC,r*NC+(c+1)%NC];if(r>0)a.push(k-NC);if(r<NR-1)a.push(k+NC);return a}
function rim(q,k){const c=k%NC,r=(k/NC)|0,o=n=>q.t[n].on?0:1;if(!q.base)return[0,0,0,0];return[o(r*NC+(c+NC-1)%NC),o(r*NC+(c+1)%NC),r>0?o(k-NC):0,r<NR-1?o(k+NC):0]}
function mkPlate(w,h){const lv=Math.floor(Math.log2(w))+1,p=mkRT(w,h,lv,true);gl.bindTexture(gl.TEXTURE_2D,p.t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,0);if(ANI)gl.texParameterf(gl.TEXTURE_2D,ANI.TEXTURE_MAX_ANISOTROPY_EXT,anisoMax);p.mip=0;p.has=false;p.lv=lv;return p}
function growPlate(id,half){const q=st(id),o=q.pl;if(o&&(half||o.w===TW))return;const p=mkPlate(half?HW:TW,half?HW/2:TH);
 if(o){if(o.has){const u=use(P.blit);target(p);tex(0,o.t,u.t);gl.uniform4f(u.src,0,0,1,1);gl.uniform4f(u.dst,0,0,p.w,p.h);gl.uniform1f(u.cub,1);gl.uniform1f(u.al,1);tri();p.has=true}
  for(const j of jobs)if(j.pl===o){j.pl=p;if(!j.wait)j.d=0}if(pA===o)pA=p;if(pB===o)pB=p;o.dead=1;rmRT(o)}
 q.pl=p;dirty=true;
 /* phones keep fewer full-size plates */
 const full=Object.keys(T).filter(i=>T[i].pl&&T[i].pl.w===TW&&T[i].pl!==pA&&T[i].pl!==pB&&i!==id&&i!==tgt&&i!==cur&&i!==nextOf(tgt||cur));while(full.length>(small||HD?0:2))dropPlate(full.shift())}
function dropPlate(id){const q=T[id];if(q.ed){q.ed.forEach(t=>gl.deleteTexture(t));q.ed=null}q.pl.dead=1;rmRT(q.pl);q.pl=null;q.base=0;for(const s of[q.lo,q.md,...q.t]){s.on=0;if(s.s===4)s.s=s.b?2:0}}
const isFull=id=>!!(T[id]&&T[id].pl&&T[id].pl.w===TW);
/* while you stand still: lay out the next stop at full size, sharp tiles and all, so stepping into it costs nothing */
let aheadAt=0;function ahead(now){if(small||!HD||busy||moving||introOn||tgt||now-aheadAt<400)return;aheadAt=now;const n=nextOf(cur);if(n&&isFull(n)){const p=T[n].pl;if(!p.mip&&p.has&&!jobs.length&&now-(p.at||0)>400)mip(p);return}if(!n||isFull(n)||!T[n]||!T[n].pl||!T[n].pl.has||jobs.some(j=>!j.wait)||!sharpNow())return;growPlate(n);pump()}
function mip(p){if(!p||p.mip||!p.has||p.dead)return;gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,p.t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAX_LEVEL,p.lv-1);gl.generateMipmap(gl.TEXTURE_2D);p.mip=1;p.mt=performance.now();dirty=true}
function mips(now){for(const p of[pA,pB])if(p&&!p.mip&&p.has&&now-(p.at||0)>220)mip(p)}
/* on the move: the photo ahead is smoothed for distance too, or its fine lines would shimmer */
function mipsMoving(now){for(const p of[pB,pA])if(p&&!p.mip&&p.has&&now-(p.mt||0)>180){mip(p);return}}
const gpuMB=()=>Object.values(T).reduce((a,q)=>a+(q.pl?q.pl.w*q.pl.h*4*1.333:0),0)/1e6+(rt?rt.w*rt.h*4/1e6:0);
const bar=$('bar');function progress(){if(!cur||introOn){bar.classList.remove('on');return}const[u,v]=gazeOf(tgt||cur),a=tilesBy(u,v,hfov(),fov).filter(x=>x.v),q=st(tgt||cur),k=a.filter(x=>q.t[x.k].s>=2).length/a.length,on=k<1&&performance.now()-focusAt>500;bar.classList.toggle('on',on);bar.style.transform='scaleX('+(.05+.95*k).toFixed(3)+')'}
addEventListener('online',()=>{for(const i in T)for(const s of[T[i].lo,T[i].md,...T[i].t]){s.n=0;s.r=0}pump()});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();ctxLost=true});
canvas.addEventListener('webglcontextrestored',()=>{ctxLost=false;jobs.length=0;ups.length=0;for(const i in T){const q=T[i];q.pl=null;q.ed=null;q.base=0;for(const s of[q.lo,q.md,...q.t]){s.on=0;if(s.s>=3)s.s=s.b?2:0}}pA=pB=null;rt=g1=g2=null;initGL();needSize=true;if(cur){growPlate(cur);pA=st(cur).pl}dirty=true;pump()});
/* ---------- where you are, and walking ---------- */
let cur=null,aCur=0,busy=false,moving=false,queued=null,introOn=false,yaw=0,pitch=-3,fov=80,jz=1,vy=0,vp=0,rx=0,ry=0,W=innerWidth,H=innerHeight;const look=[0,0];
let pA=null,pB=null,rA=0,rB=0,mixv=0,camP=[0,0,0],cBp=[0,0,0],EA=[15,0,EYE,0],EB=[15,0,EYE,0],mb=0,dim=0,night=0,ind=0,arrowsOn=0,arrowGoal=0;
let arrows=[],lit=null,puck=null;
/* how each step goes: [the two photos line up exactly, metres walked in the first, metres in the second, small corrections in degrees] */
const WK={"p01>p02":[0,1.9,2.6,0,0],"p02>p01":[0,2.6,1.3,0,0],"p02>p03":[1,4.31,4.31,-2.2,-1.0],"p03>p02":[1,4.31,4.31,-1.2,1.0],"p03>p04":[1,7.85,7.85,-0.3,1.1],"p04>p03":[1,7.85,7.85,-1.4,-1.1],"p04>p05":[1,4.25,4.25,2.0,2.7],"p05>p04":[1,4.25,4.25,-0.7,-2.7],"p05>p06":[1,6.83,6.83,-1.5,-2.9],"p06>p05":[1,6.83,6.83,1.4,2.9],"p06>p07":[0,2.6,1.84,0,0],"p07>p06":[0,1.84,2.6,0,0],"p07>p08":[0,1.23,1.75,0,0],"p08>p07":[0,1.75,1.23,0,0],"p08>p09":[0,2.6,2.03,0,0],"p09>p08":[0,2.03,2.6,0,0],"p09>p10":[0,1.98,1.3,0,0],"p10>p09":[0,1.5,1.98,0,0],"p10>p11":[0,1.5,1.3,0,0],"p11>p10":[0,1.5,1.3,0,0],"p11>p12":[0,1.5,1.3,0,0],"p12>p11":[0,1.5,1.3,0,0],"p12>p13":[0,1.5,1.3,0,0],"p13>p12":[0,1.5,1.3,0,0],"p13>p14":[0,1.5,1.3,0,0],"p13>p18":[0,1.46,1.3,0,0],"p14>p13":[0,1.5,1.3,0,0],"p14>p15":[1,3.56,3.56,1.6,1.5],"p18>p13":[0,1.5,1.3,0,0],"p18>p153":[0,1.46,1.3,0,0],"p15>p14":[1,3.56,3.56,0.1,-1.5],"p15>p153":[0,1.5,1.3,0,0],"p153>p15":[0,1.5,1.3,0,0],"p153>p18":[0,1.47,1.3,0,0],"p192>p20":[0,2.6,2.27,0,0],"p20>p192":[0,2.27,2.6,0,0],"p20>p21":[0,2.6,2.6,0,0],"p21>p20":[0,2.6,1.2,0,0],"p21>p22":[0,2.6,2.6,0,0],"p22>p21":[0,2.6,2.6,0,0],"p22>p24":[0,2.6,2.6,0,0],"p24>p22":[0,2.6,2.6,0,0],"p24>p26":[1,6.22,6.22,0.4,-4.5],"p26>p24":[1,6.22,6.22,4.9,4.5],"p26>p27":[0,2.6,2.6,0,0],"p27>p26":[0,2.6,2.6,0,0],"p27>p28":[0,2.6,2.6,0,0],"p28>p27":[0,2.6,2.6,0,0],"p28>p29":[0,2.6,2.6,0,0],"p29>p28":[0,2.6,2.6,0,0]},DI='p01 p02 p03 p04 p05 p06 p07 p08 p09 p10 p11 p12 p13 p14 p18 p15 p153 p192 p20 p21 p22 p24 p26 p27 p28 p29'.split(' ');
let idA=null,idB=null,walkOn=false,camQ=[0,0,0],goD=[0,-1,1.2],soft=0,carry=0;
/* a path through time with a set speed at both ends, so one step can flow into the next */
function plan(s0,v0,v1,T,t0){return{s0,v0,v1,T,t0}}
function along(p,now){const x=clamp01((now-p.t0)/p.T),D=1-p.s0,a=p.v0*p.T,b=p.v1*p.T,x2=x*x,x3=x2*x;return{s:p.s0+a*x+x3*((10*D-6*a-4*b)+x*((-15*D+8*a+7*b)+x*(6*D-3*a-3*b))),v:(a+x2*(3*(10*D-6*a-4*b)+x*(4*(-15*D+8*a+7*b)+x*5*(6*D-3*a-3*b))))/p.T,x}}
const smoothW=x=>x*.55+smooth(x)*.45;
/* a damped turn: always continuous, whatever happens to its goal */
function spring(q,to,w,dt){const x=q.p-to,e=Math.exp(-w*dt),t=(q.v+w*x)*dt;q.p=to+(x+t)*e;q.v=(q.v-w*t)*e;return q.p}
const ev4=id=>{const e=env(id);return[e.R,e.H,EYE,0]};
function buildArrows(){arrows=[];lit=null;const s=S[cur],dist=Math.min(2.7,env(cur).R*.82);for(const t in s.links)arrows.push({to:t,ps:yawOf(s.links[t],aCur),d:dist,z:1})}
let lastChap=-1,ccT=0,seenEnd=false;const ccEl=$('chapCard');
function chapCard(zh,en){ccEl.querySelector('.cc-zh').textContent=zh;ccEl.querySelector('.cc-en').textContent=en;clearTimeout(ccT);ccEl.classList.remove('on');void ccEl.offsetWidth;ccEl.classList.add('on');ccT=setTimeout(()=>ccEl.classList.remove('on'),2700)}
const noteEl=$('note');let noteT=0;function note(t){noteEl.textContent=t;noteEl.classList.add('on');clearTimeout(noteT);noteT=setTimeout(()=>noteEl.classList.remove('on'),5200)}
const CH=[['神道','Spirit road',MAIN.slice(0,7)],['地宫','Inside the tomb',MAIN.slice(7)],['陵园','Garden path',RING]];
const chapOf=id=>CH.findIndex(c=>c[2].includes(id));
let auto=false,autoT=0,turnV=0;
function setAuto(on){auto=on;clearTimeout(autoT);const b=$('bAuto');b.setAttribute('aria-pressed',on);b.setAttribute('aria-label',on?'Stop walking':'Walk the route for me');b.dataset.tip=on?'Stop':'Walk for me';b.querySelector('svg').innerHTML=on?'<path d="M9 6.5v11M15 6.5v11" stroke-width="2.4"/>':'<path d="M9 6.2v11.6l9-5.8z" fill="currentColor" stroke="none"/>';if(on)schedAuto(700)}
function schedAuto(ms){clearTimeout(autoT);if(!auto)return;autoT=setTimeout(()=>{if(!auto)return;if(busy||document.hidden||how.classList.contains('on')||cuEl.classList.contains('on'))return schedAuto(900);const l=MAIN.includes(cur)?MAIN:RING,i=l.indexOf(cur);if(i<0||i>=l.length-1){setAuto(false);return}go(l[i+1])},ms)}
function arrive(id,a){a=((a%360)+540)%360-180;const was=cur;cur=id;aCur=a;tgt=null;gaze=null;pA=st(id).pl;pB=null;rA=a*D2R;EA=ev4(id);camP=[0,0,0];mixv=0;dirty=true;seen.add(id);
 buildArrows();buildHots();arrowGoal=introOn?0:1;setTimeout(()=>{if(cur!==id)return;setPlace();if(!introOn){const c=chapOf(id);if(c!==lastChap){lastChap=c;chapCard(CH[c][0],CH[c][1])}if(id===MAIN[MAIN.length-1]&&!seenEnd){seenEnd=true;setTimeout(()=>{if(cur===id&&!busy)chapCard('王建','The emperor himself')},c===lastChap?700:3000)}}},was===null?0:40);
 if(auto)schedAuto(6200);pump();try{history.replaceState(null,'','#'+id)}catch(e){}}
const seen=new Set();
function go(id,how2){if(!cur||!S[id]||introOn)return;if(busy){if(id!==tgt)queued=id;return}if(id===cur)return;
 hint(false);closeTip();turnId++;fovId++;const prev=cur,from=S[cur],to=S[id],walk=how2!=='jump'&&from.links[id]!==undefined;
 {const L=MAIN.includes(id)?MAIN:RING,a=L.indexOf(prev),b=L.indexOf(id);dirR=a>=0&&b<a&&b>0?-1:1}
 busy=true;const au=walk?arriveU(id,prev):arriveU(id,'');tgt=id;gaze={id,u:au};focusAt=performance.now();puck=null;arrowGoal=0;hotEls.forEach(o=>o.el.classList.remove('in'));hotsEl.style.pointerEvents='none';document.body.classList.add('leaving');markNext(id);
 const wk=walk&&WK[prev+'>'+id]||null;let ps,aB;if(walk){ps=yawOf(from.links[id],aCur);aB=(au-.75)*360-ps-(wk?wk[4]:0)}else{ps=yaw;aB=(au-.75)*360-yaw}
 const dy=walk?adiff(yaw,ps):0,t0=performance.now(),v0=carry;carry=0;const sy={p:0,v:turnV},sp={p:pitch,v:0};turnV=0;const y0=yaw,om=(7.2-2.4*Math.min(1,Math.abs(dy)/120))/1000;let last=t0;look[0]=look[1]=0;vy=vp=0;growPlate(id);pump();
 animate(now=>{const ms=now-t0,dt=Math.min(50,Math.max(0,now-last));last=now;if(walk)spring(sy,dy,om,dt);yaw=y0+sy.p+look[0];pitch=sp.p+look[1];clampP();const pl=st(id).pl;
  if((good(id)&&!jobs.some(j=>j.pl===pl&&!j.d))||(pl&&pl.has&&ms>240)){document.body.classList.remove('waiting');start(now);return false}
  if(ms>500)document.body.classList.add('waiting');progress();
  if(ms>20000||(ms>3000&&st(id).lo.n>1&&st(id).md.n>1)){busy=false;tgt=null;gaze=null;queued=null;document.body.classList.remove('waiting','leaving');hotsEl.style.pointerEvents='';arrowGoal=1;hotEls.forEach(o=>o.el.classList.add('in'));markNext(null);dirty=true;if(auto)setAuto(false);
   note('That view did not load. Check your connection, then try again.');const q=st(id);for(const s of[q.lo,q.md,...q.t]){s.n=0;s.r=0}pump();return false}});
 function start(t1){const ea=env(cur),eb=env(id),real=walk&&!RM,WA=real?(wk?wk[1]:Math.min(ea.D,eb.D+1)):0,WB=real?(wk?wk[2]:WA):0,pr=(ps+(wk?wk[3]:0))*D2R,ux=Math.sin(pr),uz=-Math.cos(pr),exact=!!(wk&&wk[0]);
  pB=st(id).pl;rB=aB*D2R;EB=ev4(id);idA=cur;idB=id;walkOn=real&&!!depT;goD=[ux,uz,Math.min(1.75,Math.atan(Math.hypot(Math.tan(fov*D2R/2),Math.tan(fov*D2R/2)*W/H))+.3)];moving=true;mip(pB);mip(pA);let df=0;
  if(walk){const L=MAIN.includes(id)?MAIN:RING,ii=L.indexOf(id),pi=L.indexOf(prev),nx=pi>=0?L[ii+(ii>pi?1:-1)]:null;if(nx&&to.links[nx]!==undefined){const d=adiff(ps,yawOf(to.links[nx],aB));if(Math.abs(d)>12&&Math.abs(d)<150)df=d}}
  if(walk&&!df&&to.face!==undefined){const d=adiff(ps,yawOf(to.face,aB));if(Math.abs(d)>12&&Math.abs(d)<150)df=d}
  const T1=RM?450:walk?(exact?Math.min(2400,1250+WA*150):1650)+Math.min(420,Math.max(0,Math.abs(dy)-25)*4)+Math.min(450,Math.abs(df)*3):1250,i0=ind,i1=inside(id)?1:0,cross=i0!==i1?(i1?.3:-.12):0;
  /* metres per ms carried over from the step before */
  let P=plan(0,WA?Math.min(v0/WA,2.2/T1):0,0,T1-(v0?250:0),t1),chain=null;const hold=Math.min(.22,Math.max(0,Math.abs(dy)-30)/400);
  animate(now=>{const dt=Math.min(50,Math.max(0,now-last));last=now;let q=along(P,now);
   /* the next step is already asked for and ready: keep walking instead of stopping */
   if(real&&queued&&queued!==chain&&q.x<.8&&to.links[queued]!==undefined){const p2=st(queued).pl;if(p2&&p2.has&&good(queued)&&Math.abs(adiff(ps,yawOf(to.links[queued],aB)))<70){chain=queued;const left=Math.max(420,(P.T-(now-P.t0))*.8);P=plan(q.s,q.v,Math.min(.0016*1.6/WB,1.3*(1-q.s)/left+.0002),left,now);q=along(P,now)}}
   const t=q.x,s=clamp01(walk?q.s:ease(t));
   if(walk)spring(sy,dy+df*smooth(clamp01((s-.45)/.45)),om,dt);spring(sp,-3,.0042,dt);yaw=y0+sy.p+look[0];pitch=sp.p+look[1];clampP();
   const sa=s,sb=s-1;camP=[ux*WA*sa,0,uz*WA*sa];camQ=[ux*WB*sb,0,uz*WB*sb];cBp=[camP[0]-camQ[0],0,camP[2]-camQ[2]];
   const m=walk?(depT?smoothW(clamp01((s-.16)/.68)):exact?smooth(clamp01((s-.24)/.52)):smooth(clamp01((s-.33)/.34))):smooth(clamp01((t-.2)/.6));mixv=m;ind=i0+(i1-i0)*m;dim=(walk?0:.42*Math.pow(Math.sin(Math.PI*t),2))+cross*smooth(clamp01(s*1.6));soft=real?Math.min(1,Math.min(now-t1,Math.max(0,P.t0+P.T-now))/260):0;if(chain||v0)soft=chain&&t>.5?1:v0&&now-t1<260?1:soft;
   if(!walk&&!RM)jz=1-.05*Math.sin(Math.PI*t);
   if(t<1)return;jz=1;mb=0;moving=false;walkOn=false;busy=false;const go2=queued;queued=null;if(go2&&go2===chain){carry=P.v1*WB;turnV=sy.v}else{soft=0;vy=sy.v*16.667;if(Math.abs(vy)<.004)vy=0}arrive(id,aB);ind=i1;document.body.classList.remove('leaving');hotsEl.style.pointerEvents='';
   if(cross){const s=performance.now();animate(n=>{const k=clamp01((n-s)/1900);dim=cross*(1-smooth(k));if(k>=1){dim=0;return false}})}else dim=0;
   if(go2&&go2!==cur)go(go2);return false})}}
/* ---------- photo spots ---------- */
const hotsEl=$('hots');let hotEls=[],quietFocus=false;
function buildHots(){hotsEl.textContent='';hotEls=[];(S[cur].hot||[]).forEach((h,i)=>{if(h.info&&h.info!=='how'&&!h.ph)return;const el=document.createElement('button'),d=h.ph?PH[h.ph]:INFO[h.info],y=yawOf(h.u,aCur)*D2R,p=(.5-h.v)*Math.PI;
 el.className='hot';el.setAttribute('aria-label',d[1]);el.style.visibility='hidden';el.innerHTML='<span class="pin"><i class="pu"></i><i class="ri"></i><i class="be"></i></span><span class="lab">'+esc(h.ph?d[1]:'How the arches hold the hill')+'</span>';
 el.onclick=e=>{e.stopPropagation();if(h.info==='how')openHow();else openCU(h.ph)};el.onfocus=()=>{if(!quietFocus&&el.matches(':focus-visible')&&!busy)turnTo(yawOf(h.u,aCur))};
 hotsEl.appendChild(el);hotEls.push({el,v:[Math.cos(p)*Math.sin(y),Math.sin(p),-Math.cos(p)*Math.cos(y)],vis:null,near:false,flip:false});if(!introOn)setTimeout(()=>el.classList.add('in'),320+i*160)})}
function placeHots(){if(!hotEls.length)return;let nb=null,nd=Math.min(W,H)*.34;const bx=[drawer,mapP].filter(e=>e.classList.contains('on')).map(e=>e._r).filter(Boolean),cq=$('cap2');if(!isPh()&&!drawer.classList.contains('on'))bx.push([cq.offsetLeft,cq.offsetTop,cq.offsetWidth,cq.offsetHeight]);const _q=0;const sc=Math.max(.8,Math.min(1.5,Math.sqrt(78/fov)));
 for(const o of hotEls){const q=project(o.v),x=q[0],y=q[1],vis=q[2]&&x>-10&&x<W+10&&y>70&&y<H-(isPh()&&!drawer.classList.contains('on')?232:30)&&!bx.some(r=>x>r[0]-6&&x<r[0]+r[2]+6&&y>r[1]-6&&y<r[1]+r[3]+6);
  if(vis!==o.vis){o.vis=vis;o.el.style.visibility=vis?'visible':'hidden'}if(!vis)continue;o.el.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0) scale('+sc.toFixed(3)+')';o.el.style.setProperty('--az',(yaw*1.7).toFixed(0)+'deg');
  const fl=x>W*.62;if(fl!==o.flip){o.flip=fl;o.el.classList.toggle('flip',fl)}const d=Math.hypot(x-W/2,y-H/2);if(d<nd){nd=d;nb=o}}
 for(const o of hotEls){const n=o===nb;if(n!==o.near){o.near=n;o.el.classList.toggle('near',n)}}}
/* ---------- caption, next stop, story drawer ---------- */
const drawer=$('drawer'),mapP=$('mapP');
const arrowR='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
function countOf(id){const i=MAIN.indexOf(id);return i>=0?[i+1,MAIN.length]:[RING.indexOf(id)+1,RING.length]}
function thumb(el,id,from){const b=st(id).md.b||st(id).lo.b||null,u=arriveU(id,from||'');let src='';el._w=null;if(b instanceof Blob&&b.size)src=thumbURL(id,b);else if(b instanceof Image)src=b.src;else{el._w=[id,from];el.style.backgroundImage='none';return}
 const w=el.clientWidth||68,h=el.clientHeight||w,iw=Math.max(w*3.9,h*2.5),f=((u%1)+1)%1;el.style.backgroundImage='url("'+src+'")';el.style.backgroundSize=iw.toFixed(0)+'px auto';el.style.backgroundPosition=(w/2-f*iw).toFixed(0)+'px '+(h/2-iw*.25).toFixed(0)+'px'}
function thumbsIn(id){for(const e of[$('nxP'),$('mpI')])if(e._w&&e._w[0]===id)thumb(e,...e._w)}
const TU={};function thumbURL(id,b){if(!TU[id]||TU[id].b!==b){if(TU[id])URL.revokeObjectURL(TU[id].u);TU[id]={b,u:URL.createObjectURL(b)}}return TU[id].u}
let nxGo=null;
function setPlace(){const s=S[cur],ci=chapOf(cur),[n,m]=countOf(cur),list=MAIN.includes(cur)?MAIN:RING,i=list.indexOf(cur);
 for(const p of['c','d']){$(p+'Zh').textContent=s.zh;$(p+'T').textContent=s.en;$(p+'N').textContent=CH[ci][1]+', stop '+n+' of '+m}
 $('plP').textContent=s.p;$('plA').innerHTML='<b>Picture it.</b> '+esc(s.a);
 const ks=(s.hot||[]).filter(h=>h.ph).map(h=>h.ph),ph=$('plPh');ph.innerHTML=ks.map(k=>`<button data-k="${k}"><img src="${net.at()}ph/s/${k}.webp?v=12" data-l="ph/s/${k}.webp?v=12" onerror="if(this.dataset.l){this.src=this.dataset.l;this.dataset.l=''}" alt="" decoding="async"><span>${esc(PH[k][1])}</span></button>`).join('');ph.style.display=ks.length?'':'none';ph.querySelectorAll('button').forEach(b=>b.onclick=()=>openCU(b.dataset.k));
 const L=$('plL');L.textContent='';const add=(t,f)=>{const b=document.createElement('button');b.innerHTML='<span>'+esc(t)+'</span>'+arrowR;b.onclick=f;L.appendChild(b)};
 if(s.how)add('How the arches hold up the hill',openHow);if(s.ring)add('Walk the garden path round the mound',()=>go('p192','jump'));if(s.ringStop)add(cur==='p29'?'Rejoin the walk to the tomb':'Back to the walk to the tomb',()=>go(cur==='p29'?'p05':'p06','jump'));L.style.display=L.children.length?'':'none';
 const end=i>=list.length-1,nx=end?(list===MAIN?'p192':'p05'):list[i+1];nxGo=()=>go(nx,end?'jump':undefined);
 $('nxS').textContent=end?'After this':'Next';$('nxT').textContent=end?(list===MAIN?'Garden path':'Rejoin the walk'):S[nx].en;thumb($('nxP'),nx,end?'':cur);$('bNext').setAttribute('aria-label','Next stop: '+$('nxT').textContent);
 const bp=$('bPrev');bp.disabled=i<=0;bp.setAttribute('aria-label',i>0?'Back to '+S[list[i-1]].en:'Back');bp.onclick=()=>{if(i>0)go(list[i-1])};
 document.querySelector('.d-body').scrollTop=0;renderCap();drawPlan();for(const e of[$('cap2'),drawer]){e.classList.remove('enter');void e.offsetWidth;e.classList.add('enter')}glassWake()}
$('bNext').onclick=()=>nxGo&&nxGo();
const capEl=$('cap');
function buildCap(){capEl.innerHTML=CH.map((c,k)=>`<div class="ch" data-c="${k}"><button class="ch-l" aria-label="${c[1]}"><span lang="zh">${c[0]}</span><em>${c[1]}</em></button><div class="tks">${c[2].map(id=>`<button class="tk" data-id="${id}" aria-label="${esc(S[id].en)}"><i></i></button>`).join('')}</div></div>`).join('')+'<div class="mini-n" id="miniN"></div>';
 capEl.querySelectorAll('.tk').forEach(b=>{b.onclick=()=>go(b.dataset.id);b.onmouseenter=()=>{const r=b.getBoundingClientRect();tipAt(S[b.dataset.id].en,r.left+r.width/2,r.bottom+8,1)};b.onmouseleave=closeTip});
 capEl.querySelectorAll('.ch-l').forEach((b,k)=>b.onclick=()=>{if(chapOf(cur)!==k)go(CH[k][2][0],'jump')})}
function renderCap(){const ci=chapOf(cur),mi=MAIN.indexOf(cur),ri=RING.indexOf(cur),[n,m]=countOf(cur);capEl.querySelectorAll('.ch').forEach((e,k)=>e.classList.toggle('on',k===ci));
 capEl.querySelectorAll('.tk').forEach(b=>{const id=b.dataset.id,a=MAIN.indexOf(id),r=RING.indexOf(id);b.className='tk'+(id===cur?' now':(a>=0?(ri>=0||a<mi):(ri>=0&&r<ri))?' past':'');if(id===cur)b.setAttribute('aria-current','step');else b.removeAttribute('aria-current')});
 $('miniN').innerHTML='<span lang="zh">'+CH[ci][0]+'</span><b>'+n+'</b><i>of '+m+'</i>';$('cBar').style.transform='scaleX('+(n/m)+')'}
function markNext(id){capEl.querySelectorAll('.tk').forEach(b=>b.classList.toggle('next',b.dataset.id===id))}
/* panels open and close; only one at a time where space is short */
function panel(el,on,btn){if(el.classList.contains('on')===on)return;if(on&&W<1180){for(const o of[drawer,mapP])if(o!==el)panel(o,false)}
 el.classList.toggle('on',on);el.inert=!on;const b=el===drawer?$('more'):$('bMap');b.setAttribute('aria-expanded',on);document.body.classList.toggle(el===drawer?'story':'mapped',on);el.style.transform='';glassWake();if(on&&el===mapP){drawPlan();pick(cur)}if(!on&&el.contains(document.activeElement))b.focus({preventScroll:true})}
const showPlace=on=>panel(drawer,on),showMap=on=>panel(mapP,on);
$('more').onclick=()=>showPlace(true);$('dX').onclick=()=>showPlace(false);$('bMap').onclick=()=>showMap(!mapP.classList.contains('on'));$('mX').onclick=()=>showMap(false);
$('mark').onclick=()=>go('p01','jump');
/* phones: the sheet follows your finger */
for(const el of[drawer,mapP]){const h=el.querySelector('.p-h');let y0=null,d=0,t0=0;h.addEventListener('pointerdown',e=>{if(!isPh()||e.target.closest('button'))return;y0=e.clientY;d=0;t0=performance.now();h.setPointerCapture(e.pointerId);el.classList.add('pull')});
 h.addEventListener('pointermove',e=>{if(y0===null)return;d=e.clientY-y0;if(d<0)d*=.18;el.style.transform='translate3d(0,'+d+'px,0)';glassWake(120)});const end=()=>{if(y0===null)return;y0=null;el.classList.remove('pull');const v=d/(performance.now()-t0);el.style.transform='';glassWake();if(d>90||v>.55&&d>20)panel(el,false)};h.addEventListener('pointerup',end);h.addEventListener('pointercancel',end)}
{const c=$('cap2');let y0=null;c.addEventListener('pointerdown',e=>{y0=e.clientY});addEventListener('pointerup',e=>{if(y0!==null&&isPh()&&e.clientY-y0<-28)showPlace(true);y0=null})}
/* ---------- site map ---------- */
const map=document.getElementById('map');
function drawMap(){const P=id=>[POS[id][0],-POS[id][1]];let h='';
 h+='<rect x="-58" y="6" width="116" height="7" fill="rgba(214,180,124,.08)"/><text x="54" y="11.5" font-size="5" font-style="italic" text-anchor="end" fill="rgba(239,230,214,.5)">Yongling Road</text>';
 h+='<circle cx="0" cy="-88" r="40" fill="rgba(96,104,62,.42)" stroke="rgba(214,180,124,.45)" stroke-width=".6"/>';
 h+='<circle cx="0" cy="-88" r="45" fill="none" stroke="rgba(214,180,124,.22)" stroke-width="2.4"/>';
 h+='<rect x="-4" y="-101" width="8" height="30" rx="1.5" fill="rgba(150,74,48,.75)" stroke="rgba(214,180,124,.6)" stroke-width=".4"/>';
 h+='<text x="0" y="-137" font-size="6.6" text-anchor="middle" fill="rgba(214,180,124,.9)">墓冢 <tspan font-style="italic" fill="rgba(239,230,214,.7)">the mound</tspan></text>';
 h+='<rect x="-34" y="-30" width="20" height="13" rx="1.5" fill="rgba(214,180,124,.1)"/><rect x="14" y="-30" width="20" height="13" rx="1.5" fill="rgba(214,180,124,.1)"/>';
 h+='<text x="-24" y="-22" font-size="4.6" text-anchor="middle" font-style="italic" fill="rgba(239,230,214,.55)">hall</text><text x="24" y="-22" font-size="4.6" text-anchor="middle" font-style="italic" fill="rgba(239,230,214,.55)">hall</text>';
 const seg=(a,b,c)=>{const p=P(a),q=P(b);return `<line x1="${p[0]}" y1="${p[1]}" x2="${q[0]}" y2="${q[1]}" stroke="${c}" stroke-width="1.3" stroke-linecap="round"/>`};
 ALL.forEach(a=>{for(const b in S[a].links)if(a<b)h+=seg(a,b,'rgba(214,180,124,.45)')});
 const c=P(cur);const br=((uAt(yaw,aCur)-S[cur].uN)*360);
 h+=`<g id="cone" transform="translate(${c[0]} ${c[1]}) rotate(${br.toFixed(1)})"><path d="M0 0 L-6 -13 A14 14 0 0 1 6 -13Z" fill="rgba(214,180,124,.38)"/></g>`;
 ALL.forEach(id=>{const p=P(id);h+=`<circle class="s hit" data-id="${id}" cx="${p[0]}" cy="${p[1]}" r="5.5" fill="transparent"><title>${esc(S[id].en)}</title></circle>`});
 ALL.forEach(id=>{const p=P(id),on=id===cur;h+=`<circle class="s dot" pointer-events="none" data-id="${id}" cx="${p[0]}" cy="${p[1]}" r="${on?3.4:2.2}" fill="${on?'#b3301c':(RING.includes(id)?'rgba(239,230,214,.7)':'#efe6d6')}" stroke="${on?'#f3d9b6':'rgba(0,0,0,.6)'}" stroke-width=".6"><title>${esc(S[id].en)}</title></circle>`});
 map.innerHTML=h;map.style.fontFamily='"EB Garamond","Noto Serif SC",serif';map.querySelectorAll('.s').forEach(el=>el.addEventListener('click',()=>go(el.dataset.id,S[cur].links[el.dataset.id]!==undefined?'walk':'jump')))}
function updCone(){const g=document.getElementById('cone');if(!g||!cur)return;const c=POS[cur];const br=((uAt(yaw,aCur)-S[cur].uN)*360);g.setAttribute('transform',`translate(${c[0]} ${-c[1]}) rotate(${br.toFixed(1)})`)}

let picked=null;function drawPlan(){if(!mapP.classList.contains('on')||!cur)return;drawMap();map.querySelectorAll('.s').forEach(e=>{const c=e.cloneNode(true);e.replaceWith(c)});
 let h='';for(const L of[MAIN,RING])for(let i=1;i<L.length;i++)if(seen.has(L[i])&&seen.has(L[i-1])){const a=POS[L[i-1]],b=POS[L[i]];h+=`<line x1="${a[0]}" y1="${-a[1]}" x2="${b[0]}" y2="${-b[1]}" stroke="#f3dcae" stroke-width="1.7" stroke-linecap="round"/>`}
 const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=h;map.insertBefore(g,$('cone'));}
function nearest(e){const m=map.getScreenCTM().inverse(),x=e.clientX*m.a+m.e,y=e.clientY*m.d+m.f;let b=null,bd=e.pointerType==='touch'?26:13;for(const id of ALL){const p=POS[id],d=Math.hypot(p[0]-x,-p[1]-y);if(d<bd){bd=d;b=id}}return b}
function pick(id){picked=id;if(id&&!has(id,'lo'))pumpSoon();const p=$('mpv');map.querySelectorAll('.dot').forEach(d=>d.classList.toggle('pk',d.dataset.id===id&&id!==cur));if(!id)return;thumb($('mpI'),id,'');const[n,m]=countOf(id);$('mpT').textContent=S[id].en;$('mpN').textContent=id===cur?'You are here':CH[chapOf(id)][1]+', stop '+n+' of '+m;p.classList.toggle('here',id===cur)}
{let dn=false;map.addEventListener('pointerdown',e=>{dn=true;if(e.pointerType==='touch'){try{map.setPointerCapture(e.pointerId)}catch(_){}}const n=nearest(e);if(n)pick(n)});map.addEventListener('pointermove',e=>{if(e.pointerType==='touch'&&!dn)return;const n=nearest(e);map.style.cursor=n?'pointer':'';if(n&&n!==picked)pick(n)});
 map.addEventListener('pointerup',e=>{dn=false;if(e.pointerType!=='touch'){const n=nearest(e);if(n)goPick(n)}});map.addEventListener('pointerleave',e=>{if(!dn&&e.pointerType!=='touch')pick(cur)})}
function goPick(id){if(!id||id===cur)return;if(isPh())showMap(false);go(id,S[cur].links[id]!==undefined?undefined:'jump')}
$('mpG').onclick=()=>goPick(picked);
/* keep keyboard and screen readers inside whatever is open */
function modal(el,on){[...document.body.children].forEach(c=>{if(c!==el&&!/SCRIPT|STYLE/.test(c.tagName))c.inert=on});if(!on){drawer.inert=!drawer.classList.contains('on');mapP.inert=!mapP.classList.contains('on')}}

/* ---------- looking around ---------- */
const pts=new Map();let drag=0,lx=0,ly=0,pin0=0,fov0=75,trail=[],hov=null,touch=false;
function groundAt(x,y){if(!cur)return null;const d=unproject(x,y);if(d[1]>-.08)return null;const k=-EYE/d[1],p=[d[0]*k,d[2]*k],r=Math.hypot(p[0],p[1]);return r<env(cur).R*.92&&r>.5?p:null}
function arrowAt(x,y){const d=unproject(x,y);if(d[1]>-.05)return null;const k=-EYE/d[1],gx=d[0]*k,gz=d[2]*k;for(const a of arrows){const s=a.ps*D2R;if(Math.hypot(gx-Math.sin(s)*a.d,gz+Math.cos(s)*a.d)<.6)return a}return null}
function linkToward(p){if(!p)return null;const b=Math.atan2(p[0],-p[1])/D2R;let best=null,bd=50;for(const a of arrows){const d=Math.abs(adiff(a.ps,b));if(d<bd){bd=d;best=a}}return best}
canvas.addEventListener('pointerdown',e=>{if(introOn)return;if(auto)setAuto(false);touch=e.pointerType==='touch';turnId++;fovId++;fovGoal=0;try{canvas.setPointerCapture(e.pointerId)}catch(_){}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});hov=null;
 if(pts.size===1){drag=0;lx=e.clientX;ly=e.clientY;vy=vp=0;trail=[[e.timeStamp,lx,ly]];canvas.classList.add('drag')}if(pts.size===2){const[a,b]=[...pts.values()];pin0=Math.hypot(a.x-b.x,a.y-b.y);fov0=fov}});
canvas.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId)){hov=[e.clientX,e.clientY];return}pts.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(pts.size===2){const[a,b]=[...pts.values()];if(pin0>0)fov=Math.max(FMIN,Math.min(FMAX,fov0*pin0/Math.hypot(a.x-b.x,a.y-b.y)));drag=99;return}
 const dx=e.clientX-lx,dy=e.clientY-ly;lx=e.clientX;ly=e.clientY;drag+=Math.abs(dx)+Math.abs(dy);const k=fov/H;rx-=dx*k;ry+=dy*k;const n=e.timeStamp;trail.push([n,lx,ly]);while(trail.length>2&&n-trail[0][0]>90)trail.shift();puck=null;if(drag>8)hint(false)});
function endP(e){if(!pts.has(e.pointerId))return;pts.delete(e.pointerId);if(pts.size===1){const p=[...pts.values()][0];lx=p.x;ly=p.y;trail=[]}if(pts.size<2)pin0=0;if(pts.size)return;canvas.classList.remove('drag');
 const n=e.timeStamp,a=trail[0],b=trail[trail.length-1];if(!busy&&drag>8&&a&&b&&n-b[0]<60&&b[0]-a[0]>12){const k=fov/H*16.667/(b[0]-a[0]);vy=Math.max(-8,Math.min(8,-(b[1]-a[1])*k));vp=Math.max(-4,Math.min(4,(b[2]-a[2])*k))}else vy=vp=0;
 if(drag<7&&e.type==='pointerup'){const t=arrowAt(e.clientX,e.clientY)||linkToward(groundAt(e.clientX,e.clientY));if(t)go(t.to)}}
canvas.addEventListener('pointerup',endP);canvas.addEventListener('pointercancel',endP);canvas.addEventListener('pointerleave',()=>{hov=null;if(!pts.size){puck=null;dirty=true;closeTip()}});
const tip=$('tip');let tipOn=false;function tipAt(t,x,y,c){tip.textContent=t;tip.classList.add('on');tipOn=true;const w=tip.offsetWidth;tip.style.transform='translate3d('+Math.max(8,Math.min(W-w-8,c?x-w/2:x))+'px,'+y+'px,0)'}
function closeTip(){if(tipOn){tipOn=false;tip.classList.remove('on')}}
function hover(x,y){if(busy||introOn)return;const a=arrowAt(x,y),p=groundAt(x,y),l=a||linkToward(p);canvas.classList.toggle('can',!!l);if(l!==lit){lit=l;dirty=true}const q=p&&!a?p:null;if(q||puck)dirty=true;puck=q;if(l)tipAt(S[l.to].en,x+18,y+18);else closeTip()}
canvas.addEventListener('wheel',e=>{e.preventDefault();if(introOn)return;glideFov((fovGoal||fov)*Math.exp(Math.max(-60,Math.min(60,e.deltaY*(e.deltaMode?18:1)))*(e.ctrlKey?.01:.0016)))},{passive:false});
canvas.addEventListener('dblclick',e=>{if(introOn)return;if(!arrowAt(e.clientX,e.clientY)&&!linkToward(groundAt(e.clientX,e.clientY)))glideFov(fov*.62)});
const FMIN=28,FMAX=100;function baseFov(){const a=innerWidth/innerHeight;return a>=1?Math.max(54,Math.min(78,2*Math.atan(Math.tan(49*D2R)/a)/D2R)):86}
function clampP(){pitch=Math.max(-85,Math.min(85,pitch))}
let fovId=0,turnId=0,fovGoal=0;function glideFov(f){fovGoal=Math.max(FMIN,Math.min(FMAX,f));const id=++fovId;let last=performance.now();animate(n=>{if(id!==fovId)return false;const k=1-Math.exp(-Math.min(60,n-last)/110);last=n;fov+=(fovGoal-fov)*k;if(Math.abs(fovGoal-fov)<.03){fov=fovGoal;fovGoal=0;return false}})}
function turnTo(t,ms=900){const id=++turnId,y0=yaw,d=adiff(yaw,t),t0=performance.now();vy=vp=rx=ry=0;animate(n=>{if(id!==turnId||busy)return false;const k=clamp01((n-t0)/ms);yaw=y0+d*ease(k);if(k>=1)return false})}
const fsOK=!!(document.documentElement.requestFullscreen||document.documentElement.webkitRequestFullscreen);if(!fsOK)$('bFs').remove();else $('bFs').onclick=()=>{const d=document,e=d.documentElement;if(!(d.fullscreenElement||d.webkitFullscreenElement))Promise.resolve((e.requestFullscreen||e.webkitRequestFullscreen).call(e)).catch(()=>{});else(d.exitFullscreen||d.webkitExitFullscreen).call(d)};
$('bAuto').onclick=()=>setAuto(!auto);
addEventListener('keydown',e=>{if(e.metaKey||e.ctrlKey||e.altKey)return;const btn=e.target.closest&&e.target.closest('button');if(introOn){if(e.key==='Enter'&&!btn)enter();return}
 if(cuEl.classList.contains('on')){if(e.key==='Escape')closeCU();return}if(how.classList.contains('on')){if(e.key==='Escape')closeHow();if(e.key==='ArrowRight')hStep(hs+1);if(e.key==='ArrowLeft')hStep(hs-1);return}
 if(e.key==='Escape'){if(mapP.classList.contains('on'))showMap(false);else showPlace(false);return}if(e.target.closest&&e.target.closest('.d-body')&&/Arrow(Up|Down)/.test(e.key))return;
 if(e.key==='ArrowLeft'||e.key==='a'){turnId++;vy=Math.max(-2.6,vy-1.3);e.preventDefault()}if(e.key==='ArrowRight'||e.key==='d'){turnId++;vy=Math.min(2.6,vy+1.3);e.preventDefault()}
 const ahead=o=>{let best=null,bd=70;for(const a of arrows){const d=Math.abs(adiff(yaw+o,a.ps));if(d<bd){bd=d;best=a}}if(best)go(best.to)};if(e.key==='ArrowUp'||e.key==='w'){e.preventDefault();ahead(0)}if(e.key==='ArrowDown'||e.key==='s'){e.preventDefault();ahead(180)}
 if(e.key==='m')showMap(!mapP.classList.contains('on'));if(e.key==='+'||e.key==='=')glideFov((fovGoal||fov)*.8);if(e.key==='-')glideFov((fovGoal||fov)/.8)});
let hinted=true;function hint(on){if(!on&&hinted&&document.body.classList.contains('hinting')){hinted=false;$('hint').classList.add('off')}}

/* ---------- close-up: quick version first, full camera resolution right after ---------- */
const cuEl=$('cu'),cuImg=$('cui'),cuF=$('cuf'),cuW=$('cuw');let cs=1,cx=0,cy=0,cbase=1,cw0=1600,ch0=1200,cp=new Map(),cpd=0,cps=1,cuFrom=null;
cuImg.onload=()=>{cw0=cuImg.naturalWidth;ch0=cuImg.naturalHeight;fitCU();cuImg.classList.add('ok')};let cuK='';cuImg.onerror=()=>{if(cuK&&cuImg.src.includes('jsdelivr')){cuImg.src='ph/'+cuK+'.jpg?v=12';return}if(cuEl.classList.contains('on')){closeCU();note('That photo did not load. Check your connection, then try again.')}};cuF.onload=()=>cuF.classList.add('ok');
function fitCU(){cbase=isPh()||W<H?Math.min(W/cw0,H/ch0):Math.min(W/cw0,H/ch0);cs=1;cx=cy=0;applyCU()}
function openCU(k){const d=PH[k];if(!cuEl.classList.contains('on'))cuFrom=document.activeElement;for(const i of[cuImg,cuF]){i.classList.remove('ok');i.removeAttribute('src')}cuEl.style.setProperty('--bg','url("'+net.at()+'ph/s/'+k+'.webp?v=12")');cuK=k;cuImg.src=net.at()+'ph/'+k+'.jpg?v=12';cuImg.alt=d[1];cuF.src=net.at()+'ph/full/'+k+'.webp?v=12';
 $('cuT').innerHTML=esc(d[1])+' <span lang="zh">'+esc(d[0])+'</span>';$('cuP').textContent=d[2];$('cuA').innerHTML='<b>Picture it.</b> '+esc(d[3]);cuEl.classList.add('on');modal(cuEl,true);$('cux').focus({preventScroll:true})}
function closeCU(){if(!cuEl.classList.contains('on'))return;cuEl.classList.remove('on');modal(cuEl,false);dirty=true;wakeUp();if(cuFrom&&cuFrom.isConnected){quietFocus=true;cuFrom.focus({preventScroll:true});quietFocus=false}cuFrom=null}
function applyCU(){const s=cbase*cs,w=cw0*s,h=ch0*s,up=isPh()?-Math.min(H*.16,Math.max(0,(H-h)/2-76))*clamp01(2-cs):0,mx=Math.max(0,(w-W)/2)+60,my=Math.max(0,(h-H)/2)+60;if(cs>1){cx=Math.max(-mx,Math.min(mx,cx));cy=Math.max(-my,Math.min(my,cy))}else cx=cy=0;for(const i of[cuImg,cuF]){i.style.width=cw0+'px';i.style.height=ch0+'px';i.style.transform=`translate(${-w/2+cx}px,${-h/2+cy+up}px) scale(${s})`}cuEl.classList.toggle('z',cs>1.05)}
$('cux').onclick=closeCU;cuW.addEventListener('wheel',e=>{e.preventDefault();cs=Math.max(1,Math.min(6,cs*Math.exp(-e.deltaY*.0015)));applyCU()},{passive:false});
cuW.addEventListener('pointerdown',e=>{try{cuW.setPointerCapture(e.pointerId)}catch(_){}cp.set(e.pointerId,{x:e.clientX,y:e.clientY});if(cp.size===2){const[a,b]=[...cp.values()];cpd=Math.hypot(a.x-b.x,a.y-b.y);cps=cs}});
cuW.addEventListener('pointermove',e=>{if(!cp.has(e.pointerId))return;const o=cp.get(e.pointerId);cp.set(e.pointerId,{x:e.clientX,y:e.clientY});if(cp.size===2){const[a,b]=[...cp.values()];cs=Math.max(1,Math.min(6,cps*Math.hypot(a.x-b.x,a.y-b.y)/cpd));applyCU();return}if(cs>1){cx+=e.clientX-o.x;cy+=e.clientY-o.y;applyCU()}});
['pointerup','pointercancel'].forEach(t=>cuW.addEventListener(t,e=>cp.delete(e.pointerId)));cuW.addEventListener('dblclick',()=>{cs=cs>1?1:2.6;applyCU()});
/* ---------- how it stands ---------- */
const how=document.getElementById('how');let hs=0;
const HS=[
 ['Build on the ground','先在地面建墓室','Most imperial tombs were dug deep underground. At Yongling the builders levelled the ground and built the stone rooms on top of it, on a foundation of cobbles. It is the only known emperor’s tomb whose chamber stands above ground.','Building a house with no basement: the ground floor sits right on the earth.'],
 ['Roof it with arches','用石券做顶','Instead of a flat stone roof, they built a row of curved stone arches over the rooms, one after another, from the front room to the rear room.','Press your fingertips together to make a peak. Push down on top, and your fingers press harder into each other instead of folding. An arch does the same with stone.'],
 ['Pile on the hill','堆起封土','Finally, earth was heaped over the whole building, making a round mound about 15 m high and about 80 m across.','A five-storey building made of soil, sitting on the roof of the tomb.'],
 ['Why it still stands','为什么至今不塌','The earth pushes down on every arch. The curve turns that push sideways and down into the thick side walls and the ground, so the stones squeeze tighter together instead of falling in. That is why the rooms have stood for over 1,100 years, with some repairs in the 1950s and 1980s.','A stone bridge carrying traffic. The heavier the load, the more tightly the stones lock together.']];
const dg=document.getElementById('dg');
function drawDG(n){const L=(on,s)=>on?s:'';let h='<rect width="640" height="400" fill="#efe6d4"/>';
 h+='<rect x="0" y="318" width="640" height="82" fill="#b49a76"/><text x="16" y="388" font-size="13" fill="#4a3a26">Original ground level</text><line x1="0" y1="318" x2="640" y2="318" stroke="#4a3a26" stroke-width="2"/>';
 if(n>=2)h+='<path d="M20 318 C 140 0, 500 0, 620 318 Z" fill="#8a9062" stroke="#5c6338" stroke-width="2"/><text x="120" y="292" font-size="15" fill="#24361a" font-weight="600">Earth mound</text><text x="120" y="308" font-size="13" fill="#24361a">about 15 m high</text>';
 // walls
 h+='<rect x="236" y="202" width="34" height="116" fill="#a7674f" stroke="#5a3324" stroke-width="2"/><rect x="370" y="202" width="34" height="116" fill="#a7674f" stroke="#5a3324" stroke-width="2"/>';
 h+='<rect x="270" y="300" width="100" height="18" fill="#cdb79a" stroke="#5a3324" stroke-width="1.5"/><text x="320" y="313" font-size="11" text-anchor="middle" fill="#4a3a26">stone floor</text>';
 if(n>=1){h+='<path d="M236 202 A84 84 0 0 1 404 202 L370 202 A50 50 0 0 0 270 202 Z" fill="#b97a5e" stroke="#5a3324" stroke-width="2"/>';
  for(let i=0;i<9;i++){const a=Math.PI*(1-i/8),r1=50,r2=84;h+=`<line x1="${320+Math.cos(a)*r1}" y1="${202-Math.sin(a)*r1}" x2="${320+Math.cos(a)*r2}" y2="${202-Math.sin(a)*r2}" stroke="#5a3324" stroke-width="1.5"/>`}
  h+='<text x="320" y="248" font-size="13" text-anchor="middle" fill="#3b2418" font-weight="600">stone arch</text>'}
 h+='<rect x="270" y="252" width="100" height="48" fill="rgba(255,255,255,.35)"/><text x="320" y="282" font-size="12" text-anchor="middle" fill="#3b2418">tomb room</text>';
 if(n===0)h+='<text x="320" y="170" font-size="15" text-anchor="middle" fill="#3b2418" font-weight="600">Walls built on the ground, not in a pit</text><path d="M320 178 v18" stroke="#3b2418" stroke-width="2" marker-end="url(#ar)"/>';
 if(n>=3){const ar=(x1,y1,x2,y2,c)=>`<path d="M${x1} ${y1} L${x2} ${y2}" stroke="${c}" stroke-width="5" marker-end="url(#ar2)" stroke-linecap="round"/>`;
  h+=ar(320,40,320,104,'#b3301c')+ar(250,70,272,124,'#b3301c')+ar(390,70,368,124,'#b3301c');
  h+=ar(262,170,232,212,'#35506b')+ar(378,170,408,212,'#35506b')+ar(253,300,253,346,'#35506b')+ar(387,300,387,346,'#35506b');
  h+='<text x="410" y="84" font-size="13" fill="#7a1d10" font-weight="600">weight of earth</text><text x="440" y="236" font-size="13" fill="#24384d" font-weight="600">pushed sideways</text><text x="440" y="252" font-size="13" fill="#24384d" font-weight="600">and down into walls</text>'}
 h+='<defs><marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#3b2418"/></marker><marker id="ar2" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="3.2" markerHeight="3.2" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>';
 h+=`<text x="624" y="24" font-size="12" text-anchor="end" fill="#4a3a26">Cross-section, simplified, not to scale</text>`;dg.innerHTML=h;dg.style.fontFamily='"EB Garamond",Georgia,serif'}
const hd=document.getElementById('hDots');HS.forEach((s,i)=>{const b=document.createElement('button');b.textContent=i+1;b.setAttribute('aria-label','Step '+(i+1));b.onclick=()=>hStep(i);hd.appendChild(b)});
function hStep(i){hs=Math.max(0,Math.min(HS.length-1,i));const s=HS[hs];drawDG(hs);
 hd.querySelectorAll('button').forEach((b,j)=>b.classList.toggle('on',j===hs));
 document.getElementById('hH').innerHTML=esc(s[0])+'<span>'+esc(s[1])+'</span>';document.getElementById('hP').textContent=s[2];document.getElementById('hA').innerHTML=AN(esc(s[3]));
 document.getElementById('hPrev').disabled=hs===0;const nx=document.getElementById('hNext');nx.textContent=hs===HS.length-1?'Back to the tour':'Next step';
 document.getElementById('quiz').classList.toggle('on',hs===HS.length-1)}
document.getElementById('hPrev').onclick=()=>hStep(hs-1);
document.getElementById('hNext').onclick=()=>{if(hs===HS.length-1)closeHow();else hStep(hs+1)};
let howFrom=null;function openHow(){if(!how.classList.contains('on'))howFrom=document.activeElement;how.classList.add('on');modal(how,true);hStep(0);document.getElementById('howX').focus()}
function closeHow(){if(!how.classList.contains('on'))return;how.classList.remove('on');modal(how,false);dirty=true;if(howFrom&&howFrom.isConnected)howFrom.focus({preventScroll:true});howFrom=null}
document.getElementById('howX').onclick=closeHow;document.getElementById('bHow').onclick=openHow;
const Q=[['The soil is light, so it doesn’t weigh much',0,'Not quite: a 15 m mound of earth weighs tens of thousands of tonnes.'],
 ['The curved arches turn the weight sideways into the walls and ground',1,'Yes. The curve spreads the load so the stones squeeze together instead of falling in.'],
 ['Steel beams were hidden in the roof',0,'No steel here: it was built in 918 from stone and brick.']];
const qo=document.getElementById('qo');Q.forEach(q=>{const b=document.createElement('button');b.textContent=q[0];b.onclick=()=>{qo.querySelectorAll('button').forEach(x=>x.className='');b.className=q[1]?'ok':'no';document.getElementById('qf').textContent=q[2]};qo.appendChild(b)});


/* ---------- camera ---------- */
let pmx=1,pmy=1,p8=0,p9=0,cyw=1,syw=0,crp=1,srp=0,cardS=0,cardV=0;
function setCam(){const SH=30,sp=Math.max(-SH,Math.min(SH,pitch)),rp=(pitch-sp)*D2R;pmy=1/Math.tan(fov*jz/2*D2R);pmx=pmy*H/W;p8=-cardS;p9=pmy*Math.tan(sp*D2R)-cardV;cyw=Math.cos(yaw*D2R);syw=Math.sin(yaw*D2R);crp=Math.cos(rp);srp=Math.sin(rp)}
function unproject(x,y){const a=(x/W*2-1+p8)/pmx,b=(1-y/H*2+p9)/pmy,y1=b*crp+srp,z1=b*srp-crp;const l=Math.hypot(a,b,1);return[(a*cyw-z1*syw)/l,y1/l,(a*syw+z1*cyw)/l]}
function project(v){const x=v[0]*cyw+v[2]*syw,z1=-v[0]*syw+v[2]*cyw,y=v[1]*crp+z1*srp,z=-v[1]*srp+z1*crp;if(z>-.05)return[0,0,false];return[((pmx*x/-z-p8)+1)/2*W,(1-(pmy*y/-z-p9))/2*H,true]}
/* ---------- glass panels follow their page elements ---------- */
const GL=[capEl,$('tools'),$('nx'),drawer,mapP,$('iGo')].map(el=>({el,a:0,r:[0,0,0,0],rad:0}));let gUntil=0,gBuf=new Float32Array(24),qBuf=new Float32Array(12);
function glassWake(ms){gUntil=Math.max(gUntil,performance.now()+(ms||1100));wakeUp()}
function glassStep(dt){let mv=performance.now()<gUntil;const intro=introOn;for(const g of GL){const hud=g.el!==GL[5].el,goal=hud?(intro?0:(g.el===drawer||g.el===mapP)?(g.el.classList.contains('on')?1:0):1):(intro&&document.body.classList.contains('titled')?1:0);
  if(g.a!==goal){g.a+=(goal-g.a)*Math.min(1,dt*(goal?.13:.2));if(Math.abs(g.a-goal)<.01)g.a=goal;mv=true}
  if(mv||!g.r[2]){const r=g.el.getBoundingClientRect();g.r=[r.left,r.top,r.width,r.height];g.el._r=g.r;g.rad=parseFloat(getComputedStyle(g.el).borderTopLeftRadius)||0}}
 GL.forEach((g,i)=>{gBuf.set(g.r,i*4);qBuf[i*2]=g.rad;qBuf[i*2+1]=g.r[2]?g.a:0});return mv}
/* ---------- loop ---------- */
let dpr=1,needSize=true,lastBase=0,over=true,sig='',lastT=0,lastAct=0,raf=0;
function resize(){needSize=false;W=innerWidth;H=innerHeight;dpr=Math.min(devicePixelRatio||1,2);canvas.width=Math.round(W*dpr);canvas.height=Math.round(H*dpr);rmRT(rt);rmRT(g1);rmRT(g2);rt=addZ(mkRT(canvas.width,canvas.height));const gw=Math.max(2,Math.round(W/7)),gh=Math.max(2,Math.round(H/7));g1=mkRT(gw,gh);g2=mkRT(gw,gh);
 const nb=baseFov();if(lastBase&&!introOn&&Math.abs(nb-lastBase)>.5)fov=Math.max(FMIN,Math.min(FMAX,fov*nb/lastBase));lastBase=nb;dirty=true;gUntil=performance.now()+600;if(cuEl.classList.contains('on'))fitCU()}
addEventListener('resize',()=>{needSize=true;wakeUp()});
/* While you move, resolution may step down if this device misses its own rhythm. Standing still is always full quality, and it always climbs back. */
let lvl=0,base=0,idleN=[],slowN=0,winN=0,goodN=0,upWait=240;const SC=[1,1,.88,.75];
let winMs=0,dropMs=0,noUse=0;
function govern(ms){if(ms>220)return;const lim=Math.max(22,(base||16.7)*1.45+3);winN++;winMs+=ms;if(ms>lim)slowN++;else goodN++;
 if(winN>=20){const avg=winMs/winN;
  /* a softer picture that is no faster helps nobody: the browser is keeping its own pace, so go straight back to full quality and stay there */
  if(dropMs){if(avg>dropMs*.86){lvl=0;noUse=performance.now()+9e4}dropMs=0}
  else if(slowN>=11&&lvl<3&&performance.now()>noUse){dropMs=avg;lvl++;goodN=0;upWait=Math.min(2400,upWait*1.6)}
  winN=slowN=winMs=0}
 if(goodN>upWait&&lvl>0){lvl--;goodN=0}}
function wakeUp(){}
document.addEventListener('visibilitychange',()=>{cancelAnimationFrame(raf);if(!document.hidden){lastT=0;dirty=true;raf=requestAnimationFrame(frame)}});
function frame(now){raf=requestAnimationFrame(frame);const ms=lastT?now-lastT:16.7;lastT=now;if(!ctxLost)step(now,ms)}
let rested=true;
function step(now,ms){const dt=Math.min(4,ms/16.667);if(needSize)resize();
 for(const f of anims)if(f(now)===false)anims.delete(f);
 /* the camera has a little mass: it eases after your hand, then coasts */
 if(rx||ry){const k=1-Math.exp(-Math.min(ms,60)/(pts.size?(touch?38:58):90));let a=rx*k,b=ry*k;rx-=a;ry-=b;if(Math.abs(rx)<.002){a+=rx;rx=0}if(Math.abs(ry)<.002){b+=ry;ry=0}if(busy){look[0]+=a;look[1]+=b}else{yaw+=a;pitch+=b;clampP()}}
 const gl2=!pts.size&&!busy&&(Math.abs(vy)>.003||Math.abs(vp)>.003);if(gl2){yaw+=vy*dt;pitch+=vp*dt;clampP();const f=Math.pow(.955,dt);vy*=f;vp*=f}else if(!pts.size)vy=vp=0;
 if(hov&&!pts.size&&!moving){const h=hov;hov=null;hover(h[0],h[1])}
 {const gS=introOn?(wide()?-.4:0):W>900?((drawer.classList.contains('on')?drawer.offsetWidth:0)-(mapP.classList.contains('on')?mapP.offsetWidth:0))/W*.62:0,gV=introOn?(wide()?0:.46):W<=700?(drawer.classList.contains('on')?drawer.offsetHeight/H*.94:mapP.classList.contains('on')?.5:.25):0;
  if(cardS!==gS){cardS+=(gS-cardS)*Math.min(1,.085*dt);if(Math.abs(gS-cardS)<.0006)cardS=gS}if(cardV!==gV){cardV+=(gV-cardV)*Math.min(1,.1*dt);if(Math.abs(gV-cardV)<.0006)cardV=gV}}
 if(arrowsOn!==arrowGoal){arrowsOn+=(arrowGoal-arrowsOn)*Math.min(1,.14*dt);if(Math.abs(arrowsOn-arrowGoal)<.01)arrowsOn=arrowGoal;dirty=true}
 for(const a of arrows){const g=a===lit?1.14:1;if(a.z!==g){a.z+=(g-a.z)*Math.min(1,.22*dt);if(Math.abs(a.z-g)<.004)a.z=g;dirty=true}}
 const act=(pts.size>0&&drag>0)||gl2||moving||rx||ry||anims.size>0;if(act){if(!rested)govern(ms);lastAct=now;rested=false}else{rested=true;if(ms>4&&ms<60&&!jobs.length){idleN.push(ms);if(idleN.length>24){idleN.sort((a,b)=>a-b);base=idleN[12];idleN=[]}}}
 layPieces(now);const still=now-lastAct>140;if(still)mips(now);else if(moving)mipsMoving(now);if(now-lastAct>700&&now-focusAt>1500)ahead(now);
 /* one hidden frame of walking while nobody is looking, so the first real step does not have to stop and prepare */
 if(warm&&still&&!busy&&!introOn&&depT&&pA&&pA.has&&!jobs.length){warm=0;setCam();const m=mixv;idA=idB=cur;const b=pB;pB=pA;rB=rA;mixv=.5;goD=[0,-1,1.2];walkDraw(rt.w,rt.h,1);soft=.5;walkDraw(rt.w,rt.h,1);soft=0;mixv=m;pB=b;dirty=true}
 const gm=glassStep(dt);if(gm)over=true;
 if(cuEl.classList.contains('on')||(how.classList.contains('on')&&howFull))return;
 draw(now,still)}
/* both photos as solid places, seen from the same moving spot */
function walkDraw(vw,vh,hq){const u=use(P.walk);target(rt,vw,vh);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,walkIx);tex(1,depT,u.dep);gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform4f(u.rot,cyw,syw,crp,srp);gl.uniform1f(u.eye,EYE);gl.uniform1f(u.hq,hq*(1-soft));
 const one=(id,p,r,c,a)=>{const n=DI.indexOf(id);tex(0,p.t,u.tA);gl.uniform2i(u.at,(n%4)*192,((n/4)|0)*96);gl.uniform3fv(u.cam,c);gl.uniform1f(u.r,r);gl.uniform1f(u.rA,r);gl.uniform1f(u.al,a);gl.uniform4f(u.go,goD[0],-.03,goD[1],goD[2]);gl.clear(gl.DEPTH_BUFFER_BIT);
  gl.colorMask(false,false,false,false);gl.drawElements(gl.TRIANGLES,walkN,gl.UNSIGNED_INT,0);gl.colorMask(true,true,true,true);if(a<1){gl.enable(gl.BLEND);gl.blendFuncSeparate(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA,gl.ZERO,gl.ONE)}gl.drawElements(gl.TRIANGLES,walkN,gl.UNSIGNED_INT,0);gl.disable(gl.BLEND)};
 if(mixv<.999)one(idA,pA,rA,camP,1);if(mixv>.001)one(idB,pB,rB,camQ,mixv<.999?mixv:1);gl.disable(gl.DEPTH_TEST)}
const howFull=true;function wide(){return W>700&&W>H}
function draw(now,still,force){if(!pA)return;setCam();const sc=still||force?1:SC[lvl],hq=still||force||lvl<1?1:0;
 const s=[yaw.toFixed(3),pitch.toFixed(3),(fov*jz).toFixed(3),cardS.toFixed(4),cardV.toFixed(4),mixv.toFixed(3),soft.toFixed(2),camP[0].toFixed(3),camP[2].toFixed(3),sc,hq].join();const pano=dirty||s!==sig||force;if(!pano&&!over&&!(mb>0)&&draw.x===dim+ind*3+night*7)return;draw.x=dim+ind*3+night*7;
 const vw=Math.round(rt.w*sc),vh=Math.round(rt.h*sc);let u;gl.disable(gl.BLEND);
 if(pano){sig=s;dirty=false;draw.s=sc;if(moving&&walkOn&&depT&&pB)walkDraw(vw,vh,hq);else{u=use(P.pano);target(rt,vw,vh);tex(0,pA.t,u.tA);tex(1,(pB||pA).t,u.tB);
  gl.uniformMatrix3fv(u.M,false,[cyw,0,syw,-syw*srp,crp,cyw*srp,-syw*crp,-srp,cyw*crp]);
  gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform2f(u.res,vw,vh);gl.uniform1f(u.hq,hq*(1-soft));gl.uniform1f(u.rA,rA);gl.uniform1f(u.rB,rB);gl.uniform1f(u.mixv,mixv);gl.uniform3fv(u.cam,camP);gl.uniform3fv(u.cB,cBp);gl.uniform4fv(u.eA,EA);gl.uniform4fv(u.eB,EB);tri();}
  if(arrowsOn>.01||puck){u=use(P.mark);gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.uniform4f(u.pj,1/pmx,p8,1/pmy,p9);gl.uniform4f(u.rot,cyw,syw,crp,srp);gl.uniform1f(u.eye,EYE);
  tex(0,arrowT,u.t);for(const a of arrows){gl.uniform4f(u.a,a.ps*D2R,a.d,(.4+.17*a.d)*a.z,0);gl.uniform1f(u.al,arrowsOn*(a===lit?1:.9));gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}
  if(puck){tex(0,puckT,u.t);gl.uniform4f(u.a,Math.atan2(puck[0],-puck[1]),Math.hypot(puck[0],puck[1]),.62,0);gl.uniform1f(u.al,.8);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)}gl.disable(gl.BLEND)}
  /* a small soft copy for the glass */
  const sx=vw/rt.w,sy=vh/rt.h;u=use(P.blur);for(const[src,dst,dx,dy,a,b]of[[rt,g1,1/g1.w,0,sx,sy],[g1,g2,0,1/g1.h,1,1],[g2,g1,1.7/g1.w,0,1,1],[g1,g2,0,1.7/g1.h,1,1]]){target(dst);tex(0,src.t,u.t);gl.uniform2f(u.res,dst.w,dst.h);gl.uniform2f(u.dv,dx,dy);gl.uniform2f(u.uvS,a,b);tri()}}
 const S0=draw.s||1;u=use(P.comp);target(null);tex(0,rt.t,u.t);tex(1,g2.t,u.g);gl.uniform2f(u.res,canvas.width,canvas.height);gl.uniform2f(u.uvS,Math.round(rt.w*S0)/rt.w,Math.round(rt.h*S0)/rt.h);gl.uniform2f(u.tpx,1/(rt.w*S0),1/(rt.h*S0));gl.uniform2f(u.ctr,.5+cardS/2,.5+cardV/2+(introOn?.03:0));
 gl.uniform1f(u.off,Math.max(1,Math.min(2.4,rt.h*S0/2*pmy*D2R/(TW/360)*.5)));gl.uniform1f(u.k,mb>.004?0:(HD?.4:.62)*(1-.8*soft));gl.uniform1f(u.mb,mb);gl.uniform1f(u.dim,dim);gl.uniform1f(u.ind,ind);gl.uniform1f(u.ngt,night);gl.uniform1f(u.dpr,dpr);gl.uniform4fv(u.R,gBuf);gl.uniform2fv(u.Q,qBuf);tri();
 over=false;if(pano){placeHots();draw.n=(draw.n||0)+1;if((still||draw.n%4===0)&&mapP.classList.contains('on'))updCone()}}

/* ---------- opening ---------- */
introOn=!S[startId];lastBase=baseFov();fov=lastBase;const body=document.body;let asked=!!window.__go,opened=false;const bootAt=performance.now();
if(introOn){night=1;dim=1;cardS=wide()?-.4:0;cardV=wide()?0:.46;modal($('intro'),true)}else{$('intro').remove();body.classList.remove('intro')}
buildCap();drawer.inert=mapP.inert=true;
function onPiece(){if(cur===null){const q=st(first);if(!q.pl||!q.pl.has)return;const u=first==='p01'?.12:arriveU(first,'');arrive(first,(u-.75)*360);yaw=0;pitch=-3;ind=inside(first)?1:0;if(introOn){pitch=-1;opening()}else{body.classList.add('ready');opened=true;setTimeout(faces,4000)}}
 if(introOn&&!opened&&(sharpNow()||good(first)||performance.now()-bootAt>9000)){opened=true;body.classList.add('ready');lightUp();if(asked)setTimeout(enter,500)}
 if(sharpNow()&&!loadLog.sharp){loadLog.sharp=performance.now();faces();getDepth()}}
/* brush lettering is only needed inside the tour, so it waits until the first view is sharp */
let faced=false;function faces(){if(faced)return;faced=true;for(const[f,u,r]of[["Ma Shan Zheng", "fonts/tour-brush.woff2", "U+4E0D,U+4E1C,U+4E2D,U+4E3A,U+4E48,U+4E50,U+4E94,U+4EBA,U+4EC0,U+4ECA,U+4EE3,U+4F0E,U+4FA7,U+505A,U+50CF,U+5148,U+5165,U+517D,U+51A2,U+51AF,U+5238,U+524D,U+529B,U+5357,U+535A,U+53D1,U+53E3,U+53F2,U+540E,U+544A,U+56DB,U+56ED,U+56FE,U+571F,U+5728,U+5730,U+5806,U+584C,U+5893,U+5899,U+58EB,U+5927,U+5BA4,U+5BAB,U+5C01,U+5C40,U+5C55,U+5DDD,U+5E8A,U+5EFA,U+6210,U+62A5,U+62AC,U+6321,U+6398,U+653F,U+6587,U+65B0,U+65C1,U+660E,U+677F,U+68FA,U+6B0A,U+6B66,U+6C38,U+6C49,U+706F,U+7269,U+738B,U+73AF,U+7528,U+7701,U+77F3,U+795E,U+7F38,U+81E3,U+81F3,U+8207,U+8700,U+897F,U+8D77,U+901A,U+9053,U+90FD,U+957F,U+95E8,U+9675,U+9762,U+9876,U+9986,U+9AA5,U+FF08,U+FF09"], ["Noto Serif SC", "fonts/tour-song.woff2", "U+4E0D,U+4E1C,U+4E2D,U+4E3A,U+4E48,U+4E50,U+4E94,U+4EBA,U+4EC0,U+4ECA,U+4EE3,U+4F0E,U+4FA7,U+505A,U+50CF,U+5148,U+5165,U+517D,U+51A2,U+51AF,U+5238,U+524D,U+529B,U+5357,U+535A,U+53D1,U+53E3,U+53F2,U+540E,U+544A,U+56DB,U+56ED,U+56FE,U+571F,U+5728,U+5730,U+5806,U+584C,U+5893,U+5899,U+58EB,U+5927,U+5BA4,U+5BAB,U+5C01,U+5C40,U+5C55,U+5DDD,U+5E8A,U+5EFA,U+6210,U+62A5,U+62AC,U+6321,U+6398,U+653F,U+6587,U+65B0,U+65C1,U+660E,U+677F,U+68FA,U+6B0A,U+6B66,U+6C38,U+6C49,U+706F,U+7269,U+738B,U+73AF,U+7528,U+7701,U+77F3,U+795E,U+7F38,U+81E3,U+81F3,U+8207,U+8700,U+897F,U+8D77,U+901A,U+9053,U+90FD,U+957F,U+95E8,U+9675,U+9762,U+9876,U+9986,U+9AA5,U+FF08,U+FF09"]])net(u).then(b=>b.arrayBuffer()).then(a=>new FontFace(f,a,{unicodeRange:r}).load()).then(x=>document.fonts.add(x)).catch(()=>{})}
function opening(){const f0=lastBase+7,t0=performance.now();animate(n=>{if(!introOn)return false;const t=(n-t0)/1000;yaw=(wide()?-6:-8)+(RM?0:Math.sin(t*.13)*3);pitch=1.5+(RM?0:Math.sin(t*.17)*.8);fov=f0-Math.min(6,t*.32);over=true})}
/* the lamps come up on the gate */
function lightUp(){const t0=performance.now();animate(n=>{if(!introOn)return false;const k=clamp01((n-t0)/2600);dim=1-smooth(k)*.98;if(k>=1){dim=.02;return false}})}
setTimeout(()=>{body.classList.add('titled');glassWake(2400)},RM?0:900);
function enter(){if(!introOn)return;const b=$('iGo');if(!opened||!cur){asked=true;b.classList.add('wait');b.firstElementChild.textContent='One moment';return}
 introOn=false;faces();body.classList.remove('intro');body.classList.add('entered');const el=$('intro');el.classList.add('gone');modal(el,false);el.inert=true;setTimeout(()=>el.remove(),2200);focusAt=performance.now();
 const y0=yaw,p0=pitch,f0=fov,f1=baseFov(),d0=dim,t0=performance.now(),id=++fovId,T1=RM?1:3200;lastChap=chapOf(cur);
 animate(n=>{const k=clamp01((n-t0)/T1),e=ease(k);night=1-smooth(clamp01(k*1.15));dim=d0*(1-k);if(!pts.size&&!busy&&Math.abs(vy)<.01&&!rx){yaw=y0*(1-e);pitch=p0+(-3-p0)*e}if(id===fovId)fov=f0+(f1-f0)*e-Math.sin(Math.PI*e)*9;if(k>=1){night=0;dim=0;return false}});
 setTimeout(()=>{arrowGoal=1;hotEls.forEach(o=>o.el.classList.add('in'))},RM?0:1700);setTimeout(()=>chapCard(CH[lastChap][0],CH[lastChap][1]),RM?0:1500);setTimeout(()=>body.classList.add('hinting'),4600);setTimeout(()=>hint(false),13000);glassWake(2600);pump()}
if($('iGo'))$('iGo').onclick=enter;
const bootT=setInterval(()=>{if(opened)return clearInterval(bootT);onPiece();const q=st(first);if(!q.pl||!q.pl.has)if(q.lo.n>2&&q.md.n>2){clearInterval(bootT);fatal('The gate would not open','The photos could not be loaded. Check your connection and try again.')}},300);
addEventListener('hashchange',()=>{const id=location.hash.slice(1);if(S[id]&&id!==cur)go(id)});
/* timing helper used for testing: draws n full frames and waits for the graphics card after each */
function bench(n=120){const px=new Uint8Array(4),T0=[];const y=yaw;for(let i=0;i<n;i++){const a=performance.now();yaw=y+i*.4;dirty=true;draw(a,true,true);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,px);T0.push(performance.now()-a)}yaw=y;dirty=true;T0.sort((a,b)=>a-b);return{median:+T0[n>>1].toFixed(2),p95:+T0[n*.95|0].toFixed(2),canvas:[canvas.width,canvas.height]}}
window.yl={startTour:enter,go,setAuto,bench,get st(){return{cur,yaw,pitch,fov,aCur,busy,lvl,sharp:sharpNow(),tw:sharpNow()?2576:0,px:TW,all:cur?st(cur).t.filter(s=>s.s===4).length:0,md:cur?st(cur).md.s===4:false,gpu:Math.round(gpuMB()),kbps:Math.round(kbps),log:loadLog}},set(y,p,f){vy=vp=rx=ry=0;yaw=y;pitch=p;if(f)fov=f;dirty=true},openHow,closeHow,openCU,closeCU,showPlace,showMap};
raf=requestAnimationFrame(frame);pump();
}
