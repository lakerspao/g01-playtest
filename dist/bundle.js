var Ie={FLY_MS:300,FLY_ARC:.24,FLY_SCALE_FROM:1.28,LAND_BACK:1.9,PRESS_POP:1.1,PRESS_MS:150,RING_MS:180,RING_SIZE:.8,MAGNET_MS:170,MAGNET_PX:3,HIT_STOP_FRAMES:3,HIT_FLASH_MS:90,SHAKE_TRAUMA:.32,SHAKE_DECAY:1.7,SHAKE_MAX_DEG:.9,SCREEN_FLASH:.14,VIBRATE_MS:15,COMBO_WINDOW_MS:4500,LADDER_HZ:[523.25,587.33,659.25,783.99,880],CHORD_HZ:[523.25,659.25,783.99,1046.5],BASS_HZ:130.81,BURST_PER_CHIP:7,BURST_PX:64,BURST_MS:540,TOSS_SPEED:1.3,TOSS_MIN_PX:46,TOSS_COOLDOWN_MS:900,TOSS_VY:3,TOSS_VXZ:.7,TOSS_SPIN:6,SHAKE_G:18,FOUND_DELAY_MS:1100,FOUND_FLASH_MS:900,BURIED_FLASH_MS:2e3,MAX_FOUND_PER_TURN:1,IMPACT_MIN_VY:.9,IMPACT_GAP_MS:45,IMPACT_MAX:6},no={outCubic:s=>1-(1-s)**3,outBack:(s,e=Ie.LAND_BACK)=>1+(e+1)*(s-1)**3+e*(s-1)**2};function Xp(s,e,t,n){let i=(s.x+e.x)/2,r=(s.y+e.y)/2-n,a=1-t;return{x:a*a*s.x+2*a*t*i+t*t*e.x,y:a*a*s.y+2*a*t*r+t*t*e.y}}function Yp(){let s=null,e=null,t=null,n=!0,i=0,r=0,a=0;function o(){if(s||!(window.AudioContext||window.webkitAudioContext))return s;try{s=new(window.AudioContext||window.webkitAudioContext),e=s.createGain(),e.gain.value=.55,e.connect(s.destination),t=s.createBuffer(1,s.sampleRate,s.sampleRate);let m=t.getChannelData(0);for(let g=0;g<m.length;g++)m[g]=Math.random()*2-1}catch{s=null}return s}let l=!1,c=[];function h(){let m=o();if(m&&m.state==="suspended"&&m.resume().catch(()=>{}),m&&!l){l=!0;for(let g of c)try{g(m)}catch{}}}function u(m){let g=m.f0??440,_=m.f1??g,y=m.dur??.12,S=m.vol??.2,x=s.currentTime+(m.delay??0),M=s.createOscillator(),E=s.createGain();M.type=m.type||"sine",M.frequency.setValueAtTime(g,x),_!==g&&M.frequency.exponentialRampToValueAtTime(Math.max(20,_),x+y),E.gain.setValueAtTime(1e-4,x),E.gain.exponentialRampToValueAtTime(S,x+(m.attack??.004)),E.gain.exponentialRampToValueAtTime(1e-4,x+y),M.connect(E).connect(e),M.start(x),M.stop(x+y+.03)}function f(m){let g=m.dur??.1,_=m.vol??.2,y=m.lp??2e3,S=s.currentTime+(m.delay??0),x=s.createBufferSource();x.buffer=t,x.loop=!0,x.playbackRate.value=.8+Math.random()*.4;let M=s.createBiquadFilter();M.type="lowpass",M.frequency.setValueAtTime(y,S),m.lp1&&m.lp1!==y&&M.frequency.exponentialRampToValueAtTime(Math.max(30,m.lp1),S+g);let E=s.createGain();E.gain.setValueAtTime(1e-4,S),E.gain.exponentialRampToValueAtTime(_,S+(m.attack??.003)),E.gain.exponentialRampToValueAtTime(1e-4,S+g);let C=x.connect(M);if(m.hp){let N=s.createBiquadFilter();N.type="highpass",N.frequency.value=m.hp,C=C.connect(N)}C.connect(E).connect(e),x.start(S,Math.random()*.5),x.stop(S+g+.03)}let p={tap:()=>u({f0:880,f1:1320,dur:.07,type:"triangle",vol:.2}),fly:()=>f({dur:.16,vol:.08,lp:700,lp1:2600,hp:400}),snap:()=>{u({f0:1760,dur:.05,vol:.14}),f({dur:.02,vol:.07,lp:5e3,hp:2e3})},deny:()=>u({f0:150,f1:110,dur:.13,type:"sawtooth",vol:.1}),toss:()=>f({dur:.26,vol:.13,lp:500,lp1:3200,hp:200}),found:()=>[1318.5,1568,1975.5].forEach((m,g)=>u({f0:m,dur:.09,type:"triangle",vol:.12,delay:g*.06})),soft:()=>{f({dur:.09,vol:.22,lp:420,lp1:160}),u({f0:120,f1:55,dur:.09,vol:.18})},hard:()=>{u({f0:1500,f1:900,dur:.03,type:"square",vol:.09}),f({dur:.03,vol:.16,lp:6e3,hp:1500})},hollow:()=>{u({f0:520,f1:260,dur:.12,type:"triangle",vol:.2}),f({dur:.02,vol:.08,lp:4e3,hp:1e3})},win:()=>Ie.CHORD_HZ.forEach((m,g)=>u({f0:m,dur:.5,type:"triangle",vol:.13,delay:g*.09})),lose:()=>{u({f0:330,f1:220,dur:.25,type:"triangle",vol:.15}),u({f0:247,f1:165,dur:.35,type:"triangle",vol:.15,delay:.18})}};function d(){let m=performance.now();r=m-a<=Ie.COMBO_WINDOW_MS?r+1:1,a=m;let g=Ie.LADDER_HZ;if(r>g.length)return Ie.CHORD_HZ.forEach(y=>u({f0:y,dur:.55,type:"triangle",vol:.11})),u({f0:Ie.BASS_HZ,dur:.7,vol:.2}),f({dur:.3,vol:.04,lp:6e3,hp:2500}),r=0,0;let _=g[r-1];return u({f0:_,f1:_*1.02,dur:.16,type:"triangle",vol:.18}),u({f0:_*2,dur:.1,vol:.06}),r}function v(m,g){if(!(!n||!s||s.state==="closed"))try{s.state==="suspended"&&s.resume().catch(()=>{});let _=performance.now();if(_-i<25&&m!=="triple")return;if(i=_,m==="triple")return d();if(m==="impact")return p[g==="hollow"?"hollow":g==="hard"?"hard":"soft"]();p[m]&&p[m]()}catch{}}return{unlock:h,play:v,setEnabled:m=>n=!!m,enabled:()=>n,contextState:()=>s?s.state:"none",context:()=>s,onUnlock:m=>c.push(m),combo:()=>r}}var Ue={PHYS:{gravity:-22,step:1/60,maxFrameDt:.1,maxSteps:3,solverIterations:10,friction:.45,restitution:.02},ITEM:{linearDamping:.15,angularDamping:.45,sleepSpeedLimit:.35,sleepTimeLimit:.4},RENDER:{maxPixelRatio:1.5,shadowMapSize:1024,antialias:!0},LIMITS:{maxItems:36},CASE:{w:2.6,d:1.9,h:.9,wall:.12},SLOT_COUNT:7,GROUP_SAME_TYPE:!0,BURIED_EDGE_MIN:2,TAP_MS:300,DRAG_PX:12,DRAG_LIFT:.45,DRAG_MAX_Y:1.9,DRAG_FORCE:80,FLY_MS:Ie.FLY_MS,LID_MS:650,PRESETTLE_STEPS:240,PRESETTLE_WAKE_STEPS:60,FLOAT_GAP:.05},Et=[{id:"shirt",name:"\u886C\u886B",color:16765503,shape:"box",size:[.58,.26,.48],mat:"soft"},{id:"jeans",name:"\u725B\u4ED4\u88E4",color:5211851,shape:"box",size:[.54,.3,.54],mat:"soft"},{id:"book",name:"\u4E66",color:15087942,shape:"box",size:[.46,.34,.38],mat:"hard"},{id:"charger",name:"\u5145\u7535\u5668",color:16054008,shape:"box",size:[.42,.26,.24],mat:"hard"},{id:"bottle",name:"\u6C34\u676F",color:1685670,shape:"cyl",size:[.17,.5],mat:"hollow",alpha:.86},{id:"ball",name:"\u7403",color:16219904,shape:"sphere",size:[.25],mat:"hollow"},{id:"camera",name:"\u76F8\u673A",color:2830134,shape:"box",size:[.38,.24,.38],mat:"hard"},{id:"socks",name:"\u889C\u5B50",color:9396200,shape:"box",size:[.3,.18,.3],mat:"soft"},{id:"hat",name:"\u5E3D\u5B50",color:13215339,shape:"box",size:[.5,.2,.5],mat:"soft"},{id:"laptop",name:"\u7B14\u8BB0\u672C",color:9608363,shape:"box",size:[.5,.08,.36],mat:"hard"},{id:"kit",name:"\u6D17\u6F31\u5305",color:2984543,shape:"box",size:[.3,.2,.2],mat:"soft"},{id:"toy",name:"\u73A9\u5076",color:6013163,shape:"box",size:[.36,.3,.22],mat:"soft"}],Rs=[{name:"\u65E5\u5E38\u51FA\u5DEE",types:3,perType:3,seed:101,jitter:0,yaw:0,tilt:0,cell:.6,dig:!1,mound:0,hint:"\u70B9\u4E00\u4E0B\u7269\u54C1\u653E\u8FDB\u69FD\u4F4D\uFF0C\u51D1 3 \u4E2A\u540C\u6B3E\u5C31\u80FD\u6D88\u9664"},{name:"\u5468\u672B\u9732\u8425",types:8,perType:3,seed:13,jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:"\u538B\u5728\u4E0B\u9762\u7684\u70B9\u4E0D\u52A8\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6\uFF08\u5DF2\u63CF\u8FB9\uFF09\uFF0C\u6216\u76F4\u63A5\u62D6\u5B83\u81EA\u5DF1"},{name:"\u8FC7\u5E74\u56DE\u5BB6",types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:"\u4E1C\u897F\u66F4\u591A\u66F4\u4E71\uFF1A\u5148\u6E05\u8868\u9762\u7684\uFF0C\u7F3A\u7684\u90A3\u4E00\u4EF6\u8981\u7FFB\u51FA\u6765"}];var Iv=s=>new Promise(e=>setTimeout(e,s));async function nh(s,e={}){let t=e.mode==="tap"?"tap":e.mode==="random"||e.mode==="novice"?"random":"dig",n=e.stepMs??160,i=Math.max(360,e.digMs??500),r=e.maxMs??9e4,a=e.maxDigsPerTarget??6,o=e.dragDist??.85,l=s.cfg.PHYS.step,c=U=>Math.max(1,Math.round(U/1e3/l)),h=c(n),u=c(80),f=c(180),p=c(i-260),d=c(r),v=0,m=0,g=0,_=0,y=!1,S=new Set,x=[],M=(e.seed??1)>>>0||1,E=()=>{M=M+1831565813|0;let U=M;return U=Math.imul(U^U>>>15,U|1),U^=U+Math.imul(U^U>>>7,U|61),((U^U>>>14)>>>0)/4294967296},C=async U=>{await s.advance(U,{fast:e.fast}),v+=U},N=()=>{e.onTurn&&e.onTurn(s)},R=async U=>{for(let O=0;O<a;O++){let z=s.state();if(z.phase!=="play"||z.pendingEnd)return!1;let k=s.item(U);if(!k||k.state!=="inCase")return!1;if(!k.buried)return!0;let Y=s.blockersOf(U);if(!Y.length)return!0;let re=s.item(Y[0]);if(!re||re.state!=="inCase")return!1;let he=re.pos[0]-k.pos[0],q=re.pos[2]-k.pos[2],$=Math.hypot(he,q);if($<.12){let ae=s.cfg.CASE.w/2-Math.abs(k.pos[0]),oe=s.cfg.CASE.d/2-Math.abs(k.pos[2]);ae<oe?he=Math.sign(k.pos[0])||1:q=Math.sign(k.pos[2])||1}else he/=$,q/=$;if(!s.dragItem(re.id))return!1;m++,await C(u),s.dragTarget(re.pos[0]+he*o,re.pos[2]+q*o),await C(f),s.drop(),await C(p),N()}let V=s.item(U);return!!(V&&V.state==="inCase"&&!V.buried)},j=s.lockstep(!0);try{for(;v<d;){let U=s.state();if(U.phase!=="play"||U.pendingEnd)break;let V=s.items().filter($=>$.state==="inCase");if(!V.length)break;if(t==="random"){let $=s.accessibleItems();if(!$.length){y=!0;break}g++,s.trySelectById($[Math.floor(E()*$.length)])||_++,await C(h),N();continue}let O=[...new Set(V.map($=>$.type))].sort(($,ae)=>$-ae).map($=>{let ae=V.filter(me=>me.type===$),oe=ae.filter(me=>!me.buried);return{t:$,inSlot:U.slotCounts[$]||0,acc:oe,buried:ae.filter(me=>me.buried)}}).filter($=>$.acc.length||$.buried.some(ae=>!S.has(ae.id)));if(!O.length){y=!0;break}let z=O.some($=>$.inSlot>0),k=U.slots.length>=s.cfg.SLOT_COUNT-1&&z?O.filter($=>$.inSlot>0):O,Y=$=>$.inSlot*1e3+Math.min($.acc.length,3-$.inSlot)*100+($.acc.length+$.buried.length),re=null;for(let $ of k)(!re||Y($)>Y(re))&&(re=$);if(re.acc.length){e.trace&&x.push({slot:U.slots.length,type:re.t,inSlot:re.inSlot,acc:re.acc.length,buried:re.buried.length}),g++,s.trySelectById(re.acc.map($=>$.id).sort(($,ae)=>$-ae)[0])||_++,await C(h),N();continue}if(t==="tap"){let $=k.filter(oe=>oe.acc.length);if(!$.length){y=!0;break}let ae=null;for(let oe of $)(!ae||Y(oe)>Y(ae))&&(ae=oe);g++,s.trySelectById(ae.acc.map(oe=>oe.id).sort((oe,me)=>oe-me)[0])||_++,await C(h),N();continue}let he=re.buried.filter($=>!S.has($.id));if(!he.length){y=!0;break}let q=he.reduce(($,ae)=>ae.pos[1]>$.pos[1]?ae:$);g++,s.trySelectById(q.id)||_++,await C(h),N(),await R(q.id)?S.clear():S.add(q.id)}}finally{s.drop(),s.lockstep(j)}for(let U=0;U<50;U++){let V=s.state();if(V.phase==="win"||V.phase==="lose")break;await Iv(100)}let B=s.state(),F=U=>U.phase==="win"||U.phase==="lose"?U.phase:U.endResult||"stuck";return{level:B.level,seed:B.seed,mode:t,result:F(B),timeSec:+(v*l).toFixed(1),simSteps:v,picks:g,digs:m,rejected:_,triples:B.stats.triples,buriedRejects:B.stats.buried,slotsLeft:B.slots.length,remaining:B.remaining,stuck:y,...e.trace?{trace:x}:{}}}function ih(s){let e=s>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function sh(s,e){for(let t=s.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[s[t],s[n]]=[s[n],s[t]]}return s}var io=s=>Array.from({length:s},(e,t)=>t),kn=(s,e,t)=>Math.max(e,Math.min(t,s));var Oi=class s{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new w);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new w);let n=this.elements,i=e.x,r=e.y,a=e.z;return t.x=n[0]*i+n[1]*r+n[2]*a,t.y=n[3]*i+n[4]*r+n[5]*a,t.z=n[6]*i+n[7]*r+n[8]*a,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new s);let n=this.elements,i=e.elements,r=t.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],u=n[5],f=n[6],p=n[7],d=n[8],v=i[0],m=i[1],g=i[2],_=i[3],y=i[4],S=i[5],x=i[6],M=i[7],E=i[8];return r[0]=a*v+o*_+l*x,r[1]=a*m+o*y+l*M,r[2]=a*g+o*S+l*E,r[3]=c*v+h*_+u*x,r[4]=c*m+h*y+u*M,r[5]=c*g+h*S+u*E,r[6]=f*v+p*_+d*x,r[7]=f*m+p*y+d*M,r[8]=f*g+p*S+d*E,t}scale(e,t){t===void 0&&(t=new s);let n=this.elements,i=t.elements;for(let r=0;r!==3;r++)i[3*r+0]=e.x*n[3*r+0],i[3*r+1]=e.y*n[3*r+1],i[3*r+2]=e.z*n[3*r+2];return t}solve(e,t){t===void 0&&(t=new w);let n=3,i=4,r=[],a,o;for(a=0;a<n*i;a++)r.push(0);for(a=0;a<3;a++)for(o=0;o<3;o++)r[a+i*o]=this.elements[a+3*o];r[3]=e.x,r[7]=e.y,r[11]=e.z;let l=3,c=l,h,u=4,f;do{if(a=c-l,r[a+i*a]===0){for(o=a+1;o<c;o++)if(r[a+i*o]!==0){h=u;do f=u-h,r[f+i*a]+=r[f+i*o];while(--h);break}}if(r[a+i*a]!==0)for(o=a+1;o<c;o++){let p=r[a+i*o]/r[a+i*a];h=u;do f=u-h,r[f+i*o]=f<=a?0:r[f+i*o]-r[f+i*a]*p;while(--h)}}while(--l);if(t.z=r[2*i+3]/r[2*i+2],t.y=(r[1*i+3]-r[1*i+2]*t.z)/r[1*i+1],t.x=(r[0*i+3]-r[0*i+2]*t.z-r[0*i+1]*t.y)/r[0*i+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new s);let t=3,n=6,i=Lv,r,a;for(r=0;r<3;r++)for(a=0;a<3;a++)i[r+n*a]=this.elements[r+3*a];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let o=3,l=o,c,h=n,u;do{if(r=l-o,i[r+n*r]===0){for(a=r+1;a<l;a++)if(i[r+n*a]!==0){c=h;do u=h-c,i[u+n*r]+=i[u+n*a];while(--c);break}}if(i[r+n*r]!==0)for(a=r+1;a<l;a++){let f=i[r+n*a]/i[r+n*r];c=h;do u=h-c,i[u+n*a]=u<=r?0:i[u+n*a]-i[u+n*r]*f;while(--c)}}while(--o);r=2;do{a=r-1;do{let f=i[r+n*a]/i[r+n*r];c=n;do u=n-c,i[u+n*a]=i[u+n*a]-i[u+n*r]*f;while(--c)}while(a--)}while(--r);r=2;do{let f=1/i[r+n*r];c=n;do u=n-c,i[u+n*r]=i[u+n*r]*f;while(--c)}while(r--);r=2;do{a=2;do{if(u=i[t+a+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(r,a,u)}while(a--)}while(r--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,i=e.z,r=e.w,a=t+t,o=n+n,l=i+i,c=t*a,h=t*o,u=t*l,f=n*o,p=n*l,d=i*l,v=r*a,m=r*o,g=r*l,_=this.elements;return _[0]=1-(f+d),_[1]=h-g,_[2]=u+m,_[3]=h+g,_[4]=1-(c+d),_[5]=p-v,_[6]=u-m,_[7]=p+v,_[8]=1-(c+f),this}transpose(e){e===void 0&&(e=new s);let t=this.elements,n=e.elements,i;return n[0]=t[0],n[4]=t[4],n[8]=t[8],i=t[1],n[1]=t[3],n[3]=i,i=t[2],n[2]=t[6],n[6]=i,i=t[5],n[5]=t[7],n[7]=i,e}},Lv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w=class s{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new s);let n=e.x,i=e.y,r=e.z,a=this.x,o=this.y,l=this.z;return t.x=o*r-l*i,t.y=l*n-a*r,t.z=a*i-o*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new s(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new s(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new Oi([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,i=Math.sqrt(e*e+t*t+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(e){e===void 0&&(e=new s);let t=this.x,n=this.y,i=this.z,r=Math.sqrt(t*t+n*n+i*i);return r>0?(r=1/r,e.x=t*r,e.y=n*r,e.z=i*r):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z;return Math.sqrt((r-t)*(r-t)+(a-n)*(a-n)+(o-i)*(o-i))}distanceSquared(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z;return(r-t)*(r-t)+(a-n)*(a-n)+(o-i)*(o-i)}scale(e,t){t===void 0&&(t=new s);let n=this.x,i=this.y,r=this.z;return t.x=e*n,t.y=e*i,t.z=e*r,t}vmul(e,t){return t===void 0&&(t=new s),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new s),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new s),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let i=Nv,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let a=Dv;Math.abs(i.x)<.9?(a.set(1,0,0),i.cross(a,e)):(a.set(0,1,0),i.cross(a,e)),i.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let i=this.x,r=this.y,a=this.z;n.x=i+(e.x-i)*t,n.y=r+(e.y-r)*t,n.z=a+(e.z-a)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate($p),$p.almostEquals(e,t)}clone(){return new s(this.x,this.y,this.z)}};w.ZERO=new w(0,0,0);w.UNIT_X=new w(1,0,0);w.UNIT_Y=new w(0,1,0);w.UNIT_Z=new w(0,0,1);var Nv=new w,Dv=new w,$p=new w,Qt=class s{constructor(e){e===void 0&&(e={}),this.lowerBound=new w,this.upperBound=new w,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,i){let r=this.lowerBound,a=this.upperBound,o=n;r.copy(e[0]),o&&o.vmult(r,r),a.copy(r);for(let l=1;l<e.length;l++){let c=e[l];o&&(o.vmult(c,Zp),c=Zp),c.x>a.x&&(a.x=c.x),c.x<r.x&&(r.x=c.x),c.y>a.y&&(a.y=c.y),c.y<r.y&&(r.y=c.y),c.z>a.z&&(a.z=c.z),c.z<r.z&&(r.z=c.z)}return t&&(t.vadd(r,r),t.vadd(a,a)),i&&(r.x-=i,r.y-=i,r.z-=i,a.x+=i,a.y+=i,a.z+=i),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new s().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,i=e.lowerBound,r=e.upperBound,a=i.x<=n.x&&n.x<=r.x||t.x<=r.x&&r.x<=n.x,o=i.y<=n.y&&n.y<=r.y||t.y<=r.y&&r.y<=n.y,l=i.z<=n.z&&n.z<=r.z||t.z<=r.z&&r.z<=n.z;return a&&o&&l}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,i=e.lowerBound,r=e.upperBound;return t.x<=i.x&&n.x>=r.x&&t.y<=i.y&&n.y>=r.y&&t.z<=i.z&&n.z>=r.z}getCorners(e,t,n,i,r,a,o,l){let c=this.lowerBound,h=this.upperBound;e.copy(c),t.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),a.set(c.x,h.y,c.z),o.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(e,t){let n=Jp,i=n[0],r=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,r,a,o,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToLocal(p,p)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=Jp,i=n[0],r=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,r,a,o,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToWorld(p,p)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,i=1/t.x,r=1/t.y,a=1/t.z,o=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*a,f=(this.upperBound.z-n.z)*a,p=Math.max(Math.max(Math.min(o,l),Math.min(c,h)),Math.min(u,f)),d=Math.min(Math.min(Math.max(o,l),Math.max(c,h)),Math.max(u,f));return!(d<0||p>d)}},Zp=new w,Jp=[new w,new w,new w,new w,new w,new w,new w,new w],co=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:i}=t;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(e,t,n){let{index:i}=e,{index:r}=t;if(r>i){let a=r;r=i,i=a}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},ho=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let i=n[e].indexOf(t);return i!==-1&&n[e].splice(i,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,e)}return this}},Kt=class s{constructor(e,t,n,i){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=e,this.y=t,this.z=n,this.w=i}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new w),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=Fv,i=Bv;e.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new s);let n=this.x,i=this.y,r=this.z,a=this.w,o=e.x,l=e.y,c=e.z,h=e.w;return t.x=n*h+a*o+i*c-r*l,t.y=i*h+a*l+r*o-n*c,t.z=r*h+a*c+n*l-i*o,t.w=a*h-n*o-i*l-r*c,t}inverse(e){e===void 0&&(e=new s);let t=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(e);let a=1/(t*t+n*n+i*i+r*r);return e.x*=a,e.y*=a,e.z*=a,e.w*=a,e}conjugate(e){return e===void 0&&(e=new s),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new w);let n=e.x,i=e.y,r=e.z,a=this.x,o=this.y,l=this.z,c=this.w,h=c*n+o*r-l*i,u=c*i+l*n-a*r,f=c*r+a*i-o*n,p=-a*n-o*i-l*r;return t.x=h*c+p*-a+u*-l-f*-o,t.y=u*c+p*-o+f*-a-h*-l,t.z=f*c+p*-l+h*-o-u*-a,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,i,r,a=this.x,o=this.y,l=this.z,c=this.w;switch(t){case"YZX":let h=a*o+l*c;if(h>.499&&(n=2*Math.atan2(a,c),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(a,c),i=-Math.PI/2,r=0),n===void 0){let u=a*a,f=o*o,p=l*l;n=Math.atan2(2*o*c-2*a*l,1-2*f-2*p),i=Math.asin(2*h),r=Math.atan2(2*a*c-2*o*l,1-2*u-2*p)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=i,e.x=r}setFromEuler(e,t,n,i){i===void 0&&(i="XYZ");let r=Math.cos(e/2),a=Math.cos(t/2),o=Math.cos(n/2),l=Math.sin(e/2),c=Math.sin(t/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*a*o+r*c*h,this.y=r*c*o-l*a*h,this.z=r*a*h+l*c*o,this.w=r*a*o-l*c*h):i==="YXZ"?(this.x=l*a*o+r*c*h,this.y=r*c*o-l*a*h,this.z=r*a*h-l*c*o,this.w=r*a*o+l*c*h):i==="ZXY"?(this.x=l*a*o-r*c*h,this.y=r*c*o+l*a*h,this.z=r*a*h+l*c*o,this.w=r*a*o-l*c*h):i==="ZYX"?(this.x=l*a*o-r*c*h,this.y=r*c*o+l*a*h,this.z=r*a*h-l*c*o,this.w=r*a*o+l*c*h):i==="YZX"?(this.x=l*a*o+r*c*h,this.y=r*c*o+l*a*h,this.z=r*a*h-l*c*o,this.w=r*a*o-l*c*h):i==="XZY"&&(this.x=l*a*o-r*c*h,this.y=r*c*o-l*a*h,this.z=r*a*h+l*c*o,this.w=r*a*o+l*c*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new s);let i=this.x,r=this.y,a=this.z,o=this.w,l=e.x,c=e.y,h=e.z,u=e.w,f,p,d,v,m;return p=i*l+r*c+a*h+o*u,p<0&&(p=-p,l=-l,c=-c,h=-h,u=-u),1-p>1e-6?(f=Math.acos(p),d=Math.sin(f),v=Math.sin((1-t)*f)/d,m=Math.sin(t*f)/d):(v=1-t,m=t),n.x=v*i+m*l,n.y=v*r+m*c,n.z=v*a+m*h,n.w=v*o+m*u,n}integrate(e,t,n,i){i===void 0&&(i=new s);let r=e.x*n.x,a=e.y*n.y,o=e.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,f=t*.5;return i.x+=f*(r*u+a*h-o*c),i.y+=f*(a*u+o*l-r*h),i.z+=f*(o*u+r*c-a*l),i.w+=f*(-r*l-a*c-o*h),i}},Fv=new w,Bv=new w,Uv={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Me=class s{constructor(e){e===void 0&&(e={}),this.id=s.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Me.idCounter=0;Me.types=Uv;var rt=class s{constructor(e){e===void 0&&(e={}),this.position=new w,this.quaternion=new Kt,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return s.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return s.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,i){return i===void 0&&(i=new w),n.vsub(e,i),t.conjugate(Kp),Kp.vmult(i,i),i}static pointToWorldFrame(e,t,n,i){return i===void 0&&(i=new w),t.vmult(n,i),i.vadd(e,i),i}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new w),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,i){return i===void 0&&(i=new w),t.w*=-1,t.vmult(n,i),t.w*=-1,i}},Kp=new Kt,uo=class s extends Me{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:a}=e;super({type:Me.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let i=new w;for(let r=0;r!==e.length;r++){let a=e[r],o=a.length;for(let l=0;l!==o;l++){let c=(l+1)%o;t[a[l]].vsub(t[a[c]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let i=0;i<this.faces[e].length;i++)if(!this.vertices[this.faces[e][i]])throw new Error(`Vertex ${this.faces[e][i]} not found!`);let t=this.faceNormals[e]||new w;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[e].length;i++)console.warn(`.vertices[${this.faces[e][i]}] = Vec3(${this.vertices[this.faces[e][i]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],i=this.vertices[n[0]],r=this.vertices[n[1]],a=this.vertices[n[2]];s.computeNormal(i,r,a,t)}static computeNormal(e,t,n,i){let r=new w,a=new w;t.vsub(e,a),n.vsub(t,r),r.cross(a,i),i.isZero()||i.normalize()}clipAgainstHull(e,t,n,i,r,a,o,l,c){let h=new w,u=-1,f=-Number.MAX_VALUE;for(let d=0;d<n.faces.length;d++){h.copy(n.faceNormals[d]),r.vmult(h,h);let v=h.dot(a);v>f&&(f=v,u=d)}let p=[];for(let d=0;d<n.faces[u].length;d++){let v=n.vertices[n.faces[u][d]],m=new w;m.copy(v),r.vmult(m,m),i.vadd(m,m),p.push(m)}u>=0&&this.clipFaceAgainstHull(a,e,t,p,o,l,c)}findSeparatingAxis(e,t,n,i,r,a,o,l){let c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let _=m.testSepAxis(c,e,t,n,i,r);if(_===!1)return!1;_<v&&(v=_,a.copy(c))}else{let g=o?o.length:m.faces.length;for(let _=0;_<g;_++){let y=o?o[_]:_;c.copy(m.faceNormals[y]),n.vmult(c,c);let S=m.testSepAxis(c,e,t,n,i,r);if(S===!1)return!1;S<v&&(v=S,a.copy(c))}}if(e.uniqueAxes)for(let g=0;g!==e.uniqueAxes.length;g++){r.vmult(e.uniqueAxes[g],h);let _=m.testSepAxis(h,e,t,n,i,r);if(_===!1)return!1;_<v&&(v=_,a.copy(h))}else{let g=l?l.length:e.faces.length;for(let _=0;_<g;_++){let y=l?l[_]:_;h.copy(e.faceNormals[y]),r.vmult(h,h);let S=m.testSepAxis(h,e,t,n,i,r);if(S===!1)return!1;S<v&&(v=S,a.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],f);for(let _=0;_!==e.uniqueEdges.length;_++)if(r.vmult(e.uniqueEdges[_],p),f.cross(p,d),!d.almostZero()){d.normalize();let y=m.testSepAxis(d,e,t,n,i,r);if(y===!1)return!1;y<v&&(v=y,a.copy(d))}}return i.vsub(t,u),u.dot(a)>0&&a.negate(a),!0}testSepAxis(e,t,n,i,r,a){let o=this;s.project(o,e,n,i,rh),s.project(t,e,r,a,ah);let l=rh[0],c=rh[1],h=ah[0],u=ah[1];if(l<u||h<c)return!1;let f=l-u,p=h-c;return f<p?f:p}calculateLocalInertia(e,t){let n=new w,i=new w;this.computeLocalAABB(i,n);let r=n.x-i.x,a=n.y-i.y,o=n.z-i.z;t.x=1/12*e*(2*a*2*a+2*o*2*o),t.y=1/12*e*(2*r*2*r+2*o*2*o),t.z=1/12*e*(2*a*2*a+2*r*2*r)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],i=this.vertices[t[0]];return-n.dot(i)}clipFaceAgainstHull(e,t,n,i,r,a,o){let l=new w,c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=new w,m=this,g=[],_=i,y=g,S=-1,x=Number.MAX_VALUE;for(let R=0;R<m.faces.length;R++){l.copy(m.faceNormals[R]),n.vmult(l,l);let j=l.dot(e);j<x&&(x=j,S=R)}if(S<0)return;let M=m.faces[S];M.connectedFaces=[];for(let R=0;R<m.faces.length;R++)for(let j=0;j<m.faces[R].length;j++)M.indexOf(m.faces[R][j])!==-1&&R!==S&&M.connectedFaces.indexOf(R)===-1&&M.connectedFaces.push(R);let E=M.length;for(let R=0;R<E;R++){let j=m.vertices[M[R]],B=m.vertices[M[(R+1)%E]];j.vsub(B,c),h.copy(c),n.vmult(h,h),t.vadd(h,h),u.copy(this.faceNormals[S]),n.vmult(u,u),t.vadd(u,u),h.cross(u,f),f.negate(f),p.copy(j),n.vmult(p,p),t.vadd(p,p);let F=M.connectedFaces[R];d.copy(this.faceNormals[F]);let U=this.getPlaneConstantOfFace(F);v.copy(d),n.vmult(v,v);let V=U-v.dot(t);for(this.clipFaceAgainstPlane(_,y,v,V);_.length;)_.shift();for(;y.length;)_.push(y.shift())}d.copy(this.faceNormals[S]);let C=this.getPlaneConstantOfFace(S);v.copy(d),n.vmult(v,v);let N=C-v.dot(t);for(let R=0;R<_.length;R++){let j=v.dot(_[R])+N;if(j<=r&&(console.log(`clamped: depth=${j} to minDist=${r}`),j=r),j<=a){let B=_[R];if(j<=1e-6){let F={point:B,normal:v,depth:j};o.push(F)}}}}clipFaceAgainstPlane(e,t,n,i){let r,a,o=e.length;if(o<2)return t;let l=e[e.length-1],c=e[0];r=n.dot(l)+i;for(let h=0;h<o;h++){if(c=e[h],a=n.dot(c)+i,r<0)if(a<0){let u=new w;u.copy(c),t.push(u)}else{let u=new w;l.lerp(c,r/(r-a),u),t.push(u)}else if(a<0){let u=new w;l.lerp(c,r/(r-a),u),t.push(u),t.push(c)}l=c,r=a}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new w);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)t.vmult(n[r],i[r]),e.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<e.x?e.x=r.x:r.x>t.x&&(t.x=r.x),r.y<e.y?e.y=r.y:r.y>t.y&&(t.y=r.y),r.z<e.z?e.z=r.z:r.z>t.z&&(t.z=r.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new w);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==t;r++)e.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let i=t[n].lengthSquared();i>e&&(e=i)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,i){let r=this.vertices,a,o,l,c,h,u,f=new w;for(let p=0;p<r.length;p++){f.copy(r[p]),t.vmult(f,f),e.vadd(f,f);let d=f;(a===void 0||d.x<a)&&(a=d.x),(c===void 0||d.x>c)&&(c=d.x),(o===void 0||d.y<o)&&(o=d.y),(h===void 0||d.y>h)&&(h=d.y),(l===void 0||d.z<l)&&(l=d.z),(u===void 0||d.z>u)&&(u=d.z)}n.set(a,o,l),i.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new w);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,i=this.vertices;if(t){for(let r=0;r<n;r++){let a=i[r];t.vmult(a,a)}for(let r=0;r<this.faceNormals.length;r++){let a=this.faceNormals[r];t.vmult(a,a)}}if(e)for(let r=0;r<n;r++){let a=i[r];a.vadd(e,a)}}pointIsInside(e){let t=this.vertices,n=this.faces,i=this.faceNormals,r=null,a=new w;this.getAveragePointLocal(a);for(let o=0;o<this.faces.length;o++){let l=i[o],c=t[n[o][0]],h=new w;e.vsub(c,h);let u=l.dot(h),f=new w;a.vsub(c,f);let p=l.dot(f);if(u<0&&p>0||u>0&&p<0)return!1}return r?1:-1}static project(e,t,n,i,r){let a=e.vertices.length,o=zv,l=0,c=0,h=Vv,u=e.vertices;h.setZero(),rt.vectorToLocalFrame(n,i,t,o),rt.pointToLocalFrame(n,i,h,h);let f=h.dot(o);c=l=u[0].dot(o);for(let p=1;p<a;p++){let d=u[p].dot(o);d>l&&(l=d),d<c&&(c=d)}if(c-=f,l-=f,c>l){let p=c;c=l,l=p}r[0]=l,r[1]=c}},rh=[],ah=[],Ov=new w,zv=new w,Vv=new w,Ns=class s extends Me{constructor(e){super({type:Me.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,i=w,r=[new i(-e,-t,-n),new i(e,-t,-n),new i(e,t,-n),new i(-e,t,-n),new i(-e,-t,n),new i(e,-t,n),new i(e,t,n),new i(-e,t,n)],a=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],o=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new uo({vertices:r,faces:a,axes:o});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new w),s.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let i=e;n.x=1/12*t*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*t*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*t*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(e,t){let n=e,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),t!==void 0)for(let r=0;r!==n.length;r++)t.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let a=0;a<r.length;a++)Ui.set(r[a][0],r[a][1],r[a][2]),t.vmult(Ui,Ui),e.vadd(Ui,Ui),n(Ui.x,Ui.y,Ui.z)}calculateWorldAABB(e,t,n,i){let r=this.halfExtents;Gn[0].set(r.x,r.y,r.z),Gn[1].set(-r.x,r.y,r.z),Gn[2].set(-r.x,-r.y,r.z),Gn[3].set(-r.x,-r.y,-r.z),Gn[4].set(r.x,-r.y,-r.z),Gn[5].set(r.x,r.y,-r.z),Gn[6].set(-r.x,r.y,-r.z),Gn[7].set(r.x,-r.y,r.z);let a=Gn[0];t.vmult(a,a),e.vadd(a,a),i.copy(a),n.copy(a);for(let o=1;o<8;o++){let l=Gn[o];t.vmult(l,l),e.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),u>i.z&&(i.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},Ui=new w,Gn=[new w,new w,new w,new w,new w,new w,new w,new w],_h={DYNAMIC:1,STATIC:2,KINEMATIC:4},yh={AWAKE:0,SLEEPY:1,SLEEPING:2},He=class s extends ho{constructor(e){e===void 0&&(e={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new w,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new w,this.previousPosition=new w,this.interpolatedPosition=new w,this.initPosition=new w,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new w,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new w,this.force=new w;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?s.STATIC:s.DYNAMIC,typeof e.type==typeof s.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new w,this.quaternion=new Kt,this.initQuaternion=new Kt,this.previousQuaternion=new Kt,this.interpolatedQuaternion=new Kt,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new w,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new w,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new w,this.invInertia=new w,this.invInertiaWorld=new Oi,this.invMassSolve=0,this.invInertiaSolve=new w,this.invInertiaWorldSolve=new Oi,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new w(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new w(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new Qt,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new w,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,e===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;t===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(s.sleepyEvent)):t===s.SLEEPY&&n>i?this.wakeUp():t===s.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new w),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new w),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}addShape(e,t,n){let i=new w,r=new Kt;return t&&i.copy(t),n&&r.copy(n),this.shapes.push(e),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,i=0;for(let r=0;r!==n;r++){let a=e[r];a.updateBoundingSphereRadius();let o=t[r].length(),l=a.boundingSphereRadius;o+l>i&&(i=o+l)}this.boundingRadius=i}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,i=e.length,r=kv,a=Gv,o=this.quaternion,l=this.aabb,c=Hv;for(let h=0;h!==i;h++){let u=e[h];o.vmult(t[h],r),r.vadd(this.position,r),o.mult(n[h],a),u.calculateWorldAABB(r,a,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=Wv,i=qv;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(t,n),n.mmult(i,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new w),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=Xv;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new w),this.type!==s.DYNAMIC)return;let n=Yv,i=$v;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyForce(n,i)}applyTorque(e){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new w),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=t,i=Zv;i.copy(e),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=Jv;n.cross(e,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new w),this.type!==s.DYNAMIC)return;let n=Kv,i=Qv;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyImpulse(n,i)}updateMassProperties(){let e=e_;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Ns.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new w;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,a=this.position,o=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,f=this.linearFactor,p=h*e;i.x+=o.x*p*f.x,i.y+=o.y*p*f.y,i.z+=o.z*p*f.z;let d=u.elements,v=this.angularFactor,m=l.x*v.x,g=l.y*v.y,_=l.z*v.z;r.x+=e*(d[0]*m+d[1]*g+d[2]*_),r.y+=e*(d[3]*m+d[4]*g+d[5]*_),r.z+=e*(d[6]*m+d[7]*g+d[8]*_),a.x+=i.x*e,a.y+=i.y*e,a.z+=i.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};He.idCounter=0;He.COLLIDE_EVENT_NAME="collide";He.DYNAMIC=_h.DYNAMIC;He.STATIC=_h.STATIC;He.KINEMATIC=_h.KINEMATIC;He.AWAKE=yh.AWAKE;He.SLEEPY=yh.SLEEPY;He.SLEEPING=yh.SLEEPING;He.wakeupEvent={type:"wakeup"};He.sleepyEvent={type:"sleepy"};He.sleepEvent={type:"sleep"};var kv=new w,Gv=new Kt,Hv=new Qt,Wv=new Oi,qv=new Oi,jv=new Oi,Xv=new w,Yv=new w,$v=new w,Zv=new w,Jv=new w,Kv=new w,Qv=new w,e_=new w,po=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&He.STATIC)!==0||e.sleepState===He.SLEEPING)&&((t.type&He.STATIC)!==0||t.sleepState===He.SLEEPING))}intersectionTest(e,t,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,i):this.doBoundingSphereBroadphase(e,t,n,i)}doBoundingSphereBroadphase(e,t,n,i){let r=t_;t.position.vsub(e.position,r);let a=(e.boundingRadius+t.boundingRadius)**2;r.lengthSquared()<a&&(n.push(e),i.push(t))}doBoundingBoxBroadphase(e,t,n,i){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),i.push(t))}makePairsUnique(e,t){let n=n_,i=i_,r=s_,a=e.length;for(let o=0;o!==a;o++)i[o]=e[o],r[o]=t[o];e.length=0,t.length=0;for(let o=0;o!==a;o++){let l=i[o].id,c=r[o].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=o,n.keys.push(h)}for(let o=0;o!==n.keys.length;o++){let l=n.keys.pop(),c=n[l];e.push(i[c]),t.push(r[c]),delete n[l]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new w;e.position.vsub(t.position,n);let i=e.shapes[0],r=t.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},t_=new w;new w;new Kt;new w;var n_={keys:[]},i_=[],s_=[];new w;var xE=new w;new w;var uh=class extends po{constructor(){super()}collisionPairs(e,t,n){let i=e.bodies,r=i.length,a,o;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)a=i[l],o=i[c],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let i=0;i<e.bodies.length;i++){let r=e.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}},mi=class{constructor(){this.rayFromWorld=new w,this.rayToWorld=new w,this.hitNormalWorld=new w,this.hitPointWorld=new w,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,i,r,a,o){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=a,this.distance=o}},uf,df,pf,ff,mf,gf,vf,xh={CLOSEST:1,ANY:2,ALL:4};uf=Me.types.SPHERE;df=Me.types.PLANE;pf=Me.types.BOX;ff=Me.types.CYLINDER;mf=Me.types.CONVEXPOLYHEDRON;gf=Me.types.HEIGHTFIELD;vf=Me.types.TRIMESH;var jt=class s{get[uf](){return this._intersectSphere}get[df](){return this._intersectPlane}get[pf](){return this._intersectBox}get[ff](){return this._intersectConvex}get[mf](){return this._intersectConvex}get[gf](){return this._intersectHeightfield}get[vf](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new w),t===void 0&&(t=new w),this.from=e.clone(),this.to=t.clone(),this.direction=new w,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new mi,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||s.ANY,this.result=t.result||new mi,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Qp),oh.length=0,e.broadphase.aabbQuery(e,Qp,oh),this.intersectBodies(oh),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=r_,r=a_;for(let a=0,o=e.shapes.length;a<o;a++){let l=e.shapes[a];if(!(n&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[a],r),e.quaternion.vmult(e.shapeOffsets[a],i),i.vadd(e.position,i),this.intersectShape(l,r,i,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,i=e.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,i){let r=this.from;if(M_(r,this.direction,n)>e.boundingSphereRadius)return;let o=this[e.type];o&&o.call(this,e,t,n,i,e)}_intersectBox(e,t,n,i,r){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,i,r)}_intersectPlane(e,t,n,i,r){let a=this.from,o=this.to,l=this.direction,c=new w(0,0,1);t.vmult(c,c);let h=new w;a.vsub(n,h);let u=h.dot(c);o.vsub(n,h);let f=h.dot(c);if(u*f>0||a.distanceTo(o)<u)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let d=new w,v=new w,m=new w;a.vsub(n,d);let g=-c.dot(d)/p;l.scale(g,v),a.vadd(v,m),this.reportIntersection(c,m,r,i,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,i=this.to,r=this.from;t.x=Math.min(i.x,r.x),t.y=Math.min(i.y,r.y),t.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(e,t,n,i,r){e.data,e.elementSize;let a=o_;a.from.copy(this.from),a.to.copy(this.to),rt.pointToLocalFrame(n,t,a.from,a.from),rt.pointToLocalFrame(n,t,a.to,a.to),a.updateDirection();let o=l_,l,c,h,u;l=c=0,h=u=e.data.length-1;let f=new Qt;a.getAABB(f),e.getIndexOfPosition(f.lowerBound.x,f.lowerBound.y,o,!0),l=Math.max(l,o[0]),c=Math.max(c,o[1]),e.getIndexOfPosition(f.upperBound.x,f.upperBound.y,o,!0),h=Math.min(h,o[0]+1),u=Math.min(u,o[1]+1);for(let p=l;p<h;p++)for(let d=c;d<u;d++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(p,d,f),!!f.overlapsRay(a)){if(e.getConvexTrianglePillar(p,d,!1),rt.pointToWorldFrame(n,t,e.pillarOffset,so),this._intersectConvex(e.pillarConvex,t,so,i,r,ef),this.result.shouldStop)return;e.getConvexTrianglePillar(p,d,!0),rt.pointToWorldFrame(n,t,e.pillarOffset,so),this._intersectConvex(e.pillarConvex,t,so,i,r,ef)}}}_intersectSphere(e,t,n,i,r){let a=this.from,o=this.to,l=e.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,h=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),u=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-l**2,f=h**2-4*c*u,p=c_,d=h_;if(!(f<0))if(f===0)a.lerp(o,f,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,i,-1);else{let v=(-h-Math.sqrt(f))/(2*c),m=(-h+Math.sqrt(f))/(2*c);if(v>=0&&v<=1&&(a.lerp(o,v,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,i,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(a.lerp(o,m,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,i,-1))}}_intersectConvex(e,t,n,i,r,a){let o=u_,l=tf,c=a&&a.faceList||null,h=e.faces,u=e.vertices,f=e.faceNormals,p=this.direction,d=this.from,v=this.to,m=d.distanceTo(v),g=c?c.length:h.length,_=this.result;for(let y=0;!_.shouldStop&&y<g;y++){let S=c?c[y]:y,x=h[S],M=f[S],E=t,C=n;l.copy(u[x[0]]),E.vmult(l,l),l.vadd(C,l),l.vsub(d,l),E.vmult(M,o);let N=p.dot(o);if(Math.abs(N)<this.precision)continue;let R=o.dot(l)/N;if(!(R<0)){p.scale(R,sn),sn.vadd(d,sn),Ln.copy(u[x[0]]),E.vmult(Ln,Ln),C.vadd(Ln,Ln);for(let j=1;!_.shouldStop&&j<x.length-1;j++){Hn.copy(u[x[j]]),Wn.copy(u[x[j+1]]),E.vmult(Hn,Hn),E.vmult(Wn,Wn),C.vadd(Hn,Hn),C.vadd(Wn,Wn);let B=sn.distanceTo(d);!(s.pointInTriangle(sn,Ln,Hn,Wn)||s.pointInTriangle(sn,Hn,Ln,Wn))||B>m||this.reportIntersection(o,sn,r,i,S)}}}}_intersectTrimesh(e,t,n,i,r,a){let o=f_,l=x_,c=S_,h=tf,u=m_,f=g_,p=v_,d=y_,v=__,m=e.indices;e.vertices;let g=this.from,_=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(t),rt.vectorToLocalFrame(n,t,y,u),rt.pointToLocalFrame(n,t,g,f),rt.pointToLocalFrame(n,t,_,p),p.x*=e.scale.x,p.y*=e.scale.y,p.z*=e.scale.z,f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,p.vsub(f,u),u.normalize();let S=f.distanceSquared(p);e.tree.rayQuery(this,c,l);for(let x=0,M=l.length;!this.result.shouldStop&&x!==M;x++){let E=l[x];e.getNormal(E,o),e.getVertex(m[E*3],Ln),Ln.vsub(f,h);let C=u.dot(o),N=o.dot(h)/C;if(N<0)continue;u.scale(N,sn),sn.vadd(f,sn),e.getVertex(m[E*3+1],Hn),e.getVertex(m[E*3+2],Wn);let R=sn.distanceSquared(f);!(s.pointInTriangle(sn,Hn,Ln,Wn)||s.pointInTriangle(sn,Ln,Hn,Wn))||R>S||(rt.vectorToWorldFrame(t,o,v),rt.pointToWorldFrame(n,t,sn,d),this.reportIntersection(v,d,r,i,E))}l.length=0}reportIntersection(e,t,n,i,r){let a=this.from,o=this.to,l=a.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,c.set(a,o,e,t,n,i,l),c.hasHit=!0,this.callback(c);break;case s.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(a,o,e,t,n,i,l));break;case s.ANY:this.hasHit=!0,c.hasHit=!0,c.set(a,o,e,t,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,n,i){i.vsub(t,as),n.vsub(t,zr),e.vsub(t,lh);let r=as.dot(as),a=as.dot(zr),o=as.dot(lh),l=zr.dot(zr),c=zr.dot(lh),h,u;return(h=l*o-a*c)>=0&&(u=r*c-a*o)>=0&&h+u<r*l-a*a}};jt.CLOSEST=xh.CLOSEST;jt.ANY=xh.ANY;jt.ALL=xh.ALL;var Qp=new Qt,oh=[],zr=new w,lh=new w,r_=new w,a_=new Kt,sn=new w,Ln=new w,Hn=new w,Wn=new w;new w;new mi;var ef={faceList:[0]},so=new w,o_=new jt,l_=[],c_=new w,h_=new w,u_=new w,d_=new w,p_=new w,tf=new w,f_=new w,m_=new w,g_=new w,v_=new w,__=new w,y_=new w;new Qt;var x_=[],S_=new rt,as=new w,ro=new w;function M_(s,e,t){t.vsub(s,as);let n=as.dot(e);return e.scale(n,ro),ro.vadd(s,ro),t.distanceTo(ro)}var fo=class s extends po{static checkBounds(e,t,n){let i,r;n===0?(i=e.position.x,r=t.position.x):n===1?(i=e.position.y,r=t.position.y):n===2&&(i=e.position.z,r=t.position.z);let a=e.boundingRadius,o=t.boundingRadius,l=i+a;return r-o<l}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)e[r+1]=e[r];e[r+1]=i}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)e[r+1]=e[r];e[r+1]=i}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)e[r+1]=e[r];e[r+1]=i}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let i=t.indexOf(n.body);i!==-1&&t.splice(i,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let i=this.axisList,r=i.length,a=this.axisIndex,o,l;for(this.dirty&&(this.sortList(),this.dirty=!1),o=0;o!==r;o++){let c=i[o];for(l=o+1;l<r;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!s.checkBounds(c,h,a))break;this.intersectionTest(c,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let i=0;i!==n;i++){let r=e[i];r.aabbNeedsUpdate&&r.updateAABB()}t===0?s.insertionSortX(e):t===1?s.insertionSortY(e):t===2&&s.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,i=0,r=0,a=0,o=this.axisList,l=o.length,c=1/l;for(let p=0;p!==l;p++){let d=o[p],v=d.position.x;e+=v,t+=v*v;let m=d.position.y;n+=m,i+=m*m;let g=d.position.z;r+=g,a+=g*g}let h=t-e*e*c,u=i-n*n*c,f=a-r*r*c;h>u?h>f?this.axisIndex=0:this.axisIndex=2:u>f?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,r="x";i===1&&(r="y"),i===2&&(r="z");let a=this.axisList;t.lowerBound[r],t.upperBound[r];for(let o=0;o<a.length;o++){let l=a[o];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&n.push(l)}return n}},mo=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},go=class s{constructor(e,t,n){n===void 0&&(n={}),n=mo.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};go.idCounter=0;var vo=class{constructor(){this.spatial=new w,this.rotational=new w}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},Hr=class s{constructor(e,t,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new vo,this.jacobianElementB=new vo,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let i=t,r=e,a=n;this.a=4/(a*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(a*a*r*(1+4*i))}computeB(e,t,n){let i=this.computeGW(),r=this.computeGq(),a=this.computeGiMf();return-r*e-i*t-a*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,a=i.position;return e.spatial.dot(r)+t.spatial.dot(a)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,a=i.velocity,o=n.angularVelocity,l=i.angularVelocity;return e.multiplyVectors(r,o)+t.multiplyVectors(a,l)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,a=i.vlambda,o=n.wlambda,l=i.wlambda;return e.multiplyVectors(r,o)+t.multiplyVectors(a,l)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,a=n.torque,o=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return r.scale(c,nf),o.scale(h,sf),n.invInertiaWorldSolve.vmult(a,rf),i.invInertiaWorldSolve.vmult(l,af),e.multiplyVectors(nf,rf)+t.multiplyVectors(sf,af)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,a=i.invMassSolve,o=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=r+a;return o.vmult(e.rotational,ao),c+=ao.dot(e.rotational),l.vmult(t.rotational,ao),c+=ao.dot(t.rotational),c}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,a=b_;i.vlambda.addScaledVector(i.invMassSolve*e,t.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*e,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(t.rotational,a),i.wlambda.addScaledVector(e,a,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,a),r.wlambda.addScaledVector(e,a,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Hr.idCounter=0;var nf=new w,sf=new w,rf=new w,af=new w,ao=new w,b_=new w,Ls=class extends Hr{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new w,this.rj=new w,this.ni=new w}computeB(e){let t=this.a,n=this.b,i=this.bi,r=this.bj,a=this.ri,o=this.rj,l=w_,c=T_,h=i.velocity,u=i.angularVelocity;i.force,i.torque;let f=r.velocity,p=r.angularVelocity;r.force,r.torque;let d=E_,v=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;a.cross(g,l),o.cross(g,c),g.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(g),m.rotational.copy(c),d.copy(r.position),d.vadd(o,d),d.vsub(i.position,d),d.vsub(a,d);let _=g.dot(d),y=this.restitution+1,S=y*f.dot(g)-y*h.dot(g)+p.dot(c)-u.dot(l),x=this.computeGiMf();return-_*t-S*n-e*x}getImpactVelocityAlongNormal(){let e=A_,t=C_,n=R_,i=P_,r=I_;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(i,t),e.vsub(t,r),this.ni.dot(r)}},w_=new w,T_=new w,E_=new w,A_=new w,C_=new w,R_=new w,P_=new w,I_=new w,_o=class extends go{constructor(e,t,n,i,r){t===void 0&&(t=new w),i===void 0&&(i=new w),r===void 0&&(r=1e6),super(e,n),this.pivotA=t.clone(),this.pivotB=i.clone();let a=this.equationX=new Ls(e,n),o=this.equationY=new Ls(e,n),l=this.equationZ=new Ls(e,n);this.equations.push(a,o,l),a.minForce=o.minForce=l.minForce=-r,a.maxForce=o.maxForce=l.maxForce=r,a.ni.set(1,0,0),o.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let e=this.bodyA,t=this.bodyB,n=this.equationX,i=this.equationY,r=this.equationZ;e.quaternion.vmult(this.pivotA,n.ri),t.quaternion.vmult(this.pivotB,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}};var SE=new w,ME=new w;var bE=new w,wE=new w;new w;new w;var TE=new w,EE=new w;var AE=new w,CE=new w,yo=class extends Hr{constructor(e,t,n){super(e,t,-n,n),this.ri=new w,this.rj=new w,this.t=new w}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=L_,a=N_,o=this.t;n.cross(o,r),i.cross(o,a);let l=this.jacobianElementA,c=this.jacobianElementB;o.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(o),c.rotational.copy(a);let h=this.computeGW(),u=this.computeGiMf();return-h*t-e*u}},L_=new w,N_=new w,os=class s{constructor(e,t,n){n=mo.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};os.idCounter=0;var ls=class s{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=s.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};ls.idCounter=0;var RE=new w,PE=new w,IE=new w,LE=new w,NE=new w,DE=new w,FE=new w,BE=new w,UE=new w,OE=new w,zE=new w;var VE=new w,kE=new w;new w;new w;new w;var GE=new w,HE=new w,WE=new w;new jt;new w;var qE=new w,jE=new w,XE=[new w(1,0,0),new w(0,1,0),new w(0,0,1)],YE=new w;var $E=new w,ZE=new w,JE=new w;var KE=new w,QE=new w,eA=new w,tA=new w;var nA=new w,iA=new w,sA=new w;var Wr=class extends Me{constructor(e){if(super({type:Me.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new w);let n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,i){let r=this.radius,a=["x","y","z"];for(let o=0;o<a.length;o++){let l=a[o];n[l]=e[l]-r,i[l]=e[l]+r}}};var rA=new w,aA=new w;var oA=new w,lA=new w,cA=new w,hA=new w,uA=new w,dA=new w,pA=new w,xo=class extends uo{constructor(e,t,n,i){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),i===void 0&&(i=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=i,a=[],o=[],l=[],c=[],h=[],u=Math.cos,f=Math.sin;a.push(new w(-t*f(0),-n*.5,t*u(0))),c.push(0),a.push(new w(-e*f(0),n*.5,e*u(0))),h.push(1);for(let d=0;d<r;d++){let v=2*Math.PI/r*(d+1),m=2*Math.PI/r*(d+.5);d<r-1?(a.push(new w(-t*f(v),-n*.5,t*u(v))),c.push(2*d+2),a.push(new w(-e*f(v),n*.5,e*u(v))),h.push(2*d+3),l.push([2*d,2*d+1,2*d+3,2*d+2])):l.push([2*d,2*d+1,1,0]),(r%2===1||d<r/2)&&o.push(new w(-f(m),0,u(m)))}l.push(c),o.push(new w(0,1,0));let p=[];for(let d=0;d<h.length;d++)p.push(h[h.length-d-1]);l.push(p),super({vertices:a,faces:l,axes:o}),this.type=Me.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=i}};var fA=new w;var mA=new w,gA=new w,vA=new w,_A=new w,yA=new w,xA=new w,SA=new w,MA=new w,bA=new w;var wA=new w,TA=new Qt;var EA=new w,AA=new Qt,CA=new w,RA=new w,PA=new w,IA=new w,LA=new w,NA=new w,DA=new w,FA=new Qt,BA=new w,UA=new rt,OA=new Qt,dh=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},ph=class extends dh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,a=this.equations,o=a.length,l=t.bodies,c=l.length,h=e,u,f,p,d,v,m;if(o!==0)for(let S=0;S!==c;S++)l[S].updateSolveMassProperties();let g=F_,_=B_,y=D_;g.length=o,_.length=o,y.length=o;for(let S=0;S!==o;S++){let x=a[S];y[S]=0,_[S]=x.computeB(h),g[S]=1/x.computeC()}if(o!==0){for(let M=0;M!==c;M++){let E=l[M],C=E.vlambda,N=E.wlambda;C.set(0,0,0),N.set(0,0,0)}for(n=0;n!==i;n++){d=0;for(let M=0;M!==o;M++){let E=a[M];u=_[M],f=g[M],m=y[M],v=E.computeGWlambda(),p=f*(u-v-E.eps*m),m+p<E.minForce?p=E.minForce-m:m+p>E.maxForce&&(p=E.maxForce-m),y[M]+=p,d+=p>0?p:-p,E.addToWlambda(p)}if(d*d<r)break}for(let M=0;M!==c;M++){let E=l[M],C=E.velocity,N=E.angularVelocity;E.vlambda.vmul(E.linearFactor,E.vlambda),C.vadd(E.vlambda,C),E.wlambda.vmul(E.angularFactor,E.wlambda),N.vadd(E.wlambda,N)}let S=a.length,x=1/h;for(;S--;)a[S].multiplier=y[S]*x}return n}},D_=[],F_=[],B_=[];var zA=He.STATIC;var fh=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},mh=class extends fh{constructor(){super(...arguments),this.type=w}constructObject(){return new w}},dt={sphereSphere:Me.types.SPHERE,spherePlane:Me.types.SPHERE|Me.types.PLANE,boxBox:Me.types.BOX|Me.types.BOX,sphereBox:Me.types.SPHERE|Me.types.BOX,planeBox:Me.types.PLANE|Me.types.BOX,convexConvex:Me.types.CONVEXPOLYHEDRON,sphereConvex:Me.types.SPHERE|Me.types.CONVEXPOLYHEDRON,planeConvex:Me.types.PLANE|Me.types.CONVEXPOLYHEDRON,boxConvex:Me.types.BOX|Me.types.CONVEXPOLYHEDRON,sphereHeightfield:Me.types.SPHERE|Me.types.HEIGHTFIELD,boxHeightfield:Me.types.BOX|Me.types.HEIGHTFIELD,convexHeightfield:Me.types.CONVEXPOLYHEDRON|Me.types.HEIGHTFIELD,sphereParticle:Me.types.PARTICLE|Me.types.SPHERE,planeParticle:Me.types.PLANE|Me.types.PARTICLE,boxParticle:Me.types.BOX|Me.types.PARTICLE,convexParticle:Me.types.PARTICLE|Me.types.CONVEXPOLYHEDRON,cylinderCylinder:Me.types.CYLINDER,sphereCylinder:Me.types.SPHERE|Me.types.CYLINDER,planeCylinder:Me.types.PLANE|Me.types.CYLINDER,boxCylinder:Me.types.BOX|Me.types.CYLINDER,convexCylinder:Me.types.CONVEXPOLYHEDRON|Me.types.CYLINDER,heightfieldCylinder:Me.types.HEIGHTFIELD|Me.types.CYLINDER,particleCylinder:Me.types.PARTICLE|Me.types.CYLINDER,sphereTrimesh:Me.types.SPHERE|Me.types.TRIMESH,planeTrimesh:Me.types.PLANE|Me.types.TRIMESH},gh=class{get[dt.sphereSphere](){return this.sphereSphere}get[dt.spherePlane](){return this.spherePlane}get[dt.boxBox](){return this.boxBox}get[dt.sphereBox](){return this.sphereBox}get[dt.planeBox](){return this.planeBox}get[dt.convexConvex](){return this.convexConvex}get[dt.sphereConvex](){return this.sphereConvex}get[dt.planeConvex](){return this.planeConvex}get[dt.boxConvex](){return this.boxConvex}get[dt.sphereHeightfield](){return this.sphereHeightfield}get[dt.boxHeightfield](){return this.boxHeightfield}get[dt.convexHeightfield](){return this.convexHeightfield}get[dt.sphereParticle](){return this.sphereParticle}get[dt.planeParticle](){return this.planeParticle}get[dt.boxParticle](){return this.boxParticle}get[dt.convexParticle](){return this.convexParticle}get[dt.cylinderCylinder](){return this.convexConvex}get[dt.sphereCylinder](){return this.sphereConvex}get[dt.planeCylinder](){return this.planeConvex}get[dt.boxCylinder](){return this.boxConvex}get[dt.convexCylinder](){return this.convexConvex}get[dt.heightfieldCylinder](){return this.heightfieldCylinder}get[dt.particleCylinder](){return this.particleCylinder}get[dt.sphereTrimesh](){return this.sphereTrimesh}get[dt.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new mh,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,i,r,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=e,o.bj=t):o=new Ls(e,t),o.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;o.restitution=l.restitution,o.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,h=i.material||t.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(o.restitution=c.restitution*h.restitution),o.si=r||n,o.sj=a||i,o}createFrictionEquationsFromContact(e,t){let n=e.bi,i=e.bj,r=e.si,a=e.sj,o=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,u=a.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let f=c*(o.frictionGravity||o.gravity).length(),p=n.invMass+i.invMass;p>0&&(p=1/p);let d=this.frictionEquationPool,v=d.length?d.pop():new yo(n,i,f*p),m=d.length?d.pop():new yo(n,i,f*p);return v.bi=m.bi=n,v.bj=m.bj=i,v.minForce=m.minForce=-f*p,v.maxForce=m.maxForce=f*p,v.ri.copy(e.ri),v.rj.copy(e.rj),m.ri.copy(e.ri),m.rj.copy(e.rj),e.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),v.enabled=m.enabled=e.enabled,t.push(v,m),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];rs.setZero(),Ps.setZero(),Is.setZero();let r=t.bi;t.bj;for(let o=0;o!==e;o++)t=this.result[this.result.length-1-o],t.bi!==r?(rs.vadd(t.ni,rs),Ps.vadd(t.ri,Ps),Is.vadd(t.rj,Is)):(rs.vsub(t.ni,rs),Ps.vadd(t.rj,Ps),Is.vadd(t.ri,Is));let a=1/e;Ps.scale(a,n.ri),Is.scale(a,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),rs.normalize(),rs.tangents(n.t,i.t)}getContacts(e,t,n,i,r,a,o){this.contactPointPool=r,this.frictionEquationPool=o,this.result=i,this.frictionResult=a;let l=z_,c=V_,h=U_,u=O_;for(let f=0,p=e.length;f!==p;f++){let d=e[f],v=t[f],m=null;d.material&&v.material&&(m=n.getContactMaterial(d.material,v.material)||null);let g=d.type&He.KINEMATIC&&v.type&He.STATIC||d.type&He.STATIC&&v.type&He.KINEMATIC||d.type&He.KINEMATIC&&v.type&He.KINEMATIC;for(let _=0;_<d.shapes.length;_++){d.quaternion.mult(d.shapeOrientations[_],l),d.quaternion.vmult(d.shapeOffsets[_],h),h.vadd(d.position,h);let y=d.shapes[_];for(let S=0;S<v.shapes.length;S++){v.quaternion.mult(v.shapeOrientations[S],c),v.quaternion.vmult(v.shapeOffsets[S],u),u.vadd(v.position,u);let x=v.shapes[S];if(!(y.collisionFilterMask&x.collisionFilterGroup&&x.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(u)>y.boundingSphereRadius+x.boundingSphereRadius)continue;let M=null;y.material&&x.material&&(M=n.getContactMaterial(y.material,x.material)||null),this.currentContactMaterial=M||m||n.defaultContactMaterial;let E=y.type|x.type,C=this[E];if(C){let N=!1;y.type<x.type?N=C.call(this,y,x,h,u,l,c,d,v,y,x,g):N=C.call(this,x,y,u,h,c,l,v,d,y,x,g),N&&g&&(n.shapeOverlapKeeper.set(y.id,x.id),n.bodyOverlapKeeper.set(d.id,v.id))}}}}}sphereSphere(e,t,n,i,r,a,o,l,c,h,u){if(u)return n.distanceSquared(i)<(e.radius+t.radius)**2;let f=this.createContactEquation(o,l,e,t,c,h);i.vsub(n,f.ni),f.ni.normalize(),f.ri.copy(f.ni),f.rj.copy(f.ni),f.ri.scale(e.radius,f.ri),f.rj.scale(-t.radius,f.rj),f.ri.vadd(n,f.ri),f.ri.vsub(o.position,f.ri),f.rj.vadd(i,f.rj),f.rj.vsub(l.position,f.rj),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}spherePlane(e,t,n,i,r,a,o,l,c,h,u){let f=this.createContactEquation(o,l,e,t,c,h);if(f.ni.set(0,0,1),a.vmult(f.ni,f.ni),f.ni.negate(f.ni),f.ni.normalize(),f.ni.scale(e.radius,f.ri),n.vsub(i,oo),f.ni.scale(f.ni.dot(oo),of),oo.vsub(of,f.rj),-oo.dot(f.ni)<=e.radius){if(u)return!0;let p=f.ri,d=f.rj;p.vadd(n,p),p.vsub(o.position,p),d.vadd(i,d),d.vsub(l.position,d),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}}boxBox(e,t,n,i,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,i,r,a,o,l,e,t,u)}sphereBox(e,t,n,i,r,a,o,l,c,h,u){let f=this.v3pool,p=dy;n.vsub(i,lo),t.getSideNormals(p,a);let d=e.radius,v=!1,m=fy,g=my,_=gy,y=null,S=0,x=0,M=0,E=null;for(let O=0,z=p.length;O!==z&&v===!1;O++){let k=cy;k.copy(p[O]);let Y=k.length();k.normalize();let re=lo.dot(k);if(re<Y+d&&re>0){let he=hy,q=uy;he.copy(p[(O+1)%3]),q.copy(p[(O+2)%3]);let $=he.length(),ae=q.length();he.normalize(),q.normalize();let oe=lo.dot(he),me=lo.dot(q);if(oe<$&&oe>-$&&me<ae&&me>-ae){let ue=Math.abs(re-Y-d);if((E===null||ue<E)&&(E=ue,x=oe,M=me,y=Y,m.copy(k),g.copy(he),_.copy(q),S++,u))return!0}}}if(S){v=!0;let O=this.createContactEquation(o,l,e,t,c,h);m.scale(-d,O.ri),O.ni.copy(m),O.ni.negate(O.ni),m.scale(y,m),g.scale(x,g),m.vadd(g,m),_.scale(M,_),m.vadd(_,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(o.position,O.ri),O.rj.vadd(i,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let C=f.get(),N=py;for(let O=0;O!==2&&!v;O++)for(let z=0;z!==2&&!v;z++)for(let k=0;k!==2&&!v;k++)if(C.set(0,0,0),O?C.vadd(p[0],C):C.vsub(p[0],C),z?C.vadd(p[1],C):C.vsub(p[1],C),k?C.vadd(p[2],C):C.vsub(p[2],C),i.vadd(C,N),N.vsub(n,N),N.lengthSquared()<d*d){if(u)return!0;v=!0;let Y=this.createContactEquation(o,l,e,t,c,h);Y.ri.copy(N),Y.ri.normalize(),Y.ni.copy(Y.ri),Y.ri.scale(d,Y.ri),Y.rj.copy(C),Y.ri.vadd(n,Y.ri),Y.ri.vsub(o.position,Y.ri),Y.rj.vadd(i,Y.rj),Y.rj.vsub(l.position,Y.rj),this.result.push(Y),this.createFrictionEquationsFromContact(Y,this.frictionResult)}f.release(C),C=null;let R=f.get(),j=f.get(),B=f.get(),F=f.get(),U=f.get(),V=p.length;for(let O=0;O!==V&&!v;O++)for(let z=0;z!==V&&!v;z++)if(O%3!==z%3){p[z].cross(p[O],R),R.normalize(),p[O].vadd(p[z],j),B.copy(n),B.vsub(j,B),B.vsub(i,B);let k=B.dot(R);R.scale(k,F);let Y=0;for(;Y===O%3||Y===z%3;)Y++;U.copy(n),U.vsub(F,U),U.vsub(j,U),U.vsub(i,U);let re=Math.abs(k),he=U.length();if(re<p[Y].length()&&he<d){if(u)return!0;v=!0;let q=this.createContactEquation(o,l,e,t,c,h);j.vadd(F,q.rj),q.rj.copy(q.rj),U.negate(q.ni),q.ni.normalize(),q.ri.copy(q.rj),q.ri.vadd(i,q.ri),q.ri.vsub(n,q.ri),q.ri.normalize(),q.ri.scale(d,q.ri),q.ri.vadd(n,q.ri),q.ri.vsub(o.position,q.ri),q.rj.vadd(i,q.rj),q.rj.vsub(l.position,q.rj),this.result.push(q),this.createFrictionEquationsFromContact(q,this.frictionResult)}}f.release(R,j,B,F,U)}planeBox(e,t,n,i,r,a,o,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,i,r,a,o,l,e,t,u)}convexConvex(e,t,n,i,r,a,o,l,c,h,u,f,p){let d=Iy;if(!(n.distanceTo(i)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,r,i,a,d,f,p)){let v=[],m=Ly;e.clipAgainstHull(n,r,t,i,a,d,-100,100,v);let g=0;for(let _=0;_!==v.length;_++){if(u)return!0;let y=this.createContactEquation(o,l,e,t,c,h),S=y.ri,x=y.rj;d.negate(y.ni),v[_].normal.negate(m),m.scale(v[_].depth,m),v[_].point.vadd(m,S),x.copy(v[_].point),S.vsub(n,S),x.vsub(i,x),S.vadd(n,S),S.vsub(o.position,S),x.vadd(i,x),x.vsub(l.position,x),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(e,t,n,i,r,a,o,l,c,h,u){let f=this.v3pool;n.vsub(i,vy);let p=t.faceNormals,d=t.faces,v=t.vertices,m=e.radius,g=!1;for(let _=0;_!==v.length;_++){let y=v[_],S=Sy;a.vmult(y,S),i.vadd(S,S);let x=xy;if(S.vsub(n,x),x.lengthSquared()<m*m){if(u)return!0;g=!0;let M=this.createContactEquation(o,l,e,t,c,h);M.ri.copy(x),M.ri.normalize(),M.ni.copy(M.ri),M.ri.scale(m,M.ri),S.vsub(i,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(o.position,M.ri),M.rj.vadd(i,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult);return}}for(let _=0,y=d.length;_!==y&&g===!1;_++){let S=p[_],x=d[_],M=My;a.vmult(S,M);let E=by;a.vmult(v[x[0]],E),E.vadd(i,E);let C=wy;M.scale(-m,C),n.vadd(C,C);let N=Ty;C.vsub(E,N);let R=N.dot(M),j=Ey;if(n.vsub(E,j),R<0&&j.dot(M)>0){let B=[];for(let F=0,U=x.length;F!==U;F++){let V=f.get();a.vmult(v[x[F]],V),i.vadd(V,V),B.push(V)}if(ly(B,M,n)){if(u)return!0;g=!0;let F=this.createContactEquation(o,l,e,t,c,h);M.scale(-m,F.ri),M.negate(F.ni);let U=f.get();M.scale(-R,U);let V=f.get();M.scale(-m,V),n.vsub(i,F.rj),F.rj.vadd(V,F.rj),F.rj.vadd(U,F.rj),F.rj.vadd(i,F.rj),F.rj.vsub(l.position,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(o.position,F.ri),f.release(U),f.release(V),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let O=0,z=B.length;O!==z;O++)f.release(B[O]);return}else for(let F=0;F!==x.length;F++){let U=f.get(),V=f.get();a.vmult(v[x[(F+1)%x.length]],U),a.vmult(v[x[(F+2)%x.length]],V),i.vadd(U,U),i.vadd(V,V);let O=_y;V.vsub(U,O);let z=yy;O.unit(z);let k=f.get(),Y=f.get();n.vsub(U,Y);let re=Y.dot(z);z.scale(re,k),k.vadd(U,k);let he=f.get();if(k.vsub(n,he),re>0&&re*re<O.lengthSquared()&&he.lengthSquared()<m*m){if(u)return!0;let q=this.createContactEquation(o,l,e,t,c,h);k.vsub(i,q.rj),k.vsub(n,q.ni),q.ni.normalize(),q.ni.scale(m,q.ri),q.rj.vadd(i,q.rj),q.rj.vsub(l.position,q.rj),q.ri.vadd(n,q.ri),q.ri.vsub(o.position,q.ri),this.result.push(q),this.createFrictionEquationsFromContact(q,this.frictionResult);for(let $=0,ae=B.length;$!==ae;$++)f.release(B[$]);f.release(U),f.release(V),f.release(k),f.release(he),f.release(Y);return}f.release(U),f.release(V),f.release(k),f.release(he),f.release(Y)}for(let F=0,U=B.length;F!==U;F++)f.release(B[F])}}}planeConvex(e,t,n,i,r,a,o,l,c,h,u){let f=Ay,p=Cy;p.set(0,0,1),r.vmult(p,p);let d=0,v=Ry;for(let m=0;m!==t.vertices.length;m++)if(f.copy(t.vertices[m]),a.vmult(f,f),i.vadd(f,f),f.vsub(n,v),p.dot(v)<=0){if(u)return!0;let _=this.createContactEquation(o,l,e,t,c,h),y=Py;p.scale(p.dot(v),y),f.vsub(y,y),y.vsub(n,_.ri),_.ni.copy(p),f.vsub(i,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(o.position,_.ri),_.rj.vadd(i,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),d++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&d&&this.createFrictionFromAverage(d)}boxConvex(e,t,n,i,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,i,r,a,o,l,e,t,u)}sphereHeightfield(e,t,n,i,r,a,o,l,c,h,u){let f=t.data,p=e.radius,d=t.elementSize,v=Wy,m=Hy;rt.pointToLocalFrame(i,a,n,m);let g=Math.floor((m.x-p)/d)-1,_=Math.ceil((m.x+p)/d)+1,y=Math.floor((m.y-p)/d)-1,S=Math.ceil((m.y+p)/d)+1;if(_<0||S<0||g>f.length||y>f[0].length)return;g<0&&(g=0),_<0&&(_=0),y<0&&(y=0),S<0&&(S=0),g>=f.length&&(g=f.length-1),_>=f.length&&(_=f.length-1),S>=f[0].length&&(S=f[0].length-1),y>=f[0].length&&(y=f[0].length-1);let x=[];t.getRectMinMax(g,y,_,S,x);let M=x[0],E=x[1];if(m.z-p>E||m.z+p<M)return;let C=this.result;for(let N=g;N<_;N++)for(let R=y;R<S;R++){let j=C.length,B=!1;if(t.getConvexTrianglePillar(N,R,!1),rt.pointToWorldFrame(i,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,a,o,l,e,t,u)),u&&B||(t.getConvexTrianglePillar(N,R,!0),rt.pointToWorldFrame(i,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,a,o,l,e,t,u)),u&&B))return!0;if(C.length-j>2)return}}boxHeightfield(e,t,n,i,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,i,r,a,o,l,e,t,u)}convexHeightfield(e,t,n,i,r,a,o,l,c,h,u){let f=t.data,p=t.elementSize,d=e.boundingSphereRadius,v=ky,m=Gy,g=Vy;rt.pointToLocalFrame(i,a,n,g);let _=Math.floor((g.x-d)/p)-1,y=Math.ceil((g.x+d)/p)+1,S=Math.floor((g.y-d)/p)-1,x=Math.ceil((g.y+d)/p)+1;if(y<0||x<0||_>f.length||S>f[0].length)return;_<0&&(_=0),y<0&&(y=0),S<0&&(S=0),x<0&&(x=0),_>=f.length&&(_=f.length-1),y>=f.length&&(y=f.length-1),x>=f[0].length&&(x=f[0].length-1),S>=f[0].length&&(S=f[0].length-1);let M=[];t.getRectMinMax(_,S,y,x,M);let E=M[0],C=M[1];if(!(g.z-d>C||g.z+d<E))for(let N=_;N<y;N++)for(let R=S;R<x;R++){let j=!1;if(t.getConvexTrianglePillar(N,R,!1),rt.pointToWorldFrame(i,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(j=this.convexConvex(e,t.pillarConvex,n,v,r,a,o,l,null,null,u,m,null)),u&&j||(t.getConvexTrianglePillar(N,R,!0),rt.pointToWorldFrame(i,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(j=this.convexConvex(e,t.pillarConvex,n,v,r,a,o,l,null,null,u,m,null)),u&&j))return!0}}sphereParticle(e,t,n,i,r,a,o,l,c,h,u){let f=By;if(f.set(0,0,1),i.vsub(n,f),f.lengthSquared()<=e.radius*e.radius){if(u)return!0;let d=this.createContactEquation(l,o,t,e,c,h);f.normalize(),d.rj.copy(f),d.rj.scale(e.radius,d.rj),d.ni.copy(f),d.ni.negate(d.ni),d.ri.set(0,0,0),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}planeParticle(e,t,n,i,r,a,o,l,c,h,u){let f=Ny;f.set(0,0,1),o.quaternion.vmult(f,f);let p=Dy;if(i.vsub(o.position,p),f.dot(p)<=0){if(u)return!0;let v=this.createContactEquation(l,o,t,e,c,h);v.ni.copy(f),v.ni.negate(v.ni),v.ri.set(0,0,0);let m=Fy;f.scale(f.dot(i),m),i.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,i,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,i,r,a,o,l,e,t,u)}convexParticle(e,t,n,i,r,a,o,l,c,h,u){let f=-1,p=Oy,d=zy,v=null,m=Uy;if(m.copy(i),m.vsub(n,m),r.conjugate(lf),lf.vmult(m,m),e.pointIsInside(m)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,r),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(r);for(let g=0,_=e.faces.length;g!==_;g++){let y=[e.worldVertices[e.faces[g][0]]],S=e.worldFaceNormals[g];i.vsub(y[0],cf);let x=-S.dot(cf);if(v===null||Math.abs(x)<Math.abs(v)){if(u)return!0;v=x,f=g,p.copy(S)}}if(f!==-1){let g=this.createContactEquation(l,o,t,e,c,h);p.scale(v,d),d.vadd(i,d),d.vsub(n,d),g.rj.copy(d),p.negate(g.ni),g.ri.set(0,0,0);let _=g.ri,y=g.rj;_.vadd(i,_),_.vsub(l.position,_),y.vadd(n,y),y.vsub(o.position,y),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,i,r,a,o,l,c,h,u){return this.convexHeightfield(t,e,i,n,a,r,l,o,c,h,u)}particleCylinder(e,t,n,i,r,a,o,l,c,h,u){return this.convexParticle(t,e,i,n,a,r,l,o,c,h,u)}sphereTrimesh(e,t,n,i,r,a,o,l,c,h,u){let f=Y_,p=$_,d=Z_,v=J_,m=K_,g=Q_,_=iy,y=X_,S=q_,x=sy;rt.pointToLocalFrame(i,a,n,m);let M=e.radius;_.lowerBound.set(m.x-M,m.y-M,m.z-M),_.upperBound.set(m.x+M,m.y+M,m.z+M),t.getTrianglesInAABB(_,x);let E=j_,C=e.radius*e.radius;for(let F=0;F<x.length;F++)for(let U=0;U<3;U++)if(t.getVertex(t.indices[x[F]*3+U],E),E.vsub(m,S),S.lengthSquared()<=C){if(y.copy(E),rt.pointToWorldFrame(i,a,y,E),E.vsub(n,S),u)return!0;let V=this.createContactEquation(o,l,e,t,c,h);V.ni.copy(S),V.ni.normalize(),V.ri.copy(V.ni),V.ri.scale(e.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(o.position,V.ri),V.rj.copy(E),V.rj.vsub(l.position,V.rj),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}for(let F=0;F<x.length;F++)for(let U=0;U<3;U++){t.getVertex(t.indices[x[F]*3+U],f),t.getVertex(t.indices[x[F]*3+(U+1)%3],p),p.vsub(f,d),m.vsub(p,g);let V=g.dot(d);m.vsub(f,g);let O=g.dot(d);if(O>0&&V<0&&(m.vsub(f,g),v.copy(d),v.normalize(),O=g.dot(v),v.scale(O,g),g.vadd(f,g),g.distanceTo(m)<e.radius)){if(u)return!0;let k=this.createContactEquation(o,l,e,t,c,h);g.vsub(m,k.ni),k.ni.normalize(),k.ni.scale(e.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(o.position,k.ri),rt.pointToWorldFrame(i,a,g,g),g.vsub(l.position,k.rj),rt.vectorToWorldFrame(a,k.ni,k.ni),rt.vectorToWorldFrame(a,k.ri,k.ri),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}}let N=ey,R=ty,j=ny,B=W_;for(let F=0,U=x.length;F!==U;F++){t.getTriangleVertices(x[F],N,R,j),t.getNormal(x[F],B),m.vsub(N,g);let V=g.dot(B);if(B.scale(V,g),m.vsub(g,g),V=g.distanceTo(m),jt.pointInTriangle(g,N,R,j)&&V<e.radius){if(u)return!0;let O=this.createContactEquation(o,l,e,t,c,h);g.vsub(m,O.ni),O.ni.normalize(),O.ni.scale(e.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(o.position,O.ri),rt.pointToWorldFrame(i,a,g,g),g.vsub(l.position,O.rj),rt.vectorToWorldFrame(a,O.ni,O.ni),rt.vectorToWorldFrame(a,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}x.length=0}planeTrimesh(e,t,n,i,r,a,o,l,c,h,u){let f=new w,p=k_;p.set(0,0,1),r.vmult(p,p);for(let d=0;d<t.vertices.length/3;d++){t.getVertex(d,f);let v=new w;v.copy(f),rt.pointToWorldFrame(i,a,v,f);let m=G_;if(f.vsub(n,m),p.dot(m)<=0){if(u)return!0;let _=this.createContactEquation(o,l,e,t,c,h);_.ni.copy(p);let y=H_;p.scale(m.dot(p),y),f.vsub(y,y),_.ri.copy(y),_.ri.vsub(o.position,_.ri),_.rj.copy(f),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},rs=new w,Ps=new w,Is=new w,U_=new w,O_=new w,z_=new Kt,V_=new Kt,k_=new w,G_=new w,H_=new w,W_=new w,q_=new w;new w;var j_=new w,X_=new w,Y_=new w,$_=new w,Z_=new w,J_=new w,K_=new w,Q_=new w,ey=new w,ty=new w,ny=new w,iy=new Qt,sy=[],oo=new w,of=new w,ry=new w,ay=new w,oy=new w;function ly(s,e,t){let n=null,i=s.length;for(let r=0;r!==i;r++){let a=s[r],o=ry;s[(r+1)%i].vsub(a,o);let l=ay;o.cross(e,l);let c=oy;t.vsub(a,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var lo=new w,cy=new w,hy=new w,uy=new w,dy=[new w,new w,new w,new w,new w,new w],py=new w,fy=new w,my=new w,gy=new w,vy=new w,_y=new w,yy=new w,xy=new w,Sy=new w,My=new w,by=new w,wy=new w,Ty=new w,Ey=new w;new w;new w;var Ay=new w,Cy=new w,Ry=new w,Py=new w,Iy=new w,Ly=new w,Ny=new w,Dy=new w,Fy=new w,By=new w,lf=new Kt,Uy=new w;new w;var Oy=new w,cf=new w,zy=new w,Vy=new w,ky=new w,Gy=[0],Hy=new w,Wy=new w,So=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let a=i.length-1;a>=r;a--)i[a+1]=i[a];i[r]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,i=this.previous,r=n.length,a=i.length,o=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>i[o];)o++;c=h===i[o],c||hf(e,h)}o=0;for(let l=0;l<a;l++){let c=!1,h=i[l];for(;h>n[o];)o++;c=n[o]===h,c||hf(t,h)}}};function hf(s,e){s.push((e&4294901760)>>16,e&65535)}var ch=(s,e)=>s<e?`${s}-${e}`:`${e}-${s}`,vh=class{constructor(){this.data={keys:[]}}get(e,t){let n=ch(e,t);return this.data[n]}set(e,t,n){let i=ch(e,t);this.get(e,t)||this.data.keys.push(i),this.data[i]=n}delete(e,t){let n=ch(e,t),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},Mo=class extends ho{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new w,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new w,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new uh,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new ph,this.constraints=[],this.narrowphase=new gh(this),this.collisionMatrix=new co,this.collisionMatrixPrevious=new co,this.bodyOverlapKeeper=new So,this.shapeOverlapKeeper=new So,this.contactmaterials=[],this.contactMaterialTable=new vh,this.defaultMaterial=new ls("default"),this.defaultContactMaterial=new os(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof mi?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,i){return n===void 0&&(n={}),n.mode=jt.ALL,n.from=e,n.to=t,n.callback=i,hh.intersectWorld(this,n)}raycastAny(e,t,n,i){return n===void 0&&(n={}),n.mode=jt.ANY,n.from=e,n.to=t,n.result=i,hh.intersectWorld(this,n)}raycastClosest(e,t,n,i){return n===void 0&&(n={}),n.mode=jt.CLOSEST,n.from=e,n.to=t,n.result=i,hh.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof He&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,i=n.indexOf(e);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let i=t[n].shapes;for(let r=0;r<i.length;r++){let a=i[r];if(a.id===e)return a}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Nt.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let i=n-this.lastCallTime;this.step(e,i,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let i=Nt.now(),r=0;for(;this.accumulator>=e&&r<n&&(this.internalStep(e),this.accumulator-=e,r++,!(Nt.now()-i>e*1e3)););this.accumulator=this.accumulator%e;let a=this.accumulator/e;for(let o=0;o!==this.bodies.length;o++){let l=this.bodies[o];l.previousPosition.lerp(l.position,a,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,a,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=$y,i=Zy,r=this.bodies.length,a=this.bodies,o=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=He.DYNAMIC,f=-1/0,p=this.constraints,d=Yy;l.length();let v=l.x,m=l.y,g=l.z,_=0;for(c&&(f=Nt.now()),_=0;_!==r;_++){let F=a[_];if(F.type===u){let U=F.force,V=F.mass;U.x+=V*v,U.y+=V*m,U.z+=V*g}}for(let F=0,U=this.subsystems.length;F!==U;F++)this.subsystems[F].update();c&&(f=Nt.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Nt.now()-f);let y=p.length;for(_=0;_!==y;_++){let F=p[_];if(!F.collideConnected)for(let U=n.length-1;U>=0;U-=1)(F.bodyA===n[U]&&F.bodyB===i[U]||F.bodyB===n[U]&&F.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(f=Nt.now());let S=Xy,x=t.length;for(_=0;_!==x;_++)S.push(t[_]);t.length=0;let M=this.frictionEquations.length;for(_=0;_!==M;_++)d.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,t,S,this.frictionEquations,d),c&&(h.narrowphase=Nt.now()-f),c&&(f=Nt.now()),_=0;_<this.frictionEquations.length;_++)o.addEquation(this.frictionEquations[_]);let E=t.length;for(let F=0;F!==E;F++){let U=t[F],V=U.bi,O=U.bj,z=U.si,k=U.sj,Y;if(V.material&&O.material?Y=this.getContactMaterial(V.material,O.material)||this.defaultContactMaterial:Y=this.defaultContactMaterial,Y.friction,V.material&&O.material&&(V.material.friction>=0&&O.material.friction>=0&&V.material.friction*O.material.friction,V.material.restitution>=0&&O.material.restitution>=0&&(U.restitution=V.material.restitution*O.material.restitution)),o.addEquation(U),V.allowSleep&&V.type===He.DYNAMIC&&V.sleepState===He.SLEEPING&&O.sleepState===He.AWAKE&&O.type!==He.STATIC){let re=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),he=O.sleepSpeedLimit**2;re>=he*2&&(V.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===He.DYNAMIC&&O.sleepState===He.SLEEPING&&V.sleepState===He.AWAKE&&V.type!==He.STATIC){let re=V.velocity.lengthSquared()+V.angularVelocity.lengthSquared(),he=V.sleepSpeedLimit**2;re>=he*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(V,O,!0),this.collisionMatrixPrevious.get(V,O)||(Vr.body=O,Vr.contact=U,V.dispatchEvent(Vr),Vr.body=V,O.dispatchEvent(Vr)),this.bodyOverlapKeeper.set(V.id,O.id),this.shapeOverlapKeeper.set(z.id,k.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Nt.now()-f,f=Nt.now()),_=0;_!==r;_++){let F=a[_];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(y=p.length,_=0;_!==y;_++){let F=p[_];F.update();for(let U=0,V=F.equations.length;U!==V;U++){let O=F.equations[U];o.addEquation(O)}}o.solve(e,this),c&&(h.solve=Nt.now()-f),o.removeAllEquations();let C=Math.pow;for(_=0;_!==r;_++){let F=a[_];if(F.type&u){let U=C(1-F.linearDamping,e),V=F.velocity;V.scale(U,V);let O=F.angularVelocity;if(O){let z=C(1-F.angularDamping,e);O.scale(z,O)}}}this.dispatchEvent(jy),c&&(f=Nt.now());let R=this.stepnumber%(this.quatNormalizeSkip+1)===0,j=this.quatNormalizeFast;for(_=0;_!==r;_++)a[_].integrate(e,R,j);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Nt.now()-f),this.stepnumber+=1,this.dispatchEvent(qy);let B=!0;if(this.allowSleep)for(B=!1,_=0;_!==r;_++){let F=a[_];F.sleepTick(this.time),F.sleepState!==He.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(ui,di),e){for(let r=0,a=ui.length;r<a;r+=2)kr.bodyA=this.getBodyById(ui[r]),kr.bodyB=this.getBodyById(ui[r+1]),this.dispatchEvent(kr);kr.bodyA=kr.bodyB=null}if(t){for(let r=0,a=di.length;r<a;r+=2)Gr.bodyA=this.getBodyById(di[r]),Gr.bodyB=this.getBodyById(di[r+1]),this.dispatchEvent(Gr);Gr.bodyA=Gr.bodyB=null}ui.length=di.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(ui,di),n){for(let r=0,a=ui.length;r<a;r+=2){let o=this.getShapeById(ui[r]),l=this.getShapeById(ui[r+1]);pi.shapeA=o,pi.shapeB=l,o&&(pi.bodyA=o.body),l&&(pi.bodyB=l.body),this.dispatchEvent(pi)}pi.bodyA=pi.bodyB=pi.shapeA=pi.shapeB=null}if(i){for(let r=0,a=di.length;r<a;r+=2){let o=this.getShapeById(di[r]),l=this.getShapeById(di[r+1]);fi.shapeA=o,fi.shapeB=l,o&&(fi.bodyA=o.body),l&&(fi.bodyB=l.body),this.dispatchEvent(fi)}fi.bodyA=fi.bodyB=fi.shapeA=fi.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let i=e[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Qt;var hh=new jt,Nt=globalThis.performance||{};if(!Nt.now){let s=Date.now();Nt.timing&&Nt.timing.navigationStart&&(s=Nt.timing.navigationStart),Nt.now=()=>Date.now()-s}new w;var qy={type:"postStep"},jy={type:"preStep"},Vr={type:He.COLLIDE_EVENT_NAME,body:null,contact:null},Xy=[],Yy=[],$y=[],Zy=[],ui=[],di=[],kr={type:"beginContact",bodyA:null,bodyB:null},Gr={type:"endContact",bodyA:null,bodyB:null},pi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},fi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var gi=Ue.CASE,Mt=new Mo({gravity:new w(0,Ue.PHYS.gravity,0)});Mt.broadphase=new fo(Mt);Mt.allowSleep=!0;var Ky=.001,Sh=new WeakMap;function Qy(s){if(!Sh.has(s)){let e=null;if(s.halfExtents)e=[s.halfExtents.x,s.halfExtents.y,s.halfExtents.z];else if(s.vertices){let t=0,n=0,i=0;for(let r of s.vertices)t=Math.max(t,Math.abs(r.x)),n=Math.max(n,Math.abs(r.y)),i=Math.max(i,Math.abs(r.z));e=[t,n,i]}else s.radius!=null&&(e=[s.radius,s.radius,s.radius]);Sh.set(s,e)}return Sh.get(s)}function _f(s,e){if(s.shapes.length!==1)return!1;let t=Qy(s.shapes[0]);if(!t)return!1;let n=e.position.x-s.position.x,i=e.position.y-s.position.y,r=e.position.z-s.position.z,a=s.quaternion,o=-a.x,l=-a.y,c=-a.z,h=2*(l*r-c*i),u=2*(c*n-o*r),f=2*(o*i-l*n),p=Math.max(0,Math.abs(n+a.w*h+(l*f-c*u))-t[0]),d=Math.max(0,Math.abs(i+a.w*u+(c*h-o*f))-t[1]),v=Math.max(0,Math.abs(r+a.w*f+(o*u-l*h))-t[2]),m=e.boundingRadius+Ky;return p*p+d*d+v*v>m*m}var ex=Mt.broadphase.needBroadphaseCollision;Mt.broadphase.needBroadphaseCollision=function(s,e){return ex.call(this,s,e)&&!_f(s,e)&&!_f(e,s)};Mt.solver.iterations=Ue.PHYS.solverIterations;Mt.defaultContactMaterial.friction=Ue.PHYS.friction;Mt.defaultContactMaterial.restitution=Ue.PHYS.restitution;var To=new ls("item"),Mf=new ls("case");Mt.addContactMaterial(new os(To,To,{friction:.5,restitution:.02}));Mt.addContactMaterial(new os(To,Mf,{friction:.6,restitution:0}));if(He.SLEEPING!==2)throw new Error("cannon-es Body.SLEEPING \u4E0D\u662F 2\uFF1Arender.js \u7684 BODY_SLEEPING \u8981\u8DDF\u7740\u6539");function qr(s,e,t,n,i,r){let a=new He({mass:0,material:Mf,shape:new Ns(new w(s,e,t))});return a.position.set(n,i,r),Mt.addBody(a),a.updateAABB(),a}function tx(){let{w:s,d:e,wall:t}=gi,n=.08;qr(s/2+t,n,e/2+t,0,-n,0);let i=3;qr(t/2,i/2,e/2+t,-(s/2+t/2),i/2-.01,0),qr(t/2,i/2,e/2+t,s/2+t/2,i/2-.01,0),qr(s/2+t,i/2,t/2,0,i/2-.01,-(e/2+t/2)),qr(s/2+t,i/2,t/2,0,i/2-.01,e/2+t/2)}tx();function bf(s){let e=Et[s],t,n,i;if(e.shape==="box"){let[a,o,l]=e.size;t=new Ns(new w(a/2,o/2,l/2)),n={x:a/2,y:o/2,z:l/2},i=a*o*l}else if(e.shape==="sphere"){let a=e.size[0];t=new Wr(a),n={x:a,y:a,z:a},i=4/3*Math.PI*a**3}else{let[a,o]=e.size;t=new xo(a,a,o,10),n={x:a,y:o/2,z:a},i=Math.PI*a*a*o}return{body:new He({mass:i,material:To,shape:t,linearDamping:Ue.ITEM.linearDamping,angularDamping:Ue.ITEM.angularDamping,allowSleep:!0,sleepSpeedLimit:Ue.ITEM.sleepSpeedLimit,sleepTimeLimit:Ue.ITEM.sleepTimeLimit}),half:n}}var wh=0;function wf(){Mt.broadphase.dirty=!0,Mt.step(Ue.PHYS.step)}function Tf(){wf(),wh++}function Th(){wf()}function Ef(){return wh}function Af(){wh=0}function Cf(){Mt.time=0,Mt.stepnumber=0}function Rf(s){Mt.addBody(s)}function Yr(s){Mt.removeBody(s)}function Pf(){return Mt.bodies.length}function Eo(s){return s.sleepState===He.SLEEPING}var nx=new jt,Mh=new Qt,bh=[],Ds=.01;function If(s,e,t,n){let i=nx;i.mode=t.mode,i.result=n||t.result||new mi,i.skipBackfaces=!!t.skipBackfaces,i.collisionFilterMask=-1,i.collisionFilterGroup=-1,i.checkCollisionResponse=!0,i.from.copy(s),i.to.copy(e),i.callback=t.callback||(()=>{}),i.hasHit=!1,i.result.reset(),i.updateDirection(),i.getAABB(Mh);let r=Mh.lowerBound,a=Mh.upperBound;bh.length=0;for(let o of Mt.bodies){o.aabbNeedsUpdate&&o.updateAABB();let l=o.aabb;l.lowerBound.x<=a.x+Ds&&l.upperBound.x>=r.x-Ds&&l.lowerBound.y<=a.y+Ds&&l.upperBound.y>=r.y-Ds&&l.lowerBound.z<=a.z+Ds&&l.upperBound.z>=r.z-Ds&&bh.push(o)}return i.intersectBodies(bh),i.hasHit}var bo=new w,yf=new w,jr=new mi,ix=4,Xr=[[0,0],[-.35,0],[.35,0],[0,-.35],[0,.35]];function Eh(s){let e=Xr.map(()=>null);if(s.state!=="inCase")return e;let t=s.body;t.updateAABB();let n=t.aabb.lowerBound,i=t.aabb.upperBound,r=(n.x+i.x)/2,a=(n.z+i.z)/2,o=(i.x-n.x)/2,l=(i.z-n.z)/2;return Xr.forEach(([c,h],u)=>{bo.set(r+c*o,ix,a+h*l),yf.set(bo.x,t.position.y,bo.z),If(bo,yf,{mode:jt.CLOSEST,skipBackfaces:!1},jr),e[u]=jr.hasHit&&jr.body!==t?{item:jr.body.userData,y:jr.hitPointWorld.y}:null}),e}var xf=new w,Sf=new w,wo=.02;function sx(s){let e=[];for(let t of s.shapes)if(t.halfExtents){let n=t.halfExtents;for(let i of[-1,1])for(let r of[-1,1])for(let a of[-1,1])e.push([i*n.x,r*n.y,a*n.z])}else if(t.radius)e.push([0,-t.radius,0]);else if(t.height)for(let[n,i]of[[1,0],[-1,0],[0,1],[0,-1]])e.push([n*t.radiusBottom,-t.height/2,i*t.radiusBottom]);return e.map(([t,n,i])=>s.pointToWorldFrame(new w(t,n,i))).map(t=>[t.x,t.y,t.z]).sort((t,n)=>t[1]-n[1]).slice(0,4)}function Lf(s){s.updateAABB();let e=s.aabb.lowerBound,t=s.aabb.upperBound,n=(e.x+t.x)/2,i=(e.z+t.z)/2,r=(t.x-e.x)/2,a=(t.z-e.z)/2,o=1/0,l=Xr.map(([h,u])=>[n+h*r,e.y-.001,i+u*a]);for(let h of sx(s))l.push([h[0],h[1]-.001,h[2]]);for(let[h,u,f]of l){let p=Mt.bodies.some(v=>{if(v===s||v.collisionFilterGroup===0)return!1;v.aabbNeedsUpdate&&v.updateAABB();let m=v.aabb;return m.lowerBound.x<=h&&m.upperBound.x>=h&&m.lowerBound.y<=u&&m.upperBound.y>=u&&m.lowerBound.z<=f&&m.upperBound.z>=f}),d;if(p)d=0;else{let v=-1/0;xf.set(h,u,f),Sf.set(h,-.5,f),If(xf,Sf,{mode:jt.ALL,skipBackfaces:!1,callback:m=>{m.body!==s&&m.hitPointWorld.y>v&&(v=m.hitPointWorld.y)}}),d=v===-1/0?0:e.y-v}d<o&&(o=d)}let c=e.x<=-gi.w/2+wo||t.x>=gi.w/2-wo||e.z<=-gi.d/2+wo||t.z>=gi.d/2-wo;return{gap:+o.toFixed(3),wall:c}}var qn=new He({mass:0,type:He.STATIC,shape:new Wr(.05),collisionFilterGroup:0,collisionFilterMask:0});Mt.addBody(qn);var It={active:!1,item:null,constraint:null,planeY:0};function Nf(s,e){let t=s.body;t.wakeUp(),t.allowSleep=!1;let n=t.pointToLocalFrame(new w(e.x,e.y,e.z));return qn.position.set(e.x,e.y,e.z),It.constraint=new _o(t,n,qn,new w(0,0,0),t.mass*Ue.DRAG_FORCE),Mt.addConstraint(It.constraint),It.planeY=kn(e.y+Ue.DRAG_LIFT,.45,Ue.DRAG_MAX_Y),It.active=!0,It.item=s,It.planeY}function Ah(s,e){if(!It.active)return null;let t=It.item,n=Math.min(t.half.x,t.half.z)*.6;return qn.position.set(kn(s,-gi.w/2+n,gi.w/2-n),It.planeY,kn(e,-gi.d/2+n,gi.d/2-n)),[qn.position.x,qn.position.y,qn.position.z].map(i=>+i.toFixed(3))}function Df(){if(!It.active)return!1;Mt.removeConstraint(It.constraint);let s=It.item.body;return s.allowSleep=!0,s.velocity.scale(.3,s.velocity),It.active=!1,It.item=null,It.constraint=null,!0}function Ff(){return It.active}function Fs(){return It.item}function Bf(){return It.active?{itemId:It.item.id,planeY:+It.planeY.toFixed(3),target:[qn.position.x,qn.position.y,qn.position.z].map(s=>+s.toFixed(3))}:null}var ym=0,ru=1,xm=2;var Da=1,Sm=2,mr=3,gr=0,$t=1,ei=2,gs=0,Fa=1,au=2,ou=3,lu=4,Mm=5;var vr=100,bm=101,wm=102,Tm=103,Em=104,Am=200,Cm=201,Rm=202,Pm=203,Im=204,Lm=205,Nm=206,Dm=207,Fm=208,Bm=209,Um=210,Om=211,zm=212,Vm=213,km=214,cu=0,hu=1,uu=2,kl=3,du=4,pu=5,fu=6,mu=7,Gm=0,Hm=1,Wm=2,ti=0,gu=1,vu=2,_u=3,yu=4,xu=5,Su=6,Mu=7;var Ba=301,_r=302,Gl=303,Hl=304,qm=1e3,Wl=1001,jm=1002,Zi=1003,Xm=1004;var Ua=1005;var En=1006,ql=1007;var Ji=1008;var Bn=1009,Ym=1010,$m=1011,Oa=1012,bu=1013,Ki=1014,Ei=1015,ni=1016,wu=1017,Tu=1018,vs=1020,Zm=35902,Jm=35899,Km=1021,Qm=1022,Ai=1023,yr=1026,Qi=1027,eg=1028,Eu=1029,_s=1030,Au=1031;var Cu=1033,jl=33776,Xl=33777,Yl=33778,$l=33779,Ru=35840,Pu=35841,Iu=35842,Lu=35843,Nu=36196,Du=37492,Fu=37496,Bu=37488,Uu=37489,Zl=37490,Ou=37491,zu=37808,Vu=37809,ku=37810,Gu=37811,Hu=37812,Wu=37813,qu=37814,ju=37815,Xu=37816,Yu=37817,$u=37818,Zu=37819,Ju=37820,Ku=37821,Qu=36492,ed=36494,td=36495,nd=36283,id=36284,Jl=36285,sd=36286;var rd=0,tg=1,ys="",xs="srgb",Kl="srgb-linear",ad="linear",ht="srgb";var ng=512,ig=513,sg=514,od=515,rg=516,ag=517,ld=518,cd=519;var Ql=35048;var hd="300 es",ud=2e3;function ax(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function ox(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ca(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function og(){let s=ca("canvas");return s.style.display="block",s}var Uf={},er=null;function ha(...s){let e="THREE."+s.shift();er?er("log",e,...s):console.log(e,...s)}function lg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Le(...s){let e="THREE."+(s=lg(s)).shift();if(er)er("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function De(...s){let e="THREE."+(s=lg(s)).shift();if(er)er("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function ra(...s){let e=s.join(" ");e in Uf||(Uf[e]=!0,Le(...s))}function cg(s,e,t){return new Promise(function(n,i){setTimeout(function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var hg={[cu]:0,[uu]:6,[du]:4,[kl]:5,[hu]:1,[fu]:2,[mu]:7,[pu]:3},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Of=1234567,Ks=Math.PI/180,tr=180/Math.PI;function Ci(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Xt[255&s]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[255&e]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[63&t|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[255&n]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function dd(s,e){return(s%e+e)%e}function lx(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function cx(s,e,t){return s!==e?(t-s)/(e-s):0}function aa(s,e,t){return(1-t)*s+t*e}function hx(s,e,t,n){return aa(s,e,1-Math.exp(-t*n))}function ux(s,e=1){return e-Math.abs(dd(s,2*e)-e)}function dx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)}function px(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)}function fx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function mx(s,e){return s+Math.random()*(e-s)}function gx(s){return s*(.5-Math.random())}function vx(s){s!==void 0&&(Of=s);let e=Of+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function _x(s){return s*Ks}function yx(s){return s*tr}function xx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function Sx(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function pd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Mx(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),d=a((n-e)/2);switch(i){case"XYX":s.set(o*h,l*u,l*f,o*c);break;case"YZY":s.set(l*f,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*f,o*h,o*c);break;case"XZX":s.set(o*h,l*d,l*p,o*c);break;case"YXY":s.set(l*p,o*h,l*d,o*c);break;case"ZYZ":s.set(l*d,l*p,o*h,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function ec(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function fd(s,e){if(e.constructor===Float32Array)return s;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function md(s,e){if(e.constructor===Float32Array)return s;let t=ec(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var xr={DEG2RAD:Ks,RAD2DEG:tr,generateUUID:Ci,clamp:Ye,euclideanModulo:dd,mapLinear:lx,inverseLerp:cx,lerp:aa,damp:hx,pingpong:ux,smoothstep:dx,smootherstep:px,randInt:fx,randFloat:mx,randFloatSpread:gx,seededRandom:vx,degToRad:_x,radToDeg:yx,isPowerOfTwo:xx,ceilPowerOfTwo:Sx,floorPowerOfTwo:pd,setQuaternionFromProperEuler:Mx,normalize:md,denormalize:fd},xd=class xd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xd.prototype.isVector2=!0;var le=xd,Dt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],f=r[a+0],p=r[a+1],d=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,l=l*g+f*(o=Math.sin(o*_)/y),c=c*g+p*o,h=h*g+d*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return e[t]=o*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-o*p,e[t+2]=c*d+h*p+o*f-l*u,e[t+3]=h*d-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(i/2),u=o(r/2),f=l(n/2),p=l(i/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+i*c-r*l,this._y=i*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-i*o,this._w=a*h-n*o-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,i=-i,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Sd=class Sd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*i-o*n),h=2*(o*t-r*i),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=i+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=i*l-r*o,this.y=r*a-n*l,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Ch.copy(this).projectOnVector(e),this.sub(Ch)}reflect(e){return this.sub(Ch.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Sd.prototype.isVector3=!0;var P=Sd,Ch=new P,zf=new Dt,Md=class Md{constructor(e,t,n,i,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c)}set(e,t,n,i,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],v=i[0],m=i[3],g=i[6],_=i[1],y=i[4],S=i[7],x=i[2],M=i[5],E=i[8];return r[0]=a*v+o*_+l*x,r[3]=a*m+o*y+l*M,r[6]=a*g+o*S+l*E,r[1]=c*v+h*_+u*x,r[4]=c*m+h*y+u*M,r[7]=c*g+h*S+u*E,r[2]=f*v+p*_+d*x,r[5]=f*m+p*y+d*M,r[8]=f*g+p*S+d*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+i*r*c-i*a*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=t*u+n*f+i*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(o*n-i*a)*v,e[3]=f*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-i*c,i*l,-i*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ra("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Rh.makeScale(e,t)),this}rotate(e){return ra("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Rh.makeRotation(-e)),this}translate(e,t){return ra("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Rh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Md.prototype.isMatrix3=!0;var Oe=Md,Rh=new Oe,Vf=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kf=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function bx(){let s={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(i,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer==="srgb"&&(i.r=Mi(i.r),i.g=Mi(i.g),i.b=Mi(i.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer==="srgb"&&(i.r=Qs(i.r),i.g=Qs(i.g),i.b=Qs(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?"linear":this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,a){return i.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[Kl]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Vf,fromXYZ:kf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[xs]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Vf,fromXYZ:kf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),s}var Qe=bx();function Mi(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function Qs(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Bs,nl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=ca("canvas")),Bs.width=e.width,Bs.height=e.height;let i=Bs.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ca("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=255*Mi(r[a]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Mi(t[n]/255)):t[n]=Mi(t[n]);return{data:t,width:e.width,height:e.height}}return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},wx=0,nr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:wx++}),this.uuid=Ci(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Ph(i[a].image)):r.push(Ph(i[a]))}else r=Ph(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Ph(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?nl.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Tx=0,Ih=new P,nn=class s extends Zn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,a=1008,o=1023,l=1009,c=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tx++}),this.uuid=Ci(),this.name="",this.source=new nr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ih).x}get height(){return this.source.getSize(Ih).y}get depth(){return this.source.getSize(Ih).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:Le(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null,nn.DEFAULT_MAPPING=300,nn.DEFAULT_ANISOTROPY=1;var bd=class bd{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(p+1)/2,x=(g+1)/2,M=(h+f)/4,E=(u+v)/4,C=(d+m)/4;return y>S&&y>x?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=M/n,r=E/n):S>x?S<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(S),n=M/i,r=C/i):x<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(x),n=E/r,i=C/r),this.set(n,i,r,t),this}let _=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};bd.prototype.isVector4=!0;var ct=bd,il=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new nr(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends il{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ua=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sl=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vl=class Vl{constructor(e,t,n,i,r,a,o,l,c,h,u,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,a,o,l,c,h,u,f,p,d,v,m)}set(e,t,n,i,r,a,o,l,c,h,u,f,p,d,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=i,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Us.setFromMatrixColumn(e,0).length(),r=1/Us.setFromMatrixColumn(e,1).length(),a=1/Us.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-d,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Ex,e,Ax)}lookAt(e,t,n){let i=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),zi.crossVectors(n,hn),zi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),zi.crossVectors(n,hn)),zi.normalize(),Ao.crossVectors(hn,zi),i[0]=zi.x,i[4]=Ao.x,i[8]=hn.x,i[1]=zi.y,i[5]=Ao.y,i[9]=hn.y,i[2]=zi.z,i[6]=Ao.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],S=n[11],x=n[15],M=i[0],E=i[4],C=i[8],N=i[12],R=i[1],j=i[5],B=i[9],F=i[13],U=i[2],V=i[6],O=i[10],z=i[14],k=i[3],Y=i[7],re=i[11],he=i[15];return r[0]=a*M+o*R+l*U+c*k,r[4]=a*E+o*j+l*V+c*Y,r[8]=a*C+o*B+l*O+c*re,r[12]=a*N+o*F+l*z+c*he,r[1]=h*M+u*R+f*U+p*k,r[5]=h*E+u*j+f*V+p*Y,r[9]=h*C+u*B+f*O+p*re,r[13]=h*N+u*F+f*z+p*he,r[2]=d*M+v*R+m*U+g*k,r[6]=d*E+v*j+m*V+g*Y,r[10]=d*C+v*B+m*O+g*re,r[14]=d*N+v*F+m*z+g*he,r[3]=_*M+y*R+S*U+x*k,r[7]=_*E+y*j+S*V+x*Y,r[11]=_*C+y*B+S*O+x*re,r[15]=_*N+y*F+S*z+x*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],m=e[11],g=e[15],_=l*p-c*f,y=o*p-c*u,S=o*f-l*u,x=a*p-c*h,M=a*f-l*h,E=a*u-o*h;return t*(v*_-m*y+g*S)-n*(d*_-m*x+g*M)+i*(d*y-v*x+g*E)-r*(d*S-v*M+m*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+i*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],m=e[14],g=e[15],_=t*o-n*a,y=t*l-i*a,S=t*c-r*a,x=n*l-i*o,M=n*c-r*o,E=i*c-r*l,C=h*v-u*d,N=h*m-f*d,R=h*g-p*d,j=u*m-f*v,B=u*g-p*v,F=f*g-p*m,U=_*F-y*B+S*j+x*R-M*N+E*C;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return e[0]=(o*F-l*B+c*j)*V,e[1]=(i*B-n*F-r*j)*V,e[2]=(v*E-m*M+g*x)*V,e[3]=(f*M-u*E-p*x)*V,e[4]=(l*R-a*F-c*N)*V,e[5]=(t*F-i*R+r*N)*V,e[6]=(m*S-d*E-g*y)*V,e[7]=(h*E-f*S+p*y)*V,e[8]=(a*B-o*R+c*C)*V,e[9]=(n*R-t*B-r*C)*V,e[10]=(d*M-v*S+g*_)*V,e[11]=(u*S-h*M-p*_)*V,e[12]=(o*N-a*j-l*C)*V,e[13]=(t*j-n*N+i*C)*V,e[14]=(v*y-d*x-m*_)*V,e[15]=(h*x-u*y+f*_)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-i*l,c*l+i*o,0,c*o+i*l,h*o+n,h*l-i*a,0,c*l-i*o,h*l+i*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,v=a*h,m=a*u,g=o*u,_=l*c,y=l*h,S=l*u,x=n.x,M=n.y,E=n.z;return i[0]=(1-(v+g))*x,i[1]=(p+S)*x,i[2]=(d-y)*x,i[3]=0,i[4]=(p-S)*M,i[5]=(1-(f+g))*M,i[6]=(m+_)*M,i[7]=0,i[8]=(d+y)*E,i[9]=(m-_)*E,i[10]=(1-(f+v))*E,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Us.set(i[0],i[1],i[2]).length(),o=Us.set(i[4],i[5],i[6]).length(),l=Us.set(i[8],i[9],i[10]).length();r<0&&(a=-a),Nn.copy(this);let c=1/a,h=1/o,u=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,i,r,a,o=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),f=(t+e)/(t-e),p=(n+i)/(n-i),d,v;if(l)d=r/(a-r),v=a*r/(a-r);else if(o===2e3)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-r),v=-a*r/(a-r)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),f=-(t+e)/(t-e),p=-(n+i)/(n-i),d,v;if(l)d=1/(a-r),v=a/(a-r);else if(o===2e3)d=-2/(a-r),v=-(a+r)/(a-r);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(a-r),v=-r/(a-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vl.prototype.isMatrix4=!0;var Ve=Vl,Us=new P,Nn=new Ve,Ex=new P(0,0,0),Ax=new P(1,1,1),zi=new P,Ao=new P,hn=new P,Gf=new Ve,Hf=new Dt,bn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],l=i[1],c=i[5],h=i[9],u=i[2],f=i[6],p=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hf.setFromEuler(this),this.setFromQuaternion(Hf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var ir=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Cx=0,Wf=new P,Os=new Dt,vi=new Ve,Co=new P,$r=new P,Rx=new P,Px=new Dt,qf=new P(1,0,0),jf=new P(0,1,0),Xf=new P(0,0,1),Yf={type:"added"},Ix={type:"removed"},zs={type:"childadded",child:null},Lh={type:"childremoved",child:null},pn=class s extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Cx++}),this.uuid=Ci(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new bn,n=new Dt,i=new P(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Oe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.multiply(Os),this}rotateOnWorldAxis(e,t){return Os.setFromAxisAngle(e,t),this.quaternion.premultiply(Os),this}rotateX(e){return this.rotateOnAxis(qf,e)}rotateY(e){return this.rotateOnAxis(jf,e)}rotateZ(e){return this.rotateOnAxis(Xf,e)}translateOnAxis(e,t){return Wf.copy(e).applyQuaternion(this.quaternion),this.position.add(Wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qf,e)}translateY(e){return this.translateOnAxis(jf,e)}translateZ(e){return this.translateOnAxis(Xf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(vi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Co.copy(e):Co.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),$r.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?vi.lookAt($r,Co,this.up):vi.lookAt(Co,$r,this.up),this.quaternion.setFromRotationMatrix(vi),i&&(vi.extractRotation(i.matrixWorld),Os.setFromRotationMatrix(vi),this.quaternion.premultiply(Os.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yf),zs.child=e,this.dispatchEvent(zs),zs.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ix),Lh.child=e,this.dispatchEvent(Lh),Lh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),vi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),vi.multiply(e.parent.matrixWorld)),e.applyMatrix4(vi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yf),zs.child=e,this.dispatchEvent(zs),zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,e,Rx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose($r,Px,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(o=>({...o})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];i.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=i,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new P(0,1,0),pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lx={type:"move"},sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lx)))}return o!==null&&(o.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ug={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vi={h:0,s:0,l:0},Ro={h:0,s:0,l:0};function Nh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=dd(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Nh(a,r,e+1/3),this.g=Nh(a,r,e),this.b=Nh(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=ug[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Qe.workingToColorSpace(Yt.copy(this),e),65536*Math.round(Ye(255*Yt.r,0,255))+256*Math.round(Ye(255*Yt.g,0,255))+Math.round(Ye(255*Yt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,i=Yt.g,r=Yt.b,a=Math.max(n,i,r),o=Math.min(n,i,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e="srgb"){Qe.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,i=Yt.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(Vi),this.setHSL(Vi.h+e,Vi.s+t,Vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Vi),e.getHSL(Ro);let n=aa(Vi.h,Ro.h,t),i=aa(Vi.s,Ro.s,t),r=aa(Vi.l,Ro.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new We;We.NAMES=ug;var da=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new P,_i=new P,Dh=new P,yi=new P,Vs=new P,ks=new P,$f=new P,Fh=new P,Bh=new P,Uh=new P,Oh=new ct,zh=new ct,Vh=new ct,Xn=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Dn.subVectors(i,t),_i.subVectors(n,t),Dh.subVectors(e,t);let a=Dn.dot(Dn),o=Dn.dot(_i),l=Dn.dot(Dh),c=_i.dot(_i),h=_i.dot(Dh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,yi)!==null&&yi.x>=0&&yi.y>=0&&yi.x+yi.y<=1}static getInterpolation(e,t,n,i,r,a,o,l){return this.getBarycoord(e,t,n,i,yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,yi.x),l.addScaledVector(a,yi.y),l.addScaledVector(o,yi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,a){return Oh.setScalar(0),zh.setScalar(0),Vh.setScalar(0),Oh.fromBufferAttribute(e,t),zh.fromBufferAttribute(e,n),Vh.fromBufferAttribute(e,i),a.setScalar(0),a.addScaledVector(Oh,r.x),a.addScaledVector(zh,r.y),a.addScaledVector(Vh,r.z),a}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),_i.subVectors(e,t),Dn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),.5*Dn.cross(_i).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Vs.subVectors(i,n),ks.subVectors(r,n),Fh.subVectors(e,n);let l=Vs.dot(Fh),c=ks.dot(Fh);if(l<=0&&c<=0)return t.copy(n);Bh.subVectors(e,i);let h=Vs.dot(Bh),u=ks.dot(Bh);if(h>=0&&u<=h)return t.copy(i);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Vs,a);Uh.subVectors(e,r);let p=Vs.dot(Uh),d=ks.dot(Uh);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(ks,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return $f.subVectors(r,i),o=(u-h)/(u-h+(p-d)),t.copy(i).addScaledVector($f,o);let g=1/(m+v+f);return a=v*g,o=f*g,t.copy(n).addScaledVector(Vs,a).addScaledVector(ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},an=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Fn):Fn.fromBufferAttribute(r,a),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Po.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(e.matrixWorld),this.union(Po)}let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Io.subVectors(this.max,Zr),Gs.subVectors(e.a,Zr),Hs.subVectors(e.b,Zr),Ws.subVectors(e.c,Zr),ki.subVectors(Hs,Gs),Gi.subVectors(Ws,Hs),cs.subVectors(Gs,Ws);let t=[0,-ki.z,ki.y,0,-Gi.z,Gi.y,0,-cs.z,cs.y,ki.z,0,-ki.x,Gi.z,0,-Gi.x,cs.z,0,-cs.x,-ki.y,ki.x,0,-Gi.y,Gi.x,0,-cs.y,cs.x,0];return!!kh(t,Gs,Hs,Ws,Io)&&(t=[1,0,0,0,1,0,0,0,1],!!kh(t,Gs,Hs,Ws,Io)&&(Lo.crossVectors(ki,Gi),t=[Lo.x,Lo.y,Lo.z],kh(t,Gs,Hs,Ws,Io)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Fn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(xi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),xi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),xi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),xi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),xi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),xi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),xi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),xi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(xi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},xi=[new P,new P,new P,new P,new P,new P,new P,new P],Fn=new P,Po=new an,Gs=new P,Hs=new P,Ws=new P,ki=new P,Gi=new P,cs=new P,Zr=new P,Io=new P,Lo=new P,hs=new P;function kh(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){hs.fromArray(s,r);let o=i.x*Math.abs(hs.x)+i.y*Math.abs(hs.y)+i.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var GA=Nx();function Nx(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:a,offsetTable:o}}var Lt=new P,No=new le,Dx=0,Mn=class extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Dx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?ec(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)No.fromBufferAttribute(this,t),No.applyMatrix3(e),this.setXY(t,No.x,No.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):md(e,this.array)}};var pa=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var fa=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ce=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fx=new an,Jr=new P,Gh=new P,wn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);let t=Jr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector(Jr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Gh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(Gh)),this.expandByPoint(Jr.copy(e.center).sub(Gh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Bx=0,Sn=new Ve,Hh=new pn,qs=new P,un=new an,Kr=new an,kt=new P,ft=class s extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Ci(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ax(e)?fa:pa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return Hh.lookAt(e),Hh.updateMatrix(),this.applyMatrix4(Hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let a=e[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new an);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(kt.addVectors(un.min,Kr.min),un.expandByPoint(kt),kt.addVectors(un.max,Kr.max),un.expandByPoint(kt)):(un.expandByPoint(Kr.min),un.expandByPoint(Kr.max))}un.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)kt.fromBufferAttribute(o,c),l&&(qs.fromBufferAttribute(e,c),kt.add(qs)),i=Math.max(i,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,r=t.uv,a=this.getAttribute("tangent");a!==void 0&&a.count===n.count||(a=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new P,l[N]=new P;let h=new P,u=new P,f=new P,p=new le,d=new le,v=new le,m=new P,g=new P;function _(N,R,j){c[N]=c[R]=c[j]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,j),p.fromBufferAttribute(r,N),d.fromBufferAttribute(r,R),v.fromBufferAttribute(r,j),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let B=1/(d.x*v.y-v.x*d.y);isFinite(B)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(B),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(B),o[N].add(m),o[R].add(m),o[j].add(m),l[N].add(g),l[R].add(g),l[j].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,R=y.length;N<R;++N){let j=y[N],B=j.start;for(let F=B,U=B+j.count;F<U;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let S=new P,x=new P,M=new P,E=new P;function C(N){M.fromBufferAttribute(i,N),E.copy(M);let R=o[N];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),x.crossVectors(E,R);let j=x.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,j)}for(let N=0,R=n.count;N<R;++N)c[N]&&C(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let i=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);i.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)i.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Mn(f,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let l=e(i[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=e(c[h],n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},rl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ci()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ci()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var en=new P,ma=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?ec(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ha("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ha("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):fd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):md(e,this.data.array)}},Wh=new P,Ux=new P,Ox=new Oe,rn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Wh.subVectors(n,t).cross(Ux.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Wh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(i,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Ox.getNormalMatrix(e),i=this.coplanarPoint(Wh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},js,zx=0,bi=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=Ci(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:Le(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},rr=class extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Qr=new P,Xs=new P,Ys=new P,$s=new le,ea=new le,dg=new Ve,Do=new P,ta=new P,Fo=new P,Jf=new le,qh=new le,Kf=new le,ga=class extends pn{constructor(e=new rr){if(super(),this.isSprite=!0,this.type="Sprite",js===void 0){js=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new rl(t,5);js.setIndex([0,1,2,0,2,3]),js.setAttribute("position",new ma(n,3,0,!1)),js.setAttribute("uv",new ma(n,2,3,!1))}this.geometry=js,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&De('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Xs.setFromMatrixScale(this.matrixWorld),dg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ys.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Xs.multiplyScalar(-Ys.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Bo(Do.set(-.5,-.5,0),Ys,a,Xs,i,r),Bo(ta.set(.5,-.5,0),Ys,a,Xs,i,r),Bo(Fo.set(.5,.5,0),Ys,a,Xs,i,r),Jf.set(0,0),qh.set(1,0),Kf.set(1,1);let o=e.ray.intersectTriangle(Do,ta,Fo,!1,Qr);if(o===null&&(Bo(ta.set(-.5,.5,0),Ys,a,Xs,i,r),qh.set(0,1),o=e.ray.intersectTriangle(Do,Fo,ta,!1,Qr),o===null))return;let l=e.ray.origin.distanceTo(Qr);l<e.near||l>e.far||t.push({distance:l,point:Qr.clone(),uv:Xn.getInterpolation(Qr,Do,ta,Fo,Jf,qh,Kf,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Bo(s,e,t,n,i,r){$s.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(ea.x=r*$s.x-i*$s.y,ea.y=i*$s.x+r*$s.y):ea.copy($s),s.copy(e),s.x+=ea.x,s.y+=ea.y,s.applyMatrix4(dg)}var HA=new P,WA=new P;var Si=new P,jh=new P,Uo=new P,Oo=new P,ji=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Si.copy(this.origin).addScaledVector(this.direction,t),Si.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){jh.copy(e).add(t).multiplyScalar(.5),Uo.copy(t).sub(e).normalize(),Oo.copy(this.origin).sub(jh);let r=.5*e.distanceTo(t),a=-this.direction.dot(Uo),o=Oo.dot(this.direction),l=-Oo.dot(Uo),c=Oo.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(jh).addScaledVector(Uo,f),p}intersectSphere(e,t){if(e.radius<0)return null;Si.subVectors(e.center,this.origin);let n=Si.dot(this.direction),i=Si.dot(Si)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,i=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,i=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>i?null:((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>i?null:((o>n||n!=n)&&(n=o),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,Si)!==null}intersectTriangle(e,t,n,i,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,d=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,S=Math.abs(l),x=Math.abs(c),M=Math.abs(h),E,C,N,R,j,B,F,U,V,O,z,k;if(S>=x&&S>=M?(N=l,B=u,V=d,k=g,l>=0?(E=c,C=h,R=f,j=p,F=v,U=m,O=_,z=y):(E=h,C=c,R=p,j=f,F=m,U=v,O=y,z=_)):x>=M?(N=c,B=f,V=v,k=_,c>=0?(E=h,C=l,R=p,j=u,F=m,U=d,O=y,z=g):(E=l,C=h,R=u,j=p,F=d,U=m,O=g,z=y)):(N=h,B=p,V=m,k=y,h>=0?(E=l,C=c,R=u,j=f,F=d,U=v,O=g,z=_):(E=c,C=l,R=f,j=u,F=v,U=d,O=_,z=g)),N===0)return null;let Y=E/N,re=C/N,he=R-Y*B,q=j-re*B,$=F-Y*V,ae=U-re*V,oe=O-Y*k,me=z-re*k,ue=oe*ae-me*$,Ae=he*me-q*oe,Ne=$*q-ae*he;if(i){if(ue<0||Ae<0||Ne<0)return null}else if((ue<0||Ae<0||Ne<0)&&(ue>0||Ae>0||Ne>0))return null;let Fe=ue+Ae+Ne;if(Fe===0)return null;let ie=1/N*(ue*B+Ae*V+Ne*k);return(Fe>0?ie<0:ie>0)?null:this.at(ie/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qf=new Ve,us=new ji,zo=new wn,em=new P,Vo=new P,ko=new P,Go=new P,Xh=new P,Ho=new P,tm=new P,Wo=new P,Ft=class extends pn{constructor(e=new ft,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let a=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xh.fromBufferAttribute(u,e),a?Ho.addScaledVector(Xh,h):Ho.addScaledVector(Xh.sub(t),h))}t.add(Ho)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),zo.copy(n.boundingSphere),zo.applyMatrix4(r),us.copy(e.ray).recast(e.near),zo.containsPoint(us.origin)===!1&&(us.intersectSphere(zo,em)===null||us.origin.distanceToSquared(em)>(e.far-e.near)**2))return;Qf.copy(r).invert(),us.copy(e.ray).applyMatrix4(Qf),n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,us)}}_computeIntersections(e,t,n){let i,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=a[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)i=qo(this,g,e,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);d<v;d+=3)i=qo(this,a,e,n,c,h,u,o.getX(d),o.getX(d+1),o.getX(d+2)),i&&(i.faceIndex=Math.floor(d/3),t.push(i));else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=a[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)i=qo(this,g,e,n,c,h,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}else for(let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);d<v;d+=3)i=qo(this,a,e,n,c,h,u,d,d+1,d+2),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}};function Vx(s,e,t,n,i,r,a,o){let l;if(l=e.side===1?n.intersectTriangle(a,r,i,!0,o):n.intersectTriangle(i,r,a,e.side===0,o),l===null)return null;Wo.copy(o),Wo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Wo);return c<t.near||c>t.far?null:{distance:c,point:Wo.clone(),object:s}}function qo(s,e,t,n,i,r,a,o,l,c){s.getVertexPosition(o,Vo),s.getVertexPosition(l,ko),s.getVertexPosition(c,Go);let h=Vx(s,e,t,n,Vo,ko,Go,tm);if(h){let u=new P;Xn.getBarycoord(tm,Vo,ko,Go,u),i&&(h.uv=Xn.getInterpolatedAttribute(i,o,l,c,u,new le)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,o,l,c,u,new le)),a&&(h.normal=Xn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Xn.getNormal(Vo,ko,Go,f.normal),h.face=f,h.barycoord=u}return h}var qA=new ct,jA=new ct,XA=new ct,YA=new ct,$A=new Ve,ZA=new P,JA=new wn,KA=new Ve,QA=new ji;var va=class extends nn{constructor(e=null,t=1,n=1,i,r,a,o,l,c=1003,h=1003,u,f){super(null,a,o,l,c,h,i,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},eC=new Ve,tC=new Ve;var _a=class extends Mn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Zs=new Ve,nm=new Ve,jo=[],im=new an,kx=new Ve,na=new Ft,ia=new wn,ar=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new _a(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,kx)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new an),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),im.copy(e.boundingBox).applyMatrix4(Zs),this.boundingBox.union(im)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Zs),ia.copy(e.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=i[r+a]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(na.geometry=this.geometry,na.material=this.material,na.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Zs),nm.multiplyMatrices(n,Zs),na.matrixWorld=nm,na.raycast(e,jo);for(let a=0,o=jo.length;a<o;a++){let l=jo[a];l.instanceId=r,l.object=this,t.push(l)}jo.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new _a(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new va(new Float32Array(i*this.count),i,this.count,1028,1015));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=i*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ds=new wn,Gx=new le(.5,.5),Xo=new P,Xi=class{constructor(e=new rn,t=new rn,n=new rn,i=new rn,r=new rn,a=new rn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],S=r[14],x=r[15];if(i[0].setComponents(c-a,p-h,g-d,x-_).normalize(),i[1].setComponents(c+a,p+h,g+d,x+_).normalize(),i[2].setComponents(c+o,p+u,g+v,x+y).normalize(),i[3].setComponents(c-o,p-u,g-v,x-y).normalize(),n)i[4].setComponents(l,f,m,S).normalize(),i[5].setComponents(c-l,p-f,g-m,x-S).normalize();else if(i[4].setComponents(c-l,p-f,g-m,x-S).normalize(),t===2e3)i[5].setComponents(c+l,p+f,g+m,x+S).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,f,m,S).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Gx.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Xo.x=i.normal.x>0?e.max.x:e.min.x,Xo.y=i.normal.y>0?e.max.y:e.min.y,Xo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Xo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sm=new Ve,ya=class s{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];sm.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new Xi),n[i].setFromProjectionMatrix(sm,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new Xi),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Kh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=i}reset(){this.list.length=0,this.index=0}},nC=new Ve,iC=new We(1,1,1),sC=new Xi,rC=new ya,aC=new an,oC=new wn,lC=new P,cC=new P,hC=new P,uC=new P,dC=new Kh,pC=new Ft;var fC=new P,mC=new P,gC=new Ve,vC=new ji,_C=new wn,yC=new P,xC=new P;var SC=new P,MC=new P;var bC=new Ve,wC=new ji,TC=new wn,EC=new P;var xa=class extends nn{constructor(e=[],t=301,n,i,r,a,o,l,c,h){super(e,t,n,i,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ps=class extends nn{constructor(e,t,n,i,r,a,o,l,c){super(e,t,n,i,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var wi=class extends nn{constructor(e,t,n=1014,i,r,a,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sa=class extends wi{constructor(e,t=1014,n=301,i,r,a=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ma=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tn=class s extends ft{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;function d(v,m,g,_,y,S,x,M,E,C,N){let R=S/E,j=x/C,B=S/2,F=x/2,U=M/2,V=E+1,O=C+1,z=0,k=0,Y=new P;for(let re=0;re<O;re++){let he=re*j-F;for(let q=0;q<V;q++){let $=q*R-B;Y[v]=$*_,Y[m]=he*y,Y[g]=U,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(q/E),u.push(1-re/C),z+=1}}for(let re=0;re<C;re++)for(let he=0;he<E;he++){let q=f+he+V*re,$=f+he+V*(re+1),ae=f+(he+1)+V*(re+1),oe=f+(he+1)+V*re;l.push(q,$,oe),l.push($,ae,oe),k+=6}o.addGroup(p,k,N),p+=k,f+=z}d("z","y","x",-1,-1,n,t,e,a,r,0),d("z","y","x",1,-1,n,t,-e,a,r,1),d("x","z","y",1,1,e,n,t,i,a,2),d("x","z","y",1,-1,e,n,-t,i,a,3),d("x","y","z",1,-1,e,t,n,i,r,4),d("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},al=class s extends ft{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,d=2*n+r,v=i+1,m=new P,g=new P;for(let _=0;_<=d;_++){let y=0,S=0,x=0,M=0;if(_<=n){let N=_/n,R=N*Math.PI/2;S=-h-e*Math.cos(R),x=e*Math.sin(R),M=-e*Math.cos(R),y=N*u}else if(_<=n+r){let N=(_-n)/r;S=N*t-h,x=e,M=0,y=u+N*f}else{let N=(_-n-r)/n,R=N*Math.PI/2;S=h+e*Math.sin(R),x=e*Math.cos(R),M=e*Math.sin(R),y=u+f+N*u}let E=Math.max(0,Math.min(1,y/p)),C=0;_===0?C=.5/i:_===d&&(C=-.5/i);for(let N=0;N<=i;N++){let R=N/i,j=R*Math.PI*2,B=Math.sin(j),F=Math.cos(j);g.x=-x*F,g.y=S,g.z=x*B,o.push(g.x,g.y,g.z),m.set(-x*F,M,x*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+C,E)}if(_>0){let N=(_-1)*v;for(let R=0;R<i;R++){let j=N+R,B=N+R+1,F=_*v+R,U=_*v+R+1;a.push(j,B,F),a.push(B,U,F)}}}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},or=class s extends ft{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*i;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jn=class s extends ft{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],m=n/2,g=0;function _(y){let S=d,x=new le,M=new P,E=0,C=y===!0?e:t,N=y===!0?1:-1;for(let j=1;j<=i;j++)u.push(0,m*N,0),f.push(0,N,0),p.push(.5,.5),d++;let R=d;for(let j=0;j<=i;j++){let B=j/i*l+o,F=Math.cos(B),U=Math.sin(B);M.x=C*U,M.y=m*N,M.z=C*F,u.push(M.x,M.y,M.z),f.push(0,N,0),x.x=.5*F+.5,x.y=.5*U*N+.5,p.push(x.x,x.y),d++}for(let j=0;j<i;j++){let B=S+j,F=R+j;y===!0?h.push(F,F+1,B):h.push(F+1,F,B),E+=3}c.addGroup(g,E,y===!0?1:2),g+=E}(function(){let y=new P,S=new P,x=0,M=(t-e)/n;for(let E=0;E<=r;E++){let C=[],N=E/r,R=N*(t-e)+e;for(let j=0;j<=i;j++){let B=j/i,F=B*l+o,U=Math.sin(F),V=Math.cos(F);S.x=R*U,S.y=-N*n+m,S.z=R*V,u.push(S.x,S.y,S.z),y.set(U,M,V).normalize(),f.push(y.x,y.y,y.z),p.push(B,1-N),C.push(d++)}v.push(C)}for(let E=0;E<i;E++)for(let C=0;C<r;C++){let N=v[C][E],R=v[C+1][E],j=v[C+1][E+1],B=v[C][E+1];(e>0||C!==0)&&(h.push(N,R,B),x+=3),(t>0||C!==r-1)&&(h.push(R,j,B),x+=3)}c.addGroup(g,x,0),g+=x})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ol=class s extends Jn{constructor(e=1,t=1,n=32,i=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Yi=class s extends ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],a=[];function o(p,d,v,m){let g=m+1,_=[];for(let y=0;y<=g;y++){_[y]=[];let S=p.clone().lerp(v,y/g),x=d.clone().lerp(v,y/g),M=g-y;for(let E=0;E<=M;E++)_[y][E]=E===0&&y===g?S:S.clone().lerp(x,E/M)}for(let y=0;y<g;y++)for(let S=0;S<2*(g-y)-1;S++){let x=Math.floor(S/2);S%2==0?(l(_[y][x+1]),l(_[y+1][x]),l(_[y][x])):(l(_[y][x+1]),l(_[y+1][x+1]),l(_[y+1][x]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,d){let v=3*p;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function h(p,d,v,m){m<0&&p.x===1&&(a[d]=p.x-1),v.x===0&&v.z===0&&(a[d]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new P,v=new P,m=new P;for(let g=0;g<t.length;g+=3)c(t[g+0],d),c(t[g+1],v),c(t[g+2],m),o(d,v,m,p)})(i),(function(p){let d=new P;for(let v=0;v<r.length;v+=3)d.x=r[v+0],d.y=r[v+1],d.z=r[v+2],d.normalize().multiplyScalar(p),r[v+0]=d.x,r[v+1]=d.y,r[v+2]=d.z})(n),(function(){let p=new P;for(let d=0;d<r.length;d+=3){p.x=r[d+0],p.y=r[d+1],p.z=r[d+2];let v=u(p)/2/Math.PI+.5,m=f(p)/Math.PI+.5;a.push(v,1-m)}(function(){let d=new P,v=new P,m=new P,g=new P,_=new le,y=new le,S=new le;for(let x=0,M=0;x<r.length;x+=9,M+=6){d.set(r[x+0],r[x+1],r[x+2]),v.set(r[x+3],r[x+4],r[x+5]),m.set(r[x+6],r[x+7],r[x+8]),_.set(a[M+0],a[M+1]),y.set(a[M+2],a[M+3]),S.set(a[M+4],a[M+5]),g.copy(d).add(v).add(m).divideScalar(3);let E=u(g);h(_,M+0,d,E),h(y,M+2,v,E),h(S,M+4,m,E)}})(),(function(){for(let d=0;d<a.length;d+=6){let v=a[d+0],m=a[d+2],g=a[d+4],_=Math.max(v,m,g),y=Math.min(v,m,g);_>.9&&y<.1&&(v<.2&&(a[d+0]+=1),m<.2&&(a[d+2]+=1),g<.2&&(a[d+4]+=1))}})()})(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},ll=class s extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Yo=new P,$o=new P,Yh=new P,Zo=new Xn,cl=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Ks*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:m,c:g}=Zo;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),Zo.getNormal(Yh),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[2]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,S=u[_],x=u[y],M=Zo[h[_]],E=Zo[h[y]],C=`${S}_${x}`,N=`${x}_${S}`,R=f.get(N);R?(Yh.dot(R.normal)<=r&&(p.push(M.x,M.y,M.z),p.push(E.x,E.y,E.z)),f.set(N,null)):f.has(C)||f.set(C,{index0:c[_],index1:c[y],normal:Yh.clone()})}}for(let d of f.values())if(d){let{index0:v,index1:m}=d;Yo.fromBufferAttribute(o,v),$o.fromBufferAttribute(o,m),p.push(Yo.x,Yo.y,Yo.z),p.push($o.x,$o.y,$o.z)}this.setAttribute("position",new Ce(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),o=n[i]-a,o<0)l=i+1;else{if(!(o>0)){c=i;break}c=i-1}if(i=c,n[i]===a)return i/(r-1);let h=n[i];return(i+(a-h)/(n[i+1]-h))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),l=t||(a.isVector2?new le:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,i=[],r=[],a=[],o=new P,l=new Ve;for(let p=0;p<=e;p++){let d=p/e;i[p]=this.getTangentAt(d,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ye(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(i[p],r[p])}if(t===!0){let p=Math.acos(Ye(r[0].dot(r[e]),-1,1));p/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],p*d)),a[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},lr=class extends gn{constructor(e=0,t=0,n=1,i=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new le){let n=t,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=a?0:i),this.aClockwise!==!0||a||(r===i?r=-i:r-=i);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},hl=class extends lr{constructor(e,t,n,i,r,a){super(e,t,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gd(){let s=0,e=0,t=0,n=0;function i(r,a,o,l){s=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){i(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,i(a,o,f,p)},calc:function(r){let a=r*r;return s+e*r+t*a+n*(a*r)}}}var rm=new P,am=new P,$h=new gd,Zh=new gd,Jh=new gd,ul=class extends gn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=i[(c-1)%r]:(am.subVectors(i[0],i[1]).add(i[0]),o=am);let u=i[c%r],f=i[(c+1)%r];if(this.closed||c+2<r?l=i[(c+2)%r]:(rm.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=rm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(l),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),$h.initNonuniformCatmullRom(o.x,u.x,f.x,l.x,d,v,m),Zh.initNonuniformCatmullRom(o.y,u.y,f.y,l.y,d,v,m),Jh.initNonuniformCatmullRom(o.z,u.z,f.z,l.z,d,v,m)}else this.curveType==="catmullrom"&&($h.initCatmullRom(o.x,u.x,f.x,l.x,this.tension),Zh.initCatmullRom(o.y,u.y,f.y,l.y,this.tension),Jh.initCatmullRom(o.z,u.z,f.z,l.z,this.tension));return n.set($h.calc(h),Zh.calc(h),Jh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function om(s,e,t,n,i){let r=.5*(n-e),a=.5*(i-t),o=s*s;return(2*t-2*n+r+a)*(s*o)+(-3*t+3*n-2*r-a)*o+r*s+t}function Hx(s,e){let t=1-s;return t*t*e}function Wx(s,e){return 2*(1-s)*s*e}function qx(s,e){return s*s*e}function oa(s,e,t,n){return Hx(s,e)+Wx(s,t)+qx(s,n)}function jx(s,e){let t=1-s;return t*t*t*e}function Xx(s,e){let t=1-s;return 3*t*t*s*e}function Yx(s,e){return 3*(1-s)*s*s*e}function $x(s,e){return s*s*s*e}function la(s,e,t,n,i){return jx(s,e)+Xx(s,t)+Yx(s,n)+$x(s,i)}var ba=class extends gn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(la(e,i.x,r.x,a.x,o.x),la(e,i.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dl=class extends gn{constructor(e=new P,t=new P,n=new P,i=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(la(e,i.x,r.x,a.x,o.x),la(e,i.y,r.y,a.y,o.y),la(e,i.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wa=class extends gn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pl=class extends gn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ta=class extends gn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(oa(e,i.x,r.x,a.x),oa(e,i.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ea=class extends gn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,i=this.v0,r=this.v1,a=this.v2;return n.set(oa(e,i.x,r.x,a.x),oa(e,i.y,r.y,a.y),oa(e,i.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,l=i[a===0?a:a-1],c=i[a],h=i[a>i.length-2?i.length-1:a+1],u=i[a>i.length-3?i.length-1:a+2];return n.set(om(o,l.x,c.x,h.x,u.x),om(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},fl=Object.freeze({__proto__:null,ArcCurve:hl,CatmullRomCurve3:ul,CubicBezierCurve:ba,CubicBezierCurve3:dl,EllipseCurve:lr,LineCurve:wa,LineCurve3:pl,QuadraticBezierCurve:Ta,QuadraticBezierCurve3:Ea,SplineCurve:Aa}),ml=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new fl[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ca=class extends ml{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new wa(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new Ta(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,a){let o=new ba(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Aa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,i,r,a),this}absarc(e,t,n,i,r,a){return this.absellipse(e,t,n,n,i,r,a),this}ellipse(e,t,n,i,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,a,o,l),this}absellipse(e,t,n,i,r,a,o,l){let c=new lr(e,t,n,i,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fs=class extends Ca{constructor(e){super(e),this.uuid=Ci(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ca().fromJSON(i))}return this}};function Zx(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=pg(s,0,i,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=t1(s,e,r,t)),s.length>80*t){o=s[0],l=s[1];let h=o,u=l;for(let f=t;f<i;f+=t){let p=s[f],d=s[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ra(r,a,t,o,l,c,0),a}function pg(s,e,t,n,i){let r;if(i===d1(s,e,t,n)>0)for(let a=e;a<t;a+=n)r=lm(a/n|0,s[a],s[a+1],r);else for(let a=t-n;a>=e;a-=n)r=lm(a/n|0,s[a],s[a+1],r);return r&&cr(r,r.next)&&(Ia(r),r=r.next),r}function ms(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!cr(n,n.next)&&bt(n.prev,n,n.next)!==0)n=n.next;else{if(Ia(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ra(s,e,t,n,i,r,a){if(!s)return;!a&&r&&a1(s,n,i,r);let o=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Kx(s,n,i,r):Jx(s))e.push(l.i,s.i,c.i),Ia(s),s=c.next,o=c.next;else if((s=c)===o){a?a===1?Ra(s=Qx(ms(s),e),e,t,n,i,r,2):a===2&&e1(s,e,t,n,i,r):Ra(ms(s),e,t,n,i,r,1);break}}}function Jx(s){let e=s.prev,t=s,n=s.next;if(bt(e,t,n)>=0)return!1;let i=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(i,r,a),u=Math.min(o,l,c),f=Math.max(i,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&sa(i,o,r,l,a,c,d.x,d.y)&&bt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Kx(s,e,t,n){let i=s.prev,r=s,a=s.next;if(bt(i,r,a)>=0)return!1;let o=i.x,l=r.x,c=a.x,h=i.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),g=Qh(p,d,e,t,n),_=Qh(v,m,e,t,n),y=s.prevZ,S=s.nextZ;for(;y&&y.z>=g&&S&&S.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==i&&y!==a&&sa(o,h,l,u,c,f,y.x,y.y)&&bt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=v&&S.y>=d&&S.y<=m&&S!==i&&S!==a&&sa(o,h,l,u,c,f,S.x,S.y)&&bt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==i&&y!==a&&sa(o,h,l,u,c,f,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=_;){if(S.x>=p&&S.x<=v&&S.y>=d&&S.y<=m&&S!==i&&S!==a&&sa(o,h,l,u,c,f,S.x,S.y)&&bt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function Qx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!cr(n,i)&&mg(n,t,t.next,i)&&Pa(n,i)&&Pa(i,n)&&(e.push(n.i,t.i,i.i),Ia(t),Ia(t.next),t=s=i),t=t.next}while(t!==s);return ms(t)}function e1(s,e,t,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&c1(a,o)){let l=gg(a,o);return a=ms(a,a.next),l=ms(l,l.next),Ra(a,e,t,n,i,r,0),void Ra(l,e,t,n,i,r,0)}o=o.next}a=a.next}while(a!==s)}function t1(s,e,t,n){let i=[];for(let r=0,a=e.length;r<a;r++){let o=pg(s,e[r]*n,r<a-1?e[r+1]*n:s.length,n,!1);o===o.next&&(o.steiner=!0),i.push(l1(o))}i.sort(n1);for(let r=0;r<i.length;r++)t=i1(i[r],t);return t}function n1(s,e){let t=s.x-e.x;return t===0&&(t=s.y-e.y,t===0)&&(t=(s.next.y-s.y)/(s.next.x-s.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function i1(s,e){let t=s1(s,e);if(!t)return e;let n=gg(t,s);return ms(n,n.next),ms(t,t.next)}function s1(s,e){let t=e,n=s.x,i=s.y,r,a=-1/0;if(cr(s,t))return t;do{if(cr(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&fg(i<c?n:a,i,l,c,i<c?a:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Pa(t,s)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&r1(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function r1(s,e){return bt(s.prev,s,e.prev)<0&&bt(e.next,s,s.next)<0}function a1(s,e,t,n){let i=s;do i.z===0&&(i.z=Qh(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,o1(i)}function o1(s){let e,t=1;do{let n,i=s;s=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(n=i,i=i.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=a}r.nextZ=null,t*=2}while(e>1);return s}function Qh(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function l1(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function fg(s,e,t,n,i,r,a,o){return(i-a)*(e-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(i-a)*(n-o)}function sa(s,e,t,n,i,r,a,o){return!(s===a&&e===o)&&fg(s,e,t,n,i,r,a,o)}function c1(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!h1(s,e)&&(Pa(s,e)&&Pa(e,s)&&u1(s,e)&&(bt(s.prev,s,e.prev)||bt(s,e.prev,e))||cr(s,e)&&bt(s.prev,s,s.next)>0&&bt(e.prev,e,e.next)>0)}function bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function cr(s,e){return s.x===e.x&&s.y===e.y}function mg(s,e,t,n){let i=Ko(bt(s,e,t)),r=Ko(bt(s,e,n)),a=Ko(bt(t,n,s)),o=Ko(bt(t,n,e));return i!==r&&a!==o||!(i!==0||!Jo(s,t,e))||!(r!==0||!Jo(s,n,e))||!(a!==0||!Jo(t,s,n))||!(o!==0||!Jo(t,e,n))}function Jo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ko(s){return s>0?1:s<0?-1:0}function h1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&mg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Pa(s,e){return bt(s.prev,s,s.next)<0?bt(s,e,s.next)>=0&&bt(s,s.prev,e)>=0:bt(s,e,s.prev)<0||bt(s,s.next,e)<0}function u1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function gg(s,e){let t=eu(s.i,s.x,s.y),n=eu(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lm(s,e,t,n){let i=eu(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Ia(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function eu(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function d1(s,e,t,n){let i=0;for(let r=e,a=t-n;r<t;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var tu=class{static triangulate(e,t,n=2){return Zx(e,t,n)}},$n=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];cm(e),hm(n,e);let a=e.length;t.forEach(cm);for(let l=0;l<t.length;l++)i.push(a),a+=t[l].length,hm(n,t[l]);let o=tu.triangulate(n,i);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function cm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function hm(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var hr=class s extends ft{constructor(e=new fs([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:p1,y,S,x,M,E,C=!1;if(g){y=g.getSpacedPoints(h),C=!0,f=!1;let ie=!!g.isCatmullRomCurve3&&g.closed;S=g.computeFrenetFrames(h,ie),x=new P,M=new P,E=new P}f||(m=0,p=0,d=0,v=0);let N=o.extractPoints(c),R=N.shape,j=N.holes;if(!$n.isClockWise(R)){R=R.reverse();for(let ie=0,ce=j.length;ie<ce;ie++){let L=j[ie];$n.isClockWise(L)&&(j[ie]=L.reverse())}}function B(ie){let ce=10000000000000001e-36,L=ie[0];for(let Q=1;Q<=ie.length;Q++){let T=Q%ie.length,b=ie[T],I=b.x-L.x,X=b.y-L.y,W=I*I+X*X,J=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(L.x),Math.abs(L.y));W<=ce*J*J?(ie.splice(T,1),Q--):L=b}}B(R),j.forEach(B);let F=j.length,U=R;for(let ie=0;ie<F;ie++){let ce=j[ie];R=R.concat(ce)}function V(ie,ce,L){return ce||De("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ce,L)}let O=R.length;function z(ie,ce,L){let Q,T,b,I=ie.x-ce.x,X=ie.y-ce.y,W=L.x-ie.x,J=L.y-ie.y,ne=I*I+X*X,D=I*J-X*W;if(Math.abs(D)>Number.EPSILON){let te=Math.sqrt(ne),pe=Math.sqrt(W*W+J*J),_e=ce.x-X/te,se=ce.y+I/te,Ge=((L.x-J/pe-_e)*J-(L.y+W/pe-se)*W)/(I*J-X*W);Q=_e+I*Ge-ie.x,T=se+X*Ge-ie.y;let xe=Q*Q+T*T;if(xe<=2)return new le(Q,T);b=Math.sqrt(xe/2)}else{let te=!1;I>Number.EPSILON?W>Number.EPSILON&&(te=!0):I<-Number.EPSILON?W<-Number.EPSILON&&(te=!0):Math.sign(X)===Math.sign(J)&&(te=!0),te?(Q=-X,T=I,b=Math.sqrt(ne)):(Q=I,T=X,b=Math.sqrt(ne/2))}return new le(Q/b,T/b)}let k=[];for(let ie=0,ce=U.length,L=ce-1,Q=ie+1;ie<ce;ie++,L++,Q++)L===ce&&(L=0),Q===ce&&(Q=0),k[ie]=z(U[ie],U[L],U[Q]);let Y=[],re,he,q=k.concat();for(let ie=0,ce=F;ie<ce;ie++){let L=j[ie];re=[];for(let Q=0,T=L.length,b=T-1,I=Q+1;Q<T;Q++,b++,I++)b===T&&(b=0),I===T&&(I=0),re[Q]=z(L[Q],L[b],L[I]);Y.push(re),q=q.concat(re)}if(m===0)he=$n.triangulateShape(U,j);else{let ie=[],ce=[];for(let L=0;L<m;L++){let Q=L/m,T=p*Math.cos(Q*Math.PI/2),b=d*Math.sin(Q*Math.PI/2)+v;for(let I=0,X=U.length;I<X;I++){let W=V(U[I],k[I],b);me(W.x,W.y,-T),Q===0&&ie.push(W)}for(let I=0,X=F;I<X;I++){let W=j[I];re=Y[I];let J=[];for(let ne=0,D=W.length;ne<D;ne++){let te=V(W[ne],re[ne],b);me(te.x,te.y,-T),Q===0&&J.push(te)}Q===0&&ce.push(J)}}he=$n.triangulateShape(ie,ce)}let $=he.length,ae=d+v;for(let ie=0;ie<O;ie++){let ce=f?V(R[ie],q[ie],ae):R[ie];C?(M.copy(S.normals[0]).multiplyScalar(ce.x),x.copy(S.binormals[0]).multiplyScalar(ce.y),E.copy(y[0]).add(M).add(x),me(E.x,E.y,E.z)):me(ce.x,ce.y,0)}for(let ie=1;ie<=h;ie++)for(let ce=0;ce<O;ce++){let L=f?V(R[ce],q[ce],ae):R[ce];C?(M.copy(S.normals[ie]).multiplyScalar(L.x),x.copy(S.binormals[ie]).multiplyScalar(L.y),E.copy(y[ie]).add(M).add(x),me(E.x,E.y,E.z)):me(L.x,L.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){let ce=ie/m,L=p*Math.cos(ce*Math.PI/2),Q=d*Math.sin(ce*Math.PI/2)+v;for(let T=0,b=U.length;T<b;T++){let I=V(U[T],k[T],Q);me(I.x,I.y,u+L)}for(let T=0,b=j.length;T<b;T++){let I=j[T];re=Y[T];for(let X=0,W=I.length;X<W;X++){let J=V(I[X],re[X],Q);C?me(J.x,J.y+y[h-1].y,y[h-1].x+L):me(J.x,J.y,u+L)}}}function oe(ie,ce){let L=ie.length;for(;--L>=0;){let Q=L,T=L-1;T<0&&(T=ie.length-1);for(let b=0,I=h+2*m;b<I;b++){let X=O*b,W=O*(b+1);Ae(ce+Q+X,ce+T+X,ce+T+W,ce+Q+W)}}}function me(ie,ce,L){l.push(ie),l.push(ce),l.push(L)}function ue(ie,ce,L){Ne(ie),Ne(ce),Ne(L);let Q=i.length/3,T=_.generateTopUV(n,i,Q-3,Q-2,Q-1);Fe(T[0]),Fe(T[1]),Fe(T[2])}function Ae(ie,ce,L,Q){Ne(ie),Ne(ce),Ne(Q),Ne(ce),Ne(L),Ne(Q);let T=i.length/3,b=_.generateSideWallUV(n,i,T-6,T-3,T-2,T-1);Fe(b[0]),Fe(b[1]),Fe(b[3]),Fe(b[1]),Fe(b[2]),Fe(b[3])}function Ne(ie){i.push(l[3*ie+0]),i.push(l[3*ie+1]),i.push(l[3*ie+2])}function Fe(ie){r.push(ie.x),r.push(ie.y)}(function(){let ie=i.length/3;if(f){let ce=0,L=O*ce;for(let Q=0;Q<$;Q++){let T=he[Q];ue(T[2]+L,T[1]+L,T[0]+L)}ce=h+2*m,L=O*ce;for(let Q=0;Q<$;Q++){let T=he[Q];ue(T[0]+L,T[1]+L,T[2]+L)}}else{for(let ce=0;ce<$;ce++){let L=he[ce];ue(L[2],L[1],L[0])}for(let ce=0;ce<$;ce++){let L=he[ce];ue(L[0]+O*h,L[1]+O*h,L[2]+O*h)}}n.addGroup(ie,i.length/3-ie,0)})(),(function(){let ie=i.length/3,ce=0;oe(U,ce),ce+=U.length;for(let L=0,Q=j.length;L<Q;L++){let T=j[L];oe(T,ce),ce+=T.length}n.addGroup(ie,i.length/3-ie,1)})()}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return f1(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new fl[i.type]().fromJSON(i)),new s(n,e.options)}},p1={generateTopUV:function(s,e,t,n,i){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new le(r,a),new le(o,l),new le(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],f=e[3*i],p=e[3*i+1],d=e[3*i+2],v=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new le(a,1-l),new le(c,1-u),new le(f,1-d),new le(v,1-g)]:[new le(o,1-l),new le(h,1-u),new le(p,1-d),new le(m,1-g)]}};function f1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var gl=class s extends Yi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},vl=class s extends ft{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ye(i,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,f=new le,p=new P,d=new P,v=new P,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let _=0;_<=t;_++){let y=n+_*h*i,S=Math.sin(y),x=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*S,u.y=e[M].y,u.z=e[M].x*x,a.push(u.x,u.y,u.z),f.x=_/t,f.y=M/(e.length-1),o.push(f.x,f.y);let E=l[3*M+0]*S,C=l[3*M+1],N=l[3*M+0]*x;c.push(E,C,N)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let S=y+_*e.length,x=S,M=S+e.length,E=S+e.length+1,C=S+1;r.push(x,M,C),r.push(E,C,M)}this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},_l=class s extends Yi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Kn=class s extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(i),c=o+1,h=l+1,u=e/o,f=t/l,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let y=0;y<c;y++){let S=y*u-r;d.push(S,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,S=_+c*(g+1),x=_+1+c*(g+1),M=_+1+c*g;p.push(y,S,M),p.push(S,x,M)}this.setIndex(p),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},yl=class s extends ft{constructor(e=.5,t=1,n=32,i=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/(i=Math.max(1,i)),p=new P,d=new le;for(let v=0;v<=i;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let v=0;v<i;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,y=_,S=_+n+1,x=_+n+2,M=_+1;o.push(y,S,M),o.push(S,x,M)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},xl=class s extends ft{constructor(e=new fs([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=i.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;$n.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];$n.isClockWise(_)===!0&&(d[m]=_.reverse())}let v=$n.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+u,S=_[1]+u,x=_[2]+u;n.push(y,S,x),l+=3}}this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return m1(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let a=t[e.shapes[i]];n.push(a)}return new s(n,e.curveSegments)}};function m1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var ur=class s extends ft{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,S=a+y*o,x=e*Math.cos(S),M=Math.sqrt(e*e-x*x),E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let C=0;C<=t;C++){let N=C/t,R=i+N*r;u.x=-M*Math.cos(R),u.y=x,u.z=M*Math.sin(R),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(N+E,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let y=h[g][_+1],S=h[g][_],x=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&p.push(y,S,M),(g!==n-1||l<Math.PI)&&p.push(S,x,M)}this.setIndex(p),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Sl=class s extends Yi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},dr=class s extends ft{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],f=new P,p=new P,d=new P;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=i;g++){let _=g/i*r;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=i;m++){let g=(i+1)*v+m-1,_=(i+1)*(v-1)+m-1,y=(i+1)*(v-1)+m,S=(i+1)*v+m;l.push(g,_,S),l.push(_,y,S)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Ml=class s extends ft{constructor(e=1,t=.4,n=64,i=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:a},n=Math.floor(n),i=Math.floor(i);let o=[],l=[],c=[],h=[],u=new P,f=new P,p=new P,d=new P,v=new P,m=new P,g=new P;for(let y=0;y<=n;++y){let S=y/n*r*Math.PI*2;_(S,r,a,e,p),_(S+.01,r,a,e,d),m.subVectors(d,p),g.addVectors(d,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let x=0;x<=i;++x){let M=x/i*Math.PI*2,E=-t*Math.cos(M),C=t*Math.sin(M);u.x=p.x+(E*g.x+C*v.x),u.y=p.y+(E*g.y+C*v.y),u.z=p.z+(E*g.z+C*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(x/i)}}for(let y=1;y<=n;y++)for(let S=1;S<=i;S++){let x=(i+1)*(y-1)+(S-1),M=(i+1)*y+(S-1),E=(i+1)*y+S,C=(i+1)*(y-1)+S;o.push(x,M,C),o.push(M,E,C)}function _(y,S,x,M,E){let C=Math.cos(y),N=Math.sin(y),R=x/S*y,j=Math.cos(R);E.x=M*(2+j)*.5*C,E.y=M*(2+j)*N*.5,E.z=M*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},bl=class s extends ft{constructor(e=new Ea(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new le,h=new P,u=[],f=[],p=[],d=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],_=a.binormals[m];for(let y=0;y<=i;y++){let S=y/i*Math.PI*2,x=Math.sin(S),M=-Math.cos(S);l.x=M*g.x+x*_.x,l.y=M*g.y+x*_.y,l.z=M*g.z+x*_.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=i;g++)c.x=m/t,c.y=g/i,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=i;g++){let _=(i+1)*(m-1)+(g-1),y=(i+1)*m+(g-1),S=(i+1)*m+g,x=(i+1)*(m-1)+g;d.push(_,y,x),d.push(y,S,x)}})()})(),this.setIndex(d),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new fl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},wl=class extends ft{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let p=f,d=f+u.count;p<d;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),g=o.getX(p+(v+1)%3);i.fromBufferAttribute(a,m),r.fromBufferAttribute(a,g),um(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;i.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),um(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function um(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var AC=Object.freeze({__proto__:null,BoxGeometry:Tn,CapsuleGeometry:al,CircleGeometry:or,ConeGeometry:ol,CylinderGeometry:Jn,DodecahedronGeometry:ll,EdgesGeometry:cl,ExtrudeGeometry:hr,IcosahedronGeometry:gl,LatheGeometry:vl,OctahedronGeometry:_l,PlaneGeometry:Kn,PolyhedronGeometry:Yi,RingGeometry:yl,ShapeGeometry:xl,SphereGeometry:ur,TetrahedronGeometry:Sl,TorusGeometry:dr,TorusKnotGeometry:Ml,TubeGeometry:bl,WireframeGeometry:wl});function Ss(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(dm(i))i.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(dm(i[0])){let r=[];for(let a=0,o=i.length;a<o;a++)r[a]=i[a].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Zt(s){let e={};for(let t=0;t<s.length;t++){let n=Ss(s[t]);for(let i in n)e[i]=n[i]}return e}function dm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function g1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function vd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var vg={clone:Ss,merge:Zt},v1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=v1,this.fragmentShader=_1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=g1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(i.value);break;case"v2":this.uniforms[n].value=new le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new P().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Tl=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var El=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Al=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Ti=class extends bi{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new We(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Js(s,e){return s&&s.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s):s}function Qo(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var $i=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Cl=class extends $i{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],l=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+i[1]-i[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(i-t),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,y=(-1-p)*m+(1.5+p)*v+.5*d,S=p*m-p*v;for(let x=0;x!==o;++x)r[x]=g*a[h+x]+_*a[c+x]+y*a[l+x]+S*a[u+x];return r}},Rl=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(i-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Pl=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Il=class extends $i{interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(i-t),v=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*d;return r}let f=2*o,p=e-1;for(let d=0;d!==o;++d){let v=a[c+d],m=a[l+d],g=p*f+2*d,_=u[g],y=u[g+1],S=e*f+2*d,x=h[S],M=h[S+1],E=x1(n,t,_,x,i);r[d]=_g(E,v,y,M,m)}return r}};function _g(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function y1(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function x1(s,e,t,n,i){let r=(s-e)/(i-e);for(let a=0;a<8;a++){let o=_g(r,e,t,n,i)-s;if(Math.abs(o)<1e-10)break;let l=y1(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var dn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Js(t,this.TimeBufferType),this.values=Js(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Js(e.times,Array),values:Js(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Qo(e.settings)&&(n.settings={inTangents:Js(e.settings.inTangents,Array),outTangents:Js(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Pl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Cl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Il(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Qo(this.settings)&&(pm(this.settings.inTangents,e),pm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Qo(this.settings)&&(fm(this.settings.inTangents,e),fm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){De("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(i!==void 0&&ox(i))for(let o=0,l=i.length;o!==l;++o){let c=i[o];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(i)l=!0;else{let h=o*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let d=t[h+p];if(d!==t[u+p]||d!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Qo(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function fm(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}dn.prototype.ValueTypeName="",dn.prototype.TimeBufferType=Float32Array,dn.prototype.ValueBufferType=Float32Array,dn.prototype.DefaultInterpolation=2301;var Wi=class extends dn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="bool",Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=2300,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Ll.prototype.ValueTypeName="color";var Nl=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Nl.prototype.ValueTypeName="number";var Dl=class extends $i{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(i-t),c=e*o;for(let h=c+o;c!==h;c+=4)Dt.slerpFlat(r,0,a,c-o,a,c,l);return r}},La=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Dl(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion",La.prototype.InterpolantFactoryMethodSmooth=void 0;var qi=class extends dn{constructor(e,t,n){super(e,t,n)}};qi.prototype.ValueTypeName="string",qi.prototype.ValueBufferType=Array,qi.prototype.DefaultInterpolation=2300,qi.prototype.InterpolantFactoryMethodLinear=void 0,qi.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Fl.prototype.ValueTypeName="vector";var Bl=class{constructor(e,t,n){let i=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&i.onStart!==void 0&&i.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,i.onProgress!==void 0&&i.onProgress(h,o,l),o===l&&(a=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},yg=new Bl,Ul=class{constructor(e){this.manager=e!==void 0?e:yg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Ul.DEFAULT_MATERIAL_NAME="__DEFAULT";var CC=new Ve,RC=new P,PC=new P;var el=new P,tl=new Dt,jn=new P,pr=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(el,tl,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(el,tl,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(el,tl,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Hi=new P,mm=new le,gm=new le,tn=class extends pr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*tr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Ks*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*tr*Math.atan(Math.tan(.5*Ks*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z),Hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Hi.x,Hi.y).multiplyScalar(-e/Hi.z)}getViewSize(e,t){return this.getViewBounds(e,mm,gm),t.subVectors(gm,mm)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Ks*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*i/l,t-=a.offsetY*n/c,i*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Ol=class extends pr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var IC=new Ve,LC=new Ve,NC=new Ve;var fr=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(-90,1,e,t);i.layers=this.layers,this.add(i);let r=new tn(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new tn(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new tn(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new tn(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new tn(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;m=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},zl=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var DC=new P,FC=new Dt,BC=new P,UC=new P,OC=new P;var zC=new P,VC=new Dt,kC=new P,GC=new P;var S1=new RegExp("[\\[\\]\\.:\\/]","g"),_d="[^\\[\\]\\.:\\/]",M1="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",b1=/((?:WC+[\/:])*)/.source.replace("WC",_d),w1=/(WCOD+)?/.source.replace("WCOD",M1),T1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",_d),E1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",_d),A1=new RegExp("^"+b1+w1+T1+E1+"$"),C1=["material","materials","bones","map"],nu=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(S1,"")}static parseTrackName(e){let t=A1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);C1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Le("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void De("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void De("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void De("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[i];if(a===void 0)return void De("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+i+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=nu,pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var HC=new Float32Array(1);var vm=new Ve,Na=class{constructor(e,t,n=0,i=1/0){this.ray=new ji(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return vm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vm),this}intersectObject(e,t=!0,n=[]){return iu(e,this,n,t),n.sort(_m),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)iu(e[i],this,n,t);return n.sort(_m),n}};function _m(s,e){return s.distance-e.distance}function iu(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let a=0,o=r.length;a<o;a++)iu(r[a],e,t,!0)}}var wd=class wd{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};wd.prototype.isMatrix2=!0;var su=wd,WC=new le;var qC=new P,jC=new P,XC=new P,YC=new P,$C=new P,ZC=new P,JC=new P;var KC=new P;var QC=new P,eR=new Ve,tR=new Ve;var nR=new P,iR=new We,sR=new We;var rR=new P,aR=new P,oR=new P;var lR=new P,cR=new pr;var hR=new an;var uR=new P;function yd(s,e,t,n){let i=R1(n);switch(t){case 1021:return s*e;case 1028:case 1029:return s*e/i.components*i.byteLength;case 1030:case 1031:return s*e*2/i.components*i.byteLength;case 1022:return s*e*3/i.components*i.byteLength;case 1023:case 1033:return s*e*4/i.components*i.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(e,8)/2;case 37809:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function R1(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Vg(){let s=null,e=!1,t=null,n=null;function i(r,a){n=s.requestAnimationFrame(i),t(r,a)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function I1(s){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(s.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=s.createBuffer(),u;if(s.bindBuffer(a,h),s.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=s.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=s.SHORT;else if(o instanceof Uint32Array)u=s.UNSIGNED_INT;else if(o instanceof Int32Array)u=s.INT;else if(o instanceof Int8Array)u=s.BYTE;else if(o instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=s.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(s.bindBuffer(o,r),c.length===0)s.bufferSubData(o,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],p=c[u];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let p=c[u];s.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var L1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,N1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,D1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,B1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,U1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,O1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,V1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,k1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,G1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,H1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,W1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,q1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,j1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,X1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,K1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,eS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,tS=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,nS=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,iS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,aS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,oS="gl_FragColor = linearToOutputTexel( gl_FragColor );",lS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,cS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,hS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,uS=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,dS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pS=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,mS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,gS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_S=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,SS=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,MS=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,bS=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,wS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,TS=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ES=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,AS=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CS=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,RS=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,PS=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,IS=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,LS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,NS=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,DS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,US=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,OS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,kS=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,GS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,HS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,WS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qS=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,XS=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,YS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$S=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ZS=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,JS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,KS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,eM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,tM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,iM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,rM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,aM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,oM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,uM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,fM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,mM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,gM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_M=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,yM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,SM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,MM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,TM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,EM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,AM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,CM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,RM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,PM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,IM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,LM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,DM=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,FM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,BM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,UM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,OM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,VM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,kM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,GM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,HM=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,WM=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,qM=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,jM=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,XM=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,YM=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$M=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ZM=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,JM=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,KM=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,QM=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eb=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,nb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ib=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,sb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,rb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ab=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ob=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,cb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Xe={alphahash_fragment:L1,alphahash_pars_fragment:N1,alphamap_fragment:D1,alphamap_pars_fragment:F1,alphatest_fragment:B1,alphatest_pars_fragment:U1,aomap_fragment:O1,aomap_pars_fragment:z1,batching_pars_vertex:V1,batching_vertex:k1,begin_vertex:G1,beginnormal_vertex:H1,bsdfs:W1,iridescence_fragment:q1,bumpmap_pars_fragment:j1,clipping_planes_fragment:X1,clipping_planes_pars_fragment:Y1,clipping_planes_pars_vertex:$1,clipping_planes_vertex:Z1,color_fragment:J1,color_pars_fragment:K1,color_pars_vertex:Q1,color_vertex:eS,common:tS,defaultnormal_vertex:nS,displacementmap_pars_vertex:iS,displacementmap_vertex:sS,emissivemap_fragment:rS,emissivemap_pars_fragment:aS,colorspace_fragment:oS,colorspace_pars_fragment:lS,envmap_fragment:cS,envmap_common_pars_fragment:hS,envmap_pars_fragment:uS,envmap_pars_vertex:dS,envmap_physical_pars_fragment:bS,envmap_vertex:pS,fog_vertex:fS,fog_pars_vertex:mS,fog_fragment:gS,fog_pars_fragment:vS,gradientmap_pars_fragment:_S,lightmap_pars_fragment:yS,lights_lambert_fragment:xS,lights_lambert_pars_fragment:SS,lights_pars_begin:MS,lights_toon_fragment:wS,lights_toon_pars_fragment:TS,lights_phong_fragment:ES,lights_phong_pars_fragment:AS,lights_physical_fragment:CS,lights_physical_pars_fragment:RS,lights_fragment_begin:PS,lights_fragment_maps:IS,lights_fragment_end:LS,lightprobes_pars_fragment:NS,logdepthbuf_fragment:DS,logdepthbuf_pars_fragment:FS,logdepthbuf_pars_vertex:BS,logdepthbuf_vertex:US,map_fragment:OS,map_pars_fragment:zS,map_particle_fragment:VS,map_particle_pars_fragment:kS,metalnessmap_fragment:GS,metalnessmap_pars_fragment:HS,morphinstance_vertex:WS,morphcolor_vertex:qS,morphnormal_vertex:jS,morphtarget_pars_vertex:XS,morphtarget_vertex:YS,normal_fragment_begin:$S,normal_fragment_maps:ZS,normal_pars_fragment:JS,normal_pars_vertex:KS,normal_vertex:QS,normalmap_pars_fragment:eM,clearcoat_normal_fragment_begin:tM,clearcoat_normal_fragment_maps:nM,clearcoat_pars_fragment:iM,iridescence_pars_fragment:sM,opaque_fragment:rM,packing:aM,premultiplied_alpha_fragment:oM,project_vertex:lM,dithering_fragment:cM,dithering_pars_fragment:hM,roughnessmap_fragment:uM,roughnessmap_pars_fragment:dM,shadowmap_pars_fragment:pM,shadowmap_pars_vertex:fM,shadowmap_vertex:mM,shadowmask_pars_fragment:gM,skinbase_vertex:vM,skinning_pars_vertex:_M,skinning_vertex:yM,skinnormal_vertex:xM,specularmap_fragment:SM,specularmap_pars_fragment:MM,tonemapping_fragment:bM,tonemapping_pars_fragment:wM,transmission_fragment:TM,transmission_pars_fragment:EM,uv_pars_fragment:AM,uv_pars_vertex:CM,uv_vertex:RM,worldpos_vertex:PM,background_vert:IM,background_frag:LM,backgroundCube_vert:NM,backgroundCube_frag:DM,cube_vert:FM,cube_frag:BM,depth_vert:UM,depth_frag:OM,distance_vert:zM,distance_frag:VM,equirect_vert:kM,equirect_frag:GM,linedashed_vert:HM,linedashed_frag:WM,meshbasic_vert:qM,meshbasic_frag:jM,meshlambert_vert:XM,meshlambert_frag:YM,meshmatcap_vert:$M,meshmatcap_frag:ZM,meshnormal_vert:JM,meshnormal_frag:KM,meshphong_vert:QM,meshphong_frag:eb,meshphysical_vert:tb,meshphysical_frag:nb,meshtoon_vert:ib,meshtoon_frag:sb,points_vert:rb,points_frag:ab,shadow_vert:ob,shadow_frag:lb,sprite_vert:cb,sprite_frag:hb},fe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},si={basic:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Zt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Zt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new We(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Zt([fe.points,fe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Zt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Zt([fe.common,fe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Zt([fe.sprite,fe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Zt([fe.common,fe.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Zt([fe.lights,fe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};si.physical={uniforms:Zt([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var tc={r:0,b:0,g:0},ub=new Ve,kg=new Oe;function db(s,e,t,n,i,r){let a=new We(0),o,l,c=i===!0?0:1,h=null,u=0,f=null;function p(v){let m=v.isScene===!0?v.background:null;if(m&&m.isTexture){let g=v.backgroundBlurriness>0;m=e.get(m,g)}return m}function d(v,m){v.getRGB(tc,vd(s)),t.buffers.color.setClear(tc.r,tc.g,tc.b,m,r)}return{getClearColor:function(){return a},setClearColor:function(v,m=1){a.set(v),c=m,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:function(v){let m=!1,g=p(v);g===null?d(a,c):g&&g.isColor&&(d(g,1),m=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(v,m){let g=p(m);g&&g.isCubeTexture?(l===void 0&&(l=new Ft(new Tn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ss(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ub.makeRotationFromEuler(m.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(kg),l.material.toneMapped=Qe.getTransfer(g.colorSpace)!==ht,h===g&&u===g.version&&f===s.toneMapping||(l.material.needsUpdate=!0,h=g,u=g.version,f=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new Ft(new Kn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ss(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:gr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,o.material.toneMapped=Qe.getTransfer(g.colorSpace)!==ht,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),h===g&&u===g.version&&f===s.toneMapping||(o.material.needsUpdate=!0,h=g,u=g.version,f=s.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function pb(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=c(null),r=i,a=!1;function o(g){return s.bindVertexArray(g)}function l(g){return s.deleteVertexArray(g)}function c(g){let _=[],y=[],S=[];for(let x=0;x<t;x++)_[x]=0,y[x]=0,S[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:S,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let _=0,y=g.length;_<y;_++)g[_]=0}function u(g){f(g,0)}function f(g,_){let y=r.newAttributes,S=r.enabledAttributes,x=r.attributeDivisors;y[g]=1,S[g]===0&&(s.enableVertexAttribArray(g),S[g]=1),x[g]!==_&&(s.vertexAttribDivisor(g,_),x[g]=_)}function p(){let g=r.newAttributes,_=r.enabledAttributes;for(let y=0,S=_.length;y<S;y++)_[y]!==g[y]&&(s.disableVertexAttribArray(y),_[y]=0)}function d(g,_,y,S,x,M,E){E===!0?s.vertexAttribIPointer(g,_,y,x,M):s.vertexAttribPointer(g,_,y,S,x,M)}function v(){m(),a=!0,r!==i&&(r=i,o(r.object))}function m(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(g,_,y,S,x){let M=!1,E=(function(C,N,R,j){let B=j.wireframe===!0,F=n[N.id];F===void 0&&(F={},n[N.id]=F);let U=C.isInstancedMesh===!0?C.id:0,V=F[U];V===void 0&&(V={},F[U]=V);let O=V[R.id];O===void 0&&(O={},V[R.id]=O);let z=O[B];return z===void 0&&(z=c(s.createVertexArray()),O[B]=z),z})(g,S,y,_);r!==E&&(r=E,o(r.object)),M=(function(C,N,R,j){let B=r.attributes,F=N.attributes,U=0,V=R.getAttributes();for(let O in V)if(V[O].location>=0){let z=B[O],k=F[O];if(k===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(k=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(k=C.instanceColor)),z===void 0||z.attribute!==k||k&&z.data!==k.data)return!0;U++}return r.attributesNum!==U||r.index!==j})(g,S,y,x),M&&(function(C,N,R,j){let B={},F=N.attributes,U=0,V=R.getAttributes();for(let O in V)if(V[O].location>=0){let z=F[O];z===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(z=C.instanceColor));let k={};k.attribute=z,z&&z.data&&(k.data=z.data),B[O]=k,U++}r.attributes=B,r.attributesNum=U,r.index=j})(g,S,y,x),x!==null&&e.update(x,s.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(C,N,R,j){h();let B=j.attributes,F=R.getAttributes(),U=N.defaultAttributeValues;for(let V in F){let O=F[V];if(O.location>=0){let z=B[V];if(z===void 0&&(V==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),V==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let k=z.normalized,Y=z.itemSize,re=e.get(z);if(re===void 0)continue;let he=re.buffer,q=re.type,$=re.bytesPerElement,ae=q===s.INT||q===s.UNSIGNED_INT||z.gpuType===bu;if(z.isInterleavedBufferAttribute){let oe=z.data,me=oe.isInterleavedBuffer===!0?oe.stride:oe.itemSize,ue=z.offset;if(oe.isInstancedInterleavedBuffer||oe.isInstancedBufferAttribute){for(let Ae=0;Ae<O.locationSize;Ae++)f(O.location+Ae,oe.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=oe.meshPerAttribute*oe.count)}else for(let Ae=0;Ae<O.locationSize;Ae++)u(O.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,he);for(let Ae=0;Ae<O.locationSize;Ae++)d(O.location+Ae,Y/O.locationSize,q,k,me*$,(ue+Y/O.locationSize*Ae)*$,ae)}else{if(z.isInstancedBufferAttribute){for(let oe=0;oe<O.locationSize;oe++)f(O.location+oe,z.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let oe=0;oe<O.locationSize;oe++)u(O.location+oe);s.bindBuffer(s.ARRAY_BUFFER,he);for(let oe=0;oe<O.locationSize;oe++)d(O.location+oe,Y/O.locationSize,q,k,Y*$,Y/O.locationSize*oe*$,ae)}}else if(U!==void 0){let k=U[V];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(O.location,k);break;case 3:s.vertexAttrib3fv(O.location,k);break;case 4:s.vertexAttrib4fv(O.location,k);break;default:s.vertexAttrib1fv(O.location,k)}}}}p()})(g,_,y,S),x!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let _=n[g];for(let y in _){let S=_[y];for(let x in S){let M=S[x];for(let E in M)l(M[E].object),delete M[E];delete S[x]}}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let y in _){let S=_[y];for(let x in S){let M=S[x];for(let E in M)l(M[E].object),delete M[E];delete S[x]}}delete n[g.id]},releaseStatesOfObject:function(g){for(let _ in n){let y=n[_],S=g.isInstancedMesh===!0?g.id:0,x=y[S];if(x!==void 0){for(let M in x){let E=x[M];for(let C in E)l(E[C].object),delete E[C];delete x[M]}delete y[S],Object.keys(y).length===0&&delete n[_]}}},releaseStatesOfProgram:function(g){for(let _ in n){let y=n[_];for(let S in y){let x=y[S];if(x[g.id]===void 0)continue;let M=x[g.id];for(let E in M)l(M[E].object),delete M[E];delete x[g.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function fb(s,e,t){let n;this.setMode=function(i){n=i},this.render=function(i,r){s.drawArrays(n,i,r),t.update(r,n,1)},this.renderInstances=function(i,r,a){a!==0&&(s.drawArraysInstanced(n,i,r,a),t.update(r,n,a))},this.renderMultiDraw=function(i,r,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,i,0,r,0,a);let o=0;for(let l=0;l<a;l++)o+=r[l];t.update(o,n,1)}}function mb(s,e,t,n){let i;function r(h){if(h==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(Le("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,textureFormatReadable:function(h){return h===Ai||n.convert(h)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Bn&&h!==Ei&&!u&&n.convert(h)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:s.getParameter(s.MAX_SAMPLES),samples:s.getParameter(s.SAMPLES)}}function gb(s){let e=this,t=null,n=0,i=!1,r=!1,a=new rn,o=new Oe,l={value:null,needsUpdate:!1};function c(h,u,f,p){let d=h!==null?h.length:0,v=null;if(d!==0){if(v=l.value,p!==!0||v===null){let m=f+4*d,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,y=f;_!==d;++_,y+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||i;return i=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,d=h.clipIntersection,v=h.clipShadows,m=s.get(h);if(!i||p===null||p.length===0||r&&!v)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=r?0:n,_=4*g,y=m.clippingState||null;l.value=y,y=c(p,u,_,f);for(let S=0;S!==_;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=g}}}kg.set(-1,0,0,0,1,0,0,0,1);var ka=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new xa(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},i=new Tn(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:gs});r.uniforms.tEquirect.value=t;let a=new Ft(i,r),o=t.minFilter;return t.minFilter===Ji&&(t.minFilter=En),new fr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}};var vb=new P,_b=new We,ic=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fr(1,10,null),this._boxMesh=new Ft(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:a=256,position:o=vb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(_b));let m=new fr(n,i,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,pd(e))}_fromTexture(e,t){e.mapping===Ba||e.mapping===_r?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xg(e,!1,!1),n=Math.log2(e)-3;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ba||e.mapping===_r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Mg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=yb(),this._integrationMaterial=xb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/16);for(let a=0;a<=n;a++){let o=s.lodToRoughness(a,n);if(a>n-3)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;i.roughness.value=o,i.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Sb());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function xg(s,e,t){return new ka(s,{minFilter:Ji,generateMipmaps:e,type:ni,colorSpace:Kl,depthBuffer:t})}function Ga(s,e,t){return new Qn({name:s,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:$t,blending:gs,depthTest:!1,depthWrite:!1})}function yb(){return Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES 256u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function xb(){return Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Sb(){return Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES 20
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Sg(){return Ga("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Mg(){return Ga("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Mb(s){let e=new WeakMap,t=new WeakMap,n=null;function i(o,l){return l===Gl?o.mapping=Ba:l===Hl&&(o.mapping=_r),o}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===Gl||h===Hl,f=h===Ba||h===_r;if(u||f){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new ic(s)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return u&&v&&v.height>0||f&&v&&(function(m){let g=0,_=6;for(let y=0;y<_;y++)m[y]!==void 0&&g++;return g===_})(v)?(n===null&&(n=new ic(s)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",a),p.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Gl||h===Hl){if(e.has(c))return i(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new ka(u.height);return f.fromEquirectangularTexture(s,c),e.set(c,f),c.addEventListener("dispose",r),i(f.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function bb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&ra("WebGLRenderer: "+n+" extension not supported."),i}}}function wb(s,e,t,n){let i={},r=new WeakMap,a=new FinalizationRegistry(h=>delete i[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",o),delete i[h.id],a.unregister(h);let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,p=0;if(f===void 0)return;let d=u!==null?u.array.length:f.array.length/3-1,v=new(f.count>=65535?fa:pa)(6*Math.ceil(d/3),1),m=v.array;if(u!==null){let _=u.array;p=u.version;for(let y=0,S=0;y<d;y+=3){let x=_[y+0],M=_[y+1],E=_[y+2];m[S++]=x,m[S++]=M,m[S++]=M,m[S++]=E,m[S++]=E,m[S++]=x}}else{p=f.version;for(let _=0,y=0;_<d;_+=3){let S=_+0,x=_+1,M=_+2;m[y++]=S,m[y++]=x,m[y++]=x,m[y++]=M,m[y++]=M,m[y++]=S}}v.version=p;let g=r.get(h);g&&e.remove(g),r.set(h,v)}return{get:function(h,u){return i[u.id]!==void 0||(u.addEventListener("dispose",o),i[u.id]=new WeakRef(u),a.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)e.update(u[f],s.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)},dispose:function(){for(let h in i){let u=i[h].deref();u!==void 0&&l(u)}}}}function Tb(s,e,t){let n,i,r;this.setMode=function(a){n=a},this.setIndex=function(a){i=a.type,r=a.bytesPerElement},this.render=function(a,o){s.drawElements(n,o,i,a*r),t.update(o,n,1)},this.renderInstances=function(a,o,l){l!==0&&(s.drawElementsInstanced(n,o,i,a*r,l),t.update(o,n,l))},this.renderMultiDraw=function(a,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,i,a,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];t.update(c,n,1)}}function Eb(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:De("WebGLInfo: Unknown draw mode:",n)}}}}function Ab(s,e,t){let n=new WeakMap,i=new ct;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),d===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let x=new Float32Array(y*S*4*h),M=new ua(x,y,S,h);M.type=Ei,M.needsUpdate=!0;let E=4*_;for(let C=0;C<h;C++){let N=v[C],R=m[C],j=g[C],B=y*S*4*C;for(let F=0;F<N.count;F++){let U=F*E;f===!0&&(i.fromBufferAttribute(N,F),x[B+U+0]=i.x,x[B+U+1]=i.y,x[B+U+2]=i.z,x[B+U+3]=0),p===!0&&(i.fromBufferAttribute(R,F),x[B+U+4]=i.x,x[B+U+5]=i.y,x[B+U+6]=i.z,x[B+U+7]=0),d===!0&&(i.fromBufferAttribute(j,F),x[B+U+8]=i.x,x[B+U+9]=i.y,x[B+U+10]=i.z,x[B+U+11]=j.itemSize===4?i.w:1)}}u={count:h,texture:M,size:new le(y,S)},n.set(a,u),a.addEventListener("dispose",function C(){M.dispose(),n.delete(a),a.removeEventListener("dispose",C)})}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let f=0;for(let d=0;d<l.length;d++)f+=l[d];let p=a.morphTargetsRelative?1:1-f;o.getUniforms().setValue(s,"morphTargetBaseInfluence",p),o.getUniforms().setValue(s,"morphTargetInfluences",l)}o.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function Cb(s,e,t,n,i){let r=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=i.render.frame,c=o.geometry,h=e.get(o,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),r.get(o)!==l&&(t.update(o.instanceMatrix,s.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,s.ARRAY_BUFFER),r.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h},dispose:function(){r=new WeakMap}}}var Rb={[gu]:"LINEAR_TONE_MAPPING",[vu]:"REINHARD_TONE_MAPPING",[_u]:"CINEON_TONE_MAPPING",[yu]:"ACES_FILMIC_TONE_MAPPING",[Su]:"AGX_TONE_MAPPING",[Mu]:"NEUTRAL_TONE_MAPPING",[xu]:"CUSTOM_TONE_MAPPING"};function Pb(s,e,t,n,i,r){let a=new fn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ft;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let u=new Tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Ft(h,u),p=new Ol(-1,1,1,-1,0,1),d,v=null,m=null,g=!1,_=null,y=[],S=!1;this.setSize=function(x,M){a.setSize(x,M),o!==null&&o.setSize(x,M),l!==null&&l.setSize(x,M);for(let E=0;E<y.length;E++){let C=y[E];C.setSize&&C.setSize(x,M)}},this.setEffects=function(x){y=x,S=y.length>0&&y[0].isRenderPass===!0;let M=a.width,E=a.height;y.length>0&&o===null&&(o=new fn(M,E,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new fn(M,E,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let C=i===!0&&y.some(N=>N.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new wi(M,E),r===!0&&(c.format=Qi,c.type=vs)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let N=0;N<y.length;N++){let R=y[N];R.setSize&&R.setSize(M,E),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(x,M){if(g||x.toneMapping===ti&&y.length===0)return!1;if(_=M,M!==null){let E=M.width,C=M.height;a.width===E&&a.height===C||this.setSize(E,C)}return S===!1&&x.setRenderTarget(a),d=x.toneMapping,x.toneMapping=ti,!0},this.hasRenderPass=function(){return S},this.end=function(x,M){x.toneMapping=d,g=!0;let E=a,C=o;for(let N=0;N<y.length;N++){let R=y[N];R.enabled!==!1&&(R.render(x,C,E,M),R.needsSwap!==!1&&(E=C,C=C===o?l:o))}if(v!==x.outputColorSpace||m!==x.toneMapping){v=x.outputColorSpace,m=x.toneMapping,u.defines={},Qe.getTransfer(v)===ht&&(u.defines.SRGB_TRANSFER="");let N=Rb[m];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(_),x.render(f,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Gg=new nn,Hg=new wi(1,1),Wg=new Sa(1),qg=new ua,jg=new sl,Xg=new xa,bg=[],wg=[],Tg=new Float32Array(16),Eg=new Float32Array(9),Ag=new Float32Array(4);function Mr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=bg[i];if(r===void 0&&(r=new Float32Array(i),bg[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function rc(s,e){let t=wg[e];t===void 0&&(t=new Int32Array(e),wg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Ib(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Lb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function Nb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function Db(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function Fb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Bt(t,n))return;Ag.set(n),s.uniformMatrix2fv(this.addr,!1,Ag),Ut(t,n)}}function Bb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Bt(t,n))return;Eg.set(n),s.uniformMatrix3fv(this.addr,!1,Eg),Ut(t,n)}}function Ub(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Bt(t,n))return;Tg.set(n),s.uniformMatrix4fv(this.addr,!1,Tg),Ut(t,n)}}function Ob(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function zb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function Vb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function kb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function Gb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Hb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function Wb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function qb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function ac(s){return s.version===0&&(s.compareFunction=cd,s.needsUpdate=!0),s}function jb(s,e,t){let n=this.cache,i=t.allocateTextureUnit(),r;n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),r=this.type===s.SAMPLER_2D_SHADOW?ac(Hg):Gg,t.setTexture2D(e||r,i)}function Xb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||jg,i)}function Yb(s,e,t){let n=this.cache,i=t.allocateTextureUnit(),r;n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),r=this.type===s.SAMPLER_CUBE_SHADOW?ac(Wg):Xg,t.setTextureCube(e||r,i)}function $b(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||qg,i)}function Zb(s){switch(s){case 5126:return Ib;case 35664:return Lb;case 35665:return Nb;case 35666:return Db;case 35674:return Fb;case 35675:return Bb;case 35676:return Ub;case 5124:case 35670:return Ob;case 35667:case 35671:return zb;case 35668:case 35672:return Vb;case 35669:case 35673:return kb;case 5125:return Gb;case 36294:return Hb;case 36295:return Wb;case 36296:return qb;case 35678:case 36198:case 36298:case 36306:case 35682:return jb;case 35679:case 36299:case 36307:return Xb;case 35680:case 36300:case 36308:case 36293:return Yb;case 36289:case 36303:case 36311:case 36292:return $b}}function Jb(s,e){s.uniform1fv(this.addr,e)}function Kb(s,e){let t=Mr(e,this.size,2);s.uniform2fv(this.addr,t)}function Qb(s,e){let t=Mr(e,this.size,3);s.uniform3fv(this.addr,t)}function ew(s,e){let t=Mr(e,this.size,4);s.uniform4fv(this.addr,t)}function tw(s,e){let t=Mr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function nw(s,e){let t=Mr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function iw(s,e){let t=Mr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function sw(s,e){s.uniform1iv(this.addr,e)}function rw(s,e){s.uniform2iv(this.addr,e)}function aw(s,e){s.uniform3iv(this.addr,e)}function ow(s,e){s.uniform4iv(this.addr,e)}function lw(s,e){s.uniform1uiv(this.addr,e)}function cw(s,e){s.uniform2uiv(this.addr,e)}function hw(s,e){s.uniform3uiv(this.addr,e)}function uw(s,e){s.uniform4uiv(this.addr,e)}function dw(s,e,t){let n=this.cache,i=e.length,r=rc(t,i),a;Bt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r)),a=this.type===s.SAMPLER_2D_SHADOW?ac(Hg):Gg;for(let o=0;o!==i;++o)t.setTexture2D(e[o]||a,r[o])}function pw(s,e,t){let n=this.cache,i=e.length,r=rc(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||jg,r[a])}function fw(s,e,t){let n=this.cache,i=e.length,r=rc(t,i),a;Bt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r)),a=this.type===s.SAMPLER_CUBE_SHADOW?ac(Wg):Xg;for(let o=0;o!==i;++o)t.setTextureCube(e[o]||a,r[o])}function mw(s,e,t){let n=this.cache,i=e.length,r=rc(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||qg,r[a])}function gw(s){switch(s){case 5126:return Jb;case 35664:return Kb;case 35665:return Qb;case 35666:return ew;case 35674:return tw;case 35675:return nw;case 35676:return iw;case 5124:case 35670:return sw;case 35667:case 35671:return rw;case 35668:case 35672:return aw;case 35669:case 35673:return ow;case 5125:return lw;case 36294:return cw;case 36295:return hw;case 36296:return uw;case 35678:case 36198:case 36298:case 36306:case 35682:return dw;case 35679:case 36299:case 36307:return pw;case 35680:case 36300:case 36308:case 36293:return fw;case 36289:case 36303:case 36311:case 36292:return mw}}var Ad=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zb(t.type)}},Cd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gw(t.type)}},Rd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},Td=/(\w+)(\])?(\[|\.)?/g;function Cg(s,e){s.seq.push(e),s.map[e.id]=e}function vw(s,e,t){let n=s.name,i=n.length;for(Td.lastIndex=0;;){let r=Td.exec(n),a=Td.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===i){Cg(t,c===void 0?new Ad(o,s,e):new Cd(o,s,e));break}{let h=t.map[o];h===void 0&&(h=new Rd(o),Cg(t,h)),t=h}}}var Sr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a);vw(o,e.getUniformLocation(t,o.name),this)}let i=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(a):r.push(a);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Rg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var _w=0;function yw(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var Pg=new Oe;function xw(s){Qe._getMatrix(Pg,Qe.workingColorSpace,s);let e=`mat3( ${Pg.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case ad:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function Ig(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=(s.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+yw(s.getShaderSource(e),a)}return i}function Sw(s,e){let t=xw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Mw={[gu]:"Linear",[vu]:"Reinhard",[_u]:"Cineon",[yu]:"ACESFilmic",[Su]:"AgX",[Mu]:"Neutral",[xu]:"Custom"};function bw(s,e){let t=Mw[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var nc=new P;function ww(){return Qe.getLuminanceCoefficients(nc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${nc.x.toFixed(4)}, ${nc.y.toFixed(4)}, ${nc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Tw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Ew(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Aw(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function Va(s){return s!==""}function Lg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ng(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Cw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pd(s){return s.replace(Cw,Rw)}function Rw(s,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Pd(t)}var Pw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dg(s){return s.replace(Pw,Iw)}function Iw(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Fg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Lw={[Da]:"SHADOWMAP_TYPE_PCF",[mr]:"SHADOWMAP_TYPE_VSM"};function Nw(s){return Lw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Dw={[_r]:"ENVMAP_MODE_REFRACTION"};function Fw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Dw[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Bw={[Gm]:"ENVMAP_BLENDING_MULTIPLY",[Hm]:"ENVMAP_BLENDING_MIX",[Wm]:"ENVMAP_BLENDING_ADD"};function Uw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Bw[s.combine]||"ENVMAP_BLENDING_NONE"}function Ow(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Nw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Fw(t),u=Uw(t),f=Tw(t),p=Ew(r),d=i.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Va).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Va).join(`
`),m.length>0&&(m+=`
`)):(v=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),m=[Fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ti?bw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,Sw("linearToOutputTexel",t.outputColorSpace),ww(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),a=Pd(a),a=Lg(a,t),a=Ng(a,t),o=Pd(o),o=Lg(o,t),o=Ng(o,t),a=Dg(a),o=Dg(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===hd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===hd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,y=g+m+o,S=Rg(i,i.VERTEX_SHADER,_),x=Rg(i,i.FRAGMENT_SHADER,y);function M(R){if(s.debug.checkShaderErrors){let j=i.getProgramInfoLog(d)||"",B=i.getShaderInfoLog(S)||"",F=i.getShaderInfoLog(x)||"",U=j.trim(),V=B.trim(),O=F.trim(),z=!0,k=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,S,x);else{let Y=Ig(i,S,"vertex"),re=Ig(i,x,"fragment");De("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+Y+`
`+re)}else U!==""?Le("WebGLProgram: Program Info Log:",U):V!==""&&O!==""||(k=!1);k&&(R.diagnostics={runnable:z,programLog:U,vertexShader:{log:V,prefix:v},fragmentShader:{log:O,prefix:m}})}i.deleteShader(S),i.deleteShader(x),E=new Sr(i,d),C=Aw(i,d)}let E,C;i.attachShader(d,S),i.attachShader(d,x),t.index0AttributeName!==void 0?i.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d),this.getUniforms=function(){return E===void 0&&M(this),E},this.getAttributes=function(){return C===void 0&&M(this),C};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(d,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=_w++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=x,this}var zw=0,Id=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Ld(e),t.set(e,n)),n}},Ld=class{constructor(e){this.id=zw++,this.code=e,this.usedTimes=0}};function Vw(s){return s===_s||s===Zl||s===Jl}function kw(s,e,t,n,i,r){let a=new ir,o=new Id,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,m,g,_,y){let S=g.fog,x=_.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?g.environment:null,E=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,C=e.get(d.envMap||M,E),N=f[d.type],R=n.precision;d.precision!==null&&(R=n.getMaxPrecision(d.precision),R!==d.precision&&Le("WebGLProgram.getParameters:",d.precision,"not supported, using",R,"instead."));let j=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,B=j!==void 0?j.length:0,F,U,V,O,z=0;if(x.morphAttributes.position!==void 0&&(z=1),x.morphAttributes.normal!==void 0&&(z=2),x.morphAttributes.color!==void 0&&(z=3),N){let Tt=si[N];F=Tt.vertexShader,U=Tt.fragmentShader}else{F=d.vertexShader,U=d.fragmentShader;let Tt=o.getVertexShaderStage(d),qt=o.getFragmentShaderStage(d);o.update(d,Tt,qt),V=Tt.id,O=qt.id}let k=s.getRenderTarget(),Y=s.state.buffers.depth.getReversed(),re=_.isInstancedMesh===!0,he=_.isBatchedMesh===!0,q=!!d.map,$=!!d.matcap,ae=!!C,oe=ae&&C.isPMREMTexture===!0,me=!!d.aoMap,ue=!!d.lightMap,Ae=!!d.bumpMap&&d.wireframe===!1,Ne=!!d.normalMap,Fe=!!d.displacementMap,ie=!!d.emissiveMap,ce=!!d.metalnessMap,L=!!d.roughnessMap,Q=d.anisotropy>0,T=d.clearcoat>0,b=d.diffuseRoughness>0,I=d.dispersion>0,X=d.retroreflectivity>0,W=d.iridescence>0,J=d.sheen>0,ne=d.transmission>0,D=Q&&!!d.anisotropyMap,te=T&&!!d.clearcoatMap,pe=T&&!!d.clearcoatNormalMap,_e=T&&!!d.clearcoatRoughnessMap,se=b&&!!d.diffuseRoughnessMap,Ge=W&&!!d.iridescenceMap,xe=W&&!!d.iridescenceThicknessMap,be=J&&!!d.sheenColorMap,ot=J&&!!d.sheenRoughnessMap,et=!!d.specularMap,ve=!!d.specularColorMap,Re=!!d.specularIntensityMap,je=ne&&!!d.transmissionMap,wt=ne&&!!d.thicknessMap,lt=!!d.gradientMap,_t=!!d.alphaMap,yt=d.alphaTest>0,Te=!!d.alphaHash,Ze=!!d.extensions,$e=ti;d.toneMapped&&(k!==null&&k.isXRRenderTarget!==!0||($e=s.toneMapping));let Wt=oe?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,zt={shaderID:N,shaderType:d.type,shaderName:d.name,vertexShader:F,fragmentShader:U,defines:d.defines,customVertexShaderID:V,customFragmentShaderID:O,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:R,batching:he,batchingColor:he&&_._colorsTexture!==null,instancing:re,instancingColor:re&&_.instanceColor!==null,instancingMorph:re&&_.morphTexture!==null,outputColorSpace:k===null?s.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:q,matcap:$,envMap:ae,envMapMode:ae&&C.mapping,envMapPMREM:oe,envMapMaxLod:oe?Wt.length-1:null,envMapSize:oe?Wt[0].width:null,aoMap:me,lightMap:ue,bumpMap:Ae,normalMap:Ne,displacementMap:Fe,emissiveMap:ie,normalMapObjectSpace:Ne&&d.normalMapType===tg,normalMapTangentSpace:Ne&&d.normalMapType===rd,packedNormalMap:Ne&&d.normalMapType===rd&&Vw(d.normalMap.format),metalnessMap:ce,roughnessMap:L,anisotropy:Q,anisotropyMap:D,clearcoat:T,clearcoatMap:te,clearcoatNormalMap:pe,clearcoatRoughnessMap:_e,diffuseRoughness:b,diffuseRoughnessMap:se,dispersion:I,retroreflection:X,iridescence:W,iridescenceMap:Ge,iridescenceThicknessMap:xe,sheen:J,sheenColorMap:be,sheenRoughnessMap:ot,specularMap:et,specularColorMap:ve,specularIntensityMap:Re,transmission:ne,transmissionMap:je,thicknessMap:wt,gradientMap:lt,opaque:d.transparent===!1&&d.blending===Fa&&d.alphaToCoverage===!1,alphaMap:_t,alphaTest:yt,alphaHash:Te,combine:d.combine,mapUv:q&&p(d.map.channel),aoMapUv:me&&p(d.aoMap.channel),lightMapUv:ue&&p(d.lightMap.channel),bumpMapUv:Ae&&p(d.bumpMap.channel),normalMapUv:Ne&&p(d.normalMap.channel),displacementMapUv:Fe&&p(d.displacementMap.channel),emissiveMapUv:ie&&p(d.emissiveMap.channel),metalnessMapUv:ce&&p(d.metalnessMap.channel),roughnessMapUv:L&&p(d.roughnessMap.channel),anisotropyMapUv:D&&p(d.anisotropyMap.channel),clearcoatMapUv:te&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:pe&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:Ge&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(d.sheenRoughnessMap.channel),specularMapUv:et&&p(d.specularMap.channel),specularColorMapUv:ve&&p(d.specularColorMap.channel),specularIntensityMapUv:Re&&p(d.specularIntensityMap.channel),transmissionMapUv:je&&p(d.transmissionMap.channel),thicknessMapUv:wt&&p(d.thicknessMap.channel),alphaMapUv:_t&&p(d.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Ne||Q),vertexNormals:!!x.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!x.attributes.uv&&(q||_t),fog:!!S,useFog:d.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||x.attributes.normal===void 0&&Ne===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:z,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:y.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:s.shadowMap.enabled&&m.length>0,shadowMapType:s.shadowMap.type,toneMapping:$e,decodeVideoTexture:q&&d.map.isVideoTexture===!0&&Qe.getTransfer(d.map.colorSpace)===ht,decodeVideoTextureEmissive:ie&&d.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(d.emissiveMap.colorSpace)===ht,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ei,flipSided:d.side===$t,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ze&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&d.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let m in d.defines)v.push(m),v.push(d.defines[m]);return d.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapPMREM),m.push(g.envMapMaxLod),m.push(g.envMapSize),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.diffuseRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.numSunLights),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numSunLightShadows),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.numLightProbeGrids),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(v,d),(function(m,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),m.push(a.mask)})(v,d),v.push(s.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],m;if(v){let g=si[v];m=vg.clone(g.uniforms)}else m=d.uniforms;return m},acquireProgram:function(d,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new Ow(s,v,d,i),c.push(m),h.set(v,m)),m},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function Gw(){let s=new WeakMap;return{has:function(e){return s.has(e)},get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function Hw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Bg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Ug(){let s=[],e=0,t=[],n=[],i=[];function r(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,f){let p=s[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:r(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:f},s[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=r(o),p.groupOrder=h,p.renderOrder=o.renderOrder,p.z=u,p.group=f),e++,p}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(o,l,c,h,u,f,p){p.reversedDepth===!0&&(u=-u);let d=a(o,l,c,h,u,f);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(o,l,c,h,u,f){let p=a(o,l,c,h,u,f);c.transmission>0?n.unshift(p):c.transparent===!0?i.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=s.length;o<l;o++){let c=s[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||Hw),n.length>1&&n.sort(l||Bg),i.length>1&&i.sort(l||Bg)}}}function Ww(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new Ug,s.set(e,[i])):t>=n.length?(i=new Ug,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function qw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new We};break;case"SpotLight":t={position:new P,direction:new P,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new P,halfWidth:new P,halfHeight:new P}}return s[e.id]=t,t}}}function jw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return s[e.id]=t,t}}}var Xw=0;function Yw(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function $w(s){let e=new qw,t=jw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new P);let i=new P,r=new Ve,a=new Ve;return{setup:function(o){let l=0,c=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let u=0,f=0,p=0,d=0,v=0,m=0,g=0,_=0,y=0,S=0,x=0,M=0,E=0,C=0;o.sort(Yw);for(let R=0,j=o.length;R<j;R++){let B=o[R],F=B.color,U=B.intensity,V=B.distance,O=null;if(B.shadow&&B.shadow.map&&(O=B.shadow.map.texture.format===_s?B.shadow.map.texture:B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)l+=F.r*U,c+=F.g*U,h+=F.b*U;else if(B.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(B.sh.coefficients[z],U);C++}else if(B.isSunLight){let z=e.get(B);if(z.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let k=B.shadow,Y=t.get(B);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[f]=Y,n.sunShadowMap[f]=O;let re=k.getViewportCount();for(let he=0;he<re;he++)n.sunShadowMatrix[p+he]=k.getMatrix(he),n.sunShadowCascade[p+he]=k._cascadeData[he];p+=re,f++}n.sun[u]=z,u++}else if(B.isDirectionalLight){let z=e.get(B);if(z.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let k=B.shadow,Y=t.get(B);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=B.shadow.matrix,y++}n.directional[d]=z,d++}else if(B.isSpotLight){let z=e.get(B);z.position.setFromMatrixPosition(B.matrixWorld),z.color.copy(F).multiplyScalar(U),z.distance=V,z.coneCos=Math.cos(B.angle),z.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),z.decay=B.decay,n.spot[m]=z;let k=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,k.updateMatrices(B),B.castShadow&&E++),n.spotLightMatrix[m]=k.matrix,B.castShadow){let Y=t.get(B);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.spotShadow[m]=Y,n.spotShadowMap[m]=O,x++}m++}else if(B.isRectAreaLight){let z=e.get(B);z.color.copy(F).multiplyScalar(U),z.halfWidth.set(.5*B.width,0,0),z.halfHeight.set(0,.5*B.height,0),n.rectArea[g]=z,g++}else if(B.isPointLight){let z=e.get(B);if(z.color.copy(B.color).multiplyScalar(B.intensity),z.distance=B.distance,z.decay=B.decay,B.castShadow){let k=B.shadow,Y=t.get(B);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,n.pointShadow[v]=Y,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=B.shadow.matrix,S++}n.point[v]=z,v++}else if(B.isHemisphereLight){let z=e.get(B);z.skyColor.copy(B.color).multiplyScalar(U),z.groundColor.copy(B.groundColor).multiplyScalar(U),n.hemi[_]=z,_++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let N=n.hash;N.sunLength===u&&N.directionalLength===d&&N.pointLength===v&&N.spotLength===m&&N.rectAreaLength===g&&N.hemiLength===_&&N.numSunShadows===f&&N.numDirectionalShadows===y&&N.numPointShadows===S&&N.numSpotShadows===x&&N.numSpotMaps===M&&N.numLightProbes===C||(n.sun.length=u,n.directional.length=d,n.spot.length=m,n.rectArea.length=g,n.point.length=v,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,N.sunLength=u,N.directionalLength=d,N.pointLength=v,N.spotLength=m,N.rectAreaLength=g,N.hemiLength=_,N.numSunShadows=f,N.numDirectionalShadows=y,N.numPointShadows=S,N.numSpotShadows=x,N.numSpotMaps=M,N.numLightProbes=C,n.version=Xw++)},setupView:function(o,l){let c=0,h=0,u=0,f=0,p=0,d=0,v=l.matrixWorldInverse;for(let m=0,g=o.length;m<g;m++){let _=o[m];if(_.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),c++}else if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),h++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),f++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),a.identity(),r.copy(_.matrixWorld),r.premultiply(v),a.extractRotation(r),y.halfWidth.set(.5*_.width,0,0),y.halfHeight.set(0,.5*_.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),u++}else if(_.isHemisphereLight){let y=n.hemi[d];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),d++}}},state:n}}function Og(s){let e=new $w(s),t=[],n=[],i=[],r={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(a){r.camera=a,t.length=0,n.length=0,i.length=0},state:r,setupLights:function(){e.setup(t),i.sort((a,o)=>a.priority-o.priority||a.id-o.id)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){a.isLightProbeGrid?i.push(a):t.push(a)},pushShadow:function(a){n.push(a)}}}function Zw(s){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),r;return i===void 0?(r=new Og(s),e.set(t,[r])):n>=i.length?(r=new Og(s),i.push(r)):r=i[n],r},dispose:function(){e=new WeakMap}}}var Jw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kw=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Qw=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],eT=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],zg=new Ve,za=new P,Ed=new P;function tT(s,e,t){let n=new Xi,i=new le,r=new le,a=new ct,o=new El,l=new Al,c={},h=t.maxTextureSize,u={[gr]:$t,[$t]:gr,[ei]:ei},f=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:Jw,fragmentShader:Kw}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ft;d.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ft(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Da;let g=this.type;function _(M,E){let C=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new fn(i.x,i.y,{format:_s,type:ni}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(E,null,C,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(E,null,C,p,v,null)}function y(M,E,C,N){let R=null,j=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(j!==void 0)R=j;else if(R=C.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let B=R.uuid,F=E.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let V=U[F];V===void 0&&(V=R.clone(),U[F]=V,E.addEventListener("dispose",x)),R=V}return R.visible=E.visible,R.wireframe=E.wireframe,R.side=N===mr?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:u[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(s.properties.get(R).light=C),R}function S(M,E,C,N,R,j){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&j===mr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let F=e.update(M),U=M.material;if(Array.isArray(U)){let V=F.groups;for(let O=0,z=V.length;O<z;O++){let k=V[O],Y=U[k.materialIndex];if(Y&&Y.visible){let re=y(M,Y,N,j);M.onBeforeShadow(s,M,E,C,F,re,k),s.renderBufferDirect(C,null,F,re,M,k),M.onAfterShadow(s,M,E,C,F,re,k)}}}else if(U.visible){let V=y(M,U,N,j);M.onBeforeShadow(s,M,E,C,F,V,null),s.renderBufferDirect(C,null,F,V,M,null),M.onAfterShadow(s,M,E,C,F,V,null)}}let B=M.children;for(let F=0,U=B.length;F<U;F++)S(B[F],E,C,N,R,j)}function x(M){M.target.removeEventListener("dispose",x);for(let E in c){let C=c[E],N=M.target.uuid;N in C&&(C[N].dispose(),delete C[N])}}this.render=function(M,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Sm&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Da);let N=s.getRenderTarget(),R=s.getActiveCubeFace(),j=s.getActiveMipmapLevel(),B=s.state;B.setBlending(gs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=g!==this.type;F&&E.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=M.length;U<V;U++){let O=M[U],z=O.shadow;if(z===void 0){Le("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let k=z.getFrameExtents();i.multiply(k),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,z.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===mr){if(O.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new fn(i.x,i.y,{format:_s,type:ni,minFilter:En,magFilter:En,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new wi(i.x,i.y,Ei),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=yr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Zi,z.map.depthTexture.magFilter=Zi}else O.isPointLight?(z.map=new ka(i.x),z.map.depthTexture=new Sa(i.x,Ki)):(z.map=new fn(i.x,i.y),z.map.depthTexture=new wi(i.x,i.y,Ki)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=yr,this.type===Da?(z.map.depthTexture.compareFunction=Y?ld:od,z.map.depthTexture.minFilter=En,z.map.depthTexture.magFilter=En):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=Zi,z.map.depthTexture.magFilter=Zi);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget===!0||z.map.width===i.x&&z.map.height===i.y||z.map.setSize(i.x,i.y);let re=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,C);let he=4294967294&z.camera.layers.mask?z.camera.layers:C.layers;for(let q=0;q<re;q++){let $=z.getCamera(q);if(O.isPointLight){let ae=z.camera,oe=z.matrix,me=O.distance||ae.far;me!==ae.far&&(ae.far=me,ae.updateProjectionMatrix()),za.setFromMatrixPosition(O.matrixWorld),ae.position.copy(za),Ed.copy(ae.position),Ed.add(Qw[q]),ae.up.copy(eT[q]),ae.lookAt(Ed),ae.updateMatrixWorld(),oe.makeTranslation(-za.x,-za.y,-za.z),zg.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),z._frustum.setFromProjectionMatrix(zg,ae.coordinateSystem,ae.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,q),s.clear();else{q===0&&(s.setRenderTarget(z.map),s.clear());let ae=z.getViewport(q);a.set(r.x*ae.x,r.y*ae.y,r.x*ae.z,r.y*ae.w),B.viewport(a)}n=z.getFrustum(q),S(E,C,$,O,he,this.type)}z.isPointLightShadow!==!0&&this.type===mr&&_(z,C),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,s.setRenderTarget(N,R,j)}}function nT(s,e){let t=new function(){let L=!1,Q=new ct,T=null,b=new ct(0,0,0,0);return{setMask:function(I){T===I||L||(s.colorMask(I,I,I,I),T=I)},setLocked:function(I){L=I},setClear:function(I,X,W,J,ne){ne===!0&&(I*=J,X*=J,W*=J),Q.set(I,X,W,J),b.equals(Q)===!1&&(s.clearColor(I,X,W,J),b.copy(Q))},reset:function(){L=!1,T=null,b.set(-1,0,0,0)}}},n=new function(){let L=!1,Q=!1,T=null,b=null,I=null;return{setReversed:function(X){if(Q!==X){let W=e.get("EXT_clip_control");X?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),Q=X;let J=I;I=null,this.setClear(J)}},getReversed:function(){return Q},setTest:function(X){X?oe(s.DEPTH_TEST):me(s.DEPTH_TEST)},setMask:function(X){T===X||L||(s.depthMask(X),T=X)},setFunc:function(X){if(Q&&(X=hg[X]),b!==X){switch(X){case cu:s.depthFunc(s.NEVER);break;case hu:s.depthFunc(s.ALWAYS);break;case uu:s.depthFunc(s.LESS);break;case kl:s.depthFunc(s.LEQUAL);break;case du:s.depthFunc(s.EQUAL);break;case pu:s.depthFunc(s.GEQUAL);break;case fu:s.depthFunc(s.GREATER);break;case mu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}b=X}},setLocked:function(X){L=X},setClear:function(X){I!==X&&(I=X,Q&&(X=1-X),s.clearDepth(X))},reset:function(){L=!1,T=null,b=null,I=null,Q=!1}}},i=new function(){let L=!1,Q=null,T=null,b=null,I=null,X=null,W=null,J=null,ne=null;return{setTest:function(D){L||(D?oe(s.STENCIL_TEST):me(s.STENCIL_TEST))},setMask:function(D){Q===D||L||(s.stencilMask(D),Q=D)},setFunc:function(D,te,pe){T===D&&b===te&&I===pe||(s.stencilFunc(D,te,pe),T=D,b=te,I=pe)},setOp:function(D,te,pe){X===D&&W===te&&J===pe||(s.stencilOp(D,te,pe),X=D,W=te,J=pe)},setLocked:function(D){L=D},setClear:function(D){ne!==D&&(s.clearStencil(D),ne=D)},reset:function(){L=!1,Q=null,T=null,b=null,I=null,X=null,W=null,J=null,ne=null}}},r={},a=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,_=null,y=null,S=null,x=new We(0,0,0),M=0,E=!1,C=null,N=null,R=null,j=null,B=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=V>=2);let z=null,k={},Y=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),he=new ct().fromArray(Y),q=new ct().fromArray(re);function $(L,Q,T,b){let I=new Uint8Array(4),X=s.createTexture();s.bindTexture(L,X),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let W=0;W<T;W++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,b,0,s.RGBA,s.UNSIGNED_BYTE,I):s.texImage2D(Q+W,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,I);return X}let ae={};function oe(L){o[L]!==!0&&(s.enable(L),o[L]=!0)}function me(L){o[L]!==!1&&(s.disable(L),o[L]=!1)}ae[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),ae[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ae[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ae[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),oe(s.DEPTH_TEST),n.setFunc(kl),Fe(!1),ie(ru),oe(s.CULL_FACE),Ne(gs);let ue={[vr]:s.FUNC_ADD,[bm]:s.FUNC_SUBTRACT,[wm]:s.FUNC_REVERSE_SUBTRACT};ue[Tm]=s.MIN,ue[Em]=s.MAX;let Ae={[Am]:s.ZERO,[Cm]:s.ONE,[Rm]:s.SRC_COLOR,[Im]:s.SRC_ALPHA,[Um]:s.SRC_ALPHA_SATURATE,[Fm]:s.DST_COLOR,[Nm]:s.DST_ALPHA,[Pm]:s.ONE_MINUS_SRC_COLOR,[Lm]:s.ONE_MINUS_SRC_ALPHA,[Bm]:s.ONE_MINUS_DST_COLOR,[Dm]:s.ONE_MINUS_DST_ALPHA,[Om]:s.CONSTANT_COLOR,[zm]:s.ONE_MINUS_CONSTANT_COLOR,[Vm]:s.CONSTANT_ALPHA,[km]:s.ONE_MINUS_CONSTANT_ALPHA};function Ne(L,Q,T,b,I,X,W,J,ne,D){if(L!==gs){if(p===!1&&(oe(s.BLEND),p=!0),L===Mm)I=I||Q,X=X||T,W=W||b,Q===v&&I===_||(s.blendEquationSeparate(ue[Q],ue[I]),v=Q,_=I),T===m&&b===g&&X===y&&W===S||(s.blendFuncSeparate(Ae[T],Ae[b],Ae[X],Ae[W]),m=T,g=b,y=X,S=W),J.equals(x)!==!1&&ne===M||(s.blendColor(J.r,J.g,J.b,ne),x.copy(J),M=ne),d=L,E=!1;else if(L!==d||D!==E){if(v===vr&&_===vr||(s.blendEquation(s.FUNC_ADD),v=vr,_=vr),D)switch(L){case Fa:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case au:s.blendFunc(s.ONE,s.ONE);break;case ou:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case lu:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:De("WebGLState: Invalid blending: ",L)}else switch(L){case Fa:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case au:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case ou:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case lu:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",L)}m=null,g=null,y=null,S=null,x.set(0,0,0),M=0,d=L,E=D}}else p===!0&&(me(s.BLEND),p=!1)}function Fe(L){C!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),C=L)}function ie(L){L!==ym?(oe(s.CULL_FACE),L!==N&&(L===ru?s.cullFace(s.BACK):L===xm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):me(s.CULL_FACE),N=L}function ce(L,Q,T){L?(oe(s.POLYGON_OFFSET_FILL),j===Q&&B===T||(j=Q,B=T,n.getReversed()&&(Q=-Q,T=-T),s.polygonOffset(Q,T))):me(s.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:oe,disable:me,bindFramebuffer:function(L,Q){return c[L]!==Q&&(s.bindFramebuffer(L,Q),c[L]=Q,L===s.DRAW_FRAMEBUFFER&&(c[s.FRAMEBUFFER]=Q),L===s.FRAMEBUFFER&&(c[s.DRAW_FRAMEBUFFER]=Q),!0)},drawBuffers:function(L,Q){let T=u,b=!1;if(L){T=h.get(Q),T===void 0&&(T=[],h.set(Q,T));let I=L.textures;if(T.length!==I.length||T[0]!==s.COLOR_ATTACHMENT0){for(let X=0,W=I.length;X<W;X++)T[X]=s.COLOR_ATTACHMENT0+X;T.length=I.length,b=!0}}else T[0]!==s.BACK&&(T[0]=s.BACK,b=!0);b&&s.drawBuffers(T)},useProgram:function(L){return f!==L&&(s.useProgram(L),f=L,!0)},setBlending:Ne,setMaterial:function(L,Q){L.side===ei?me(s.CULL_FACE):oe(s.CULL_FACE);let T=L.side===$t;Q&&(T=!T),Fe(T),L.blending===Fa&&L.transparent===!1?Ne(gs):Ne(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),n.setFunc(L.depthFunc),n.setTest(L.depthTest),n.setMask(L.depthWrite),t.setMask(L.colorWrite);let b=L.stencilWrite;i.setTest(b),b&&(i.setMask(L.stencilWriteMask),i.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),i.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ce(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?oe(s.SAMPLE_ALPHA_TO_COVERAGE):me(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Fe,setCullFace:ie,setLineWidth:function(L){L!==R&&(U&&s.lineWidth(L),R=L)},setPolygonOffset:ce,setScissorTest:function(L){L?oe(s.SCISSOR_TEST):me(s.SCISSOR_TEST)},activeTexture:function(L){L===void 0&&(L=s.TEXTURE0+F-1),z!==L&&(s.activeTexture(L),z=L)},bindTexture:function(L,Q,T){T===void 0&&(T=z===null?s.TEXTURE0+F-1:z);let b=k[T];b===void 0&&(b={type:void 0,texture:void 0},k[T]=b),b.type===L&&b.texture===Q||(z!==T&&(s.activeTexture(T),z=T),s.bindTexture(L,Q||ae[L]),b.type=L,b.texture=Q)},unbindTexture:function(){let L=k[z];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D(...arguments)}catch(L){De("WebGLState:",L)}},compressedTexImage3D:function(){try{s.compressedTexImage3D(...arguments)}catch(L){De("WebGLState:",L)}},texImage2D:function(){try{s.texImage2D(...arguments)}catch(L){De("WebGLState:",L)}},texImage3D:function(){try{s.texImage3D(...arguments)}catch(L){De("WebGLState:",L)}},pixelStorei:function(L,Q){l[L]!==Q&&(s.pixelStorei(L,Q),l[L]=Q)},getParameter:function(L){return l[L]!==void 0?l[L]:s.getParameter(L)},updateUBOMapping:function(L,Q){let T=a.get(Q);T===void 0&&(T=new WeakMap,a.set(Q,T));let b=T.get(L);b===void 0&&(b=s.getUniformBlockIndex(Q,L.name),s.uniformBlockBinding(Q,b,b),T.set(L,b))},uniformBlockBinding:function(L,Q,T){let b=a.get(Q).get(L);r[b]!==T&&(s.bindBufferBase(s.UNIFORM_BUFFER,b,T),r[b]=T)},texStorage2D:function(){try{s.texStorage2D(...arguments)}catch(L){De("WebGLState:",L)}},texStorage3D:function(){try{s.texStorage3D(...arguments)}catch(L){De("WebGLState:",L)}},texSubImage2D:function(){try{s.texSubImage2D(...arguments)}catch(L){De("WebGLState:",L)}},texSubImage3D:function(){try{s.texSubImage3D(...arguments)}catch(L){De("WebGLState:",L)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D(...arguments)}catch(L){De("WebGLState:",L)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D(...arguments)}catch(L){De("WebGLState:",L)}},scissor:function(L){he.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),he.copy(L))},viewport:function(L){q.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),q.copy(L))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),n.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),o={},l={},z=null,k={},c={},r={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,_=null,y=null,S=null,x=new We(0,0,0),M=0,E=!1,C=null,N=null,R=null,j=null,B=null,he.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),t.reset(),n.reset(),i.reset()}}}function iT(s,e,t,n,i,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(T=>d.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return m?new OffscreenCanvas(T,b):ca("canvas")}function _(T,b,I){let X=1,W=Q(T);if((W.width>I||W.height>I)&&(X=I/Math.max(W.width,W.height)),X<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let J=Math.floor(X*W.width),ne=Math.floor(X*W.height);f===void 0&&(f=g(J,ne));let D=b?g(J,ne):f;return D.width=J,D.height=ne,D.getContext("2d").drawImage(T,0,0,J,ne),Le("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+J+"x"+ne+")."),D}return"data"in T&&Le("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),T}return T}function y(T){return T.generateMipmaps}function S(T){s.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function M(T,b,I,X,W,J=!1){if(T!==null){if(s[T]!==void 0)return s[T];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne;X&&(ne=e.get("EXT_texture_norm16"),ne||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=b;if(b===s.RED&&(I===s.FLOAT&&(D=s.R32F),I===s.HALF_FLOAT&&(D=s.R16F),I===s.UNSIGNED_BYTE&&(D=s.R8),I===s.UNSIGNED_SHORT&&ne&&(D=ne.R16_EXT),I===s.SHORT&&ne&&(D=ne.R16_SNORM_EXT)),b===s.RED_INTEGER&&(I===s.UNSIGNED_BYTE&&(D=s.R8UI),I===s.UNSIGNED_SHORT&&(D=s.R16UI),I===s.UNSIGNED_INT&&(D=s.R32UI),I===s.BYTE&&(D=s.R8I),I===s.SHORT&&(D=s.R16I),I===s.INT&&(D=s.R32I)),b===s.RG&&(I===s.FLOAT&&(D=s.RG32F),I===s.HALF_FLOAT&&(D=s.RG16F),I===s.UNSIGNED_BYTE&&(D=s.RG8),I===s.UNSIGNED_SHORT&&ne&&(D=ne.RG16_EXT),I===s.SHORT&&ne&&(D=ne.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(I===s.UNSIGNED_BYTE&&(D=s.RG8UI),I===s.UNSIGNED_SHORT&&(D=s.RG16UI),I===s.UNSIGNED_INT&&(D=s.RG32UI),I===s.BYTE&&(D=s.RG8I),I===s.SHORT&&(D=s.RG16I),I===s.INT&&(D=s.RG32I)),b===s.RGB_INTEGER&&(I===s.UNSIGNED_BYTE&&(D=s.RGB8UI),I===s.UNSIGNED_SHORT&&(D=s.RGB16UI),I===s.UNSIGNED_INT&&(D=s.RGB32UI),I===s.BYTE&&(D=s.RGB8I),I===s.SHORT&&(D=s.RGB16I),I===s.INT&&(D=s.RGB32I)),b===s.RGBA_INTEGER&&(I===s.UNSIGNED_BYTE&&(D=s.RGBA8UI),I===s.UNSIGNED_SHORT&&(D=s.RGBA16UI),I===s.UNSIGNED_INT&&(D=s.RGBA32UI),I===s.BYTE&&(D=s.RGBA8I),I===s.SHORT&&(D=s.RGBA16I),I===s.INT&&(D=s.RGBA32I)),b===s.RGB&&(I===s.UNSIGNED_SHORT&&ne&&(D=ne.RGB16_EXT),I===s.SHORT&&ne&&(D=ne.RGB16_SNORM_EXT),I===s.UNSIGNED_INT_5_9_9_9_REV&&(D=s.RGB9_E5),I===s.UNSIGNED_INT_10F_11F_11F_REV&&(D=s.R11F_G11F_B10F)),b===s.RGBA){let te=J?ad:Qe.getTransfer(W);I===s.FLOAT&&(D=s.RGBA32F),I===s.HALF_FLOAT&&(D=s.RGBA16F),I===s.UNSIGNED_BYTE&&(D=te===ht?s.SRGB8_ALPHA8:s.RGBA8),I===s.UNSIGNED_SHORT&&ne&&(D=ne.RGBA16_EXT),I===s.SHORT&&ne&&(D=ne.RGBA16_SNORM_EXT),I===s.UNSIGNED_SHORT_4_4_4_4&&(D=s.RGBA4),I===s.UNSIGNED_SHORT_5_5_5_1&&(D=s.RGB5_A1)}return D!==s.R16F&&D!==s.R32F&&D!==s.RG16F&&D!==s.RG32F&&D!==s.RGBA16F&&D!==s.RGBA32F||e.get("EXT_color_buffer_float"),D}function E(T,b){let I;return T?b===null||b===Ki||b===vs?I=s.DEPTH24_STENCIL8:b===Ei?I=s.DEPTH32F_STENCIL8:b===Oa&&(I=s.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ki||b===vs?I=s.DEPTH_COMPONENT24:b===Ei?I=s.DEPTH_COMPONENT32F:b===Oa&&(I=s.DEPTH_COMPONENT16),I}function C(T,b){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==Zi&&T.minFilter!==En?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function N(T){let b=new WeakRef(T);n.get(T).__ref=b,d.add(b),v.register(T,b,b)}function R(T){let b=n.get(T).__ref;b!==void 0&&(d.delete(b),v.unregister(b))}function j(T){F(T.target)}function B(T){U(T.target)}function F(T){T.removeEventListener("dispose",j),R(T),(function(b){let I=n.get(b);if(I.__webglInit===void 0)return;let X=b.source,W=p.get(X);if(W){let J=W[I.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(b),Object.keys(W).length===0&&p.delete(X)}n.remove(b)})(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function U(T){T.removeEventListener("dispose",B),R(T),(function(b){let I=n.get(b);I.__depthDisposeCallback&&I.__depthDisposeCallback();let X=b.depthTexture;if(X&&X.renderTarget===b&&F(X),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(I.__webglFramebuffer[J]))for(let ne=0;ne<I.__webglFramebuffer[J].length;ne++)s.deleteFramebuffer(I.__webglFramebuffer[J][ne]);else s.deleteFramebuffer(I.__webglFramebuffer[J]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[J])}else{if(Array.isArray(I.__webglFramebuffer))for(let J=0;J<I.__webglFramebuffer.length;J++)s.deleteFramebuffer(I.__webglFramebuffer[J]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let J=0;J<I.__webglColorRenderbuffer.length;J++)I.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[J]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W=b.textures;for(let J=0,ne=W.length;J<ne;J++){let D=n.get(W[J]);D.__webglTexture&&(s.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(W[J])}n.remove(b)})(T)}function V(T){let b=n.get(T);s.deleteTexture(b.__webglTexture);let I=T.source;delete p.get(I)[b.__cacheKey],a.memory.textures--}let O=0;function z(T,b){let I=n.get(T);if(T.isVideoTexture&&(function(X){let W=a.render.frame;h.get(X)!==W&&(h.set(X,W),X.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&I.__version!==T.version){let X=T.image;if(X===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else{if(X.complete!==!1)return void oe(I,T,b);Le("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,I.__webglTexture,s.TEXTURE0+b)}function k(T,b){let I=n.get(T);T.version>0&&I.__version!==T.version?(function(X,W,J){if(W.image.length!==6)return;let ne=$(X,W),D=W.source;t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+J);let te=n.get(D);if(D.version!==te.__version||ne===!0){t.activeTexture(s.TEXTURE0+J);let pe=Qe.getPrimaries(Qe.workingColorSpace),_e=W.colorSpace===ys?null:Qe.getPrimaries(W.colorSpace),se=W.colorSpace===ys||pe===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,W.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,W.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ge=W.isCompressedTexture||W.image[0].isCompressedTexture,xe=W.image[0]&&W.image[0].isDataTexture,be=[];for(let Te=0;Te<6;Te++)be[Te]=Ge||xe?xe?W.image[Te].image:W.image[Te]:_(W.image[Te],!0,i.maxCubemapSize),be[Te]=L(W,be[Te]);let ot=be[0],et=r.convert(W.format,W.colorSpace),ve=r.convert(W.type),Re=M(W.internalFormat,et,ve,W.normalized,W.colorSpace),je=W.isVideoTexture!==!0,wt=te.__version===void 0||ne===!0,lt=D.dataReady,_t,yt=C(W,ot);if(q(s.TEXTURE_CUBE_MAP,W),W.isDepthTexture){if(Re=E(W.format===Qi,W.type),wt)if(je)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Re,ot.width,ot.height);else for(let Te=0;Te<6;Te++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,ot.width,ot.height,0,et,ve,null)}else if(Ge){je&&wt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Re,ot.width,ot.height);for(let Te=0;Te<6;Te++){_t=be[Te].mipmaps;for(let Ze=0;Ze<_t.length;Ze++){let $e=_t[Ze];W.format!==Ai?et!==null?je?lt&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,$e.width,$e.height,et,$e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Re,$e.width,$e.height,0,$e.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,$e.width,$e.height,et,ve,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Re,$e.width,$e.height,0,et,ve,$e.data)}}}else{if(_t=W.mipmaps,je&&wt){_t.length>0&&yt++;let Te=Q(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Re,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(xe){je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,be[Te].width,be[Te].height,et,ve,be[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,be[Te].width,be[Te].height,0,et,ve,be[Te].data);for(let Ze=0;Ze<_t.length;Ze++){let $e=_t[Ze].image[Te].image;je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,$e.width,$e.height,et,ve,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Re,$e.width,$e.height,0,et,ve,$e.data)}}else{je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,et,ve,be[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,et,ve,be[Te]);for(let Ze=0;Ze<_t.length;Ze++){let $e=_t[Ze];je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,et,ve,$e.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Re,et,ve,$e.image[Te])}}}y(W)&&W.mipmapsAutoUpdate===!0&&S(s.TEXTURE_CUBE_MAP),te.__version=D.version,W.onUpdate&&W.onUpdate(W)}X.__version=W.version})(I,T,b):t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+b)}let Y={[qm]:s.REPEAT,[Wl]:s.CLAMP_TO_EDGE,[jm]:s.MIRRORED_REPEAT},re={[Zi]:s.NEAREST,[Xm]:s.NEAREST_MIPMAP_NEAREST,[Ua]:s.NEAREST_MIPMAP_LINEAR,[En]:s.LINEAR,[ql]:s.LINEAR_MIPMAP_NEAREST,[Ji]:s.LINEAR_MIPMAP_LINEAR},he={[ng]:s.NEVER,[cd]:s.ALWAYS,[ig]:s.LESS,[od]:s.LEQUAL,[sg]:s.EQUAL,[ld]:s.GEQUAL,[rg]:s.GREATER,[ag]:s.NOTEQUAL};function q(T,b){if(b.type!==Ei||e.has("OES_texture_float_linear")!==!1||b.magFilter!==En&&b.magFilter!==ql&&b.magFilter!==Ua&&b.magFilter!==Ji&&b.minFilter!==En&&b.minFilter!==ql&&b.minFilter!==Ua&&b.minFilter!==Ji||Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Y[b.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Y[b.wrapT]),T!==s.TEXTURE_3D&&T!==s.TEXTURE_2D_ARRAY||s.texParameteri(T,s.TEXTURE_WRAP_R,Y[b.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,re[b.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,he[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Zi||b.minFilter!==Ua&&b.minFilter!==Ji||b.type===Ei&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $(T,b){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",j),N(b));let X=b.source,W=p.get(X);W===void 0&&(W={},p.set(X,W));let J=(function(ne){let D=[];return D.push(ne.wrapS),D.push(ne.wrapT),D.push(ne.wrapR||0),D.push(ne.magFilter),D.push(ne.minFilter),D.push(ne.anisotropy),D.push(ne.internalFormat),D.push(ne.format),D.push(ne.type),D.push(ne.generateMipmaps),D.push(ne.mipmapsAutoUpdate),D.push(ne.premultiplyAlpha),D.push(ne.flipY),D.push(ne.unpackAlignment),D.push(ne.colorSpace),D.join()})(b);if(J!==T.__cacheKey){W[J]===void 0&&(W[J]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,I=!0),W[J].usedTimes++;let ne=W[T.__cacheKey];ne!==void 0&&(W[T.__cacheKey].usedTimes--,ne.usedTimes===0&&V(b)),T.__cacheKey=J,T.__webglTexture=W[J].texture}return I}function ae(T,b,I){return Math.floor(Math.floor(T/I)/b)}function oe(T,b,I){let X=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=s.TEXTURE_3D);let W=$(T,b),J=b.source;t.bindTexture(X,T.__webglTexture,s.TEXTURE0+I);let ne=n.get(J);if(J.version!==ne.__version||W===!0){if(t.activeTexture(s.TEXTURE0+I),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let ve=Qe.getPrimaries(Qe.workingColorSpace),Re=b.colorSpace===ys?null:Qe.getPrimaries(b.colorSpace),je=b.colorSpace===ys||ve===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let D=_(b.image,!1,i.maxTextureSize);D=L(b,D);let te=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),_e,se=M(b.internalFormat,te,pe,b.normalized,b.colorSpace,b.isVideoTexture);q(X,b);let Ge=b.mipmaps,xe=b.isVideoTexture!==!0,be=ne.__version===void 0||W===!0,ot=J.dataReady,et=C(b,D);if(b.isDepthTexture)se=E(b.format===Qi,b.type),be&&(xe?t.texStorage2D(s.TEXTURE_2D,1,se,D.width,D.height):t.texImage2D(s.TEXTURE_2D,0,se,D.width,D.height,0,te,pe,null));else if(b.isDataTexture)if(Ge.length>0){xe&&be&&t.texStorage2D(s.TEXTURE_2D,et,se,Ge[0].width,Ge[0].height);for(let ve=0,Re=Ge.length;ve<Re;ve++)_e=Ge[ve],xe?ot&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,_e.width,_e.height,te,pe,_e.data):t.texImage2D(s.TEXTURE_2D,ve,se,_e.width,_e.height,0,te,pe,_e.data);b.generateMipmaps=!1}else xe?(be&&t.texStorage2D(s.TEXTURE_2D,et,se,D.width,D.height),ot&&(function(ve,Re,je,wt){let lt=ve.updateRanges;if(lt.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re.width,Re.height,je,wt,Re.data);else{lt.sort(($e,Wt)=>$e.start-Wt.start);let _t=0;for(let $e=1;$e<lt.length;$e++){let Wt=lt[_t],zt=lt[$e],Tt=Wt.start+Wt.count,qt=ae(zt.start,Re.width,4),li=ae(Wt.start,Re.width,4);zt.start<=Tt+1&&qt===li&&ae(zt.start+zt.count-1,Re.width,4)===qt?Wt.count=Math.max(Wt.count,zt.start+zt.count-Wt.start):(++_t,lt[_t]=zt)}lt.length=_t+1;let yt=t.getParameter(s.UNPACK_ROW_LENGTH),Te=t.getParameter(s.UNPACK_SKIP_PIXELS),Ze=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,Re.width);for(let $e=0,Wt=lt.length;$e<Wt;$e++){let zt=lt[$e],Tt=Math.floor(zt.start/4),qt=Math.ceil(zt.count/4),li=Tt%Re.width,G=Math.floor(Tt/Re.width),eo=qt;t.pixelStorei(s.UNPACK_SKIP_PIXELS,li),t.pixelStorei(s.UNPACK_SKIP_ROWS,G),t.texSubImage2D(s.TEXTURE_2D,0,li,G,eo,1,je,wt,Re.data)}ve.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,yt),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ze)}})(b,D,te,pe)):t.texImage2D(s.TEXTURE_2D,0,se,D.width,D.height,0,te,pe,D.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,se,Ge[0].width,Ge[0].height,D.depth);for(let ve=0,Re=Ge.length;ve<Re;ve++)if(_e=Ge[ve],b.format!==Ai)if(te!==null)if(xe){if(ot)if(b.layerUpdates.size>0){let je=yd(_e.width,_e.height,b.format,b.type);for(let wt of b.layerUpdates){let lt=_e.data.subarray(wt*je/_e.data.BYTES_PER_ELEMENT,(wt+1)*je/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,wt,_e.width,_e.height,1,te,lt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,_e.width,_e.height,D.depth,te,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ve,se,_e.width,_e.height,D.depth,0,_e.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ot&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ve,0,0,0,_e.width,_e.height,D.depth,te,pe,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ve,se,_e.width,_e.height,D.depth,0,te,pe,_e.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&be&&t.texStorage2D(s.TEXTURE_2D,et,se,Ge[0].width,Ge[0].height);for(let ve=0,Re=Ge.length;ve<Re;ve++)_e=Ge[ve],b.format!==Ai?te!==null?xe?ot&&t.compressedTexSubImage2D(s.TEXTURE_2D,ve,0,0,_e.width,_e.height,te,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,ve,se,_e.width,_e.height,0,_e.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ot&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,_e.width,_e.height,te,pe,_e.data):t.texImage2D(s.TEXTURE_2D,ve,se,_e.width,_e.height,0,te,pe,_e.data)}else if(b.isDataArrayTexture)if(xe){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,se,D.width,D.height,D.depth),ot)if(b.layerUpdates.size>0){let ve=yd(D.width,D.height,b.format,b.type);for(let Re of b.layerUpdates){let je=D.data.subarray(Re*ve/D.data.BYTES_PER_ELEMENT,(Re+1)*ve/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Re,D.width,D.height,1,te,pe,je)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,te,pe,D.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,se,D.width,D.height,D.depth,0,te,pe,D.data);else if(b.isData3DTexture)xe?(be&&t.texStorage3D(s.TEXTURE_3D,et,se,D.width,D.height,D.depth),ot&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,te,pe,D.data)):t.texImage3D(s.TEXTURE_3D,0,se,D.width,D.height,D.depth,0,te,pe,D.data);else if(b.isFramebufferTexture){if(be)if(xe)t.texStorage2D(s.TEXTURE_2D,et,se,D.width,D.height);else{let ve=D.width,Re=D.height;for(let je=0;je<et;je++)t.texImage2D(s.TEXTURE_2D,je,se,ve,Re,0,te,pe,null),ve>>=1,Re>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let ve=s.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),D.parentNode!==ve)return ve.appendChild(D),u.add(b),ve.onpaint=Re=>{let je=Re.changedElements;for(let wt of u)je.includes(wt.image)&&(wt.needsUpdate=!0)},void ve.requestPaint();if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,D);else{let je=s.RGBA,wt=s.RGBA,lt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,je,wt,lt,D)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(xe&&be){let ve=Q(Ge[0]);t.texStorage2D(s.TEXTURE_2D,et,se,ve.width,ve.height)}for(let ve=0,Re=Ge.length;ve<Re;ve++)_e=Ge[ve],xe?ot&&t.texSubImage2D(s.TEXTURE_2D,ve,0,0,te,pe,_e):t.texImage2D(s.TEXTURE_2D,ve,se,te,pe,_e);b.generateMipmaps=!1}else if(xe){if(be){let ve=Q(D);t.texStorage2D(s.TEXTURE_2D,et,se,ve.width,ve.height)}ot&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,te,pe,D)}else t.texImage2D(s.TEXTURE_2D,0,se,te,pe,D);y(b)&&b.mipmapsAutoUpdate===!0&&S(X),ne.__version=J.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function me(T,b,I,X,W,J){let ne=r.convert(I.format,I.colorSpace),D=r.convert(I.type),te=M(I.internalFormat,ne,D,I.normalized,I.colorSpace),pe=n.get(b),_e=n.get(I);if(_e.__renderTarget=b,!pe.__hasExternalTextures){let se=Math.max(1,b.width>>J),Ge=Math.max(1,b.height>>J);W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?t.texImage3D(W,J,te,se,Ge,b.depth,0,ne,D,null):t.texImage2D(W,J,te,se,Ge,0,ne,D,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),ce(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,W,_e.__webglTexture,0,ie(b)):(W===s.TEXTURE_2D||W>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,W,_e.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(T,b,I){if(s.bindRenderbuffer(s.RENDERBUFFER,T),b.depthBuffer){let X=b.depthTexture,W=X&&X.isDepthTexture?X.type:null,J=E(b.stencilBuffer,W),ne=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ce(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie(b),J,b.width,b.height):I?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie(b),J,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,J,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,T)}else{let X=b.textures;for(let W=0;W<X.length;W++){let J=X[W],ne=r.convert(J.format,J.colorSpace),D=r.convert(J.type),te=M(J.internalFormat,ne,D,J.normalized,J.colorSpace);ce(b)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie(b),te,b.width,b.height):I?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie(b),te,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,te,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(T,b,I){let X=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,T),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(b.depthTexture);W.__renderTarget=b;let J=X?b.depthTexture.image[0]:b.depthTexture.image;W.__webglTexture&&J.width===b.width&&J.height===b.height||(J.width=b.width,J.height=b.height,b.depthTexture.needsUpdate=!0),X?k(b.depthTexture,0):z(b.depthTexture,0);let ne=W.__webglTexture,D=ie(b),te=X?s.TEXTURE_CUBE_MAP_POSITIVE_X+I:s.TEXTURE_2D,pe=b.depthTexture.format===Qi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===yr)ce(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,te,ne,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,pe,te,ne,0);else{if(b.depthTexture.format!==Qi)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");ce(b)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,te,ne,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,pe,te,ne,0)}}function Ne(T){let b=n.get(T),I=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let X=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let W=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",W)};X.addEventListener("dispose",W),b.__depthDisposeCallback=W}b.__boundDepthTexture=X}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(I)for(let X=0;X<6;X++)Ae(b.__webglFramebuffer[X],T,X);else T.texture.mipmaps.length>0?Ae(b.__webglFramebuffer[0],T,0):Ae(b.__webglFramebuffer,T,0);else if(I){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=s.createRenderbuffer(),ue(b.__webglDepthbuffer[X],T,!1);else{let W=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,J)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ue(b.__webglDepthbuffer,T,!1);else{let X=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,W)}t.bindFramebuffer(s.FRAMEBUFFER,null)}let Fe=[];function ie(T){return Math.min(i.maxSamples,T.samples)}function ce(T){let b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function L(T,b){let I=T.colorSpace,X=T.format,W=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==Kl&&I!==ys&&(Qe.getTransfer(I)===ht?X===Ai&&W===Bn||Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",I)),b}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=O;return T>=i.maxTextures&&Le("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,T},this.resetTextureUnits=function(){O=0},this.getTextureUnits=function(){return O},this.setTextureUnits=function(T){O=T},this.setTexture2D=z,this.setTexture2DArray=function(T,b){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?oe(I,T,b):(T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(s.TEXTURE_2D_ARRAY,I.__webglTexture,s.TEXTURE0+b))},this.setTexture3D=function(T,b){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?oe(I,T,b):t.bindTexture(s.TEXTURE_3D,I.__webglTexture,s.TEXTURE0+b)},this.setTextureCube=k,this.rebindTextures=function(T,b,I){let X=n.get(T);b!==void 0&&me(X.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),I!==void 0&&Ne(T)},this.setupRenderTarget=function(T){let b=T.texture,I=n.get(T),X=n.get(b);T.addEventListener("dispose",B),N(T);let W=T.textures,J=T.isWebGLCubeRenderTarget===!0,ne=W.length>1;if(ne||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=b.version,a.memory.textures++),J){I.__webglFramebuffer=[];for(let D=0;D<6;D++)if(b.mipmaps.length>0){I.__webglFramebuffer[D]=[];for(let te=0;te<b.mipmaps.length;te++)I.__webglFramebuffer[D][te]=s.createFramebuffer()}else I.__webglFramebuffer[D]=s.createFramebuffer()}else{if(b.mipmaps.length>0){I.__webglFramebuffer=[];for(let D=0;D<b.mipmaps.length;D++)I.__webglFramebuffer[D]=s.createFramebuffer()}else I.__webglFramebuffer=s.createFramebuffer();if(ne)for(let D=0,te=W.length;D<te;D++){let pe=n.get(W[D]);pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture(),a.memory.textures++)}if(T.samples>0&&ce(T)===!1){I.__webglMultisampledFramebuffer=s.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let D=0;D<W.length;D++){let te=W[D];I.__webglColorRenderbuffer[D]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,I.__webglColorRenderbuffer[D]);let pe=r.convert(te.format,te.colorSpace),_e=r.convert(te.type),se=M(te.internalFormat,pe,_e,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),Ge=ie(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,se,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+D,s.RENDERBUFFER,I.__webglColorRenderbuffer[D])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(I.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),q(s.TEXTURE_CUBE_MAP,b);for(let D=0;D<6;D++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)me(I.__webglFramebuffer[D][te],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+D,te);else me(I.__webglFramebuffer[D],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);y(b)?S(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let D=0,te=W.length;D<te;D++){let pe=W[D],_e=n.get(pe),se=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,_e.__webglTexture),q(se,pe),me(I.__webglFramebuffer,T,pe,s.COLOR_ATTACHMENT0+D,se,0),y(pe)&&S(se)}t.unbindTexture()}else{let D=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(D=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,X.__webglTexture),q(D,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)me(I.__webglFramebuffer[te],T,b,s.COLOR_ATTACHMENT0,D,te);else me(I.__webglFramebuffer,T,b,s.COLOR_ATTACHMENT0,D,0);y(b)?S(D):b.mipmaps.length>0&&s.texParameteri(D,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ne(T)},this.updateRenderTargetMipmap=function(T){let b=T.textures;for(let I=0,X=b.length;I<X;I++){let W=b[I];if(y(W)&&W.mipmapsAutoUpdate===!0){let J=x(T),ne=n.get(W).__webglTexture;t.bindTexture(J,ne),S(J),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(ce(T)===!1){let b=T.textures,I=T.width,X=T.height,W=s.COLOR_BUFFER_BIT,J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=n.get(T),D=b.length>1;if(D)for(let te=0;te<b.length;te++)t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let te=0;te<b.length;te++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(W|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(W|=s.STENCIL_BUFFER_BIT)),D){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ne.__webglColorRenderbuffer[te]);let pe=n.get(b[te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pe,0)}s.blitFramebuffer(0,0,I,X,0,0,I,X,W,s.NEAREST),l===!0&&(Fe.length=0,Fe.push(s.COLOR_ATTACHMENT0+te),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Fe.push(J),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),D)for(let te=0;te<b.length;te++){t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,ne.__webglColorRenderbuffer[te]);let pe=n.get(b[te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.TEXTURE_2D,pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let b=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ce,this.dispose=function(){for(let T of d){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):F(b))}d.clear(),u.clear()}}function sT(s,e){return{convert:function(t,n=ys){let i,r=Qe.getTransfer(n);if(t===Bn)return s.UNSIGNED_BYTE;if(t===wu)return s.UNSIGNED_SHORT_4_4_4_4;if(t===Tu)return s.UNSIGNED_SHORT_5_5_5_1;if(t===Zm)return s.UNSIGNED_INT_5_9_9_9_REV;if(t===Jm)return s.UNSIGNED_INT_10F_11F_11F_REV;if(t===Ym)return s.BYTE;if(t===$m)return s.SHORT;if(t===Oa)return s.UNSIGNED_SHORT;if(t===bu)return s.INT;if(t===Ki)return s.UNSIGNED_INT;if(t===Ei)return s.FLOAT;if(t===ni)return s.HALF_FLOAT;if(t===Km)return s.ALPHA;if(t===Qm)return s.RGB;if(t===Ai)return s.RGBA;if(t===yr)return s.DEPTH_COMPONENT;if(t===Qi)return s.DEPTH_STENCIL;if(t===eg)return s.RED;if(t===Eu)return s.RED_INTEGER;if(t===_s)return s.RG;if(t===Au)return s.RG_INTEGER;if(t===Cu)return s.RGBA_INTEGER;if(t===jl||t===Xl||t===Yl||t===$l)if(r===ht){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===jl)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Xl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Yl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===$l)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===jl)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Xl)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Yl)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===$l)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Ru||t===Pu||t===Iu||t===Lu){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Ru)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Pu)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Iu)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Lu)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Nu||t===Du||t===Fu||t===Bu||t===Uu||t===Zl||t===Ou){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Nu||t===Du)return r===ht?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Fu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(t===Bu)return i.COMPRESSED_R11_EAC;if(t===Uu)return i.COMPRESSED_SIGNED_R11_EAC;if(t===Zl)return i.COMPRESSED_RG11_EAC;if(t===Ou)return i.COMPRESSED_SIGNED_RG11_EAC}if(t===zu||t===Vu||t===ku||t===Gu||t===Hu||t===Wu||t===qu||t===ju||t===Xu||t===Yu||t===$u||t===Zu||t===Ju||t===Ku){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===zu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Vu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===ku)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Gu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Hu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Wu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===qu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===ju)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Xu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Yu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===$u)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Zu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Ju)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Ku)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Qu||t===ed||t===td){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===Qu)return r===ht?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ed)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===td)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===nd||t===id||t===Jl||t===sd){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===nd)return i.COMPRESSED_RED_RGTC1_EXT;if(t===id)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Jl)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===sd)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===vs?s.UNSIGNED_INT_24_8:s[t]!==void 0?s[t]:null}}}var rT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,aT=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ma(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:rT,fragmentShader:aT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Dd=class extends Zn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new Nd,g={},_=t.getContextAttributes(),y=null,S=null,x=[],M=[],E=new le,C=null,N=null,R=new tn;R.viewport=new ct;let j=new tn;j.viewport=new ct;let B=[R,j],F=new zl,U=null,V=null;function O(q){let $=M.indexOf(q.inputSource);if($===-1)return;let ae=x[$];ae!==void 0&&(ae.update(q.inputSource,q.frame,c||a),ae.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",k);for(let q=0;q<x.length;q++){let $=M[q];$!==null&&(M[q]=null,x[q].disconnect($))}U=null,V=null,m.reset();for(let q in g)delete g[q];if(e.setRenderTarget(y),p=null,f=null,u=null,i=null,S=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),N!==null){let q=N.camera;q.fov=N.fov,q.zoom=N.zoom,q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}function k(q){for(let $=0;$<q.removed.length;$++){let ae=q.removed[$],oe=M.indexOf(ae);oe>=0&&(M[oe]=null,x[oe].disconnect(ae))}for(let $=0;$<q.added.length;$++){let ae=q.added[$],oe=M.indexOf(ae);if(oe===-1){for(let ue=0;ue<x.length;ue++){if(ue>=M.length){M.push(ae),oe=ue;break}if(M[ue]===null){M[ue]=ae,oe=ue;break}}if(oe===-1)break}let me=x[oe];me&&me.connect(ae)}}function Y(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=x[q];return $===void 0&&($=new sr,x[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=x[q];return $===void 0&&($=new sr,x[q]=$),$.getGripSpace()},this.getHand=function(q){let $=x[q];return $===void 0&&($=new sr,x[q]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,ae=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?Qi:yr,ae=_.stencil?vs:Ki);let me={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(me),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new fn(f.textureWidth,f.textureHeight,{format:Ai,type:Bn,depthTexture:new wi(f.textureWidth,f.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new fn(p.framebufferWidth,p.framebufferHeight,{format:Ai,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await i.requestReferenceSpace(o),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()},this.updateCamera=function(q){if(i===null)return;let $=q.near,ae=q.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(ae=m.depthFar)),F.near=j.near=R.near=$,F.far=j.far=R.far=ae,U===F.near&&V===F.far||(i.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,V=F.far),F.layers.mask=6|q.layers.mask,R.layers.mask=-5&F.layers.mask,j.layers.mask=-3&F.layers.mask;let oe=q.parent,me=F.cameras;Y(F,oe);for(let ue=0;ue<me.length;ue++)Y(me[ue],oe);F.projectionMatrix.copy(R.projectionMatrix),F.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&q.isPerspectiveCamera&&(N={camera:q,fov:q.fov,zoom:q.zoom}),(function(ue,Ae,Ne){Ne===null?ue.matrix.copy(Ae.matrixWorld):(ue.matrix.copy(Ne.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Ae.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Ae.projectionMatrix),ue.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=2*tr*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)})(q,F,oe)},this.getCamera=function(){return F},this.getFoveation=function(){if(f!==null||p!==null)return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(q){return g[q]};let re=null,he=new Vg;he.setAnimationLoop(function(q,$){if(h=$.getViewerPose(c||a),d=$,h!==null){let ae=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let oe=!1;ae.length!==F.cameras.length&&(F.cameras.length=0,oe=!0);for(let ue=0;ue<ae.length;ue++){let Ae=ae[ue],Ne=null;if(p!==null)Ne=p.getViewport(Ae);else{let ie=u.getViewSubImage(f,Ae);Ne=ie.viewport,ue===0&&(e.setRenderTargetTextures(S,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(S))}let Fe=B[ue];Fe===void 0&&(Fe=new tn,Fe.layers.enable(ue),Fe.viewport=new ct,B[ue]=Fe),Fe.matrix.fromArray(Ae.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ae.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ue===0&&(F.matrix.copy(Fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),oe===!0&&F.cameras.push(Fe)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ue=u.getDepthInformation(ae[0]);ue&&ue.isValid&&ue.texture&&m.init(ue,i.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<ae.length;ue++){let Ae=ae[ue].camera;if(Ae){let Ne=g[Ae];Ne||(Ne=new Ma,g[Ae]=Ne);let Fe=u.getCameraImage(Ae);Ne.sourceTexture=Fe}}}}for(let ae=0;ae<x.length;ae++){let oe=M[ae],me=x[ae];oe!==null&&me!==void 0&&me.update(oe,$,c||a)}re&&re(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),d=null}),this.setAnimationLoop=function(q){re=q},this.dispose=function(){}}},oT=new Ve,Yg=new Oe;function lT(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===$t&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===$t&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(i.envMap.value=o,i.envMapRotation.value.setFromMatrix4(oT.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&i.envMapRotation.value.premultiply(Yg),i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap&&(i.lightMap.value=r.lightMap,i.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,i.lightMapTransform)),r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,vd(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,a,o,l){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?n(i,r):r.isMeshLambertMaterial?(n(i,r),r.envMap&&(i.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(n(i,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,r),r.envMap&&(i.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(n(i,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===$t&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,r,l)):r.isMeshMatcapMaterial?(n(i,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,r)):r.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function cT(s,e,t,n){let i={},r={};function a(u,f,p,d){if((function(v,m,g,_){let y=v.value,S=m+"_"+g;if(Array.isArray(y)){_[S]===void 0&&(_[S]=[]);let x=_[S],M=!1;for(let E=0;E<y.length;E++)l(y[E],x,E)===!0&&(M=!0);return M}return l(y,_,S)})(u,f,p,d)===!0){let v=u.__offset,m=u.value;if(Array.isArray(m)){let g=0;for(let _=0;_<m.length;_++){let y=m[_],S=c(y,!0);o(y,u.__data,g),g+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else o(m,u.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,u.__data)}}function o(u,f,p){typeof u=="number"||typeof u=="boolean"?f[p]=u:u.isMatrix3?(f[p]=u.elements[0],f[p+1]=u.elements[1],f[p+2]=u.elements[2],f[p+3]=0,f[p+4]=u.elements[3],f[p+5]=u.elements[4],f[p+6]=u.elements[5],f[p+7]=0,f[p+8]=u.elements[6],f[p+9]=u.elements[7],f[p+10]=u.elements[8],f[p+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-p),p):u.toArray(f,p)}function l(u,f,p){if(f[p]===void 0)return typeof u=="number"||typeof u=="boolean"?f[p]=u:ArrayBuffer.isView(u)?f[p]=u.slice():f[p]=u.clone(),!0;{let d=f[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return f[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,f){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let f=u.target;f.removeEventListener("dispose",h),s.deleteBuffer(i[f.id]),delete i[f.id],delete r[f.id]}return{bind:function(u,f){let p=f.program;n.uniformBlockBinding(u,p,i[u.id])},update:function(u,f){let p=i[u.id];p===void 0&&((function(m){let g=m.uniforms,_=0,y=16;for(let x=0,M=g.length;x<M;x++){let E=Array.isArray(g[x])?g[x]:[g[x]];for(let C=0,N=E.length;C<N;C++){let R=E[C],j=Array.isArray(R.value)?R.value:[R.value],B=Array.isArray(g[x])||Array.isArray(R.value),F=_;for(let V=0,O=j.length;V<O;V++){let z=c(j[V],B),k=_%y,Y=k%z.boundary,re=k+Y;_+=Y,re!==0&&y-re<z.storage&&(_+=y-re),V===0&&(F=_),_+=z.storage}let U=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new U((_-F)/Float32Array.BYTES_PER_ELEMENT),R.__offset=F}}let S=_%y;S>0&&(_+=y-S),m.__size=_,m.__cache={}})(u),p=(function(m){let g=s.createBuffer(),_=m.__size,y=m.usage;return s.bindBuffer(s.UNIFORM_BUFFER,g),s.bufferData(s.UNIFORM_BUFFER,_,y),s.bindBuffer(s.UNIFORM_BUFFER,null),g})(u),i[u.id]=p,u.addEventListener("dispose",h));let d=f.program;n.updateUBOMapping(u,d);let v=e.render.frame;r[u.id]!==v&&((function(m){let g=i[m.id],_=m.uniforms,y=m.__cache;s.bindBuffer(s.UNIFORM_BUFFER,g);for(let S=0,x=_.length;S<x;S++){let M=_[S];if(Array.isArray(M))for(let E=0,C=M.length;E<C;E++)a(M[E],S,E,y);else a(M,S,0,y)}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in i)s.deleteBuffer(i[u]);i={},r={}}}}Yg.set(-1,0,0,0,1,0,0,0,1);var hT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function uT(){return ii===null&&(ii=new va(hT,16,16,_s,ni),ii.name="DFG_LUT",ii.minFilter=En,ii.magFilter=En,ii.wrapS=Wl,ii.wrapT=Wl,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var sc=class{constructor(e={}){let{canvas:t=og(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=Bn}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=p,m=new Set([Cu,Au,Eu]),g=new Set([Bn,Ki,Oa,vs,wu,Tu]),_=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},x=null,M=null,E=[],C=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,j=!1,B=null,F=null,U=null,V=null;this._outputColorSpace=xs;let O=0,z=0,k=null,Y=-1,re=null,he=new ct,q=new ct,$=null,ae=new We(0),oe=0,me=t.width,ue=t.height,Ae=1,Ne=null,Fe=null,ie=new ct(0,0,me,ue),ce=new ct(0,0,me,ue),L=!1,Q=new Xi,T=new ya,b=!1,I=!1,X=new Ve,W=new P,J=new ct,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function te(){return k===null?Ae:1}let pe,_e,se,Ge,xe,be,ot,et,ve,Re,je,wt,lt,_t,yt,Te,Ze,$e,Wt,zt,Tt,qt,li,G=n;function eo(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",qc,!1),t.addEventListener("webglcontextrestored",jc,!1),t.addEventListener("webglcontextcreationerror",Xc,!1),G===null){let H="webgl2";if(G=eo(H,A),G===null)throw eo(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Wc()}catch(A){throw t.removeEventListener("webglcontextlost",qc,!1),t.removeEventListener("webglcontextrestored",jc,!1),t.removeEventListener("webglcontextcreationerror",Xc,!1),De("WebGLRenderer: "+A.message),A}function Wc(){pe=new bb(G),pe.init(),Tt=new sT(G,pe),_e=new mb(G,pe,e,Tt),se=new nT(G,pe),_e.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),F=G.createFramebuffer(),U=G.createFramebuffer(),V=G.createFramebuffer(),Ge=new Eb(G),xe=new Gw,be=new iT(G,pe,se,xe,_e,Tt,Ge),ot=new Mb(R),et=new I1(G),qt=new pb(G,et),ve=new wb(G,et,Ge,qt),Re=new Cb(G,ve,et,qt,Ge),$e=new Ab(G,_e,be),yt=new gb(xe),je=new kw(R,ot,pe,_e,qt,yt),wt=new lT(R,xe),lt=new Ww,_t=new Zw(pe),Ze=new db(R,ot,se,Re,d,l),Te=new tT(R,Re,_e),li=new cT(G,Ge,_e,se),Wt=new fb(G,pe,Ge),zt=new Tb(G,pe,Ge),Ge.programs=je.programs,R.capabilities=_e,R.extensions=pe,R.properties=xe,R.renderLists=lt,R.shadowMap=Te,R.state=se,R.info=Ge}v!==Bn&&(N=new Pb(v,t.width,t.height,o,i,r));let Pt=new Dd(R,G);function qc(A){A.preventDefault(),ha("WebGLRenderer: Context Lost."),j=!0}function jc(){ha("WebGLRenderer: Context Restored."),j=!1;let A=Ge.autoReset,H=Te.enabled,Z=Te.autoUpdate,ee=Te.needsUpdate,K=Te.type;Wc(),Ge.autoReset=A,Te.enabled=H,Te.autoUpdate=Z,Te.needsUpdate=ee,Te.type=K}function Xc(A){De("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Lp(A){let H=A.target;H.removeEventListener("dispose",Lp),(function(Z){(function(ee){let K=xe.get(ee).programs;K!==void 0&&(K.forEach(function(de){je.releaseProgram(de)}),ee.isShaderMaterial&&je.releaseShaderCache(ee))})(Z),xe.remove(Z)})(H)}function Np(A,H,Z,ee){B!==null&&A.isNodeMaterial&&B.setObject(ee,A),b===!0&&yt.setState(A,Z,!1),A.transparent===!0&&A.side===ei&&A.forceSinglePass===!1?(A.side=$t,A.needsUpdate=!0,Nr(A,H,ee),A.side=gr,A.needsUpdate=!0,Nr(A,H,ee),A.side=ei):Nr(A,H,ee)}this.xr=Pt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=pe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=pe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(A){A!==void 0&&(Ae=A,this.setSize(me,ue,!1))},this.getSize=function(A){return A.set(me,ue)},this.setSize=function(A,H,Z=!0){Pt.isPresenting?Le("WebGLRenderer: Can't change size while VR device is presenting."):(me=A,ue=H,t.width=Math.floor(A*Ae),t.height=Math.floor(H*Ae),Z===!0&&(t.style.width=A+"px",t.style.height=H+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,H))},this.getDrawingBufferSize=function(A){return A.set(me*Ae,ue*Ae).floor()},this.setDrawingBufferSize=function(A,H,Z){me=A,ue=H,Ae=Z,t.width=Math.floor(A*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(v!==Bn){if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])}else De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(he)},this.getViewport=function(A){return A.copy(ie)},this.setViewport=function(A,H,Z,ee){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,H,Z,ee),se.viewport(he.copy(ie).multiplyScalar(te()).round())},this.getScissor=function(A){return A.copy(ce)},this.setScissor=function(A,H,Z,ee){A.isVector4?ce.set(A.x,A.y,A.z,A.w):ce.set(A,H,Z,ee),se.scissor(q.copy(ce).multiplyScalar(te()).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(A){se.setScissorTest(L=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){Fe=A},this.getClearColor=function(A){return A.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,Z=!0){let ee=0;if(A){let K=!1;if(k!==null){let de=k.texture.format;K=m.has(de)}if(K){let de=k.texture.type,ye=g.has(de),Se=Ze.getClearColor(),we=Ze.getClearAlpha(),Pe=Se.r,nt=Se.g,it=Se.b;ye?(_[0]=Pe,_[1]=nt,_[2]=it,_[3]=we,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=Pe,y[1]=nt,y[2]=it,y[3]=we,G.clearBufferiv(G.COLOR,0,y))}else ee|=G.COLOR_BUFFER_BIT}H&&(ee|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(ee|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&G.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",qc,!1),t.removeEventListener("webglcontextrestored",jc,!1),t.removeEventListener("webglcontextcreationerror",Xc,!1),Ze.dispose(),lt.dispose(),_t.dispose(),be.dispose(),xe.dispose(),ot.dispose(),Re.dispose(),ve.dispose(),qt.dispose(),li.dispose(),je.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Dp),Pt.removeEventListener("sessionend",Fp),is.stop()},this.renderBufferDirect=function(A,H,Z,ee,K,de){H===null&&(H=ne);let ye=K.isMesh&&K.matrixWorld.determinantAffine()<0,Se=(function(Ke,gt,Gt,Be,ke){gt.isScene!==!0&&(gt=ne),be.resetTextureUnits();let Rn=gt.fog,Zc=Be.isMeshStandardMaterial||Be.isMeshLambertMaterial||Be.isMeshPhongMaterial?gt.environment:null,Dr=k===null?R.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qe.workingColorSpace,Fr=Be.isMeshStandardMaterial||Be.isMeshLambertMaterial&&!Be.envMap||Be.isMeshPhongMaterial&&!Be.envMap,Vn=ot.get(Be.envMap||Zc,Fr),As=Be.vertexColors===!0&&!!Gt.attributes.color&&Gt.attributes.color.itemSize===4,ci=!!Gt.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),Jc=!!Gt.morphAttributes.position,Cs=!!Gt.morphAttributes.normal,Rv=!!Gt.morphAttributes.color,Kc=ti;Be.toneMapped&&(k!==null&&k.isXRRenderTarget!==!0||(Kc=R.toneMapping));let Hp=Gt.morphAttributes.position||Gt.morphAttributes.normal||Gt.morphAttributes.color,Pv=Hp!==void 0?Hp.length:0,qe=xe.get(Be),hi=M.state.lights;if(b===!0&&(I===!0||Ke!==re)){let ut=Ke===re&&Be.id===Y;yt.setState(Be,Ke,ut)}let Pn=!1,Qc=!1;Be.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==hi.state.version||ke.isBatchedMesh&&qe.batching===!1?Pn=!0:ke.isBatchedMesh||qe.batching!==!0?ke.isBatchedMesh&&qe.batchingColor===!0&&ke._colorsTexture===null||ke.isBatchedMesh&&qe.batchingColor===!1&&ke._colorsTexture!==null||ke.isInstancedMesh&&qe.instancing===!1?Pn=!0:ke.isInstancedMesh||qe.instancing!==!0?ke.isSkinnedMesh&&qe.skinning===!1?Pn=!0:ke.isSkinnedMesh||qe.skinning!==!0?ke.isInstancedMesh&&qe.instancingColor===!0&&ke.instanceColor===null||ke.isInstancedMesh&&qe.instancingColor===!1&&ke.instanceColor!==null||ke.isInstancedMesh&&qe.instancingMorph===!0&&ke.morphTexture===null||ke.isInstancedMesh&&qe.instancingMorph===!1&&ke.morphTexture!==null||qe.envMap!==Vn||Be.fog===!0&&qe.fog!==Rn?Pn=!0:qe.numClippingPlanes===void 0||qe.numClippingPlanes===yt.numPlanes&&qe.numIntersection===yt.numIntersection?qe.vertexAlphas!==As||qe.vertexTangents!==ci||qe.morphTargets!==Jc||qe.morphNormals!==Cs||qe.morphColors!==Rv||qe.morphTargetsCount!==Pv||qe.numLightProbeGrids!==zp(M.state.lightProbeGridArray)?Pn=!0:qe.outputColorSpace===Dr&&qe.toneMapping===Kc||(Qc=!0):Pn=!0:Pn=!0:Pn=!0:Pn=!0:(Pn=!0,qe.__version=Be.version);let Bi=qe.currentProgram;Pn!==!0&&Qc!==!0||(Bi=Qc===!0?(function(ut,xn,In,Ur,qp){let ss=xe.get(ut),jp=ss.currentProgram.id+","+Ur+","+qp,Or=ss.programVariants.get(jp);return Or===void 0?(Or=Nr(ut,xn,In),ss.programVariants.set(jp,Or)):(ss.currentProgram=Or,ss.uniformsList=null,ss.outputColorSpace=Ur,ss.toneMapping=qp),Or})(Be,gt,ke,Dr,Kc):Nr(Be,gt,ke),B&&Be.isNodeMaterial&&B.onUpdateProgram(Be,Bi,qe));let Wp=!1,Br=!1,eh=!1,vt=Bi.getUniforms(),_n=qe.uniforms;if(se.useProgram(Bi.program)&&(Wp=!0,Br=!0,eh=!0),Be.id!==Y&&(Y=Be.id,Br=!0),Wp||re!==Ke){se.buffers.depth.getReversed()&&Ke.reversedDepth!==!0&&(Ke._reversedDepth=!0,Ke.updateProjectionMatrix()),vt.setValue(G,"projectionMatrix",Ke.projectionMatrix),vt.setValue(G,"viewMatrix",Ke.matrixWorldInverse);let ut=vt.map.cameraPosition;ut!==void 0&&ut.setValue(G,W.setFromMatrixPosition(Ke.matrixWorld)),_e.logarithmicDepthBuffer&&vt.setValue(G,"logDepthBufFC",2/(Math.log(Ke.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&vt.setValue(G,"isOrthographic",Ke.isOrthographicCamera===!0),re!==Ke&&(re=Ke,Br=!0,eh=!0)}if(qe.needsLights&&(hi.state.sunShadowMap.length>0&&vt.setValue(G,"sunShadowMap",hi.state.sunShadowMap,be),hi.state.directionalShadowMap.length>0&&vt.setValue(G,"directionalShadowMap",hi.state.directionalShadowMap,be),hi.state.spotShadowMap.length>0&&vt.setValue(G,"spotShadowMap",hi.state.spotShadowMap,be),hi.state.pointShadowMap.length>0&&vt.setValue(G,"pointShadowMap",hi.state.pointShadowMap,be)),ke.isSkinnedMesh){vt.setOptional(G,ke,"bindMatrix"),vt.setOptional(G,ke,"bindMatrixInverse");let ut=ke.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),vt.setValue(G,"boneTexture",ut.boneTexture,be))}ke.isBatchedMesh&&(vt.setOptional(G,ke,"batchingTexture"),vt.setValue(G,"batchingTexture",ke._matricesTexture,be),vt.setOptional(G,ke,"batchingIdTexture"),vt.setValue(G,"batchingIdTexture",ke._indirectTexture,be),vt.setOptional(G,ke,"batchingColorTexture"),ke._colorsTexture!==null&&vt.setValue(G,"batchingColorTexture",ke._colorsTexture,be));let th=Gt.morphAttributes;if(th.position===void 0&&th.normal===void 0&&th.color===void 0||$e.update(ke,Gt,Bi),(Br||qe.receiveShadow!==ke.receiveShadow)&&(qe.receiveShadow=ke.receiveShadow,vt.setValue(G,"receiveShadow",ke.receiveShadow)),(Be.isMeshStandardMaterial||Be.isMeshLambertMaterial||Be.isMeshPhongMaterial)&&Be.envMap===null&&gt.environment!==null&&(_n.envMapIntensity.value=gt.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=uT()),Br){if(vt.setValue(G,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&(cn=eh,(yn=_n).ambientLightColor.needsUpdate=cn,yn.lightProbe.needsUpdate=cn,yn.sunLights.needsUpdate=cn,yn.sunLightShadows.needsUpdate=cn,yn.directionalLights.needsUpdate=cn,yn.directionalLightShadows.needsUpdate=cn,yn.pointLights.needsUpdate=cn,yn.pointLightShadows.needsUpdate=cn,yn.spotLights.needsUpdate=cn,yn.spotLightShadows.needsUpdate=cn,yn.rectAreaLights.needsUpdate=cn,yn.hemisphereLights.needsUpdate=cn),Rn&&Be.fog===!0&&wt.refreshFogUniforms(_n,Rn),wt.refreshMaterialUniforms(_n,Be,Ae,ue,M.state.transmissionRenderTarget[Ke.id]),qe.needsLights&&qe.numLightProbeGrids>0){let ut=S,xn=0;for(let In of M.state.lightProbeGridArray)In.texture!==null&&(ut.textures[xn]=In.texture,ut.min[xn]=In.boundingBox.min,ut.max[xn]=In.boundingBox.max,ut.resolution[xn]=In.resolution,xn++);for(let In in ut)ut[In].length=xn;_n.probesSH.value=ut.textures,_n.probesMin.value=ut.min,_n.probesMax.value=ut.max,_n.probesResolution.value=ut.resolution}Sr.upload(G,Vp(qe),_n,be)}var yn,cn;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(Sr.upload(G,Vp(qe),_n,be),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&vt.setValue(G,"center",ke.center),vt.setValue(G,"modelViewMatrix",ke.modelViewMatrix),vt.setValue(G,"normalMatrix",ke.normalMatrix),vt.setValue(G,"modelMatrix",ke.matrixWorld),Be.uniformsGroups!==void 0){let ut=Be.uniformsGroups;for(let xn=0,In=ut.length;xn<In;xn++){let Ur=ut[xn];li.update(Ur,Bi),li.bind(Ur,Bi)}}return Bi})(A,H,Z,ee,K);se.setMaterial(ee,ye);let we=Z.index,Pe=1;if(ee.wireframe===!0){if(we=ve.getWireframeAttribute(Z),we===void 0)return;Pe=2}let nt=Z.drawRange,it=Z.attributes.position,Ee=nt.start*Pe,Je=(nt.start+nt.count)*Pe;de!==null&&(Ee=Math.max(Ee,de.start*Pe),Je=Math.min(Je,(de.start+de.count)*Pe)),we!==null?(Ee=Math.max(Ee,0),Je=Math.min(Je,we.count)):it!=null&&(Ee=Math.max(Ee,0),Je=Math.min(Je,it.count));let Vt=Je-Ee;if(Vt<0||Vt===1/0)return;let xt;qt.setup(K,ee,Se,Z,we);let St=Wt;if(we!==null&&(xt=et.get(we),St=zt,St.setIndex(xt)),K.isMesh)ee.wireframe===!0?(se.setLineWidth(ee.wireframeLinewidth*te()),St.setMode(G.LINES)):St.setMode(G.TRIANGLES);else if(K.isLine){let Ke=ee.linewidth;Ke===void 0&&(Ke=1),se.setLineWidth(Ke*te()),K.isLineSegments?St.setMode(G.LINES):K.isLineLoop?St.setMode(G.LINE_LOOP):St.setMode(G.LINE_STRIP)}else K.isPoints?St.setMode(G.POINTS):K.isSprite&&St.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))St.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ke=K._multiDrawStarts,gt=K._multiDrawCounts,Gt=K._multiDrawCount,Be=we?et.get(we).bytesPerElement:1,ke=xe.get(ee).currentProgram.getUniforms();for(let Rn=0;Rn<Gt;Rn++)ke.setValue(G,"_gl_DrawID",Rn),St.render(Ke[Rn]/Be,gt[Rn])}else if(K.isInstancedMesh)St.renderInstances(Ee,Vt,K.count);else if(Z.isInstancedBufferGeometry){let Ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,gt=Math.min(Z.instanceCount,Ke);St.renderInstances(Ee,Vt,gt)}else St.render(Ee,Vt)},this.compile=function(A,H,Z=null){Z===null&&(Z=A),B!==null&&B.renderStart(A,H,Z),M=_t.get(Z),M.init(H),C.push(M),Z.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),A!==Z&&A.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),I=this.localClippingEnabled,b=yt.init(this.clippingPlanes,I),b===!0&&yt.setGlobalState(this.clippingPlanes,H),B!==null&&Te.render(M.state.shadowsArray,Z,H);let ee=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let de=K.material;if(de)if(Array.isArray(de))for(let ye=0;ye<de.length;ye++){let Se=de[ye];Np(Se,Z,H,K),ee.add(Se)}else Np(de,Z,H,K),ee.add(de)}),M=C.pop(),B!==null&&B.renderEnd(),ee},this.compileAsync=function(A,H,Z=null){let ee=this.compile(A,H,Z);return new Promise(K=>{function de(){ee.forEach(function(ye){let Se=xe.get(ye).currentProgram;(Se===void 0||Se.isReady())&&ee.delete(ye)}),ee.size!==0?setTimeout(de,10):K(A)}pe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Yc=null;function Dp(){is.stop()}function Fp(){is.start()}let is=new Vg;function $c(A,H,Z,ee){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let de=H.isArrayCamera?T:Q;if(!A.frustumCulled||A.intersectsFrustum(de)){ee&&J.setFromMatrixPosition(A.matrixWorld).applyMatrix4(X);let ye=Re.update(A),Se=A.material;Se.visible&&x.push(A,ye,Se,Z,J.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let de=H.isArrayCamera?T:Q;if(!A.frustumCulled||A.intersectsFrustum(de)){let ye=Re.update(A),Se=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),J.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),J.copy(ye.boundingSphere.center)),J.applyMatrix4(A.matrixWorld).applyMatrix4(X)),Array.isArray(Se)){let we=ye.groups;for(let Pe=0,nt=we.length;Pe<nt;Pe++){let it=we[Pe],Ee=Se[it.materialIndex];Ee&&Ee.visible&&x.push(A,ye,Ee,Z,J.z,it,H)}}else Se.visible&&x.push(A,ye,Se,Z,J.z,null,H)}}}let K=A.children;for(let de=0,ye=K.length;de<ye;de++)$c(K[de],H,Z,ee)}function Bp(A,H,Z,ee){let{opaque:K,transmissive:de,transparent:ye}=A;M.setupLightsView(Z),b===!0&&yt.setGlobalState(R.clippingPlanes,Z),ee&&se.viewport(he.copy(ee)),K.length>0&&to(K,H,Z),de.length>0&&to(de,H,Z),ye.length>0&&to(ye,H,Z),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Up(A,H,Z,ee){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ee.id]===void 0){let it=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ee.id]=new fn(1,1,{generateMipmaps:!0,type:it?ni:Bn,minFilter:Ji,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let K=M.state.transmissionRenderTarget[ee.id],de=ee.viewport||he;K.setSize(de.z*R.transmissionResolutionScale,de.w*R.transmissionResolutionScale);let ye=R.getRenderTarget(),Se=R.getActiveCubeFace(),we=R.getActiveMipmapLevel();R.setRenderTarget(K),R.getClearColor(ae),oe=R.getClearAlpha(),oe<1&&R.setClearColor(16777215,.5),R.clear(),D&&Ze.render(Z);let Pe=R.toneMapping;R.toneMapping=ti;let nt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),M.setupLightsView(ee),b===!0&&yt.setGlobalState(R.clippingPlanes,ee),to(A,Z,ee),be.updateMultisampleRenderTarget(K),be.updateRenderTargetMipmap(K),pe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ee=0,Je=H.length;Ee<Je;Ee++){let Vt=H[Ee],{object:xt,geometry:St,material:Ke,group:gt}=Vt;if(Ke.side===ei&&xt.layers.test(ee.layers)){let Gt=Ke.side;Ke.side=$t,Ke.needsUpdate=!0,Op(xt,Z,ee,St,Ke,gt),Ke.side=Gt,Ke.needsUpdate=!0,it=!0}}it===!0&&(be.updateMultisampleRenderTarget(K),be.updateRenderTargetMipmap(K))}R.setRenderTarget(ye,Se,we),R.setClearColor(ae,oe),nt!==void 0&&(ee.viewport=nt),R.toneMapping=Pe}function to(A,H,Z){let ee=H.isScene===!0?H.overrideMaterial:null;for(let K=0,de=A.length;K<de;K++){let ye=A[K],{object:Se,geometry:we,group:Pe}=ye,nt=ye.material;nt.allowOverride===!0&&ee!==null&&(nt=ee),Se.layers.test(Z.layers)&&Op(Se,H,Z,we,nt,Pe)}}function Op(A,H,Z,ee,K,de){B!==null&&K.isNodeMaterial&&B.setObject(A,K),A.onBeforeRender(R,H,Z,ee,K,de),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,H,Z,ee,A,de),K.transparent===!0&&K.side===ei&&K.forceSinglePass===!1?(K.side=$t,K.needsUpdate=!0,R.renderBufferDirect(Z,H,ee,K,A,de),K.side=gr,K.needsUpdate=!0,R.renderBufferDirect(Z,H,ee,K,A,de),K.side=ei):R.renderBufferDirect(Z,H,ee,K,A,de),A.onAfterRender(R,H,Z,ee,K,de)}function zp(A){let H=0;for(let Z of A)Z.texture!==null&&H++;return H}function Nr(A,H,Z){H.isScene!==!0&&(H=ne);let ee=xe.get(A),K=M.state.lights,de=M.state.shadowsArray,ye=K.state.version,Se=je.getParameters(A,K.state,de,H,Z,M.state.lightProbeGridArray),we=je.getProgramCacheKey(Se),Pe=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;let nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=ot.get(A.envMap||ee.environment,nt),ee.envMapRotation=ee.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Pe===void 0&&(A.addEventListener("dispose",Lp),Pe=new Map,ee.programs=Pe,ee.programVariants=new Map);let it=Pe.get(we);if(it!==void 0){if(ee.currentProgram===it&&ee.lightsStateVersion===ye)return kp(A,Se),it}else Se.uniforms=je.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,Z,Se),A.onBeforeCompile(Se,R),it=je.acquireProgram(Se,we),Pe.set(we,it),ee.uniforms=Se.uniforms;let Ee=ee.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ee.clippingPlanes=yt.uniform),kp(A,Se),ee.needsLights=(function(Je){return Je.isMeshLambertMaterial||Je.isMeshToonMaterial||Je.isMeshPhongMaterial||Je.isMeshStandardMaterial||Je.isShadowMaterial||Je.isShaderMaterial&&Je.lights===!0})(A),ee.lightsStateVersion=ye,ee.needsLights&&(Ee.ambientLightColor.value=K.state.ambient,Ee.lightProbe.value=K.state.probe,Ee.sunLights.value=K.state.sun,Ee.sunLightShadows.value=K.state.sunShadow,Ee.directionalLights.value=K.state.directional,Ee.directionalLightShadows.value=K.state.directionalShadow,Ee.spotLights.value=K.state.spot,Ee.spotLightShadows.value=K.state.spotShadow,Ee.rectAreaLights.value=K.state.rectArea,Ee.ltc_1.value=K.state.rectAreaLTC1,Ee.ltc_2.value=K.state.rectAreaLTC2,Ee.pointLights.value=K.state.point,Ee.pointLightShadows.value=K.state.pointShadow,Ee.hemisphereLights.value=K.state.hemi,Ee.sunShadowMatrix.value=K.state.sunShadowMatrix,Ee.sunShadowCascade.value=K.state.sunShadowCascade,Ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ee.spotLightMatrix.value=K.state.spotLightMatrix,Ee.spotLightMap.value=K.state.spotLightMap,Ee.pointShadowMatrix.value=K.state.pointShadowMatrix),ee.numLightProbeGrids=zp(M.state.lightProbeGridArray),ee.currentProgram=it,ee.uniformsList=null,it}function Vp(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Sr.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function kp(A,H){let Z=xe.get(A);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Gp(A){let H=xe.get(A);return H.__readFormat===A.format&&H.__readType===A.type||(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=_e.textureFormatReadable(A.format),H.__typeReadable=_e.textureTypeReadable(A.type)),H}is.setAnimationLoop(function(A){Yc&&Yc(A)}),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(A){Yc=A,Pt.setAnimationLoop(A),A===null?is.stop():is.start()},Pt.addEventListener("sessionstart",Dp),Pt.addEventListener("sessionend",Fp),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0)return void De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(j===!0)return;B!==null&&B.renderStart(A,H);let Z=Pt.enabled===!0&&Pt.isPresenting===!0,ee=N!==null&&(k===null||Z)&&N.begin(R,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Pt.enabled!==!0||Pt.isPresenting!==!0||N!==null&&N.isCompositing()!==!1||(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(H),H=Pt.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,H,k),M=_t.get(A,C.length),M.init(H),M.state.textureUnits=be.getTextureUnits(),C.push(M),X.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?T.setFromArrayCamera(H):Q.setFromProjectionMatrix(X,ud,H.reversedDepth),I=this.localClippingEnabled,b=yt.init(this.clippingPlanes,I),x=lt.get(A,E.length),x.init(),E.push(x),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let de=R.xr.getDepthSensingMesh();de!==null&&$c(de,H,-1/0,R.sortObjects)}$c(A,H,0,R.sortObjects),x.finish(),B!==null&&B.updateLights(M.state.lightsArray),R.sortObjects===!0&&x.sort(Ne,Fe),D=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,D&&Ze.addToRenderList(x,A),this.info.autoReset===!0&&this.info.reset(),b===!0&&yt.beginShadows();let K=M.state.shadowsArray;if(Te.render(K,A,H),b===!0&&yt.endShadows(),(ee&&N.hasRenderPass())===!1){let de=x.opaque,ye=x.transmissive;if(M.setupLights(),H.isArrayCamera){let Se=H.cameras;if(ye.length>0)for(let we=0,Pe=Se.length;we<Pe;we++)Up(de,ye,A,Se[we]);D&&Ze.render(A);for(let we=0,Pe=Se.length;we<Pe;we++){let nt=Se[we];Bp(x,A,nt,nt.viewport)}}else ye.length>0&&Up(de,ye,A,H),D&&Ze.render(A),Bp(x,A,H)}k!==null&&z===0&&(be.updateMultisampleRenderTarget(k),be.updateRenderTargetMipmap(k)),ee&&N.end(R),A.isScene===!0&&A.onAfterRender(R,A,H),qt.resetDefaultState(),Y=-1,re=null,C.pop(),C.length>0?(M=C[C.length-1],be.setTextureUnits(M.state.textureUnits),b===!0&&yt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,E.pop(),x=E.length>0?E[E.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,H,Z){let ee=xe.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),xe.get(A.texture).__webglTexture=H,xe.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Z,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let Z=xe.get(A);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,Z=0){k=A,O=H,z=Z;let ee=null,K=!1,de=!1;if(A){let ye=xe.get(A);if(ye.__useDefaultFramebuffer!==void 0)return se.bindFramebuffer(G.FRAMEBUFFER,ye.__webglFramebuffer),he.copy(A.viewport),q.copy(A.scissor),$=A.scissorTest,se.viewport(he),se.scissor(q),se.setScissorTest($),void(Y=-1);if(ye.__webglFramebuffer===void 0)be.setupRenderTarget(A);else if(ye.__hasExternalTextures)be.rebindTextures(A,xe.get(A.texture).__webglTexture,xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Pe=A.depthTexture;if(ye.__boundDepthTexture!==Pe){if(Pe!==null&&xe.has(Pe)&&(A.width!==Pe.image.width||A.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(A)}}let Se=A.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(de=!0);let we=xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ee=Array.isArray(we[H])?we[H][Z]:we[H],K=!0):ee=A.samples>0&&be.useMultisampledRTT(A)===!1?xe.get(A).__webglMultisampledFramebuffer:Array.isArray(we)?we[Z]:we,he.copy(A.viewport),q.copy(A.scissor),$=A.scissorTest}else he.copy(ie).multiplyScalar(Ae).floor(),q.copy(ce).multiplyScalar(Ae).floor(),$=L;if(Z!==0&&(ee=F),se.bindFramebuffer(G.FRAMEBUFFER,ee)&&se.drawBuffers(A,ee),se.viewport(he),se.scissor(q),se.setScissorTest($),K){let ye=xe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,ye.__webglTexture,Z)}else if(de){let ye=H;for(let Se=0;Se<A.textures.length;Se++){let we=xe.get(A.textures[Se]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Se,we.__webglTexture,Z,ye)}}else if(A!==null&&Z!==0){let ye=xe.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ye.__webglTexture,Z)}Y=-1},this.readRenderTargetPixels=function(A,H,Z,ee,K,de,ye,Se=0){if(!A||!A.isWebGLRenderTarget)return void De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye],Array.isArray(we)&&(we=we[0])),we){se.bindFramebuffer(G.FRAMEBUFFER,we);try{let Pe=A.textures[Se],nt=Pe.format,it=Pe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let Ee=Gp(Pe);if(Ee.__formatReadable===!1)return void De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)return void De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=A.width-ee&&Z>=0&&Z<=A.height-K&&G.readPixels(H,Z,ee,K,Tt.convert(nt),Tt.convert(it),de)}finally{let Pe=k!==null?xe.get(k).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(A,H,Z,ee,K,de,ye,Se=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye],Array.isArray(we)&&(we=we[0])),we){if(H>=0&&H<=A.width-ee&&Z>=0&&Z<=A.height-K){se.bindFramebuffer(G.FRAMEBUFFER,we);let Pe=A.textures[Se],nt=Pe.format,it=Pe.type;A.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let Ee=Gp(Pe);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.bufferData(G.PIXEL_PACK_BUFFER,de.byteLength,G.STREAM_READ),G.readPixels(H,Z,ee,K,Tt.convert(nt),Tt.convert(it),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Vt=k!==null?xe.get(k).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,Vt);let xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await cg(G,xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,de),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Je),G.deleteSync(xt),de}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,Z=0){let ee=Math.pow(2,-Z),K=Math.floor(A.image.width*ee),de=Math.floor(A.image.height*ee),ye=H!==null?H.x:0,Se=H!==null?H.y:0;be.setTexture2D(A,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,ye,Se,K,de),se.unbindTexture()},this.copyTextureToTexture=function(A,H,Z=null,ee=null,K=0,de=0){let ye,Se,we,Pe,nt,it,Ee,Je,Vt,xt=A.isCompressedTexture?A.mipmaps[de]:A.image;if(Z!==null)ye=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,we=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,nt=Z.min.y,it=Z.isBox3?Z.min.z:0;else{let Vn=Math.pow(2,-K);ye=Math.floor(xt.width*Vn),Se=Math.floor(xt.height*Vn),we=A.isDataArrayTexture?xt.depth:A.isData3DTexture?Math.floor(xt.depth*Vn):1,Pe=0,nt=0,it=0}ee!==null?(Ee=ee.x,Je=ee.y,Vt=ee.z):(Ee=0,Je=0,Vt=0);let St=Tt.convert(H.format),Ke=Tt.convert(H.type),gt;H.isData3DTexture?(be.setTexture3D(H,0),gt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(be.setTexture2DArray(H,0),gt=G.TEXTURE_2D_ARRAY):(be.setTexture2D(H,0),gt=G.TEXTURE_2D),se.activeTexture(G.TEXTURE0),se.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),se.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),se.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Gt=se.getParameter(G.UNPACK_ROW_LENGTH),Be=se.getParameter(G.UNPACK_IMAGE_HEIGHT),ke=se.getParameter(G.UNPACK_SKIP_PIXELS),Rn=se.getParameter(G.UNPACK_SKIP_ROWS),Zc=se.getParameter(G.UNPACK_SKIP_IMAGES);se.pixelStorei(G.UNPACK_ROW_LENGTH,xt.width),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xt.height),se.pixelStorei(G.UNPACK_SKIP_PIXELS,Pe),se.pixelStorei(G.UNPACK_SKIP_ROWS,nt),se.pixelStorei(G.UNPACK_SKIP_IMAGES,it);let Dr=A.isDataArrayTexture||A.isData3DTexture,Fr=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Vn=xe.get(A),As=xe.get(H),ci=xe.get(Vn.__renderTarget),Jc=xe.get(As.__renderTarget);se.bindFramebuffer(G.READ_FRAMEBUFFER,ci.__webglFramebuffer),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,Jc.__webglFramebuffer);for(let Cs=0;Cs<we;Cs++)Dr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xe.get(A).__webglTexture,K,it+Cs),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xe.get(H).__webglTexture,de,Vt+Cs)),G.blitFramebuffer(Pe,nt,Pe+ye,nt+Se,Ee,Je,Ee+ye,Je+Se,G.DEPTH_BUFFER_BIT,G.NEAREST);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||xe.has(A)){let Vn=xe.get(A),As=xe.get(H);se.bindFramebuffer(G.READ_FRAMEBUFFER,U),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let ci=0;ci<we;ci++)Dr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vn.__webglTexture,K,it+ci):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Vn.__webglTexture,K),Fr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,As.__webglTexture,de,Vt+ci):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,As.__webglTexture,de),K!==0?G.blitFramebuffer(Pe,nt,Pe+ye,nt+Se,Ee,Je,Ee+ye,Je+Se,G.COLOR_BUFFER_BIT,G.NEAREST):Fr?G.copyTexSubImage3D(gt,de,Ee,Je,Vt+ci,Pe,nt,ye,Se):G.copyTexSubImage2D(gt,de,Ee,Je,Pe,nt,ye,Se);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Fr?A.isDataTexture||A.isData3DTexture?G.texSubImage3D(gt,de,Ee,Je,Vt,ye,Se,we,St,Ke,xt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(gt,de,Ee,Je,Vt,ye,Se,we,St,xt.data):G.texSubImage3D(gt,de,Ee,Je,Vt,ye,Se,we,St,Ke,xt):A.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,de,Ee,Je,ye,Se,St,Ke,xt.data):A.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,de,Ee,Je,xt.width,xt.height,St,xt.data):G.texSubImage2D(G.TEXTURE_2D,de,Ee,Je,ye,Se,St,Ke,xt);se.pixelStorei(G.UNPACK_ROW_LENGTH,Gt),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Be),se.pixelStorei(G.UNPACK_SKIP_PIXELS,ke),se.pixelStorei(G.UNPACK_SKIP_ROWS,Rn),se.pixelStorei(G.UNPACK_SKIP_IMAGES,Zc),de===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(gt),se.unbindTexture()},this.initRenderTarget=function(A){xe.get(A).__webglFramebuffer===void 0&&be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?be.setTextureCube(A,0):A.isData3DTexture?be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?be.setTexture2DArray(A,0):be.setTexture2D(A,0),se.unbindTexture()},this.resetState=function(){O=0,z=0,k=null,se.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ud}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var at={id:"trip",name:"\u51FA\u5DEE",caseShell:8034876,caseTrim:2370872,lining:5464178,lidInner:4674399,ground:1317410,bg:1185567,matcap:{key:[1,.95,.84],fill:[.42,.58,.86],ambient:[.46,.5,.58],rim:[.85,.95,1]},items:{},decals:["ring"],decalColor:"#fff6e0"},oc={"book.pages":16773583,"charger.plug":16752412,"bottle.label":16052194,"bottle.cap":883310,"ball.stripe":16774888,"camera.lens":13496319,"camera.shutter":16735581,"camera.plate":12831442,"book.label":16183782,"socks.cuff":14272767,"hat.band":5913890,"laptop.screen":11125990,"kit.zip":15331820,"toy.muzzle":16773590,"toy.belly":14086651},Fd=[{id:"trip",name:"\u51FA\u5DEE",packed:!0},{id:"beach",name:"\u6D77\u6EE9",packed:!0},{id:"holiday",name:"\u8282\u65E5",packed:!1},{id:"winter",name:"\u51AC\u65E5",packed:!1}],Ms=at,br=()=>Ms,es=s=>typeof s=="number"?s:parseInt(String(s).replace("#",""),16);function dT(s){let e={};for(let n of Et)s.items&&s.items[n.id]!=null&&(e[n.id]=es(s.items[n.id]));let t={};for(let[n,i]of Object.entries(s.accents||{}))t[n]=es(i);return{...at,...s,caseShell:es(s.caseShell??at.caseShell),caseTrim:es(s.caseTrim??at.caseTrim),lining:es(s.lining??at.lining),lidInner:es(s.lidInner??at.lidInner),ground:es(s.ground??at.ground),bg:es(s.bg??at.bg),matcap:{...at.matcap,...s.matcap||{}},items:e,accents:{...oc,...t},decals:Array.isArray(s.decals)?s.decals:[]}}async function pT(s){let e=new AbortController,t=setTimeout(()=>e.abort(),2500);try{let n=await fetch(new URL("assets/themes/"+s+"/theme.json",document.baseURI).href,{signal:e.signal});if(!n.ok)throw new Error("HTTP "+n.status);return dT(await n.json())}finally{clearTimeout(t)}}async function Zg(s){let e=s;if(!e)try{e=localStorage.getItem("g01.theme")||"trip"}catch{e="trip"}return Bd(e)}async function Bd(s){let e=Fd.find(t=>t.id===s);if(!e||!e.packed||s===at.id)Ms=at;else try{Ms=await pT(s)}catch{Ms=at}try{localStorage.setItem("g01.theme",Ms.id)}catch{}return Ms}function Ud(s){let e=Ms.decals||[];if(!e.length)return null;let t=2166136261;for(let n of s)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return e[t%e.length]}var Jg=s=>{let e=Math.hypot(s[0],s[1],s[2]);return[s[0]/e,s[1]/e,s[2]/e]},Kg=(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2];function Qg(s=at.matcap){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),i=n.createImageData(256,256),r=s.key||at.matcap.key,a=s.fill||at.matcap.fill,o=s.ambient||at.matcap.ambient,l=s.rim||at.matcap.rim,c=Jg([-.5,.62,.6]),h=Jg([.6,-.35,.5]);for(let f=0;f<256;f++)for(let p=0;p<256;p++){let d=(p+.5)/256*2-1,v=1-(f+.5)/256*2,m=d*d+v*v,g=Math.sqrt(Math.max(0,1-m)),_=[d,v,g],y=Math.max(0,Kg(_,c)),S=Math.max(0,Kg(_,h)),x=y**28*.55,M=(1-g)**3*.28,E=(f*256+p)*4;for(let C=0;C<3;C++){let N=o[C]+r[C]*(.78*y**1.5+x)+a[C]*.42*S+l[C]*M;i.data[E+C]=Math.round(Math.min(1,N)*255)}i.data[E+3]=255}n.putImageData(i,0,0);let u=new ps(t);return u.colorSpace=xs,u}var Od=(s,e,t)=>Math.max(e,Math.min(t,s));function tt(s,e,t,n=.04,i=2){n=Math.min(n,s/2-1e-4,e/2-1e-4,t/2-1e-4);let r=new Tn(s,e,t,i,i,i),a=s/2-n,o=e/2-n,l=t/2-n,c=r.attributes.position,h=r.attributes.normal;for(let u=0;u<c.count;u++){let f=c.getX(u),p=c.getY(u),d=c.getZ(u),v=Od(f,-a,a),m=Od(p,-o,o),g=Od(d,-l,l),_=f-v,y=p-m,S=d-g,x=Math.hypot(_,y,S)||1;_/=x,y/=x,S/=x,c.setXYZ(u,v+_*n,m+y*n,g+S*n),h.setXYZ(u,_,y,S)}return r}function ze(s,e=[0,0,0],t=[0,0,0],n=null,i={}){let r=new Ve().compose(new P(e[0],e[1],e[2]),new Dt().setFromEuler(new bn(t[0],t[1],t[2])),new P(...n||[1,1,1]));return s.applyMatrix4(r),{geo:s,...i}}var Ri=(s,e,t,n=18)=>new Jn(s,e,t,n),ts=(s,e=16,t=12,...n)=>new ur(s,e,t,...n),lc=Math.PI/2;function mT(s){let e=[],t=[],n=[],i=[];for(let a of s){let o=a.geo.index?a.geo.toNonIndexed():a.geo,l=o.attributes.position,c=o.attributes.normal;for(let h=0;h<l.count;h++){let u=l.getX(h),f=l.getY(h),p=l.getZ(h);e.push(u,f,p),t.push(c.getX(h),c.getY(h),c.getZ(h)),n.push(a.where&&a.where(u,f,p)||a.accent||"base"),i.push(a.shade??1)}}let r=new ft;return r.setAttribute("position",new Ce(e,3)),r.setAttribute("normal",new Ce(t,3)),r.setAttribute("color",new Ce(new Float32Array(e.length),3)),r.userData={role:n,shade:i},r.computeBoundingSphere(),r}function e0(s,e,t){let n=new We(e),i=s.attributes.color,{role:r,shade:a}=s.userData,o={};for(let l=0;l<r.length;l++){let c=n;r[l]!=="base"&&(c=o[r[l]]||(o[r[l]]=new We(t[r[l]]??16777215))),i.setXYZ(l,c.r*a[l],c.g*a[l],c.b*a[l])}i.needsUpdate=!0}function gT(s,e,t,n,i=.01){let r=new fs,a=s/2-i,o=e/2-i,l=.05;r.moveTo(-a+l,-o),r.lineTo(a-l,-o),r.quadraticCurveTo(a,-o,a,-o+l),r.lineTo(a,o-l),r.quadraticCurveTo(a,o,a-l,o),r.lineTo(n,o),r.absarc(0,o,n,0,Math.PI,!0),r.lineTo(-a+l,o),r.quadraticCurveTo(-a,o,-a,o-l),r.lineTo(-a,-o+l),r.quadraticCurveTo(-a,-o,-a+l,-o);let c=Math.max(.004,t-2*i),h=new hr(r,{depth:c,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:10});return h.rotateX(Math.PI/2),h.translate(0,c/2,0),h}var vT={shirt:()=>[ze(tt(.36,.2,.46,.06),[0,0,.01]),ze(tt(.13,.17,.22,.05),[-.225,0,-.09],[0,.22,0]),ze(tt(.13,.17,.22,.05),[.225,0,-.09],[0,-.22,0]),ze(tt(.17,.05,.07,.02),[0,.1,-.2],[0,0,0],null,{shade:.78}),ze(tt(.04,.014,.3,.006),[0,.103,.05],[0,0,0],null,{shade:.86})],jeans:()=>[ze(tt(.5,.26,.18,.06),[0,0,-.18]),ze(tt(.17,.26,.38,.055),[-.135,-.01,.08],[0,-.04,0]),ze(tt(.17,.26,.38,.055),[.135,-.01,.08],[0,.08,0])],book:()=>[ze(tt(.46,.32,.34,.025)),ze(tt(.24,.008,.16,.012),[0,.163,0],[0,0,0],null,{accent:"book.label"}),ze(Ri(.045,.045,.46,12),[0,0,-.165],[0,0,lc],null,{shade:.82}),ze(tt(.42,.27,.025,.01),[0,0,.172],[0,0,0],null,{accent:"book.pages"}),ze(tt(.04,.012,.1,.004),[.1,-.1,.225],[0,.15,0],null,{accent:"book.ribbon"})],charger:()=>[ze(tt(.2,.2,.16,.045),[-.1,0,0]),ze(tt(.07,.04,.06,.012),[-.1,.115,0],[0,0,0],null,{accent:"charger.plug"}),ze(new dr(.13,.03,8,28),[.08,-.07,0],[lc,0,0],null,{shade:.88})],bottle:()=>[ze(Ri(.135,.15,.3),[0,-.09,0],[0,0,0],null,{where:(s,e)=>Math.abs(e+.09)<.05?"bottle.label":null}),ze(Ri(.055,.135,.07),[0,.095,0]),ze(Ri(.05,.055,.09),[0,.17,0]),ze(Ri(.062,.062,.05,14),[0,.235,0],[0,0,0],null,{accent:"bottle.cap"})],ball:()=>[ze(ts(.25,22,14),[0,0,0],[0,0,0],null,{where:(s,e,t)=>Math.floor((Math.atan2(t,s)+Math.PI)/(Math.PI/3))%2===0?"ball.stripe":null})],camera:()=>[ze(tt(.38,.2,.26,.03),[0,0,-.04]),ze(tt(.36,.014,.24,.012),[0,.103,-.04],[0,0,0],null,{accent:"camera.plate"}),ze(Ri(.115,.12,.17,20),[0,0,.185],[lc,0,0],null,{shade:1.2}),ze(Ri(.088,.088,.012,20),[0,0,.277],[lc,0,0],null,{accent:"camera.lens"}),ze(tt(.12,.05,.1,.02),[0,.115,-.06],[0,0,0],null,{accent:"camera.plate"}),ze(tt(.05,.02,.04,.006),[.12,.105,-.1],[0,0,0],null,{accent:"camera.shutter"})],socks:()=>[ze(tt(.13,.11,.24,.025),[-.035,0,-.03],[0,0,0],null,{where:(s,e,t)=>e>.02&&t<-.09?"socks.cuff":null}),ze(tt(.2,.11,.13,.025),[.035,0,.085])],hat:()=>[ze(Ri(.25,.25,.025,26),[0,-.075,0]),ze(Ri(.125,.145,.16,22),[0,0,0],[0,0,0],null,{where:(s,e)=>e<-.045?"hat.band":null})],laptop:()=>[ze(gT(.5,.36,.05,.05,.012)),ze(tt(.5,.03,.045,.012),[0,.012,-.165]),ze(tt(.42,.01,.25,.004),[0,.027,-.01],[0,0,0],null,{accent:"laptop.screen"})],kit:()=>[ze(new Jn(.1,.1,.28,18,1,!1,Math.PI,Math.PI).rotateZ(-Math.PI/2),[0,-.1,0]),ze(tt(.28,.03,.2,.012),[0,-.085,0]),ze(tt(.28,.012,.022,.005),[0,.1,0],[0,0,0],null,{accent:"kit.zip"}),ze(tt(.06,.012,.026,.005),[.165,.05,0],[0,0,.5],null,{accent:"kit.zip"})],toy:()=>[ze(ts(.115,16,12),[0,-.04,0],[0,0,0],[1,.85,.75],{where:(s,e,t)=>e<-.04&&t>.055?"toy.belly":null}),ze(ts(.09,16,12),[0,.065,.02]),ze(ts(.042,10,8),[-.078,.145,.01]),ze(ts(.042,10,8),[.078,.145,.01]),ze(ts(.04,10,8),[0,.05,.105],[0,0,0],[1,.8,.6],{accent:"toy.muzzle"}),ze(ts(.045,10,8),[-.135,-.03,.03]),ze(ts(.045,10,8),[.135,-.03,.03])]};function t0(s){let e=Et[s],t=mT((vT[e.id]||(()=>[ze(tt(...e.size,.03))]))());return e.id==="socks"&&t.scale(1.3,1.3,1.3),t}function cc(s){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");if(s==="ring")n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.arc(64/2,64/2,64/2-6,0,Math.PI*2),n.stroke(),n.filter="blur(2px)",n.drawImage(t,0,0);else{let r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64)}let i=new ps(t);return i.colorSpace=xs,i}function n0(s,e=at.decalColor){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");if(i.translate(256/2,256/2),i.fillStyle=e,i.strokeStyle=e,i.lineCap="round",i.lineJoin="round",s==="palm"){i.lineWidth=16,i.beginPath(),i.moveTo(-14,96),i.quadraticCurveTo(-6,20,14,-26),i.stroke(),i.lineWidth=12;for(let[a,o]of[[-92,-18],[-70,-62],[-16,-86],[40,-70],[78,-26]])i.beginPath(),i.moveTo(14,-26),i.quadraticCurveTo((14+a)/2,(o-26)/2-40,a,o),i.stroke()}else if(s==="sun"){i.beginPath(),i.arc(0,0,44,0,Math.PI*2),i.fill(),i.lineWidth=12;for(let a=0;a<8;a++){let o=a/8*Math.PI*2;i.beginPath(),i.moveTo(Math.cos(o)*66,Math.sin(o)*66),i.lineTo(Math.cos(o)*92,Math.sin(o)*92),i.stroke()}}else if(s==="shell"){i.beginPath(),i.moveTo(0,84);for(let a=0;a<=8;a++){let o=Math.PI+a/8*Math.PI;i.lineTo(Math.cos(o)*92,Math.sin(o)*92+14)}i.closePath(),i.fill()}else{i.beginPath();for(let a=0;a<10;a++){let o=a%2?40:96,l=-Math.PI/2+a/10*Math.PI*2;i.lineTo(Math.cos(l)*o,Math.sin(l)*o)}i.closePath(),i.fill()}let r=new ps(n);return r.colorSpace=xs,r}var Li=document.querySelector("#c"),zd=new URLSearchParams(location.search),i0={aa:zd.get("aa")!=="0"&&Ue.RENDER.antialias,pr:zd.has("pr")?kn(Number(zd.get("pr"))||1,.25,2):Math.min(window.devicePixelRatio,Ue.RENDER.maxPixelRatio)},_T=2,Ya=Ue.CASE,Ii=null,on=null,Ht=null;var uc=new P(0,1.6,1).normalize(),s0=new P(0,uc.z,-uc.y).normalize(),r0=-.12,vc=at,wr=null,hc=null,dc=null,h0=Ue.LIMITS.maxItems,_c=Et.map((s,e)=>t0(e)),jd=Et.map(s=>new Ti({color:16777215,vertexColors:!0,transparent:(s.alpha??1)<1,opacity:s.alpha??1})),yT=new mn({color:0}),ri=Et.map((s,e)=>{let t=new ar(_c[e],jd[e],h0);return t.instanceMatrix.setUsage(Ql),t.frustumCulled=!1,t.userData.type=e,t.count=0,t}),Rr=Et.map(()=>[]),Cn=new ar(new or(1,18).rotateX(-Math.PI/2),new mn({map:cc("blob"),color:726048,transparent:!0,opacity:.78,depthWrite:!1}),h0);Cn.instanceMatrix.setUsage(Ql);Cn.frustumCulled=!1;Cn.count=0;Cn.renderOrder=1;var pc=[],Gd=0,qa=new Ti({color:at.caseShell}),ja=new Ti({color:at.lining}),Hd=new Ti({color:at.lidInner}),Tr=new Ti({color:at.caseTrim}),xT=new mn({color:14278115}),Xd=new mn({color:at.ground}),ST=new mn({color:16777215}),Xa=new Yn,u0=[],d0=xr.degToRad(-105),MT=0,ln={hinge:null,closed:!1,anim:null},Ha=null,Wa=null,An=null;function Un(s,e,t,n,i,r=Xa){let a=new Ft(s,e);return a.position.set(t,n,i),a.userData.mat=e,r.add(a),u0.push(a),a}function bT(){let{w:s,d:e,h:t,wall:n}=Ya,i=.01;Un(tt(s+2*n+2*i,.16,e+2*n+2*i,.05),ja,0,-.08,0);for(let o of[-1,1])Un(tt(n,t,e+2*n+2*i,.03),qa,o*(s/2+i+n/2),t/2,0),Un(new Tn(i,t-.03,e),ja,o*(s/2+i/2),(t-.03)/2,0),Un(tt(s,t,n,.03),qa,0,t/2,o*(e/2+i+n/2)),Un(new Tn(s,t-.03,i),ja,0,(t-.03)/2,o*(e/2+i/2)),Un(tt(n+2*i+.04,.03,e+2*n+2*i+.04,.012),Tr,o*(s/2+i+n/2),t+.015,0),Un(tt(s,.03,n+2*i+.04,.012),Tr,0,t+.015,o*(e/2+i+n/2));Un(tt(s*.4,.08,.08,.03),Tr,0,t*.55,e/2+i+n+.03);let r=new Yn;r.position.set(0,t,-(e/2+i+n)),r.rotation.x=d0,Xa.add(r),Un(new Jn(.045,.045,s*.92,10).rotateZ(Math.PI/2),Tr,0,t,-(e/2+i+n));let a=e+2*n+2*i;Un(tt(s+2*n+2*i,.12,a,.05),qa,0,.06,a/2,r),Un(tt(s-.1,.04,e-.1,.015),Hd,0,-.02,a/2,r),An=new Ft(new Kn(.7,.7),new mn({transparent:!0,depthWrite:!1,opacity:.92})),An.rotation.x=Math.PI/2,An.position.set(s*.22,-.045,a/2),An.visible=!1,r.add(An),ln.hinge=r}var Wd=[],p0=null,wT=.9,Vd=new P;function TT(s){let e=0;for(let t of Wd)Vd.copy(t).project(s),e=Math.max(e,Math.abs(Vd.x),Math.abs(Vd.y));return e}function f0(){Ii=new sc({canvas:Li,antialias:i0.aa,powerPreference:"high-performance"}),Ii.setPixelRatio(i0.pr),Ii.shadowMap.enabled=!1,on=new da,on.background=new We(at.bg),Ht=new tn(48,1,.1,60),Ha=new Ft(new Kn(30,30),Xd),Ha.rotation.x=-Math.PI/2,Ha.position.y=-.17,on.add(Ha),Wa=new Ft(new Kn(Ya.w+2.4,Ya.d+2.4),new mn({map:cc("blob"),color:924202,transparent:!0,opacity:.75,depthWrite:!1})),Wa.rotation.x=-Math.PI/2,Wa.position.y=-.165,on.add(Wa),on.add(Xa),bT();for(let e of ri)on.add(e);on.add(Cn);let s=cc("ring");for(let e=0;e<4;e++){let t=new ga(new rr({map:s,color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));t.visible=!1,t.renderOrder=10,on.add(t),bs.push(t)}return At.mesh=new Ft(_c[0],new mn({color:16773800,side:$t,transparent:!0,opacity:.9,depthWrite:!1})),At.mesh.visible=!1,At.mesh.renderOrder=5,on.add(At.mesh),Xa.updateMatrixWorld(!0),Xa.traverse(e=>{if(!e.isMesh)return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;for(let n of[t.min.x,t.max.x])for(let i of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])Wd.push(e.localToWorld(new P(n,i,r)))}),p0=new an().setFromPoints(Wd).getCenter(new P),yc(vc),{renderer:Ii,scene:on,camera:Ht}}function yc(s){vc=s,hc&&hc.dispose(),hc=Qg(s.matcap||at.matcap);for(let e of[...jd,qa,ja,Hd,Tr])e.matcap=hc,e.needsUpdate=!0;Et.forEach((e,t)=>e0(_c[t],(s.items&&s.items[e.id])??e.color,s.accents||oc)),qa.color.set(s.caseShell),ja.color.set(s.lining),Hd.color.set(s.lidInner??s.lining),Tr.color.set(s.caseTrim),on&&on.background.set(dc==="silhouette"?16777215:s.bg),Xd.color.set(s.ground),xc(wr)}function xc(s){wr=s||null,An&&(An.visible=!!wr&&dc!=="silhouette",wr&&(An.material.map&&An.material.map.dispose(),An.material.map=n0(wr,vc.decalColor||at.decalColor),An.material.needsUpdate=!0))}function m0(s){dc=s||null;let e=dc==="silhouette";ri.forEach((t,n)=>t.material=e?yT:jd[n]);for(let t of u0)t.material=e?xT:t.userData.mat;Ha.material=e?ST:Xd,on.background.set(e?16777215:vc.bg),Cn.visible=!e,Wa.visible=!e;for(let t of bs)t.visible=!1;At.item=null,An.visible=!e&&!!wr}function Yd(s,e){let t=s?MT:d0;if(ln.anim=null,ln.closed=s,!e){ln.hinge.rotation.x=t;return}ln.anim={t0:performance.now(),from:ln.hinge.rotation.x,to:t}}function g0(s){if(!ln.anim)return;let e=kn((s-ln.anim.t0)/Ue.LID_MS,0,1),t=1-(1-e)**3;ln.hinge.rotation.x=ln.anim.from+(ln.anim.to-ln.anim.from)*t,e>=1&&(ln.anim=null)}function v0(){return ln.closed}var Ar=new Ve,fc=new P,a0=new Dt,LI=new P(1,1,1),ET=new Dt,mc=new P;function AT(s){if(s.shadow<0)return;let{x:e,y:t,z:n,w:i}=s.body.quaternion,r=1-2*(t*t+n*n),a=2*(e*t-n*i),o=2*(e*n+t*i),l=2*(e*t+n*i),c=1-2*(e*e+n*n),h=2*(t*n-e*i),u=2*(e*n-t*i),f=2*(t*n+e*i),p=1-2*(e*e+t*t),d=s.half.x,v=s.half.y,m=s.half.z,g=Math.abs(r)*d+Math.abs(a)*v+Math.abs(o)*m,_=Math.abs(u)*d+Math.abs(f)*v+Math.abs(p)*m,y=Math.abs(l)*d+Math.abs(c)*v+Math.abs(h)*m;fc.set(s.body.position.x,s.body.position.y-y+.006,s.body.position.z),mc.set(g*1.3,1,_*1.3),Ar.compose(fc,ET,mc),Cn.setMatrixAt(s.shadow,Ar),Cn.instanceMatrix.needsUpdate=!0}function CT(s){s.shadow=pc.length?pc.pop():Gd++,Cn.count=Gd}function RT(s){s.shadow<0||(Ar.makeScale(0,0,0),Cn.setMatrixAt(s.shadow,Ar),Cn.instanceMatrix.needsUpdate=!0,pc.push(s.shadow),s.shadow=-1)}function gc(s){fc.copy(s.body.position),a0.copy(s.body.quaternion);let e=s.pop||1;mc.set(e,e,e),Ar.compose(fc,a0,mc),ri[s.type].setMatrixAt(s.slot,Ar),ri[s.type].instanceMatrix.needsUpdate=!0,s.needSync=!1,AT(s)}function _0(s){let e=Rr[s.type];s.slot=e.length,e.push(s),ri[s.type].count=e.length,s.shadow>=0||CT(s),gc(s)}function Sc(s){let e=Rr[s.type],t=e.length-1;if(s.slot!==t){let n=e[t];e[s.slot]=n,n.slot=s.slot,gc(n)}e.pop(),ri[s.type].count=t,s.slot=-1,RT(s)}function y0(){for(let s of Rr)s.length=0;for(let s of ri)s.count=0;pc.length=0,Gd=0,Cn.count=0}function x0(){let s=0;for(let e of Rr)s+=e.length;return s}function Mc(){let s=!1;for(let e of Rr)for(let t of e)t.body.sleepState!==_T?(gc(t),t.needSync=!0,s=!0):t.needSync&&(gc(t),s=!0);if(s)for(let e of ri)e.count&&(e.instanceMatrix.needsUpdate=!0)}var Er=new Map,bs=[],PT=0,At={mesh:null,item:null,t0:0,ms:0},ns=0,Cr=!1,kd=0,o0=new bn,l0=new Dt,qd=new Dt;function $d(s){Cr=!!s,Cr&&Zd()}function Zd(){for(let s of Er.keys())s.pop=1;Er.clear();for(let s of bs)s.visible=!1;At.item=null,ns=0}function S0(s){Cr||!s||s.state!=="inCase"||(Er.set(s,performance.now()),s.needSync=!0)}function M0(s){if(Cr||!bs.length)return;let e=bs[PT++%bs.length];e.position.set(s.x,s.y,s.z),e.userData.t0=performance.now(),e.visible=!0,e.material.opacity=.95}function Jd(s,e){Cr||!At.mesh||(At.item=s,At.t0=performance.now(),At.ms=e,At.mesh.geometry=_c[s.type])}function Kd(s){Cr||(ns=Math.min(1,ns+s))}function b0(s){let e=kd?Math.min(.1,(s-kd)/1e3):0;kd=s,ns>0&&(ns=Math.max(0,ns-Ie.SHAKE_DECAY*e));for(let[t,n]of Er){if(t.state!=="inCase"){t.pop=1,Er.delete(t);continue}let i=(s-n)/Ie.PRESS_MS;i>=1?(t.pop=1,t.needSync=!0,Er.delete(t)):(t.pop=1+(Ie.PRESS_POP-1)*(i<.35?i/.35:1-(i-.35)/.65),t.needSync=!0)}for(let t of bs){if(!t.visible)continue;let n=(s-t.userData.t0)/Ie.RING_MS;if(n>=1){t.visible=!1;continue}let i=Ie.RING_SIZE*(.25+.75*no.outCubic(n));t.scale.set(i,i,1),t.material.opacity=.95*(1-n*n)}if(At.item){let t=At.item;if((s-At.t0)/At.ms>=1||t.state!=="inCase")At.item=null;else{At.mesh.position.copy(t.body.position),At.mesh.quaternion.copy(t.body.quaternion);let i=1.1+.035*Math.sin(s/45);At.mesh.scale.set(i,i,i),At.mesh.material.opacity=.55+.4*Math.sin(s/60)}}At.mesh.visible=!!At.item}var bc=new Na,c0=new le,w0=new rn(new P(0,1,0),0),IT=new rn(new P(0,1,0),0),Pi=new P;function Qd(s,e){let t=Li.getBoundingClientRect();c0.set((s-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),bc.setFromCamera(c0,Ht)}function ep(s,e){Qd(s,e);for(let i of ri)i.boundingSphere=null;let t=bc.intersectObjects(ri,!1);if(!t.length)return null;let n=Rr[t[0].object.userData.type][t[0].instanceId];return n&&n.state==="inCase"?{item:n,point:{x:t[0].point.x,y:t[0].point.y,z:t[0].point.z}}:null}function T0(s,e){return Qd(s,e),bc.ray.intersectPlane(IT,Pi)&&Math.abs(Pi.x)<=Ya.w/2&&Math.abs(Pi.z)<=Ya.d/2?{x:Pi.x,z:Pi.z}:null}function E0(s){w0.constant=-s}function A0(s,e){return Qd(s,e),bc.ray.intersectPlane(w0,Pi)?{x:Pi.x,y:Pi.y,z:Pi.z}:null}var LT=new P;function tp(s,e,t){let n=LT.set(s,e,t).project(Ht),i=Li.getBoundingClientRect();return{x:i.left+(n.x+1)/2*i.width,y:i.top+(1-n.y)/2*i.height}}function C0(){let s=Li.clientWidth,e=Li.clientHeight;if(!s||!e)return!1;Ii.setSize(s,e,!1),Ht.aspect=s/e,Ht.updateProjectionMatrix();let t=p0,n=2,i=40;for(let l=0;l<40;l++){let c=(n+i)/2,h=-r0*c*Math.tan(xr.degToRad(Ht.fov)/2),u=t.clone().addScaledVector(s0,h);Ht.position.copy(u).addScaledVector(uc,c),Ht.lookAt(u),TT(Ht)<=wT?i=c:n=c}let r=i,a=-r0*r*Math.tan(xr.degToRad(Ht.fov)/2),o=t.clone().addScaledVector(s0,a);return Ht.position.copy(o).addScaledVector(uc,r),Ht.lookAt(o),qd.copy(Ht.quaternion),!0}function R0(){let s=xr.degToRad(Ie.SHAKE_MAX_DEG)*ns*ns;if(s>0){let e=performance.now()/1e3;o0.set(Math.sin(e*29.7)*s*.7,Math.sin(e*37.1+1.3)*s,Math.sin(e*43.3+2.1)*s*.6,"YXZ"),l0.setFromEuler(o0),Ht.quaternion.copy(qd).multiply(l0)}else Ht.quaternion.copy(qd);Ii.render(on,Ht)}function wc(){return{drawCalls:Ii.info.render.calls,triangles:Ii.info.render.triangles,pixelRatio:Ii.getPixelRatio()}}var Pr=Ue.CASE;function np(s){let e=s.cell??.6;return{cell:e,cols:Math.max(1,Math.floor((Pr.w-.1)/e)),rows:Math.max(1,Math.floor((Pr.d-.1)/e))}}function P0(s,e){let{cols:t,rows:n}=np(s),i=t*n,r=s.types*s.perType,a=Math.floor(r/i),o=new Array(i).fill(a),l=sh(io(i),e);for(let f=0;f<r%i;f++)o[l[f]]++;if(s.mound){let f=(t-1)/2,p=(n-1)/2,d=g=>(g%t-f)**2+(Math.floor(g/t)-p)**2,v=io(i).sort((g,_)=>d(g)-d(_)),m=Math.min(Math.floor(i/3),Math.floor((a-1)*i/2));for(let g=0;g<m;g++)o[v[g]]++,o[v[i-1-g]]--}let c=Math.max(...o),h=[];for(let f=0;f<c;f++){let p=sh(io(i).filter(d=>o[d]>f),e);for(let d of p)h.push(d)}let u=Math.floor(e()*s.types);return h.map((f,p)=>({col:f,type:(p+u)%s.types}))}function I0(s,e,t,n,i,r){let{cell:a,cols:o,rows:l}=t,c=i.x+.05,h=i.z+.05,u=kn((s.col%o-(o-1)/2)*a+(r()-.5)*e.jitter,-Pr.w/2+c,Pr.w/2-c),f=kn((Math.floor(s.col/o)-(l-1)/2)*a+(r()-.5)*e.jitter,-Pr.d/2+h,Pr.d/2-h),p=(n[s.col]??0)+i.y+.02;return{x:u,y:p,z:f,euler:[(r()-.5)*e.tilt,(r()-.5)*2*e.yaw,(r()-.5)*e.tilt]}}var L0="g01.";function Ni(s,e){try{let t=localStorage.getItem(L0+s);return t==null?e:JSON.parse(t)}catch{return e}}function ws(s,e){try{localStorage.setItem(L0+s,JSON.stringify(e))}catch{}}var Tc=[1,5,10,20,50,100];function N0(s){let e=Ni("fail."+s,0)+1;return ws("fail."+s,e),e}function ip(s){let e=Ni("fail."+s,0),t=0;for(let n of Tc)e>=n&&(t=n);return{count:e,tier:t,next:Tc.find(n=>n>e)||null}}function DT(s){let e=new TextEncoder().encode(JSON.stringify(s)),t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function FT(s){if(!s)return null;try{let e=s.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";let t=atob(e),n=Uint8Array.from(t,i=>i.charCodeAt(0));return JSON.parse(new TextDecoder().decode(n))}catch{return null}}function Ec(){return new Date(Date.now()+480*6e4).toISOString().slice(0,10)}var Ac=s=>"daily."+s;function BT(s){let e=2166136261;for(let t of s)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return 1e3+e%9e3}function D0(s){return{name:"\u6BCF\u65E5\u884C\u674E\u7BB1",types:8,perType:3,seed:BT(s),jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:`\u6BCF\u65E5\u9650\u5B9A \xB7 ${Number(s.slice(5,7))} \u6708 ${Number(s.slice(8,10))} \u65E5 \xB7 \u8FDB\u5EA6\u81EA\u52A8\u4FDD\u5B58\uFF0C\u968F\u65F6\u56DE\u6765\u63A5\u7740\u88C5`}}function Cc(){let s=new URLSearchParams(location.search);return{share:FT(s.get("share")),theme:s.get("theme")||"",artgate:s.get("artgate")||"",dev:s.get("dev")==="1",daily:s.get("daily")==="1",yaw:s.get("yaw")||""}}function F0(s){return location.origin+location.pathname+"?share="+DT(s)}async function B0(s,e,t,n){try{if(window.wx&&typeof window.wx.updateAppMessageShareData=="function")return window.wx.updateAppMessageShareData({title:e,desc:t,link:s,imgUrl:n,success(){},cancel(){}}),"wx"}catch{}try{if(navigator.share)return await navigator.share({title:e,text:t,url:s}),"native"}catch(i){if(i&&i.name==="AbortError")return"abort"}try{return await navigator.clipboard.writeText(s),"copy"}catch{}return"none"}var st=s=>document.querySelector(s),G0=s=>"#"+s.toString(16).padStart(6,"0"),H0=st("#app"),lp=st("#fly"),OT=st("#chips"),sp=st("#slotbar"),W0=[...document.querySelectorAll("#slotRow .slot")],zT=st("#hud1"),VT=st("#hud2"),kT=st("#slotHint"),rp=st("#toast"),GT=st("#flash"),ap=st("#overlay"),U0=st("#ovTitle"),O0=st("#ovSub"),Rc=st("#ovBtn"),z0=st("#ovBadge"),V0=st("#ovShare"),q0=st("#home"),vn=new Map,Ic=new Set,cp=Et.map(s=>s.color),Pc=null,Di=null,HT={play:"\u8FDB\u884C\u4E2D",win:"\u901A\u5173",lose:"\u7206\u7BB1",idle:"\u5F85\u673A"},j0=s=>cp[s];function hp(s){cp=Et.map(t=>(s.items&&s.items[t.id])??t.color),document.documentElement.style.setProperty("--brand",G0(s.caseShell));let e=Ie.LAND_BACK-1;document.documentElement.style.setProperty("--pop0",(1+e*.245).toFixed(3)),document.documentElement.style.setProperty("--pop1",(1-e*.067).toFixed(3)),document.documentElement.style.setProperty("--magnet-ms",Ie.MAGNET_MS+"ms")}function up(s){Pc=s}function X0(s){for(let e of s){let t=vn.get(e.id);t&&pp(t,e)}}function Y0(s){kT.textContent=s}function dp(s){document.body.classList.toggle("clean",!!s)}function pp(s,e){let t=Et[e.type],n=W0[0].offsetWidth||44,i=t.id==="bottle"?Math.round(n*.62):n,r=t.id==="laptop"?Math.round(n*.72):t.id==="hat"?Math.round(n*.8):n;s.dataset.type=t.id,s.style.setProperty("--col",G0(cp[e.type])),s.style.setProperty("--chip",i+"px"),s.style.width=i+"px",s.style.height=r+"px"}function $a(s){s.forEach((e,t)=>{let n=vn.get(e.id);n||(n=document.createElement("div"),n.className="chip "+Et[e.type].shape,pp(n,e),n.classList.add("landing"),OT.appendChild(n),vn.set(e.id,n));let i=W0[t];n.style.setProperty("--x",i.offsetLeft+(i.offsetWidth-n.offsetWidth)/2+"px"),n.style.setProperty("--y",i.offsetTop+(i.offsetHeight-n.offsetHeight)/2+"px")})}function $0(s,e,t){let n=vn.get(s.id);if(!n){t();return}let i=H0.getBoundingClientRect(),r={x:e.x-i.left,y:e.y-i.top},a=document.createElement("div");a.className="fly "+Et[s.type].shape,pp(a,s),n.classList.add("landing"),lp.appendChild(a);let o=a.offsetWidth/2,l=a.offsetHeight/2,c=n.getBoundingClientRect(),h={x:c.left-i.left+c.width/2,y:c.top-i.top+c.height/2},u=Ie.FLY_ARC*Math.hypot(h.x-r.x,h.y-r.y),f=performance.now(),p={done:!1,raf:0,timer:0},d=()=>{let v=Pc??Math.min(1,(performance.now()-f)/Ie.FLY_MS),m=no.outCubic(v),g=Xp(r,h,m,u),_=Ie.FLY_SCALE_FROM+(1-Ie.FLY_SCALE_FROM)*m;a.style.transform=`translate(${g.x-o}px, ${g.y-l}px) scale(${_})`,Pc===null&&v<1&&(p.raf=requestAnimationFrame(d))};p.land=()=>{p.done||(p.done=!0,cancelAnimationFrame(p.raf),clearTimeout(p.timer),Ic.delete(p),a.remove(),n.classList.remove("landing"),n.classList.add("pop"),WT(s),t())},Ic.add(p),d(),Pc===null&&(p.timer=setTimeout(p.land,Ie.FLY_MS))}function WT(s){let e=vn.get(s.id);if(!e)return;let t=r=>parseFloat(r.style.getPropertyValue("--x"))||0,n=t(e),i=[e];for(let[r,a]of vn){if(a===e||a.dataset.type!==e.dataset.type||a.classList.contains("clearing"))continue;let o=t(a)<n?1:-1;a.style.setProperty("--mx",o*Ie.MAGNET_PX+"px"),a.classList.remove("magnet"),a.offsetWidth,a.classList.add("magnet"),i.push(a)}e.style.setProperty("--mx",Ie.MAGNET_PX+"px"),setTimeout(()=>{for(let r of i)r.style.removeProperty("--mx")},Ie.MAGNET_MS+30)}function Z0(s){for(let e of s){let t=vn.get(e);t&&(t.classList.remove("hitflash"),t.offsetWidth,t.classList.add("hitflash"))}}function J0(s,e){for(let t of s)vn.get(t)?.classList.add("clearing");setTimeout(()=>{for(let t of s)vn.get(t)?.remove(),vn.delete(t);e()},260)}function K0(s,e){let t=vn.get(s);if(!t)return;let n=t.getBoundingClientRect(),i=H0.getBoundingClientRect(),r=n.left-i.left+n.width/2,a=n.top-i.top+n.height/2;for(let o=0;o<Ie.BURST_PER_CHIP;o++){let l=document.createElement("i");l.className="pt";let c=5+Math.random()*7;l.style.width=l.style.height=c+"px",o%2&&(l.style.borderRadius="50%"),l.style.background=o%3===0?"#ffffff":e,lp.appendChild(l);let h=o/Ie.BURST_PER_CHIP*Math.PI*2+Math.random()*.7,u=Ie.BURST_PX*(.55+Math.random()*.6);l.animate([{transform:`translate(${r-c/2}px, ${a-c/2}px) scale(1)`,opacity:1},{transform:`translate(${r+Math.cos(h)*u-c/2}px, ${a+Math.sin(h)*u*.7-18+26-c/2}px) scale(.2)`,opacity:0}],{duration:Ie.BURST_MS,easing:"cubic-bezier(.1, .7, .3, 1)"}).onfinish=()=>l.remove()}}function Q0(s){GT.animate([{opacity:s},{opacity:0}],{duration:140,easing:"ease-out"})}function ev(){sp.classList.remove("pulse"),sp.offsetWidth,sp.classList.add("pulse")}function tv(){for(let s of Ic)s.done=!0,cancelAnimationFrame(s.raf),clearTimeout(s.timer);Ic.clear(),vn.forEach(s=>s.remove()),vn.clear(),lp.replaceChildren()}function nv(s,e){ap.classList.toggle("win",s==="win");let t=e.custom?e.name:`\u7B2C ${e.level+1} \u5173 \xB7 ${e.name}`;z0.replaceChildren(),V0.classList.toggle("hidden",s!=="lose"),s==="win"?(U0.textContent="\u51FA\u53D1\uFF01",O0.textContent=`${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Rc.textContent=e.daily?"\u56DE\u4E3B\u9875":"\u4E0B\u4E00\u5173",Rc.onclick=e.onNext):(U0.textContent="\u7206\u7BB1\u4E86\uFF01",O0.textContent=`${t} \xB7 7 \u4E2A\u69FD\u4F4D\u585E\u6EE1\uFF0C\u6CA1\u51D1\u9F50\u4E09\u4E2A\u540C\u6B3E \xB7 \u7528\u65F6 ${e.secs}s`,Rc.textContent=e.shared?"\u6211\u81EA\u5DF1\u518D\u6765\u4E00\u5C40":"\u518D\u8BD5\u4E00\u6B21",Rc.onclick=e.onRetry,e.fail&&z0.appendChild(qT(e.fail)),V0.onclick=e.onShare),ap.classList.remove("hidden")}function qT(s){let e=document.createElement("div");e.className="badge";let t=document.createElement("span");t.className="medals";for(let i of Tc){let r=document.createElement("span");r.className="medal"+(s.count>=i?" on":""),r.textContent=String(i),t.appendChild(r)}let n=document.createElement("span");return n.className="medalNote",n.textContent=`\u8FD9\u5173\u8D25\u4E86 ${s.count} \u6B21${s.next?` \xB7 \u518D\u8D25 ${s.next-s.count} \u6B21\u89E3\u9501\u4E0B\u4E00\u679A\u5FBD\u7AE0`:" \xB7 \u5FBD\u7AE0\u5DF2\u96C6\u6EE1"}`,e.append(t,n),e}function iv(){ap.classList.add("hidden")}function sv(s){Di=s,st("#btnHome").onclick=fp,st("#homeClose").onclick=op,st("#homeDaily").onclick=()=>{op(),s.onDaily()},st("#tglSfx").onchange=e=>s.onToggle("sfx",e.target.checked),st("#tglMusic").onchange=e=>s.onToggle("music",e.target.checked),st("#tglVib").onchange=e=>s.onToggle("vib",e.target.checked)}function fp(){if(!Di)return;let s=st("#homeLevels");s.replaceChildren(),Di.levels().forEach((l,c)=>{let h=document.createElement("button");h.className="lv";let u=document.createElement("b");u.textContent=`\u7B2C ${c+1} \u5173`;let f=document.createElement("span");f.textContent=l.name,h.append(u,f);let p=document.createElement("em");l.fail.count?p.textContent=`\u8D25 ${l.fail.count} \u6B21${l.fail.tier?` \xB7 \u5FBD\u7AE0 ${l.fail.tier}`:""}${l.won?" \xB7 \u5DF2\u901A":""}`:l.won?p.textContent="\u5DF2\u901A\u5173":p.textContent="\u8FD8\u6CA1\u73A9",h.appendChild(p),h.onclick=()=>{op(),Di.onLevel(c)},s.appendChild(h)});let e=Di.daily(),t=st("#homeDaily");t.replaceChildren();let n=document.createElement("b");n.textContent="\u6BCF\u65E5\u884C\u674E\u7BB1";let i=document.createElement("span"),r=e.saved&&Array.isArray(e.saved.gone)?e.saved.gone.length:0;i.textContent=e.saved?e.saved.done==="win"?`${e.day} \xB7 \u5DF2\u901A\u5173`:`${e.day} \xB7 \u5DF2\u88C5 ${r} / 24 \u4EF6 \xB7 \u63A5\u7740\u4E0A\u6B21\u7EE7\u7EED`:`${e.day} \xB7 \u4ECA\u65E5\u8FD8\u6CA1\u5F00\u7BB1 \xB7 \u8FDB\u5EA6\u53EF\u7EED\u6253`,t.append(n,i);let a=st("#homeThemes");a.replaceChildren();for(let l of Di.themes){let c=document.createElement("button");c.className="theme"+(l.id===Di.theme()?" on":""),c.disabled=!l.packed,c.textContent=l.name+(l.packed?"":" \xB7 \u89C4\u5212\u4E2D"),c.onclick=()=>Di.onTheme(l.id),a.appendChild(c)}let o=Di.settings();st("#tglSfx").checked=o.sfx,st("#tglMusic").checked=o.music,st("#tglVib").checked=o.vib,q0.classList.remove("hidden")}function op(){q0.classList.add("hidden")}var k0=0;function ai(s){rp.textContent=s,rp.classList.add("show"),clearTimeout(k0),k0=setTimeout(()=>rp.classList.remove("show"),1100)}function rv(s){let e=s.custom?s.name:`\u7B2C${s.level+1}\u5173 ${s.name}`;zT.textContent=`${e}${s.shared?" \xB7 \u6C42\u52A9\u5C40":""}\u3000\u5269 ${s.inCase}\u3000\u69FD ${s.slots}/${s.slotMax}\u3000\u6D88 ${s.triples}\u7EC4\u3000${s.secs}s`,VT.textContent=`fps ${s.fps<30?s.fps.toFixed(1):Math.round(s.fps)} \xB7 draw ${s.drawCalls} \xB7 \u7269\u4F53 ${s.inCase}(\u9192${s.awake}) \xB7 \u70B9/\u62D6/\u538B ${s.stats.taps}/${s.stats.drags}/${s.stats.buried} \xB7 seed ${s.seed} \xB7 ${HT[s.phase]||s.phase}${s.errors?" \xB7 ERR "+s.errors:""}`}function av(s){st("#btnRestart").onclick=s.onRestart,st("#btnNext").onclick=s.onNext;let e=!1;st("#btnAuto").onclick=async()=>{if(e)return;e=!0;let t=await s.onAuto();e=!1,console.log("[autoplay]",JSON.stringify(t)),ai(`\u81EA\u52A8\u8BD5\u73A9\uFF1A${t.result} ${t.timeSec}s \u70B9${t.picks} \u7FFB${t.digs}`)}}function ov(s){let e={cfg:s.cfg,errors:s.errors,state:()=>{let t=s.getSlots(),n={};t.forEach(r=>n[r.type]=(n[r.type]||0)+1);let i=s.renderInfo();return{level:s.state.level,name:s.state.name,seed:s.state.seed,dig:!!s.state.dig,phase:s.state.phase,pendingEnd:s.state.pendingEnd,endResult:s.state.endResult,remaining:s.items.filter(r=>r.state==="inCase").length,flying:s.items.filter(r=>r.state==="flying").length,sceneItems:s.sceneItems(),lidClosed:s.lidClosed(),slots:t.map(r=>r.id),slotTypes:t.map(r=>s.typeId(r.type)),slotCounts:n,remainingByType:s.remainingByType(),stats:{...s.stats},timeSec:+(((s.state.t1&&s.state.pendingEnd?s.state.t1:performance.now())-s.state.t0)/1e3).toFixed(1),fps:s.fps(),drawCalls:i.drawCalls,triangles:i.triangles,awake:s.awakeCount(),bodies:s.bodyCount(),physSteps:s.steps(),lockstep:s.getLockstep(),errors:[...s.errors]}},item:t=>{let n=s.items.find(i=>i.id===t);return n?{id:n.id,type:n.type,typeId:s.typeId(n.type),state:n.state,buried:s.isBuried(n),asleep:s.isAsleep(n.body),pos:[n.body.position.x,n.body.position.y,n.body.position.z].map(i=>+i.toFixed(3))}:null},items:()=>s.items.map(t=>e.item(t.id)),accessibleItems:()=>s.items.filter(t=>t.state==="inCase"&&!s.isBuried(t)).map(t=>t.id),wakeAll:()=>s.wakeAll(),floaters:()=>s.items.filter(t=>{if(t.state!=="inCase"||!s.isAsleep(t.body))return!1;let n=s.supportGap(t.body);return!n.wall&&n.gap>s.cfg.FLOAT_GAP}).map(t=>t.id),isBuried:t=>s.isBuried(s.items.find(n=>n.id===t)),blockersOf:t=>s.blockersOf(s.items.find(n=>n.id===t)),trySelectById:t=>{let n=s.items.find(i=>i.id===t);return n?s.trySelect(n,"api"):!1},dragItem:t=>{let n=s.items.find(r=>r.id===t);if(!n||n.state!=="inCase"||s.dragInfo()||s.state.phase!=="play"||s.state.pendingEnd)return!1;let i=n.body;return s.beginDrag(n,i.position.x,i.position.y+n.half.y,i.position.z)},dragTarget:(t,n)=>s.moveDragTarget(t,n),drop:()=>s.endDrag(),dragState:()=>s.dragInfo(),lockstep:t=>s.setLockstep(t),advance:(t,n)=>new Promise(i=>{e.lockstep(!0);let r=Math.max(0,Math.round(t));if(n&&n.fast){for(;r-- >0;)s.stepPhysics();s.syncMeshes(),s.updateHud(),i();return}let a,o=l=>{let c=a===void 0?s.cfg.PHYS.step:Math.max(0,Math.min(.25,(l-a)/1e3));a=l;let h=Math.min(r,Math.max(1,Math.round(c/s.cfg.PHYS.step)));for(let u=0;u<h;u++)s.stepPhysics();r-=h,s.syncMeshes(),s.updateHud(),r>0?requestAnimationFrame(o):i()};r>0?requestAnimationFrame(o):i()}),screenPos:t=>{let n=s.items.find(i=>i.id===t);if(!n||n.state!=="inCase")return null;for(let[i,r]of s.coverOffsets){let a=s.worldToScreen(n.body.position.x+i*n.half.x,n.body.position.y+n.half.y,n.body.position.z+r*n.half.z);if(e.pickAt(a.x,a.y)===t)return a}return null},pickAt:(t,n)=>{let i=s.pickItem(t,n);return i?i.item.id:null},awakeBodies:s.awakeCount,perfReset:s.perfReset,perf:s.perfSnapshot,restart:()=>s.loadLevel(s.state.level),nextLevel:()=>s.loadLevel(s.state.level+1),loadLevel:s.loadLevel};return e}var Lc=s=>440*2**((s-69)/12),mp={hat:{noise:["highpass",7e3,.7],dur:.035,attack:.001,gain:.05},rim:{wave:"square",f0:1500,f1:900,dur:.03,attack:.001,gain:.06},shaker:{noise:["bandpass",5500,1.2],dur:.07,attack:.012,gain:.045},wood:{wave:"square",f0:1150,f1:880,dur:.035,attack:.001,gain:.07},luo:{wave:"triangle",f0:2093,f1:1900,dur:.16,attack:.002,gain:.07},gong:{wave:"sawtooth",f0:98,f1:92,dur:1.1,attack:.01,gain:.09,filter:["lowpass",420,.8]}},Ts=[{id:"trip",name:"\u8F7B\u88C5\u4E0A\u8DEF",bpm:100,beats:4,div:2,bars:8,lp:3600,gain:1,scale:[72,74,76,79,81,84,86,88],chords:{C:[48,55],Am:[45,52],F:[53,48],G:[43,50]},prog:["C","Am","F","G","C","Am","F","G"],bassPat:"R.F.R.F.",bass:{wave:"triangle",len:.9,gain:.26,attack:.006,hold:.5},compPat:"..X...X.",comp:{C:[64,67],Am:[60,64],F:[57,60],G:[62,67]},compGain:.1,lead:{wave:"triangle",gain:.3,attack:.012,hold:.55,gate:.92},melody:[[[0,2,2],[2,3,1],[3,4,1],[4,5,4]],[[0,4,2],[2,3,2],[4,2,4]],[[0,1,1],[1,2,1],[2,3,2],[4,4,4]],[[0,4,2],[2,3,2],[4,2,2],[6,1,2]],[[0,2,1],[1,3,1],[2,4,2],[4,5,4]],[[0,5,2],[2,4,2],[4,3,4]],[[0,3,2],[2,2,2],[4,1,2],[6,2,2]],[[0,1,2],[2,2,2],[4,3,2],[6,4,2]]],perc:[["x.x.x.x.","hat"],["..X...X.","rim"]]},{id:"camp",name:"\u8425\u706B",bpm:68,beats:2,div:3,bars:8,lp:1700,gain:.85,scale:[69,72,74,76,79,81,84,86,88],chords:{Am:[45,52],F:[41,48],C:[48,55],G:[43,50]},arp:{Am:[57,64,60,69,64],F:[57,60,65,69,65],C:[55,60,64,67,64],G:[55,59,62,67,62]},prog:["Am","F","C","G","Am","F","G","Am"],bassPat:"R.....",bass:{wave:"sine",len:5,gain:.3,attack:.02,hold:.7},arpPat:".xxxxx",arpGain:.11,arpLen:.9,lead:{wave:"triangle",gain:.28,attack:.06,hold:.8,gate:1},melody:[[[0,3,3],[3,2,2],[5,1,1]],[[0,2,4],[4,3,2]],[[0,4,3],[3,3,3]],[[0,2,6]],[[0,5,3],[3,4,2],[5,3,1]],[[0,4,4],[4,2,2]],[[0,3,3],[3,1,3]],[[0,0,6]]],perc:[["XxxXxx","shaker"]]},{id:"reunion",name:"\u56DE\u5BB6",bpm:112,beats:4,div:4,bars:8,lp:2800,gain:1.25,scale:[74,76,78,81,83,86,88,90,93],chords:{D:[50,57],G:[43,50],A:[45,52]},prog:["D","D","G","A","D","G","A","D"],bassPat:"R..FR..FR..FR..F",bass:{wave:"triangle",len:.8,gain:.28,attack:.004,hold:.4},lead:{wave:"square",gain:.17,attack:.004,hold:.35,gate:.8},melody:[[[0,0,2],[2,1,2],[4,2,2],[6,3,2],[8,5,4],[12,4,2],[14,3,2]],[[0,5,2],[2,6,2],[4,7,2],[6,5,2],[8,3,4],[12,2,4]],[[0,4,2],[2,3,2],[4,4,2],[6,5,2],[8,6,6],[14,5,2]],[[0,4,2],[2,5,2],[4,7,2],[6,6,2],[8,5,4],[12,4,2],[14,3,2]],[[0,3,1],[1,4,1],[2,5,2],[4,5,2],[6,6,2],[8,7,4],[12,6,2],[14,5,2]],[[0,8,4],[4,7,2],[6,6,2],[8,5,4],[12,4,4]],[[0,3,2],[2,4,2],[4,5,2],[6,7,2],[8,6,4],[12,4,2],[14,3,2]],[[0,5,6],[6,4,2],[8,3,4],[12,5,4]]],perc:[["..x...Xx..x...Xx","wood"],["....x.......x...","luo"]],gong:!0}];for(let s of Ts)s.spb=s.beats*s.div,s.loopSteps=s.spb*s.bars,s.stepSec=60/s.bpm/s.div,s.loopSec=+(s.loopSteps*s.stepSec).toFixed(1);function Nc(s,e,t,n,i,r,a,o,l){let c=s.createOscillator(),h=s.createGain(),u=Math.min(a,i*.5);c.type=t,c.frequency.value=n,h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(r,l+u),h.gain.setValueAtTime(r,l+Math.max(u,i*o)),h.gain.exponentialRampToValueAtTime(1e-4,l+i),c.connect(h).connect(e),c.start(l),c.stop(l+i+.03)}function lv(s,e,t,n,i,r){let a=s.createGain();if(a.gain.setValueAtTime(0,i),a.gain.linearRampToValueAtTime(t.gain*n,i+t.attack),a.gain.exponentialRampToValueAtTime(1e-4,i+t.dur),t.noise){let o=s.createBufferSource();o.buffer=r,o.loop=!0,o.connect(a).connect(e.perc),o.start(i,Math.random()*.9),o.stop(i+t.dur+.02)}else{let o=s.createOscillator();if(o.type=t.wave,o.frequency.setValueAtTime(t.f0,i),t.f1!==t.f0&&o.frequency.exponentialRampToValueAtTime(t.f1,i+t.dur),t.filter){let l=s.createBiquadFilter();l.type=t.filter[0],l.frequency.value=t.filter[1],l.Q.value=t.filter[2],o.connect(l).connect(a)}else o.connect(a);a.connect(e.bus),o.start(i),o.stop(i+t.dur+.02)}}function XT(s,e,t,n,i,r){let a=n%t.loopSteps,o=a/t.spb|0,l=a%t.spb,c=t.stepSec,h=t.lead;for(let p of t.melody[o])p[0]===l&&Nc(s,e.lead,h.wave,Lc(t.scale[p[1]]),p[2]*c*h.gate,h.gain,h.attack,h.hold,i);let u=t.chords[t.prog[o]],f=t.bassPat[l];if(f!=="."&&Nc(s,e.bus,t.bass.wave,Lc(f==="R"?u[0]:u[1]),t.bass.len*c,t.bass.gain,t.bass.attack,t.bass.hold,i),t.arp&&t.arpPat[l]!=="."){let p=t.arp[t.prog[o]][l-t.arpPat.indexOf("x")];Nc(s,e.lead,"triangle",Lc(p),t.arpLen*c,t.arpGain,.01,.4,i)}if(t.comp&&t.compPat[l]!==".")for(let p of t.comp[t.prog[o]])Nc(s,e.lead,"triangle",Lc(p),.5*c,t.compGain,.004,.4,i);for(let[p,d]of t.perc)p[l]!=="."&&lv(s,e,mp[d],p[l]==="X"?1:.6,i,r);t.gong&&a%(t.spb*4)===0&&lv(s,e,mp.gong,1,i,r)}function YT(s,e,t){let n=s.createGain();n.gain.value=0,n.connect(t);let i=s.createBiquadFilter();i.type="lowpass",i.frequency.value=e.lp,i.connect(n);let r=null,a=e.perc.map(([,o])=>mp[o]).find(o=>o.noise);return a&&(r=s.createBiquadFilter(),r.type=a.noise[0],r.frequency.value=a.noise[1],r.Q.value=a.noise[2],r.connect(n)),{bus:n,lead:i,perc:r}}function $T(s){let e=s.createBuffer(1,s.sampleRate,s.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return e}function cv(s){let o=null,l=!0,c=!1,h=null,u=0,f=0,p=null,d=0;function v(S){if(h!==S)return;let x=s.context();if(!x)return;x.state==="suspended"&&x.resume().catch(()=>{}),(!p||d!==x.sampleRate)&&(p=$T(x),d=x.sampleRate);let M=Ts[S.theme],E=x.currentTime+.6;for(let C=0;S.next<E&&C++<64;)XT(x,S,M,S.step,S.next,p),S.next+=M.stepSec,S.step++,f++}function m(S,x){let M=s.context();if(clearInterval(S.timer),M){let E=M.currentTime,C=Math.min(1,(E-S.startAt)/S.fade)*S.level;S.bus.gain.cancelScheduledValues(E),S.bus.gain.setValueAtTime(C,E),S.bus.gain.linearRampToValueAtTime(0,E+x)}u++,setTimeout(()=>{try{S.bus.disconnect()}catch{}},x*1e3+150)}function g(S,x){let M=s.context();if(!M)return;h&&(m(h,.8),h=null);let E=Ts[S],C=Object.assign(YT(M,E,M.destination),{theme:S,step:0,next:0,timer:0,startAt:0,fade:x,level:.12*E.gain});C.startAt=M.currentTime,C.next=C.startAt+.08,C.bus.gain.setValueAtTime(0,C.startAt),C.bus.gain.linearRampToValueAtTime(C.level,C.startAt+x),h=C,v(C),C.timer=setInterval(()=>v(C),150)}function _(S){h&&(m(h,S),h=null)}function y(S){o!=null&&l&&!c&&s.context()&&g(o,S)}return s.onUnlock(()=>y(1.2)),{playLevel(S){let x=(S%Ts.length+Ts.length)%Ts.length;o===x&&h||(o=x,y(1.2))},stop(){o=null,_(.9)},setEnabled(S){l=!!S,l?y(.8):_(.3)},setPaused(S){c=!!S,c?_(.25):y(.6)},state(){let S=s.context(),x=h;return{ctx:s.contextState(),theme:o,themeId:o==null?null:Ts[o].id,enabled:l,paused:c,scheduled:f,retired:u,voice:x&&S?{theme:x.theme,step:x.step,gain:+Math.min(1,(S.currentTime-x.startAt)/x.fade).toFixed(2)*x.level,fade:x.fade}:null}}}}var kc=[],ZT=0;function pv(s){if(s instanceof Error)return s.message;if(typeof s=="string")return s;try{return JSON.stringify(s)}catch{return String(s)}}function Tp(s){kc.push(String(s)),ZT++}window.addEventListener("error",s=>Tp(s.message||s.error||s));window.addEventListener("unhandledrejection",s=>Tp("rejection: "+pv(s.reason)));var JT=console.error.bind(console);console.error=(...s)=>{Tp("console.error: "+s.map(pv).join(" ")),JT(...s)};var{renderer:fv,scene:KT,camera:QT}=f0(),Ja=Yp(),Lr=cv(Ja),Oc=Ni("sfx",!0),yp=Ni("music",!0);Lr.setEnabled(yp);var xp=Ni("vib",!0),zc=0,Fc=0,Bc=0,hv=0,uv=0,dv=0,Sp=0,Vc=null,Ir=new Map;for(let s of["pointerdown","keydown"])window.addEventListener(s,()=>Ja.unlock(),{once:!0,capture:!0});function oi(s,e){Oc&&Ja.play(s,e)}function eE(){if(xp)try{window.wx&&typeof window.wx.vibrateShort=="function"?window.wx.vibrateShort({type:"light"}):navigator.vibrate&&navigator.vibrate(Ie.VIBRATE_MS)}catch{}}function mv(s){if(Jt)return;let e=performance.now();for(let t of s)t&&t.state==="inCase"&&Ir.set(t,{until:e+2500,falling:!1})}function tE(s){if(Ir.size)for(let[e,t]of Ir){if(e.state!=="inCase"||Eo(e.body)||s>t.until){Ir.delete(e);continue}e.body.velocity.y<-Ie.IMPACT_MIN_VY?t.falling=!0:t.falling&&(Ir.delete(e),s-dv>=Ie.IMPACT_GAP_MS&&Sp<Ie.IMPACT_MAX&&(dv=s,Sp++,oi("impact",Et[e.type].mat)))}}var mt=[],nE=1,gp=ih(1);function iE(s){let{body:e,half:t}=bf(s),n={id:nE++,type:s,body:e,half:t,state:"inCase",slot:-1,needSync:!1,selectedAt:0,pickPos:[0,0,0]};return e.userData=n,n}var ge={level:0,phase:"idle",pendingEnd:!1,endResult:null,t0:0,t1:0,seed:0,name:"",dig:!1,overrides:null,daily:null,shared:!1},Jt=!1;function gv(){Tf()}function Ep(){let s=0;for(let e of mt)e.state==="inCase"&&!Eo(e.body)&&s++;return s}function Gc(s){for(let e of mt)e.state==="inCase"&&e!==s&&e.body.wakeUp()}var On={taps:0,drags:0,buried:0,triples:0},vv=0,Rt=[],Mp=0,Fi=0,Ap="",bp=null,Cp=!1;function sE(){clearTimeout(Mp),clearTimeout(Fc),clearTimeout(Bc),Ir.clear(),Vc=null,Qa();for(let s of mt)s.state==="inCase"&&Yr(s.body);mt.length=0,y0(),Zd(),Rt=[],tv(),iv(),Yd(!1,!1)}function zn(s,e){sE(),Cp=!1,up(null),Cf(),kc.length=0,Jt=!!(e&&e.lockstep),$d(Jt),Fi=0,zc=0;let t=Object.assign({},Rs[(s%Rs.length+Rs.length)%Rs.length],e&&e.overrides||{}),n=t.types*t.perType;if(t.perType%3!==0)throw new Error(`\u5173\u5361\u300C${t.name}\u300DperType=${t.perType} \u4E0D\u662F 3 \u7684\u500D\u6570\uFF0C\u4F1A\u6709\u540C\u6B3E\u6D88\u4E0D\u5E72\u51C0`);if(n>Ue.LIMITS.maxItems)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u7269\u54C1\u6570 ${n} \u8D85\u8FC7\u5355\u5173\u4E0A\u9650 ${Ue.LIMITS.maxItems}\uFF08\u7269\u7406\u9884\u7B97\uFF0C\u89C1 levels.js\uFF09`);gp=ih(t.seed),ge.level=s,ge.name=t.name,ge.seed=t.seed,ge.dig=!!t.dig,ge.overrides=e&&e.overrides||null,ge.daily=e&&e.daily||null,ge.shared=!!(e&&e.shared),ge.phase="play",ge.pendingEnd=!1,ge.endResult=null,Ap="",bp=null,Object.assign(On,{taps:0,drags:0,buried:0,triples:0}),vv=0,Y0(t.hint);let i=np(t),r={};P0(t,gp).forEach(a=>{let o=iE(a.type),l=I0(a,t,i,r,o.half,gp);r[a.col]=l.y+o.half.y,o.body.position.set(l.x,l.y,l.z),o.body.quaternion.setFromEuler(l.euler[0],l.euler[1],l.euler[2]),Rf(o.body),mt.push(o)});for(let a=0;a<Ue.PRESETTLE_STEPS;a++)Th();mt.forEach(a=>a.body.wakeUp());for(let a=0;a<Ue.PRESETTLE_WAKE_STEPS;a++)Th();for(let a of mt)_0(a);Af(),ge.t0=performance.now(),Av(),$a(Rt),Es(!0),Lr.playLevel(ge.level)}function Ka(s){if(!s||s.state!=="inCase")return!1;let e=Eh(s);return!!e[0]||e.slice(1).filter(Boolean).length>=Ue.BURIED_EDGE_MIN}function _v(s){if(!s||s.state!=="inCase")return[];let e=new Set;return Eh(s).filter(Boolean).sort((t,n)=>n.y-t.y).map(t=>t.item.id).filter(t=>!e.has(t)&&e.add(t))}function yv(s,e){return Fs()===s?!1:(Gc(s),E0(Nf(s,e)),On.drags++,Jt||(Vc=mt.map(t=>t.state==="inCase"&&t!==s&&Ka(t))),!0)}function Qa(){let s=Fs(),e=Df();return e&&(Gc(),!Jt&&ge.phase==="play"&&(mv([s]),Sv(Vc)),Vc=null),e}function xv(){if(Jt||ge.phase!=="play"||ge.pendingEnd)return;let s=performance.now();if(s-hv<Ie.TOSS_COOLDOWN_MS)return;hv=s;let e=mt.map(n=>n.state==="inCase"&&n!==Fs()&&Ka(n)),t=[];for(let n of mt){if(n.state!=="inCase"||n===Fs())continue;let i=n.body;i.wakeUp(),i.velocity.y+=Ie.TOSS_VY*(.8+Math.random()*.4),i.velocity.x+=(Math.random()-.5)*2*Ie.TOSS_VXZ,i.velocity.z+=(Math.random()-.5)*2*Ie.TOSS_VXZ,i.angularVelocity.x+=(Math.random()-.5)*Ie.TOSS_SPIN,i.angularVelocity.z+=(Math.random()-.5)*Ie.TOSS_SPIN,t.push(n)}Sp=0,vv++,Kd(.18),oi("toss"),mv(t),Sv(e)}function Sv(s){clearTimeout(Bc),!(!s||Jt)&&(Bc=setTimeout(()=>{if(Bc=0,ge.phase!=="play"||ge.pendingEnd)return;let e=new Map;for(let i of Rt)e.set(i.type,(e.get(i.type)||0)+1);let t=null,n=0;mt.forEach((i,r)=>{if(i.state!=="inCase"||!s[r]||Ka(i)||!e.has(i.type))return;let a=e.get(i.type);a>n&&(t=i,n=a)}),t&&Ie.MAX_FOUND_PER_TURN>0&&(Jd(t,Ie.FOUND_FLASH_MS),oi("found"))},Ie.FOUND_DELAY_MS))}window.addEventListener("devicemotion",s=>{let e=s.accelerationIncludingGravity;if(!e||e.x==null||Jt||ge.phase!=="play"||Math.hypot(e.x,e.y,e.z)<Ie.SHAKE_G)return;let t=performance.now();t-uv<1e3&&xv(),uv=t});var Ct=null;Li.addEventListener("pointerdown",s=>{if(ge.phase!=="play"||ge.pendingEnd)return;let e=ep(s.clientX,s.clientY);if(!e){Ct=T0(s.clientX,s.clientY)?{empty:!0,x:s.clientX,y:s.clientY,t:performance.now(),tossed:!1}:null;return}Ct={item:e.item,point:e.point,x:s.clientX,y:s.clientY,t:performance.now(),dragged:!1},S0(e.item)});window.addEventListener("pointermove",s=>{if(!Ct)return;if(Ct.empty){if(Ct.tossed)return;let t=Math.hypot(s.clientX-Ct.x,s.clientY-Ct.y);t>=Ie.TOSS_MIN_PX&&t/Math.max(1,performance.now()-Ct.t)>=Ie.TOSS_SPEED&&(Ct.tossed=!0,xv());return}if(!Ct.dragged){if(Math.hypot(s.clientX-Ct.x,s.clientY-Ct.y)<Ue.DRAG_PX)return;if(Ct.item.state!=="inCase"){Ct=null;return}yv(Ct.item,Ct.point),Ct.dragged=!0}let e=A0(s.clientX,s.clientY);e&&Ah(e.x,e.z)});window.addEventListener("pointerup",()=>{if(!Ct)return;let s=Ct;Ct=null,!s.empty&&(s.dragged?Qa():performance.now()-s.t<Ue.TAP_MS&&Mv(s.item,"tap"))});window.addEventListener("pointercancel",()=>{Ct?.dragged&&Qa(),Ct=null});function rE(s){let e=_v(s)[0];return e===void 0?null:mt.find(t=>t.id===e)||null}function Mv(s,e){if(ge.phase!=="play"||ge.pendingEnd||s.state!=="inCase")return!1;if(Ka(s)){On.buried++;let t=rE(s),n=s.body;return n.wakeUp(),n.velocity.y+=1.2,oi("deny"),t?(Jd(t,Ie.BURIED_FLASH_MS),ai(`\u88AB${Et[t.type].name}\u538B\u4F4F\u4E86\uFF0C\u5148\u628A\u5B83\u62D6\u5F00`)):ai("\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6"),Es(!0),!1}return Za(s,e),!0}function Za(s,e){Fs()===s&&Qa();let t=s.body;s.pickPos=[t.position.x,t.position.y+s.half.y,t.position.z],Gc(s),Yr(t),Sc(s),s.state="flying",s.selectedAt=performance.now(),On.taps++,(e==="tap"||e==="api")&&(M0({x:s.pickPos[0],y:s.pickPos[1],z:s.pickPos[2]}),oi("tap"),oi("fly")),aE(s),Es(!0),Rp()}function aE(s){let e=Rt.length;if(Ue.GROUP_SAME_TYPE){for(let t=Rt.length-1;t>=0;t--)if(Rt[t].type===s.type){e=t+1;break}}Rt.splice(e,0,s),$a(Rt),$0(s,tp(s.pickPos[0],s.pickPos[1],s.pickPos[2]),()=>{s.state==="flying"&&(s.state="slot"),Rt.filter(t=>t.type===s.type&&t.state!=="cleared").length>=2&&!Jt&&oi("snap")}),!Cp&&(oE(),Rt.length>=Ue.SLOT_COUNT&&bv("lose",Ue.FLY_MS+250))}function oE(){let s=new Map;for(let e of Rt)s.set(e.type,(s.get(e.type)||0)+1);for(let[e,t]of s){if(t<3)continue;let n=Rt.filter(r=>r.type===e).slice(0,3);n.forEach(r=>{r.state="cleared",Rt.splice(Rt.indexOf(r),1)}),On.triples++;let i=n.map(r=>r.id);clearTimeout(Fc),Jt||(Fc=setTimeout(()=>{Fc=0,zc=Ie.HIT_STOP_FRAMES,Kd(Ie.SHAKE_TRAUMA),Z0(i),Q0(Ie.SCREEN_FLASH),ev();for(let r of i)K0(r,j0(e));oi("triple"),eE(),Rp()},Ue.FLY_MS)),setTimeout(()=>J0(i,()=>$a(Rt)),Ue.FLY_MS+60),lE();break}}function lE(){mt.filter(e=>e.state==="inCase"||e.state==="flying").length===0&&Rt.length===0&&bv("win",Ue.FLY_MS+Ue.LID_MS+200)}function bv(s,e){if(ge.pendingEnd=!0,ge.endResult=s,ge.t1=performance.now(),clearTimeout(Mp),Lr.stop(),s==="win")Yd(!0,!0),ge.daily||ws("won."+ge.level,!0),oi("win");else{oi("lose");let t=ge.daily?"daily":ge.level;N0(t),bp=ip(t);let n=wv();n.slots=n.slots.slice(0,Ue.SLOT_COUNT-1),Ap=F0(n)}Rp(),Mp=setTimeout(()=>{ge.phase=s,nv(s,{level:ge.level,name:ge.name,secs:((ge.t1-ge.t0)/1e3).toFixed(1),triples:On.triples,custom:!!ge.overrides,daily:!!ge.daily,shared:ge.shared,fail:bp,onNext:()=>ge.daily?fp():zn(ge.level+1),onRetry:()=>ge.daily?Pp():zn(ge.level,{overrides:ge.overrides&&!ge.shared?ge.overrides:null}),onShare:cE})},e)}async function cE(){let s=Ap;if(!s)return;let e=mt.filter(i=>i.state==="inCase").length,t=`${ge.name}\u8FD8\u5269 ${e} \u4EF6\u6CA1\u88C5\u5B8C\uFF0C\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765`,n=await B0(s,"\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765",t,new URL("assets/cover/cover.jpg",document.baseURI).href);if(n==="copy")ai("\u6C42\u52A9\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427");else if(n==="none"){try{history.replaceState(null,"",s)}catch{}ai("\u590D\u5236\u5931\u8D25\uFF1A\u6C42\u52A9\u94FE\u63A5\u5DF2\u6362\u5230\u5730\u5740\u680F")}else n==="abort"&&ai("\u5DF2\u53D6\u6D88\u5206\u4EAB")}function wv(){return{v:1,level:ge.level,overrides:ge.overrides,slots:Rt.map(s=>mt.indexOf(s)),gone:mt.filter(s=>s.state==="cleared").map(s=>mt.indexOf(s)),elapsed:Math.round((ge.t1&&ge.pendingEnd?ge.t1:performance.now())-ge.t0)}}function Tv(s){if(!s||s.v!==1||!Array.isArray(s.slots)||!Array.isArray(s.gone))return!1;let e=[...s.slots,...s.gone];if(e.some(t=>!Number.isInteger(t)||t<0||t>=mt.length)||new Set(e).size!==e.length)return!1;for(let t of s.gone){let n=mt[t];if(n.state!=="inCase")return!1;Yr(n.body),Sc(n),n.state="cleared"}for(let t of s.slots){let n=mt[t];if(n.state!=="inCase")return!1;Za(n,"restore")}return s.elapsed>0&&(ge.t0-=Math.min(s.elapsed,36e5)),Es(!0),!0}function Rp(){ge.daily&&ws(Ac(ge.daily),Object.assign(wv(),{done:ge.pendingEnd?ge.endResult:null}))}function Pp(){let s=Ec(),e=D0(s);zn(2,{overrides:e,daily:s}),xc(Ud(s));let t=Ni(Ac(s),null);t&&t.done!=="win"&&Tv(t)?ai("\u63A5\u7740\u4E0A\u6B21\u7684\u8FDB\u5EA6\u88C5"):t&&t.done==="win"&&ai("\u4ECA\u65E5\u5DF2\u901A\u5173 \xB7 \u518D\u73A9\u4E00\u6B21\u4E0D\u8BA1\u8FDB\u5EA6")}function hE(s){let e=Number.isInteger(s.level)?s.level:0;zn(e,{overrides:s.overrides||{seed:s.seed},shared:!0}),Tv(s)||ai("\u8FD9\u4E2A\u6C42\u52A9\u94FE\u63A5\u5BF9\u4E0D\u4E0A\uFF0C\u7ED9\u4F60\u5F00\u4E86\u4E00\u5C40\u65B0\u7684")}function Ev(s,e=12,t=.6){zn(2,{overrides:{types:e,perType:3,jitter:0,yaw:0,tilt:0,cell:.5,dig:!1,mound:0}});let n=new Set,i=Math.ceil(e/4);for(let r of mt){if(n.has(r.type)){Yr(r.body),Sc(r),r.state="cleared";continue}n.add(r.type);let a=r.type%4,o=Math.floor(r.type/4);r.body.position.set((a-1.5)*.62,r.half.y+.002,(o-(i-1)/2)*t),r.body.quaternion.setFromEuler(0,s,0),r.body.velocity.set(0,0,0),r.body.angularVelocity.set(0,0,0),r.body.sleep(),r.needSync=!0}Mc(),Es(!0)}window.__pickCheck=()=>Ev(.3,8,.9);window.__cover=()=>new Promise(s=>{dp(!0),zn(2,{overrides:{types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.55,dig:!0,mound:1}});let e=mt.filter(t=>t.type===0);Za(e[0],"cover"),setTimeout(()=>Za(e[1],"cover"),60),setTimeout(()=>{Cp=!0,up(.5),Za(e[2],"cover"),s({slots:Rt.length})},Ue.FLY_MS+80)});function uE(s){s&&(dp(!0),s==="gray"&&(Li.style.filter="grayscale(1)"),s==="silhouette"&&m0("silhouette"),(s==="lineup"||s==="silhouette"||s==="gray")&&Ev(Cc().yaw?Number(Cc().yaw):.35))}var Ip=0,Dc=0,vp=0,_p=0,Ot={frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0},wp=!1;function Av(){Object.assign(Ot,{frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0}),wp=!1}function dE(){let s=Math.max(1,Ot.frames),e=wc();return{frames:Ot.frames,fps:+(Ot.frames*1e3/Math.max(1e-6,Ot.msSum)).toFixed(2),avgMs:+(Ot.msSum/s).toFixed(1),maxMs:+Ot.msMax.toFixed(1),physMsPerFrame:+(Ot.physMs/s).toFixed(2),physSteps:Ot.physSteps,physMsPerStep:+(Ot.physMs/Math.max(1,Ot.physSteps)).toFixed(2),renderMs:+(Ot.renderMs/s).toFixed(2),drawCalls:e.drawCalls,triangles:e.triangles,pixelRatio:e.pixelRatio}}function pE(){let s={};for(let e of mt)e.state!=="cleared"&&(s[e.type]=(s[e.type]||0)+1);return s}function Es(){let s=mt.filter(t=>t.state==="inCase").length,e=wc();rv({level:ge.level,name:ge.name,inCase:s,slots:Rt.length,slotMax:Ue.SLOT_COUNT,triples:On.triples,secs:(((ge.t1&&ge.pendingEnd?ge.t1:performance.now())-ge.t0)/1e3).toFixed(1),fps:Ip,drawCalls:e.drawCalls,awake:Ep(),stats:{taps:On.taps,drags:On.drags,buried:On.buried},seed:ge.seed,phase:ge.phase,errors:kc.length,custom:!!ge.overrides,shared:ge.shared})}var Hc=ov({cfg:Ue,errors:kc,state:ge,stats:On,items:mt,getSlots:()=>Rt,getLockstep:()=>Jt,typeId:s=>Et[s].id,sceneItems:x0,lidClosed:v0,remainingByType:pE,fps:()=>Ip,awakeCount:Ep,bodyCount:Pf,steps:Ef,renderInfo:wc,isBuried:Ka,isAsleep:Eo,supportGap:Lf,blockersOf:_v,dragInfo:Bf,coverOffsets:Xr,wakeAll:()=>Gc(),trySelect:Mv,beginDrag:(s,e,t,n)=>yv(s,{x:e,y:t,z:n}),moveDragTarget:Ah,endDrag:Qa,setLockstep:s=>{let e=Jt;return Jt=!!s,Fi=0,$d(Jt),e},stepPhysics:gv,syncMeshes:Mc,updateHud:Es,perfReset:Av,perfSnapshot:dE,worldToScreen:tp,pickItem:ep,loadLevel:zn});window.__game=Hc;window.__bgm=()=>Lr.state();window.__autoplay=s=>nh(Hc,s);Object.assign(window,{renderer:fv,scene:KT,camera:QT});av({onRestart:()=>zn(ge.level,{overrides:ge.overrides&&!ge.shared?ge.overrides:null}),onNext:()=>zn(ge.level+1),onAuto:()=>nh(Hc)});sv({levels:()=>Rs.map((s,e)=>({name:s.name,fail:ip(e),won:!!Ni("won."+e,!1)})),daily:()=>({day:Ec(),saved:Ni(Ac(Ec()),null)}),themes:Fd,theme:()=>br().id,settings:()=>({sfx:Oc,music:yp,vib:xp}),onLevel:s=>zn(s),onDaily:Pp,onTheme:async s=>{await Bd(s),yc(br()),hp(br()),xc(ge.daily?Ud(ge.daily):null),X0(Rt)},onToggle:(s,e)=>{s==="sfx"?(Oc=e,Ja.setEnabled(e),ws("sfx",e)):s==="music"?(yp=e,Lr.setEnabled(e),ws("music",e)):(xp=e,ws("vib",e))}});function Cv(){C0()&&$a(Rt)}new ResizeObserver(Cv).observe(Li);var Uc=performance.now();document.addEventListener("visibilitychange",()=>{Uc=performance.now(),Lr.setPaused(document.hidden)});fv.setAnimationLoop(()=>{let s=Math.max(0,(performance.now()-Uc)/1e3);Uc=performance.now();let e=Uc;if(wp){let a=s*1e3;Ot.frames++,Ot.msSum+=a,a>Ot.msMax&&(Ot.msMax=a)}else wp=!0;Dc+=s,vp++,Dc>=.5&&(Ip=vp/Dc,Dc=0,vp=0);let t=Math.min(s,Ue.PHYS.maxFrameDt),n=performance.now(),i=0;if(Jt)Fi=0;else if(zc>0)zc--,Fi=0;else if(Ff()||Ep()>0){for(Fi+=t;Fi>=Ue.PHYS.step&&i<Ue.PHYS.maxSteps;)gv(),Fi-=Ue.PHYS.step,i++;i===Ue.PHYS.maxSteps&&(Fi=0)}else Fi=0;Ot.physMs+=performance.now()-n,Ot.physSteps+=i,Jt||tE(e),b0(e),Mc(),g0(e),_p+=s,_p>=.1&&(_p=0,Es());let r=performance.now();R0(),Ot.renderMs+=performance.now()-r});async function fE(){let s=Cc();s.dev&&document.body.classList.add("dev"),Ja.setEnabled(Oc),await Zg(s.theme),yc(br()),hp(br()),Cv(),s.artgate?uE(s.artgate):s.share?hE(s.share):s.daily?Pp():zn(0),console.log("[G01] ready",JSON.stringify(Hc.state()))}fE();
