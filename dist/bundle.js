var Ne={FLY_MS:300,FLY_ARC:.24,FLY_SCALE_FROM:1.28,LAND_BACK:1.9,PRESS_POP:1.1,PRESS_MS:150,RING_MS:180,RING_SIZE:.8,MAGNET_MS:170,MAGNET_PX:3,HIT_STOP_FRAMES:3,HIT_FLASH_MS:90,SHAKE_TRAUMA:.32,SHAKE_DECAY:1.7,SHAKE_MAX_DEG:.9,SCREEN_FLASH:.14,VIBRATE_MS:15,COMBO_WINDOW_MS:4500,LADDER_HZ:[523.25,587.33,659.25,783.99,880],CHORD_HZ:[523.25,659.25,783.99,1046.5],BASS_HZ:130.81,BURST_PER_CHIP:7,BURST_PX:64,BURST_MS:540,TOSS_SPEED:1.3,TOSS_MIN_PX:46,TOSS_COOLDOWN_MS:900,TOSS_VY:3,TOSS_VXZ:.7,TOSS_SPIN:6,SHAKE_G:18,FOUND_DELAY_MS:1100,FOUND_FLASH_MS:900,MAX_FOUND_PER_TURN:1,IMPACT_MIN_VY:.9,IMPACT_GAP_MS:45,IMPACT_MAX:6},ea={outCubic:s=>1-(1-s)**3,outBack:(s,e=Ne.LAND_BACK)=>1+(e+1)*(s-1)**3+e*(s-1)**2};function Vp(s,e,t,n){let i=(s.x+e.x)/2,r=(s.y+e.y)/2-n,o=1-t;return{x:o*o*s.x+2*o*t*i+t*t*e.x,y:o*o*s.y+2*o*t*r+t*t*e.y}}function kp(){let s=null,e=null,t=null,n=!0,i=0,r=0,o=0;function a(){if(s||!(window.AudioContext||window.webkitAudioContext))return s;try{s=new(window.AudioContext||window.webkitAudioContext),e=s.createGain(),e.gain.value=.55,e.connect(s.destination),t=s.createBuffer(1,s.sampleRate,s.sampleRate);let d=t.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1}catch{s=null}return s}function l(){let d=a();d&&d.state==="suspended"&&d.resume().catch(()=>{})}function c(d){let v=d.f0??440,g=d.f1??v,m=d.dur??.12,_=d.vol??.2,y=s.currentTime+(d.delay??0),M=s.createOscillator(),S=s.createGain();M.type=d.type||"sine",M.frequency.setValueAtTime(v,y),g!==v&&M.frequency.exponentialRampToValueAtTime(Math.max(20,g),y+m),S.gain.setValueAtTime(1e-4,y),S.gain.exponentialRampToValueAtTime(_,y+(d.attack??.004)),S.gain.exponentialRampToValueAtTime(1e-4,y+m),M.connect(S).connect(e),M.start(y),M.stop(y+m+.03)}function h(d){let v=d.dur??.1,g=d.vol??.2,m=d.lp??2e3,_=s.currentTime+(d.delay??0),y=s.createBufferSource();y.buffer=t,y.loop=!0,y.playbackRate.value=.8+Math.random()*.4;let M=s.createBiquadFilter();M.type="lowpass",M.frequency.setValueAtTime(m,_),d.lp1&&d.lp1!==m&&M.frequency.exponentialRampToValueAtTime(Math.max(30,d.lp1),_+v);let S=s.createGain();S.gain.setValueAtTime(1e-4,_),S.gain.exponentialRampToValueAtTime(g,_+(d.attack??.003)),S.gain.exponentialRampToValueAtTime(1e-4,_+v);let x=y.connect(M);if(d.hp){let A=s.createBiquadFilter();A.type="highpass",A.frequency.value=d.hp,x=x.connect(A)}x.connect(S).connect(e),y.start(_,Math.random()*.5),y.stop(_+v+.03)}let u={tap:()=>c({f0:880,f1:1320,dur:.07,type:"triangle",vol:.2}),fly:()=>h({dur:.16,vol:.08,lp:700,lp1:2600,hp:400}),snap:()=>{c({f0:1760,dur:.05,vol:.14}),h({dur:.02,vol:.07,lp:5e3,hp:2e3})},deny:()=>c({f0:150,f1:110,dur:.13,type:"sawtooth",vol:.1}),toss:()=>h({dur:.26,vol:.13,lp:500,lp1:3200,hp:200}),found:()=>[1318.5,1568,1975.5].forEach((d,v)=>c({f0:d,dur:.09,type:"triangle",vol:.12,delay:v*.06})),soft:()=>{h({dur:.09,vol:.22,lp:420,lp1:160}),c({f0:120,f1:55,dur:.09,vol:.18})},hard:()=>{c({f0:1500,f1:900,dur:.03,type:"square",vol:.09}),h({dur:.03,vol:.16,lp:6e3,hp:1500})},hollow:()=>{c({f0:520,f1:260,dur:.12,type:"triangle",vol:.2}),h({dur:.02,vol:.08,lp:4e3,hp:1e3})},win:()=>Ne.CHORD_HZ.forEach((d,v)=>c({f0:d,dur:.5,type:"triangle",vol:.13,delay:v*.09})),lose:()=>{c({f0:330,f1:220,dur:.25,type:"triangle",vol:.15}),c({f0:247,f1:165,dur:.35,type:"triangle",vol:.15,delay:.18})}};function p(){let d=performance.now();r=d-o<=Ne.COMBO_WINDOW_MS?r+1:1,o=d;let v=Ne.LADDER_HZ;if(r>v.length)return Ne.CHORD_HZ.forEach(m=>c({f0:m,dur:.55,type:"triangle",vol:.11})),c({f0:Ne.BASS_HZ,dur:.7,vol:.2}),h({dur:.3,vol:.04,lp:6e3,hp:2500}),r=0,0;let g=v[r-1];return c({f0:g,f1:g*1.02,dur:.16,type:"triangle",vol:.18}),c({f0:g*2,dur:.1,vol:.06}),r}function f(d,v){if(!(!n||!s||s.state==="closed"))try{s.state==="suspended"&&s.resume().catch(()=>{});let g=performance.now();if(g-i<25&&d!=="triple")return;if(i=g,d==="triple")return p();if(d==="impact")return u[v==="hollow"?"hollow":v==="hard"?"hard":"soft"]();u[d]&&u[d]()}catch{}}return{unlock:l,play:f,setEnabled:d=>n=!!d,enabled:()=>n,contextState:()=>s?s.state:"none",combo:()=>r}}var Ue={PHYS:{gravity:-22,step:1/60,maxFrameDt:.1,maxSteps:3,solverIterations:10,friction:.45,restitution:.02},ITEM:{linearDamping:.15,angularDamping:.45,sleepSpeedLimit:.35,sleepTimeLimit:.4},RENDER:{maxPixelRatio:1.5,shadowMapSize:1024,antialias:!0},LIMITS:{maxItems:36},CASE:{w:2.6,d:1.9,h:.9,wall:.12},SLOT_COUNT:7,GROUP_SAME_TYPE:!0,BURIED_EDGE_MIN:2,TAP_MS:300,DRAG_PX:12,DRAG_LIFT:.45,DRAG_MAX_Y:1.9,DRAG_FORCE:80,FLY_MS:Ne.FLY_MS,LID_MS:650,PRESETTLE_STEPS:240,PRESETTLE_WAKE_STEPS:60,FLOAT_GAP:.05},Rt=[{id:"shirt",name:"\u886C\u886B",color:16765503,shape:"box",size:[.58,.26,.48],mat:"soft"},{id:"jeans",name:"\u725B\u4ED4\u88E4",color:5211851,shape:"box",size:[.54,.3,.54],mat:"soft"},{id:"book",name:"\u4E66",color:15087942,shape:"box",size:[.46,.34,.38],mat:"hard"},{id:"charger",name:"\u5145\u7535\u5668",color:16054008,shape:"box",size:[.42,.26,.24],mat:"hard"},{id:"bottle",name:"\u6C34\u676F",color:1685670,shape:"cyl",size:[.17,.5],mat:"hollow",alpha:.86},{id:"ball",name:"\u7403",color:16219904,shape:"sphere",size:[.25],mat:"hollow"},{id:"camera",name:"\u76F8\u673A",color:2830134,shape:"box",size:[.38,.24,.38],mat:"hard"},{id:"socks",name:"\u889C\u5B50",color:9396200,shape:"box",size:[.3,.18,.3],mat:"soft"},{id:"hat",name:"\u5E3D\u5B50",color:13215339,shape:"box",size:[.5,.2,.5],mat:"soft"},{id:"laptop",name:"\u7B14\u8BB0\u672C",color:9608363,shape:"box",size:[.5,.08,.36],mat:"hard"},{id:"kit",name:"\u6D17\u6F31\u5305",color:2984543,shape:"box",size:[.3,.2,.2],mat:"soft"},{id:"toy",name:"\u73A9\u5076",color:6013163,shape:"box",size:[.36,.3,.22],mat:"soft"}],As=[{name:"\u65E5\u5E38\u51FA\u5DEE",types:3,perType:3,seed:101,jitter:0,yaw:0,tilt:0,cell:.6,dig:!1,mound:0,hint:"\u70B9\u4E00\u4E0B\u7269\u54C1\u653E\u8FDB\u69FD\u4F4D\uFF0C\u51D1 3 \u4E2A\u540C\u6B3E\u5C31\u80FD\u6D88\u9664"},{name:"\u5468\u672B\u9732\u8425",types:8,perType:3,seed:13,jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:"\u538B\u5728\u4E0B\u9762\u7684\u70B9\u4E0D\u52A8\uFF1A\u6309\u4F4F\u4E0A\u9762\u7684\u4E1C\u897F\u62D6\u5230\u4E00\u8FB9\uFF0C\u518D\u70B9\u5B83"},{name:"\u8FC7\u5E74\u56DE\u5BB6",types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:"\u4E1C\u897F\u66F4\u591A\u66F4\u4E71\uFF1A\u5148\u6E05\u8868\u9762\u7684\uFF0C\u7F3A\u7684\u90A3\u4E00\u4EF6\u8981\u7FFB\u51FA\u6765"}];var Sv=s=>new Promise(e=>setTimeout(e,s));async function Kc(s,e={}){let t=e.mode==="tap"?"tap":e.mode==="random"||e.mode==="novice"?"random":"dig",n=e.stepMs??160,i=Math.max(360,e.digMs??500),r=e.maxMs??9e4,o=e.maxDigsPerTarget??6,a=e.dragDist??.85,l=s.cfg.PHYS.step,c=U=>Math.max(1,Math.round(U/1e3/l)),h=c(n),u=c(80),p=c(180),f=c(i-260),d=c(r),v=0,g=0,m=0,_=0,y=!1,M=new Set,S=[],x=(e.seed??1)>>>0||1,A=()=>{x=x+1831565813|0;let U=x;return U=Math.imul(U^U>>>15,U|1),U^=U+Math.imul(U^U>>>7,U|61),((U^U>>>14)>>>0)/4294967296},P=async U=>{await s.advance(U,{fast:e.fast}),v+=U},N=()=>{e.onTurn&&e.onTurn(s)},C=async U=>{for(let O=0;O<o;O++){let z=s.state();if(z.phase!=="play"||z.pendingEnd)return!1;let k=s.item(U);if(!k||k.state!=="inCase")return!1;if(!k.buried)return!0;let Y=s.blockersOf(U);if(!Y.length)return!0;let re=s.item(Y[0]);if(!re||re.state!=="inCase")return!1;let he=re.pos[0]-k.pos[0],q=re.pos[2]-k.pos[2],$=Math.hypot(he,q);if($<.12){let oe=s.cfg.CASE.w/2-Math.abs(k.pos[0]),ae=s.cfg.CASE.d/2-Math.abs(k.pos[2]);oe<ae?he=Math.sign(k.pos[0])||1:q=Math.sign(k.pos[2])||1}else he/=$,q/=$;if(!s.dragItem(re.id))return!1;g++,await P(u),s.dragTarget(re.pos[0]+he*a,re.pos[2]+q*a),await P(p),s.drop(),await P(f),N()}let V=s.item(U);return!!(V&&V.state==="inCase"&&!V.buried)},j=s.lockstep(!0);try{for(;v<d;){let U=s.state();if(U.phase!=="play"||U.pendingEnd)break;let V=s.items().filter($=>$.state==="inCase");if(!V.length)break;if(t==="random"){let $=s.accessibleItems();if(!$.length){y=!0;break}m++,s.trySelectById($[Math.floor(A()*$.length)])||_++,await P(h),N();continue}let O=[...new Set(V.map($=>$.type))].sort(($,oe)=>$-oe).map($=>{let oe=V.filter(me=>me.type===$),ae=oe.filter(me=>!me.buried);return{t:$,inSlot:U.slotCounts[$]||0,acc:ae,buried:oe.filter(me=>me.buried)}}).filter($=>$.acc.length||$.buried.some(oe=>!M.has(oe.id)));if(!O.length){y=!0;break}let z=O.some($=>$.inSlot>0),k=U.slots.length>=s.cfg.SLOT_COUNT-1&&z?O.filter($=>$.inSlot>0):O,Y=$=>$.inSlot*1e3+Math.min($.acc.length,3-$.inSlot)*100+($.acc.length+$.buried.length),re=null;for(let $ of k)(!re||Y($)>Y(re))&&(re=$);if(re.acc.length){e.trace&&S.push({slot:U.slots.length,type:re.t,inSlot:re.inSlot,acc:re.acc.length,buried:re.buried.length}),m++,s.trySelectById(re.acc.map($=>$.id).sort(($,oe)=>$-oe)[0])||_++,await P(h),N();continue}if(t==="tap"){let $=k.filter(ae=>ae.acc.length);if(!$.length){y=!0;break}let oe=null;for(let ae of $)(!oe||Y(ae)>Y(oe))&&(oe=ae);m++,s.trySelectById(oe.acc.map(ae=>ae.id).sort((ae,me)=>ae-me)[0])||_++,await P(h),N();continue}let he=re.buried.filter($=>!M.has($.id));if(!he.length){y=!0;break}let q=he.reduce(($,oe)=>oe.pos[1]>$.pos[1]?oe:$);m++,s.trySelectById(q.id)||_++,await P(h),N(),await C(q.id)?M.clear():M.add(q.id)}}finally{s.drop(),s.lockstep(j)}for(let U=0;U<50;U++){let V=s.state();if(V.phase==="win"||V.phase==="lose")break;await Sv(100)}let B=s.state(),F=U=>U.phase==="win"||U.phase==="lose"?U.phase:U.endResult||"stuck";return{level:B.level,seed:B.seed,mode:t,result:F(B),timeSec:+(v*l).toFixed(1),simSteps:v,picks:m,digs:g,rejected:_,triples:B.stats.triples,buriedRejects:B.stats.buried,slotsLeft:B.slots.length,remaining:B.remaining,stuck:y,...e.trace?{trace:S}:{}}}function Qc(s){let e=s>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function eh(s,e){for(let t=s.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[s[t],s[n]]=[s[n],s[t]]}return s}var ta=s=>Array.from({length:s},(e,t)=>t),kn=(s,e,t)=>Math.max(e,Math.min(t,s));var Ui=class s{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new w);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new w);let n=this.elements,i=e.x,r=e.y,o=e.z;return t.x=n[0]*i+n[1]*r+n[2]*o,t.y=n[3]*i+n[4]*r+n[5]*o,t.z=n[6]*i+n[7]*r+n[8]*o,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new s);let n=this.elements,i=e.elements,r=t.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],u=n[5],p=n[6],f=n[7],d=n[8],v=i[0],g=i[1],m=i[2],_=i[3],y=i[4],M=i[5],S=i[6],x=i[7],A=i[8];return r[0]=o*v+a*_+l*S,r[1]=o*g+a*y+l*x,r[2]=o*m+a*M+l*A,r[3]=c*v+h*_+u*S,r[4]=c*g+h*y+u*x,r[5]=c*m+h*M+u*A,r[6]=p*v+f*_+d*S,r[7]=p*g+f*y+d*x,r[8]=p*m+f*M+d*A,t}scale(e,t){t===void 0&&(t=new s);let n=this.elements,i=t.elements;for(let r=0;r!==3;r++)i[3*r+0]=e.x*n[3*r+0],i[3*r+1]=e.y*n[3*r+1],i[3*r+2]=e.z*n[3*r+2];return t}solve(e,t){t===void 0&&(t=new w);let n=3,i=4,r=[],o,a;for(o=0;o<n*i;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+i*a]=this.elements[o+3*a];r[3]=e.x,r[7]=e.y,r[11]=e.z;let l=3,c=l,h,u=4,p;do{if(o=c-l,r[o+i*o]===0){for(a=o+1;a<c;a++)if(r[o+i*a]!==0){h=u;do p=u-h,r[p+i*o]+=r[p+i*a];while(--h);break}}if(r[o+i*o]!==0)for(a=o+1;a<c;a++){let f=r[o+i*a]/r[o+i*o];h=u;do p=u-h,r[p+i*a]=p<=o?0:r[p+i*a]-r[p+i*o]*f;while(--h)}}while(--l);if(t.z=r[2*i+3]/r[2*i+2],t.y=(r[1*i+3]-r[1*i+2]*t.z)/r[1*i+1],t.x=(r[0*i+3]-r[0*i+2]*t.z-r[0*i+1]*t.y)/r[0*i+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new s);let t=3,n=6,i=Mv,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)i[r+n*o]=this.elements[r+3*o];i[3]=1,i[9]=0,i[15]=0,i[4]=0,i[10]=1,i[16]=0,i[5]=0,i[11]=0,i[17]=1;let a=3,l=a,c,h=n,u;do{if(r=l-a,i[r+n*r]===0){for(o=r+1;o<l;o++)if(i[r+n*o]!==0){c=h;do u=h-c,i[u+n*r]+=i[u+n*o];while(--c);break}}if(i[r+n*r]!==0)for(o=r+1;o<l;o++){let p=i[r+n*o]/i[r+n*r];c=h;do u=h-c,i[u+n*o]=u<=r?0:i[u+n*o]-i[u+n*r]*p;while(--c)}}while(--a);r=2;do{o=r-1;do{let p=i[r+n*o]/i[r+n*r];c=n;do u=n-c,i[u+n*o]=i[u+n*o]-i[u+n*r]*p;while(--c)}while(o--)}while(--r);r=2;do{let p=1/i[r+n*r];c=n;do u=n-c,i[u+n*r]=i[u+n*r]*p;while(--c)}while(r--);r=2;do{o=2;do{if(u=i[t+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(r,o,u)}while(o--)}while(r--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,i=e.z,r=e.w,o=t+t,a=n+n,l=i+i,c=t*o,h=t*a,u=t*l,p=n*a,f=n*l,d=i*l,v=r*o,g=r*a,m=r*l,_=this.elements;return _[0]=1-(p+d),_[1]=h-m,_[2]=u+g,_[3]=h+m,_[4]=1-(c+d),_[5]=f-v,_[6]=u-g,_[7]=f+v,_[8]=1-(c+p),this}transpose(e){e===void 0&&(e=new s);let t=this.elements,n=e.elements,i;return n[0]=t[0],n[4]=t[4],n[8]=t[8],i=t[1],n[1]=t[3],n[3]=i,i=t[2],n[2]=t[6],n[6]=i,i=t[5],n[5]=t[7],n[7]=i,e}},Mv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w=class s{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new s);let n=e.x,i=e.y,r=e.z,o=this.x,a=this.y,l=this.z;return t.x=a*r-l*i,t.y=l*n-o*r,t.z=o*i-a*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new s(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new s(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new Ui([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,i=Math.sqrt(e*e+t*t+n*n);if(i>0){let r=1/i;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return i}unit(e){e===void 0&&(e=new s);let t=this.x,n=this.y,i=this.z,r=Math.sqrt(t*t+n*n+i*i);return r>0?(r=1/r,e.x=t*r,e.y=n*r,e.z=i*r):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z;return Math.sqrt((r-t)*(r-t)+(o-n)*(o-n)+(a-i)*(a-i))}distanceSquared(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z;return(r-t)*(r-t)+(o-n)*(o-n)+(a-i)*(a-i)}scale(e,t){t===void 0&&(t=new s);let n=this.x,i=this.y,r=this.z;return t.x=e*n,t.y=e*i,t.z=e*r,t}vmul(e,t){return t===void 0&&(t=new s),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new s),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new s),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let i=bv,r=1/n;i.set(this.x*r,this.y*r,this.z*r);let o=wv;Math.abs(i.x)<.9?(o.set(1,0,0),i.cross(o,e)):(o.set(0,1,0),i.cross(o,e)),i.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let i=this.x,r=this.y,o=this.z;n.x=i+(e.x-i)*t,n.y=r+(e.y-r)*t,n.z=o+(e.z-o)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(Gp),Gp.almostEquals(e,t)}clone(){return new s(this.x,this.y,this.z)}};w.ZERO=new w(0,0,0);w.UNIT_X=new w(1,0,0);w.UNIT_Y=new w(0,1,0);w.UNIT_Z=new w(0,0,1);var bv=new w,wv=new w,Gp=new w,Qt=class s{constructor(e){e===void 0&&(e={}),this.lowerBound=new w,this.upperBound=new w,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,i){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(e[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<e.length;l++){let c=e[l];a&&(a.vmult(c,Hp),c=Hp),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return t&&(t.vadd(r,r),t.vadd(o,o)),i&&(r.x-=i,r.y-=i,r.z-=i,o.x+=i,o.y+=i,o.z+=i),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new s().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,i=e.lowerBound,r=e.upperBound,o=i.x<=n.x&&n.x<=r.x||t.x<=r.x&&r.x<=n.x,a=i.y<=n.y&&n.y<=r.y||t.y<=r.y&&r.y<=n.y,l=i.z<=n.z&&n.z<=r.z||t.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,i=e.lowerBound,r=e.upperBound;return t.x<=i.x&&n.x>=r.x&&t.y<=i.y&&n.y>=r.y&&t.z<=i.z&&n.z>=r.z}getCorners(e,t,n,i,r,o,a,l){let c=this.lowerBound,h=this.upperBound;e.copy(c),t.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),i.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(e,t){let n=Wp,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,l,c,h,u);for(let p=0;p!==8;p++){let f=n[p];e.pointToLocal(f,f)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=Wp,i=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(i,r,o,a,l,c,h,u);for(let p=0;p!==8;p++){let f=n[p];e.pointToWorld(f,f)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,i=1/t.x,r=1/t.y,o=1/t.z,a=(this.lowerBound.x-n.x)*i,l=(this.upperBound.x-n.x)*i,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,p=(this.upperBound.z-n.z)*o,f=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,p)),d=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,p));return!(d<0||f>d)}},Hp=new w,Wp=[new w,new w,new w,new w,new w,new w,new w,new w],aa=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:i}=t;if(i>n){let r=i;i=n,n=r}return this.matrix[(n*(n+1)>>1)+i-1]}set(e,t,n){let{index:i}=e,{index:r}=t;if(r>i){let o=r;r=i,i=o}this.matrix[(i*(i+1)>>1)+r-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},la=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let i=n[e].indexOf(t);return i!==-1&&n[e].splice(i,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let i=0,r=n.length;i<r;i++)n[i].call(this,e)}return this}},Kt=class s{constructor(e,t,n,i){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),i===void 0&&(i=1),this.x=e,this.y=t,this.z=n,this.w=i}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new w),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=Tv,i=Ev;e.tangents(n,i),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new s);let n=this.x,i=this.y,r=this.z,o=this.w,a=e.x,l=e.y,c=e.z,h=e.w;return t.x=n*h+o*a+i*c-r*l,t.y=i*h+o*l+r*a-n*c,t.z=r*h+o*c+n*l-i*a,t.w=o*h-n*a-i*l-r*c,t}inverse(e){e===void 0&&(e=new s);let t=this.x,n=this.y,i=this.z,r=this.w;this.conjugate(e);let o=1/(t*t+n*n+i*i+r*r);return e.x*=o,e.y*=o,e.z*=o,e.w*=o,e}conjugate(e){return e===void 0&&(e=new s),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new w);let n=e.x,i=e.y,r=e.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*i,u=c*i+l*n-o*r,p=c*r+o*i-a*n,f=-o*n-a*i-l*r;return t.x=h*c+f*-o+u*-l-p*-a,t.y=u*c+f*-a+p*-o-h*-l,t.z=p*c+f*-l+h*-a-u*-o,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,i,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(t){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),i=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),i=-Math.PI/2,r=0),n===void 0){let u=o*o,p=a*a,f=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*p-2*f),i=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*u-2*f)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=i,e.x=r}setFromEuler(e,t,n,i){i===void 0&&(i="XYZ");let r=Math.cos(e/2),o=Math.cos(t/2),a=Math.cos(n/2),l=Math.sin(e/2),c=Math.sin(t/2),h=Math.sin(n/2);return i==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):i==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):i==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):i==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new s(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new s);let i=this.x,r=this.y,o=this.z,a=this.w,l=e.x,c=e.y,h=e.z,u=e.w,p,f,d,v,g;return f=i*l+r*c+o*h+a*u,f<0&&(f=-f,l=-l,c=-c,h=-h,u=-u),1-f>1e-6?(p=Math.acos(f),d=Math.sin(p),v=Math.sin((1-t)*p)/d,g=Math.sin(t*p)/d):(v=1-t,g=t),n.x=v*i+g*l,n.y=v*r+g*c,n.z=v*o+g*h,n.w=v*a+g*u,n}integrate(e,t,n,i){i===void 0&&(i=new s);let r=e.x*n.x,o=e.y*n.y,a=e.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,p=t*.5;return i.x+=p*(r*u+o*h-a*c),i.y+=p*(o*u+a*l-r*h),i.z+=p*(a*u+r*c-o*l),i.w+=p*(-r*l-o*c-a*h),i}},Tv=new w,Ev=new w,Av={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Me=class s{constructor(e){e===void 0&&(e={}),this.id=s.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,i){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Me.idCounter=0;Me.types=Av;var st=class s{constructor(e){e===void 0&&(e={}),this.position=new w,this.quaternion=new Kt,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return s.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return s.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,i){return i===void 0&&(i=new w),n.vsub(e,i),t.conjugate(qp),qp.vmult(i,i),i}static pointToWorldFrame(e,t,n,i){return i===void 0&&(i=new w),t.vmult(n,i),i.vadd(e,i),i}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new w),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,i){return i===void 0&&(i=new w),t.w*=-1,t.vmult(n,i),t.w*=-1,i}},qp=new Kt,ca=class s extends Me{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:i=[],axes:r,boundingSphereRadius:o}=e;super({type:Me.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=i,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let i=new w;for(let r=0;r!==e.length;r++){let o=e[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;t[o[l]].vsub(t[o[c]],i),i.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(i)||n[u].almostEquals(i)){h=!0;break}h||n.push(i.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let i=0;i<this.faces[e].length;i++)if(!this.vertices[this.faces[e][i]])throw new Error(`Vertex ${this.faces[e][i]} not found!`);let t=this.faceNormals[e]||new w;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let i=0;i<this.faces[e].length;i++)console.warn(`.vertices[${this.faces[e][i]}] = Vec3(${this.vertices[this.faces[e][i]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],i=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];s.computeNormal(i,r,o,t)}static computeNormal(e,t,n,i){let r=new w,o=new w;t.vsub(e,o),n.vsub(t,r),r.cross(o,i),i.isZero()||i.normalize()}clipAgainstHull(e,t,n,i,r,o,a,l,c){let h=new w,u=-1,p=-Number.MAX_VALUE;for(let d=0;d<n.faces.length;d++){h.copy(n.faceNormals[d]),r.vmult(h,h);let v=h.dot(o);v>p&&(p=v,u=d)}let f=[];for(let d=0;d<n.faces[u].length;d++){let v=n.vertices[n.faces[u][d]],g=new w;g.copy(v),r.vmult(g,g),i.vadd(g,g),f.push(g)}u>=0&&this.clipFaceAgainstHull(o,e,t,f,a,l,c)}findSeparatingAxis(e,t,n,i,r,o,a,l){let c=new w,h=new w,u=new w,p=new w,f=new w,d=new w,v=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let m=0;m!==g.uniqueAxes.length;m++){n.vmult(g.uniqueAxes[m],c);let _=g.testSepAxis(c,e,t,n,i,r);if(_===!1)return!1;_<v&&(v=_,o.copy(c))}else{let m=a?a.length:g.faces.length;for(let _=0;_<m;_++){let y=a?a[_]:_;c.copy(g.faceNormals[y]),n.vmult(c,c);let M=g.testSepAxis(c,e,t,n,i,r);if(M===!1)return!1;M<v&&(v=M,o.copy(c))}}if(e.uniqueAxes)for(let m=0;m!==e.uniqueAxes.length;m++){r.vmult(e.uniqueAxes[m],h);let _=g.testSepAxis(h,e,t,n,i,r);if(_===!1)return!1;_<v&&(v=_,o.copy(h))}else{let m=l?l.length:e.faces.length;for(let _=0;_<m;_++){let y=l?l[_]:_;h.copy(e.faceNormals[y]),r.vmult(h,h);let M=g.testSepAxis(h,e,t,n,i,r);if(M===!1)return!1;M<v&&(v=M,o.copy(h))}}for(let m=0;m!==g.uniqueEdges.length;m++){n.vmult(g.uniqueEdges[m],p);for(let _=0;_!==e.uniqueEdges.length;_++)if(r.vmult(e.uniqueEdges[_],f),p.cross(f,d),!d.almostZero()){d.normalize();let y=g.testSepAxis(d,e,t,n,i,r);if(y===!1)return!1;y<v&&(v=y,o.copy(d))}}return i.vsub(t,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(e,t,n,i,r,o){let a=this;s.project(a,e,n,i,th),s.project(t,e,r,o,nh);let l=th[0],c=th[1],h=nh[0],u=nh[1];if(l<u||h<c)return!1;let p=l-u,f=h-c;return p<f?p:f}calculateLocalInertia(e,t){let n=new w,i=new w;this.computeLocalAABB(i,n);let r=n.x-i.x,o=n.y-i.y,a=n.z-i.z;t.x=1/12*e*(2*o*2*o+2*a*2*a),t.y=1/12*e*(2*r*2*r+2*a*2*a),t.z=1/12*e*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],i=this.vertices[t[0]];return-n.dot(i)}clipFaceAgainstHull(e,t,n,i,r,o,a){let l=new w,c=new w,h=new w,u=new w,p=new w,f=new w,d=new w,v=new w,g=this,m=[],_=i,y=m,M=-1,S=Number.MAX_VALUE;for(let C=0;C<g.faces.length;C++){l.copy(g.faceNormals[C]),n.vmult(l,l);let j=l.dot(e);j<S&&(S=j,M=C)}if(M<0)return;let x=g.faces[M];x.connectedFaces=[];for(let C=0;C<g.faces.length;C++)for(let j=0;j<g.faces[C].length;j++)x.indexOf(g.faces[C][j])!==-1&&C!==M&&x.connectedFaces.indexOf(C)===-1&&x.connectedFaces.push(C);let A=x.length;for(let C=0;C<A;C++){let j=g.vertices[x[C]],B=g.vertices[x[(C+1)%A]];j.vsub(B,c),h.copy(c),n.vmult(h,h),t.vadd(h,h),u.copy(this.faceNormals[M]),n.vmult(u,u),t.vadd(u,u),h.cross(u,p),p.negate(p),f.copy(j),n.vmult(f,f),t.vadd(f,f);let F=x.connectedFaces[C];d.copy(this.faceNormals[F]);let U=this.getPlaneConstantOfFace(F);v.copy(d),n.vmult(v,v);let V=U-v.dot(t);for(this.clipFaceAgainstPlane(_,y,v,V);_.length;)_.shift();for(;y.length;)_.push(y.shift())}d.copy(this.faceNormals[M]);let P=this.getPlaneConstantOfFace(M);v.copy(d),n.vmult(v,v);let N=P-v.dot(t);for(let C=0;C<_.length;C++){let j=v.dot(_[C])+N;if(j<=r&&(console.log(`clamped: depth=${j} to minDist=${r}`),j=r),j<=o){let B=_[C];if(j<=1e-6){let F={point:B,normal:v,depth:j};a.push(F)}}}}clipFaceAgainstPlane(e,t,n,i){let r,o,a=e.length;if(a<2)return t;let l=e[e.length-1],c=e[0];r=n.dot(l)+i;for(let h=0;h<a;h++){if(c=e[h],o=n.dot(c)+i,r<0)if(o<0){let u=new w;u.copy(c),t.push(u)}else{let u=new w;l.lerp(c,r/(r-o),u),t.push(u)}else if(o<0){let u=new w;l.lerp(c,r/(r-o),u),t.push(u),t.push(c)}l=c,r=o}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new w);let n=this.vertices,i=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)t.vmult(n[r],i[r]),e.vadd(i[r],i[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let i=0;i<this.vertices.length;i++){let r=n[i];r.x<e.x?e.x=r.x:r.x>t.x&&(t.x=r.x),r.y<e.y?e.y=r.y:r.y>t.y&&(t.y=r.y),r.z<e.z?e.z=r.z:r.z>t.z&&(t.z=r.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new w);let n=this.faceNormals,i=this.worldFaceNormals;for(let r=0;r!==t;r++)e.vmult(n[r],i[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let i=t[n].lengthSquared();i>e&&(e=i)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,i){let r=this.vertices,o,a,l,c,h,u,p=new w;for(let f=0;f<r.length;f++){p.copy(r[f]),t.vmult(p,p),e.vadd(p,p);let d=p;(o===void 0||d.x<o)&&(o=d.x),(c===void 0||d.x>c)&&(c=d.x),(a===void 0||d.y<a)&&(a=d.y),(h===void 0||d.y>h)&&(h=d.y),(l===void 0||d.z<l)&&(l=d.z),(u===void 0||d.z>u)&&(u=d.z)}n.set(o,a,l),i.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new w);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,i=this.vertices;if(t){for(let r=0;r<n;r++){let o=i[r];t.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];t.vmult(o,o)}}if(e)for(let r=0;r<n;r++){let o=i[r];o.vadd(e,o)}}pointIsInside(e){let t=this.vertices,n=this.faces,i=this.faceNormals,r=null,o=new w;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=i[a],c=t[n[a][0]],h=new w;e.vsub(c,h);let u=l.dot(h),p=new w;o.vsub(c,p);let f=l.dot(p);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(e,t,n,i,r){let o=e.vertices.length,a=Rv,l=0,c=0,h=Pv,u=e.vertices;h.setZero(),st.vectorToLocalFrame(n,i,t,a),st.pointToLocalFrame(n,i,h,h);let p=h.dot(a);c=l=u[0].dot(a);for(let f=1;f<o;f++){let d=u[f].dot(a);d>l&&(l=d),d<c&&(c=d)}if(c-=p,l-=p,c>l){let f=c;c=l,l=f}r[0]=l,r[1]=c}},th=[],nh=[],Cv=new w,Rv=new w,Pv=new w,Is=class s extends Me{constructor(e){super({type:Me.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,i=w,r=[new i(-e,-t,-n),new i(e,-t,-n),new i(e,t,-n),new i(-e,t,-n),new i(-e,-t,n),new i(e,-t,n),new i(e,t,n),new i(-e,t,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new i(0,0,1),new i(0,1,0),new i(1,0,0)],l=new ca({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new w),s.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let i=e;n.x=1/12*t*(2*i.y*2*i.y+2*i.z*2*i.z),n.y=1/12*t*(2*i.x*2*i.x+2*i.z*2*i.z),n.z=1/12*t*(2*i.y*2*i.y+2*i.x*2*i.x)}getSideNormals(e,t){let n=e,i=this.halfExtents;if(n[0].set(i.x,0,0),n[1].set(0,i.y,0),n[2].set(0,0,i.z),n[3].set(-i.x,0,0),n[4].set(0,-i.y,0),n[5].set(0,0,-i.z),t!==void 0)for(let r=0;r!==n.length;r++)t.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let i=this.halfExtents,r=[[i.x,i.y,i.z],[-i.x,i.y,i.z],[-i.x,-i.y,i.z],[-i.x,-i.y,-i.z],[i.x,-i.y,-i.z],[i.x,i.y,-i.z],[-i.x,i.y,-i.z],[i.x,-i.y,i.z]];for(let o=0;o<r.length;o++)Bi.set(r[o][0],r[o][1],r[o][2]),t.vmult(Bi,Bi),e.vadd(Bi,Bi),n(Bi.x,Bi.y,Bi.z)}calculateWorldAABB(e,t,n,i){let r=this.halfExtents;Gn[0].set(r.x,r.y,r.z),Gn[1].set(-r.x,r.y,r.z),Gn[2].set(-r.x,-r.y,r.z),Gn[3].set(-r.x,-r.y,-r.z),Gn[4].set(r.x,-r.y,-r.z),Gn[5].set(r.x,r.y,-r.z),Gn[6].set(-r.x,r.y,-r.z),Gn[7].set(r.x,-r.y,r.z);let o=Gn[0];t.vmult(o,o),e.vadd(o,o),i.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=Gn[a];t.vmult(l,l),e.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>i.x&&(i.x=c),h>i.y&&(i.y=h),u>i.z&&(i.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},Bi=new w,Gn=[new w,new w,new w,new w,new w,new w,new w,new w],fh={DYNAMIC:1,STATIC:2,KINEMATIC:4},mh={AWAKE:0,SLEEPY:1,SLEEPING:2},He=class s extends la{constructor(e){e===void 0&&(e={}),super(),this.id=s.idCounter++,this.index=-1,this.world=null,this.vlambda=new w,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new w,this.previousPosition=new w,this.interpolatedPosition=new w,this.initPosition=new w,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new w,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new w,this.force=new w;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?s.STATIC:s.DYNAMIC,typeof e.type==typeof s.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=s.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new w,this.quaternion=new Kt,this.initQuaternion=new Kt,this.previousQuaternion=new Kt,this.interpolatedQuaternion=new Kt,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new w,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new w,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new w,this.invInertia=new w,this.invInertiaWorld=new Ui,this.invMassSolve=0,this.invInertiaSolve=new w,this.invInertiaWorldSolve=new Ui,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new w(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new w(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new Qt,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new w,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=s.AWAKE,this.wakeUpAfterNarrowphase=!1,e===s.SLEEPING&&this.dispatchEvent(s.wakeupEvent)}sleep(){this.sleepState=s.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),i=this.sleepSpeedLimit**2;t===s.AWAKE&&n<i?(this.sleepState=s.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(s.sleepyEvent)):t===s.SLEEPY&&n>i?this.wakeUp():t===s.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(s.sleepEvent))}}updateSolveMassProperties(){this.sleepState===s.SLEEPING||this.type===s.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new w),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new w),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}addShape(e,t,n){let i=new w,r=new Kt;return t&&i.copy(t),n&&r.copy(n),this.shapes.push(e),this.shapeOffsets.push(i),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,i=0;for(let r=0;r!==n;r++){let o=e[r];o.updateBoundingSphereRadius();let a=t[r].length(),l=o.boundingSphereRadius;a+l>i&&(i=a+l)}this.boundingRadius=i}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,i=e.length,r=Iv,o=Lv,a=this.quaternion,l=this.aabb,c=Nv;for(let h=0;h!==i;h++){let u=e[h];a.vmult(t[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=Dv,i=Fv;n.setRotationFromQuaternion(this.quaternion),n.transpose(i),n.scale(t,n),n.mmult(i,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new w),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=Uv;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new w),this.type!==s.DYNAMIC)return;let n=Ov,i=zv;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyForce(n,i)}applyTorque(e){this.type===s.DYNAMIC&&(this.sleepState===s.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new w),this.type!==s.DYNAMIC)return;this.sleepState===s.SLEEPING&&this.wakeUp();let n=t,i=Vv;i.copy(e),i.scale(this.invMass,i),this.velocity.vadd(i,this.velocity);let r=kv;n.cross(e,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new w),this.type!==s.DYNAMIC)return;let n=Gv,i=Hv;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,i),this.applyImpulse(n,i)}updateMassProperties(){let e=Wv;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Is.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new w;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===s.DYNAMIC||this.type===s.KINEMATIC)||this.sleepState===s.SLEEPING)return;let i=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,p=this.linearFactor,f=h*e;i.x+=a.x*f*p.x,i.y+=a.y*f*p.y,i.z+=a.z*f*p.z;let d=u.elements,v=this.angularFactor,g=l.x*v.x,m=l.y*v.y,_=l.z*v.z;r.x+=e*(d[0]*g+d[1]*m+d[2]*_),r.y+=e*(d[3]*g+d[4]*m+d[5]*_),r.z+=e*(d[6]*g+d[7]*m+d[8]*_),o.x+=i.x*e,o.y+=i.y*e,o.z+=i.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};He.idCounter=0;He.COLLIDE_EVENT_NAME="collide";He.DYNAMIC=fh.DYNAMIC;He.STATIC=fh.STATIC;He.KINEMATIC=fh.KINEMATIC;He.AWAKE=mh.AWAKE;He.SLEEPY=mh.SLEEPY;He.SLEEPING=mh.SLEEPING;He.wakeupEvent={type:"wakeup"};He.sleepyEvent={type:"sleepy"};He.sleepEvent={type:"sleep"};var Iv=new w,Lv=new Kt,Nv=new Qt,Dv=new Ui,Fv=new Ui,Bv=new Ui,Uv=new w,Ov=new w,zv=new w,Vv=new w,kv=new w,Gv=new w,Hv=new w,Wv=new w,ha=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&He.STATIC)!==0||e.sleepState===He.SLEEPING)&&((t.type&He.STATIC)!==0||t.sleepState===He.SLEEPING))}intersectionTest(e,t,n,i){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,i):this.doBoundingSphereBroadphase(e,t,n,i)}doBoundingSphereBroadphase(e,t,n,i){let r=qv;t.position.vsub(e.position,r);let o=(e.boundingRadius+t.boundingRadius)**2;r.lengthSquared()<o&&(n.push(e),i.push(t))}doBoundingBoxBroadphase(e,t,n,i){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),i.push(t))}makePairsUnique(e,t){let n=jv,i=Xv,r=Yv,o=e.length;for(let a=0;a!==o;a++)i[a]=e[a],r[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==o;a++){let l=i[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];e.push(i[c]),t.push(r[c]),delete n[l]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new w;e.position.vsub(t.position,n);let i=e.shapes[0],r=t.shapes[0];return Math.pow(i.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},qv=new w;new w;new Kt;new w;var jv={keys:[]},Xv=[],Yv=[];new w;var lE=new w;new w;var ah=class extends ha{constructor(){super()}collisionPairs(e,t,n){let i=e.bodies,r=i.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=i[l],a=i[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let i=0;i<e.bodies.length;i++){let r=e.bodies[i];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}},pi=class{constructor(){this.rayFromWorld=new w,this.rayToWorld=new w,this.hitNormalWorld=new w,this.hitPointWorld=new w,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,i,r,o,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(i),this.shape=r,this.body=o,this.distance=a}},sf,rf,of,af,lf,cf,hf,gh={CLOSEST:1,ANY:2,ALL:4};sf=Me.types.SPHERE;rf=Me.types.PLANE;of=Me.types.BOX;af=Me.types.CYLINDER;lf=Me.types.CONVEXPOLYHEDRON;cf=Me.types.HEIGHTFIELD;hf=Me.types.TRIMESH;var jt=class s{get[sf](){return this._intersectSphere}get[rf](){return this._intersectPlane}get[of](){return this._intersectBox}get[af](){return this._intersectConvex}get[lf](){return this._intersectConvex}get[cf](){return this._intersectHeightfield}get[hf](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new w),t===void 0&&(t=new w),this.from=e.clone(),this.to=t.clone(),this.direction=new w,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=s.ANY,this.result=new pi,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||s.ANY,this.result=t.result||new pi,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(jp),ih.length=0,e.broadphase.aabbQuery(e,jp,ih),this.intersectBodies(ih),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let i=$v,r=Zv;for(let o=0,a=e.shapes.length;o<a;o++){let l=e.shapes[o];if(!(n&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[o],r),e.quaternion.vmult(e.shapeOffsets[o],i),i.vadd(e.position,i),this.intersectShape(l,r,i,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,i=e.length;!this.result.shouldStop&&n<i;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,i){let r=this.from;if(d_(r,this.direction,n)>e.boundingSphereRadius)return;let a=this[e.type];a&&a.call(this,e,t,n,i,e)}_intersectBox(e,t,n,i,r){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,i,r)}_intersectPlane(e,t,n,i,r){let o=this.from,a=this.to,l=this.direction,c=new w(0,0,1);t.vmult(c,c);let h=new w;o.vsub(n,h);let u=h.dot(c);a.vsub(n,h);let p=h.dot(c);if(u*p>0||o.distanceTo(a)<u)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let d=new w,v=new w,g=new w;o.vsub(n,d);let m=-c.dot(d)/f;l.scale(m,v),o.vadd(v,g),this.reportIntersection(c,g,r,i,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,i=this.to,r=this.from;t.x=Math.min(i.x,r.x),t.y=Math.min(i.y,r.y),t.z=Math.min(i.z,r.z),n.x=Math.max(i.x,r.x),n.y=Math.max(i.y,r.y),n.z=Math.max(i.z,r.z)}_intersectHeightfield(e,t,n,i,r){e.data,e.elementSize;let o=Jv;o.from.copy(this.from),o.to.copy(this.to),st.pointToLocalFrame(n,t,o.from,o.from),st.pointToLocalFrame(n,t,o.to,o.to),o.updateDirection();let a=Kv,l,c,h,u;l=c=0,h=u=e.data.length-1;let p=new Qt;o.getAABB(p),e.getIndexOfPosition(p.lowerBound.x,p.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),e.getIndexOfPosition(p.upperBound.x,p.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let f=l;f<h;f++)for(let d=c;d<u;d++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(f,d,p),!!p.overlapsRay(o)){if(e.getConvexTrianglePillar(f,d,!1),st.pointToWorldFrame(n,t,e.pillarOffset,na),this._intersectConvex(e.pillarConvex,t,na,i,r,Xp),this.result.shouldStop)return;e.getConvexTrianglePillar(f,d,!0),st.pointToWorldFrame(n,t,e.pillarOffset,na),this._intersectConvex(e.pillarConvex,t,na,i,r,Xp)}}}_intersectSphere(e,t,n,i,r){let o=this.from,a=this.to,l=e.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,p=h**2-4*c*u,f=Qv,d=e_;if(!(p<0))if(p===0)o.lerp(a,p,f),f.vsub(n,d),d.normalize(),this.reportIntersection(d,f,r,i,-1);else{let v=(-h-Math.sqrt(p))/(2*c),g=(-h+Math.sqrt(p))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,f),f.vsub(n,d),d.normalize(),this.reportIntersection(d,f,r,i,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,f),f.vsub(n,d),d.normalize(),this.reportIntersection(d,f,r,i,-1))}}_intersectConvex(e,t,n,i,r,o){let a=t_,l=Yp,c=o&&o.faceList||null,h=e.faces,u=e.vertices,p=e.faceNormals,f=this.direction,d=this.from,v=this.to,g=d.distanceTo(v),m=c?c.length:h.length,_=this.result;for(let y=0;!_.shouldStop&&y<m;y++){let M=c?c[y]:y,S=h[M],x=p[M],A=t,P=n;l.copy(u[S[0]]),A.vmult(l,l),l.vadd(P,l),l.vsub(d,l),A.vmult(x,a);let N=f.dot(a);if(Math.abs(N)<this.precision)continue;let C=a.dot(l)/N;if(!(C<0)){f.scale(C,sn),sn.vadd(d,sn),Ln.copy(u[S[0]]),A.vmult(Ln,Ln),P.vadd(Ln,Ln);for(let j=1;!_.shouldStop&&j<S.length-1;j++){Hn.copy(u[S[j]]),Wn.copy(u[S[j+1]]),A.vmult(Hn,Hn),A.vmult(Wn,Wn),P.vadd(Hn,Hn),P.vadd(Wn,Wn);let B=sn.distanceTo(d);!(s.pointInTriangle(sn,Ln,Hn,Wn)||s.pointInTriangle(sn,Hn,Ln,Wn))||B>g||this.reportIntersection(a,sn,r,i,M)}}}}_intersectTrimesh(e,t,n,i,r,o){let a=s_,l=h_,c=u_,h=Yp,u=r_,p=o_,f=a_,d=c_,v=l_,g=e.indices;e.vertices;let m=this.from,_=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(t),st.vectorToLocalFrame(n,t,y,u),st.pointToLocalFrame(n,t,m,p),st.pointToLocalFrame(n,t,_,f),f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,p.x*=e.scale.x,p.y*=e.scale.y,p.z*=e.scale.z,f.vsub(p,u),u.normalize();let M=p.distanceSquared(f);e.tree.rayQuery(this,c,l);for(let S=0,x=l.length;!this.result.shouldStop&&S!==x;S++){let A=l[S];e.getNormal(A,a),e.getVertex(g[A*3],Ln),Ln.vsub(p,h);let P=u.dot(a),N=a.dot(h)/P;if(N<0)continue;u.scale(N,sn),sn.vadd(p,sn),e.getVertex(g[A*3+1],Hn),e.getVertex(g[A*3+2],Wn);let C=sn.distanceSquared(p);!(s.pointInTriangle(sn,Hn,Ln,Wn)||s.pointInTriangle(sn,Ln,Hn,Wn))||C>M||(st.vectorToWorldFrame(t,a,v),st.pointToWorldFrame(n,t,sn,d),this.reportIntersection(v,d,r,i,A))}l.length=0}reportIntersection(e,t,n,i,r){let o=this.from,a=this.to,l=o.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case s.ALL:this.hasHit=!0,c.set(o,a,e,t,n,i,l),c.hasHit=!0,this.callback(c);break;case s.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,i,l));break;case s.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,i,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,n,i){i.vsub(t,os),n.vsub(t,Ur),e.vsub(t,sh);let r=os.dot(os),o=os.dot(Ur),a=os.dot(sh),l=Ur.dot(Ur),c=Ur.dot(sh),h,u;return(h=l*a-o*c)>=0&&(u=r*c-o*a)>=0&&h+u<r*l-o*o}};jt.CLOSEST=gh.CLOSEST;jt.ANY=gh.ANY;jt.ALL=gh.ALL;var jp=new Qt,ih=[],Ur=new w,sh=new w,$v=new w,Zv=new Kt,sn=new w,Ln=new w,Hn=new w,Wn=new w;new w;new pi;var Xp={faceList:[0]},na=new w,Jv=new jt,Kv=[],Qv=new w,e_=new w,t_=new w,n_=new w,i_=new w,Yp=new w,s_=new w,r_=new w,o_=new w,a_=new w,l_=new w,c_=new w;new Qt;var h_=[],u_=new st,os=new w,ia=new w;function d_(s,e,t){t.vsub(s,os);let n=os.dot(e);return e.scale(n,ia),ia.vadd(s,ia),t.distanceTo(ia)}var ua=class s extends ha{static checkBounds(e,t,n){let i,r;n===0?(i=e.position.x,r=t.position.x):n===1?(i=e.position.y,r=t.position.y):n===2&&(i=e.position.z,r=t.position.z);let o=e.boundingRadius,a=t.boundingRadius,l=i+o;return r-a<l}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.x<=i.aabb.lowerBound.x);r--)e[r+1]=e[r];e[r+1]=i}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.y<=i.aabb.lowerBound.y);r--)e[r+1]=e[r];e[r+1]=i}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let i=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.z<=i.aabb.lowerBound.z);r--)e[r+1]=e[r];e[r+1]=i}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let i=t.indexOf(n.body);i!==-1&&t.splice(i,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let i=this.axisList,r=i.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=i[a];for(l=a+1;l<r;l++){let h=i[l];if(this.needBroadphaseCollision(c,h)){if(!s.checkBounds(c,h,o))break;this.intersectionTest(c,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let i=0;i!==n;i++){let r=e[i];r.aabbNeedsUpdate&&r.updateAABB()}t===0?s.insertionSortX(e):t===1?s.insertionSortY(e):t===2&&s.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,i=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let f=0;f!==l;f++){let d=a[f],v=d.position.x;e+=v,t+=v*v;let g=d.position.y;n+=g,i+=g*g;let m=d.position.z;r+=m,o+=m*m}let h=t-e*e*c,u=i-n*n*c,p=o-r*r*c;h>u?h>p?this.axisIndex=0:this.axisIndex=2:u>p?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let i=this.axisIndex,r="x";i===1&&(r="y"),i===2&&(r="z");let o=this.axisList;t.lowerBound[r],t.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&n.push(l)}return n}},da=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},pa=class s{constructor(e,t,n){n===void 0&&(n={}),n=da.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=s.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};pa.idCounter=0;var fa=class{constructor(){this.spatial=new w,this.rotational=new w}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},kr=class s{constructor(e,t,n,i){n===void 0&&(n=-1e6),i===void 0&&(i=1e6),this.id=s.idCounter++,this.minForce=n,this.maxForce=i,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new fa,this.jacobianElementB=new fa,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let i=t,r=e,o=n;this.a=4/(o*(1+4*i)),this.b=4*i/(1+4*i),this.eps=4/(o*o*r*(1+4*i))}computeB(e,t,n){let i=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*e-i*t-o*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.position,o=i.position;return e.spatial.dot(r)+t.spatial.dot(o)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.velocity,o=i.velocity,a=n.angularVelocity,l=i.angularVelocity;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.vlambda,o=i.vlambda,a=n.wlambda,l=i.wlambda;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.force,o=n.torque,a=i.force,l=i.torque,c=n.invMassSolve,h=i.invMassSolve;return r.scale(c,$p),a.scale(h,Zp),n.invInertiaWorldSolve.vmult(o,Jp),i.invInertiaWorldSolve.vmult(l,Kp),e.multiplyVectors($p,Jp)+t.multiplyVectors(Zp,Kp)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,i=this.bj,r=n.invMassSolve,o=i.invMassSolve,a=n.invInertiaWorldSolve,l=i.invInertiaWorldSolve,c=r+o;return a.vmult(e.rotational,sa),c+=sa.dot(e.rotational),l.vmult(t.rotational,sa),c+=sa.dot(t.rotational),c}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,i=this.bi,r=this.bj,o=p_;i.vlambda.addScaledVector(i.invMassSolve*e,t.spatial,i.vlambda),r.vlambda.addScaledVector(r.invMassSolve*e,n.spatial,r.vlambda),i.invInertiaWorldSolve.vmult(t.rotational,o),i.wlambda.addScaledVector(e,o,i.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(e,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};kr.idCounter=0;var $p=new w,Zp=new w,Jp=new w,Kp=new w,sa=new w,p_=new w,Ps=class extends kr{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new w,this.rj=new w,this.ni=new w}computeB(e){let t=this.a,n=this.b,i=this.bi,r=this.bj,o=this.ri,a=this.rj,l=f_,c=m_,h=i.velocity,u=i.angularVelocity;i.force,i.torque;let p=r.velocity,f=r.angularVelocity;r.force,r.torque;let d=g_,v=this.jacobianElementA,g=this.jacobianElementB,m=this.ni;o.cross(m,l),a.cross(m,c),m.negate(v.spatial),l.negate(v.rotational),g.spatial.copy(m),g.rotational.copy(c),d.copy(r.position),d.vadd(a,d),d.vsub(i.position,d),d.vsub(o,d);let _=m.dot(d),y=this.restitution+1,M=y*p.dot(m)-y*h.dot(m)+f.dot(c)-u.dot(l),S=this.computeGiMf();return-_*t-M*n-e*S}getImpactVelocityAlongNormal(){let e=v_,t=__,n=y_,i=x_,r=S_;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,i),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(i,t),e.vsub(t,r),this.ni.dot(r)}},f_=new w,m_=new w,g_=new w,v_=new w,__=new w,y_=new w,x_=new w,S_=new w,ma=class extends pa{constructor(e,t,n,i,r){t===void 0&&(t=new w),i===void 0&&(i=new w),r===void 0&&(r=1e6),super(e,n),this.pivotA=t.clone(),this.pivotB=i.clone();let o=this.equationX=new Ps(e,n),a=this.equationY=new Ps(e,n),l=this.equationZ=new Ps(e,n);this.equations.push(o,a,l),o.minForce=a.minForce=l.minForce=-r,o.maxForce=a.maxForce=l.maxForce=r,o.ni.set(1,0,0),a.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let e=this.bodyA,t=this.bodyB,n=this.equationX,i=this.equationY,r=this.equationZ;e.quaternion.vmult(this.pivotA,n.ri),t.quaternion.vmult(this.pivotB,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}};var cE=new w,hE=new w;var uE=new w,dE=new w;new w;new w;var pE=new w,fE=new w;var mE=new w,gE=new w,ga=class extends kr{constructor(e,t,n){super(e,t,-n,n),this.ri=new w,this.rj=new w,this.t=new w}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,i=this.rj,r=M_,o=b_,a=this.t;n.cross(a,r),i.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*t-e*u}},M_=new w,b_=new w,as=class s{constructor(e,t,n){n=da.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=s.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};as.idCounter=0;var ls=class s{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=s.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};ls.idCounter=0;var vE=new w,_E=new w,yE=new w,xE=new w,SE=new w,ME=new w,bE=new w,wE=new w,TE=new w,EE=new w,AE=new w;var CE=new w,RE=new w;new w;new w;new w;var PE=new w,IE=new w,LE=new w;new jt;new w;var NE=new w,DE=new w,FE=[new w(1,0,0),new w(0,1,0),new w(0,0,1)],BE=new w;var UE=new w,OE=new w,zE=new w;var VE=new w,kE=new w,GE=new w,HE=new w;var WE=new w,qE=new w,jE=new w;var Gr=class extends Me{constructor(e){if(super({type:Me.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new w);let n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,i){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=e[l]-r,i[l]=e[l]+r}}};var XE=new w,YE=new w;var $E=new w,ZE=new w,JE=new w,KE=new w,QE=new w,eA=new w,tA=new w,va=class extends ca{constructor(e,t,n,i){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),i===void 0&&(i=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=i,o=[],a=[],l=[],c=[],h=[],u=Math.cos,p=Math.sin;o.push(new w(-t*p(0),-n*.5,t*u(0))),c.push(0),o.push(new w(-e*p(0),n*.5,e*u(0))),h.push(1);for(let d=0;d<r;d++){let v=2*Math.PI/r*(d+1),g=2*Math.PI/r*(d+.5);d<r-1?(o.push(new w(-t*p(v),-n*.5,t*u(v))),c.push(2*d+2),o.push(new w(-e*p(v),n*.5,e*u(v))),h.push(2*d+3),l.push([2*d,2*d+1,2*d+3,2*d+2])):l.push([2*d,2*d+1,1,0]),(r%2===1||d<r/2)&&a.push(new w(-p(g),0,u(g)))}l.push(c),a.push(new w(0,1,0));let f=[];for(let d=0;d<h.length;d++)f.push(h[h.length-d-1]);l.push(f),super({vertices:o,faces:l,axes:a}),this.type=Me.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=i}};var nA=new w;var iA=new w,sA=new w,rA=new w,oA=new w,aA=new w,lA=new w,cA=new w,hA=new w,uA=new w;var dA=new w,pA=new Qt;var fA=new w,mA=new Qt,gA=new w,vA=new w,_A=new w,yA=new w,xA=new w,SA=new w,MA=new w,bA=new Qt,wA=new w,TA=new st,EA=new Qt,lh=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},ch=class extends lh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,i=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=t.bodies,c=l.length,h=e,u,p,f,d,v,g;if(a!==0)for(let M=0;M!==c;M++)l[M].updateSolveMassProperties();let m=T_,_=E_,y=w_;m.length=a,_.length=a,y.length=a;for(let M=0;M!==a;M++){let S=o[M];y[M]=0,_[M]=S.computeB(h),m[M]=1/S.computeC()}if(a!==0){for(let x=0;x!==c;x++){let A=l[x],P=A.vlambda,N=A.wlambda;P.set(0,0,0),N.set(0,0,0)}for(n=0;n!==i;n++){d=0;for(let x=0;x!==a;x++){let A=o[x];u=_[x],p=m[x],g=y[x],v=A.computeGWlambda(),f=p*(u-v-A.eps*g),g+f<A.minForce?f=A.minForce-g:g+f>A.maxForce&&(f=A.maxForce-g),y[x]+=f,d+=f>0?f:-f,A.addToWlambda(f)}if(d*d<r)break}for(let x=0;x!==c;x++){let A=l[x],P=A.velocity,N=A.angularVelocity;A.vlambda.vmul(A.linearFactor,A.vlambda),P.vadd(A.vlambda,P),A.wlambda.vmul(A.angularFactor,A.wlambda),N.vadd(A.wlambda,N)}let M=o.length,S=1/h;for(;M--;)o[M].multiplier=y[M]*S}return n}},w_=[],T_=[],E_=[];var AA=He.STATIC;var hh=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},uh=class extends hh{constructor(){super(...arguments),this.type=w}constructObject(){return new w}},dt={sphereSphere:Me.types.SPHERE,spherePlane:Me.types.SPHERE|Me.types.PLANE,boxBox:Me.types.BOX|Me.types.BOX,sphereBox:Me.types.SPHERE|Me.types.BOX,planeBox:Me.types.PLANE|Me.types.BOX,convexConvex:Me.types.CONVEXPOLYHEDRON,sphereConvex:Me.types.SPHERE|Me.types.CONVEXPOLYHEDRON,planeConvex:Me.types.PLANE|Me.types.CONVEXPOLYHEDRON,boxConvex:Me.types.BOX|Me.types.CONVEXPOLYHEDRON,sphereHeightfield:Me.types.SPHERE|Me.types.HEIGHTFIELD,boxHeightfield:Me.types.BOX|Me.types.HEIGHTFIELD,convexHeightfield:Me.types.CONVEXPOLYHEDRON|Me.types.HEIGHTFIELD,sphereParticle:Me.types.PARTICLE|Me.types.SPHERE,planeParticle:Me.types.PLANE|Me.types.PARTICLE,boxParticle:Me.types.BOX|Me.types.PARTICLE,convexParticle:Me.types.PARTICLE|Me.types.CONVEXPOLYHEDRON,cylinderCylinder:Me.types.CYLINDER,sphereCylinder:Me.types.SPHERE|Me.types.CYLINDER,planeCylinder:Me.types.PLANE|Me.types.CYLINDER,boxCylinder:Me.types.BOX|Me.types.CYLINDER,convexCylinder:Me.types.CONVEXPOLYHEDRON|Me.types.CYLINDER,heightfieldCylinder:Me.types.HEIGHTFIELD|Me.types.CYLINDER,particleCylinder:Me.types.PARTICLE|Me.types.CYLINDER,sphereTrimesh:Me.types.SPHERE|Me.types.TRIMESH,planeTrimesh:Me.types.PLANE|Me.types.TRIMESH},dh=class{get[dt.sphereSphere](){return this.sphereSphere}get[dt.spherePlane](){return this.spherePlane}get[dt.boxBox](){return this.boxBox}get[dt.sphereBox](){return this.sphereBox}get[dt.planeBox](){return this.planeBox}get[dt.convexConvex](){return this.convexConvex}get[dt.sphereConvex](){return this.sphereConvex}get[dt.planeConvex](){return this.planeConvex}get[dt.boxConvex](){return this.boxConvex}get[dt.sphereHeightfield](){return this.sphereHeightfield}get[dt.boxHeightfield](){return this.boxHeightfield}get[dt.convexHeightfield](){return this.convexHeightfield}get[dt.sphereParticle](){return this.sphereParticle}get[dt.planeParticle](){return this.planeParticle}get[dt.boxParticle](){return this.boxParticle}get[dt.convexParticle](){return this.convexParticle}get[dt.cylinderCylinder](){return this.convexConvex}get[dt.sphereCylinder](){return this.sphereConvex}get[dt.planeCylinder](){return this.planeConvex}get[dt.boxCylinder](){return this.boxConvex}get[dt.convexCylinder](){return this.convexConvex}get[dt.heightfieldCylinder](){return this.heightfieldCylinder}get[dt.particleCylinder](){return this.particleCylinder}get[dt.sphereTrimesh](){return this.sphereTrimesh}get[dt.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new uh,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,i,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new Ps(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&i.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,h=i.material||t.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||i,a}createFrictionEquationsFromContact(e,t){let n=e.bi,i=e.bj,r=e.si,o=e.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,u=o.material||i.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let p=c*(a.frictionGravity||a.gravity).length(),f=n.invMass+i.invMass;f>0&&(f=1/f);let d=this.frictionEquationPool,v=d.length?d.pop():new ga(n,i,p*f),g=d.length?d.pop():new ga(n,i,p*f);return v.bi=g.bi=n,v.bj=g.bj=i,v.minForce=g.minForce=-p*f,v.maxForce=g.maxForce=p*f,v.ri.copy(e.ri),v.rj.copy(e.rj),g.ri.copy(e.ri),g.rj.copy(e.rj),e.ni.tangents(v.t,g.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=g.enabled=e.enabled,t.push(v,g),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],i=this.frictionResult[this.frictionResult.length-1];rs.setZero(),Cs.setZero(),Rs.setZero();let r=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==r?(rs.vadd(t.ni,rs),Cs.vadd(t.ri,Cs),Rs.vadd(t.rj,Rs)):(rs.vsub(t.ni,rs),Cs.vadd(t.rj,Cs),Rs.vadd(t.ri,Rs));let o=1/e;Cs.scale(o,n.ri),Rs.scale(o,n.rj),i.ri.copy(n.ri),i.rj.copy(n.rj),rs.normalize(),rs.tangents(n.t,i.t)}getContacts(e,t,n,i,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=i,this.frictionResult=o;let l=R_,c=P_,h=A_,u=C_;for(let p=0,f=e.length;p!==f;p++){let d=e[p],v=t[p],g=null;d.material&&v.material&&(g=n.getContactMaterial(d.material,v.material)||null);let m=d.type&He.KINEMATIC&&v.type&He.STATIC||d.type&He.STATIC&&v.type&He.KINEMATIC||d.type&He.KINEMATIC&&v.type&He.KINEMATIC;for(let _=0;_<d.shapes.length;_++){d.quaternion.mult(d.shapeOrientations[_],l),d.quaternion.vmult(d.shapeOffsets[_],h),h.vadd(d.position,h);let y=d.shapes[_];for(let M=0;M<v.shapes.length;M++){v.quaternion.mult(v.shapeOrientations[M],c),v.quaternion.vmult(v.shapeOffsets[M],u),u.vadd(v.position,u);let S=v.shapes[M];if(!(y.collisionFilterMask&S.collisionFilterGroup&&S.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(u)>y.boundingSphereRadius+S.boundingSphereRadius)continue;let x=null;y.material&&S.material&&(x=n.getContactMaterial(y.material,S.material)||null),this.currentContactMaterial=x||g||n.defaultContactMaterial;let A=y.type|S.type,P=this[A];if(P){let N=!1;y.type<S.type?N=P.call(this,y,S,h,u,l,c,d,v,y,S,m):N=P.call(this,S,y,u,h,c,l,v,d,y,S,m),N&&m&&(n.shapeOverlapKeeper.set(y.id,S.id),n.bodyOverlapKeeper.set(d.id,v.id))}}}}}sphereSphere(e,t,n,i,r,o,a,l,c,h,u){if(u)return n.distanceSquared(i)<(e.radius+t.radius)**2;let p=this.createContactEquation(a,l,e,t,c,h);i.vsub(n,p.ni),p.ni.normalize(),p.ri.copy(p.ni),p.rj.copy(p.ni),p.ri.scale(e.radius,p.ri),p.rj.scale(-t.radius,p.rj),p.ri.vadd(n,p.ri),p.ri.vsub(a.position,p.ri),p.rj.vadd(i,p.rj),p.rj.vsub(l.position,p.rj),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}spherePlane(e,t,n,i,r,o,a,l,c,h,u){let p=this.createContactEquation(a,l,e,t,c,h);if(p.ni.set(0,0,1),o.vmult(p.ni,p.ni),p.ni.negate(p.ni),p.ni.normalize(),p.ni.scale(e.radius,p.ri),n.vsub(i,ra),p.ni.scale(p.ni.dot(ra),Qp),ra.vsub(Qp,p.rj),-ra.dot(p.ni)<=e.radius){if(u)return!0;let f=p.ri,d=p.rj;f.vadd(n,f),f.vsub(a.position,f),d.vadd(i,d),d.vsub(l.position,d),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}boxBox(e,t,n,i,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,i,r,o,a,l,e,t,u)}sphereBox(e,t,n,i,r,o,a,l,c,h,u){let p=this.v3pool,f=ny;n.vsub(i,oa),t.getSideNormals(f,o);let d=e.radius,v=!1,g=sy,m=ry,_=oy,y=null,M=0,S=0,x=0,A=null;for(let O=0,z=f.length;O!==z&&v===!1;O++){let k=Q_;k.copy(f[O]);let Y=k.length();k.normalize();let re=oa.dot(k);if(re<Y+d&&re>0){let he=ey,q=ty;he.copy(f[(O+1)%3]),q.copy(f[(O+2)%3]);let $=he.length(),oe=q.length();he.normalize(),q.normalize();let ae=oa.dot(he),me=oa.dot(q);if(ae<$&&ae>-$&&me<oe&&me>-oe){let ue=Math.abs(re-Y-d);if((A===null||ue<A)&&(A=ue,S=ae,x=me,y=Y,g.copy(k),m.copy(he),_.copy(q),M++,u))return!0}}}if(M){v=!0;let O=this.createContactEquation(a,l,e,t,c,h);g.scale(-d,O.ri),O.ni.copy(g),O.ni.negate(O.ni),g.scale(y,g),m.scale(S,m),g.vadd(m,g),_.scale(x,_),g.vadd(_,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(i,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let P=p.get(),N=iy;for(let O=0;O!==2&&!v;O++)for(let z=0;z!==2&&!v;z++)for(let k=0;k!==2&&!v;k++)if(P.set(0,0,0),O?P.vadd(f[0],P):P.vsub(f[0],P),z?P.vadd(f[1],P):P.vsub(f[1],P),k?P.vadd(f[2],P):P.vsub(f[2],P),i.vadd(P,N),N.vsub(n,N),N.lengthSquared()<d*d){if(u)return!0;v=!0;let Y=this.createContactEquation(a,l,e,t,c,h);Y.ri.copy(N),Y.ri.normalize(),Y.ni.copy(Y.ri),Y.ri.scale(d,Y.ri),Y.rj.copy(P),Y.ri.vadd(n,Y.ri),Y.ri.vsub(a.position,Y.ri),Y.rj.vadd(i,Y.rj),Y.rj.vsub(l.position,Y.rj),this.result.push(Y),this.createFrictionEquationsFromContact(Y,this.frictionResult)}p.release(P),P=null;let C=p.get(),j=p.get(),B=p.get(),F=p.get(),U=p.get(),V=f.length;for(let O=0;O!==V&&!v;O++)for(let z=0;z!==V&&!v;z++)if(O%3!==z%3){f[z].cross(f[O],C),C.normalize(),f[O].vadd(f[z],j),B.copy(n),B.vsub(j,B),B.vsub(i,B);let k=B.dot(C);C.scale(k,F);let Y=0;for(;Y===O%3||Y===z%3;)Y++;U.copy(n),U.vsub(F,U),U.vsub(j,U),U.vsub(i,U);let re=Math.abs(k),he=U.length();if(re<f[Y].length()&&he<d){if(u)return!0;v=!0;let q=this.createContactEquation(a,l,e,t,c,h);j.vadd(F,q.rj),q.rj.copy(q.rj),U.negate(q.ni),q.ni.normalize(),q.ri.copy(q.rj),q.ri.vadd(i,q.ri),q.ri.vsub(n,q.ri),q.ri.normalize(),q.ri.scale(d,q.ri),q.ri.vadd(n,q.ri),q.ri.vsub(a.position,q.ri),q.rj.vadd(i,q.rj),q.rj.vsub(l.position,q.rj),this.result.push(q),this.createFrictionEquationsFromContact(q,this.frictionResult)}}p.release(C,j,B,F,U)}planeBox(e,t,n,i,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,i,r,o,a,l,e,t,u)}convexConvex(e,t,n,i,r,o,a,l,c,h,u,p,f){let d=Sy;if(!(n.distanceTo(i)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,r,i,o,d,p,f)){let v=[],g=My;e.clipAgainstHull(n,r,t,i,o,d,-100,100,v);let m=0;for(let _=0;_!==v.length;_++){if(u)return!0;let y=this.createContactEquation(a,l,e,t,c,h),M=y.ri,S=y.rj;d.negate(y.ni),v[_].normal.negate(g),g.scale(v[_].depth,g),v[_].point.vadd(g,M),S.copy(v[_].point),M.vsub(n,M),S.vsub(i,S),M.vadd(n,M),M.vsub(a.position,M),S.vadd(i,S),S.vsub(l.position,S),this.result.push(y),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(e,t,n,i,r,o,a,l,c,h,u){let p=this.v3pool;n.vsub(i,ay);let f=t.faceNormals,d=t.faces,v=t.vertices,g=e.radius,m=!1;for(let _=0;_!==v.length;_++){let y=v[_],M=uy;o.vmult(y,M),i.vadd(M,M);let S=hy;if(M.vsub(n,S),S.lengthSquared()<g*g){if(u)return!0;m=!0;let x=this.createContactEquation(a,l,e,t,c,h);x.ri.copy(S),x.ri.normalize(),x.ni.copy(x.ri),x.ri.scale(g,x.ri),M.vsub(i,x.rj),x.ri.vadd(n,x.ri),x.ri.vsub(a.position,x.ri),x.rj.vadd(i,x.rj),x.rj.vsub(l.position,x.rj),this.result.push(x),this.createFrictionEquationsFromContact(x,this.frictionResult);return}}for(let _=0,y=d.length;_!==y&&m===!1;_++){let M=f[_],S=d[_],x=dy;o.vmult(M,x);let A=py;o.vmult(v[S[0]],A),A.vadd(i,A);let P=fy;x.scale(-g,P),n.vadd(P,P);let N=my;P.vsub(A,N);let C=N.dot(x),j=gy;if(n.vsub(A,j),C<0&&j.dot(x)>0){let B=[];for(let F=0,U=S.length;F!==U;F++){let V=p.get();o.vmult(v[S[F]],V),i.vadd(V,V),B.push(V)}if(K_(B,x,n)){if(u)return!0;m=!0;let F=this.createContactEquation(a,l,e,t,c,h);x.scale(-g,F.ri),x.negate(F.ni);let U=p.get();x.scale(-C,U);let V=p.get();x.scale(-g,V),n.vsub(i,F.rj),F.rj.vadd(V,F.rj),F.rj.vadd(U,F.rj),F.rj.vadd(i,F.rj),F.rj.vsub(l.position,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),p.release(U),p.release(V),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let O=0,z=B.length;O!==z;O++)p.release(B[O]);return}else for(let F=0;F!==S.length;F++){let U=p.get(),V=p.get();o.vmult(v[S[(F+1)%S.length]],U),o.vmult(v[S[(F+2)%S.length]],V),i.vadd(U,U),i.vadd(V,V);let O=ly;V.vsub(U,O);let z=cy;O.unit(z);let k=p.get(),Y=p.get();n.vsub(U,Y);let re=Y.dot(z);z.scale(re,k),k.vadd(U,k);let he=p.get();if(k.vsub(n,he),re>0&&re*re<O.lengthSquared()&&he.lengthSquared()<g*g){if(u)return!0;let q=this.createContactEquation(a,l,e,t,c,h);k.vsub(i,q.rj),k.vsub(n,q.ni),q.ni.normalize(),q.ni.scale(g,q.ri),q.rj.vadd(i,q.rj),q.rj.vsub(l.position,q.rj),q.ri.vadd(n,q.ri),q.ri.vsub(a.position,q.ri),this.result.push(q),this.createFrictionEquationsFromContact(q,this.frictionResult);for(let $=0,oe=B.length;$!==oe;$++)p.release(B[$]);p.release(U),p.release(V),p.release(k),p.release(he),p.release(Y);return}p.release(U),p.release(V),p.release(k),p.release(he),p.release(Y)}for(let F=0,U=B.length;F!==U;F++)p.release(B[F])}}}planeConvex(e,t,n,i,r,o,a,l,c,h,u){let p=vy,f=_y;f.set(0,0,1),r.vmult(f,f);let d=0,v=yy;for(let g=0;g!==t.vertices.length;g++)if(p.copy(t.vertices[g]),o.vmult(p,p),i.vadd(p,p),p.vsub(n,v),f.dot(v)<=0){if(u)return!0;let _=this.createContactEquation(a,l,e,t,c,h),y=xy;f.scale(f.dot(v),y),p.vsub(y,y),y.vsub(n,_.ri),_.ni.copy(f),p.vsub(i,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(i,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),d++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&d&&this.createFrictionFromAverage(d)}boxConvex(e,t,n,i,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,i,r,o,a,l,e,t,u)}sphereHeightfield(e,t,n,i,r,o,a,l,c,h,u){let p=t.data,f=e.radius,d=t.elementSize,v=Dy,g=Ny;st.pointToLocalFrame(i,o,n,g);let m=Math.floor((g.x-f)/d)-1,_=Math.ceil((g.x+f)/d)+1,y=Math.floor((g.y-f)/d)-1,M=Math.ceil((g.y+f)/d)+1;if(_<0||M<0||m>p.length||y>p[0].length)return;m<0&&(m=0),_<0&&(_=0),y<0&&(y=0),M<0&&(M=0),m>=p.length&&(m=p.length-1),_>=p.length&&(_=p.length-1),M>=p[0].length&&(M=p[0].length-1),y>=p[0].length&&(y=p[0].length-1);let S=[];t.getRectMinMax(m,y,_,M,S);let x=S[0],A=S[1];if(g.z-f>A||g.z+f<x)return;let P=this.result;for(let N=m;N<_;N++)for(let C=y;C<M;C++){let j=P.length,B=!1;if(t.getConvexTrianglePillar(N,C,!1),st.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B||(t.getConvexTrianglePillar(N,C,!0),st.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B))return!0;if(P.length-j>2)return}}boxHeightfield(e,t,n,i,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,i,r,o,a,l,e,t,u)}convexHeightfield(e,t,n,i,r,o,a,l,c,h,u){let p=t.data,f=t.elementSize,d=e.boundingSphereRadius,v=Iy,g=Ly,m=Py;st.pointToLocalFrame(i,o,n,m);let _=Math.floor((m.x-d)/f)-1,y=Math.ceil((m.x+d)/f)+1,M=Math.floor((m.y-d)/f)-1,S=Math.ceil((m.y+d)/f)+1;if(y<0||S<0||_>p.length||M>p[0].length)return;_<0&&(_=0),y<0&&(y=0),M<0&&(M=0),S<0&&(S=0),_>=p.length&&(_=p.length-1),y>=p.length&&(y=p.length-1),S>=p[0].length&&(S=p[0].length-1),M>=p[0].length&&(M=p[0].length-1);let x=[];t.getRectMinMax(_,M,y,S,x);let A=x[0],P=x[1];if(!(m.z-d>P||m.z+d<A))for(let N=_;N<y;N++)for(let C=M;C<S;C++){let j=!1;if(t.getConvexTrianglePillar(N,C,!1),st.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(j=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,g,null)),u&&j||(t.getConvexTrianglePillar(N,C,!0),st.pointToWorldFrame(i,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(j=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,g,null)),u&&j))return!0}}sphereParticle(e,t,n,i,r,o,a,l,c,h,u){let p=Ey;if(p.set(0,0,1),i.vsub(n,p),p.lengthSquared()<=e.radius*e.radius){if(u)return!0;let d=this.createContactEquation(l,a,t,e,c,h);p.normalize(),d.rj.copy(p),d.rj.scale(e.radius,d.rj),d.ni.copy(p),d.ni.negate(d.ni),d.ri.set(0,0,0),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}planeParticle(e,t,n,i,r,o,a,l,c,h,u){let p=by;p.set(0,0,1),a.quaternion.vmult(p,p);let f=wy;if(i.vsub(a.position,f),p.dot(f)<=0){if(u)return!0;let v=this.createContactEquation(l,a,t,e,c,h);v.ni.copy(p),v.ni.negate(v.ni),v.ri.set(0,0,0);let g=Ty;p.scale(p.dot(i),g),i.vsub(g,g),v.rj.copy(g),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,i,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,i,r,o,a,l,e,t,u)}convexParticle(e,t,n,i,r,o,a,l,c,h,u){let p=-1,f=Cy,d=Ry,v=null,g=Ay;if(g.copy(i),g.vsub(n,g),r.conjugate(ef),ef.vmult(g,g),e.pointIsInside(g)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,r),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(r);for(let m=0,_=e.faces.length;m!==_;m++){let y=[e.worldVertices[e.faces[m][0]]],M=e.worldFaceNormals[m];i.vsub(y[0],tf);let S=-M.dot(tf);if(v===null||Math.abs(S)<Math.abs(v)){if(u)return!0;v=S,p=m,f.copy(M)}}if(p!==-1){let m=this.createContactEquation(l,a,t,e,c,h);f.scale(v,d),d.vadd(i,d),d.vsub(n,d),m.rj.copy(d),f.negate(m.ni),m.ri.set(0,0,0);let _=m.ri,y=m.rj;_.vadd(i,_),_.vsub(l.position,_),y.vadd(n,y),y.vsub(a.position,y),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,i,r,o,a,l,c,h,u){return this.convexHeightfield(t,e,i,n,o,r,l,a,c,h,u)}particleCylinder(e,t,n,i,r,o,a,l,c,h,u){return this.convexParticle(t,e,i,n,o,r,l,a,c,h,u)}sphereTrimesh(e,t,n,i,r,o,a,l,c,h,u){let p=O_,f=z_,d=V_,v=k_,g=G_,m=H_,_=X_,y=U_,M=F_,S=Y_;st.pointToLocalFrame(i,o,n,g);let x=e.radius;_.lowerBound.set(g.x-x,g.y-x,g.z-x),_.upperBound.set(g.x+x,g.y+x,g.z+x),t.getTrianglesInAABB(_,S);let A=B_,P=e.radius*e.radius;for(let F=0;F<S.length;F++)for(let U=0;U<3;U++)if(t.getVertex(t.indices[S[F]*3+U],A),A.vsub(g,M),M.lengthSquared()<=P){if(y.copy(A),st.pointToWorldFrame(i,o,y,A),A.vsub(n,M),u)return!0;let V=this.createContactEquation(a,l,e,t,c,h);V.ni.copy(M),V.ni.normalize(),V.ri.copy(V.ni),V.ri.scale(e.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),V.rj.copy(A),V.rj.vsub(l.position,V.rj),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}for(let F=0;F<S.length;F++)for(let U=0;U<3;U++){t.getVertex(t.indices[S[F]*3+U],p),t.getVertex(t.indices[S[F]*3+(U+1)%3],f),f.vsub(p,d),g.vsub(f,m);let V=m.dot(d);g.vsub(p,m);let O=m.dot(d);if(O>0&&V<0&&(g.vsub(p,m),v.copy(d),v.normalize(),O=m.dot(v),v.scale(O,m),m.vadd(p,m),m.distanceTo(g)<e.radius)){if(u)return!0;let k=this.createContactEquation(a,l,e,t,c,h);m.vsub(g,k.ni),k.ni.normalize(),k.ni.scale(e.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),st.pointToWorldFrame(i,o,m,m),m.vsub(l.position,k.rj),st.vectorToWorldFrame(o,k.ni,k.ni),st.vectorToWorldFrame(o,k.ri,k.ri),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}}let N=W_,C=q_,j=j_,B=D_;for(let F=0,U=S.length;F!==U;F++){t.getTriangleVertices(S[F],N,C,j),t.getNormal(S[F],B),g.vsub(N,m);let V=m.dot(B);if(B.scale(V,m),g.vsub(m,m),V=m.distanceTo(g),jt.pointInTriangle(m,N,C,j)&&V<e.radius){if(u)return!0;let O=this.createContactEquation(a,l,e,t,c,h);m.vsub(g,O.ni),O.ni.normalize(),O.ni.scale(e.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),st.pointToWorldFrame(i,o,m,m),m.vsub(l.position,O.rj),st.vectorToWorldFrame(o,O.ni,O.ni),st.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}S.length=0}planeTrimesh(e,t,n,i,r,o,a,l,c,h,u){let p=new w,f=I_;f.set(0,0,1),r.vmult(f,f);for(let d=0;d<t.vertices.length/3;d++){t.getVertex(d,p);let v=new w;v.copy(p),st.pointToWorldFrame(i,o,v,p);let g=L_;if(p.vsub(n,g),f.dot(g)<=0){if(u)return!0;let _=this.createContactEquation(a,l,e,t,c,h);_.ni.copy(f);let y=N_;f.scale(g.dot(f),y),p.vsub(y,y),_.ri.copy(y),_.ri.vsub(a.position,_.ri),_.rj.copy(p),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},rs=new w,Cs=new w,Rs=new w,A_=new w,C_=new w,R_=new Kt,P_=new Kt,I_=new w,L_=new w,N_=new w,D_=new w,F_=new w;new w;var B_=new w,U_=new w,O_=new w,z_=new w,V_=new w,k_=new w,G_=new w,H_=new w,W_=new w,q_=new w,j_=new w,X_=new Qt,Y_=[],ra=new w,Qp=new w,$_=new w,Z_=new w,J_=new w;function K_(s,e,t){let n=null,i=s.length;for(let r=0;r!==i;r++){let o=s[r],a=$_;s[(r+1)%i].vsub(o,a);let l=Z_;a.cross(e,l);let c=J_;t.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var oa=new w,Q_=new w,ey=new w,ty=new w,ny=[new w,new w,new w,new w,new w,new w],iy=new w,sy=new w,ry=new w,oy=new w,ay=new w,ly=new w,cy=new w,hy=new w,uy=new w,dy=new w,py=new w,fy=new w,my=new w,gy=new w;new w;new w;var vy=new w,_y=new w,yy=new w,xy=new w,Sy=new w,My=new w,by=new w,wy=new w,Ty=new w,Ey=new w,ef=new Kt,Ay=new w;new w;var Cy=new w,tf=new w,Ry=new w,Py=new w,Iy=new w,Ly=[0],Ny=new w,Dy=new w,_a=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),i=this.current,r=0;for(;n>i[r];)r++;if(n!==i[r]){for(let o=i.length-1;o>=r;o--)i[o+1]=i[o];i[r]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,i=this.previous,r=n.length,o=i.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>i[a];)a++;c=h===i[a],c||nf(e,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=i[l];for(;h>n[a];)a++;c=n[a]===h,c||nf(t,h)}}};function nf(s,e){s.push((e&4294901760)>>16,e&65535)}var rh=(s,e)=>s<e?`${s}-${e}`:`${e}-${s}`,ph=class{constructor(){this.data={keys:[]}}get(e,t){let n=rh(e,t);return this.data[n]}set(e,t,n){let i=rh(e,t);this.get(e,t)||this.data.keys.push(i),this.data[i]=n}delete(e,t){let n=rh(e,t),i=this.data.keys.indexOf(n);i!==-1&&this.data.keys.splice(i,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},ya=class extends la{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new w,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new w,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new ah,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new ch,this.constraints=[],this.narrowphase=new dh(this),this.collisionMatrix=new aa,this.collisionMatrixPrevious=new aa,this.bodyOverlapKeeper=new _a,this.shapeOverlapKeeper=new _a,this.contactmaterials=[],this.contactMaterialTable=new ph,this.defaultMaterial=new ls("default"),this.defaultContactMaterial=new as(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof pi?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,i){return n===void 0&&(n={}),n.mode=jt.ALL,n.from=e,n.to=t,n.callback=i,oh.intersectWorld(this,n)}raycastAny(e,t,n,i){return n===void 0&&(n={}),n.mode=jt.ANY,n.from=e,n.to=t,n.result=i,oh.intersectWorld(this,n)}raycastClosest(e,t,n,i){return n===void 0&&(n={}),n.mode=jt.CLOSEST,n.from=e,n.to=t,n.result=i,oh.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof He&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,i=n.indexOf(e);if(i!==-1){n.splice(i,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let i=t[n].shapes;for(let r=0;r<i.length;r++){let o=i[r];if(o.id===e)return o}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Nt.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let i=n-this.lastCallTime;this.step(e,i,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let i=Nt.now(),r=0;for(;this.accumulator>=e&&r<n&&(this.internalStep(e),this.accumulator-=e,r++,!(Nt.now()-i>e*1e3)););this.accumulator=this.accumulator%e;let o=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=zy,i=Vy,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=He.DYNAMIC,p=-1/0,f=this.constraints,d=Oy;l.length();let v=l.x,g=l.y,m=l.z,_=0;for(c&&(p=Nt.now()),_=0;_!==r;_++){let F=o[_];if(F.type===u){let U=F.force,V=F.mass;U.x+=V*v,U.y+=V*g,U.z+=V*m}}for(let F=0,U=this.subsystems.length;F!==U;F++)this.subsystems[F].update();c&&(p=Nt.now()),n.length=0,i.length=0,this.broadphase.collisionPairs(this,n,i),c&&(h.broadphase=Nt.now()-p);let y=f.length;for(_=0;_!==y;_++){let F=f[_];if(!F.collideConnected)for(let U=n.length-1;U>=0;U-=1)(F.bodyA===n[U]&&F.bodyB===i[U]||F.bodyB===n[U]&&F.bodyA===i[U])&&(n.splice(U,1),i.splice(U,1))}this.collisionMatrixTick(),c&&(p=Nt.now());let M=Uy,S=t.length;for(_=0;_!==S;_++)M.push(t[_]);t.length=0;let x=this.frictionEquations.length;for(_=0;_!==x;_++)d.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,i,this,t,M,this.frictionEquations,d),c&&(h.narrowphase=Nt.now()-p),c&&(p=Nt.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);let A=t.length;for(let F=0;F!==A;F++){let U=t[F],V=U.bi,O=U.bj,z=U.si,k=U.sj,Y;if(V.material&&O.material?Y=this.getContactMaterial(V.material,O.material)||this.defaultContactMaterial:Y=this.defaultContactMaterial,Y.friction,V.material&&O.material&&(V.material.friction>=0&&O.material.friction>=0&&V.material.friction*O.material.friction,V.material.restitution>=0&&O.material.restitution>=0&&(U.restitution=V.material.restitution*O.material.restitution)),a.addEquation(U),V.allowSleep&&V.type===He.DYNAMIC&&V.sleepState===He.SLEEPING&&O.sleepState===He.AWAKE&&O.type!==He.STATIC){let re=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),he=O.sleepSpeedLimit**2;re>=he*2&&(V.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===He.DYNAMIC&&O.sleepState===He.SLEEPING&&V.sleepState===He.AWAKE&&V.type!==He.STATIC){let re=V.velocity.lengthSquared()+V.angularVelocity.lengthSquared(),he=V.sleepSpeedLimit**2;re>=he*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(V,O,!0),this.collisionMatrixPrevious.get(V,O)||(Or.body=O,Or.contact=U,V.dispatchEvent(Or),Or.body=V,O.dispatchEvent(Or)),this.bodyOverlapKeeper.set(V.id,O.id),this.shapeOverlapKeeper.set(z.id,k.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Nt.now()-p,p=Nt.now()),_=0;_!==r;_++){let F=o[_];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(y=f.length,_=0;_!==y;_++){let F=f[_];F.update();for(let U=0,V=F.equations.length;U!==V;U++){let O=F.equations[U];a.addEquation(O)}}a.solve(e,this),c&&(h.solve=Nt.now()-p),a.removeAllEquations();let P=Math.pow;for(_=0;_!==r;_++){let F=o[_];if(F.type&u){let U=P(1-F.linearDamping,e),V=F.velocity;V.scale(U,V);let O=F.angularVelocity;if(O){let z=P(1-F.angularDamping,e);O.scale(z,O)}}}this.dispatchEvent(By),c&&(p=Nt.now());let C=this.stepnumber%(this.quatNormalizeSkip+1)===0,j=this.quatNormalizeFast;for(_=0;_!==r;_++)o[_].integrate(e,C,j);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Nt.now()-p),this.stepnumber+=1,this.dispatchEvent(Fy);let B=!0;if(this.allowSleep)for(B=!1,_=0;_!==r;_++){let F=o[_];F.sleepTick(this.time),F.sleepState!==He.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(ci,hi),e){for(let r=0,o=ci.length;r<o;r+=2)zr.bodyA=this.getBodyById(ci[r]),zr.bodyB=this.getBodyById(ci[r+1]),this.dispatchEvent(zr);zr.bodyA=zr.bodyB=null}if(t){for(let r=0,o=hi.length;r<o;r+=2)Vr.bodyA=this.getBodyById(hi[r]),Vr.bodyB=this.getBodyById(hi[r+1]),this.dispatchEvent(Vr);Vr.bodyA=Vr.bodyB=null}ci.length=hi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),i=this.hasAnyEventListener("endShapeContact");if((n||i)&&this.shapeOverlapKeeper.getDiff(ci,hi),n){for(let r=0,o=ci.length;r<o;r+=2){let a=this.getShapeById(ci[r]),l=this.getShapeById(ci[r+1]);ui.shapeA=a,ui.shapeB=l,a&&(ui.bodyA=a.body),l&&(ui.bodyB=l.body),this.dispatchEvent(ui)}ui.bodyA=ui.bodyB=ui.shapeA=ui.shapeB=null}if(i){for(let r=0,o=hi.length;r<o;r+=2){let a=this.getShapeById(hi[r]),l=this.getShapeById(hi[r+1]);di.shapeA=a,di.shapeB=l,a&&(di.bodyA=a.body),l&&(di.bodyB=l.body),this.dispatchEvent(di)}di.bodyA=di.bodyB=di.shapeA=di.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let i=e[n];i.force,i.torque,i.force.set(0,0,0),i.torque.set(0,0,0)}}};new Qt;var oh=new jt,Nt=globalThis.performance||{};if(!Nt.now){let s=Date.now();Nt.timing&&Nt.timing.navigationStart&&(s=Nt.timing.navigationStart),Nt.now=()=>Date.now()-s}new w;var Fy={type:"postStep"},By={type:"preStep"},Or={type:He.COLLIDE_EVENT_NAME,body:null,contact:null},Uy=[],Oy=[],zy=[],Vy=[],ci=[],hi=[],zr={type:"beginContact",bodyA:null,bodyB:null},Vr={type:"endContact",bodyA:null,bodyB:null},ui={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},di={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var fi=Ue.CASE,Mt=new ya({gravity:new w(0,Ue.PHYS.gravity,0)});Mt.broadphase=new ua(Mt);Mt.allowSleep=!0;var Gy=.001,vh=new WeakMap;function Hy(s){if(!vh.has(s)){let e=null;if(s.halfExtents)e=[s.halfExtents.x,s.halfExtents.y,s.halfExtents.z];else if(s.vertices){let t=0,n=0,i=0;for(let r of s.vertices)t=Math.max(t,Math.abs(r.x)),n=Math.max(n,Math.abs(r.y)),i=Math.max(i,Math.abs(r.z));e=[t,n,i]}else s.radius!=null&&(e=[s.radius,s.radius,s.radius]);vh.set(s,e)}return vh.get(s)}function uf(s,e){if(s.shapes.length!==1)return!1;let t=Hy(s.shapes[0]);if(!t)return!1;let n=e.position.x-s.position.x,i=e.position.y-s.position.y,r=e.position.z-s.position.z,o=s.quaternion,a=-o.x,l=-o.y,c=-o.z,h=2*(l*r-c*i),u=2*(c*n-a*r),p=2*(a*i-l*n),f=Math.max(0,Math.abs(n+o.w*h+(l*p-c*u))-t[0]),d=Math.max(0,Math.abs(i+o.w*u+(c*h-a*p))-t[1]),v=Math.max(0,Math.abs(r+o.w*p+(a*u-l*h))-t[2]),g=e.boundingRadius+Gy;return f*f+d*d+v*v>g*g}var Wy=Mt.broadphase.needBroadphaseCollision;Mt.broadphase.needBroadphaseCollision=function(s,e){return Wy.call(this,s,e)&&!uf(s,e)&&!uf(e,s)};Mt.solver.iterations=Ue.PHYS.solverIterations;Mt.defaultContactMaterial.friction=Ue.PHYS.friction;Mt.defaultContactMaterial.restitution=Ue.PHYS.restitution;var Ma=new ls("item"),mf=new ls("case");Mt.addContactMaterial(new as(Ma,Ma,{friction:.5,restitution:.02}));Mt.addContactMaterial(new as(Ma,mf,{friction:.6,restitution:0}));if(He.SLEEPING!==2)throw new Error("cannon-es Body.SLEEPING \u4E0D\u662F 2\uFF1Arender.js \u7684 BODY_SLEEPING \u8981\u8DDF\u7740\u6539");function Hr(s,e,t,n,i,r){let o=new He({mass:0,material:mf,shape:new Is(new w(s,e,t))});return o.position.set(n,i,r),Mt.addBody(o),o.updateAABB(),o}function qy(){let{w:s,d:e,wall:t}=fi,n=.08;Hr(s/2+t,n,e/2+t,0,-n,0);let i=3;Hr(t/2,i/2,e/2+t,-(s/2+t/2),i/2-.01,0),Hr(t/2,i/2,e/2+t,s/2+t/2,i/2-.01,0),Hr(s/2+t,i/2,t/2,0,i/2-.01,-(e/2+t/2)),Hr(s/2+t,i/2,t/2,0,i/2-.01,e/2+t/2)}qy();function gf(s){let e=Rt[s],t,n,i;if(e.shape==="box"){let[o,a,l]=e.size;t=new Is(new w(o/2,a/2,l/2)),n={x:o/2,y:a/2,z:l/2},i=o*a*l}else if(e.shape==="sphere"){let o=e.size[0];t=new Gr(o),n={x:o,y:o,z:o},i=4/3*Math.PI*o**3}else{let[o,a]=e.size;t=new va(o,o,a,10),n={x:o,y:a/2,z:o},i=Math.PI*o*o*a}return{body:new He({mass:i,material:Ma,shape:t,linearDamping:Ue.ITEM.linearDamping,angularDamping:Ue.ITEM.angularDamping,allowSleep:!0,sleepSpeedLimit:Ue.ITEM.sleepSpeedLimit,sleepTimeLimit:Ue.ITEM.sleepTimeLimit}),half:n}}var xh=0;function vf(){Mt.broadphase.dirty=!0,Mt.step(Ue.PHYS.step)}function _f(){vf(),xh++}function Sh(){vf()}function yf(){return xh}function xf(){xh=0}function Sf(){Mt.time=0,Mt.stepnumber=0}function Mf(s){Mt.addBody(s)}function jr(s){Mt.removeBody(s)}function bf(){return Mt.bodies.length}function ba(s){return s.sleepState===He.SLEEPING}var jy=new jt,_h=new Qt,yh=[],Ls=.01;function wf(s,e,t,n){let i=jy;i.mode=t.mode,i.result=n||t.result||new pi,i.skipBackfaces=!!t.skipBackfaces,i.collisionFilterMask=-1,i.collisionFilterGroup=-1,i.checkCollisionResponse=!0,i.from.copy(s),i.to.copy(e),i.callback=t.callback||(()=>{}),i.hasHit=!1,i.result.reset(),i.updateDirection(),i.getAABB(_h);let r=_h.lowerBound,o=_h.upperBound;yh.length=0;for(let a of Mt.bodies){a.aabbNeedsUpdate&&a.updateAABB();let l=a.aabb;l.lowerBound.x<=o.x+Ls&&l.upperBound.x>=r.x-Ls&&l.lowerBound.y<=o.y+Ls&&l.upperBound.y>=r.y-Ls&&l.lowerBound.z<=o.z+Ls&&l.upperBound.z>=r.z-Ls&&yh.push(a)}return i.intersectBodies(yh),i.hasHit}var xa=new w,df=new w,Wr=new pi,Xy=4,qr=[[0,0],[-.35,0],[.35,0],[0,-.35],[0,.35]];function Mh(s){let e=qr.map(()=>null);if(s.state!=="inCase")return e;let t=s.body;t.updateAABB();let n=t.aabb.lowerBound,i=t.aabb.upperBound,r=(n.x+i.x)/2,o=(n.z+i.z)/2,a=(i.x-n.x)/2,l=(i.z-n.z)/2;return qr.forEach(([c,h],u)=>{xa.set(r+c*a,Xy,o+h*l),df.set(xa.x,t.position.y,xa.z),wf(xa,df,{mode:jt.CLOSEST,skipBackfaces:!1},Wr),e[u]=Wr.hasHit&&Wr.body!==t?{item:Wr.body.userData,y:Wr.hitPointWorld.y}:null}),e}var pf=new w,ff=new w,Sa=.02;function Yy(s){let e=[];for(let t of s.shapes)if(t.halfExtents){let n=t.halfExtents;for(let i of[-1,1])for(let r of[-1,1])for(let o of[-1,1])e.push([i*n.x,r*n.y,o*n.z])}else if(t.radius)e.push([0,-t.radius,0]);else if(t.height)for(let[n,i]of[[1,0],[-1,0],[0,1],[0,-1]])e.push([n*t.radiusBottom,-t.height/2,i*t.radiusBottom]);return e.map(([t,n,i])=>s.pointToWorldFrame(new w(t,n,i))).map(t=>[t.x,t.y,t.z]).sort((t,n)=>t[1]-n[1]).slice(0,4)}function Tf(s){s.updateAABB();let e=s.aabb.lowerBound,t=s.aabb.upperBound,n=(e.x+t.x)/2,i=(e.z+t.z)/2,r=(t.x-e.x)/2,o=(t.z-e.z)/2,a=1/0,l=qr.map(([h,u])=>[n+h*r,e.y-.001,i+u*o]);for(let h of Yy(s))l.push([h[0],h[1]-.001,h[2]]);for(let[h,u,p]of l){let f=Mt.bodies.some(v=>{if(v===s||v.collisionFilterGroup===0)return!1;v.aabbNeedsUpdate&&v.updateAABB();let g=v.aabb;return g.lowerBound.x<=h&&g.upperBound.x>=h&&g.lowerBound.y<=u&&g.upperBound.y>=u&&g.lowerBound.z<=p&&g.upperBound.z>=p}),d;if(f)d=0;else{let v=-1/0;pf.set(h,u,p),ff.set(h,-.5,p),wf(pf,ff,{mode:jt.ALL,skipBackfaces:!1,callback:g=>{g.body!==s&&g.hitPointWorld.y>v&&(v=g.hitPointWorld.y)}}),d=v===-1/0?0:e.y-v}d<a&&(a=d)}let c=e.x<=-fi.w/2+Sa||t.x>=fi.w/2-Sa||e.z<=-fi.d/2+Sa||t.z>=fi.d/2-Sa;return{gap:+a.toFixed(3),wall:c}}var qn=new He({mass:0,type:He.STATIC,shape:new Gr(.05),collisionFilterGroup:0,collisionFilterMask:0});Mt.addBody(qn);var It={active:!1,item:null,constraint:null,planeY:0};function Ef(s,e){let t=s.body;t.wakeUp(),t.allowSleep=!1;let n=t.pointToLocalFrame(new w(e.x,e.y,e.z));return qn.position.set(e.x,e.y,e.z),It.constraint=new ma(t,n,qn,new w(0,0,0),t.mass*Ue.DRAG_FORCE),Mt.addConstraint(It.constraint),It.planeY=kn(e.y+Ue.DRAG_LIFT,.45,Ue.DRAG_MAX_Y),It.active=!0,It.item=s,It.planeY}function bh(s,e){if(!It.active)return null;let t=It.item,n=Math.min(t.half.x,t.half.z)*.6;return qn.position.set(kn(s,-fi.w/2+n,fi.w/2-n),It.planeY,kn(e,-fi.d/2+n,fi.d/2-n)),[qn.position.x,qn.position.y,qn.position.z].map(i=>+i.toFixed(3))}function Af(){if(!It.active)return!1;Mt.removeConstraint(It.constraint);let s=It.item.body;return s.allowSleep=!0,s.velocity.scale(.3,s.velocity),It.active=!1,It.item=null,It.constraint=null,!0}function Cf(){return It.active}function Ns(){return It.item}function Rf(){return It.active?{itemId:It.item.id,planeY:+It.planeY.toFixed(3),target:[qn.position.x,qn.position.y,qn.position.z].map(s=>+s.toFixed(3))}:null}var dm=0,tu=1,pm=2;var No=1,fm=2,pr=3,fr=0,$t=1,ei=2,gs=0,Do=1,nu=2,iu=3,su=4,mm=5;var mr=100,gm=101,vm=102,_m=103,ym=104,xm=200,Sm=201,Mm=202,bm=203,wm=204,Tm=205,Em=206,Am=207,Cm=208,Rm=209,Pm=210,Im=211,Lm=212,Nm=213,Dm=214,ru=0,ou=1,au=2,Ol=3,lu=4,cu=5,hu=6,uu=7,Fm=0,Bm=1,Um=2,ti=0,du=1,pu=2,fu=3,mu=4,gu=5,vu=6,_u=7;var Fo=301,gr=302,zl=303,Vl=304,Om=1e3,kl=1001,zm=1002,$i=1003,Vm=1004;var Bo=1005;var En=1006,Gl=1007;var Zi=1008;var Bn=1009,km=1010,Gm=1011,Uo=1012,yu=1013,Ji=1014,wi=1015,ni=1016,xu=1017,Su=1018,vs=1020,Hm=35902,Wm=35899,qm=1021,jm=1022,Ti=1023,vr=1026,Ki=1027,Xm=1028,Mu=1029,_s=1030,bu=1031;var wu=1033,Hl=33776,Wl=33777,ql=33778,jl=33779,Tu=35840,Eu=35841,Au=35842,Cu=35843,Ru=36196,Pu=37492,Iu=37496,Lu=37488,Nu=37489,Xl=37490,Du=37491,Fu=37808,Bu=37809,Uu=37810,Ou=37811,zu=37812,Vu=37813,ku=37814,Gu=37815,Hu=37816,Wu=37817,qu=37818,ju=37819,Xu=37820,Yu=37821,$u=36492,Zu=36494,Ju=36495,Ku=36283,Qu=36284,Yl=36285,ed=36286;var td=0,Ym=1,ys="",xs="srgb",$l="srgb-linear",nd="linear",ht="srgb";var $m=512,Zm=513,Jm=514,id=515,Km=516,Qm=517,sd=518,rd=519;var Zl=35048;var od="300 es",ad=2e3;function Zy(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Jy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function ao(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function eg(){let s=ao("canvas");return s.style.display="block",s}var Pf={},Ks=null;function lo(...s){let e="THREE."+s.shift();Ks?Ks("log",e,...s):console.log(e,...s)}function tg(s){let e=s[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=s[1];t&&t.isStackTrace?s[0]+=" "+t.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function Ie(...s){let e="THREE."+(s=tg(s)).shift();if(Ks)Ks("warn",e,...s);else{let t=s[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...s)}}function De(...s){let e="THREE."+(s=tg(s)).shift();if(Ks)Ks("error",e,...s);else{let t=s[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...s)}}function io(...s){let e=s.join(" ");e in Pf||(Pf[e]=!0,Ie(...s))}function ng(s,e,t){return new Promise(function(n,i){setTimeout(function r(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var ig={[ru]:0,[au]:6,[lu]:4,[Ol]:5,[ou]:1,[hu]:2,[uu]:7,[cu]:3},Zn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let i=n[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},Xt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],If=1234567,Zs=Math.PI/180,Qs=180/Math.PI;function Ei(){let s=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Xt[255&s]+Xt[s>>8&255]+Xt[s>>16&255]+Xt[s>>24&255]+"-"+Xt[255&e]+Xt[e>>8&255]+"-"+Xt[e>>16&15|64]+Xt[e>>24&255]+"-"+Xt[63&t|128]+Xt[t>>8&255]+"-"+Xt[t>>16&255]+Xt[t>>24&255]+Xt[255&n]+Xt[n>>8&255]+Xt[n>>16&255]+Xt[n>>24&255]).toLowerCase()}function Ye(s,e,t){return Math.max(e,Math.min(t,s))}function ld(s,e){return(s%e+e)%e}function Ky(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Qy(s,e,t){return s!==e?(t-s)/(e-s):0}function so(s,e,t){return(1-t)*s+t*e}function ex(s,e,t,n){return so(s,e,1-Math.exp(-t*n))}function tx(s,e=1){return e-Math.abs(ld(s,2*e)-e)}function nx(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*(3-2*s)}function ix(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e))*s*s*(s*(6*s-15)+10)}function sx(s,e){return s+Math.floor(Math.random()*(e-s+1))}function rx(s,e){return s+Math.random()*(e-s)}function ox(s){return s*(.5-Math.random())}function ax(s){s!==void 0&&(If=s);let e=If+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function lx(s){return s*Zs}function cx(s){return s*Qs}function hx(s){return s>0&&Number.isInteger(s)&&2**Math.round(Math.log2(s))===s}function ux(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function cd(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function dx(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),p=o((e-n)/2),f=r((n-e)/2),d=o((n-e)/2);switch(i){case"XYX":s.set(a*h,l*u,l*p,a*c);break;case"YZY":s.set(l*p,a*h,l*u,a*c);break;case"ZXZ":s.set(l*u,l*p,a*h,a*c);break;case"XZX":s.set(a*h,l*d,l*f,a*c);break;case"YXY":s.set(l*f,a*h,l*d,a*c);break;case"ZYZ":s.set(l*d,l*f,a*h,a*c);break;default:Ie("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Jl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function hd(s,e){if(e.constructor===Float32Array)return s;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/t,-1)}function ud(s,e){if(e.constructor===Float32Array)return s;let t=Jl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*t)}var _r={DEG2RAD:Zs,RAD2DEG:Qs,generateUUID:Ei,clamp:Ye,euclideanModulo:ld,mapLinear:Ky,inverseLerp:Qy,lerp:so,damp:ex,pingpong:tx,smoothstep:nx,smootherstep:ix,randInt:sx,randFloat:rx,randFloatSpread:ox,seededRandom:ax,degToRad:lx,radToDeg:cx,isPowerOfTwo:hx,ceilPowerOfTwo:ux,floorPowerOfTwo:cd,setQuaternionFromProperEuler:dx,normalize:ud,denormalize:hd},gd=class gd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};gd.prototype.isVector2=!0;var le=gd,Dt=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],h=n[i+2],u=n[i+3],p=r[o+0],f=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==p||c!==f||h!==d){let g=l*p+c*f+h*d+u*v;g<0&&(p=-p,f=-f,d=-d,v=-v,g=-g);let m=1-a;if(g<.9995){let _=Math.acos(g),y=Math.sin(_);m=Math.sin(m*_)/y,l=l*m+p*(a=Math.sin(a*_)/y),c=c*m+f*a,h=h*m+d*a,u=u*m+v*a}else{l=l*m+p*a,c=c*m+f*a,h=h*m+d*a,u=u*m+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],h=n[i+3],u=r[o],p=r[o+1],f=r[o+2],d=r[o+3];return e[t]=a*d+h*u+l*f-c*p,e[t+1]=l*d+h*p+c*u-a*f,e[t+2]=c*d+h*f+a*p-l*u,e[t+3]=h*d-a*u-l*p-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(i/2),u=a(r/2),p=l(n/2),f=l(i/2),d=l(r/2);switch(o){case"XYZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"YXZ":this._x=p*h*u+c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"ZXY":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u-p*f*d;break;case"ZYX":this._x=p*h*u-c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u+p*f*d;break;case"YZX":this._x=p*h*u+c*f*d,this._y=c*f*u+p*h*d,this._z=c*h*d-p*f*u,this._w=c*h*u-p*f*d;break;case"XZY":this._x=p*h*u-c*f*d,this._y=c*f*u-p*h*d,this._z=c*h*d+p*f*u,this._w=c*h*u+p*f*d;break;default:Ie("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],p=n+a+u;if(p>0){let f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>u){let f=2*Math.sqrt(1+n-a-u);this._w=(h-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>u){let f=2*Math.sqrt(1+a-n-u);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+i*c-r*l,this._y=i*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-i*a,this._w=o*h-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,i=-i,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+i*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(e),i*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},vd=class vd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Lf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Lf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),h=2*(a*t-r*i),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=i+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return wh.copy(this).projectOnVector(e),this.sub(wh)}reflect(e){return this.sub(wh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vd.prototype.isVector3=!0;var R=vd,wh=new R,Lf=new Dt,_d=class _d{constructor(e,t,n,i,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=i,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],p=n[2],f=n[5],d=n[8],v=i[0],g=i[3],m=i[6],_=i[1],y=i[4],M=i[7],S=i[2],x=i[5],A=i[8];return r[0]=o*v+a*_+l*S,r[3]=o*g+a*y+l*x,r[6]=o*m+a*M+l*A,r[1]=c*v+h*_+u*S,r[4]=c*g+h*y+u*x,r[7]=c*m+h*M+u*A,r[2]=p*v+f*_+d*S,r[5]=p*g+f*y+d*x,r[8]=p*m+f*M+d*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,p=a*l-h*r,f=c*r-o*l,d=t*u+n*p+i*f;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(i*c-h*n)*v,e[2]=(a*n-i*o)*v,e[3]=p*v,e[4]=(h*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return io("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Th.makeScale(e,t)),this}rotate(e){return io("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Th.makeRotation(-e)),this}translate(e,t){return io("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Th.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};_d.prototype.isMatrix3=!0;var Oe=_d,Th=new Oe,Nf=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Df=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function px(){let s={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(i,r,o){return this.enabled!==!1&&r!==o&&r&&o&&(this.spaces[r].transfer==="srgb"&&(i.r=xi(i.r),i.g=xi(i.g),i.b=xi(i.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(i.applyMatrix3(this.spaces[r].toXYZ),i.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer==="srgb"&&(i.r=Js(i.r),i.g=Js(i.g),i.b=Js(i.b))),i},workingToColorSpace:function(i,r){return this.convert(i,this.workingColorSpace,r)},colorSpaceToWorking:function(i,r){return this.convert(i,r,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===""?"linear":this.spaces[i].transfer},getToneMappingMode:function(i){return this.spaces[i].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(i,r=this.workingColorSpace){return i.fromArray(this.spaces[r].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,r,o){return i.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return s.define({[$l]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Nf,fromXYZ:Df,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[xs]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Nf,fromXYZ:Df,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),s}var Qe=px();function xi(s){return s<.04045?.0773993808*s:Math.pow(.9478672986*s+.0521327014,2.4)}function Js(s){return s<.0031308?12.92*s:1.055*Math.pow(s,.41666)-.055}var Ds,Qa=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ds===void 0&&(Ds=ao("canvas")),Ds.width=e.width,Ds.height=e.height;let i=Ds.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),n=Ds}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ao("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=255*xi(r[o]/255);return n.putImageData(i,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*xi(t[n]/255)):t[n]=xi(t[n]);return{data:t,width:e.width,height:e.height}}return Ie("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},fx=0,er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:fx++}),this.uuid=Ei(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(Eh(i[o].image)):r.push(Eh(i[o]))}else r=Eh(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Eh(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Qa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(Ie("Texture: Unable to serialize Texture."),{})}var mx=0,Ah=new R,nn=class s extends Zn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=1001,i=1001,r=1006,o=1008,a=1023,l=1009,c=s.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mx++}),this.uuid=Ei(),this.name="",this.source=new er(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new le(0,0),this.repeat=new le(1,1),this.center=new le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ah).x}get height(){return this.source.getSize(Ah).y}get depth(){return this.source.getSize(Ah).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ie(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&n&&i.isVector2&&n.isVector2||i&&n&&i.isVector3&&n.isVector3||i&&n&&i.isMatrix3&&n.isMatrix3?i.copy(n):this[t]=n:Ie(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null,nn.DEFAULT_MAPPING=300,nn.DEFAULT_ANISOTROPY=1;var yd=class yd{constructor(e=0,t=0,n=0,i=1){this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],h=l[4],u=l[8],p=l[1],f=l[5],d=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-p)<.01&&Math.abs(u-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+p)<.1&&Math.abs(u+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(f+1)/2,S=(m+1)/2,x=(h+p)/4,A=(u+v)/4,P=(d+g)/4;return y>M&&y>S?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=x/n,r=A/n):M>S?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=x/i,r=P/i):S<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(S),n=A/r,i=P/r),this.set(n,i,r,t),this}let _=Math.sqrt((g-d)*(g-d)+(u-v)*(u-v)+(p-h)*(p-h));return Math.abs(_)<.001&&(_=1),this.x=(g-d)/_,this.y=(u-v)/_,this.z=(p-h)/_,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};yd.prototype.isVector4=!0;var ct=yd,el=class extends Zn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let i=n.count;for(let r=0;r<i;r++)this.textures[r]=new nn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=e,this.textures[i].image.height=t,this.textures[i].image.depth=n,this.textures[i].isData3DTexture!==!0&&(this.textures[i].isArrayTexture=this.textures[i].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let i=Object.assign({},e.textures[t].image);this.textures[t].source=new er(i)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},fn=class extends el{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},co=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var tl=class extends nn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Ul=class Ul{constructor(e,t,n,i,r,o,a,l,c,h,u,p,f,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,h,u,p,f,d,v,g)}set(e,t,n,i,r,o,a,l,c,h,u,p,f,d,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=i,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=p,m[3]=f,m[7]=d,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ul().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,i=1/Fs.setFromMatrixColumn(e,0).length(),r=1/Fs.setFromMatrixColumn(e,1).length(),o=1/Fs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let p=o*h,f=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+d*c,t[5]=p-v*c,t[9]=-a*l,t[2]=v-p*c,t[6]=d+f*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*h,f=l*u,d=c*h,v=c*u;t[0]=p+v*a,t[4]=d*a-f,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=f*a-d,t[6]=v+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*h,f=l*u,d=c*h,v=c*u;t[0]=p-v*a,t[4]=-o*u,t[8]=d+f*a,t[1]=f+d*a,t[5]=o*h,t[9]=v-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*h,f=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=d*c-f,t[8]=p*c+v,t[1]=l*u,t[5]=v*c+p,t[9]=f*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,f=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=v-p*u,t[8]=d*u+f,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=f*u+d,t[10]=p-v*u}else if(e.order==="XZY"){let p=o*l,f=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=p*u+v,t[5]=o*h,t[9]=f*u-d,t[2]=d*u-f,t[6]=a*h,t[10]=v*u+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gx,e,vx)}lookAt(e,t,n){let i=this.elements;return hn.subVectors(e,t),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Oi.crossVectors(n,hn),Oi.lengthSq()===0&&(Math.abs(n.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Oi.crossVectors(n,hn)),Oi.normalize(),wa.crossVectors(hn,Oi),i[0]=Oi.x,i[4]=wa.x,i[8]=hn.x,i[1]=Oi.y,i[5]=wa.y,i[9]=hn.y,i[2]=Oi.z,i[6]=wa.z,i[10]=hn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],p=n[9],f=n[13],d=n[2],v=n[6],g=n[10],m=n[14],_=n[3],y=n[7],M=n[11],S=n[15],x=i[0],A=i[4],P=i[8],N=i[12],C=i[1],j=i[5],B=i[9],F=i[13],U=i[2],V=i[6],O=i[10],z=i[14],k=i[3],Y=i[7],re=i[11],he=i[15];return r[0]=o*x+a*C+l*U+c*k,r[4]=o*A+a*j+l*V+c*Y,r[8]=o*P+a*B+l*O+c*re,r[12]=o*N+a*F+l*z+c*he,r[1]=h*x+u*C+p*U+f*k,r[5]=h*A+u*j+p*V+f*Y,r[9]=h*P+u*B+p*O+f*re,r[13]=h*N+u*F+p*z+f*he,r[2]=d*x+v*C+g*U+m*k,r[6]=d*A+v*j+g*V+m*Y,r[10]=d*P+v*B+g*O+m*re,r[14]=d*N+v*F+g*z+m*he,r[3]=_*x+y*C+M*U+S*k,r[7]=_*A+y*j+M*V+S*Y,r[11]=_*P+y*B+M*O+S*re,r[15]=_*N+y*F+M*z+S*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],p=e[10],f=e[14],d=e[3],v=e[7],g=e[11],m=e[15],_=l*f-c*p,y=a*f-c*u,M=a*p-l*u,S=o*f-c*h,x=o*p-l*h,A=o*u-a*h;return t*(v*_-g*y+m*M)-n*(d*_-g*S+m*x)+i*(d*y-v*S+m*A)-r*(d*M-v*x+g*A)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+i*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],p=e[10],f=e[11],d=e[12],v=e[13],g=e[14],m=e[15],_=t*a-n*o,y=t*l-i*o,M=t*c-r*o,S=n*l-i*a,x=n*c-r*a,A=i*c-r*l,P=h*v-u*d,N=h*g-p*d,C=h*m-f*d,j=u*g-p*v,B=u*m-f*v,F=p*m-f*g,U=_*F-y*B+M*j+S*C-x*N+A*P;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let V=1/U;return e[0]=(a*F-l*B+c*j)*V,e[1]=(i*B-n*F-r*j)*V,e[2]=(v*A-g*x+m*S)*V,e[3]=(p*x-u*A-f*S)*V,e[4]=(l*C-o*F-c*N)*V,e[5]=(t*F-i*C+r*N)*V,e[6]=(g*M-d*A-m*y)*V,e[7]=(h*A-p*M+f*y)*V,e[8]=(o*B-a*C+c*P)*V,e[9]=(n*C-t*B-r*P)*V,e[10]=(d*x-v*M+m*_)*V,e[11]=(u*M-h*x-f*_)*V,e[12]=(a*N-o*j-l*P)*V,e[13]=(t*j-n*N+i*P)*V,e[14]=(v*y-d*S-g*_)*V,e[15]=(h*S-u*y+p*_)*V,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,h*a+n,h*l-i*o,0,c*l-i*a,h*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,p=r*c,f=r*h,d=r*u,v=o*h,g=o*u,m=a*u,_=l*c,y=l*h,M=l*u,S=n.x,x=n.y,A=n.z;return i[0]=(1-(v+m))*S,i[1]=(f+M)*S,i[2]=(d-y)*S,i[3]=0,i[4]=(f-M)*x,i[5]=(1-(p+m))*x,i[6]=(g+_)*x,i[7]=0,i[8]=(d+y)*A,i[9]=(g-_)*A,i[10]=(1-(p+v))*A,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements;e.x=i[12],e.y=i[13],e.z=i[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Fs.set(i[0],i[1],i[2]).length(),a=Fs.set(i[4],i[5],i[6]).length(),l=Fs.set(i[8],i[9],i[10]).length();r<0&&(o=-o),Nn.copy(this);let c=1/o,h=1/a,u=1/l;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=h,Nn.elements[5]*=h,Nn.elements[6]*=h,Nn.elements[8]*=u,Nn.elements[9]*=u,Nn.elements[10]*=u,t.setFromRotationMatrix(Nn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,i,r,o,a=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-i),p=(t+e)/(t-e),f=(n+i)/(n-i),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===2e3)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-o/(o-r),v=-o*r/(o-r)}return c[0]=h,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-i),p=-(t+e)/(t-e),f=-(n+i)/(n-i),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===2e3)d=-2/(o-r),v=-(o+r)/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);d=-1/(o-r),v=-r/(o-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Ul.prototype.isMatrix4=!0;var Ve=Ul,Fs=new R,Nn=new Ve,gx=new R(0,0,0),vx=new R(1,1,1),Oi=new R,wa=new R,hn=new R,Ff=new Ve,Bf=new Dt,bn=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],h=i[9],u=i[2],p=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ie("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Ff.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Ff,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Bf.setFromEuler(this),this.setFromQuaternion(Bf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};bn.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_x=0,Uf=new R,Bs=new Dt,mi=new Ve,Ta=new R,Xr=new R,yx=new R,xx=new Dt,Of=new R(1,0,0),zf=new R(0,1,0),Vf=new R(0,0,1),kf={type:"added"},Sx={type:"removed"},Us={type:"childadded",child:null},Ch={type:"childremoved",child:null},pn=class s extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_x++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new R,t=new bn,n=new Dt,i=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Ve},normalMatrix:{value:new Oe}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(e,t){return Bs.setFromAxisAngle(e,t),this.quaternion.premultiply(Bs),this}rotateX(e){return this.rotateOnAxis(Of,e)}rotateY(e){return this.rotateOnAxis(zf,e)}rotateZ(e){return this.rotateOnAxis(Vf,e)}translateOnAxis(e,t){return Uf.copy(e).applyQuaternion(this.quaternion),this.position.add(Uf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Of,e)}translateY(e){return this.translateOnAxis(zf,e)}translateZ(e){return this.translateOnAxis(Vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ta.copy(e):Ta.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Xr,Ta,this.up):mi.lookAt(Ta,Xr,this.up),this.quaternion.setFromRotationMatrix(mi),i&&(mi.extractRotation(i.matrixWorld),Bs.setFromRotationMatrix(mi),this.quaternion.premultiply(Bs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(kf),Us.child=e,this.dispatchEvent(Us),Us.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sx),Ch.child=e,this.dispatchEvent(Ch),Ch.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(kf),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,e,yx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,xx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,i=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*i,r[13]+=n-r[1]*t-r[5]*n-r[9]*i,r[14]+=i-r[2]*t-r[6]*n-r[10]*i}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let i={};function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(i.uuid=this.uuid,i.type=this.type,i.name=this.name,i.castShadow=this.castShadow,i.receiveShadow=this.receiveShadow,i.visible=this.visible,i.frustumCulled=this.frustumCulled,i.renderOrder=this.renderOrder,i.static=this.static,i.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.pivot!==null&&(i.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(i.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(i.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),i.instanceInfo=this._instanceInfo.map(a=>({...a})),i.availableInstanceIds=this._availableInstanceIds.slice(),i.availableGeometryIds=this._availableGeometryIds.slice(),i.nextIndexStart=this._nextIndexStart,i.nextVertexStart=this._nextVertexStart,i.geometryCount=this._geometryCount,i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.matricesTexture=this._matricesTexture.toJSON(e),i.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(i.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(i.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),p=o(e.skeletons),f=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),p.length>0&&(n.skeletons=p),f.length>0&&(n.animations=f),d.length>0&&(n.nodes=d)}return n.object=i,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};pn.DEFAULT_UP=new R(0,1,0),pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mx={type:"move"},nr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],p=h.position.distanceTo(u.position),f=.02,d=.005;c.inputState.pinching&&p>f+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=f-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mx)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Ea={h:0,s:0,l:0};function Rh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+6*(e-s)*t:t<.5?e:t<2/3?s+6*(e-s)*(2/3-t):s}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,Qe.colorSpaceToWorking(this,t),this}setRGB(e,t,n,i=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Qe.colorSpaceToWorking(this,i),this}setHSL(e,t,n,i=Qe.workingColorSpace){if(e=ld(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Rh(o,r,e+1/3),this.g=Rh(o,r,e),this.b=Rh(o,r,e-1/3)}return Qe.colorSpaceToWorking(this,i),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&Ie("Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ie("Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Ie("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=sg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ie("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xi(e.r),this.g=xi(e.g),this.b=xi(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return Qe.workingToColorSpace(Yt.copy(this),e),65536*Math.round(Ye(255*Yt.r,0,255))+256*Math.round(Ye(255*Yt.g,0,255))+Math.round(Ye(255*Yt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.workingToColorSpace(Yt.copy(this),t);let n=Yt.r,i=Yt.g,r=Yt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(i-r)/u+(i<r?6:0);break;case i:l=(r-n)/u+2;break;case r:l=(n-i)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=Qe.workingColorSpace){return Qe.workingToColorSpace(Yt.copy(this),t),e.r=Yt.r,e.g=Yt.g,e.b=Yt.b,e}getStyle(e="srgb"){Qe.workingToColorSpace(Yt.copy(this),e);let t=Yt.r,n=Yt.g,i=Yt.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*i)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Ea);let n=so(zi.h,Ea.h,t),i=so(zi.s,Ea.s,t),r=so(zi.l,Ea.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Yt=new We;We.NAMES=sg;var ho=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new bn,this.environmentIntensity=1,this.environmentRotation=new bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Dn=new R,gi=new R,Ph=new R,vi=new R,Os=new R,zs=new R,Gf=new R,Ih=new R,Lh=new R,Nh=new R,Dh=new ct,Fh=new ct,Bh=new ct,Xn=class s{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Dn.subVectors(e,t),i.cross(Dn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Dn.subVectors(i,t),gi.subVectors(n,t),Ph.subVectors(e,t);let o=Dn.dot(Dn),a=Dn.dot(gi),l=Dn.dot(Ph),c=gi.dot(gi),h=gi.dot(Ph),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let p=1/u,f=(c*l-a*h)*p,d=(o*h-a*l)*p;return r.set(1-f-d,d,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,vi)!==null&&vi.x>=0&&vi.y>=0&&vi.x+vi.y<=1}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,vi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,vi.x),l.addScaledVector(o,vi.y),l.addScaledVector(a,vi.z),l)}static getInterpolatedAttribute(e,t,n,i,r,o){return Dh.setScalar(0),Fh.setScalar(0),Bh.setScalar(0),Dh.fromBufferAttribute(e,t),Fh.fromBufferAttribute(e,n),Bh.fromBufferAttribute(e,i),o.setScalar(0),o.addScaledVector(Dh,r.x),o.addScaledVector(Fh,r.y),o.addScaledVector(Bh,r.z),o}static isFrontFacing(e,t,n,i){return Dn.subVectors(n,t),gi.subVectors(e,t),Dn.cross(gi).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Dn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),.5*Dn.cross(gi).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Os.subVectors(i,n),zs.subVectors(r,n),Ih.subVectors(e,n);let l=Os.dot(Ih),c=zs.dot(Ih);if(l<=0&&c<=0)return t.copy(n);Lh.subVectors(e,i);let h=Os.dot(Lh),u=zs.dot(Lh);if(h>=0&&u<=h)return t.copy(i);let p=l*u-h*c;if(p<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Os,o);Nh.subVectors(e,r);let f=Os.dot(Nh),d=zs.dot(Nh);if(d>=0&&f<=d)return t.copy(r);let v=f*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(zs,a);let g=h*d-f*u;if(g<=0&&u-h>=0&&f-d>=0)return Gf.subVectors(r,i),a=(u-h)/(u-h+(f-d)),t.copy(i).addScaledVector(Gf,a);let m=1/(g+v+p);return o=v*m,a=p*m,t.copy(n).addScaledVector(Os,o).addScaledVector(zs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},on=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Fn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Fn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Fn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Fn):Fn.fromBufferAttribute(r,o),Fn.applyMatrix4(e.matrixWorld),this.expandByPoint(Fn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Aa.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Aa.copy(n.boundingBox)),Aa.applyMatrix4(e.matrixWorld),this.union(Aa)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fn),Fn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Yr),Ca.subVectors(this.max,Yr),Vs.subVectors(e.a,Yr),ks.subVectors(e.b,Yr),Gs.subVectors(e.c,Yr),Vi.subVectors(ks,Vs),ki.subVectors(Gs,ks),cs.subVectors(Vs,Gs);let t=[0,-Vi.z,Vi.y,0,-ki.z,ki.y,0,-cs.z,cs.y,Vi.z,0,-Vi.x,ki.z,0,-ki.x,cs.z,0,-cs.x,-Vi.y,Vi.x,0,-ki.y,ki.x,0,-cs.y,cs.x,0];return!!Uh(t,Vs,ks,Gs,Ca)&&(t=[1,0,0,0,1,0,0,0,1],!!Uh(t,Vs,ks,Gs,Ca)&&(Ra.crossVectors(Vi,ki),t=[Ra.x,Ra.y,Ra.z],Uh(t,Vs,ks,Gs,Ca)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Fn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_i)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_i=[new R,new R,new R,new R,new R,new R,new R,new R],Fn=new R,Aa=new on,Vs=new R,ks=new R,Gs=new R,Vi=new R,ki=new R,cs=new R,Yr=new R,Ca=new R,Ra=new R,hs=new R;function Uh(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){hs.fromArray(s,r);let a=i.x*Math.abs(hs.x)+i.y*Math.abs(hs.y)+i.z*Math.abs(hs.z),l=e.dot(hs),c=t.dot(hs),h=n.dot(hs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var PA=bx();function bx(){let s=new ArrayBuffer(4),e=new Float32Array(s),t=new Uint32Array(s),n=new Uint32Array(512),i=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,i[l]=24,i[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,i[l]=-c-1,i[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,i[l]=13,i[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,i[l]=24,i[256|l]=24):(n[l]=31744,n[256|l]=64512,i[l]=13,i[256|l]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:i,mantissaTable:r,exponentTable:o,offsetTable:a}}var Lt=new R,Pa=new le,wx=0,Mn=class extends Zn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Jl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Pa.fromBufferAttribute(this,t),Pa.applyMatrix3(e),this.setXY(t,Pa.x,Pa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix3(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyMatrix4(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.applyNormalMatrix(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lt.fromBufferAttribute(this,t),Lt.transformDirection(e),this.setXYZ(t,Lt.x,Lt.y,Lt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ud(e,this.array)}};var uo=class extends Mn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var po=class extends Mn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ce=class extends Mn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Tx=new on,$r=new R,Oh=new R,wn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Tx.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;$r.subVectors(e,this.center);let t=$r.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=.5*(n-this.radius);this.center.addScaledVector($r,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint($r.copy(e.center).add(Oh)),this.expandByPoint($r.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Ex=0,Sn=new Ve,zh=new pn,Hs=new R,un=new on,Zr=new on,kt=new R,ft=class s extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ex++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zy(e)?po:uo)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Sn.makeRotationFromQuaternion(e),this.applyMatrix4(Sn),this}rotateX(e){return Sn.makeRotationX(e),this.applyMatrix4(Sn),this}rotateY(e){return Sn.makeRotationY(e),this.applyMatrix4(Sn),this}rotateZ(e){return Sn.makeRotationZ(e),this.applyMatrix4(Sn),this}translate(e,t,n){return Sn.makeTranslation(e,t,n),this.applyMatrix4(Sn),this}scale(e,t,n){return Sn.makeScale(e,t,n),this.applyMatrix4(Sn),this}lookAt(e){return zh.lookAt(e),zh.updateMatrix(),this.applyMatrix4(zh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let i=0,r=e.length;i<r;i++){let o=e[i];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(e.length,t.count);for(let i=0;i<n;i++){let r=e[i];t.setXYZ(i,r.x,r.y,r.z||0)}e.length>t.count&&Ie("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new on);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];un.setFromBufferAttribute(r),this.morphTargetsRelative?(kt.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(kt),kt.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(kt)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Zr.setFromBufferAttribute(a),this.morphTargetsRelative?(kt.addVectors(un.min,Zr.min),un.expandByPoint(kt),kt.addVectors(un.max,Zr.max),un.expandByPoint(kt)):(un.expandByPoint(Zr.min),un.expandByPoint(Zr.max))}un.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)kt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(kt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)kt.fromBufferAttribute(a,c),l&&(Hs.fromBufferAttribute(e,c),kt.add(Hs)),i=Math.max(i,n.distanceToSquared(kt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,i=t.normal,r=t.uv,o=this.getAttribute("tangent");o!==void 0&&o.count===n.count||(o=new Mn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)a[N]=new R,l[N]=new R;let h=new R,u=new R,p=new R,f=new le,d=new le,v=new le,g=new R,m=new R;function _(N,C,j){c[N]=c[C]=c[j]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,C),p.fromBufferAttribute(n,j),f.fromBufferAttribute(r,N),d.fromBufferAttribute(r,C),v.fromBufferAttribute(r,j),u.sub(h),p.sub(h),d.sub(f),v.sub(f);let B=1/(d.x*v.y-v.x*d.y);isFinite(B)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(p,-d.y).multiplyScalar(B),m.copy(p).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(B),a[N].add(g),a[C].add(g),a[j].add(g),l[N].add(m),l[C].add(m),l[j].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,C=y.length;N<C;++N){let j=y[N],B=j.start;for(let F=B,U=B+j.count;F<U;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new R,S=new R,x=new R,A=new R;function P(N){x.fromBufferAttribute(i,N),A.copy(x);let C=a[N];M.copy(C),M.sub(x.multiplyScalar(x.dot(C))).normalize(),S.crossVectors(A,C);let j=S.dot(l[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,j)}for(let N=0,C=n.count;N<C;++N)c[N]&&P(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Mn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let p=0,f=n.count;p<f;p++)n.setXYZ(p,0,0,0);let i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let p=0,f=e.count;p<f;p+=3){let d=e.getX(p+0),v=e.getX(p+1),g=e.getX(p+2);i.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,f=t.count;p<f;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),h.subVectors(o,r),u.subVectors(i,r),h.cross(u),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)kt.fromBufferAttribute(e,t),kt.normalize(),e.setXYZ(t,kt.x,kt.y,kt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,p=new c.constructor(l.length*h),f=0,d=0;for(let v=0,g=l.length;v<g;v++){f=a.isInterleavedBufferAttribute?l[v]*a.data.stride+a.offset:l[v]*h;for(let m=0;m<h;m++)p[d++]=c[f++]}return new Mn(p,h,u)}if(this.index===null)return Ie("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=e(i[a],n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let p=e(c[h],n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,p=c.length;u<p;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(i[l]=h,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let i=e.attributes;for(let c in i){let h=i[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let p=0,f=u.length;p<f;p++)h.push(u[p].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},nl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),i=new this.constructor(n,this.stride);return i.setUsage(this.usage),i}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Hf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Hf(s){return s.buffer._uuid===void 0&&(s.buffer._uuid=Ei()),s.byteOffset===0&&s.byteLength===s.buffer.byteLength?s.buffer._uuid:s.buffer._uuid+":"+s.byteOffset+":"+s.byteLength}var en=new R,fo=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i,this._normalizationScale=e!==void 0?Jl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){lo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Mn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){lo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):hd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):ud(e,this.data.array)}},Vh=new R,Ax=new R,Cx=new Oe,rn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Vh.subVectors(n,t).cross(Ax.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let i=e.delta(Vh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(i,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Cx.getNormalMatrix(e),i=this.coplanarPoint(Vh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ws,Rx=0,Si=class extends Zn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rx++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ie(`Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];i!==void 0?i&&i.isColor?i.set(n):i&&i.isVector2&&n&&n.isVector2||i&&i.isEuler&&n&&n.isEuler||i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n:Ie(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new rn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new le().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ir=class extends Si{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Jr=new R,qs=new R,js=new R,Xs=new le,Kr=new le,rg=new Ve,Ia=new R,Qr=new R,La=new R,Wf=new le,kh=new le,qf=new le,mo=class extends pn{constructor(e=new ir){if(super(),this.isSprite=!0,this.type="Sprite",Ws===void 0){Ws=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new nl(t,5);Ws.setIndex([0,1,2,0,2,3]),Ws.setAttribute("position",new fo(n,3,0,!1)),Ws.setAttribute("uv",new fo(n,2,3,!1))}this.geometry=Ws,this.material=e,this.center=new le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&De('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),rg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-js.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let o=this.center;Na(Ia.set(-.5,-.5,0),js,o,qs,i,r),Na(Qr.set(.5,-.5,0),js,o,qs,i,r),Na(La.set(.5,.5,0),js,o,qs,i,r),Wf.set(0,0),kh.set(1,0),qf.set(1,1);let a=e.ray.intersectTriangle(Ia,Qr,La,!1,Jr);if(a===null&&(Na(Qr.set(-.5,.5,0),js,o,qs,i,r),kh.set(0,1),a=e.ray.intersectTriangle(Ia,La,Qr,!1,Jr),a===null))return;let l=e.ray.origin.distanceTo(Jr);l<e.near||l>e.far||t.push({distance:l,point:Jr.clone(),uv:Xn.getInterpolation(Jr,Ia,Qr,La,Wf,kh,qf,new le),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Na(s,e,t,n,i,r){Xs.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Kr.x=r*Xs.x-i*Xs.y,Kr.y=i*Xs.x+r*Xs.y):Kr.copy(Xs),s.copy(e),s.x+=Kr.x,s.y+=Kr.y,s.applyMatrix4(rg)}var IA=new R,LA=new R;var yi=new R,Gh=new R,Da=new R,Fa=new R,qi=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,yi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=yi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(yi.copy(this.origin).addScaledVector(this.direction,t),yi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Gh.copy(e).add(t).multiplyScalar(.5),Da.copy(t).sub(e).normalize(),Fa.copy(this.origin).sub(Gh);let r=.5*e.distanceTo(t),o=-this.direction.dot(Da),a=Fa.dot(this.direction),l=-Fa.dot(Da),c=Fa.lengthSq(),h=Math.abs(1-o*o),u,p,f,d;if(h>0)if(u=o*l-a,p=o*a-l,d=r*h,u>=0)if(p>=-d)if(p<=d){let v=1/h;u*=v,p*=v,f=u*(u+o*p+2*a)+p*(o*u+p+2*l)+c}else p=r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p=-r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;else p<=-d?(u=Math.max(0,-(-o*r+a)),p=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c):p<=d?(u=0,p=Math.min(Math.max(-r,-l),r),f=p*(p+2*l)+c):(u=Math.max(0,-(o*r+a)),p=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+p*(p+2*l)+c);else p=o>0?-r:r,u=Math.max(0,-(o*p+a)),f=-u*u+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Gh).addScaledVector(Da,p),f}intersectSphere(e,t){if(e.radius<0)return null;yi.subVectors(e.center,this.origin);let n=yi.dot(this.direction),i=yi.dot(yi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,i=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,i=(e.min.x-p.x)*c),h>=0?(r=(e.min.y-p.y)*h,o=(e.max.y-p.y)*h):(r=(e.max.y-p.y)*h,o=(e.min.y-p.y)*h),n>o||r>i?null:((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),u>=0?(a=(e.min.z-p.z)*u,l=(e.max.z-p.z)*u):(a=(e.max.z-p.z)*u,l=(e.min.z-p.z)*u),n>l||a>i?null:((a>n||n!=n)&&(n=a),(l<i||i!=i)&&(i=l),i<0?null:this.at(n>=0?n:i,t)))}intersectsBox(e){return this.intersectBox(e,yi)!==null}intersectTriangle(e,t,n,i,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,p=e.y-o.y,f=e.z-o.z,d=t.x-o.x,v=t.y-o.y,g=t.z-o.z,m=n.x-o.x,_=n.y-o.y,y=n.z-o.z,M=Math.abs(l),S=Math.abs(c),x=Math.abs(h),A,P,N,C,j,B,F,U,V,O,z,k;if(M>=S&&M>=x?(N=l,B=u,V=d,k=m,l>=0?(A=c,P=h,C=p,j=f,F=v,U=g,O=_,z=y):(A=h,P=c,C=f,j=p,F=g,U=v,O=y,z=_)):S>=x?(N=c,B=p,V=v,k=_,c>=0?(A=h,P=l,C=f,j=u,F=g,U=d,O=y,z=m):(A=l,P=h,C=u,j=f,F=d,U=g,O=m,z=y)):(N=h,B=f,V=g,k=y,h>=0?(A=l,P=c,C=u,j=p,F=d,U=v,O=m,z=_):(A=c,P=l,C=p,j=u,F=v,U=d,O=_,z=m)),N===0)return null;let Y=A/N,re=P/N,he=C-Y*B,q=j-re*B,$=F-Y*V,oe=U-re*V,ae=O-Y*k,me=z-re*k,ue=ae*oe-me*$,Ae=he*me-q*ae,Le=$*q-oe*he;if(i){if(ue<0||Ae<0||Le<0)return null}else if((ue<0||Ae<0||Le<0)&&(ue>0||Ae>0||Le>0))return null;let Fe=ue+Ae+Le;if(Fe===0)return null;let ie=1/N*(ue*B+Ae*V+Le*k);return(Fe>0?ie<0:ie>0)?null:this.at(ie/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mn=class extends Si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new bn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},jf=new Ve,us=new qi,Ba=new wn,Xf=new R,Ua=new R,Oa=new R,za=new R,Hh=new R,Va=new R,Yf=new R,ka=new R,Ft=class extends pn{constructor(e=new ft,t=new mn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let i=0,r=n.length;i<r;i++){let o=n[i].name||String(i);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=i}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Va.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Hh.fromBufferAttribute(u,e),o?Va.addScaledVector(Hh,h):Va.addScaledVector(Hh.sub(t),h))}t.add(Va)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Ba.copy(n.boundingSphere),Ba.applyMatrix4(r),us.copy(e.ray).recast(e.near),Ba.containsPoint(us.origin)===!1&&(us.intersectSphere(Ba,Xf)===null||us.origin.distanceToSquared(Xf)>(e.far-e.near)**2))return;jf.copy(r).invert(),us.copy(e.ray).applyMatrix4(jf),n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,us)}}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,p=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let g=p[d],m=o[g.materialIndex];for(let _=Math.max(g.start,f.start),y=Math.min(a.count,Math.min(g.start+g.count,f.start+f.count));_<y;_+=3)i=Ga(this,m,e,n,c,h,u,a.getX(_),a.getX(_+1),a.getX(_+2)),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let d=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);d<v;d+=3)i=Ga(this,o,e,n,c,h,u,a.getX(d),a.getX(d+1),a.getX(d+2)),i&&(i.faceIndex=Math.floor(d/3),t.push(i));else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=p.length;d<v;d++){let g=p[d],m=o[g.materialIndex];for(let _=Math.max(g.start,f.start),y=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));_<y;_+=3)i=Ga(this,m,e,n,c,h,u,_,_+1,_+2),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=g.materialIndex,t.push(i))}else for(let d=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);d<v;d+=3)i=Ga(this,o,e,n,c,h,u,d,d+1,d+2),i&&(i.faceIndex=Math.floor(d/3),t.push(i))}};function Px(s,e,t,n,i,r,o,a){let l;if(l=e.side===1?n.intersectTriangle(o,r,i,!0,a):n.intersectTriangle(i,r,o,e.side===0,a),l===null)return null;ka.copy(a),ka.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(ka);return c<t.near||c>t.far?null:{distance:c,point:ka.clone(),object:s}}function Ga(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Ua),s.getVertexPosition(l,Oa),s.getVertexPosition(c,za);let h=Px(s,e,t,n,Ua,Oa,za,Yf);if(h){let u=new R;Xn.getBarycoord(Yf,Ua,Oa,za,u),i&&(h.uv=Xn.getInterpolatedAttribute(i,a,l,c,u,new le)),r&&(h.uv1=Xn.getInterpolatedAttribute(r,a,l,c,u,new le)),o&&(h.normal=Xn.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new R,materialIndex:0};Xn.getNormal(Ua,Oa,za,p.normal),h.face=p,h.barycoord=u}return h}var NA=new ct,DA=new ct,FA=new ct,BA=new ct,UA=new Ve,OA=new R,zA=new wn,VA=new Ve,kA=new qi;var go=class extends nn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=1003,h=1003,u,p){super(null,o,a,l,c,h,i,r,u,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},GA=new Ve,HA=new Ve;var vo=class extends Mn{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ys=new Ve,$f=new Ve,Ha=[],Zf=new on,Ix=new Ve,eo=new Ft,to=new wn,sr=class extends Ft{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new vo(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ix)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new on),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),Zf.copy(e.boundingBox).applyMatrix4(Ys),this.boundingBox.union(Zf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new wn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ys),to.copy(e.boundingSphere).applyMatrix4(Ys),this.boundingSphere.union(to)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,i=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=i[r+o]}raycast(e,t){let n=this.matrixWorld,i=this.count;if(eo.geometry=this.geometry,eo.material=this.material,eo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),to.copy(this.boundingSphere),to.applyMatrix4(n),e.ray.intersectsSphere(to)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ys),$f.multiplyMatrices(n,Ys),eo.matrixWorld=$f,eo.raycast(e,Ha);for(let o=0,a=Ha.length;o<a;o++){let l=Ha[o];l.instanceId=r,l.object=this,t.push(l)}Ha.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new vo(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new go(new Float32Array(i*this.count),i,this.count,1028,1015));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=i*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ds=new wn,Lx=new le(.5,.5),Wa=new R,ji=class{constructor(e=new rn,t=new rn,n=new rn,i=new rn,r=new rn,o=new rn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let i=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],p=r[6],f=r[7],d=r[8],v=r[9],g=r[10],m=r[11],_=r[12],y=r[13],M=r[14],S=r[15];if(i[0].setComponents(c-o,f-h,m-d,S-_).normalize(),i[1].setComponents(c+o,f+h,m+d,S+_).normalize(),i[2].setComponents(c+a,f+u,m+v,S+y).normalize(),i[3].setComponents(c-a,f-u,m-v,S-y).normalize(),n)i[4].setComponents(l,p,g,M).normalize(),i[5].setComponents(c-l,f-p,m-g,S-M).normalize();else if(i[4].setComponents(c-l,f-p,m-g,S-M).normalize(),t===2e3)i[5].setComponents(c+l,f+p,m+g,S+M).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);i[5].setComponents(l,p,g,M).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=Lx.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Wa.x=i.normal.x>0?e.max.x:e.min.x,Wa.y=i.normal.y>0?e.max.y:e.min.y,Wa.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jf=new Ve,_o=class s{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let i=0;i<t.length;i++){let r=t[i];Jf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[i]===void 0&&(n[i]=new ji),n[i].setFromProjectionMatrix(Jf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let i=0;i<e._count;i++)t[i]===void 0&&(t[i]=new ji),t[i].copy(n[i]);return this._count=e._count,this}clone(){return new s().copy(this)}};var Yh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,i){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=i}reset(){this.list.length=0,this.index=0}},WA=new Ve,qA=new We(1,1,1),jA=new ji,XA=new _o,YA=new on,$A=new wn,ZA=new R,JA=new R,KA=new R,QA=new R,eC=new Yh,tC=new Ft;var nC=new R,iC=new R,sC=new Ve,rC=new qi,oC=new wn,aC=new R,lC=new R;var cC=new R,hC=new R;var uC=new Ve,dC=new qi,pC=new wn,fC=new R;var yo=class extends nn{constructor(e=[],t=301,n,i,r,o,a,l,c,h){super(e,t,n,i,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ps=class extends nn{constructor(e,t,n,i,r,o,a,l,c){super(e,t,n,i,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Mi=class extends nn{constructor(e,t,n=1014,i,r,o,a=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},i,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},xo=class extends Mi{constructor(e,t=1014,n=301,i,r,o=1003,a=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,i,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},So=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Tn=class s extends ft{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],p=0,f=0;function d(v,g,m,_,y,M,S,x,A,P,N){let C=M/A,j=S/P,B=M/2,F=S/2,U=x/2,V=A+1,O=P+1,z=0,k=0,Y=new R;for(let re=0;re<O;re++){let he=re*j-F;for(let q=0;q<V;q++){let $=q*C-B;Y[v]=$*_,Y[g]=he*y,Y[m]=U,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[g]=0,Y[m]=x>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(q/A),u.push(1-re/P),z+=1}}for(let re=0;re<P;re++)for(let he=0;he<A;he++){let q=p+he+V*re,$=p+he+V*(re+1),oe=p+(he+1)+V*(re+1),ae=p+(he+1)+V*re;l.push(q,$,ae),l.push($,oe,ae),k+=6}a.addGroup(f,k,N),f+=k,p+=z}d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,i,o,2),d("x","z","y",1,-1,e,n,-t,i,o,3),d("x","y","z",1,-1,e,t,n,i,r,4),d("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},il=class s extends ft{constructor(e=1,t=1,n=4,i=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:i,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),i=Math.max(3,Math.floor(i)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,p=t,f=2*u+p,d=2*n+r,v=i+1,g=new R,m=new R;for(let _=0;_<=d;_++){let y=0,M=0,S=0,x=0;if(_<=n){let N=_/n,C=N*Math.PI/2;M=-h-e*Math.cos(C),S=e*Math.sin(C),x=-e*Math.cos(C),y=N*u}else if(_<=n+r){let N=(_-n)/r;M=N*t-h,S=e,x=0,y=u+N*p}else{let N=(_-n-r)/n,C=N*Math.PI/2;M=h+e*Math.sin(C),S=e*Math.cos(C),x=e*Math.sin(C),y=u+p+N*u}let A=Math.max(0,Math.min(1,y/f)),P=0;_===0?P=.5/i:_===d&&(P=-.5/i);for(let N=0;N<=i;N++){let C=N/i,j=C*Math.PI*2,B=Math.sin(j),F=Math.cos(j);m.x=-S*F,m.y=M,m.z=S*B,a.push(m.x,m.y,m.z),g.set(-S*F,x,S*B),g.normalize(),l.push(g.x,g.y,g.z),c.push(C+P,A)}if(_>0){let N=(_-1)*v;for(let C=0;C<i;C++){let j=N+C,B=N+C+1,F=_*v+C,U=_*v+C+1;o.push(j,B,F),o.push(B,U,F)}}}this.setIndex(o),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},rr=class s extends ft{constructor(e=1,t=32,n=0,i=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,h=new le;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,p=3;u<=t;u++,p+=3){let f=n+u/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[p]/e+1)/2,h.y=(o[p+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(a,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Jn=class s extends ft{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],p=[],f=[],d=0,v=[],g=n/2,m=0;function _(y){let M=d,S=new le,x=new R,A=0,P=y===!0?e:t,N=y===!0?1:-1;for(let j=1;j<=i;j++)u.push(0,g*N,0),p.push(0,N,0),f.push(.5,.5),d++;let C=d;for(let j=0;j<=i;j++){let B=j/i*l+a,F=Math.cos(B),U=Math.sin(B);x.x=P*U,x.y=g*N,x.z=P*F,u.push(x.x,x.y,x.z),p.push(0,N,0),S.x=.5*F+.5,S.y=.5*U*N+.5,f.push(S.x,S.y),d++}for(let j=0;j<i;j++){let B=M+j,F=C+j;y===!0?h.push(F,F+1,B):h.push(F+1,F,B),A+=3}c.addGroup(m,A,y===!0?1:2),m+=A}(function(){let y=new R,M=new R,S=0,x=(t-e)/n;for(let A=0;A<=r;A++){let P=[],N=A/r,C=N*(t-e)+e;for(let j=0;j<=i;j++){let B=j/i,F=B*l+a,U=Math.sin(F),V=Math.cos(F);M.x=C*U,M.y=-N*n+g,M.z=C*V,u.push(M.x,M.y,M.z),y.set(U,x,V).normalize(),p.push(y.x,y.y,y.z),f.push(B,1-N),P.push(d++)}v.push(P)}for(let A=0;A<i;A++)for(let P=0;P<r;P++){let N=v[P][A],C=v[P+1][A],j=v[P+1][A+1],B=v[P][A+1];(e>0||P!==0)&&(h.push(N,C,B),S+=3),(t>0||P!==r-1)&&(h.push(C,j,B),S+=3)}c.addGroup(m,S,0),m+=S})(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},sl=class s extends Jn{constructor(e=1,t=1,n=32,i=1,r=!1,o=0,a=2*Math.PI){super(0,e,t,n,i,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new s(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Xi=class s extends ft{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];function a(f,d,v,g){let m=g+1,_=[];for(let y=0;y<=m;y++){_[y]=[];let M=f.clone().lerp(v,y/m),S=d.clone().lerp(v,y/m),x=m-y;for(let A=0;A<=x;A++)_[y][A]=A===0&&y===m?M:M.clone().lerp(S,A/x)}for(let y=0;y<m;y++)for(let M=0;M<2*(m-y)-1;M++){let S=Math.floor(M/2);M%2==0?(l(_[y][S+1]),l(_[y+1][S]),l(_[y][S])):(l(_[y][S+1]),l(_[y+1][S+1]),l(_[y+1][S]))}}function l(f){r.push(f.x,f.y,f.z)}function c(f,d){let v=3*f;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function h(f,d,v,g){g<0&&f.x===1&&(o[d]=f.x-1),v.x===0&&v.z===0&&(o[d]=g/2/Math.PI+.5)}function u(f){return Math.atan2(f.z,-f.x)}function p(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let d=new R,v=new R,g=new R;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],v),c(t[m+2],g),a(d,v,g,f)})(i),(function(f){let d=new R;for(let v=0;v<r.length;v+=3)d.x=r[v+0],d.y=r[v+1],d.z=r[v+2],d.normalize().multiplyScalar(f),r[v+0]=d.x,r[v+1]=d.y,r[v+2]=d.z})(n),(function(){let f=new R;for(let d=0;d<r.length;d+=3){f.x=r[d+0],f.y=r[d+1],f.z=r[d+2];let v=u(f)/2/Math.PI+.5,g=p(f)/Math.PI+.5;o.push(v,1-g)}(function(){let d=new R,v=new R,g=new R,m=new R,_=new le,y=new le,M=new le;for(let S=0,x=0;S<r.length;S+=9,x+=6){d.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),g.set(r[S+6],r[S+7],r[S+8]),_.set(o[x+0],o[x+1]),y.set(o[x+2],o[x+3]),M.set(o[x+4],o[x+5]),m.copy(d).add(v).add(g).divideScalar(3);let A=u(m);h(_,x+0,d,A),h(y,x+2,v,A),h(M,x+4,g,A)}})(),(function(){for(let d=0;d<o.length;d+=6){let v=o[d+0],g=o[d+2],m=o[d+4],_=Math.max(v,g,m),y=Math.min(v,g,m);_>.9&&y<.1&&(v<.2&&(o[d+0]+=1),g<.2&&(o[d+2]+=1),m<.2&&(o[d+4]+=1))}})()})(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.detail)}},rl=class s extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-i,-n,0,-i,n,0,i,-n,0,i,n,-i,-n,0,-i,n,0,i,-n,0,i,n,0,-n,0,-i,n,0,-i,-n,0,i,n,0,i],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},qa=new R,ja=new R,Wh=new R,Xa=new Xn,ol=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(Zs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),p=new Map,f=[];for(let d=0;d<l;d+=3){o?(c[0]=o.getX(d),c[1]=o.getX(d+1),c[2]=o.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:g,c:m}=Xa;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Xa.getNormal(Wh),u[0]=`${Math.round(v.x*i)},${Math.round(v.y*i)},${Math.round(v.z*i)}`,u[1]=`${Math.round(g.x*i)},${Math.round(g.y*i)},${Math.round(g.z*i)}`,u[2]=`${Math.round(m.x*i)},${Math.round(m.y*i)},${Math.round(m.z*i)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,M=u[_],S=u[y],x=Xa[h[_]],A=Xa[h[y]],P=`${M}_${S}`,N=`${S}_${M}`,C=p.get(N);C?(Wh.dot(C.normal)<=r&&(f.push(x.x,x.y,x.z),f.push(A.x,A.y,A.z)),p.set(N,null)):p.has(P)||p.set(P,{index0:c[_],index1:c[y],normal:Wh.clone()})}}for(let d of p.values())if(d){let{index0:v,index1:g}=d;qa.fromBufferAttribute(a,v),ja.fromBufferAttribute(a,g),f.push(qa.x,qa.y,qa.z),f.push(ja.x,ja.y,ja.z)}this.setAttribute("position",new Ce(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},gn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ie("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),i=0,r=n.length,o;o=t||e*n[r-1];let a,l=0,c=r-1;for(;l<=c;)if(i=Math.floor(l+(c-l)/2),a=n[i]-o,a<0)l=i+1;else{if(!(a>0)){c=i;break}c=i-1}if(i=c,n[i]===o)return i/(r-1);let h=n[i];return(i+(o-h)/(n[i+1]-h))/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new le:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,i=[],r=[],o=[],a=new R,l=new Ve;for(let f=0;f<=e;f++){let d=f/e;i[f]=this.getTangentAt(d,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(i[0].x),u=Math.abs(i[0].y),p=Math.abs(i[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Ye(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,d))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Ye(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(i[d],f*d)),o[d].crossVectors(i[d],r[d])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},or=class extends gn{constructor(e=0,t=0,n=1,i=1,r=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new le){let n=t,i=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(r=o?0:i),this.aClockwise!==!0||o||(r===i?r=-i:r-=i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),p=l-this.aX,f=c-this.aY;l=p*h-f*u+this.aX,c=p*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},al=class extends or{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function dd(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let p=(o-r)/c-(a-r)/(c+h)+(a-o)/h,f=(a-o)/h-(l-o)/(h+u)+(l-a)/u;p*=h,f*=h,i(o,a,p,f)},calc:function(r){let o=r*r;return s+e*r+t*o+n*(o*r)}}}var Kf=new R,Qf=new R,qh=new dd,jh=new dd,Xh=new dd,ll=class extends gn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?a=i[(c-1)%r]:(Qf.subVectors(i[0],i[1]).add(i[0]),a=Qf);let u=i[c%r],p=i[(c+1)%r];if(this.closed||c+2<r?l=i[(c+2)%r]:(Kf.subVectors(i[r-1],i[r-2]).add(i[r-1]),l=Kf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,d=Math.pow(a.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(p),f),g=Math.pow(p.distanceToSquared(l),f);v<1e-4&&(v=1),d<1e-4&&(d=v),g<1e-4&&(g=v),qh.initNonuniformCatmullRom(a.x,u.x,p.x,l.x,d,v,g),jh.initNonuniformCatmullRom(a.y,u.y,p.y,l.y,d,v,g),Xh.initNonuniformCatmullRom(a.z,u.z,p.z,l.z,d,v,g)}else this.curveType==="catmullrom"&&(qh.initCatmullRom(a.x,u.x,p.x,l.x,this.tension),jh.initCatmullRom(a.y,u.y,p.y,l.y,this.tension),Xh.initCatmullRom(a.z,u.z,p.z,l.z,this.tension));return n.set(qh.calc(h),jh.calc(h),Xh.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function em(s,e,t,n,i){let r=.5*(n-e),o=.5*(i-t),a=s*s;return(2*t-2*n+r+o)*(s*a)+(-3*t+3*n-2*r-o)*a+r*s+t}function Nx(s,e){let t=1-s;return t*t*e}function Dx(s,e){return 2*(1-s)*s*e}function Fx(s,e){return s*s*e}function ro(s,e,t,n){return Nx(s,e)+Dx(s,t)+Fx(s,n)}function Bx(s,e){let t=1-s;return t*t*t*e}function Ux(s,e){let t=1-s;return 3*t*t*s*e}function Ox(s,e){return 3*(1-s)*s*s*e}function zx(s,e){return s*s*s*e}function oo(s,e,t,n,i){return Bx(s,e)+Ux(s,t)+Ox(s,n)+zx(s,i)}var Mo=class extends gn{constructor(e=new le,t=new le,n=new le,i=new le){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,r.x,o.x,a.x),oo(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},cl=class extends gn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(oo(e,i.x,r.x,o.x,a.x),oo(e,i.y,r.y,o.y,a.y),oo(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bo=class extends gn{constructor(e=new le,t=new le){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new le){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new le){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hl=class extends gn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wo=class extends gn{constructor(e=new le,t=new le,n=new le){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new le){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,i.x,r.x,o.x),ro(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},To=class extends gn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(ro(e,i.x,r.x,o.x),ro(e,i.y,r.y,o.y),ro(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eo=class extends gn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new le){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],h=i[o>i.length-2?i.length-1:o+1],u=i[o>i.length-3?i.length-1:o+2];return n.set(em(a,l.x,c.x,h.x,u.x),em(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new le().fromArray(i))}return this}},ul=Object.freeze({__proto__:null,ArcCurve:al,CatmullRomCurve3:ll,CubicBezierCurve:Mo,CubicBezierCurve3:cl,EllipseCurve:or,LineCurve:bo,LineCurve3:hl,QuadraticBezierCurve:wo,QuadraticBezierCurve3:To,SplineCurve:Eo}),dl=class extends gn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new ul[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new ul[i.type]().fromJSON(i))}return this.cacheLengths=null,this}},Ao=class extends dl{constructor(e){super(),this.type="Path",this.currentPoint=new le,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new bo(this.currentPoint.clone(),new le(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new wo(this.currentPoint.clone(),new le(e,t),new le(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new Mo(this.currentPoint.clone(),new le(e,t),new le(n,i),new le(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Eo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new or(e,t,n,i,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},fs=class extends Ao{constructor(e){super(e),this.uuid=Ei(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new Ao().fromJSON(i))}return this}};function Vx(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=og(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=qx(s,e,r,t)),s.length>80*t){a=s[0],l=s[1];let h=a,u=l;for(let p=t;p<i;p+=t){let f=s[p],d=s[p+1];f<a&&(a=f),d<l&&(l=d),f>h&&(h=f),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Co(r,o,t,a,l,c,0),o}function og(s,e,t,n,i){let r;if(i===n1(s,e,t,n)>0)for(let o=e;o<t;o+=n)r=tm(o/n|0,s[o],s[o+1],r);else for(let o=t-n;o>=e;o-=n)r=tm(o/n|0,s[o],s[o+1],r);return r&&ar(r,r.next)&&(Po(r),r=r.next),r}function ms(s,e){if(!s)return s;e||(e=s);let t,n=s;do if(t=!1,n.steiner||!ar(n,n.next)&&bt(n.prev,n,n.next)!==0)n=n.next;else{if(Po(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Co(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Zx(s,n,i,r);let a=s;for(;s.prev!==s.next;){let l=s.prev,c=s.next;if(r?Gx(s,n,i,r):kx(s))e.push(l.i,s.i,c.i),Po(s),s=c.next,a=c.next;else if((s=c)===a){o?o===1?Co(s=Hx(ms(s),e),e,t,n,i,r,2):o===2&&Wx(s,e,t,n,i,r):Co(ms(s),e,t,n,i,r,1);break}}}function kx(s){let e=s.prev,t=s,n=s.next;if(bt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(i,r,o),u=Math.min(a,l,c),p=Math.max(i,r,o),f=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=p&&d.y>=u&&d.y<=f&&no(i,a,r,l,o,c,d.x,d.y)&&bt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function Gx(s,e,t,n){let i=s.prev,r=s,o=s.next;if(bt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,h=i.y,u=r.y,p=o.y,f=Math.min(a,l,c),d=Math.min(h,u,p),v=Math.max(a,l,c),g=Math.max(h,u,p),m=$h(f,d,e,t,n),_=$h(v,g,e,t,n),y=s.prevZ,M=s.nextZ;for(;y&&y.z>=m&&M&&M.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=d&&y.y<=g&&y!==i&&y!==o&&no(a,h,l,u,c,p,y.x,y.y)&&bt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=d&&M.y<=g&&M!==i&&M!==o&&no(a,h,l,u,c,p,M.x,M.y)&&bt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=m;){if(y.x>=f&&y.x<=v&&y.y>=d&&y.y<=g&&y!==i&&y!==o&&no(a,h,l,u,c,p,y.x,y.y)&&bt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=d&&M.y<=g&&M!==i&&M!==o&&no(a,h,l,u,c,p,M.x,M.y)&&bt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Hx(s,e){let t=s;do{let n=t.prev,i=t.next.next;!ar(n,i)&&lg(n,t,t.next,i)&&Ro(n,i)&&Ro(i,n)&&(e.push(n.i,t.i,i.i),Po(t),Po(t.next),t=s=i),t=t.next}while(t!==s);return ms(t)}function Wx(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Qx(o,a)){let l=cg(o,a);return o=ms(o,o.next),l=ms(l,l.next),Co(o,e,t,n,i,r,0),void Co(l,e,t,n,i,r,0)}a=a.next}o=o.next}while(o!==s)}function qx(s,e,t,n){let i=[];for(let r=0,o=e.length;r<o;r++){let a=og(s,e[r]*n,r<o-1?e[r+1]*n:s.length,n,!1);a===a.next&&(a.steiner=!0),i.push(Kx(a))}i.sort(jx);for(let r=0;r<i.length;r++)t=Xx(i[r],t);return t}function jx(s,e){let t=s.x-e.x;return t===0&&(t=s.y-e.y,t===0)&&(t=(s.next.y-s.y)/(s.next.x-s.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Xx(s,e){let t=Yx(s,e);if(!t)return e;let n=cg(t,s);return ms(n,n.next),ms(t,t.next)}function Yx(s,e){let t=e,n=s.x,i=s.y,r,o=-1/0;if(ar(s,t))return t;do{if(ar(s,t.next))return t.next;if(i<=t.y&&i>=t.next.y&&t.next.y!==t.y){let u=t.x+(i-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>o&&(o=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&ag(i<c?n:o,i,l,c,i<c?o:n,i,t.x,t.y)){let u=Math.abs(i-t.y)/(n-t.x);Ro(t,s)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&$x(r,t)))&&(r=t,h=u)}t=t.next}while(t!==a);return r}function $x(s,e){return bt(s.prev,s,e.prev)<0&&bt(e.next,s,s.next)<0}function Zx(s,e,t,n){let i=s;do i.z===0&&(i.z=$h(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Jx(i)}function Jx(s){let e,t=1;do{let n,i=s;s=null;let r=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(n=i,i=i.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:s=n,n.prevZ=r,r=n;i=o}r.nextZ=null,t*=2}while(e>1);return s}function $h(s,e,t,n,i){return(s=1431655765&((s=858993459&((s=252645135&((s=16711935&((s=(s-t)*i|0)|s<<8))|s<<4))|s<<2))|s<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*i|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Kx(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function ag(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function no(s,e,t,n,i,r,o,a){return!(s===o&&e===a)&&ag(s,e,t,n,i,r,o,a)}function Qx(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!e1(s,e)&&(Ro(s,e)&&Ro(e,s)&&t1(s,e)&&(bt(s.prev,s,e.prev)||bt(s,e.prev,e))||ar(s,e)&&bt(s.prev,s,s.next)>0&&bt(e.prev,e,e.next)>0)}function bt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function ar(s,e){return s.x===e.x&&s.y===e.y}function lg(s,e,t,n){let i=$a(bt(s,e,t)),r=$a(bt(s,e,n)),o=$a(bt(t,n,s)),a=$a(bt(t,n,e));return i!==r&&o!==a||!(i!==0||!Ya(s,t,e))||!(r!==0||!Ya(s,n,e))||!(o!==0||!Ya(t,s,n))||!(a!==0||!Ya(t,e,n))}function Ya(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function $a(s){return s>0?1:s<0?-1:0}function e1(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&lg(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function Ro(s,e){return bt(s.prev,s,s.next)<0?bt(s,e,s.next)>=0&&bt(s,s.prev,e)>=0:bt(s,e,s.prev)<0||bt(s,s.next,e)<0}function t1(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function cg(s,e){let t=Zh(s.i,s.x,s.y),n=Zh(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function tm(s,e,t,n){let i=Zh(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Po(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Zh(s,e,t){return{i:s,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function n1(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Jh=class{static triangulate(e,t,n=2){return Vx(e,t,n)}},$n=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return .5*n}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];nm(e),im(n,e);let o=e.length;t.forEach(nm);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,im(n,t[l]);let a=Jh.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function nm(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function im(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var lr=class s extends ft{constructor(e=new fs([new le(.5,.5),new le(-.5,.5),new le(-.5,-.5),new le(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,p=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:i1,y,M,S,x,A,P=!1;if(m){y=m.getSpacedPoints(h),P=!0,p=!1;let ie=!!m.isCatmullRomCurve3&&m.closed;M=m.computeFrenetFrames(h,ie),S=new R,x=new R,A=new R}p||(g=0,f=0,d=0,v=0);let N=a.extractPoints(c),C=N.shape,j=N.holes;if(!$n.isClockWise(C)){C=C.reverse();for(let ie=0,ce=j.length;ie<ce;ie++){let L=j[ie];$n.isClockWise(L)&&(j[ie]=L.reverse())}}function B(ie){let ce=10000000000000001e-36,L=ie[0];for(let Q=1;Q<=ie.length;Q++){let T=Q%ie.length,b=ie[T],I=b.x-L.x,X=b.y-L.y,W=I*I+X*X,J=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(L.x),Math.abs(L.y));W<=ce*J*J?(ie.splice(T,1),Q--):L=b}}B(C),j.forEach(B);let F=j.length,U=C;for(let ie=0;ie<F;ie++){let ce=j[ie];C=C.concat(ce)}function V(ie,ce,L){return ce||De("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(ce,L)}let O=C.length;function z(ie,ce,L){let Q,T,b,I=ie.x-ce.x,X=ie.y-ce.y,W=L.x-ie.x,J=L.y-ie.y,ne=I*I+X*X,D=I*J-X*W;if(Math.abs(D)>Number.EPSILON){let te=Math.sqrt(ne),pe=Math.sqrt(W*W+J*J),_e=ce.x-X/te,se=ce.y+I/te,Ge=((L.x-J/pe-_e)*J-(L.y+W/pe-se)*W)/(I*J-X*W);Q=_e+I*Ge-ie.x,T=se+X*Ge-ie.y;let xe=Q*Q+T*T;if(xe<=2)return new le(Q,T);b=Math.sqrt(xe/2)}else{let te=!1;I>Number.EPSILON?W>Number.EPSILON&&(te=!0):I<-Number.EPSILON?W<-Number.EPSILON&&(te=!0):Math.sign(X)===Math.sign(J)&&(te=!0),te?(Q=-X,T=I,b=Math.sqrt(ne)):(Q=I,T=X,b=Math.sqrt(ne/2))}return new le(Q/b,T/b)}let k=[];for(let ie=0,ce=U.length,L=ce-1,Q=ie+1;ie<ce;ie++,L++,Q++)L===ce&&(L=0),Q===ce&&(Q=0),k[ie]=z(U[ie],U[L],U[Q]);let Y=[],re,he,q=k.concat();for(let ie=0,ce=F;ie<ce;ie++){let L=j[ie];re=[];for(let Q=0,T=L.length,b=T-1,I=Q+1;Q<T;Q++,b++,I++)b===T&&(b=0),I===T&&(I=0),re[Q]=z(L[Q],L[b],L[I]);Y.push(re),q=q.concat(re)}if(g===0)he=$n.triangulateShape(U,j);else{let ie=[],ce=[];for(let L=0;L<g;L++){let Q=L/g,T=f*Math.cos(Q*Math.PI/2),b=d*Math.sin(Q*Math.PI/2)+v;for(let I=0,X=U.length;I<X;I++){let W=V(U[I],k[I],b);me(W.x,W.y,-T),Q===0&&ie.push(W)}for(let I=0,X=F;I<X;I++){let W=j[I];re=Y[I];let J=[];for(let ne=0,D=W.length;ne<D;ne++){let te=V(W[ne],re[ne],b);me(te.x,te.y,-T),Q===0&&J.push(te)}Q===0&&ce.push(J)}}he=$n.triangulateShape(ie,ce)}let $=he.length,oe=d+v;for(let ie=0;ie<O;ie++){let ce=p?V(C[ie],q[ie],oe):C[ie];P?(x.copy(M.normals[0]).multiplyScalar(ce.x),S.copy(M.binormals[0]).multiplyScalar(ce.y),A.copy(y[0]).add(x).add(S),me(A.x,A.y,A.z)):me(ce.x,ce.y,0)}for(let ie=1;ie<=h;ie++)for(let ce=0;ce<O;ce++){let L=p?V(C[ce],q[ce],oe):C[ce];P?(x.copy(M.normals[ie]).multiplyScalar(L.x),S.copy(M.binormals[ie]).multiplyScalar(L.y),A.copy(y[ie]).add(x).add(S),me(A.x,A.y,A.z)):me(L.x,L.y,u/h*ie)}for(let ie=g-1;ie>=0;ie--){let ce=ie/g,L=f*Math.cos(ce*Math.PI/2),Q=d*Math.sin(ce*Math.PI/2)+v;for(let T=0,b=U.length;T<b;T++){let I=V(U[T],k[T],Q);me(I.x,I.y,u+L)}for(let T=0,b=j.length;T<b;T++){let I=j[T];re=Y[T];for(let X=0,W=I.length;X<W;X++){let J=V(I[X],re[X],Q);P?me(J.x,J.y+y[h-1].y,y[h-1].x+L):me(J.x,J.y,u+L)}}}function ae(ie,ce){let L=ie.length;for(;--L>=0;){let Q=L,T=L-1;T<0&&(T=ie.length-1);for(let b=0,I=h+2*g;b<I;b++){let X=O*b,W=O*(b+1);Ae(ce+Q+X,ce+T+X,ce+T+W,ce+Q+W)}}}function me(ie,ce,L){l.push(ie),l.push(ce),l.push(L)}function ue(ie,ce,L){Le(ie),Le(ce),Le(L);let Q=i.length/3,T=_.generateTopUV(n,i,Q-3,Q-2,Q-1);Fe(T[0]),Fe(T[1]),Fe(T[2])}function Ae(ie,ce,L,Q){Le(ie),Le(ce),Le(Q),Le(ce),Le(L),Le(Q);let T=i.length/3,b=_.generateSideWallUV(n,i,T-6,T-3,T-2,T-1);Fe(b[0]),Fe(b[1]),Fe(b[3]),Fe(b[1]),Fe(b[2]),Fe(b[3])}function Le(ie){i.push(l[3*ie+0]),i.push(l[3*ie+1]),i.push(l[3*ie+2])}function Fe(ie){r.push(ie.x),r.push(ie.y)}(function(){let ie=i.length/3;if(p){let ce=0,L=O*ce;for(let Q=0;Q<$;Q++){let T=he[Q];ue(T[2]+L,T[1]+L,T[0]+L)}ce=h+2*g,L=O*ce;for(let Q=0;Q<$;Q++){let T=he[Q];ue(T[0]+L,T[1]+L,T[2]+L)}}else{for(let ce=0;ce<$;ce++){let L=he[ce];ue(L[2],L[1],L[0])}for(let ce=0;ce<$;ce++){let L=he[ce];ue(L[0]+O*h,L[1]+O*h,L[2]+O*h)}}n.addGroup(ie,i.length/3-ie,0)})(),(function(){let ie=i.length/3,ce=0;ae(U,ce),ce+=U.length;for(let L=0,Q=j.length;L<Q;L++){let T=j[L];ae(T,ce),ce+=T.length}n.addGroup(ie,i.length/3-ie,1)})()}this.setAttribute("position",new Ce(i,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return s1(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new ul[i.type]().fromJSON(i)),new s(n,e.options)}},i1={generateTopUV:function(s,e,t,n,i){let r=e[3*t],o=e[3*t+1],a=e[3*n],l=e[3*n+1],c=e[3*i],h=e[3*i+1];return[new le(r,o),new le(a,l),new le(c,h)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],p=e[3*i],f=e[3*i+1],d=e[3*i+2],v=e[3*r],g=e[3*r+1],m=e[3*r+2];return Math.abs(a-h)<Math.abs(o-c)?[new le(o,1-l),new le(c,1-u),new le(p,1-d),new le(v,1-m)]:[new le(a,1-l),new le(h,1-u),new le(f,1-d),new le(g,1-m)]}};function s1(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pl=class s extends Xi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},fl=class s extends ft{constructor(e=[new le(0,-.5),new le(.5,0),new le(0,.5)],t=12,n=0,i=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Ye(i,0,2*Math.PI);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,p=new le,f=new R,d=new R,v=new R,g=0,m=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=1*m,f.y=-g,f.z=0*m,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[_+1].x-e[_].x,m=e[_+1].y-e[_].y,f.x=1*m,f.y=-g,f.z=0*m,d.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(d)}for(let _=0;_<=t;_++){let y=n+_*h*i,M=Math.sin(y),S=Math.cos(y);for(let x=0;x<=e.length-1;x++){u.x=e[x].x*M,u.y=e[x].y,u.z=e[x].x*S,o.push(u.x,u.y,u.z),p.x=_/t,p.y=x/(e.length-1),a.push(p.x,p.y);let A=l[3*x+0]*M,P=l[3*x+1],N=l[3*x+0]*S;c.push(A,P,N)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,S=M,x=M+e.length,A=M+e.length+1,P=M+1;r.push(S,x,P),r.push(A,P,x)}this.setIndex(r),this.setAttribute("position",new Ce(o,3)),this.setAttribute("uv",new Ce(a,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}},ml=class s extends Xi{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Kn=class s extends ft{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,h=l+1,u=e/a,p=t/l,f=[],d=[],v=[],g=[];for(let m=0;m<h;m++){let _=m*p-o;for(let y=0;y<c;y++){let M=y*u-r;d.push(M,-_,0),v.push(0,0,1),g.push(y/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<a;_++){let y=_+c*m,M=_+c*(m+1),S=_+1+c*(m+1),x=_+1+c*m;f.push(y,M,x),f.push(M,S,x)}this.setIndex(f),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},gl=class s extends ft{constructor(e=.5,t=1,n=32,i=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],u=e,p=(t-e)/(i=Math.max(1,i)),f=new R,d=new le;for(let v=0;v<=i;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),d.x=(f.x/t+1)/2,d.y=(f.y/t+1)/2,h.push(d.x,d.y)}u+=p}for(let v=0;v<i;v++){let g=v*(n+1);for(let m=0;m<n;m++){let _=m+g,y=_,M=_+n+1,S=_+n+2,x=_+1;a.push(y,M,x),a.push(M,S,x)}}this.setIndex(a),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},vl=class s extends ft{constructor(e=new fs([new le(0,.5),new le(-.5,-.5),new le(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let u=i.length/3,p=h.extractPoints(t),f=p.shape,d=p.holes;$n.isClockWise(f)===!1&&(f=f.reverse());for(let g=0,m=d.length;g<m;g++){let _=d[g];$n.isClockWise(_)===!0&&(d[g]=_.reverse())}let v=$n.triangulateShape(f,d);for(let g=0,m=d.length;g<m;g++){let _=d[g];f=f.concat(_)}for(let g=0,m=f.length;g<m;g++){let _=f[g];i.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let g=0,m=v.length;g<m;g++){let _=v[g],y=_[0]+u,M=_[1]+u,S=_[2]+u;n.push(y,M,S),l+=3}}this.setIndex(n),this.setAttribute("position",new Ce(i,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return r1(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function r1(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var cr=class s extends ft{constructor(e=1,t=32,n=16,i=0,r=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,p=new R,f=[],d=[],v=[],g=[];for(let m=0;m<=n;m++){let _=[],y=m/n,M=o+y*a,S=e*Math.cos(M),x=Math.sqrt(e*e-S*S),A=0;m===0&&o===0?A=.5/t:m===n&&l===Math.PI&&(A=-.5/t);for(let P=0;P<=t;P++){let N=P/t,C=i+N*r;u.x=-x*Math.cos(C),u.y=S,u.z=x*Math.sin(C),d.push(u.x,u.y,u.z),p.copy(u).normalize(),v.push(p.x,p.y,p.z),g.push(N+A,1-y),_.push(c++)}h.push(_)}for(let m=0;m<n;m++)for(let _=0;_<t;_++){let y=h[m][_+1],M=h[m][_],S=h[m+1][_],x=h[m+1][_+1];(m!==0||o>0)&&f.push(y,M,x),(m!==n-1||l<Math.PI)&&f.push(M,S,x)}this.setIndex(f),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},_l=class s extends Xi{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},hr=class s extends ft{constructor(e=1,t=.4,n=12,i=48,r=2*Math.PI,o=0,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),i=Math.floor(i);let l=[],c=[],h=[],u=[],p=new R,f=new R,d=new R;for(let v=0;v<=n;v++){let g=o+v/n*a;for(let m=0;m<=i;m++){let _=m/i*r;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),c.push(f.x,f.y,f.z),p.x=e*Math.cos(_),p.y=e*Math.sin(_),d.subVectors(f,p).normalize(),h.push(d.x,d.y,d.z),u.push(m/i),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=i;g++){let m=(i+1)*v+g-1,_=(i+1)*(v-1)+g-1,y=(i+1)*(v-1)+g,M=(i+1)*v+g;l.push(m,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},yl=class s extends ft{constructor(e=1,t=.4,n=64,i=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:i,p:r,q:o},n=Math.floor(n),i=Math.floor(i);let a=[],l=[],c=[],h=[],u=new R,p=new R,f=new R,d=new R,v=new R,g=new R,m=new R;for(let y=0;y<=n;++y){let M=y/n*r*Math.PI*2;_(M,r,o,e,f),_(M+.01,r,o,e,d),g.subVectors(d,f),m.addVectors(d,f),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let S=0;S<=i;++S){let x=S/i*Math.PI*2,A=-t*Math.cos(x),P=t*Math.sin(x);u.x=f.x+(A*m.x+P*v.x),u.y=f.y+(A*m.y+P*v.y),u.z=f.z+(A*m.z+P*v.z),l.push(u.x,u.y,u.z),p.subVectors(u,f).normalize(),c.push(p.x,p.y,p.z),h.push(y/n),h.push(S/i)}}for(let y=1;y<=n;y++)for(let M=1;M<=i;M++){let S=(i+1)*(y-1)+(M-1),x=(i+1)*y+(M-1),A=(i+1)*y+M,P=(i+1)*(y-1)+M;a.push(S,x,P),a.push(x,A,P)}function _(y,M,S,x,A){let P=Math.cos(y),N=Math.sin(y),C=S/M*y,j=Math.cos(C);A.x=x*(2+j)*.5*P,A.y=x*(2+j)*N*.5,A.z=x*Math.sin(C)*.5}this.setIndex(a),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},xl=class s extends ft{constructor(e=new To(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,i=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:i,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new le,h=new R,u=[],p=[],f=[],d=[];function v(g){h=e.getPointAt(g/t,h);let m=o.normals[g],_=o.binormals[g];for(let y=0;y<=i;y++){let M=y/i*Math.PI*2,S=Math.sin(M),x=-Math.cos(M);l.x=x*m.x+S*_.x,l.y=x*m.y+S*_.y,l.z=x*m.z+S*_.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}(function(){for(let g=0;g<t;g++)v(g);v(r===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=i;m++)c.x=g/t,c.y=m/i,f.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=i;m++){let _=(i+1)*(g-1)+(m-1),y=(i+1)*g+(m-1),M=(i+1)*g+m,S=(i+1)*(g-1)+m;d.push(_,y,S),d.push(y,M,S)}})()})(),this.setIndex(d),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(p,3)),this.setAttribute("uv",new Ce(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new s(new ul[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Sl=class extends ft{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new R,r=new R;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],p=u.start;for(let f=p,d=p+u.count;f<d;f+=3)for(let v=0;v<3;v++){let g=a.getX(f+v),m=a.getX(f+(v+1)%3);i.fromBufferAttribute(o,g),r.fromBufferAttribute(o,m),sm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;i.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),sm(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function sm(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)!==!0&&t.has(i)!==!0&&(t.add(n),t.add(i),!0)}var mC=Object.freeze({__proto__:null,BoxGeometry:Tn,CapsuleGeometry:il,CircleGeometry:rr,ConeGeometry:sl,CylinderGeometry:Jn,DodecahedronGeometry:rl,EdgesGeometry:ol,ExtrudeGeometry:lr,IcosahedronGeometry:pl,LatheGeometry:fl,OctahedronGeometry:ml,PlaneGeometry:Kn,PolyhedronGeometry:Xi,RingGeometry:gl,ShapeGeometry:vl,SphereGeometry:cr,TetrahedronGeometry:_l,TorusGeometry:hr,TorusKnotGeometry:yl,TubeGeometry:xl,WireframeGeometry:Sl});function Ss(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];if(rm(i))i.isRenderTargetTexture?(Ie("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone();else if(Array.isArray(i))if(rm(i[0])){let r=[];for(let o=0,a=i.length;o<a;o++)r[o]=i[o].clone();e[t][n]=r}else e[t][n]=i.slice();else e[t][n]=i}}return e}function Zt(s){let e={};for(let t=0;t<s.length;t++){let n=Ss(s[t]);for(let i in n)e[i]=n[i]}return e}function rm(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function o1(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function pd(s){let e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}var hg={clone:Ss,merge:Zt},a1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,l1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qn=class extends Si{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=a1,this.fragmentShader=l1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ss(e.uniforms),this.uniformsGroups=o1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let r=this.uniforms[i].value;r&&r.isTexture?t.uniforms[i]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[i]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[i]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[i]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[i]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[i]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[i]={type:"m4",value:r.toArray()}:t.uniforms[i]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let i=e.uniforms[n];switch(this.uniforms[n]={},i.type){case"t":this.uniforms[n].value=t[i.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(i.value);break;case"v2":this.uniforms[n].value=new le().fromArray(i.value);break;case"v3":this.uniforms[n].value=new R().fromArray(i.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(i.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(i.value);break;case"m4":this.uniforms[n].value=new Ve().fromArray(i.value);break;default:this.uniforms[n].value=i.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ml=class extends Qn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var bl=class extends Si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},wl=class extends Si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},bi=class extends Si{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new We(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function $s(s,e){return s&&s.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s):s}function Za(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var Yi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Tl=class extends Yi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,a=2*t-n;break;case 2402:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,l=2*n-t;break;case 2402:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,p=this._weightPrev,f=this._weightNext,d=(n-t)/(i-t),v=d*d,g=v*d,m=-p*g+2*p*v-p*d,_=(1+p)*g+(-1.5-2*p)*v+(-.5+p)*d+1,y=(-1-f)*g+(1.5+f)*v+.5*d,M=f*g-f*v;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+_*o[c+S]+y*o[l+S]+M*o[u+S];return r}},El=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(i-t),u=1-h;for(let p=0;p!==a;++p)r[p]=o[c+p]*u+o[l+p]*h;return r}},Al=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Cl=class extends Yi{interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(i-t),v=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*d;return r}let p=2*a,f=e-1;for(let d=0;d!==a;++d){let v=o[c+d],g=o[l+d],m=f*p+2*d,_=u[m],y=u[m+1],M=e*p+2*d,S=h[M],x=h[M+1],A=h1(n,t,_,S,i);r[d]=ug(A,v,y,x,g)}return r}};function ug(s,e,t,n,i){let r=1-s;return r*r*r*e+3*r*r*s*t+3*r*s*s*n+s*s*s*i}function c1(s,e,t,n,i){let r=1-s;return 3*r*r*(t-e)+6*r*s*(n-t)+3*s*s*(i-n)}function h1(s,e,t,n,i){let r=(s-e)/(i-e);for(let o=0;o<8;o++){let a=ug(r,e,t,n,i)-s;if(Math.abs(a)<1e-10)break;let l=c1(r,e,t,n,i);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var dn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i),Za(e.settings)&&(n.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Al(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new El(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Tl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Cl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Ie("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e;Za(this.settings)&&(om(this.settings.inTangents,e),om(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e;Za(this.settings)&&(am(this.settings.inTangents,e),am(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){De("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Jy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===2302,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,u=h-n,p=h+n;for(let f=0;f!==n;++f){let d=t[h+f];if(d!==t[u+f]||d!==t[p+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let p=0;p!==n;++p)t[u+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Za(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function om(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]+=e}function am(s,e){for(let t=0,n=s.length;t!==n;t+=2)s[t]*=e}dn.prototype.ValueTypeName="",dn.prototype.TimeBufferType=Float32Array,dn.prototype.ValueBufferType=Float32Array,dn.prototype.DefaultInterpolation=2301;var Hi=class extends dn{constructor(e,t,n){super(e,t,n)}};Hi.prototype.ValueTypeName="bool",Hi.prototype.ValueBufferType=Array,Hi.prototype.DefaultInterpolation=2300,Hi.prototype.InterpolantFactoryMethodLinear=void 0,Hi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Rl.prototype.ValueTypeName="color";var Pl=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Pl.prototype.ValueTypeName="number";var Il=class extends Yi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let h=c+a;c!==h;c+=4)Dt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Io=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}InterpolantFactoryMethodLinear(e){return new Il(this.times,this.values,this.getValueSize(),e)}};Io.prototype.ValueTypeName="quaternion",Io.prototype.InterpolantFactoryMethodSmooth=void 0;var Wi=class extends dn{constructor(e,t,n){super(e,t,n)}};Wi.prototype.ValueTypeName="string",Wi.prototype.ValueBufferType=Array,Wi.prototype.DefaultInterpolation=2300,Wi.prototype.InterpolantFactoryMethodLinear=void 0,Wi.prototype.InterpolantFactoryMethodSmooth=void 0;var Ll=class extends dn{constructor(e,t,n,i){super(e,t,n,i)}};Ll.prototype.ValueTypeName="vector";var Nl=class{constructor(e,t,n){let i=this,r,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,o===!1&&i.onStart!==void 0&&i.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,l),a===l&&(o=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,p=c.length;u<p;u+=2){let f=c[u],d=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},dg=new Nl,Dl=class{constructor(e){this.manager=e!==void 0?e:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Dl.DEFAULT_MATERIAL_NAME="__DEFAULT";var gC=new Ve,vC=new R,_C=new R;var Ja=new R,Ka=new Dt,jn=new R,ur=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ja,Ka,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Ja,Ka,jn),jn.x===1&&jn.y===1&&jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ja,Ka,jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Gi=new R,lm=new le,cm=new le,tn=class extends ur{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Qs*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Zs*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Qs*Math.atan(Math.tan(.5*Zs*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,lm,cm),t.subVectors(cm,lm)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Zs*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Fl=class extends ur{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var yC=new Ve,xC=new Ve,SC=new Ve;var dr=class extends pn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new tn(-90,1,e,t);i.layers=this.layers,this.add(i);let r=new tn(-90,1,e,t);r.layers=this.layers,this.add(r);let o=new tn(-90,1,e,t);o.layers=this.layers,this.add(o);let a=new tn(-90,1,e,t);a.layers=this.layers,this.add(a);let l=new tn(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new tn(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,i),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,p,f),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Bl=class extends tn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var MC=new R,bC=new Dt,wC=new R,TC=new R,EC=new R;var AC=new R,CC=new Dt,RC=new R,PC=new R;var u1=new RegExp("[\\[\\]\\.:\\/]","g"),fd="[^\\[\\]\\.:\\/]",d1="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",p1=/((?:WC+[\/:])*)/.source.replace("WC",fd),f1=/(WCOD+)?/.source.replace("WCOD",d1),m1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",fd),g1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",fd),v1=new RegExp("^"+p1+f1+m1+g1+"$"),_1=["material","materials","bones","map"],Kh=class{constructor(e,t,n){let i=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(u1,"")}static parseTrackName(e){let t=v1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);_1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Ie("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void De("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void De("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void De("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[i];if(o===void 0)return void De("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+i+" but it wasn't found.",e);let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry)return void De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=Kh,pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var IC=new Float32Array(1);var hm=new Ve,Lo=class{constructor(e,t,n=0,i=1/0){this.ray=new qi(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new tr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hm),this}intersectObject(e,t=!0,n=[]){return Qh(e,this,n,t),n.sort(um),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Qh(e[i],this,n,t);return n.sort(um),n}};function um(s,e){return s.distance-e.distance}function Qh(s,e,t,n){let i=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(i=!1),i===!0&&n===!0){let r=s.children;for(let o=0,a=r.length;o<a;o++)Qh(r[o],e,t,!0)}}var xd=class xd{constructor(e,t,n,i){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,i)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,i){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=i,this}};xd.prototype.isMatrix2=!0;var eu=xd,LC=new le;var NC=new R,DC=new R,FC=new R,BC=new R,UC=new R,OC=new R,zC=new R;var VC=new R;var kC=new R,GC=new Ve,HC=new Ve;var WC=new R,qC=new We,jC=new We;var XC=new R,YC=new R,$C=new R;var ZC=new R,JC=new ur;var KC=new on;var QC=new R;function md(s,e,t,n){let i=y1(n);switch(t){case 1021:return s*e;case 1028:case 1029:return s*e/i.components*i.byteLength;case 1030:case 1031:return s*e*2/i.components*i.byteLength;case 1022:return s*e*3/i.components*i.byteLength;case 1023:case 1033:return s*e*4/i.components*i.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(s,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(s,8)*Math.max(e,8)/2;case 37809:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(s/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(s/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function y1(s){switch(s){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Ie("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Ng(){let s=null,e=!1,t=null,n=null;function i(r,o){n=s.requestAnimationFrame(i),t(r,o)}return{start:function(){e!==!0&&t!==null&&s!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function S1(s){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(s.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let i=e.get(t);if(i===void 0)e.set(t,(function(r,o){let a=r.array,l=r.usage,c=a.byteLength,h=s.createBuffer(),u;if(s.bindBuffer(o,h),s.bufferData(o,a,l),r.onUploadCallback(),a instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)u=s.HALF_FLOAT;else if(a instanceof Uint16Array)u=r.isFloat16BufferAttribute?s.HALF_FLOAT:s.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=s.SHORT;else if(a instanceof Uint32Array)u=s.UNSIGNED_INT;else if(a instanceof Int32Array)u=s.INT;else if(a instanceof Int8Array)u=s.BYTE;else if(a instanceof Uint8Array)u=s.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=s.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,n));else if(i.version<t.version){if(i.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,o,a){let l=o.array,c=o.updateRanges;if(s.bindBuffer(a,r),c.length===0)s.bufferSubData(a,0,l);else{c.sort((u,p)=>u.start-p.start);let h=0;for(let u=1;u<c.length;u++){let p=c[h],f=c[u];f.start<=p.start+p.count+1?p.count=Math.max(p.count,f.start+f.count-p.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,p=c.length;u<p;u++){let f=c[u];s.bufferSubData(a,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}o.clearUpdateRanges()}o.onUploadCallback()})(i.buffer,t,n),i.version=t.version}}}}var M1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,b1=`#ifdef USE_ALPHAHASH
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
#endif`,w1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,T1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,E1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,A1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,C1=`#ifdef USE_AOMAP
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
#endif`,R1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,P1=`#ifdef USE_BATCHING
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
#endif`,I1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,L1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,N1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,D1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,F1=`#ifdef USE_IRIDESCENCE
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
#endif`,B1=`#ifdef USE_BUMPMAP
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
#endif`,U1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,O1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,z1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,V1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,k1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,G1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,H1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,W1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,q1=`#define PI 3.141592653589793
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
} // validated`,j1=`vec3 transformedNormal = objectNormal;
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
#endif`,X1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Y1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Z1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,J1="gl_FragColor = linearToOutputTexel( gl_FragColor );",K1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Q1=`#ifdef USE_ENVMAP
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
#endif`,eS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tS=`#ifdef USE_ENVMAP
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
#endif`,nS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iS=`#ifdef USE_ENVMAP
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
#endif`,sS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,oS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,aS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lS=`#ifdef USE_GRADIENTMAP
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
}`,cS=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pS=`#ifdef USE_ENVMAP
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
#endif`,fS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_S=`PhysicalMaterial material;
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
#endif`,yS=`uniform sampler2D dfgLUT;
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
}`,xS=`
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
#endif`,SS=`#if defined( RE_IndirectDiffuse )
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
#endif`,MS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ES=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AS=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,CS=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RS=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PS=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,IS=`#if defined( USE_POINTS_UV )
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
#endif`,LS=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NS=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FS=`#if defined( USE_MORPHCOLORS )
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
#endif`,BS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,US=`#ifdef USE_MORPHTARGETS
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
#endif`,OS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,VS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,WS=`#ifdef USE_NORMALMAP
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
#endif`,qS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,XS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$S=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KS=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,iM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,oM=`float getShadowMask() {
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
}`,aM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lM=`#ifdef USE_SKINNING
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
#endif`,cM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hM=`#ifdef USE_SKINNING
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
#endif`,uM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,dM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mM=`#ifdef USE_TRANSMISSION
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
#endif`,gM=`#ifdef USE_TRANSMISSION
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
#endif`,vM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_M=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,SM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,MM=`uniform sampler2D t2D;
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
}`,bM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wM=`uniform float backgroundBlurriness;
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
}`,TM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,EM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,AM=`#include <common>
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
}`,CM=`#if DEPTH_PACKING == 3200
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
}`,RM=`#define DISTANCE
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
}`,PM=`#define DISTANCE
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
}`,IM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,LM=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NM=`uniform float scale;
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
}`,DM=`uniform vec3 diffuse;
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
}`,FM=`#include <common>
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
}`,BM=`uniform vec3 diffuse;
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
}`,UM=`#define LAMBERT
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
}`,OM=`#define LAMBERT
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
}`,zM=`#define MATCAP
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
}`,VM=`#define MATCAP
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
}`,kM=`#define NORMAL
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
}`,GM=`#define NORMAL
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
}`,HM=`#define PHONG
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
}`,WM=`#define PHONG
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
}`,qM=`#define STANDARD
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
}`,jM=`#define STANDARD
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
}`,XM=`#define TOON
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
}`,YM=`#define TOON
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
}`,$M=`uniform float size;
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
}`,ZM=`uniform vec3 diffuse;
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
}`,JM=`#include <common>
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
}`,KM=`uniform vec3 color;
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
}`,QM=`uniform float rotation;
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
}`,eb=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:M1,alphahash_pars_fragment:b1,alphamap_fragment:w1,alphamap_pars_fragment:T1,alphatest_fragment:E1,alphatest_pars_fragment:A1,aomap_fragment:C1,aomap_pars_fragment:R1,batching_pars_vertex:P1,batching_vertex:I1,begin_vertex:L1,beginnormal_vertex:N1,bsdfs:D1,iridescence_fragment:F1,bumpmap_pars_fragment:B1,clipping_planes_fragment:U1,clipping_planes_pars_fragment:O1,clipping_planes_pars_vertex:z1,clipping_planes_vertex:V1,color_fragment:k1,color_pars_fragment:G1,color_pars_vertex:H1,color_vertex:W1,common:q1,defaultnormal_vertex:j1,displacementmap_pars_vertex:X1,displacementmap_vertex:Y1,emissivemap_fragment:$1,emissivemap_pars_fragment:Z1,colorspace_fragment:J1,colorspace_pars_fragment:K1,envmap_fragment:Q1,envmap_common_pars_fragment:eS,envmap_pars_fragment:tS,envmap_pars_vertex:nS,envmap_physical_pars_fragment:pS,envmap_vertex:iS,fog_vertex:sS,fog_pars_vertex:rS,fog_fragment:oS,fog_pars_fragment:aS,gradientmap_pars_fragment:lS,lightmap_pars_fragment:cS,lights_lambert_fragment:hS,lights_lambert_pars_fragment:uS,lights_pars_begin:dS,lights_toon_fragment:fS,lights_toon_pars_fragment:mS,lights_phong_fragment:gS,lights_phong_pars_fragment:vS,lights_physical_fragment:_S,lights_physical_pars_fragment:yS,lights_fragment_begin:xS,lights_fragment_maps:SS,lights_fragment_end:MS,lightprobes_pars_fragment:bS,logdepthbuf_fragment:wS,logdepthbuf_pars_fragment:TS,logdepthbuf_pars_vertex:ES,logdepthbuf_vertex:AS,map_fragment:CS,map_pars_fragment:RS,map_particle_fragment:PS,map_particle_pars_fragment:IS,metalnessmap_fragment:LS,metalnessmap_pars_fragment:NS,morphinstance_vertex:DS,morphcolor_vertex:FS,morphnormal_vertex:BS,morphtarget_pars_vertex:US,morphtarget_vertex:OS,normal_fragment_begin:zS,normal_fragment_maps:VS,normal_pars_fragment:kS,normal_pars_vertex:GS,normal_vertex:HS,normalmap_pars_fragment:WS,clearcoat_normal_fragment_begin:qS,clearcoat_normal_fragment_maps:jS,clearcoat_pars_fragment:XS,iridescence_pars_fragment:YS,opaque_fragment:$S,packing:ZS,premultiplied_alpha_fragment:JS,project_vertex:KS,dithering_fragment:QS,dithering_pars_fragment:eM,roughnessmap_fragment:tM,roughnessmap_pars_fragment:nM,shadowmap_pars_fragment:iM,shadowmap_pars_vertex:sM,shadowmap_vertex:rM,shadowmask_pars_fragment:oM,skinbase_vertex:aM,skinning_pars_vertex:lM,skinning_vertex:cM,skinnormal_vertex:hM,specularmap_fragment:uM,specularmap_pars_fragment:dM,tonemapping_fragment:pM,tonemapping_pars_fragment:fM,transmission_fragment:mM,transmission_pars_fragment:gM,uv_pars_fragment:vM,uv_pars_vertex:_M,uv_vertex:yM,worldpos_vertex:xM,background_vert:SM,background_frag:MM,backgroundCube_vert:bM,backgroundCube_frag:wM,cube_vert:TM,cube_frag:EM,depth_vert:AM,depth_frag:CM,distance_vert:RM,distance_frag:PM,equirect_vert:IM,equirect_frag:LM,linedashed_vert:NM,linedashed_frag:DM,meshbasic_vert:FM,meshbasic_frag:BM,meshlambert_vert:UM,meshlambert_frag:OM,meshmatcap_vert:zM,meshmatcap_frag:VM,meshnormal_vert:kM,meshnormal_frag:GM,meshphong_vert:HM,meshphong_frag:WM,meshphysical_vert:qM,meshphysical_frag:jM,meshtoon_vert:XM,meshtoon_frag:YM,points_vert:$M,points_frag:ZM,shadow_vert:JM,shadow_frag:KM,sprite_vert:QM,sprite_frag:eb},fe={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},si={basic:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Zt([fe.common,fe.specularmap,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,fe.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Zt([fe.common,fe.envmap,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.roughnessmap,fe.metalnessmap,fe.fog,fe.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Zt([fe.common,fe.aomap,fe.lightmap,fe.emissivemap,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.gradientmap,fe.fog,fe.lights,{emissive:{value:new We(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,fe.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Zt([fe.points,fe.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Zt([fe.common,fe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Zt([fe.common,fe.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Zt([fe.common,fe.bumpmap,fe.normalmap,fe.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Zt([fe.sprite,fe.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Zt([fe.common,fe.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Zt([fe.lights,fe.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};si.physical={uniforms:Zt([si.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var Kl={r:0,b:0,g:0},tb=new Ve,Dg=new Oe;function nb(s,e,t,n,i,r){let o=new We(0),a,l,c=i===!0?0:1,h=null,u=0,p=null;function f(v){let g=v.isScene===!0?v.background:null;if(g&&g.isTexture){let m=v.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(v,g){v.getRGB(Kl,pd(s)),t.buffers.color.setClear(Kl.r,Kl.g,Kl.b,g,r)}return{getClearColor:function(){return o},setClearColor:function(v,g=1){o.set(v),c=g,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(o,c)},render:function(v){let g=!1,m=f(v);m===null?d(o,c):m&&m.isColor&&(d(m,1),g=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(s.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))},addToRenderList:function(v,g){let m=f(g);m&&m.isCubeTexture?(l===void 0&&(l=new Ft(new Tn(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ss(si.backgroundCube.uniforms),vertexShader:si.backgroundCube.vertexShader,fragmentShader:si.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tb.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Dg),l.material.toneMapped=Qe.getTransfer(m.colorSpace)!==ht,h===m&&u===m.version&&p===s.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,p=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new Ft(new Kn(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ss(si.background.uniforms),vertexShader:si.background.vertexShader,fragmentShader:si.background.fragmentShader,side:fr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=m,a.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,a.material.toneMapped=Qe.getTransfer(m.colorSpace)!==ht,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&p===s.toneMapping||(a.material.needsUpdate=!0,h=m,u=m.version,p=s.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}}}function ib(s,e){let t=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=c(null),r=i,o=!1;function a(m){return s.bindVertexArray(m)}function l(m){return s.deleteVertexArray(m)}function c(m){let _=[],y=[],M=[];for(let S=0;S<t;S++)_[S]=0,y[S]=0,M[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:M,object:m,attributes:{},index:null}}function h(){let m=r.newAttributes;for(let _=0,y=m.length;_<y;_++)m[_]=0}function u(m){p(m,0)}function p(m,_){let y=r.newAttributes,M=r.enabledAttributes,S=r.attributeDivisors;y[m]=1,M[m]===0&&(s.enableVertexAttribArray(m),M[m]=1),S[m]!==_&&(s.vertexAttribDivisor(m,_),S[m]=_)}function f(){let m=r.newAttributes,_=r.enabledAttributes;for(let y=0,M=_.length;y<M;y++)_[y]!==m[y]&&(s.disableVertexAttribArray(y),_[y]=0)}function d(m,_,y,M,S,x,A){A===!0?s.vertexAttribIPointer(m,_,y,S,x):s.vertexAttribPointer(m,_,y,M,S,x)}function v(){g(),o=!0,r!==i&&(r=i,a(r.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(m,_,y,M,S){let x=!1,A=(function(P,N,C,j){let B=j.wireframe===!0,F=n[N.id];F===void 0&&(F={},n[N.id]=F);let U=P.isInstancedMesh===!0?P.id:0,V=F[U];V===void 0&&(V={},F[U]=V);let O=V[C.id];O===void 0&&(O={},V[C.id]=O);let z=O[B];return z===void 0&&(z=c(s.createVertexArray()),O[B]=z),z})(m,M,y,_);r!==A&&(r=A,a(r.object)),x=(function(P,N,C,j){let B=r.attributes,F=N.attributes,U=0,V=C.getAttributes();for(let O in V)if(V[O].location>=0){let z=B[O],k=F[O];if(k===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),z===void 0||z.attribute!==k||k&&z.data!==k.data)return!0;U++}return r.attributesNum!==U||r.index!==j})(m,M,y,S),x&&(function(P,N,C,j){let B={},F=N.attributes,U=0,V=C.getAttributes();for(let O in V)if(V[O].location>=0){let z=F[O];z===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(z=P.instanceColor));let k={};k.attribute=z,z&&z.data&&(k.data=z.data),B[O]=k,U++}r.attributes=B,r.attributesNum=U,r.index=j})(m,M,y,S),S!==null&&e.update(S,s.ELEMENT_ARRAY_BUFFER),(x||o)&&(o=!1,(function(P,N,C,j){h();let B=j.attributes,F=C.getAttributes(),U=N.defaultAttributeValues;for(let V in F){let O=F[V];if(O.location>=0){let z=B[V];if(z===void 0&&(V==="instanceMatrix"&&P.instanceMatrix&&(z=P.instanceMatrix),V==="instanceColor"&&P.instanceColor&&(z=P.instanceColor)),z!==void 0){let k=z.normalized,Y=z.itemSize,re=e.get(z);if(re===void 0)continue;let he=re.buffer,q=re.type,$=re.bytesPerElement,oe=q===s.INT||q===s.UNSIGNED_INT||z.gpuType===yu;if(z.isInterleavedBufferAttribute){let ae=z.data,me=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,ue=z.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let Ae=0;Ae<O.locationSize;Ae++)p(O.location+Ae,ae.meshPerAttribute);P.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let Ae=0;Ae<O.locationSize;Ae++)u(O.location+Ae);s.bindBuffer(s.ARRAY_BUFFER,he);for(let Ae=0;Ae<O.locationSize;Ae++)d(O.location+Ae,Y/O.locationSize,q,k,me*$,(ue+Y/O.locationSize*Ae)*$,oe)}else{if(z.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)p(O.location+ae,z.meshPerAttribute);P.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let ae=0;ae<O.locationSize;ae++)u(O.location+ae);s.bindBuffer(s.ARRAY_BUFFER,he);for(let ae=0;ae<O.locationSize;ae++)d(O.location+ae,Y/O.locationSize,q,k,Y*$,Y/O.locationSize*ae*$,oe)}}else if(U!==void 0){let k=U[V];if(k!==void 0)switch(k.length){case 2:s.vertexAttrib2fv(O.location,k);break;case 3:s.vertexAttrib3fv(O.location,k);break;case 4:s.vertexAttrib4fv(O.location,k);break;default:s.vertexAttrib1fv(O.location,k)}}}}f()})(m,_,y,M),S!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let m in n){let _=n[m];for(let y in _){let M=_[y];for(let S in M){let x=M[S];for(let A in x)l(x[A].object),delete x[A];delete M[S]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let _=n[m.id];for(let y in _){let M=_[y];for(let S in M){let x=M[S];for(let A in x)l(x[A].object),delete x[A];delete M[S]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let _ in n){let y=n[_],M=m.isInstancedMesh===!0?m.id:0,S=y[M];if(S!==void 0){for(let x in S){let A=S[x];for(let P in A)l(A[P].object),delete A[P];delete S[x]}delete y[M],Object.keys(y).length===0&&delete n[_]}}},releaseStatesOfProgram:function(m){for(let _ in n){let y=n[_];for(let M in y){let S=y[M];if(S[m.id]===void 0)continue;let x=S[m.id];for(let A in x)l(x[A].object),delete x[A];delete S[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function sb(s,e,t){let n;this.setMode=function(i){n=i},this.render=function(i,r){s.drawArrays(n,i,r),t.update(r,n,1)},this.renderInstances=function(i,r,o){o!==0&&(s.drawArraysInstanced(n,i,r,o),t.update(r,n,o))},this.renderMultiDraw=function(i,r,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,i,0,r,0,o);let a=0;for(let l=0;l<o;l++)a+=r[l];t.update(a,n,1)}}function rb(s,e,t,n){let i;function r(h){if(h==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=r(o);a!==o&&(Ie("WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Ie("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Ie("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");i=s.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:r,textureFormatReadable:function(h){return h===Ti||n.convert(h)===s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Bn&&h!==wi&&!u&&n.convert(h)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:s.getParameter(s.MAX_TEXTURE_SIZE),maxCubemapSize:s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:s.getParameter(s.MAX_VERTEX_ATTRIBS),maxVertexUniforms:s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:s.getParameter(s.MAX_VARYING_VECTORS),maxFragmentUniforms:s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:s.getParameter(s.MAX_SAMPLES),samples:s.getParameter(s.SAMPLES)}}function ob(s){let e=this,t=null,n=0,i=!1,r=!1,o=new rn,a=new Oe,l={value:null,needsUpdate:!1};function c(h,u,p,f){let d=h!==null?h.length:0,v=null;if(d!==0){if(v=l.value,f!==!0||v===null){let g=p+4*d,m=u.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<g)&&(v=new Float32Array(g));for(let _=0,y=p;_!==d;++_,y+=4)o.copy(h[_]).applyMatrix4(m,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let p=h.length!==0||u||n!==0||i;return i=u,n=h.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,p){let f=h.clippingPlanes,d=h.clipIntersection,v=h.clipShadows,g=s.get(h);if(!i||f===null||f.length===0||r&&!v)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=r?0:n,_=4*m,y=g.clippingState||null;l.value=y,y=c(f,u,_,p);for(let M=0;M!==_;++M)y[M]=t[M];g.clippingState=y,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}Dg.set(-1,0,0,0,1,0,0,0,1);var Vo=class extends fn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new yo(i),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Tn(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ss(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:gs});r.uniforms.tEquirect.value=t;let o=new Ft(i,r),a=t.minFilter;return t.minFilter===Zi&&(t.minFilter=En),new dr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,i=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}};var ab=new R,lb=new We,ec=class s{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new dr(1,10,null),this._boxMesh=new Ft(new Tn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,i=100,r={}){let{size:o=256,position:a=ab}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,p=l.autoClearColor,f=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(lb));let g=new dr(n,i,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=p,l.autoClearDepth=f,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,cd(e))}_fromTexture(e,t){e.mapping===Fo||e.mapping===gr?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pg(e,!1,!1),n=Math.log2(e)-3;for(let i=0;i<=n;i++)t.texture.mipmaps.push({width:e>>i,height:e>>i});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let i=this._boxMesh,r=this._cubeCamera;i.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,i),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Fo||e.mapping===gr?(this._cubemapMaterial===null&&(this._cubemapMaterial=mg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=fg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cb(),this._integrationMaterial=hb());let t=this._cubeSize,n=e.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/16);for(let o=0;o<=n;o++){let a=s.lodToRoughness(o,n);if(o>n-3)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(a,4)))+.5:0;i.roughness.value=a,i.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ub());let n=this._blurMaterial,i=n.uniforms,r=this._sourceTarget;i.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,i.envMap.value=r.texture,this._renderCube(e,0,n),i.envMap.value=e.texture,this._renderCube(r,0,n)}};function pg(s,e,t){return new Vo(s,{minFilter:Zi,generateMipmaps:e,type:ni,colorSpace:$l,depthBuffer:t})}function ko(s,e,t){return new Qn({name:s,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:$t,blending:gs,depthTest:!1,depthWrite:!1})}function cb(){return ko("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function hb(){return ko("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function ub(){return ko("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function fg(){return ko("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mg(){return ko("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function db(s){let e=new WeakMap,t=new WeakMap,n=null;function i(a,l){return l===zl?a.mapping=Fo:l===Vl&&(a.mapping=gr),a}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(a,l=!1){return a==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===zl||h===Vl,p=h===Fo||h===gr;if(u||p){let f=t.get(c),d=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new ec(s)),f=u?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),f.texture;if(f!==void 0)return f.texture;{let v=c.image;return u&&v&&v.height>0||p&&v&&(function(g){let m=0,_=6;for(let y=0;y<_;y++)g[y]!==void 0&&m++;return m===_})(v)?(n===null&&(n=new ec(s)),f=u?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),c.addEventListener("dispose",o),f.texture):null}}}return c})(a):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===zl||h===Vl){if(e.has(c))return i(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let p=new Vo(u.height);return p.fromEquirectangularTexture(s,c),e.set(c,p),c.addEventListener("dispose",r),i(p.texture,c.mapping)}return null}}}return c})(a)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function pb(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i=s.getExtension(n);return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let i=t(n);return i===null&&io("WebGLRenderer: "+n+" extension not supported."),i}}}function fb(s,e,t,n){let i={},r=new WeakMap,o=new FinalizationRegistry(h=>delete i[h]);function a(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let p in h.attributes)e.remove(h.attributes[p]);h.removeEventListener("dispose",a),delete i[h.id],o.unregister(h);let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,p=h.attributes.position,f=0;if(p===void 0)return;let d=u!==null?u.array.length:p.array.length/3-1,v=new(p.count>=65535?po:uo)(6*Math.ceil(d/3),1),g=v.array;if(u!==null){let _=u.array;f=u.version;for(let y=0,M=0;y<d;y+=3){let S=_[y+0],x=_[y+1],A=_[y+2];g[M++]=S,g[M++]=x,g[M++]=x,g[M++]=A,g[M++]=A,g[M++]=S}}else{f=p.version;for(let _=0,y=0;_<d;_+=3){let M=_+0,S=_+1,x=_+2;g[y++]=M,g[y++]=S,g[y++]=S,g[y++]=x,g[y++]=x,g[y++]=M}}v.version=f;let m=r.get(h);m&&e.remove(m),r.set(h,v)}return{get:function(h,u){return i[u.id]!==void 0||(u.addEventListener("dispose",a),i[u.id]=new WeakRef(u),o.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let p in u)e.update(u[p],s.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=r.get(h);if(u){let p=h.index;p!==null&&u.version<p.version&&c(h)}else c(h);return r.get(h)},dispose:function(){for(let h in i){let u=i[h].deref();u!==void 0&&l(u)}}}}function mb(s,e,t){let n,i,r;this.setMode=function(o){n=o},this.setIndex=function(o){i=o.type,r=o.bytesPerElement},this.render=function(o,a){s.drawElements(n,a,i,o*r),t.update(a,n,1)},this.renderInstances=function(o,a,l){l!==0&&(s.drawElementsInstanced(n,a,i,o*r,l),t.update(a,n,l))},this.renderMultiDraw=function(o,a,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,i,o,0,l);let c=0;for(let h=0;h<l;h++)c+=a[h];t.update(c,n,1)}}function gb(s){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,i){switch(e.calls++,n){case s.TRIANGLES:e.triangles+=i*(t/3);break;case s.LINES:e.lines+=i*(t/2);break;case s.LINE_STRIP:e.lines+=i*(t-1);break;case s.LINE_LOOP:e.lines+=i*t;break;case s.POINTS:e.points+=i*t;break;default:De("WebGLInfo: Unknown draw mode:",n)}}}}function vb(s,e,t){let n=new WeakMap,i=new ct;return{update:function(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,f=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],_=0;p===!0&&(_=1),f===!0&&(_=2),d===!0&&(_=3);let y=o.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*M*4*h),x=new co(S,y,M,h);x.type=wi,x.needsUpdate=!0;let A=4*_;for(let P=0;P<h;P++){let N=v[P],C=g[P],j=m[P],B=y*M*4*P;for(let F=0;F<N.count;F++){let U=F*A;p===!0&&(i.fromBufferAttribute(N,F),S[B+U+0]=i.x,S[B+U+1]=i.y,S[B+U+2]=i.z,S[B+U+3]=0),f===!0&&(i.fromBufferAttribute(C,F),S[B+U+4]=i.x,S[B+U+5]=i.y,S[B+U+6]=i.z,S[B+U+7]=0),d===!0&&(i.fromBufferAttribute(j,F),S[B+U+8]=i.x,S[B+U+9]=i.y,S[B+U+10]=i.z,S[B+U+11]=j.itemSize===4?i.w:1)}}u={count:h,texture:x,size:new le(y,M)},n.set(o,u),o.addEventListener("dispose",function P(){x.dispose(),n.delete(o),o.removeEventListener("dispose",P)})}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(s,"morphTexture",r.morphTexture,t);else{let p=0;for(let d=0;d<l.length;d++)p+=l[d];let f=o.morphTargetsRelative?1:1-p;a.getUniforms().setValue(s,"morphTargetBaseInfluence",f),a.getUniforms().setValue(s,"morphTargetInfluences",l)}a.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}}}function _b(s,e,t,n,i){let r=new WeakMap;function o(a){let l=a.target;l.removeEventListener("dispose",o),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(a){let l=i.render.frame,c=a.geometry,h=e.get(a,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),r.get(a)!==l&&(t.update(a.instanceMatrix,s.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,s.ARRAY_BUFFER),r.set(a,l))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h},dispose:function(){r=new WeakMap}}}var yb={[du]:"LINEAR_TONE_MAPPING",[pu]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[mu]:"ACES_FILMIC_TONE_MAPPING",[vu]:"AGX_TONE_MAPPING",[_u]:"NEUTRAL_TONE_MAPPING",[gu]:"CUSTOM_TONE_MAPPING"};function xb(s,e,t,n,i,r){let o=new fn(e,t,{type:s,depthBuffer:i,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new ft;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let u=new Ml({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new Ft(h,u),f=new Fl(-1,1,1,-1,0,1),d,v=null,g=null,m=!1,_=null,y=[],M=!1;this.setSize=function(S,x){o.setSize(S,x),a!==null&&a.setSize(S,x),l!==null&&l.setSize(S,x);for(let A=0;A<y.length;A++){let P=y[A];P.setSize&&P.setSize(S,x)}},this.setEffects=function(S){y=S,M=y.length>0&&y[0].isRenderPass===!0;let x=o.width,A=o.height;y.length>0&&a===null&&(a=new fn(x,A,{type:ni,depthBuffer:!1,stencilBuffer:!1}),l=new fn(x,A,{type:ni,depthBuffer:!1,stencilBuffer:!1}));let P=i===!0&&y.some(N=>N.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new Mi(x,A),r===!0&&(c.format=Ki,c.type=vs)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let N=0;N<y.length;N++){let C=y[N];C.setSize&&C.setSize(x,A),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,x){if(m||S.toneMapping===ti&&y.length===0)return!1;if(_=x,x!==null){let A=x.width,P=x.height;o.width===A&&o.height===P||this.setSize(A,P)}return M===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=ti,!0},this.hasRenderPass=function(){return M},this.end=function(S,x){S.toneMapping=d,m=!0;let A=o,P=a;for(let N=0;N<y.length;N++){let C=y[N];C.enabled!==!1&&(C.render(S,P,A,x),C.needsSwap!==!1&&(A=P,P=P===a?l:a))}if(v!==S.outputColorSpace||g!==S.toneMapping){v=S.outputColorSpace,g=S.toneMapping,u.defines={},Qe.getTransfer(v)===ht&&(u.defines.SRGB_TRANSFER="");let N=yb[g];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=A.texture,S.setRenderTarget(_),S.render(p,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Fg=new nn,Bg=new Mi(1,1),Ug=new xo(1),Og=new co,zg=new tl,Vg=new yo,gg=[],vg=[],_g=new Float32Array(16),yg=new Float32Array(9),xg=new Float32Array(4);function xr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=gg[i];if(r===void 0&&(r=new Float32Array(i),gg[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Bt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Ut(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function nc(s,e){let t=vg[e];t===void 0&&(t=new Int32Array(e),vg[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Sb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Mb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2fv(this.addr,e),Ut(t,e)}}function bb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Bt(t,e))return;s.uniform3fv(this.addr,e),Ut(t,e)}}function wb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4fv(this.addr,e),Ut(t,e)}}function Tb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Ut(t,e)}else{if(Bt(t,n))return;xg.set(n),s.uniformMatrix2fv(this.addr,!1,xg),Ut(t,n)}}function Eb(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Ut(t,e)}else{if(Bt(t,n))return;yg.set(n),s.uniformMatrix3fv(this.addr,!1,yg),Ut(t,n)}}function Ab(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Bt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Ut(t,e)}else{if(Bt(t,n))return;_g.set(n),s.uniformMatrix4fv(this.addr,!1,_g),Ut(t,n)}}function Cb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Rb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2iv(this.addr,e),Ut(t,e)}}function Pb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3iv(this.addr,e),Ut(t,e)}}function Ib(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4iv(this.addr,e),Ut(t,e)}}function Lb(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function Nb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Bt(t,e))return;s.uniform2uiv(this.addr,e),Ut(t,e)}}function Db(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Bt(t,e))return;s.uniform3uiv(this.addr,e),Ut(t,e)}}function Fb(s,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Bt(t,e))return;s.uniform4uiv(this.addr,e),Ut(t,e)}}function ic(s){return s.version===0&&(s.compareFunction=rd,s.needsUpdate=!0),s}function Bb(s,e,t){let n=this.cache,i=t.allocateTextureUnit(),r;n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),r=this.type===s.SAMPLER_2D_SHADOW?ic(Bg):Fg,t.setTexture2D(e||r,i)}function Ub(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||zg,i)}function Ob(s,e,t){let n=this.cache,i=t.allocateTextureUnit(),r;n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),r=this.type===s.SAMPLER_CUBE_SHADOW?ic(Ug):Vg,t.setTextureCube(e||r,i)}function zb(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Og,i)}function Vb(s){switch(s){case 5126:return Sb;case 35664:return Mb;case 35665:return bb;case 35666:return wb;case 35674:return Tb;case 35675:return Eb;case 35676:return Ab;case 5124:case 35670:return Cb;case 35667:case 35671:return Rb;case 35668:case 35672:return Pb;case 35669:case 35673:return Ib;case 5125:return Lb;case 36294:return Nb;case 36295:return Db;case 36296:return Fb;case 35678:case 36198:case 36298:case 36306:case 35682:return Bb;case 35679:case 36299:case 36307:return Ub;case 35680:case 36300:case 36308:case 36293:return Ob;case 36289:case 36303:case 36311:case 36292:return zb}}function kb(s,e){s.uniform1fv(this.addr,e)}function Gb(s,e){let t=xr(e,this.size,2);s.uniform2fv(this.addr,t)}function Hb(s,e){let t=xr(e,this.size,3);s.uniform3fv(this.addr,t)}function Wb(s,e){let t=xr(e,this.size,4);s.uniform4fv(this.addr,t)}function qb(s,e){let t=xr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function jb(s,e){let t=xr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Xb(s,e){let t=xr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Yb(s,e){s.uniform1iv(this.addr,e)}function $b(s,e){s.uniform2iv(this.addr,e)}function Zb(s,e){s.uniform3iv(this.addr,e)}function Jb(s,e){s.uniform4iv(this.addr,e)}function Kb(s,e){s.uniform1uiv(this.addr,e)}function Qb(s,e){s.uniform2uiv(this.addr,e)}function ew(s,e){s.uniform3uiv(this.addr,e)}function tw(s,e){s.uniform4uiv(this.addr,e)}function nw(s,e,t){let n=this.cache,i=e.length,r=nc(t,i),o;Bt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r)),o=this.type===s.SAMPLER_2D_SHADOW?ic(Bg):Fg;for(let a=0;a!==i;++a)t.setTexture2D(e[a]||o,r[a])}function iw(s,e,t){let n=this.cache,i=e.length,r=nc(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||zg,r[o])}function sw(s,e,t){let n=this.cache,i=e.length,r=nc(t,i),o;Bt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r)),o=this.type===s.SAMPLER_CUBE_SHADOW?ic(Ug):Vg;for(let a=0;a!==i;++a)t.setTextureCube(e[a]||o,r[a])}function rw(s,e,t){let n=this.cache,i=e.length,r=nc(t,i);Bt(n,r)||(s.uniform1iv(this.addr,r),Ut(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Og,r[o])}function ow(s){switch(s){case 5126:return kb;case 35664:return Gb;case 35665:return Hb;case 35666:return Wb;case 35674:return qb;case 35675:return jb;case 35676:return Xb;case 5124:case 35670:return Yb;case 35667:case 35671:return $b;case 35668:case 35672:return Zb;case 35669:case 35673:return Jb;case 5125:return Kb;case 36294:return Qb;case 36295:return ew;case 36296:return tw;case 35678:case 36198:case 36298:case 36306:case 35682:return nw;case 35679:case 36299:case 36307:return iw;case 35680:case 36300:case 36308:case 36293:return sw;case 36289:case 36303:case 36311:case 36292:return rw}}var bd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Vb(t.type)}},wd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ow(t.type)}},Td=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Sd=/(\w+)(\])?(\[|\.)?/g;function Sg(s,e){s.seq.push(e),s.map[e.id]=e}function aw(s,e,t){let n=s.name,i=n.length;for(Sd.lastIndex=0;;){let r=Sd.exec(n),o=Sd.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===i){Sg(t,c===void 0?new bd(a,s,e):new wd(a,s,e));break}{let h=t.map[a];h===void 0&&(h=new Td(a),Sg(t,h)),t=h}}}var yr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o);aw(a,e.getUniformLocation(t,a.name),this)}let i=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?i.push(o):r.push(o);i.length>0&&(this.seq=i.concat(r))}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Mg(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var lw=0;function cw(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var bg=new Oe;function hw(s){Qe._getMatrix(bg,Qe.workingColorSpace,s);let e=`mat3( ${bg.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(s)){case nd:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Ie("WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function wg(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=(s.getShaderInfoLog(e)||"").trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+cw(s.getShaderSource(e),o)}return i}function uw(s,e){let t=hw(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dw={[du]:"Linear",[pu]:"Reinhard",[fu]:"Cineon",[mu]:"ACESFilmic",[vu]:"AgX",[_u]:"Neutral",[gu]:"Custom"};function pw(s,e){let t=dw[e];return t===void 0?(Ie("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ql=new R;function fw(){return Qe.getLuminanceCoefficients(Ql),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Ql.x.toFixed(4)}, ${Ql.y.toFixed(4)}, ${Ql.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mw(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zo).join(`
`)}function gw(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vw(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function zo(s){return s!==""}function Tg(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Eg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _w=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ed(s){return s.replace(_w,yw)}function yw(s,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Ed(t)}var xw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ag(s){return s.replace(xw,Sw)}function Sw(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Cg(s){let e=`precision ${s.precision} float;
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
#define LOW_PRECISION`),e}var Mw={[No]:"SHADOWMAP_TYPE_PCF",[pr]:"SHADOWMAP_TYPE_VSM"};function bw(s){return Mw[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ww={[gr]:"ENVMAP_MODE_REFRACTION"};function Tw(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":ww[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ew={[Fm]:"ENVMAP_BLENDING_MULTIPLY",[Bm]:"ENVMAP_BLENDING_MIX",[Um]:"ENVMAP_BLENDING_ADD"};function Aw(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Ew[s.combine]||"ENVMAP_BLENDING_NONE"}function Cw(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=bw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Tw(t),u=Aw(t),p=mw(t),f=gw(r),d=i.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zo).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zo).join(`
`),g.length>0&&(g+=`
`)):(v=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zo).join(`
`),g=[Cg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ti?pw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,uw("linearToOutputTexel",t.outputColorSpace),fw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zo).join(`
`)),o=Ed(o),o=Tg(o,t),o=Eg(o,t),a=Ed(a),a=Tg(a,t),a=Eg(a,t),o=Ag(o),a=Ag(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===od?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===od?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+v+o,y=m+g+a,M=Mg(i,i.VERTEX_SHADER,_),S=Mg(i,i.FRAGMENT_SHADER,y);function x(C){if(s.debug.checkShaderErrors){let j=i.getProgramInfoLog(d)||"",B=i.getShaderInfoLog(M)||"",F=i.getShaderInfoLog(S)||"",U=j.trim(),V=B.trim(),O=F.trim(),z=!0,k=!0;if(i.getProgramParameter(d,i.LINK_STATUS)===!1)if(z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,d,M,S);else{let Y=wg(i,M,"vertex"),re=wg(i,S,"fragment");De("WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,i.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+U+`
`+Y+`
`+re)}else U!==""?Ie("WebGLProgram: Program Info Log:",U):V!==""&&O!==""||(k=!1);k&&(C.diagnostics={runnable:z,programLog:U,vertexShader:{log:V,prefix:v},fragmentShader:{log:O,prefix:g}})}i.deleteShader(M),i.deleteShader(S),A=new yr(i,d),P=vw(i,d)}let A,P;i.attachShader(d,M),i.attachShader(d,S),t.index0AttributeName!==void 0?i.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d),this.getUniforms=function(){return A===void 0&&x(this),A},this.getAttributes=function(){return P===void 0&&x(this),P};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=i.getProgramParameter(d,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lw++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=M,this.fragmentShader=S,this}var Rw=0,Ad=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let i=this._getShaderCacheForMaterial(e);return i.has(t)===!1&&(i.add(t),t.usedTimes++),i.has(n)===!1&&(i.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Cd(e),t.set(e,n)),n}},Cd=class{constructor(e){this.id=Rw++,this.code=e,this.usedTimes=0}};function Pw(s){return s===_s||s===Xl||s===Yl}function Iw(s,e,t,n,i,r){let o=new tr,a=new Ad,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,g,m,_,y){let M=m.fog,S=_.geometry,x=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,A=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,P=e.get(d.envMap||x,A),N=p[d.type],C=n.precision;d.precision!==null&&(C=n.getMaxPrecision(d.precision),C!==d.precision&&Ie("WebGLProgram.getParameters:",d.precision,"not supported, using",C,"instead."));let j=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,B=j!==void 0?j.length:0,F,U,V,O,z=0;if(S.morphAttributes.position!==void 0&&(z=1),S.morphAttributes.normal!==void 0&&(z=2),S.morphAttributes.color!==void 0&&(z=3),N){let Tt=si[N];F=Tt.vertexShader,U=Tt.fragmentShader}else{F=d.vertexShader,U=d.fragmentShader;let Tt=a.getVertexShaderStage(d),qt=a.getFragmentShaderStage(d);a.update(d,Tt,qt),V=Tt.id,O=qt.id}let k=s.getRenderTarget(),Y=s.state.buffers.depth.getReversed(),re=_.isInstancedMesh===!0,he=_.isBatchedMesh===!0,q=!!d.map,$=!!d.matcap,oe=!!P,ae=oe&&P.isPMREMTexture===!0,me=!!d.aoMap,ue=!!d.lightMap,Ae=!!d.bumpMap&&d.wireframe===!1,Le=!!d.normalMap,Fe=!!d.displacementMap,ie=!!d.emissiveMap,ce=!!d.metalnessMap,L=!!d.roughnessMap,Q=d.anisotropy>0,T=d.clearcoat>0,b=d.diffuseRoughness>0,I=d.dispersion>0,X=d.retroreflectivity>0,W=d.iridescence>0,J=d.sheen>0,ne=d.transmission>0,D=Q&&!!d.anisotropyMap,te=T&&!!d.clearcoatMap,pe=T&&!!d.clearcoatNormalMap,_e=T&&!!d.clearcoatRoughnessMap,se=b&&!!d.diffuseRoughnessMap,Ge=W&&!!d.iridescenceMap,xe=W&&!!d.iridescenceThicknessMap,be=J&&!!d.sheenColorMap,at=J&&!!d.sheenRoughnessMap,et=!!d.specularMap,ge=!!d.specularColorMap,Re=!!d.specularIntensityMap,je=ne&&!!d.transmissionMap,wt=ne&&!!d.thicknessMap,lt=!!d.gradientMap,_t=!!d.alphaMap,yt=d.alphaTest>0,Te=!!d.alphaHash,Ze=!!d.extensions,$e=ti;d.toneMapped&&(k!==null&&k.isXRRenderTarget!==!0||($e=s.toneMapping));let Wt=ae?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,zt={shaderID:N,shaderType:d.type,shaderName:d.name,vertexShader:F,fragmentShader:U,defines:d.defines,customVertexShaderID:V,customFragmentShaderID:O,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:C,batching:he,batchingColor:he&&_._colorsTexture!==null,instancing:re,instancingColor:re&&_.instanceColor!==null,instancingMorph:re&&_.morphTexture!==null,outputColorSpace:k===null?s.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:q,matcap:$,envMap:oe,envMapMode:oe&&P.mapping,envMapPMREM:ae,envMapMaxLod:ae?Wt.length-1:null,envMapSize:ae?Wt[0].width:null,aoMap:me,lightMap:ue,bumpMap:Ae,normalMap:Le,displacementMap:Fe,emissiveMap:ie,normalMapObjectSpace:Le&&d.normalMapType===Ym,normalMapTangentSpace:Le&&d.normalMapType===td,packedNormalMap:Le&&d.normalMapType===td&&Pw(d.normalMap.format),metalnessMap:ce,roughnessMap:L,anisotropy:Q,anisotropyMap:D,clearcoat:T,clearcoatMap:te,clearcoatNormalMap:pe,clearcoatRoughnessMap:_e,diffuseRoughness:b,diffuseRoughnessMap:se,dispersion:I,retroreflection:X,iridescence:W,iridescenceMap:Ge,iridescenceThicknessMap:xe,sheen:J,sheenColorMap:be,sheenRoughnessMap:at,specularMap:et,specularColorMap:ge,specularIntensityMap:Re,transmission:ne,transmissionMap:je,thicknessMap:wt,gradientMap:lt,opaque:d.transparent===!1&&d.blending===Do&&d.alphaToCoverage===!1,alphaMap:_t,alphaTest:yt,alphaHash:Te,combine:d.combine,mapUv:q&&f(d.map.channel),aoMapUv:me&&f(d.aoMap.channel),lightMapUv:ue&&f(d.lightMap.channel),bumpMapUv:Ae&&f(d.bumpMap.channel),normalMapUv:Le&&f(d.normalMap.channel),displacementMapUv:Fe&&f(d.displacementMap.channel),emissiveMapUv:ie&&f(d.emissiveMap.channel),metalnessMapUv:ce&&f(d.metalnessMap.channel),roughnessMapUv:L&&f(d.roughnessMap.channel),anisotropyMapUv:D&&f(d.anisotropyMap.channel),clearcoatMapUv:te&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:pe&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:Ge&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:be&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:at&&f(d.sheenRoughnessMap.channel),specularMapUv:et&&f(d.specularMap.channel),specularColorMapUv:ge&&f(d.specularColorMap.channel),specularIntensityMapUv:Re&&f(d.specularIntensityMap.channel),transmissionMapUv:je&&f(d.transmissionMap.channel),thicknessMapUv:wt&&f(d.thicknessMap.channel),alphaMapUv:_t&&f(d.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(Le||Q),vertexNormals:!!S.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!S.attributes.uv&&(q||_t),fog:!!M,useFog:d.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||S.attributes.normal===void 0&&Le===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:z,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:y.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:s.shadowMap.enabled&&g.length>0,shadowMapType:s.shadowMap.type,toneMapping:$e,decodeVideoTexture:q&&d.map.isVideoTexture===!0&&Qe.getTransfer(d.map.colorSpace)===ht,decodeVideoTextureEmissive:ie&&d.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(d.emissiveMap.colorSpace)===ht,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ei,flipSided:d.side===$t,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ze&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&d.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return zt.vertexUv1s=l.has(1),zt.vertexUv2s=l.has(2),zt.vertexUv3s=l.has(3),l.clear(),zt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)v.push(g),v.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(v,d),(function(g,m){o.disableAll(),m.instancing&&o.enable(0),m.instancingColor&&o.enable(1),m.instancingMorph&&o.enable(2),m.matcap&&o.enable(3),m.envMap&&o.enable(4),m.normalMapObjectSpace&&o.enable(5),m.normalMapTangentSpace&&o.enable(6),m.clearcoat&&o.enable(7),m.iridescence&&o.enable(8),m.alphaTest&&o.enable(9),m.vertexColors&&o.enable(10),m.vertexAlphas&&o.enable(11),m.vertexUv1s&&o.enable(12),m.vertexUv2s&&o.enable(13),m.vertexUv3s&&o.enable(14),m.vertexTangents&&o.enable(15),m.anisotropy&&o.enable(16),m.alphaHash&&o.enable(17),m.batching&&o.enable(18),m.dispersion&&o.enable(19),m.retroreflection&&o.enable(24),m.diffuseRoughness&&o.enable(25),m.batchingColor&&o.enable(20),m.gradientMap&&o.enable(21),m.packedNormalMap&&o.enable(22),m.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reversedDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),m.numLightProbeGrids>0&&o.enable(22),m.hasPositionAttribute&&o.enable(23),g.push(o.mask)})(v,d),v.push(s.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=p[d.type],g;if(v){let m=si[v];g=hg.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,v){let g=h.get(v);return g!==void 0?++g.usedTimes:(g=new Cw(s,v,d,i),c.push(g),h.set(v,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){a.remove(d)},programs:c,dispose:function(){a.dispose()}}}function Lw(){let s=new WeakMap;return{has:function(e){return s.has(e)},get:function(e){let t=s.get(e);return t===void 0&&(t={},s.set(e,t)),t},remove:function(e){s.delete(e)},update:function(e,t,n){s.get(e)[t]=n},dispose:function(){s=new WeakMap}}}function Nw(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.materialVariant!==e.materialVariant?s.materialVariant-e.materialVariant:s.z!==e.z?s.z-e.z:s.id-e.id}function Rg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Pg(){let s=[],e=0,t=[],n=[],i=[];function r(a){let l=0;return a.isInstancedMesh&&(l+=2),a.isSkinnedMesh&&(l+=1),l}function o(a,l,c,h,u,p){let f=s[e];return f===void 0?(f={id:a.id,object:a,geometry:l,material:c,materialVariant:r(a),groupOrder:h,renderOrder:a.renderOrder,z:u,group:p},s[e]=f):(f.id=a.id,f.object=a,f.geometry=l,f.material=c,f.materialVariant=r(a),f.groupOrder=h,f.renderOrder=a.renderOrder,f.z=u,f.group=p),e++,f}return{opaque:t,transmissive:n,transparent:i,init:function(){e=0,t.length=0,n.length=0,i.length=0},push:function(a,l,c,h,u,p,f){f.reversedDepth===!0&&(u=-u);let d=o(a,l,c,h,u,p);c.transmission>0?n.push(d):c.transparent===!0?i.push(d):t.push(d)},unshift:function(a,l,c,h,u,p){let f=o(a,l,c,h,u,p);c.transmission>0?n.unshift(f):c.transparent===!0?i.unshift(f):t.unshift(f)},finish:function(){for(let a=e,l=s.length;a<l;a++){let c=s[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,l){t.length>1&&t.sort(a||Nw),n.length>1&&n.sort(l||Rg),i.length>1&&i.sort(l||Rg)}}}function Dw(){let s=new WeakMap;return{get:function(e,t){let n=s.get(e),i;return n===void 0?(i=new Pg,s.set(e,[i])):t>=n.length?(i=new Pg,n.push(i)):i=n[t],i},dispose:function(){s=new WeakMap}}}function Fw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new We};break;case"SpotLight":t={position:new R,direction:new R,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new R,halfWidth:new R,halfHeight:new R}}return s[e.id]=t,t}}}function Bw(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new le,shadowCameraNear:1,shadowCameraFar:1e3}}return s[e.id]=t,t}}}var Uw=0;function Ow(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function zw(s){let e=new Fw,t=Bw(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new R);let i=new R,r=new Ve,o=new Ve;return{setup:function(a){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,p=0,f=0,d=0,v=0,g=0,m=0,_=0,y=0,M=0,S=0,x=0,A=0,P=0;a.sort(Ow);for(let C=0,j=a.length;C<j;C++){let B=a[C],F=B.color,U=B.intensity,V=B.distance,O=null;if(B.shadow&&B.shadow.map&&(O=B.shadow.map.texture.format===_s?B.shadow.map.texture:B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)l+=F.r*U,c+=F.g*U,h+=F.b*U;else if(B.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(B.sh.coefficients[z],U);P++}else if(B.isSunLight){let z=e.get(B);if(z.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let k=B.shadow,Y=t.get(B);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[p]=Y,n.sunShadowMap[p]=O;let re=k.getViewportCount();for(let he=0;he<re;he++)n.sunShadowMatrix[f+he]=k.getMatrix(he),n.sunShadowCascade[f+he]=k._cascadeData[he];f+=re,p++}n.sun[u]=z,u++}else if(B.isDirectionalLight){let z=e.get(B);if(z.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let k=B.shadow,Y=t.get(B);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=B.shadow.matrix,y++}n.directional[d]=z,d++}else if(B.isSpotLight){let z=e.get(B);z.position.setFromMatrixPosition(B.matrixWorld),z.color.copy(F).multiplyScalar(U),z.distance=V,z.coneCos=Math.cos(B.angle),z.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),z.decay=B.decay,n.spot[g]=z;let k=B.shadow;if(B.map&&(n.spotLightMap[x]=B.map,x++,k.updateMatrices(B),B.castShadow&&A++),n.spotLightMatrix[g]=k.matrix,B.castShadow){let Y=t.get(B);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.spotShadow[g]=Y,n.spotShadowMap[g]=O,S++}g++}else if(B.isRectAreaLight){let z=e.get(B);z.color.copy(F).multiplyScalar(U),z.halfWidth.set(.5*B.width,0,0),z.halfHeight.set(0,.5*B.height,0),n.rectArea[m]=z,m++}else if(B.isPointLight){let z=e.get(B);if(z.color.copy(B.color).multiplyScalar(B.intensity),z.distance=B.distance,z.decay=B.decay,B.castShadow){let k=B.shadow,Y=t.get(B);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,n.pointShadow[v]=Y,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=B.shadow.matrix,M++}n.point[v]=z,v++}else if(B.isHemisphereLight){let z=e.get(B);z.skyColor.copy(B.color).multiplyScalar(U),z.groundColor.copy(B.groundColor).multiplyScalar(U),n.hemi[_]=z,_++}}m>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=fe.LTC_FLOAT_1,n.rectAreaLTC2=fe.LTC_FLOAT_2):(n.rectAreaLTC1=fe.LTC_HALF_1,n.rectAreaLTC2=fe.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let N=n.hash;N.sunLength===u&&N.directionalLength===d&&N.pointLength===v&&N.spotLength===g&&N.rectAreaLength===m&&N.hemiLength===_&&N.numSunShadows===p&&N.numDirectionalShadows===y&&N.numPointShadows===M&&N.numSpotShadows===S&&N.numSpotMaps===x&&N.numLightProbes===P||(n.sun.length=u,n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=_,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+x-A,n.spotLightMap.length=x,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,N.sunLength=u,N.directionalLength=d,N.pointLength=v,N.spotLength=g,N.rectAreaLength=m,N.hemiLength=_,N.numSunShadows=p,N.numDirectionalShadows=y,N.numPointShadows=M,N.numSpotShadows=S,N.numSpotMaps=x,N.numLightProbes=P,n.version=Uw++)},setupView:function(a,l){let c=0,h=0,u=0,p=0,f=0,d=0,v=l.matrixWorldInverse;for(let g=0,m=a.length;g<m;g++){let _=a[g];if(_.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),c++}else if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),h++}else if(_.isSpotLight){let y=n.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(_.matrixWorld),i.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(i),y.direction.transformDirection(v),p++}else if(_.isRectAreaLight){let y=n.rectArea[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(_.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(.5*_.width,0,0),y.halfHeight.set(0,.5*_.height,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),f++}else if(_.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),u++}else if(_.isHemisphereLight){let y=n.hemi[d];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),d++}}},state:n}}function Ig(s){let e=new zw(s),t=[],n=[],i=[],r={lightsArray:t,shadowsArray:n,lightProbeGridArray:i,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(o){r.camera=o,t.length=0,n.length=0,i.length=0},state:r,setupLights:function(){e.setup(t),i.sort((o,a)=>o.priority-a.priority||o.id-a.id)},setupLightsView:function(o){e.setupView(t,o)},pushLight:function(o){o.isLightProbeGrid?i.push(o):t.push(o)},pushShadow:function(o){n.push(o)}}}function Vw(s){let e=new WeakMap;return{get:function(t,n=0){let i=e.get(t),r;return i===void 0?(r=new Ig(s),e.set(t,[r])):n>=i.length?(r=new Ig(s),i.push(r)):r=i[n],r},dispose:function(){e=new WeakMap}}}var kw=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Gw=`uniform sampler2D shadow_pass;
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
}`,Hw=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],Ww=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Lg=new Ve,Oo=new R,Md=new R;function qw(s,e,t){let n=new ji,i=new le,r=new le,o=new ct,a=new bl,l=new wl,c={},h=t.maxTextureSize,u={[fr]:$t,[$t]:fr,[ei]:ei},p=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new le},radius:{value:4}},vertexShader:kw,fragmentShader:Gw}),f=p.clone();f.defines.HORIZONTAL_PASS=1;let d=new ft;d.setAttribute("position",new Mn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ft(d,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=No;let m=this.type;function _(x,A){let P=e.update(v);p.defines.VSM_SAMPLES!==x.blurSamples&&(p.defines.VSM_SAMPLES=x.blurSamples,f.defines.VSM_SAMPLES=x.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),x.mapPass===null?x.mapPass=new fn(i.x,i.y,{format:_s,type:ni}):x.mapPass.width===x.map.width&&x.mapPass.height===x.map.height||x.mapPass.setSize(x.map.width,x.map.height),p.uniforms.shadow_pass.value=x.map.depthTexture,p.uniforms.resolution.value.set(x.map.width,x.map.height),p.uniforms.radius.value=x.radius,s.setRenderTarget(x.mapPass),s.clear(),s.renderBufferDirect(A,null,P,p,v,null),f.uniforms.shadow_pass.value=x.mapPass.texture,f.uniforms.resolution.value.set(x.map.width,x.map.height),f.uniforms.radius.value=x.radius,s.setRenderTarget(x.map),s.clear(),s.renderBufferDirect(A,null,P,f,v,null)}function y(x,A,P,N){let C=null,j=P.isPointLight===!0?x.customDistanceMaterial:x.customDepthMaterial;if(j!==void 0)C=j;else if(C=P.isPointLight===!0?l:a,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let B=C.uuid,F=A.uuid,U=c[B];U===void 0&&(U={},c[B]=U);let V=U[F];V===void 0&&(V=C.clone(),U[F]=V,A.addEventListener("dispose",S)),C=V}return C.visible=A.visible,C.wireframe=A.wireframe,C.side=N===pr?A.shadowSide!==null?A.shadowSide:A.side:A.shadowSide!==null?A.shadowSide:u[A.side],C.alphaMap=A.alphaMap,C.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,C.map=A.map,C.clipShadows=A.clipShadows,C.clippingPlanes=A.clippingPlanes,C.clipIntersection=A.clipIntersection,C.displacementMap=A.displacementMap,C.displacementScale=A.displacementScale,C.displacementBias=A.displacementBias,C.wireframeLinewidth=A.wireframeLinewidth,C.linewidth=A.linewidth,P.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(s.properties.get(C).light=P),C}function M(x,A,P,N,C,j){if(x.visible===!1)return;if(x.layers.test(C)&&(x.isMesh||x.isLine||x.isPoints)&&(x.castShadow||x.receiveShadow&&j===pr)&&(!x.frustumCulled||x.intersectsFrustum(n))){x.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,x.matrixWorld);let F=e.update(x),U=x.material;if(Array.isArray(U)){let V=F.groups;for(let O=0,z=V.length;O<z;O++){let k=V[O],Y=U[k.materialIndex];if(Y&&Y.visible){let re=y(x,Y,N,j);x.onBeforeShadow(s,x,A,P,F,re,k),s.renderBufferDirect(P,null,F,re,x,k),x.onAfterShadow(s,x,A,P,F,re,k)}}}else if(U.visible){let V=y(x,U,N,j);x.onBeforeShadow(s,x,A,P,F,V,null),s.renderBufferDirect(P,null,F,V,x,null),x.onAfterShadow(s,x,A,P,F,V,null)}}let B=x.children;for(let F=0,U=B.length;F<U;F++)M(B[F],A,P,N,C,j)}function S(x){x.target.removeEventListener("dispose",S);for(let A in c){let P=c[A],N=x.target.uuid;N in P&&(P[N].dispose(),delete P[N])}}this.render=function(x,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||x.length===0)return;this.type===fm&&(Ie("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=No);let N=s.getRenderTarget(),C=s.getActiveCubeFace(),j=s.getActiveMipmapLevel(),B=s.state;B.setBlending(gs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=m!==this.type;F&&A.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(V=>V.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,V=x.length;U<V;U++){let O=x[U],z=O.shadow;if(z===void 0){Ie("WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let k=z.getFrameExtents();i.multiply(k),r.copy(z.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/k.x),i.x=r.x*k.x,z.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/k.y),i.y=r.y*k.y,z.mapSize.y=r.y));let Y=s.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||F===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===pr){if(O.isPointLight){Ie("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new fn(i.x,i.y,{format:_s,type:ni,minFilter:En,magFilter:En,generateMipmaps:!1}),z.map.texture.name=O.name+".shadowMap",z.map.depthTexture=new Mi(i.x,i.y,wi),z.map.depthTexture.name=O.name+".shadowMapDepth",z.map.depthTexture.format=vr,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$i,z.map.depthTexture.magFilter=$i}else O.isPointLight?(z.map=new Vo(i.x),z.map.depthTexture=new xo(i.x,Ji)):(z.map=new fn(i.x,i.y),z.map.depthTexture=new Mi(i.x,i.y,Ji)),z.map.depthTexture.name=O.name+".shadowMap",z.map.depthTexture.format=vr,this.type===No?(z.map.depthTexture.compareFunction=Y?sd:id,z.map.depthTexture.minFilter=En,z.map.depthTexture.magFilter=En):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=$i,z.map.depthTexture.magFilter=$i);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget===!0||z.map.width===i.x&&z.map.height===i.y||z.map.setSize(i.x,i.y);let re=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();O.isPointLight!==!0&&z.updateMatrices(O,P);let he=4294967294&z.camera.layers.mask?z.camera.layers:P.layers;for(let q=0;q<re;q++){let $=z.getCamera(q);if(O.isPointLight){let oe=z.camera,ae=z.matrix,me=O.distance||oe.far;me!==oe.far&&(oe.far=me,oe.updateProjectionMatrix()),Oo.setFromMatrixPosition(O.matrixWorld),oe.position.copy(Oo),Md.copy(oe.position),Md.add(Hw[q]),oe.up.copy(Ww[q]),oe.lookAt(Md),oe.updateMatrixWorld(),ae.makeTranslation(-Oo.x,-Oo.y,-Oo.z),Lg.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),z._frustum.setFromProjectionMatrix(Lg,oe.coordinateSystem,oe.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)s.setRenderTarget(z.map,q),s.clear();else{q===0&&(s.setRenderTarget(z.map),s.clear());let oe=z.getViewport(q);o.set(r.x*oe.x,r.y*oe.y,r.x*oe.z,r.y*oe.w),B.viewport(o)}n=z.getFrustum(q),M(A,P,$,O,he,this.type)}z.isPointLightShadow!==!0&&this.type===pr&&_(z,P),z.needsUpdate=!1}m=this.type,g.needsUpdate=!1,s.setRenderTarget(N,C,j)}}function jw(s,e){let t=new function(){let L=!1,Q=new ct,T=null,b=new ct(0,0,0,0);return{setMask:function(I){T===I||L||(s.colorMask(I,I,I,I),T=I)},setLocked:function(I){L=I},setClear:function(I,X,W,J,ne){ne===!0&&(I*=J,X*=J,W*=J),Q.set(I,X,W,J),b.equals(Q)===!1&&(s.clearColor(I,X,W,J),b.copy(Q))},reset:function(){L=!1,T=null,b.set(-1,0,0,0)}}},n=new function(){let L=!1,Q=!1,T=null,b=null,I=null;return{setReversed:function(X){if(Q!==X){let W=e.get("EXT_clip_control");X?W.clipControlEXT(W.LOWER_LEFT_EXT,W.ZERO_TO_ONE_EXT):W.clipControlEXT(W.LOWER_LEFT_EXT,W.NEGATIVE_ONE_TO_ONE_EXT),Q=X;let J=I;I=null,this.setClear(J)}},getReversed:function(){return Q},setTest:function(X){X?ae(s.DEPTH_TEST):me(s.DEPTH_TEST)},setMask:function(X){T===X||L||(s.depthMask(X),T=X)},setFunc:function(X){if(Q&&(X=ig[X]),b!==X){switch(X){case ru:s.depthFunc(s.NEVER);break;case ou:s.depthFunc(s.ALWAYS);break;case au:s.depthFunc(s.LESS);break;case Ol:s.depthFunc(s.LEQUAL);break;case lu:s.depthFunc(s.EQUAL);break;case cu:s.depthFunc(s.GEQUAL);break;case hu:s.depthFunc(s.GREATER);break;case uu:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}b=X}},setLocked:function(X){L=X},setClear:function(X){I!==X&&(I=X,Q&&(X=1-X),s.clearDepth(X))},reset:function(){L=!1,T=null,b=null,I=null,Q=!1}}},i=new function(){let L=!1,Q=null,T=null,b=null,I=null,X=null,W=null,J=null,ne=null;return{setTest:function(D){L||(D?ae(s.STENCIL_TEST):me(s.STENCIL_TEST))},setMask:function(D){Q===D||L||(s.stencilMask(D),Q=D)},setFunc:function(D,te,pe){T===D&&b===te&&I===pe||(s.stencilFunc(D,te,pe),T=D,b=te,I=pe)},setOp:function(D,te,pe){X===D&&W===te&&J===pe||(s.stencilOp(D,te,pe),X=D,W=te,J=pe)},setLocked:function(D){L=D},setClear:function(D){ne!==D&&(s.clearStencil(D),ne=D)},reset:function(){L=!1,Q=null,T=null,b=null,I=null,X=null,W=null,J=null,ne=null}}},r={},o=new WeakMap,a={},l={},c={},h=new WeakMap,u=[],p=null,f=!1,d=null,v=null,g=null,m=null,_=null,y=null,M=null,S=new We(0,0,0),x=0,A=!1,P=null,N=null,C=null,j=null,B=null,F=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,V=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=V>=1):O.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=V>=2);let z=null,k={},Y=s.getParameter(s.SCISSOR_BOX),re=s.getParameter(s.VIEWPORT),he=new ct().fromArray(Y),q=new ct().fromArray(re);function $(L,Q,T,b){let I=new Uint8Array(4),X=s.createTexture();s.bindTexture(L,X),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let W=0;W<T;W++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Q,0,s.RGBA,1,1,b,0,s.RGBA,s.UNSIGNED_BYTE,I):s.texImage2D(Q+W,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,I);return X}let oe={};function ae(L){a[L]!==!0&&(s.enable(L),a[L]=!0)}function me(L){a[L]!==!1&&(s.disable(L),a[L]=!1)}oe[s.TEXTURE_2D]=$(s.TEXTURE_2D,s.TEXTURE_2D,1),oe[s.TEXTURE_CUBE_MAP]=$(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[s.TEXTURE_2D_ARRAY]=$(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),oe[s.TEXTURE_3D]=$(s.TEXTURE_3D,s.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),i.setClear(0),ae(s.DEPTH_TEST),n.setFunc(Ol),Fe(!1),ie(tu),ae(s.CULL_FACE),Le(gs);let ue={[mr]:s.FUNC_ADD,[gm]:s.FUNC_SUBTRACT,[vm]:s.FUNC_REVERSE_SUBTRACT};ue[_m]=s.MIN,ue[ym]=s.MAX;let Ae={[xm]:s.ZERO,[Sm]:s.ONE,[Mm]:s.SRC_COLOR,[wm]:s.SRC_ALPHA,[Pm]:s.SRC_ALPHA_SATURATE,[Cm]:s.DST_COLOR,[Em]:s.DST_ALPHA,[bm]:s.ONE_MINUS_SRC_COLOR,[Tm]:s.ONE_MINUS_SRC_ALPHA,[Rm]:s.ONE_MINUS_DST_COLOR,[Am]:s.ONE_MINUS_DST_ALPHA,[Im]:s.CONSTANT_COLOR,[Lm]:s.ONE_MINUS_CONSTANT_COLOR,[Nm]:s.CONSTANT_ALPHA,[Dm]:s.ONE_MINUS_CONSTANT_ALPHA};function Le(L,Q,T,b,I,X,W,J,ne,D){if(L!==gs){if(f===!1&&(ae(s.BLEND),f=!0),L===mm)I=I||Q,X=X||T,W=W||b,Q===v&&I===_||(s.blendEquationSeparate(ue[Q],ue[I]),v=Q,_=I),T===g&&b===m&&X===y&&W===M||(s.blendFuncSeparate(Ae[T],Ae[b],Ae[X],Ae[W]),g=T,m=b,y=X,M=W),J.equals(S)!==!1&&ne===x||(s.blendColor(J.r,J.g,J.b,ne),S.copy(J),x=ne),d=L,A=!1;else if(L!==d||D!==A){if(v===mr&&_===mr||(s.blendEquation(s.FUNC_ADD),v=mr,_=mr),D)switch(L){case Do:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nu:s.blendFunc(s.ONE,s.ONE);break;case iu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case su:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:De("WebGLState: Invalid blending: ",L)}else switch(L){case Do:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case nu:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case iu:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case su:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",L)}g=null,m=null,y=null,M=null,S.set(0,0,0),x=0,d=L,A=D}}else f===!0&&(me(s.BLEND),f=!1)}function Fe(L){P!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),P=L)}function ie(L){L!==dm?(ae(s.CULL_FACE),L!==N&&(L===tu?s.cullFace(s.BACK):L===pm?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):me(s.CULL_FACE),N=L}function ce(L,Q,T){L?(ae(s.POLYGON_OFFSET_FILL),j===Q&&B===T||(j=Q,B=T,n.getReversed()&&(Q=-Q,T=-T),s.polygonOffset(Q,T))):me(s.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:i},enable:ae,disable:me,bindFramebuffer:function(L,Q){return c[L]!==Q&&(s.bindFramebuffer(L,Q),c[L]=Q,L===s.DRAW_FRAMEBUFFER&&(c[s.FRAMEBUFFER]=Q),L===s.FRAMEBUFFER&&(c[s.DRAW_FRAMEBUFFER]=Q),!0)},drawBuffers:function(L,Q){let T=u,b=!1;if(L){T=h.get(Q),T===void 0&&(T=[],h.set(Q,T));let I=L.textures;if(T.length!==I.length||T[0]!==s.COLOR_ATTACHMENT0){for(let X=0,W=I.length;X<W;X++)T[X]=s.COLOR_ATTACHMENT0+X;T.length=I.length,b=!0}}else T[0]!==s.BACK&&(T[0]=s.BACK,b=!0);b&&s.drawBuffers(T)},useProgram:function(L){return p!==L&&(s.useProgram(L),p=L,!0)},setBlending:Le,setMaterial:function(L,Q){L.side===ei?me(s.CULL_FACE):ae(s.CULL_FACE);let T=L.side===$t;Q&&(T=!T),Fe(T),L.blending===Do&&L.transparent===!1?Le(gs):Le(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),n.setFunc(L.depthFunc),n.setTest(L.depthTest),n.setMask(L.depthWrite),t.setMask(L.colorWrite);let b=L.stencilWrite;i.setTest(b),b&&(i.setMask(L.stencilWriteMask),i.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),i.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ce(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ae(s.SAMPLE_ALPHA_TO_COVERAGE):me(s.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Fe,setCullFace:ie,setLineWidth:function(L){L!==C&&(U&&s.lineWidth(L),C=L)},setPolygonOffset:ce,setScissorTest:function(L){L?ae(s.SCISSOR_TEST):me(s.SCISSOR_TEST)},activeTexture:function(L){L===void 0&&(L=s.TEXTURE0+F-1),z!==L&&(s.activeTexture(L),z=L)},bindTexture:function(L,Q,T){T===void 0&&(T=z===null?s.TEXTURE0+F-1:z);let b=k[T];b===void 0&&(b={type:void 0,texture:void 0},k[T]=b),b.type===L&&b.texture===Q||(z!==T&&(s.activeTexture(T),z=T),s.bindTexture(L,Q||oe[L]),b.type=L,b.texture=Q)},unbindTexture:function(){let L=k[z];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)},compressedTexImage2D:function(){try{s.compressedTexImage2D(...arguments)}catch(L){De("WebGLState:",L)}},compressedTexImage3D:function(){try{s.compressedTexImage3D(...arguments)}catch(L){De("WebGLState:",L)}},texImage2D:function(){try{s.texImage2D(...arguments)}catch(L){De("WebGLState:",L)}},texImage3D:function(){try{s.texImage3D(...arguments)}catch(L){De("WebGLState:",L)}},pixelStorei:function(L,Q){l[L]!==Q&&(s.pixelStorei(L,Q),l[L]=Q)},getParameter:function(L){return l[L]!==void 0?l[L]:s.getParameter(L)},updateUBOMapping:function(L,Q){let T=o.get(Q);T===void 0&&(T=new WeakMap,o.set(Q,T));let b=T.get(L);b===void 0&&(b=s.getUniformBlockIndex(Q,L.name),s.uniformBlockBinding(Q,b,b),T.set(L,b))},uniformBlockBinding:function(L,Q,T){let b=o.get(Q).get(L);r[b]!==T&&(s.bindBufferBase(s.UNIFORM_BUFFER,b,T),r[b]=T)},texStorage2D:function(){try{s.texStorage2D(...arguments)}catch(L){De("WebGLState:",L)}},texStorage3D:function(){try{s.texStorage3D(...arguments)}catch(L){De("WebGLState:",L)}},texSubImage2D:function(){try{s.texSubImage2D(...arguments)}catch(L){De("WebGLState:",L)}},texSubImage3D:function(){try{s.texSubImage3D(...arguments)}catch(L){De("WebGLState:",L)}},compressedTexSubImage2D:function(){try{s.compressedTexSubImage2D(...arguments)}catch(L){De("WebGLState:",L)}},compressedTexSubImage3D:function(){try{s.compressedTexSubImage3D(...arguments)}catch(L){De("WebGLState:",L)}},scissor:function(L){he.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),he.copy(L))},viewport:function(L){q.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),q.copy(L))},reset:function(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),n.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),a={},l={},z=null,k={},c={},r={},h=new WeakMap,u=[],p=null,f=!1,d=null,v=null,g=null,m=null,_=null,y=null,M=null,S=new We(0,0,0),x=0,A=!1,P=null,N=null,C=null,j=null,B=null,he.set(0,0,s.canvas.width,s.canvas.height),q.set(0,0,s.canvas.width,s.canvas.height),t.reset(),n.reset(),i.reset()}}}function Xw(s,e,t,n,i,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new le,h=new WeakMap,u=new Set,p,f=new WeakMap,d=new Set,v=new FinalizationRegistry(T=>d.delete(T)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,b){return g?new OffscreenCanvas(T,b):ao("canvas")}function _(T,b,I){let X=1,W=Q(T);if((W.width>I||W.height>I)&&(X=I/Math.max(W.width,W.height)),X<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let J=Math.floor(X*W.width),ne=Math.floor(X*W.height);p===void 0&&(p=m(J,ne));let D=b?m(J,ne):p;return D.width=J,D.height=ne,D.getContext("2d").drawImage(T,0,0,J,ne),Ie("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+J+"x"+ne+")."),D}return"data"in T&&Ie("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),T}return T}function y(T){return T.generateMipmaps}function M(T){s.generateMipmap(T)}function S(T){return T.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?s.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function x(T,b,I,X,W,J=!1){if(T!==null){if(s[T]!==void 0)return s[T];Ie("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne;X&&(ne=e.get("EXT_texture_norm16"),ne||Ie("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=b;if(b===s.RED&&(I===s.FLOAT&&(D=s.R32F),I===s.HALF_FLOAT&&(D=s.R16F),I===s.UNSIGNED_BYTE&&(D=s.R8),I===s.UNSIGNED_SHORT&&ne&&(D=ne.R16_EXT),I===s.SHORT&&ne&&(D=ne.R16_SNORM_EXT)),b===s.RED_INTEGER&&(I===s.UNSIGNED_BYTE&&(D=s.R8UI),I===s.UNSIGNED_SHORT&&(D=s.R16UI),I===s.UNSIGNED_INT&&(D=s.R32UI),I===s.BYTE&&(D=s.R8I),I===s.SHORT&&(D=s.R16I),I===s.INT&&(D=s.R32I)),b===s.RG&&(I===s.FLOAT&&(D=s.RG32F),I===s.HALF_FLOAT&&(D=s.RG16F),I===s.UNSIGNED_BYTE&&(D=s.RG8),I===s.UNSIGNED_SHORT&&ne&&(D=ne.RG16_EXT),I===s.SHORT&&ne&&(D=ne.RG16_SNORM_EXT)),b===s.RG_INTEGER&&(I===s.UNSIGNED_BYTE&&(D=s.RG8UI),I===s.UNSIGNED_SHORT&&(D=s.RG16UI),I===s.UNSIGNED_INT&&(D=s.RG32UI),I===s.BYTE&&(D=s.RG8I),I===s.SHORT&&(D=s.RG16I),I===s.INT&&(D=s.RG32I)),b===s.RGB_INTEGER&&(I===s.UNSIGNED_BYTE&&(D=s.RGB8UI),I===s.UNSIGNED_SHORT&&(D=s.RGB16UI),I===s.UNSIGNED_INT&&(D=s.RGB32UI),I===s.BYTE&&(D=s.RGB8I),I===s.SHORT&&(D=s.RGB16I),I===s.INT&&(D=s.RGB32I)),b===s.RGBA_INTEGER&&(I===s.UNSIGNED_BYTE&&(D=s.RGBA8UI),I===s.UNSIGNED_SHORT&&(D=s.RGBA16UI),I===s.UNSIGNED_INT&&(D=s.RGBA32UI),I===s.BYTE&&(D=s.RGBA8I),I===s.SHORT&&(D=s.RGBA16I),I===s.INT&&(D=s.RGBA32I)),b===s.RGB&&(I===s.UNSIGNED_SHORT&&ne&&(D=ne.RGB16_EXT),I===s.SHORT&&ne&&(D=ne.RGB16_SNORM_EXT),I===s.UNSIGNED_INT_5_9_9_9_REV&&(D=s.RGB9_E5),I===s.UNSIGNED_INT_10F_11F_11F_REV&&(D=s.R11F_G11F_B10F)),b===s.RGBA){let te=J?nd:Qe.getTransfer(W);I===s.FLOAT&&(D=s.RGBA32F),I===s.HALF_FLOAT&&(D=s.RGBA16F),I===s.UNSIGNED_BYTE&&(D=te===ht?s.SRGB8_ALPHA8:s.RGBA8),I===s.UNSIGNED_SHORT&&ne&&(D=ne.RGBA16_EXT),I===s.SHORT&&ne&&(D=ne.RGBA16_SNORM_EXT),I===s.UNSIGNED_SHORT_4_4_4_4&&(D=s.RGBA4),I===s.UNSIGNED_SHORT_5_5_5_1&&(D=s.RGB5_A1)}return D!==s.R16F&&D!==s.R32F&&D!==s.RG16F&&D!==s.RG32F&&D!==s.RGBA16F&&D!==s.RGBA32F||e.get("EXT_color_buffer_float"),D}function A(T,b){let I;return T?b===null||b===Ji||b===vs?I=s.DEPTH24_STENCIL8:b===wi?I=s.DEPTH32F_STENCIL8:b===Uo&&(I=s.DEPTH24_STENCIL8,Ie("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ji||b===vs?I=s.DEPTH_COMPONENT24:b===wi?I=s.DEPTH_COMPONENT32F:b===Uo&&(I=s.DEPTH_COMPONENT16),I}function P(T,b){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==$i&&T.minFilter!==En?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function N(T){let b=new WeakRef(T);n.get(T).__ref=b,d.add(b),v.register(T,b,b)}function C(T){let b=n.get(T).__ref;b!==void 0&&(d.delete(b),v.unregister(b))}function j(T){F(T.target)}function B(T){U(T.target)}function F(T){T.removeEventListener("dispose",j),C(T),(function(b){let I=n.get(b);if(I.__webglInit===void 0)return;let X=b.source,W=f.get(X);if(W){let J=W[I.__cacheKey];J.usedTimes--,J.usedTimes===0&&V(b),Object.keys(W).length===0&&f.delete(X)}n.remove(b)})(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function U(T){T.removeEventListener("dispose",B),C(T),(function(b){let I=n.get(b);I.__depthDisposeCallback&&I.__depthDisposeCallback();let X=b.depthTexture;if(X&&X.renderTarget===b&&F(X),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(I.__webglFramebuffer[J]))for(let ne=0;ne<I.__webglFramebuffer[J].length;ne++)s.deleteFramebuffer(I.__webglFramebuffer[J][ne]);else s.deleteFramebuffer(I.__webglFramebuffer[J]);I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer[J])}else{if(Array.isArray(I.__webglFramebuffer))for(let J=0;J<I.__webglFramebuffer.length;J++)s.deleteFramebuffer(I.__webglFramebuffer[J]);else s.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&s.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&s.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let J=0;J<I.__webglColorRenderbuffer.length;J++)I.__webglColorRenderbuffer[J]&&s.deleteRenderbuffer(I.__webglColorRenderbuffer[J]);I.__webglDepthRenderbuffer&&s.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let W=b.textures;for(let J=0,ne=W.length;J<ne;J++){let D=n.get(W[J]);D.__webglTexture&&(s.deleteTexture(D.__webglTexture),o.memory.textures--),n.remove(W[J])}n.remove(b)})(T)}function V(T){let b=n.get(T);s.deleteTexture(b.__webglTexture);let I=T.source;delete f.get(I)[b.__cacheKey],o.memory.textures--}let O=0;function z(T,b){let I=n.get(T);if(T.isVideoTexture&&(function(X){let W=o.render.frame;h.get(X)!==W&&(h.set(X,W),X.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&I.__version!==T.version){let X=T.image;if(X===null)Ie("WebGLRenderer: Texture marked for update but no image data found.");else{if(X.complete!==!1)return void ae(I,T,b);Ie("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(s.TEXTURE_2D,I.__webglTexture,s.TEXTURE0+b)}function k(T,b){let I=n.get(T);T.version>0&&I.__version!==T.version?(function(X,W,J){if(W.image.length!==6)return;let ne=$(X,W),D=W.source;t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture,s.TEXTURE0+J);let te=n.get(D);if(D.version!==te.__version||ne===!0){t.activeTexture(s.TEXTURE0+J);let pe=Qe.getPrimaries(Qe.workingColorSpace),_e=W.colorSpace===ys?null:Qe.getPrimaries(W.colorSpace),se=W.colorSpace===ys||pe===_e?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,W.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),t.pixelStorei(s.UNPACK_ALIGNMENT,W.unpackAlignment),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ge=W.isCompressedTexture||W.image[0].isCompressedTexture,xe=W.image[0]&&W.image[0].isDataTexture,be=[];for(let Te=0;Te<6;Te++)be[Te]=Ge||xe?xe?W.image[Te].image:W.image[Te]:_(W.image[Te],!0,i.maxCubemapSize),be[Te]=L(W,be[Te]);let at=be[0],et=r.convert(W.format,W.colorSpace),ge=r.convert(W.type),Re=x(W.internalFormat,et,ge,W.normalized,W.colorSpace),je=W.isVideoTexture!==!0,wt=te.__version===void 0||ne===!0,lt=D.dataReady,_t,yt=P(W,at);if(q(s.TEXTURE_CUBE_MAP,W),W.isDepthTexture){if(Re=A(W.format===Ki,W.type),wt)if(je)t.texStorage2D(s.TEXTURE_CUBE_MAP,1,Re,at.width,at.height);else for(let Te=0;Te<6;Te++)t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,at.width,at.height,0,et,ge,null)}else if(Ge){je&&wt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Re,at.width,at.height);for(let Te=0;Te<6;Te++){_t=be[Te].mipmaps;for(let Ze=0;Ze<_t.length;Ze++){let $e=_t[Ze];W.format!==Ti?et!==null?je?lt&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,$e.width,$e.height,et,$e.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Re,$e.width,$e.height,0,$e.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,$e.width,$e.height,et,ge,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Re,$e.width,$e.height,0,et,ge,$e.data)}}}else{if(_t=W.mipmaps,je&&wt){_t.length>0&&yt++;let Te=Q(be[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,yt,Re,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(xe){je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,be[Te].width,be[Te].height,et,ge,be[Te].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,be[Te].width,be[Te].height,0,et,ge,be[Te].data);for(let Ze=0;Ze<_t.length;Ze++){let $e=_t[Ze].image[Te].image;je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,$e.width,$e.height,et,ge,$e.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Re,$e.width,$e.height,0,et,ge,$e.data)}}else{je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,et,ge,be[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,et,ge,be[Te]);for(let Ze=0;Ze<_t.length;Ze++){let $e=_t[Ze];je?lt&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,et,ge,$e.image[Te]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Re,et,ge,$e.image[Te])}}}y(W)&&W.mipmapsAutoUpdate===!0&&M(s.TEXTURE_CUBE_MAP),te.__version=D.version,W.onUpdate&&W.onUpdate(W)}X.__version=W.version})(I,T,b):t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+b)}let Y={[Om]:s.REPEAT,[kl]:s.CLAMP_TO_EDGE,[zm]:s.MIRRORED_REPEAT},re={[$i]:s.NEAREST,[Vm]:s.NEAREST_MIPMAP_NEAREST,[Bo]:s.NEAREST_MIPMAP_LINEAR,[En]:s.LINEAR,[Gl]:s.LINEAR_MIPMAP_NEAREST,[Zi]:s.LINEAR_MIPMAP_LINEAR},he={[$m]:s.NEVER,[rd]:s.ALWAYS,[Zm]:s.LESS,[id]:s.LEQUAL,[Jm]:s.EQUAL,[sd]:s.GEQUAL,[Km]:s.GREATER,[Qm]:s.NOTEQUAL};function q(T,b){if(b.type!==wi||e.has("OES_texture_float_linear")!==!1||b.magFilter!==En&&b.magFilter!==Gl&&b.magFilter!==Bo&&b.magFilter!==Zi&&b.minFilter!==En&&b.minFilter!==Gl&&b.minFilter!==Bo&&b.minFilter!==Zi||Ie("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(T,s.TEXTURE_WRAP_S,Y[b.wrapS]),s.texParameteri(T,s.TEXTURE_WRAP_T,Y[b.wrapT]),T!==s.TEXTURE_3D&&T!==s.TEXTURE_2D_ARRAY||s.texParameteri(T,s.TEXTURE_WRAP_R,Y[b.wrapR]),s.texParameteri(T,s.TEXTURE_MAG_FILTER,re[b.magFilter]),s.texParameteri(T,s.TEXTURE_MIN_FILTER,re[b.minFilter]),b.compareFunction&&(s.texParameteri(T,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(T,s.TEXTURE_COMPARE_FUNC,he[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===$i||b.minFilter!==Bo&&b.minFilter!==Zi||b.type===wi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");s.texParameterf(T,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,i.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function $(T,b){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",j),N(b));let X=b.source,W=f.get(X);W===void 0&&(W={},f.set(X,W));let J=(function(ne){let D=[];return D.push(ne.wrapS),D.push(ne.wrapT),D.push(ne.wrapR||0),D.push(ne.magFilter),D.push(ne.minFilter),D.push(ne.anisotropy),D.push(ne.internalFormat),D.push(ne.format),D.push(ne.type),D.push(ne.generateMipmaps),D.push(ne.mipmapsAutoUpdate),D.push(ne.premultiplyAlpha),D.push(ne.flipY),D.push(ne.unpackAlignment),D.push(ne.colorSpace),D.join()})(b);if(J!==T.__cacheKey){W[J]===void 0&&(W[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,I=!0),W[J].usedTimes++;let ne=W[T.__cacheKey];ne!==void 0&&(W[T.__cacheKey].usedTimes--,ne.usedTimes===0&&V(b)),T.__cacheKey=J,T.__webglTexture=W[J].texture}return I}function oe(T,b,I){return Math.floor(Math.floor(T/I)/b)}function ae(T,b,I){let X=s.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=s.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=s.TEXTURE_3D);let W=$(T,b),J=b.source;t.bindTexture(X,T.__webglTexture,s.TEXTURE0+I);let ne=n.get(J);if(J.version!==ne.__version||W===!0){if(t.activeTexture(s.TEXTURE0+I),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let ge=Qe.getPrimaries(Qe.workingColorSpace),Re=b.colorSpace===ys?null:Qe.getPrimaries(b.colorSpace),je=b.colorSpace===ys||ge===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;t.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(s.UNPACK_ALIGNMENT,b.unpackAlignment);let D=_(b.image,!1,i.maxTextureSize);D=L(b,D);let te=r.convert(b.format,b.colorSpace),pe=r.convert(b.type),_e,se=x(b.internalFormat,te,pe,b.normalized,b.colorSpace,b.isVideoTexture);q(X,b);let Ge=b.mipmaps,xe=b.isVideoTexture!==!0,be=ne.__version===void 0||W===!0,at=J.dataReady,et=P(b,D);if(b.isDepthTexture)se=A(b.format===Ki,b.type),be&&(xe?t.texStorage2D(s.TEXTURE_2D,1,se,D.width,D.height):t.texImage2D(s.TEXTURE_2D,0,se,D.width,D.height,0,te,pe,null));else if(b.isDataTexture)if(Ge.length>0){xe&&be&&t.texStorage2D(s.TEXTURE_2D,et,se,Ge[0].width,Ge[0].height);for(let ge=0,Re=Ge.length;ge<Re;ge++)_e=Ge[ge],xe?at&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,_e.width,_e.height,te,pe,_e.data):t.texImage2D(s.TEXTURE_2D,ge,se,_e.width,_e.height,0,te,pe,_e.data);b.generateMipmaps=!1}else xe?(be&&t.texStorage2D(s.TEXTURE_2D,et,se,D.width,D.height),at&&(function(ge,Re,je,wt){let lt=ge.updateRanges;if(lt.length===0)t.texSubImage2D(s.TEXTURE_2D,0,0,0,Re.width,Re.height,je,wt,Re.data);else{lt.sort(($e,Wt)=>$e.start-Wt.start);let _t=0;for(let $e=1;$e<lt.length;$e++){let Wt=lt[_t],zt=lt[$e],Tt=Wt.start+Wt.count,qt=oe(zt.start,Re.width,4),oi=oe(Wt.start,Re.width,4);zt.start<=Tt+1&&qt===oi&&oe(zt.start+zt.count-1,Re.width,4)===qt?Wt.count=Math.max(Wt.count,zt.start+zt.count-Wt.start):(++_t,lt[_t]=zt)}lt.length=_t+1;let yt=t.getParameter(s.UNPACK_ROW_LENGTH),Te=t.getParameter(s.UNPACK_SKIP_PIXELS),Ze=t.getParameter(s.UNPACK_SKIP_ROWS);t.pixelStorei(s.UNPACK_ROW_LENGTH,Re.width);for(let $e=0,Wt=lt.length;$e<Wt;$e++){let zt=lt[$e],Tt=Math.floor(zt.start/4),qt=Math.ceil(zt.count/4),oi=Tt%Re.width,G=Math.floor(Tt/Re.width),Ko=qt;t.pixelStorei(s.UNPACK_SKIP_PIXELS,oi),t.pixelStorei(s.UNPACK_SKIP_ROWS,G),t.texSubImage2D(s.TEXTURE_2D,0,oi,G,Ko,1,je,wt,Re.data)}ge.clearUpdateRanges(),t.pixelStorei(s.UNPACK_ROW_LENGTH,yt),t.pixelStorei(s.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(s.UNPACK_SKIP_ROWS,Ze)}})(b,D,te,pe)):t.texImage2D(s.TEXTURE_2D,0,se,D.width,D.height,0,te,pe,D.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,se,Ge[0].width,Ge[0].height,D.depth);for(let ge=0,Re=Ge.length;ge<Re;ge++)if(_e=Ge[ge],b.format!==Ti)if(te!==null)if(xe){if(at)if(b.layerUpdates.size>0){let je=md(_e.width,_e.height,b.format,b.type);for(let wt of b.layerUpdates){let lt=_e.data.subarray(wt*je/_e.data.BYTES_PER_ELEMENT,(wt+1)*je/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,wt,_e.width,_e.height,1,te,lt)}}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,_e.width,_e.height,D.depth,te,_e.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ge,se,_e.width,_e.height,D.depth,0,_e.data,0,0);else Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?at&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ge,0,0,0,_e.width,_e.height,D.depth,te,pe,_e.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ge,se,_e.width,_e.height,D.depth,0,te,pe,_e.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&be&&t.texStorage2D(s.TEXTURE_2D,et,se,Ge[0].width,Ge[0].height);for(let ge=0,Re=Ge.length;ge<Re;ge++)_e=Ge[ge],b.format!==Ti?te!==null?xe?at&&t.compressedTexSubImage2D(s.TEXTURE_2D,ge,0,0,_e.width,_e.height,te,_e.data):t.compressedTexImage2D(s.TEXTURE_2D,ge,se,_e.width,_e.height,0,_e.data):Ie("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?at&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,_e.width,_e.height,te,pe,_e.data):t.texImage2D(s.TEXTURE_2D,ge,se,_e.width,_e.height,0,te,pe,_e.data)}else if(b.isDataArrayTexture)if(xe){if(be&&t.texStorage3D(s.TEXTURE_2D_ARRAY,et,se,D.width,D.height,D.depth),at)if(b.layerUpdates.size>0){let ge=md(D.width,D.height,b.format,b.type);for(let Re of b.layerUpdates){let je=D.data.subarray(Re*ge/D.data.BYTES_PER_ELEMENT,(Re+1)*ge/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Re,D.width,D.height,1,te,pe,je)}b.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,te,pe,D.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,se,D.width,D.height,D.depth,0,te,pe,D.data);else if(b.isData3DTexture)xe?(be&&t.texStorage3D(s.TEXTURE_3D,et,se,D.width,D.height,D.depth),at&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,te,pe,D.data)):t.texImage3D(s.TEXTURE_3D,0,se,D.width,D.height,D.depth,0,te,pe,D.data);else if(b.isFramebufferTexture){if(be)if(xe)t.texStorage2D(s.TEXTURE_2D,et,se,D.width,D.height);else{let ge=D.width,Re=D.height;for(let je=0;je<et;je++)t.texImage2D(s.TEXTURE_2D,je,se,ge,Re,0,te,pe,null),ge>>=1,Re>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in s){let ge=s.canvas;if(ge.hasAttribute("layoutsubtree")||ge.setAttribute("layoutsubtree","true"),D.parentNode!==ge)return ge.appendChild(D),u.add(b),ge.onpaint=Re=>{let je=Re.changedElements;for(let wt of u)je.includes(wt.image)&&(wt.needsUpdate=!0)},void ge.requestPaint();if(s.texElementImage2D.length===3)s.texElementImage2D(s.TEXTURE_2D,s.RGBA8,D);else{let je=s.RGBA,wt=s.RGBA,lt=s.UNSIGNED_BYTE;s.texElementImage2D(s.TEXTURE_2D,0,je,wt,lt,D)}s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(xe&&be){let ge=Q(Ge[0]);t.texStorage2D(s.TEXTURE_2D,et,se,ge.width,ge.height)}for(let ge=0,Re=Ge.length;ge<Re;ge++)_e=Ge[ge],xe?at&&t.texSubImage2D(s.TEXTURE_2D,ge,0,0,te,pe,_e):t.texImage2D(s.TEXTURE_2D,ge,se,te,pe,_e);b.generateMipmaps=!1}else if(xe){if(be){let ge=Q(D);t.texStorage2D(s.TEXTURE_2D,et,se,ge.width,ge.height)}at&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,te,pe,D)}else t.texImage2D(s.TEXTURE_2D,0,se,te,pe,D);y(b)&&b.mipmapsAutoUpdate===!0&&M(X),ne.__version=J.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function me(T,b,I,X,W,J){let ne=r.convert(I.format,I.colorSpace),D=r.convert(I.type),te=x(I.internalFormat,ne,D,I.normalized,I.colorSpace),pe=n.get(b),_e=n.get(I);if(_e.__renderTarget=b,!pe.__hasExternalTextures){let se=Math.max(1,b.width>>J),Ge=Math.max(1,b.height>>J);W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?t.texImage3D(W,J,te,se,Ge,b.depth,0,ne,D,null):t.texImage2D(W,J,te,se,Ge,0,ne,D,null)}t.bindFramebuffer(s.FRAMEBUFFER,T),ce(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,X,W,_e.__webglTexture,0,ie(b)):(W===s.TEXTURE_2D||W>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,X,W,_e.__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function ue(T,b,I){if(s.bindRenderbuffer(s.RENDERBUFFER,T),b.depthBuffer){let X=b.depthTexture,W=X&&X.isDepthTexture?X.type:null,J=A(b.stencilBuffer,W),ne=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;ce(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie(b),J,b.width,b.height):I?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie(b),J,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,J,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,ne,s.RENDERBUFFER,T)}else{let X=b.textures;for(let W=0;W<X.length;W++){let J=X[W],ne=r.convert(J.format,J.colorSpace),D=r.convert(J.type),te=x(J.internalFormat,ne,D,J.normalized,J.colorSpace);ce(b)?a.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ie(b),te,b.width,b.height):I?s.renderbufferStorageMultisample(s.RENDERBUFFER,ie(b),te,b.width,b.height):s.renderbufferStorage(s.RENDERBUFFER,te,b.width,b.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Ae(T,b,I){let X=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(s.FRAMEBUFFER,T),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let W=n.get(b.depthTexture);W.__renderTarget=b;let J=X?b.depthTexture.image[0]:b.depthTexture.image;W.__webglTexture&&J.width===b.width&&J.height===b.height||(J.width=b.width,J.height=b.height,b.depthTexture.needsUpdate=!0),X?k(b.depthTexture,0):z(b.depthTexture,0);let ne=W.__webglTexture,D=ie(b),te=X?s.TEXTURE_CUBE_MAP_POSITIVE_X+I:s.TEXTURE_2D,pe=b.depthTexture.format===Ki?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(b.depthTexture.format===vr)ce(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,te,ne,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,pe,te,ne,0);else{if(b.depthTexture.format!==Ki)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");ce(b)?a.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,te,ne,0,D):s.framebufferTexture2D(s.FRAMEBUFFER,pe,te,ne,0)}}function Le(T){let b=n.get(T),I=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let X=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let W=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",W)};X.addEventListener("dispose",W),b.__depthDisposeCallback=W}b.__boundDepthTexture=X}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(I)for(let X=0;X<6;X++)Ae(b.__webglFramebuffer[X],T,X);else T.texture.mipmaps.length>0?Ae(b.__webglFramebuffer[0],T,0):Ae(b.__webglFramebuffer,T,0);else if(I){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=s.createRenderbuffer(),ue(b.__webglDepthbuffer[X],T,!1);else{let W=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=b.__webglDepthbuffer[X];s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,W,s.RENDERBUFFER,J)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(s.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=s.createRenderbuffer(),ue(b.__webglDepthbuffer,T,!1);else{let X=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=b.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,X,s.RENDERBUFFER,W)}t.bindFramebuffer(s.FRAMEBUFFER,null)}let Fe=[];function ie(T){return Math.min(i.maxSamples,T.samples)}function ce(T){let b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function L(T,b){let I=T.colorSpace,X=T.format,W=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==$l&&I!==ys&&(Qe.getTransfer(I)===ht?X===Ti&&W===Bn||Ie("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",I)),b}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=O;return T>=i.maxTextures&&Ie("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+i.maxTextures),O+=1,T},this.resetTextureUnits=function(){O=0},this.getTextureUnits=function(){return O},this.setTextureUnits=function(T){O=T},this.setTexture2D=z,this.setTexture2DArray=function(T,b){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?ae(I,T,b):(T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(s.TEXTURE_2D_ARRAY,I.__webglTexture,s.TEXTURE0+b))},this.setTexture3D=function(T,b){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?ae(I,T,b):t.bindTexture(s.TEXTURE_3D,I.__webglTexture,s.TEXTURE0+b)},this.setTextureCube=k,this.rebindTextures=function(T,b,I){let X=n.get(T);b!==void 0&&me(X.__webglFramebuffer,T,T.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),I!==void 0&&Le(T)},this.setupRenderTarget=function(T){let b=T.texture,I=n.get(T),X=n.get(b);T.addEventListener("dispose",B),N(T);let W=T.textures,J=T.isWebGLCubeRenderTarget===!0,ne=W.length>1;if(ne||(X.__webglTexture===void 0&&(X.__webglTexture=s.createTexture()),X.__version=b.version,o.memory.textures++),J){I.__webglFramebuffer=[];for(let D=0;D<6;D++)if(b.mipmaps.length>0){I.__webglFramebuffer[D]=[];for(let te=0;te<b.mipmaps.length;te++)I.__webglFramebuffer[D][te]=s.createFramebuffer()}else I.__webglFramebuffer[D]=s.createFramebuffer()}else{if(b.mipmaps.length>0){I.__webglFramebuffer=[];for(let D=0;D<b.mipmaps.length;D++)I.__webglFramebuffer[D]=s.createFramebuffer()}else I.__webglFramebuffer=s.createFramebuffer();if(ne)for(let D=0,te=W.length;D<te;D++){let pe=n.get(W[D]);pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture(),o.memory.textures++)}if(T.samples>0&&ce(T)===!1){I.__webglMultisampledFramebuffer=s.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let D=0;D<W.length;D++){let te=W[D];I.__webglColorRenderbuffer[D]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,I.__webglColorRenderbuffer[D]);let pe=r.convert(te.format,te.colorSpace),_e=r.convert(te.type),se=x(te.internalFormat,pe,_e,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),Ge=ie(T);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ge,se,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+D,s.RENDERBUFFER,I.__webglColorRenderbuffer[D])}s.bindRenderbuffer(s.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(I.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(J){t.bindTexture(s.TEXTURE_CUBE_MAP,X.__webglTexture),q(s.TEXTURE_CUBE_MAP,b);for(let D=0;D<6;D++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)me(I.__webglFramebuffer[D][te],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+D,te);else me(I.__webglFramebuffer[D],T,b,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);y(b)?M(s.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let D=0,te=W.length;D<te;D++){let pe=W[D],_e=n.get(pe),se=s.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(se,_e.__webglTexture),q(se,pe),me(I.__webglFramebuffer,T,pe,s.COLOR_ATTACHMENT0+D,se,0),y(pe)&&M(se)}t.unbindTexture()}else{let D=s.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(D=T.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(D,X.__webglTexture),q(D,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)me(I.__webglFramebuffer[te],T,b,s.COLOR_ATTACHMENT0,D,te);else me(I.__webglFramebuffer,T,b,s.COLOR_ATTACHMENT0,D,0);y(b)?M(D):b.mipmaps.length>0&&s.texParameteri(D,s.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Le(T)},this.updateRenderTargetMipmap=function(T){let b=T.textures;for(let I=0,X=b.length;I<X;I++){let W=b[I];if(y(W)&&W.mipmapsAutoUpdate===!0){let J=S(T),ne=n.get(W).__webglTexture;t.bindTexture(J,ne),M(J),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(ce(T)===!1){let b=T.textures,I=T.width,X=T.height,W=s.COLOR_BUFFER_BIT,J=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ne=n.get(T),D=b.length>1;if(D)for(let te=0;te<b.length;te++)t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let te=0;te<b.length;te++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(W|=s.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(W|=s.STENCIL_BUFFER_BIT)),D){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ne.__webglColorRenderbuffer[te]);let pe=n.get(b[te]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,pe,0)}s.blitFramebuffer(0,0,I,X,0,0,I,X,W,s.NEAREST),l===!0&&(Fe.length=0,Fe.push(s.COLOR_ATTACHMENT0+te),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Fe.push(J),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),D)for(let te=0;te<b.length;te++){t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.RENDERBUFFER,ne.__webglColorRenderbuffer[te]);let pe=n.get(b[te]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ne.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+te,s.TEXTURE_2D,pe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let b=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=Le,this.setupFrameBufferTexture=me,this.useMultisampledRTT=ce,this.dispose=function(){for(let T of d){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?U(b):F(b))}d.clear(),u.clear()}}function Yw(s,e){return{convert:function(t,n=ys){let i,r=Qe.getTransfer(n);if(t===Bn)return s.UNSIGNED_BYTE;if(t===xu)return s.UNSIGNED_SHORT_4_4_4_4;if(t===Su)return s.UNSIGNED_SHORT_5_5_5_1;if(t===Hm)return s.UNSIGNED_INT_5_9_9_9_REV;if(t===Wm)return s.UNSIGNED_INT_10F_11F_11F_REV;if(t===km)return s.BYTE;if(t===Gm)return s.SHORT;if(t===Uo)return s.UNSIGNED_SHORT;if(t===yu)return s.INT;if(t===Ji)return s.UNSIGNED_INT;if(t===wi)return s.FLOAT;if(t===ni)return s.HALF_FLOAT;if(t===qm)return s.ALPHA;if(t===jm)return s.RGB;if(t===Ti)return s.RGBA;if(t===vr)return s.DEPTH_COMPONENT;if(t===Ki)return s.DEPTH_STENCIL;if(t===Xm)return s.RED;if(t===Mu)return s.RED_INTEGER;if(t===_s)return s.RG;if(t===bu)return s.RG_INTEGER;if(t===wu)return s.RGBA_INTEGER;if(t===Hl||t===Wl||t===ql||t===jl)if(r===ht){if(i=e.get("WEBGL_compressed_texture_s3tc_srgb"),i===null)return null;if(t===Hl)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Wl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ql)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===jl)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(i=e.get("WEBGL_compressed_texture_s3tc"),i===null)return null;if(t===Hl)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Wl)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ql)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===jl)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Tu||t===Eu||t===Au||t===Cu){if(i=e.get("WEBGL_compressed_texture_pvrtc"),i===null)return null;if(t===Tu)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Eu)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Au)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Cu)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Ru||t===Pu||t===Iu||t===Lu||t===Nu||t===Xl||t===Du){if(i=e.get("WEBGL_compressed_texture_etc"),i===null)return null;if(t===Ru||t===Pu)return r===ht?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(t===Iu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(t===Lu)return i.COMPRESSED_R11_EAC;if(t===Nu)return i.COMPRESSED_SIGNED_R11_EAC;if(t===Xl)return i.COMPRESSED_RG11_EAC;if(t===Du)return i.COMPRESSED_SIGNED_RG11_EAC}if(t===Fu||t===Bu||t===Uu||t===Ou||t===zu||t===Vu||t===ku||t===Gu||t===Hu||t===Wu||t===qu||t===ju||t===Xu||t===Yu){if(i=e.get("WEBGL_compressed_texture_astc"),i===null)return null;if(t===Fu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Bu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Uu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Ou)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===zu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Vu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===ku)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Gu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Hu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Wu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===qu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===ju)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Xu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Yu)return r===ht?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===$u||t===Zu||t===Ju){if(i=e.get("EXT_texture_compression_bptc"),i===null)return null;if(t===$u)return r===ht?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Zu)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ju)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Ku||t===Qu||t===Yl||t===ed){if(i=e.get("EXT_texture_compression_rgtc"),i===null)return null;if(t===Ku)return i.COMPRESSED_RED_RGTC1_EXT;if(t===Qu)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Yl)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===ed)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===vs?s.UNSIGNED_INT_24_8:s[t]!==void 0?s[t]:null}}}var $w=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Zw=`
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

}`,Rd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new So(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Qn({vertexShader:$w,fragmentShader:Zw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ft(new Kn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Pd=class extends Zn{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,p=null,f=null,d=null,v=typeof XRWebGLBinding<"u",g=new Rd,m={},_=t.getContextAttributes(),y=null,M=null,S=[],x=[],A=new le,P=null,N=null,C=new tn;C.viewport=new ct;let j=new tn;j.viewport=new ct;let B=[C,j],F=new Bl,U=null,V=null;function O(q){let $=x.indexOf(q.inputSource);if($===-1)return;let oe=S[$];oe!==void 0&&(oe.update(q.inputSource,q.frame,c||o),oe.dispatchEvent({type:q.type,data:q.inputSource}))}function z(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",k);for(let q=0;q<S.length;q++){let $=x[q];$!==null&&(x[q]=null,S[q].disconnect($))}U=null,V=null,g.reset();for(let q in m)delete m[q];if(e.setRenderTarget(y),f=null,p=null,u=null,i=null,M=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(A.width,A.height,!1),N!==null){let q=N.camera;q.fov=N.fov,q.zoom=N.zoom,q.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}function k(q){for(let $=0;$<q.removed.length;$++){let oe=q.removed[$],ae=x.indexOf(oe);ae>=0&&(x[ae]=null,S[ae].disconnect(oe))}for(let $=0;$<q.added.length;$++){let oe=q.added[$],ae=x.indexOf(oe);if(ae===-1){for(let ue=0;ue<S.length;ue++){if(ue>=x.length){x.push(oe),ae=ue;break}if(x[ue]===null){x[ue]=oe,ae=ue;break}}if(ae===-1)break}let me=S[ae];me&&me.connect(oe)}}function Y(q,$){$===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices($.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let $=S[q];return $===void 0&&($=new nr,S[q]=$),$.getTargetRaySpace()},this.getControllerGrip=function(q){let $=S[q];return $===void 0&&($=new nr,S[q]=$),$.getGripSpace()},this.getHand=function(q){let $=S[q];return $===void 0&&($=new nr,S[q]=$),$.getHandSpace()},this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&Ie("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){a=q,n.isPresenting===!0&&Ie("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(i,t)),u},this.getFrame=function(){return d},this.getSession=function(){return i},this.setSession=async function(q){if(i=q,i!==null){if(y=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",z),i.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,oe=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?Ki:vr,oe=_.stencil?vs:Ji);let me={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),p=u.createProjectionLayer(me),i.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),M=new fn(p.textureWidth,p.textureHeight,{format:Ti,type:Bn,depthTexture:new Mi(p.textureWidth,p.textureHeight,oe,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,$),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new fn(f.framebufferWidth,f.framebufferHeight,{format:Ti,type:Bn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),he.setContext(i),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(q){if(i===null)return;let $=q.near,oe=q.far;g.texture!==null&&(g.depthNear>0&&($=g.depthNear),g.depthFar>0&&(oe=g.depthFar)),F.near=j.near=C.near=$,F.far=j.far=C.far=oe,U===F.near&&V===F.far||(i.updateRenderState({depthNear:F.near,depthFar:F.far}),U=F.near,V=F.far),F.layers.mask=6|q.layers.mask,C.layers.mask=-5&F.layers.mask,j.layers.mask=-3&F.layers.mask;let ae=q.parent,me=F.cameras;Y(F,ae);for(let ue=0;ue<me.length;ue++)Y(me[ue],ae);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&q.isPerspectiveCamera&&(N={camera:q,fov:q.fov,zoom:q.zoom}),(function(ue,Ae,Le){Le===null?ue.matrix.copy(Ae.matrixWorld):(ue.matrix.copy(Le.matrixWorld),ue.matrix.invert(),ue.matrix.multiply(Ae.matrixWorld)),ue.matrix.decompose(ue.position,ue.quaternion,ue.scale),ue.updateMatrixWorld(!0),ue.projectionMatrix.copy(Ae.projectionMatrix),ue.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ue.isPerspectiveCamera&&(ue.fov=2*Qs*Math.atan(1/ue.projectionMatrix.elements[5]),ue.zoom=1)})(q,F,ae)},this.getCamera=function(){return F},this.getFoveation=function(){if(p!==null||f!==null)return l},this.setFoveation=function(q){l=q,p!==null&&(p.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(F)},this.getCameraTexture=function(q){return m[q]};let re=null,he=new Ng;he.setAnimationLoop(function(q,$){if(h=$.getViewerPose(c||o),d=$,h!==null){let oe=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ae=!1;oe.length!==F.cameras.length&&(F.cameras.length=0,ae=!0);for(let ue=0;ue<oe.length;ue++){let Ae=oe[ue],Le=null;if(f!==null)Le=f.getViewport(Ae);else{let ie=u.getViewSubImage(p,Ae);Le=ie.viewport,ue===0&&(e.setRenderTargetTextures(M,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(M))}let Fe=B[ue];Fe===void 0&&(Fe=new tn,Fe.layers.enable(ue),Fe.viewport=new ct,B[ue]=Fe),Fe.matrix.fromArray(Ae.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ae.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Le.x,Le.y,Le.width,Le.height),ue===0&&(F.matrix.copy(Fe.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ae===!0&&F.cameras.push(Fe)}let me=i.enabledFeatures;if(me&&me.includes("depth-sensing")&&i.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ue=u.getDepthInformation(oe[0]);ue&&ue.isValid&&ue.texture&&g.init(ue,i.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ue=0;ue<oe.length;ue++){let Ae=oe[ue].camera;if(Ae){let Le=m[Ae];Le||(Le=new So,m[Ae]=Le);let Fe=u.getCameraImage(Ae);Le.sourceTexture=Fe}}}}for(let oe=0;oe<S.length;oe++){let ae=x[oe],me=S[oe];ae!==null&&me!==void 0&&me.update(ae,$,c||o)}re&&re(q,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),d=null}),this.setAnimationLoop=function(q){re=q},this.dispose=function(){}}},Jw=new Ve,kg=new Oe;function Kw(s,e){function t(i,r){i.matrixAutoUpdate===!0&&i.updateMatrix(),r.value.copy(i.matrix)}function n(i,r){i.opacity.value=r.opacity,r.color&&i.diffuse.value.copy(r.color),r.emissive&&i.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(i.map.value=r.map,t(r.map,i.mapTransform)),r.alphaMap&&(i.alphaMap.value=r.alphaMap,t(r.alphaMap,i.alphaMapTransform)),r.bumpMap&&(i.bumpMap.value=r.bumpMap,t(r.bumpMap,i.bumpMapTransform),i.bumpScale.value=r.bumpScale,r.side===$t&&(i.bumpScale.value*=-1)),r.normalMap&&(i.normalMap.value=r.normalMap,t(r.normalMap,i.normalMapTransform),i.normalScale.value.copy(r.normalScale),r.side===$t&&i.normalScale.value.negate()),r.displacementMap&&(i.displacementMap.value=r.displacementMap,t(r.displacementMap,i.displacementMapTransform),i.displacementScale.value=r.displacementScale,i.displacementBias.value=r.displacementBias),r.emissiveMap&&(i.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,i.emissiveMapTransform)),r.specularMap&&(i.specularMap.value=r.specularMap,t(r.specularMap,i.specularMapTransform)),r.alphaTest>0&&(i.alphaTest.value=r.alphaTest);let o=e.get(r),a=o.envMap,l=o.envMapRotation;a&&(i.envMap.value=a,i.envMapRotation.value.setFromMatrix4(Jw.makeRotationFromEuler(l)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&i.envMapRotation.value.premultiply(kg),i.reflectivity.value=r.reflectivity,i.ior.value=r.ior,i.refractionRatio.value=r.refractionRatio),r.lightMap&&(i.lightMap.value=r.lightMap,i.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,i.lightMapTransform)),r.aoMap&&(i.aoMap.value=r.aoMap,i.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,i.aoMapTransform))}return{refreshFogUniforms:function(i,r){r.color.getRGB(i.fogColor.value,pd(s)),r.isFog?(i.fogNear.value=r.near,i.fogFar.value=r.far):r.isFogExp2&&(i.fogDensity.value=r.density)},refreshMaterialUniforms:function(i,r,o,a,l){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?n(i,r):r.isMeshLambertMaterial?(n(i,r),r.envMap&&(i.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(n(i,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(i,r)):r.isMeshPhongMaterial?(n(i,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(i,r),r.envMap&&(i.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(n(i,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(i,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===$t&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(i,r,l)):r.isMeshMatcapMaterial?(n(i,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(i,r)):r.isMeshDepthMaterial?n(i,r):r.isMeshDistanceMaterial?(n(i,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(i,r)):r.isMeshNormalMaterial?n(i,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(i,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(i,r)):r.isPointsMaterial?(function(c,h,u,p){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*p,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r,o,a):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(i,r):r.isShadowMaterial?(i.color.value.copy(r.color),i.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function Qw(s,e,t,n){let i={},r={};function o(u,p,f,d){if((function(v,g,m,_){let y=v.value,M=g+"_"+m;if(Array.isArray(y)){_[M]===void 0&&(_[M]=[]);let S=_[M],x=!1;for(let A=0;A<y.length;A++)l(y[A],S,A)===!0&&(x=!0);return x}return l(y,_,M)})(u,p,f,d)===!0){let v=u.__offset,g=u.value;if(Array.isArray(g)){let m=0;for(let _=0;_<g.length;_++){let y=g[_],M=c(y,!0);a(y,u.__data,m),m+=M.storage/Float32Array.BYTES_PER_ELEMENT}}else a(g,u.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,v,u.__data)}}function a(u,p,f){typeof u=="number"||typeof u=="boolean"?p[f]=u:u.isMatrix3?(p[f]=u.elements[0],p[f+1]=u.elements[1],p[f+2]=u.elements[2],p[f+3]=0,p[f+4]=u.elements[3],p[f+5]=u.elements[4],p[f+6]=u.elements[5],p[f+7]=0,p[f+8]=u.elements[6],p[f+9]=u.elements[7],p[f+10]=u.elements[8],p[f+11]=0):ArrayBuffer.isView(u)?p.set(u.subarray(0,p.length-f),f):u.toArray(p,f)}function l(u,p,f){if(p[f]===void 0)return typeof u=="number"||typeof u=="boolean"?p[f]=u:ArrayBuffer.isView(u)?p[f]=u.slice():p[f]=u.clone(),!0;{let d=p[f];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return p[f]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,p){let f={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(f.boundary=4,f.storage=4):u.isVector2?(f.boundary=8,f.storage=8):u.isVector3||u.isColor?(f.boundary=16,f.storage=12):u.isVector4?(f.boundary=16,f.storage=16):u.isMatrix3?(f.boundary=16,f.storage=48):u.isMatrix4?(f.boundary=16,f.storage=64):u.isTexture?Ie("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(f.boundary=16,f.storage=u.byteLength):Ie("WebGLRenderer: Unsupported uniform value type.",u),p===!0&&(f.boundary=16,f.storage=16*Math.ceil(f.storage/16)),f}function h(u){let p=u.target;p.removeEventListener("dispose",h),s.deleteBuffer(i[p.id]),delete i[p.id],delete r[p.id]}return{bind:function(u,p){let f=p.program;n.uniformBlockBinding(u,f,i[u.id])},update:function(u,p){let f=i[u.id];f===void 0&&((function(g){let m=g.uniforms,_=0,y=16;for(let S=0,x=m.length;S<x;S++){let A=Array.isArray(m[S])?m[S]:[m[S]];for(let P=0,N=A.length;P<N;P++){let C=A[P],j=Array.isArray(C.value)?C.value:[C.value],B=Array.isArray(m[S])||Array.isArray(C.value),F=_;for(let V=0,O=j.length;V<O;V++){let z=c(j[V],B),k=_%y,Y=k%z.boundary,re=k+Y;_+=Y,re!==0&&y-re<z.storage&&(_+=y-re),V===0&&(F=_),_+=z.storage}let U=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new U((_-F)/Float32Array.BYTES_PER_ELEMENT),C.__offset=F}}let M=_%y;M>0&&(_+=y-M),g.__size=_,g.__cache={}})(u),f=(function(g){let m=s.createBuffer(),_=g.__size,y=g.usage;return s.bindBuffer(s.UNIFORM_BUFFER,m),s.bufferData(s.UNIFORM_BUFFER,_,y),s.bindBuffer(s.UNIFORM_BUFFER,null),m})(u),i[u.id]=f,u.addEventListener("dispose",h));let d=p.program;n.updateUBOMapping(u,d);let v=e.render.frame;r[u.id]!==v&&((function(g){let m=i[g.id],_=g.uniforms,y=g.__cache;s.bindBuffer(s.UNIFORM_BUFFER,m);for(let M=0,S=_.length;M<S;M++){let x=_[M];if(Array.isArray(x))for(let A=0,P=x.length;A<P;A++)o(x[A],M,A,y);else o(x,M,0,y)}s.bindBuffer(s.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in i)s.deleteBuffer(i[u]);i={},r={}}}}kg.set(-1,0,0,0,1,0,0,0,1);var eT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ii=null;function tT(){return ii===null&&(ii=new go(eT,16,16,_s,ni),ii.name="DFG_LUT",ii.minFilter=En,ii.magFilter=En,ii.wrapS=kl,ii.wrapT=kl,ii.generateMipmaps=!1,ii.needsUpdate=!0),ii}var tc=class{constructor(e={}){let{canvas:t=eg(),context:n=null,depth:i=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:p=!1,outputBufferType:f=Bn}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=f,g=new Set([wu,bu,Mu]),m=new Set([Bn,Ji,Uo,vs,xu,Su]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},S=null,x=null,A=[],P=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,j=!1,B=null,F=null,U=null,V=null;this._outputColorSpace=xs;let O=0,z=0,k=null,Y=-1,re=null,he=new ct,q=new ct,$=null,oe=new We(0),ae=0,me=t.width,ue=t.height,Ae=1,Le=null,Fe=null,ie=new ct(0,0,me,ue),ce=new ct(0,0,me,ue),L=!1,Q=new ji,T=new _o,b=!1,I=!1,X=new Ve,W=new R,J=new ct,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function te(){return k===null?Ae:1}let pe,_e,se,Ge,xe,be,at,et,ge,Re,je,wt,lt,_t,yt,Te,Ze,$e,Wt,zt,Tt,qt,oi,G=n;function Ko(E,H){return t.getContext(E,H)}try{let E={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",kc,!1),t.addEventListener("webglcontextrestored",Gc,!1),t.addEventListener("webglcontextcreationerror",Hc,!1),G===null){let H="webgl2";if(G=Ko(H,E),G===null)throw Ko(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Vc()}catch(E){throw t.removeEventListener("webglcontextlost",kc,!1),t.removeEventListener("webglcontextrestored",Gc,!1),t.removeEventListener("webglcontextcreationerror",Hc,!1),De("WebGLRenderer: "+E.message),E}function Vc(){pe=new pb(G),pe.init(),Tt=new Yw(G,pe),_e=new rb(G,pe,e,Tt),se=new jw(G,pe),_e.reversedDepthBuffer&&p&&se.buffers.depth.setReversed(!0),F=G.createFramebuffer(),U=G.createFramebuffer(),V=G.createFramebuffer(),Ge=new gb(G),xe=new Lw,be=new Xw(G,pe,se,xe,_e,Tt,Ge),at=new db(C),et=new S1(G),qt=new ib(G,et),ge=new fb(G,et,Ge,qt),Re=new _b(G,ge,et,qt,Ge),$e=new vb(G,_e,be),yt=new ob(xe),je=new Iw(C,at,pe,_e,qt,yt),wt=new Kw(C,xe),lt=new Dw,_t=new Vw(pe),Ze=new nb(C,at,se,Re,d,l),Te=new qw(C,Re,_e),oi=new Qw(G,Ge,_e,se),Wt=new sb(G,pe,Ge),zt=new mb(G,pe,Ge),Ge.programs=je.programs,C.capabilities=_e,C.extensions=pe,C.properties=xe,C.renderLists=lt,C.shadowMap=Te,C.state=se,C.info=Ge}v!==Bn&&(N=new xb(v,t.width,t.height,a,i,r));let Pt=new Pd(C,G);function kc(E){E.preventDefault(),lo("WebGLRenderer: Context Lost."),j=!0}function Gc(){lo("WebGLRenderer: Context Restored."),j=!1;let E=Ge.autoReset,H=Te.enabled,Z=Te.autoUpdate,ee=Te.needsUpdate,K=Te.type;Vc(),Ge.autoReset=E,Te.enabled=H,Te.autoUpdate=Z,Te.needsUpdate=ee,Te.type=K}function Hc(E){De("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Tp(E){let H=E.target;H.removeEventListener("dispose",Tp),(function(Z){(function(ee){let K=xe.get(ee).programs;K!==void 0&&(K.forEach(function(de){je.releaseProgram(de)}),ee.isShaderMaterial&&je.releaseShaderCache(ee))})(Z),xe.remove(Z)})(H)}function Ep(E,H,Z,ee){B!==null&&E.isNodeMaterial&&B.setObject(ee,E),b===!0&&yt.setState(E,Z,!1),E.transparent===!0&&E.side===ei&&E.forceSinglePass===!1?(E.side=$t,E.needsUpdate=!0,Ir(E,H,ee),E.side=fr,E.needsUpdate=!0,Ir(E,H,ee),E.side=ei):Ir(E,H,ee)}this.xr=Pt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let E=pe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=pe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(E){E!==void 0&&(Ae=E,this.setSize(me,ue,!1))},this.getSize=function(E){return E.set(me,ue)},this.setSize=function(E,H,Z=!0){Pt.isPresenting?Ie("WebGLRenderer: Can't change size while VR device is presenting."):(me=E,ue=H,t.width=Math.floor(E*Ae),t.height=Math.floor(H*Ae),Z===!0&&(t.style.width=E+"px",t.style.height=H+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,E,H))},this.getDrawingBufferSize=function(E){return E.set(me*Ae,ue*Ae).floor()},this.setDrawingBufferSize=function(E,H,Z){me=E,ue=H,Ae=Z,t.width=Math.floor(E*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,E,H)},this.setEffects=function(E){if(v!==Bn){if(E){for(let H=0;H<E.length;H++)if(E[H].isOutputPass===!0){Ie("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(E||[])}else De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(E){return E.copy(he)},this.getViewport=function(E){return E.copy(ie)},this.setViewport=function(E,H,Z,ee){E.isVector4?ie.set(E.x,E.y,E.z,E.w):ie.set(E,H,Z,ee),se.viewport(he.copy(ie).multiplyScalar(te()).round())},this.getScissor=function(E){return E.copy(ce)},this.setScissor=function(E,H,Z,ee){E.isVector4?ce.set(E.x,E.y,E.z,E.w):ce.set(E,H,Z,ee),se.scissor(q.copy(ce).multiplyScalar(te()).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(E){se.setScissorTest(L=E)},this.setOpaqueSort=function(E){Le=E},this.setTransparentSort=function(E){Fe=E},this.getClearColor=function(E){return E.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(E=!0,H=!0,Z=!0){let ee=0;if(E){let K=!1;if(k!==null){let de=k.texture.format;K=g.has(de)}if(K){let de=k.texture.type,ye=m.has(de),Se=Ze.getClearColor(),we=Ze.getClearAlpha(),Pe=Se.r,nt=Se.g,it=Se.b;ye?(_[0]=Pe,_[1]=nt,_[2]=it,_[3]=we,G.clearBufferuiv(G.COLOR,0,_)):(y[0]=Pe,y[1]=nt,y[2]=it,y[3]=we,G.clearBufferiv(G.COLOR,0,y))}else ee|=G.COLOR_BUFFER_BIT}H&&(ee|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(ee|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&G.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),B=E},this.dispose=function(){t.removeEventListener("webglcontextlost",kc,!1),t.removeEventListener("webglcontextrestored",Gc,!1),t.removeEventListener("webglcontextcreationerror",Hc,!1),Ze.dispose(),lt.dispose(),_t.dispose(),be.dispose(),xe.dispose(),at.dispose(),Re.dispose(),ge.dispose(),qt.dispose(),oi.dispose(),je.dispose(),Pt.dispose(),Pt.removeEventListener("sessionstart",Ap),Pt.removeEventListener("sessionend",Cp),is.stop()},this.renderBufferDirect=function(E,H,Z,ee,K,de){H===null&&(H=ne);let ye=K.isMesh&&K.matrixWorld.determinantAffine()<0,Se=(function(Ke,mt,Gt,Be,ke){mt.isScene!==!0&&(mt=ne),be.resetTextureUnits();let Rn=mt.fog,jc=Be.isMeshStandardMaterial||Be.isMeshLambertMaterial||Be.isMeshPhongMaterial?mt.environment:null,Lr=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qe.workingColorSpace,Nr=Be.isMeshStandardMaterial||Be.isMeshLambertMaterial&&!Be.envMap||Be.isMeshPhongMaterial&&!Be.envMap,Vn=at.get(Be.envMap||jc,Nr),Ts=Be.vertexColors===!0&&!!Gt.attributes.color&&Gt.attributes.color.itemSize===4,ai=!!Gt.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),Xc=!!Gt.morphAttributes.position,Es=!!Gt.morphAttributes.normal,yv=!!Gt.morphAttributes.color,Yc=ti;Be.toneMapped&&(k!==null&&k.isXRRenderTarget!==!0||(Yc=C.toneMapping));let Bp=Gt.morphAttributes.position||Gt.morphAttributes.normal||Gt.morphAttributes.color,xv=Bp!==void 0?Bp.length:0,qe=xe.get(Be),li=x.state.lights;if(b===!0&&(I===!0||Ke!==re)){let ut=Ke===re&&Be.id===Y;yt.setState(Be,Ke,ut)}let Pn=!1,$c=!1;Be.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==li.state.version||ke.isBatchedMesh&&qe.batching===!1?Pn=!0:ke.isBatchedMesh||qe.batching!==!0?ke.isBatchedMesh&&qe.batchingColor===!0&&ke._colorsTexture===null||ke.isBatchedMesh&&qe.batchingColor===!1&&ke._colorsTexture!==null||ke.isInstancedMesh&&qe.instancing===!1?Pn=!0:ke.isInstancedMesh||qe.instancing!==!0?ke.isSkinnedMesh&&qe.skinning===!1?Pn=!0:ke.isSkinnedMesh||qe.skinning!==!0?ke.isInstancedMesh&&qe.instancingColor===!0&&ke.instanceColor===null||ke.isInstancedMesh&&qe.instancingColor===!1&&ke.instanceColor!==null||ke.isInstancedMesh&&qe.instancingMorph===!0&&ke.morphTexture===null||ke.isInstancedMesh&&qe.instancingMorph===!1&&ke.morphTexture!==null||qe.envMap!==Vn||Be.fog===!0&&qe.fog!==Rn?Pn=!0:qe.numClippingPlanes===void 0||qe.numClippingPlanes===yt.numPlanes&&qe.numIntersection===yt.numIntersection?qe.vertexAlphas!==Ts||qe.vertexTangents!==ai||qe.morphTargets!==Xc||qe.morphNormals!==Es||qe.morphColors!==yv||qe.morphTargetsCount!==xv||qe.numLightProbeGrids!==Lp(x.state.lightProbeGridArray)?Pn=!0:qe.outputColorSpace===Lr&&qe.toneMapping===Yc||($c=!0):Pn=!0:Pn=!0:Pn=!0:Pn=!0:(Pn=!0,qe.__version=Be.version);let Fi=qe.currentProgram;Pn!==!0&&$c!==!0||(Fi=$c===!0?(function(ut,xn,In,Fr,Op){let ss=xe.get(ut),zp=ss.currentProgram.id+","+Fr+","+Op,Br=ss.programVariants.get(zp);return Br===void 0?(Br=Ir(ut,xn,In),ss.programVariants.set(zp,Br)):(ss.currentProgram=Br,ss.uniformsList=null,ss.outputColorSpace=Fr,ss.toneMapping=Op),Br})(Be,mt,ke,Lr,Yc):Ir(Be,mt,ke),B&&Be.isNodeMaterial&&B.onUpdateProgram(Be,Fi,qe));let Up=!1,Dr=!1,Zc=!1,gt=Fi.getUniforms(),_n=qe.uniforms;if(se.useProgram(Fi.program)&&(Up=!0,Dr=!0,Zc=!0),Be.id!==Y&&(Y=Be.id,Dr=!0),Up||re!==Ke){se.buffers.depth.getReversed()&&Ke.reversedDepth!==!0&&(Ke._reversedDepth=!0,Ke.updateProjectionMatrix()),gt.setValue(G,"projectionMatrix",Ke.projectionMatrix),gt.setValue(G,"viewMatrix",Ke.matrixWorldInverse);let ut=gt.map.cameraPosition;ut!==void 0&&ut.setValue(G,W.setFromMatrixPosition(Ke.matrixWorld)),_e.logarithmicDepthBuffer&&gt.setValue(G,"logDepthBufFC",2/(Math.log(Ke.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&gt.setValue(G,"isOrthographic",Ke.isOrthographicCamera===!0),re!==Ke&&(re=Ke,Dr=!0,Zc=!0)}if(qe.needsLights&&(li.state.sunShadowMap.length>0&&gt.setValue(G,"sunShadowMap",li.state.sunShadowMap,be),li.state.directionalShadowMap.length>0&&gt.setValue(G,"directionalShadowMap",li.state.directionalShadowMap,be),li.state.spotShadowMap.length>0&&gt.setValue(G,"spotShadowMap",li.state.spotShadowMap,be),li.state.pointShadowMap.length>0&&gt.setValue(G,"pointShadowMap",li.state.pointShadowMap,be)),ke.isSkinnedMesh){gt.setOptional(G,ke,"bindMatrix"),gt.setOptional(G,ke,"bindMatrixInverse");let ut=ke.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),gt.setValue(G,"boneTexture",ut.boneTexture,be))}ke.isBatchedMesh&&(gt.setOptional(G,ke,"batchingTexture"),gt.setValue(G,"batchingTexture",ke._matricesTexture,be),gt.setOptional(G,ke,"batchingIdTexture"),gt.setValue(G,"batchingIdTexture",ke._indirectTexture,be),gt.setOptional(G,ke,"batchingColorTexture"),ke._colorsTexture!==null&&gt.setValue(G,"batchingColorTexture",ke._colorsTexture,be));let Jc=Gt.morphAttributes;if(Jc.position===void 0&&Jc.normal===void 0&&Jc.color===void 0||$e.update(ke,Gt,Fi),(Dr||qe.receiveShadow!==ke.receiveShadow)&&(qe.receiveShadow=ke.receiveShadow,gt.setValue(G,"receiveShadow",ke.receiveShadow)),(Be.isMeshStandardMaterial||Be.isMeshLambertMaterial||Be.isMeshPhongMaterial)&&Be.envMap===null&&mt.environment!==null&&(_n.envMapIntensity.value=mt.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=tT()),Dr){if(gt.setValue(G,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&(cn=Zc,(yn=_n).ambientLightColor.needsUpdate=cn,yn.lightProbe.needsUpdate=cn,yn.sunLights.needsUpdate=cn,yn.sunLightShadows.needsUpdate=cn,yn.directionalLights.needsUpdate=cn,yn.directionalLightShadows.needsUpdate=cn,yn.pointLights.needsUpdate=cn,yn.pointLightShadows.needsUpdate=cn,yn.spotLights.needsUpdate=cn,yn.spotLightShadows.needsUpdate=cn,yn.rectAreaLights.needsUpdate=cn,yn.hemisphereLights.needsUpdate=cn),Rn&&Be.fog===!0&&wt.refreshFogUniforms(_n,Rn),wt.refreshMaterialUniforms(_n,Be,Ae,ue,x.state.transmissionRenderTarget[Ke.id]),qe.needsLights&&qe.numLightProbeGrids>0){let ut=M,xn=0;for(let In of x.state.lightProbeGridArray)In.texture!==null&&(ut.textures[xn]=In.texture,ut.min[xn]=In.boundingBox.min,ut.max[xn]=In.boundingBox.max,ut.resolution[xn]=In.resolution,xn++);for(let In in ut)ut[In].length=xn;_n.probesSH.value=ut.textures,_n.probesMin.value=ut.min,_n.probesMax.value=ut.max,_n.probesResolution.value=ut.resolution}yr.upload(G,Np(qe),_n,be)}var yn,cn;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(yr.upload(G,Np(qe),_n,be),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&gt.setValue(G,"center",ke.center),gt.setValue(G,"modelViewMatrix",ke.modelViewMatrix),gt.setValue(G,"normalMatrix",ke.normalMatrix),gt.setValue(G,"modelMatrix",ke.matrixWorld),Be.uniformsGroups!==void 0){let ut=Be.uniformsGroups;for(let xn=0,In=ut.length;xn<In;xn++){let Fr=ut[xn];oi.update(Fr,Fi),oi.bind(Fr,Fi)}}return Fi})(E,H,Z,ee,K);se.setMaterial(ee,ye);let we=Z.index,Pe=1;if(ee.wireframe===!0){if(we=ge.getWireframeAttribute(Z),we===void 0)return;Pe=2}let nt=Z.drawRange,it=Z.attributes.position,Ee=nt.start*Pe,Je=(nt.start+nt.count)*Pe;de!==null&&(Ee=Math.max(Ee,de.start*Pe),Je=Math.min(Je,(de.start+de.count)*Pe)),we!==null?(Ee=Math.max(Ee,0),Je=Math.min(Je,we.count)):it!=null&&(Ee=Math.max(Ee,0),Je=Math.min(Je,it.count));let Vt=Je-Ee;if(Vt<0||Vt===1/0)return;let xt;qt.setup(K,ee,Se,Z,we);let St=Wt;if(we!==null&&(xt=et.get(we),St=zt,St.setIndex(xt)),K.isMesh)ee.wireframe===!0?(se.setLineWidth(ee.wireframeLinewidth*te()),St.setMode(G.LINES)):St.setMode(G.TRIANGLES);else if(K.isLine){let Ke=ee.linewidth;Ke===void 0&&(Ke=1),se.setLineWidth(Ke*te()),K.isLineSegments?St.setMode(G.LINES):K.isLineLoop?St.setMode(G.LINE_LOOP):St.setMode(G.LINE_STRIP)}else K.isPoints?St.setMode(G.POINTS):K.isSprite&&St.setMode(G.TRIANGLES);if(K.isBatchedMesh)if(pe.get("WEBGL_multi_draw"))St.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Ke=K._multiDrawStarts,mt=K._multiDrawCounts,Gt=K._multiDrawCount,Be=we?et.get(we).bytesPerElement:1,ke=xe.get(ee).currentProgram.getUniforms();for(let Rn=0;Rn<Gt;Rn++)ke.setValue(G,"_gl_DrawID",Rn),St.render(Ke[Rn]/Be,mt[Rn])}else if(K.isInstancedMesh)St.renderInstances(Ee,Vt,K.count);else if(Z.isInstancedBufferGeometry){let Ke=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,mt=Math.min(Z.instanceCount,Ke);St.renderInstances(Ee,Vt,mt)}else St.render(Ee,Vt)},this.compile=function(E,H,Z=null){Z===null&&(Z=E),B!==null&&B.renderStart(E,H,Z),x=_t.get(Z),x.init(H),P.push(x),Z.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),E!==Z&&E.traverseVisible(function(K){K.isLight&&K.layers.test(H.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights(),B!==null&&B.updateLights(x.state.lightsArray),I=this.localClippingEnabled,b=yt.init(this.clippingPlanes,I),b===!0&&yt.setGlobalState(this.clippingPlanes,H),B!==null&&Te.render(x.state.shadowsArray,Z,H);let ee=new Set;return E.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let de=K.material;if(de)if(Array.isArray(de))for(let ye=0;ye<de.length;ye++){let Se=de[ye];Ep(Se,Z,H,K),ee.add(Se)}else Ep(de,Z,H,K),ee.add(de)}),x=P.pop(),B!==null&&B.renderEnd(),ee},this.compileAsync=function(E,H,Z=null){let ee=this.compile(E,H,Z);return new Promise(K=>{function de(){ee.forEach(function(ye){let Se=xe.get(ye).currentProgram;(Se===void 0||Se.isReady())&&ee.delete(ye)}),ee.size!==0?setTimeout(de,10):K(E)}pe.get("KHR_parallel_shader_compile")!==null?de():setTimeout(de,10)})};let Wc=null;function Ap(){is.stop()}function Cp(){is.start()}let is=new Ng;function qc(E,H,Z,ee){if(E.visible===!1)return;if(E.layers.test(H.layers)){if(E.isGroup)Z=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(H);else if(E.isLight)x.pushLight(E),E.castShadow&&x.pushShadow(E);else if(E.isSprite){let de=H.isArrayCamera?T:Q;if(!E.frustumCulled||E.intersectsFrustum(de)){ee&&J.setFromMatrixPosition(E.matrixWorld).applyMatrix4(X);let ye=Re.update(E),Se=E.material;Se.visible&&S.push(E,ye,Se,Z,J.z,null,H)}}else if(E.isMesh||E.isLine||E.isPoints){let de=H.isArrayCamera?T:Q;if(!E.frustumCulled||E.intersectsFrustum(de)){let ye=Re.update(E),Se=E.material;if(ee&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),J.copy(E.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),J.copy(ye.boundingSphere.center)),J.applyMatrix4(E.matrixWorld).applyMatrix4(X)),Array.isArray(Se)){let we=ye.groups;for(let Pe=0,nt=we.length;Pe<nt;Pe++){let it=we[Pe],Ee=Se[it.materialIndex];Ee&&Ee.visible&&S.push(E,ye,Ee,Z,J.z,it,H)}}else Se.visible&&S.push(E,ye,Se,Z,J.z,null,H)}}}let K=E.children;for(let de=0,ye=K.length;de<ye;de++)qc(K[de],H,Z,ee)}function Rp(E,H,Z,ee){let{opaque:K,transmissive:de,transparent:ye}=E;x.setupLightsView(Z),b===!0&&yt.setGlobalState(C.clippingPlanes,Z),ee&&se.viewport(he.copy(ee)),K.length>0&&Qo(K,H,Z),de.length>0&&Qo(de,H,Z),ye.length>0&&Qo(ye,H,Z),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Pp(E,H,Z,ee){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[ee.id]===void 0){let it=pe.has("EXT_color_buffer_half_float")||pe.has("EXT_color_buffer_float");x.state.transmissionRenderTarget[ee.id]=new fn(1,1,{generateMipmaps:!0,type:it?ni:Bn,minFilter:Zi,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let K=x.state.transmissionRenderTarget[ee.id],de=ee.viewport||he;K.setSize(de.z*C.transmissionResolutionScale,de.w*C.transmissionResolutionScale);let ye=C.getRenderTarget(),Se=C.getActiveCubeFace(),we=C.getActiveMipmapLevel();C.setRenderTarget(K),C.getClearColor(oe),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),D&&Ze.render(Z);let Pe=C.toneMapping;C.toneMapping=ti;let nt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),x.setupLightsView(ee),b===!0&&yt.setGlobalState(C.clippingPlanes,ee),Qo(E,Z,ee),be.updateMultisampleRenderTarget(K),be.updateRenderTargetMipmap(K),pe.has("WEBGL_multisampled_render_to_texture")===!1){let it=!1;for(let Ee=0,Je=H.length;Ee<Je;Ee++){let Vt=H[Ee],{object:xt,geometry:St,material:Ke,group:mt}=Vt;if(Ke.side===ei&&xt.layers.test(ee.layers)){let Gt=Ke.side;Ke.side=$t,Ke.needsUpdate=!0,Ip(xt,Z,ee,St,Ke,mt),Ke.side=Gt,Ke.needsUpdate=!0,it=!0}}it===!0&&(be.updateMultisampleRenderTarget(K),be.updateRenderTargetMipmap(K))}C.setRenderTarget(ye,Se,we),C.setClearColor(oe,ae),nt!==void 0&&(ee.viewport=nt),C.toneMapping=Pe}function Qo(E,H,Z){let ee=H.isScene===!0?H.overrideMaterial:null;for(let K=0,de=E.length;K<de;K++){let ye=E[K],{object:Se,geometry:we,group:Pe}=ye,nt=ye.material;nt.allowOverride===!0&&ee!==null&&(nt=ee),Se.layers.test(Z.layers)&&Ip(Se,H,Z,we,nt,Pe)}}function Ip(E,H,Z,ee,K,de){B!==null&&K.isNodeMaterial&&B.setObject(E,K),E.onBeforeRender(C,H,Z,ee,K,de),E.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),K.onBeforeRender(C,H,Z,ee,E,de),K.transparent===!0&&K.side===ei&&K.forceSinglePass===!1?(K.side=$t,K.needsUpdate=!0,C.renderBufferDirect(Z,H,ee,K,E,de),K.side=fr,K.needsUpdate=!0,C.renderBufferDirect(Z,H,ee,K,E,de),K.side=ei):C.renderBufferDirect(Z,H,ee,K,E,de),E.onAfterRender(C,H,Z,ee,K,de)}function Lp(E){let H=0;for(let Z of E)Z.texture!==null&&H++;return H}function Ir(E,H,Z){H.isScene!==!0&&(H=ne);let ee=xe.get(E),K=x.state.lights,de=x.state.shadowsArray,ye=K.state.version,Se=je.getParameters(E,K.state,de,H,Z,x.state.lightProbeGridArray),we=je.getProgramCacheKey(Se),Pe=ee.programs;ee.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?H.environment:null,ee.fog=H.fog;let nt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;ee.envMap=at.get(E.envMap||ee.environment,nt),ee.envMapRotation=ee.environment!==null&&E.envMap===null?H.environmentRotation:E.envMapRotation,Pe===void 0&&(E.addEventListener("dispose",Tp),Pe=new Map,ee.programs=Pe,ee.programVariants=new Map);let it=Pe.get(we);if(it!==void 0){if(ee.currentProgram===it&&ee.lightsStateVersion===ye)return Dp(E,Se),it}else Se.uniforms=je.getUniforms(E),B!==null&&E.isNodeMaterial&&B.build(E,Z,Se),E.onBeforeCompile(Se,C),it=je.acquireProgram(Se,we),Pe.set(we,it),ee.uniforms=Se.uniforms;let Ee=ee.uniforms;return(E.isShaderMaterial||E.isRawShaderMaterial)&&E.clipping!==!0||(Ee.clippingPlanes=yt.uniform),Dp(E,Se),ee.needsLights=(function(Je){return Je.isMeshLambertMaterial||Je.isMeshToonMaterial||Je.isMeshPhongMaterial||Je.isMeshStandardMaterial||Je.isShadowMaterial||Je.isShaderMaterial&&Je.lights===!0})(E),ee.lightsStateVersion=ye,ee.needsLights&&(Ee.ambientLightColor.value=K.state.ambient,Ee.lightProbe.value=K.state.probe,Ee.sunLights.value=K.state.sun,Ee.sunLightShadows.value=K.state.sunShadow,Ee.directionalLights.value=K.state.directional,Ee.directionalLightShadows.value=K.state.directionalShadow,Ee.spotLights.value=K.state.spot,Ee.spotLightShadows.value=K.state.spotShadow,Ee.rectAreaLights.value=K.state.rectArea,Ee.ltc_1.value=K.state.rectAreaLTC1,Ee.ltc_2.value=K.state.rectAreaLTC2,Ee.pointLights.value=K.state.point,Ee.pointLightShadows.value=K.state.pointShadow,Ee.hemisphereLights.value=K.state.hemi,Ee.sunShadowMatrix.value=K.state.sunShadowMatrix,Ee.sunShadowCascade.value=K.state.sunShadowCascade,Ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ee.spotLightMatrix.value=K.state.spotLightMatrix,Ee.spotLightMap.value=K.state.spotLightMap,Ee.pointShadowMatrix.value=K.state.pointShadowMatrix),ee.numLightProbeGrids=Lp(x.state.lightProbeGridArray),ee.currentProgram=it,ee.uniformsList=null,it}function Np(E){if(E.uniformsList===null){let H=E.currentProgram.getUniforms();E.uniformsList=yr.seqWithValue(H.seq,E.uniforms)}return E.uniformsList}function Dp(E,H){let Z=xe.get(E);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Fp(E){let H=xe.get(E);return H.__readFormat===E.format&&H.__readType===E.type||(H.__readFormat=E.format,H.__readType=E.type,H.__formatReadable=_e.textureFormatReadable(E.format),H.__typeReadable=_e.textureTypeReadable(E.type)),H}is.setAnimationLoop(function(E){Wc&&Wc(E)}),typeof self<"u"&&is.setContext(self),this.setAnimationLoop=function(E){Wc=E,Pt.setAnimationLoop(E),E===null?is.stop():is.start()},Pt.addEventListener("sessionstart",Ap),Pt.addEventListener("sessionend",Cp),this.render=function(E,H){if(H!==void 0&&H.isCamera!==!0)return void De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(j===!0)return;B!==null&&B.renderStart(E,H);let Z=Pt.enabled===!0&&Pt.isPresenting===!0,ee=N!==null&&(k===null||Z)&&N.begin(C,k);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Pt.enabled!==!0||Pt.isPresenting!==!0||N!==null&&N.isCompositing()!==!1||(Pt.cameraAutoUpdate===!0&&Pt.updateCamera(H),H=Pt.getCamera()),E.isScene===!0&&E.onBeforeRender(C,E,H,k),x=_t.get(E,P.length),x.init(H),x.state.textureUnits=be.getTextureUnits(),P.push(x),X.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?T.setFromArrayCamera(H):Q.setFromProjectionMatrix(X,ad,H.reversedDepth),I=this.localClippingEnabled,b=yt.init(this.clippingPlanes,I),S=lt.get(E,A.length),S.init(),A.push(S),this.info.render.frame++,Pt.enabled===!0&&Pt.isPresenting===!0){let de=C.xr.getDepthSensingMesh();de!==null&&qc(de,H,-1/0,C.sortObjects)}qc(E,H,0,C.sortObjects),S.finish(),B!==null&&B.updateLights(x.state.lightsArray),C.sortObjects===!0&&S.sort(Le,Fe),D=Pt.enabled===!1||Pt.isPresenting===!1||Pt.hasDepthSensing()===!1,D&&Ze.addToRenderList(S,E),this.info.autoReset===!0&&this.info.reset(),b===!0&&yt.beginShadows();let K=x.state.shadowsArray;if(Te.render(K,E,H),b===!0&&yt.endShadows(),(ee&&N.hasRenderPass())===!1){let de=S.opaque,ye=S.transmissive;if(x.setupLights(),H.isArrayCamera){let Se=H.cameras;if(ye.length>0)for(let we=0,Pe=Se.length;we<Pe;we++)Pp(de,ye,E,Se[we]);D&&Ze.render(E);for(let we=0,Pe=Se.length;we<Pe;we++){let nt=Se[we];Rp(S,E,nt,nt.viewport)}}else ye.length>0&&Pp(de,ye,E,H),D&&Ze.render(E),Rp(S,E,H)}k!==null&&z===0&&(be.updateMultisampleRenderTarget(k),be.updateRenderTargetMipmap(k)),ee&&N.end(C),E.isScene===!0&&E.onAfterRender(C,E,H),qt.resetDefaultState(),Y=-1,re=null,P.pop(),P.length>0?(x=P[P.length-1],be.setTextureUnits(x.state.textureUnits),b===!0&&yt.setGlobalState(C.clippingPlanes,x.state.camera)):x=null,A.pop(),S=A.length>0?A[A.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(E,H,Z){let ee=xe.get(E);ee.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),xe.get(E.texture).__webglTexture=H,xe.get(E.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:Z,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,H){let Z=xe.get(E);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(E,H=0,Z=0){k=E,O=H,z=Z;let ee=null,K=!1,de=!1;if(E){let ye=xe.get(E);if(ye.__useDefaultFramebuffer!==void 0)return se.bindFramebuffer(G.FRAMEBUFFER,ye.__webglFramebuffer),he.copy(E.viewport),q.copy(E.scissor),$=E.scissorTest,se.viewport(he),se.scissor(q),se.setScissorTest($),void(Y=-1);if(ye.__webglFramebuffer===void 0)be.setupRenderTarget(E);else if(ye.__hasExternalTextures)be.rebindTextures(E,xe.get(E.texture).__webglTexture,xe.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Pe=E.depthTexture;if(ye.__boundDepthTexture!==Pe){if(Pe!==null&&xe.has(Pe)&&(E.width!==Pe.image.width||E.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(E)}}let Se=E.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(de=!0);let we=xe.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(ee=Array.isArray(we[H])?we[H][Z]:we[H],K=!0):ee=E.samples>0&&be.useMultisampledRTT(E)===!1?xe.get(E).__webglMultisampledFramebuffer:Array.isArray(we)?we[Z]:we,he.copy(E.viewport),q.copy(E.scissor),$=E.scissorTest}else he.copy(ie).multiplyScalar(Ae).floor(),q.copy(ce).multiplyScalar(Ae).floor(),$=L;if(Z!==0&&(ee=F),se.bindFramebuffer(G.FRAMEBUFFER,ee)&&se.drawBuffers(E,ee),se.viewport(he),se.scissor(q),se.setScissorTest($),K){let ye=xe.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+H,ye.__webglTexture,Z)}else if(de){let ye=H;for(let Se=0;Se<E.textures.length;Se++){let we=xe.get(E.textures[Se]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Se,we.__webglTexture,Z,ye)}}else if(E!==null&&Z!==0){let ye=xe.get(E.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,ye.__webglTexture,Z)}Y=-1},this.readRenderTargetPixels=function(E,H,Z,ee,K,de,ye,Se=0){if(!E||!E.isWebGLRenderTarget)return void De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye],Array.isArray(we)&&(we=we[0])),we){se.bindFramebuffer(G.FRAMEBUFFER,we);try{let Pe=E.textures[Se],nt=Pe.format,it=Pe.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let Ee=Fp(Pe);if(Ee.__formatReadable===!1)return void De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)return void De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=E.width-ee&&Z>=0&&Z<=E.height-K&&G.readPixels(H,Z,ee,K,Tt.convert(nt),Tt.convert(it),de)}finally{let Pe=k!==null?xe.get(k).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(E,H,Z,ee,K,de,ye,Se=0){if(!E||!E.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=xe.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye],Array.isArray(we)&&(we=we[0])),we){if(H>=0&&H<=E.width-ee&&Z>=0&&Z<=E.height-K){se.bindFramebuffer(G.FRAMEBUFFER,we);let Pe=E.textures[Se],nt=Pe.format,it=Pe.type;E.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Se);let Ee=Fp(Pe);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Je=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.bufferData(G.PIXEL_PACK_BUFFER,de.byteLength,G.STREAM_READ),G.readPixels(H,Z,ee,K,Tt.convert(nt),Tt.convert(it),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let Vt=k!==null?xe.get(k).__webglFramebuffer:null;se.bindFramebuffer(G.FRAMEBUFFER,Vt);let xt=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await ng(G,xt,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,Je),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,de),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(Je),G.deleteSync(xt),de}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,H=null,Z=0){let ee=Math.pow(2,-Z),K=Math.floor(E.image.width*ee),de=Math.floor(E.image.height*ee),ye=H!==null?H.x:0,Se=H!==null?H.y:0;be.setTexture2D(E,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,ye,Se,K,de),se.unbindTexture()},this.copyTextureToTexture=function(E,H,Z=null,ee=null,K=0,de=0){let ye,Se,we,Pe,nt,it,Ee,Je,Vt,xt=E.isCompressedTexture?E.mipmaps[de]:E.image;if(Z!==null)ye=Z.max.x-Z.min.x,Se=Z.max.y-Z.min.y,we=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,nt=Z.min.y,it=Z.isBox3?Z.min.z:0;else{let Vn=Math.pow(2,-K);ye=Math.floor(xt.width*Vn),Se=Math.floor(xt.height*Vn),we=E.isDataArrayTexture?xt.depth:E.isData3DTexture?Math.floor(xt.depth*Vn):1,Pe=0,nt=0,it=0}ee!==null?(Ee=ee.x,Je=ee.y,Vt=ee.z):(Ee=0,Je=0,Vt=0);let St=Tt.convert(H.format),Ke=Tt.convert(H.type),mt;H.isData3DTexture?(be.setTexture3D(H,0),mt=G.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(be.setTexture2DArray(H,0),mt=G.TEXTURE_2D_ARRAY):(be.setTexture2D(H,0),mt=G.TEXTURE_2D),se.activeTexture(G.TEXTURE0),se.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,H.flipY),se.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),se.pixelStorei(G.UNPACK_ALIGNMENT,H.unpackAlignment);let Gt=se.getParameter(G.UNPACK_ROW_LENGTH),Be=se.getParameter(G.UNPACK_IMAGE_HEIGHT),ke=se.getParameter(G.UNPACK_SKIP_PIXELS),Rn=se.getParameter(G.UNPACK_SKIP_ROWS),jc=se.getParameter(G.UNPACK_SKIP_IMAGES);se.pixelStorei(G.UNPACK_ROW_LENGTH,xt.width),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,xt.height),se.pixelStorei(G.UNPACK_SKIP_PIXELS,Pe),se.pixelStorei(G.UNPACK_SKIP_ROWS,nt),se.pixelStorei(G.UNPACK_SKIP_IMAGES,it);let Lr=E.isDataArrayTexture||E.isData3DTexture,Nr=H.isDataArrayTexture||H.isData3DTexture;if(E.isDepthTexture){let Vn=xe.get(E),Ts=xe.get(H),ai=xe.get(Vn.__renderTarget),Xc=xe.get(Ts.__renderTarget);se.bindFramebuffer(G.READ_FRAMEBUFFER,ai.__webglFramebuffer),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,Xc.__webglFramebuffer);for(let Es=0;Es<we;Es++)Lr&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xe.get(E).__webglTexture,K,it+Es),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,xe.get(H).__webglTexture,de,Vt+Es)),G.blitFramebuffer(Pe,nt,Pe+ye,nt+Se,Ee,Je,Ee+ye,Je+Se,G.DEPTH_BUFFER_BIT,G.NEAREST);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(K!==0||E.isRenderTargetTexture||xe.has(E)){let Vn=xe.get(E),Ts=xe.get(H);se.bindFramebuffer(G.READ_FRAMEBUFFER,U),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,V);for(let ai=0;ai<we;ai++)Lr?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Vn.__webglTexture,K,it+ai):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Vn.__webglTexture,K),Nr?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ts.__webglTexture,de,Vt+ai):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ts.__webglTexture,de),K!==0?G.blitFramebuffer(Pe,nt,Pe+ye,nt+Se,Ee,Je,Ee+ye,Je+Se,G.COLOR_BUFFER_BIT,G.NEAREST):Nr?G.copyTexSubImage3D(mt,de,Ee,Je,Vt+ai,Pe,nt,ye,Se):G.copyTexSubImage2D(mt,de,Ee,Je,Pe,nt,ye,Se);se.bindFramebuffer(G.READ_FRAMEBUFFER,null),se.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Nr?E.isDataTexture||E.isData3DTexture?G.texSubImage3D(mt,de,Ee,Je,Vt,ye,Se,we,St,Ke,xt.data):H.isCompressedArrayTexture?G.compressedTexSubImage3D(mt,de,Ee,Je,Vt,ye,Se,we,St,xt.data):G.texSubImage3D(mt,de,Ee,Je,Vt,ye,Se,we,St,Ke,xt):E.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,de,Ee,Je,ye,Se,St,Ke,xt.data):E.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,de,Ee,Je,xt.width,xt.height,St,xt.data):G.texSubImage2D(G.TEXTURE_2D,de,Ee,Je,ye,Se,St,Ke,xt);se.pixelStorei(G.UNPACK_ROW_LENGTH,Gt),se.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Be),se.pixelStorei(G.UNPACK_SKIP_PIXELS,ke),se.pixelStorei(G.UNPACK_SKIP_ROWS,Rn),se.pixelStorei(G.UNPACK_SKIP_IMAGES,jc),de===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&G.generateMipmap(mt),se.unbindTexture()},this.initRenderTarget=function(E){xe.get(E).__webglFramebuffer===void 0&&be.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?be.setTextureCube(E,0):E.isData3DTexture?be.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?be.setTexture2DArray(E,0):be.setTexture2D(E,0),se.unbindTexture()},this.resetState=function(){O=0,z=0,k=null,se.reset(),qt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ad}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}};var rt={id:"trip",name:"\u51FA\u5DEE",caseShell:8034876,caseTrim:2370872,lining:5464178,lidInner:4674399,ground:1317410,bg:1185567,matcap:{key:[1,.95,.84],fill:[.42,.58,.86],ambient:[.46,.5,.58],rim:[.85,.95,1]},items:{},decals:["ring"],decalColor:"#fff6e0"},sc={"book.pages":16773583,"charger.plug":16752412,"bottle.label":16052194,"bottle.cap":883310,"ball.stripe":16774888,"camera.lens":13496319,"camera.shutter":16735581,"camera.plate":12831442,"book.label":16183782,"socks.cuff":14272767,"hat.band":5913890,"laptop.screen":11125990,"kit.zip":15331820,"toy.muzzle":16773590,"toy.belly":14086651},Id=[{id:"trip",name:"\u51FA\u5DEE",packed:!0},{id:"beach",name:"\u6D77\u6EE9",packed:!0},{id:"holiday",name:"\u8282\u65E5",packed:!1},{id:"winter",name:"\u51AC\u65E5",packed:!1}],Ms=rt,Sr=()=>Ms,Qi=s=>typeof s=="number"?s:parseInt(String(s).replace("#",""),16);function nT(s){let e={};for(let n of Rt)s.items&&s.items[n.id]!=null&&(e[n.id]=Qi(s.items[n.id]));let t={};for(let[n,i]of Object.entries(s.accents||{}))t[n]=Qi(i);return{...rt,...s,caseShell:Qi(s.caseShell??rt.caseShell),caseTrim:Qi(s.caseTrim??rt.caseTrim),lining:Qi(s.lining??rt.lining),lidInner:Qi(s.lidInner??rt.lidInner),ground:Qi(s.ground??rt.ground),bg:Qi(s.bg??rt.bg),matcap:{...rt.matcap,...s.matcap||{}},items:e,accents:{...sc,...t},decals:Array.isArray(s.decals)?s.decals:[]}}async function iT(s){let e=new AbortController,t=setTimeout(()=>e.abort(),2500);try{let n=await fetch(new URL("assets/themes/"+s+"/theme.json",document.baseURI).href,{signal:e.signal});if(!n.ok)throw new Error("HTTP "+n.status);return nT(await n.json())}finally{clearTimeout(t)}}async function Hg(s){let e=s;if(!e)try{e=localStorage.getItem("g01.theme")||"trip"}catch{e="trip"}return Ld(e)}async function Ld(s){let e=Id.find(t=>t.id===s);if(!e||!e.packed||s===rt.id)Ms=rt;else try{Ms=await iT(s)}catch{Ms=rt}try{localStorage.setItem("g01.theme",Ms.id)}catch{}return Ms}function Nd(s){let e=Ms.decals||[];if(!e.length)return null;let t=2166136261;for(let n of s)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return e[t%e.length]}var Wg=s=>{let e=Math.hypot(s[0],s[1],s[2]);return[s[0]/e,s[1]/e,s[2]/e]},qg=(s,e)=>s[0]*e[0]+s[1]*e[1]+s[2]*e[2];function jg(s=rt.matcap){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),i=n.createImageData(256,256),r=s.key||rt.matcap.key,o=s.fill||rt.matcap.fill,a=s.ambient||rt.matcap.ambient,l=s.rim||rt.matcap.rim,c=Wg([-.5,.62,.6]),h=Wg([.6,-.35,.5]);for(let p=0;p<256;p++)for(let f=0;f<256;f++){let d=(f+.5)/256*2-1,v=1-(p+.5)/256*2,g=d*d+v*v,m=Math.sqrt(Math.max(0,1-g)),_=[d,v,m],y=Math.max(0,qg(_,c)),M=Math.max(0,qg(_,h)),S=y**28*.55,x=(1-m)**3*.28,A=(p*256+f)*4;for(let P=0;P<3;P++){let N=a[P]+r[P]*(.78*y**1.5+S)+o[P]*.42*M+l[P]*x;i.data[A+P]=Math.round(Math.min(1,N)*255)}i.data[A+3]=255}n.putImageData(i,0,0);let u=new ps(t);return u.colorSpace=xs,u}var Dd=(s,e,t)=>Math.max(e,Math.min(t,s));function tt(s,e,t,n=.04,i=2){n=Math.min(n,s/2-1e-4,e/2-1e-4,t/2-1e-4);let r=new Tn(s,e,t,i,i,i),o=s/2-n,a=e/2-n,l=t/2-n,c=r.attributes.position,h=r.attributes.normal;for(let u=0;u<c.count;u++){let p=c.getX(u),f=c.getY(u),d=c.getZ(u),v=Dd(p,-o,o),g=Dd(f,-a,a),m=Dd(d,-l,l),_=p-v,y=f-g,M=d-m,S=Math.hypot(_,y,M)||1;_/=S,y/=S,M/=S,c.setXYZ(u,v+_*n,g+y*n,m+M*n),h.setXYZ(u,_,y,M)}return r}function ze(s,e=[0,0,0],t=[0,0,0],n=null,i={}){let r=new Ve().compose(new R(e[0],e[1],e[2]),new Dt().setFromEuler(new bn(t[0],t[1],t[2])),new R(...n||[1,1,1]));return s.applyMatrix4(r),{geo:s,...i}}var Ai=(s,e,t,n=18)=>new Jn(s,e,t,n),es=(s,e=16,t=12,...n)=>new cr(s,e,t,...n),rc=Math.PI/2;function rT(s){let e=[],t=[],n=[],i=[];for(let o of s){let a=o.geo.index?o.geo.toNonIndexed():o.geo,l=a.attributes.position,c=a.attributes.normal;for(let h=0;h<l.count;h++){let u=l.getX(h),p=l.getY(h),f=l.getZ(h);e.push(u,p,f),t.push(c.getX(h),c.getY(h),c.getZ(h)),n.push(o.where&&o.where(u,p,f)||o.accent||"base"),i.push(o.shade??1)}}let r=new ft;return r.setAttribute("position",new Ce(e,3)),r.setAttribute("normal",new Ce(t,3)),r.setAttribute("color",new Ce(new Float32Array(e.length),3)),r.userData={role:n,shade:i},r.computeBoundingSphere(),r}function Xg(s,e,t){let n=new We(e),i=s.attributes.color,{role:r,shade:o}=s.userData,a={};for(let l=0;l<r.length;l++){let c=n;r[l]!=="base"&&(c=a[r[l]]||(a[r[l]]=new We(t[r[l]]??16777215))),i.setXYZ(l,c.r*o[l],c.g*o[l],c.b*o[l])}i.needsUpdate=!0}function oT(s,e,t,n,i=.01){let r=new fs,o=s/2-i,a=e/2-i,l=.05;r.moveTo(-o+l,-a),r.lineTo(o-l,-a),r.quadraticCurveTo(o,-a,o,-a+l),r.lineTo(o,a-l),r.quadraticCurveTo(o,a,o-l,a),r.lineTo(n,a),r.absarc(0,a,n,0,Math.PI,!0),r.lineTo(-o+l,a),r.quadraticCurveTo(-o,a,-o,a-l),r.lineTo(-o,-a+l),r.quadraticCurveTo(-o,-a,-o+l,-a);let c=Math.max(.004,t-2*i),h=new lr(r,{depth:c,bevelEnabled:!0,bevelThickness:i,bevelSize:i,bevelSegments:2,curveSegments:10});return h.rotateX(Math.PI/2),h.translate(0,c/2,0),h}var aT={shirt:()=>[ze(tt(.36,.2,.46,.06),[0,0,.01]),ze(tt(.13,.17,.22,.05),[-.225,0,-.09],[0,.22,0]),ze(tt(.13,.17,.22,.05),[.225,0,-.09],[0,-.22,0]),ze(tt(.17,.05,.07,.02),[0,.1,-.2],[0,0,0],null,{shade:.78}),ze(tt(.04,.014,.3,.006),[0,.103,.05],[0,0,0],null,{shade:.86})],jeans:()=>[ze(tt(.5,.26,.18,.06),[0,0,-.18]),ze(tt(.17,.26,.38,.055),[-.135,-.01,.08],[0,-.04,0]),ze(tt(.17,.26,.38,.055),[.135,-.01,.08],[0,.08,0])],book:()=>[ze(tt(.46,.32,.34,.025)),ze(tt(.24,.008,.16,.012),[0,.163,0],[0,0,0],null,{accent:"book.label"}),ze(Ai(.045,.045,.46,12),[0,0,-.165],[0,0,rc],null,{shade:.82}),ze(tt(.42,.27,.025,.01),[0,0,.172],[0,0,0],null,{accent:"book.pages"}),ze(tt(.04,.012,.1,.004),[.1,-.1,.225],[0,.15,0],null,{accent:"book.ribbon"})],charger:()=>[ze(tt(.2,.2,.16,.045),[-.1,0,0]),ze(tt(.07,.04,.06,.012),[-.1,.115,0],[0,0,0],null,{accent:"charger.plug"}),ze(new hr(.13,.03,8,28),[.08,-.07,0],[rc,0,0],null,{shade:.88})],bottle:()=>[ze(Ai(.135,.15,.3),[0,-.09,0],[0,0,0],null,{where:(s,e)=>Math.abs(e+.09)<.05?"bottle.label":null}),ze(Ai(.055,.135,.07),[0,.095,0]),ze(Ai(.05,.055,.09),[0,.17,0]),ze(Ai(.062,.062,.05,14),[0,.235,0],[0,0,0],null,{accent:"bottle.cap"})],ball:()=>[ze(es(.25,22,14),[0,0,0],[0,0,0],null,{where:(s,e,t)=>Math.floor((Math.atan2(t,s)+Math.PI)/(Math.PI/3))%2===0?"ball.stripe":null})],camera:()=>[ze(tt(.38,.2,.26,.03),[0,0,-.04]),ze(tt(.36,.014,.24,.012),[0,.103,-.04],[0,0,0],null,{accent:"camera.plate"}),ze(Ai(.115,.12,.17,20),[0,0,.185],[rc,0,0],null,{shade:1.2}),ze(Ai(.088,.088,.012,20),[0,0,.277],[rc,0,0],null,{accent:"camera.lens"}),ze(tt(.12,.05,.1,.02),[0,.115,-.06],[0,0,0],null,{accent:"camera.plate"}),ze(tt(.05,.02,.04,.006),[.12,.105,-.1],[0,0,0],null,{accent:"camera.shutter"})],socks:()=>[ze(tt(.13,.11,.24,.025),[-.035,0,-.03],[0,0,0],null,{where:(s,e,t)=>e>.02&&t<-.09?"socks.cuff":null}),ze(tt(.2,.11,.13,.025),[.035,0,.085])],hat:()=>[ze(Ai(.25,.25,.025,26),[0,-.075,0]),ze(Ai(.125,.145,.16,22),[0,0,0],[0,0,0],null,{where:(s,e)=>e<-.045?"hat.band":null})],laptop:()=>[ze(oT(.5,.36,.05,.05,.012)),ze(tt(.5,.03,.045,.012),[0,.012,-.165]),ze(tt(.42,.01,.25,.004),[0,.027,-.01],[0,0,0],null,{accent:"laptop.screen"})],kit:()=>[ze(new Jn(.1,.1,.28,18,1,!1,Math.PI,Math.PI).rotateZ(-Math.PI/2),[0,-.1,0]),ze(tt(.28,.03,.2,.012),[0,-.085,0]),ze(tt(.28,.012,.022,.005),[0,.1,0],[0,0,0],null,{accent:"kit.zip"}),ze(tt(.06,.012,.026,.005),[.165,.05,0],[0,0,.5],null,{accent:"kit.zip"})],toy:()=>[ze(es(.115,16,12),[0,-.04,0],[0,0,0],[1,.85,.75],{where:(s,e,t)=>e<-.04&&t>.055?"toy.belly":null}),ze(es(.09,16,12),[0,.065,.02]),ze(es(.042,10,8),[-.078,.145,.01]),ze(es(.042,10,8),[.078,.145,.01]),ze(es(.04,10,8),[0,.05,.105],[0,0,0],[1,.8,.6],{accent:"toy.muzzle"}),ze(es(.045,10,8),[-.135,-.03,.03]),ze(es(.045,10,8),[.135,-.03,.03])]};function Yg(s){let e=Rt[s],t=rT((aT[e.id]||(()=>[ze(tt(...e.size,.03))]))());return e.id==="socks"&&t.scale(1.3,1.3,1.3),t}function oc(s){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");if(s==="ring")n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.arc(64/2,64/2,64/2-6,0,Math.PI*2),n.stroke(),n.filter="blur(2px)",n.drawImage(t,0,0);else{let r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64)}let i=new ps(t);return i.colorSpace=xs,i}function $g(s,e=rt.decalColor){let n=document.createElement("canvas");n.width=n.height=256;let i=n.getContext("2d");if(i.translate(256/2,256/2),i.fillStyle=e,i.strokeStyle=e,i.lineCap="round",i.lineJoin="round",s==="palm"){i.lineWidth=16,i.beginPath(),i.moveTo(-14,96),i.quadraticCurveTo(-6,20,14,-26),i.stroke(),i.lineWidth=12;for(let[o,a]of[[-92,-18],[-70,-62],[-16,-86],[40,-70],[78,-26]])i.beginPath(),i.moveTo(14,-26),i.quadraticCurveTo((14+o)/2,(a-26)/2-40,o,a),i.stroke()}else if(s==="sun"){i.beginPath(),i.arc(0,0,44,0,Math.PI*2),i.fill(),i.lineWidth=12;for(let o=0;o<8;o++){let a=o/8*Math.PI*2;i.beginPath(),i.moveTo(Math.cos(a)*66,Math.sin(a)*66),i.lineTo(Math.cos(a)*92,Math.sin(a)*92),i.stroke()}}else if(s==="shell"){i.beginPath(),i.moveTo(0,84);for(let o=0;o<=8;o++){let a=Math.PI+o/8*Math.PI;i.lineTo(Math.cos(a)*92,Math.sin(a)*92+14)}i.closePath(),i.fill()}else{i.beginPath();for(let o=0;o<10;o++){let a=o%2?40:96,l=-Math.PI/2+o/10*Math.PI*2;i.lineTo(Math.cos(l)*a,Math.sin(l)*a)}i.closePath(),i.fill()}let r=new ps(n);return r.colorSpace=xs,r}var Pi=document.querySelector("#c"),Fd=new URLSearchParams(location.search),Zg={aa:Fd.get("aa")!=="0"&&Ue.RENDER.antialias,pr:Fd.has("pr")?kn(Number(Fd.get("pr"))||1,.25,2):Math.min(window.devicePixelRatio,Ue.RENDER.maxPixelRatio)},lT=2,Xo=Ue.CASE,Ri=null,an=null,Ht=null;var lc=new R(0,1.6,1).normalize(),Jg=new R(0,lc.z,-lc.y).normalize(),Kg=-.12,fc=rt,Mr=null,ac=null,cc=null,i0=Ue.LIMITS.maxItems,mc=Rt.map((s,e)=>Yg(e)),Gd=Rt.map(s=>new bi({color:16777215,vertexColors:!0,transparent:(s.alpha??1)<1,opacity:s.alpha??1})),cT=new mn({color:0}),Ii=Rt.map((s,e)=>{let t=new sr(mc[e],Gd[e],i0);return t.instanceMatrix.setUsage(Zl),t.frustumCulled=!1,t.userData.type=e,t.count=0,t}),Ar=Rt.map(()=>[]),Cn=new sr(new rr(1,18).rotateX(-Math.PI/2),new mn({map:oc("blob"),color:726048,transparent:!0,opacity:.78,depthWrite:!1}),i0);Cn.instanceMatrix.setUsage(Zl);Cn.frustumCulled=!1;Cn.count=0;Cn.renderOrder=1;var hc=[],Od=0,Wo=new bi({color:rt.caseShell}),qo=new bi({color:rt.lining}),zd=new bi({color:rt.lidInner}),br=new bi({color:rt.caseTrim}),hT=new mn({color:14278115}),Hd=new mn({color:rt.ground}),uT=new mn({color:16777215}),jo=new Yn,s0=[],r0=_r.degToRad(-105),dT=0,ln={hinge:null,closed:!1,anim:null},Go=null,Ho=null,An=null;function Un(s,e,t,n,i,r=jo){let o=new Ft(s,e);return o.position.set(t,n,i),o.userData.mat=e,r.add(o),s0.push(o),o}function pT(){let{w:s,d:e,h:t,wall:n}=Xo,i=.01;Un(tt(s+2*n+2*i,.16,e+2*n+2*i,.05),qo,0,-.08,0);for(let a of[-1,1])Un(tt(n,t,e+2*n+2*i,.03),Wo,a*(s/2+i+n/2),t/2,0),Un(new Tn(i,t-.03,e),qo,a*(s/2+i/2),(t-.03)/2,0),Un(tt(s,t,n,.03),Wo,0,t/2,a*(e/2+i+n/2)),Un(new Tn(s,t-.03,i),qo,0,(t-.03)/2,a*(e/2+i/2)),Un(tt(n+2*i+.04,.03,e+2*n+2*i+.04,.012),br,a*(s/2+i+n/2),t+.015,0),Un(tt(s,.03,n+2*i+.04,.012),br,0,t+.015,a*(e/2+i+n/2));Un(tt(s*.4,.08,.08,.03),br,0,t*.55,e/2+i+n+.03);let r=new Yn;r.position.set(0,t,-(e/2+i+n)),r.rotation.x=r0,jo.add(r),Un(new Jn(.045,.045,s*.92,10).rotateZ(Math.PI/2),br,0,t,-(e/2+i+n));let o=e+2*n+2*i;Un(tt(s+2*n+2*i,.12,o,.05),Wo,0,.06,o/2,r),Un(tt(s-.1,.04,e-.1,.015),zd,0,-.02,o/2,r),An=new Ft(new Kn(.7,.7),new mn({transparent:!0,depthWrite:!1,opacity:.92})),An.rotation.x=Math.PI/2,An.position.set(s*.22,-.045,o/2),An.visible=!1,r.add(An),ln.hinge=r}var Vd=[],o0=null,fT=.9,Bd=new R;function mT(s){let e=0;for(let t of Vd)Bd.copy(t).project(s),e=Math.max(e,Math.abs(Bd.x),Math.abs(Bd.y));return e}function a0(){Ri=new tc({canvas:Pi,antialias:Zg.aa,powerPreference:"high-performance"}),Ri.setPixelRatio(Zg.pr),Ri.shadowMap.enabled=!1,an=new ho,an.background=new We(rt.bg),Ht=new tn(48,1,.1,60),Go=new Ft(new Kn(30,30),Hd),Go.rotation.x=-Math.PI/2,Go.position.y=-.17,an.add(Go),Ho=new Ft(new Kn(Xo.w+2.4,Xo.d+2.4),new mn({map:oc("blob"),color:924202,transparent:!0,opacity:.75,depthWrite:!1})),Ho.rotation.x=-Math.PI/2,Ho.position.y=-.165,an.add(Ho),an.add(jo),pT();for(let e of Ii)an.add(e);an.add(Cn);let s=oc("ring");for(let e=0;e<4;e++){let t=new mo(new ir({map:s,color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));t.visible=!1,t.renderOrder=10,an.add(t),bs.push(t)}return Et.mesh=new Ft(mc[0],new mn({color:16773800,side:$t,transparent:!0,opacity:.9,depthWrite:!1})),Et.mesh.visible=!1,Et.mesh.renderOrder=5,an.add(Et.mesh),jo.updateMatrixWorld(!0),jo.traverse(e=>{if(!e.isMesh)return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;for(let n of[t.min.x,t.max.x])for(let i of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])Vd.push(e.localToWorld(new R(n,i,r)))}),o0=new on().setFromPoints(Vd).getCenter(new R),gc(fc),{renderer:Ri,scene:an,camera:Ht}}function gc(s){fc=s,ac&&ac.dispose(),ac=jg(s.matcap||rt.matcap);for(let e of[...Gd,Wo,qo,zd,br])e.matcap=ac,e.needsUpdate=!0;Rt.forEach((e,t)=>Xg(mc[t],(s.items&&s.items[e.id])??e.color,s.accents||sc)),Wo.color.set(s.caseShell),qo.color.set(s.lining),zd.color.set(s.lidInner??s.lining),br.color.set(s.caseTrim),an&&an.background.set(cc==="silhouette"?16777215:s.bg),Hd.color.set(s.ground),vc(Mr)}function vc(s){Mr=s||null,An&&(An.visible=!!Mr&&cc!=="silhouette",Mr&&(An.material.map&&An.material.map.dispose(),An.material.map=$g(Mr,fc.decalColor||rt.decalColor),An.material.needsUpdate=!0))}function l0(s){cc=s||null;let e=cc==="silhouette";Ii.forEach((t,n)=>t.material=e?cT:Gd[n]);for(let t of s0)t.material=e?hT:t.userData.mat;Go.material=e?uT:Hd,an.background.set(e?16777215:fc.bg),Cn.visible=!e,Ho.visible=!e;for(let t of bs)t.visible=!1;Et.item=null,An.visible=!e&&!!Mr}function Wd(s,e){let t=s?dT:r0;if(ln.anim=null,ln.closed=s,!e){ln.hinge.rotation.x=t;return}ln.anim={t0:performance.now(),from:ln.hinge.rotation.x,to:t}}function c0(s){if(!ln.anim)return;let e=kn((s-ln.anim.t0)/Ue.LID_MS,0,1),t=1-(1-e)**3;ln.hinge.rotation.x=ln.anim.from+(ln.anim.to-ln.anim.from)*t,e>=1&&(ln.anim=null)}function h0(){return ln.closed}var Tr=new Ve,uc=new R,Qg=new Dt,xI=new R(1,1,1),gT=new Dt,dc=new R;function vT(s){if(s.shadow<0)return;let{x:e,y:t,z:n,w:i}=s.body.quaternion,r=1-2*(t*t+n*n),o=2*(e*t-n*i),a=2*(e*n+t*i),l=2*(e*t+n*i),c=1-2*(e*e+n*n),h=2*(t*n-e*i),u=2*(e*n-t*i),p=2*(t*n+e*i),f=1-2*(e*e+t*t),d=s.half.x,v=s.half.y,g=s.half.z,m=Math.abs(r)*d+Math.abs(o)*v+Math.abs(a)*g,_=Math.abs(u)*d+Math.abs(p)*v+Math.abs(f)*g,y=Math.abs(l)*d+Math.abs(c)*v+Math.abs(h)*g;uc.set(s.body.position.x,s.body.position.y-y+.006,s.body.position.z),dc.set(m*1.3,1,_*1.3),Tr.compose(uc,gT,dc),Cn.setMatrixAt(s.shadow,Tr),Cn.instanceMatrix.needsUpdate=!0}function _T(s){s.shadow=hc.length?hc.pop():Od++,Cn.count=Od}function yT(s){s.shadow<0||(Tr.makeScale(0,0,0),Cn.setMatrixAt(s.shadow,Tr),Cn.instanceMatrix.needsUpdate=!0,hc.push(s.shadow),s.shadow=-1)}function pc(s){uc.copy(s.body.position),Qg.copy(s.body.quaternion);let e=s.pop||1;dc.set(e,e,e),Tr.compose(uc,Qg,dc),Ii[s.type].setMatrixAt(s.slot,Tr),Ii[s.type].instanceMatrix.needsUpdate=!0,s.needSync=!1,vT(s)}function u0(s){let e=Ar[s.type];s.slot=e.length,e.push(s),Ii[s.type].count=e.length,s.shadow>=0||_T(s),pc(s)}function _c(s){let e=Ar[s.type],t=e.length-1;if(s.slot!==t){let n=e[t];e[s.slot]=n,n.slot=s.slot,pc(n)}e.pop(),Ii[s.type].count=t,s.slot=-1,yT(s)}function d0(){for(let s of Ar)s.length=0;for(let s of Ii)s.count=0;hc.length=0,Od=0,Cn.count=0}function p0(){let s=0;for(let e of Ar)s+=e.length;return s}function yc(){let s=!1;for(let e of Ar)for(let t of e)t.body.sleepState!==lT?(pc(t),t.needSync=!0,s=!0):t.needSync&&(pc(t),s=!0);if(s)for(let e of Ii)e.count&&(e.instanceMatrix.needsUpdate=!0)}var wr=new Map,bs=[],xT=0,Et={mesh:null,item:null,t0:0,ms:0},ts=0,Er=!1,Ud=0,e0=new bn,t0=new Dt,kd=new Dt;function qd(s){Er=!!s,Er&&jd()}function jd(){for(let s of wr.keys())s.pop=1;wr.clear();for(let s of bs)s.visible=!1;Et.item=null,ts=0}function f0(s){Er||!s||s.state!=="inCase"||(wr.set(s,performance.now()),s.needSync=!0)}function m0(s){if(Er||!bs.length)return;let e=bs[xT++%bs.length];e.position.set(s.x,s.y,s.z),e.userData.t0=performance.now(),e.visible=!0,e.material.opacity=.95}function g0(s,e){Er||!Et.mesh||(Et.item=s,Et.t0=performance.now(),Et.ms=e,Et.mesh.geometry=mc[s.type])}function Xd(s){Er||(ts=Math.min(1,ts+s))}function v0(s){let e=Ud?Math.min(.1,(s-Ud)/1e3):0;Ud=s,ts>0&&(ts=Math.max(0,ts-Ne.SHAKE_DECAY*e));for(let[t,n]of wr){if(t.state!=="inCase"){t.pop=1,wr.delete(t);continue}let i=(s-n)/Ne.PRESS_MS;i>=1?(t.pop=1,t.needSync=!0,wr.delete(t)):(t.pop=1+(Ne.PRESS_POP-1)*(i<.35?i/.35:1-(i-.35)/.65),t.needSync=!0)}for(let t of bs){if(!t.visible)continue;let n=(s-t.userData.t0)/Ne.RING_MS;if(n>=1){t.visible=!1;continue}let i=Ne.RING_SIZE*(.25+.75*ea.outCubic(n));t.scale.set(i,i,1),t.material.opacity=.95*(1-n*n)}if(Et.item){let t=Et.item;if((s-Et.t0)/Et.ms>=1||t.state!=="inCase")Et.item=null;else{Et.mesh.position.copy(t.body.position),Et.mesh.quaternion.copy(t.body.quaternion);let i=1.1+.035*Math.sin(s/45);Et.mesh.scale.set(i,i,i),Et.mesh.material.opacity=.55+.4*Math.sin(s/60)}}Et.mesh.visible=!!Et.item}var xc=new Lo,n0=new le,_0=new rn(new R(0,1,0),0),ST=new rn(new R(0,1,0),0),Ci=new R;function Yd(s,e){let t=Pi.getBoundingClientRect();n0.set((s-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),xc.setFromCamera(n0,Ht)}function $d(s,e){Yd(s,e);let t=xc.intersectObjects(Ii,!1);if(!t.length)return null;let n=Ar[t[0].object.userData.type][t[0].instanceId];return n&&n.state==="inCase"?{item:n,point:{x:t[0].point.x,y:t[0].point.y,z:t[0].point.z}}:null}function y0(s,e){return Yd(s,e),xc.ray.intersectPlane(ST,Ci)&&Math.abs(Ci.x)<=Xo.w/2&&Math.abs(Ci.z)<=Xo.d/2?{x:Ci.x,z:Ci.z}:null}function x0(s){_0.constant=-s}function S0(s,e){return Yd(s,e),xc.ray.intersectPlane(_0,Ci)?{x:Ci.x,y:Ci.y,z:Ci.z}:null}var MT=new R;function Zd(s,e,t){let n=MT.set(s,e,t).project(Ht),i=Pi.getBoundingClientRect();return{x:i.left+(n.x+1)/2*i.width,y:i.top+(1-n.y)/2*i.height}}function M0(){let s=Pi.clientWidth,e=Pi.clientHeight;if(!s||!e)return!1;Ri.setSize(s,e,!1),Ht.aspect=s/e,Ht.updateProjectionMatrix();let t=o0,n=2,i=40;for(let l=0;l<40;l++){let c=(n+i)/2,h=-Kg*c*Math.tan(_r.degToRad(Ht.fov)/2),u=t.clone().addScaledVector(Jg,h);Ht.position.copy(u).addScaledVector(lc,c),Ht.lookAt(u),mT(Ht)<=fT?i=c:n=c}let r=i,o=-Kg*r*Math.tan(_r.degToRad(Ht.fov)/2),a=t.clone().addScaledVector(Jg,o);return Ht.position.copy(a).addScaledVector(lc,r),Ht.lookAt(a),kd.copy(Ht.quaternion),!0}function b0(){let s=_r.degToRad(Ne.SHAKE_MAX_DEG)*ts*ts;if(s>0){let e=performance.now()/1e3;e0.set(Math.sin(e*29.7)*s*.7,Math.sin(e*37.1+1.3)*s,Math.sin(e*43.3+2.1)*s*.6,"YXZ"),t0.setFromEuler(e0),Ht.quaternion.copy(kd).multiply(t0)}else Ht.quaternion.copy(kd);Ri.render(an,Ht)}function Sc(){return{drawCalls:Ri.info.render.calls,triangles:Ri.info.render.triangles,pixelRatio:Ri.getPixelRatio()}}var Cr=Ue.CASE;function Jd(s){let e=s.cell??.6;return{cell:e,cols:Math.max(1,Math.floor((Cr.w-.1)/e)),rows:Math.max(1,Math.floor((Cr.d-.1)/e))}}function w0(s,e){let{cols:t,rows:n}=Jd(s),i=t*n,r=s.types*s.perType,o=Math.floor(r/i),a=new Array(i).fill(o),l=eh(ta(i),e);for(let p=0;p<r%i;p++)a[l[p]]++;if(s.mound){let p=(t-1)/2,f=(n-1)/2,d=m=>(m%t-p)**2+(Math.floor(m/t)-f)**2,v=ta(i).sort((m,_)=>d(m)-d(_)),g=Math.min(Math.floor(i/3),Math.floor((o-1)*i/2));for(let m=0;m<g;m++)a[v[m]]++,a[v[i-1-m]]--}let c=Math.max(...a),h=[];for(let p=0;p<c;p++){let f=eh(ta(i).filter(d=>a[d]>p),e);for(let d of f)h.push(d)}let u=Math.floor(e()*s.types);return h.map((p,f)=>({col:p,type:(f+u)%s.types}))}function T0(s,e,t,n,i,r){let{cell:o,cols:a,rows:l}=t,c=i.x+.05,h=i.z+.05,u=kn((s.col%a-(a-1)/2)*o+(r()-.5)*e.jitter,-Cr.w/2+c,Cr.w/2-c),p=kn((Math.floor(s.col/a)-(l-1)/2)*o+(r()-.5)*e.jitter,-Cr.d/2+h,Cr.d/2-h),f=(n[s.col]??0)+i.y+.02;return{x:u,y:f,z:p,euler:[(r()-.5)*e.tilt,(r()-.5)*2*e.yaw,(r()-.5)*e.tilt]}}var E0="g01.";function ns(s,e){try{let t=localStorage.getItem(E0+s);return t==null?e:JSON.parse(t)}catch{return e}}function Rr(s,e){try{localStorage.setItem(E0+s,JSON.stringify(e))}catch{}}var Mc=[1,5,10,20,50,100];function A0(s){let e=ns("fail."+s,0)+1;return Rr("fail."+s,e),e}function Kd(s){let e=ns("fail."+s,0),t=0;for(let n of Mc)e>=n&&(t=n);return{count:e,tier:t,next:Mc.find(n=>n>e)||null}}function wT(s){let e=new TextEncoder().encode(JSON.stringify(s)),t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function TT(s){if(!s)return null;try{let e=s.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";let t=atob(e),n=Uint8Array.from(t,i=>i.charCodeAt(0));return JSON.parse(new TextDecoder().decode(n))}catch{return null}}function bc(){return new Date(Date.now()+480*6e4).toISOString().slice(0,10)}var wc=s=>"daily."+s;function ET(s){let e=2166136261;for(let t of s)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return 1e3+e%9e3}function C0(s){return{name:"\u6BCF\u65E5\u884C\u674E\u7BB1",types:8,perType:3,seed:ET(s),jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:`\u6BCF\u65E5\u9650\u5B9A \xB7 ${Number(s.slice(5,7))} \u6708 ${Number(s.slice(8,10))} \u65E5 \xB7 \u8FDB\u5EA6\u81EA\u52A8\u4FDD\u5B58\uFF0C\u968F\u65F6\u56DE\u6765\u63A5\u7740\u88C5`}}function Tc(){let s=new URLSearchParams(location.search);return{share:TT(s.get("share")),theme:s.get("theme")||"",artgate:s.get("artgate")||"",dev:s.get("dev")==="1",daily:s.get("daily")==="1",yaw:s.get("yaw")||""}}function R0(s){return location.origin+location.pathname+"?share="+wT(s)}async function P0(s,e,t,n){try{if(window.wx&&typeof window.wx.updateAppMessageShareData=="function")return window.wx.updateAppMessageShareData({title:e,desc:t,link:s,imgUrl:n,success(){},cancel(){}}),"wx"}catch{}try{if(navigator.share)return await navigator.share({title:e,text:t,url:s}),"native"}catch(i){if(i&&i.name==="AbortError")return"abort"}try{return await navigator.clipboard.writeText(s),"copy"}catch{}return"none"}var ot=s=>document.querySelector(s),B0=s=>"#"+s.toString(16).padStart(6,"0"),U0=ot("#app"),ip=ot("#fly"),CT=ot("#chips"),Qd=ot("#slotbar"),O0=[...document.querySelectorAll("#slotRow .slot")],RT=ot("#hud1"),PT=ot("#hud2"),IT=ot("#slotHint"),ep=ot("#toast"),LT=ot("#flash"),tp=ot("#overlay"),I0=ot("#ovTitle"),L0=ot("#ovSub"),Ec=ot("#ovBtn"),N0=ot("#ovBadge"),D0=ot("#ovShare"),z0=ot("#home"),vn=new Map,Cc=new Set,sp=Rt.map(s=>s.color),Ac=null,Li=null,NT={play:"\u8FDB\u884C\u4E2D",win:"\u901A\u5173",lose:"\u7206\u7BB1",idle:"\u5F85\u673A"},V0=s=>sp[s];function rp(s){sp=Rt.map(t=>(s.items&&s.items[t.id])??t.color),document.documentElement.style.setProperty("--brand",B0(s.caseShell));let e=Ne.LAND_BACK-1;document.documentElement.style.setProperty("--pop0",(1+e*.245).toFixed(3)),document.documentElement.style.setProperty("--pop1",(1-e*.067).toFixed(3)),document.documentElement.style.setProperty("--magnet-ms",Ne.MAGNET_MS+"ms")}function op(s){Ac=s}function k0(s){for(let e of s){let t=vn.get(e.id);t&&lp(t,e)}}function G0(s){IT.textContent=s}function ap(s){document.body.classList.toggle("clean",!!s)}function lp(s,e){let t=Rt[e.type],n=O0[0].offsetWidth||44,i=t.id==="bottle"?Math.round(n*.62):n,r=t.id==="laptop"?Math.round(n*.72):t.id==="hat"?Math.round(n*.8):n;s.dataset.type=t.id,s.style.setProperty("--col",B0(sp[e.type])),s.style.setProperty("--chip",i+"px"),s.style.width=i+"px",s.style.height=r+"px"}function Yo(s){s.forEach((e,t)=>{let n=vn.get(e.id);n||(n=document.createElement("div"),n.className="chip "+Rt[e.type].shape,lp(n,e),n.classList.add("landing"),CT.appendChild(n),vn.set(e.id,n));let i=O0[t];n.style.setProperty("--x",i.offsetLeft+(i.offsetWidth-n.offsetWidth)/2+"px"),n.style.setProperty("--y",i.offsetTop+(i.offsetHeight-n.offsetHeight)/2+"px")})}function H0(s,e,t){let n=vn.get(s.id);if(!n){t();return}let i=U0.getBoundingClientRect(),r={x:e.x-i.left,y:e.y-i.top},o=document.createElement("div");o.className="fly "+Rt[s.type].shape,lp(o,s),n.classList.add("landing"),ip.appendChild(o);let a=o.offsetWidth/2,l=o.offsetHeight/2,c=n.getBoundingClientRect(),h={x:c.left-i.left+c.width/2,y:c.top-i.top+c.height/2},u=Ne.FLY_ARC*Math.hypot(h.x-r.x,h.y-r.y),p=performance.now(),f={done:!1,raf:0,timer:0},d=()=>{let v=Ac??Math.min(1,(performance.now()-p)/Ne.FLY_MS),g=ea.outCubic(v),m=Vp(r,h,g,u),_=Ne.FLY_SCALE_FROM+(1-Ne.FLY_SCALE_FROM)*g;o.style.transform=`translate(${m.x-a}px, ${m.y-l}px) scale(${_})`,Ac===null&&v<1&&(f.raf=requestAnimationFrame(d))};f.land=()=>{f.done||(f.done=!0,cancelAnimationFrame(f.raf),clearTimeout(f.timer),Cc.delete(f),o.remove(),n.classList.remove("landing"),n.classList.add("pop"),DT(s),t())},Cc.add(f),d(),Ac===null&&(f.timer=setTimeout(f.land,Ne.FLY_MS))}function DT(s){let e=vn.get(s.id);if(!e)return;let t=r=>parseFloat(r.style.getPropertyValue("--x"))||0,n=t(e),i=[e];for(let[r,o]of vn){if(o===e||o.dataset.type!==e.dataset.type||o.classList.contains("clearing"))continue;let a=t(o)<n?1:-1;o.style.setProperty("--mx",a*Ne.MAGNET_PX+"px"),o.classList.remove("magnet"),o.offsetWidth,o.classList.add("magnet"),i.push(o)}e.style.setProperty("--mx",Ne.MAGNET_PX+"px"),setTimeout(()=>{for(let r of i)r.style.removeProperty("--mx")},Ne.MAGNET_MS+30)}function W0(s){for(let e of s){let t=vn.get(e);t&&(t.classList.remove("hitflash"),t.offsetWidth,t.classList.add("hitflash"))}}function q0(s,e){for(let t of s)vn.get(t)?.classList.add("clearing");setTimeout(()=>{for(let t of s)vn.get(t)?.remove(),vn.delete(t);e()},260)}function j0(s,e){let t=vn.get(s);if(!t)return;let n=t.getBoundingClientRect(),i=U0.getBoundingClientRect(),r=n.left-i.left+n.width/2,o=n.top-i.top+n.height/2;for(let a=0;a<Ne.BURST_PER_CHIP;a++){let l=document.createElement("i");l.className="pt";let c=5+Math.random()*7;l.style.width=l.style.height=c+"px",a%2&&(l.style.borderRadius="50%"),l.style.background=a%3===0?"#ffffff":e,ip.appendChild(l);let h=a/Ne.BURST_PER_CHIP*Math.PI*2+Math.random()*.7,u=Ne.BURST_PX*(.55+Math.random()*.6);l.animate([{transform:`translate(${r-c/2}px, ${o-c/2}px) scale(1)`,opacity:1},{transform:`translate(${r+Math.cos(h)*u-c/2}px, ${o+Math.sin(h)*u*.7-18+26-c/2}px) scale(.2)`,opacity:0}],{duration:Ne.BURST_MS,easing:"cubic-bezier(.1, .7, .3, 1)"}).onfinish=()=>l.remove()}}function X0(s){LT.animate([{opacity:s},{opacity:0}],{duration:140,easing:"ease-out"})}function Y0(){Qd.classList.remove("pulse"),Qd.offsetWidth,Qd.classList.add("pulse")}function $0(){for(let s of Cc)s.done=!0,cancelAnimationFrame(s.raf),clearTimeout(s.timer);Cc.clear(),vn.forEach(s=>s.remove()),vn.clear(),ip.replaceChildren()}function Z0(s,e){tp.classList.toggle("win",s==="win");let t=e.custom?e.name:`\u7B2C ${e.level+1} \u5173 \xB7 ${e.name}`;N0.replaceChildren(),D0.classList.toggle("hidden",s!=="lose"),s==="win"?(I0.textContent="\u51FA\u53D1\uFF01",L0.textContent=`${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Ec.textContent=e.daily?"\u56DE\u4E3B\u9875":"\u4E0B\u4E00\u5173",Ec.onclick=e.onNext):(I0.textContent="\u7206\u7BB1\u4E86\uFF01",L0.textContent=`${t} \xB7 7 \u4E2A\u69FD\u4F4D\u585E\u6EE1\uFF0C\u6CA1\u51D1\u9F50\u4E09\u4E2A\u540C\u6B3E \xB7 \u7528\u65F6 ${e.secs}s`,Ec.textContent=e.shared?"\u6211\u81EA\u5DF1\u518D\u6765\u4E00\u5C40":"\u518D\u8BD5\u4E00\u6B21",Ec.onclick=e.onRetry,e.fail&&N0.appendChild(FT(e.fail)),D0.onclick=e.onShare),tp.classList.remove("hidden")}function FT(s){let e=document.createElement("div");e.className="badge";let t=document.createElement("span");t.className="medals";for(let i of Mc){let r=document.createElement("span");r.className="medal"+(s.count>=i?" on":""),r.textContent=String(i),t.appendChild(r)}let n=document.createElement("span");return n.className="medalNote",n.textContent=`\u8FD9\u5173\u8D25\u4E86 ${s.count} \u6B21${s.next?` \xB7 \u518D\u8D25 ${s.next-s.count} \u6B21\u89E3\u9501\u4E0B\u4E00\u679A\u5FBD\u7AE0`:" \xB7 \u5FBD\u7AE0\u5DF2\u96C6\u6EE1"}`,e.append(t,n),e}function J0(){tp.classList.add("hidden")}function K0(s){Li=s,ot("#btnHome").onclick=cp,ot("#homeClose").onclick=np,ot("#homeDaily").onclick=()=>{np(),s.onDaily()},ot("#tglSfx").onchange=e=>s.onToggle("sfx",e.target.checked),ot("#tglVib").onchange=e=>s.onToggle("vib",e.target.checked)}function cp(){if(!Li)return;let s=ot("#homeLevels");s.replaceChildren(),Li.levels().forEach((l,c)=>{let h=document.createElement("button");h.className="lv";let u=document.createElement("b");u.textContent=`\u7B2C ${c+1} \u5173`;let p=document.createElement("span");p.textContent=l.name,h.append(u,p);let f=document.createElement("em");l.fail.count?f.textContent=`\u8D25 ${l.fail.count} \u6B21${l.fail.tier?` \xB7 \u5FBD\u7AE0 ${l.fail.tier}`:""}${l.won?" \xB7 \u5DF2\u901A":""}`:l.won?f.textContent="\u5DF2\u901A\u5173":f.textContent="\u8FD8\u6CA1\u73A9",h.appendChild(f),h.onclick=()=>{np(),Li.onLevel(c)},s.appendChild(h)});let e=Li.daily(),t=ot("#homeDaily");t.replaceChildren();let n=document.createElement("b");n.textContent="\u6BCF\u65E5\u884C\u674E\u7BB1";let i=document.createElement("span"),r=e.saved&&Array.isArray(e.saved.gone)?e.saved.gone.length:0;i.textContent=e.saved?e.saved.done==="win"?`${e.day} \xB7 \u5DF2\u901A\u5173`:`${e.day} \xB7 \u5DF2\u88C5 ${r} / 24 \u4EF6 \xB7 \u63A5\u7740\u4E0A\u6B21\u7EE7\u7EED`:`${e.day} \xB7 \u4ECA\u65E5\u8FD8\u6CA1\u5F00\u7BB1 \xB7 \u8FDB\u5EA6\u53EF\u7EED\u6253`,t.append(n,i);let o=ot("#homeThemes");o.replaceChildren();for(let l of Li.themes){let c=document.createElement("button");c.className="theme"+(l.id===Li.theme()?" on":""),c.disabled=!l.packed,c.textContent=l.name+(l.packed?"":" \xB7 \u89C4\u5212\u4E2D"),c.onclick=()=>Li.onTheme(l.id),o.appendChild(c)}let a=Li.settings();ot("#tglSfx").checked=a.sfx,ot("#tglVib").checked=a.vib,z0.classList.remove("hidden")}function np(){z0.classList.add("hidden")}var F0=0;function Ni(s){ep.textContent=s,ep.classList.add("show"),clearTimeout(F0),F0=setTimeout(()=>ep.classList.remove("show"),1100)}function Q0(s){let e=s.custom?s.name:`\u7B2C${s.level+1}\u5173 ${s.name}`;RT.textContent=`${e}${s.shared?" \xB7 \u6C42\u52A9\u5C40":""}\u3000\u5269 ${s.inCase}\u3000\u69FD ${s.slots}/${s.slotMax}\u3000\u6D88 ${s.triples}\u7EC4\u3000${s.secs}s`,PT.textContent=`fps ${s.fps<30?s.fps.toFixed(1):Math.round(s.fps)} \xB7 draw ${s.drawCalls} \xB7 \u7269\u4F53 ${s.inCase}(\u9192${s.awake}) \xB7 \u70B9/\u62D6/\u538B ${s.stats.taps}/${s.stats.drags}/${s.stats.buried} \xB7 seed ${s.seed} \xB7 ${NT[s.phase]||s.phase}${s.errors?" \xB7 ERR "+s.errors:""}`}function ev(s){ot("#btnRestart").onclick=s.onRestart,ot("#btnNext").onclick=s.onNext;let e=!1;ot("#btnAuto").onclick=async()=>{if(e)return;e=!0;let t=await s.onAuto();e=!1,console.log("[autoplay]",JSON.stringify(t)),Ni(`\u81EA\u52A8\u8BD5\u73A9\uFF1A${t.result} ${t.timeSec}s \u70B9${t.picks} \u7FFB${t.digs}`)}}function tv(s){let e={cfg:s.cfg,errors:s.errors,state:()=>{let t=s.getSlots(),n={};t.forEach(r=>n[r.type]=(n[r.type]||0)+1);let i=s.renderInfo();return{level:s.state.level,name:s.state.name,seed:s.state.seed,dig:!!s.state.dig,phase:s.state.phase,pendingEnd:s.state.pendingEnd,endResult:s.state.endResult,remaining:s.items.filter(r=>r.state==="inCase").length,flying:s.items.filter(r=>r.state==="flying").length,sceneItems:s.sceneItems(),lidClosed:s.lidClosed(),slots:t.map(r=>r.id),slotTypes:t.map(r=>s.typeId(r.type)),slotCounts:n,remainingByType:s.remainingByType(),stats:{...s.stats},timeSec:+(((s.state.t1&&s.state.pendingEnd?s.state.t1:performance.now())-s.state.t0)/1e3).toFixed(1),fps:s.fps(),drawCalls:i.drawCalls,triangles:i.triangles,awake:s.awakeCount(),bodies:s.bodyCount(),physSteps:s.steps(),lockstep:s.getLockstep(),errors:[...s.errors]}},item:t=>{let n=s.items.find(i=>i.id===t);return n?{id:n.id,type:n.type,typeId:s.typeId(n.type),state:n.state,buried:s.isBuried(n),asleep:s.isAsleep(n.body),pos:[n.body.position.x,n.body.position.y,n.body.position.z].map(i=>+i.toFixed(3))}:null},items:()=>s.items.map(t=>e.item(t.id)),accessibleItems:()=>s.items.filter(t=>t.state==="inCase"&&!s.isBuried(t)).map(t=>t.id),wakeAll:()=>s.wakeAll(),floaters:()=>s.items.filter(t=>{if(t.state!=="inCase"||!s.isAsleep(t.body))return!1;let n=s.supportGap(t.body);return!n.wall&&n.gap>s.cfg.FLOAT_GAP}).map(t=>t.id),isBuried:t=>s.isBuried(s.items.find(n=>n.id===t)),blockersOf:t=>s.blockersOf(s.items.find(n=>n.id===t)),trySelectById:t=>{let n=s.items.find(i=>i.id===t);return n?s.trySelect(n,"api"):!1},dragItem:t=>{let n=s.items.find(r=>r.id===t);if(!n||n.state!=="inCase"||s.dragInfo()||s.state.phase!=="play"||s.state.pendingEnd)return!1;let i=n.body;return s.beginDrag(n,i.position.x,i.position.y+n.half.y,i.position.z)},dragTarget:(t,n)=>s.moveDragTarget(t,n),drop:()=>s.endDrag(),dragState:()=>s.dragInfo(),lockstep:t=>s.setLockstep(t),advance:(t,n)=>new Promise(i=>{e.lockstep(!0);let r=Math.max(0,Math.round(t));if(n&&n.fast){for(;r-- >0;)s.stepPhysics();s.syncMeshes(),s.updateHud(),i();return}let o,a=l=>{let c=o===void 0?s.cfg.PHYS.step:Math.max(0,Math.min(.25,(l-o)/1e3));o=l;let h=Math.min(r,Math.max(1,Math.round(c/s.cfg.PHYS.step)));for(let u=0;u<h;u++)s.stepPhysics();r-=h,s.syncMeshes(),s.updateHud(),r>0?requestAnimationFrame(a):i()};r>0?requestAnimationFrame(a):i()}),screenPos:t=>{let n=s.items.find(i=>i.id===t);if(!n||n.state!=="inCase")return null;for(let[i,r]of s.coverOffsets){let o=s.worldToScreen(n.body.position.x+i*n.half.x,n.body.position.y+n.half.y,n.body.position.z+r*n.half.z);if(e.pickAt(o.x,o.y)===t)return o}return null},pickAt:(t,n)=>{let i=s.pickItem(t,n);return i?i.item.id:null},awakeBodies:s.awakeCount,perfReset:s.perfReset,perf:s.perfSnapshot,restart:()=>s.loadLevel(s.state.level),nextLevel:()=>s.loadLevel(s.state.level+1),loadLevel:s.loadLevel};return e}var Bc=[],UT=0;function rv(s){if(s instanceof Error)return s.message;if(typeof s=="string")return s;try{return JSON.stringify(s)}catch{return String(s)}}function _p(s){Bc.push(String(s)),UT++}window.addEventListener("error",s=>_p(s.message||s.error||s));window.addEventListener("unhandledrejection",s=>_p("rejection: "+rv(s.reason)));var OT=console.error.bind(console);console.error=(...s)=>{_p("console.error: "+s.map(rv).join(" ")),OT(...s)};var{renderer:ov,scene:zT,camera:VT}=a0(),Uc=kp(),Nc=ns("sfx",!0),pp=ns("vib",!0),Dc=0,Pc=0,Ic=0,nv=0,iv=0,sv=0,fp=0,Fc=null,Pr=new Map;for(let s of["pointerdown","keydown"])window.addEventListener(s,()=>Uc.unlock(),{once:!0,capture:!0});function ri(s,e){Nc&&Uc.play(s,e)}function kT(){if(pp)try{window.wx&&typeof window.wx.vibrateShort=="function"?window.wx.vibrateShort({type:"light"}):navigator.vibrate&&navigator.vibrate(Ne.VIBRATE_MS)}catch{}}function av(s){if(Jt)return;let e=performance.now();for(let t of s)t&&t.state==="inCase"&&Pr.set(t,{until:e+2500,falling:!1})}function GT(s){if(Pr.size)for(let[e,t]of Pr){if(e.state!=="inCase"||ba(e.body)||s>t.until){Pr.delete(e);continue}e.body.velocity.y<-Ne.IMPACT_MIN_VY?t.falling=!0:t.falling&&(Pr.delete(e),s-sv>=Ne.IMPACT_GAP_MS&&fp<Ne.IMPACT_MAX&&(sv=s,fp++,ri("impact",Rt[e.type].mat)))}}var vt=[],HT=1,hp=Qc(1);function WT(s){let{body:e,half:t}=gf(s),n={id:HT++,type:s,body:e,half:t,state:"inCase",slot:-1,needSync:!1,selectedAt:0,pickPos:[0,0,0]};return e.userData=n,n}var ve={level:0,phase:"idle",pendingEnd:!1,endResult:null,t0:0,t1:0,seed:0,name:"",dig:!1,overrides:null,daily:null,shared:!1},Jt=!1;function lv(){_f()}function yp(){let s=0;for(let e of vt)e.state==="inCase"&&!ba(e.body)&&s++;return s}function Oc(s){for(let e of vt)e.state==="inCase"&&e!==s&&e.body.wakeUp()}var On={taps:0,drags:0,buried:0,triples:0},cv=0,Ct=[],mp=0,Di=0,xp="",gp=null,Sp=!1;function qT(){clearTimeout(mp),clearTimeout(Pc),clearTimeout(Ic),Pr.clear(),Fc=null,Jo();for(let s of vt)s.state==="inCase"&&jr(s.body);vt.length=0,d0(),jd(),Ct=[],$0(),J0(),Wd(!1,!1)}function zn(s,e){qT(),Sp=!1,op(null),Sf(),Bc.length=0,Jt=!!(e&&e.lockstep),qd(Jt),Di=0,Dc=0;let t=Object.assign({},As[(s%As.length+As.length)%As.length],e&&e.overrides||{}),n=t.types*t.perType;if(t.perType%3!==0)throw new Error(`\u5173\u5361\u300C${t.name}\u300DperType=${t.perType} \u4E0D\u662F 3 \u7684\u500D\u6570\uFF0C\u4F1A\u6709\u540C\u6B3E\u6D88\u4E0D\u5E72\u51C0`);if(n>Ue.LIMITS.maxItems)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u7269\u54C1\u6570 ${n} \u8D85\u8FC7\u5355\u5173\u4E0A\u9650 ${Ue.LIMITS.maxItems}\uFF08\u7269\u7406\u9884\u7B97\uFF0C\u89C1 levels.js\uFF09`);hp=Qc(t.seed),ve.level=s,ve.name=t.name,ve.seed=t.seed,ve.dig=!!t.dig,ve.overrides=e&&e.overrides||null,ve.daily=e&&e.daily||null,ve.shared=!!(e&&e.shared),ve.phase="play",ve.pendingEnd=!1,ve.endResult=null,xp="",gp=null,Object.assign(On,{taps:0,drags:0,buried:0,triples:0}),cv=0,G0(t.hint);let i=Jd(t),r={};w0(t,hp).forEach(o=>{let a=WT(o.type),l=T0(o,t,i,r,a.half,hp);r[o.col]=l.y+a.half.y,a.body.position.set(l.x,l.y,l.z),a.body.quaternion.setFromEuler(l.euler[0],l.euler[1],l.euler[2]),Mf(a.body),vt.push(a)});for(let o=0;o<Ue.PRESETTLE_STEPS;o++)Sh();vt.forEach(o=>o.body.wakeUp());for(let o=0;o<Ue.PRESETTLE_WAKE_STEPS;o++)Sh();for(let o of vt)u0(o);xf(),ve.t0=performance.now(),vv(),Yo(Ct),ws(!0)}function Zo(s){if(!s||s.state!=="inCase")return!1;let e=Mh(s);return!!e[0]||e.slice(1).filter(Boolean).length>=Ue.BURIED_EDGE_MIN}function jT(s){if(!s||s.state!=="inCase")return[];let e=new Set;return Mh(s).filter(Boolean).sort((t,n)=>n.y-t.y).map(t=>t.item.id).filter(t=>!e.has(t)&&e.add(t))}function hv(s,e){return Ns()===s?!1:(Oc(s),x0(Ef(s,e)),On.drags++,Jt||(Fc=vt.map(t=>t.state==="inCase"&&t!==s&&Zo(t))),!0)}function Jo(){let s=Ns(),e=Af();return e&&(Oc(),!Jt&&ve.phase==="play"&&(av([s]),dv(Fc)),Fc=null),e}function uv(){if(Jt||ve.phase!=="play"||ve.pendingEnd)return;let s=performance.now();if(s-nv<Ne.TOSS_COOLDOWN_MS)return;nv=s;let e=vt.map(n=>n.state==="inCase"&&n!==Ns()&&Zo(n)),t=[];for(let n of vt){if(n.state!=="inCase"||n===Ns())continue;let i=n.body;i.wakeUp(),i.velocity.y+=Ne.TOSS_VY*(.8+Math.random()*.4),i.velocity.x+=(Math.random()-.5)*2*Ne.TOSS_VXZ,i.velocity.z+=(Math.random()-.5)*2*Ne.TOSS_VXZ,i.angularVelocity.x+=(Math.random()-.5)*Ne.TOSS_SPIN,i.angularVelocity.z+=(Math.random()-.5)*Ne.TOSS_SPIN,t.push(n)}fp=0,cv++,Xd(.18),ri("toss"),av(t),dv(e)}function dv(s){clearTimeout(Ic),!(!s||Jt)&&(Ic=setTimeout(()=>{if(Ic=0,ve.phase!=="play"||ve.pendingEnd)return;let e=new Map;for(let i of Ct)e.set(i.type,(e.get(i.type)||0)+1);let t=null,n=0;vt.forEach((i,r)=>{if(i.state!=="inCase"||!s[r]||Zo(i)||!e.has(i.type))return;let o=e.get(i.type);o>n&&(t=i,n=o)}),t&&Ne.MAX_FOUND_PER_TURN>0&&(g0(t,Ne.FOUND_FLASH_MS),ri("found"))},Ne.FOUND_DELAY_MS))}window.addEventListener("devicemotion",s=>{let e=s.accelerationIncludingGravity;if(!e||e.x==null||Jt||ve.phase!=="play"||Math.hypot(e.x,e.y,e.z)<Ne.SHAKE_G)return;let t=performance.now();t-iv<1e3&&uv(),iv=t});var At=null;Pi.addEventListener("pointerdown",s=>{if(ve.phase!=="play"||ve.pendingEnd)return;let e=$d(s.clientX,s.clientY);if(!e){At=y0(s.clientX,s.clientY)?{empty:!0,x:s.clientX,y:s.clientY,t:performance.now(),tossed:!1}:null;return}At={item:e.item,point:e.point,x:s.clientX,y:s.clientY,t:performance.now(),dragged:!1},f0(e.item)});window.addEventListener("pointermove",s=>{if(!At)return;if(At.empty){if(At.tossed)return;let t=Math.hypot(s.clientX-At.x,s.clientY-At.y);t>=Ne.TOSS_MIN_PX&&t/Math.max(1,performance.now()-At.t)>=Ne.TOSS_SPEED&&(At.tossed=!0,uv());return}if(!At.dragged){if(Math.hypot(s.clientX-At.x,s.clientY-At.y)<Ue.DRAG_PX)return;if(At.item.state!=="inCase"){At=null;return}hv(At.item,At.point),At.dragged=!0}let e=S0(s.clientX,s.clientY);e&&bh(e.x,e.z)});window.addEventListener("pointerup",()=>{if(!At)return;let s=At;At=null,!s.empty&&(s.dragged?Jo():performance.now()-s.t<Ue.TAP_MS&&pv(s.item,"tap"))});window.addEventListener("pointercancel",()=>{At?.dragged&&Jo(),At=null});function pv(s,e){if(ve.phase!=="play"||ve.pendingEnd||s.state!=="inCase")return!1;if(Zo(s)){On.buried++;let t=s.body;return t.wakeUp(),t.velocity.y+=1.2,ri("deny"),Ni("\u88AB\u538B\u4F4F\u4E86\uFF0C\u5148\u628A\u5B83\u62D6\u51FA\u6765"),ws(!0),!1}return $o(s,e),!0}function $o(s,e){Ns()===s&&Jo();let t=s.body;s.pickPos=[t.position.x,t.position.y+s.half.y,t.position.z],Oc(s),jr(t),_c(s),s.state="flying",s.selectedAt=performance.now(),On.taps++,(e==="tap"||e==="api")&&(m0({x:s.pickPos[0],y:s.pickPos[1],z:s.pickPos[2]}),ri("tap"),ri("fly")),XT(s),ws(!0),Mp()}function XT(s){let e=Ct.length;if(Ue.GROUP_SAME_TYPE){for(let t=Ct.length-1;t>=0;t--)if(Ct[t].type===s.type){e=t+1;break}}Ct.splice(e,0,s),Yo(Ct),H0(s,Zd(s.pickPos[0],s.pickPos[1],s.pickPos[2]),()=>{s.state==="flying"&&(s.state="slot"),Ct.filter(t=>t.type===s.type&&t.state!=="cleared").length>=2&&!Jt&&ri("snap")}),!Sp&&(YT(),Ct.length>=Ue.SLOT_COUNT&&fv("lose",Ue.FLY_MS+250))}function YT(){let s=new Map;for(let e of Ct)s.set(e.type,(s.get(e.type)||0)+1);for(let[e,t]of s){if(t<3)continue;let n=Ct.filter(r=>r.type===e).slice(0,3);n.forEach(r=>{r.state="cleared",Ct.splice(Ct.indexOf(r),1)}),On.triples++;let i=n.map(r=>r.id);clearTimeout(Pc),Jt||(Pc=setTimeout(()=>{Pc=0,Dc=Ne.HIT_STOP_FRAMES,Xd(Ne.SHAKE_TRAUMA),W0(i),X0(Ne.SCREEN_FLASH),Y0();for(let r of i)j0(r,V0(e));ri("triple"),kT(),Mp()},Ue.FLY_MS)),setTimeout(()=>q0(i,()=>Yo(Ct)),Ue.FLY_MS+60),$T();break}}function $T(){vt.filter(e=>e.state==="inCase"||e.state==="flying").length===0&&Ct.length===0&&fv("win",Ue.FLY_MS+Ue.LID_MS+200)}function fv(s,e){if(ve.pendingEnd=!0,ve.endResult=s,ve.t1=performance.now(),clearTimeout(mp),s==="win")Wd(!0,!0),ve.daily||Rr("won."+ve.level,!0),ri("win");else{ri("lose");let t=ve.daily?"daily":ve.level;A0(t),gp=Kd(t);let n=mv();n.slots=n.slots.slice(0,Ue.SLOT_COUNT-1),xp=R0(n)}Mp(),mp=setTimeout(()=>{ve.phase=s,Z0(s,{level:ve.level,name:ve.name,secs:((ve.t1-ve.t0)/1e3).toFixed(1),triples:On.triples,custom:!!ve.overrides,daily:!!ve.daily,shared:ve.shared,fail:gp,onNext:()=>ve.daily?cp():zn(ve.level+1),onRetry:()=>ve.daily?bp():zn(ve.level,{overrides:ve.overrides&&!ve.shared?ve.overrides:null}),onShare:ZT})},e)}async function ZT(){let s=xp;if(!s)return;let e=vt.filter(i=>i.state==="inCase").length,t=`${ve.name}\u8FD8\u5269 ${e} \u4EF6\u6CA1\u88C5\u5B8C\uFF0C\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765`,n=await P0(s,"\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765",t,new URL("assets/cover/cover.jpg",document.baseURI).href);if(n==="copy")Ni("\u6C42\u52A9\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427");else if(n==="none"){try{history.replaceState(null,"",s)}catch{}Ni("\u590D\u5236\u5931\u8D25\uFF1A\u6C42\u52A9\u94FE\u63A5\u5DF2\u6362\u5230\u5730\u5740\u680F")}else n==="abort"&&Ni("\u5DF2\u53D6\u6D88\u5206\u4EAB")}function mv(){return{v:1,level:ve.level,overrides:ve.overrides,slots:Ct.map(s=>vt.indexOf(s)),gone:vt.filter(s=>s.state==="cleared").map(s=>vt.indexOf(s)),elapsed:Math.round((ve.t1&&ve.pendingEnd?ve.t1:performance.now())-ve.t0)}}function gv(s){if(!s||s.v!==1||!Array.isArray(s.slots)||!Array.isArray(s.gone))return!1;let e=[...s.slots,...s.gone];if(e.some(t=>!Number.isInteger(t)||t<0||t>=vt.length)||new Set(e).size!==e.length)return!1;for(let t of s.gone){let n=vt[t];if(n.state!=="inCase")return!1;jr(n.body),_c(n),n.state="cleared"}for(let t of s.slots){let n=vt[t];if(n.state!=="inCase")return!1;$o(n,"restore")}return s.elapsed>0&&(ve.t0-=Math.min(s.elapsed,36e5)),ws(!0),!0}function Mp(){ve.daily&&Rr(wc(ve.daily),Object.assign(mv(),{done:ve.pendingEnd?ve.endResult:null}))}function bp(){let s=bc(),e=C0(s);zn(2,{overrides:e,daily:s}),vc(Nd(s));let t=ns(wc(s),null);t&&t.done!=="win"&&gv(t)?Ni("\u63A5\u7740\u4E0A\u6B21\u7684\u8FDB\u5EA6\u88C5"):t&&t.done==="win"&&Ni("\u4ECA\u65E5\u5DF2\u901A\u5173 \xB7 \u518D\u73A9\u4E00\u6B21\u4E0D\u8BA1\u8FDB\u5EA6")}function JT(s){let e=Number.isInteger(s.level)?s.level:0;zn(e,{overrides:s.overrides||{seed:s.seed},shared:!0}),gv(s)||Ni("\u8FD9\u4E2A\u6C42\u52A9\u94FE\u63A5\u5BF9\u4E0D\u4E0A\uFF0C\u7ED9\u4F60\u5F00\u4E86\u4E00\u5C40\u65B0\u7684")}function KT(s){zn(2,{overrides:{types:12,perType:3,jitter:0,yaw:0,tilt:0,cell:.5,dig:!1,mound:0}});let e=new Set;for(let t of vt){if(e.has(t.type)){jr(t.body),_c(t),t.state="cleared";continue}e.add(t.type);let n=t.type%4,i=Math.floor(t.type/4);t.body.position.set((n-1.5)*.62,t.half.y+.002,(i-1)*.6),t.body.quaternion.setFromEuler(0,s,0),t.body.velocity.set(0,0,0),t.body.angularVelocity.set(0,0,0),t.body.sleep(),t.needSync=!0}yc(),ws(!0)}window.__cover=()=>new Promise(s=>{ap(!0),zn(2,{overrides:{types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.55,dig:!0,mound:1}});let e=vt.filter(t=>t.type===0);$o(e[0],"cover"),setTimeout(()=>$o(e[1],"cover"),60),setTimeout(()=>{Sp=!0,op(.5),$o(e[2],"cover"),s({slots:Ct.length})},Ue.FLY_MS+80)});function QT(s){s&&(ap(!0),s==="gray"&&(Pi.style.filter="grayscale(1)"),s==="silhouette"&&l0("silhouette"),(s==="lineup"||s==="silhouette"||s==="gray")&&KT(Tc().yaw?Number(Tc().yaw):.35))}var wp=0,Rc=0,up=0,dp=0,Ot={frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0},vp=!1;function vv(){Object.assign(Ot,{frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0}),vp=!1}function eE(){let s=Math.max(1,Ot.frames),e=Sc();return{frames:Ot.frames,fps:+(Ot.frames*1e3/Math.max(1e-6,Ot.msSum)).toFixed(2),avgMs:+(Ot.msSum/s).toFixed(1),maxMs:+Ot.msMax.toFixed(1),physMsPerFrame:+(Ot.physMs/s).toFixed(2),physSteps:Ot.physSteps,physMsPerStep:+(Ot.physMs/Math.max(1,Ot.physSteps)).toFixed(2),renderMs:+(Ot.renderMs/s).toFixed(2),drawCalls:e.drawCalls,triangles:e.triangles,pixelRatio:e.pixelRatio}}function tE(){let s={};for(let e of vt)e.state!=="cleared"&&(s[e.type]=(s[e.type]||0)+1);return s}function ws(){let s=vt.filter(t=>t.state==="inCase").length,e=Sc();Q0({level:ve.level,name:ve.name,inCase:s,slots:Ct.length,slotMax:Ue.SLOT_COUNT,triples:On.triples,secs:(((ve.t1&&ve.pendingEnd?ve.t1:performance.now())-ve.t0)/1e3).toFixed(1),fps:wp,drawCalls:e.drawCalls,awake:yp(),stats:{taps:On.taps,drags:On.drags,buried:On.buried},seed:ve.seed,phase:ve.phase,errors:Bc.length,custom:!!ve.overrides,shared:ve.shared})}var zc=tv({cfg:Ue,errors:Bc,state:ve,stats:On,items:vt,getSlots:()=>Ct,getLockstep:()=>Jt,typeId:s=>Rt[s].id,sceneItems:p0,lidClosed:h0,remainingByType:tE,fps:()=>wp,awakeCount:yp,bodyCount:bf,steps:yf,renderInfo:Sc,isBuried:Zo,isAsleep:ba,supportGap:Tf,blockersOf:jT,dragInfo:Rf,coverOffsets:qr,wakeAll:()=>Oc(),trySelect:pv,beginDrag:(s,e,t,n)=>hv(s,{x:e,y:t,z:n}),moveDragTarget:bh,endDrag:Jo,setLockstep:s=>{let e=Jt;return Jt=!!s,Di=0,qd(Jt),e},stepPhysics:lv,syncMeshes:yc,updateHud:ws,perfReset:vv,perfSnapshot:eE,worldToScreen:Zd,pickItem:$d,loadLevel:zn});window.__game=zc;window.__autoplay=s=>Kc(zc,s);Object.assign(window,{renderer:ov,scene:zT,camera:VT});ev({onRestart:()=>zn(ve.level,{overrides:ve.overrides&&!ve.shared?ve.overrides:null}),onNext:()=>zn(ve.level+1),onAuto:()=>Kc(zc)});K0({levels:()=>As.map((s,e)=>({name:s.name,fail:Kd(e),won:!!ns("won."+e,!1)})),daily:()=>({day:bc(),saved:ns(wc(bc()),null)}),themes:Id,theme:()=>Sr().id,settings:()=>({sfx:Nc,vib:pp}),onLevel:s=>zn(s),onDaily:bp,onTheme:async s=>{await Ld(s),gc(Sr()),rp(Sr()),vc(ve.daily?Nd(ve.daily):null),k0(Ct)},onToggle:(s,e)=>{s==="sfx"?(Nc=e,Uc.setEnabled(e),Rr("sfx",e)):(pp=e,Rr("vib",e))}});function _v(){M0()&&Yo(Ct)}new ResizeObserver(_v).observe(Pi);var Lc=performance.now();document.addEventListener("visibilitychange",()=>{Lc=performance.now()});ov.setAnimationLoop(()=>{let s=Math.max(0,(performance.now()-Lc)/1e3);Lc=performance.now();let e=Lc;if(vp){let o=s*1e3;Ot.frames++,Ot.msSum+=o,o>Ot.msMax&&(Ot.msMax=o)}else vp=!0;Rc+=s,up++,Rc>=.5&&(wp=up/Rc,Rc=0,up=0);let t=Math.min(s,Ue.PHYS.maxFrameDt),n=performance.now(),i=0;if(Jt)Di=0;else if(Dc>0)Dc--,Di=0;else if(Cf()||yp()>0){for(Di+=t;Di>=Ue.PHYS.step&&i<Ue.PHYS.maxSteps;)lv(),Di-=Ue.PHYS.step,i++;i===Ue.PHYS.maxSteps&&(Di=0)}else Di=0;Ot.physMs+=performance.now()-n,Ot.physSteps+=i,Jt||GT(e),v0(e),yc(),c0(e),dp+=s,dp>=.1&&(dp=0,ws());let r=performance.now();b0(),Ot.renderMs+=performance.now()-r});async function nE(){let s=Tc();s.dev&&document.body.classList.add("dev"),Uc.setEnabled(Nc),await Hg(s.theme),gc(Sr()),rp(Sr()),_v(),s.artgate?QT(s.artgate):s.share?JT(s.share):s.daily?bp():zn(0),console.log("[G01] ready",JSON.stringify(zc.state()))}nE();
