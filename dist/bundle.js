var Ie={FLY_MS:300,FLY_ARC:.24,FLY_SCALE_FROM:1.28,LAND_BACK:1.9,PRESS_POP:1.1,PRESS_MS:150,RING_MS:180,RING_SIZE:.8,MAGNET_MS:170,MAGNET_PX:3,HIT_STOP_FRAMES:3,HIT_FLASH_MS:90,SHAKE_TRAUMA:.32,SHAKE_DECAY:1.7,SHAKE_MAX_DEG:.9,SCREEN_FLASH:.14,VIBRATE_MS:15,COMBO_WINDOW_MS:4500,LADDER_HZ:[523.25,587.33,659.25,783.99,880],CHORD_HZ:[523.25,659.25,783.99,1046.5],BASS_HZ:130.81,BURST_PER_CHIP:7,BURST_PX:64,BURST_MS:540,TOSS_SPEED:1.3,TOSS_MIN_PX:46,TOSS_COOLDOWN_MS:900,DENY_KICK:1.4,TOSS_VY:3,TOSS_VXZ:.7,TOSS_SPIN:6,SHAKE_G:18,FOUND_DELAY_MS:1100,FOUND_FLASH_MS:900,BURIED_FLASH_MS:2e3,MAX_FOUND_PER_TURN:1,IMPACT_MIN_VY:.9,IMPACT_GAP_MS:45,IMPACT_MAX:6},fo={outCubic:i=>1-(1-i)**3,outBack:(i,e=Ie.LAND_BACK)=>1+(e+1)*(i-1)**3+e*(i-1)**2};function cf(i,e,t,n){let s=(i.x+e.x)/2,r=(i.y+e.y)/2-n,a=1-t;return{x:a*a*i.x+2*a*t*s+t*t*e.x,y:a*a*i.y+2*a*t*r+t*t*e.y}}function hf(){let i=null,e=null,t=null,n=!0,s=0,r=0,a=0;function o(){if(i||!(window.AudioContext||window.webkitAudioContext))return i;try{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=.55,e.connect(i.destination),t=i.createBuffer(1,i.sampleRate,i.sampleRate);let m=t.getChannelData(0);for(let g=0;g<m.length;g++)m[g]=Math.random()*2-1}catch{i=null}return i}let l=!1,c=[];function h(){let m=o();if(m&&m.state==="suspended"&&m.resume().catch(()=>{}),m&&!l){l=!0;for(let g of c)try{g(m)}catch{}}}function u(m){let g=m.f0??440,_=m.f1??g,y=m.dur??.12,S=m.vol??.2,x=i.currentTime+(m.delay??0),M=i.createOscillator(),E=i.createGain();M.type=m.type||"sine",M.frequency.setValueAtTime(g,x),_!==g&&M.frequency.exponentialRampToValueAtTime(Math.max(20,_),x+y),E.gain.setValueAtTime(1e-4,x),E.gain.exponentialRampToValueAtTime(S,x+(m.attack??.004)),E.gain.exponentialRampToValueAtTime(1e-4,x+y),M.connect(E).connect(e),M.start(x),M.stop(x+y+.03)}function f(m){let g=m.dur??.1,_=m.vol??.2,y=m.lp??2e3,S=i.currentTime+(m.delay??0),x=i.createBufferSource();x.buffer=t,x.loop=!0,x.playbackRate.value=.8+Math.random()*.4;let M=i.createBiquadFilter();M.type="lowpass",M.frequency.setValueAtTime(y,S),m.lp1&&m.lp1!==y&&M.frequency.exponentialRampToValueAtTime(Math.max(30,m.lp1),S+g);let E=i.createGain();E.gain.setValueAtTime(1e-4,S),E.gain.exponentialRampToValueAtTime(_,S+(m.attack??.003)),E.gain.exponentialRampToValueAtTime(1e-4,S+g);let C=x.connect(M);if(m.hp){let N=i.createBiquadFilter();N.type="highpass",N.frequency.value=m.hp,C=C.connect(N)}C.connect(E).connect(e),x.start(S,Math.random()*.5),x.stop(S+g+.03)}let p={tap:()=>u({f0:880,f1:1320,dur:.07,type:"triangle",vol:.2}),fly:()=>f({dur:.16,vol:.08,lp:700,lp1:2600,hp:400}),snap:()=>{u({f0:1760,dur:.05,vol:.14}),f({dur:.02,vol:.07,lp:5e3,hp:2e3})},deny:()=>u({f0:150,f1:110,dur:.13,type:"sawtooth",vol:.1}),toss:()=>f({dur:.26,vol:.13,lp:500,lp1:3200,hp:200}),found:()=>[1318.5,1568,1975.5].forEach((m,g)=>u({f0:m,dur:.09,type:"triangle",vol:.12,delay:g*.06})),soft:()=>{f({dur:.09,vol:.22,lp:420,lp1:160}),u({f0:120,f1:55,dur:.09,vol:.18})},hard:()=>{u({f0:1500,f1:900,dur:.03,type:"square",vol:.09}),f({dur:.03,vol:.16,lp:6e3,hp:1500})},hollow:()=>{u({f0:520,f1:260,dur:.12,type:"triangle",vol:.2}),f({dur:.02,vol:.08,lp:4e3,hp:1e3})},win:()=>Ie.CHORD_HZ.forEach((m,g)=>u({f0:m,dur:.5,type:"triangle",vol:.13,delay:g*.09})),lose:()=>{u({f0:330,f1:220,dur:.25,type:"triangle",vol:.15}),u({f0:247,f1:165,dur:.35,type:"triangle",vol:.15,delay:.18})}};function d(){let m=performance.now();r=m-a<=Ie.COMBO_WINDOW_MS?r+1:1,a=m;let g=Ie.LADDER_HZ;if(r>g.length)return Ie.CHORD_HZ.forEach(y=>u({f0:y,dur:.55,type:"triangle",vol:.11})),u({f0:Ie.BASS_HZ,dur:.7,vol:.2}),f({dur:.3,vol:.04,lp:6e3,hp:2500}),r=0,0;let _=g[r-1];return u({f0:_,f1:_*1.02,dur:.16,type:"triangle",vol:.18}),u({f0:_*2,dur:.1,vol:.06}),r}function v(m,g){if(!(!n||!i||i.state==="closed"))try{i.state==="suspended"&&i.resume().catch(()=>{});let _=performance.now();if(_-s<25&&m!=="triple")return;if(s=_,m==="triple")return d();if(m==="impact")return p[g==="hollow"?"hollow":g==="hard"?"hard":"soft"]();p[m]&&p[m]()}catch{}}return{unlock:h,play:v,setEnabled:m=>n=!!m,enabled:()=>n,contextState:()=>i?i.state:"none",context:()=>i,onUnlock:m=>c.push(m),combo:()=>r}}var Ue={PHYS:{gravity:-22,step:1/60,maxFrameDt:.1,maxSteps:3,solverIterations:10,friction:.45,restitution:.02},ITEM:{linearDamping:.15,angularDamping:.45,sleepSpeedLimit:.35,sleepTimeLimit:.4},RENDER:{maxPixelRatio:1.5,shadowMapSize:1024,antialias:!0},LIMITS:{maxItems:36},CASE:{w:2.6,d:1.9,h:.9,wall:.12},SLOT_COUNT:7,GROUP_SAME_TYPE:!0,BURIED_EDGE_MIN:2,TAP_MS:300,DRAG_PX:12,DRAG_LIFT:.45,DRAG_MAX_Y:1.9,DRAG_FORCE:80,FLY_MS:Ie.FLY_MS,LID_MS:650,PRESETTLE_STEPS:240,PRESETTLE_WAKE_STEPS:60,FLOAT_GAP:.05},bt=[{id:"shirt",name:"\u886C\u886B",color:16765503,shape:"box",size:[.58,.26,.48],mat:"soft"},{id:"jeans",name:"\u725B\u4ED4\u88E4",color:5211851,shape:"box",size:[.54,.3,.54],mat:"soft"},{id:"book",name:"\u4E66",color:15087942,shape:"box",size:[.46,.34,.38],mat:"hard"},{id:"charger",name:"\u5145\u7535\u5668",color:16054008,shape:"box",size:[.42,.26,.24],mat:"hard"},{id:"bottle",name:"\u6C34\u676F",color:1685670,shape:"cyl",size:[.17,.5],mat:"hollow",alpha:.86},{id:"ball",name:"\u7403",color:16219904,shape:"sphere",size:[.25],mat:"hollow"},{id:"camera",name:"\u76F8\u673A",color:2830134,shape:"box",size:[.38,.24,.38],mat:"hard"},{id:"socks",name:"\u889C\u5B50",color:9396200,shape:"box",size:[.3,.18,.3],mat:"soft"},{id:"hat",name:"\u5E3D\u5B50",color:13215339,shape:"box",size:[.5,.2,.5],mat:"soft"},{id:"laptop",name:"\u7B14\u8BB0\u672C",color:9608363,shape:"box",size:[.5,.08,.36],mat:"hard"},{id:"kit",name:"\u6D17\u6F31\u5305",color:2984543,shape:"box",size:[.3,.2,.2],mat:"soft"},{id:"toy",name:"\u73A9\u5076",color:6013163,shape:"box",size:[.36,.3,.22],mat:"soft"}],ds={jitter:.04,yaw:.4,tilt:.08},Vi={jitter:.05,yaw:.5,tilt:.1},mo={jitter:.06,yaw:.6,tilt:.12},Lt=(i,e,t,n,s,r,a,o,l)=>({name:i,types:e,perType:3,seed:t,...n,cell:s,dig:r,mound:a,fixed:o,hint:l}),Gi=[Lt("\u65E5\u5E38\u51FA\u5DEE",3,101,{jitter:0,yaw:0,tilt:0},.6,!1,0,0,"\u70B9\u4E00\u4E0B\u7269\u54C1\u653E\u8FDB\u69FD\u4F4D\uFF0C\u51D1 3 \u4E2A\u540C\u6B3E\u5C31\u80FD\u6D88\u9664"),Lt("\u5468\u672B\u9732\u8425",5,1,ds,.5,!1,0,0,"\u770B\u51C6\u518D\u70B9\uFF1A5 \u6B3E\u6DF7\u653E\uFF0C7 \u4E2A\u69FD\u4F4D\u7ECF\u4E0D\u8D77\u4E71\u585E"),Lt("\u8FC7\u5E74\u56DE\u5BB6",8,15,ds,.6,!0,0,0,"\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u884C\u674E\uFF0C\u7FFB\u51FA\u57CB\u5728\u5E95\u4E0B\u7684\u540C\u6B3E"),Lt("\u6D77\u8FB9\u5EA6\u5047",8,2,ds,.6,!0,1,0,"\u6E05\u6389\u4E24\u7FFC\u518D\u653B\u5806\u5FC3\uFF1A\u4E2D\u95F4\u90A3\u51E0\u4EF6\u57CB\u5F97\u6700\u6DF1"),Lt("\u5C71\u95F4\u5F92\u6B65",10,11,ds,.6,!0,1,2,"\u8BA4\u51C6\u675F\u5E26\uFF1A\u7ED1\u4F4F\u7684\u884C\u674E\u62D6\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u518D\u70B9\u8D70"),Lt("\u53E4\u9547\u5C0F\u4F4F",10,10,ds,.6,!0,1,3,"\u6570\u6E05\u675F\u5E26\u4EF6\uFF1A\u56FA\u5B9A\u4EF6\u6709 3 \u4EF6\uFF0C\u5148\u914D\u69FD\u91CC\u5DF2\u6709\u7684\u6B3E"),Lt("\u9AD8\u539F\u671D\u5723",12,1,ds,.6,!0,1,3,"\u76EF\u7D27\u69FD\u4F4D\uFF1A12 \u6B3E\u5168\u4E0A\u3001\u4E09\u5C42\u5806\u6EE1\uFF0C\u5148\u914D\u5DF2\u6709\u7684\u6B3E"),Lt("\u6C99\u6F20\u63A2\u9669",12,21,ds,.6,!0,1,4,"\u7ED5\u5F00\u675F\u5E26\u4EF6\uFF1A\u56FA\u5B9A\u4EF6\u8D8A\u591A\uFF0C\u8D8A\u8981\u5148\u70B9\u8D70\u5B83\u4EEC"),Lt("\u8349\u539F\u81EA\u9A7E",12,23,Vi,.6,!0,1,4,"\u770B\u6E05\u671D\u5411\uFF1A\u5806\u66F4\u4E71\u4E86\uFF0C\u88AB\u538B\u4F4F\u7684\u5148\u62D6\u5F00\u538B\u4EF6"),Lt("\u6C5F\u5357\u6C34\u4E61",12,14,Vi,.6,!0,1,4,"\u6311\u597D\u7FFB\u7684\u7FFB\uFF1A\u57CB\u5F97\u6D45\u7684\u5148\u6316\u51FA\u6765\uFF0C\u7701\u69FD\u4F4D"),Lt("\u6E2F\u6FB3\u8D2D\u7269",12,6,Vi,.6,!0,1,5,"\u6570\u6E05\u675F\u5E26\u4EF6\uFF1A\u56FA\u5B9A\u4EF6\u5230\u4E86 5 \u4EF6\uFF0C\u80FD\u70B9\u7684\u5148\u70B9\u8D70"),Lt("\u6D77\u5C9B\u6D6E\u6F5C",12,8,Vi,.6,!0,1,5,"\u7559\u795E\u69FD\u4F4D\uFF1A\u7FFB\u627E\u66F4\u8D39\u6B65\uFF0C\u5F00\u65B0\u6B3E\u524D\u5148\u60F3\u597D\u9000\u8DEF"),Lt("\u96EA\u56FD\u6E29\u6CC9",12,18,Vi,.6,!0,1,5,"\u6E05\u51FA\u7A7A\u4F4D\u518D\u7FFB\uFF1A\u56FA\u5B9A\u4EF6\u6321\u8DEF\u65F6\uFF0C\u5148\u6E05\u5B83\u4E0A\u9762"),Lt("\u80CC\u5305\u7A77\u6E38",12,2,Vi,.6,!0,1,5,"\u70B9\u8D70\u675F\u5E26\u4EF6\uFF1A\u538B\u7740\u522B\u4EBA\u7684\u5B83\u62D6\u4E0D\u52A8\uFF0C\u53EA\u80FD\u70B9\u8D70"),Lt("\u6FB3\u6D32\u81EA\u9A7E",12,17,Vi,.6,!0,1,6,"\u8BB0\u4F4F\u6BCF\u4EF6\u675F\u5E26\u7684\u4F4D\u7F6E\uFF0C\u7FFB\u627E\u65F6\u7ED5\u7740\u8D70"),Lt("\u6B27\u6D32\u591A\u56FD",12,9,Vi,.6,!0,1,6,"\u67E5\u6E05 6 \u4EF6\u675F\u5E26\u4EF6\uFF1A\u5148\u70B9\u8D70\u80FD\u70B9\u7684\uFF0C\u518D\u7FFB\u4E0B\u9762\u7684"),Lt("\u7F8E\u897F\u81EA\u9A7E",12,9,mo,.6,!0,1,6,"\u9002\u5E94\u4E71\u5806\uFF1A\u59FF\u6001\u62C9\u6EE1\uFF0C\u659C\u9760\u7684\u5148\u62D6\u5F00\u518D\u70B9"),Lt("\u975E\u6D32\u8349\u539F",12,21,mo,.6,!0,1,6,"\u7FFB\u5F97\u52E4\u4E00\u70B9\uFF1A\u6B6A\u659C\u7684\u5806\u66F4\u96BE\u770B\u6E05\uFF0C\u591A\u7FFB\u5C11\u731C"),Lt("\u5357\u7F8E\u9057\u8FF9",12,3,mo,.6,!0,1,6,"\u7A33\u4F4F\u69FD\u4F4D\uFF1A\u6700\u540E\u4E00\u7A0B\u4E71\u5230\u9876\uFF0C\u522B\u540C\u65F6\u5F00\u4E09\u6B3E"),Lt("\u73AF\u7403\u65C5\u884C",12,2,mo,.6,!0,1,6,"\u653E\u5F00\u624B\u7FFB\uFF1A\u73AF\u7403\u65C5\u884C\u7684\u6700\u540E\u4E00\u7BB1\uFF0C\u7FFB\u5B8C\u5C31\u901A\u5173")];var $v=i=>new Promise(e=>setTimeout(e,i));async function fh(i,e={}){let t=e.mode==="tap"?"tap":e.mode==="random"||e.mode==="novice"?"random":"dig",n=e.stepMs??160,s=Math.max(360,e.digMs??500),r=e.maxMs??9e4,a=e.maxDigsPerTarget??6,o=e.dragDist??.85,l=i.cfg.PHYS.step,c=O=>Math.max(1,Math.round(O/1e3/l)),h=c(n),u=c(80),f=c(180),p=c(s-260),d=c(r),v=0,m=0,g=0,_=0,y=!1,S=new Set,x=[],M=(e.seed??1)>>>0||1,E=()=>{M=M+1831565813|0;let O=M;return O=Math.imul(O^O>>>15,O|1),O^=O+Math.imul(O^O>>>7,O|61),((O^O>>>14)>>>0)/4294967296},C=async O=>{await i.advance(O,{fast:e.fast}),v+=O},N=()=>{e.onTurn&&e.onTurn(i)},R=async(O,B=0)=>{for(let q=0;q<a;q++){let Y=i.state();if(Y.phase!=="play"||Y.pendingEnd)return!1;let oe=i.item(O);if(!oe||oe.state!=="inCase")return!1;if(!oe.buried)return!0;let he=i.blockersOf(O);if(!he.length)return!0;let W=null;for(let ue of he){let ae=i.item(ue);if(ae&&ae.state==="inCase"&&!ae.fixed){W=ae;break}}if(!W){if(B>=1)return!1;let ue=i.item(he[0]);if(!ue||ue.state!=="inCase"||ue.buried&&!await R(ue.id,B+1))return!1;let ae=i.state();if(ae.slots.length>=i.cfg.SLOT_COUNT-1&&!(ae.slotCounts[ue.type]>0))return!1;if(g++,!i.trySelectById(ue.id))return _++,!1;await C(h),N();continue}let le=W.pos[0]-oe.pos[0],J=W.pos[2]-oe.pos[2],re=Math.hypot(le,J);if(re<.12){let ue=i.cfg.CASE.w/2-Math.abs(oe.pos[0]),ae=i.cfg.CASE.d/2-Math.abs(oe.pos[2]);ue<ae?le=Math.sign(oe.pos[0])||1:J=Math.sign(oe.pos[2])||1}else le/=re,J/=re;if(!i.dragItem(W.id))return!1;m++,await C(u),i.dragTarget(W.pos[0]+le*o,W.pos[2]+J*o),await C(f),i.drop(),await C(p),N()}let z=i.item(O);return!!(z&&z.state==="inCase"&&!z.buried)},j=i.lockstep(!0),U=0;try{for(;v<d;){let O=i.state();if(O.phase!=="play"||O.pendingEnd)break;O.stats.triples!==U&&(U=O.stats.triples,S.clear());let B=i.items().filter(J=>J.state==="inCase");if(!B.length)break;if(t==="random"){let J=i.accessibleItems();if(!J.length){y=!0;break}g++,i.trySelectById(J[Math.floor(E()*J.length)])||_++,await C(h),N();continue}let z=[...new Set(B.map(J=>J.type))].sort((J,re)=>J-re).map(J=>{let re=B.filter(ae=>ae.type===J),ue=re.filter(ae=>!ae.buried);return{t:J,inSlot:O.slotCounts[J]||0,acc:ue,buried:re.filter(ae=>ae.buried)}}).filter(J=>J.acc.length||J.buried.some(re=>!S.has(re.id)));if(!z.length){y=!0;break}let q=z.some(J=>J.inSlot>0),Y=O.slots.length>=i.cfg.SLOT_COUNT-1&&q?z.filter(J=>J.inSlot>0):z,oe=J=>J.inSlot*1e3+Math.min(J.acc.length,3-J.inSlot)*100+(J.acc.length+J.buried.length),he=null;for(let J of Y)(!he||oe(J)>oe(he))&&(he=J);if(he.acc.length){e.trace&&x.push({slot:O.slots.length,type:he.t,inSlot:he.inSlot,acc:he.acc.length,buried:he.buried.length}),g++,i.trySelectById(he.acc.map(J=>J.id).sort((J,re)=>J-re)[0])||_++,await C(h),N();continue}if(t==="tap"){let J=Y.filter(ue=>ue.acc.length);if(!J.length){y=!0;break}let re=null;for(let ue of J)(!re||oe(ue)>oe(re))&&(re=ue);g++,i.trySelectById(re.acc.map(ue=>ue.id).sort((ue,ae)=>ue-ae)[0])||_++,await C(h),N();continue}let W=he.buried.filter(J=>!S.has(J.id));if(!W.length){y=!0;break}let le=W.reduce((J,re)=>re.pos[1]>J.pos[1]?re:J);g++,i.trySelectById(le.id)||_++,await C(h),N(),await R(le.id)?S.clear():S.add(le.id)}}finally{i.drop(),i.lockstep(j)}for(let O=0;O<50;O++){let B=i.state();if(B.phase==="win"||B.phase==="lose")break;await $v(100)}let D=i.state(),k=O=>O.phase==="win"||O.phase==="lose"?O.phase:O.endResult||"stuck";return{level:D.level,seed:D.seed,mode:t,result:k(D),timeSec:+(v*l).toFixed(1),simSteps:v,picks:g,digs:m,rejected:_,triples:D.stats.triples,buriedRejects:D.stats.buried,slotsLeft:D.slots.length,remaining:D.remaining,stuck:y,...e.trace?{trace:x}:{}}}function mh(i){let e=i>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Us(i,e){for(let t=i.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}return i}var go=i=>Array.from({length:i},(e,t)=>t),bn=(i,e,t)=>Math.max(e,Math.min(t,i));var Wi=class i{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new w);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new w);let n=this.elements,s=e.x,r=e.y,a=e.z;return t.x=n[0]*s+n[1]*r+n[2]*a,t.y=n[3]*s+n[4]*r+n[5]*a,t.z=n[6]*s+n[7]*r+n[8]*a,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new i);let n=this.elements,s=e.elements,r=t.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],u=n[5],f=n[6],p=n[7],d=n[8],v=s[0],m=s[1],g=s[2],_=s[3],y=s[4],S=s[5],x=s[6],M=s[7],E=s[8];return r[0]=a*v+o*_+l*x,r[1]=a*m+o*y+l*M,r[2]=a*g+o*S+l*E,r[3]=c*v+h*_+u*x,r[4]=c*m+h*y+u*M,r[5]=c*g+h*S+u*E,r[6]=f*v+p*_+d*x,r[7]=f*m+p*y+d*M,r[8]=f*g+p*S+d*E,t}scale(e,t){t===void 0&&(t=new i);let n=this.elements,s=t.elements;for(let r=0;r!==3;r++)s[3*r+0]=e.x*n[3*r+0],s[3*r+1]=e.y*n[3*r+1],s[3*r+2]=e.z*n[3*r+2];return t}solve(e,t){t===void 0&&(t=new w);let n=3,s=4,r=[],a,o;for(a=0;a<n*s;a++)r.push(0);for(a=0;a<3;a++)for(o=0;o<3;o++)r[a+s*o]=this.elements[a+3*o];r[3]=e.x,r[7]=e.y,r[11]=e.z;let l=3,c=l,h,u=4,f;do{if(a=c-l,r[a+s*a]===0){for(o=a+1;o<c;o++)if(r[a+s*o]!==0){h=u;do f=u-h,r[f+s*a]+=r[f+s*o];while(--h);break}}if(r[a+s*a]!==0)for(o=a+1;o<c;o++){let p=r[a+s*o]/r[a+s*a];h=u;do f=u-h,r[f+s*o]=f<=a?0:r[f+s*o]-r[f+s*a]*p;while(--h)}}while(--l);if(t.z=r[2*s+3]/r[2*s+2],t.y=(r[1*s+3]-r[1*s+2]*t.z)/r[1*s+1],t.x=(r[0*s+3]-r[0*s+2]*t.z-r[0*s+1]*t.y)/r[0*s+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new i);let t=3,n=6,s=Zv,r,a;for(r=0;r<3;r++)for(a=0;a<3;a++)s[r+n*a]=this.elements[r+3*a];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let o=3,l=o,c,h=n,u;do{if(r=l-o,s[r+n*r]===0){for(a=r+1;a<l;a++)if(s[r+n*a]!==0){c=h;do u=h-c,s[u+n*r]+=s[u+n*a];while(--c);break}}if(s[r+n*r]!==0)for(a=r+1;a<l;a++){let f=s[r+n*a]/s[r+n*r];c=h;do u=h-c,s[u+n*a]=u<=r?0:s[u+n*a]-s[u+n*r]*f;while(--c)}}while(--o);r=2;do{a=r-1;do{let f=s[r+n*a]/s[r+n*r];c=n;do u=n-c,s[u+n*a]=s[u+n*a]-s[u+n*r]*f;while(--c)}while(a--)}while(--r);r=2;do{let f=1/s[r+n*r];c=n;do u=n-c,s[u+n*r]=s[u+n*r]*f;while(--c)}while(r--);r=2;do{a=2;do{if(u=s[t+a+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(r,a,u)}while(a--)}while(r--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,s=e.z,r=e.w,a=t+t,o=n+n,l=s+s,c=t*a,h=t*o,u=t*l,f=n*o,p=n*l,d=s*l,v=r*a,m=r*o,g=r*l,_=this.elements;return _[0]=1-(f+d),_[1]=h-g,_[2]=u+m,_[3]=h+g,_[4]=1-(c+d),_[5]=p-v,_[6]=u-m,_[7]=p+v,_[8]=1-(c+f),this}transpose(e){e===void 0&&(e=new i);let t=this.elements,n=e.elements,s;return n[0]=t[0],n[4]=t[4],n[8]=t[8],s=t[1],n[1]=t[3],n[3]=s,s=t[2],n[2]=t[6],n[6]=s,s=t[5],n[5]=t[7],n[7]=s,e}},Zv=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w=class i{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new i);let n=e.x,s=e.y,r=e.z,a=this.x,o=this.y,l=this.z;return t.x=o*r-l*s,t.y=l*n-a*r,t.z=a*s-o*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new i(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new i(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new Wi([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,s=Math.sqrt(e*e+t*t+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=Math.sqrt(t*t+n*n+s*s);return r>0?(r=1/r,e.x=t*r,e.y=n*r,e.z=s*r):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z;return Math.sqrt((r-t)*(r-t)+(a-n)*(a-n)+(o-s)*(o-s))}distanceSquared(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z;return(r-t)*(r-t)+(a-n)*(a-n)+(o-s)*(o-s)}scale(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z;return t.x=e*n,t.y=e*s,t.z=e*r,t}vmul(e,t){return t===void 0&&(t=new i),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new i),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let s=Jv,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let a=Kv;Math.abs(s.x)<.9?(a.set(1,0,0),s.cross(a,e)):(a.set(0,1,0),s.cross(a,e)),s.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let s=this.x,r=this.y,a=this.z;n.x=s+(e.x-s)*t,n.y=r+(e.y-r)*t,n.z=a+(e.z-a)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(uf),uf.almostEquals(e,t)}clone(){return new i(this.x,this.y,this.z)}};w.ZERO=new w(0,0,0);w.UNIT_X=new w(1,0,0);w.UNIT_Y=new w(0,1,0);w.UNIT_Z=new w(0,0,1);var Jv=new w,Kv=new w,uf=new w,tn=class i{constructor(e){e===void 0&&(e={}),this.lowerBound=new w,this.upperBound=new w,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,s){let r=this.lowerBound,a=this.upperBound,o=n;r.copy(e[0]),o&&o.vmult(r,r),a.copy(r);for(let l=1;l<e.length;l++){let c=e[l];o&&(o.vmult(c,df),c=df),c.x>a.x&&(a.x=c.x),c.x<r.x&&(r.x=c.x),c.y>a.y&&(a.y=c.y),c.y<r.y&&(r.y=c.y),c.z>a.z&&(a.z=c.z),c.z<r.z&&(r.z=c.z)}return t&&(t.vadd(r,r),t.vadd(a,a)),s&&(r.x-=s,r.y-=s,r.z-=s,a.x+=s,a.y+=s,a.z+=s),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new i().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound,a=s.x<=n.x&&n.x<=r.x||t.x<=r.x&&r.x<=n.x,o=s.y<=n.y&&n.y<=r.y||t.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||t.z<=r.z&&r.z<=n.z;return a&&o&&l}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound;return t.x<=s.x&&n.x>=r.x&&t.y<=s.y&&n.y>=r.y&&t.z<=s.z&&n.z>=r.z}getCorners(e,t,n,s,r,a,o,l){let c=this.lowerBound,h=this.upperBound;e.copy(c),t.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),s.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),a.set(c.x,h.y,c.z),o.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(e,t){let n=pf,s=n[0],r=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,a,o,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToLocal(p,p)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=pf,s=n[0],r=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,a,o,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToWorld(p,p)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,s=1/t.x,r=1/t.y,a=1/t.z,o=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*a,f=(this.upperBound.z-n.z)*a,p=Math.max(Math.max(Math.min(o,l),Math.min(c,h)),Math.min(u,f)),d=Math.min(Math.min(Math.max(o,l),Math.max(c,h)),Math.max(u,f));return!(d<0||p>d)}},df=new w,pf=[new w,new w,new w,new w,new w,new w,new w,new w],Mo=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:s}=t;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(e,t,n){let{index:s}=e,{index:r}=t;if(r>s){let a=r;r=s,s=a}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},bo=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let s=n[e].indexOf(t);return s!==-1&&n[e].splice(s,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,e)}return this}},en=class i{constructor(e,t,n,s){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=e,this.y=t,this.z=n,this.w=s}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new w),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=Qv,s=e_;e.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z,a=this.w,o=e.x,l=e.y,c=e.z,h=e.w;return t.x=n*h+a*o+s*c-r*l,t.y=s*h+a*l+r*o-n*c,t.z=r*h+a*c+n*l-s*o,t.w=a*h-n*o-s*l-r*c,t}inverse(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(e);let a=1/(t*t+n*n+s*s+r*r);return e.x*=a,e.y*=a,e.z*=a,e.w*=a,e}conjugate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new w);let n=e.x,s=e.y,r=e.z,a=this.x,o=this.y,l=this.z,c=this.w,h=c*n+o*r-l*s,u=c*s+l*n-a*r,f=c*r+a*s-o*n,p=-a*n-o*s-l*r;return t.x=h*c+p*-a+u*-l-f*-o,t.y=u*c+p*-o+f*-a-h*-l,t.z=f*c+p*-l+h*-o-u*-a,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,s,r,a=this.x,o=this.y,l=this.z,c=this.w;switch(t){case"YZX":let h=a*o+l*c;if(h>.499&&(n=2*Math.atan2(a,c),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(a,c),s=-Math.PI/2,r=0),n===void 0){let u=a*a,f=o*o,p=l*l;n=Math.atan2(2*o*c-2*a*l,1-2*f-2*p),s=Math.asin(2*h),r=Math.atan2(2*a*c-2*o*l,1-2*u-2*p)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=s,e.x=r}setFromEuler(e,t,n,s){s===void 0&&(s="XYZ");let r=Math.cos(e/2),a=Math.cos(t/2),o=Math.cos(n/2),l=Math.sin(e/2),c=Math.sin(t/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=l*a*o+r*c*h,this.y=r*c*o-l*a*h,this.z=r*a*h+l*c*o,this.w=r*a*o-l*c*h):s==="YXZ"?(this.x=l*a*o+r*c*h,this.y=r*c*o-l*a*h,this.z=r*a*h-l*c*o,this.w=r*a*o+l*c*h):s==="ZXY"?(this.x=l*a*o-r*c*h,this.y=r*c*o+l*a*h,this.z=r*a*h+l*c*o,this.w=r*a*o-l*c*h):s==="ZYX"?(this.x=l*a*o-r*c*h,this.y=r*c*o+l*a*h,this.z=r*a*h-l*c*o,this.w=r*a*o+l*c*h):s==="YZX"?(this.x=l*a*o+r*c*h,this.y=r*c*o+l*a*h,this.z=r*a*h-l*c*o,this.w=r*a*o-l*c*h):s==="XZY"&&(this.x=l*a*o-r*c*h,this.y=r*c*o-l*a*h,this.z=r*a*h+l*c*o,this.w=r*a*o+l*c*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new i);let s=this.x,r=this.y,a=this.z,o=this.w,l=e.x,c=e.y,h=e.z,u=e.w,f,p,d,v,m;return p=s*l+r*c+a*h+o*u,p<0&&(p=-p,l=-l,c=-c,h=-h,u=-u),1-p>1e-6?(f=Math.acos(p),d=Math.sin(f),v=Math.sin((1-t)*f)/d,m=Math.sin(t*f)/d):(v=1-t,m=t),n.x=v*s+m*l,n.y=v*r+m*c,n.z=v*a+m*h,n.w=v*o+m*u,n}integrate(e,t,n,s){s===void 0&&(s=new i);let r=e.x*n.x,a=e.y*n.y,o=e.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,f=t*.5;return s.x+=f*(r*u+a*h-o*c),s.y+=f*(a*u+o*l-r*h),s.z+=f*(o*u+r*c-a*l),s.w+=f*(-r*l-a*c-o*h),s}},Qv=new w,e_=new w,t_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Me=class i{constructor(e){e===void 0&&(e={}),this.id=i.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Me.idCounter=0;Me.types=t_;var rt=class i{constructor(e){e===void 0&&(e={}),this.position=new w,this.quaternion=new en,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return i.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return i.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),n.vsub(e,s),t.conjugate(ff),ff.vmult(s,s),s}static pointToWorldFrame(e,t,n,s){return s===void 0&&(s=new w),t.vmult(n,s),s.vadd(e,s),s}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new w),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),t.w*=-1,t.vmult(n,s),t.w*=-1,s}},ff=new en,wo=class i extends Me{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:a}=e;super({type:Me.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let s=new w;for(let r=0;r!==e.length;r++){let a=e[r],o=a.length;for(let l=0;l!==o;l++){let c=(l+1)%o;t[a[l]].vsub(t[a[c]],s),s.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(s)||n[u].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let s=0;s<this.faces[e].length;s++)if(!this.vertices[this.faces[e][s]])throw new Error(`Vertex ${this.faces[e][s]} not found!`);let t=this.faceNormals[e]||new w;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[e].length;s++)console.warn(`.vertices[${this.faces[e][s]}] = Vec3(${this.vertices[this.faces[e][s]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],s=this.vertices[n[0]],r=this.vertices[n[1]],a=this.vertices[n[2]];i.computeNormal(s,r,a,t)}static computeNormal(e,t,n,s){let r=new w,a=new w;t.vsub(e,a),n.vsub(t,r),r.cross(a,s),s.isZero()||s.normalize()}clipAgainstHull(e,t,n,s,r,a,o,l,c){let h=new w,u=-1,f=-Number.MAX_VALUE;for(let d=0;d<n.faces.length;d++){h.copy(n.faceNormals[d]),r.vmult(h,h);let v=h.dot(a);v>f&&(f=v,u=d)}let p=[];for(let d=0;d<n.faces[u].length;d++){let v=n.vertices[n.faces[u][d]],m=new w;m.copy(v),r.vmult(m,m),s.vadd(m,m),p.push(m)}u>=0&&this.clipFaceAgainstHull(a,e,t,p,o,l,c)}findSeparatingAxis(e,t,n,s,r,a,o,l){let c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let _=m.testSepAxis(c,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,a.copy(c))}else{let g=o?o.length:m.faces.length;for(let _=0;_<g;_++){let y=o?o[_]:_;c.copy(m.faceNormals[y]),n.vmult(c,c);let S=m.testSepAxis(c,e,t,n,s,r);if(S===!1)return!1;S<v&&(v=S,a.copy(c))}}if(e.uniqueAxes)for(let g=0;g!==e.uniqueAxes.length;g++){r.vmult(e.uniqueAxes[g],h);let _=m.testSepAxis(h,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,a.copy(h))}else{let g=l?l.length:e.faces.length;for(let _=0;_<g;_++){let y=l?l[_]:_;h.copy(e.faceNormals[y]),r.vmult(h,h);let S=m.testSepAxis(h,e,t,n,s,r);if(S===!1)return!1;S<v&&(v=S,a.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],f);for(let _=0;_!==e.uniqueEdges.length;_++)if(r.vmult(e.uniqueEdges[_],p),f.cross(p,d),!d.almostZero()){d.normalize();let y=m.testSepAxis(d,e,t,n,s,r);if(y===!1)return!1;y<v&&(v=y,a.copy(d))}}return s.vsub(t,u),u.dot(a)>0&&a.negate(a),!0}testSepAxis(e,t,n,s,r,a){let o=this;i.project(o,e,n,s,gh),i.project(t,e,r,a,vh);let l=gh[0],c=gh[1],h=vh[0],u=vh[1];if(l<u||h<c)return!1;let f=l-u,p=h-c;return f<p?f:p}calculateLocalInertia(e,t){let n=new w,s=new w;this.computeLocalAABB(s,n);let r=n.x-s.x,a=n.y-s.y,o=n.z-s.z;t.x=1/12*e*(2*a*2*a+2*o*2*o),t.y=1/12*e*(2*r*2*r+2*o*2*o),t.z=1/12*e*(2*a*2*a+2*r*2*r)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],s=this.vertices[t[0]];return-n.dot(s)}clipFaceAgainstHull(e,t,n,s,r,a,o){let l=new w,c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=new w,m=this,g=[],_=s,y=g,S=-1,x=Number.MAX_VALUE;for(let R=0;R<m.faces.length;R++){l.copy(m.faceNormals[R]),n.vmult(l,l);let j=l.dot(e);j<x&&(x=j,S=R)}if(S<0)return;let M=m.faces[S];M.connectedFaces=[];for(let R=0;R<m.faces.length;R++)for(let j=0;j<m.faces[R].length;j++)M.indexOf(m.faces[R][j])!==-1&&R!==S&&M.connectedFaces.indexOf(R)===-1&&M.connectedFaces.push(R);let E=M.length;for(let R=0;R<E;R++){let j=m.vertices[M[R]],U=m.vertices[M[(R+1)%E]];j.vsub(U,c),h.copy(c),n.vmult(h,h),t.vadd(h,h),u.copy(this.faceNormals[S]),n.vmult(u,u),t.vadd(u,u),h.cross(u,f),f.negate(f),p.copy(j),n.vmult(p,p),t.vadd(p,p);let D=M.connectedFaces[R];d.copy(this.faceNormals[D]);let k=this.getPlaneConstantOfFace(D);v.copy(d),n.vmult(v,v);let O=k-v.dot(t);for(this.clipFaceAgainstPlane(_,y,v,O);_.length;)_.shift();for(;y.length;)_.push(y.shift())}d.copy(this.faceNormals[S]);let C=this.getPlaneConstantOfFace(S);v.copy(d),n.vmult(v,v);let N=C-v.dot(t);for(let R=0;R<_.length;R++){let j=v.dot(_[R])+N;if(j<=r&&(console.log(`clamped: depth=${j} to minDist=${r}`),j=r),j<=a){let U=_[R];if(j<=1e-6){let D={point:U,normal:v,depth:j};o.push(D)}}}}clipFaceAgainstPlane(e,t,n,s){let r,a,o=e.length;if(o<2)return t;let l=e[e.length-1],c=e[0];r=n.dot(l)+s;for(let h=0;h<o;h++){if(c=e[h],a=n.dot(c)+s,r<0)if(a<0){let u=new w;u.copy(c),t.push(u)}else{let u=new w;l.lerp(c,r/(r-a),u),t.push(u)}else if(a<0){let u=new w;l.lerp(c,r/(r-a),u),t.push(u),t.push(c)}l=c,r=a}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new w);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)t.vmult(n[r],s[r]),e.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<e.x?e.x=r.x:r.x>t.x&&(t.x=r.x),r.y<e.y?e.y=r.y:r.y>t.y&&(t.y=r.y),r.z<e.z?e.z=r.z:r.z>t.z&&(t.z=r.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new w);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==t;r++)e.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let s=t[n].lengthSquared();s>e&&(e=s)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,s){let r=this.vertices,a,o,l,c,h,u,f=new w;for(let p=0;p<r.length;p++){f.copy(r[p]),t.vmult(f,f),e.vadd(f,f);let d=f;(a===void 0||d.x<a)&&(a=d.x),(c===void 0||d.x>c)&&(c=d.x),(o===void 0||d.y<o)&&(o=d.y),(h===void 0||d.y>h)&&(h=d.y),(l===void 0||d.z<l)&&(l=d.z),(u===void 0||d.z>u)&&(u=d.z)}n.set(a,o,l),s.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new w);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,s=this.vertices;if(t){for(let r=0;r<n;r++){let a=s[r];t.vmult(a,a)}for(let r=0;r<this.faceNormals.length;r++){let a=this.faceNormals[r];t.vmult(a,a)}}if(e)for(let r=0;r<n;r++){let a=s[r];a.vadd(e,a)}}pointIsInside(e){let t=this.vertices,n=this.faces,s=this.faceNormals,r=null,a=new w;this.getAveragePointLocal(a);for(let o=0;o<this.faces.length;o++){let l=s[o],c=t[n[o][0]],h=new w;e.vsub(c,h);let u=l.dot(h),f=new w;a.vsub(c,f);let p=l.dot(f);if(u<0&&p>0||u>0&&p<0)return!1}return r?1:-1}static project(e,t,n,s,r){let a=e.vertices.length,o=i_,l=0,c=0,h=s_,u=e.vertices;h.setZero(),rt.vectorToLocalFrame(n,s,t,o),rt.pointToLocalFrame(n,s,h,h);let f=h.dot(o);c=l=u[0].dot(o);for(let p=1;p<a;p++){let d=u[p].dot(o);d>l&&(l=d),d<c&&(c=d)}if(c-=f,l-=f,c>l){let p=c;c=l,l=p}r[0]=l,r[1]=c}},gh=[],vh=[],n_=new w,i_=new w,s_=new w,Vs=class i extends Me{constructor(e){super({type:Me.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,s=w,r=[new s(-e,-t,-n),new s(e,-t,-n),new s(e,t,-n),new s(-e,t,-n),new s(-e,-t,n),new s(e,-t,n),new s(e,t,n),new s(-e,t,n)],a=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],o=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new wo({vertices:r,faces:a,axes:o});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new w),i.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let s=e;n.x=1/12*t*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*t*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*t*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(e,t){let n=e,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),t!==void 0)for(let r=0;r!==n.length;r++)t.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let a=0;a<r.length;a++)Hi.set(r[a][0],r[a][1],r[a][2]),t.vmult(Hi,Hi),e.vadd(Hi,Hi),n(Hi.x,Hi.y,Hi.z)}calculateWorldAABB(e,t,n,s){let r=this.halfExtents;Xn[0].set(r.x,r.y,r.z),Xn[1].set(-r.x,r.y,r.z),Xn[2].set(-r.x,-r.y,r.z),Xn[3].set(-r.x,-r.y,-r.z),Xn[4].set(r.x,-r.y,-r.z),Xn[5].set(r.x,r.y,-r.z),Xn[6].set(-r.x,r.y,-r.z),Xn[7].set(r.x,-r.y,r.z);let a=Xn[0];t.vmult(a,a),e.vadd(a,a),s.copy(a),n.copy(a);for(let o=1;o<8;o++){let l=Xn[o];t.vmult(l,l),e.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>s.x&&(s.x=c),h>s.y&&(s.y=h),u>s.z&&(s.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},Hi=new w,Xn=[new w,new w,new w,new w,new w,new w,new w,new w],Rh={DYNAMIC:1,STATIC:2,KINEMATIC:4},Ph={AWAKE:0,SLEEPY:1,SLEEPING:2},He=class i extends bo{constructor(e){e===void 0&&(e={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new w,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new w,this.previousPosition=new w,this.interpolatedPosition=new w,this.initPosition=new w,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new w,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new w,this.force=new w;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?i.STATIC:i.DYNAMIC,typeof e.type==typeof i.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new w,this.quaternion=new en,this.initQuaternion=new en,this.previousQuaternion=new en,this.interpolatedQuaternion=new en,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new w,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new w,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new w,this.invInertia=new w,this.invInertiaWorld=new Wi,this.invMassSolve=0,this.invInertiaSolve=new w,this.invInertiaWorldSolve=new Wi,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new w(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new w(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new tn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new w,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,e===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;t===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(i.sleepyEvent)):t===i.SLEEPY&&n>s?this.wakeUp():t===i.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new w),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new w),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}addShape(e,t,n){let s=new w,r=new en;return t&&s.copy(t),n&&r.copy(n),this.shapes.push(e),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,s=0;for(let r=0;r!==n;r++){let a=e[r];a.updateBoundingSphereRadius();let o=t[r].length(),l=a.boundingSphereRadius;o+l>s&&(s=o+l)}this.boundingRadius=s}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,s=e.length,r=r_,a=a_,o=this.quaternion,l=this.aabb,c=o_;for(let h=0;h!==s;h++){let u=e[h];o.vmult(t[h],r),r.vadd(this.position,r),o.mult(n[h],a),u.calculateWorldAABB(r,a,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=l_,s=c_;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(t,n),n.mmult(s,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=u_;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=d_,s=p_;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyForce(n,s)}applyTorque(e){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=t,s=f_;s.copy(e),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=m_;n.cross(e,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=g_,s=v_;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyImpulse(n,s)}updateMassProperties(){let e=__;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Vs.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new w;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,a=this.position,o=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,f=this.linearFactor,p=h*e;s.x+=o.x*p*f.x,s.y+=o.y*p*f.y,s.z+=o.z*p*f.z;let d=u.elements,v=this.angularFactor,m=l.x*v.x,g=l.y*v.y,_=l.z*v.z;r.x+=e*(d[0]*m+d[1]*g+d[2]*_),r.y+=e*(d[3]*m+d[4]*g+d[5]*_),r.z+=e*(d[6]*m+d[7]*g+d[8]*_),a.x+=s.x*e,a.y+=s.y*e,a.z+=s.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};He.idCounter=0;He.COLLIDE_EVENT_NAME="collide";He.DYNAMIC=Rh.DYNAMIC;He.STATIC=Rh.STATIC;He.KINEMATIC=Rh.KINEMATIC;He.AWAKE=Ph.AWAKE;He.SLEEPY=Ph.SLEEPY;He.SLEEPING=Ph.SLEEPING;He.wakeupEvent={type:"wakeup"};He.sleepyEvent={type:"sleepy"};He.sleepEvent={type:"sleep"};var r_=new w,a_=new en,o_=new tn,l_=new Wi,c_=new Wi,h_=new Wi,u_=new w,d_=new w,p_=new w,f_=new w,m_=new w,g_=new w,v_=new w,__=new w,To=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&He.STATIC)!==0||e.sleepState===He.SLEEPING)&&((t.type&He.STATIC)!==0||t.sleepState===He.SLEEPING))}intersectionTest(e,t,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,s):this.doBoundingSphereBroadphase(e,t,n,s)}doBoundingSphereBroadphase(e,t,n,s){let r=y_;t.position.vsub(e.position,r);let a=(e.boundingRadius+t.boundingRadius)**2;r.lengthSquared()<a&&(n.push(e),s.push(t))}doBoundingBoxBroadphase(e,t,n,s){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),s.push(t))}makePairsUnique(e,t){let n=x_,s=S_,r=M_,a=e.length;for(let o=0;o!==a;o++)s[o]=e[o],r[o]=t[o];e.length=0,t.length=0;for(let o=0;o!==a;o++){let l=s[o].id,c=r[o].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=o,n.keys.push(h)}for(let o=0;o!==n.keys.length;o++){let l=n.keys.pop(),c=n[l];e.push(s[c]),t.push(r[c]),delete n[l]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new w;e.position.vsub(t.position,n);let s=e.shapes[0],r=t.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},y_=new w;new w;new en;new w;var x_={keys:[]},S_=[],M_=[];new w;var XE=new w;new w;var Mh=class extends To{constructor(){super()}collisionPairs(e,t,n){let s=e.bodies,r=s.length,a,o;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)a=s[l],o=s[c],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let s=0;s<e.bodies.length;s++){let r=e.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}},_i=class{constructor(){this.rayFromWorld=new w,this.rayToWorld=new w,this.hitNormalWorld=new w,this.hitPointWorld=new w,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,s,r,a,o){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=a,this.distance=o}},Ef,Af,Cf,Rf,Pf,If,Lf,Ih={CLOSEST:1,ANY:2,ALL:4};Ef=Me.types.SPHERE;Af=Me.types.PLANE;Cf=Me.types.BOX;Rf=Me.types.CYLINDER;Pf=Me.types.CONVEXPOLYHEDRON;If=Me.types.HEIGHTFIELD;Lf=Me.types.TRIMESH;var Xt=class i{get[Ef](){return this._intersectSphere}get[Af](){return this._intersectPlane}get[Cf](){return this._intersectBox}get[Rf](){return this._intersectConvex}get[Pf](){return this._intersectConvex}get[If](){return this._intersectHeightfield}get[Lf](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new w),t===void 0&&(t=new w),this.from=e.clone(),this.to=t.clone(),this.direction=new w,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new _i,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||i.ANY,this.result=t.result||new _i,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(mf),_h.length=0,e.broadphase.aabbQuery(e,mf,_h),this.intersectBodies(_h),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=b_,r=w_;for(let a=0,o=e.shapes.length;a<o;a++){let l=e.shapes[a];if(!(n&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[a],r),e.quaternion.vmult(e.shapeOffsets[a],s),s.vadd(e.position,s),this.intersectShape(l,r,s,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,s=e.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,s){let r=this.from;if(k_(r,this.direction,n)>e.boundingSphereRadius)return;let o=this[e.type];o&&o.call(this,e,t,n,s,e)}_intersectBox(e,t,n,s,r){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,s,r)}_intersectPlane(e,t,n,s,r){let a=this.from,o=this.to,l=this.direction,c=new w(0,0,1);t.vmult(c,c);let h=new w;a.vsub(n,h);let u=h.dot(c);o.vsub(n,h);let f=h.dot(c);if(u*f>0||a.distanceTo(o)<u)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let d=new w,v=new w,m=new w;a.vsub(n,d);let g=-c.dot(d)/p;l.scale(g,v),a.vadd(v,m),this.reportIntersection(c,m,r,s,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,s=this.to,r=this.from;t.x=Math.min(s.x,r.x),t.y=Math.min(s.y,r.y),t.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(e,t,n,s,r){e.data,e.elementSize;let a=T_;a.from.copy(this.from),a.to.copy(this.to),rt.pointToLocalFrame(n,t,a.from,a.from),rt.pointToLocalFrame(n,t,a.to,a.to),a.updateDirection();let o=E_,l,c,h,u;l=c=0,h=u=e.data.length-1;let f=new tn;a.getAABB(f),e.getIndexOfPosition(f.lowerBound.x,f.lowerBound.y,o,!0),l=Math.max(l,o[0]),c=Math.max(c,o[1]),e.getIndexOfPosition(f.upperBound.x,f.upperBound.y,o,!0),h=Math.min(h,o[0]+1),u=Math.min(u,o[1]+1);for(let p=l;p<h;p++)for(let d=c;d<u;d++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(p,d,f),!!f.overlapsRay(a)){if(e.getConvexTrianglePillar(p,d,!1),rt.pointToWorldFrame(n,t,e.pillarOffset,vo),this._intersectConvex(e.pillarConvex,t,vo,s,r,gf),this.result.shouldStop)return;e.getConvexTrianglePillar(p,d,!0),rt.pointToWorldFrame(n,t,e.pillarOffset,vo),this._intersectConvex(e.pillarConvex,t,vo,s,r,gf)}}}_intersectSphere(e,t,n,s,r){let a=this.from,o=this.to,l=e.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,h=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),u=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-l**2,f=h**2-4*c*u,p=A_,d=C_;if(!(f<0))if(f===0)a.lerp(o,f,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1);else{let v=(-h-Math.sqrt(f))/(2*c),m=(-h+Math.sqrt(f))/(2*c);if(v>=0&&v<=1&&(a.lerp(o,v,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(a.lerp(o,m,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1))}}_intersectConvex(e,t,n,s,r,a){let o=R_,l=vf,c=a&&a.faceList||null,h=e.faces,u=e.vertices,f=e.faceNormals,p=this.direction,d=this.from,v=this.to,m=d.distanceTo(v),g=c?c.length:h.length,_=this.result;for(let y=0;!_.shouldStop&&y<g;y++){let S=c?c[y]:y,x=h[S],M=f[S],E=t,C=n;l.copy(u[x[0]]),E.vmult(l,l),l.vadd(C,l),l.vsub(d,l),E.vmult(M,o);let N=p.dot(o);if(Math.abs(N)<this.precision)continue;let R=o.dot(l)/N;if(!(R<0)){p.scale(R,an),an.vadd(d,an),Fn.copy(u[x[0]]),E.vmult(Fn,Fn),C.vadd(Fn,Fn);for(let j=1;!_.shouldStop&&j<x.length-1;j++){Yn.copy(u[x[j]]),$n.copy(u[x[j+1]]),E.vmult(Yn,Yn),E.vmult($n,$n),C.vadd(Yn,Yn),C.vadd($n,$n);let U=an.distanceTo(d);!(i.pointInTriangle(an,Fn,Yn,$n)||i.pointInTriangle(an,Yn,Fn,$n))||U>m||this.reportIntersection(o,an,r,s,S)}}}}_intersectTrimesh(e,t,n,s,r,a){let o=L_,l=O_,c=z_,h=vf,u=N_,f=D_,p=F_,d=U_,v=B_,m=e.indices;e.vertices;let g=this.from,_=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(t),rt.vectorToLocalFrame(n,t,y,u),rt.pointToLocalFrame(n,t,g,f),rt.pointToLocalFrame(n,t,_,p),p.x*=e.scale.x,p.y*=e.scale.y,p.z*=e.scale.z,f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,p.vsub(f,u),u.normalize();let S=f.distanceSquared(p);e.tree.rayQuery(this,c,l);for(let x=0,M=l.length;!this.result.shouldStop&&x!==M;x++){let E=l[x];e.getNormal(E,o),e.getVertex(m[E*3],Fn),Fn.vsub(f,h);let C=u.dot(o),N=o.dot(h)/C;if(N<0)continue;u.scale(N,an),an.vadd(f,an),e.getVertex(m[E*3+1],Yn),e.getVertex(m[E*3+2],$n);let R=an.distanceSquared(f);!(i.pointInTriangle(an,Yn,Fn,$n)||i.pointInTriangle(an,Fn,Yn,$n))||R>S||(rt.vectorToWorldFrame(t,o,v),rt.pointToWorldFrame(n,t,an,d),this.reportIntersection(v,d,r,s,E))}l.length=0}reportIntersection(e,t,n,s,r){let a=this.from,o=this.to,l=a.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(a,o,e,t,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(a,o,e,t,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(a,o,e,t,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,n,s){s.vsub(t,fs),n.vsub(t,Xr),e.vsub(t,yh);let r=fs.dot(fs),a=fs.dot(Xr),o=fs.dot(yh),l=Xr.dot(Xr),c=Xr.dot(yh),h,u;return(h=l*o-a*c)>=0&&(u=r*c-a*o)>=0&&h+u<r*l-a*a}};Xt.CLOSEST=Ih.CLOSEST;Xt.ANY=Ih.ANY;Xt.ALL=Ih.ALL;var mf=new tn,_h=[],Xr=new w,yh=new w,b_=new w,w_=new en,an=new w,Fn=new w,Yn=new w,$n=new w;new w;new _i;var gf={faceList:[0]},vo=new w,T_=new Xt,E_=[],A_=new w,C_=new w,R_=new w,P_=new w,I_=new w,vf=new w,L_=new w,N_=new w,D_=new w,F_=new w,B_=new w,U_=new w;new tn;var O_=[],z_=new rt,fs=new w,_o=new w;function k_(i,e,t){t.vsub(i,fs);let n=fs.dot(e);return e.scale(n,_o),_o.vadd(i,_o),t.distanceTo(_o)}var Eo=class i extends To{static checkBounds(e,t,n){let s,r;n===0?(s=e.position.x,r=t.position.x):n===1?(s=e.position.y,r=t.position.y):n===2&&(s=e.position.z,r=t.position.z);let a=e.boundingRadius,o=t.boundingRadius,l=s+a;return r-o<l}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)e[r+1]=e[r];e[r+1]=s}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let s=t.indexOf(n.body);s!==-1&&t.splice(s,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let s=this.axisList,r=s.length,a=this.axisIndex,o,l;for(this.dirty&&(this.sortList(),this.dirty=!1),o=0;o!==r;o++){let c=s[o];for(l=o+1;l<r;l++){let h=s[l];if(this.needBroadphaseCollision(c,h)){if(!i.checkBounds(c,h,a))break;this.intersectionTest(c,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let s=0;s!==n;s++){let r=e[s];r.aabbNeedsUpdate&&r.updateAABB()}t===0?i.insertionSortX(e):t===1?i.insertionSortY(e):t===2&&i.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,s=0,r=0,a=0,o=this.axisList,l=o.length,c=1/l;for(let p=0;p!==l;p++){let d=o[p],v=d.position.x;e+=v,t+=v*v;let m=d.position.y;n+=m,s+=m*m;let g=d.position.z;r+=g,a+=g*g}let h=t-e*e*c,u=s-n*n*c,f=a-r*r*c;h>u?h>f?this.axisIndex=0:this.axisIndex=2:u>f?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let s=this.axisIndex,r="x";s===1&&(r="y"),s===2&&(r="z");let a=this.axisList;t.lowerBound[r],t.upperBound[r];for(let o=0;o<a.length;o++){let l=a[o];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&n.push(l)}return n}},Ao=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},Co=class i{constructor(e,t,n){n===void 0&&(n={}),n=Ao.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};Co.idCounter=0;var Ro=class{constructor(){this.spatial=new w,this.rotational=new w}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},Jr=class i{constructor(e,t,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Ro,this.jacobianElementB=new Ro,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let s=t,r=e,a=n;this.a=4/(a*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(a*a*r*(1+4*s))}computeB(e,t,n){let s=this.computeGW(),r=this.computeGq(),a=this.computeGiMf();return-r*e-s*t-a*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,a=s.position;return e.spatial.dot(r)+t.spatial.dot(a)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,a=s.velocity,o=n.angularVelocity,l=s.angularVelocity;return e.multiplyVectors(r,o)+t.multiplyVectors(a,l)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,a=s.vlambda,o=n.wlambda,l=s.wlambda;return e.multiplyVectors(r,o)+t.multiplyVectors(a,l)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,a=n.torque,o=s.force,l=s.torque,c=n.invMassSolve,h=s.invMassSolve;return r.scale(c,_f),o.scale(h,yf),n.invInertiaWorldSolve.vmult(a,xf),s.invInertiaWorldSolve.vmult(l,Sf),e.multiplyVectors(_f,xf)+t.multiplyVectors(yf,Sf)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,a=s.invMassSolve,o=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+a;return o.vmult(e.rotational,yo),c+=yo.dot(e.rotational),l.vmult(t.rotational,yo),c+=yo.dot(t.rotational),c}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,a=V_;s.vlambda.addScaledVector(s.invMassSolve*e,t.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*e,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(t.rotational,a),s.wlambda.addScaledVector(e,a,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,a),r.wlambda.addScaledVector(e,a,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Jr.idCounter=0;var _f=new w,yf=new w,xf=new w,Sf=new w,yo=new w,V_=new w,ks=class extends Jr{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new w,this.rj=new w,this.ni=new w}computeB(e){let t=this.a,n=this.b,s=this.bi,r=this.bj,a=this.ri,o=this.rj,l=G_,c=H_,h=s.velocity,u=s.angularVelocity;s.force,s.torque;let f=r.velocity,p=r.angularVelocity;r.force,r.torque;let d=W_,v=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;a.cross(g,l),o.cross(g,c),g.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(g),m.rotational.copy(c),d.copy(r.position),d.vadd(o,d),d.vsub(s.position,d),d.vsub(a,d);let _=g.dot(d),y=this.restitution+1,S=y*f.dot(g)-y*h.dot(g)+p.dot(c)-u.dot(l),x=this.computeGiMf();return-_*t-S*n-e*x}getImpactVelocityAlongNormal(){let e=q_,t=j_,n=X_,s=Y_,r=$_;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(s,t),e.vsub(t,r),this.ni.dot(r)}},G_=new w,H_=new w,W_=new w,q_=new w,j_=new w,X_=new w,Y_=new w,$_=new w,Po=class extends Co{constructor(e,t,n,s,r){t===void 0&&(t=new w),s===void 0&&(s=new w),r===void 0&&(r=1e6),super(e,n),this.pivotA=t.clone(),this.pivotB=s.clone();let a=this.equationX=new ks(e,n),o=this.equationY=new ks(e,n),l=this.equationZ=new ks(e,n);this.equations.push(a,o,l),a.minForce=o.minForce=l.minForce=-r,a.maxForce=o.maxForce=l.maxForce=r,a.ni.set(1,0,0),o.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let e=this.bodyA,t=this.bodyB,n=this.equationX,s=this.equationY,r=this.equationZ;e.quaternion.vmult(this.pivotA,n.ri),t.quaternion.vmult(this.pivotB,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}};var YE=new w,$E=new w;var ZE=new w,JE=new w;new w;new w;var KE=new w,QE=new w;var eA=new w,tA=new w,Io=class extends Jr{constructor(e,t,n){super(e,t,-n,n),this.ri=new w,this.rj=new w,this.t=new w}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=Z_,a=J_,o=this.t;n.cross(o,r),s.cross(o,a);let l=this.jacobianElementA,c=this.jacobianElementB;o.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(o),c.rotational.copy(a);let h=this.computeGW(),u=this.computeGiMf();return-h*t-e*u}},Z_=new w,J_=new w,ms=class i{constructor(e,t,n){n=Ao.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};ms.idCounter=0;var gs=class i{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=i.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};gs.idCounter=0;var nA=new w,iA=new w,sA=new w,rA=new w,aA=new w,oA=new w,lA=new w,cA=new w,hA=new w,uA=new w,dA=new w;var pA=new w,fA=new w;new w;new w;new w;var mA=new w,gA=new w,vA=new w;new Xt;new w;var _A=new w,yA=new w,xA=[new w(1,0,0),new w(0,1,0),new w(0,0,1)],SA=new w;var MA=new w,bA=new w,wA=new w;var TA=new w,EA=new w,AA=new w,CA=new w;var RA=new w,PA=new w,IA=new w;var Kr=class extends Me{constructor(e){if(super({type:Me.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new w);let n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,s){let r=this.radius,a=["x","y","z"];for(let o=0;o<a.length;o++){let l=a[o];n[l]=e[l]-r,s[l]=e[l]+r}}};var LA=new w,NA=new w;var DA=new w,FA=new w,BA=new w,UA=new w,OA=new w,zA=new w,kA=new w,Lo=class extends wo{constructor(e,t,n,s){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),s===void 0&&(s=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=s,a=[],o=[],l=[],c=[],h=[],u=Math.cos,f=Math.sin;a.push(new w(-t*f(0),-n*.5,t*u(0))),c.push(0),a.push(new w(-e*f(0),n*.5,e*u(0))),h.push(1);for(let d=0;d<r;d++){let v=2*Math.PI/r*(d+1),m=2*Math.PI/r*(d+.5);d<r-1?(a.push(new w(-t*f(v),-n*.5,t*u(v))),c.push(2*d+2),a.push(new w(-e*f(v),n*.5,e*u(v))),h.push(2*d+3),l.push([2*d,2*d+1,2*d+3,2*d+2])):l.push([2*d,2*d+1,1,0]),(r%2===1||d<r/2)&&o.push(new w(-f(m),0,u(m)))}l.push(c),o.push(new w(0,1,0));let p=[];for(let d=0;d<h.length;d++)p.push(h[h.length-d-1]);l.push(p),super({vertices:a,faces:l,axes:o}),this.type=Me.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=s}};var VA=new w;var GA=new w,HA=new w,WA=new w,qA=new w,jA=new w,XA=new w,YA=new w,$A=new w,ZA=new w;var JA=new w,KA=new tn;var QA=new w,eC=new tn,tC=new w,nC=new w,iC=new w,sC=new w,rC=new w,aC=new w,oC=new w,lC=new tn,cC=new w,hC=new rt,uC=new tn,bh=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},wh=class extends bh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,a=this.equations,o=a.length,l=t.bodies,c=l.length,h=e,u,f,p,d,v,m;if(o!==0)for(let S=0;S!==c;S++)l[S].updateSolveMassProperties();let g=Q_,_=ey,y=K_;g.length=o,_.length=o,y.length=o;for(let S=0;S!==o;S++){let x=a[S];y[S]=0,_[S]=x.computeB(h),g[S]=1/x.computeC()}if(o!==0){for(let M=0;M!==c;M++){let E=l[M],C=E.vlambda,N=E.wlambda;C.set(0,0,0),N.set(0,0,0)}for(n=0;n!==s;n++){d=0;for(let M=0;M!==o;M++){let E=a[M];u=_[M],f=g[M],m=y[M],v=E.computeGWlambda(),p=f*(u-v-E.eps*m),m+p<E.minForce?p=E.minForce-m:m+p>E.maxForce&&(p=E.maxForce-m),y[M]+=p,d+=p>0?p:-p,E.addToWlambda(p)}if(d*d<r)break}for(let M=0;M!==c;M++){let E=l[M],C=E.velocity,N=E.angularVelocity;E.vlambda.vmul(E.linearFactor,E.vlambda),C.vadd(E.vlambda,C),E.wlambda.vmul(E.angularFactor,E.wlambda),N.vadd(E.wlambda,N)}let S=a.length,x=1/h;for(;S--;)a[S].multiplier=y[S]*x}return n}},K_=[],Q_=[],ey=[];var dC=He.STATIC;var Th=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},Eh=class extends Th{constructor(){super(...arguments),this.type=w}constructObject(){return new w}},dt={sphereSphere:Me.types.SPHERE,spherePlane:Me.types.SPHERE|Me.types.PLANE,boxBox:Me.types.BOX|Me.types.BOX,sphereBox:Me.types.SPHERE|Me.types.BOX,planeBox:Me.types.PLANE|Me.types.BOX,convexConvex:Me.types.CONVEXPOLYHEDRON,sphereConvex:Me.types.SPHERE|Me.types.CONVEXPOLYHEDRON,planeConvex:Me.types.PLANE|Me.types.CONVEXPOLYHEDRON,boxConvex:Me.types.BOX|Me.types.CONVEXPOLYHEDRON,sphereHeightfield:Me.types.SPHERE|Me.types.HEIGHTFIELD,boxHeightfield:Me.types.BOX|Me.types.HEIGHTFIELD,convexHeightfield:Me.types.CONVEXPOLYHEDRON|Me.types.HEIGHTFIELD,sphereParticle:Me.types.PARTICLE|Me.types.SPHERE,planeParticle:Me.types.PLANE|Me.types.PARTICLE,boxParticle:Me.types.BOX|Me.types.PARTICLE,convexParticle:Me.types.PARTICLE|Me.types.CONVEXPOLYHEDRON,cylinderCylinder:Me.types.CYLINDER,sphereCylinder:Me.types.SPHERE|Me.types.CYLINDER,planeCylinder:Me.types.PLANE|Me.types.CYLINDER,boxCylinder:Me.types.BOX|Me.types.CYLINDER,convexCylinder:Me.types.CONVEXPOLYHEDRON|Me.types.CYLINDER,heightfieldCylinder:Me.types.HEIGHTFIELD|Me.types.CYLINDER,particleCylinder:Me.types.PARTICLE|Me.types.CYLINDER,sphereTrimesh:Me.types.SPHERE|Me.types.TRIMESH,planeTrimesh:Me.types.PLANE|Me.types.TRIMESH},Ah=class{get[dt.sphereSphere](){return this.sphereSphere}get[dt.spherePlane](){return this.spherePlane}get[dt.boxBox](){return this.boxBox}get[dt.sphereBox](){return this.sphereBox}get[dt.planeBox](){return this.planeBox}get[dt.convexConvex](){return this.convexConvex}get[dt.sphereConvex](){return this.sphereConvex}get[dt.planeConvex](){return this.planeConvex}get[dt.boxConvex](){return this.boxConvex}get[dt.sphereHeightfield](){return this.sphereHeightfield}get[dt.boxHeightfield](){return this.boxHeightfield}get[dt.convexHeightfield](){return this.convexHeightfield}get[dt.sphereParticle](){return this.sphereParticle}get[dt.planeParticle](){return this.planeParticle}get[dt.boxParticle](){return this.boxParticle}get[dt.convexParticle](){return this.convexParticle}get[dt.cylinderCylinder](){return this.convexConvex}get[dt.sphereCylinder](){return this.sphereConvex}get[dt.planeCylinder](){return this.planeConvex}get[dt.boxCylinder](){return this.boxConvex}get[dt.convexCylinder](){return this.convexConvex}get[dt.heightfieldCylinder](){return this.heightfieldCylinder}get[dt.particleCylinder](){return this.particleCylinder}get[dt.sphereTrimesh](){return this.sphereTrimesh}get[dt.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Eh,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,s,r,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=e,o.bj=t):o=new ks(e,t),o.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;o.restitution=l.restitution,o.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,h=s.material||t.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(o.restitution=c.restitution*h.restitution),o.si=r||n,o.sj=a||s,o}createFrictionEquationsFromContact(e,t){let n=e.bi,s=e.bj,r=e.si,a=e.sj,o=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,u=a.material||s.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let f=c*(o.frictionGravity||o.gravity).length(),p=n.invMass+s.invMass;p>0&&(p=1/p);let d=this.frictionEquationPool,v=d.length?d.pop():new Io(n,s,f*p),m=d.length?d.pop():new Io(n,s,f*p);return v.bi=m.bi=n,v.bj=m.bj=s,v.minForce=m.minForce=-f*p,v.maxForce=m.maxForce=f*p,v.ri.copy(e.ri),v.rj.copy(e.rj),m.ri.copy(e.ri),m.rj.copy(e.rj),e.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),v.enabled=m.enabled=e.enabled,t.push(v,m),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];ps.setZero(),Os.setZero(),zs.setZero();let r=t.bi;t.bj;for(let o=0;o!==e;o++)t=this.result[this.result.length-1-o],t.bi!==r?(ps.vadd(t.ni,ps),Os.vadd(t.ri,Os),zs.vadd(t.rj,zs)):(ps.vsub(t.ni,ps),Os.vadd(t.rj,Os),zs.vadd(t.ri,zs));let a=1/e;Os.scale(a,n.ri),zs.scale(a,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),ps.normalize(),ps.tangents(n.t,s.t)}getContacts(e,t,n,s,r,a,o){this.contactPointPool=r,this.frictionEquationPool=o,this.result=s,this.frictionResult=a;let l=iy,c=sy,h=ty,u=ny;for(let f=0,p=e.length;f!==p;f++){let d=e[f],v=t[f],m=null;d.material&&v.material&&(m=n.getContactMaterial(d.material,v.material)||null);let g=d.type&He.KINEMATIC&&v.type&He.STATIC||d.type&He.STATIC&&v.type&He.KINEMATIC||d.type&He.KINEMATIC&&v.type&He.KINEMATIC;for(let _=0;_<d.shapes.length;_++){d.quaternion.mult(d.shapeOrientations[_],l),d.quaternion.vmult(d.shapeOffsets[_],h),h.vadd(d.position,h);let y=d.shapes[_];for(let S=0;S<v.shapes.length;S++){v.quaternion.mult(v.shapeOrientations[S],c),v.quaternion.vmult(v.shapeOffsets[S],u),u.vadd(v.position,u);let x=v.shapes[S];if(!(y.collisionFilterMask&x.collisionFilterGroup&&x.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(u)>y.boundingSphereRadius+x.boundingSphereRadius)continue;let M=null;y.material&&x.material&&(M=n.getContactMaterial(y.material,x.material)||null),this.currentContactMaterial=M||m||n.defaultContactMaterial;let E=y.type|x.type,C=this[E];if(C){let N=!1;y.type<x.type?N=C.call(this,y,x,h,u,l,c,d,v,y,x,g):N=C.call(this,x,y,u,h,c,l,v,d,y,x,g),N&&g&&(n.shapeOverlapKeeper.set(y.id,x.id),n.bodyOverlapKeeper.set(d.id,v.id))}}}}}sphereSphere(e,t,n,s,r,a,o,l,c,h,u){if(u)return n.distanceSquared(s)<(e.radius+t.radius)**2;let f=this.createContactEquation(o,l,e,t,c,h);s.vsub(n,f.ni),f.ni.normalize(),f.ri.copy(f.ni),f.rj.copy(f.ni),f.ri.scale(e.radius,f.ri),f.rj.scale(-t.radius,f.rj),f.ri.vadd(n,f.ri),f.ri.vsub(o.position,f.ri),f.rj.vadd(s,f.rj),f.rj.vsub(l.position,f.rj),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}spherePlane(e,t,n,s,r,a,o,l,c,h,u){let f=this.createContactEquation(o,l,e,t,c,h);if(f.ni.set(0,0,1),a.vmult(f.ni,f.ni),f.ni.negate(f.ni),f.ni.normalize(),f.ni.scale(e.radius,f.ri),n.vsub(s,xo),f.ni.scale(f.ni.dot(xo),Mf),xo.vsub(Mf,f.rj),-xo.dot(f.ni)<=e.radius){if(u)return!0;let p=f.ri,d=f.rj;p.vadd(n,p),p.vsub(o.position,p),d.vadd(s,d),d.vsub(l.position,d),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}}boxBox(e,t,n,s,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,s,r,a,o,l,e,t,u)}sphereBox(e,t,n,s,r,a,o,l,c,h,u){let f=this.v3pool,p=Py;n.vsub(s,So),t.getSideNormals(p,a);let d=e.radius,v=!1,m=Ly,g=Ny,_=Dy,y=null,S=0,x=0,M=0,E=null;for(let B=0,z=p.length;B!==z&&v===!1;B++){let q=Ay;q.copy(p[B]);let Y=q.length();q.normalize();let oe=So.dot(q);if(oe<Y+d&&oe>0){let he=Cy,W=Ry;he.copy(p[(B+1)%3]),W.copy(p[(B+2)%3]);let le=he.length(),J=W.length();he.normalize(),W.normalize();let re=So.dot(he),ue=So.dot(W);if(re<le&&re>-le&&ue<J&&ue>-J){let ae=Math.abs(oe-Y-d);if((E===null||ae<E)&&(E=ae,x=re,M=ue,y=Y,m.copy(q),g.copy(he),_.copy(W),S++,u))return!0}}}if(S){v=!0;let B=this.createContactEquation(o,l,e,t,c,h);m.scale(-d,B.ri),B.ni.copy(m),B.ni.negate(B.ni),m.scale(y,m),g.scale(x,g),m.vadd(g,m),_.scale(M,_),m.vadd(_,B.rj),B.ri.vadd(n,B.ri),B.ri.vsub(o.position,B.ri),B.rj.vadd(s,B.rj),B.rj.vsub(l.position,B.rj),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}let C=f.get(),N=Iy;for(let B=0;B!==2&&!v;B++)for(let z=0;z!==2&&!v;z++)for(let q=0;q!==2&&!v;q++)if(C.set(0,0,0),B?C.vadd(p[0],C):C.vsub(p[0],C),z?C.vadd(p[1],C):C.vsub(p[1],C),q?C.vadd(p[2],C):C.vsub(p[2],C),s.vadd(C,N),N.vsub(n,N),N.lengthSquared()<d*d){if(u)return!0;v=!0;let Y=this.createContactEquation(o,l,e,t,c,h);Y.ri.copy(N),Y.ri.normalize(),Y.ni.copy(Y.ri),Y.ri.scale(d,Y.ri),Y.rj.copy(C),Y.ri.vadd(n,Y.ri),Y.ri.vsub(o.position,Y.ri),Y.rj.vadd(s,Y.rj),Y.rj.vsub(l.position,Y.rj),this.result.push(Y),this.createFrictionEquationsFromContact(Y,this.frictionResult)}f.release(C),C=null;let R=f.get(),j=f.get(),U=f.get(),D=f.get(),k=f.get(),O=p.length;for(let B=0;B!==O&&!v;B++)for(let z=0;z!==O&&!v;z++)if(B%3!==z%3){p[z].cross(p[B],R),R.normalize(),p[B].vadd(p[z],j),U.copy(n),U.vsub(j,U),U.vsub(s,U);let q=U.dot(R);R.scale(q,D);let Y=0;for(;Y===B%3||Y===z%3;)Y++;k.copy(n),k.vsub(D,k),k.vsub(j,k),k.vsub(s,k);let oe=Math.abs(q),he=k.length();if(oe<p[Y].length()&&he<d){if(u)return!0;v=!0;let W=this.createContactEquation(o,l,e,t,c,h);j.vadd(D,W.rj),W.rj.copy(W.rj),k.negate(W.ni),W.ni.normalize(),W.ri.copy(W.rj),W.ri.vadd(s,W.ri),W.ri.vsub(n,W.ri),W.ri.normalize(),W.ri.scale(d,W.ri),W.ri.vadd(n,W.ri),W.ri.vsub(o.position,W.ri),W.rj.vadd(s,W.rj),W.rj.vsub(l.position,W.rj),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}}f.release(R,j,U,D,k)}planeBox(e,t,n,s,r,a,o,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,s,r,a,o,l,e,t,u)}convexConvex(e,t,n,s,r,a,o,l,c,h,u,f,p){let d=$y;if(!(n.distanceTo(s)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,r,s,a,d,f,p)){let v=[],m=Zy;e.clipAgainstHull(n,r,t,s,a,d,-100,100,v);let g=0;for(let _=0;_!==v.length;_++){if(u)return!0;let y=this.createContactEquation(o,l,e,t,c,h),S=y.ri,x=y.rj;d.negate(y.ni),v[_].normal.negate(m),m.scale(v[_].depth,m),v[_].point.vadd(m,S),x.copy(v[_].point),S.vsub(n,S),x.vsub(s,x),S.vadd(n,S),S.vsub(o.position,S),x.vadd(s,x),x.vsub(l.position,x),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(e,t,n,s,r,a,o,l,c,h,u){let f=this.v3pool;n.vsub(s,Fy);let p=t.faceNormals,d=t.faces,v=t.vertices,m=e.radius,g=!1;for(let _=0;_!==v.length;_++){let y=v[_],S=zy;a.vmult(y,S),s.vadd(S,S);let x=Oy;if(S.vsub(n,x),x.lengthSquared()<m*m){if(u)return!0;g=!0;let M=this.createContactEquation(o,l,e,t,c,h);M.ri.copy(x),M.ri.normalize(),M.ni.copy(M.ri),M.ri.scale(m,M.ri),S.vsub(s,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(o.position,M.ri),M.rj.vadd(s,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult);return}}for(let _=0,y=d.length;_!==y&&g===!1;_++){let S=p[_],x=d[_],M=ky;a.vmult(S,M);let E=Vy;a.vmult(v[x[0]],E),E.vadd(s,E);let C=Gy;M.scale(-m,C),n.vadd(C,C);let N=Hy;C.vsub(E,N);let R=N.dot(M),j=Wy;if(n.vsub(E,j),R<0&&j.dot(M)>0){let U=[];for(let D=0,k=x.length;D!==k;D++){let O=f.get();a.vmult(v[x[D]],O),s.vadd(O,O),U.push(O)}if(Ey(U,M,n)){if(u)return!0;g=!0;let D=this.createContactEquation(o,l,e,t,c,h);M.scale(-m,D.ri),M.negate(D.ni);let k=f.get();M.scale(-R,k);let O=f.get();M.scale(-m,O),n.vsub(s,D.rj),D.rj.vadd(O,D.rj),D.rj.vadd(k,D.rj),D.rj.vadd(s,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(o.position,D.ri),f.release(k),f.release(O),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let B=0,z=U.length;B!==z;B++)f.release(U[B]);return}else for(let D=0;D!==x.length;D++){let k=f.get(),O=f.get();a.vmult(v[x[(D+1)%x.length]],k),a.vmult(v[x[(D+2)%x.length]],O),s.vadd(k,k),s.vadd(O,O);let B=By;O.vsub(k,B);let z=Uy;B.unit(z);let q=f.get(),Y=f.get();n.vsub(k,Y);let oe=Y.dot(z);z.scale(oe,q),q.vadd(k,q);let he=f.get();if(q.vsub(n,he),oe>0&&oe*oe<B.lengthSquared()&&he.lengthSquared()<m*m){if(u)return!0;let W=this.createContactEquation(o,l,e,t,c,h);q.vsub(s,W.rj),q.vsub(n,W.ni),W.ni.normalize(),W.ni.scale(m,W.ri),W.rj.vadd(s,W.rj),W.rj.vsub(l.position,W.rj),W.ri.vadd(n,W.ri),W.ri.vsub(o.position,W.ri),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult);for(let le=0,J=U.length;le!==J;le++)f.release(U[le]);f.release(k),f.release(O),f.release(q),f.release(he),f.release(Y);return}f.release(k),f.release(O),f.release(q),f.release(he),f.release(Y)}for(let D=0,k=U.length;D!==k;D++)f.release(U[D])}}}planeConvex(e,t,n,s,r,a,o,l,c,h,u){let f=qy,p=jy;p.set(0,0,1),r.vmult(p,p);let d=0,v=Xy;for(let m=0;m!==t.vertices.length;m++)if(f.copy(t.vertices[m]),a.vmult(f,f),s.vadd(f,f),f.vsub(n,v),p.dot(v)<=0){if(u)return!0;let _=this.createContactEquation(o,l,e,t,c,h),y=Yy;p.scale(p.dot(v),y),f.vsub(y,y),y.vsub(n,_.ri),_.ni.copy(p),f.vsub(s,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(o.position,_.ri),_.rj.vadd(s,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),d++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&d&&this.createFrictionFromAverage(d)}boxConvex(e,t,n,s,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,s,r,a,o,l,e,t,u)}sphereHeightfield(e,t,n,s,r,a,o,l,c,h,u){let f=t.data,p=e.radius,d=t.elementSize,v=lx,m=ox;rt.pointToLocalFrame(s,a,n,m);let g=Math.floor((m.x-p)/d)-1,_=Math.ceil((m.x+p)/d)+1,y=Math.floor((m.y-p)/d)-1,S=Math.ceil((m.y+p)/d)+1;if(_<0||S<0||g>f.length||y>f[0].length)return;g<0&&(g=0),_<0&&(_=0),y<0&&(y=0),S<0&&(S=0),g>=f.length&&(g=f.length-1),_>=f.length&&(_=f.length-1),S>=f[0].length&&(S=f[0].length-1),y>=f[0].length&&(y=f[0].length-1);let x=[];t.getRectMinMax(g,y,_,S,x);let M=x[0],E=x[1];if(m.z-p>E||m.z+p<M)return;let C=this.result;for(let N=g;N<_;N++)for(let R=y;R<S;R++){let j=C.length,U=!1;if(t.getConvexTrianglePillar(N,R,!1),rt.pointToWorldFrame(s,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(U=this.sphereConvex(e,t.pillarConvex,n,v,r,a,o,l,e,t,u)),u&&U||(t.getConvexTrianglePillar(N,R,!0),rt.pointToWorldFrame(s,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(U=this.sphereConvex(e,t.pillarConvex,n,v,r,a,o,l,e,t,u)),u&&U))return!0;if(C.length-j>2)return}}boxHeightfield(e,t,n,s,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,s,r,a,o,l,e,t,u)}convexHeightfield(e,t,n,s,r,a,o,l,c,h,u){let f=t.data,p=t.elementSize,d=e.boundingSphereRadius,v=rx,m=ax,g=sx;rt.pointToLocalFrame(s,a,n,g);let _=Math.floor((g.x-d)/p)-1,y=Math.ceil((g.x+d)/p)+1,S=Math.floor((g.y-d)/p)-1,x=Math.ceil((g.y+d)/p)+1;if(y<0||x<0||_>f.length||S>f[0].length)return;_<0&&(_=0),y<0&&(y=0),S<0&&(S=0),x<0&&(x=0),_>=f.length&&(_=f.length-1),y>=f.length&&(y=f.length-1),x>=f[0].length&&(x=f[0].length-1),S>=f[0].length&&(S=f[0].length-1);let M=[];t.getRectMinMax(_,S,y,x,M);let E=M[0],C=M[1];if(!(g.z-d>C||g.z+d<E))for(let N=_;N<y;N++)for(let R=S;R<x;R++){let j=!1;if(t.getConvexTrianglePillar(N,R,!1),rt.pointToWorldFrame(s,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(j=this.convexConvex(e,t.pillarConvex,n,v,r,a,o,l,null,null,u,m,null)),u&&j||(t.getConvexTrianglePillar(N,R,!0),rt.pointToWorldFrame(s,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(j=this.convexConvex(e,t.pillarConvex,n,v,r,a,o,l,null,null,u,m,null)),u&&j))return!0}}sphereParticle(e,t,n,s,r,a,o,l,c,h,u){let f=ex;if(f.set(0,0,1),s.vsub(n,f),f.lengthSquared()<=e.radius*e.radius){if(u)return!0;let d=this.createContactEquation(l,o,t,e,c,h);f.normalize(),d.rj.copy(f),d.rj.scale(e.radius,d.rj),d.ni.copy(f),d.ni.negate(d.ni),d.ri.set(0,0,0),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}planeParticle(e,t,n,s,r,a,o,l,c,h,u){let f=Jy;f.set(0,0,1),o.quaternion.vmult(f,f);let p=Ky;if(s.vsub(o.position,p),f.dot(p)<=0){if(u)return!0;let v=this.createContactEquation(l,o,t,e,c,h);v.ni.copy(f),v.ni.negate(v.ni),v.ri.set(0,0,0);let m=Qy;f.scale(f.dot(s),m),s.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,s,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,s,r,a,o,l,e,t,u)}convexParticle(e,t,n,s,r,a,o,l,c,h,u){let f=-1,p=nx,d=ix,v=null,m=tx;if(m.copy(s),m.vsub(n,m),r.conjugate(bf),bf.vmult(m,m),e.pointIsInside(m)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,r),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(r);for(let g=0,_=e.faces.length;g!==_;g++){let y=[e.worldVertices[e.faces[g][0]]],S=e.worldFaceNormals[g];s.vsub(y[0],wf);let x=-S.dot(wf);if(v===null||Math.abs(x)<Math.abs(v)){if(u)return!0;v=x,f=g,p.copy(S)}}if(f!==-1){let g=this.createContactEquation(l,o,t,e,c,h);p.scale(v,d),d.vadd(s,d),d.vsub(n,d),g.rj.copy(d),p.negate(g.ni),g.ri.set(0,0,0);let _=g.ri,y=g.rj;_.vadd(s,_),_.vsub(l.position,_),y.vadd(n,y),y.vsub(o.position,y),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,s,r,a,o,l,c,h,u){return this.convexHeightfield(t,e,s,n,a,r,l,o,c,h,u)}particleCylinder(e,t,n,s,r,a,o,l,c,h,u){return this.convexParticle(t,e,s,n,a,r,l,o,c,h,u)}sphereTrimesh(e,t,n,s,r,a,o,l,c,h,u){let f=dy,p=py,d=fy,v=my,m=gy,g=vy,_=Sy,y=uy,S=cy,x=My;rt.pointToLocalFrame(s,a,n,m);let M=e.radius;_.lowerBound.set(m.x-M,m.y-M,m.z-M),_.upperBound.set(m.x+M,m.y+M,m.z+M),t.getTrianglesInAABB(_,x);let E=hy,C=e.radius*e.radius;for(let D=0;D<x.length;D++)for(let k=0;k<3;k++)if(t.getVertex(t.indices[x[D]*3+k],E),E.vsub(m,S),S.lengthSquared()<=C){if(y.copy(E),rt.pointToWorldFrame(s,a,y,E),E.vsub(n,S),u)return!0;let O=this.createContactEquation(o,l,e,t,c,h);O.ni.copy(S),O.ni.normalize(),O.ri.copy(O.ni),O.ri.scale(e.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(o.position,O.ri),O.rj.copy(E),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}for(let D=0;D<x.length;D++)for(let k=0;k<3;k++){t.getVertex(t.indices[x[D]*3+k],f),t.getVertex(t.indices[x[D]*3+(k+1)%3],p),p.vsub(f,d),m.vsub(p,g);let O=g.dot(d);m.vsub(f,g);let B=g.dot(d);if(B>0&&O<0&&(m.vsub(f,g),v.copy(d),v.normalize(),B=g.dot(v),v.scale(B,g),g.vadd(f,g),g.distanceTo(m)<e.radius)){if(u)return!0;let q=this.createContactEquation(o,l,e,t,c,h);g.vsub(m,q.ni),q.ni.normalize(),q.ni.scale(e.radius,q.ri),q.ri.vadd(n,q.ri),q.ri.vsub(o.position,q.ri),rt.pointToWorldFrame(s,a,g,g),g.vsub(l.position,q.rj),rt.vectorToWorldFrame(a,q.ni,q.ni),rt.vectorToWorldFrame(a,q.ri,q.ri),this.result.push(q),this.createFrictionEquationsFromContact(q,this.frictionResult)}}let N=_y,R=yy,j=xy,U=ly;for(let D=0,k=x.length;D!==k;D++){t.getTriangleVertices(x[D],N,R,j),t.getNormal(x[D],U),m.vsub(N,g);let O=g.dot(U);if(U.scale(O,g),m.vsub(g,g),O=g.distanceTo(m),Xt.pointInTriangle(g,N,R,j)&&O<e.radius){if(u)return!0;let B=this.createContactEquation(o,l,e,t,c,h);g.vsub(m,B.ni),B.ni.normalize(),B.ni.scale(e.radius,B.ri),B.ri.vadd(n,B.ri),B.ri.vsub(o.position,B.ri),rt.pointToWorldFrame(s,a,g,g),g.vsub(l.position,B.rj),rt.vectorToWorldFrame(a,B.ni,B.ni),rt.vectorToWorldFrame(a,B.ri,B.ri),this.result.push(B),this.createFrictionEquationsFromContact(B,this.frictionResult)}}x.length=0}planeTrimesh(e,t,n,s,r,a,o,l,c,h,u){let f=new w,p=ry;p.set(0,0,1),r.vmult(p,p);for(let d=0;d<t.vertices.length/3;d++){t.getVertex(d,f);let v=new w;v.copy(f),rt.pointToWorldFrame(s,a,v,f);let m=ay;if(f.vsub(n,m),p.dot(m)<=0){if(u)return!0;let _=this.createContactEquation(o,l,e,t,c,h);_.ni.copy(p);let y=oy;p.scale(m.dot(p),y),f.vsub(y,y),_.ri.copy(y),_.ri.vsub(o.position,_.ri),_.rj.copy(f),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},ps=new w,Os=new w,zs=new w,ty=new w,ny=new w,iy=new en,sy=new en,ry=new w,ay=new w,oy=new w,ly=new w,cy=new w;new w;var hy=new w,uy=new w,dy=new w,py=new w,fy=new w,my=new w,gy=new w,vy=new w,_y=new w,yy=new w,xy=new w,Sy=new tn,My=[],xo=new w,Mf=new w,by=new w,wy=new w,Ty=new w;function Ey(i,e,t){let n=null,s=i.length;for(let r=0;r!==s;r++){let a=i[r],o=by;i[(r+1)%s].vsub(a,o);let l=wy;o.cross(e,l);let c=Ty;t.vsub(a,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var So=new w,Ay=new w,Cy=new w,Ry=new w,Py=[new w,new w,new w,new w,new w,new w],Iy=new w,Ly=new w,Ny=new w,Dy=new w,Fy=new w,By=new w,Uy=new w,Oy=new w,zy=new w,ky=new w,Vy=new w,Gy=new w,Hy=new w,Wy=new w;new w;new w;var qy=new w,jy=new w,Xy=new w,Yy=new w,$y=new w,Zy=new w,Jy=new w,Ky=new w,Qy=new w,ex=new w,bf=new en,tx=new w;new w;var nx=new w,wf=new w,ix=new w,sx=new w,rx=new w,ax=[0],ox=new w,lx=new w,No=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let a=s.length-1;a>=r;a--)s[a+1]=s[a];s[r]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,s=this.previous,r=n.length,a=s.length,o=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>s[o];)o++;c=h===s[o],c||Tf(e,h)}o=0;for(let l=0;l<a;l++){let c=!1,h=s[l];for(;h>n[o];)o++;c=n[o]===h,c||Tf(t,h)}}};function Tf(i,e){i.push((e&4294901760)>>16,e&65535)}var xh=(i,e)=>i<e?`${i}-${e}`:`${e}-${i}`,Ch=class{constructor(){this.data={keys:[]}}get(e,t){let n=xh(e,t);return this.data[n]}set(e,t,n){let s=xh(e,t);this.get(e,t)||this.data.keys.push(s),this.data[s]=n}delete(e,t){let n=xh(e,t),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},Do=class extends bo{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new w,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new w,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new Mh,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new wh,this.constraints=[],this.narrowphase=new Ah(this),this.collisionMatrix=new Mo,this.collisionMatrixPrevious=new Mo,this.bodyOverlapKeeper=new No,this.shapeOverlapKeeper=new No,this.contactmaterials=[],this.contactMaterialTable=new Ch,this.defaultMaterial=new gs("default"),this.defaultContactMaterial=new ms(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof _i?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,s){return n===void 0&&(n={}),n.mode=Xt.ALL,n.from=e,n.to=t,n.callback=s,Sh.intersectWorld(this,n)}raycastAny(e,t,n,s){return n===void 0&&(n={}),n.mode=Xt.ANY,n.from=e,n.to=t,n.result=s,Sh.intersectWorld(this,n)}raycastClosest(e,t,n,s){return n===void 0&&(n={}),n.mode=Xt.CLOSEST,n.from=e,n.to=t,n.result=s,Sh.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof He&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,s=n.indexOf(e);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let s=t[n].shapes;for(let r=0;r<s.length;r++){let a=s[r];if(a.id===e)return a}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Ft.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let s=n-this.lastCallTime;this.step(e,s,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let s=Ft.now(),r=0;for(;this.accumulator>=e&&r<n&&(this.internalStep(e),this.accumulator-=e,r++,!(Ft.now()-s>e*1e3)););this.accumulator=this.accumulator%e;let a=this.accumulator/e;for(let o=0;o!==this.bodies.length;o++){let l=this.bodies[o];l.previousPosition.lerp(l.position,a,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,a,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=px,s=fx,r=this.bodies.length,a=this.bodies,o=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=He.DYNAMIC,f=-1/0,p=this.constraints,d=dx;l.length();let v=l.x,m=l.y,g=l.z,_=0;for(c&&(f=Ft.now()),_=0;_!==r;_++){let D=a[_];if(D.type===u){let k=D.force,O=D.mass;k.x+=O*v,k.y+=O*m,k.z+=O*g}}for(let D=0,k=this.subsystems.length;D!==k;D++)this.subsystems[D].update();c&&(f=Ft.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(h.broadphase=Ft.now()-f);let y=p.length;for(_=0;_!==y;_++){let D=p[_];if(!D.collideConnected)for(let k=n.length-1;k>=0;k-=1)(D.bodyA===n[k]&&D.bodyB===s[k]||D.bodyB===n[k]&&D.bodyA===s[k])&&(n.splice(k,1),s.splice(k,1))}this.collisionMatrixTick(),c&&(f=Ft.now());let S=ux,x=t.length;for(_=0;_!==x;_++)S.push(t[_]);t.length=0;let M=this.frictionEquations.length;for(_=0;_!==M;_++)d.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,t,S,this.frictionEquations,d),c&&(h.narrowphase=Ft.now()-f),c&&(f=Ft.now()),_=0;_<this.frictionEquations.length;_++)o.addEquation(this.frictionEquations[_]);let E=t.length;for(let D=0;D!==E;D++){let k=t[D],O=k.bi,B=k.bj,z=k.si,q=k.sj,Y;if(O.material&&B.material?Y=this.getContactMaterial(O.material,B.material)||this.defaultContactMaterial:Y=this.defaultContactMaterial,Y.friction,O.material&&B.material&&(O.material.friction>=0&&B.material.friction>=0&&O.material.friction*B.material.friction,O.material.restitution>=0&&B.material.restitution>=0&&(k.restitution=O.material.restitution*B.material.restitution)),o.addEquation(k),O.allowSleep&&O.type===He.DYNAMIC&&O.sleepState===He.SLEEPING&&B.sleepState===He.AWAKE&&B.type!==He.STATIC){let oe=B.velocity.lengthSquared()+B.angularVelocity.lengthSquared(),he=B.sleepSpeedLimit**2;oe>=he*2&&(O.wakeUpAfterNarrowphase=!0)}if(B.allowSleep&&B.type===He.DYNAMIC&&B.sleepState===He.SLEEPING&&O.sleepState===He.AWAKE&&O.type!==He.STATIC){let oe=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),he=O.sleepSpeedLimit**2;oe>=he*2&&(B.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(O,B,!0),this.collisionMatrixPrevious.get(O,B)||(Yr.body=B,Yr.contact=k,O.dispatchEvent(Yr),Yr.body=O,B.dispatchEvent(Yr)),this.bodyOverlapKeeper.set(O.id,B.id),this.shapeOverlapKeeper.set(z.id,q.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Ft.now()-f,f=Ft.now()),_=0;_!==r;_++){let D=a[_];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(y=p.length,_=0;_!==y;_++){let D=p[_];D.update();for(let k=0,O=D.equations.length;k!==O;k++){let B=D.equations[k];o.addEquation(B)}}o.solve(e,this),c&&(h.solve=Ft.now()-f),o.removeAllEquations();let C=Math.pow;for(_=0;_!==r;_++){let D=a[_];if(D.type&u){let k=C(1-D.linearDamping,e),O=D.velocity;O.scale(k,O);let B=D.angularVelocity;if(B){let z=C(1-D.angularDamping,e);B.scale(z,B)}}}this.dispatchEvent(hx),c&&(f=Ft.now());let R=this.stepnumber%(this.quatNormalizeSkip+1)===0,j=this.quatNormalizeFast;for(_=0;_!==r;_++)a[_].integrate(e,R,j);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Ft.now()-f),this.stepnumber+=1,this.dispatchEvent(cx);let U=!0;if(this.allowSleep)for(U=!1,_=0;_!==r;_++){let D=a[_];D.sleepTick(this.time),D.sleepState!==He.SLEEPING&&(U=!0)}this.hasActiveBodies=U}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(fi,mi),e){for(let r=0,a=fi.length;r<a;r+=2)$r.bodyA=this.getBodyById(fi[r]),$r.bodyB=this.getBodyById(fi[r+1]),this.dispatchEvent($r);$r.bodyA=$r.bodyB=null}if(t){for(let r=0,a=mi.length;r<a;r+=2)Zr.bodyA=this.getBodyById(mi[r]),Zr.bodyB=this.getBodyById(mi[r+1]),this.dispatchEvent(Zr);Zr.bodyA=Zr.bodyB=null}fi.length=mi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(fi,mi),n){for(let r=0,a=fi.length;r<a;r+=2){let o=this.getShapeById(fi[r]),l=this.getShapeById(fi[r+1]);gi.shapeA=o,gi.shapeB=l,o&&(gi.bodyA=o.body),l&&(gi.bodyB=l.body),this.dispatchEvent(gi)}gi.bodyA=gi.bodyB=gi.shapeA=gi.shapeB=null}if(s){for(let r=0,a=mi.length;r<a;r+=2){let o=this.getShapeById(mi[r]),l=this.getShapeById(mi[r+1]);vi.shapeA=o,vi.shapeB=l,o&&(vi.bodyA=o.body),l&&(vi.bodyB=l.body),this.dispatchEvent(vi)}vi.bodyA=vi.bodyB=vi.shapeA=vi.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let s=e[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new tn;var Sh=new Xt,Ft=globalThis.performance||{};if(!Ft.now){let i=Date.now();Ft.timing&&Ft.timing.navigationStart&&(i=Ft.timing.navigationStart),Ft.now=()=>Date.now()-i}new w;var cx={type:"postStep"},hx={type:"preStep"},Yr={type:He.COLLIDE_EVENT_NAME,body:null,contact:null},ux=[],dx=[],px=[],fx=[],fi=[],mi=[],$r={type:"beginContact",bodyA:null,bodyB:null},Zr={type:"endContact",bodyA:null,bodyB:null},gi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},vi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var yi=Ue.CASE,wt=new Do({gravity:new w(0,Ue.PHYS.gravity,0)});wt.broadphase=new Eo(wt);wt.allowSleep=!0;var gx=.001,Lh=new WeakMap;function vx(i){if(!Lh.has(i)){let e=null;if(i.halfExtents)e=[i.halfExtents.x,i.halfExtents.y,i.halfExtents.z];else if(i.vertices){let t=0,n=0,s=0;for(let r of i.vertices)t=Math.max(t,Math.abs(r.x)),n=Math.max(n,Math.abs(r.y)),s=Math.max(s,Math.abs(r.z));e=[t,n,s]}else i.radius!=null&&(e=[i.radius,i.radius,i.radius]);Lh.set(i,e)}return Lh.get(i)}function Nf(i,e){if(i.shapes.length!==1)return!1;let t=vx(i.shapes[0]);if(!t)return!1;let n=e.position.x-i.position.x,s=e.position.y-i.position.y,r=e.position.z-i.position.z,a=i.quaternion,o=-a.x,l=-a.y,c=-a.z,h=2*(l*r-c*s),u=2*(c*n-o*r),f=2*(o*s-l*n),p=Math.max(0,Math.abs(n+a.w*h+(l*f-c*u))-t[0]),d=Math.max(0,Math.abs(s+a.w*u+(c*h-o*f))-t[1]),v=Math.max(0,Math.abs(r+a.w*f+(o*u-l*h))-t[2]),m=e.boundingRadius+gx;return p*p+d*d+v*v>m*m}var _x=wt.broadphase.needBroadphaseCollision;wt.broadphase.needBroadphaseCollision=function(i,e){return _x.call(this,i,e)&&!Nf(i,e)&&!Nf(e,i)};wt.solver.iterations=Ue.PHYS.solverIterations;wt.defaultContactMaterial.friction=Ue.PHYS.friction;wt.defaultContactMaterial.restitution=Ue.PHYS.restitution;var Uo=new gs("item"),Uf=new gs("case");wt.addContactMaterial(new ms(Uo,Uo,{friction:.5,restitution:.02}));wt.addContactMaterial(new ms(Uo,Uf,{friction:.6,restitution:0}));if(He.SLEEPING!==2)throw new Error("cannon-es Body.SLEEPING \u4E0D\u662F 2\uFF1Arender.js \u7684 BODY_SLEEPING \u8981\u8DDF\u7740\u6539");function Qr(i,e,t,n,s,r){let a=new He({mass:0,material:Uf,shape:new Vs(new w(i,e,t))});return a.position.set(n,s,r),wt.addBody(a),a.updateAABB(),a}function yx(){let{w:i,d:e,wall:t}=yi,n=.08;Qr(i/2+t,n,e/2+t,0,-n,0);let s=3;Qr(t/2,s/2,e/2+t,-(i/2+t/2),s/2-.01,0),Qr(t/2,s/2,e/2+t,i/2+t/2,s/2-.01,0),Qr(i/2+t,s/2,t/2,0,s/2-.01,-(e/2+t/2)),Qr(i/2+t,s/2,t/2,0,s/2-.01,e/2+t/2)}yx();function Of(i){let e=bt[i],t,n,s;if(e.shape==="box"){let[a,o,l]=e.size;t=new Vs(new w(a/2,o/2,l/2)),n={x:a/2,y:o/2,z:l/2},s=a*o*l}else if(e.shape==="sphere"){let a=e.size[0];t=new Kr(a),n={x:a,y:a,z:a},s=4/3*Math.PI*a**3}else{let[a,o]=e.size;t=new Lo(a,a,o,10),n={x:a,y:o/2,z:a},s=Math.PI*a*a*o}return{body:new He({mass:s,material:Uo,shape:t,linearDamping:Ue.ITEM.linearDamping,angularDamping:Ue.ITEM.angularDamping,allowSleep:!0,sleepSpeedLimit:Ue.ITEM.sleepSpeedLimit,sleepTimeLimit:Ue.ITEM.sleepTimeLimit}),half:n}}var Fh=0;function zf(){wt.broadphase.dirty=!0,wt.step(Ue.PHYS.step)}function kf(){zf(),Fh++}function Bh(){zf()}function Vf(){return Fh}function Gf(){Fh=0}function Hf(){wt.time=0,wt.stepnumber=0}function Wf(i){wt.addBody(i)}function na(i){wt.removeBody(i)}function qf(){return wt.bodies.length}function Oo(i){return i.sleepState===He.SLEEPING}var xx=new Xt,Nh=new tn,Dh=[],Gs=.01;function jf(i,e,t,n){let s=xx;s.mode=t.mode,s.result=n||t.result||new _i,s.skipBackfaces=!!t.skipBackfaces,s.collisionFilterMask=-1,s.collisionFilterGroup=-1,s.checkCollisionResponse=!0,s.from.copy(i),s.to.copy(e),s.callback=t.callback||(()=>{}),s.hasHit=!1,s.result.reset(),s.updateDirection(),s.getAABB(Nh);let r=Nh.lowerBound,a=Nh.upperBound;Dh.length=0;for(let o of wt.bodies){o.aabbNeedsUpdate&&o.updateAABB();let l=o.aabb;l.lowerBound.x<=a.x+Gs&&l.upperBound.x>=r.x-Gs&&l.lowerBound.y<=a.y+Gs&&l.upperBound.y>=r.y-Gs&&l.lowerBound.z<=a.z+Gs&&l.upperBound.z>=r.z-Gs&&Dh.push(o)}return s.intersectBodies(Dh),s.hasHit}var Fo=new w,Df=new w,ea=new _i,Sx=4,ta=[[0,0],[-.35,0],[.35,0],[0,-.35],[0,.35]];function Uh(i){let e=ta.map(()=>null);if(i.state!=="inCase")return e;let t=i.body;t.updateAABB();let n=t.aabb.lowerBound,s=t.aabb.upperBound,r=(n.x+s.x)/2,a=(n.z+s.z)/2,o=(s.x-n.x)/2,l=(s.z-n.z)/2;return ta.forEach(([c,h],u)=>{Fo.set(r+c*o,Sx,a+h*l),Df.set(Fo.x,t.position.y,Fo.z),jf(Fo,Df,{mode:Xt.CLOSEST,skipBackfaces:!1},ea),e[u]=ea.hasHit&&ea.body!==t?{item:ea.body.userData,y:ea.hitPointWorld.y}:null}),e}var Ff=new w,Bf=new w,Bo=.02;function Mx(i){let e=[];for(let t of i.shapes)if(t.halfExtents){let n=t.halfExtents;for(let s of[-1,1])for(let r of[-1,1])for(let a of[-1,1])e.push([s*n.x,r*n.y,a*n.z])}else if(t.radius)e.push([0,-t.radius,0]);else if(t.height)for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]])e.push([n*t.radiusBottom,-t.height/2,s*t.radiusBottom]);return e.map(([t,n,s])=>i.pointToWorldFrame(new w(t,n,s))).map(t=>[t.x,t.y,t.z]).sort((t,n)=>t[1]-n[1]).slice(0,4)}function Xf(i){i.updateAABB();let e=i.aabb.lowerBound,t=i.aabb.upperBound,n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=(t.x-e.x)/2,a=(t.z-e.z)/2,o=1/0,l=ta.map(([h,u])=>[n+h*r,e.y-.001,s+u*a]);for(let h of Mx(i))l.push([h[0],h[1]-.001,h[2]]);for(let[h,u,f]of l){let p=wt.bodies.some(v=>{if(v===i||v.collisionFilterGroup===0)return!1;v.aabbNeedsUpdate&&v.updateAABB();let m=v.aabb;return m.lowerBound.x<=h&&m.upperBound.x>=h&&m.lowerBound.y<=u&&m.upperBound.y>=u&&m.lowerBound.z<=f&&m.upperBound.z>=f}),d;if(p)d=0;else{let v=-1/0;Ff.set(h,u,f),Bf.set(h,-.5,f),jf(Ff,Bf,{mode:Xt.ALL,skipBackfaces:!1,callback:m=>{m.body!==i&&m.hitPointWorld.y>v&&(v=m.hitPointWorld.y)}}),d=v===-1/0?0:e.y-v}d<o&&(o=d)}let c=e.x<=-yi.w/2+Bo||t.x>=yi.w/2-Bo||e.z<=-yi.d/2+Bo||t.z>=yi.d/2-Bo;return{gap:+o.toFixed(3),wall:c}}var Zn=new He({mass:0,type:He.STATIC,shape:new Kr(.05),collisionFilterGroup:0,collisionFilterMask:0});wt.addBody(Zn);var Nt={active:!1,item:null,constraint:null,planeY:0};function Yf(i,e){let t=i.body;t.wakeUp(),t.allowSleep=!1;let n=t.pointToLocalFrame(new w(e.x,e.y,e.z));return Zn.position.set(e.x,e.y,e.z),Nt.constraint=new Po(t,n,Zn,new w(0,0,0),t.mass*Ue.DRAG_FORCE),wt.addConstraint(Nt.constraint),Nt.planeY=bn(e.y+Ue.DRAG_LIFT,.45,Ue.DRAG_MAX_Y),Nt.active=!0,Nt.item=i,Nt.planeY}function Oh(i,e){if(!Nt.active)return null;let t=Nt.item,n=Math.min(t.half.x,t.half.z)*.6;return Zn.position.set(bn(i,-yi.w/2+n,yi.w/2-n),Nt.planeY,bn(e,-yi.d/2+n,yi.d/2-n)),[Zn.position.x,Zn.position.y,Zn.position.z].map(s=>+s.toFixed(3))}function $f(){if(!Nt.active)return!1;wt.removeConstraint(Nt.constraint);let i=Nt.item.body;return i.allowSleep=!0,i.velocity.scale(.3,i.velocity),Nt.active=!1,Nt.item=null,Nt.constraint=null,!0}function Zf(){return Nt.active}function Hs(){return Nt.item}function Jf(){return Nt.active?{itemId:Nt.item.id,planeY:+Nt.planeY.toFixed(3),target:[Zn.position.x,Zn.position.y,Zn.position.z].map(i=>+i.toFixed(3))}:null}var Dm=0,gu=1,Fm=2;var Ga=1,Bm=2,Mr=3,br=0,Zt=1,ri=2,ws=0,Ha=1,vu=2,_u=3,yu=4,Um=5;var wr=100,Om=101,zm=102,km=103,Vm=104,Gm=200,Hm=201,Wm=202,qm=203,jm=204,Xm=205,Ym=206,$m=207,Zm=208,Jm=209,Km=210,Qm=211,eg=212,tg=213,ng=214,xu=0,Su=1,Mu=2,Ql=3,bu=4,wu=5,Tu=6,Eu=7,ig=0,sg=1,rg=2,ai=0,Au=1,Cu=2,Ru=3,Pu=4,Iu=5,Lu=6,Nu=7;var Wa=301,Tr=302,ec=303,tc=304,ag=1e3,nc=1001,og=1002,is=1003,lg=1004;var qa=1005;var Rn=1006,ic=1007;var ss=1008;var kn=1009,cg=1010,hg=1011,ja=1012,Du=1013,rs=1014,Ci=1015,oi=1016,Fu=1017,Bu=1018,Ts=1020,ug=35902,dg=35899,pg=1021,fg=1022,Ri=1023,Er=1026,as=1027,mg=1028,Uu=1029,Es=1030,Ou=1031;var zu=1033,sc=33776,rc=33777,ac=33778,oc=33779,ku=35840,Vu=35841,Gu=35842,Hu=35843,Wu=36196,qu=37492,ju=37496,Xu=37488,Yu=37489,lc=37490,$u=37491,Zu=37808,Ju=37809,Ku=37810,Qu=37811,ed=37812,td=37813,nd=37814,id=37815,sd=37816,rd=37817,ad=37818,od=37819,ld=37820,cd=37821,hd=36492,ud=36494,dd=36495,pd=36283,fd=36284,cc=36285,md=36286;var gd=0,gg=1,As="",Cs="srgb",hc="srgb-linear",vd="linear",ht="srgb";var vg=512,_g=513,yg=514,_d=515,xg=516,Sg=517,yd=518,xd=519;var Xa=35048;var Sd="300 es",Md=2e3;function wx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Tx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function va(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Mg(){let i=va("canvas");return i.style.display="block",i}var Kf={},lr=null;function _a(...i){let e="THREE."+i.shift();lr?lr("log",e,...i):console.log(e,...i)}function bg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Le(...i){let e="THREE."+(i=bg(i)).shift();if(lr)lr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function De(...i){let e="THREE."+(i=bg(i)).shift();if(lr)lr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function pa(...i){let e=i.join(" ");e in Kf||(Kf[e]=!0,Le(...i))}function wg(i,e,t){return new Promise(function(n,s){setTimeout(function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var Tg={[xu]:0,[Mu]:6,[bu]:4,[Ql]:5,[Su]:1,[Tu]:2,[Eu]:7,[wu]:3},ti=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},Yt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qf=1234567,ar=Math.PI/180,cr=180/Math.PI;function Pi(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(Yt[255&i]+Yt[i>>8&255]+Yt[i>>16&255]+Yt[i>>24&255]+"-"+Yt[255&e]+Yt[e>>8&255]+"-"+Yt[e>>16&15|64]+Yt[e>>24&255]+"-"+Yt[63&t|128]+Yt[t>>8&255]+"-"+Yt[t>>16&255]+Yt[t>>24&255]+Yt[255&n]+Yt[n>>8&255]+Yt[n>>16&255]+Yt[n>>24&255]).toLowerCase()}function Ye(i,e,t){return Math.max(e,Math.min(t,i))}function bd(i,e){return(i%e+e)%e}function Ex(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ax(i,e,t){return i!==e?(t-i)/(e-i):0}function fa(i,e,t){return(1-t)*i+t*e}function Cx(i,e,t,n){return fa(i,e,1-Math.exp(-t*n))}function Rx(i,e=1){return e-Math.abs(bd(i,2*e)-e)}function Px(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function Ix(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function Lx(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nx(i,e){return i+Math.random()*(e-i)}function Dx(i){return i*(.5-Math.random())}function Fx(i){i!==void 0&&(Qf=i);let e=Qf+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Bx(i){return i*ar}function Ux(i){return i*cr}function Ox(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function zx(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function wd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kx(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),f=a((e-n)/2),p=r((n-e)/2),d=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*f,o*c);break;case"YZY":i.set(l*f,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*f,o*h,o*c);break;case"XZX":i.set(o*h,l*d,l*p,o*c);break;case"YXY":i.set(l*p,o*h,l*d,o*c);break;case"ZYZ":i.set(l*d,l*p,o*h,o*c);break;default:Le("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Td(i,e){if(e.constructor===Float32Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Ed(i,e){if(e.constructor===Float32Array)return i;let t=uc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ar={DEG2RAD:ar,RAD2DEG:cr,generateUUID:Pi,clamp:Ye,euclideanModulo:bd,mapLinear:Ex,inverseLerp:Ax,lerp:fa,damp:Cx,pingpong:Rx,smoothstep:Px,smootherstep:Ix,randInt:Lx,randFloat:Nx,randFloatSpread:Dx,seededRandom:Fx,degToRad:Bx,radToDeg:Ux,isPowerOfTwo:Ox,ceilPowerOfTwo:zx,floorPowerOfTwo:wd,setQuaternionFromProperEuler:kx,normalize:Ed,denormalize:Td},Id=class Id{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Id.prototype.isVector2=!0;var ce=Id,Pt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],d=r[a+2],v=r[a+3];if(u!==v||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,l=l*g+f*(o=Math.sin(o*_)/y),c=c*g+p*o,h=h*g+d*o,u=u*g+v*o}else{l=l*g+f*o,c=c*g+p*o,h=h*g+d*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],d=r[a+3];return e[t]=o*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-o*p,e[t+2]=c*d+h*p+o*f-l*u,e[t+3]=h*d-o*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Le("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Ld=class Ld{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(em.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(em.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return zh.copy(this).projectOnVector(e),this.sub(zh)}reflect(e){return this.sub(zh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Ye(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Ld.prototype.isVector3=!0;var P=Ld,zh=new P,em=new Pt,Nd=class Nd{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],S=s[7],x=s[2],M=s[5],E=s[8];return r[0]=a*v+o*_+l*x,r[3]=a*m+o*y+l*M,r[6]=a*g+o*S+l*E,r[1]=c*v+h*_+u*x,r[4]=c*m+h*y+u*M,r[7]=c*g+h*S+u*E,r[2]=f*v+p*_+d*x,r[5]=f*m+p*y+d*M,r[8]=f*g+p*S+d*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,d=t*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return pa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(e,t)),this}rotate(e){return pa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-e)),this}translate(e,t){return pa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Nd.prototype.isMatrix3=!0;var Oe=Nd,kh=new Oe,tm=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nm=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vx(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer==="srgb"&&(s.r=Ti(s.r),s.g=Ti(s.g),s.b=Ti(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer==="srgb"&&(s.r=or(s.r),s.g=or(s.g),s.b=or(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?"linear":this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[hc]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:tm,fromXYZ:nm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Cs]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:tm,fromXYZ:nm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var et=Vx();function Ti(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function or(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Ws,fl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=va("canvas")),Ws.width=e.width,Ws.height=e.height;let s=Ws.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=va("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=255*Ti(r[a]/255);return n.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ti(t[n]/255)):t[n]=Ti(t[n]);return{data:t,width:e.width,height:e.height}}return Le("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gx=0,hr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gx++}),this.uuid=Pi(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Vh(s[a].image)):r.push(Vh(s[a]))}else r=Vh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?fl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Le("Texture: Unable to serialize Texture."),{})}var Hx=0,Gh=new P,rn=class i extends ti{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Pi(),this.name="",this.source=new hr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ce(0,0),this.repeat=new ce(1,1),this.center=new ce(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Gh).x}get height(){return this.source.getSize(Gh).y}get depth(){return this.source.getSize(Gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Le(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n:Le(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};rn.DEFAULT_IMAGE=null,rn.DEFAULT_MAPPING=300,rn.DEFAULT_ANISOTROPY=1;var Dd=class Dd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,S=(p+1)/2,x=(g+1)/2,M=(h+f)/4,E=(u+v)/4,C=(d+m)/4;return y>S&&y>x?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=E/n):S>x?S<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(S),n=M/s,r=C/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=E/r,s=C/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ye(this.x,e.x,t.x),this.y=Ye(this.y,e.y,t.y),this.z=Ye(this.z,e.z,t.z),this.w=Ye(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ye(this.x,e,t),this.y=Ye(this.y,e,t),this.z=Ye(this.z,e,t),this.w=Ye(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ye(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Dd.prototype.isVector4=!0;var ct=Dd,ml=class extends ti{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ct(0,0,e,t),this.scissorTest=!1,this.viewport=new ct(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new rn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new hr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mn=class extends ml{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ya=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var gl=class extends rn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Kl=class Kl{constructor(e,t,n,s,r,a,o,l,c,h,u,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,f,p,d,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,f,p,d,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Kl().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/qs.setFromMatrixColumn(e,0).length(),r=1/qs.setFromMatrixColumn(e,1).length(),a=1/qs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-o*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=a*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*o,t[4]=d*o-p,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=p*o-d,t[6]=v+f*o,t[10]=a*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*o,t[4]=-a*u,t[8]=d+p*o,t[1]=p+d*o,t[5]=a*h,t[9]=v-f*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let f=a*h,p=a*u,d=o*h,v=o*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=a*l,p=a*c,d=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=a*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=o*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wx,e,qx)}lookAt(e,t,n){let s=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),qi.crossVectors(n,un),qi.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),qi.crossVectors(n,un)),qi.normalize(),zo.crossVectors(un,qi),s[0]=qi.x,s[4]=zo.x,s[8]=un.x,s[1]=qi.y,s[5]=zo.y,s[9]=un.y,s[2]=qi.z,s[6]=zo.z,s[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],S=n[11],x=n[15],M=s[0],E=s[4],C=s[8],N=s[12],R=s[1],j=s[5],U=s[9],D=s[13],k=s[2],O=s[6],B=s[10],z=s[14],q=s[3],Y=s[7],oe=s[11],he=s[15];return r[0]=a*M+o*R+l*k+c*q,r[4]=a*E+o*j+l*O+c*Y,r[8]=a*C+o*U+l*B+c*oe,r[12]=a*N+o*D+l*z+c*he,r[1]=h*M+u*R+f*k+p*q,r[5]=h*E+u*j+f*O+p*Y,r[9]=h*C+u*U+f*B+p*oe,r[13]=h*N+u*D+f*z+p*he,r[2]=d*M+v*R+m*k+g*q,r[6]=d*E+v*j+m*O+g*Y,r[10]=d*C+v*U+m*B+g*oe,r[14]=d*N+v*D+m*z+g*he,r[3]=_*M+y*R+S*k+x*q,r[7]=_*E+y*j+S*O+x*Y,r[11]=_*C+y*U+S*B+x*oe,r[15]=_*N+y*D+S*z+x*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],m=e[11],g=e[15],_=l*p-c*f,y=o*p-c*u,S=o*f-l*u,x=a*p-c*h,M=a*f-l*h,E=a*u-o*h;return t*(v*_-m*y+g*S)-n*(d*_-m*x+g*M)+s*(d*y-v*x+g*E)-r*(d*S-v*M+m*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],m=e[14],g=e[15],_=t*o-n*a,y=t*l-s*a,S=t*c-r*a,x=n*l-s*o,M=n*c-r*o,E=s*c-r*l,C=h*v-u*d,N=h*m-f*d,R=h*g-p*d,j=u*m-f*v,U=u*g-p*v,D=f*g-p*m,k=_*D-y*U+S*j+x*R-M*N+E*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/k;return e[0]=(o*D-l*U+c*j)*O,e[1]=(s*U-n*D-r*j)*O,e[2]=(v*E-m*M+g*x)*O,e[3]=(f*M-u*E-p*x)*O,e[4]=(l*R-a*D-c*N)*O,e[5]=(t*D-s*R+r*N)*O,e[6]=(m*S-d*E-g*y)*O,e[7]=(h*E-f*S+p*y)*O,e[8]=(a*U-o*R+c*C)*O,e[9]=(n*R-t*U-r*C)*O,e[10]=(d*M-v*S+g*_)*O,e[11]=(u*S-h*M-p*_)*O,e[12]=(o*N-a*j-l*C)*O,e[13]=(t*j-n*N+s*C)*O,e[14]=(v*y-d*x-m*_)*O,e[15]=(h*x-u*y+f*_)*O,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,d=r*u,v=a*h,m=a*u,g=o*u,_=l*c,y=l*h,S=l*u,x=n.x,M=n.y,E=n.z;return s[0]=(1-(v+g))*x,s[1]=(p+S)*x,s[2]=(d-y)*x,s[3]=0,s[4]=(p-S)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(d+y)*E,s[9]=(m-_)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=qs.set(s[0],s[1],s[2]).length(),o=qs.set(s[4],s[5],s[6]).length(),l=qs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Bn.copy(this);let c=1/a,h=1/o,u=1/l;return Bn.elements[0]*=c,Bn.elements[1]*=c,Bn.elements[2]*=c,Bn.elements[4]*=h,Bn.elements[5]*=h,Bn.elements[6]*=h,Bn.elements[8]*=u,Bn.elements[9]*=u,Bn.elements[10]*=u,t.setFromRotationMatrix(Bn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),d,v;if(l)d=r/(a-r),v=a*r/(a-r);else if(o===2e3)d=-(a+r)/(a-r),v=-2*a*r/(a-r);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);d=-a/(a-r),v=-a*r/(a-r)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),d,v;if(l)d=1/(a-r),v=a/(a-r);else if(o===2e3)d=-2/(a-r),v=-(a+r)/(a-r);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);d=-1/(a-r),v=-r/(a-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Kl.prototype.isMatrix4=!0;var ke=Kl,qs=new P,Bn=new ke,Wx=new P(0,0,0),qx=new P(1,1,1),qi=new P,zo=new P,un=new P,im=new ke,sm=new Pt,En=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Le("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return im.makeRotationFromQuaternion(e),this.setFromRotationMatrix(im,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return sm.setFromEuler(this),this.setFromQuaternion(sm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},jx=0,rm=new P,js=new Pt,xi=new ke,ko=new P,ia=new P,Xx=new P,Yx=new Pt,am=new P(1,0,0),om=new P(0,1,0),lm=new P(0,0,1),cm={type:"added"},$x={type:"removed"},Xs={type:"childadded",child:null},Hh={type:"childremoved",child:null},fn=class i extends ti{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jx++}),this.uuid=Pi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new En,n=new Pt,s=new P(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Oe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.multiply(js),this}rotateOnWorldAxis(e,t){return js.setFromAxisAngle(e,t),this.quaternion.premultiply(js),this}rotateX(e){return this.rotateOnAxis(am,e)}rotateY(e){return this.rotateOnAxis(om,e)}rotateZ(e){return this.rotateOnAxis(lm,e)}translateOnAxis(e,t){return rm.copy(e).applyQuaternion(this.quaternion),this.position.add(rm.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(am,e)}translateY(e){return this.translateOnAxis(om,e)}translateZ(e){return this.translateOnAxis(lm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ko.copy(e):ko.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?xi.lookAt(ia,ko,this.up):xi.lookAt(ko,ia,this.up),this.quaternion.setFromRotationMatrix(xi),s&&(xi.extractRotation(s.matrixWorld),js.setFromRotationMatrix(xi),this.quaternion.premultiply(js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(De("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(cm),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null):De("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($x),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(cm),Xs.child=e,this.dispatchEvent(Xs),Xs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,Xx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,Yx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),f=a(e.skeletons),p=a(e.animations),d=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};fn.DEFAULT_UP=new P(0,1,0),fn.DEFAULT_MATRIX_AUTO_UPDATE=!0,fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qn=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zx={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Qn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Eg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ji={h:0,s:0,l:0},Vo={h:0,s:0,l:0};function Wh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,et.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=et.workingColorSpace){return this.r=e,this.g=t,this.b=n,et.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=et.workingColorSpace){if(e=bd(e,1),t=Ye(t,0,1),n=Ye(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Wh(a,r,e+1/3),this.g=Wh(a,r,e),this.b=Wh(a,r,e-1/3)}return et.colorSpaceToWorking(this,s),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&Le("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Le("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Le("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=Eg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Le("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ti(e.r),this.g=Ti(e.g),this.b=Ti(e.b),this}copyLinearToSRGB(e){return this.r=or(e.r),this.g=or(e.g),this.b=or(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return et.workingToColorSpace($t.copy(this),e),65536*Math.round(Ye(255*$t.r,0,255))+256*Math.round(Ye(255*$t.g,0,255))+Math.round(Ye(255*$t.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=et.workingColorSpace){et.workingToColorSpace($t.copy(this),t);let n=$t.r,s=$t.g,r=$t.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=et.workingColorSpace){return et.workingToColorSpace($t.copy(this),t),e.r=$t.r,e.g=$t.g,e.b=$t.b,e}getStyle(e="srgb"){et.workingToColorSpace($t.copy(this),e);let t=$t.r,n=$t.g,s=$t.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*s)})`}offsetHSL(e,t,n){return this.getHSL(ji),this.setHSL(ji.h+e,ji.s+t,ji.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ji),e.getHSL(Vo);let n=fa(ji.h,Vo.h,t),s=fa(ji.s,Vo.s,t),r=fa(ji.l,Vo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$t=new We;We.NAMES=Eg;var xa=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Un=new P,Si=new P,qh=new P,Mi=new P,Ys=new P,$s=new P,hm=new P,jh=new P,Xh=new P,Yh=new P,$h=new ct,Zh=new ct,Jh=new ct,Kn=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Un.subVectors(e,t),s.cross(Un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Un.subVectors(s,t),Si.subVectors(n,t),qh.subVectors(e,t);let a=Un.dot(Un),o=Un.dot(Si),l=Un.dot(qh),c=Si.dot(Si),h=Si.dot(qh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,d=(a*h-o*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Mi)!==null&&Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(a,Mi.y),l.addScaledVector(o,Mi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return $h.setScalar(0),Zh.setScalar(0),Jh.setScalar(0),$h.fromBufferAttribute(e,t),Zh.fromBufferAttribute(e,n),Jh.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector($h,r.x),a.addScaledVector(Zh,r.y),a.addScaledVector(Jh,r.z),a}static isFrontFacing(e,t,n,s){return Un.subVectors(n,t),Si.subVectors(e,t),Un.cross(Si).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Un.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),.5*Un.cross(Si).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Ys.subVectors(s,n),$s.subVectors(r,n),jh.subVectors(e,n);let l=Ys.dot(jh),c=$s.dot(jh);if(l<=0&&c<=0)return t.copy(n);Xh.subVectors(e,s);let h=Ys.dot(Xh),u=$s.dot(Xh);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Ys,a);Yh.subVectors(e,r);let p=Ys.dot(Yh),d=$s.dot(Yh);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector($s,o);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return hm.subVectors(r,s),o=(u-h)/(u-h+(p-d)),t.copy(s).addScaledVector(hm,o);let g=1/(m+v+f);return a=v*g,o=f*g,t.copy(n).addScaledVector(Ys,a).addScaledVector($s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ln=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(On.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(On.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=On.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(e.matrixWorld),this.expandByPoint(On);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Go.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Go.copy(n.boundingBox)),Go.applyMatrix4(e.matrixWorld),this.union(Go)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,On),On.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(sa),Ho.subVectors(this.max,sa),Zs.subVectors(e.a,sa),Js.subVectors(e.b,sa),Ks.subVectors(e.c,sa),Xi.subVectors(Js,Zs),Yi.subVectors(Ks,Js),vs.subVectors(Zs,Ks);let t=[0,-Xi.z,Xi.y,0,-Yi.z,Yi.y,0,-vs.z,vs.y,Xi.z,0,-Xi.x,Yi.z,0,-Yi.x,vs.z,0,-vs.x,-Xi.y,Xi.x,0,-Yi.y,Yi.x,0,-vs.y,vs.x,0];return!!Kh(t,Zs,Js,Ks,Ho)&&(t=[1,0,0,0,1,0,0,0,1],!!Kh(t,Zs,Js,Ks,Ho)&&(Wo.crossVectors(Xi,Yi),t=[Wo.x,Wo.y,Wo.z],Kh(t,Zs,Js,Ks,Ho)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,On).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(On).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(bi)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},bi=[new P,new P,new P,new P,new P,new P,new P,new P],On=new P,Go=new ln,Zs=new P,Js=new P,Ks=new P,Xi=new P,Yi=new P,vs=new P,sa=new P,Ho=new P,Wo=new P,_s=new P;function Kh(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){_s.fromArray(i,r);let o=s.x*Math.abs(_s.x)+s.y*Math.abs(_s.y)+s.z*Math.abs(_s.z),l=e.dot(_s),c=t.dot(_s),h=n.dot(_s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var mC=Jx();function Jx(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,s[l]=24,s[256|l]=24):(n[l]=31744,n[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}var Dt=new P,qo=new ce,Kx=0,Tn=class extends ti{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kx++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?uc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)qo.fromBufferAttribute(this,t),qo.applyMatrix3(e),this.setXY(t,qo.x,qo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Td(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ed(e,this.array)}};var Sa=class extends Tn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ma=class extends Tn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ce=class extends Tn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qx=new ln,ra=new P,Qh=new P,An=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qx.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ra.subVectors(e,this.center);let t=ra.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=.5*(n-this.radius);this.center.addScaledVector(ra,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Qh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ra.copy(e.center).add(Qh)),this.expandByPoint(ra.copy(e.center).sub(Qh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},e1=0,wn=new ke,eu=new fn,Qs=new P,dn=new ln,aa=new ln,Gt=new P,ft=class i extends ti{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:e1++}),this.uuid=Pi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wx(e)?Ma:Sa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return wn.makeRotationFromQuaternion(e),this.applyMatrix4(wn),this}rotateX(e){return wn.makeRotationX(e),this.applyMatrix4(wn),this}rotateY(e){return wn.makeRotationY(e),this.applyMatrix4(wn),this}rotateZ(e){return wn.makeRotationZ(e),this.applyMatrix4(wn),this}translate(e,t,n){return wn.makeTranslation(e,t,n),this.applyMatrix4(wn),this}scale(e,t,n){return wn.makeScale(e,t,n),this.applyMatrix4(wn),this}lookAt(e){return eu.lookAt(e),eu.updateMatrix(),this.applyMatrix4(eu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Le("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ln);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return De("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,dn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&De('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new An);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return De("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(dn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];aa.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(dn.min,aa.min),dn.expandByPoint(Gt),Gt.addVectors(dn.max,aa.max),dn.expandByPoint(Gt)):(dn.expandByPoint(aa.min),dn.expandByPoint(aa.max))}dn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(Qs.fromBufferAttribute(e,c),Gt.add(Qs)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&De('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void De("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");a!==void 0&&a.count===n.count||(a=new Tn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new P,l[N]=new P;let h=new P,u=new P,f=new P,p=new ce,d=new ce,v=new ce,m=new P,g=new P;function _(N,R,j){c[N]=c[R]=c[j]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,R),f.fromBufferAttribute(n,j),p.fromBufferAttribute(r,N),d.fromBufferAttribute(r,R),v.fromBufferAttribute(r,j),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let U=1/(d.x*v.y-v.x*d.y);isFinite(U)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(U),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(U),o[N].add(m),o[R].add(m),o[j].add(m),l[N].add(g),l[R].add(g),l[j].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,R=y.length;N<R;++N){let j=y[N],U=j.start;for(let D=U,k=U+j.count;D<k;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let S=new P,x=new P,M=new P,E=new P;function C(N){M.fromBufferAttribute(s,N),E.copy(M);let R=o[N];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),x.crossVectors(E,R);let j=x.dot(l[N])<0?-1:1;a.setXYZW(N,S.x,S.y,S.z,j)}for(let N=0,R=n.count;N<R;++N)c[N]&&C(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Tn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(d,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),a.fromBufferAttribute(t,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){p=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Tn(f,h,u)}if(this.index===null)return Le("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=e(s[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=e(c[h],n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},vl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Pi()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=um(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function um(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Pi()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var nn=new P,ba=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?uc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){_a("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Tn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){_a("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Td(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Ed(e,this.data.array)}},tu=new P,t1=new P,n1=new Oe,on=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=tu.subVectors(n,t).cross(t1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(tu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||n1.getNormalMatrix(e),s=this.coplanarPoint(tu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},er,i1=0,Ei=class extends ti{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Pi(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Le(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n:Le(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new on().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ce().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ce().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},pr=class extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oa=new P,tr=new P,nr=new P,ir=new ce,la=new ce,Ag=new ke,jo=new P,ca=new P,Xo=new P,dm=new ce,nu=new ce,pm=new ce,wa=class extends fn{constructor(e=new pr){if(super(),this.isSprite=!0,this.type="Sprite",er===void 0){er=new ft;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new vl(t,5);er.setIndex([0,1,2,0,2,3]),er.setAttribute("position",new ba(n,3,0,!1)),er.setAttribute("uv",new ba(n,2,3,!1))}this.geometry=er,this.material=e,this.center=new ce(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&De('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),tr.setFromMatrixScale(this.matrixWorld),Ag.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),nr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&tr.multiplyScalar(-nr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Yo(jo.set(-.5,-.5,0),nr,a,tr,s,r),Yo(ca.set(.5,-.5,0),nr,a,tr,s,r),Yo(Xo.set(.5,.5,0),nr,a,tr,s,r),dm.set(0,0),nu.set(1,0),pm.set(1,1);let o=e.ray.intersectTriangle(jo,ca,Xo,!1,oa);if(o===null&&(Yo(ca.set(-.5,.5,0),nr,a,tr,s,r),nu.set(0,1),o=e.ray.intersectTriangle(jo,Xo,ca,!1,oa),o===null))return;let l=e.ray.origin.distanceTo(oa);l<e.near||l>e.far||t.push({distance:l,point:oa.clone(),uv:Kn.getInterpolation(oa,jo,ca,Xo,dm,nu,pm,new ce),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Yo(i,e,t,n,s,r){ir.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(la.x=r*ir.x-s*ir.y,la.y=s*ir.x+r*ir.y):la.copy(ir),i.copy(e),i.x+=la.x,i.y+=la.y,i.applyMatrix4(Ag)}var gC=new P,vC=new P;var wi=new P,iu=new P,$o=new P,Zo=new P,Ki=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){iu.copy(e).add(t).multiplyScalar(.5),$o.copy(t).sub(e).normalize(),Zo.copy(this.origin).sub(iu);let r=.5*e.distanceTo(t),a=-this.direction.dot($o),o=Zo.dot(this.direction),l=-Zo.dot($o),c=Zo.lengthSq(),h=Math.abs(1-a*a),u,f,p,d;if(h>0)if(u=a*l-o,f=a*o-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(iu).addScaledVector($o,f),p}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),s=wi.dot(wi)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,a=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,a=(e.min.y-f.y)*h),n>a||r>s?null:((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(o=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||o>s?null:((o>n||n!=n)&&(n=o),(l<s||s!=s)&&(s=l),s<0?null:this.at(n>=0?n:s,t)))}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,f=e.y-a.y,p=e.z-a.z,d=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,S=Math.abs(l),x=Math.abs(c),M=Math.abs(h),E,C,N,R,j,U,D,k,O,B,z,q;if(S>=x&&S>=M?(N=l,U=u,O=d,q=g,l>=0?(E=c,C=h,R=f,j=p,D=v,k=m,B=_,z=y):(E=h,C=c,R=p,j=f,D=m,k=v,B=y,z=_)):x>=M?(N=c,U=f,O=v,q=_,c>=0?(E=h,C=l,R=p,j=u,D=m,k=d,B=y,z=g):(E=l,C=h,R=u,j=p,D=d,k=m,B=g,z=y)):(N=h,U=p,O=m,q=y,h>=0?(E=l,C=c,R=u,j=f,D=d,k=v,B=g,z=_):(E=c,C=l,R=f,j=u,D=v,k=d,B=_,z=g)),N===0)return null;let Y=E/N,oe=C/N,he=R-Y*U,W=j-oe*U,le=D-Y*O,J=k-oe*O,re=B-Y*q,ue=z-oe*q,ae=re*J-ue*le,Ae=he*ue-W*re,Ne=le*W-J*he;if(s){if(ae<0||Ae<0||Ne<0)return null}else if((ae<0||Ae<0||Ne<0)&&(ae>0||Ae>0||Ne>0))return null;let Fe=ae+Ae+Ne;if(Fe===0)return null;let ie=1/N*(ae*U+Ae*O+Ne*q);return(Fe>0?ie<0:ie>0)?null:this.at(ie/Fe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},gn=class extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},fm=new ke,ys=new Ki,Jo=new An,mm=new P,Ko=new P,Qo=new P,el=new P,su=new P,tl=new P,gm=new P,nl=new P,Bt=class extends fn{constructor(e=new ft,t=new gn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){tl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(su.fromBufferAttribute(u,e),a?tl.addScaledVector(su,h):tl.addScaledVector(su.sub(t),h))}t.add(tl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Jo.copy(n.boundingSphere),Jo.applyMatrix4(r),ys.copy(e.ray).recast(e.near),Jo.containsPoint(ys.origin)===!1&&(ys.intersectSphere(Jo,mm)===null||ys.origin.distanceToSquared(mm)>(e.far-e.near)**2))return;fm.copy(r).invert(),ys.copy(e.ray).applyMatrix4(fm),n.boundingBox!==null&&ys.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,ys)}}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=a[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)s=il(this,g,e,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);d<v;d+=3)s=il(this,a,e,n,c,h,u,o.getX(d),o.getX(d+1),o.getX(d+2)),s&&(s.faceIndex=Math.floor(d/3),t.push(s));else if(l!==void 0)if(Array.isArray(a))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=a[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)s=il(this,g,e,n,c,h,u,_,_+1,_+2),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);d<v;d+=3)s=il(this,a,e,n,c,h,u,d,d+1,d+2),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}};function s1(i,e,t,n,s,r,a,o){let l;if(l=e.side===1?n.intersectTriangle(a,r,s,!0,o):n.intersectTriangle(s,r,a,e.side===0,o),l===null)return null;nl.copy(o),nl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(nl);return c<t.near||c>t.far?null:{distance:c,point:nl.clone(),object:i}}function il(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,Ko),i.getVertexPosition(l,Qo),i.getVertexPosition(c,el);let h=s1(i,e,t,n,Ko,Qo,el,gm);if(h){let u=new P;Kn.getBarycoord(gm,Ko,Qo,el,u),s&&(h.uv=Kn.getInterpolatedAttribute(s,o,l,c,u,new ce)),r&&(h.uv1=Kn.getInterpolatedAttribute(r,o,l,c,u,new ce)),a&&(h.normal=Kn.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new P,materialIndex:0};Kn.getNormal(Ko,Qo,el,f.normal),h.face=f,h.barycoord=u}return h}var _C=new ct,yC=new ct,xC=new ct,SC=new ct,MC=new ke,bC=new P,wC=new An,TC=new ke,EC=new Ki;var Ta=class extends rn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,h=1003,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},AC=new ke,CC=new ke;var Ea=class extends Tn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sr=new ke,vm=new ke,sl=[],_m=new ln,r1=new ke,ha=new Bt,ua=new An,Qi=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ea(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,r1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ln),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),_m.copy(e.boundingBox).applyMatrix4(sr),this.boundingBox.union(_m)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new An),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sr),ua.copy(e.boundingSphere).applyMatrix4(sr),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ha.geometry=this.geometry,ha.material=this.material,ha.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,sr),vm.multiplyMatrices(n,sr),ha.matrixWorld=vm,ha.raycast(e,sl);for(let a=0,o=sl.length;a<o;a++){let l=sl[a];l.instanceId=r,l.object=this,t.push(l)}sl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ea(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ta(new Float32Array(s*this.count),s,this.count,1028,1015));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new An,a1=new ce(.5,.5),rl=new P,es=class{constructor(e=new on,t=new on,n=new on,s=new on,r=new on,a=new on){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],S=r[14],x=r[15];if(s[0].setComponents(c-a,p-h,g-d,x-_).normalize(),s[1].setComponents(c+a,p+h,g+d,x+_).normalize(),s[2].setComponents(c+o,p+u,g+v,x+y).normalize(),s[3].setComponents(c-o,p-u,g-v,x-y).normalize(),n)s[4].setComponents(l,f,m,S).normalize(),s[5].setComponents(c-l,p-f,g-m,x-S).normalize();else if(s[4].setComponents(c-l,p-f,g-m,x-S).normalize(),t===2e3)s[5].setComponents(c+l,p+f,g+m,x+S).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(l,f,m,S).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(e){xs.center.set(0,0,0);let t=a1.distanceTo(e.center);return xs.radius=.7071067811865476+t,xs.applyMatrix4(e.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(rl.x=s.normal.x>0?e.max.x:e.min.x,rl.y=s.normal.y>0?e.max.y:e.min.y,rl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(rl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ym=new ke,Aa=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];ym.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new es),n[s].setFromProjectionMatrix(ym,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new es),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var cu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},RC=new ke,PC=new We(1,1,1),IC=new es,LC=new Aa,NC=new ln,DC=new An,FC=new P,BC=new P,UC=new P,OC=new P,zC=new cu,kC=new Bt;var VC=new P,GC=new P,HC=new ke,WC=new Ki,qC=new An,jC=new P,XC=new P;var YC=new P,$C=new P;var ZC=new ke,JC=new Ki,KC=new An,QC=new P;var Ca=class extends rn{constructor(e=[],t=301,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ss=class extends rn{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ai=class extends rn{constructor(e,t,n=1014,s,r,a,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new hr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ra=class extends Ai{constructor(e,t=1014,n=301,s,r,a=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Pa=class extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Cn=class i extends ft{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;function d(v,m,g,_,y,S,x,M,E,C,N){let R=S/E,j=x/C,U=S/2,D=x/2,k=M/2,O=E+1,B=C+1,z=0,q=0,Y=new P;for(let oe=0;oe<B;oe++){let he=oe*j-D;for(let W=0;W<O;W++){let le=W*R-U;Y[v]=le*_,Y[m]=he*y,Y[g]=k,c.push(Y.x,Y.y,Y.z),Y[v]=0,Y[m]=0,Y[g]=M>0?1:-1,h.push(Y.x,Y.y,Y.z),u.push(W/E),u.push(1-oe/C),z+=1}}for(let oe=0;oe<C;oe++)for(let he=0;he<E;he++){let W=f+he+O*oe,le=f+he+O*(oe+1),J=f+(he+1)+O*(oe+1),re=f+(he+1)+O*oe;l.push(W,le,re),l.push(le,J,re),q+=6}o.addGroup(p,q,N),p+=q,f+=z}d("z","y","x",-1,-1,n,t,e,a,r,0),d("z","y","x",1,-1,n,t,-e,a,r,1),d("x","z","y",1,1,e,n,t,s,a,2),d("x","z","y",1,-1,e,n,-t,s,a,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},_l=class i extends ft{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,d=2*n+r,v=s+1,m=new P,g=new P;for(let _=0;_<=d;_++){let y=0,S=0,x=0,M=0;if(_<=n){let N=_/n,R=N*Math.PI/2;S=-h-e*Math.cos(R),x=e*Math.sin(R),M=-e*Math.cos(R),y=N*u}else if(_<=n+r){let N=(_-n)/r;S=N*t-h,x=e,M=0,y=u+N*f}else{let N=(_-n-r)/n,R=N*Math.PI/2;S=h+e*Math.sin(R),x=e*Math.cos(R),M=e*Math.sin(R),y=u+f+N*u}let E=Math.max(0,Math.min(1,y/p)),C=0;_===0?C=.5/s:_===d&&(C=-.5/s);for(let N=0;N<=s;N++){let R=N/s,j=R*Math.PI*2,U=Math.sin(j),D=Math.cos(j);g.x=-x*D,g.y=S,g.z=x*U,o.push(g.x,g.y,g.z),m.set(-x*D,M,x*U),m.normalize(),l.push(m.x,m.y,m.z),c.push(R+C,E)}if(_>0){let N=(_-1)*v;for(let R=0;R<s;R++){let j=N+R,U=N+R+1,D=_*v+R,k=_*v+R+1;a.push(j,U,D),a.push(U,k,D)}}}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},fr=class i extends ft{constructor(e=1,t=32,n=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new ce;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[f]/e+1)/2,h.y=(a[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("normal",new Ce(o,3)),this.setAttribute("uv",new Ce(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ni=class i extends ft{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],m=n/2,g=0;function _(y){let S=d,x=new ce,M=new P,E=0,C=y===!0?e:t,N=y===!0?1:-1;for(let j=1;j<=s;j++)u.push(0,m*N,0),f.push(0,N,0),p.push(.5,.5),d++;let R=d;for(let j=0;j<=s;j++){let U=j/s*l+o,D=Math.cos(U),k=Math.sin(U);M.x=C*k,M.y=m*N,M.z=C*D,u.push(M.x,M.y,M.z),f.push(0,N,0),x.x=.5*D+.5,x.y=.5*k*N+.5,p.push(x.x,x.y),d++}for(let j=0;j<s;j++){let U=S+j,D=R+j;y===!0?h.push(D,D+1,U):h.push(D+1,D,U),E+=3}c.addGroup(g,E,y===!0?1:2),g+=E}(function(){let y=new P,S=new P,x=0,M=(t-e)/n;for(let E=0;E<=r;E++){let C=[],N=E/r,R=N*(t-e)+e;for(let j=0;j<=s;j++){let U=j/s,D=U*l+o,k=Math.sin(D),O=Math.cos(D);S.x=R*k,S.y=-N*n+m,S.z=R*O,u.push(S.x,S.y,S.z),y.set(k,M,O).normalize(),f.push(y.x,y.y,y.z),p.push(U,1-N),C.push(d++)}v.push(C)}for(let E=0;E<s;E++)for(let C=0;C<r;C++){let N=v[C][E],R=v[C+1][E],j=v[C+1][E+1],U=v[C][E+1];(e>0||C!==0)&&(h.push(N,R,U),x+=3),(t>0||C!==r-1)&&(h.push(R,j,U),x+=3)}c.addGroup(g,x,0),g+=x})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yl=class i extends ni{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ts=class i extends ft{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];function o(p,d,v,m){let g=m+1,_=[];for(let y=0;y<=g;y++){_[y]=[];let S=p.clone().lerp(v,y/g),x=d.clone().lerp(v,y/g),M=g-y;for(let E=0;E<=M;E++)_[y][E]=E===0&&y===g?S:S.clone().lerp(x,E/M)}for(let y=0;y<g;y++)for(let S=0;S<2*(g-y)-1;S++){let x=Math.floor(S/2);S%2==0?(l(_[y][x+1]),l(_[y+1][x]),l(_[y][x])):(l(_[y][x+1]),l(_[y+1][x+1]),l(_[y+1][x]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,d){let v=3*p;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function h(p,d,v,m){m<0&&p.x===1&&(a[d]=p.x-1),v.x===0&&v.z===0&&(a[d]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new P,v=new P,m=new P;for(let g=0;g<t.length;g+=3)c(t[g+0],d),c(t[g+1],v),c(t[g+2],m),o(d,v,m,p)})(s),(function(p){let d=new P;for(let v=0;v<r.length;v+=3)d.x=r[v+0],d.y=r[v+1],d.z=r[v+2],d.normalize().multiplyScalar(p),r[v+0]=d.x,r[v+1]=d.y,r[v+2]=d.z})(n),(function(){let p=new P;for(let d=0;d<r.length;d+=3){p.x=r[d+0],p.y=r[d+1],p.z=r[d+2];let v=u(p)/2/Math.PI+.5,m=f(p)/Math.PI+.5;a.push(v,1-m)}(function(){let d=new P,v=new P,m=new P,g=new P,_=new ce,y=new ce,S=new ce;for(let x=0,M=0;x<r.length;x+=9,M+=6){d.set(r[x+0],r[x+1],r[x+2]),v.set(r[x+3],r[x+4],r[x+5]),m.set(r[x+6],r[x+7],r[x+8]),_.set(a[M+0],a[M+1]),y.set(a[M+2],a[M+3]),S.set(a[M+4],a[M+5]),g.copy(d).add(v).add(m).divideScalar(3);let E=u(g);h(_,M+0,d,E),h(y,M+2,v,E),h(S,M+4,m,E)}})(),(function(){for(let d=0;d<a.length;d+=6){let v=a[d+0],m=a[d+2],g=a[d+4],_=Math.max(v,m,g),y=Math.min(v,m,g);_>.9&&y<.1&&(v<.2&&(a[d+0]+=1),m<.2&&(a[d+2]+=1),g<.2&&(a[d+4]+=1))}})()})(),this.setAttribute("position",new Ce(r,3)),this.setAttribute("normal",new Ce(r.slice(),3)),this.setAttribute("uv",new Ce(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},xl=class i extends ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},al=new P,ol=new P,ru=new P,ll=new Kn,Sl=class extends ft{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(ar*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){a?(c[0]=a.getX(d),c[1]=a.getX(d+1),c[2]=a.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:m,c:g}=ll;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),ll.getNormal(ru),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,S=u[_],x=u[y],M=ll[h[_]],E=ll[h[y]],C=`${S}_${x}`,N=`${x}_${S}`,R=f.get(N);R?(ru.dot(R.normal)<=r&&(p.push(M.x,M.y,M.z),p.push(E.x,E.y,E.z)),f.set(N,null)):f.has(C)||f.set(C,{index0:c[_],index1:c[y],normal:ru.clone()})}}for(let d of f.values())if(d){let{index0:v,index1:m}=d;al.fromBufferAttribute(o,v),ol.fromBufferAttribute(o,m),p.push(al.x,al.y,al.z),p.push(ol.x,ol.y,ol.z)}this.setAttribute("position",new Ce(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Le("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else{if(!(o>0)){c=s;break}c=s-1}if(s=c,n[s]===a)return s/(r-1);let h=n[s];return(s+(a-h)/(n[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new ce:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new ke;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let d=Math.acos(Ye(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,d))}a[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Ye(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),a[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},mr=class extends vn{constructor(e=0,t=0,n=1,s=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new ce){let n=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=a?0:s),this.aClockwise!==!0||a||(r===s?r=-s:r-=s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ml=class extends mr{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Ad(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,p*=h,s(a,o,f,p)},calc:function(r){let a=r*r;return i+e*r+t*a+n*(a*r)}}}var xm=new P,Sm=new P,au=new Ad,ou=new Ad,lu=new Ad,bl=class extends vn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=s[(c-1)%r]:(Sm.subVectors(s[0],s[1]).add(s[0]),o=Sm);let u=s[c%r],f=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(xm.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=xm),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(o.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(l),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),au.initNonuniformCatmullRom(o.x,u.x,f.x,l.x,d,v,m),ou.initNonuniformCatmullRom(o.y,u.y,f.y,l.y,d,v,m),lu.initNonuniformCatmullRom(o.z,u.z,f.z,l.z,d,v,m)}else this.curveType==="catmullrom"&&(au.initCatmullRom(o.x,u.x,f.x,l.x,this.tension),ou.initCatmullRom(o.y,u.y,f.y,l.y,this.tension),lu.initCatmullRom(o.z,u.z,f.z,l.z,this.tension));return n.set(au.calc(h),ou.calc(h),lu.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Mm(i,e,t,n,s){let r=.5*(n-e),a=.5*(s-t),o=i*i;return(2*t-2*n+r+a)*(i*o)+(-3*t+3*n-2*r-a)*o+r*i+t}function o1(i,e){let t=1-i;return t*t*e}function l1(i,e){return 2*(1-i)*i*e}function c1(i,e){return i*i*e}function ma(i,e,t,n){return o1(i,e)+l1(i,t)+c1(i,n)}function h1(i,e){let t=1-i;return t*t*t*e}function u1(i,e){let t=1-i;return 3*t*t*i*e}function d1(i,e){return 3*(1-i)*i*i*e}function p1(i,e){return i*i*i*e}function ga(i,e,t,n,s){return h1(i,e)+u1(i,t)+d1(i,n)+p1(i,s)}var Ia=class extends vn{constructor(e=new ce,t=new ce,n=new ce,s=new ce){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,s.x,r.x,a.x,o.x),ga(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wl=class extends vn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ga(e,s.x,r.x,a.x,o.x),ga(e,s.y,r.y,a.y,o.y),ga(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},La=class extends vn{constructor(e=new ce,t=new ce){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ce){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ce){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends vn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Na=class extends vn{constructor(e=new ce,t=new ce,n=new ce){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ce){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(e,s.x,r.x,a.x),ma(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Da=class extends vn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(ma(e,s.x,r.x,a.x),ma(e,s.y,r.y,a.y),ma(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends vn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ce){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Mm(o,l.x,c.x,h.x,u.x),Mm(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ce().fromArray(s))}return this}},El=Object.freeze({__proto__:null,ArcCurve:Ml,CatmullRomCurve3:bl,CubicBezierCurve:Ia,CubicBezierCurve3:wl,EllipseCurve:mr,LineCurve:La,LineCurve3:Tl,QuadraticBezierCurve:Na,QuadraticBezierCurve3:Da,SplineCurve:Fa}),Al=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new El[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new El[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ba=class extends Al{constructor(e){super(),this.type="Path",this.currentPoint=new ce,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new La(this.currentPoint.clone(),new ce(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Na(this.currentPoint.clone(),new ce(e,t),new ce(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Ia(this.currentPoint.clone(),new ce(e,t),new ce(n,s),new ce(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Fa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new mr(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ms=class extends Ba{constructor(e){super(e),this.uuid=Pi(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ba().fromJSON(s))}return this}};function f1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Cg(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=y1(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let f=t;f<s;f+=t){let p=i[f],d=i[f+1];p<o&&(o=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ua(r,a,t,o,l,c,0),a}function Cg(i,e,t,n,s){let r;if(s===P1(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=bm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=bm(a/n|0,i[a],i[a+1],r);return r&&gr(r,r.next)&&(za(r),r=r.next),r}function bs(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!gr(n,n.next)&&Tt(n.prev,n,n.next)!==0)n=n.next;else{if(za(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ua(i,e,t,n,s,r,a){if(!i)return;!a&&r&&w1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?g1(i,n,s,r):m1(i))e.push(l.i,i.i,c.i),za(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?Ua(i=v1(bs(i),e),e,t,n,s,r,2):a===2&&_1(i,e,t,n,s,r):Ua(bs(i),e,t,n,s,r,1);break}}}function m1(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),f=Math.max(s,r,a),p=Math.max(o,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&da(s,o,r,l,a,c,d.x,d.y)&&Tt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function g1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,f=a.y,p=Math.min(o,l,c),d=Math.min(h,u,f),v=Math.max(o,l,c),m=Math.max(h,u,f),g=hu(p,d,e,t,n),_=hu(v,m,e,t,n),y=i.prevZ,S=i.nextZ;for(;y&&y.z>=g&&S&&S.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&da(o,h,l,u,c,f,y.x,y.y)&&Tt(y.prev,y,y.next)>=0||(y=y.prevZ,S.x>=p&&S.x<=v&&S.y>=d&&S.y<=m&&S!==s&&S!==a&&da(o,h,l,u,c,f,S.x,S.y)&&Tt(S.prev,S,S.next)>=0))return!1;S=S.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==a&&da(o,h,l,u,c,f,y.x,y.y)&&Tt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;S&&S.z<=_;){if(S.x>=p&&S.x<=v&&S.y>=d&&S.y<=m&&S!==s&&S!==a&&da(o,h,l,u,c,f,S.x,S.y)&&Tt(S.prev,S,S.next)>=0)return!1;S=S.nextZ}return!0}function v1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!gr(n,s)&&Pg(n,t,t.next,s)&&Oa(n,s)&&Oa(s,n)&&(e.push(n.i,t.i,s.i),za(t),za(t.next),t=i=s),t=t.next}while(t!==i);return bs(t)}function _1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&A1(a,o)){let l=Ig(a,o);return a=bs(a,a.next),l=bs(l,l.next),Ua(a,e,t,n,s,r,0),void Ua(l,e,t,n,s,r,0)}o=o.next}a=a.next}while(a!==i)}function y1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=Cg(i,e[r]*n,r<a-1?e[r+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),s.push(E1(o))}s.sort(x1);for(let r=0;r<s.length;r++)t=S1(s[r],t);return t}function x1(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function S1(i,e){let t=M1(i,e);if(!t)return e;let n=Ig(t,i);return bs(n,n.next),bs(t,t.next)}function M1(i,e){let t=e,n=i.x,s=i.y,r,a=-1/0;if(gr(i,t))return t;do{if(gr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Rg(s<c?n:a,s,l,c,s<c?a:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Oa(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&b1(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function b1(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function w1(i,e,t,n){let s=i;do s.z===0&&(s.z=hu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,T1(s)}function T1(i){let e,t=1;do{let n,s=i;i=null;let r=null;for(e=0;s;){e++;let a=s,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||s.z<=a.z)?(n=s,s=s.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:i=n,n.prevZ=r,r=n;s=a}r.nextZ=null,t*=2}while(e>1);return i}function hu(i,e,t,n,s){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*s|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function E1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Rg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function da(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Rg(i,e,t,n,s,r,a,o)}function A1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!C1(i,e)&&(Oa(i,e)&&Oa(e,i)&&R1(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||gr(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function gr(i,e){return i.x===e.x&&i.y===e.y}function Pg(i,e,t,n){let s=hl(Tt(i,e,t)),r=hl(Tt(i,e,n)),a=hl(Tt(t,n,i)),o=hl(Tt(t,n,e));return s!==r&&a!==o||!(s!==0||!cl(i,t,e))||!(r!==0||!cl(i,n,e))||!(a!==0||!cl(t,i,n))||!(o!==0||!cl(t,e,n))}function cl(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function hl(i){return i>0?1:i<0?-1:0}function C1(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Pg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Oa(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function R1(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Ig(i,e){let t=uu(i.i,i.x,i.y),n=uu(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function bm(i,e,t,n){let s=uu(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function za(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function uu(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function P1(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var du=class{static triangulate(e,t,n=2){return f1(e,t,n)}},ei=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];wm(e),Tm(n,e);let a=e.length;t.forEach(wm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Tm(n,t[l]);let o=du.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Tm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var vr=class i extends ft{constructor(e=new Ms([new ce(.5,.5),new ce(-.5,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:I1,y,S,x,M,E,C=!1;if(g){y=g.getSpacedPoints(h),C=!0,f=!1;let ie=!!g.isCatmullRomCurve3&&g.closed;S=g.computeFrenetFrames(h,ie),x=new P,M=new P,E=new P}f||(m=0,p=0,d=0,v=0);let N=o.extractPoints(c),R=N.shape,j=N.holes;if(!ei.isClockWise(R)){R=R.reverse();for(let ie=0,de=j.length;ie<de;ie++){let L=j[ie];ei.isClockWise(L)&&(j[ie]=L.reverse())}}function U(ie){let de=10000000000000001e-36,L=ie[0];for(let Q=1;Q<=ie.length;Q++){let T=Q%ie.length,b=ie[T],I=b.x-L.x,X=b.y-L.y,H=I*I+X*X,Z=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(L.x),Math.abs(L.y));H<=de*Z*Z?(ie.splice(T,1),Q--):L=b}}U(R),j.forEach(U);let D=j.length,k=R;for(let ie=0;ie<D;ie++){let de=j[ie];R=R.concat(de)}function O(ie,de,L){return de||De("ExtrudeGeometry: vec does not exist"),ie.clone().addScaledVector(de,L)}let B=R.length;function z(ie,de,L){let Q,T,b,I=ie.x-de.x,X=ie.y-de.y,H=L.x-ie.x,Z=L.y-ie.y,ne=I*I+X*X,F=I*Z-X*H;if(Math.abs(F)>Number.EPSILON){let te=Math.sqrt(ne),me=Math.sqrt(H*H+Z*Z),_e=de.x-X/te,se=de.y+I/te,Ge=((L.x-Z/me-_e)*Z-(L.y+H/me-se)*H)/(I*Z-X*H);Q=_e+I*Ge-ie.x,T=se+X*Ge-ie.y;let xe=Q*Q+T*T;if(xe<=2)return new ce(Q,T);b=Math.sqrt(xe/2)}else{let te=!1;I>Number.EPSILON?H>Number.EPSILON&&(te=!0):I<-Number.EPSILON?H<-Number.EPSILON&&(te=!0):Math.sign(X)===Math.sign(Z)&&(te=!0),te?(Q=-X,T=I,b=Math.sqrt(ne)):(Q=I,T=X,b=Math.sqrt(ne/2))}return new ce(Q/b,T/b)}let q=[];for(let ie=0,de=k.length,L=de-1,Q=ie+1;ie<de;ie++,L++,Q++)L===de&&(L=0),Q===de&&(Q=0),q[ie]=z(k[ie],k[L],k[Q]);let Y=[],oe,he,W=q.concat();for(let ie=0,de=D;ie<de;ie++){let L=j[ie];oe=[];for(let Q=0,T=L.length,b=T-1,I=Q+1;Q<T;Q++,b++,I++)b===T&&(b=0),I===T&&(I=0),oe[Q]=z(L[Q],L[b],L[I]);Y.push(oe),W=W.concat(oe)}if(m===0)he=ei.triangulateShape(k,j);else{let ie=[],de=[];for(let L=0;L<m;L++){let Q=L/m,T=p*Math.cos(Q*Math.PI/2),b=d*Math.sin(Q*Math.PI/2)+v;for(let I=0,X=k.length;I<X;I++){let H=O(k[I],q[I],b);ue(H.x,H.y,-T),Q===0&&ie.push(H)}for(let I=0,X=D;I<X;I++){let H=j[I];oe=Y[I];let Z=[];for(let ne=0,F=H.length;ne<F;ne++){let te=O(H[ne],oe[ne],b);ue(te.x,te.y,-T),Q===0&&Z.push(te)}Q===0&&de.push(Z)}}he=ei.triangulateShape(ie,de)}let le=he.length,J=d+v;for(let ie=0;ie<B;ie++){let de=f?O(R[ie],W[ie],J):R[ie];C?(M.copy(S.normals[0]).multiplyScalar(de.x),x.copy(S.binormals[0]).multiplyScalar(de.y),E.copy(y[0]).add(M).add(x),ue(E.x,E.y,E.z)):ue(de.x,de.y,0)}for(let ie=1;ie<=h;ie++)for(let de=0;de<B;de++){let L=f?O(R[de],W[de],J):R[de];C?(M.copy(S.normals[ie]).multiplyScalar(L.x),x.copy(S.binormals[ie]).multiplyScalar(L.y),E.copy(y[ie]).add(M).add(x),ue(E.x,E.y,E.z)):ue(L.x,L.y,u/h*ie)}for(let ie=m-1;ie>=0;ie--){let de=ie/m,L=p*Math.cos(de*Math.PI/2),Q=d*Math.sin(de*Math.PI/2)+v;for(let T=0,b=k.length;T<b;T++){let I=O(k[T],q[T],Q);ue(I.x,I.y,u+L)}for(let T=0,b=j.length;T<b;T++){let I=j[T];oe=Y[T];for(let X=0,H=I.length;X<H;X++){let Z=O(I[X],oe[X],Q);C?ue(Z.x,Z.y+y[h-1].y,y[h-1].x+L):ue(Z.x,Z.y,u+L)}}}function re(ie,de){let L=ie.length;for(;--L>=0;){let Q=L,T=L-1;T<0&&(T=ie.length-1);for(let b=0,I=h+2*m;b<I;b++){let X=B*b,H=B*(b+1);Ae(de+Q+X,de+T+X,de+T+H,de+Q+H)}}}function ue(ie,de,L){l.push(ie),l.push(de),l.push(L)}function ae(ie,de,L){Ne(ie),Ne(de),Ne(L);let Q=s.length/3,T=_.generateTopUV(n,s,Q-3,Q-2,Q-1);Fe(T[0]),Fe(T[1]),Fe(T[2])}function Ae(ie,de,L,Q){Ne(ie),Ne(de),Ne(Q),Ne(de),Ne(L),Ne(Q);let T=s.length/3,b=_.generateSideWallUV(n,s,T-6,T-3,T-2,T-1);Fe(b[0]),Fe(b[1]),Fe(b[3]),Fe(b[1]),Fe(b[2]),Fe(b[3])}function Ne(ie){s.push(l[3*ie+0]),s.push(l[3*ie+1]),s.push(l[3*ie+2])}function Fe(ie){r.push(ie.x),r.push(ie.y)}(function(){let ie=s.length/3;if(f){let de=0,L=B*de;for(let Q=0;Q<le;Q++){let T=he[Q];ae(T[2]+L,T[1]+L,T[0]+L)}de=h+2*m,L=B*de;for(let Q=0;Q<le;Q++){let T=he[Q];ae(T[0]+L,T[1]+L,T[2]+L)}}else{for(let de=0;de<le;de++){let L=he[de];ae(L[2],L[1],L[0])}for(let de=0;de<le;de++){let L=he[de];ae(L[0]+B*h,L[1]+B*h,L[2]+B*h)}}n.addGroup(ie,s.length/3-ie,0)})(),(function(){let ie=s.length/3,de=0;re(k,de),de+=k.length;for(let L=0,Q=j.length;L<Q;L++){let T=j[L];re(T,de),de+=T.length}n.addGroup(ie,s.length/3-ie,1)})()}this.setAttribute("position",new Ce(s,3)),this.setAttribute("uv",new Ce(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return L1(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new El[s.type]().fromJSON(s)),new i(n,e.options)}},I1={generateTopUV:function(i,e,t,n,s){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*s],h=e[3*s+1];return[new ce(r,a),new ce(o,l),new ce(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],f=e[3*s],p=e[3*s+1],d=e[3*s+2],v=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new ce(a,1-l),new ce(c,1-u),new ce(f,1-d),new ce(v,1-g)]:[new ce(o,1-l),new ce(h,1-u),new ce(p,1-d),new ce(m,1-g)]}};function L1(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Cl=class i extends ts{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Rl=class i extends ft{constructor(e=[new ce(0,-.5),new ce(.5,0),new ce(0,.5)],t=12,n=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Ye(s,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,f=new ce,p=new P,d=new P,v=new P,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let _=0;_<=t;_++){let y=n+_*h*s,S=Math.sin(y),x=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*S,u.y=e[M].y,u.z=e[M].x*x,a.push(u.x,u.y,u.z),f.x=_/t,f.y=M/(e.length-1),o.push(f.x,f.y);let E=l[3*M+0]*S,C=l[3*M+1],N=l[3*M+0]*x;c.push(E,C,N)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let S=y+_*e.length,x=S,M=S+e.length,E=S+e.length+1,C=S+1;r.push(x,M,C),r.push(E,C,M)}this.setIndex(r),this.setAttribute("position",new Ce(a,3)),this.setAttribute("uv",new Ce(o,2)),this.setAttribute("normal",new Ce(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Pl=class i extends ts{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ii=class i extends ft{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,f=t/l,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-a;for(let y=0;y<c;y++){let S=y*u-r;d.push(S,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,S=_+c*(g+1),x=_+1+c*(g+1),M=_+1+c*g;p.push(y,S,M),p.push(S,x,M)}this.setIndex(p),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Il=class i extends ft{constructor(e=.5,t=1,n=32,s=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,f=(t-e)/(s=Math.max(1,s)),p=new P,d=new ce;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,y=_,S=_+n+1,x=_+n+2,M=_+1;o.push(y,S,M),o.push(S,x,M)}}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ll=class i extends ft{constructor(e=new Ms([new ce(0,.5),new ce(-.5,-.5),new ce(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=s.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;ei.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];ei.isClockWise(_)===!0&&(d[m]=_.reverse())}let v=ei.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+u,S=_[1]+u,x=_[2]+u;n.push(y,S,x),l+=3}}this.setIndex(n),this.setAttribute("position",new Ce(s,3)),this.setAttribute("normal",new Ce(r,3)),this.setAttribute("uv",new Ce(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return N1(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function N1(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var _r=class i extends ft{constructor(e=1,t=32,n=16,s=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,f=new P,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,S=a+y*o,x=e*Math.cos(S),M=Math.sqrt(e*e-x*x),E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let C=0;C<=t;C++){let N=C/t,R=s+N*r;u.x=-M*Math.cos(R),u.y=x,u.z=M*Math.sin(R),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(N+E,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let y=h[g][_+1],S=h[g][_],x=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&p.push(y,S,M),(g!==n-1||l<Math.PI)&&p.push(S,x,M)}this.setIndex(p),this.setAttribute("position",new Ce(d,3)),this.setAttribute("normal",new Ce(v,3)),this.setAttribute("uv",new Ce(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Nl=class i extends ts{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yr=class i extends ft{constructor(e=1,t=.4,n=12,s=48,r=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new P,p=new P,d=new P;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,S=(s+1)*v+m;l.push(g,_,S),l.push(_,y,S)}this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Dl=class i extends ft{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new P,f=new P,p=new P,d=new P,v=new P,m=new P,g=new P;for(let y=0;y<=n;++y){let S=y/n*r*Math.PI*2;_(S,r,a,e,p),_(S+.01,r,a,e,d),m.subVectors(d,p),g.addVectors(d,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let x=0;x<=s;++x){let M=x/s*Math.PI*2,E=-t*Math.cos(M),C=t*Math.sin(M);u.x=p.x+(E*g.x+C*v.x),u.y=p.y+(E*g.y+C*v.y),u.z=p.z+(E*g.z+C*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(x/s)}}for(let y=1;y<=n;y++)for(let S=1;S<=s;S++){let x=(s+1)*(y-1)+(S-1),M=(s+1)*y+(S-1),E=(s+1)*y+S,C=(s+1)*(y-1)+S;o.push(x,M,C),o.push(M,E,C)}function _(y,S,x,M,E){let C=Math.cos(y),N=Math.sin(y),R=x/S*y,j=Math.cos(R);E.x=M*(2+j)*.5*C,E.y=M*(2+j)*N*.5,E.z=M*Math.sin(R)*.5}this.setIndex(o),this.setAttribute("position",new Ce(l,3)),this.setAttribute("normal",new Ce(c,3)),this.setAttribute("uv",new Ce(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Fl=class i extends ft{constructor(e=new Da(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new ce,h=new P,u=[],f=[],p=[],d=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],_=a.binormals[m];for(let y=0;y<=s;y++){let S=y/s*Math.PI*2,x=Math.sin(S),M=-Math.cos(S);l.x=M*g.x+x*_.x,l.y=M*g.y+x*_.y,l.z=M*g.z+x*_.z,l.normalize(),f.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=s;g++)c.x=m/t,c.y=g/s,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=s;g++){let _=(s+1)*(m-1)+(g-1),y=(s+1)*m+(g-1),S=(s+1)*m+g,x=(s+1)*(m-1)+g;d.push(_,y,x),d.push(y,S,x)}})()})(),this.setIndex(d),this.setAttribute("position",new Ce(u,3)),this.setAttribute("normal",new Ce(f,3)),this.setAttribute("uv",new Ce(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new El[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Bl=class extends ft{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let p=f,d=f+u.count;p<d;p+=3)for(let v=0;v<3;v++){let m=o.getX(p+v),g=o.getX(p+(v+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,g),Em(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),Em(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ce(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Em(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(s)!==!0&&(t.add(n),t.add(s),!0)}var eR=Object.freeze({__proto__:null,BoxGeometry:Cn,CapsuleGeometry:_l,CircleGeometry:fr,ConeGeometry:yl,CylinderGeometry:ni,DodecahedronGeometry:xl,EdgesGeometry:Sl,ExtrudeGeometry:vr,IcosahedronGeometry:Cl,LatheGeometry:Rl,OctahedronGeometry:Pl,PlaneGeometry:ii,PolyhedronGeometry:ts,RingGeometry:Il,ShapeGeometry:Ll,SphereGeometry:_r,TetrahedronGeometry:Nl,TorusGeometry:yr,TorusKnotGeometry:Dl,TubeGeometry:Fl,WireframeGeometry:Bl});function Rs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Am(s))s.isRenderTargetTexture?(Le("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Am(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Jt(i){let e={};for(let t=0;t<i.length;t++){let n=Rs(i[t]);for(let s in n)e[s]=n[s]}return e}function Am(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function D1(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Cd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:et.workingColorSpace}var Lg={clone:Rs,merge:Jt},F1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,B1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=F1,this.fragmentShader=B1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rs(e.uniforms),this.uniformsGroups=D1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new ce().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ct().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ul=class extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Ol=class extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zl=class extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},zn=class extends Ei{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new We(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ce(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function rr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function ul(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ns=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},kl=class extends ns{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,y=(-1-p)*m+(1.5+p)*v+.5*d,S=p*m-p*v;for(let x=0;x!==o;++x)r[x]=g*a[h+x]+_*a[c+x]+y*a[l+x]+S*a[u+x];return r}},Vl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Gl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hl=class extends ns{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(s-t),v=1-d;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*d;return r}let f=2*o,p=e-1;for(let d=0;d!==o;++d){let v=a[c+d],m=a[l+d],g=p*f+2*d,_=u[g],y=u[g+1],S=e*f+2*d,x=h[S],M=h[S+1],E=O1(n,t,_,x,s);r[d]=Ng(E,v,y,M,m)}return r}};function Ng(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function U1(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function O1(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=Ng(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=U1(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=rr(t,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:rr(e.times,Array),values:rr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),ul(e.settings)&&(n.settings={inTangents:rr(e.settings.inTangents,Array),outTangents:rr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Gl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Vl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new kl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Le("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;ul(this.settings)&&(Cm(this.settings.inTangents,e),Cm(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;ul(this.settings)&&(Rm(this.settings.inTangents,e),Rm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(De("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(De("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){De("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){De("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Tx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){De("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let d=t[h+p];if(d!==t[u+p]||d!==t[f+p]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,ul(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Cm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Rm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}pn.prototype.ValueTypeName="",pn.prototype.TimeBufferType=Float32Array,pn.prototype.ValueBufferType=Float32Array,pn.prototype.DefaultInterpolation=2301;var Zi=class extends pn{constructor(e,t,n){super(e,t,n)}};Zi.prototype.ValueTypeName="bool",Zi.prototype.ValueBufferType=Array,Zi.prototype.DefaultInterpolation=2300,Zi.prototype.InterpolantFactoryMethodLinear=void 0,Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wl=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};Wl.prototype.ValueTypeName="color";var ql=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};ql.prototype.ValueTypeName="number";var jl=class extends ns{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pt.slerpFlat(r,0,a,c-o,a,c,l);return r}},ka=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new jl(this.times,this.values,this.getValueSize(),e)}};ka.prototype.ValueTypeName="quaternion",ka.prototype.InterpolantFactoryMethodSmooth=void 0;var Ji=class extends pn{constructor(e,t,n){super(e,t,n)}};Ji.prototype.ValueTypeName="string",Ji.prototype.ValueBufferType=Array,Ji.prototype.DefaultInterpolation=2300,Ji.prototype.InterpolantFactoryMethodLinear=void 0,Ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Xl=class extends pn{constructor(e,t,n,s){super(e,t,n,s)}};Xl.prototype.ValueTypeName="vector";var Yl=class{constructor(e,t,n){let s=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Dg=new Yl,$l=class{constructor(e){this.manager=e!==void 0?e:Dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};$l.DEFAULT_MATERIAL_NAME="__DEFAULT";var tR=new ke,nR=new P,iR=new P;var dl=new P,pl=new Pt,Jn=new P,xr=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dl,pl,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Jn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(dl,pl,Jn),Jn.x===1&&Jn.y===1&&Jn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dl,pl,Jn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},$i=new P,Pm=new ce,Im=new ce,sn=class extends xr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*cr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*ar*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*cr*Math.atan(Math.tan(.5*ar*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){$i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set($i.x,$i.y).multiplyScalar(-e/$i.z),$i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set($i.x,$i.y).multiplyScalar(-e/$i.z)}getViewSize(e,t){return this.getViewBounds(e,Pm,Im),t.subVectors(Im,Pm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*ar*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Zl=class extends xr{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var sR=new ke,rR=new ke,aR=new ke;var Sr=class extends fn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new sn(-90,1,e,t);s.layers=this.layers,this.add(s);let r=new sn(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new sn(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new sn(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new sn(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new sn(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;m=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Jl=class extends sn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var oR=new P,lR=new Pt,cR=new P,hR=new P,uR=new P;var dR=new P,pR=new Pt,fR=new P,mR=new P;var z1=new RegExp("[\\[\\]\\.:\\/]","g"),Rd="[^\\[\\]\\.:\\/]",k1="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",V1=/((?:WC+[\/:])*)/.source.replace("WC",Rd),G1=/(WCOD+)?/.source.replace("WCOD",k1),H1=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rd),W1=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rd),q1=new RegExp("^"+V1+G1+H1+W1+"$"),j1=["material","materials","bones","map"],pu=class{constructor(e,t,n){let s=n||pt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},pt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(z1,"")}static parseTrackName(e){let t=q1.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);j1.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Le("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void De("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void De("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void De("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void De("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void De("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void De("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void De("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[s];if(a===void 0)return void De("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+s+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void De("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pt.Composite=pu,pt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},pt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},pt.prototype.GetterByBindingType=[pt.prototype._getValue_direct,pt.prototype._getValue_array,pt.prototype._getValue_arrayElement,pt.prototype._getValue_toArray],pt.prototype.SetterByBindingTypeAndVersioning=[[pt.prototype._setValue_direct,pt.prototype._setValue_direct_setNeedsUpdate,pt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_array,pt.prototype._setValue_array_setNeedsUpdate,pt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_arrayElement,pt.prototype._setValue_arrayElement_setNeedsUpdate,pt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pt.prototype._setValue_fromArray,pt.prototype._setValue_fromArray_setNeedsUpdate,pt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gR=new Float32Array(1);var Lm=new ke,Va=class{constructor(e,t,n=0,s=1/0){this.ray=new Ki(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new ur,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):De("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Lm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Lm),this}intersectObject(e,t=!0,n=[]){return fu(e,this,n,t),n.sort(Nm),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)fu(e[s],this,n,t);return n.sort(Nm),n}};function Nm(i,e){return i.distance-e.distance}function fu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)fu(r[a],e,t,!0)}}var Fd=class Fd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Fd.prototype.isMatrix2=!0;var mu=Fd,vR=new ce;var _R=new P,yR=new P,xR=new P,SR=new P,MR=new P,bR=new P,wR=new P;var TR=new P;var ER=new P,AR=new ke,CR=new ke;var RR=new P,PR=new We,IR=new We;var LR=new P,NR=new P,DR=new P;var FR=new P,BR=new xr;var UR=new ln;var OR=new P;function Pd(i,e,t,n){let s=X1(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/s.components*s.byteLength;case 1030:case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function X1(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Le("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function t0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $1(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,n));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,r),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],p=c[u];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let p=c[u];i.bufferSubData(o,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}a.clearUpdateRanges()}a.onUploadCallback()})(s.buffer,t,n),s.version=t.version}}}}var Z1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,J1=`#ifdef USE_ALPHAHASH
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
#endif`,K1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nS=`#ifdef USE_AOMAP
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
#endif`,iS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sS=`#ifdef USE_BATCHING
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
#endif`,rS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,aS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,oS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cS=`#ifdef USE_IRIDESCENCE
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
#endif`,hS=`#ifdef USE_BUMPMAP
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
#endif`,uS=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,_S=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,yS=`#define PI 3.141592653589793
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
} // validated`,xS=`vec3 transformedNormal = objectNormal;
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
#endif`,SS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,MS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bS=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,TS="gl_FragColor = linearToOutputTexel( gl_FragColor );",ES=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AS=`#ifdef USE_ENVMAP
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
#endif`,CS=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RS=`#ifdef USE_ENVMAP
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
#endif`,PS=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IS=`#ifdef USE_ENVMAP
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
#endif`,LS=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NS=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DS=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,FS=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BS=`#ifdef USE_GRADIENTMAP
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
}`,US=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,OS=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kS=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,VS=`#ifdef USE_ENVMAP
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
#endif`,GS=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,WS=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qS=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jS=`PhysicalMaterial material;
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
#endif`,XS=`uniform sampler2D dfgLUT;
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
}`,YS=`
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
#endif`,$S=`#if defined( RE_IndirectDiffuse )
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
#endif`,ZS=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,JS=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,KS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QS=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rM=`#if defined( USE_POINTS_UV )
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
#endif`,aM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,oM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cM=`#if defined( USE_MORPHCOLORS )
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
#endif`,hM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uM=`#ifdef USE_MORPHTARGETS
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
#endif`,dM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,_M=`#ifdef USE_NORMALMAP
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
#endif`,yM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,SM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,TM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,EM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,CM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DM=`float getShadowMask() {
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
}`,FM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BM=`#ifdef USE_SKINNING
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
#endif`,UM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,OM=`#ifdef USE_SKINNING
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
#endif`,zM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GM=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HM=`#ifdef USE_TRANSMISSION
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
#endif`,WM=`#ifdef USE_TRANSMISSION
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
#endif`,qM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$M=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZM=`uniform sampler2D t2D;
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
}`,JM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,KM=`uniform float backgroundBlurriness;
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
}`,QM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tb=`#include <common>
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
}`,nb=`#if DEPTH_PACKING == 3200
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
}`,ib=`#define DISTANCE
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
}`,sb=`#define DISTANCE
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
}`,rb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ab=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ob=`uniform float scale;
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
}`,lb=`uniform vec3 diffuse;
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
}`,cb=`#include <common>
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
}`,hb=`uniform vec3 diffuse;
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
}`,ub=`#define LAMBERT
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
}`,db=`#define LAMBERT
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
}`,pb=`#define MATCAP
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
}`,fb=`#define MATCAP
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
}`,mb=`#define NORMAL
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
}`,gb=`#define NORMAL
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
}`,vb=`#define PHONG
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
}`,_b=`#define PHONG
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
}`,yb=`#define STANDARD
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
}`,xb=`#define STANDARD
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
}`,Sb=`#define TOON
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
}`,Mb=`#define TOON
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
}`,bb=`uniform float size;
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
}`,wb=`uniform vec3 diffuse;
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
}`,Tb=`#include <common>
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
}`,Eb=`uniform vec3 color;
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
}`,Ab=`uniform float rotation;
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
}`,Cb=`uniform vec3 diffuse;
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
}`,Xe={alphahash_fragment:Z1,alphahash_pars_fragment:J1,alphamap_fragment:K1,alphamap_pars_fragment:Q1,alphatest_fragment:eS,alphatest_pars_fragment:tS,aomap_fragment:nS,aomap_pars_fragment:iS,batching_pars_vertex:sS,batching_vertex:rS,begin_vertex:aS,beginnormal_vertex:oS,bsdfs:lS,iridescence_fragment:cS,bumpmap_pars_fragment:hS,clipping_planes_fragment:uS,clipping_planes_pars_fragment:dS,clipping_planes_pars_vertex:pS,clipping_planes_vertex:fS,color_fragment:mS,color_pars_fragment:gS,color_pars_vertex:vS,color_vertex:_S,common:yS,defaultnormal_vertex:xS,displacementmap_pars_vertex:SS,displacementmap_vertex:MS,emissivemap_fragment:bS,emissivemap_pars_fragment:wS,colorspace_fragment:TS,colorspace_pars_fragment:ES,envmap_fragment:AS,envmap_common_pars_fragment:CS,envmap_pars_fragment:RS,envmap_pars_vertex:PS,envmap_physical_pars_fragment:VS,envmap_vertex:IS,fog_vertex:LS,fog_pars_vertex:NS,fog_fragment:DS,fog_pars_fragment:FS,gradientmap_pars_fragment:BS,lightmap_pars_fragment:US,lights_lambert_fragment:OS,lights_lambert_pars_fragment:zS,lights_pars_begin:kS,lights_toon_fragment:GS,lights_toon_pars_fragment:HS,lights_phong_fragment:WS,lights_phong_pars_fragment:qS,lights_physical_fragment:jS,lights_physical_pars_fragment:XS,lights_fragment_begin:YS,lights_fragment_maps:$S,lights_fragment_end:ZS,lightprobes_pars_fragment:JS,logdepthbuf_fragment:KS,logdepthbuf_pars_fragment:QS,logdepthbuf_pars_vertex:eM,logdepthbuf_vertex:tM,map_fragment:nM,map_pars_fragment:iM,map_particle_fragment:sM,map_particle_pars_fragment:rM,metalnessmap_fragment:aM,metalnessmap_pars_fragment:oM,morphinstance_vertex:lM,morphcolor_vertex:cM,morphnormal_vertex:hM,morphtarget_pars_vertex:uM,morphtarget_vertex:dM,normal_fragment_begin:pM,normal_fragment_maps:fM,normal_pars_fragment:mM,normal_pars_vertex:gM,normal_vertex:vM,normalmap_pars_fragment:_M,clearcoat_normal_fragment_begin:yM,clearcoat_normal_fragment_maps:xM,clearcoat_pars_fragment:SM,iridescence_pars_fragment:MM,opaque_fragment:bM,packing:wM,premultiplied_alpha_fragment:TM,project_vertex:EM,dithering_fragment:AM,dithering_pars_fragment:CM,roughnessmap_fragment:RM,roughnessmap_pars_fragment:PM,shadowmap_pars_fragment:IM,shadowmap_pars_vertex:LM,shadowmap_vertex:NM,shadowmask_pars_fragment:DM,skinbase_vertex:FM,skinning_pars_vertex:BM,skinning_vertex:UM,skinnormal_vertex:OM,specularmap_fragment:zM,specularmap_pars_fragment:kM,tonemapping_fragment:VM,tonemapping_pars_fragment:GM,transmission_fragment:HM,transmission_pars_fragment:WM,uv_pars_fragment:qM,uv_pars_vertex:jM,uv_vertex:XM,worldpos_vertex:YM,background_vert:$M,background_frag:ZM,backgroundCube_vert:JM,backgroundCube_frag:KM,cube_vert:QM,cube_frag:eb,depth_vert:tb,depth_frag:nb,distance_vert:ib,distance_frag:sb,equirect_vert:rb,equirect_frag:ab,linedashed_vert:ob,linedashed_frag:lb,meshbasic_vert:cb,meshbasic_frag:hb,meshlambert_vert:ub,meshlambert_frag:db,meshmatcap_vert:pb,meshmatcap_frag:fb,meshnormal_vert:mb,meshnormal_frag:gb,meshphong_vert:vb,meshphong_frag:_b,meshphysical_vert:yb,meshphysical_frag:xb,meshtoon_vert:Sb,meshtoon_frag:Mb,points_vert:bb,points_frag:wb,shadow_vert:Tb,shadow_frag:Eb,sprite_vert:Ab,sprite_frag:Cb},ge={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new ce(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new ce(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},ci={basic:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:Xe.meshbasic_vert,fragmentShader:Xe.meshbasic_frag},lambert:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:Xe.meshlambert_vert,fragmentShader:Xe.meshlambert_frag},phong:{uniforms:Jt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphong_vert,fragmentShader:Xe.meshphong_frag},standard:{uniforms:Jt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag},toon:{uniforms:Jt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new We(0)}}]),vertexShader:Xe.meshtoon_vert,fragmentShader:Xe.meshtoon_frag},matcap:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:Xe.meshmatcap_vert,fragmentShader:Xe.meshmatcap_frag},points:{uniforms:Jt([ge.points,ge.fog]),vertexShader:Xe.points_vert,fragmentShader:Xe.points_frag},dashed:{uniforms:Jt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Xe.linedashed_vert,fragmentShader:Xe.linedashed_frag},depth:{uniforms:Jt([ge.common,ge.displacementmap]),vertexShader:Xe.depth_vert,fragmentShader:Xe.depth_frag},normal:{uniforms:Jt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:Xe.meshnormal_vert,fragmentShader:Xe.meshnormal_frag},sprite:{uniforms:Jt([ge.sprite,ge.fog]),vertexShader:Xe.sprite_vert,fragmentShader:Xe.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Xe.background_vert,fragmentShader:Xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:Xe.backgroundCube_vert,fragmentShader:Xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Xe.cube_vert,fragmentShader:Xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Xe.equirect_vert,fragmentShader:Xe.equirect_frag},distance:{uniforms:Jt([ge.common,ge.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Xe.distance_vert,fragmentShader:Xe.distance_frag},shadow:{uniforms:Jt([ge.lights,ge.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:Xe.shadow_vert,fragmentShader:Xe.shadow_frag}};ci.physical={uniforms:Jt([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new ce(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new ce},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new ce},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:Xe.meshphysical_vert,fragmentShader:Xe.meshphysical_frag};var dc={r:0,b:0,g:0},Rb=new ke,n0=new Oe;function Pb(i,e,t,n,s,r){let a=new We(0),o,l,c=s===!0?0:1,h=null,u=0,f=null;function p(v){let m=v.isScene===!0?v.background:null;if(m&&m.isTexture){let g=v.backgroundBlurriness>0;m=e.get(m,g)}return m}function d(v,m){v.getRGB(dc,Cd(i)),t.buffers.color.setClear(dc.r,dc.g,dc.b,m,r)}return{getClearColor:function(){return a},setClearColor:function(v,m=1){a.set(v),c=m,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(a,c)},render:function(v){let m=!1,g=p(v);g===null?d(a,c):g&&g.isColor&&(d(g,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,m){let g=p(m);g&&g.isCubeTexture?(l===void 0&&(l=new Bt(new Cn(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Rs(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:Zt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rb.makeRotationFromEuler(m.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(n0),l.material.toneMapped=et.getTransfer(g.colorSpace)!==ht,h===g&&u===g.version&&f===i.toneMapping||(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new Bt(new ii(2,2),new si({name:"BackgroundMaterial",uniforms:Rs(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,o.material.toneMapped=et.getTransfer(g.colorSpace)!==ht,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),h===g&&u===g.version&&f===i.toneMapping||(o.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function Ib(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let _=[],y=[],S=[];for(let x=0;x<t;x++)_[x]=0,y[x]=0,S[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:S,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let _=0,y=g.length;_<y;_++)g[_]=0}function u(g){f(g,0)}function f(g,_){let y=r.newAttributes,S=r.enabledAttributes,x=r.attributeDivisors;y[g]=1,S[g]===0&&(i.enableVertexAttribArray(g),S[g]=1),x[g]!==_&&(i.vertexAttribDivisor(g,_),x[g]=_)}function p(){let g=r.newAttributes,_=r.enabledAttributes;for(let y=0,S=_.length;y<S;y++)_[y]!==g[y]&&(i.disableVertexAttribArray(y),_[y]=0)}function d(g,_,y,S,x,M,E){E===!0?i.vertexAttribIPointer(g,_,y,x,M):i.vertexAttribPointer(g,_,y,S,x,M)}function v(){m(),a=!0,r!==s&&(r=s,o(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(g,_,y,S,x){let M=!1,E=(function(C,N,R,j){let U=j.wireframe===!0,D=n[N.id];D===void 0&&(D={},n[N.id]=D);let k=C.isInstancedMesh===!0?C.id:0,O=D[k];O===void 0&&(O={},D[k]=O);let B=O[R.id];B===void 0&&(B={},O[R.id]=B);let z=B[U];return z===void 0&&(z=c(i.createVertexArray()),B[U]=z),z})(g,S,y,_);r!==E&&(r=E,o(r.object)),M=(function(C,N,R,j){let U=r.attributes,D=N.attributes,k=0,O=R.getAttributes();for(let B in O)if(O[B].location>=0){let z=U[B],q=D[B];if(q===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),z===void 0||z.attribute!==q||q&&z.data!==q.data)return!0;k++}return r.attributesNum!==k||r.index!==j})(g,S,y,x),M&&(function(C,N,R,j){let U={},D=N.attributes,k=0,O=R.getAttributes();for(let B in O)if(O[B].location>=0){let z=D[B];z===void 0&&(B==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),B==="instanceColor"&&C.instanceColor&&(z=C.instanceColor));let q={};q.attribute=z,z&&z.data&&(q.data=z.data),U[B]=q,k++}r.attributes=U,r.attributesNum=k,r.index=j})(g,S,y,x),x!==null&&e.update(x,i.ELEMENT_ARRAY_BUFFER),(M||a)&&(a=!1,(function(C,N,R,j){h();let U=j.attributes,D=R.getAttributes(),k=N.defaultAttributeValues;for(let O in D){let B=D[O];if(B.location>=0){let z=U[O];if(z===void 0&&(O==="instanceMatrix"&&C.instanceMatrix&&(z=C.instanceMatrix),O==="instanceColor"&&C.instanceColor&&(z=C.instanceColor)),z!==void 0){let q=z.normalized,Y=z.itemSize,oe=e.get(z);if(oe===void 0)continue;let he=oe.buffer,W=oe.type,le=oe.bytesPerElement,J=W===i.INT||W===i.UNSIGNED_INT||z.gpuType===Du;if(z.isInterleavedBufferAttribute){let re=z.data,ue=re.isInterleavedBuffer===!0?re.stride:re.itemSize,ae=z.offset;if(re.isInstancedInterleavedBuffer||re.isInstancedBufferAttribute){for(let Ae=0;Ae<B.locationSize;Ae++)f(B.location+Ae,re.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Ae=0;Ae<B.locationSize;Ae++)u(B.location+Ae);i.bindBuffer(i.ARRAY_BUFFER,he);for(let Ae=0;Ae<B.locationSize;Ae++)d(B.location+Ae,Y/B.locationSize,W,q,ue*le,(ae+Y/B.locationSize*Ae)*le,J)}else{if(z.isInstancedBufferAttribute){for(let re=0;re<B.locationSize;re++)f(B.location+re,z.meshPerAttribute);C.isInstancedMesh!==!0&&j._maxInstanceCount===void 0&&(j._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let re=0;re<B.locationSize;re++)u(B.location+re);i.bindBuffer(i.ARRAY_BUFFER,he);for(let re=0;re<B.locationSize;re++)d(B.location+re,Y/B.locationSize,W,q,Y*le,Y/B.locationSize*re*le,J)}}else if(k!==void 0){let q=k[O];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(B.location,q);break;case 3:i.vertexAttrib3fv(B.location,q);break;case 4:i.vertexAttrib4fv(B.location,q);break;default:i.vertexAttrib1fv(B.location,q)}}}}p()})(g,_,y,S),x!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let _=n[g];for(let y in _){let S=_[y];for(let x in S){let M=S[x];for(let E in M)l(M[E].object),delete M[E];delete S[x]}}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let y in _){let S=_[y];for(let x in S){let M=S[x];for(let E in M)l(M[E].object),delete M[E];delete S[x]}}delete n[g.id]},releaseStatesOfObject:function(g){for(let _ in n){let y=n[_],S=g.isInstancedMesh===!0?g.id:0,x=y[S];if(x!==void 0){for(let M in x){let E=x[M];for(let C in E)l(E[C].object),delete E[C];delete x[M]}delete y[S],Object.keys(y).length===0&&delete n[_]}}},releaseStatesOfProgram:function(g){for(let _ in n){let y=n[_];for(let S in y){let x=y[S];if(x[g.id]===void 0)continue;let M=x[g.id];for(let E in M)l(M[E].object),delete M[E];delete x[g.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function Lb(i,e,t){let n;this.setMode=function(s){n=s},this.render=function(s,r){i.drawArrays(n,s,r),t.update(r,n,1)},this.renderInstances=function(s,r,a){a!==0&&(i.drawArraysInstanced(n,s,r,a),t.update(r,n,a))},this.renderMultiDraw=function(s,r,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,r,0,a);let o=0;for(let l=0;l<a;l++)o+=r[l];t.update(o,n,1)}}function Nb(i,e,t,n){let s;function r(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(Le("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Le("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Le("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(h){return h===Ri||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===oi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==kn&&h!==Ci&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function Db(i){let e=this,t=null,n=0,s=!1,r=!1,a=new on,o=new Oe,l={value:null,needsUpdate:!1};function c(h,u,f,p){let d=h!==null?h.length:0,v=null;if(d!==0){if(v=l.value,p!==!0||v===null){let m=f+4*d,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,y=f;_!==d;++_,y+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,d=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!v)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=r?0:n,_=4*g,y=m.clippingState||null;l.value=y,y=c(p,u,_,f);for(let S=0;S!==_;++S)y[S]=t[S];m.clippingState=y,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=g}}}n0.set(-1,0,0,0,1,0,0,0,1);var Za=class extends mn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ca(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Cn(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Zt,blending:ws});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),o=t.minFilter;return t.minFilter===ss&&(t.minFilter=Rn),new Sr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var Fb=new P,Bb=new We,fc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Sr(1,10,null),this._boxMesh=new Bt(new Cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Fb}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(Bb));let m=new Sr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ug(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Bg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,wd(e))}_fromTexture(e,t){e.mapping===Wa||e.mapping===Tr?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fg(e,!1,!1),n=Math.log2(e)-3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fg(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Wa||e.mapping===Tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ug()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Bg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ub(),this._integrationMaterial=Ob());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/16);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-3)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zb());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Fg(i,e,t){return new Za(i,{minFilter:ss,generateMipmaps:e,type:oi,colorSpace:hc,depthBuffer:t})}function Ja(i,e,t){return new si({name:i,uniforms:e,vertexShader:Xe.cube_vert,fragmentShader:t,side:Zt,blending:ws,depthTest:!1,depthWrite:!1})}function Ub(){return Ja("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function Ob(){return Ja("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function zb(){return Ja("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Bg(){return Ja("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ug(){return Ja("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kb(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,l){return l===ec?o.mapping=Wa:l===tc&&(o.mapping=Tr),o}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===ec||h===tc,f=h===Wa||h===Tr;if(u||f){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new fc(i)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return u&&v&&v.height>0||f&&v&&(function(m){let g=0,_=6;for(let y=0;y<_;y++)m[y]!==void 0&&g++;return g===_})(v)?(n===null&&(n=new fc(i)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",a),p.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===ec||h===tc){if(e.has(c))return s(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new Za(u.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",r),s(f.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function Vb(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&pa("WebGLRenderer: "+n+" extension not supported."),s}}}function Gb(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",o),delete s[h.id],a.unregister(h);let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,p=0;if(f===void 0)return;let d=u!==null?u.array.length:f.array.length/3-1,v=new(f.count>=65535?Ma:Sa)(6*Math.ceil(d/3),1),m=v.array;if(u!==null){let _=u.array;p=u.version;for(let y=0,S=0;y<d;y+=3){let x=_[y+0],M=_[y+1],E=_[y+2];m[S++]=x,m[S++]=M,m[S++]=M,m[S++]=E,m[S++]=E,m[S++]=x}}else{p=f.version;for(let _=0,y=0;_<d;_+=3){let S=_+0,x=_+1,M=_+2;m[y++]=S,m[y++]=x,m[y++]=x,m[y++]=M,m[y++]=M,m[y++]=S}}v.version=p;let g=r.get(h);g&&e.remove(g),r.set(h,v)}return{get:function(h,u){return s[u.id]!==void 0||(u.addEventListener("dispose",o),s[u.id]=new WeakRef(u),a.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)},dispose:function(){for(let h in s){let u=s[h].deref();u!==void 0&&l(u)}}}}function Hb(i,e,t){let n,s,r;this.setMode=function(a){n=a},this.setIndex=function(a){s=a.type,r=a.bytesPerElement},this.render=function(a,o){i.drawElements(n,o,s,a*r),t.update(o,n,1)},this.renderInstances=function(a,o,l){l!==0&&(i.drawElementsInstanced(n,o,s,a*r,l),t.update(o,n,l))},this.renderMultiDraw=function(a,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,s,a,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];t.update(c,n,1)}}function Wb(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,s){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=s*(t/3);break;case i.LINES:e.lines+=s*(t/2);break;case i.LINE_STRIP:e.lines+=s*(t-1);break;case i.LINE_LOOP:e.lines+=s*t;break;case i.POINTS:e.points+=s*t;break;default:De("WebGLInfo: Unknown draw mode:",n)}}}}function qb(i,e,t){let n=new WeakMap,s=new ct;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,d=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),d===!0&&(_=3);let y=a.attributes.position.count*_,S=1;y>e.maxTextureSize&&(S=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let x=new Float32Array(y*S*4*h),M=new ya(x,y,S,h);M.type=Ci,M.needsUpdate=!0;let E=4*_;for(let C=0;C<h;C++){let N=v[C],R=m[C],j=g[C],U=y*S*4*C;for(let D=0;D<N.count;D++){let k=D*E;f===!0&&(s.fromBufferAttribute(N,D),x[U+k+0]=s.x,x[U+k+1]=s.y,x[U+k+2]=s.z,x[U+k+3]=0),p===!0&&(s.fromBufferAttribute(R,D),x[U+k+4]=s.x,x[U+k+5]=s.y,x[U+k+6]=s.z,x[U+k+7]=0),d===!0&&(s.fromBufferAttribute(j,D),x[U+k+8]=s.x,x[U+k+9]=s.y,x[U+k+10]=s.z,x[U+k+11]=j.itemSize===4?s.w:1)}}u={count:h,texture:M,size:new ce(y,S)},n.set(a,u),a.addEventListener("dispose",function C(){M.dispose(),n.delete(a),a.removeEventListener("dispose",C)})}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let d=0;d<l.length;d++)f+=l[d];let p=a.morphTargetsRelative?1:1-f;o.getUniforms().setValue(i,"morphTargetBaseInfluence",p),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function jb(i,e,t,n,s){let r=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=s.render.frame,c=o.geometry,h=e.get(o,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),r.get(o)!==l&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h},dispose:function(){r=new WeakMap}}}var Xb={[Au]:"LINEAR_TONE_MAPPING",[Cu]:"REINHARD_TONE_MAPPING",[Ru]:"CINEON_TONE_MAPPING",[Pu]:"ACES_FILMIC_TONE_MAPPING",[Lu]:"AGX_TONE_MAPPING",[Nu]:"NEUTRAL_TONE_MAPPING",[Iu]:"CUSTOM_TONE_MAPPING"};function Yb(i,e,t,n,s,r){let a=new mn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new ft;h.setAttribute("position",new Ce([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ce([0,2,0,0,2,0],2));let u=new Ul({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Bt(h,u),p=new Zl(-1,1,1,-1,0,1),d,v=null,m=null,g=!1,_=null,y=[],S=!1;this.setSize=function(x,M){a.setSize(x,M),o!==null&&o.setSize(x,M),l!==null&&l.setSize(x,M);for(let E=0;E<y.length;E++){let C=y[E];C.setSize&&C.setSize(x,M)}},this.setEffects=function(x){y=x,S=y.length>0&&y[0].isRenderPass===!0;let M=a.width,E=a.height;y.length>0&&o===null&&(o=new mn(M,E,{type:oi,depthBuffer:!1,stencilBuffer:!1}),l=new mn(M,E,{type:oi,depthBuffer:!1,stencilBuffer:!1}));let C=s===!0&&y.some(N=>N.needsDepthTexture===!0);C!==(a.depthTexture!==null)&&(C===!0&&c===null&&(c=new Ai(M,E),r===!0&&(c.format=as,c.type=Ts)),a.dispose(),a.depthTexture=C?c:null,a.resolveDepthBuffer=C,a.storeMultisampledDepthBuffer=C);for(let N=0;N<y.length;N++){let R=y[N];R.setSize&&R.setSize(M,E),C&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(x,M){if(g||x.toneMapping===ai&&y.length===0)return!1;if(_=M,M!==null){let E=M.width,C=M.height;a.width===E&&a.height===C||this.setSize(E,C)}return S===!1&&x.setRenderTarget(a),d=x.toneMapping,x.toneMapping=ai,!0},this.hasRenderPass=function(){return S},this.end=function(x,M){x.toneMapping=d,g=!0;let E=a,C=o;for(let N=0;N<y.length;N++){let R=y[N];R.enabled!==!1&&(R.render(x,C,E,M),R.needsSwap!==!1&&(E=C,C=C===o?l:o))}if(v!==x.outputColorSpace||m!==x.toneMapping){v=x.outputColorSpace,m=x.toneMapping,u.defines={},et.getTransfer(v)===ht&&(u.defines.SRGB_TRANSFER="");let N=Xb[m];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(_),x.render(f,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var i0=new rn,s0=new Ai(1,1),r0=new Ra(1),a0=new ya,o0=new gl,l0=new Ca,Og=[],zg=[],kg=new Float32Array(16),Vg=new Float32Array(9),Gg=new Float32Array(4);function Rr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Og[s];if(r===void 0&&(r=new Float32Array(s),Og[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function gc(i,e){let t=zg[e];t===void 0&&(t=new Int32Array(e),zg[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $b(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zb(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function Jb(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function Kb(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function Qb(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Gg.set(n),i.uniformMatrix2fv(this.addr,!1,Gg),Ot(t,n)}}function ew(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;Vg.set(n),i.uniformMatrix3fv(this.addr,!1,Vg),Ot(t,n)}}function tw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;kg.set(n),i.uniformMatrix4fv(this.addr,!1,kg),Ot(t,n)}}function nw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function sw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function rw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function aw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function ow(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function lw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function cw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function vc(i){return i.version===0&&(i.compareFunction=xd,i.needsUpdate=!0),i}function hw(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_2D_SHADOW?vc(s0):i0,t.setTexture2D(e||r,s)}function uw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||o0,s)}function dw(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_CUBE_SHADOW?vc(r0):l0,t.setTextureCube(e||r,s)}function pw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||a0,s)}function fw(i){switch(i){case 5126:return $b;case 35664:return Zb;case 35665:return Jb;case 35666:return Kb;case 35674:return Qb;case 35675:return ew;case 35676:return tw;case 5124:case 35670:return nw;case 35667:case 35671:return iw;case 35668:case 35672:return sw;case 35669:case 35673:return rw;case 5125:return aw;case 36294:return ow;case 36295:return lw;case 36296:return cw;case 35678:case 36198:case 36298:case 36306:case 35682:return hw;case 35679:case 36299:case 36307:return uw;case 35680:case 36300:case 36308:case 36293:return dw;case 36289:case 36303:case 36311:case 36292:return pw}}function mw(i,e){i.uniform1fv(this.addr,e)}function gw(i,e){let t=Rr(e,this.size,2);i.uniform2fv(this.addr,t)}function vw(i,e){let t=Rr(e,this.size,3);i.uniform3fv(this.addr,t)}function _w(i,e){let t=Rr(e,this.size,4);i.uniform4fv(this.addr,t)}function yw(i,e){let t=Rr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xw(i,e){let t=Rr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Sw(i,e){let t=Rr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mw(i,e){i.uniform1iv(this.addr,e)}function bw(i,e){i.uniform2iv(this.addr,e)}function ww(i,e){i.uniform3iv(this.addr,e)}function Tw(i,e){i.uniform4iv(this.addr,e)}function Ew(i,e){i.uniform1uiv(this.addr,e)}function Aw(i,e){i.uniform2uiv(this.addr,e)}function Cw(i,e){i.uniform3uiv(this.addr,e)}function Rw(i,e){i.uniform4uiv(this.addr,e)}function Pw(i,e,t){let n=this.cache,s=e.length,r=gc(t,s),a;Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r)),a=this.type===i.SAMPLER_2D_SHADOW?vc(s0):i0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Iw(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||o0,r[a])}function Lw(i,e,t){let n=this.cache,s=e.length,r=gc(t,s),a;Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r)),a=this.type===i.SAMPLER_CUBE_SHADOW?vc(r0):l0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function Nw(i,e,t){let n=this.cache,s=e.length,r=gc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||a0,r[a])}function Dw(i){switch(i){case 5126:return mw;case 35664:return gw;case 35665:return vw;case 35666:return _w;case 35674:return yw;case 35675:return xw;case 35676:return Sw;case 5124:case 35670:return Mw;case 35667:case 35671:return bw;case 35668:case 35672:return ww;case 35669:case 35673:return Tw;case 5125:return Ew;case 36294:return Aw;case 36295:return Cw;case 36296:return Rw;case 35678:case 36198:case 36298:case 36306:case 35682:return Pw;case 35679:case 36299:case 36307:return Iw;case 35680:case 36300:case 36308:case 36293:return Lw;case 36289:case 36303:case 36311:case 36292:return Nw}}var Od=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fw(t.type)}},zd=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Dw(t.type)}},kd=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Bd=/(\w+)(\])?(\[|\.)?/g;function Hg(i,e){i.seq.push(e),i.map[e.id]=e}function Fw(i,e,t){let n=i.name,s=n.length;for(Bd.lastIndex=0;;){let r=Bd.exec(n),a=Bd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===s){Hg(t,c===void 0?new Od(o,i,e):new zd(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new kd(o),Hg(t,h)),t=h}}}var Cr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a);Fw(o,e.getUniformLocation(t,o.name),this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function Wg(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Bw=0;function Uw(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var qg=new Oe;function Ow(i){et._getMatrix(qg,et.workingColorSpace,i);let e=`mat3( ${qg.elements.map(t=>t.toFixed(4))} )`;switch(et.getTransfer(i)){case vd:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return Le("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jg(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Uw(i.getShaderSource(e),a)}return s}function zw(i,e){let t=Ow(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kw={[Au]:"Linear",[Cu]:"Reinhard",[Ru]:"Cineon",[Pu]:"ACESFilmic",[Lu]:"AgX",[Nu]:"Neutral",[Iu]:"Custom"};function Vw(i,e){let t=kw[e];return t===void 0?(Le("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var pc=new P;function Gw(){return et.getLuminanceCoefficients(pc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${pc.x.toFixed(4)}, ${pc.y.toFixed(4)}, ${pc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter($a).join(`
`)}function Ww(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qw(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function $a(i){return i!==""}function Xg(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yg(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jw=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vd(i){return i.replace(jw,Xw)}function Xw(i,e){let t=Xe[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vd(t)}var Yw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function $g(i){return i.replace(Yw,$w)}function $w(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Zg(i){let e=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var Zw={[Ga]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function Jw(i){return Zw[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Kw={[Tr]:"ENVMAP_MODE_REFRACTION"};function Qw(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Kw[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eT={[ig]:"ENVMAP_BLENDING_MULTIPLY",[sg]:"ENVMAP_BLENDING_MIX",[rg]:"ENVMAP_BLENDING_ADD"};function tT(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":eT[i.combine]||"ENVMAP_BLENDING_NONE"}function nT(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Jw(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Qw(t),u=tT(t),f=Hw(t),p=Ww(r),d=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($a).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter($a).join(`
`),m.length>0&&(m+=`
`)):(v=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter($a).join(`
`),m=[Zg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ai?"#define TONE_MAPPING":"",t.toneMapping!==ai?Xe.tonemapping_pars_fragment:"",t.toneMapping!==ai?Vw("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Xe.colorspace_pars_fragment,zw("linearToOutputTexel",t.outputColorSpace),Gw(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter($a).join(`
`)),a=Vd(a),a=Xg(a,t),a=Yg(a,t),o=Vd(o),o=Xg(o,t),o=Yg(o,t),a=$g(a),o=$g(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Sd?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,y=g+m+o,S=Wg(s,s.VERTEX_SHADER,_),x=Wg(s,s.FRAGMENT_SHADER,y);function M(R){if(i.debug.checkShaderErrors){let j=s.getProgramInfoLog(d)||"",U=s.getShaderInfoLog(S)||"",D=s.getShaderInfoLog(x)||"",k=j.trim(),O=U.trim(),B=D.trim(),z=!0,q=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,S,x);else{let Y=jg(s,S,"vertex"),oe=jg(s,x,"fragment");De("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+Y+`
`+oe)}else k!==""?Le("WebGLProgram: Program Info Log:",k):O!==""&&B!==""||(q=!1);q&&(R.diagnostics={runnable:z,programLog:k,vertexShader:{log:O,prefix:v},fragmentShader:{log:B,prefix:m}})}s.deleteShader(S),s.deleteShader(x),E=new Cr(s,d),C=qw(s,d)}let E,C;s.attachShader(d,S),s.attachShader(d,x),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d),this.getUniforms=function(){return E===void 0&&M(this),E},this.getAttributes=function(){return C===void 0&&M(this),C};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(d,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Bw++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=S,this.fragmentShader=x,this}var iT=0,Gd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Hd(e),t.set(e,n)),n}},Hd=class{constructor(e){this.id=iT++,this.code=e,this.usedTimes=0}};function sT(i){return i===Es||i===lc||i===cc}function rT(i,e,t,n,s,r){let a=new ur,o=new Gd,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,m,g,_,y){let S=g.fog,x=_.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?g.environment:null,E=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,C=e.get(d.envMap||M,E),N=f[d.type],R=n.precision;d.precision!==null&&(R=n.getMaxPrecision(d.precision),R!==d.precision&&Le("WebGLProgram.getParameters:",d.precision,"not supported, using",R,"instead."));let j=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,U=j!==void 0?j.length:0,D,k,O,B,z=0;if(x.morphAttributes.position!==void 0&&(z=1),x.morphAttributes.normal!==void 0&&(z=2),x.morphAttributes.color!==void 0&&(z=3),N){let At=ci[N];D=At.vertexShader,k=At.fragmentShader}else{D=d.vertexShader,k=d.fragmentShader;let At=o.getVertexShaderStage(d),jt=o.getFragmentShaderStage(d);o.update(d,At,jt),O=At.id,B=jt.id}let q=i.getRenderTarget(),Y=i.state.buffers.depth.getReversed(),oe=_.isInstancedMesh===!0,he=_.isBatchedMesh===!0,W=!!d.map,le=!!d.matcap,J=!!C,re=J&&C.isPMREMTexture===!0,ue=!!d.aoMap,ae=!!d.lightMap,Ae=!!d.bumpMap&&d.wireframe===!1,Ne=!!d.normalMap,Fe=!!d.displacementMap,ie=!!d.emissiveMap,de=!!d.metalnessMap,L=!!d.roughnessMap,Q=d.anisotropy>0,T=d.clearcoat>0,b=d.diffuseRoughness>0,I=d.dispersion>0,X=d.retroreflectivity>0,H=d.iridescence>0,Z=d.sheen>0,ne=d.transmission>0,F=Q&&!!d.anisotropyMap,te=T&&!!d.clearcoatMap,me=T&&!!d.clearcoatNormalMap,_e=T&&!!d.clearcoatRoughnessMap,se=b&&!!d.diffuseRoughnessMap,Ge=H&&!!d.iridescenceMap,xe=H&&!!d.iridescenceThicknessMap,be=Z&&!!d.sheenColorMap,ot=Z&&!!d.sheenRoughnessMap,tt=!!d.specularMap,ve=!!d.specularColorMap,Re=!!d.specularIntensityMap,je=ne&&!!d.transmissionMap,Et=ne&&!!d.thicknessMap,lt=!!d.gradientMap,yt=!!d.alphaMap,xt=d.alphaTest>0,Te=!!d.alphaHash,Ze=!!d.extensions,$e=ai;d.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||($e=i.toneMapping));let qt=re?C.isCompressedCubeTexture?C.image[0].mipmaps:C.mipmaps:null,kt={shaderID:N,shaderType:d.type,shaderName:d.name,vertexShader:D,fragmentShader:k,defines:d.defines,customVertexShaderID:O,customFragmentShaderID:B,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:R,batching:he,batchingColor:he&&_._colorsTexture!==null,instancing:oe,instancingColor:oe&&_.instanceColor!==null,instancingMorph:oe&&_.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:et.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:W,matcap:le,envMap:J,envMapMode:J&&C.mapping,envMapPMREM:re,envMapMaxLod:re?qt.length-1:null,envMapSize:re?qt[0].width:null,aoMap:ue,lightMap:ae,bumpMap:Ae,normalMap:Ne,displacementMap:Fe,emissiveMap:ie,normalMapObjectSpace:Ne&&d.normalMapType===gg,normalMapTangentSpace:Ne&&d.normalMapType===gd,packedNormalMap:Ne&&d.normalMapType===gd&&sT(d.normalMap.format),metalnessMap:de,roughnessMap:L,anisotropy:Q,anisotropyMap:F,clearcoat:T,clearcoatMap:te,clearcoatNormalMap:me,clearcoatRoughnessMap:_e,diffuseRoughness:b,diffuseRoughnessMap:se,dispersion:I,retroreflection:X,iridescence:H,iridescenceMap:Ge,iridescenceThicknessMap:xe,sheen:Z,sheenColorMap:be,sheenRoughnessMap:ot,specularMap:tt,specularColorMap:ve,specularIntensityMap:Re,transmission:ne,transmissionMap:je,thicknessMap:Et,gradientMap:lt,opaque:d.transparent===!1&&d.blending===Ha&&d.alphaToCoverage===!1,alphaMap:yt,alphaTest:xt,alphaHash:Te,combine:d.combine,mapUv:W&&p(d.map.channel),aoMapUv:ue&&p(d.aoMap.channel),lightMapUv:ae&&p(d.lightMap.channel),bumpMapUv:Ae&&p(d.bumpMap.channel),normalMapUv:Ne&&p(d.normalMap.channel),displacementMapUv:Fe&&p(d.displacementMap.channel),emissiveMapUv:ie&&p(d.emissiveMap.channel),metalnessMapUv:de&&p(d.metalnessMap.channel),roughnessMapUv:L&&p(d.roughnessMap.channel),anisotropyMapUv:F&&p(d.anisotropyMap.channel),clearcoatMapUv:te&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:me&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_e&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:se&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:Ge&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:be&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:ot&&p(d.sheenRoughnessMap.channel),specularMapUv:tt&&p(d.specularMap.channel),specularColorMapUv:ve&&p(d.specularColorMap.channel),specularIntensityMapUv:Re&&p(d.specularIntensityMap.channel),transmissionMapUv:je&&p(d.transmissionMap.channel),thicknessMapUv:Et&&p(d.thicknessMap.channel),alphaMapUv:yt&&p(d.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(Ne||Q),vertexNormals:!!x.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!x.attributes.uv&&(W||yt),fog:!!S,useFog:d.fog===!0,fogExp2:!!S&&S.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||x.attributes.normal===void 0&&Ne===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Y,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:U,morphTextureStride:z,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:y.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:W&&d.map.isVideoTexture===!0&&et.getTransfer(d.map.colorSpace)===ht,decodeVideoTextureEmissive:ie&&d.emissiveMap.isVideoTexture===!0&&et.getTransfer(d.emissiveMap.colorSpace)===ht,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ri,flipSided:d.side===Zt,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:Ze&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ze&&d.extensions.multiDraw===!0||he)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let m in d.defines)v.push(m),v.push(d.defines[m]);return d.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapPMREM),m.push(g.envMapMaxLod),m.push(g.envMapSize),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.diffuseRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.numSunLights),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numSunLightShadows),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.numLightProbeGrids),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(v,d),(function(m,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),m.push(a.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],m;if(v){let g=ci[v];m=Lg.clone(g.uniforms)}else m=d.uniforms;return m},acquireProgram:function(d,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new nT(i,v,d,s),c.push(m),h.set(v,m)),m},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){o.remove(d)},programs:c,dispose:function(){o.dispose()}}}function aT(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function oT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Jg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Kg(){let i=[],e=0,t=[],n=[],s=[];function r(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,f){let p=i[e];return p===void 0?(p={id:o.id,object:o,geometry:l,material:c,materialVariant:r(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:f},i[e]=p):(p.id=o.id,p.object=o,p.geometry=l,p.material=c,p.materialVariant=r(o),p.groupOrder=h,p.renderOrder=o.renderOrder,p.z=u,p.group=f),e++,p}return{opaque:t,transmissive:n,transparent:s,init:function(){e=0,t.length=0,n.length=0,s.length=0},push:function(o,l,c,h,u,f,p){p.reversedDepth===!0&&(u=-u);let d=a(o,l,c,h,u,f);c.transmission>0?n.push(d):c.transparent===!0?s.push(d):t.push(d)},unshift:function(o,l,c,h,u,f){let p=a(o,l,c,h,u,f);c.transmission>0?n.unshift(p):c.transparent===!0?s.unshift(p):t.unshift(p)},finish:function(){for(let o=e,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||oT),n.length>1&&n.sort(l||Jg),s.length>1&&s.sort(l||Jg)}}}function lT(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),s;return n===void 0?(s=new Kg,i.set(e,[s])):t>=n.length?(s=new Kg,n.push(s)):s=n[t],s},dispose:function(){i=new WeakMap}}}function cT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new We};break;case"SpotLight":t={position:new P,direction:new P,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new P,halfWidth:new P,halfHeight:new P}}return i[e.id]=t,t}}}function hT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ce,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var uT=0;function dT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pT(i){let e=new cT,t=hT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new P);let s=new P,r=new ke,a=new ke;return{setup:function(o){let l=0,c=0,h=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let u=0,f=0,p=0,d=0,v=0,m=0,g=0,_=0,y=0,S=0,x=0,M=0,E=0,C=0;o.sort(dT);for(let R=0,j=o.length;R<j;R++){let U=o[R],D=U.color,k=U.intensity,O=U.distance,B=null;if(U.shadow&&U.shadow.map&&(B=U.shadow.map.texture.format===Es?U.shadow.map.texture:U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)l+=D.r*k,c+=D.g*k,h+=D.b*k;else if(U.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(U.sh.coefficients[z],k);C++}else if(U.isSunLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,Y=t.get(U);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[f]=Y,n.sunShadowMap[f]=B;let oe=q.getViewportCount();for(let he=0;he<oe;he++)n.sunShadowMatrix[p+he]=q.getMatrix(he),n.sunShadowCascade[p+he]=q._cascadeData[he];p+=oe,f++}n.sun[u]=z,u++}else if(U.isDirectionalLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,Y=t.get(U);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.directionalShadow[d]=Y,n.directionalShadowMap[d]=B,n.directionalShadowMatrix[d]=U.shadow.matrix,y++}n.directional[d]=z,d++}else if(U.isSpotLight){let z=e.get(U);z.position.setFromMatrixPosition(U.matrixWorld),z.color.copy(D).multiplyScalar(k),z.distance=O,z.coneCos=Math.cos(U.angle),z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),z.decay=U.decay,n.spot[m]=z;let q=U.shadow;if(U.map&&(n.spotLightMap[M]=U.map,M++,q.updateMatrices(U),U.castShadow&&E++),n.spotLightMatrix[m]=q.matrix,U.castShadow){let Y=t.get(U);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,n.spotShadow[m]=Y,n.spotShadowMap[m]=B,x++}m++}else if(U.isRectAreaLight){let z=e.get(U);z.color.copy(D).multiplyScalar(k),z.halfWidth.set(.5*U.width,0,0),z.halfHeight.set(0,.5*U.height,0),n.rectArea[g]=z,g++}else if(U.isPointLight){let z=e.get(U);if(z.color.copy(U.color).multiplyScalar(U.intensity),z.distance=U.distance,z.decay=U.decay,U.castShadow){let q=U.shadow,Y=t.get(U);Y.shadowIntensity=q.intensity,Y.shadowBias=q.bias,Y.shadowNormalBias=q.normalBias,Y.shadowRadius=q.radius,Y.shadowMapSize=q.mapSize,Y.shadowCameraNear=q.camera.near,Y.shadowCameraFar=q.camera.far,n.pointShadow[v]=Y,n.pointShadowMap[v]=B,n.pointShadowMatrix[v]=U.shadow.matrix,S++}n.point[v]=z,v++}else if(U.isHemisphereLight){let z=e.get(U);z.skyColor.copy(U.color).multiplyScalar(k),z.groundColor.copy(U.groundColor).multiplyScalar(k),n.hemi[_]=z,_++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ge.LTC_FLOAT_1,n.rectAreaLTC2=ge.LTC_FLOAT_2):(n.rectAreaLTC1=ge.LTC_HALF_1,n.rectAreaLTC2=ge.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let N=n.hash;N.sunLength===u&&N.directionalLength===d&&N.pointLength===v&&N.spotLength===m&&N.rectAreaLength===g&&N.hemiLength===_&&N.numSunShadows===f&&N.numDirectionalShadows===y&&N.numPointShadows===S&&N.numSpotShadows===x&&N.numSpotMaps===M&&N.numLightProbes===C||(n.sun.length=u,n.directional.length=d,n.spot.length=m,n.rectArea.length=g,n.point.length=v,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+M-E,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=C,N.sunLength=u,N.directionalLength=d,N.pointLength=v,N.spotLength=m,N.rectAreaLength=g,N.hemiLength=_,N.numSunShadows=f,N.numDirectionalShadows=y,N.numPointShadows=S,N.numSpotShadows=x,N.numSpotMaps=M,N.numLightProbes=C,n.version=uT++)},setupView:function(o,l){let c=0,h=0,u=0,f=0,p=0,d=0,v=l.matrixWorldInverse;for(let m=0,g=o.length;m<g;m++){let _=o[m];if(_.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),c++}else if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),h++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),f++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),a.identity(),r.copy(_.matrixWorld),r.premultiply(v),a.extractRotation(r),y.halfWidth.set(.5*_.width,0,0),y.halfHeight.set(0,.5*_.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),p++}else if(_.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),u++}else if(_.isHemisphereLight){let y=n.hemi[d];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),d++}}},state:n}}function Qg(i){let e=new pT(i),t=[],n=[],s=[],r={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(a){r.camera=a,t.length=0,n.length=0,s.length=0},state:r,setupLights:function(){e.setup(t),s.sort((a,o)=>a.priority-o.priority||a.id-o.id)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){a.isLightProbeGrid?s.push(a):t.push(a)},pushShadow:function(a){n.push(a)}}}function fT(i){let e=new WeakMap;return{get:function(t,n=0){let s=e.get(t),r;return s===void 0?(r=new Qg(i),e.set(t,[r])):n>=s.length?(r=new Qg(i),s.push(r)):r=s[n],r},dispose:function(){e=new WeakMap}}}var mT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gT=`uniform sampler2D shadow_pass;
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
}`,vT=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],_T=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],e0=new ke,Ya=new P,Ud=new P;function yT(i,e,t){let n=new es,s=new ce,r=new ce,a=new ct,o=new Ol,l=new zl,c={},h=t.maxTextureSize,u={[br]:Zt,[Zt]:br,[ri]:ri},f=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ce},radius:{value:4}},vertexShader:mT,fragmentShader:gT}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new ft;d.setAttribute("position",new Tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ga;let g=this.type;function _(M,E){let C=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new mn(s.x,s.y,{format:Es,type:oi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(E,null,C,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(E,null,C,p,v,null)}function y(M,E,C,N){let R=null,j=C.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(j!==void 0)R=j;else if(R=C.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let U=R.uuid,D=E.uuid,k=c[U];k===void 0&&(k={},c[U]=k);let O=k[D];O===void 0&&(O=R.clone(),k[D]=O,E.addEventListener("dispose",x)),R=O}return R.visible=E.visible,R.wireframe=E.wireframe,R.side=N===Mr?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:u[E.side],R.alphaMap=E.alphaMap,R.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,R.map=E.map,R.clipShadows=E.clipShadows,R.clippingPlanes=E.clippingPlanes,R.clipIntersection=E.clipIntersection,R.displacementMap=E.displacementMap,R.displacementScale=E.displacementScale,R.displacementBias=E.displacementBias,R.wireframeLinewidth=E.wireframeLinewidth,R.linewidth=E.linewidth,C.isPointLight===!0&&R.isMeshDistanceMaterial===!0&&(i.properties.get(R).light=C),R}function S(M,E,C,N,R,j){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&j===Mr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,M.matrixWorld);let D=e.update(M),k=M.material;if(Array.isArray(k)){let O=D.groups;for(let B=0,z=O.length;B<z;B++){let q=O[B],Y=k[q.materialIndex];if(Y&&Y.visible){let oe=y(M,Y,N,j);M.onBeforeShadow(i,M,E,C,D,oe,q),i.renderBufferDirect(C,null,D,oe,M,q),M.onAfterShadow(i,M,E,C,D,oe,q)}}}else if(k.visible){let O=y(M,k,N,j);M.onBeforeShadow(i,M,E,C,D,O,null),i.renderBufferDirect(C,null,D,O,M,null),M.onAfterShadow(i,M,E,C,D,O,null)}}let U=M.children;for(let D=0,k=U.length;D<k;D++)S(U[D],E,C,N,R,j)}function x(M){M.target.removeEventListener("dispose",x);for(let E in c){let C=c[E],N=M.target.uuid;N in C&&(C[N].dispose(),delete C[N])}}this.render=function(M,E,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Bm&&(Le("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ga);let N=i.getRenderTarget(),R=i.getActiveCubeFace(),j=i.getActiveMipmapLevel(),U=i.state;U.setBlending(ws),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=g!==this.type;D&&E.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(O=>O.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,O=M.length;k<O;k++){let B=M[k],z=B.shadow;if(z===void 0){Le("WebGLShadowMap:",B,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;s.copy(z.mapSize);let q=z.getFrameExtents();s.multiply(q),r.copy(z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,z.mapSize.y=r.y));let Y=i.state.buffers.depth.getReversed();if(z.camera._reversedDepth=Y,z.map===null||D===!0){if(z.map!==null&&(z.map.depthTexture!==null&&(z.map.depthTexture.dispose(),z.map.depthTexture=null),z.map.dispose()),this.type===Mr){if(B.isPointLight){Le("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}z.map=new mn(s.x,s.y,{format:Es,type:oi,minFilter:Rn,magFilter:Rn,generateMipmaps:!1}),z.map.texture.name=B.name+".shadowMap",z.map.depthTexture=new Ai(s.x,s.y,Ci),z.map.depthTexture.name=B.name+".shadowMapDepth",z.map.depthTexture.format=Er,z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=is,z.map.depthTexture.magFilter=is}else B.isPointLight?(z.map=new Za(s.x),z.map.depthTexture=new Ra(s.x,rs)):(z.map=new mn(s.x,s.y),z.map.depthTexture=new Ai(s.x,s.y,rs)),z.map.depthTexture.name=B.name+".shadowMap",z.map.depthTexture.format=Er,this.type===Ga?(z.map.depthTexture.compareFunction=Y?yd:_d,z.map.depthTexture.minFilter=Rn,z.map.depthTexture.magFilter=Rn):(z.map.depthTexture.compareFunction=null,z.map.depthTexture.minFilter=is,z.map.depthTexture.magFilter=is);z.camera.updateProjectionMatrix()}z.map.isWebGLCubeRenderTarget===!0||z.map.width===s.x&&z.map.height===s.y||z.map.setSize(s.x,s.y);let oe=z.map.isWebGLCubeRenderTarget?6:z.getViewportCount();B.isPointLight!==!0&&z.updateMatrices(B,C);let he=4294967294&z.camera.layers.mask?z.camera.layers:C.layers;for(let W=0;W<oe;W++){let le=z.getCamera(W);if(B.isPointLight){let J=z.camera,re=z.matrix,ue=B.distance||J.far;ue!==J.far&&(J.far=ue,J.updateProjectionMatrix()),Ya.setFromMatrixPosition(B.matrixWorld),J.position.copy(Ya),Ud.copy(J.position),Ud.add(vT[W]),J.up.copy(_T[W]),J.lookAt(Ud),J.updateMatrixWorld(),re.makeTranslation(-Ya.x,-Ya.y,-Ya.z),e0.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),z._frustum.setFromProjectionMatrix(e0,J.coordinateSystem,J.reversedDepth)}if(z.map.isWebGLCubeRenderTarget)i.setRenderTarget(z.map,W),i.clear();else{W===0&&(i.setRenderTarget(z.map),i.clear());let J=z.getViewport(W);a.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),U.viewport(a)}n=z.getFrustum(W),S(E,C,le,B,he,this.type)}z.isPointLightShadow!==!0&&this.type===Mr&&_(z,C),z.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,R,j)}}function xT(i,e){let t=new function(){let L=!1,Q=new ct,T=null,b=new ct(0,0,0,0);return{setMask:function(I){T===I||L||(i.colorMask(I,I,I,I),T=I)},setLocked:function(I){L=I},setClear:function(I,X,H,Z,ne){ne===!0&&(I*=Z,X*=Z,H*=Z),Q.set(I,X,H,Z),b.equals(Q)===!1&&(i.clearColor(I,X,H,Z),b.copy(Q))},reset:function(){L=!1,T=null,b.set(-1,0,0,0)}}},n=new function(){let L=!1,Q=!1,T=null,b=null,I=null;return{setReversed:function(X){if(Q!==X){let H=e.get("EXT_clip_control");X?H.clipControlEXT(H.LOWER_LEFT_EXT,H.ZERO_TO_ONE_EXT):H.clipControlEXT(H.LOWER_LEFT_EXT,H.NEGATIVE_ONE_TO_ONE_EXT),Q=X;let Z=I;I=null,this.setClear(Z)}},getReversed:function(){return Q},setTest:function(X){X?re(i.DEPTH_TEST):ue(i.DEPTH_TEST)},setMask:function(X){T===X||L||(i.depthMask(X),T=X)},setFunc:function(X){if(Q&&(X=Tg[X]),b!==X){switch(X){case xu:i.depthFunc(i.NEVER);break;case Su:i.depthFunc(i.ALWAYS);break;case Mu:i.depthFunc(i.LESS);break;case Ql:i.depthFunc(i.LEQUAL);break;case bu:i.depthFunc(i.EQUAL);break;case wu:i.depthFunc(i.GEQUAL);break;case Tu:i.depthFunc(i.GREATER);break;case Eu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}b=X}},setLocked:function(X){L=X},setClear:function(X){I!==X&&(I=X,Q&&(X=1-X),i.clearDepth(X))},reset:function(){L=!1,T=null,b=null,I=null,Q=!1}}},s=new function(){let L=!1,Q=null,T=null,b=null,I=null,X=null,H=null,Z=null,ne=null;return{setTest:function(F){L||(F?re(i.STENCIL_TEST):ue(i.STENCIL_TEST))},setMask:function(F){Q===F||L||(i.stencilMask(F),Q=F)},setFunc:function(F,te,me){T===F&&b===te&&I===me||(i.stencilFunc(F,te,me),T=F,b=te,I=me)},setOp:function(F,te,me){X===F&&H===te&&Z===me||(i.stencilOp(F,te,me),X=F,H=te,Z=me)},setLocked:function(F){L=F},setClear:function(F){ne!==F&&(i.clearStencil(F),ne=F)},reset:function(){L=!1,Q=null,T=null,b=null,I=null,X=null,H=null,Z=null,ne=null}}},r={},a=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,_=null,y=null,S=null,x=new We(0,0,0),M=0,E=!1,C=null,N=null,R=null,j=null,U=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,O=0,B=i.getParameter(i.VERSION);B.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(B)[1]),k=O>=1):B.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),k=O>=2);let z=null,q={},Y=i.getParameter(i.SCISSOR_BOX),oe=i.getParameter(i.VIEWPORT),he=new ct().fromArray(Y),W=new ct().fromArray(oe);function le(L,Q,T,b){let I=new Uint8Array(4),X=i.createTexture();i.bindTexture(L,X),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let H=0;H<T;H++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,I):i.texImage2D(Q+H,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,I);return X}let J={};function re(L){o[L]!==!0&&(i.enable(L),o[L]=!0)}function ue(L){o[L]!==!1&&(i.disable(L),o[L]=!1)}J[i.TEXTURE_2D]=le(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=le(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=le(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=le(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),s.setClear(0),re(i.DEPTH_TEST),n.setFunc(Ql),Fe(!1),ie(gu),re(i.CULL_FACE),Ne(ws);let ae={[wr]:i.FUNC_ADD,[Om]:i.FUNC_SUBTRACT,[zm]:i.FUNC_REVERSE_SUBTRACT};ae[km]=i.MIN,ae[Vm]=i.MAX;let Ae={[Gm]:i.ZERO,[Hm]:i.ONE,[Wm]:i.SRC_COLOR,[jm]:i.SRC_ALPHA,[Km]:i.SRC_ALPHA_SATURATE,[Zm]:i.DST_COLOR,[Ym]:i.DST_ALPHA,[qm]:i.ONE_MINUS_SRC_COLOR,[Xm]:i.ONE_MINUS_SRC_ALPHA,[Jm]:i.ONE_MINUS_DST_COLOR,[$m]:i.ONE_MINUS_DST_ALPHA,[Qm]:i.CONSTANT_COLOR,[eg]:i.ONE_MINUS_CONSTANT_COLOR,[tg]:i.CONSTANT_ALPHA,[ng]:i.ONE_MINUS_CONSTANT_ALPHA};function Ne(L,Q,T,b,I,X,H,Z,ne,F){if(L!==ws){if(p===!1&&(re(i.BLEND),p=!0),L===Um)I=I||Q,X=X||T,H=H||b,Q===v&&I===_||(i.blendEquationSeparate(ae[Q],ae[I]),v=Q,_=I),T===m&&b===g&&X===y&&H===S||(i.blendFuncSeparate(Ae[T],Ae[b],Ae[X],Ae[H]),m=T,g=b,y=X,S=H),Z.equals(x)!==!1&&ne===M||(i.blendColor(Z.r,Z.g,Z.b,ne),x.copy(Z),M=ne),d=L,E=!1;else if(L!==d||F!==E){if(v===wr&&_===wr||(i.blendEquation(i.FUNC_ADD),v=wr,_=wr),F)switch(L){case Ha:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFunc(i.ONE,i.ONE);break;case _u:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case yu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:De("WebGLState: Invalid blending: ",L)}else switch(L){case Ha:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case vu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case _u:De("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yu:De("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:De("WebGLState: Invalid blending: ",L)}m=null,g=null,y=null,S=null,x.set(0,0,0),M=0,d=L,E=F}}else p===!0&&(ue(i.BLEND),p=!1)}function Fe(L){C!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),C=L)}function ie(L){L!==Dm?(re(i.CULL_FACE),L!==N&&(L===gu?i.cullFace(i.BACK):L===Fm?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ue(i.CULL_FACE),N=L}function de(L,Q,T){L?(re(i.POLYGON_OFFSET_FILL),j===Q&&U===T||(j=Q,U=T,n.getReversed()&&(Q=-Q,T=-T),i.polygonOffset(Q,T))):ue(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:s},enable:re,disable:ue,bindFramebuffer:function(L,Q){return c[L]!==Q&&(i.bindFramebuffer(L,Q),c[L]=Q,L===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=Q),L===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=Q),!0)},drawBuffers:function(L,Q){let T=u,b=!1;if(L){T=h.get(Q),T===void 0&&(T=[],h.set(Q,T));let I=L.textures;if(T.length!==I.length||T[0]!==i.COLOR_ATTACHMENT0){for(let X=0,H=I.length;X<H;X++)T[X]=i.COLOR_ATTACHMENT0+X;T.length=I.length,b=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,b=!0);b&&i.drawBuffers(T)},useProgram:function(L){return f!==L&&(i.useProgram(L),f=L,!0)},setBlending:Ne,setMaterial:function(L,Q){L.side===ri?ue(i.CULL_FACE):re(i.CULL_FACE);let T=L.side===Zt;Q&&(T=!T),Fe(T),L.blending===Ha&&L.transparent===!1?Ne(ws):Ne(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),n.setFunc(L.depthFunc),n.setTest(L.depthTest),n.setMask(L.depthWrite),t.setMask(L.colorWrite);let b=L.stencilWrite;s.setTest(b),b&&(s.setMask(L.stencilWriteMask),s.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),s.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),de(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):ue(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:Fe,setCullFace:ie,setLineWidth:function(L){L!==R&&(k&&i.lineWidth(L),R=L)},setPolygonOffset:de,setScissorTest:function(L){L?re(i.SCISSOR_TEST):ue(i.SCISSOR_TEST)},activeTexture:function(L){L===void 0&&(L=i.TEXTURE0+D-1),z!==L&&(i.activeTexture(L),z=L)},bindTexture:function(L,Q,T){T===void 0&&(T=z===null?i.TEXTURE0+D-1:z);let b=q[T];b===void 0&&(b={type:void 0,texture:void 0},q[T]=b),b.type===L&&b.texture===Q||(z!==T&&(i.activeTexture(T),z=T),i.bindTexture(L,Q||J[L]),b.type=L,b.texture=Q)},unbindTexture:function(){let L=q[z];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(L){De("WebGLState:",L)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(L){De("WebGLState:",L)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(L){De("WebGLState:",L)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(L){De("WebGLState:",L)}},pixelStorei:function(L,Q){l[L]!==Q&&(i.pixelStorei(L,Q),l[L]=Q)},getParameter:function(L){return l[L]!==void 0?l[L]:i.getParameter(L)},updateUBOMapping:function(L,Q){let T=a.get(Q);T===void 0&&(T=new WeakMap,a.set(Q,T));let b=T.get(L);b===void 0&&(b=i.getUniformBlockIndex(Q,L.name),i.uniformBlockBinding(Q,b,b),T.set(L,b))},uniformBlockBinding:function(L,Q,T){let b=a.get(Q).get(L);r[b]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,b,T),r[b]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(L){De("WebGLState:",L)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(L){De("WebGLState:",L)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(L){De("WebGLState:",L)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(L){De("WebGLState:",L)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(L){De("WebGLState:",L)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(L){De("WebGLState:",L)}},scissor:function(L){he.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),he.copy(L))},viewport:function(L){W.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),W.copy(L))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},z=null,q={},c={},r={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,_=null,y=null,S=null,x=new We(0,0,0),M=0,E=!1,C=null,N=null,R=null,j=null,U=null,he.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),s.reset()}}}function ST(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ce,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(T=>d.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return m?new OffscreenCanvas(T,b):va("canvas")}function _(T,b,I){let X=1,H=Q(T);if((H.width>I||H.height>I)&&(X=I/Math.max(H.width,H.height)),X<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Z=Math.floor(X*H.width),ne=Math.floor(X*H.height);f===void 0&&(f=g(Z,ne));let F=b?g(Z,ne):f;return F.width=Z,F.height=ne,F.getContext("2d").drawImage(T,0,0,Z,ne),Le("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+Z+"x"+ne+")."),F}return"data"in T&&Le("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),T}return T}function y(T){return T.generateMipmaps}function S(T){i.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(T,b,I,X,H,Z=!1){if(T!==null){if(i[T]!==void 0)return i[T];Le("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let ne;X&&(ne=e.get("EXT_texture_norm16"),ne||Le("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=b;if(b===i.RED&&(I===i.FLOAT&&(F=i.R32F),I===i.HALF_FLOAT&&(F=i.R16F),I===i.UNSIGNED_BYTE&&(F=i.R8),I===i.UNSIGNED_SHORT&&ne&&(F=ne.R16_EXT),I===i.SHORT&&ne&&(F=ne.R16_SNORM_EXT)),b===i.RED_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.R8UI),I===i.UNSIGNED_SHORT&&(F=i.R16UI),I===i.UNSIGNED_INT&&(F=i.R32UI),I===i.BYTE&&(F=i.R8I),I===i.SHORT&&(F=i.R16I),I===i.INT&&(F=i.R32I)),b===i.RG&&(I===i.FLOAT&&(F=i.RG32F),I===i.HALF_FLOAT&&(F=i.RG16F),I===i.UNSIGNED_BYTE&&(F=i.RG8),I===i.UNSIGNED_SHORT&&ne&&(F=ne.RG16_EXT),I===i.SHORT&&ne&&(F=ne.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RG8UI),I===i.UNSIGNED_SHORT&&(F=i.RG16UI),I===i.UNSIGNED_INT&&(F=i.RG32UI),I===i.BYTE&&(F=i.RG8I),I===i.SHORT&&(F=i.RG16I),I===i.INT&&(F=i.RG32I)),b===i.RGB_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RGB8UI),I===i.UNSIGNED_SHORT&&(F=i.RGB16UI),I===i.UNSIGNED_INT&&(F=i.RGB32UI),I===i.BYTE&&(F=i.RGB8I),I===i.SHORT&&(F=i.RGB16I),I===i.INT&&(F=i.RGB32I)),b===i.RGBA_INTEGER&&(I===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),I===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),I===i.UNSIGNED_INT&&(F=i.RGBA32UI),I===i.BYTE&&(F=i.RGBA8I),I===i.SHORT&&(F=i.RGBA16I),I===i.INT&&(F=i.RGBA32I)),b===i.RGB&&(I===i.UNSIGNED_SHORT&&ne&&(F=ne.RGB16_EXT),I===i.SHORT&&ne&&(F=ne.RGB16_SNORM_EXT),I===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),I===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),b===i.RGBA){let te=Z?vd:et.getTransfer(H);I===i.FLOAT&&(F=i.RGBA32F),I===i.HALF_FLOAT&&(F=i.RGBA16F),I===i.UNSIGNED_BYTE&&(F=te===ht?i.SRGB8_ALPHA8:i.RGBA8),I===i.UNSIGNED_SHORT&&ne&&(F=ne.RGBA16_EXT),I===i.SHORT&&ne&&(F=ne.RGBA16_SNORM_EXT),I===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),I===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return F!==i.R16F&&F!==i.R32F&&F!==i.RG16F&&F!==i.RG32F&&F!==i.RGBA16F&&F!==i.RGBA32F||e.get("EXT_color_buffer_float"),F}function E(T,b){let I;return T?b===null||b===rs||b===Ts?I=i.DEPTH24_STENCIL8:b===Ci?I=i.DEPTH32F_STENCIL8:b===ja&&(I=i.DEPTH24_STENCIL8,Le("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===rs||b===Ts?I=i.DEPTH_COMPONENT24:b===Ci?I=i.DEPTH_COMPONENT32F:b===ja&&(I=i.DEPTH_COMPONENT16),I}function C(T,b){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==is&&T.minFilter!==Rn?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function N(T){let b=new WeakRef(T);n.get(T).__ref=b,d.add(b),v.register(T,b,b)}function R(T){let b=n.get(T).__ref;b!==void 0&&(d.delete(b),v.unregister(b))}function j(T){D(T.target)}function U(T){k(T.target)}function D(T){T.removeEventListener("dispose",j),R(T),(function(b){let I=n.get(b);if(I.__webglInit===void 0)return;let X=b.source,H=p.get(X);if(H){let Z=H[I.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&O(b),Object.keys(H).length===0&&p.delete(X)}n.remove(b)})(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function k(T){T.removeEventListener("dispose",U),R(T),(function(b){let I=n.get(b);I.__depthDisposeCallback&&I.__depthDisposeCallback();let X=b.depthTexture;if(X&&X.renderTarget===b&&D(X),b.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(I.__webglFramebuffer[Z]))for(let ne=0;ne<I.__webglFramebuffer[Z].length;ne++)i.deleteFramebuffer(I.__webglFramebuffer[Z][ne]);else i.deleteFramebuffer(I.__webglFramebuffer[Z]);I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer[Z])}else{if(Array.isArray(I.__webglFramebuffer))for(let Z=0;Z<I.__webglFramebuffer.length;Z++)i.deleteFramebuffer(I.__webglFramebuffer[Z]);else i.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&i.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&i.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Z=0;Z<I.__webglColorRenderbuffer.length;Z++)I.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(I.__webglColorRenderbuffer[Z]);I.__webglDepthRenderbuffer&&i.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let H=b.textures;for(let Z=0,ne=H.length;Z<ne;Z++){let F=n.get(H[Z]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),a.memory.textures--),n.remove(H[Z])}n.remove(b)})(T)}function O(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let I=T.source;delete p.get(I)[b.__cacheKey],a.memory.textures--}let B=0;function z(T,b){let I=n.get(T);if(T.isVideoTexture&&(function(X){let H=a.render.frame;h.get(X)!==H&&(h.set(X,H),X.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&I.__version!==T.version){let X=T.image;if(X===null)Le("WebGLRenderer: Texture marked for update but no image data found.");else{if(X.complete!==!1)return void re(I,T,b);Le("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,I.__webglTexture,i.TEXTURE0+b)}function q(T,b){let I=n.get(T);T.version>0&&I.__version!==T.version?(function(X,H,Z){if(H.image.length!==6)return;let ne=le(X,H),F=H.source;t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+Z);let te=n.get(F);if(F.version!==te.__version||ne===!0){t.activeTexture(i.TEXTURE0+Z);let me=et.getPrimaries(et.workingColorSpace),_e=H.colorSpace===As?null:et.getPrimaries(H.colorSpace),se=H.colorSpace===As||me===_e?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,H.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,H.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let Ge=H.isCompressedTexture||H.image[0].isCompressedTexture,xe=H.image[0]&&H.image[0].isDataTexture,be=[];for(let Te=0;Te<6;Te++)be[Te]=Ge||xe?xe?H.image[Te].image:H.image[Te]:_(H.image[Te],!0,s.maxCubemapSize),be[Te]=L(H,be[Te]);let ot=be[0],tt=r.convert(H.format,H.colorSpace),ve=r.convert(H.type),Re=M(H.internalFormat,tt,ve,H.normalized,H.colorSpace),je=H.isVideoTexture!==!0,Et=te.__version===void 0||ne===!0,lt=F.dataReady,yt,xt=C(H,ot);if(W(i.TEXTURE_CUBE_MAP,H),H.isDepthTexture){if(Re=E(H.format===as,H.type),Et)if(je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Re,ot.width,ot.height);else for(let Te=0;Te<6;Te++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,ot.width,ot.height,0,tt,ve,null)}else if(Ge){je&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Re,ot.width,ot.height);for(let Te=0;Te<6;Te++){yt=be[Te].mipmaps;for(let Ze=0;Ze<yt.length;Ze++){let $e=yt[Ze];H.format!==Ri?tt!==null?je?lt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,$e.width,$e.height,tt,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Re,$e.width,$e.height,0,$e.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,0,0,$e.width,$e.height,tt,ve,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze,Re,$e.width,$e.height,0,tt,ve,$e.data)}}}else{if(yt=H.mipmaps,je&&Et){yt.length>0&&xt++;let Te=Q(be[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,xt,Re,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(xe){je?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,be[Te].width,be[Te].height,tt,ve,be[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,be[Te].width,be[Te].height,0,tt,ve,be[Te].data);for(let Ze=0;Ze<yt.length;Ze++){let $e=yt[Ze].image[Te].image;je?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,$e.width,$e.height,tt,ve,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Re,$e.width,$e.height,0,tt,ve,$e.data)}}else{je?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,tt,ve,be[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,Re,tt,ve,be[Te]);for(let Ze=0;Ze<yt.length;Ze++){let $e=yt[Ze];je?lt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,0,0,tt,ve,$e.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Ze+1,Re,tt,ve,$e.image[Te])}}}y(H)&&H.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),te.__version=F.version,H.onUpdate&&H.onUpdate(H)}X.__version=H.version})(I,T,b):t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+b)}let Y={[ag]:i.REPEAT,[nc]:i.CLAMP_TO_EDGE,[og]:i.MIRRORED_REPEAT},oe={[is]:i.NEAREST,[lg]:i.NEAREST_MIPMAP_NEAREST,[qa]:i.NEAREST_MIPMAP_LINEAR,[Rn]:i.LINEAR,[ic]:i.LINEAR_MIPMAP_NEAREST,[ss]:i.LINEAR_MIPMAP_LINEAR},he={[vg]:i.NEVER,[xd]:i.ALWAYS,[_g]:i.LESS,[_d]:i.LEQUAL,[yg]:i.EQUAL,[yd]:i.GEQUAL,[xg]:i.GREATER,[Sg]:i.NOTEQUAL};function W(T,b){if(b.type!==Ci||e.has("OES_texture_float_linear")!==!1||b.magFilter!==Rn&&b.magFilter!==ic&&b.magFilter!==qa&&b.magFilter!==ss&&b.minFilter!==Rn&&b.minFilter!==ic&&b.minFilter!==qa&&b.minFilter!==ss||Le("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,Y[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,Y[b.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,Y[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,oe[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,oe[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,he[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===is||b.minFilter!==qa&&b.minFilter!==ss||b.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let I=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,I.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function le(T,b){let I=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",j),N(b));let X=b.source,H=p.get(X);H===void 0&&(H={},p.set(X,H));let Z=(function(ne){let F=[];return F.push(ne.wrapS),F.push(ne.wrapT),F.push(ne.wrapR||0),F.push(ne.magFilter),F.push(ne.minFilter),F.push(ne.anisotropy),F.push(ne.internalFormat),F.push(ne.format),F.push(ne.type),F.push(ne.generateMipmaps),F.push(ne.mipmapsAutoUpdate),F.push(ne.premultiplyAlpha),F.push(ne.flipY),F.push(ne.unpackAlignment),F.push(ne.colorSpace),F.join()})(b);if(Z!==T.__cacheKey){H[Z]===void 0&&(H[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,I=!0),H[Z].usedTimes++;let ne=H[T.__cacheKey];ne!==void 0&&(H[T.__cacheKey].usedTimes--,ne.usedTimes===0&&O(b)),T.__cacheKey=Z,T.__webglTexture=H[Z].texture}return I}function J(T,b,I){return Math.floor(Math.floor(T/I)/b)}function re(T,b,I){let X=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=i.TEXTURE_3D);let H=le(T,b),Z=b.source;t.bindTexture(X,T.__webglTexture,i.TEXTURE0+I);let ne=n.get(Z);if(Z.version!==ne.__version||H===!0){if(t.activeTexture(i.TEXTURE0+I),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let ve=et.getPrimaries(et.workingColorSpace),Re=b.colorSpace===As?null:et.getPrimaries(b.colorSpace),je=b.colorSpace===As||ve===Re?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,je)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let F=_(b.image,!1,s.maxTextureSize);F=L(b,F);let te=r.convert(b.format,b.colorSpace),me=r.convert(b.type),_e,se=M(b.internalFormat,te,me,b.normalized,b.colorSpace,b.isVideoTexture);W(X,b);let Ge=b.mipmaps,xe=b.isVideoTexture!==!0,be=ne.__version===void 0||H===!0,ot=Z.dataReady,tt=C(b,F);if(b.isDepthTexture)se=E(b.format===as,b.type),be&&(xe?t.texStorage2D(i.TEXTURE_2D,1,se,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,se,F.width,F.height,0,te,me,null));else if(b.isDataTexture)if(Ge.length>0){xe&&be&&t.texStorage2D(i.TEXTURE_2D,tt,se,Ge[0].width,Ge[0].height);for(let ve=0,Re=Ge.length;ve<Re;ve++)_e=Ge[ve],xe?ot&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,_e.width,_e.height,te,me,_e.data):t.texImage2D(i.TEXTURE_2D,ve,se,_e.width,_e.height,0,te,me,_e.data);b.generateMipmaps=!1}else xe?(be&&t.texStorage2D(i.TEXTURE_2D,tt,se,F.width,F.height),ot&&(function(ve,Re,je,Et){let lt=ve.updateRanges;if(lt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Re.width,Re.height,je,Et,Re.data);else{lt.sort(($e,qt)=>$e.start-qt.start);let yt=0;for(let $e=1;$e<lt.length;$e++){let qt=lt[yt],kt=lt[$e],At=qt.start+qt.count,jt=J(kt.start,Re.width,4),ui=J(qt.start,Re.width,4);kt.start<=At+1&&jt===ui&&J(kt.start+kt.count-1,Re.width,4)===jt?qt.count=Math.max(qt.count,kt.start+kt.count-qt.start):(++yt,lt[yt]=kt)}lt.length=yt+1;let xt=t.getParameter(i.UNPACK_ROW_LENGTH),Te=t.getParameter(i.UNPACK_SKIP_PIXELS),Ze=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Re.width);for(let $e=0,qt=lt.length;$e<qt;$e++){let kt=lt[$e],At=Math.floor(kt.start/4),jt=Math.ceil(kt.count/4),ui=At%Re.width,V=Math.floor(At/Re.width),uo=jt;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ui),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,ui,V,uo,1,je,Et,Re.data)}ve.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,xt),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),t.pixelStorei(i.UNPACK_SKIP_ROWS,Ze)}})(b,F,te,me)):t.texImage2D(i.TEXTURE_2D,0,se,F.width,F.height,0,te,me,F.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,se,Ge[0].width,Ge[0].height,F.depth);for(let ve=0,Re=Ge.length;ve<Re;ve++)if(_e=Ge[ve],b.format!==Ri)if(te!==null)if(xe){if(ot)if(b.layerUpdates.size>0){let je=Pd(_e.width,_e.height,b.format,b.type);for(let Et of b.layerUpdates){let lt=_e.data.subarray(Et*je/_e.data.BYTES_PER_ELEMENT,(Et+1)*je/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,Et,_e.width,_e.height,1,te,lt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,_e.width,_e.height,F.depth,te,_e.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ve,se,_e.width,_e.height,F.depth,0,_e.data,0,0);else Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?ot&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ve,0,0,0,_e.width,_e.height,F.depth,te,me,_e.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ve,se,_e.width,_e.height,F.depth,0,te,me,_e.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&be&&t.texStorage2D(i.TEXTURE_2D,tt,se,Ge[0].width,Ge[0].height);for(let ve=0,Re=Ge.length;ve<Re;ve++)_e=Ge[ve],b.format!==Ri?te!==null?xe?ot&&t.compressedTexSubImage2D(i.TEXTURE_2D,ve,0,0,_e.width,_e.height,te,_e.data):t.compressedTexImage2D(i.TEXTURE_2D,ve,se,_e.width,_e.height,0,_e.data):Le("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?ot&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,_e.width,_e.height,te,me,_e.data):t.texImage2D(i.TEXTURE_2D,ve,se,_e.width,_e.height,0,te,me,_e.data)}else if(b.isDataArrayTexture)if(xe){if(be&&t.texStorage3D(i.TEXTURE_2D_ARRAY,tt,se,F.width,F.height,F.depth),ot)if(b.layerUpdates.size>0){let ve=Pd(F.width,F.height,b.format,b.type);for(let Re of b.layerUpdates){let je=F.data.subarray(Re*ve/F.data.BYTES_PER_ELEMENT,(Re+1)*ve/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Re,F.width,F.height,1,te,me,je)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,te,me,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,se,F.width,F.height,F.depth,0,te,me,F.data);else if(b.isData3DTexture)xe?(be&&t.texStorage3D(i.TEXTURE_3D,tt,se,F.width,F.height,F.depth),ot&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,te,me,F.data)):t.texImage3D(i.TEXTURE_3D,0,se,F.width,F.height,F.depth,0,te,me,F.data);else if(b.isFramebufferTexture){if(be)if(xe)t.texStorage2D(i.TEXTURE_2D,tt,se,F.width,F.height);else{let ve=F.width,Re=F.height;for(let je=0;je<tt;je++)t.texImage2D(i.TEXTURE_2D,je,se,ve,Re,0,te,me,null),ve>>=1,Re>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let ve=i.canvas;if(ve.hasAttribute("layoutsubtree")||ve.setAttribute("layoutsubtree","true"),F.parentNode!==ve)return ve.appendChild(F),u.add(b),ve.onpaint=Re=>{let je=Re.changedElements;for(let Et of u)je.includes(Et.image)&&(Et.needsUpdate=!0)},void ve.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,F);else{let je=i.RGBA,Et=i.RGBA,lt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,je,Et,lt,F)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(xe&&be){let ve=Q(Ge[0]);t.texStorage2D(i.TEXTURE_2D,tt,se,ve.width,ve.height)}for(let ve=0,Re=Ge.length;ve<Re;ve++)_e=Ge[ve],xe?ot&&t.texSubImage2D(i.TEXTURE_2D,ve,0,0,te,me,_e):t.texImage2D(i.TEXTURE_2D,ve,se,te,me,_e);b.generateMipmaps=!1}else if(xe){if(be){let ve=Q(F);t.texStorage2D(i.TEXTURE_2D,tt,se,ve.width,ve.height)}ot&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,te,me,F)}else t.texImage2D(i.TEXTURE_2D,0,se,te,me,F);y(b)&&b.mipmapsAutoUpdate===!0&&S(X),ne.__version=Z.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function ue(T,b,I,X,H,Z){let ne=r.convert(I.format,I.colorSpace),F=r.convert(I.type),te=M(I.internalFormat,ne,F,I.normalized,I.colorSpace),me=n.get(b),_e=n.get(I);if(_e.__renderTarget=b,!me.__hasExternalTextures){let se=Math.max(1,b.width>>Z),Ge=Math.max(1,b.height>>Z);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,Z,te,se,Ge,b.depth,0,ne,F,null):t.texImage2D(H,Z,te,se,Ge,0,ne,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,H,_e.__webglTexture,0,ie(b)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,H,_e.__webglTexture,Z),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ae(T,b,I){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let X=b.depthTexture,H=X&&X.isDepthTexture?X.type:null,Z=E(b.stencilBuffer,H),ne=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;de(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(b),Z,b.width,b.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(b),Z,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Z,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ne,i.RENDERBUFFER,T)}else{let X=b.textures;for(let H=0;H<X.length;H++){let Z=X[H],ne=r.convert(Z.format,Z.colorSpace),F=r.convert(Z.type),te=M(Z.internalFormat,ne,F,Z.normalized,Z.colorSpace);de(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ie(b),te,b.width,b.height):I?i.renderbufferStorageMultisample(i.RENDERBUFFER,ie(b),te,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,te,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ae(T,b,I){let X=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(b.depthTexture);H.__renderTarget=b;let Z=X?b.depthTexture.image[0]:b.depthTexture.image;H.__webglTexture&&Z.width===b.width&&Z.height===b.height||(Z.width=b.width,Z.height=b.height,b.depthTexture.needsUpdate=!0),X?q(b.depthTexture,0):z(b.depthTexture,0);let ne=H.__webglTexture,F=ie(b),te=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+I:i.TEXTURE_2D,me=b.depthTexture.format===as?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Er)de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,te,ne,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,me,te,ne,0);else{if(b.depthTexture.format!==as)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");de(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,me,te,ne,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,me,te,ne,0)}}function Ne(T){let b=n.get(T),I=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let X=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let H=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",H)};X.addEventListener("dispose",H),b.__depthDisposeCallback=H}b.__boundDepthTexture=X}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(I)for(let X=0;X<6;X++)Ae(b.__webglFramebuffer[X],T,X);else T.texture.mipmaps.length>0?Ae(b.__webglFramebuffer[0],T,0):Ae(b.__webglFramebuffer,T,0);else if(I){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=i.createRenderbuffer(),ae(b.__webglDepthbuffer[X],T,!1);else{let H=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=b.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,Z)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ae(b.__webglDepthbuffer,T,!1);else{let X=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,H=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,H),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,H)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let Fe=[];function ie(T){return Math.min(s.maxSamples,T.samples)}function de(T){let b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function L(T,b){let I=T.colorSpace,X=T.format,H=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||I!==hc&&I!==As&&(et.getTransfer(I)===ht?X===Ri&&H===kn||Le("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):De("WebGLTextures: Unsupported texture color space:",I)),b}function Q(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=B;return T>=s.maxTextures&&Le("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),B+=1,T},this.resetTextureUnits=function(){B=0},this.getTextureUnits=function(){return B},this.setTextureUnits=function(T){B=T},this.setTexture2D=z,this.setTexture2DArray=function(T,b){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?re(I,T,b):(T.isExternalTexture&&(I.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,I.__webglTexture,i.TEXTURE0+b))},this.setTexture3D=function(T,b){let I=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&I.__version!==T.version?re(I,T,b):t.bindTexture(i.TEXTURE_3D,I.__webglTexture,i.TEXTURE0+b)},this.setTextureCube=q,this.rebindTextures=function(T,b,I){let X=n.get(T);b!==void 0&&ue(X.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),I!==void 0&&Ne(T)},this.setupRenderTarget=function(T){let b=T.texture,I=n.get(T),X=n.get(b);T.addEventListener("dispose",U),N(T);let H=T.textures,Z=T.isWebGLCubeRenderTarget===!0,ne=H.length>1;if(ne||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=b.version,a.memory.textures++),Z){I.__webglFramebuffer=[];for(let F=0;F<6;F++)if(b.mipmaps.length>0){I.__webglFramebuffer[F]=[];for(let te=0;te<b.mipmaps.length;te++)I.__webglFramebuffer[F][te]=i.createFramebuffer()}else I.__webglFramebuffer[F]=i.createFramebuffer()}else{if(b.mipmaps.length>0){I.__webglFramebuffer=[];for(let F=0;F<b.mipmaps.length;F++)I.__webglFramebuffer[F]=i.createFramebuffer()}else I.__webglFramebuffer=i.createFramebuffer();if(ne)for(let F=0,te=H.length;F<te;F++){let me=n.get(H[F]);me.__webglTexture===void 0&&(me.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&de(T)===!1){I.__webglMultisampledFramebuffer=i.createFramebuffer(),I.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,I.__webglMultisampledFramebuffer);for(let F=0;F<H.length;F++){let te=H[F];I.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,I.__webglColorRenderbuffer[F]);let me=r.convert(te.format,te.colorSpace),_e=r.convert(te.type),se=M(te.internalFormat,me,_e,te.normalized,te.colorSpace,T.isXRRenderTarget===!0),Ge=ie(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,se,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,I.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(I.__webglDepthRenderbuffer=i.createRenderbuffer(),ae(I.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),W(i.TEXTURE_CUBE_MAP,b);for(let F=0;F<6;F++)if(b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)ue(I.__webglFramebuffer[F][te],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,te);else ue(I.__webglFramebuffer[F],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);y(b)?S(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(ne){for(let F=0,te=H.length;F<te;F++){let me=H[F],_e=n.get(me),se=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(se=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(se,_e.__webglTexture),W(se,me),ue(I.__webglFramebuffer,T,me,i.COLOR_ATTACHMENT0+F,se,0),y(me)&&S(se)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(F=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,X.__webglTexture),W(F,b),b.mipmaps.length>0)for(let te=0;te<b.mipmaps.length;te++)ue(I.__webglFramebuffer[te],T,b,i.COLOR_ATTACHMENT0,F,te);else ue(I.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,F,0);y(b)?S(F):b.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&Ne(T)},this.updateRenderTargetMipmap=function(T){let b=T.textures;for(let I=0,X=b.length;I<X;I++){let H=b[I];if(y(H)&&H.mipmapsAutoUpdate===!0){let Z=x(T),ne=n.get(H).__webglTexture;t.bindTexture(Z,ne),S(Z),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(de(T)===!1){let b=T.textures,I=T.width,X=T.height,H=i.COLOR_BUFFER_BIT,Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ne=n.get(T),F=b.length>1;if(F)for(let te=0;te<b.length;te++)t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ne.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglFramebuffer);for(let te=0;te<b.length;te++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ne.__webglColorRenderbuffer[te]);let me=n.get(b[te]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,I,X,0,0,I,X,H,i.NEAREST),l===!0&&(Fe.length=0,Fe.push(i.COLOR_ATTACHMENT0+te),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&Fe.push(Z),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Fe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let te=0;te<b.length;te++){t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.RENDERBUFFER,ne.__webglColorRenderbuffer[te]);let me=n.get(b[te]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+te,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ne.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=de,this.dispose=function(){for(let T of d){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?k(b):D(b))}d.clear(),u.clear()}}function MT(i,e){return{convert:function(t,n=As){let s,r=et.getTransfer(n);if(t===kn)return i.UNSIGNED_BYTE;if(t===Fu)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Bu)return i.UNSIGNED_SHORT_5_5_5_1;if(t===ug)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===dg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===cg)return i.BYTE;if(t===hg)return i.SHORT;if(t===ja)return i.UNSIGNED_SHORT;if(t===Du)return i.INT;if(t===rs)return i.UNSIGNED_INT;if(t===Ci)return i.FLOAT;if(t===oi)return i.HALF_FLOAT;if(t===pg)return i.ALPHA;if(t===fg)return i.RGB;if(t===Ri)return i.RGBA;if(t===Er)return i.DEPTH_COMPONENT;if(t===as)return i.DEPTH_STENCIL;if(t===mg)return i.RED;if(t===Uu)return i.RED_INTEGER;if(t===Es)return i.RG;if(t===Ou)return i.RG_INTEGER;if(t===zu)return i.RGBA_INTEGER;if(t===sc||t===rc||t===ac||t===oc)if(r===ht){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===sc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===rc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===ac)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===oc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===sc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===rc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===ac)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===oc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===ku||t===Vu||t===Gu||t===Hu){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===ku)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Vu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Gu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Hu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Wu||t===qu||t===ju||t===Xu||t===Yu||t===lc||t===$u){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===Wu||t===qu)return r===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===ju)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(t===Xu)return s.COMPRESSED_R11_EAC;if(t===Yu)return s.COMPRESSED_SIGNED_R11_EAC;if(t===lc)return s.COMPRESSED_RG11_EAC;if(t===$u)return s.COMPRESSED_SIGNED_RG11_EAC}if(t===Zu||t===Ju||t===Ku||t===Qu||t===ed||t===td||t===nd||t===id||t===sd||t===rd||t===ad||t===od||t===ld||t===cd){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===Zu)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===Ju)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ku)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Qu)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===ed)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===td)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===nd)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===id)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===sd)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===rd)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===ad)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===od)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===ld)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===cd)return r===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===hd||t===ud||t===dd){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===hd)return r===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===ud)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===dd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===pd||t===fd||t===cc||t===md){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===pd)return s.COMPRESSED_RED_RGTC1_EXT;if(t===fd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===cc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===md)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Ts?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var bT=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wT=`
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

}`,Wd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Pa(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new si({vertexShader:bT,fragmentShader:wT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new ii(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qd=class extends ti{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new Wd,g={},_=t.getContextAttributes(),y=null,S=null,x=[],M=[],E=new ce,C=null,N=null,R=new sn;R.viewport=new ct;let j=new sn;j.viewport=new ct;let U=[R,j],D=new Jl,k=null,O=null;function B(W){let le=M.indexOf(W.inputSource);if(le===-1)return;let J=x[le];J!==void 0&&(J.update(W.inputSource,W.frame,c||a),J.dispatchEvent({type:W.type,data:W.inputSource}))}function z(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let W=0;W<x.length;W++){let le=M[W];le!==null&&(M[W]=null,x[W].disconnect(le))}k=null,O=null,m.reset();for(let W in g)delete g[W];if(e.setRenderTarget(y),p=null,f=null,u=null,s=null,S=null,he.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(E.width,E.height,!1),N!==null){let W=N.camera;W.fov=N.fov,W.zoom=N.zoom,W.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}function q(W){for(let le=0;le<W.removed.length;le++){let J=W.removed[le],re=M.indexOf(J);re>=0&&(M[re]=null,x[re].disconnect(J))}for(let le=0;le<W.added.length;le++){let J=W.added[le],re=M.indexOf(J);if(re===-1){for(let ae=0;ae<x.length;ae++){if(ae>=M.length){M.push(J),re=ae;break}if(M[ae]===null){M[ae]=J,re=ae;break}}if(re===-1)break}let ue=x[re];ue&&ue.connect(J)}}function Y(W,le){le===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(le.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let le=x[W];return le===void 0&&(le=new dr,x[W]=le),le.getTargetRaySpace()},this.getControllerGrip=function(W){let le=x[W];return le===void 0&&(le=new dr,x[W]=le),le.getGripSpace()},this.getHand=function(W){let le=x[W];return le===void 0&&(le=new dr,x[W]=le),le.getHandSpace()},this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&Le("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&Le("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let le=null,J=null,re=null;_.depth&&(re=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,le=_.stencil?as:Er,J=_.stencil?Ts:rs);let ue={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(ue),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new mn(f.textureWidth,f.textureHeight,{format:Ri,type:kn,depthTexture:new Ai(f.textureWidth,f.textureHeight,J,void 0,void 0,void 0,void 0,void 0,void 0,le),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let le={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,le),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new mn(p.framebufferWidth,p.framebufferHeight,{format:Ri,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),he.setContext(s),he.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()},this.updateCamera=function(W){if(s===null)return;let le=W.near,J=W.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(J=m.depthFar)),D.near=j.near=R.near=le,D.far=j.far=R.far=J,k===D.near&&O===D.far||(s.updateRenderState({depthNear:D.near,depthFar:D.far}),k=D.near,O=D.far),D.layers.mask=6|W.layers.mask,R.layers.mask=-5&D.layers.mask,j.layers.mask=-3&D.layers.mask;let re=W.parent,ue=D.cameras;Y(D,re);for(let ae=0;ae<ue.length;ae++)Y(ue[ae],re);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),N===null&&W.isPerspectiveCamera&&(N={camera:W,fov:W.fov,zoom:W.zoom}),(function(ae,Ae,Ne){Ne===null?ae.matrix.copy(Ae.matrixWorld):(ae.matrix.copy(Ne.matrixWorld),ae.matrix.invert(),ae.matrix.multiply(Ae.matrixWorld)),ae.matrix.decompose(ae.position,ae.quaternion,ae.scale),ae.updateMatrixWorld(!0),ae.projectionMatrix.copy(Ae.projectionMatrix),ae.projectionMatrixInverse.copy(Ae.projectionMatrixInverse),ae.isPerspectiveCamera&&(ae.fov=2*cr*Math.atan(1/ae.projectionMatrix.elements[5]),ae.zoom=1)})(W,D,re)},this.getCamera=function(){return D},this.getFoveation=function(){if(f!==null||p!==null)return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(W){return g[W]};let oe=null,he=new t0;he.setAnimationLoop(function(W,le){if(h=le.getViewerPose(c||a),d=le,h!==null){let J=h.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let re=!1;J.length!==D.cameras.length&&(D.cameras.length=0,re=!0);for(let ae=0;ae<J.length;ae++){let Ae=J[ae],Ne=null;if(p!==null)Ne=p.getViewport(Ae);else{let ie=u.getViewSubImage(f,Ae);Ne=ie.viewport,ae===0&&(e.setRenderTargetTextures(S,ie.colorTexture,ie.depthStencilTexture),e.setRenderTarget(S))}let Fe=U[ae];Fe===void 0&&(Fe=new sn,Fe.layers.enable(ae),Fe.viewport=new ct,U[ae]=Fe),Fe.matrix.fromArray(Ae.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ae.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Ne.x,Ne.y,Ne.width,Ne.height),ae===0&&(D.matrix.copy(Fe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),re===!0&&D.cameras.push(Fe)}let ue=s.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ae=u.getDepthInformation(J[0]);ae&&ae.isValid&&ae.texture&&m.init(ae,s.renderState)}if(ue&&ue.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ae=0;ae<J.length;ae++){let Ae=J[ae].camera;if(Ae){let Ne=g[Ae];Ne||(Ne=new Pa,g[Ae]=Ne);let Fe=u.getCameraImage(Ae);Ne.sourceTexture=Fe}}}}for(let J=0;J<x.length;J++){let re=M[J],ue=x[J];re!==null&&ue!==void 0&&ue.update(re,le,c||a)}oe&&oe(W,le),le.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:le}),d=null}),this.setAnimationLoop=function(W){oe=W},this.dispose=function(){}}},TT=new ke,c0=new Oe;function ET(i,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function n(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===Zt&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===Zt&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(s.envMap.value=o,s.envMapRotation.value.setFromMatrix4(TT.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&s.envMapRotation.value.premultiply(c0),s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,Cd(i)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,a,o,l){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?n(s,r):r.isMeshLambertMaterial?(n(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(n(s,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(s,r)):r.isMeshPhongMaterial?(n(s,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(n(s,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(s,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Zt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(s,r,l)):r.isMeshMatcapMaterial?(n(s,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(s,r)):r.isMeshDepthMaterial?n(s,r):r.isMeshDistanceMaterial?(n(s,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(s,r)):r.isMeshNormalMaterial?n(s,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(s,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(s,r)):r.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function AT(i,e,t,n){let s={},r={};function a(u,f,p,d){if((function(v,m,g,_){let y=v.value,S=m+"_"+g;if(Array.isArray(y)){_[S]===void 0&&(_[S]=[]);let x=_[S],M=!1;for(let E=0;E<y.length;E++)l(y[E],x,E)===!0&&(M=!0);return M}return l(y,_,S)})(u,f,p,d)===!0){let v=u.__offset,m=u.value;if(Array.isArray(m)){let g=0;for(let _=0;_<m.length;_++){let y=m[_],S=c(y,!0);o(y,u.__data,g),g+=S.storage/Float32Array.BYTES_PER_ELEMENT}}else o(m,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,u.__data)}}function o(u,f,p){typeof u=="number"||typeof u=="boolean"?f[p]=u:u.isMatrix3?(f[p]=u.elements[0],f[p+1]=u.elements[1],f[p+2]=u.elements[2],f[p+3]=0,f[p+4]=u.elements[3],f[p+5]=u.elements[4],f[p+6]=u.elements[5],f[p+7]=0,f[p+8]=u.elements[6],f[p+9]=u.elements[7],f[p+10]=u.elements[8],f[p+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-p),p):u.toArray(f,p)}function l(u,f,p){if(f[p]===void 0)return typeof u=="number"||typeof u=="boolean"?f[p]=u:ArrayBuffer.isView(u)?f[p]=u.slice():f[p]=u.clone(),!0;{let d=f[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return f[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,f){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?Le("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):Le("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let f=u.target;f.removeEventListener("dispose",h),i.deleteBuffer(s[f.id]),delete s[f.id],delete r[f.id]}return{bind:function(u,f){let p=f.program;n.uniformBlockBinding(u,p,s[u.id])},update:function(u,f){let p=s[u.id];p===void 0&&((function(m){let g=m.uniforms,_=0,y=16;for(let x=0,M=g.length;x<M;x++){let E=Array.isArray(g[x])?g[x]:[g[x]];for(let C=0,N=E.length;C<N;C++){let R=E[C],j=Array.isArray(R.value)?R.value:[R.value],U=Array.isArray(g[x])||Array.isArray(R.value),D=_;for(let O=0,B=j.length;O<B;O++){let z=c(j[O],U),q=_%y,Y=q%z.boundary,oe=q+Y;_+=Y,oe!==0&&y-oe<z.storage&&(_+=y-oe),O===0&&(D=_),_+=z.storage}let k=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new k((_-D)/Float32Array.BYTES_PER_ELEMENT),R.__offset=D}}let S=_%y;S>0&&(_+=y-S),m.__size=_,m.__cache={}})(u),p=(function(m){let g=i.createBuffer(),_=m.__size,y=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),g})(u),s[u.id]=p,u.addEventListener("dispose",h));let d=f.program;n.updateUBOMapping(u,d);let v=e.render.frame;r[u.id]!==v&&((function(m){let g=s[m.id],_=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let S=0,x=_.length;S<x;S++){let M=_[S];if(Array.isArray(M))for(let E=0,C=M.length;E<C;E++)a(M[E],S,E,y);else a(M,S,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}}}c0.set(-1,0,0,0,1,0,0,0,1);var CT=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),li=null;function RT(){return li===null&&(li=new Ta(CT,16,16,Es,oi),li.name="DFG_LUT",li.minFilter=Rn,li.magFilter=Rn,li.wrapS=nc,li.wrapT=nc,li.generateMipmaps=!1,li.needsUpdate=!0),li}var mc=class{constructor(e={}){let{canvas:t=Mg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=kn}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let v=p,m=new Set([zu,Ou,Uu]),g=new Set([kn,rs,ja,Ts,Fu,Bu]),_=new Uint32Array(4),y=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},x=null,M=null,E=[],C=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ai,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,j=!1,U=null,D=null,k=null,O=null;this._outputColorSpace=Cs;let B=0,z=0,q=null,Y=-1,oe=null,he=new ct,W=new ct,le=null,J=new We(0),re=0,ue=t.width,ae=t.height,Ae=1,Ne=null,Fe=null,ie=new ct(0,0,ue,ae),de=new ct(0,0,ue,ae),L=!1,Q=new es,T=new Aa,b=!1,I=!1,X=new ke,H=new P,Z=new ct,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function te(){return q===null?Ae:1}let me,_e,se,Ge,xe,be,ot,tt,ve,Re,je,Et,lt,yt,xt,Te,Ze,$e,qt,kt,At,jt,ui,V=n;function uo(A,G){return t.getContext(A,G)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",ih,!1),t.addEventListener("webglcontextrestored",sh,!1),t.addEventListener("webglcontextcreationerror",rh,!1),V===null){let G="webgl2";if(V=uo(G,A),V===null)throw uo(G)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}nh()}catch(A){throw t.removeEventListener("webglcontextlost",ih,!1),t.removeEventListener("webglcontextrestored",sh,!1),t.removeEventListener("webglcontextcreationerror",rh,!1),De("WebGLRenderer: "+A.message),A}function nh(){me=new Vb(V),me.init(),At=new MT(V,me),_e=new Nb(V,me,e,At),se=new xT(V,me),_e.reversedDepthBuffer&&f&&se.buffers.depth.setReversed(!0),D=V.createFramebuffer(),k=V.createFramebuffer(),O=V.createFramebuffer(),Ge=new Wb(V),xe=new aT,be=new ST(V,me,se,xe,_e,At,Ge),ot=new kb(R),tt=new $1(V),jt=new Ib(V,tt),ve=new Gb(V,tt,Ge,jt),Re=new jb(V,ve,tt,jt,Ge),$e=new qb(V,_e,be),xt=new Db(xe),je=new rT(R,ot,me,_e,jt,xt),Et=new ET(R,xe),lt=new lT,yt=new fT(me),Ze=new Pb(R,ot,se,Re,d,l),Te=new yT(R,Re,_e),ui=new AT(V,Ge,_e,se),qt=new Lb(V,me,Ge),kt=new Hb(V,me,Ge),Ge.programs=je.programs,R.capabilities=_e,R.extensions=me,R.properties=xe,R.renderLists=lt,R.shadowMap=Te,R.state=se,R.info=Ge}v!==kn&&(N=new Yb(v,t.width,t.height,o,s,r));let It=new qd(R,V);function ih(A){A.preventDefault(),_a("WebGLRenderer: Context Lost."),j=!0}function sh(){_a("WebGLRenderer: Context Restored."),j=!1;let A=Ge.autoReset,G=Te.enabled,$=Te.autoUpdate,ee=Te.needsUpdate,K=Te.type;nh(),Ge.autoReset=A,Te.enabled=G,Te.autoUpdate=$,Te.needsUpdate=ee,Te.type=K}function rh(A){De("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Xp(A){let G=A.target;G.removeEventListener("dispose",Xp),(function($){(function(ee){let K=xe.get(ee).programs;K!==void 0&&(K.forEach(function(pe){je.releaseProgram(pe)}),ee.isShaderMaterial&&je.releaseShaderCache(ee))})($),xe.remove($)})(G)}function Yp(A,G,$,ee){U!==null&&A.isNodeMaterial&&U.setObject(ee,A),b===!0&&xt.setState(A,$,!1),A.transparent===!0&&A.side===ri&&A.forceSinglePass===!1?(A.side=Zt,A.needsUpdate=!0,Vr(A,G,ee),A.side=br,A.needsUpdate=!0,Vr(A,G,ee),A.side=ri):Vr(A,G,ee)}this.xr=It,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Ae},this.setPixelRatio=function(A){A!==void 0&&(Ae=A,this.setSize(ue,ae,!1))},this.getSize=function(A){return A.set(ue,ae)},this.setSize=function(A,G,$=!0){It.isPresenting?Le("WebGLRenderer: Can't change size while VR device is presenting."):(ue=A,ae=G,t.width=Math.floor(A*Ae),t.height=Math.floor(G*Ae),$===!0&&(t.style.width=A+"px",t.style.height=G+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,G))},this.getDrawingBufferSize=function(A){return A.set(ue*Ae,ae*Ae).floor()},this.setDrawingBufferSize=function(A,G,$){ue=A,ae=G,Ae=$,t.width=Math.floor(A*$),t.height=Math.floor(G*$),this.setViewport(0,0,A,G)},this.setEffects=function(A){if(v!==kn){if(A){for(let G=0;G<A.length;G++)if(A[G].isOutputPass===!0){Le("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])}else De("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(he)},this.getViewport=function(A){return A.copy(ie)},this.setViewport=function(A,G,$,ee){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,G,$,ee),se.viewport(he.copy(ie).multiplyScalar(te()).round())},this.getScissor=function(A){return A.copy(de)},this.setScissor=function(A,G,$,ee){A.isVector4?de.set(A.x,A.y,A.z,A.w):de.set(A,G,$,ee),se.scissor(W.copy(de).multiplyScalar(te()).round())},this.getScissorTest=function(){return L},this.setScissorTest=function(A){se.setScissorTest(L=A)},this.setOpaqueSort=function(A){Ne=A},this.setTransparentSort=function(A){Fe=A},this.getClearColor=function(A){return A.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor(...arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha(...arguments)},this.clear=function(A=!0,G=!0,$=!0){let ee=0;if(A){let K=!1;if(q!==null){let pe=q.texture.format;K=m.has(pe)}if(K){let pe=q.texture.type,ye=g.has(pe),Se=Ze.getClearColor(),we=Ze.getClearAlpha(),Pe=Se.r,nt=Se.g,st=Se.b;ye?(_[0]=Pe,_[1]=nt,_[2]=st,_[3]=we,V.clearBufferuiv(V.COLOR,0,_)):(y[0]=Pe,y[1]=nt,y[2]=st,y[3]=we,V.clearBufferiv(V.COLOR,0,y))}else ee|=V.COLOR_BUFFER_BIT}G&&(ee|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(ee|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&V.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),U=A},this.dispose=function(){t.removeEventListener("webglcontextlost",ih,!1),t.removeEventListener("webglcontextrestored",sh,!1),t.removeEventListener("webglcontextcreationerror",rh,!1),Ze.dispose(),lt.dispose(),yt.dispose(),be.dispose(),xe.dispose(),ot.dispose(),Re.dispose(),ve.dispose(),jt.dispose(),ui.dispose(),je.dispose(),It.dispose(),It.removeEventListener("sessionstart",$p),It.removeEventListener("sessionend",Zp),hs.stop()},this.renderBufferDirect=function(A,G,$,ee,K,pe){G===null&&(G=ne);let ye=K.isMesh&&K.matrixWorld.determinantAffine()<0,Se=(function(Qe,vt,Ht,Be,Ve){vt.isScene!==!0&&(vt=ne),be.resetTextureUnits();let Ln=vt.fog,lh=Be.isMeshStandardMaterial||Be.isMeshLambertMaterial||Be.isMeshPhongMaterial?vt.environment:null,Gr=q===null?R.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:et.workingColorSpace,Hr=Be.isMeshStandardMaterial||Be.isMeshLambertMaterial&&!Be.envMap||Be.isMeshPhongMaterial&&!Be.envMap,jn=ot.get(Be.envMap||lh,Hr),Fs=Be.vertexColors===!0&&!!Ht.attributes.color&&Ht.attributes.color.itemSize===4,di=!!Ht.attributes.tangent&&(!!Be.normalMap||Be.anisotropy>0),ch=!!Ht.morphAttributes.position,Bs=!!Ht.morphAttributes.normal,Xv=!!Ht.morphAttributes.color,hh=ai;Be.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(hh=R.toneMapping));let rf=Ht.morphAttributes.position||Ht.morphAttributes.normal||Ht.morphAttributes.color,Yv=rf!==void 0?rf.length:0,qe=xe.get(Be),pi=M.state.lights;if(b===!0&&(I===!0||Qe!==oe)){let ut=Qe===oe&&Be.id===Y;xt.setState(Be,Qe,ut)}let Nn=!1,uh=!1;Be.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==pi.state.version||Ve.isBatchedMesh&&qe.batching===!1?Nn=!0:Ve.isBatchedMesh||qe.batching!==!0?Ve.isBatchedMesh&&qe.batchingColor===!0&&Ve._colorsTexture===null||Ve.isBatchedMesh&&qe.batchingColor===!1&&Ve._colorsTexture!==null||Ve.isInstancedMesh&&qe.instancing===!1?Nn=!0:Ve.isInstancedMesh||qe.instancing!==!0?Ve.isSkinnedMesh&&qe.skinning===!1?Nn=!0:Ve.isSkinnedMesh||qe.skinning!==!0?Ve.isInstancedMesh&&qe.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&qe.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&qe.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&qe.instancingMorph===!1&&Ve.morphTexture!==null||qe.envMap!==jn||Be.fog===!0&&qe.fog!==Ln?Nn=!0:qe.numClippingPlanes===void 0||qe.numClippingPlanes===xt.numPlanes&&qe.numIntersection===xt.numIntersection?qe.vertexAlphas!==Fs||qe.vertexTangents!==di||qe.morphTargets!==ch||qe.morphNormals!==Bs||qe.morphColors!==Xv||qe.morphTargetsCount!==Yv||qe.numLightProbeGrids!==ef(M.state.lightProbeGridArray)?Nn=!0:qe.outputColorSpace===Gr&&qe.toneMapping===hh||(uh=!0):Nn=!0:Nn=!0:Nn=!0:Nn=!0:(Nn=!0,qe.__version=Be.version);let ki=qe.currentProgram;Nn!==!0&&uh!==!0||(ki=uh===!0?(function(ut,Mn,Dn,qr,of){let us=xe.get(ut),lf=us.currentProgram.id+","+qr+","+of,jr=us.programVariants.get(lf);return jr===void 0?(jr=Vr(ut,Mn,Dn),us.programVariants.set(lf,jr)):(us.currentProgram=jr,us.uniformsList=null,us.outputColorSpace=qr,us.toneMapping=of),jr})(Be,vt,Ve,Gr,hh):Vr(Be,vt,Ve),U&&Be.isNodeMaterial&&U.onUpdateProgram(Be,ki,qe));let af=!1,Wr=!1,dh=!1,_t=ki.getUniforms(),xn=qe.uniforms;if(se.useProgram(ki.program)&&(af=!0,Wr=!0,dh=!0),Be.id!==Y&&(Y=Be.id,Wr=!0),af||oe!==Qe){se.buffers.depth.getReversed()&&Qe.reversedDepth!==!0&&(Qe._reversedDepth=!0,Qe.updateProjectionMatrix()),_t.setValue(V,"projectionMatrix",Qe.projectionMatrix),_t.setValue(V,"viewMatrix",Qe.matrixWorldInverse);let ut=_t.map.cameraPosition;ut!==void 0&&ut.setValue(V,H.setFromMatrixPosition(Qe.matrixWorld)),_e.logarithmicDepthBuffer&&_t.setValue(V,"logDepthBufFC",2/(Math.log(Qe.far+1)/Math.LN2)),(Be.isMeshPhongMaterial||Be.isMeshToonMaterial||Be.isMeshLambertMaterial||Be.isMeshBasicMaterial||Be.isMeshStandardMaterial||Be.isShaderMaterial)&&_t.setValue(V,"isOrthographic",Qe.isOrthographicCamera===!0),oe!==Qe&&(oe=Qe,Wr=!0,dh=!0)}if(qe.needsLights&&(pi.state.sunShadowMap.length>0&&_t.setValue(V,"sunShadowMap",pi.state.sunShadowMap,be),pi.state.directionalShadowMap.length>0&&_t.setValue(V,"directionalShadowMap",pi.state.directionalShadowMap,be),pi.state.spotShadowMap.length>0&&_t.setValue(V,"spotShadowMap",pi.state.spotShadowMap,be),pi.state.pointShadowMap.length>0&&_t.setValue(V,"pointShadowMap",pi.state.pointShadowMap,be)),Ve.isSkinnedMesh){_t.setOptional(V,Ve,"bindMatrix"),_t.setOptional(V,Ve,"bindMatrixInverse");let ut=Ve.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),_t.setValue(V,"boneTexture",ut.boneTexture,be))}Ve.isBatchedMesh&&(_t.setOptional(V,Ve,"batchingTexture"),_t.setValue(V,"batchingTexture",Ve._matricesTexture,be),_t.setOptional(V,Ve,"batchingIdTexture"),_t.setValue(V,"batchingIdTexture",Ve._indirectTexture,be),_t.setOptional(V,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&_t.setValue(V,"batchingColorTexture",Ve._colorsTexture,be));let ph=Ht.morphAttributes;if(ph.position===void 0&&ph.normal===void 0&&ph.color===void 0||$e.update(Ve,Ht,ki),(Wr||qe.receiveShadow!==Ve.receiveShadow)&&(qe.receiveShadow=Ve.receiveShadow,_t.setValue(V,"receiveShadow",Ve.receiveShadow)),(Be.isMeshStandardMaterial||Be.isMeshLambertMaterial||Be.isMeshPhongMaterial)&&Be.envMap===null&&vt.environment!==null&&(xn.envMapIntensity.value=vt.environmentIntensity),xn.dfgLUT!==void 0&&(xn.dfgLUT.value=RT()),Wr){if(_t.setValue(V,"toneMappingExposure",R.toneMappingExposure),qe.needsLights&&(hn=dh,(Sn=xn).ambientLightColor.needsUpdate=hn,Sn.lightProbe.needsUpdate=hn,Sn.sunLights.needsUpdate=hn,Sn.sunLightShadows.needsUpdate=hn,Sn.directionalLights.needsUpdate=hn,Sn.directionalLightShadows.needsUpdate=hn,Sn.pointLights.needsUpdate=hn,Sn.pointLightShadows.needsUpdate=hn,Sn.spotLights.needsUpdate=hn,Sn.spotLightShadows.needsUpdate=hn,Sn.rectAreaLights.needsUpdate=hn,Sn.hemisphereLights.needsUpdate=hn),Ln&&Be.fog===!0&&Et.refreshFogUniforms(xn,Ln),Et.refreshMaterialUniforms(xn,Be,Ae,ae,M.state.transmissionRenderTarget[Qe.id]),qe.needsLights&&qe.numLightProbeGrids>0){let ut=S,Mn=0;for(let Dn of M.state.lightProbeGridArray)Dn.texture!==null&&(ut.textures[Mn]=Dn.texture,ut.min[Mn]=Dn.boundingBox.min,ut.max[Mn]=Dn.boundingBox.max,ut.resolution[Mn]=Dn.resolution,Mn++);for(let Dn in ut)ut[Dn].length=Mn;xn.probesSH.value=ut.textures,xn.probesMin.value=ut.min,xn.probesMax.value=ut.max,xn.probesResolution.value=ut.resolution}Cr.upload(V,tf(qe),xn,be)}var Sn,hn;if(Be.isShaderMaterial&&Be.uniformsNeedUpdate===!0&&(Cr.upload(V,tf(qe),xn,be),Be.uniformsNeedUpdate=!1),Be.isSpriteMaterial&&_t.setValue(V,"center",Ve.center),_t.setValue(V,"modelViewMatrix",Ve.modelViewMatrix),_t.setValue(V,"normalMatrix",Ve.normalMatrix),_t.setValue(V,"modelMatrix",Ve.matrixWorld),Be.uniformsGroups!==void 0){let ut=Be.uniformsGroups;for(let Mn=0,Dn=ut.length;Mn<Dn;Mn++){let qr=ut[Mn];ui.update(qr,ki),ui.bind(qr,ki)}}return ki})(A,G,$,ee,K);se.setMaterial(ee,ye);let we=$.index,Pe=1;if(ee.wireframe===!0){if(we=ve.getWireframeAttribute($),we===void 0)return;Pe=2}let nt=$.drawRange,st=$.attributes.position,Ee=nt.start*Pe,Ke=(nt.start+nt.count)*Pe;pe!==null&&(Ee=Math.max(Ee,pe.start*Pe),Ke=Math.min(Ke,(pe.start+pe.count)*Pe)),we!==null?(Ee=Math.max(Ee,0),Ke=Math.min(Ke,we.count)):st!=null&&(Ee=Math.max(Ee,0),Ke=Math.min(Ke,st.count));let Vt=Ke-Ee;if(Vt<0||Vt===1/0)return;let St;jt.setup(K,ee,Se,$,we);let Mt=qt;if(we!==null&&(St=tt.get(we),Mt=kt,Mt.setIndex(St)),K.isMesh)ee.wireframe===!0?(se.setLineWidth(ee.wireframeLinewidth*te()),Mt.setMode(V.LINES)):Mt.setMode(V.TRIANGLES);else if(K.isLine){let Qe=ee.linewidth;Qe===void 0&&(Qe=1),se.setLineWidth(Qe*te()),K.isLineSegments?Mt.setMode(V.LINES):K.isLineLoop?Mt.setMode(V.LINE_LOOP):Mt.setMode(V.LINE_STRIP)}else K.isPoints?Mt.setMode(V.POINTS):K.isSprite&&Mt.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(me.get("WEBGL_multi_draw"))Mt.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{let Qe=K._multiDrawStarts,vt=K._multiDrawCounts,Ht=K._multiDrawCount,Be=we?tt.get(we).bytesPerElement:1,Ve=xe.get(ee).currentProgram.getUniforms();for(let Ln=0;Ln<Ht;Ln++)Ve.setValue(V,"_gl_DrawID",Ln),Mt.render(Qe[Ln]/Be,vt[Ln])}else if(K.isInstancedMesh)Mt.renderInstances(Ee,Vt,K.count);else if($.isInstancedBufferGeometry){let Qe=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,vt=Math.min($.instanceCount,Qe);Mt.renderInstances(Ee,Vt,vt)}else Mt.render(Ee,Vt)},this.compile=function(A,G,$=null){$===null&&($=A),U!==null&&U.renderStart(A,G,$),M=yt.get($),M.init(G),C.push(M),$.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),A!==$&&A.traverseVisible(function(K){K.isLight&&K.layers.test(G.layers)&&(M.pushLight(K),K.castShadow&&M.pushShadow(K))}),M.setupLights(),U!==null&&U.updateLights(M.state.lightsArray),I=this.localClippingEnabled,b=xt.init(this.clippingPlanes,I),b===!0&&xt.setGlobalState(this.clippingPlanes,G),U!==null&&Te.render(M.state.shadowsArray,$,G);let ee=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;let pe=K.material;if(pe)if(Array.isArray(pe))for(let ye=0;ye<pe.length;ye++){let Se=pe[ye];Yp(Se,$,G,K),ee.add(Se)}else Yp(pe,$,G,K),ee.add(pe)}),M=C.pop(),U!==null&&U.renderEnd(),ee},this.compileAsync=function(A,G,$=null){let ee=this.compile(A,G,$);return new Promise(K=>{function pe(){ee.forEach(function(ye){let Se=xe.get(ye).currentProgram;(Se===void 0||Se.isReady())&&ee.delete(ye)}),ee.size!==0?setTimeout(pe,10):K(A)}me.get("KHR_parallel_shader_compile")!==null?pe():setTimeout(pe,10)})};let ah=null;function $p(){hs.stop()}function Zp(){hs.start()}let hs=new t0;function oh(A,G,$,ee){if(A.visible===!1)return;if(A.layers.test(G.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(G);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let pe=G.isArrayCamera?T:Q;if(!A.frustumCulled||A.intersectsFrustum(pe)){ee&&Z.setFromMatrixPosition(A.matrixWorld).applyMatrix4(X);let ye=Re.update(A),Se=A.material;Se.visible&&x.push(A,ye,Se,$,Z.z,null,G)}}else if(A.isMesh||A.isLine||A.isPoints){let pe=G.isArrayCamera?T:Q;if(!A.frustumCulled||A.intersectsFrustum(pe)){let ye=Re.update(A),Se=A.material;if(ee&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Z.copy(A.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),Z.copy(ye.boundingSphere.center)),Z.applyMatrix4(A.matrixWorld).applyMatrix4(X)),Array.isArray(Se)){let we=ye.groups;for(let Pe=0,nt=we.length;Pe<nt;Pe++){let st=we[Pe],Ee=Se[st.materialIndex];Ee&&Ee.visible&&x.push(A,ye,Ee,$,Z.z,st,G)}}else Se.visible&&x.push(A,ye,Se,$,Z.z,null,G)}}}let K=A.children;for(let pe=0,ye=K.length;pe<ye;pe++)oh(K[pe],G,$,ee)}function Jp(A,G,$,ee){let{opaque:K,transmissive:pe,transparent:ye}=A;M.setupLightsView($),b===!0&&xt.setGlobalState(R.clippingPlanes,$),ee&&se.viewport(he.copy(ee)),K.length>0&&po(K,G,$),pe.length>0&&po(pe,G,$),ye.length>0&&po(ye,G,$),se.buffers.depth.setTest(!0),se.buffers.depth.setMask(!0),se.buffers.color.setMask(!0),se.setPolygonOffset(!1)}function Kp(A,G,$,ee){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ee.id]===void 0){let st=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ee.id]=new mn(1,1,{generateMipmaps:!0,type:st?oi:kn,minFilter:ss,samples:Math.max(4,_e.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:et.workingColorSpace})}let K=M.state.transmissionRenderTarget[ee.id],pe=ee.viewport||he;K.setSize(pe.z*R.transmissionResolutionScale,pe.w*R.transmissionResolutionScale);let ye=R.getRenderTarget(),Se=R.getActiveCubeFace(),we=R.getActiveMipmapLevel();R.setRenderTarget(K),R.getClearColor(J),re=R.getClearAlpha(),re<1&&R.setClearColor(16777215,.5),R.clear(),F&&Ze.render($);let Pe=R.toneMapping;R.toneMapping=ai;let nt=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),M.setupLightsView(ee),b===!0&&xt.setGlobalState(R.clippingPlanes,ee),po(A,$,ee),be.updateMultisampleRenderTarget(K),be.updateRenderTargetMipmap(K),me.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let Ee=0,Ke=G.length;Ee<Ke;Ee++){let Vt=G[Ee],{object:St,geometry:Mt,material:Qe,group:vt}=Vt;if(Qe.side===ri&&St.layers.test(ee.layers)){let Ht=Qe.side;Qe.side=Zt,Qe.needsUpdate=!0,Qp(St,$,ee,Mt,Qe,vt),Qe.side=Ht,Qe.needsUpdate=!0,st=!0}}st===!0&&(be.updateMultisampleRenderTarget(K),be.updateRenderTargetMipmap(K))}R.setRenderTarget(ye,Se,we),R.setClearColor(J,re),nt!==void 0&&(ee.viewport=nt),R.toneMapping=Pe}function po(A,G,$){let ee=G.isScene===!0?G.overrideMaterial:null;for(let K=0,pe=A.length;K<pe;K++){let ye=A[K],{object:Se,geometry:we,group:Pe}=ye,nt=ye.material;nt.allowOverride===!0&&ee!==null&&(nt=ee),Se.layers.test($.layers)&&Qp(Se,G,$,we,nt,Pe)}}function Qp(A,G,$,ee,K,pe){U!==null&&K.isNodeMaterial&&U.setObject(A,K),A.onBeforeRender(R,G,$,ee,K,pe),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(R,G,$,ee,A,pe),K.transparent===!0&&K.side===ri&&K.forceSinglePass===!1?(K.side=Zt,K.needsUpdate=!0,R.renderBufferDirect($,G,ee,K,A,pe),K.side=br,K.needsUpdate=!0,R.renderBufferDirect($,G,ee,K,A,pe),K.side=ri):R.renderBufferDirect($,G,ee,K,A,pe),A.onAfterRender(R,G,$,ee,K,pe)}function ef(A){let G=0;for(let $ of A)$.texture!==null&&G++;return G}function Vr(A,G,$){G.isScene!==!0&&(G=ne);let ee=xe.get(A),K=M.state.lights,pe=M.state.shadowsArray,ye=K.state.version,Se=je.getParameters(A,K.state,pe,G,$,M.state.lightProbeGridArray),we=je.getProgramCacheKey(Se),Pe=ee.programs;ee.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?G.environment:null,ee.fog=G.fog;let nt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ee.envMap=ot.get(A.envMap||ee.environment,nt),ee.envMapRotation=ee.environment!==null&&A.envMap===null?G.environmentRotation:A.envMapRotation,Pe===void 0&&(A.addEventListener("dispose",Xp),Pe=new Map,ee.programs=Pe,ee.programVariants=new Map);let st=Pe.get(we);if(st!==void 0){if(ee.currentProgram===st&&ee.lightsStateVersion===ye)return nf(A,Se),st}else Se.uniforms=je.getUniforms(A),U!==null&&A.isNodeMaterial&&U.build(A,$,Se),A.onBeforeCompile(Se,R),st=je.acquireProgram(Se,we),Pe.set(we,st),ee.uniforms=Se.uniforms;let Ee=ee.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ee.clippingPlanes=xt.uniform),nf(A,Se),ee.needsLights=(function(Ke){return Ke.isMeshLambertMaterial||Ke.isMeshToonMaterial||Ke.isMeshPhongMaterial||Ke.isMeshStandardMaterial||Ke.isShadowMaterial||Ke.isShaderMaterial&&Ke.lights===!0})(A),ee.lightsStateVersion=ye,ee.needsLights&&(Ee.ambientLightColor.value=K.state.ambient,Ee.lightProbe.value=K.state.probe,Ee.sunLights.value=K.state.sun,Ee.sunLightShadows.value=K.state.sunShadow,Ee.directionalLights.value=K.state.directional,Ee.directionalLightShadows.value=K.state.directionalShadow,Ee.spotLights.value=K.state.spot,Ee.spotLightShadows.value=K.state.spotShadow,Ee.rectAreaLights.value=K.state.rectArea,Ee.ltc_1.value=K.state.rectAreaLTC1,Ee.ltc_2.value=K.state.rectAreaLTC2,Ee.pointLights.value=K.state.point,Ee.pointLightShadows.value=K.state.pointShadow,Ee.hemisphereLights.value=K.state.hemi,Ee.sunShadowMatrix.value=K.state.sunShadowMatrix,Ee.sunShadowCascade.value=K.state.sunShadowCascade,Ee.directionalShadowMatrix.value=K.state.directionalShadowMatrix,Ee.spotLightMatrix.value=K.state.spotLightMatrix,Ee.spotLightMap.value=K.state.spotLightMap,Ee.pointShadowMatrix.value=K.state.pointShadowMatrix),ee.numLightProbeGrids=ef(M.state.lightProbeGridArray),ee.currentProgram=st,ee.uniformsList=null,st}function tf(A){if(A.uniformsList===null){let G=A.currentProgram.getUniforms();A.uniformsList=Cr.seqWithValue(G.seq,A.uniforms)}return A.uniformsList}function nf(A,G){let $=xe.get(A);$.outputColorSpace=G.outputColorSpace,$.batching=G.batching,$.batchingColor=G.batchingColor,$.instancing=G.instancing,$.instancingColor=G.instancingColor,$.instancingMorph=G.instancingMorph,$.skinning=G.skinning,$.morphTargets=G.morphTargets,$.morphNormals=G.morphNormals,$.morphColors=G.morphColors,$.morphTargetsCount=G.morphTargetsCount,$.numClippingPlanes=G.numClippingPlanes,$.numIntersection=G.numClipIntersection,$.vertexAlphas=G.vertexAlphas,$.vertexTangents=G.vertexTangents,$.toneMapping=G.toneMapping}function sf(A){let G=xe.get(A);return G.__readFormat===A.format&&G.__readType===A.type||(G.__readFormat=A.format,G.__readType=A.type,G.__formatReadable=_e.textureFormatReadable(A.format),G.__typeReadable=_e.textureTypeReadable(A.type)),G}hs.setAnimationLoop(function(A){ah&&ah(A)}),typeof self<"u"&&hs.setContext(self),this.setAnimationLoop=function(A){ah=A,It.setAnimationLoop(A),A===null?hs.stop():hs.start()},It.addEventListener("sessionstart",$p),It.addEventListener("sessionend",Zp),this.render=function(A,G){if(G!==void 0&&G.isCamera!==!0)return void De("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(j===!0)return;U!==null&&U.renderStart(A,G);let $=It.enabled===!0&&It.isPresenting===!0,ee=N!==null&&(q===null||$)&&N.begin(R,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),It.enabled!==!0||It.isPresenting!==!0||N!==null&&N.isCompositing()!==!1||(It.cameraAutoUpdate===!0&&It.updateCamera(G),G=It.getCamera()),A.isScene===!0&&A.onBeforeRender(R,A,G,q),M=yt.get(A,C.length),M.init(G),M.state.textureUnits=be.getTextureUnits(),C.push(M),X.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),G.isArrayCamera?T.setFromArrayCamera(G):Q.setFromProjectionMatrix(X,Md,G.reversedDepth),I=this.localClippingEnabled,b=xt.init(this.clippingPlanes,I),x=lt.get(A,E.length),x.init(),E.push(x),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let pe=R.xr.getDepthSensingMesh();pe!==null&&oh(pe,G,-1/0,R.sortObjects)}oh(A,G,0,R.sortObjects),x.finish(),U!==null&&U.updateLights(M.state.lightsArray),R.sortObjects===!0&&x.sort(Ne,Fe),F=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,F&&Ze.addToRenderList(x,A),this.info.autoReset===!0&&this.info.reset(),b===!0&&xt.beginShadows();let K=M.state.shadowsArray;if(Te.render(K,A,G),b===!0&&xt.endShadows(),(ee&&N.hasRenderPass())===!1){let pe=x.opaque,ye=x.transmissive;if(M.setupLights(),G.isArrayCamera){let Se=G.cameras;if(ye.length>0)for(let we=0,Pe=Se.length;we<Pe;we++)Kp(pe,ye,A,Se[we]);F&&Ze.render(A);for(let we=0,Pe=Se.length;we<Pe;we++){let nt=Se[we];Jp(x,A,nt,nt.viewport)}}else ye.length>0&&Kp(pe,ye,A,G),F&&Ze.render(A),Jp(x,A,G)}q!==null&&z===0&&(be.updateMultisampleRenderTarget(q),be.updateRenderTargetMipmap(q)),ee&&N.end(R),A.isScene===!0&&A.onAfterRender(R,A,G),jt.resetDefaultState(),Y=-1,oe=null,C.pop(),C.length>0?(M=C[C.length-1],be.setTextureUnits(M.state.textureUnits),b===!0&&xt.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,E.pop(),x=E.length>0?E[E.length-1]:null,U!==null&&U.renderEnd()},this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,G,$){let ee=xe.get(A);ee.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),xe.get(A.texture).__webglTexture=G,xe.get(A.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:$,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,G){let $=xe.get(A);$.__webglFramebuffer=G,$.__useDefaultFramebuffer=G===void 0},this.setRenderTarget=function(A,G=0,$=0){q=A,B=G,z=$;let ee=null,K=!1,pe=!1;if(A){let ye=xe.get(A);if(ye.__useDefaultFramebuffer!==void 0)return se.bindFramebuffer(V.FRAMEBUFFER,ye.__webglFramebuffer),he.copy(A.viewport),W.copy(A.scissor),le=A.scissorTest,se.viewport(he),se.scissor(W),se.setScissorTest(le),void(Y=-1);if(ye.__webglFramebuffer===void 0)be.setupRenderTarget(A);else if(ye.__hasExternalTextures)be.rebindTextures(A,xe.get(A.texture).__webglTexture,xe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Pe=A.depthTexture;if(ye.__boundDepthTexture!==Pe){if(Pe!==null&&xe.has(Pe)&&(A.width!==Pe.image.width||A.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");be.setupDepthRenderbuffer(A)}}let Se=A.texture;(Se.isData3DTexture||Se.isDataArrayTexture||Se.isCompressedArrayTexture)&&(pe=!0);let we=xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ee=Array.isArray(we[G])?we[G][$]:we[G],K=!0):ee=A.samples>0&&be.useMultisampledRTT(A)===!1?xe.get(A).__webglMultisampledFramebuffer:Array.isArray(we)?we[$]:we,he.copy(A.viewport),W.copy(A.scissor),le=A.scissorTest}else he.copy(ie).multiplyScalar(Ae).floor(),W.copy(de).multiplyScalar(Ae).floor(),le=L;if($!==0&&(ee=D),se.bindFramebuffer(V.FRAMEBUFFER,ee)&&se.drawBuffers(A,ee),se.viewport(he),se.scissor(W),se.setScissorTest(le),K){let ye=xe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+G,ye.__webglTexture,$)}else if(pe){let ye=G;for(let Se=0;Se<A.textures.length;Se++){let we=xe.get(A.textures[Se]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Se,we.__webglTexture,$,ye)}}else if(A!==null&&$!==0){let ye=xe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ye.__webglTexture,$)}Y=-1},this.readRenderTargetPixels=function(A,G,$,ee,K,pe,ye,Se=0){if(!A||!A.isWebGLRenderTarget)return void De("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye],Array.isArray(we)&&(we=we[0])),we){se.bindFramebuffer(V.FRAMEBUFFER,we);try{let Pe=A.textures[Se],nt=Pe.format,st=Pe.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Se);let Ee=sf(Pe);if(Ee.__formatReadable===!1)return void De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)return void De("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");G>=0&&G<=A.width-ee&&$>=0&&$<=A.height-K&&V.readPixels(G,$,ee,K,At.convert(nt),At.convert(st),pe)}finally{let Pe=q!==null?xe.get(q).__webglFramebuffer:null;se.bindFramebuffer(V.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(A,G,$,ee,K,pe,ye,Se=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let we=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&ye!==void 0&&(we=we[ye],Array.isArray(we)&&(we=we[0])),we){if(G>=0&&G<=A.width-ee&&$>=0&&$<=A.height-K){se.bindFramebuffer(V.FRAMEBUFFER,we);let Pe=A.textures[Se],nt=Pe.format,st=Pe.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Se);let Ee=sf(Pe);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.bufferData(V.PIXEL_PACK_BUFFER,pe.byteLength,V.STREAM_READ),V.readPixels(G,$,ee,K,At.convert(nt),At.convert(st),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Vt=q!==null?xe.get(q).__webglFramebuffer:null;se.bindFramebuffer(V.FRAMEBUFFER,Vt);let St=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await wg(V,St,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Ke),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,pe),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Ke),V.deleteSync(St),pe}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,G=null,$=0){let ee=Math.pow(2,-$),K=Math.floor(A.image.width*ee),pe=Math.floor(A.image.height*ee),ye=G!==null?G.x:0,Se=G!==null?G.y:0;be.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,ye,Se,K,pe),se.unbindTexture()},this.copyTextureToTexture=function(A,G,$=null,ee=null,K=0,pe=0){let ye,Se,we,Pe,nt,st,Ee,Ke,Vt,St=A.isCompressedTexture?A.mipmaps[pe]:A.image;if($!==null)ye=$.max.x-$.min.x,Se=$.max.y-$.min.y,we=$.isBox3?$.max.z-$.min.z:1,Pe=$.min.x,nt=$.min.y,st=$.isBox3?$.min.z:0;else{let jn=Math.pow(2,-K);ye=Math.floor(St.width*jn),Se=Math.floor(St.height*jn),we=A.isDataArrayTexture?St.depth:A.isData3DTexture?Math.floor(St.depth*jn):1,Pe=0,nt=0,st=0}ee!==null?(Ee=ee.x,Ke=ee.y,Vt=ee.z):(Ee=0,Ke=0,Vt=0);let Mt=At.convert(G.format),Qe=At.convert(G.type),vt;G.isData3DTexture?(be.setTexture3D(G,0),vt=V.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(be.setTexture2DArray(G,0),vt=V.TEXTURE_2D_ARRAY):(be.setTexture2D(G,0),vt=V.TEXTURE_2D),se.activeTexture(V.TEXTURE0),se.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,G.flipY),se.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),se.pixelStorei(V.UNPACK_ALIGNMENT,G.unpackAlignment);let Ht=se.getParameter(V.UNPACK_ROW_LENGTH),Be=se.getParameter(V.UNPACK_IMAGE_HEIGHT),Ve=se.getParameter(V.UNPACK_SKIP_PIXELS),Ln=se.getParameter(V.UNPACK_SKIP_ROWS),lh=se.getParameter(V.UNPACK_SKIP_IMAGES);se.pixelStorei(V.UNPACK_ROW_LENGTH,St.width),se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,St.height),se.pixelStorei(V.UNPACK_SKIP_PIXELS,Pe),se.pixelStorei(V.UNPACK_SKIP_ROWS,nt),se.pixelStorei(V.UNPACK_SKIP_IMAGES,st);let Gr=A.isDataArrayTexture||A.isData3DTexture,Hr=G.isDataArrayTexture||G.isData3DTexture;if(A.isDepthTexture){let jn=xe.get(A),Fs=xe.get(G),di=xe.get(jn.__renderTarget),ch=xe.get(Fs.__renderTarget);se.bindFramebuffer(V.READ_FRAMEBUFFER,di.__webglFramebuffer),se.bindFramebuffer(V.DRAW_FRAMEBUFFER,ch.__webglFramebuffer);for(let Bs=0;Bs<we;Bs++)Gr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.get(A).__webglTexture,K,st+Bs),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,xe.get(G).__webglTexture,pe,Vt+Bs)),V.blitFramebuffer(Pe,nt,Pe+ye,nt+Se,Ee,Ke,Ee+ye,Ke+Se,V.DEPTH_BUFFER_BIT,V.NEAREST);se.bindFramebuffer(V.READ_FRAMEBUFFER,null),se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||xe.has(A)){let jn=xe.get(A),Fs=xe.get(G);se.bindFramebuffer(V.READ_FRAMEBUFFER,k),se.bindFramebuffer(V.DRAW_FRAMEBUFFER,O);for(let di=0;di<we;di++)Gr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,jn.__webglTexture,K,st+di):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,jn.__webglTexture,K),Hr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fs.__webglTexture,pe,Vt+di):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Fs.__webglTexture,pe),K!==0?V.blitFramebuffer(Pe,nt,Pe+ye,nt+Se,Ee,Ke,Ee+ye,Ke+Se,V.COLOR_BUFFER_BIT,V.NEAREST):Hr?V.copyTexSubImage3D(vt,pe,Ee,Ke,Vt+di,Pe,nt,ye,Se):V.copyTexSubImage2D(vt,pe,Ee,Ke,Pe,nt,ye,Se);se.bindFramebuffer(V.READ_FRAMEBUFFER,null),se.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Hr?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(vt,pe,Ee,Ke,Vt,ye,Se,we,Mt,Qe,St.data):G.isCompressedArrayTexture?V.compressedTexSubImage3D(vt,pe,Ee,Ke,Vt,ye,Se,we,Mt,St.data):V.texSubImage3D(vt,pe,Ee,Ke,Vt,ye,Se,we,Mt,Qe,St):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,pe,Ee,Ke,ye,Se,Mt,Qe,St.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,pe,Ee,Ke,St.width,St.height,Mt,St.data):V.texSubImage2D(V.TEXTURE_2D,pe,Ee,Ke,ye,Se,Mt,Qe,St);se.pixelStorei(V.UNPACK_ROW_LENGTH,Ht),se.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Be),se.pixelStorei(V.UNPACK_SKIP_PIXELS,Ve),se.pixelStorei(V.UNPACK_SKIP_ROWS,Ln),se.pixelStorei(V.UNPACK_SKIP_IMAGES,lh),pe===0&&G.generateMipmaps===!0&&G.mipmapsAutoUpdate===!0&&V.generateMipmap(vt),se.unbindTexture()},this.initRenderTarget=function(A){xe.get(A).__webglFramebuffer===void 0&&be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?be.setTextureCube(A,0):A.isData3DTexture?be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?be.setTexture2DArray(A,0):be.setTexture2D(A,0),se.unbindTexture()},this.resetState=function(){B=0,z=0,q=null,se.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Md}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=et._getDrawingBufferColorSpace(e),t.unpackColorSpace=et._getUnpackColorSpace()}};var at={id:"trip",name:"\u51FA\u5DEE",caseShell:8034876,caseTrim:2370872,lining:5464178,lidInner:4674399,ground:1317410,bg:1185567,matcap:{key:[1,.95,.84],fill:[.42,.58,.86],ambient:[.46,.5,.58],rim:[.85,.95,1]},items:{},decals:["ring"],decalColor:"#fff6e0"},_c={"book.pages":16773583,"charger.plug":16752412,"bottle.label":16052194,"bottle.cap":883310,"ball.stripe":16774888,"camera.lens":13496319,"camera.shutter":16735581,"camera.plate":12831442,"book.label":16183782,"socks.cuff":14272767,"hat.band":5913890,"laptop.screen":11125990,"kit.zip":15331820,"toy.muzzle":16773590,"toy.belly":14086651},jd=[{id:"trip",name:"\u51FA\u5DEE",packed:!0},{id:"beach",name:"\u6D77\u6EE9",packed:!0},{id:"holiday",name:"\u8282\u65E5",packed:!1},{id:"winter",name:"\u51AC\u65E5",packed:!1}],Ps=at,Pr=()=>Ps,os=i=>typeof i=="number"?i:parseInt(String(i).replace("#",""),16);function PT(i){let e={};for(let n of bt)i.items&&i.items[n.id]!=null&&(e[n.id]=os(i.items[n.id]));let t={};for(let[n,s]of Object.entries(i.accents||{}))t[n]=os(s);return{...at,...i,caseShell:os(i.caseShell??at.caseShell),caseTrim:os(i.caseTrim??at.caseTrim),lining:os(i.lining??at.lining),lidInner:os(i.lidInner??at.lidInner),ground:os(i.ground??at.ground),bg:os(i.bg??at.bg),matcap:{...at.matcap,...i.matcap||{}},items:e,accents:{..._c,...t},decals:Array.isArray(i.decals)?i.decals:[]}}async function IT(i){let e=new AbortController,t=setTimeout(()=>e.abort(),2500);try{let n=await fetch(new URL("assets/themes/"+i+"/theme.json",document.baseURI).href,{signal:e.signal});if(!n.ok)throw new Error("HTTP "+n.status);return PT(await n.json())}finally{clearTimeout(t)}}async function u0(i){let e=i;if(!e)try{e=localStorage.getItem("g01.theme")||"trip"}catch{e="trip"}return Xd(e)}async function Xd(i){let e=jd.find(t=>t.id===i);if(!e||!e.packed||i===at.id)Ps=at;else try{Ps=await IT(i)}catch{Ps=at}try{localStorage.setItem("g01.theme",Ps.id)}catch{}return Ps}function Yd(i){let e=Ps.decals||[];if(!e.length)return null;let t=2166136261;for(let n of i)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return e[t%e.length]}var d0=i=>{let e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]},p0=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2];function f0(i=at.matcap){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=n.createImageData(256,256),r=i.key||at.matcap.key,a=i.fill||at.matcap.fill,o=i.ambient||at.matcap.ambient,l=i.rim||at.matcap.rim,c=d0([-.5,.62,.6]),h=d0([.6,-.35,.5]);for(let f=0;f<256;f++)for(let p=0;p<256;p++){let d=(p+.5)/256*2-1,v=1-(f+.5)/256*2,m=d*d+v*v,g=Math.sqrt(Math.max(0,1-m)),_=[d,v,g],y=Math.max(0,p0(_,c)),S=Math.max(0,p0(_,h)),x=y**28*.55,M=(1-g)**3*.28,E=(f*256+p)*4;for(let C=0;C<3;C++){let N=o[C]+r[C]*(.78*y**1.5+x)+a[C]*.42*S+l[C]*M;s.data[E+C]=Math.round(Math.min(1,N)*255)}s.data[E+3]=255}n.putImageData(s,0,0);let u=new Ss(t);return u.colorSpace=Cs,u}var $d=(i,e,t)=>Math.max(e,Math.min(t,i));function Je(i,e,t,n=.04,s=2){n=Math.min(n,i/2-1e-4,e/2-1e-4,t/2-1e-4);let r=new Cn(i,e,t,s,s,s),a=i/2-n,o=e/2-n,l=t/2-n,c=r.attributes.position,h=r.attributes.normal;for(let u=0;u<c.count;u++){let f=c.getX(u),p=c.getY(u),d=c.getZ(u),v=$d(f,-a,a),m=$d(p,-o,o),g=$d(d,-l,l),_=f-v,y=p-m,S=d-g,x=Math.hypot(_,y,S)||1;_/=x,y/=x,S/=x,c.setXYZ(u,v+_*n,m+y*n,g+S*n),h.setXYZ(u,_,y,S)}return r}function ze(i,e=[0,0,0],t=[0,0,0],n=null,s={}){let r=new ke().compose(new P(e[0],e[1],e[2]),new Pt().setFromEuler(new En(t[0],t[1],t[2])),new P(...n||[1,1,1]));return i.applyMatrix4(r),{geo:i,...s}}var Ii=(i,e,t,n=18)=>new ni(i,e,t,n),ls=(i,e=16,t=12,...n)=>new _r(i,e,t,...n),yc=Math.PI/2;function NT(i){let e=[],t=[],n=[],s=[];for(let a of i){let o=a.geo.index?a.geo.toNonIndexed():a.geo,l=o.attributes.position,c=o.attributes.normal;for(let h=0;h<l.count;h++){let u=l.getX(h),f=l.getY(h),p=l.getZ(h);e.push(u,f,p),t.push(c.getX(h),c.getY(h),c.getZ(h)),n.push(a.where&&a.where(u,f,p)||a.accent||"base"),s.push(a.shade??1)}}let r=new ft;return r.setAttribute("position",new Ce(e,3)),r.setAttribute("normal",new Ce(t,3)),r.setAttribute("color",new Ce(new Float32Array(e.length),3)),r.userData={role:n,shade:s},r.computeBoundingSphere(),r}function m0(i,e,t){let n=new We(e),s=i.attributes.color,{role:r,shade:a}=i.userData,o={};for(let l=0;l<r.length;l++){let c=n;r[l]!=="base"&&(c=o[r[l]]||(o[r[l]]=new We(t[r[l]]??16777215))),s.setXYZ(l,c.r*a[l],c.g*a[l],c.b*a[l])}s.needsUpdate=!0}function DT(i,e,t,n,s=.01){let r=new Ms,a=i/2-s,o=e/2-s,l=.05;r.moveTo(-a+l,-o),r.lineTo(a-l,-o),r.quadraticCurveTo(a,-o,a,-o+l),r.lineTo(a,o-l),r.quadraticCurveTo(a,o,a-l,o),r.lineTo(n,o),r.absarc(0,o,n,0,Math.PI,!0),r.lineTo(-a+l,o),r.quadraticCurveTo(-a,o,-a,o-l),r.lineTo(-a,-o+l),r.quadraticCurveTo(-a,-o,-a+l,-o);let c=Math.max(.004,t-2*s),h=new vr(r,{depth:c,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:10});return h.rotateX(Math.PI/2),h.translate(0,c/2,0),h}var FT={shirt:()=>[ze(Je(.36,.2,.46,.06),[0,0,.01]),ze(Je(.13,.17,.22,.05),[-.225,0,-.09],[0,.22,0]),ze(Je(.13,.17,.22,.05),[.225,0,-.09],[0,-.22,0]),ze(Je(.17,.05,.07,.02),[0,.1,-.2],[0,0,0],null,{shade:.78}),ze(Je(.04,.014,.3,.006),[0,.103,.05],[0,0,0],null,{shade:.86})],jeans:()=>[ze(Je(.5,.26,.18,.06),[0,0,-.18]),ze(Je(.17,.26,.38,.055),[-.135,-.01,.08],[0,-.04,0]),ze(Je(.17,.26,.38,.055),[.135,-.01,.08],[0,.08,0])],book:()=>[ze(Je(.46,.32,.34,.025)),ze(Je(.24,.008,.16,.012),[0,.163,0],[0,0,0],null,{accent:"book.label"}),ze(Ii(.045,.045,.46,12),[0,0,-.165],[0,0,yc],null,{shade:.82}),ze(Je(.42,.27,.025,.01),[0,0,.172],[0,0,0],null,{accent:"book.pages"}),ze(Je(.04,.012,.1,.004),[.1,-.1,.225],[0,.15,0],null,{accent:"book.ribbon"})],charger:()=>[ze(Je(.2,.2,.16,.045),[-.1,0,0]),ze(Je(.07,.04,.06,.012),[-.1,.115,0],[0,0,0],null,{accent:"charger.plug"}),ze(new yr(.13,.03,8,28),[.08,-.07,0],[yc,0,0],null,{shade:.88})],bottle:()=>[ze(Ii(.135,.15,.3),[0,-.09,0],[0,0,0],null,{where:(i,e)=>Math.abs(e+.09)<.05?"bottle.label":null}),ze(Ii(.055,.135,.07),[0,.095,0]),ze(Ii(.05,.055,.09),[0,.17,0]),ze(Ii(.062,.062,.05,14),[0,.235,0],[0,0,0],null,{accent:"bottle.cap"})],ball:()=>[ze(ls(.25,22,14),[0,0,0],[0,0,0],null,{where:(i,e,t)=>Math.floor((Math.atan2(t,i)+Math.PI)/(Math.PI/3))%2===0?"ball.stripe":null})],camera:()=>[ze(Je(.38,.2,.26,.03),[0,0,-.04]),ze(Je(.36,.014,.24,.012),[0,.103,-.04],[0,0,0],null,{accent:"camera.plate"}),ze(Ii(.115,.12,.17,20),[0,0,.185],[yc,0,0],null,{shade:1.2}),ze(Ii(.088,.088,.012,20),[0,0,.277],[yc,0,0],null,{accent:"camera.lens"}),ze(Je(.12,.05,.1,.02),[0,.115,-.06],[0,0,0],null,{accent:"camera.plate"}),ze(Je(.05,.02,.04,.006),[.12,.105,-.1],[0,0,0],null,{accent:"camera.shutter"})],socks:()=>[ze(Je(.13,.11,.24,.025),[-.035,0,-.03],[0,0,0],null,{where:(i,e,t)=>e>.02&&t<-.09?"socks.cuff":null}),ze(Je(.2,.11,.13,.025),[.035,0,.085])],hat:()=>[ze(Ii(.25,.25,.025,26),[0,-.075,0]),ze(Ii(.125,.145,.16,22),[0,0,0],[0,0,0],null,{where:(i,e)=>e<-.045?"hat.band":null})],laptop:()=>[ze(DT(.5,.36,.05,.05,.012)),ze(Je(.5,.03,.045,.012),[0,.012,-.165]),ze(Je(.42,.01,.25,.004),[0,.027,-.01],[0,0,0],null,{accent:"laptop.screen"})],kit:()=>[ze(new ni(.1,.1,.28,18,1,!1,Math.PI,Math.PI).rotateZ(-Math.PI/2),[0,-.1,0]),ze(Je(.28,.03,.2,.012),[0,-.085,0]),ze(Je(.28,.012,.022,.005),[0,.1,0],[0,0,0],null,{accent:"kit.zip"}),ze(Je(.06,.012,.026,.005),[.165,.05,0],[0,0,.5],null,{accent:"kit.zip"})],toy:()=>[ze(ls(.115,16,12),[0,-.04,0],[0,0,0],[1,.85,.75],{where:(i,e,t)=>e<-.04&&t>.055?"toy.belly":null}),ze(ls(.09,16,12),[0,.065,.02]),ze(ls(.042,10,8),[-.078,.145,.01]),ze(ls(.042,10,8),[.078,.145,.01]),ze(ls(.04,10,8),[0,.05,.105],[0,0,0],[1,.8,.6],{accent:"toy.muzzle"}),ze(ls(.045,10,8),[-.135,-.03,.03]),ze(ls(.045,10,8),[.135,-.03,.03])]};function g0(i){let e=bt[i],t=NT((FT[e.id]||(()=>[ze(Je(...e.size,.03))]))());return e.id==="socks"&&t.scale(1.3,1.3,1.3),t}function v0(){return Je(1,.026,.07,.008)}function _0(){return Je(.085,.038,.1,.012)}function xc(i){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");if(i==="ring")n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.arc(64/2,64/2,64/2-6,0,Math.PI*2),n.stroke(),n.filter="blur(2px)",n.drawImage(t,0,0);else{let r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64)}let s=new Ss(t);return s.colorSpace=Cs,s}function y0(i,e=at.decalColor){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(s.translate(256/2,256/2),s.fillStyle=e,s.strokeStyle=e,s.lineCap="round",s.lineJoin="round",i==="palm"){s.lineWidth=16,s.beginPath(),s.moveTo(-14,96),s.quadraticCurveTo(-6,20,14,-26),s.stroke(),s.lineWidth=12;for(let[a,o]of[[-92,-18],[-70,-62],[-16,-86],[40,-70],[78,-26]])s.beginPath(),s.moveTo(14,-26),s.quadraticCurveTo((14+a)/2,(o-26)/2-40,a,o),s.stroke()}else if(i==="sun"){s.beginPath(),s.arc(0,0,44,0,Math.PI*2),s.fill(),s.lineWidth=12;for(let a=0;a<8;a++){let o=a/8*Math.PI*2;s.beginPath(),s.moveTo(Math.cos(o)*66,Math.sin(o)*66),s.lineTo(Math.cos(o)*92,Math.sin(o)*92),s.stroke()}}else if(i==="shell"){s.beginPath(),s.moveTo(0,84);for(let a=0;a<=8;a++){let o=Math.PI+a/8*Math.PI;s.lineTo(Math.cos(o)*92,Math.sin(o)*92+14)}s.closePath(),s.fill()}else{s.beginPath();for(let a=0;a<10;a++){let o=a%2?40:96,l=-Math.PI/2+a/10*Math.PI*2;s.lineTo(Math.cos(l)*o,Math.sin(l)*o)}s.closePath(),s.fill()}let r=new Ss(n);return r.colorSpace=Cs,r}var Di=document.querySelector("#c"),Zd=new URLSearchParams(location.search),x0={aa:Zd.get("aa")!=="0"&&Ue.RENDER.antialias,pr:Zd.has("pr")?bn(Number(Zd.get("pr"))||1,.25,2):Math.min(window.devicePixelRatio,Ue.RENDER.maxPixelRatio)},BT=2,so=Ue.CASE,Ni=null,Kt=null,Wt=null;var bc=new P(0,1.6,1).normalize(),S0=new P(0,bc.z,-bc.y).normalize(),M0=-.12,Cc=at,Ir=null,Sc=null,ro=null,C0=Ue.LIMITS.maxItems,Rc=bt.map((i,e)=>g0(e)),sp=bt.map(i=>new zn({color:16777215,vertexColors:!0,transparent:(i.alpha??1)<1,opacity:i.alpha??1})),UT=new gn({color:0}),hi=bt.map((i,e)=>{let t=new Qi(Rc[e],sp[e],C0);return t.instanceMatrix.setUsage(Xa),t.frustumCulled=!1,t.userData.type=e,t.count=0,t}),Br=bt.map(()=>[]),In=new Qi(new fr(1,18).rotateX(-Math.PI/2),new gn({map:xc("blob"),color:726048,transparent:!0,opacity:.78,depthWrite:!1}),C0);In.instanceMatrix.setUsage(Xa);In.frustumCulled=!1;In.count=0;In.renderOrder=1;var wc=[],ep=0,R0=12,OT=2040627,zT=16758531,b0=.012,P0=new zn({color:OT}),I0=new zn({color:zT}),Fi=new Qi(v0(),P0,R0),Bi=new Qi(_0(),I0,R0);for(let i of[Fi,Bi])i.instanceMatrix.setUsage(Xa),i.frustumCulled=!1,i.count=0,i.visible=!1,i.renderOrder=2;var Tc=[],eo=0;function rp(){let i=eo>0&&ro!=="silhouette";Fi.visible=i,Bi.visible=i}var to=new zn({color:at.caseShell}),no=new zn({color:at.lining}),tp=new zn({color:at.lidInner}),Lr=new zn({color:at.caseTrim}),kT=new gn({color:14278115}),ap=new gn({color:at.ground}),VT=new gn({color:16777215}),io=new Qn,L0=[],N0=Ar.degToRad(-105),GT=0,cn={hinge:null,closed:!1,anim:null},Ka=null,Qa=null,Pn=null;function Vn(i,e,t,n,s,r=io){let a=new Bt(i,e);return a.position.set(t,n,s),a.userData.mat=e,r.add(a),L0.push(a),a}function HT(){let{w:i,d:e,h:t,wall:n}=so,s=.01;Vn(Je(i+2*n+2*s,.16,e+2*n+2*s,.05),no,0,-.08,0);for(let o of[-1,1])Vn(Je(n,t,e+2*n+2*s,.03),to,o*(i/2+s+n/2),t/2,0),Vn(new Cn(s,t-.03,e),no,o*(i/2+s/2),(t-.03)/2,0),Vn(Je(i,t,n,.03),to,0,t/2,o*(e/2+s+n/2)),Vn(new Cn(i,t-.03,s),no,0,(t-.03)/2,o*(e/2+s/2)),Vn(Je(n+2*s+.04,.03,e+2*n+2*s+.04,.012),Lr,o*(i/2+s+n/2),t+.015,0),Vn(Je(i,.03,n+2*s+.04,.012),Lr,0,t+.015,o*(e/2+s+n/2));Vn(Je(i*.4,.08,.08,.03),Lr,0,t*.55,e/2+s+n+.03);let r=new Qn;r.position.set(0,t,-(e/2+s+n)),r.rotation.x=N0,io.add(r),Vn(new ni(.045,.045,i*.92,10).rotateZ(Math.PI/2),Lr,0,t,-(e/2+s+n));let a=e+2*n+2*s;Vn(Je(i+2*n+2*s,.12,a,.05),to,0,.06,a/2,r),Vn(Je(i-.1,.04,e-.1,.015),tp,0,-.02,a/2,r),Pn=new Bt(new ii(.7,.7),new gn({transparent:!0,depthWrite:!1,opacity:.92})),Pn.rotation.x=Math.PI/2,Pn.position.set(i*.22,-.045,a/2),Pn.visible=!1,r.add(Pn),cn.hinge=r}var np=[],D0=null,WT=.9,Jd=new P;function qT(i){let e=0;for(let t of np)Jd.copy(t).project(i),e=Math.max(e,Math.abs(Jd.x),Math.abs(Jd.y));return e}function F0(){Ni=new mc({canvas:Di,antialias:x0.aa,powerPreference:"high-performance"}),Ni.setPixelRatio(x0.pr),Ni.shadowMap.enabled=!1,Kt=new xa,Kt.background=new We(at.bg),Wt=new sn(48,1,.1,60),Ka=new Bt(new ii(30,30),ap),Ka.rotation.x=-Math.PI/2,Ka.position.y=-.17,Kt.add(Ka),Qa=new Bt(new ii(so.w+2.4,so.d+2.4),new gn({map:xc("blob"),color:924202,transparent:!0,opacity:.75,depthWrite:!1})),Qa.rotation.x=-Math.PI/2,Qa.position.y=-.165,Kt.add(Qa),Kt.add(io),HT();for(let e of hi)Kt.add(e);Kt.add(In),Kt.add(Fi),Kt.add(Bi);let i=xc("ring");for(let e=0;e<4;e++){let t=new wa(new pr({map:i,color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));t.visible=!1,t.renderOrder=10,Kt.add(t),Is.push(t)}return Ct.mesh=new Bt(Rc[0],new gn({color:16773800,side:Zt,transparent:!0,opacity:.9,depthWrite:!1})),Ct.mesh.visible=!1,Ct.mesh.renderOrder=5,Kt.add(Ct.mesh),io.updateMatrixWorld(!0),io.traverse(e=>{if(!e.isMesh)return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;for(let n of[t.min.x,t.max.x])for(let s of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])np.push(e.localToWorld(new P(n,s,r)))}),D0=new ln().setFromPoints(np).getCenter(new P),Pc(Cc),{renderer:Ni,scene:Kt,camera:Wt}}function Pc(i){Cc=i,Sc&&Sc.dispose(),Sc=f0(i.matcap||at.matcap);for(let e of[...sp,to,no,tp,Lr,P0,I0])e.matcap=Sc,e.needsUpdate=!0;bt.forEach((e,t)=>m0(Rc[t],(i.items&&i.items[e.id])??e.color,i.accents||_c)),to.color.set(i.caseShell),no.color.set(i.lining),tp.color.set(i.lidInner??i.lining),Lr.color.set(i.caseTrim),Kt&&Kt.background.set(ro==="silhouette"?16777215:i.bg),ap.color.set(i.ground),Ic(Ir)}function Ic(i){Ir=i||null,Pn&&(Pn.visible=!!Ir&&ro!=="silhouette",Ir&&(Pn.material.map&&Pn.material.map.dispose(),Pn.material.map=y0(Ir,Cc.decalColor||at.decalColor),Pn.material.needsUpdate=!0))}function B0(i){ro=i||null;let e=ro==="silhouette";hi.forEach((t,n)=>t.material=e?UT:sp[n]);for(let t of L0)t.material=e?kT:t.userData.mat;Ka.material=e?VT:ap,Kt.background.set(e?16777215:Cc.bg),In.visible=!e,Qa.visible=!e,rp();for(let t of Is)t.visible=!1;Ct.item=null,Pn.visible=!e&&!!Ir}function op(i,e){let t=i?GT:N0;if(cn.anim=null,cn.closed=i,!e){cn.hinge.rotation.x=t;return}cn.anim={t0:performance.now(),from:cn.hinge.rotation.x,to:t}}function U0(i){if(!cn.anim)return;let e=bn((i-cn.anim.t0)/Ue.LID_MS,0,1),t=1-(1-e)**3;cn.hinge.rotation.x=cn.anim.from+(cn.anim.to-cn.anim.from)*t,e>=1&&(cn.anim=null)}function O0(){return cn.closed}var _n=new ke,Ec=new P,w0=new Pt,jT=new P(1,1,1),XT=new Pt,Dr=new P;function YT(i){if(i.shadow<0)return;let{x:e,y:t,z:n,w:s}=i.body.quaternion,r=1-2*(t*t+n*n),a=2*(e*t-n*s),o=2*(e*n+t*s),l=2*(e*t+n*s),c=1-2*(e*e+n*n),h=2*(t*n-e*s),u=2*(e*n-t*s),f=2*(t*n+e*s),p=1-2*(e*e+t*t),d=i.half.x,v=i.half.y,m=i.half.z,g=Math.abs(r)*d+Math.abs(a)*v+Math.abs(o)*m,_=Math.abs(u)*d+Math.abs(f)*v+Math.abs(p)*m,y=Math.abs(l)*d+Math.abs(c)*v+Math.abs(h)*m;Ec.set(i.body.position.x,i.body.position.y-y+.006,i.body.position.z),Dr.set(g*1.3,1,_*1.3),_n.compose(Ec,XT,Dr),In.setMatrixAt(i.shadow,_n),In.instanceMatrix.needsUpdate=!0}function $T(i){i.shadow=wc.length?wc.pop():ep++,In.count=ep}function ZT(i){i.shadow<0||(_n.makeScale(0,0,0),In.setMatrixAt(i.shadow,_n),In.instanceMatrix.needsUpdate=!0,wc.push(i.shadow),i.shadow=-1)}var JT=new Pt().setFromAxisAngle(new P(0,1,0),Math.PI/4),Kd=new Pt,Mc=new P;function KT(i){if(i.strap<0)return;let t=bt[i.type].shape==="box"?2*Math.hypot(i.half.x,i.half.z)*.92:2*i.half.x*.8;Kd.copy(i.body.quaternion).multiply(JT),Mc.set(0,i.half.y+b0,0).applyQuaternion(i.body.quaternion).add(i.body.position),Dr.set(t,1,1),_n.compose(Mc,Kd,Dr),Fi.setMatrixAt(i.strap,_n),Mc.set(0,i.half.y+b0+.034,0).applyQuaternion(i.body.quaternion).add(i.body.position),_n.compose(Mc,Kd,jT),Bi.setMatrixAt(i.strap,_n),Fi.instanceMatrix.needsUpdate=!0,Bi.instanceMatrix.needsUpdate=!0}function QT(i){i.strap=Tc.length?Tc.pop():eo++,Fi.count=eo,Bi.count=eo,rp()}function eE(i){i.strap<0||(_n.makeScale(0,0,0),Fi.setMatrixAt(i.strap,_n),Bi.setMatrixAt(i.strap,_n),Fi.instanceMatrix.needsUpdate=!0,Bi.instanceMatrix.needsUpdate=!0,Tc.push(i.strap),i.strap=-1)}function Ac(i){Ec.copy(i.body.position),w0.copy(i.body.quaternion);let e=i.pop||1;Dr.set(e,e,e),_n.compose(Ec,w0,Dr),hi[i.type].setMatrixAt(i.slot,_n),hi[i.type].instanceMatrix.needsUpdate=!0,i.needSync=!1,YT(i),KT(i)}function z0(i){let e=Br[i.type];i.slot=e.length,e.push(i),hi[i.type].count=e.length,i.shadow>=0||$T(i),i.fixed&&!(i.strap>=0)&&QT(i),Ac(i)}function Lc(i){let e=Br[i.type],t=e.length-1;if(i.slot!==t){let n=e[t];e[i.slot]=n,n.slot=i.slot,Ac(n)}e.pop(),hi[i.type].count=t,i.slot=-1,ZT(i),eE(i)}function k0(){for(let i of Br)i.length=0;for(let i of hi)i.count=0;wc.length=0,ep=0,In.count=0,Tc.length=0,eo=0,Fi.count=0,Bi.count=0,rp()}function V0(){let i=0;for(let e of Br)i+=e.length;return i}function Nc(){let i=!1;for(let e of Br)for(let t of e)t.body.sleepState!==BT?(Ac(t),t.needSync=!0,i=!0):t.needSync&&(Ac(t),i=!0);if(i)for(let e of hi)e.count&&(e.instanceMatrix.needsUpdate=!0)}var Nr=new Map,Is=[],tE=0,Ct={mesh:null,item:null,t0:0,ms:0},cs=0,Fr=!1,Qd=0,T0=new En,E0=new Pt,ip=new Pt;function lp(i){Fr=!!i,Fr&&cp()}function cp(){for(let i of Nr.keys())i.pop=1;Nr.clear();for(let i of Is)i.visible=!1;Ct.item=null,cs=0}function G0(i){Fr||!i||i.state!=="inCase"||(Nr.set(i,performance.now()),i.needSync=!0)}function H0(i){if(Fr||!Is.length)return;let e=Is[tE++%Is.length];e.position.set(i.x,i.y,i.z),e.userData.t0=performance.now(),e.visible=!0,e.material.opacity=.95}function hp(i,e){Fr||!Ct.mesh||(Ct.item=i,Ct.t0=performance.now(),Ct.ms=e,Ct.mesh.geometry=Rc[i.type])}function up(i){Fr||(cs=Math.min(1,cs+i))}function W0(i){let e=Qd?Math.min(.1,(i-Qd)/1e3):0;Qd=i,cs>0&&(cs=Math.max(0,cs-Ie.SHAKE_DECAY*e));for(let[t,n]of Nr){if(t.state!=="inCase"){t.pop=1,Nr.delete(t);continue}let s=(i-n)/Ie.PRESS_MS;s>=1?(t.pop=1,t.needSync=!0,Nr.delete(t)):(t.pop=1+(Ie.PRESS_POP-1)*(s<.35?s/.35:1-(s-.35)/.65),t.needSync=!0)}for(let t of Is){if(!t.visible)continue;let n=(i-t.userData.t0)/Ie.RING_MS;if(n>=1){t.visible=!1;continue}let s=Ie.RING_SIZE*(.25+.75*fo.outCubic(n));t.scale.set(s,s,1),t.material.opacity=.95*(1-n*n)}if(Ct.item){let t=Ct.item;if((i-Ct.t0)/Ct.ms>=1||t.state!=="inCase")Ct.item=null;else{Ct.mesh.position.copy(t.body.position),Ct.mesh.quaternion.copy(t.body.quaternion);let s=1.1+.035*Math.sin(i/45);Ct.mesh.scale.set(s,s,s),Ct.mesh.material.opacity=.55+.4*Math.sin(i/60)}}Ct.mesh.visible=!!Ct.item}var Dc=new Va,A0=new ce,q0=new on(new P(0,1,0),0),nE=new on(new P(0,1,0),0),Li=new P;function dp(i,e){let t=Di.getBoundingClientRect();A0.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Dc.setFromCamera(A0,Wt)}function pp(i,e){dp(i,e);for(let s of hi)s.boundingSphere=null;let t=Dc.intersectObjects(hi,!1);if(!t.length)return null;let n=Br[t[0].object.userData.type][t[0].instanceId];return n&&n.state==="inCase"?{item:n,point:{x:t[0].point.x,y:t[0].point.y,z:t[0].point.z}}:null}function j0(i,e){return dp(i,e),Dc.ray.intersectPlane(nE,Li)&&Math.abs(Li.x)<=so.w/2&&Math.abs(Li.z)<=so.d/2?{x:Li.x,z:Li.z}:null}function X0(i){q0.constant=-i}function Y0(i,e){return dp(i,e),Dc.ray.intersectPlane(q0,Li)?{x:Li.x,y:Li.y,z:Li.z}:null}var iE=new P;function fp(i,e,t){let n=iE.set(i,e,t).project(Wt),s=Di.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}function $0(){let i=Di.clientWidth,e=Di.clientHeight;if(!i||!e)return!1;Ni.setSize(i,e,!1),Wt.aspect=i/e,Wt.updateProjectionMatrix();let t=D0,n=2,s=40;for(let l=0;l<40;l++){let c=(n+s)/2,h=-M0*c*Math.tan(Ar.degToRad(Wt.fov)/2),u=t.clone().addScaledVector(S0,h);Wt.position.copy(u).addScaledVector(bc,c),Wt.lookAt(u),qT(Wt)<=WT?s=c:n=c}let r=s,a=-M0*r*Math.tan(Ar.degToRad(Wt.fov)/2),o=t.clone().addScaledVector(S0,a);return Wt.position.copy(o).addScaledVector(bc,r),Wt.lookAt(o),ip.copy(Wt.quaternion),!0}function Z0(){let i=Ar.degToRad(Ie.SHAKE_MAX_DEG)*cs*cs;if(i>0){let e=performance.now()/1e3;T0.set(Math.sin(e*29.7)*i*.7,Math.sin(e*37.1+1.3)*i,Math.sin(e*43.3+2.1)*i*.6,"YXZ"),E0.setFromEuler(T0),Wt.quaternion.copy(ip).multiply(E0)}else Wt.quaternion.copy(ip);Ni.render(Kt,Wt)}function Fc(){return{drawCalls:Ni.info.render.calls,triangles:Ni.info.render.triangles,pixelRatio:Ni.getPixelRatio()}}var Ur=Ue.CASE;function mp(i){let e=i.cell??.6;return{cell:e,cols:Math.max(1,Math.floor((Ur.w-.1)/e)),rows:Math.max(1,Math.floor((Ur.d-.1)/e))}}function J0(i,e){let{cols:t,rows:n}=mp(i),s=t*n,r=i.types*i.perType,a=Math.floor(r/s),o=new Array(s).fill(a),l=Us(go(s),e);for(let f=0;f<r%s;f++)o[l[f]]++;if(i.mound){let f=(t-1)/2,p=(n-1)/2,d=g=>(g%t-f)**2+(Math.floor(g/t)-p)**2,v=go(s).sort((g,_)=>d(g)-d(_)),m=Math.min(Math.floor(s/3),Math.floor((a-1)*s/2));for(let g=0;g<m;g++)o[v[g]]++,o[v[s-1-g]]--}let c=Math.max(...o),h=[];for(let f=0;f<c;f++){let p=Us(go(s).filter(d=>o[d]>f),e);for(let d of p)h.push(d)}let u=Math.floor(e()*i.types);return h.map((f,p)=>({col:f,type:(p+u)%i.types}))}function K0(i,e,t,n,s,r){let{cell:a,cols:o,rows:l}=t,c=s.x+.05,h=s.z+.05,u=bn((i.col%o-(o-1)/2)*a+(r()-.5)*e.jitter,-Ur.w/2+c,Ur.w/2-c),f=bn((Math.floor(i.col/o)-(l-1)/2)*a+(r()-.5)*e.jitter,-Ur.d/2+h,Ur.d/2-h),p=(n[i.col]??0)+s.y+.02;return{x:u,y:p,z:f,euler:[(r()-.5)*e.tilt,(r()-.5)*2*e.yaw,(r()-.5)*e.tilt]}}var Q0="g01.";function Ui(i,e){try{let t=localStorage.getItem(Q0+i);return t==null?e:JSON.parse(t)}catch{return e}}function Ls(i,e){try{localStorage.setItem(Q0+i,JSON.stringify(e))}catch{}}var Bc=[1,5,10,20,50,100];function ev(i){let e=Ui("fail."+i,0)+1;return Ls("fail."+i,e),e}function gp(i){let e=Ui("fail."+i,0),t=0;for(let n of Bc)e>=n&&(t=n);return{count:e,tier:t,next:Bc.find(n=>n>e)||null}}function rE(i){let e=new TextEncoder().encode(JSON.stringify(i)),t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function aE(i){if(!i)return null;try{let e=i.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";let t=atob(e),n=Uint8Array.from(t,s=>s.charCodeAt(0));return JSON.parse(new TextDecoder().decode(n))}catch{return null}}function Uc(){return new Date(Date.now()+480*6e4).toISOString().slice(0,10)}var Oc=i=>"daily."+i;function oE(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return 1e3+e%9e3}function tv(i){return{name:"\u6BCF\u65E5\u884C\u674E\u7BB1",types:8,perType:3,seed:oE(i),jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:`\u6BCF\u65E5\u9650\u5B9A \xB7 ${Number(i.slice(5,7))} \u6708 ${Number(i.slice(8,10))} \u65E5 \xB7 \u8FDB\u5EA6\u81EA\u52A8\u4FDD\u5B58\uFF0C\u968F\u65F6\u56DE\u6765\u63A5\u7740\u88C5`}}function zc(){let i=new URLSearchParams(location.search);return{share:aE(i.get("share")),theme:i.get("theme")||"",artgate:i.get("artgate")||"",dev:i.get("dev")==="1",daily:i.get("daily")==="1",yaw:i.get("yaw")||""}}function nv(i){return location.origin+location.pathname+"?share="+rE(i)}async function iv(i,e,t,n){try{if(window.wx&&typeof window.wx.updateAppMessageShareData=="function")return window.wx.updateAppMessageShareData({title:e,desc:t,link:i,imgUrl:n,success(){},cancel(){}}),"wx"}catch{}try{if(navigator.share)return await navigator.share({title:e,text:t,url:i}),"native"}catch(s){if(s&&s.name==="AbortError")return"abort"}try{return await navigator.clipboard.writeText(i),"copy"}catch{}return"none"}var it=i=>document.querySelector(i),ov=i=>"#"+i.toString(16).padStart(6,"0"),lv=it("#app"),wp=it("#fly"),cE=it("#chips"),vp=it("#slotbar"),cv=[...document.querySelectorAll("#slotRow .slot")],hE=it("#hud1"),uE=it("#hud2"),dE=it("#slotHint"),_p=it("#toast"),pE=it("#flash"),Mp=it("#overlay"),yp=it("#ovTitle"),xp=it("#ovSub"),Or=it("#ovBtn"),Sp=it("#ovBtn2"),sv=it("#ovBadge"),rv=it("#ovShare"),hv=it("#home"),yn=new Map,Vc=new Set,Tp=bt.map(i=>i.color),kc=null,Oi=null,fE={play:"\u8FDB\u884C\u4E2D",win:"\u901A\u5173",lose:"\u7206\u7BB1",idle:"\u5F85\u673A"},uv=i=>Tp[i];function Ep(i){Tp=bt.map(t=>(i.items&&i.items[t.id])??t.color),document.documentElement.style.setProperty("--brand",ov(i.caseShell));let e=Ie.LAND_BACK-1;document.documentElement.style.setProperty("--pop0",(1+e*.245).toFixed(3)),document.documentElement.style.setProperty("--pop1",(1-e*.067).toFixed(3)),document.documentElement.style.setProperty("--magnet-ms",Ie.MAGNET_MS+"ms")}function Ap(i){kc=i}function dv(i){for(let e of i){let t=yn.get(e.id);t&&Rp(t,e)}}function pv(i){dE.textContent=i}function Cp(i){document.body.classList.toggle("clean",!!i)}function Rp(i,e){let t=bt[e.type],n=cv[0].offsetWidth||44,s=t.id==="bottle"?Math.round(n*.62):n,r=t.id==="laptop"?Math.round(n*.72):t.id==="hat"?Math.round(n*.8):n;i.dataset.type=t.id,i.style.setProperty("--col",ov(Tp[e.type])),i.style.setProperty("--chip",s+"px"),i.style.width=s+"px",i.style.height=r+"px"}function ao(i){i.forEach((e,t)=>{let n=yn.get(e.id);n||(n=document.createElement("div"),n.className="chip "+bt[e.type].shape,Rp(n,e),n.classList.add("landing"),cE.appendChild(n),yn.set(e.id,n));let s=cv[t];n.style.setProperty("--x",s.offsetLeft+(s.offsetWidth-n.offsetWidth)/2+"px"),n.style.setProperty("--y",s.offsetTop+(s.offsetHeight-n.offsetHeight)/2+"px")})}function fv(i,e,t){let n=yn.get(i.id);if(!n){t();return}let s=lv.getBoundingClientRect(),r={x:e.x-s.left,y:e.y-s.top},a=document.createElement("div");a.className="fly "+bt[i.type].shape,Rp(a,i),n.classList.add("landing"),wp.appendChild(a);let o=a.offsetWidth/2,l=a.offsetHeight/2,c=n.getBoundingClientRect(),h={x:c.left-s.left+c.width/2,y:c.top-s.top+c.height/2},u=Ie.FLY_ARC*Math.hypot(h.x-r.x,h.y-r.y),f=performance.now(),p={done:!1,raf:0,timer:0},d=()=>{let v=kc??Math.min(1,(performance.now()-f)/Ie.FLY_MS),m=fo.outCubic(v),g=cf(r,h,m,u),_=Ie.FLY_SCALE_FROM+(1-Ie.FLY_SCALE_FROM)*m;a.style.transform=`translate(${g.x-o}px, ${g.y-l}px) scale(${_})`,kc===null&&v<1&&(p.raf=requestAnimationFrame(d))};p.land=()=>{p.done||(p.done=!0,cancelAnimationFrame(p.raf),clearTimeout(p.timer),Vc.delete(p),a.remove(),n.classList.remove("landing"),n.classList.add("pop"),mE(i),t())},Vc.add(p),d(),kc===null&&(p.timer=setTimeout(p.land,Ie.FLY_MS))}function mE(i){let e=yn.get(i.id);if(!e)return;let t=r=>parseFloat(r.style.getPropertyValue("--x"))||0,n=t(e),s=[e];for(let[r,a]of yn){if(a===e||a.dataset.type!==e.dataset.type||a.classList.contains("clearing"))continue;let o=t(a)<n?1:-1;a.style.setProperty("--mx",o*Ie.MAGNET_PX+"px"),a.classList.remove("magnet"),a.offsetWidth,a.classList.add("magnet"),s.push(a)}e.style.setProperty("--mx",Ie.MAGNET_PX+"px"),setTimeout(()=>{for(let r of s)r.style.removeProperty("--mx")},Ie.MAGNET_MS+30)}function mv(i){for(let e of i){let t=yn.get(e);t&&(t.classList.remove("hitflash"),t.offsetWidth,t.classList.add("hitflash"))}}function gv(i,e){for(let t of i)yn.get(t)?.classList.add("clearing");setTimeout(()=>{for(let t of i)yn.get(t)?.remove(),yn.delete(t);e()},260)}function vv(i,e){let t=yn.get(i);if(!t)return;let n=t.getBoundingClientRect(),s=lv.getBoundingClientRect(),r=n.left-s.left+n.width/2,a=n.top-s.top+n.height/2;for(let o=0;o<Ie.BURST_PER_CHIP;o++){let l=document.createElement("i");l.className="pt";let c=5+Math.random()*7;l.style.width=l.style.height=c+"px",o%2&&(l.style.borderRadius="50%"),l.style.background=o%3===0?"#ffffff":e,wp.appendChild(l);let h=o/Ie.BURST_PER_CHIP*Math.PI*2+Math.random()*.7,u=Ie.BURST_PX*(.55+Math.random()*.6);l.animate([{transform:`translate(${r-c/2}px, ${a-c/2}px) scale(1)`,opacity:1},{transform:`translate(${r+Math.cos(h)*u-c/2}px, ${a+Math.sin(h)*u*.7-18+26-c/2}px) scale(.2)`,opacity:0}],{duration:Ie.BURST_MS,easing:"cubic-bezier(.1, .7, .3, 1)"}).onfinish=()=>l.remove()}}function _v(i){pE.animate([{opacity:i},{opacity:0}],{duration:140,easing:"ease-out"})}function yv(){vp.classList.remove("pulse"),vp.offsetWidth,vp.classList.add("pulse")}function xv(){for(let i of Vc)i.done=!0,cancelAnimationFrame(i.raf),clearTimeout(i.timer);Vc.clear(),yn.forEach(i=>i.remove()),yn.clear(),wp.replaceChildren()}function Sv(i,e){Mp.classList.toggle("win",i==="win");let t=e.custom?e.name:`\u7B2C ${e.level+1} \u5173 \xB7 ${e.name}`;sv.replaceChildren(),rv.classList.toggle("hidden",i!=="lose");let n=i==="win"&&!!e.allClear;Sp.classList.toggle("hidden",!n),i==="win"?n?(yp.textContent="\u5168\u901A\u5173\uFF01",xp.textContent=`${e.total} \u5173\u5168\u90E8\u88C5\u5B8C \xB7 ${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Or.textContent="\u56DE\u4E3B\u9875",Or.onclick=e.onNext,Sp.textContent=`\u518D\u88C5\u4E00\u6B21\u7B2C ${e.level+1} \u5173`,Sp.onclick=e.onRetry):(yp.textContent="\u51FA\u53D1\uFF01",xp.textContent=`${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Or.textContent=e.daily?"\u56DE\u4E3B\u9875":"\u4E0B\u4E00\u5173",Or.onclick=e.onNext):(yp.textContent="\u7206\u7BB1\u4E86\uFF01",xp.textContent=`${t} \xB7 7 \u4E2A\u69FD\u4F4D\u585E\u6EE1\uFF0C\u6CA1\u51D1\u9F50\u4E09\u4E2A\u540C\u6B3E \xB7 \u7528\u65F6 ${e.secs}s`,Or.textContent=e.shared?"\u6211\u81EA\u5DF1\u518D\u6765\u4E00\u5C40":"\u518D\u8BD5\u4E00\u6B21",Or.onclick=e.onRetry,e.fail&&sv.appendChild(gE(e.fail)),rv.onclick=e.onShare),Mp.classList.remove("hidden")}function gE(i){let e=document.createElement("div");e.className="badge";let t=document.createElement("span");t.className="medals";for(let s of Bc){let r=document.createElement("span");r.className="medal"+(i.count>=s?" on":""),r.textContent=String(s),t.appendChild(r)}let n=document.createElement("span");return n.className="medalNote",n.textContent=`\u8FD9\u5173\u8D25\u4E86 ${i.count} \u6B21${i.next?` \xB7 \u518D\u8D25 ${i.next-i.count} \u6B21\u89E3\u9501\u4E0B\u4E00\u679A\u5FBD\u7AE0`:" \xB7 \u5FBD\u7AE0\u5DF2\u96C6\u6EE1"}`,e.append(t,n),e}function Pp(){Mp.classList.add("hidden")}function Mv(i){Oi=i,it("#btnHome").onclick=Gc,it("#homeClose").onclick=bp,it("#homeDaily").onclick=()=>{bp(),i.onDaily()},it("#tglSfx").onchange=e=>i.onToggle("sfx",e.target.checked),it("#tglMusic").onchange=e=>i.onToggle("music",e.target.checked),it("#tglVib").onchange=e=>i.onToggle("vib",e.target.checked)}function Gc(){if(!Oi)return;Pp();let i=it("#homeLevels");i.replaceChildren(),Oi.levels().forEach((l,c)=>{let h=document.createElement("button");h.className="lv";let u=document.createElement("b");u.textContent=`\u7B2C ${c+1} \u5173`;let f=document.createElement("span");f.textContent=l.name,h.append(u,f);let p=document.createElement("em");l.fail.count?p.textContent=`\u8D25 ${l.fail.count} \u6B21${l.fail.tier?` \xB7 \u5FBD\u7AE0 ${l.fail.tier}`:""}${l.won?" \xB7 \u5DF2\u901A":""}`:l.won?p.textContent="\u5DF2\u901A\u5173":p.textContent="\u8FD8\u6CA1\u73A9",h.appendChild(p),h.onclick=()=>{bp(),Oi.onLevel(c)},i.appendChild(h)});let e=Oi.daily(),t=it("#homeDaily");t.replaceChildren();let n=document.createElement("b");n.textContent="\u6BCF\u65E5\u884C\u674E\u7BB1";let s=document.createElement("span"),r=e.saved&&Array.isArray(e.saved.gone)?e.saved.gone.length:0;s.textContent=e.saved?e.saved.done==="win"?`${e.day} \xB7 \u5DF2\u901A\u5173`:`${e.day} \xB7 \u5DF2\u88C5 ${r} / 24 \u4EF6 \xB7 \u63A5\u7740\u4E0A\u6B21\u7EE7\u7EED`:`${e.day} \xB7 \u4ECA\u65E5\u8FD8\u6CA1\u5F00\u7BB1 \xB7 \u8FDB\u5EA6\u53EF\u7EED\u6253`,t.append(n,s);let a=it("#homeThemes");a.replaceChildren();for(let l of Oi.themes){let c=document.createElement("button");c.className="theme"+(l.id===Oi.theme()?" on":""),c.disabled=!l.packed,c.textContent=l.name+(l.packed?"":" \xB7 \u89C4\u5212\u4E2D"),c.onclick=()=>Oi.onTheme(l.id),a.appendChild(c)}let o=Oi.settings();it("#tglSfx").checked=o.sfx,it("#tglMusic").checked=o.music,it("#tglVib").checked=o.vib,hv.classList.remove("hidden")}function bp(){hv.classList.add("hidden")}var av=0;function Gn(i){_p.textContent=i,_p.classList.add("show"),clearTimeout(av),av=setTimeout(()=>_p.classList.remove("show"),1100)}function bv(i){let e=i.custom?i.name:`\u7B2C${i.level+1}\u5173 ${i.name}`;hE.textContent=`${e}${i.shared?" \xB7 \u6C42\u52A9\u5C40":""}\u3000\u5269 ${i.inCase}\u3000\u69FD ${i.slots}/${i.slotMax}\u3000\u6D88 ${i.triples}\u7EC4\u3000${i.secs}s`,uE.textContent=`fps ${i.fps<30?i.fps.toFixed(1):Math.round(i.fps)} \xB7 draw ${i.drawCalls} \xB7 \u7269\u4F53 ${i.inCase}(\u9192${i.awake}) \xB7 \u70B9/\u62D6/\u538B ${i.stats.taps}/${i.stats.drags}/${i.stats.buried} \xB7 seed ${i.seed} \xB7 ${fE[i.phase]||i.phase}${i.errors?" \xB7 ERR "+i.errors:""}`}function wv(i){it("#btnRestart").onclick=i.onRestart,it("#btnNext").onclick=i.onNext;let e=!1;it("#btnAuto").onclick=async()=>{if(e)return;e=!0;let t=await i.onAuto();e=!1,console.log("[autoplay]",JSON.stringify(t)),Gn(`\u81EA\u52A8\u8BD5\u73A9\uFF1A${t.result} ${t.timeSec}s \u70B9${t.picks} \u7FFB${t.digs}`)}}function Tv(i){let e={cfg:i.cfg,errors:i.errors,state:()=>{let t=i.getSlots(),n={};t.forEach(r=>n[r.type]=(n[r.type]||0)+1);let s=i.renderInfo();return{level:i.state.level,name:i.state.name,seed:i.state.seed,dig:!!i.state.dig,fixed:i.items.filter(r=>r.state==="inCase"&&r.fixed).length,phase:i.state.phase,pendingEnd:i.state.pendingEnd,endResult:i.state.endResult,remaining:i.items.filter(r=>r.state==="inCase").length,flying:i.items.filter(r=>r.state==="flying").length,sceneItems:i.sceneItems(),lidClosed:i.lidClosed(),slots:t.map(r=>r.id),slotTypes:t.map(r=>i.typeId(r.type)),slotCounts:n,remainingByType:i.remainingByType(),stats:{...i.stats},timeSec:+(((i.state.t1&&i.state.pendingEnd?i.state.t1:performance.now())-i.state.t0)/1e3).toFixed(1),fps:i.fps(),drawCalls:s.drawCalls,triangles:s.triangles,awake:i.awakeCount(),bodies:i.bodyCount(),physSteps:i.steps(),lockstep:i.getLockstep(),errors:[...i.errors]}},item:t=>{let n=i.items.find(s=>s.id===t);return n?{id:n.id,type:n.type,typeId:i.typeId(n.type),state:n.state,fixed:!!n.fixed,buried:i.isBuried(n),asleep:i.isAsleep(n.body),pos:[n.body.position.x,n.body.position.y,n.body.position.z].map(s=>+s.toFixed(3))}:null},items:()=>i.items.map(t=>e.item(t.id)),accessibleItems:()=>i.items.filter(t=>t.state==="inCase"&&!i.isBuried(t)).map(t=>t.id),wakeAll:()=>i.wakeAll(),floaters:()=>i.items.filter(t=>{if(t.state!=="inCase"||!i.isAsleep(t.body))return!1;let n=i.supportGap(t.body);return!n.wall&&n.gap>i.cfg.FLOAT_GAP}).map(t=>t.id),isBuried:t=>i.isBuried(i.items.find(n=>n.id===t)),blockersOf:t=>i.blockersOf(i.items.find(n=>n.id===t)),trySelectById:t=>{let n=i.items.find(s=>s.id===t);return n?i.trySelect(n,"api"):!1},dragItem:t=>{let n=i.items.find(r=>r.id===t);if(!n||n.state!=="inCase"||i.dragInfo()||i.state.phase!=="play"||i.state.pendingEnd)return!1;let s=n.body;return i.beginDrag(n,s.position.x,s.position.y+n.half.y,s.position.z)},dragTarget:(t,n)=>i.moveDragTarget(t,n),drop:()=>i.endDrag(),dragState:()=>i.dragInfo(),lockstep:t=>i.setLockstep(t),advance:(t,n)=>new Promise(s=>{e.lockstep(!0);let r=Math.max(0,Math.round(t));if(n&&n.fast){for(;r-- >0;)i.stepPhysics();i.syncMeshes(),i.updateHud(),s();return}let a,o=l=>{let c=a===void 0?i.cfg.PHYS.step:Math.max(0,Math.min(.25,(l-a)/1e3));a=l;let h=Math.min(r,Math.max(1,Math.round(c/i.cfg.PHYS.step)));for(let u=0;u<h;u++)i.stepPhysics();r-=h,i.syncMeshes(),i.updateHud(),r>0?requestAnimationFrame(o):s()};r>0?requestAnimationFrame(o):s()}),screenPos:t=>{let n=i.items.find(s=>s.id===t);if(!n||n.state!=="inCase")return null;for(let[s,r]of i.coverOffsets){let a=i.worldToScreen(n.body.position.x+s*n.half.x,n.body.position.y+n.half.y,n.body.position.z+r*n.half.z);if(e.pickAt(a.x,a.y)===t)return a}return null},pickAt:(t,n)=>{let s=i.pickItem(t,n);return s?s.item.id:null},awakeBodies:i.awakeCount,perfReset:i.perfReset,perf:i.perfSnapshot,restart:()=>i.loadLevel(i.state.level),nextLevel:()=>i.loadLevel(i.state.level+1),loadLevel:i.loadLevel};return e}var Hc=i=>440*2**((i-69)/12),Ip={hat:{noise:["highpass",7e3,.7],dur:.035,attack:.001,gain:.05},rim:{wave:"square",f0:1500,f1:900,dur:.03,attack:.001,gain:.06},shaker:{noise:["bandpass",5500,1.2],dur:.07,attack:.012,gain:.045},wood:{wave:"square",f0:1150,f1:880,dur:.035,attack:.001,gain:.07},luo:{wave:"triangle",f0:2093,f1:1900,dur:.16,attack:.002,gain:.07},gong:{wave:"sawtooth",f0:98,f1:92,dur:1.1,attack:.01,gain:.09,filter:["lowpass",420,.8]}},Ns=[{id:"trip",name:"\u8F7B\u88C5\u4E0A\u8DEF",bpm:100,beats:4,div:2,bars:8,lp:3600,gain:1,scale:[72,74,76,79,81,84,86,88],chords:{C:[48,55],Am:[45,52],F:[53,48],G:[43,50]},prog:["C","Am","F","G","C","Am","F","G"],bassPat:"R.F.R.F.",bass:{wave:"triangle",len:.9,gain:.26,attack:.006,hold:.5},compPat:"..X...X.",comp:{C:[64,67],Am:[60,64],F:[57,60],G:[62,67]},compGain:.1,lead:{wave:"triangle",gain:.3,attack:.012,hold:.55,gate:.92},melody:[[[0,2,2],[2,3,1],[3,4,1],[4,5,4]],[[0,4,2],[2,3,2],[4,2,4]],[[0,1,1],[1,2,1],[2,3,2],[4,4,4]],[[0,4,2],[2,3,2],[4,2,2],[6,1,2]],[[0,2,1],[1,3,1],[2,4,2],[4,5,4]],[[0,5,2],[2,4,2],[4,3,4]],[[0,3,2],[2,2,2],[4,1,2],[6,2,2]],[[0,1,2],[2,2,2],[4,3,2],[6,4,2]]],perc:[["x.x.x.x.","hat"],["..X...X.","rim"]]},{id:"camp",name:"\u8425\u706B",bpm:68,beats:2,div:3,bars:8,lp:1700,gain:.85,scale:[69,72,74,76,79,81,84,86,88],chords:{Am:[45,52],F:[41,48],C:[48,55],G:[43,50]},arp:{Am:[57,64,60,69,64],F:[57,60,65,69,65],C:[55,60,64,67,64],G:[55,59,62,67,62]},prog:["Am","F","C","G","Am","F","G","Am"],bassPat:"R.....",bass:{wave:"sine",len:5,gain:.3,attack:.02,hold:.7},arpPat:".xxxxx",arpGain:.11,arpLen:.9,lead:{wave:"triangle",gain:.28,attack:.06,hold:.8,gate:1},melody:[[[0,3,3],[3,2,2],[5,1,1]],[[0,2,4],[4,3,2]],[[0,4,3],[3,3,3]],[[0,2,6]],[[0,5,3],[3,4,2],[5,3,1]],[[0,4,4],[4,2,2]],[[0,3,3],[3,1,3]],[[0,0,6]]],perc:[["XxxXxx","shaker"]]},{id:"reunion",name:"\u56DE\u5BB6",bpm:112,beats:4,div:4,bars:8,lp:2800,gain:1.25,scale:[74,76,78,81,83,86,88,90,93],chords:{D:[50,57],G:[43,50],A:[45,52]},prog:["D","D","G","A","D","G","A","D"],bassPat:"R..FR..FR..FR..F",bass:{wave:"triangle",len:.8,gain:.28,attack:.004,hold:.4},lead:{wave:"square",gain:.17,attack:.004,hold:.35,gate:.8},melody:[[[0,0,2],[2,1,2],[4,2,2],[6,3,2],[8,5,4],[12,4,2],[14,3,2]],[[0,5,2],[2,6,2],[4,7,2],[6,5,2],[8,3,4],[12,2,4]],[[0,4,2],[2,3,2],[4,4,2],[6,5,2],[8,6,6],[14,5,2]],[[0,4,2],[2,5,2],[4,7,2],[6,6,2],[8,5,4],[12,4,2],[14,3,2]],[[0,3,1],[1,4,1],[2,5,2],[4,5,2],[6,6,2],[8,7,4],[12,6,2],[14,5,2]],[[0,8,4],[4,7,2],[6,6,2],[8,5,4],[12,4,4]],[[0,3,2],[2,4,2],[4,5,2],[6,7,2],[8,6,4],[12,4,2],[14,3,2]],[[0,5,6],[6,4,2],[8,3,4],[12,5,4]]],perc:[["..x...Xx..x...Xx","wood"],["....x.......x...","luo"]],gong:!0}];for(let i of Ns)i.spb=i.beats*i.div,i.loopSteps=i.spb*i.bars,i.stepSec=60/i.bpm/i.div,i.loopSec=+(i.loopSteps*i.stepSec).toFixed(1);function Wc(i,e,t,n,s,r,a,o,l){let c=i.createOscillator(),h=i.createGain(),u=Math.min(a,s*.5);c.type=t,c.frequency.value=n,h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(r,l+u),h.gain.setValueAtTime(r,l+Math.max(u,s*o)),h.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(h).connect(e),c.start(l),c.stop(l+s+.03)}function Ev(i,e,t,n,s,r){let a=i.createGain();if(a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(t.gain*n,s+t.attack),a.gain.exponentialRampToValueAtTime(1e-4,s+t.dur),t.noise){let o=i.createBufferSource();o.buffer=r,o.loop=!0,o.connect(a).connect(e.perc),o.start(s,Math.random()*.9),o.stop(s+t.dur+.02)}else{let o=i.createOscillator();if(o.type=t.wave,o.frequency.setValueAtTime(t.f0,s),t.f1!==t.f0&&o.frequency.exponentialRampToValueAtTime(t.f1,s+t.dur),t.filter){let l=i.createBiquadFilter();l.type=t.filter[0],l.frequency.value=t.filter[1],l.Q.value=t.filter[2],o.connect(l).connect(a)}else o.connect(a);a.connect(e.bus),o.start(s),o.stop(s+t.dur+.02)}}function _E(i,e,t,n,s,r){let a=n%t.loopSteps,o=a/t.spb|0,l=a%t.spb,c=t.stepSec,h=t.lead;for(let p of t.melody[o])p[0]===l&&Wc(i,e.lead,h.wave,Hc(t.scale[p[1]]),p[2]*c*h.gate,h.gain,h.attack,h.hold,s);let u=t.chords[t.prog[o]],f=t.bassPat[l];if(f!=="."&&Wc(i,e.bus,t.bass.wave,Hc(f==="R"?u[0]:u[1]),t.bass.len*c,t.bass.gain,t.bass.attack,t.bass.hold,s),t.arp&&t.arpPat[l]!=="."){let p=t.arp[t.prog[o]][l-t.arpPat.indexOf("x")];Wc(i,e.lead,"triangle",Hc(p),t.arpLen*c,t.arpGain,.01,.4,s)}if(t.comp&&t.compPat[l]!==".")for(let p of t.comp[t.prog[o]])Wc(i,e.lead,"triangle",Hc(p),.5*c,t.compGain,.004,.4,s);for(let[p,d]of t.perc)p[l]!=="."&&Ev(i,e,Ip[d],p[l]==="X"?1:.6,s,r);t.gong&&a%(t.spb*4)===0&&Ev(i,e,Ip.gong,1,s,r)}function yE(i,e,t){let n=i.createGain();n.gain.value=0,n.connect(t);let s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=e.lp,s.connect(n);let r=null,a=e.perc.map(([,o])=>Ip[o]).find(o=>o.noise);return a&&(r=i.createBiquadFilter(),r.type=a.noise[0],r.frequency.value=a.noise[1],r.Q.value=a.noise[2],r.connect(n)),{bus:n,lead:s,perc:r}}function xE(i){let e=i.createBuffer(1,i.sampleRate,i.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return e}function Av(i){let o=null,l=!0,c=!1,h=null,u=0,f=0,p=null,d=0;function v(S){if(h!==S)return;let x=i.context();if(!x)return;x.state==="suspended"&&x.resume().catch(()=>{}),(!p||d!==x.sampleRate)&&(p=xE(x),d=x.sampleRate);let M=Ns[S.theme],E=x.currentTime+.6;for(let C=0;S.next<E&&C++<64;)_E(x,S,M,S.step,S.next,p),S.next+=M.stepSec,S.step++,f++}function m(S,x){let M=i.context();if(clearInterval(S.timer),M){let E=M.currentTime,C=Math.min(1,(E-S.startAt)/S.fade)*S.level;S.bus.gain.cancelScheduledValues(E),S.bus.gain.setValueAtTime(C,E),S.bus.gain.linearRampToValueAtTime(0,E+x)}u++,setTimeout(()=>{try{S.bus.disconnect()}catch{}},x*1e3+150)}function g(S,x){let M=i.context();if(!M)return;h&&(m(h,.8),h=null);let E=Ns[S],C=Object.assign(yE(M,E,M.destination),{theme:S,step:0,next:0,timer:0,startAt:0,fade:x,level:.12*E.gain});C.startAt=M.currentTime,C.next=C.startAt+.08,C.bus.gain.setValueAtTime(0,C.startAt),C.bus.gain.linearRampToValueAtTime(C.level,C.startAt+x),h=C,v(C),C.timer=setInterval(()=>v(C),150)}function _(S){h&&(m(h,S),h=null)}function y(S){o!=null&&l&&!c&&i.context()&&g(o,S)}return i.onUnlock(()=>y(1.2)),{playLevel(S){let x=(S%Ns.length+Ns.length)%Ns.length;o===x&&h||(o=x,y(1.2))},stop(){o=null,_(.9)},setEnabled(S){l=!!S,l?y(.8):_(.3)},setPaused(S){c=!!S,c?_(.25):y(.6)},state(){let S=i.context(),x=h;return{ctx:i.contextState(),theme:o,themeId:o==null?null:Ns[o].id,enabled:l,paused:c,scheduled:f,retired:u,voice:x&&S?{theme:x.theme,step:x.step,gain:+Math.min(1,(S.currentTime-x.startAt)/x.fade).toFixed(2)*x.level,fade:x.fade}:null}}}}var Qc=[],SE=0;function Iv(i){if(i instanceof Error)return i.message;if(typeof i=="string")return i;try{return JSON.stringify(i)}catch{return String(i)}}function kp(i){Qc.push(String(i)),SE++}window.addEventListener("error",i=>kp(i.message||i.error||i));window.addEventListener("unhandledrejection",i=>kp("rejection: "+Iv(i.reason)));var ME=console.error.bind(console);console.error=(...i)=>{kp("console.error: "+i.map(Iv).join(" ")),ME(...i)};var{renderer:Lv,scene:bE,camera:wE}=F0(),lo=hf(),kr=Av(lo),Zc=Ui("sfx",!0),Dp=Ui("music",!0);kr.setEnabled(Dp);var Fp=Ui("vib",!0),Jc=0,Xc=0,Yc=0,Cv=0,Rv=0,Pv=0,Bp=0,Kc=null,zr=new Map;for(let i of["pointerdown","keydown"])window.addEventListener(i,()=>lo.unlock(),{once:!0,capture:!0});function Wn(i,e){Zc&&lo.play(i,e)}function TE(){if(Fp)try{window.wx&&typeof window.wx.vibrateShort=="function"?window.wx.vibrateShort({type:"light"}):navigator.vibrate&&navigator.vibrate(Ie.VIBRATE_MS)}catch{}}function Nv(i){if(Qt)return;let e=performance.now();for(let t of i)t&&t.state==="inCase"&&zr.set(t,{until:e+2500,falling:!1})}function EE(i){if(zr.size)for(let[e,t]of zr){if(e.state!=="inCase"||Oo(e.body)||i>t.until){zr.delete(e);continue}e.body.velocity.y<-Ie.IMPACT_MIN_VY?t.falling=!0:t.falling&&(zr.delete(e),i-Pv>=Ie.IMPACT_GAP_MS&&Bp<Ie.IMPACT_MAX&&(Pv=i,Bp++,Wn("impact",bt[e.type].mat)))}}var gt=[],AE=1,qc=mh(1);function CE(i){let{body:e,half:t}=Of(i),n={id:AE++,type:i,body:e,half:t,state:"inCase",slot:-1,needSync:!1,selectedAt:0,pickPos:[0,0,0],fixed:!1};return e.userData=n,n}function RE(i,e,t){let n=new Map;for(let a of e)n.has(a.type)||n.set(a.type,[]),n.get(a.type).push(a);let s=Us([...n.values()],t);for(let a of s)Us(a,t);let r=[];for(let a=0;r.length<i;a++){let o=!1;for(let l of s)l[a]&&r.length<i&&(r.push(l[a]),o=!0);if(!o)break}for(let a of r)a.fixed=!0;return r}var fe={level:0,phase:"idle",pendingEnd:!1,endResult:null,t0:0,t1:0,seed:0,name:"",dig:!1,fixed:0,overrides:null,daily:null,shared:!1},Qt=!1;function Dv(){kf()}function Vp(){let i=0;for(let e of gt)e.state==="inCase"&&!Oo(e.body)&&i++;return i}function eh(i){for(let e of gt)e.state==="inCase"&&e!==i&&e.body.wakeUp()}var Hn={taps:0,drags:0,buried:0,triples:0},Fv=0,Rt=[],Up=0,zi=0,Gp="",Op=null,Hp=!1;function PE(){clearTimeout(Up),clearTimeout(Xc),clearTimeout(Yc),zr.clear(),Kc=null,ho();for(let i of gt)i.state==="inCase"&&na(i.body);gt.length=0,k0(),cp(),Rt=[],xv(),Pp(),op(!1,!1)}function qn(i,e){PE(),Hp=!1,Ap(null),Hf(),Qc.length=0,Qt=!!(e&&e.lockstep),lp(Qt),zi=0,Jc=0;let t=Object.assign({},Gi[(i%Gi.length+Gi.length)%Gi.length],e&&e.overrides||{}),n=t.types*t.perType;if(t.perType%3!==0)throw new Error(`\u5173\u5361\u300C${t.name}\u300DperType=${t.perType} \u4E0D\u662F 3 \u7684\u500D\u6570\uFF0C\u4F1A\u6709\u540C\u6B3E\u6D88\u4E0D\u5E72\u51C0`);if(n>Ue.LIMITS.maxItems)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u7269\u54C1\u6570 ${n} \u8D85\u8FC7\u5355\u5173\u4E0A\u9650 ${Ue.LIMITS.maxItems}\uFF08\u7269\u7406\u9884\u7B97\uFF0C\u89C1 levels.js\uFF09`);qc=mh(t.seed),fe.level=i,fe.name=t.name,fe.seed=t.seed,fe.dig=!!t.dig,fe.overrides=e&&e.overrides||null,fe.daily=e&&e.daily||null,fe.shared=!!(e&&e.shared),fe.phase="play",fe.pendingEnd=!1,fe.endResult=null,Gp="",Op=null,Object.assign(Hn,{taps:0,drags:0,buried:0,triples:0}),Fv=0,pv(t.hint);let s=mp(t),r={},a=[];J0(t,qc).forEach(o=>{let l=CE(o.type),c=K0(o,t,s,r,l.half,qc);r[o.col]===void 0&&a.push(l),r[o.col]=c.y+l.half.y,l.body.position.set(c.x,c.y,c.z),l.body.quaternion.setFromEuler(c.euler[0],c.euler[1],c.euler[2]),Wf(l.body),gt.push(l)}),fe.fixed=RE(bn(Math.floor(t.fixed||0),0,12),a,qc).length;for(let o=0;o<Ue.PRESETTLE_STEPS;o++)Bh();gt.forEach(o=>o.body.wakeUp());for(let o=0;o<Ue.PRESETTLE_WAKE_STEPS;o++)Bh();for(let o of gt)z0(o);Gf(),fe.t0=performance.now(),qv(),ao(Rt),Ds(!0),kr.playLevel(fe.level)}function co(i){if(!i||i.state!=="inCase")return!1;let e=Uh(i);return!!e[0]||e.slice(1).filter(Boolean).length>=Ue.BURIED_EDGE_MIN}function Bv(i){if(!i||i.state!=="inCase")return[];let e=new Set;return Uh(i).filter(Boolean).sort((t,n)=>n.y-t.y).map(t=>t.item.id).filter(t=>!e.has(t)&&e.add(t))}function Uv(i,e){return Hs()===i||i.fixed?!1:(eh(i),X0(Yf(i,e)),Hn.drags++,Qt||(Kc=gt.map(t=>t.state==="inCase"&&t!==i&&co(t))),!0)}function IE(i){let e=i.body;e.wakeUp(),e.velocity.y+=Ie.DENY_KICK,Wn("deny"),Gn("\u8FD9\u4EF6\u884C\u674E\u88AB\u7ED1\u4F4F\u4E86\uFF0C\u62D6\u4E0D\u52A8")}function ho(){let i=Hs(),e=$f();return e&&(eh(),!Qt&&fe.phase==="play"&&(Nv([i]),zv(Kc)),Kc=null),e}function Ov(){if(Qt||fe.phase!=="play"||fe.pendingEnd)return;let i=performance.now();if(i-Cv<Ie.TOSS_COOLDOWN_MS)return;Cv=i;let e=gt.map(n=>n.state==="inCase"&&n!==Hs()&&co(n)),t=[];for(let n of gt){if(n.state!=="inCase"||n===Hs()||n.fixed)continue;let s=n.body;s.wakeUp(),s.velocity.y+=Ie.TOSS_VY*(.8+Math.random()*.4),s.velocity.x+=(Math.random()-.5)*2*Ie.TOSS_VXZ,s.velocity.z+=(Math.random()-.5)*2*Ie.TOSS_VXZ,s.angularVelocity.x+=(Math.random()-.5)*Ie.TOSS_SPIN,s.angularVelocity.z+=(Math.random()-.5)*Ie.TOSS_SPIN,t.push(n)}Bp=0,Fv++,up(.18),Wn("toss"),Nv(t),zv(e)}function zv(i){clearTimeout(Yc),!(!i||Qt)&&(Yc=setTimeout(()=>{if(Yc=0,fe.phase!=="play"||fe.pendingEnd)return;let e=new Map;for(let s of Rt)e.set(s.type,(e.get(s.type)||0)+1);let t=null,n=0;gt.forEach((s,r)=>{if(s.state!=="inCase"||!i[r]||co(s)||!e.has(s.type))return;let a=e.get(s.type);a>n&&(t=s,n=a)}),t&&Ie.MAX_FOUND_PER_TURN>0&&(hp(t,Ie.FOUND_FLASH_MS),Wn("found"))},Ie.FOUND_DELAY_MS))}window.addEventListener("devicemotion",i=>{let e=i.accelerationIncludingGravity;if(!e||e.x==null||Qt||fe.phase!=="play"||Math.hypot(e.x,e.y,e.z)<Ie.SHAKE_G)return;let t=performance.now();t-Rv<1e3&&Ov(),Rv=t});var mt=null;Di.addEventListener("pointerdown",i=>{if(fe.phase!=="play"||fe.pendingEnd)return;let e=pp(i.clientX,i.clientY);if(!e){mt=j0(i.clientX,i.clientY)?{empty:!0,x:i.clientX,y:i.clientY,t:performance.now(),tossed:!1}:null;return}mt={item:e.item,point:e.point,x:i.clientX,y:i.clientY,t:performance.now(),dragged:!1},G0(e.item)});window.addEventListener("pointermove",i=>{if(!mt)return;if(mt.empty){if(mt.tossed)return;let t=Math.hypot(i.clientX-mt.x,i.clientY-mt.y);t>=Ie.TOSS_MIN_PX&&t/Math.max(1,performance.now()-mt.t)>=Ie.TOSS_SPEED&&(mt.tossed=!0,Ov());return}if(!mt.dragged){if(Math.hypot(i.clientX-mt.x,i.clientY-mt.y)<Ue.DRAG_PX)return;if(mt.item.state!=="inCase"){mt=null;return}if(!Uv(mt.item,mt.point)){mt.item.fixed&&IE(mt.item),mt=null;return}mt.dragged=!0}let e=Y0(i.clientX,i.clientY);e&&Oh(e.x,e.z)});window.addEventListener("pointerup",()=>{if(!mt)return;let i=mt;mt=null,!i.empty&&(i.dragged?ho():performance.now()-i.t<Ue.TAP_MS&&kv(i.item,"tap"))});window.addEventListener("pointercancel",()=>{mt?.dragged&&ho(),mt=null});function LE(i){let e=Bv(i)[0];return e===void 0?null:gt.find(t=>t.id===e)||null}function kv(i,e){if(fe.phase!=="play"||fe.pendingEnd||i.state!=="inCase")return!1;if(co(i)){Hn.buried++;let t=LE(i),n=i.body;return n.wakeUp(),n.velocity.y+=1.2,Wn("deny"),t?(hp(t,Ie.BURIED_FLASH_MS),Gn(`\u88AB${bt[t.type].name}\u538B\u4F4F\u4E86\uFF0C\u5148\u628A\u5B83\u62D6\u5F00`)):Gn("\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6"),Ds(!0),!1}return oo(i,e),!0}function oo(i,e){Hs()===i&&ho();let t=i.body;i.pickPos=[t.position.x,t.position.y+i.half.y,t.position.z],eh(i),na(t),Lc(i),i.state="flying",i.selectedAt=performance.now(),Hn.taps++,(e==="tap"||e==="api")&&(H0({x:i.pickPos[0],y:i.pickPos[1],z:i.pickPos[2]}),Wn("tap"),Wn("fly")),NE(i),Ds(!0),Wp()}function NE(i){let e=Rt.length;if(Ue.GROUP_SAME_TYPE){for(let t=Rt.length-1;t>=0;t--)if(Rt[t].type===i.type){e=t+1;break}}Rt.splice(e,0,i),ao(Rt),fv(i,fp(i.pickPos[0],i.pickPos[1],i.pickPos[2]),()=>{i.state==="flying"&&(i.state="slot"),Rt.filter(t=>t.type===i.type&&t.state!=="cleared").length>=2&&!Qt&&Wn("snap")}),!Hp&&(DE(),Rt.length>=Ue.SLOT_COUNT&&Vv("lose",Ue.FLY_MS+250))}function DE(){let i=new Map;for(let e of Rt)i.set(e.type,(i.get(e.type)||0)+1);for(let[e,t]of i){if(t<3)continue;let n=Rt.filter(r=>r.type===e).slice(0,3);n.forEach(r=>{r.state="cleared",Rt.splice(Rt.indexOf(r),1)}),Hn.triples++;let s=n.map(r=>r.id);clearTimeout(Xc),Qt||(Xc=setTimeout(()=>{Xc=0,Jc=Ie.HIT_STOP_FRAMES,up(Ie.SHAKE_TRAUMA),mv(s),_v(Ie.SCREEN_FLASH),yv();for(let r of s)vv(r,uv(e));Wn("triple"),TE(),Wp()},Ue.FLY_MS)),setTimeout(()=>gv(s,()=>ao(Rt)),Ue.FLY_MS+60),FE();break}}function FE(){gt.filter(e=>e.state==="inCase"||e.state==="flying").length===0&&Rt.length===0&&Vv("win",Ue.FLY_MS+Ue.LID_MS+200)}function Vv(i,e){if(fe.pendingEnd=!0,fe.endResult=i,fe.t1=performance.now(),clearTimeout(Up),kr.stop(),i==="win")op(!0,!0),fe.daily||Ls("won."+fe.level,!0),Wn("win");else{Wn("lose");let n=fe.daily?"daily":fe.level;ev(n),Op=gp(n);let s=Gv();s.slots=s.slots.slice(0,Ue.SLOT_COUNT-1),Gp=nv(s)}Wp();let t=i==="win"&&!fe.daily&&fe.level===Gi.length-1;Up=setTimeout(()=>{fe.phase=i,Sv(i,{level:fe.level,name:fe.name,secs:((fe.t1-fe.t0)/1e3).toFixed(1),triples:Hn.triples,custom:!!fe.overrides,daily:!!fe.daily,shared:fe.shared,allClear:t,total:Gi.length,fail:Op,onNext:t?()=>Gc():()=>fe.daily?Gc():qn(fe.level+1),onRetry:()=>fe.daily?qp():qn(fe.level,{overrides:fe.overrides&&!fe.shared?fe.overrides:null}),onShare:BE})},e)}async function BE(){let i=Gp;if(!i)return;let e=gt.filter(s=>s.state==="inCase").length,t=`${fe.name}\u8FD8\u5269 ${e} \u4EF6\u6CA1\u88C5\u5B8C\uFF0C\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765`,n=await iv(i,"\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765",t,new URL("assets/cover/cover.jpg",document.baseURI).href);if(n==="copy")Gn("\u6C42\u52A9\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427");else if(n==="none"){try{history.replaceState(null,"",i)}catch{}Gn("\u590D\u5236\u5931\u8D25\uFF1A\u6C42\u52A9\u94FE\u63A5\u5DF2\u6362\u5230\u5730\u5740\u680F")}else n==="abort"&&Gn("\u5DF2\u53D6\u6D88\u5206\u4EAB")}function Gv(){return{v:1,level:fe.level,overrides:fe.overrides,slots:Rt.map(i=>gt.indexOf(i)),gone:gt.filter(i=>i.state==="cleared").map(i=>gt.indexOf(i)),elapsed:Math.round((fe.t1&&fe.pendingEnd?fe.t1:performance.now())-fe.t0)}}function Hv(i){if(!i||i.v!==1||!Array.isArray(i.slots)||!Array.isArray(i.gone))return!1;let e=[...i.slots,...i.gone];if(e.some(t=>!Number.isInteger(t)||t<0||t>=gt.length)||new Set(e).size!==e.length)return!1;for(let t of i.gone){let n=gt[t];if(n.state!=="inCase")return!1;na(n.body),Lc(n),n.state="cleared"}for(let t of i.slots){let n=gt[t];if(n.state!=="inCase")return!1;oo(n,"restore")}return i.elapsed>0&&(fe.t0-=Math.min(i.elapsed,36e5)),Ds(!0),!0}function Wp(){fe.daily&&Ls(Oc(fe.daily),Object.assign(Gv(),{done:fe.pendingEnd?fe.endResult:null}))}function qp(){let i=Uc(),e=tv(i);qn(2,{overrides:e,daily:i}),Ic(Yd(i));let t=Ui(Oc(i),null);t&&t.done!=="win"&&Hv(t)?Gn("\u63A5\u7740\u4E0A\u6B21\u7684\u8FDB\u5EA6\u88C5"):t&&t.done==="win"&&Gn("\u4ECA\u65E5\u5DF2\u901A\u5173 \xB7 \u518D\u73A9\u4E00\u6B21\u4E0D\u8BA1\u8FDB\u5EA6")}function UE(i){let e=Number.isInteger(i.level)?i.level:0;qn(e,{overrides:i.overrides||{seed:i.seed},shared:!0}),Hv(i)||Gn("\u8FD9\u4E2A\u6C42\u52A9\u94FE\u63A5\u5BF9\u4E0D\u4E0A\uFF0C\u7ED9\u4F60\u5F00\u4E86\u4E00\u5C40\u65B0\u7684")}function Wv(i,e=12,t=.6,n=0){qn(2,{overrides:{types:e,perType:3,jitter:0,yaw:0,tilt:0,cell:.5,dig:!1,mound:0,fixed:n}});let s=new Set,r=Math.ceil(e/4);for(let a of gt.slice().sort((o,l)=>(l.fixed?1:0)-(o.fixed?1:0))){if(s.has(a.type)){na(a.body),Lc(a),a.state="cleared";continue}s.add(a.type);let o=a.type%4,l=Math.floor(a.type/4);a.body.position.set((o-1.5)*.62,a.half.y+.002,(l-(r-1)/2)*t),a.body.quaternion.setFromEuler(0,i,0),a.body.velocity.set(0,0,0),a.body.angularVelocity.set(0,0,0),a.body.sleep(),a.needSync=!0}Nc(),Ds(!0)}window.__pickCheck=()=>Wv(.3,8,.9,2);window.__cover=()=>new Promise(i=>{Cp(!0),qn(2,{overrides:{types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.55,dig:!0,mound:1}});let e=gt.filter(t=>t.type===0);oo(e[0],"cover"),setTimeout(()=>oo(e[1],"cover"),60),setTimeout(()=>{Hp=!0,Ap(.5),oo(e[2],"cover"),i({slots:Rt.length})},Ue.FLY_MS+80)});function OE(i){i&&(Cp(!0),i==="gray"&&(Di.style.filter="grayscale(1)"),i==="silhouette"&&B0("silhouette"),(i==="lineup"||i==="silhouette"||i==="gray")&&Wv(zc().yaw?Number(zc().yaw):.35))}var jp=0,jc=0,Lp=0,Np=0,zt={frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0},zp=!1;function qv(){Object.assign(zt,{frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0}),zp=!1}function zE(){let i=Math.max(1,zt.frames),e=Fc();return{frames:zt.frames,fps:+(zt.frames*1e3/Math.max(1e-6,zt.msSum)).toFixed(2),avgMs:+(zt.msSum/i).toFixed(1),maxMs:+zt.msMax.toFixed(1),physMsPerFrame:+(zt.physMs/i).toFixed(2),physSteps:zt.physSteps,physMsPerStep:+(zt.physMs/Math.max(1,zt.physSteps)).toFixed(2),renderMs:+(zt.renderMs/i).toFixed(2),drawCalls:e.drawCalls,triangles:e.triangles,pixelRatio:e.pixelRatio}}function kE(){let i={};for(let e of gt)e.state!=="cleared"&&(i[e.type]=(i[e.type]||0)+1);return i}function Ds(){let i=gt.filter(t=>t.state==="inCase").length,e=Fc();bv({level:fe.level,name:fe.name,inCase:i,slots:Rt.length,slotMax:Ue.SLOT_COUNT,triples:Hn.triples,secs:(((fe.t1&&fe.pendingEnd?fe.t1:performance.now())-fe.t0)/1e3).toFixed(1),fps:jp,drawCalls:e.drawCalls,awake:Vp(),stats:{taps:Hn.taps,drags:Hn.drags,buried:Hn.buried},seed:fe.seed,phase:fe.phase,errors:Qc.length,custom:!!fe.overrides,shared:fe.shared})}var th=Tv({cfg:Ue,errors:Qc,state:fe,stats:Hn,items:gt,getSlots:()=>Rt,getLockstep:()=>Qt,typeId:i=>bt[i].id,sceneItems:V0,lidClosed:O0,remainingByType:kE,fps:()=>jp,awakeCount:Vp,bodyCount:qf,steps:Vf,renderInfo:Fc,isBuried:co,isAsleep:Oo,supportGap:Xf,blockersOf:Bv,dragInfo:Jf,coverOffsets:ta,wakeAll:()=>eh(),trySelect:kv,beginDrag:(i,e,t,n)=>Uv(i,{x:e,y:t,z:n}),moveDragTarget:Oh,endDrag:ho,setLockstep:i=>{let e=Qt;return Qt=!!i,zi=0,lp(Qt),e},stepPhysics:Dv,syncMeshes:Nc,updateHud:Ds,perfReset:qv,perfSnapshot:zE,worldToScreen:fp,pickItem:pp,loadLevel:qn});window.__game=th;window.__bgm=()=>kr.state();window.__autoplay=i=>fh(th,i);Object.assign(window,{renderer:Lv,scene:bE,camera:wE});wv({onRestart:()=>qn(fe.level,{overrides:fe.overrides&&!fe.shared?fe.overrides:null}),onNext:()=>qn(fe.level+1),onAuto:()=>fh(th)});Mv({levels:()=>Gi.map((i,e)=>({name:i.name,fail:gp(e),won:!!Ui("won."+e,!1)})),daily:()=>({day:Uc(),saved:Ui(Oc(Uc()),null)}),themes:jd,theme:()=>Pr().id,settings:()=>({sfx:Zc,music:Dp,vib:Fp}),onLevel:i=>qn(i),onDaily:qp,onTheme:async i=>{await Xd(i),Pc(Pr()),Ep(Pr()),Ic(fe.daily?Yd(fe.daily):null),dv(Rt)},onToggle:(i,e)=>{i==="sfx"?(Zc=e,lo.setEnabled(e),Ls("sfx",e)):i==="music"?(Dp=e,kr.setEnabled(e),Ls("music",e)):(Fp=e,Ls("vib",e))}});function jv(){$0()&&ao(Rt)}new ResizeObserver(jv).observe(Di);var $c=performance.now();document.addEventListener("visibilitychange",()=>{$c=performance.now(),kr.setPaused(document.hidden)});Lv.setAnimationLoop(()=>{let i=Math.max(0,(performance.now()-$c)/1e3);$c=performance.now();let e=$c;if(zp){let a=i*1e3;zt.frames++,zt.msSum+=a,a>zt.msMax&&(zt.msMax=a)}else zp=!0;jc+=i,Lp++,jc>=.5&&(jp=Lp/jc,jc=0,Lp=0);let t=Math.min(i,Ue.PHYS.maxFrameDt),n=performance.now(),s=0;if(Qt)zi=0;else if(Jc>0)Jc--,zi=0;else if(Zf()||Vp()>0){for(zi+=t;zi>=Ue.PHYS.step&&s<Ue.PHYS.maxSteps;)Dv(),zi-=Ue.PHYS.step,s++;s===Ue.PHYS.maxSteps&&(zi=0)}else zi=0;zt.physMs+=performance.now()-n,zt.physSteps+=s,Qt||EE(e),W0(e),Nc(),U0(e),Np+=i,Np>=.1&&(Np=0,Ds());let r=performance.now();Z0(),zt.renderMs+=performance.now()-r});async function VE(){let i=zc();i.dev&&document.body.classList.add("dev"),lo.setEnabled(Zc),await u0(i.theme),Pc(Pr()),Ep(Pr()),jv(),i.artgate?OE(i.artgate):i.share?UE(i.share):i.daily?qp():qn(0),console.log("[G01] ready",JSON.stringify(th.state()))}VE();
