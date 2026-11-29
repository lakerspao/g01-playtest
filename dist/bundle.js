var Ee={FLY_MS:300,FLY_ARC:.24,FLY_SCALE_FROM:1.28,LAND_BACK:1.9,PRESS_POP:1.1,PRESS_MS:150,RING_MS:180,RING_SIZE:.8,MAGNET_MS:170,MAGNET_PX:3,HIT_STOP_FRAMES:3,HIT_FLASH_MS:90,SHAKE_TRAUMA:.32,SHAKE_DECAY:1.7,SHAKE_MAX_DEG:.9,SCREEN_FLASH:.14,VIBRATE_MS:15,COMBO_WINDOW_MS:2500,LADDER_HZ:[523.25,587.33,659.25,783.99,880],CHORD_HZ:[523.25,659.25,783.99,1046.5],BASS_HZ:130.81,COMBO_MAX:5,COMBO_TRAUMA_GAIN:.18,COMBO_FLASH_GAIN:.4,COMBO_BURST_GAIN:.3,COMBO_VIB_GAIN_MS:6,COMBO_VIB_MEDIUM:2,COMBO_VIB_HEAVY:4,COMBO_HIT_STOP_EXTRA:1,NEAR_DONE_GROUPS:2,BURST_PER_CHIP:7,BURST_PX:64,BURST_MS:540,TOSS_SPEED:1.3,TOSS_MIN_PX:46,TOSS_COOLDOWN_MS:900,DENY_KICK:1.4,TOSS_VY:3,TOSS_VXZ:.7,TOSS_SPIN:6,SHAKE_G:18,FOUND_DELAY_MS:1100,FOUND_FLASH_MS:900,BURIED_FLASH_MS:2e3,MAX_FOUND_PER_TURN:1,IMPACT_MIN_VY:.9,IMPACT_GAP_MS:45,IMPACT_MAX:6},il={outCubic:i=>1-(1-i)**3,outBack:(i,e=Ee.LAND_BACK)=>1+(e+1)*(i-1)**3+e*(i-1)**2};function Co(i,e){return 1+e*(Math.min(Math.max(1,Math.floor(Number(i)||1)),Ee.COMBO_MAX)-1)}function Lm(i,e,t,n){let s=(i.x+e.x)/2,r=(i.y+e.y)/2-n,o=1-t;return{x:o*o*i.x+2*o*t*s+t*t*e.x,y:o*o*i.y+2*o*t*r+t*t*e.y}}function Nm(){let i=null,e=null,t=null,n=!0,s=0;function r(){if(i||!(window.AudioContext||window.webkitAudioContext))return i;try{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=.55,e.connect(i.destination),t=i.createBuffer(1,i.sampleRate,i.sampleRate);let d=t.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1}catch{i=null}return i}let o=!1,a=[];function l(){let d=r();if(d&&d.state==="suspended"&&d.resume().catch(()=>{}),d&&!o){o=!0;for(let v of a)try{v(d)}catch{}}}function c(d){let v=d.f0??440,m=d.f1??v,g=d.dur??.12,_=d.vol??.2,y=i.currentTime+(d.delay??0),x=i.createOscillator(),S=i.createGain();x.type=d.type||"sine",x.frequency.setValueAtTime(v,y),m!==v&&x.frequency.exponentialRampToValueAtTime(Math.max(20,m),y+g),S.gain.setValueAtTime(1e-4,y),S.gain.exponentialRampToValueAtTime(_,y+(d.attack??.004)),S.gain.exponentialRampToValueAtTime(1e-4,y+g),x.connect(S).connect(e),x.start(y),x.stop(y+g+.03)}function h(d){let v=d.dur??.1,m=d.vol??.2,g=d.lp??2e3,_=i.currentTime+(d.delay??0),y=i.createBufferSource();y.buffer=t,y.loop=!0,y.playbackRate.value=.8+Math.random()*.4;let x=i.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(g,_),d.lp1&&d.lp1!==g&&x.frequency.exponentialRampToValueAtTime(Math.max(30,d.lp1),_+v);let S=i.createGain();S.gain.setValueAtTime(1e-4,_),S.gain.exponentialRampToValueAtTime(m,_+(d.attack??.003)),S.gain.exponentialRampToValueAtTime(1e-4,_+v);let M=y.connect(x);if(d.hp){let T=i.createBiquadFilter();T.type="highpass",T.frequency.value=d.hp,M=M.connect(T)}M.connect(S).connect(e),y.start(_,Math.random()*.5),y.stop(_+v+.03)}let u={tap:()=>c({f0:880,f1:1320,dur:.07,type:"triangle",vol:.2}),fly:()=>h({dur:.16,vol:.08,lp:700,lp1:2600,hp:400}),snap:()=>{c({f0:1760,dur:.05,vol:.14}),h({dur:.02,vol:.07,lp:5e3,hp:2e3})},deny:()=>c({f0:150,f1:110,dur:.13,type:"sawtooth",vol:.1}),toss:()=>h({dur:.26,vol:.13,lp:500,lp1:3200,hp:200}),found:()=>[1318.5,1568,1975.5].forEach((d,v)=>c({f0:d,dur:.09,type:"triangle",vol:.12,delay:v*.06})),soft:()=>{h({dur:.09,vol:.22,lp:420,lp1:160}),c({f0:120,f1:55,dur:.09,vol:.18})},hard:()=>{c({f0:1500,f1:900,dur:.03,type:"square",vol:.09}),h({dur:.03,vol:.16,lp:6e3,hp:1500})},hollow:()=>{c({f0:520,f1:260,dur:.12,type:"triangle",vol:.2}),h({dur:.02,vol:.08,lp:4e3,hp:1e3})},win:()=>Ee.CHORD_HZ.forEach((d,v)=>c({f0:d,dur:.5,type:"triangle",vol:.13,delay:v*.09})),lose:()=>{c({f0:330,f1:220,dur:.25,type:"triangle",vol:.15}),c({f0:247,f1:165,dur:.35,type:"triangle",vol:.15,delay:.18})}};function f(d){let v=Math.max(1,Math.floor(Number(d)||1)),m=Ee.LADDER_HZ;if(v>m.length)return Ee.CHORD_HZ.forEach(_=>c({f0:_,dur:.55,type:"triangle",vol:.11})),c({f0:Ee.BASS_HZ,dur:.7,vol:.2}),h({dur:.3,vol:.04,lp:6e3,hp:2500}),0;let g=m[v-1];return c({f0:g,f1:g*1.02,dur:.16,type:"triangle",vol:.18}),c({f0:g*2,dur:.1,vol:.06}),v}function p(d,v){if(!(!n||!i||i.state==="closed"))try{i.state==="suspended"&&i.resume().catch(()=>{});let m=performance.now();if(m-s<25&&d!=="triple")return;if(s=m,d==="triple")return f(v);if(d==="impact")return u[v==="hollow"?"hollow":v==="hard"?"hard":"soft"]();u[d]&&u[d]()}catch{}}return{unlock:l,play:p,setEnabled:d=>n=!!d,enabled:()=>n,contextState:()=>i?i.state:"none",context:()=>i,onUnlock:d=>a.push(d)}}var Be={PHYS:{gravity:-22,step:1/60,maxFrameDt:.1,maxSteps:3,solverIterations:10,friction:.45,restitution:.02},ITEM:{linearDamping:.15,angularDamping:.45,sleepSpeedLimit:.35,sleepTimeLimit:.4},RENDER:{maxPixelRatio:1.5,shadowMapSize:1024,antialias:!0},LIMITS:{maxItems:36},CASE:{w:2.6,d:1.9,h:.9,wall:.12},SLOT_COUNT:7,GROUP_SAME_TYPE:!0,BURIED_EDGE_MIN:2,TAP_MS:300,DRAG_PX:12,DRAG_LIFT:.45,DRAG_MAX_Y:1.9,DRAG_FORCE:80,FLY_MS:Ee.FLY_MS,LID_MS:650,PRESETTLE_STEPS:240,PRESETTLE_WAKE_STEPS:60,FLOAT_GAP:.05},ht=[{id:"shirt",name:"\u886C\u886B",color:16765503,shape:"box",size:[.58,.26,.48],mat:"soft"},{id:"jeans",name:"\u725B\u4ED4\u88E4",color:5211851,shape:"box",size:[.54,.3,.54],mat:"soft"},{id:"book",name:"\u4E66",color:15087942,shape:"box",size:[.46,.34,.38],mat:"hard"},{id:"charger",name:"\u5145\u7535\u5668",color:16054008,shape:"box",size:[.42,.26,.24],mat:"hard"},{id:"bottle",name:"\u6C34\u676F",color:1685670,shape:"cyl",size:[.17,.5],mat:"hollow",alpha:.86},{id:"ball",name:"\u7403",color:16219904,shape:"sphere",size:[.25],mat:"hollow"},{id:"camera",name:"\u76F8\u673A",color:2830134,shape:"box",size:[.38,.24,.38],mat:"hard"},{id:"socks",name:"\u889C\u5B50",color:9396200,shape:"box",size:[.3,.18,.3],mat:"soft"},{id:"hat",name:"\u5E3D\u5B50",color:13215339,shape:"box",size:[.5,.2,.5],mat:"soft"},{id:"laptop",name:"\u7B14\u8BB0\u672C",color:9608363,shape:"box",size:[.5,.08,.36],mat:"hard"},{id:"kit",name:"\u6D17\u6F31\u5305",color:2984543,shape:"box",size:[.3,.2,.2],mat:"soft"},{id:"toy",name:"\u73A9\u5076",color:6013163,shape:"box",size:[.36,.3,.22],mat:"soft"}],zs=[{name:"\u5468\u8FB9\u77ED\u9014",card:"\u5B66\u4F1A\u7FFB\u627E"},{name:"\u56FD\u5185\u957F\u7EBF",card:"\u9501\u6263\u4EF6\uFF1A\u62D6\u4E0D\u52A8\u3001\u538B\u7740\u70B9\u4E0D\u6389\uFF1B\u6682\u5B58\u67B6\u7F29\u5230 1 \u683C"},{name:"\u51FA\u5883\u521D\u4F53\u9A8C",card:"\u5806\u66F4\u6324\u4E86\uFF1A12 \u5217\u585E\u6EE1\u7BB1\u5E95\uFF0C\u5148\u6E05\u4E24\u7FFC\u518D\u7FFB\u5806\u5FC3"},{name:"\u73AF\u7403\u65C5\u884C",card:"\u59FF\u6001\u62C9\u6EE1\uFF1A\u6B6A\u659C\u4E71\u5806\uFF0C\u770B\u6E05\u518D\u7FFB"}],ds=5,sl={jitter:.04,yaw:.4,tilt:.08},ai={jitter:.05,yaw:.5,tilt:.1},rl={jitter:.06,yaw:.6,tilt:.12},lx={jitter:.08,yaw:.7,tilt:.14};var xu={smalltray:"\u7A84\u69FD",shakeup:"\u98A0\u7C38",fog:"\u96FE\u9501",racklock:"\u5C01\u67B6"},Ot=(i,e,t,n,s,r,o,a,l,c,h=[],u={})=>({name:i,types:e,perType:3,seed:t,...n,cell:s,dig:r,mound:o,fixed:a,rack:l,hint:c,mut:h,...u}),vn=[Ot("\u65E5\u5E38\u51FA\u5DEE",3,101,{jitter:0,yaw:0,tilt:0},.6,!1,0,0,3,"\u70B9\u4E00\u4E0B\u7269\u54C1\u653E\u8FDB\u69FD\u4F4D\uFF0C\u51D1 3 \u4E2A\u540C\u6B3E\u5C31\u80FD\u6D88\u9664"),Ot("\u5468\u672B\u9732\u8425",5,1,sl,.5,!1,0,0,3,"\u770B\u51C6\u518D\u70B9\uFF1A5 \u6B3E\u6DF7\u653E\uFF0C7 \u4E2A\u69FD\u4F4D\u7ECF\u4E0D\u8D77\u4E71\u585E"),Ot("\u8FC7\u5E74\u56DE\u5BB6",8,15,sl,.6,!0,0,0,3,"\u62D6\u5F00\u538B\u7740\u7684\u884C\u674E\u653E\u5230\u6682\u5B58\u67B6\uFF0C\u518D\u6309\u987A\u5E8F\u6536\u8FDB\u6258\u76D8"),Ot("\u6D77\u8FB9\u5EA6\u5047",8,13,sl,.6,!0,1,0,3,"\u6E05\u6389\u4E24\u7FFC\u518D\u653B\u5806\u5FC3\uFF1A\u4E2D\u95F4\u90A3\u51E0\u4EF6\u57CB\u5F97\u6700\u6DF1"),Ot("\u5C71\u95F4\u5F92\u6B65",10,14,sl,.6,!0,1,0,3,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u6709 3 \u683C\uFF0C\u6EE1\u4E86\u5148\u6536\u518D\u7FFB"),Ot("\u53E4\u9547\u5C0F\u4F4F",12,13,ai,.66,!0,0,2,1,"\u8BA4\u51C6\u675F\u5E26\uFF1A\u7ED1\u4F4F\u7684\u884C\u674E\u62D6\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u518D\u70B9\u8D70"),Ot("\u9AD8\u539F\u671D\u5723",12,7,ai,.66,!0,1,2,1,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u5269 1 \u683C\uFF0C\u62BD\u4E4B\u524D\u5148\u60F3\u597D\u653E\u54EA"),Ot("\u6C99\u6F20\u63A2\u9669",12,9,ai,.62,!0,2,3,1,"\u7ED5\u5F00\u675F\u5E26\u4EF6\uFF1A\u56FA\u5B9A\u4EF6\u8D8A\u591A\uFF0C\u8D8A\u8981\u5148\u70B9\u8D70\u5B83\u4EEC"),Ot("\u8349\u539F\u81EA\u9A7E",12,24,ai,.62,!0,0,3,1,"\u770B\u6E05\u671D\u5411\uFF1A\u5806\u66F4\u4E71\u4E86\uFF0C\u88AB\u538B\u4F4F\u7684\u5148\u62D6\u5F00\u538B\u4EF6"),Ot("\u6C5F\u5357\u6C34\u4E61",12,16,ai,.6,!0,0,4,1,"\u6311\u597D\u7FFB\u7684\u7FFB\uFF1A\u57CB\u5F97\u6D45\u7684\u5148\u6316\u51FA\u6765\uFF0C\u7701\u69FD\u4F4D",["fog"],{giant:"toy",bossHint:"\u76EF\u7D27\u5927\u4EF6\uFF1A\u96FE\u91CC\u90A3\u4EF6\u592A\u6C89\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83"}),Ot("\u6E2F\u6FB3\u8D2D\u7269",12,4,ai,.6,!0,1,4,1,"\u7FFB\u5806\u5148\u6E05\u4E24\u7FFC\uFF1A\u4E2D\u95F4\u90A3\u51E0\u5217\u57CB\u5F97\u6700\u6DF1\uFF0C\u5148\u70B9\u8D70\u80FD\u70B9\u7684"),Ot("\u6D77\u5C9B\u6D6E\u6F5C",12,11,ai,.58,!0,1,5,1,"\u7559\u795E\u69FD\u4F4D\uFF1A\u7FFB\u627E\u66F4\u8D39\u6B65\uFF0C\u5F00\u65B0\u6B3E\u524D\u5148\u60F3\u597D\u9000\u8DEF"),Ot("\u96EA\u56FD\u6E29\u6CC9",12,17,ai,.56,!0,1,5,1,"\u6E05\u51FA\u7A7A\u4F4D\u518D\u7FFB\uFF1A\u56FA\u5B9A\u4EF6\u6321\u8DEF\u65F6\uFF0C\u5148\u6E05\u5B83\u4E0A\u9762"),Ot("\u80CC\u5305\u7A77\u6E38",12,21,ai,.58,!0,2,5,1,"\u70B9\u8D70\u675F\u5E26\u4EF6\uFF1A\u538B\u7740\u522B\u4EBA\u7684\u5B83\u62D6\u4E0D\u52A8\uFF0C\u53EA\u80FD\u70B9\u8D70"),Ot("\u6FB3\u6D32\u81EA\u9A7E",12,8,ai,.62,!0,2,6,1,"\u8BB0\u4F4F\u6BCF\u4EF6\u675F\u5E26\u7684\u4F4D\u7F6E\uFF0C\u7FFB\u627E\u65F6\u7ED5\u7740\u8D70"),Ot("\u6B27\u6D32\u591A\u56FD",12,4,rl,.6,!0,0,6,1,"\u9002\u5E94\u4E71\u5806\uFF1A\u59FF\u6001\u62C9\u6EE1\uFF0C\u659C\u9760\u7684\u5148\u62D6\u5F00\u518D\u70B9"),Ot("\u7F8E\u897F\u81EA\u9A7E",12,2,rl,.6,!0,1,6,1,"\u7FFB\u5F97\u52E4\u4E00\u70B9\uFF1A\u6B6A\u659C\u7684\u5806\u66F4\u96BE\u770B\u6E05\uFF0C\u591A\u7FFB\u5C11\u731C"),Ot("\u975E\u6D32\u8349\u539F",12,4,rl,.58,!0,0,6,1,"\u7A33\u4F4F\u69FD\u4F4D\uFF1A\u6700\u540E\u4E00\u7A0B\u4E71\u5230\u9876\uFF0C\u522B\u540C\u65F6\u5F00\u4E09\u6B3E"),Ot("\u5357\u7F8E\u9057\u8FF9",12,12,rl,.56,!0,1,6,1,"\u6570\u6E05\u5C42\u6B21\uFF1A\u5E73\u9876\u5806\u53EA\u6709\u4E09\u5C42\uFF0C\u7FFB\u5230\u5E95\u518D\u5F00\u65B0\u6B3E"),Ot("\u73AF\u7403\u65C5\u884C",12,24,lx,.6,!0,0,6,1,"\u653E\u5F00\u624B\u7FFB\uFF1A\u73AF\u7403\u65C5\u884C\u7684\u6700\u540E\u4E00\u7BB1\uFF0C\u7FFB\u5B8C\u5C31\u901A\u5173",["shakeup"],{giant:"camera",bossHint:"\u7A33\u4F4F\u5927\u4EF6\uFF1A\u98A0\u7BB1\u65F6\u5B83\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83"})];var cx=i=>new Promise(e=>setTimeout(e,i));async function Su(i,e={}){let t=e.mode==="tap"?"tap":e.mode==="random"||e.mode==="novice"?"random":"dig",n=e.stepMs??160,s=Math.max(360,e.digMs??500),r=e.maxMs??9e4,o=e.maxDigsPerTarget??6,a=e.dragDist??.85,l=i.cfg.PHYS.step,c=Z=>Math.max(1,Math.round(Z/1e3/l)),h=c(n),u=c(80),f=c(180),p=c(s-260),d=c(r),v=0,m=0,g=0,_=0,y=0,x=0,S=!1,M=new Set,T=[],R=(e.seed??1)>>>0||1,D=()=>{R=R+1831565813|0;let Z=R;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296},C=async Z=>{await i.advance(Z,{fast:e.fast}),v+=Z},G=()=>{e.onTurn&&e.onTurn(i)},B=()=>i.rackCap()||0,N=(Z,de,H)=>{if(!Z.length||!H.length)return Z[0]||null;let he=i.slotCount(),pe=de.slots.length<=he-2,ae={},fe={};for(let ve of H)ve.buried||(ae[ve.type]=(ae[ve.type]||0)+1);for(let ve of Z)fe[ve.type]=(fe[ve.type]||0)+1;let le=null,ye=-1;for(let ve of Z){let ne=ve.type,Y=de.slotCounts[ne]||0;if(Y>0||fe[ne]>=2&&pe||Z.length>=B()&&pe&&ae[ne])return ve;let se=Y+(fe[ne]||0)+(ae[ne]||0);se>ye&&(ye=se,le=ve)}return Z.length>=B()&&pe?le:null},z=async()=>{let Z=i.rack();if(!Z.length)return!1;let de=i.state(),H=i.items().filter(ne=>ne.state==="inCase"),he={},pe={};for(let ne of H)ne.buried||(he[ne.type]=(he[ne.type]||0)+1);for(let ne of Z)pe[ne.type]=(pe[ne.type]||0)+1;let ae=null,fe=1/0;for(let ne of Z){let Y=(de.slotCounts[ne.type]||0)+(pe[ne.type]||0)+(he[ne.type]||0);Y<fe&&(fe=Y,ae=ne)}let le=i.cfg.CASE,ye=null,ve=1/0;for(let ne=-1.5;ne<=1.5;ne++)for(let Y=-1.5;Y<=1.5;Y++){let se=ne*(le.w/2-ae.half[0]-.04)/1.5,I=Y*(le.d/2-ae.half[2]-.04)/1.5,te=0;for(let E of H)Math.abs(E.pos[0]-se)<E.half[0]+ae.half[0]&&Math.abs(E.pos[2]-I)<E.half[2]+ae.half[2]&&(te=Math.max(te,E.pos[1]+E.half[1]));te<ve&&(ve=te,ye={x:se,z:I})}return i.returnToCase(ae.id,ye.x,ye.z)?(x++,await C(p),G(),!0):!1},k=async(Z,de=0)=>{for(let he=0;he<o;he++){let pe=i.state();if(pe.phase!=="play"||pe.pendingEnd)return!1;let ae=i.item(Z);if(!ae||ae.state!=="inCase")return!1;if(!ae.buried)return!0;let fe=i.blockersOf(Z);if(!fe.length)return!0;let le=null;for(let Y of fe){let se=i.item(Y);if(se&&se.state==="inCase"&&!se.fixed&&!se.giant){le=se;break}}if(!le){if(de>=1)return!1;let Y=i.item(fe[0]);if(!Y||Y.state!=="inCase"||Y.buried&&!await k(Y.id,de+1))return!1;let se=i.state();if(se.slots.length>=i.slotCount()-1&&!(se.slotCounts[Y.type]>0))return!1;if(g++,!i.trySelectById(Y.id))return _++,!1;await C(h),G();continue}let ye=le.pos[0]-ae.pos[0],ve=le.pos[2]-ae.pos[2],ne=Math.hypot(ye,ve);if(ne<.12){let Y=i.cfg.CASE.w/2-Math.abs(ae.pos[0]),se=i.cfg.CASE.d/2-Math.abs(ae.pos[2]);Y<se?ye=Math.sign(ae.pos[0])||1:ve=Math.sign(ae.pos[2])||1}else ye/=ne,ve/=ne;if(i.rack().length>=B()||!i.dragItem(le.id))return!1;m++,await C(u),i.dragTarget(le.pos[0]+ye*a,le.pos[2]+ve*a),await C(f),i.drop(),await C(p),G()}let H=i.item(Z);return!!(H&&H.state==="inCase"&&!H.buried)},O=i.lockstep(!0),U=0;try{for(;v<d;){let Z=i.state();if(Z.phase!=="play"||Z.pendingEnd)break;Z.stats.triples!==U&&(U=Z.stats.triples,M.clear());let de=i.items().filter(ne=>ne.state==="inCase"),H=t==="dig"?i.rack():[];if(!de.length&&!H.length)break;if(H.length){let ne=N(H,Z,de);if(ne){g++,y++,i.trySelectById(ne.id)||_++,await C(h),G();continue}}if(!de.length){S=!0;break}if(t==="random"){let ne=i.accessibleItems();if(!ne.length){S=!0;break}g++,i.trySelectById(ne[Math.floor(D()*ne.length)])||_++,await C(h),G();continue}let he=[...new Set(de.map(ne=>ne.type))].sort((ne,Y)=>ne-Y).map(ne=>{let Y=de.filter(I=>I.type===ne),se=Y.filter(I=>!I.buried);return{t:ne,inSlot:Z.slotCounts[ne]||0,acc:se,buried:Y.filter(I=>I.buried)}}).filter(ne=>ne.acc.length||ne.buried.some(Y=>!M.has(Y.id)));if(!he.length){S=!0;break}let pe=he.some(ne=>ne.inSlot>0),ae=Z.slots.length>=i.slotCount()-1&&pe?he.filter(ne=>ne.inSlot>0):he,fe=ne=>ne.inSlot*1e3+Math.min(ne.acc.length,3-ne.inSlot)*100+(ne.acc.length+ne.buried.length),le=null;for(let ne of ae)(!le||fe(ne)>fe(le))&&(le=ne);if(le.acc.length){e.trace&&T.push({slot:Z.slots.length,type:le.t,inSlot:le.inSlot,acc:le.acc.length,buried:le.buried.length}),g++,i.trySelectById(le.acc.map(ne=>ne.id).sort((ne,Y)=>ne-Y)[0])||_++,await C(h),G();continue}if(t==="tap"){let ne=ae.filter(se=>se.acc.length);if(!ne.length){S=!0;break}let Y=null;for(let se of ne)(!Y||fe(se)>fe(Y))&&(Y=se);g++,i.trySelectById(Y.acc.map(se=>se.id).sort((se,I)=>se-I)[0])||_++,await C(h),G();continue}if(H.length>=B()){if(!await z()){S=!0;break}continue}let ye=le.buried.filter(ne=>!M.has(ne.id));if(!ye.length){S=!0;break}let ve=ye.reduce((ne,Y)=>Y.pos[1]>ne.pos[1]?Y:ne);g++,i.trySelectById(ve.id)||_++,await C(h),G(),await k(ve.id)?M.clear():M.add(ve.id)}}finally{i.drop(),i.lockstep(O)}for(let Z=0;Z<50;Z++){let de=i.state();if(de.phase==="win"||de.phase==="lose")break;await cx(100)}let q=i.state(),K=Z=>Z.phase==="win"||Z.phase==="lose"?Z.phase:Z.endResult||"stuck";return{level:q.level,seed:q.seed,mode:t,result:K(q),timeSec:+(v*l).toFixed(1),simSteps:v,picks:g,digs:m,rejected:_,rackPicks:y,returns:x,triples:q.stats.triples,buriedRejects:q.stats.buried,slotsLeft:q.slots.length,remaining:q.remaining,stuck:S,...e.trace?{trace:T}:{}}}function dr(i){let e=i>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Zn(i,e){for(let t=i.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}return i}var Fn=i=>Array.from({length:i},(e,t)=>t),Yt=(i,e,t)=>Math.max(e,Math.min(t,i));var fs=class i{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new w);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new w);let n=this.elements,s=e.x,r=e.y,o=e.z;return t.x=n[0]*s+n[1]*r+n[2]*o,t.y=n[3]*s+n[4]*r+n[5]*o,t.z=n[6]*s+n[7]*r+n[8]*o,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new i);let n=this.elements,s=e.elements,r=t.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],u=n[5],f=n[6],p=n[7],d=n[8],v=s[0],m=s[1],g=s[2],_=s[3],y=s[4],x=s[5],S=s[6],M=s[7],T=s[8];return r[0]=o*v+a*_+l*S,r[1]=o*m+a*y+l*M,r[2]=o*g+a*x+l*T,r[3]=c*v+h*_+u*S,r[4]=c*m+h*y+u*M,r[5]=c*g+h*x+u*T,r[6]=f*v+p*_+d*S,r[7]=f*m+p*y+d*M,r[8]=f*g+p*x+d*T,t}scale(e,t){t===void 0&&(t=new i);let n=this.elements,s=t.elements;for(let r=0;r!==3;r++)s[3*r+0]=e.x*n[3*r+0],s[3*r+1]=e.y*n[3*r+1],s[3*r+2]=e.z*n[3*r+2];return t}solve(e,t){t===void 0&&(t=new w);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=e.x,r[7]=e.y,r[11]=e.z;let l=3,c=l,h,u=4,f;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){h=u;do f=u-h,r[f+s*o]+=r[f+s*a];while(--h);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){let p=r[o+s*a]/r[o+s*o];h=u;do f=u-h,r[f+s*a]=f<=o?0:r[f+s*a]-r[f+s*o]*p;while(--h)}}while(--l);if(t.z=r[2*s+3]/r[2*s+2],t.y=(r[1*s+3]-r[1*s+2]*t.z)/r[1*s+1],t.x=(r[0*s+3]-r[0*s+2]*t.z-r[0*s+1]*t.y)/r[0*s+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new i);let t=3,n=6,s=hx,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,l=a,c,h=n,u;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=h;do u=h-c,s[u+n*r]+=s[u+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){let f=s[r+n*o]/s[r+n*r];c=h;do u=h-c,s[u+n*o]=u<=r?0:s[u+n*o]-s[u+n*r]*f;while(--c)}}while(--a);r=2;do{o=r-1;do{let f=s[r+n*o]/s[r+n*r];c=n;do u=n-c,s[u+n*o]=s[u+n*o]-s[u+n*r]*f;while(--c)}while(o--)}while(--r);r=2;do{let f=1/s[r+n*r];c=n;do u=n-c,s[u+n*r]=s[u+n*r]*f;while(--c)}while(r--);r=2;do{o=2;do{if(u=s[t+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(r,o,u)}while(o--)}while(r--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,s=e.z,r=e.w,o=t+t,a=n+n,l=s+s,c=t*o,h=t*a,u=t*l,f=n*a,p=n*l,d=s*l,v=r*o,m=r*a,g=r*l,_=this.elements;return _[0]=1-(f+d),_[1]=h-g,_[2]=u+m,_[3]=h+g,_[4]=1-(c+d),_[5]=p-v,_[6]=u-m,_[7]=p+v,_[8]=1-(c+f),this}transpose(e){e===void 0&&(e=new i);let t=this.elements,n=e.elements,s;return n[0]=t[0],n[4]=t[4],n[8]=t[8],s=t[1],n[1]=t[3],n[3]=s,s=t[2],n[2]=t[6],n[6]=s,s=t[5],n[5]=t[7],n[7]=s,e}},hx=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w=class i{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new i);let n=e.x,s=e.y,r=e.z,o=this.x,a=this.y,l=this.z;return t.x=a*r-l*s,t.y=l*n-o*r,t.z=o*s-a*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new i(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new i(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new fs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,s=Math.sqrt(e*e+t*t+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=Math.sqrt(t*t+n*n+s*s);return r>0?(r=1/r,e.x=t*r,e.y=n*r,e.z=s*r):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z;return Math.sqrt((r-t)*(r-t)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z;return(r-t)*(r-t)+(o-n)*(o-n)+(a-s)*(a-s)}scale(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z;return t.x=e*n,t.y=e*s,t.z=e*r,t}vmul(e,t){return t===void 0&&(t=new i),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new i),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let s=ux,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=dx;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,e)):(o.set(0,1,0),s.cross(o,e)),s.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let s=this.x,r=this.y,o=this.z;n.x=s+(e.x-s)*t,n.y=r+(e.y-r)*t,n.z=o+(e.z-o)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(Dm),Dm.almostEquals(e,t)}clone(){return new i(this.x,this.y,this.z)}};w.ZERO=new w(0,0,0);w.UNIT_X=new w(1,0,0);w.UNIT_Y=new w(0,1,0);w.UNIT_Z=new w(0,0,1);var ux=new w,dx=new w,Dm=new w,dn=class i{constructor(e){e===void 0&&(e={}),this.lowerBound=new w,this.upperBound=new w,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(e[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<e.length;l++){let c=e[l];a&&(a.vmult(c,Fm),c=Fm),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return t&&(t.vadd(r,r),t.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new i().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound,o=s.x<=n.x&&n.x<=r.x||t.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||t.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||t.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound;return t.x<=s.x&&n.x>=r.x&&t.y<=s.y&&n.y>=r.y&&t.z<=s.z&&n.z>=r.z}getCorners(e,t,n,s,r,o,a,l){let c=this.lowerBound,h=this.upperBound;e.copy(c),t.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),s.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(e,t){let n=Bm,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToLocal(p,p)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=Bm,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToWorld(p,p)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,s=1/t.x,r=1/t.y,o=1/t.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,f=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,f)),d=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,f));return!(d<0||p>d)}},Fm=new w,Bm=[new w,new w,new w,new w,new w,new w,new w,new w],ul=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:s}=t;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(e,t,n){let{index:s}=e,{index:r}=t;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},dl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let s=n[e].indexOf(t);return s!==-1&&n[e].splice(s,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,e)}return this}},un=class i{constructor(e,t,n,s){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=e,this.y=t,this.z=n,this.w=s}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new w),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=px,s=fx;e.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=e.x,l=e.y,c=e.z,h=e.w;return t.x=n*h+o*a+s*c-r*l,t.y=s*h+o*l+r*a-n*c,t.z=r*h+o*c+n*l-s*a,t.w=o*h-n*a-s*l-r*c,t}inverse(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(e);let o=1/(t*t+n*n+s*s+r*r);return e.x*=o,e.y*=o,e.z*=o,e.w*=o,e}conjugate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new w);let n=e.x,s=e.y,r=e.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*s,u=c*s+l*n-o*r,f=c*r+o*s-a*n,p=-o*n-a*s-l*r;return t.x=h*c+p*-o+u*-l-f*-a,t.y=u*c+p*-a+f*-o-h*-l,t.z=f*c+p*-l+h*-a-u*-o,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,s,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(t){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){let u=o*o,f=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*f-2*p),s=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*u-2*p)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=s,e.x=r}setFromEuler(e,t,n,s){s===void 0&&(s="XYZ");let r=Math.cos(e/2),o=Math.cos(t/2),a=Math.cos(n/2),l=Math.sin(e/2),c=Math.sin(t/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):s==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,l=e.x,c=e.y,h=e.z,u=e.w,f,p,d,v,m;return p=s*l+r*c+o*h+a*u,p<0&&(p=-p,l=-l,c=-c,h=-h,u=-u),1-p>1e-6?(f=Math.acos(p),d=Math.sin(f),v=Math.sin((1-t)*f)/d,m=Math.sin(t*f)/d):(v=1-t,m=t),n.x=v*s+m*l,n.y=v*r+m*c,n.z=v*o+m*h,n.w=v*a+m*u,n}integrate(e,t,n,s){s===void 0&&(s=new i);let r=e.x*n.x,o=e.y*n.y,a=e.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,f=t*.5;return s.x+=f*(r*u+o*h-a*c),s.y+=f*(o*u+a*l-r*h),s.z+=f*(a*u+r*c-o*l),s.w+=f*(-r*l-o*c-a*h),s}},px=new w,fx=new w,mx={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Te=class i{constructor(e){e===void 0&&(e={}),this.id=i.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Te.idCounter=0;Te.types=mx;var ct=class i{constructor(e){e===void 0&&(e={}),this.position=new w,this.quaternion=new un,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return i.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return i.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),n.vsub(e,s),t.conjugate(Om),Om.vmult(s,s),s}static pointToWorldFrame(e,t,n,s){return s===void 0&&(s=new w),t.vmult(n,s),s.vadd(e,s),s}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new w),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),t.w*=-1,t.vmult(n,s),t.w*=-1,s}},Om=new un,pl=class i extends Te{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=e;super({type:Te.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let s=new w;for(let r=0;r!==e.length;r++){let o=e[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;t[o[l]].vsub(t[o[c]],s),s.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(s)||n[u].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let s=0;s<this.faces[e].length;s++)if(!this.vertices[this.faces[e][s]])throw new Error(`Vertex ${this.faces[e][s]} not found!`);let t=this.faceNormals[e]||new w;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[e].length;s++)console.warn(`.vertices[${this.faces[e][s]}] = Vec3(${this.vertices[this.faces[e][s]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,t)}static computeNormal(e,t,n,s){let r=new w,o=new w;t.vsub(e,o),n.vsub(t,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(e,t,n,s,r,o,a,l,c){let h=new w,u=-1,f=-Number.MAX_VALUE;for(let d=0;d<n.faces.length;d++){h.copy(n.faceNormals[d]),r.vmult(h,h);let v=h.dot(o);v>f&&(f=v,u=d)}let p=[];for(let d=0;d<n.faces[u].length;d++){let v=n.vertices[n.faces[u][d]],m=new w;m.copy(v),r.vmult(m,m),s.vadd(m,m),p.push(m)}u>=0&&this.clipFaceAgainstHull(o,e,t,p,a,l,c)}findSeparatingAxis(e,t,n,s,r,o,a,l){let c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let _=m.testSepAxis(c,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,o.copy(c))}else{let g=a?a.length:m.faces.length;for(let _=0;_<g;_++){let y=a?a[_]:_;c.copy(m.faceNormals[y]),n.vmult(c,c);let x=m.testSepAxis(c,e,t,n,s,r);if(x===!1)return!1;x<v&&(v=x,o.copy(c))}}if(e.uniqueAxes)for(let g=0;g!==e.uniqueAxes.length;g++){r.vmult(e.uniqueAxes[g],h);let _=m.testSepAxis(h,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,o.copy(h))}else{let g=l?l.length:e.faces.length;for(let _=0;_<g;_++){let y=l?l[_]:_;h.copy(e.faceNormals[y]),r.vmult(h,h);let x=m.testSepAxis(h,e,t,n,s,r);if(x===!1)return!1;x<v&&(v=x,o.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],f);for(let _=0;_!==e.uniqueEdges.length;_++)if(r.vmult(e.uniqueEdges[_],p),f.cross(p,d),!d.almostZero()){d.normalize();let y=m.testSepAxis(d,e,t,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(d))}}return s.vsub(t,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(e,t,n,s,r,o){let a=this;i.project(a,e,n,s,Mu),i.project(t,e,r,o,bu);let l=Mu[0],c=Mu[1],h=bu[0],u=bu[1];if(l<u||h<c)return!1;let f=l-u,p=h-c;return f<p?f:p}calculateLocalInertia(e,t){let n=new w,s=new w;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;t.x=1/12*e*(2*o*2*o+2*a*2*a),t.y=1/12*e*(2*r*2*r+2*a*2*a),t.z=1/12*e*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],s=this.vertices[t[0]];return-n.dot(s)}clipFaceAgainstHull(e,t,n,s,r,o,a){let l=new w,c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=new w,m=this,g=[],_=s,y=g,x=-1,S=Number.MAX_VALUE;for(let C=0;C<m.faces.length;C++){l.copy(m.faceNormals[C]),n.vmult(l,l);let G=l.dot(e);G<S&&(S=G,x=C)}if(x<0)return;let M=m.faces[x];M.connectedFaces=[];for(let C=0;C<m.faces.length;C++)for(let G=0;G<m.faces[C].length;G++)M.indexOf(m.faces[C][G])!==-1&&C!==x&&M.connectedFaces.indexOf(C)===-1&&M.connectedFaces.push(C);let T=M.length;for(let C=0;C<T;C++){let G=m.vertices[M[C]],B=m.vertices[M[(C+1)%T]];G.vsub(B,c),h.copy(c),n.vmult(h,h),t.vadd(h,h),u.copy(this.faceNormals[x]),n.vmult(u,u),t.vadd(u,u),h.cross(u,f),f.negate(f),p.copy(G),n.vmult(p,p),t.vadd(p,p);let N=M.connectedFaces[C];d.copy(this.faceNormals[N]);let z=this.getPlaneConstantOfFace(N);v.copy(d),n.vmult(v,v);let k=z-v.dot(t);for(this.clipFaceAgainstPlane(_,y,v,k);_.length;)_.shift();for(;y.length;)_.push(y.shift())}d.copy(this.faceNormals[x]);let R=this.getPlaneConstantOfFace(x);v.copy(d),n.vmult(v,v);let D=R-v.dot(t);for(let C=0;C<_.length;C++){let G=v.dot(_[C])+D;if(G<=r&&(console.log(`clamped: depth=${G} to minDist=${r}`),G=r),G<=o){let B=_[C];if(G<=1e-6){let N={point:B,normal:v,depth:G};a.push(N)}}}}clipFaceAgainstPlane(e,t,n,s){let r,o,a=e.length;if(a<2)return t;let l=e[e.length-1],c=e[0];r=n.dot(l)+s;for(let h=0;h<a;h++){if(c=e[h],o=n.dot(c)+s,r<0)if(o<0){let u=new w;u.copy(c),t.push(u)}else{let u=new w;l.lerp(c,r/(r-o),u),t.push(u)}else if(o<0){let u=new w;l.lerp(c,r/(r-o),u),t.push(u),t.push(c)}l=c,r=o}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new w);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)t.vmult(n[r],s[r]),e.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<e.x?e.x=r.x:r.x>t.x&&(t.x=r.x),r.y<e.y?e.y=r.y:r.y>t.y&&(t.y=r.y),r.z<e.z?e.z=r.z:r.z>t.z&&(t.z=r.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new w);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==t;r++)e.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let s=t[n].lengthSquared();s>e&&(e=s)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,s){let r=this.vertices,o,a,l,c,h,u,f=new w;for(let p=0;p<r.length;p++){f.copy(r[p]),t.vmult(f,f),e.vadd(f,f);let d=f;(o===void 0||d.x<o)&&(o=d.x),(c===void 0||d.x>c)&&(c=d.x),(a===void 0||d.y<a)&&(a=d.y),(h===void 0||d.y>h)&&(h=d.y),(l===void 0||d.z<l)&&(l=d.z),(u===void 0||d.z>u)&&(u=d.z)}n.set(o,a,l),s.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new w);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,s=this.vertices;if(t){for(let r=0;r<n;r++){let o=s[r];t.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];t.vmult(o,o)}}if(e)for(let r=0;r<n;r++){let o=s[r];o.vadd(e,o)}}pointIsInside(e){let t=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new w;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=s[a],c=t[n[a][0]],h=new w;e.vsub(c,h);let u=l.dot(h),f=new w;o.vsub(c,f);let p=l.dot(f);if(u<0&&p>0||u>0&&p<0)return!1}return r?1:-1}static project(e,t,n,s,r){let o=e.vertices.length,a=vx,l=0,c=0,h=_x,u=e.vertices;h.setZero(),ct.vectorToLocalFrame(n,s,t,a),ct.pointToLocalFrame(n,s,h,h);let f=h.dot(a);c=l=u[0].dot(a);for(let p=1;p<o;p++){let d=u[p].dot(a);d>l&&(l=d),d<c&&(c=d)}if(c-=f,l-=f,c>l){let p=c;c=l,l=p}r[0]=l,r[1]=c}},Mu=[],bu=[],gx=new w,vx=new w,_x=new w,gr=class i extends Te{constructor(e){super({type:Te.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,s=w,r=[new s(-e,-t,-n),new s(e,-t,-n),new s(e,t,-n),new s(-e,t,-n),new s(-e,-t,n),new s(e,-t,n),new s(e,t,n),new s(-e,t,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new pl({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new w),i.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let s=e;n.x=1/12*t*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*t*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*t*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(e,t){let n=e,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),t!==void 0)for(let r=0;r!==n.length;r++)t.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)ps.set(r[o][0],r[o][1],r[o][2]),t.vmult(ps,ps),e.vadd(ps,ps),n(ps.x,ps.y,ps.z)}calculateWorldAABB(e,t,n,s){let r=this.halfExtents;li[0].set(r.x,r.y,r.z),li[1].set(-r.x,r.y,r.z),li[2].set(-r.x,-r.y,r.z),li[3].set(-r.x,-r.y,-r.z),li[4].set(r.x,-r.y,-r.z),li[5].set(r.x,r.y,-r.z),li[6].set(-r.x,r.y,-r.z),li[7].set(r.x,-r.y,r.z);let o=li[0];t.vmult(o,o),e.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=li[a];t.vmult(l,l),e.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>s.x&&(s.x=c),h>s.y&&(s.y=h),u>s.z&&(s.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},ps=new w,li=[new w,new w,new w,new w,new w,new w,new w,new w],Fu={DYNAMIC:1,STATIC:2,KINEMATIC:4},Bu={AWAKE:0,SLEEPY:1,SLEEPING:2},qe=class i extends dl{constructor(e){e===void 0&&(e={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new w,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new w,this.previousPosition=new w,this.interpolatedPosition=new w,this.initPosition=new w,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new w,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new w,this.force=new w;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?i.STATIC:i.DYNAMIC,typeof e.type==typeof i.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new w,this.quaternion=new un,this.initQuaternion=new un,this.previousQuaternion=new un,this.interpolatedQuaternion=new un,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new w,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new w,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new w,this.invInertia=new w,this.invInertiaWorld=new fs,this.invMassSolve=0,this.invInertiaSolve=new w,this.invInertiaWorldSolve=new fs,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new w(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new w(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new dn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new w,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,e===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;t===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(i.sleepyEvent)):t===i.SLEEPY&&n>s?this.wakeUp():t===i.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new w),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new w),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}addShape(e,t,n){let s=new w,r=new un;return t&&s.copy(t),n&&r.copy(n),this.shapes.push(e),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,s=0;for(let r=0;r!==n;r++){let o=e[r];o.updateBoundingSphereRadius();let a=t[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,s=e.length,r=yx,o=xx,a=this.quaternion,l=this.aabb,c=Sx;for(let h=0;h!==s;h++){let u=e[h];a.vmult(t[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=Mx,s=bx;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(t,n),n.mmult(s,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=Ex;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=Tx,s=Ax;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyForce(n,s)}applyTorque(e){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=t,s=Cx;s.copy(e),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=Rx;n.cross(e,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=Px,s=Ix;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyImpulse(n,s)}updateMassProperties(){let e=Lx;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),gr.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new w;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,f=this.linearFactor,p=h*e;s.x+=a.x*p*f.x,s.y+=a.y*p*f.y,s.z+=a.z*p*f.z;let d=u.elements,v=this.angularFactor,m=l.x*v.x,g=l.y*v.y,_=l.z*v.z;r.x+=e*(d[0]*m+d[1]*g+d[2]*_),r.y+=e*(d[3]*m+d[4]*g+d[5]*_),r.z+=e*(d[6]*m+d[7]*g+d[8]*_),o.x+=s.x*e,o.y+=s.y*e,o.z+=s.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};qe.idCounter=0;qe.COLLIDE_EVENT_NAME="collide";qe.DYNAMIC=Fu.DYNAMIC;qe.STATIC=Fu.STATIC;qe.KINEMATIC=Fu.KINEMATIC;qe.AWAKE=Bu.AWAKE;qe.SLEEPY=Bu.SLEEPY;qe.SLEEPING=Bu.SLEEPING;qe.wakeupEvent={type:"wakeup"};qe.sleepyEvent={type:"sleepy"};qe.sleepEvent={type:"sleep"};var yx=new w,xx=new un,Sx=new dn,Mx=new fs,bx=new fs,wx=new fs,Ex=new w,Tx=new w,Ax=new w,Cx=new w,Rx=new w,Px=new w,Ix=new w,Lx=new w,fl=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&qe.STATIC)!==0||e.sleepState===qe.SLEEPING)&&((t.type&qe.STATIC)!==0||t.sleepState===qe.SLEEPING))}intersectionTest(e,t,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,s):this.doBoundingSphereBroadphase(e,t,n,s)}doBoundingSphereBroadphase(e,t,n,s){let r=Nx;t.position.vsub(e.position,r);let o=(e.boundingRadius+t.boundingRadius)**2;r.lengthSquared()<o&&(n.push(e),s.push(t))}doBoundingBoxBroadphase(e,t,n,s){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),s.push(t))}makePairsUnique(e,t){let n=Dx,s=Fx,r=Bx,o=e.length;for(let a=0;a!==o;a++)s[a]=e[a],r[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==o;a++){let l=s[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];e.push(s[c]),t.push(r[c]),delete n[l]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new w;e.position.vsub(t.position,n);let s=e.shapes[0],r=t.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Nx=new w;new w;new un;new w;var Dx={keys:[]},Fx=[],Bx=[];new w;var RR=new w;new w;var Cu=class extends fl{constructor(){super()}collisionPairs(e,t,n){let s=e.bodies,r=s.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let s=0;s<e.bodies.length;s++){let r=e.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}},Gi=class{constructor(){this.rayFromWorld=new w,this.rayToWorld=new w,this.hitNormalWorld=new w,this.hitPointWorld=new w,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,s,r,o,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},$m,Zm,Jm,Km,Qm,eg,tg,Ou={CLOSEST:1,ANY:2,ALL:4};$m=Te.types.SPHERE;Zm=Te.types.PLANE;Jm=Te.types.BOX;Km=Te.types.CYLINDER;Qm=Te.types.CONVEXPOLYHEDRON;eg=Te.types.HEIGHTFIELD;tg=Te.types.TRIMESH;var Qt=class i{get[$m](){return this._intersectSphere}get[Zm](){return this._intersectPlane}get[Jm](){return this._intersectBox}get[Km](){return this._intersectConvex}get[Qm](){return this._intersectConvex}get[eg](){return this._intersectHeightfield}get[tg](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new w),t===void 0&&(t=new w),this.from=e.clone(),this.to=t.clone(),this.direction=new w,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new Gi,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||i.ANY,this.result=t.result||new Gi,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Um),wu.length=0,e.broadphase.aabbQuery(e,Um,wu),this.intersectBodies(wu),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=Ox,r=Ux;for(let o=0,a=e.shapes.length;o<a;o++){let l=e.shapes[o];if(!(n&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[o],r),e.quaternion.vmult(e.shapeOffsets[o],s),s.vadd(e.position,s),this.intersectShape(l,r,s,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,s=e.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,s){let r=this.from;if(e1(r,this.direction,n)>e.boundingSphereRadius)return;let a=this[e.type];a&&a.call(this,e,t,n,s,e)}_intersectBox(e,t,n,s,r){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,s,r)}_intersectPlane(e,t,n,s,r){let o=this.from,a=this.to,l=this.direction,c=new w(0,0,1);t.vmult(c,c);let h=new w;o.vsub(n,h);let u=h.dot(c);a.vsub(n,h);let f=h.dot(c);if(u*f>0||o.distanceTo(a)<u)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let d=new w,v=new w,m=new w;o.vsub(n,d);let g=-c.dot(d)/p;l.scale(g,v),o.vadd(v,m),this.reportIntersection(c,m,r,s,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,s=this.to,r=this.from;t.x=Math.min(s.x,r.x),t.y=Math.min(s.y,r.y),t.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(e,t,n,s,r){e.data,e.elementSize;let o=zx;o.from.copy(this.from),o.to.copy(this.to),ct.pointToLocalFrame(n,t,o.from,o.from),ct.pointToLocalFrame(n,t,o.to,o.to),o.updateDirection();let a=kx,l,c,h,u;l=c=0,h=u=e.data.length-1;let f=new dn;o.getAABB(f),e.getIndexOfPosition(f.lowerBound.x,f.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),e.getIndexOfPosition(f.upperBound.x,f.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let p=l;p<h;p++)for(let d=c;d<u;d++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(p,d,f),!!f.overlapsRay(o)){if(e.getConvexTrianglePillar(p,d,!1),ct.pointToWorldFrame(n,t,e.pillarOffset,ol),this._intersectConvex(e.pillarConvex,t,ol,s,r,zm),this.result.shouldStop)return;e.getConvexTrianglePillar(p,d,!0),ct.pointToWorldFrame(n,t,e.pillarOffset,ol),this._intersectConvex(e.pillarConvex,t,ol,s,r,zm)}}}_intersectSphere(e,t,n,s,r){let o=this.from,a=this.to,l=e.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,f=h**2-4*c*u,p=Vx,d=Gx;if(!(f<0))if(f===0)o.lerp(a,f,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1);else{let v=(-h-Math.sqrt(f))/(2*c),m=(-h+Math.sqrt(f))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1))}}_intersectConvex(e,t,n,s,r,o){let a=Hx,l=km,c=o&&o.faceList||null,h=e.faces,u=e.vertices,f=e.faceNormals,p=this.direction,d=this.from,v=this.to,m=d.distanceTo(v),g=c?c.length:h.length,_=this.result;for(let y=0;!_.shouldStop&&y<g;y++){let x=c?c[y]:y,S=h[x],M=f[x],T=t,R=n;l.copy(u[S[0]]),T.vmult(l,l),l.vadd(R,l),l.vsub(d,l),T.vmult(M,a);let D=p.dot(a);if(Math.abs(D)<this.precision)continue;let C=a.dot(l)/D;if(!(C<0)){p.scale(C,_n),_n.vadd(d,_n),Jn.copy(u[S[0]]),T.vmult(Jn,Jn),R.vadd(Jn,Jn);for(let G=1;!_.shouldStop&&G<S.length-1;G++){ci.copy(u[S[G]]),hi.copy(u[S[G+1]]),T.vmult(ci,ci),T.vmult(hi,hi),R.vadd(ci,ci),R.vadd(hi,hi);let B=_n.distanceTo(d);!(i.pointInTriangle(_n,Jn,ci,hi)||i.pointInTriangle(_n,ci,Jn,hi))||B>m||this.reportIntersection(a,_n,r,s,x)}}}}_intersectTrimesh(e,t,n,s,r,o){let a=Xx,l=Kx,c=Qx,h=km,u=jx,f=Yx,p=$x,d=Jx,v=Zx,m=e.indices;e.vertices;let g=this.from,_=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(t),ct.vectorToLocalFrame(n,t,y,u),ct.pointToLocalFrame(n,t,g,f),ct.pointToLocalFrame(n,t,_,p),p.x*=e.scale.x,p.y*=e.scale.y,p.z*=e.scale.z,f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,p.vsub(f,u),u.normalize();let x=f.distanceSquared(p);e.tree.rayQuery(this,c,l);for(let S=0,M=l.length;!this.result.shouldStop&&S!==M;S++){let T=l[S];e.getNormal(T,a),e.getVertex(m[T*3],Jn),Jn.vsub(f,h);let R=u.dot(a),D=a.dot(h)/R;if(D<0)continue;u.scale(D,_n),_n.vadd(f,_n),e.getVertex(m[T*3+1],ci),e.getVertex(m[T*3+2],hi);let C=_n.distanceSquared(f);!(i.pointInTriangle(_n,ci,Jn,hi)||i.pointInTriangle(_n,Jn,ci,hi))||C>x||(ct.vectorToWorldFrame(t,a,v),ct.pointToWorldFrame(n,t,_n,d),this.reportIntersection(v,d,r,s,T))}l.length=0}reportIntersection(e,t,n,s,r){let o=this.from,a=this.to,l=o.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(o,a,e,t,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,n,s){s.vsub(t,Vs),n.vsub(t,Ro),e.vsub(t,Eu);let r=Vs.dot(Vs),o=Vs.dot(Ro),a=Vs.dot(Eu),l=Ro.dot(Ro),c=Ro.dot(Eu),h,u;return(h=l*a-o*c)>=0&&(u=r*c-o*a)>=0&&h+u<r*l-o*o}};Qt.CLOSEST=Ou.CLOSEST;Qt.ANY=Ou.ANY;Qt.ALL=Ou.ALL;var Um=new dn,wu=[],Ro=new w,Eu=new w,Ox=new w,Ux=new un,_n=new w,Jn=new w,ci=new w,hi=new w;new w;new Gi;var zm={faceList:[0]},ol=new w,zx=new Qt,kx=[],Vx=new w,Gx=new w,Hx=new w,Wx=new w,qx=new w,km=new w,Xx=new w,jx=new w,Yx=new w,$x=new w,Zx=new w,Jx=new w;new dn;var Kx=[],Qx=new ct,Vs=new w,al=new w;function e1(i,e,t){t.vsub(i,Vs);let n=Vs.dot(e);return e.scale(n,al),al.vadd(i,al),t.distanceTo(al)}var ml=class i extends fl{static checkBounds(e,t,n){let s,r;n===0?(s=e.position.x,r=t.position.x):n===1?(s=e.position.y,r=t.position.y):n===2&&(s=e.position.z,r=t.position.z);let o=e.boundingRadius,a=t.boundingRadius,l=s+o;return r-a<l}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)e[r+1]=e[r];e[r+1]=s}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let s=t.indexOf(n.body);s!==-1&&t.splice(s,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let s=this.axisList,r=s.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=s[a];for(l=a+1;l<r;l++){let h=s[l];if(this.needBroadphaseCollision(c,h)){if(!i.checkBounds(c,h,o))break;this.intersectionTest(c,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let s=0;s!==n;s++){let r=e[s];r.aabbNeedsUpdate&&r.updateAABB()}t===0?i.insertionSortX(e):t===1?i.insertionSortY(e):t===2&&i.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,s=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let d=a[p],v=d.position.x;e+=v,t+=v*v;let m=d.position.y;n+=m,s+=m*m;let g=d.position.z;r+=g,o+=g*g}let h=t-e*e*c,u=s-n*n*c,f=o-r*r*c;h>u?h>f?this.axisIndex=0:this.axisIndex=2:u>f?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let s=this.axisIndex,r="x";s===1&&(r="y"),s===2&&(r="z");let o=this.axisList;t.lowerBound[r],t.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&n.push(l)}return n}},gl=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},vl=class i{constructor(e,t,n){n===void 0&&(n={}),n=gl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};vl.idCounter=0;var _l=class{constructor(){this.spatial=new w,this.rotational=new w}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},No=class i{constructor(e,t,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new _l,this.jacobianElementB=new _l,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let s=t,r=e,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(e,t,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*e-s*t-o*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return e.spatial.dot(r)+t.spatial.dot(o)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,h=s.invMassSolve;return r.scale(c,Vm),a.scale(h,Gm),n.invInertiaWorldSolve.vmult(o,Hm),s.invInertiaWorldSolve.vmult(l,Wm),e.multiplyVectors(Vm,Hm)+t.multiplyVectors(Gm,Wm)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+o;return a.vmult(e.rotational,ll),c+=ll.dot(e.rotational),l.vmult(t.rotational,ll),c+=ll.dot(t.rotational),c}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=t1;s.vlambda.addScaledVector(s.invMassSolve*e,t.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*e,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(t.rotational,o),s.wlambda.addScaledVector(e,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(e,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};No.idCounter=0;var Vm=new w,Gm=new w,Hm=new w,Wm=new w,ll=new w,t1=new w,mr=class extends No{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new w,this.rj=new w,this.ni=new w}computeB(e){let t=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=n1,c=i1,h=s.velocity,u=s.angularVelocity;s.force,s.torque;let f=r.velocity,p=r.angularVelocity;r.force,r.torque;let d=s1,v=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(g),m.rotational.copy(c),d.copy(r.position),d.vadd(a,d),d.vsub(s.position,d),d.vsub(o,d);let _=g.dot(d),y=this.restitution+1,x=y*f.dot(g)-y*h.dot(g)+p.dot(c)-u.dot(l),S=this.computeGiMf();return-_*t-x*n-e*S}getImpactVelocityAlongNormal(){let e=r1,t=o1,n=a1,s=l1,r=c1;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(s,t),e.vsub(t,r),this.ni.dot(r)}},n1=new w,i1=new w,s1=new w,r1=new w,o1=new w,a1=new w,l1=new w,c1=new w,yl=class extends vl{constructor(e,t,n,s,r){t===void 0&&(t=new w),s===void 0&&(s=new w),r===void 0&&(r=1e6),super(e,n),this.pivotA=t.clone(),this.pivotB=s.clone();let o=this.equationX=new mr(e,n),a=this.equationY=new mr(e,n),l=this.equationZ=new mr(e,n);this.equations.push(o,a,l),o.minForce=a.minForce=l.minForce=-r,o.maxForce=a.maxForce=l.maxForce=r,o.ni.set(1,0,0),a.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let e=this.bodyA,t=this.bodyB,n=this.equationX,s=this.equationY,r=this.equationZ;e.quaternion.vmult(this.pivotA,n.ri),t.quaternion.vmult(this.pivotB,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}};var PR=new w,IR=new w;var LR=new w,NR=new w;new w;new w;var DR=new w,FR=new w;var BR=new w,OR=new w,xl=class extends No{constructor(e,t,n){super(e,t,-n,n),this.ri=new w,this.rj=new w,this.t=new w}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=h1,o=u1,a=this.t;n.cross(a,r),s.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*t-e*u}},h1=new w,u1=new w,Gs=class i{constructor(e,t,n){n=gl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Gs.idCounter=0;var Hs=class i{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=i.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};Hs.idCounter=0;var UR=new w,zR=new w,kR=new w,VR=new w,GR=new w,HR=new w,WR=new w,qR=new w,XR=new w,jR=new w,YR=new w;var $R=new w,ZR=new w;new w;new w;new w;var JR=new w,KR=new w,QR=new w;new Qt;new w;var e2=new w,t2=new w,n2=[new w(1,0,0),new w(0,1,0),new w(0,0,1)],i2=new w;var s2=new w,r2=new w,o2=new w;var a2=new w,l2=new w,c2=new w,h2=new w;var u2=new w,d2=new w,p2=new w;var Do=class extends Te{constructor(e){if(super({type:Te.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new w);let n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,s){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=e[l]-r,s[l]=e[l]+r}}};var f2=new w,m2=new w;var g2=new w,v2=new w,_2=new w,y2=new w,x2=new w,S2=new w,M2=new w,Sl=class extends pl{constructor(e,t,n,s){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),s===void 0&&(s=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=s,o=[],a=[],l=[],c=[],h=[],u=Math.cos,f=Math.sin;o.push(new w(-t*f(0),-n*.5,t*u(0))),c.push(0),o.push(new w(-e*f(0),n*.5,e*u(0))),h.push(1);for(let d=0;d<r;d++){let v=2*Math.PI/r*(d+1),m=2*Math.PI/r*(d+.5);d<r-1?(o.push(new w(-t*f(v),-n*.5,t*u(v))),c.push(2*d+2),o.push(new w(-e*f(v),n*.5,e*u(v))),h.push(2*d+3),l.push([2*d,2*d+1,2*d+3,2*d+2])):l.push([2*d,2*d+1,1,0]),(r%2===1||d<r/2)&&a.push(new w(-f(m),0,u(m)))}l.push(c),a.push(new w(0,1,0));let p=[];for(let d=0;d<h.length;d++)p.push(h[h.length-d-1]);l.push(p),super({vertices:o,faces:l,axes:a}),this.type=Te.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=s}};var b2=new w;var w2=new w,E2=new w,T2=new w,A2=new w,C2=new w,R2=new w,P2=new w,I2=new w,L2=new w;var N2=new w,D2=new dn;var F2=new w,B2=new dn,O2=new w,U2=new w,z2=new w,k2=new w,V2=new w,G2=new w,H2=new w,W2=new dn,q2=new w,X2=new ct,j2=new dn,Ru=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},Pu=class extends Ru{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=t.bodies,c=l.length,h=e,u,f,p,d,v,m;if(a!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();let g=p1,_=f1,y=d1;g.length=a,_.length=a,y.length=a;for(let x=0;x!==a;x++){let S=o[x];y[x]=0,_[x]=S.computeB(h),g[x]=1/S.computeC()}if(a!==0){for(let M=0;M!==c;M++){let T=l[M],R=T.vlambda,D=T.wlambda;R.set(0,0,0),D.set(0,0,0)}for(n=0;n!==s;n++){d=0;for(let M=0;M!==a;M++){let T=o[M];u=_[M],f=g[M],m=y[M],v=T.computeGWlambda(),p=f*(u-v-T.eps*m),m+p<T.minForce?p=T.minForce-m:m+p>T.maxForce&&(p=T.maxForce-m),y[M]+=p,d+=p>0?p:-p,T.addToWlambda(p)}if(d*d<r)break}for(let M=0;M!==c;M++){let T=l[M],R=T.velocity,D=T.angularVelocity;T.vlambda.vmul(T.linearFactor,T.vlambda),R.vadd(T.vlambda,R),T.wlambda.vmul(T.angularFactor,T.wlambda),D.vadd(T.wlambda,D)}let x=o.length,S=1/h;for(;x--;)o[x].multiplier=y[x]*S}return n}},d1=[],p1=[],f1=[];var Y2=qe.STATIC;var Iu=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},Lu=class extends Iu{constructor(){super(...arguments),this.type=w}constructObject(){return new w}},_t={sphereSphere:Te.types.SPHERE,spherePlane:Te.types.SPHERE|Te.types.PLANE,boxBox:Te.types.BOX|Te.types.BOX,sphereBox:Te.types.SPHERE|Te.types.BOX,planeBox:Te.types.PLANE|Te.types.BOX,convexConvex:Te.types.CONVEXPOLYHEDRON,sphereConvex:Te.types.SPHERE|Te.types.CONVEXPOLYHEDRON,planeConvex:Te.types.PLANE|Te.types.CONVEXPOLYHEDRON,boxConvex:Te.types.BOX|Te.types.CONVEXPOLYHEDRON,sphereHeightfield:Te.types.SPHERE|Te.types.HEIGHTFIELD,boxHeightfield:Te.types.BOX|Te.types.HEIGHTFIELD,convexHeightfield:Te.types.CONVEXPOLYHEDRON|Te.types.HEIGHTFIELD,sphereParticle:Te.types.PARTICLE|Te.types.SPHERE,planeParticle:Te.types.PLANE|Te.types.PARTICLE,boxParticle:Te.types.BOX|Te.types.PARTICLE,convexParticle:Te.types.PARTICLE|Te.types.CONVEXPOLYHEDRON,cylinderCylinder:Te.types.CYLINDER,sphereCylinder:Te.types.SPHERE|Te.types.CYLINDER,planeCylinder:Te.types.PLANE|Te.types.CYLINDER,boxCylinder:Te.types.BOX|Te.types.CYLINDER,convexCylinder:Te.types.CONVEXPOLYHEDRON|Te.types.CYLINDER,heightfieldCylinder:Te.types.HEIGHTFIELD|Te.types.CYLINDER,particleCylinder:Te.types.PARTICLE|Te.types.CYLINDER,sphereTrimesh:Te.types.SPHERE|Te.types.TRIMESH,planeTrimesh:Te.types.PLANE|Te.types.TRIMESH},Nu=class{get[_t.sphereSphere](){return this.sphereSphere}get[_t.spherePlane](){return this.spherePlane}get[_t.boxBox](){return this.boxBox}get[_t.sphereBox](){return this.sphereBox}get[_t.planeBox](){return this.planeBox}get[_t.convexConvex](){return this.convexConvex}get[_t.sphereConvex](){return this.sphereConvex}get[_t.planeConvex](){return this.planeConvex}get[_t.boxConvex](){return this.boxConvex}get[_t.sphereHeightfield](){return this.sphereHeightfield}get[_t.boxHeightfield](){return this.boxHeightfield}get[_t.convexHeightfield](){return this.convexHeightfield}get[_t.sphereParticle](){return this.sphereParticle}get[_t.planeParticle](){return this.planeParticle}get[_t.boxParticle](){return this.boxParticle}get[_t.convexParticle](){return this.convexParticle}get[_t.cylinderCylinder](){return this.convexConvex}get[_t.sphereCylinder](){return this.sphereConvex}get[_t.planeCylinder](){return this.planeConvex}get[_t.boxCylinder](){return this.boxConvex}get[_t.convexCylinder](){return this.convexConvex}get[_t.heightfieldCylinder](){return this.heightfieldCylinder}get[_t.particleCylinder](){return this.particleCylinder}get[_t.sphereTrimesh](){return this.sphereTrimesh}get[_t.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Lu,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new mr(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,h=s.material||t.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(e,t){let n=e.bi,s=e.bj,r=e.si,o=e.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,u=o.material||s.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let f=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+s.invMass;p>0&&(p=1/p);let d=this.frictionEquationPool,v=d.length?d.pop():new xl(n,s,f*p),m=d.length?d.pop():new xl(n,s,f*p);return v.bi=m.bi=n,v.bj=m.bj=s,v.minForce=m.minForce=-f*p,v.maxForce=m.maxForce=f*p,v.ri.copy(e.ri),v.rj.copy(e.rj),m.ri.copy(e.ri),m.rj.copy(e.rj),e.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=m.enabled=e.enabled,t.push(v,m),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];ks.setZero(),pr.setZero(),fr.setZero();let r=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==r?(ks.vadd(t.ni,ks),pr.vadd(t.ri,pr),fr.vadd(t.rj,fr)):(ks.vsub(t.ni,ks),pr.vadd(t.rj,pr),fr.vadd(t.ri,fr));let o=1/e;pr.scale(o,n.ri),fr.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),ks.normalize(),ks.tangents(n.t,s.t)}getContacts(e,t,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let l=v1,c=_1,h=m1,u=g1;for(let f=0,p=e.length;f!==p;f++){let d=e[f],v=t[f],m=null;d.material&&v.material&&(m=n.getContactMaterial(d.material,v.material)||null);let g=d.type&qe.KINEMATIC&&v.type&qe.STATIC||d.type&qe.STATIC&&v.type&qe.KINEMATIC||d.type&qe.KINEMATIC&&v.type&qe.KINEMATIC;for(let _=0;_<d.shapes.length;_++){d.quaternion.mult(d.shapeOrientations[_],l),d.quaternion.vmult(d.shapeOffsets[_],h),h.vadd(d.position,h);let y=d.shapes[_];for(let x=0;x<v.shapes.length;x++){v.quaternion.mult(v.shapeOrientations[x],c),v.quaternion.vmult(v.shapeOffsets[x],u),u.vadd(v.position,u);let S=v.shapes[x];if(!(y.collisionFilterMask&S.collisionFilterGroup&&S.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(u)>y.boundingSphereRadius+S.boundingSphereRadius)continue;let M=null;y.material&&S.material&&(M=n.getContactMaterial(y.material,S.material)||null),this.currentContactMaterial=M||m||n.defaultContactMaterial;let T=y.type|S.type,R=this[T];if(R){let D=!1;y.type<S.type?D=R.call(this,y,S,h,u,l,c,d,v,y,S,g):D=R.call(this,S,y,u,h,c,l,v,d,y,S,g),D&&g&&(n.shapeOverlapKeeper.set(y.id,S.id),n.bodyOverlapKeeper.set(d.id,v.id))}}}}}sphereSphere(e,t,n,s,r,o,a,l,c,h,u){if(u)return n.distanceSquared(s)<(e.radius+t.radius)**2;let f=this.createContactEquation(a,l,e,t,c,h);s.vsub(n,f.ni),f.ni.normalize(),f.ri.copy(f.ni),f.rj.copy(f.ni),f.ri.scale(e.radius,f.ri),f.rj.scale(-t.radius,f.rj),f.ri.vadd(n,f.ri),f.ri.vsub(a.position,f.ri),f.rj.vadd(s,f.rj),f.rj.vsub(l.position,f.rj),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}spherePlane(e,t,n,s,r,o,a,l,c,h,u){let f=this.createContactEquation(a,l,e,t,c,h);if(f.ni.set(0,0,1),o.vmult(f.ni,f.ni),f.ni.negate(f.ni),f.ni.normalize(),f.ni.scale(e.radius,f.ri),n.vsub(s,cl),f.ni.scale(f.ni.dot(cl),qm),cl.vsub(qm,f.rj),-cl.dot(f.ni)<=e.radius){if(u)return!0;let p=f.ri,d=f.rj;p.vadd(n,p),p.vsub(a.position,p),d.vadd(s,d),d.vsub(l.position,d),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}}boxBox(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,s,r,o,a,l,e,t,u)}sphereBox(e,t,n,s,r,o,a,l,c,h,u){let f=this.v3pool,p=W1;n.vsub(s,hl),t.getSideNormals(p,o);let d=e.radius,v=!1,m=X1,g=j1,_=Y1,y=null,x=0,S=0,M=0,T=null;for(let O=0,U=p.length;O!==U&&v===!1;O++){let q=V1;q.copy(p[O]);let K=q.length();q.normalize();let Z=hl.dot(q);if(Z<K+d&&Z>0){let de=G1,H=H1;de.copy(p[(O+1)%3]),H.copy(p[(O+2)%3]);let he=de.length(),pe=H.length();de.normalize(),H.normalize();let ae=hl.dot(de),fe=hl.dot(H);if(ae<he&&ae>-he&&fe<pe&&fe>-pe){let le=Math.abs(Z-K-d);if((T===null||le<T)&&(T=le,S=ae,M=fe,y=K,m.copy(q),g.copy(de),_.copy(H),x++,u))return!0}}}if(x){v=!0;let O=this.createContactEquation(a,l,e,t,c,h);m.scale(-d,O.ri),O.ni.copy(m),O.ni.negate(O.ni),m.scale(y,m),g.scale(S,g),m.vadd(g,m),_.scale(M,_),m.vadd(_,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(s,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let R=f.get(),D=q1;for(let O=0;O!==2&&!v;O++)for(let U=0;U!==2&&!v;U++)for(let q=0;q!==2&&!v;q++)if(R.set(0,0,0),O?R.vadd(p[0],R):R.vsub(p[0],R),U?R.vadd(p[1],R):R.vsub(p[1],R),q?R.vadd(p[2],R):R.vsub(p[2],R),s.vadd(R,D),D.vsub(n,D),D.lengthSquared()<d*d){if(u)return!0;v=!0;let K=this.createContactEquation(a,l,e,t,c,h);K.ri.copy(D),K.ri.normalize(),K.ni.copy(K.ri),K.ri.scale(d,K.ri),K.rj.copy(R),K.ri.vadd(n,K.ri),K.ri.vsub(a.position,K.ri),K.rj.vadd(s,K.rj),K.rj.vsub(l.position,K.rj),this.result.push(K),this.createFrictionEquationsFromContact(K,this.frictionResult)}f.release(R),R=null;let C=f.get(),G=f.get(),B=f.get(),N=f.get(),z=f.get(),k=p.length;for(let O=0;O!==k&&!v;O++)for(let U=0;U!==k&&!v;U++)if(O%3!==U%3){p[U].cross(p[O],C),C.normalize(),p[O].vadd(p[U],G),B.copy(n),B.vsub(G,B),B.vsub(s,B);let q=B.dot(C);C.scale(q,N);let K=0;for(;K===O%3||K===U%3;)K++;z.copy(n),z.vsub(N,z),z.vsub(G,z),z.vsub(s,z);let Z=Math.abs(q),de=z.length();if(Z<p[K].length()&&de<d){if(u)return!0;v=!0;let H=this.createContactEquation(a,l,e,t,c,h);G.vadd(N,H.rj),H.rj.copy(H.rj),z.negate(H.ni),H.ni.normalize(),H.ri.copy(H.rj),H.ri.vadd(s,H.ri),H.ri.vsub(n,H.ri),H.ri.normalize(),H.ri.scale(d,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),H.rj.vadd(s,H.rj),H.rj.vsub(l.position,H.rj),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}}f.release(C,G,B,N,z)}planeBox(e,t,n,s,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,s,r,o,a,l,e,t,u)}convexConvex(e,t,n,s,r,o,a,l,c,h,u,f,p){let d=cS;if(!(n.distanceTo(s)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,r,s,o,d,f,p)){let v=[],m=hS;e.clipAgainstHull(n,r,t,s,o,d,-100,100,v);let g=0;for(let _=0;_!==v.length;_++){if(u)return!0;let y=this.createContactEquation(a,l,e,t,c,h),x=y.ri,S=y.rj;d.negate(y.ni),v[_].normal.negate(m),m.scale(v[_].depth,m),v[_].point.vadd(m,x),S.copy(v[_].point),x.vsub(n,x),S.vsub(s,S),x.vadd(n,x),x.vsub(a.position,x),S.vadd(s,S),S.vsub(l.position,S),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(e,t,n,s,r,o,a,l,c,h,u){let f=this.v3pool;n.vsub(s,$1);let p=t.faceNormals,d=t.faces,v=t.vertices,m=e.radius,g=!1;for(let _=0;_!==v.length;_++){let y=v[_],x=Q1;o.vmult(y,x),s.vadd(x,x);let S=K1;if(x.vsub(n,S),S.lengthSquared()<m*m){if(u)return!0;g=!0;let M=this.createContactEquation(a,l,e,t,c,h);M.ri.copy(S),M.ri.normalize(),M.ni.copy(M.ri),M.ri.scale(m,M.ri),x.vsub(s,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(s,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult);return}}for(let _=0,y=d.length;_!==y&&g===!1;_++){let x=p[_],S=d[_],M=eS;o.vmult(x,M);let T=tS;o.vmult(v[S[0]],T),T.vadd(s,T);let R=nS;M.scale(-m,R),n.vadd(R,R);let D=iS;R.vsub(T,D);let C=D.dot(M),G=sS;if(n.vsub(T,G),C<0&&G.dot(M)>0){let B=[];for(let N=0,z=S.length;N!==z;N++){let k=f.get();o.vmult(v[S[N]],k),s.vadd(k,k),B.push(k)}if(k1(B,M,n)){if(u)return!0;g=!0;let N=this.createContactEquation(a,l,e,t,c,h);M.scale(-m,N.ri),M.negate(N.ni);let z=f.get();M.scale(-C,z);let k=f.get();M.scale(-m,k),n.vsub(s,N.rj),N.rj.vadd(k,N.rj),N.rj.vadd(z,N.rj),N.rj.vadd(s,N.rj),N.rj.vsub(l.position,N.rj),N.ri.vadd(n,N.ri),N.ri.vsub(a.position,N.ri),f.release(z),f.release(k),this.result.push(N),this.createFrictionEquationsFromContact(N,this.frictionResult);for(let O=0,U=B.length;O!==U;O++)f.release(B[O]);return}else for(let N=0;N!==S.length;N++){let z=f.get(),k=f.get();o.vmult(v[S[(N+1)%S.length]],z),o.vmult(v[S[(N+2)%S.length]],k),s.vadd(z,z),s.vadd(k,k);let O=Z1;k.vsub(z,O);let U=J1;O.unit(U);let q=f.get(),K=f.get();n.vsub(z,K);let Z=K.dot(U);U.scale(Z,q),q.vadd(z,q);let de=f.get();if(q.vsub(n,de),Z>0&&Z*Z<O.lengthSquared()&&de.lengthSquared()<m*m){if(u)return!0;let H=this.createContactEquation(a,l,e,t,c,h);q.vsub(s,H.rj),q.vsub(n,H.ni),H.ni.normalize(),H.ni.scale(m,H.ri),H.rj.vadd(s,H.rj),H.rj.vsub(l.position,H.rj),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult);for(let he=0,pe=B.length;he!==pe;he++)f.release(B[he]);f.release(z),f.release(k),f.release(q),f.release(de),f.release(K);return}f.release(z),f.release(k),f.release(q),f.release(de),f.release(K)}for(let N=0,z=B.length;N!==z;N++)f.release(B[N])}}}planeConvex(e,t,n,s,r,o,a,l,c,h,u){let f=rS,p=oS;p.set(0,0,1),r.vmult(p,p);let d=0,v=aS;for(let m=0;m!==t.vertices.length;m++)if(f.copy(t.vertices[m]),o.vmult(f,f),s.vadd(f,f),f.vsub(n,v),p.dot(v)<=0){if(u)return!0;let _=this.createContactEquation(a,l,e,t,c,h),y=lS;p.scale(p.dot(v),y),f.vsub(y,y),y.vsub(n,_.ri),_.ni.copy(p),f.vsub(s,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(s,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),d++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&d&&this.createFrictionFromAverage(d)}boxConvex(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}sphereHeightfield(e,t,n,s,r,o,a,l,c,h,u){let f=t.data,p=e.radius,d=t.elementSize,v=MS,m=SS;ct.pointToLocalFrame(s,o,n,m);let g=Math.floor((m.x-p)/d)-1,_=Math.ceil((m.x+p)/d)+1,y=Math.floor((m.y-p)/d)-1,x=Math.ceil((m.y+p)/d)+1;if(_<0||x<0||g>f.length||y>f[0].length)return;g<0&&(g=0),_<0&&(_=0),y<0&&(y=0),x<0&&(x=0),g>=f.length&&(g=f.length-1),_>=f.length&&(_=f.length-1),x>=f[0].length&&(x=f[0].length-1),y>=f[0].length&&(y=f[0].length-1);let S=[];t.getRectMinMax(g,y,_,x,S);let M=S[0],T=S[1];if(m.z-p>T||m.z+p<M)return;let R=this.result;for(let D=g;D<_;D++)for(let C=y;C<x;C++){let G=R.length,B=!1;if(t.getConvexTrianglePillar(D,C,!1),ct.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B||(t.getConvexTrianglePillar(D,C,!0),ct.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B))return!0;if(R.length-G>2)return}}boxHeightfield(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}convexHeightfield(e,t,n,s,r,o,a,l,c,h,u){let f=t.data,p=t.elementSize,d=e.boundingSphereRadius,v=yS,m=xS,g=_S;ct.pointToLocalFrame(s,o,n,g);let _=Math.floor((g.x-d)/p)-1,y=Math.ceil((g.x+d)/p)+1,x=Math.floor((g.y-d)/p)-1,S=Math.ceil((g.y+d)/p)+1;if(y<0||S<0||_>f.length||x>f[0].length)return;_<0&&(_=0),y<0&&(y=0),x<0&&(x=0),S<0&&(S=0),_>=f.length&&(_=f.length-1),y>=f.length&&(y=f.length-1),S>=f[0].length&&(S=f[0].length-1),x>=f[0].length&&(x=f[0].length-1);let M=[];t.getRectMinMax(_,x,y,S,M);let T=M[0],R=M[1];if(!(g.z-d>R||g.z+d<T))for(let D=_;D<y;D++)for(let C=x;C<S;C++){let G=!1;if(t.getConvexTrianglePillar(D,C,!1),ct.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(G=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,m,null)),u&&G||(t.getConvexTrianglePillar(D,C,!0),ct.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(G=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,m,null)),u&&G))return!0}}sphereParticle(e,t,n,s,r,o,a,l,c,h,u){let f=fS;if(f.set(0,0,1),s.vsub(n,f),f.lengthSquared()<=e.radius*e.radius){if(u)return!0;let d=this.createContactEquation(l,a,t,e,c,h);f.normalize(),d.rj.copy(f),d.rj.scale(e.radius,d.rj),d.ni.copy(f),d.ni.negate(d.ni),d.ri.set(0,0,0),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}planeParticle(e,t,n,s,r,o,a,l,c,h,u){let f=uS;f.set(0,0,1),a.quaternion.vmult(f,f);let p=dS;if(s.vsub(a.position,p),f.dot(p)<=0){if(u)return!0;let v=this.createContactEquation(l,a,t,e,c,h);v.ni.copy(f),v.ni.negate(v.ni),v.ri.set(0,0,0);let m=pS;f.scale(f.dot(s),m),s.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}convexParticle(e,t,n,s,r,o,a,l,c,h,u){let f=-1,p=gS,d=vS,v=null,m=mS;if(m.copy(s),m.vsub(n,m),r.conjugate(Xm),Xm.vmult(m,m),e.pointIsInside(m)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,r),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(r);for(let g=0,_=e.faces.length;g!==_;g++){let y=[e.worldVertices[e.faces[g][0]]],x=e.worldFaceNormals[g];s.vsub(y[0],jm);let S=-x.dot(jm);if(v===null||Math.abs(S)<Math.abs(v)){if(u)return!0;v=S,f=g,p.copy(x)}}if(f!==-1){let g=this.createContactEquation(l,a,t,e,c,h);p.scale(v,d),d.vadd(s,d),d.vsub(n,d),g.rj.copy(d),p.negate(g.ni),g.ri.set(0,0,0);let _=g.ri,y=g.rj;_.vadd(s,_),_.vsub(l.position,_),y.vadd(n,y),y.vsub(a.position,y),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,s,r,o,a,l,c,h,u){return this.convexHeightfield(t,e,s,n,o,r,l,a,c,h,u)}particleCylinder(e,t,n,s,r,o,a,l,c,h,u){return this.convexParticle(t,e,s,n,o,r,l,a,c,h,u)}sphereTrimesh(e,t,n,s,r,o,a,l,c,h,u){let f=T1,p=A1,d=C1,v=R1,m=P1,g=I1,_=F1,y=E1,x=b1,S=B1;ct.pointToLocalFrame(s,o,n,m);let M=e.radius;_.lowerBound.set(m.x-M,m.y-M,m.z-M),_.upperBound.set(m.x+M,m.y+M,m.z+M),t.getTrianglesInAABB(_,S);let T=w1,R=e.radius*e.radius;for(let N=0;N<S.length;N++)for(let z=0;z<3;z++)if(t.getVertex(t.indices[S[N]*3+z],T),T.vsub(m,x),x.lengthSquared()<=R){if(y.copy(T),ct.pointToWorldFrame(s,o,y,T),T.vsub(n,x),u)return!0;let k=this.createContactEquation(a,l,e,t,c,h);k.ni.copy(x),k.ni.normalize(),k.ri.copy(k.ni),k.ri.scale(e.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.copy(T),k.rj.vsub(l.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}for(let N=0;N<S.length;N++)for(let z=0;z<3;z++){t.getVertex(t.indices[S[N]*3+z],f),t.getVertex(t.indices[S[N]*3+(z+1)%3],p),p.vsub(f,d),m.vsub(p,g);let k=g.dot(d);m.vsub(f,g);let O=g.dot(d);if(O>0&&k<0&&(m.vsub(f,g),v.copy(d),v.normalize(),O=g.dot(v),v.scale(O,g),g.vadd(f,g),g.distanceTo(m)<e.radius)){if(u)return!0;let q=this.createContactEquation(a,l,e,t,c,h);g.vsub(m,q.ni),q.ni.normalize(),q.ni.scale(e.radius,q.ri),q.ri.vadd(n,q.ri),q.ri.vsub(a.position,q.ri),ct.pointToWorldFrame(s,o,g,g),g.vsub(l.position,q.rj),ct.vectorToWorldFrame(o,q.ni,q.ni),ct.vectorToWorldFrame(o,q.ri,q.ri),this.result.push(q),this.createFrictionEquationsFromContact(q,this.frictionResult)}}let D=L1,C=N1,G=D1,B=M1;for(let N=0,z=S.length;N!==z;N++){t.getTriangleVertices(S[N],D,C,G),t.getNormal(S[N],B),m.vsub(D,g);let k=g.dot(B);if(B.scale(k,g),m.vsub(g,g),k=g.distanceTo(m),Qt.pointInTriangle(g,D,C,G)&&k<e.radius){if(u)return!0;let O=this.createContactEquation(a,l,e,t,c,h);g.vsub(m,O.ni),O.ni.normalize(),O.ni.scale(e.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),ct.pointToWorldFrame(s,o,g,g),g.vsub(l.position,O.rj),ct.vectorToWorldFrame(o,O.ni,O.ni),ct.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}S.length=0}planeTrimesh(e,t,n,s,r,o,a,l,c,h,u){let f=new w,p=y1;p.set(0,0,1),r.vmult(p,p);for(let d=0;d<t.vertices.length/3;d++){t.getVertex(d,f);let v=new w;v.copy(f),ct.pointToWorldFrame(s,o,v,f);let m=x1;if(f.vsub(n,m),p.dot(m)<=0){if(u)return!0;let _=this.createContactEquation(a,l,e,t,c,h);_.ni.copy(p);let y=S1;p.scale(m.dot(p),y),f.vsub(y,y),_.ri.copy(y),_.ri.vsub(a.position,_.ri),_.rj.copy(f),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},ks=new w,pr=new w,fr=new w,m1=new w,g1=new w,v1=new un,_1=new un,y1=new w,x1=new w,S1=new w,M1=new w,b1=new w;new w;var w1=new w,E1=new w,T1=new w,A1=new w,C1=new w,R1=new w,P1=new w,I1=new w,L1=new w,N1=new w,D1=new w,F1=new dn,B1=[],cl=new w,qm=new w,O1=new w,U1=new w,z1=new w;function k1(i,e,t){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=O1;i[(r+1)%s].vsub(o,a);let l=U1;a.cross(e,l);let c=z1;t.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var hl=new w,V1=new w,G1=new w,H1=new w,W1=[new w,new w,new w,new w,new w,new w],q1=new w,X1=new w,j1=new w,Y1=new w,$1=new w,Z1=new w,J1=new w,K1=new w,Q1=new w,eS=new w,tS=new w,nS=new w,iS=new w,sS=new w;new w;new w;var rS=new w,oS=new w,aS=new w,lS=new w,cS=new w,hS=new w,uS=new w,dS=new w,pS=new w,fS=new w,Xm=new un,mS=new w;new w;var gS=new w,jm=new w,vS=new w,_S=new w,yS=new w,xS=[0],SS=new w,MS=new w,Ml=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>s[a];)a++;c=h===s[a],c||Ym(e,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=s[l];for(;h>n[a];)a++;c=n[a]===h,c||Ym(t,h)}}};function Ym(i,e){i.push((e&4294901760)>>16,e&65535)}var Tu=(i,e)=>i<e?`${i}-${e}`:`${e}-${i}`,Du=class{constructor(){this.data={keys:[]}}get(e,t){let n=Tu(e,t);return this.data[n]}set(e,t,n){let s=Tu(e,t);this.get(e,t)||this.data.keys.push(s),this.data[s]=n}delete(e,t){let n=Tu(e,t),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},bl=class extends dl{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new w,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new w,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new Cu,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new Pu,this.constraints=[],this.narrowphase=new Nu(this),this.collisionMatrix=new ul,this.collisionMatrixPrevious=new ul,this.bodyOverlapKeeper=new Ml,this.shapeOverlapKeeper=new Ml,this.contactmaterials=[],this.contactMaterialTable=new Du,this.defaultMaterial=new Hs("default"),this.defaultContactMaterial=new Gs(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof Gi?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,s){return n===void 0&&(n={}),n.mode=Qt.ALL,n.from=e,n.to=t,n.callback=s,Au.intersectWorld(this,n)}raycastAny(e,t,n,s){return n===void 0&&(n={}),n.mode=Qt.ANY,n.from=e,n.to=t,n.result=s,Au.intersectWorld(this,n)}raycastClosest(e,t,n,s){return n===void 0&&(n={}),n.mode=Qt.CLOSEST,n.from=e,n.to=t,n.result=s,Au.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof qe&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,s=n.indexOf(e);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let s=t[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===e)return o}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=kt.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let s=n-this.lastCallTime;this.step(e,s,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let s=kt.now(),r=0;for(;this.accumulator>=e&&r<n&&(this.internalStep(e),this.accumulator-=e,r++,!(kt.now()-s>e*1e3)););this.accumulator=this.accumulator%e;let o=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=AS,s=CS,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=qe.DYNAMIC,f=-1/0,p=this.constraints,d=TS;l.length();let v=l.x,m=l.y,g=l.z,_=0;for(c&&(f=kt.now()),_=0;_!==r;_++){let N=o[_];if(N.type===u){let z=N.force,k=N.mass;z.x+=k*v,z.y+=k*m,z.z+=k*g}}for(let N=0,z=this.subsystems.length;N!==z;N++)this.subsystems[N].update();c&&(f=kt.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(h.broadphase=kt.now()-f);let y=p.length;for(_=0;_!==y;_++){let N=p[_];if(!N.collideConnected)for(let z=n.length-1;z>=0;z-=1)(N.bodyA===n[z]&&N.bodyB===s[z]||N.bodyB===n[z]&&N.bodyA===s[z])&&(n.splice(z,1),s.splice(z,1))}this.collisionMatrixTick(),c&&(f=kt.now());let x=ES,S=t.length;for(_=0;_!==S;_++)x.push(t[_]);t.length=0;let M=this.frictionEquations.length;for(_=0;_!==M;_++)d.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,t,x,this.frictionEquations,d),c&&(h.narrowphase=kt.now()-f),c&&(f=kt.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);let T=t.length;for(let N=0;N!==T;N++){let z=t[N],k=z.bi,O=z.bj,U=z.si,q=z.sj,K;if(k.material&&O.material?K=this.getContactMaterial(k.material,O.material)||this.defaultContactMaterial:K=this.defaultContactMaterial,K.friction,k.material&&O.material&&(k.material.friction>=0&&O.material.friction>=0&&k.material.friction*O.material.friction,k.material.restitution>=0&&O.material.restitution>=0&&(z.restitution=k.material.restitution*O.material.restitution)),a.addEquation(z),k.allowSleep&&k.type===qe.DYNAMIC&&k.sleepState===qe.SLEEPING&&O.sleepState===qe.AWAKE&&O.type!==qe.STATIC){let Z=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),de=O.sleepSpeedLimit**2;Z>=de*2&&(k.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===qe.DYNAMIC&&O.sleepState===qe.SLEEPING&&k.sleepState===qe.AWAKE&&k.type!==qe.STATIC){let Z=k.velocity.lengthSquared()+k.angularVelocity.lengthSquared(),de=k.sleepSpeedLimit**2;Z>=de*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(k,O,!0),this.collisionMatrixPrevious.get(k,O)||(Po.body=O,Po.contact=z,k.dispatchEvent(Po),Po.body=k,O.dispatchEvent(Po)),this.bodyOverlapKeeper.set(k.id,O.id),this.shapeOverlapKeeper.set(U.id,q.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=kt.now()-f,f=kt.now()),_=0;_!==r;_++){let N=o[_];N.wakeUpAfterNarrowphase&&(N.wakeUp(),N.wakeUpAfterNarrowphase=!1)}for(y=p.length,_=0;_!==y;_++){let N=p[_];N.update();for(let z=0,k=N.equations.length;z!==k;z++){let O=N.equations[z];a.addEquation(O)}}a.solve(e,this),c&&(h.solve=kt.now()-f),a.removeAllEquations();let R=Math.pow;for(_=0;_!==r;_++){let N=o[_];if(N.type&u){let z=R(1-N.linearDamping,e),k=N.velocity;k.scale(z,k);let O=N.angularVelocity;if(O){let U=R(1-N.angularDamping,e);O.scale(U,O)}}}this.dispatchEvent(wS),c&&(f=kt.now());let C=this.stepnumber%(this.quatNormalizeSkip+1)===0,G=this.quatNormalizeFast;for(_=0;_!==r;_++)o[_].integrate(e,C,G);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=kt.now()-f),this.stepnumber+=1,this.dispatchEvent(bS);let B=!0;if(this.allowSleep)for(B=!1,_=0;_!==r;_++){let N=o[_];N.sleepTick(this.time),N.sleepState!==qe.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(Ui,zi),e){for(let r=0,o=Ui.length;r<o;r+=2)Io.bodyA=this.getBodyById(Ui[r]),Io.bodyB=this.getBodyById(Ui[r+1]),this.dispatchEvent(Io);Io.bodyA=Io.bodyB=null}if(t){for(let r=0,o=zi.length;r<o;r+=2)Lo.bodyA=this.getBodyById(zi[r]),Lo.bodyB=this.getBodyById(zi[r+1]),this.dispatchEvent(Lo);Lo.bodyA=Lo.bodyB=null}Ui.length=zi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(Ui,zi),n){for(let r=0,o=Ui.length;r<o;r+=2){let a=this.getShapeById(Ui[r]),l=this.getShapeById(Ui[r+1]);ki.shapeA=a,ki.shapeB=l,a&&(ki.bodyA=a.body),l&&(ki.bodyB=l.body),this.dispatchEvent(ki)}ki.bodyA=ki.bodyB=ki.shapeA=ki.shapeB=null}if(s){for(let r=0,o=zi.length;r<o;r+=2){let a=this.getShapeById(zi[r]),l=this.getShapeById(zi[r+1]);Vi.shapeA=a,Vi.shapeB=l,a&&(Vi.bodyA=a.body),l&&(Vi.bodyB=l.body),this.dispatchEvent(Vi)}Vi.bodyA=Vi.bodyB=Vi.shapeA=Vi.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let s=e[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new dn;var Au=new Qt,kt=globalThis.performance||{};if(!kt.now){let i=Date.now();kt.timing&&kt.timing.navigationStart&&(i=kt.timing.navigationStart),kt.now=()=>Date.now()-i}new w;var bS={type:"postStep"},wS={type:"preStep"},Po={type:qe.COLLIDE_EVENT_NAME,body:null,contact:null},ES=[],TS=[],AS=[],CS=[],Ui=[],zi=[],Io={type:"beginContact",bodyA:null,bodyB:null},Lo={type:"endContact",bodyA:null,bodyB:null},ki={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Vi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Wi=Be.CASE,Rt=new bl({gravity:new w(0,Be.PHYS.gravity,0)});Rt.broadphase=new ml(Rt);Rt.allowSleep=!0;var PS=.001,Uu=new WeakMap;function IS(i){if(!Uu.has(i)){let e=null;if(i.halfExtents)e=[i.halfExtents.x,i.halfExtents.y,i.halfExtents.z];else if(i.vertices){let t=0,n=0,s=0;for(let r of i.vertices)t=Math.max(t,Math.abs(r.x)),n=Math.max(n,Math.abs(r.y)),s=Math.max(s,Math.abs(r.z));e=[t,n,s]}else i.radius!=null&&(e=[i.radius,i.radius,i.radius]);Uu.set(i,e)}return Uu.get(i)}function ng(i,e){if(i.shapes.length!==1)return!1;let t=IS(i.shapes[0]);if(!t)return!1;let n=e.position.x-i.position.x,s=e.position.y-i.position.y,r=e.position.z-i.position.z,o=i.quaternion,a=-o.x,l=-o.y,c=-o.z,h=2*(l*r-c*s),u=2*(c*n-a*r),f=2*(a*s-l*n),p=Math.max(0,Math.abs(n+o.w*h+(l*f-c*u))-t[0]),d=Math.max(0,Math.abs(s+o.w*u+(c*h-a*f))-t[1]),v=Math.max(0,Math.abs(r+o.w*f+(a*u-l*h))-t[2]),m=e.boundingRadius+PS;return p*p+d*d+v*v>m*m}var LS=Rt.broadphase.needBroadphaseCollision;Rt.broadphase.needBroadphaseCollision=function(i,e){return LS.call(this,i,e)&&!ng(i,e)&&!ng(e,i)};Rt.solver.iterations=Be.PHYS.solverIterations;Rt.defaultContactMaterial.friction=Be.PHYS.friction;Rt.defaultContactMaterial.restitution=Be.PHYS.restitution;var El=new Hs("item"),og=new Hs("case");Rt.addContactMaterial(new Gs(El,El,{friction:.5,restitution:.02}));Rt.addContactMaterial(new Gs(El,og,{friction:.6,restitution:0}));if(qe.SLEEPING!==2)throw new Error("cannon-es Body.SLEEPING \u4E0D\u662F 2\uFF1Arender.js \u7684 BODY_SLEEPING \u8981\u8DDF\u7740\u6539");function Fo(i,e,t,n,s,r){let o=new qe({mass:0,material:og,shape:new gr(new w(i,e,t))});return o.position.set(n,s,r),Rt.addBody(o),o.updateAABB(),o}function NS(){let{w:i,d:e,wall:t}=Wi,n=.08;Fo(i/2+t,n,e/2+t,0,-n,0);let s=3;Fo(t/2,s/2,e/2+t,-(i/2+t/2),s/2-.01,0),Fo(t/2,s/2,e/2+t,i/2+t/2,s/2-.01,0),Fo(i/2+t,s/2,t/2,0,s/2-.01,-(e/2+t/2)),Fo(i/2+t,s/2,t/2,0,s/2-.01,e/2+t/2)}NS();function ag(i,e=!1){let t=ht[i],n=e?2:1,s,r,o;if(t.shape==="box"){let[l,c,h]=t.size;s=new gr(new w(l/2*n,c/2,h/2*n)),r={x:l/2*n,y:c/2,z:h/2*n},o=l*c*h*n*n}else if(t.shape==="sphere"){let l=t.size[0];s=new Do(l),r={x:l,y:l,z:l},o=4/3*Math.PI*l**3}else{let[l,c]=t.size;s=new Sl(l*n,l*n,c,10),r={x:l*n,y:c/2,z:l*n},o=Math.PI*l*l*c*n*n}return{body:new qe({mass:o,material:El,shape:s,linearDamping:Be.ITEM.linearDamping,angularDamping:Be.ITEM.angularDamping,allowSleep:!0,sleepSpeedLimit:Be.ITEM.sleepSpeedLimit,sleepTimeLimit:Be.ITEM.sleepTimeLimit}),half:r}}var Vu=0;function lg(){Rt.broadphase.dirty=!0,Rt.step(Be.PHYS.step)}function cg(){lg(),Vu++}function Oo(){lg()}function hg(){return Vu}function ug(){Vu=0}function dg(){Rt.time=0,Rt.stepnumber=0}function Al(i){Rt.addBody(i)}function qi(i){Rt.removeBody(i)}function pg(){return Rt.bodies.length}function Cl(i){return i.sleepState===qe.SLEEPING}var DS=new Qt,zu=new dn,ku=[],vr=.01;function Gu(i,e,t,n){let s=DS;s.mode=t.mode,s.result=n||t.result||new Gi,s.skipBackfaces=!!t.skipBackfaces,s.collisionFilterMask=-1,s.collisionFilterGroup=-1,s.checkCollisionResponse=!0,s.from.copy(i),s.to.copy(e),s.callback=t.callback||(()=>{}),s.hasHit=!1,s.result.reset(),s.updateDirection(),s.getAABB(zu);let r=zu.lowerBound,o=zu.upperBound;ku.length=0;for(let a of Rt.bodies){a.aabbNeedsUpdate&&a.updateAABB();let l=a.aabb;l.lowerBound.x<=o.x+vr&&l.upperBound.x>=r.x-vr&&l.lowerBound.y<=o.y+vr&&l.upperBound.y>=r.y-vr&&l.lowerBound.z<=o.z+vr&&l.upperBound.z>=r.z-vr&&ku.push(a)}return s.intersectBodies(ku),s.hasHit}var Hi=new w,Tl=new w,ui=new Gi,fg=4,Bo=[[0,0],[-.35,0],[.35,0],[0,-.35],[0,.35]];function Hu(i){let e=Bo.map(()=>null);if(i.state!=="inCase")return e;let t=i.body;t.updateAABB();let n=t.aabb.lowerBound,s=t.aabb.upperBound,r=(n.x+s.x)/2,o=(n.z+s.z)/2,a=(s.x-n.x)/2,l=(s.z-n.z)/2;return Bo.forEach(([c,h],u)=>{Hi.set(r+c*a,fg,o+h*l),Tl.set(Hi.x,t.position.y,Hi.z),Gu(Hi,Tl,{mode:Qt.CLOSEST,skipBackfaces:!1},ui),e[u]=ui.hasHit&&ui.body!==t?{item:ui.body.userData,y:ui.hitPointWorld.y}:null}),e}var ig=.9,FS=[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0],[0,-1],[0,1]],mg=[[0,0]];for(let i=0;i<8;i++)mg.push([Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);var BS=new w;function Wu(i){let e=i.body,t=ht[i.type].shape==="box"?FS:mg,n=t.map(()=>null);return i.state!=="inCase"||(e.updateAABB(),t.forEach(([s,r],o)=>{e.pointToWorldFrame(BS.set(s*i.half.x*ig,0,r*i.half.z*ig),Hi),Hi.y=fg,Tl.set(Hi.x,e.position.y,Hi.z),Gu(Hi,Tl,{mode:Qt.CLOSEST,skipBackfaces:!1},ui),n[o]=ui.hasHit&&ui.body!==e?{item:ui.body.userData,y:ui.hitPointWorld.y}:null})),n}var sg=new w,rg=new w,wl=.02;function OS(i){let e=[];for(let t of i.shapes)if(t.halfExtents){let n=t.halfExtents;for(let s of[-1,1])for(let r of[-1,1])for(let o of[-1,1])e.push([s*n.x,r*n.y,o*n.z])}else if(t.radius)e.push([0,-t.radius,0]);else if(t.height)for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]])e.push([n*t.radiusBottom,-t.height/2,s*t.radiusBottom]);return e.map(([t,n,s])=>i.pointToWorldFrame(new w(t,n,s))).map(t=>[t.x,t.y,t.z]).sort((t,n)=>t[1]-n[1]).slice(0,4)}function gg(i){i.updateAABB();let e=i.aabb.lowerBound,t=i.aabb.upperBound,n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=(t.x-e.x)/2,o=(t.z-e.z)/2,a=1/0,l=Bo.map(([h,u])=>[n+h*r,e.y-.001,s+u*o]);for(let h of OS(i))l.push([h[0],h[1]-.001,h[2]]);for(let[h,u,f]of l){let p=Rt.bodies.some(v=>{if(v===i||v.collisionFilterGroup===0)return!1;v.aabbNeedsUpdate&&v.updateAABB();let m=v.aabb;return m.lowerBound.x<=h&&m.upperBound.x>=h&&m.lowerBound.y<=u&&m.upperBound.y>=u&&m.lowerBound.z<=f&&m.upperBound.z>=f}),d;if(p)d=0;else{let v=-1/0;sg.set(h,u,f),rg.set(h,-.5,f),Gu(sg,rg,{mode:Qt.ALL,skipBackfaces:!1,callback:m=>{m.body!==i&&m.hitPointWorld.y>v&&(v=m.hitPointWorld.y)}}),d=v===-1/0?0:e.y-v}d<a&&(a=d)}let c=e.x<=-Wi.w/2+wl||t.x>=Wi.w/2-wl||e.z<=-Wi.d/2+wl||t.z>=Wi.d/2-wl;return{gap:+a.toFixed(3),wall:c}}var di=new qe({mass:0,type:qe.STATIC,shape:new Do(.05),collisionFilterGroup:0,collisionFilterMask:0});Rt.addBody(di);var Ut={active:!1,item:null,constraint:null,planeY:0};function vg(i,e){let t=i.body;t.wakeUp(),t.allowSleep=!1;let n=t.pointToLocalFrame(new w(e.x,e.y,e.z));return di.position.set(e.x,e.y,e.z),Ut.constraint=new yl(t,n,di,new w(0,0,0),t.mass*Be.DRAG_FORCE),Rt.addConstraint(Ut.constraint),Ut.planeY=Yt(e.y+Be.DRAG_LIFT,.45,Be.DRAG_MAX_Y),Ut.active=!0,Ut.item=i,Ut.planeY}function qu(i,e){if(!Ut.active)return null;let t=Ut.item,n=Math.min(t.half.x,t.half.z)*.6;return di.position.set(Yt(i,-Wi.w/2+n,Wi.w/2-n),Ut.planeY,Yt(e,-Wi.d/2+n,Wi.d/2-n)),[di.position.x,di.position.y,di.position.z].map(s=>+s.toFixed(3))}function Uo(){if(!Ut.active)return!1;Rt.removeConstraint(Ut.constraint);let i=Ut.item.body;return i.allowSleep=!0,i.velocity.scale(.3,i.velocity),Ut.active=!1,Ut.item=null,Ut.constraint=null,!0}function Xu(){return Ut.active}function _r(){return Ut.item}function _g(){return Ut.active?{itemId:Ut.item.id,planeY:+Ut.planeY.toFixed(3),target:[di.position.x,di.position.y,di.position.z].map(i=>+i.toFixed(3))}:null}var t0=0,wd=1,n0=2;var wa=1,i0=2,Jr=3,Kr=0,on=1,Si=2,Zs=0,Ea=1,Ed=2,Td=3,Ad=4,s0=5;var Qr=100,r0=101,o0=102,a0=103,l0=104,c0=200,h0=201,u0=202,d0=203,p0=204,f0=205,m0=206,g0=207,v0=208,_0=209,y0=210,x0=211,S0=212,M0=213,b0=214,Cd=0,Rd=1,Pd=2,Hc=3,Id=4,Ld=5,Nd=6,Dd=7,w0=0,E0=1,T0=2,Mi=0,Fd=1,Bd=2,Od=3,Ud=4,zd=5,kd=6,Vd=7;var Ta=301,eo=302,Wc=303,qc=304,A0=1e3,Xc=1001,C0=1002,Ts=1003,R0=1004;var Aa=1005;var Gn=1006,jc=1007;var As=1008;var ni=1009,P0=1010,I0=1011,Ca=1012,Gd=1013,Cs=1014,ts=1015,bi=1016,Hd=1017,Wd=1018,Js=1020,L0=35902,N0=35899,D0=1021,F0=1022,ns=1023,to=1026,Rs=1027,B0=1028,qd=1029,Ks=1030,Xd=1031;var jd=1033,Yc=33776,$c=33777,Zc=33778,Jc=33779,Yd=35840,$d=35841,Zd=35842,Jd=35843,Kd=36196,Qd=37492,ep=37496,tp=37488,np=37489,Kc=37490,ip=37491,sp=37808,rp=37809,op=37810,ap=37811,lp=37812,cp=37813,hp=37814,up=37815,dp=37816,pp=37817,fp=37818,mp=37819,gp=37820,vp=37821,_p=36492,yp=36494,xp=36495,Sp=36283,Mp=36284,Qc=36285,bp=36286;var wp=0,O0=1,Qs="",is="srgb",eh="srgb-linear",Ep="linear",mt="srgb";var U0=512,z0=513,k0=514,Tp=515,V0=516,G0=517,Ap=518,Cp=519;var no=35048;var Rp="300 es",Pp=2e3;function zS(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function kS(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Qo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function H0(){let i=Qo("canvas");return i.style.display="block",i}var yg={},Or=null;function ea(...i){let e="THREE."+i.shift();Or?Or("log",e,...i):console.log(e,...i)}function W0(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){let e="THREE."+(i=W0(i)).shift();if(Or)Or("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Oe(...i){let e="THREE."+(i=W0(i)).shift();if(Or)Or("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function $o(...i){let e=i.join(" ");e in yg||(yg[e]=!0,Fe(...i))}function q0(i,e,t){return new Promise(function(n,s){setTimeout(function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var X0={[Cd]:0,[Pd]:6,[Id]:4,[Hc]:5,[Rd]:1,[Nd]:2,[Dd]:7,[Ld]:3},vi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xg=1234567,Fr=Math.PI/180,Ur=180/Math.PI;function ss(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(sn[255&i]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]+"-"+sn[255&e]+sn[e>>8&255]+"-"+sn[e>>16&15|64]+sn[e>>24&255]+"-"+sn[63&t|128]+sn[t>>8&255]+"-"+sn[t>>16&255]+sn[t>>24&255]+sn[255&n]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]).toLowerCase()}function Je(i,e,t){return Math.max(e,Math.min(t,i))}function Ip(i,e){return(i%e+e)%e}function VS(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function GS(i,e,t){return i!==e?(t-i)/(e-i):0}function Zo(i,e,t){return(1-t)*i+t*e}function HS(i,e,t,n){return Zo(i,e,1-Math.exp(-t*n))}function WS(i,e=1){return e-Math.abs(Ip(i,2*e)-e)}function qS(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function XS(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function jS(i,e){return i+Math.floor(Math.random()*(e-i+1))}function YS(i,e){return i+Math.random()*(e-i)}function $S(i){return i*(.5-Math.random())}function ZS(i){i!==void 0&&(xg=i);let e=xg+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function JS(i){return i*Fr}function KS(i){return i*Ur}function QS(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function eM(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Lp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function tM(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),d=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*h,a*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function th(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Np(i,e){if(e.constructor===Float32Array)return i;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Dp(i,e){if(e.constructor===Float32Array)return i;let t=th(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var io={DEG2RAD:Fr,RAD2DEG:Ur,generateUUID:ss,clamp:Je,euclideanModulo:Ip,mapLinear:VS,inverseLerp:GS,lerp:Zo,damp:HS,pingpong:WS,smoothstep:qS,smootherstep:XS,randInt:jS,randFloat:YS,randFloatSpread:$S,seededRandom:ZS,degToRad:JS,radToDeg:KS,isPowerOfTwo:QS,ceilPowerOfTwo:eM,floorPowerOfTwo:Lp,setQuaternionFromProperEuler:tM,normalize:Dp,denormalize:Np},zp=class zp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};zp.prototype.isVector2=!0;var ue=zp,Dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,l=l*g+f*(a=Math.sin(a*_)/y),c=c*g+p*a,h=h*g+d*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+p*a,h=h*g+d*a,u=u*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-a*p,e[t+2]=c*d+h*p+a*f-l*u,e[t+3]=h*d-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Je(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kp=class kp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ju.copy(this).projectOnVector(e),this.sub(ju)}reflect(e){return this.sub(ju.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Je(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kp.prototype.isVector3=!0;var P=kp,ju=new P,Sg=new Dt,Vp=class Vp{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],x=s[7],S=s[2],M=s[5],T=s[8];return r[0]=o*v+a*_+l*S,r[3]=o*m+a*y+l*M,r[6]=o*g+a*x+l*T,r[1]=c*v+h*_+u*S,r[4]=c*m+h*y+u*M,r[7]=c*g+h*x+u*T,r[2]=f*v+p*_+d*S,r[5]=f*m+p*y+d*M,r[8]=f*g+p*x+d*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,d=t*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return $o("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yu.makeScale(e,t)),this}rotate(e){return $o("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yu.makeRotation(-e)),this}translate(e,t){return $o("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Vp.prototype.isMatrix3=!0;var ke=Vp,Yu=new ke,Mg=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bg=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nM(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){return this.enabled!==!1&&r!==o&&r&&o&&(this.spaces[r].transfer==="srgb"&&(s.r=Ji(s.r),s.g=Ji(s.g),s.b=Ji(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer==="srgb"&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?"linear":this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[eh]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Mg,fromXYZ:bg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[is]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Mg,fromXYZ:bg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var st=nM();function Ji(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Br(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var yr,sc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yr===void 0&&(yr=Qo("canvas")),yr.width=e.width,yr.height=e.height;let s=yr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=yr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Qo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=255*Ji(r[o]/255);return n.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ji(t[n]/255)):t[n]=Ji(t[n]);return{data:t,width:e.width,height:e.height}}return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},iM=0,zr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:iM++}),this.uuid=ss(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push($u(s[o].image)):r.push($u(s[o]))}else r=$u(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function $u(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var sM=0,Zu=new P,mn=class i extends vi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,s=1001,r=1006,o=1008,a=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sM++}),this.uuid=ss(),this.name="",this.source=new zr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ue(0,0),this.repeat=new ue(1,1),this.center=new ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Zu).x}get height(){return this.source.getSize(Zu).y}get depth(){return this.source.getSize(Zu).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n:Fe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};mn.DEFAULT_IMAGE=null,mn.DEFAULT_MAPPING=300,mn.DEFAULT_ANISOTROPY=1;var Gp=class Gp{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(p+1)/2,S=(g+1)/2,M=(h+f)/4,T=(u+v)/4,R=(d+m)/4;return y>x&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=T/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=R/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=R/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Je(this.x,e.x,t.x),this.y=Je(this.y,e.y,t.y),this.z=Je(this.z,e.z,t.z),this.w=Je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Je(this.x,e,t),this.y=Je(this.y,e,t),this.z=Je(this.z,e,t),this.w=Je(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Je(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Gp.prototype.isVector4=!0;var ft=Gp,rc=class extends vi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ft(0,0,e,t),this.scissorTest=!1,this.viewport=new ft(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new mn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new zr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Rn=class extends rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ta=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var oc=class extends mn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Gc=class Gc{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/xr.setFromMatrixColumn(e,0).length(),r=1/xr.setFromMatrixColumn(e,1).length(),o=1/xr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(rM,e,oM)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),ms.crossVectors(n,En),ms.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),ms.crossVectors(n,En)),ms.normalize(),Rl.crossVectors(En,ms),s[0]=ms.x,s[4]=Rl.x,s[8]=En.x,s[1]=ms.y,s[5]=Rl.y,s[9]=En.y,s[2]=ms.z,s[6]=Rl.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],x=n[11],S=n[15],M=s[0],T=s[4],R=s[8],D=s[12],C=s[1],G=s[5],B=s[9],N=s[13],z=s[2],k=s[6],O=s[10],U=s[14],q=s[3],K=s[7],Z=s[11],de=s[15];return r[0]=o*M+a*C+l*z+c*q,r[4]=o*T+a*G+l*k+c*K,r[8]=o*R+a*B+l*O+c*Z,r[12]=o*D+a*N+l*U+c*de,r[1]=h*M+u*C+f*z+p*q,r[5]=h*T+u*G+f*k+p*K,r[9]=h*R+u*B+f*O+p*Z,r[13]=h*D+u*N+f*U+p*de,r[2]=d*M+v*C+m*z+g*q,r[6]=d*T+v*G+m*k+g*K,r[10]=d*R+v*B+m*O+g*Z,r[14]=d*D+v*N+m*U+g*de,r[3]=_*M+y*C+x*z+S*q,r[7]=_*T+y*G+x*k+S*K,r[11]=_*R+y*B+x*O+S*Z,r[15]=_*D+y*N+x*U+S*de,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],m=e[11],g=e[15],_=l*p-c*f,y=a*p-c*u,x=a*f-l*u,S=o*p-c*h,M=o*f-l*h,T=o*u-a*h;return t*(v*_-m*y+g*x)-n*(d*_-m*S+g*M)+s*(d*y-v*S+g*T)-r*(d*x-v*M+m*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*o,y=t*l-s*o,x=t*c-r*o,S=n*l-s*a,M=n*c-r*a,T=s*c-r*l,R=h*v-u*d,D=h*m-f*d,C=h*g-p*d,G=u*m-f*v,B=u*g-p*v,N=f*g-p*m,z=_*N-y*B+x*G+S*C-M*D+T*R;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return e[0]=(a*N-l*B+c*G)*k,e[1]=(s*B-n*N-r*G)*k,e[2]=(v*T-m*M+g*S)*k,e[3]=(f*M-u*T-p*S)*k,e[4]=(l*C-o*N-c*D)*k,e[5]=(t*N-s*C+r*D)*k,e[6]=(m*x-d*T-g*y)*k,e[7]=(h*T-f*x+p*y)*k,e[8]=(o*B-a*C+c*R)*k,e[9]=(n*C-t*B-r*R)*k,e[10]=(d*M-v*x+g*_)*k,e[11]=(u*x-h*M-p*_)*k,e[12]=(a*D-o*G-l*R)*k,e[13]=(t*G-n*D+s*R)*k,e[14]=(v*y-d*S-m*_)*k,e[15]=(h*S-u*y+f*_)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,d=r*u,v=o*h,m=o*u,g=a*u,_=l*c,y=l*h,x=l*u,S=n.x,M=n.y,T=n.z;return s[0]=(1-(v+g))*S,s[1]=(p+x)*S,s[2]=(d-y)*S,s[3]=0,s[4]=(p-x)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(d+y)*T,s[9]=(m-_)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=xr.set(s[0],s[1],s[2]).length(),a=xr.set(s[4],s[5],s[6]).length(),l=xr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Kn.copy(this);let c=1/o,h=1/a,u=1/l;return Kn.elements[0]*=c,Kn.elements[1]*=c,Kn.elements[2]*=c,Kn.elements[4]*=h,Kn.elements[5]*=h,Kn.elements[6]*=h,Kn.elements[8]*=u,Kn.elements[9]*=u,Kn.elements[10]*=u,t.setFromRotationMatrix(Kn),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===2e3)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-o/(o-r),v=-o*r/(o-r)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===2e3)d=-2/(o-r),v=-(o+r)/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);d=-1/(o-r),v=-r/(o-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Gc.prototype.isMatrix4=!0;var Ge=Gc,xr=new P,Kn=new Ge,rM=new P(0,0,0),oM=new P(1,1,1),ms=new P,Rl=new P,En=new P,wg=new Ge,Eg=new Dt,Un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Je(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Je(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Eg.setFromEuler(this),this.setFromQuaternion(Eg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var kr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},aM=0,Tg=new P,Sr=new Dt,Xi=new Ge,Pl=new P,zo=new P,lM=new P,cM=new Dt,Ag=new P(1,0,0),Cg=new P(0,1,0),Rg=new P(0,0,1),Pg={type:"added"},hM={type:"removed"},Mr={type:"childadded",child:null},Ju={type:"childremoved",child:null},Cn=class i extends vi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:aM++}),this.uuid=ss(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Un,n=new Dt,s=new P(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new ke}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new kr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.multiply(Sr),this}rotateOnWorldAxis(e,t){return Sr.setFromAxisAngle(e,t),this.quaternion.premultiply(Sr),this}rotateX(e){return this.rotateOnAxis(Ag,e)}rotateY(e){return this.rotateOnAxis(Cg,e)}rotateZ(e){return this.rotateOnAxis(Rg,e)}translateOnAxis(e,t){return Tg.copy(e).applyQuaternion(this.quaternion),this.position.add(Tg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ag,e)}translateY(e){return this.translateOnAxis(Cg,e)}translateZ(e){return this.translateOnAxis(Rg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Pl.copy(e):Pl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(zo,Pl,this.up):Xi.lookAt(Pl,zo,this.up),this.quaternion.setFromRotationMatrix(Xi),s&&(Xi.extractRotation(s.matrixWorld),Sr.setFromRotationMatrix(Xi),this.quaternion.premultiply(Sr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Oe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pg),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null):Oe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(hM),Ju.child=e,this.dispatchEvent(Ju),Ju.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pg),Mr.child=e,this.dispatchEvent(Mr),Mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,e,lM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zo,cM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Cn.DEFAULT_UP=new P(0,1,0),Cn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=class extends Cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},uM={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(uM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},j0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gs={h:0,s:0,l:0},Il={h:0,s:0,l:0};function Ku(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,st.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=st.workingColorSpace){return this.r=e,this.g=t,this.b=n,st.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=st.workingColorSpace){if(e=Ip(e,1),t=Je(t,0,1),n=Je(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Ku(o,r,e+1/3),this.g=Ku(o,r,e),this.b=Ku(o,r,e-1/3)}return st.colorSpaceToWorking(this,s),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=j0[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ji(e.r),this.g=Ji(e.g),this.b=Ji(e.b),this}copyLinearToSRGB(e){return this.r=Br(e.r),this.g=Br(e.g),this.b=Br(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return st.workingToColorSpace(rn.copy(this),e),65536*Math.round(Je(255*rn.r,0,255))+256*Math.round(Je(255*rn.g,0,255))+Math.round(Je(255*rn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=st.workingColorSpace){st.workingToColorSpace(rn.copy(this),t);let n=rn.r,s=rn.g,r=rn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=st.workingColorSpace){return st.workingToColorSpace(rn.copy(this),t),e.r=rn.r,e.g=rn.g,e.b=rn.b,e}getStyle(e="srgb"){st.workingToColorSpace(rn.copy(this),e);let t=rn.r,n=rn.g,s=rn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*s)})`}offsetHSL(e,t,n){return this.getHSL(gs),this.setHSL(gs.h+e,gs.s+t,gs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(gs),e.getHSL(Il);let n=Zo(gs.h,Il.h,t),s=Zo(gs.s,Il.s,t),r=Zo(gs.l,Il.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Xe;Xe.NAMES=j0;var na=class extends Cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Qn=new P,ji=new P,Qu=new P,Yi=new P,br=new P,wr=new P,Ig=new P,ed=new P,td=new P,nd=new P,id=new ft,sd=new ft,rd=new ft,fi=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Qn.subVectors(e,t),s.cross(Qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Qn.subVectors(s,t),ji.subVectors(n,t),Qu.subVectors(e,t);let o=Qn.dot(Qn),a=Qn.dot(ji),l=Qn.dot(Qu),c=ji.dot(ji),h=ji.dot(Qu),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Yi)!==null&&Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(o,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return id.setScalar(0),sd.setScalar(0),rd.setScalar(0),id.fromBufferAttribute(e,t),sd.fromBufferAttribute(e,n),rd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(id,r.x),o.addScaledVector(sd,r.y),o.addScaledVector(rd,r.z),o}static isFrontFacing(e,t,n,s){return Qn.subVectors(n,t),ji.subVectors(e,t),Qn.cross(ji).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Qn.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),.5*Qn.cross(ji).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;br.subVectors(s,n),wr.subVectors(r,n),ed.subVectors(e,n);let l=br.dot(ed),c=wr.dot(ed);if(l<=0&&c<=0)return t.copy(n);td.subVectors(e,s);let h=br.dot(td),u=wr.dot(td);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(br,o);nd.subVectors(e,r);let p=br.dot(nd),d=wr.dot(nd);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(wr,a);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return Ig.subVectors(r,s),a=(u-h)/(u-h+(p-d)),t.copy(s).addScaledVector(Ig,a);let g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(br,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},xn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ei.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ei.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ei.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ei):ei.fromBufferAttribute(r,o),ei.applyMatrix4(e.matrixWorld),this.expandByPoint(ei);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ll.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ll.copy(n.boundingBox)),Ll.applyMatrix4(e.matrixWorld),this.union(Ll)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ei),ei.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),Nl.subVectors(this.max,ko),Er.subVectors(e.a,ko),Tr.subVectors(e.b,ko),Ar.subVectors(e.c,ko),vs.subVectors(Tr,Er),_s.subVectors(Ar,Tr),Ws.subVectors(Er,Ar);let t=[0,-vs.z,vs.y,0,-_s.z,_s.y,0,-Ws.z,Ws.y,vs.z,0,-vs.x,_s.z,0,-_s.x,Ws.z,0,-Ws.x,-vs.y,vs.x,0,-_s.y,_s.x,0,-Ws.y,Ws.x,0];return!!od(t,Er,Tr,Ar,Nl)&&(t=[1,0,0,0,1,0,0,0,1],!!od(t,Er,Tr,Ar,Nl)&&(Dl.crossVectors(vs,_s),t=[Dl.x,Dl.y,Dl.z],od(t,Er,Tr,Ar,Nl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ei).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ei).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},$i=[new P,new P,new P,new P,new P,new P,new P,new P],ei=new P,Ll=new xn,Er=new P,Tr=new P,Ar=new P,vs=new P,_s=new P,Ws=new P,ko=new P,Nl=new P,Dl=new P,qs=new P;function od(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){qs.fromArray(i,r);let a=s.x*Math.abs(qs.x)+s.y*Math.abs(qs.y)+s.z*Math.abs(qs.z),l=e.dot(qs),c=t.dot(qs),h=n.dot(qs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var J2=dM();function dM(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,s[l]=24,s[256|l]=24):(n[l]=31744,n[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}var zt=new P,Fl=new ue,pM=0,On=class extends vi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:pM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?th(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Fl.fromBufferAttribute(this,t),Fl.applyMatrix3(e),this.setXY(t,Fl.x,Fl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix3(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyMatrix4(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.applyNormalMatrix(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)zt.fromBufferAttribute(this,t),zt.transformDirection(e),this.setXYZ(t,zt.x,zt.y,zt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Np(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dp(e,this.array)}};var ia=class extends On{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var sa=class extends On{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Le=class extends On{constructor(e,t,n){super(new Float32Array(e),t,n)}},fM=new xn,Vo=new P,ad=new P,zn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):fM.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Vo.subVectors(e,this.center);let t=Vo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=.5*(n-this.radius);this.center.addScaledVector(Vo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ad.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Vo.copy(e.center).add(ad)),this.expandByPoint(Vo.copy(e.center).sub(ad))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},mM=0,Bn=new Ge,ld=new Cn,Cr=new P,Tn=new xn,Go=new xn,$t=new P,xt=class i extends vi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mM++}),this.uuid=ss(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(zS(e)?sa:ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ke().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Bn.makeRotationFromQuaternion(e),this.applyMatrix4(Bn),this}rotateX(e){return Bn.makeRotationX(e),this.applyMatrix4(Bn),this}rotateY(e){return Bn.makeRotationY(e),this.applyMatrix4(Bn),this}rotateZ(e){return Bn.makeRotationZ(e),this.applyMatrix4(Bn),this}translate(e,t,n){return Bn.makeTranslation(e,t,n),this.applyMatrix4(Bn),this}scale(e,t,n){return Bn.makeScale(e,t,n),this.applyMatrix4(Bn),this}lookAt(e){return ld.lookAt(e),ld.updateMatrix(),this.applyMatrix4(ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Cr).negate(),this.translate(Cr.x,Cr.y,Cr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Oe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Tn.setFromBufferAttribute(r),this.morphTargetsRelative?($t.addVectors(this.boundingBox.min,Tn.min),this.boundingBox.expandByPoint($t),$t.addVectors(this.boundingBox.max,Tn.max),this.boundingBox.expandByPoint($t)):(this.boundingBox.expandByPoint(Tn.min),this.boundingBox.expandByPoint(Tn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Oe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Oe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(Tn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Go.setFromBufferAttribute(a),this.morphTargetsRelative?($t.addVectors(Tn.min,Go.min),Tn.expandByPoint($t),$t.addVectors(Tn.max,Go.max),Tn.expandByPoint($t)):(Tn.expandByPoint(Go.min),Tn.expandByPoint(Go.max))}Tn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)$t.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared($t));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)$t.fromBufferAttribute(a,c),l&&(Cr.fromBufferAttribute(e,c),$t.add(Cr)),s=Math.max(s,n.distanceToSquared($t))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Oe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Oe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");o!==void 0&&o.count===n.count||(o=new On(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)a[D]=new P,l[D]=new P;let h=new P,u=new P,f=new P,p=new ue,d=new ue,v=new ue,m=new P,g=new P;function _(D,C,G){c[D]=c[C]=c[G]=1,h.fromBufferAttribute(n,D),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,G),p.fromBufferAttribute(r,D),d.fromBufferAttribute(r,C),v.fromBufferAttribute(r,G),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let B=1/(d.x*v.y-v.x*d.y);isFinite(B)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(B),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(B),a[D].add(m),a[C].add(m),a[G].add(m),l[D].add(g),l[C].add(g),l[G].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let D=0,C=y.length;D<C;++D){let G=y[D],B=G.start;for(let N=B,z=B+G.count;N<z;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}let x=new P,S=new P,M=new P,T=new P;function R(D){M.fromBufferAttribute(s,D),T.copy(M);let C=a[D];x.copy(C),x.sub(M.multiplyScalar(M.dot(C))).normalize(),S.crossVectors(T,C);let G=S.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,G)}for(let D=0,C=n.count;D<C;++D)c[D]&&R(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new On(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new P,r=new P,o=new P,a=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)$t.fromBufferAttribute(e,t),$t.normalize(),e.setXYZ(t,$t.x,$t.y,$t.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){p=a.isInterleavedBufferAttribute?l[v]*a.data.stride+a.offset:l[v]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new On(f,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=e(s[a],n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=e(c[h],n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ac=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=ss()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ss()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var pn=new P,ra=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?th(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyMatrix4(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.applyNormalMatrix(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)pn.fromBufferAttribute(this,t),pn.transformDirection(e),this.setXYZ(t,pn.x,pn.y,pn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){ea("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new On(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){ea("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Np(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Dp(e,this.data.array)}},cd=new P,gM=new P,vM=new ke,yn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cd.subVectors(n,t).cross(gM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(cd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||vM.getNormalMatrix(e),s=this.coplanarPoint(cd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Rr,_M=0,Ki=class extends vi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_M++}),this.uuid=ss(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n:Fe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ue().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Gr=class extends Ki{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ho=new P,Pr=new P,Ir=new P,Lr=new ue,Wo=new ue,Y0=new Ge,Bl=new P,qo=new P,Ol=new P,Ng=new ue,hd=new ue,Dg=new ue,oa=class extends Cn{constructor(e=new Gr){if(super(),this.isSprite=!0,this.type="Sprite",Rr===void 0){Rr=new xt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ac(t,5);Rr.setIndex([0,1,2,0,2,3]),Rr.setAttribute("position",new ra(n,3,0,!1)),Rr.setAttribute("uv",new ra(n,2,3,!1))}this.geometry=Rr,this.material=e,this.center=new ue(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Oe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Pr.setFromMatrixScale(this.matrixWorld),Y0.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Pr.multiplyScalar(-Ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ul(Bl.set(-.5,-.5,0),Ir,o,Pr,s,r),Ul(qo.set(.5,-.5,0),Ir,o,Pr,s,r),Ul(Ol.set(.5,.5,0),Ir,o,Pr,s,r),Ng.set(0,0),hd.set(1,0),Dg.set(1,1);let a=e.ray.intersectTriangle(Bl,qo,Ol,!1,Ho);if(a===null&&(Ul(qo.set(-.5,.5,0),Ir,o,Pr,s,r),hd.set(0,1),a=e.ray.intersectTriangle(Bl,Ol,qo,!1,Ho),a===null))return;let l=e.ray.origin.distanceTo(Ho);l<e.near||l>e.far||t.push({distance:l,point:Ho.clone(),uv:fi.getInterpolation(Ho,Bl,qo,Ol,Ng,hd,Dg,new ue),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Ul(i,e,t,n,s,r){Lr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Wo.x=r*Lr.x-s*Lr.y,Wo.y=s*Lr.x+r*Lr.y):Wo.copy(Lr),i.copy(e),i.x+=Wo.x,i.y+=Wo.y,i.applyMatrix4(Y0)}var K2=new P,Q2=new P;var Zi=new P,ud=new P,zl=new P,kl=new P,Ms=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Zi.copy(this.origin).addScaledVector(this.direction,t),Zi.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){ud.copy(e).add(t).multiplyScalar(.5),zl.copy(t).sub(e).normalize(),kl.copy(this.origin).sub(ud);let r=.5*e.distanceTo(t),o=-this.direction.dot(zl),a=kl.dot(this.direction),l=-kl.dot(zl),c=kl.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ud).addScaledVector(zl,f),p}intersectSphere(e,t){if(e.radius<0)return null;Zi.subVectors(e.center,this.origin);let n=Zi.dot(this.direction),s=Zi.dot(Zi)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s?null:((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s?null:((a>n||n!=n)&&(n=a),(l<s||s!=s)&&(s=l),s<0?null:this.at(n>=0?n:s,t)))}intersectsBox(e){return this.intersectBox(e,Zi)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,p=e.z-o.z,d=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,y=n.z-o.z,x=Math.abs(l),S=Math.abs(c),M=Math.abs(h),T,R,D,C,G,B,N,z,k,O,U,q;if(x>=S&&x>=M?(D=l,B=u,k=d,q=g,l>=0?(T=c,R=h,C=f,G=p,N=v,z=m,O=_,U=y):(T=h,R=c,C=p,G=f,N=m,z=v,O=y,U=_)):S>=M?(D=c,B=f,k=v,q=_,c>=0?(T=h,R=l,C=p,G=u,N=m,z=d,O=y,U=g):(T=l,R=h,C=u,G=p,N=d,z=m,O=g,U=y)):(D=h,B=p,k=m,q=y,h>=0?(T=l,R=c,C=u,G=f,N=d,z=v,O=g,U=_):(T=c,R=l,C=f,G=u,N=v,z=d,O=_,U=g)),D===0)return null;let K=T/D,Z=R/D,de=C-K*B,H=G-Z*B,he=N-K*k,pe=z-Z*k,ae=O-K*q,fe=U-Z*q,le=ae*pe-fe*he,ye=de*fe-H*ae,ve=he*H-pe*de;if(s){if(le<0||ye<0||ve<0)return null}else if((le<0||ye<0||ve<0)&&(le>0||ye>0||ve>0))return null;let ne=le+ye+ve;if(ne===0)return null;let Y=1/D*(le*B+ye*k+ve*q);return(ne>0?Y<0:Y>0)?null:this.at(Y/ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sn=class extends Ki{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fg=new Ge,Xs=new Ms,Vl=new zn,Bg=new P,Gl=new P,Hl=new P,Wl=new P,dd=new P,ql=new P,Og=new P,Xl=new P,Vt=class extends Cn{constructor(e=new xt,t=new Sn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){ql.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(dd.fromBufferAttribute(u,e),o?ql.addScaledVector(dd,h):ql.addScaledVector(dd.sub(t),h))}t.add(ql)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Vl.copy(n.boundingSphere),Vl.applyMatrix4(r),Xs.copy(e.ray).recast(e.near),Vl.containsPoint(Xs.origin)===!1&&(Xs.intersectSphere(Vl,Bg)===null||Xs.origin.distanceToSquared(Bg)>(e.far-e.near)**2))return;Fg.copy(r).invert(),Xs.copy(e.ray).applyMatrix4(Fg),n.boundingBox!==null&&Xs.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Xs)}}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)s=jl(this,g,e,n,c,h,u,a.getX(_),a.getX(_+1),a.getX(_+2)),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);d<v;d+=3)s=jl(this,o,e,n,c,h,u,a.getX(d),a.getX(d+1),a.getX(d+2)),s&&(s.faceIndex=Math.floor(d/3),t.push(s));else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)s=jl(this,g,e,n,c,h,u,_,_+1,_+2),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);d<v;d+=3)s=jl(this,o,e,n,c,h,u,d,d+1,d+2),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}};function yM(i,e,t,n,s,r,o,a){let l;if(l=e.side===1?n.intersectTriangle(o,r,s,!0,a):n.intersectTriangle(s,r,o,e.side===0,a),l===null)return null;Xl.copy(a),Xl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Xl);return c<t.near||c>t.far?null:{distance:c,point:Xl.clone(),object:i}}function jl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,Gl),i.getVertexPosition(l,Hl),i.getVertexPosition(c,Wl);let h=yM(i,e,t,n,Gl,Hl,Wl,Og);if(h){let u=new P;fi.getBarycoord(Og,Gl,Hl,Wl,u),s&&(h.uv=fi.getInterpolatedAttribute(s,a,l,c,u,new ue)),r&&(h.uv1=fi.getInterpolatedAttribute(r,a,l,c,u,new ue)),o&&(h.normal=fi.getInterpolatedAttribute(o,a,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new P,materialIndex:0};fi.getNormal(Gl,Hl,Wl,f.normal),h.face=f,h.barycoord=u}return h}var eP=new ft,tP=new ft,nP=new ft,iP=new ft,sP=new Ge,rP=new P,oP=new zn,aP=new Ge,lP=new Ms;var aa=class extends mn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=1003,h=1003,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},cP=new Ge,hP=new Ge;var la=class extends On{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Nr=new Ge,Ug=new Ge,Yl=[],zg=new xn,xM=new Ge,Xo=new Vt,jo=new zn,_i=class extends Vt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new la(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,xM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new xn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),zg.copy(e.boundingBox).applyMatrix4(Nr),this.boundingBox.union(zg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new zn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Nr),jo.copy(e.boundingSphere).applyMatrix4(Nr),this.boundingSphere.union(jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Xo.geometry=this.geometry,Xo.material=this.material,Xo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),jo.copy(this.boundingSphere),jo.applyMatrix4(n),e.ray.intersectsSphere(jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Nr),Ug.multiplyMatrices(n,Nr),Xo.matrixWorld=Ug,Xo.raycast(e,Yl);for(let o=0,a=Yl.length;o<a;o++){let l=Yl[o];l.instanceId=r,l.object=this,t.push(l)}Yl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new la(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new aa(new Float32Array(s*this.count),s,this.count,1028,1015));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},js=new zn,SM=new ue(.5,.5),$l=new P,bs=class{constructor(e=new yn,t=new yn,n=new yn,s=new yn,r=new yn,o=new yn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,g-d,S-_).normalize(),s[1].setComponents(c+o,p+h,g+d,S+_).normalize(),s[2].setComponents(c+a,p+u,g+v,S+y).normalize(),s[3].setComponents(c-a,p-u,g-v,S-y).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,p-f,g-m,S-x).normalize();else if(s[4].setComponents(c-l,p-f,g-m,S-x).normalize(),t===2e3)s[5].setComponents(c+l,p+f,g+m,S+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(l,f,m,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(e){js.center.set(0,0,0);let t=SM.distanceTo(e.center);return js.radius=.7071067811865476+t,js.applyMatrix4(e.matrixWorld),this.intersectsSphere(js)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if($l.x=s.normal.x>0?e.max.x:e.min.x,$l.y=s.normal.y>0?e.max.y:e.min.y,$l.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint($l)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},kg=new Ge,ca=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];kg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(kg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var vd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},uP=new Ge,dP=new Xe(1,1,1),pP=new bs,fP=new ca,mP=new xn,gP=new zn,vP=new P,_P=new P,yP=new P,xP=new P,SP=new vd,MP=new Vt;var bP=new P,wP=new P,EP=new Ge,TP=new Ms,AP=new zn,CP=new P,RP=new P;var PP=new P,IP=new P;var LP=new Ge,NP=new Ms,DP=new zn,FP=new P;var ha=class extends mn{constructor(e=[],t=301,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Qi=class extends mn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var es=class extends mn{constructor(e,t,n=1014,s,r,o,a=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new zr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ua=class extends es{constructor(e,t=1014,n=301,s,r,o=1003,a=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},da=class extends mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},kn=class i extends xt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;function d(v,m,g,_,y,x,S,M,T,R,D){let C=x/T,G=S/R,B=x/2,N=S/2,z=M/2,k=T+1,O=R+1,U=0,q=0,K=new P;for(let Z=0;Z<O;Z++){let de=Z*G-N;for(let H=0;H<k;H++){let he=H*C-B;K[v]=he*_,K[m]=de*y,K[g]=z,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[g]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(H/T),u.push(1-Z/R),U+=1}}for(let Z=0;Z<R;Z++)for(let de=0;de<T;de++){let H=f+de+k*Z,he=f+de+k*(Z+1),pe=f+(de+1)+k*(Z+1),ae=f+(de+1)+k*Z;l.push(H,he,ae),l.push(he,pe,ae),q+=6}a.addGroup(p,q,D),p+=q,f+=U}d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},lc=class i extends xt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,d=2*n+r,v=s+1,m=new P,g=new P;for(let _=0;_<=d;_++){let y=0,x=0,S=0,M=0;if(_<=n){let D=_/n,C=D*Math.PI/2;x=-h-e*Math.cos(C),S=e*Math.sin(C),M=-e*Math.cos(C),y=D*u}else if(_<=n+r){let D=(_-n)/r;x=D*t-h,S=e,M=0,y=u+D*f}else{let D=(_-n-r)/n,C=D*Math.PI/2;x=h+e*Math.sin(C),S=e*Math.cos(C),M=e*Math.sin(C),y=u+f+D*u}let T=Math.max(0,Math.min(1,y/p)),R=0;_===0?R=.5/s:_===d&&(R=-.5/s);for(let D=0;D<=s;D++){let C=D/s,G=C*Math.PI*2,B=Math.sin(G),N=Math.cos(G);g.x=-S*N,g.y=x,g.z=S*B,a.push(g.x,g.y,g.z),m.set(-S*N,M,S*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+R,T)}if(_>0){let D=(_-1)*v;for(let C=0;C<s;C++){let G=D+C,B=D+C+1,N=_*v+C,z=_*v+C+1;o.push(G,B,N),o.push(B,z,N)}}}this.setIndex(o),this.setAttribute("position",new Le(a,3)),this.setAttribute("normal",new Le(l,3)),this.setAttribute("uv",new Le(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},Hr=class i extends xt{constructor(e=1,t=32,n=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new P,h=new ue;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("normal",new Le(a,3)),this.setAttribute("uv",new Le(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},yi=class i extends xt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],m=n/2,g=0;function _(y){let x=d,S=new ue,M=new P,T=0,R=y===!0?e:t,D=y===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*D,0),f.push(0,D,0),p.push(.5,.5),d++;let C=d;for(let G=0;G<=s;G++){let B=G/s*l+a,N=Math.cos(B),z=Math.sin(B);M.x=R*z,M.y=m*D,M.z=R*N,u.push(M.x,M.y,M.z),f.push(0,D,0),S.x=.5*N+.5,S.y=.5*z*D+.5,p.push(S.x,S.y),d++}for(let G=0;G<s;G++){let B=x+G,N=C+G;y===!0?h.push(N,N+1,B):h.push(N+1,N,B),T+=3}c.addGroup(g,T,y===!0?1:2),g+=T}(function(){let y=new P,x=new P,S=0,M=(t-e)/n;for(let T=0;T<=r;T++){let R=[],D=T/r,C=D*(t-e)+e;for(let G=0;G<=s;G++){let B=G/s,N=B*l+a,z=Math.sin(N),k=Math.cos(N);x.x=C*z,x.y=-D*n+m,x.z=C*k,u.push(x.x,x.y,x.z),y.set(z,M,k).normalize(),f.push(y.x,y.y,y.z),p.push(B,1-D),R.push(d++)}v.push(R)}for(let T=0;T<s;T++)for(let R=0;R<r;R++){let D=v[R][T],C=v[R+1][T],G=v[R+1][T+1],B=v[R][T+1];(e>0||R!==0)&&(h.push(D,C,B),S+=3),(t>0||R!==r-1)&&(h.push(C,G,B),S+=3)}c.addGroup(g,S,0),g+=S})(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},cc=class i extends yi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=2*Math.PI){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},ws=class i extends xt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];function a(p,d,v,m){let g=m+1,_=[];for(let y=0;y<=g;y++){_[y]=[];let x=p.clone().lerp(v,y/g),S=d.clone().lerp(v,y/g),M=g-y;for(let T=0;T<=M;T++)_[y][T]=T===0&&y===g?x:x.clone().lerp(S,T/M)}for(let y=0;y<g;y++)for(let x=0;x<2*(g-y)-1;x++){let S=Math.floor(x/2);x%2==0?(l(_[y][S+1]),l(_[y+1][S]),l(_[y][S])):(l(_[y][S+1]),l(_[y+1][S+1]),l(_[y+1][S]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,d){let v=3*p;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function h(p,d,v,m){m<0&&p.x===1&&(o[d]=p.x-1),v.x===0&&v.z===0&&(o[d]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new P,v=new P,m=new P;for(let g=0;g<t.length;g+=3)c(t[g+0],d),c(t[g+1],v),c(t[g+2],m),a(d,v,m,p)})(s),(function(p){let d=new P;for(let v=0;v<r.length;v+=3)d.x=r[v+0],d.y=r[v+1],d.z=r[v+2],d.normalize().multiplyScalar(p),r[v+0]=d.x,r[v+1]=d.y,r[v+2]=d.z})(n),(function(){let p=new P;for(let d=0;d<r.length;d+=3){p.x=r[d+0],p.y=r[d+1],p.z=r[d+2];let v=u(p)/2/Math.PI+.5,m=f(p)/Math.PI+.5;o.push(v,1-m)}(function(){let d=new P,v=new P,m=new P,g=new P,_=new ue,y=new ue,x=new ue;for(let S=0,M=0;S<r.length;S+=9,M+=6){d.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),m.set(r[S+6],r[S+7],r[S+8]),_.set(o[M+0],o[M+1]),y.set(o[M+2],o[M+3]),x.set(o[M+4],o[M+5]),g.copy(d).add(v).add(m).divideScalar(3);let T=u(g);h(_,M+0,d,T),h(y,M+2,v,T),h(x,M+4,m,T)}})(),(function(){for(let d=0;d<o.length;d+=6){let v=o[d+0],m=o[d+2],g=o[d+4],_=Math.max(v,m,g),y=Math.min(v,m,g);_>.9&&y<.1&&(v<.2&&(o[d+0]+=1),m<.2&&(o[d+2]+=1),g<.2&&(o[d+4]+=1))}})()})(),this.setAttribute("position",new Le(r,3)),this.setAttribute("normal",new Le(r.slice(),3)),this.setAttribute("uv",new Le(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},hc=class i extends ws{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Zl=new P,Jl=new P,pd=new P,Kl=new fi,uc=class extends xt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Fr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){o?(c[0]=o.getX(d),c[1]=o.getX(d+1),c[2]=o.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:m,c:g}=Kl;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),Kl.getNormal(pd),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,x=u[_],S=u[y],M=Kl[h[_]],T=Kl[h[y]],R=`${x}_${S}`,D=`${S}_${x}`,C=f.get(D);C?(pd.dot(C.normal)<=r&&(p.push(M.x,M.y,M.z),p.push(T.x,T.y,T.z)),f.set(D,null)):f.has(R)||f.set(R,{index0:c[_],index1:c[y],normal:pd.clone()})}}for(let d of f.values())if(d){let{index0:v,index1:m}=d;Zl.fromBufferAttribute(a,v),Jl.fromBufferAttribute(a,m),p.push(Zl.x,Zl.y,Zl.z),p.push(Jl.x,Jl.y,Jl.z)}this.setAttribute("position",new Le(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Pn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;o=t||e*n[r-1];let a,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),a=n[s]-o,a<0)l=s+1;else{if(!(a>0)){c=s;break}c=s-1}if(s=c,n[s]===o)return s/(r-1);let h=n[s];return(s+(o-h)/(n[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ue:new P);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],o=[],a=new P,l=new Ge;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new P)}r[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Je(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Je(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Wr=class extends Pn{constructor(e=0,t=0,n=1,s=1,r=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ue){let n=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=o?0:s),this.aClockwise!==!0||o||(r===s?r=-s:r-=s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},dc=class extends Wr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Fp(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r;return i+e*r+t*o+n*(o*r)}}}var Vg=new P,Gg=new P,fd=new Fp,md=new Fp,gd=new Fp,pc=class extends Pn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?a=s[(c-1)%r]:(Gg.subVectors(s[0],s[1]).add(s[0]),a=Gg);let u=s[c%r],f=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(Vg.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Vg),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(a.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(l),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),fd.initNonuniformCatmullRom(a.x,u.x,f.x,l.x,d,v,m),md.initNonuniformCatmullRom(a.y,u.y,f.y,l.y,d,v,m),gd.initNonuniformCatmullRom(a.z,u.z,f.z,l.z,d,v,m)}else this.curveType==="catmullrom"&&(fd.initCatmullRom(a.x,u.x,f.x,l.x,this.tension),md.initCatmullRom(a.y,u.y,f.y,l.y,this.tension),gd.initCatmullRom(a.z,u.z,f.z,l.z,this.tension));return n.set(fd.calc(h),md.calc(h),gd.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hg(i,e,t,n,s){let r=.5*(n-e),o=.5*(s-t),a=i*i;return(2*t-2*n+r+o)*(i*a)+(-3*t+3*n-2*r-o)*a+r*i+t}function MM(i,e){let t=1-i;return t*t*e}function bM(i,e){return 2*(1-i)*i*e}function wM(i,e){return i*i*e}function Jo(i,e,t,n){return MM(i,e)+bM(i,t)+wM(i,n)}function EM(i,e){let t=1-i;return t*t*t*e}function TM(i,e){let t=1-i;return 3*t*t*i*e}function AM(i,e){return 3*(1-i)*i*i*e}function CM(i,e){return i*i*i*e}function Ko(i,e,t,n,s){return EM(i,e)+TM(i,t)+AM(i,n)+CM(i,s)}var pa=class extends Pn{constructor(e=new ue,t=new ue,n=new ue,s=new ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fc=class extends Pn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ko(e,s.x,r.x,o.x,a.x),Ko(e,s.y,r.y,o.y,a.y),Ko(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},fa=class extends Pn{constructor(e=new ue,t=new ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ue){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mc=class extends Pn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ma=class extends Pn{constructor(e=new ue,t=new ue,n=new ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ue){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ga=class extends Pn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Jo(e,s.x,r.x,o.x),Jo(e,s.y,r.y,o.y),Jo(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},va=class extends Pn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ue){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(Hg(a,l.x,c.x,h.x,u.x),Hg(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ue().fromArray(s))}return this}},gc=Object.freeze({__proto__:null,ArcCurve:dc,CatmullRomCurve3:pc,CubicBezierCurve:pa,CubicBezierCurve3:fc,EllipseCurve:Wr,LineCurve:fa,LineCurve3:mc,QuadraticBezierCurve:ma,QuadraticBezierCurve3:ga,SplineCurve:va}),vc=class extends Pn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new gc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},_a=class extends vc{constructor(e){super(),this.type="Path",this.currentPoint=new ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new fa(this.currentPoint.clone(),new ue(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ma(this.currentPoint.clone(),new ue(e,t),new ue(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new pa(this.currentPoint.clone(),new ue(e,t),new ue(n,s),new ue(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new va(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Wr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Ys=class extends _a{constructor(e){super(e),this.uuid=ss(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new _a().fromJSON(s))}return this}};function RM(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$0(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=DM(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let p=i[f],d=i[f+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ya(r,o,t,a,l,c,0),o}function $0(i,e,t,n,s){let r;if(s===qM(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Wg(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Wg(o/n|0,i[o],i[o+1],r);return r&&qr(r,r.next)&&(Sa(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!qr(n,n.next)&&Pt(n.prev,n,n.next)!==0)n=n.next;else{if(Sa(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function ya(i,e,t,n,s,r,o){if(!i)return;!o&&r&&zM(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?IM(i,n,s,r):PM(i))e.push(l.i,i.i,c.i),Sa(i),i=c.next,a=c.next;else if((i=c)===a){o?o===1?ya(i=LM($s(i),e),e,t,n,s,r,2):o===2&&NM(i,e,t,n,s,r):ya($s(i),e,t,n,s,r,1);break}}}function PM(i){let e=i.prev,t=i,n=i.next;if(Pt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Yo(s,a,r,l,o,c,d.x,d.y)&&Pt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function IM(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Pt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),g=_d(p,d,e,t,n),_=_d(v,m,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Yo(a,h,l,u,c,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=v&&x.y>=d&&x.y<=m&&x!==s&&x!==o&&Yo(a,h,l,u,c,f,x.x,x.y)&&Pt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Yo(a,h,l,u,c,f,y.x,y.y)&&Pt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=d&&x.y<=m&&x!==s&&x!==o&&Yo(a,h,l,u,c,f,x.x,x.y)&&Pt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function LM(i,e){let t=i;do{let n=t.prev,s=t.next.next;!qr(n,s)&&J0(n,t,t.next,s)&&xa(n,s)&&xa(s,n)&&(e.push(n.i,t.i,s.i),Sa(t),Sa(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function NM(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&GM(o,a)){let l=K0(o,a);return o=$s(o,o.next),l=$s(l,l.next),ya(o,e,t,n,s,r,0),void ya(l,e,t,n,s,r,0)}a=a.next}o=o.next}while(o!==i)}function DM(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=$0(i,e[r]*n,r<o-1?e[r+1]*n:i.length,n,!1);a===a.next&&(a.steiner=!0),s.push(VM(a))}s.sort(FM);for(let r=0;r<s.length;r++)t=BM(s[r],t);return t}function FM(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function BM(i,e){let t=OM(i,e);if(!t)return e;let n=K0(t,i);return $s(n,n.next),$s(t,t.next)}function OM(i,e){let t=e,n=i.x,s=i.y,r,o=-1/0;if(qr(i,t))return t;do{if(qr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>o&&(o=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Z0(s<c?n:o,s,l,c,s<c?o:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);xa(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&UM(r,t)))&&(r=t,h=u)}t=t.next}while(t!==a);return r}function UM(i,e){return Pt(i.prev,i,e.prev)<0&&Pt(e.next,i,i.next)<0}function zM(i,e,t,n){let s=i;do s.z===0&&(s.z=_d(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,kM(s)}function kM(i){let e,t=1;do{let n,s=i;i=null;let r=null;for(e=0;s;){e++;let o=s,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||s.z<=o.z)?(n=s,s=s.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:i=n,n.prevZ=r,r=n;s=o}r.nextZ=null,t*=2}while(e>1);return i}function _d(i,e,t,n,s){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*s|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function VM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Z0(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Yo(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Z0(i,e,t,n,s,r,o,a)}function GM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!HM(i,e)&&(xa(i,e)&&xa(e,i)&&WM(i,e)&&(Pt(i.prev,i,e.prev)||Pt(i,e.prev,e))||qr(i,e)&&Pt(i.prev,i,i.next)>0&&Pt(e.prev,e,e.next)>0)}function Pt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function qr(i,e){return i.x===e.x&&i.y===e.y}function J0(i,e,t,n){let s=ec(Pt(i,e,t)),r=ec(Pt(i,e,n)),o=ec(Pt(t,n,i)),a=ec(Pt(t,n,e));return s!==r&&o!==a||!(s!==0||!Ql(i,t,e))||!(r!==0||!Ql(i,n,e))||!(o!==0||!Ql(t,i,n))||!(a!==0||!Ql(t,e,n))}function Ql(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function ec(i){return i>0?1:i<0?-1:0}function HM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&J0(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function xa(i,e){return Pt(i.prev,i,i.next)<0?Pt(i,e,i.next)>=0&&Pt(i,i.prev,e)>=0:Pt(i,e,i.prev)<0||Pt(i,i.next,e)<0}function WM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function K0(i,e){let t=yd(i.i,i.x,i.y),n=yd(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wg(i,e,t,n){let s=yd(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function yd(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function qM(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var xd=class{static triangulate(e,t,n=2){return RM(e,t,n)}},gi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qg(e),Xg(n,e);let o=e.length;t.forEach(qg);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Xg(n,t[l]);let a=xd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function qg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Xr=class i extends xt{constructor(e=new Ys([new ue(.5,.5),new ue(-.5,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:XM,y,x,S,M,T,R=!1;if(g){y=g.getSpacedPoints(h),R=!0,f=!1;let Y=!!g.isCatmullRomCurve3&&g.closed;x=g.computeFrenetFrames(h,Y),S=new P,M=new P,T=new P}f||(m=0,p=0,d=0,v=0);let D=a.extractPoints(c),C=D.shape,G=D.holes;if(!gi.isClockWise(C)){C=C.reverse();for(let Y=0,se=G.length;Y<se;Y++){let I=G[Y];gi.isClockWise(I)&&(G[Y]=I.reverse())}}function B(Y){let se=10000000000000001e-36,I=Y[0];for(let te=1;te<=Y.length;te++){let E=te%Y.length,b=Y[E],L=b.x-I.x,j=b.y-I.y,X=L*L+j*j,Q=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(I.x),Math.abs(I.y));X<=se*Q*Q?(Y.splice(E,1),te--):I=b}}B(C),G.forEach(B);let N=G.length,z=C;for(let Y=0;Y<N;Y++){let se=G[Y];C=C.concat(se)}function k(Y,se,I){return se||Oe("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(se,I)}let O=C.length;function U(Y,se,I){let te,E,b,L=Y.x-se.x,j=Y.y-se.y,X=I.x-Y.x,Q=I.y-Y.y,oe=L*L+j*j,F=L*Q-j*X;if(Math.abs(F)>Number.EPSILON){let re=Math.sqrt(oe),ge=Math.sqrt(X*X+Q*Q),Se=se.x-j/re,ce=se.y+L/re,We=((I.x-Q/ge-Se)*Q-(I.y+X/ge-ce)*X)/(L*Q-j*X);te=Se+L*We-Y.x,E=ce+j*We-Y.y;let be=te*te+E*E;if(be<=2)return new ue(te,E);b=Math.sqrt(be/2)}else{let re=!1;L>Number.EPSILON?X>Number.EPSILON&&(re=!0):L<-Number.EPSILON?X<-Number.EPSILON&&(re=!0):Math.sign(j)===Math.sign(Q)&&(re=!0),re?(te=-j,E=L,b=Math.sqrt(oe)):(te=L,E=j,b=Math.sqrt(oe/2))}return new ue(te/b,E/b)}let q=[];for(let Y=0,se=z.length,I=se-1,te=Y+1;Y<se;Y++,I++,te++)I===se&&(I=0),te===se&&(te=0),q[Y]=U(z[Y],z[I],z[te]);let K=[],Z,de,H=q.concat();for(let Y=0,se=N;Y<se;Y++){let I=G[Y];Z=[];for(let te=0,E=I.length,b=E-1,L=te+1;te<E;te++,b++,L++)b===E&&(b=0),L===E&&(L=0),Z[te]=U(I[te],I[b],I[L]);K.push(Z),H=H.concat(Z)}if(m===0)de=gi.triangulateShape(z,G);else{let Y=[],se=[];for(let I=0;I<m;I++){let te=I/m,E=p*Math.cos(te*Math.PI/2),b=d*Math.sin(te*Math.PI/2)+v;for(let L=0,j=z.length;L<j;L++){let X=k(z[L],q[L],b);fe(X.x,X.y,-E),te===0&&Y.push(X)}for(let L=0,j=N;L<j;L++){let X=G[L];Z=K[L];let Q=[];for(let oe=0,F=X.length;oe<F;oe++){let re=k(X[oe],Z[oe],b);fe(re.x,re.y,-E),te===0&&Q.push(re)}te===0&&se.push(Q)}}de=gi.triangulateShape(Y,se)}let he=de.length,pe=d+v;for(let Y=0;Y<O;Y++){let se=f?k(C[Y],H[Y],pe):C[Y];R?(M.copy(x.normals[0]).multiplyScalar(se.x),S.copy(x.binormals[0]).multiplyScalar(se.y),T.copy(y[0]).add(M).add(S),fe(T.x,T.y,T.z)):fe(se.x,se.y,0)}for(let Y=1;Y<=h;Y++)for(let se=0;se<O;se++){let I=f?k(C[se],H[se],pe):C[se];R?(M.copy(x.normals[Y]).multiplyScalar(I.x),S.copy(x.binormals[Y]).multiplyScalar(I.y),T.copy(y[Y]).add(M).add(S),fe(T.x,T.y,T.z)):fe(I.x,I.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let se=Y/m,I=p*Math.cos(se*Math.PI/2),te=d*Math.sin(se*Math.PI/2)+v;for(let E=0,b=z.length;E<b;E++){let L=k(z[E],q[E],te);fe(L.x,L.y,u+I)}for(let E=0,b=G.length;E<b;E++){let L=G[E];Z=K[E];for(let j=0,X=L.length;j<X;j++){let Q=k(L[j],Z[j],te);R?fe(Q.x,Q.y+y[h-1].y,y[h-1].x+I):fe(Q.x,Q.y,u+I)}}}function ae(Y,se){let I=Y.length;for(;--I>=0;){let te=I,E=I-1;E<0&&(E=Y.length-1);for(let b=0,L=h+2*m;b<L;b++){let j=O*b,X=O*(b+1);ye(se+te+j,se+E+j,se+E+X,se+te+X)}}}function fe(Y,se,I){l.push(Y),l.push(se),l.push(I)}function le(Y,se,I){ve(Y),ve(se),ve(I);let te=s.length/3,E=_.generateTopUV(n,s,te-3,te-2,te-1);ne(E[0]),ne(E[1]),ne(E[2])}function ye(Y,se,I,te){ve(Y),ve(se),ve(te),ve(se),ve(I),ve(te);let E=s.length/3,b=_.generateSideWallUV(n,s,E-6,E-3,E-2,E-1);ne(b[0]),ne(b[1]),ne(b[3]),ne(b[1]),ne(b[2]),ne(b[3])}function ve(Y){s.push(l[3*Y+0]),s.push(l[3*Y+1]),s.push(l[3*Y+2])}function ne(Y){r.push(Y.x),r.push(Y.y)}(function(){let Y=s.length/3;if(f){let se=0,I=O*se;for(let te=0;te<he;te++){let E=de[te];le(E[2]+I,E[1]+I,E[0]+I)}se=h+2*m,I=O*se;for(let te=0;te<he;te++){let E=de[te];le(E[0]+I,E[1]+I,E[2]+I)}}else{for(let se=0;se<he;se++){let I=de[se];le(I[2],I[1],I[0])}for(let se=0;se<he;se++){let I=de[se];le(I[0]+O*h,I[1]+O*h,I[2]+O*h)}}n.addGroup(Y,s.length/3-Y,0)})(),(function(){let Y=s.length/3,se=0;ae(z,se),se+=z.length;for(let I=0,te=G.length;I<te;I++){let E=G[I];ae(E,se),se+=E.length}n.addGroup(Y,s.length/3-Y,1)})()}this.setAttribute("position",new Le(s,3)),this.setAttribute("uv",new Le(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return jM(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new gc[s.type]().fromJSON(s)),new i(n,e.options)}},XM={generateTopUV:function(i,e,t,n,s){let r=e[3*t],o=e[3*t+1],a=e[3*n],l=e[3*n+1],c=e[3*s],h=e[3*s+1];return[new ue(r,o),new ue(a,l),new ue(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],f=e[3*s],p=e[3*s+1],d=e[3*s+2],v=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(a-h)<Math.abs(o-c)?[new ue(o,1-l),new ue(c,1-u),new ue(f,1-d),new ue(v,1-g)]:[new ue(a,1-l),new ue(h,1-u),new ue(p,1-d),new ue(m,1-g)]}};function jM(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var _c=class i extends ws{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},yc=class i extends xt{constructor(e=[new ue(0,-.5),new ue(.5,0),new ue(0,.5)],t=12,n=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Je(s,0,2*Math.PI);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new P,f=new ue,p=new P,d=new P,v=new P,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let _=0;_<=t;_++){let y=n+_*h*s,x=Math.sin(y),S=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*S,o.push(u.x,u.y,u.z),f.x=_/t,f.y=M/(e.length-1),a.push(f.x,f.y);let T=l[3*M+0]*x,R=l[3*M+1],D=l[3*M+0]*S;c.push(T,R,D)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,S=x,M=x+e.length,T=x+e.length+1,R=x+1;r.push(S,M,R),r.push(T,R,M)}this.setIndex(r),this.setAttribute("position",new Le(o,3)),this.setAttribute("uv",new Le(a,2)),this.setAttribute("normal",new Le(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},xc=class i extends ws{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ti=class i extends xt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let y=0;y<c;y++){let x=y*u-r;d.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let y=_+c*g,x=_+c*(g+1),S=_+1+c*(g+1),M=_+1+c*g;p.push(y,x,M),p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Sc=class i extends xt{constructor(e=.5,t=1,n=32,s=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/(s=Math.max(1,s)),p=new P,d=new ue;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,y=_,x=_+n+1,S=_+n+2,M=_+1;a.push(y,x,M),a.push(x,S,M)}}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Mc=class i extends xt{constructor(e=new Ys([new ue(0,.5),new ue(-.5,-.5),new ue(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let u=s.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;gi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];gi.isClockWise(_)===!0&&(d[m]=_.reverse())}let v=gi.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+u,x=_[1]+u,S=_[2]+u;n.push(y,x,S),l+=3}}this.setIndex(n),this.setAttribute("position",new Le(s,3)),this.setAttribute("normal",new Le(r,3)),this.setAttribute("uv",new Le(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return YM(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function YM(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var jr=class i extends xt{constructor(e=1,t=32,n=16,s=0,r=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new P,f=new P,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,x=o+y*a,S=e*Math.cos(x),M=Math.sqrt(e*e-S*S),T=0;g===0&&o===0?T=.5/t:g===n&&l===Math.PI&&(T=-.5/t);for(let R=0;R<=t;R++){let D=R/t,C=s+D*r;u.x=-M*Math.cos(C),u.y=S,u.z=M*Math.sin(C),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(D+T,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let y=h[g][_+1],x=h[g][_],S=h[g+1][_],M=h[g+1][_+1];(g!==0||o>0)&&p.push(y,x,M),(g!==n-1||l<Math.PI)&&p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new Le(d,3)),this.setAttribute("normal",new Le(v,3)),this.setAttribute("uv",new Le(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},bc=class i extends ws{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Yr=class i extends xt{constructor(e=1,t=.4,n=12,s=48,r=2*Math.PI,o=0,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new P,p=new P,d=new P;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(g,_,x),l.push(_,y,x)}this.setIndex(l),this.setAttribute("position",new Le(c,3)),this.setAttribute("normal",new Le(h,3)),this.setAttribute("uv",new Le(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},wc=class i extends xt{constructor(e=1,t=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],h=[],u=new P,f=new P,p=new P,d=new P,v=new P,m=new P,g=new P;for(let y=0;y<=n;++y){let x=y/n*r*Math.PI*2;_(x,r,o,e,p),_(x+.01,r,o,e,d),m.subVectors(d,p),g.addVectors(d,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let S=0;S<=s;++S){let M=S/s*Math.PI*2,T=-t*Math.cos(M),R=t*Math.sin(M);u.x=p.x+(T*g.x+R*v.x),u.y=p.y+(T*g.y+R*v.y),u.z=p.z+(T*g.z+R*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(S/s)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let S=(s+1)*(y-1)+(x-1),M=(s+1)*y+(x-1),T=(s+1)*y+x,R=(s+1)*(y-1)+x;a.push(S,M,R),a.push(M,T,R)}function _(y,x,S,M,T){let R=Math.cos(y),D=Math.sin(y),C=S/x*y,G=Math.cos(C);T.x=M*(2+G)*.5*R,T.y=M*(2+G)*D*.5,T.z=M*Math.sin(C)*.5}this.setIndex(a),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(c,3)),this.setAttribute("uv",new Le(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Ec=class i extends xt{constructor(e=new ga(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new P,l=new P,c=new ue,h=new P,u=[],f=[],p=[],d=[];function v(m){h=e.getPointAt(m/t,h);let g=o.normals[m],_=o.binormals[m];for(let y=0;y<=s;y++){let x=y/s*Math.PI*2,S=Math.sin(x),M=-Math.cos(x);l.x=M*g.x+S*_.x,l.y=M*g.y+S*_.y,l.z=M*g.z+S*_.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}(function(){for(let m=0;m<t;m++)v(m);v(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=s;g++)c.x=m/t,c.y=g/s,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=s;g++){let _=(s+1)*(m-1)+(g-1),y=(s+1)*m+(g-1),x=(s+1)*m+g,S=(s+1)*(m-1)+g;d.push(_,y,S),d.push(y,x,S)}})()})(),this.setIndex(d),this.setAttribute("position",new Le(u,3)),this.setAttribute("normal",new Le(f,3)),this.setAttribute("uv",new Le(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new gc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Tc=class extends xt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new P,r=new P;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let p=f,d=f+u.count;p<d;p+=3)for(let v=0;v<3;v++){let m=a.getX(p+v),g=a.getX(p+(v+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,g),jg(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),jg(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Le(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function jg(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(s)!==!0&&(t.add(n),t.add(s),!0)}var BP=Object.freeze({__proto__:null,BoxGeometry:kn,CapsuleGeometry:lc,CircleGeometry:Hr,ConeGeometry:cc,CylinderGeometry:yi,DodecahedronGeometry:hc,EdgesGeometry:uc,ExtrudeGeometry:Xr,IcosahedronGeometry:_c,LatheGeometry:yc,OctahedronGeometry:xc,PlaneGeometry:ti,PolyhedronGeometry:ws,RingGeometry:Sc,ShapeGeometry:Mc,SphereGeometry:jr,TetrahedronGeometry:bc,TorusGeometry:Yr,TorusKnotGeometry:wc,TubeGeometry:Ec,WireframeGeometry:Tc});function er(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Yg(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Yg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function an(i){let e={};for(let t=0;t<i.length;t++){let n=er(i[t]);for(let s in n)e[s]=n[s]}return e}function Yg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $M(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Bp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:st.workingColorSpace}var Q0={clone:er,merge:an},ZM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,JM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Ki{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ZM,this.fragmentShader=JM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=er(e.uniforms),this.uniformsGroups=$M(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new ue().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ft().fromArray(s.value);break;case"m3":this.uniforms[n].value=new ke().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ac=class extends xi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Cc=class extends Ki{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Rc=class extends Ki{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Vn=class extends Ki{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Xe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function Dr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function tc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Es=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Pc=class extends Es{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,a=2*t-n;break;case 2402:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,l=2*n-t;break;case 2402:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,y=(-1-p)*m+(1.5+p)*v+.5*d,x=p*m-p*v;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+_*o[c+S]+y*o[l+S]+x*o[u+S];return r}},Ic=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Lc=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Nc=class extends Es{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(s-t),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let f=2*a,p=e-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=p*f+2*d,_=u[g],y=u[g+1],x=e*f+2*d,S=h[x],M=h[x+1],T=QM(n,t,_,S,s);r[d]=ev(T,v,y,M,m)}return r}};function ev(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function KM(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function QM(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=ev(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=KM(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var An=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Dr(t,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Dr(e.times,Array),values:Dr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),tc(e.settings)&&(n.settings={inTangents:Dr(e.settings.inTangents,Array),outTangents:Dr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ic(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Nc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;tc(this.settings)&&($g(this.settings.inTangents,e),$g(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;tc(this.settings)&&(Zg(this.settings.inTangents,e),Zg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Oe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Oe("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Oe("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Oe("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&kS(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){Oe("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let d=t[h+p];if(d!==t[u+p]||d!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,tc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $g(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}An.prototype.ValueTypeName="",An.prototype.TimeBufferType=Float32Array,An.prototype.ValueBufferType=Float32Array,An.prototype.DefaultInterpolation=2301;var xs=class extends An{constructor(e,t,n){super(e,t,n)}};xs.prototype.ValueTypeName="bool",xs.prototype.ValueBufferType=Array,xs.prototype.DefaultInterpolation=2300,xs.prototype.InterpolantFactoryMethodLinear=void 0,xs.prototype.InterpolantFactoryMethodSmooth=void 0;var Dc=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Dc.prototype.ValueTypeName="color";var Fc=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Fc.prototype.ValueTypeName="number";var Bc=class extends Es{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Dt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ma=class extends An{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion",Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var Ss=class extends An{constructor(e,t,n){super(e,t,n)}};Ss.prototype.ValueTypeName="string",Ss.prototype.ValueBufferType=Array,Ss.prototype.DefaultInterpolation=2300,Ss.prototype.InterpolantFactoryMethodLinear=void 0,Ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Oc=class extends An{constructor(e,t,n,s){super(e,t,n,s)}};Oc.prototype.ValueTypeName="vector";var Uc=class{constructor(e,t,n){let s=this,r,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,o===!1&&s.onStart!==void 0&&s.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tv=new Uc,zc=class{constructor(e){this.manager=e!==void 0?e:tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};zc.DEFAULT_MATERIAL_NAME="__DEFAULT";var OP=new Ge,UP=new P,zP=new P;var nc=new P,ic=new Dt,pi=new P,$r=class extends Cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(nc,ic,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(nc,ic,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(nc,ic,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ys=new P,Jg=new ue,Kg=new ue,fn=class extends $r{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Ur*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Fr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Ur*Math.atan(Math.tan(.5*Fr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ys.x,ys.y).multiplyScalar(-e/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ys.x,ys.y).multiplyScalar(-e/ys.z)}getViewSize(e,t){return this.getViewBounds(e,Jg,Kg),t.subVectors(Kg,Jg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Fr*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var kc=class extends $r{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var kP=new Ge,VP=new Ge,GP=new Ge;var Zr=class extends Cn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new fn(-90,1,e,t);s.layers=this.layers,this.add(s);let r=new fn(-90,1,e,t);r.layers=this.layers,this.add(r);let o=new fn(-90,1,e,t);o.layers=this.layers,this.add(o);let a=new fn(-90,1,e,t);a.layers=this.layers,this.add(a);let l=new fn(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new fn(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;m=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Vc=class extends fn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var HP=new P,WP=new Dt,qP=new P,XP=new P,jP=new P;var YP=new P,$P=new Dt,ZP=new P,JP=new P;var eb=new RegExp("[\\[\\]\\.:\\/]","g"),Op="[^\\[\\]\\.:\\/]",tb="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",nb=/((?:WC+[\/:])*)/.source.replace("WC",Op),ib=/(WCOD+)?/.source.replace("WCOD",tb),sb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Op),rb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Op),ob=new RegExp("^"+nb+ib+sb+rb+"$"),ab=["material","materials","bones","map"],Sd=class{constructor(e,t,n){let s=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(eb,"")}static parseTrackName(e){let t=ob.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ab.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Fe("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Oe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Oe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Oe("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Oe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void Oe("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void Oe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[s];if(o===void 0)return void Oe("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+s+" but it wasn't found.",e);let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Oe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=Sd,yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray],yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var KP=new Float32Array(1);var Qg=new Ge,ba=class{constructor(e,t,n=0,s=1/0){this.ray=new Ms(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new kr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Oe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qg),this}intersectObject(e,t=!0,n=[]){return Md(e,this,n,t),n.sort(e0),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Md(e[s],this,n,t);return n.sort(e0),n}};function e0(i,e){return i.distance-e.distance}function Md(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Md(r[o],e,t,!0)}}var Hp=class Hp{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Hp.prototype.isMatrix2=!0;var bd=Hp,QP=new ue;var eI=new P,tI=new P,nI=new P,iI=new P,sI=new P,rI=new P,oI=new P;var aI=new P;var lI=new P,cI=new Ge,hI=new Ge;var uI=new P,dI=new Xe,pI=new Xe;var fI=new P,mI=new P,gI=new P;var vI=new P,_I=new $r;var yI=new xn;var xI=new P;function Up(i,e,t,n){let s=lb(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/s.components*s.byteLength;case 1030:case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lb(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Mv(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function hb(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,(function(r,o){let a=r.array,l=r.usage,c=a.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(o,h),i.bufferData(o,a,l),r.onUploadCallback(),a instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)u=i.HALF_FLOAT;else if(a instanceof Uint16Array)u=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=i.SHORT;else if(a instanceof Uint32Array)u=i.UNSIGNED_INT;else if(a instanceof Int32Array)u=i.INT;else if(a instanceof Int8Array)u=i.BYTE;else if(a instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,n));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,o,a){let l=o.array,c=o.updateRanges;if(i.bindBuffer(a,r),c.length===0)i.bufferSubData(a,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],p=c[u];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let p=c[u];i.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(s.buffer,t,n),s.version=t.version}}}}var ub=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,db=`#ifdef USE_ALPHAHASH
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
#endif`,pb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,mb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vb=`#ifdef USE_AOMAP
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
#endif`,_b=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,yb=`#ifdef USE_BATCHING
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
#endif`,xb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Sb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wb=`#ifdef USE_IRIDESCENCE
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
#endif`,Eb=`#ifdef USE_BUMPMAP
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
#endif`,Tb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Cb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Pb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ib=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Lb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Nb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Db=`#define PI 3.141592653589793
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
} // validated`,Fb=`vec3 transformedNormal = objectNormal;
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
#endif`,Bb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ob=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ub=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,kb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gb=`#ifdef USE_ENVMAP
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
#endif`,Hb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wb=`#ifdef USE_ENVMAP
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
#endif`,qb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xb=`#ifdef USE_ENVMAP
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
#endif`,jb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$b=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jb=`#ifdef USE_GRADIENTMAP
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
}`,Kb=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ew=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,nw=`#ifdef USE_ENVMAP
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
#endif`,iw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ow=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aw=`PhysicalMaterial material;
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
#endif`,lw=`uniform sampler2D dfgLUT;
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
}`,cw=`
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
#endif`,hw=`#if defined( RE_IndirectDiffuse )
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
#endif`,uw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,pw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_w=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xw=`#if defined( USE_POINTS_UV )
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
#endif`,Sw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,bw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ww=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ew=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tw=`#ifdef USE_MORPHTARGETS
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
#endif`,Aw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cw=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Iw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Nw=`#ifdef USE_NORMALMAP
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
#endif`,Dw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Fw=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Bw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ow=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Uw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kw=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ww=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qw=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jw=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yw=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$w=`float getShadowMask() {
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
}`,Zw=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jw=`#ifdef USE_SKINNING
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
#endif`,Kw=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qw=`#ifdef USE_SKINNING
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
#endif`,eE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,nE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,iE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sE=`#ifdef USE_TRANSMISSION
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
#endif`,rE=`#ifdef USE_TRANSMISSION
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
#endif`,oE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uE=`uniform sampler2D t2D;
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
}`,dE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pE=`uniform float backgroundBlurriness;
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
}`,fE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,gE=`#include <common>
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
}`,vE=`#if DEPTH_PACKING == 3200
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
}`,_E=`#define DISTANCE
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
}`,yE=`#define DISTANCE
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
}`,xE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,SE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ME=`uniform float scale;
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
}`,bE=`uniform vec3 diffuse;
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
}`,wE=`#include <common>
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
}`,EE=`uniform vec3 diffuse;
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
}`,TE=`#define LAMBERT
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
}`,AE=`#define LAMBERT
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
}`,CE=`#define MATCAP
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
}`,RE=`#define MATCAP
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
}`,PE=`#define NORMAL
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
}`,IE=`#define NORMAL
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
}`,LE=`#define PHONG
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
}`,NE=`#define PHONG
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
}`,DE=`#define STANDARD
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
}`,FE=`#define STANDARD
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
}`,BE=`#define TOON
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
}`,OE=`#define TOON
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
}`,UE=`uniform float size;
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
}`,zE=`uniform vec3 diffuse;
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
}`,kE=`#include <common>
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
}`,VE=`uniform vec3 color;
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
}`,GE=`uniform float rotation;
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
}`,HE=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:ub,alphahash_pars_fragment:db,alphamap_fragment:pb,alphamap_pars_fragment:fb,alphatest_fragment:mb,alphatest_pars_fragment:gb,aomap_fragment:vb,aomap_pars_fragment:_b,batching_pars_vertex:yb,batching_vertex:xb,begin_vertex:Sb,beginnormal_vertex:Mb,bsdfs:bb,iridescence_fragment:wb,bumpmap_pars_fragment:Eb,clipping_planes_fragment:Tb,clipping_planes_pars_fragment:Ab,clipping_planes_pars_vertex:Cb,clipping_planes_vertex:Rb,color_fragment:Pb,color_pars_fragment:Ib,color_pars_vertex:Lb,color_vertex:Nb,common:Db,defaultnormal_vertex:Fb,displacementmap_pars_vertex:Bb,displacementmap_vertex:Ob,emissivemap_fragment:Ub,emissivemap_pars_fragment:zb,colorspace_fragment:kb,colorspace_pars_fragment:Vb,envmap_fragment:Gb,envmap_common_pars_fragment:Hb,envmap_pars_fragment:Wb,envmap_pars_vertex:qb,envmap_physical_pars_fragment:nw,envmap_vertex:Xb,fog_vertex:jb,fog_pars_vertex:Yb,fog_fragment:$b,fog_pars_fragment:Zb,gradientmap_pars_fragment:Jb,lightmap_pars_fragment:Kb,lights_lambert_fragment:Qb,lights_lambert_pars_fragment:ew,lights_pars_begin:tw,lights_toon_fragment:iw,lights_toon_pars_fragment:sw,lights_phong_fragment:rw,lights_phong_pars_fragment:ow,lights_physical_fragment:aw,lights_physical_pars_fragment:lw,lights_fragment_begin:cw,lights_fragment_maps:hw,lights_fragment_end:uw,lightprobes_pars_fragment:dw,logdepthbuf_fragment:pw,logdepthbuf_pars_fragment:fw,logdepthbuf_pars_vertex:mw,logdepthbuf_vertex:gw,map_fragment:vw,map_pars_fragment:_w,map_particle_fragment:yw,map_particle_pars_fragment:xw,metalnessmap_fragment:Sw,metalnessmap_pars_fragment:Mw,morphinstance_vertex:bw,morphcolor_vertex:ww,morphnormal_vertex:Ew,morphtarget_pars_vertex:Tw,morphtarget_vertex:Aw,normal_fragment_begin:Cw,normal_fragment_maps:Rw,normal_pars_fragment:Pw,normal_pars_vertex:Iw,normal_vertex:Lw,normalmap_pars_fragment:Nw,clearcoat_normal_fragment_begin:Dw,clearcoat_normal_fragment_maps:Fw,clearcoat_pars_fragment:Bw,iridescence_pars_fragment:Ow,opaque_fragment:Uw,packing:zw,premultiplied_alpha_fragment:kw,project_vertex:Vw,dithering_fragment:Gw,dithering_pars_fragment:Hw,roughnessmap_fragment:Ww,roughnessmap_pars_fragment:qw,shadowmap_pars_fragment:Xw,shadowmap_pars_vertex:jw,shadowmap_vertex:Yw,shadowmask_pars_fragment:$w,skinbase_vertex:Zw,skinning_pars_vertex:Jw,skinning_vertex:Kw,skinnormal_vertex:Qw,specularmap_fragment:eE,specularmap_pars_fragment:tE,tonemapping_fragment:nE,tonemapping_pars_fragment:iE,transmission_fragment:sE,transmission_pars_fragment:rE,uv_pars_fragment:oE,uv_pars_vertex:aE,uv_vertex:lE,worldpos_vertex:cE,background_vert:hE,background_frag:uE,backgroundCube_vert:dE,backgroundCube_frag:pE,cube_vert:fE,cube_frag:mE,depth_vert:gE,depth_frag:vE,distance_vert:_E,distance_frag:yE,equirect_vert:xE,equirect_frag:SE,linedashed_vert:ME,linedashed_frag:bE,meshbasic_vert:wE,meshbasic_frag:EE,meshlambert_vert:TE,meshlambert_frag:AE,meshmatcap_vert:CE,meshmatcap_frag:RE,meshnormal_vert:PE,meshnormal_frag:IE,meshphong_vert:LE,meshphong_frag:NE,meshphysical_vert:DE,meshphysical_frag:FE,meshtoon_vert:BE,meshtoon_frag:OE,points_vert:UE,points_frag:zE,shadow_vert:kE,shadow_frag:VE,sprite_vert:GE,sprite_frag:HE},_e={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},Ei={basic:{uniforms:an([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:an([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:an([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:an([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:an([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:an([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:an([_e.points,_e.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:an([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:an([_e.common,_e.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:an([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:an([_e.sprite,_e.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distance:{uniforms:an([_e.common,_e.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distance_vert,fragmentShader:Ze.distance_frag},shadow:{uniforms:an([_e.lights,_e.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};Ei.physical={uniforms:an([Ei.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var nh={r:0,b:0,g:0},WE=new Ge,bv=new ke;function qE(i,e,t,n,s,r){let o=new Xe(0),a,l,c=s===!0?0:1,h=null,u=0,f=null;function p(v){let m=v.isScene===!0?v.background:null;if(m&&m.isTexture){let g=v.backgroundBlurriness>0;m=e.get(m,g)}return m}function d(v,m){v.getRGB(nh,Bp(i)),t.buffers.color.setClear(nh.r,nh.g,nh.b,m,r)}return{getClearColor:function(){return o},setClearColor:function(v,m=1){o.set(v),c=m,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(o,c)},render:function(v){let m=!1,g=p(v);g===null?d(o,c):g&&g.isColor&&(d(g,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,m){let g=p(m);g&&g.isCubeTexture?(l===void 0&&(l=new Vt(new kn(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:er(Ei.backgroundCube.uniforms),vertexShader:Ei.backgroundCube.vertexShader,fragmentShader:Ei.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(WE.makeRotationFromEuler(m.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(bv),l.material.toneMapped=st.getTransfer(g.colorSpace)!==mt,h===g&&u===g.version&&f===i.toneMapping||(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(a===void 0&&(a=new Vt(new ti(2,2),new xi({name:"BackgroundMaterial",uniforms:er(Ei.background.uniforms),vertexShader:Ei.background.vertexShader,fragmentShader:Ei.background.fragmentShader,side:Kr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=g,a.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,a.material.toneMapped=st.getTransfer(g.colorSpace)!==mt,g.matrixAutoUpdate===!0&&g.updateMatrix(),a.material.uniforms.uvTransform.value.copy(g.matrix),h===g&&u===g.version&&f===i.toneMapping||(a.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}}}function XE(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let _=[],y=[],x=[];for(let S=0;S<t;S++)_[S]=0,y[S]=0,x[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let _=0,y=g.length;_<y;_++)g[_]=0}function u(g){f(g,0)}function f(g,_){let y=r.newAttributes,x=r.enabledAttributes,S=r.attributeDivisors;y[g]=1,x[g]===0&&(i.enableVertexAttribArray(g),x[g]=1),S[g]!==_&&(i.vertexAttribDivisor(g,_),S[g]=_)}function p(){let g=r.newAttributes,_=r.enabledAttributes;for(let y=0,x=_.length;y<x;y++)_[y]!==g[y]&&(i.disableVertexAttribArray(y),_[y]=0)}function d(g,_,y,x,S,M,T){T===!0?i.vertexAttribIPointer(g,_,y,S,M):i.vertexAttribPointer(g,_,y,x,S,M)}function v(){m(),o=!0,r!==s&&(r=s,a(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(g,_,y,x,S){let M=!1,T=(function(R,D,C,G){let B=G.wireframe===!0,N=n[D.id];N===void 0&&(N={},n[D.id]=N);let z=R.isInstancedMesh===!0?R.id:0,k=N[z];k===void 0&&(k={},N[z]=k);let O=k[C.id];O===void 0&&(O={},k[C.id]=O);let U=O[B];return U===void 0&&(U=c(i.createVertexArray()),O[B]=U),U})(g,x,y,_);r!==T&&(r=T,a(r.object)),M=(function(R,D,C,G){let B=r.attributes,N=D.attributes,z=0,k=C.getAttributes();for(let O in k)if(k[O].location>=0){let U=B[O],q=N[O];if(q===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(q=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(q=R.instanceColor)),U===void 0||U.attribute!==q||q&&U.data!==q.data)return!0;z++}return r.attributesNum!==z||r.index!==G})(g,x,y,S),M&&(function(R,D,C,G){let B={},N=D.attributes,z=0,k=C.getAttributes();for(let O in k)if(k[O].location>=0){let U=N[O];U===void 0&&(O==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),O==="instanceColor"&&R.instanceColor&&(U=R.instanceColor));let q={};q.attribute=U,U&&U.data&&(q.data=U.data),B[O]=q,z++}r.attributes=B,r.attributesNum=z,r.index=G})(g,x,y,S),S!==null&&e.update(S,i.ELEMENT_ARRAY_BUFFER),(M||o)&&(o=!1,(function(R,D,C,G){h();let B=G.attributes,N=C.getAttributes(),z=D.defaultAttributeValues;for(let k in N){let O=N[k];if(O.location>=0){let U=B[k];if(U===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(U=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(U=R.instanceColor)),U!==void 0){let q=U.normalized,K=U.itemSize,Z=e.get(U);if(Z===void 0)continue;let de=Z.buffer,H=Z.type,he=Z.bytesPerElement,pe=H===i.INT||H===i.UNSIGNED_INT||U.gpuType===Gd;if(U.isInterleavedBufferAttribute){let ae=U.data,fe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,le=U.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let ye=0;ye<O.locationSize;ye++)f(O.location+ye,ae.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ye=0;ye<O.locationSize;ye++)u(O.location+ye);i.bindBuffer(i.ARRAY_BUFFER,de);for(let ye=0;ye<O.locationSize;ye++)d(O.location+ye,K/O.locationSize,H,q,fe*he,(le+K/O.locationSize*ye)*he,pe)}else{if(U.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)f(O.location+ae,U.meshPerAttribute);R.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ae=0;ae<O.locationSize;ae++)u(O.location+ae);i.bindBuffer(i.ARRAY_BUFFER,de);for(let ae=0;ae<O.locationSize;ae++)d(O.location+ae,K/O.locationSize,H,q,K*he,K/O.locationSize*ae*he,pe)}}else if(z!==void 0){let q=z[k];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(O.location,q);break;case 3:i.vertexAttrib3fv(O.location,q);break;case 4:i.vertexAttrib4fv(O.location,q);break;default:i.vertexAttrib1fv(O.location,q)}}}}p()})(g,_,y,x),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let _=n[g];for(let y in _){let x=_[y];for(let S in x){let M=x[S];for(let T in M)l(M[T].object),delete M[T];delete x[S]}}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let y in _){let x=_[y];for(let S in x){let M=x[S];for(let T in M)l(M[T].object),delete M[T];delete x[S]}}delete n[g.id]},releaseStatesOfObject:function(g){for(let _ in n){let y=n[_],x=g.isInstancedMesh===!0?g.id:0,S=y[x];if(S!==void 0){for(let M in S){let T=S[M];for(let R in T)l(T[R].object),delete T[R];delete S[M]}delete y[x],Object.keys(y).length===0&&delete n[_]}}},releaseStatesOfProgram:function(g){for(let _ in n){let y=n[_];for(let x in y){let S=y[x];if(S[g.id]===void 0)continue;let M=S[g.id];for(let T in M)l(M[T].object),delete M[T];delete S[g.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function jE(i,e,t){let n;this.setMode=function(s){n=s},this.render=function(s,r){i.drawArrays(n,s,r),t.update(r,n,1)},this.renderInstances=function(s,r,o){o!==0&&(i.drawArraysInstanced(n,s,r,o),t.update(r,n,o))},this.renderMultiDraw=function(s,r,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,r,0,o);let a=0;for(let l=0;l<o;l++)a+=r[l];t.update(a,n,1)}}function YE(i,e,t,n){let s;function r(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=r(o);a!==o&&(Fe("WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(h){return h===ns||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===bi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==ni&&h!==ts&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function $E(i){let e=this,t=null,n=0,s=!1,r=!1,o=new yn,a=new ke,l={value:null,needsUpdate:!1};function c(h,u,f,p){let d=h!==null?h.length:0,v=null;if(d!==0){if(v=l.value,p!==!0||v===null){let m=f+4*d,g=u.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,y=f;_!==d;++_,y+=4)o.copy(h[_]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,d=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!v)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=r?0:n,_=4*g,y=m.clippingState||null;l.value=y,y=c(p,u,_,f);for(let x=0;x!==_;++x)y[x]=t[x];m.clippingState=y,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=g}}}bv.set(-1,0,0,0,1,0,0,0,1);var Ia=class extends Rn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new ha(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new kn(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:er(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:Zs});r.uniforms.tEquirect.value=t;let o=new Vt(s,r),a=t.minFilter;return t.minFilter===As&&(t.minFilter=Gn),new Zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var ZE=new P,JE=new Xe,sh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Vt(new kn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=ZE}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(JE));let m=new Zr(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=iv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Lp(e))}_fromTexture(e,t){e.mapping===Ta||e.mapping===eo?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=nv(e,!1,!1),n=Math.log2(e)-3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=nv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Ta||e.mapping===eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=sv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=iv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=KE(),this._integrationMaterial=QE());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/16);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-3)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=eT());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function nv(i,e,t){return new Ia(i,{minFilter:As,generateMipmaps:e,type:bi,colorSpace:eh,depthBuffer:t})}function La(i,e,t){return new xi({name:i,uniforms:e,vertexShader:Ze.cube_vert,fragmentShader:t,side:on,blending:Zs,depthTest:!1,depthWrite:!1})}function KE(){return La("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function QE(){return La("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function eT(){return La("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function iv(){return La("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function sv(){return La("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function tT(i){let e=new WeakMap,t=new WeakMap,n=null;function s(a,l){return l===Wc?a.mapping=Ta:l===qc&&(a.mapping=eo),a}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(a,l=!1){return a==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===Wc||h===qc,f=h===Ta||h===eo;if(u||f){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new sh(i)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return u&&v&&v.height>0||f&&v&&(function(m){let g=0,_=6;for(let y=0;y<_;y++)m[y]!==void 0&&g++;return g===_})(v)?(n===null&&(n=new sh(i)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",o),p.texture):null}}}return c})(a):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Wc||h===qc){if(e.has(c))return s(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new Ia(u.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",r),s(f.texture,c.mapping)}return null}}}return c})(a)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function nT(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&$o("WebGLRenderer: "+n+" extension not supported."),s}}}function iT(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(h=>delete s[h]);function a(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",a),delete s[h.id],o.unregister(h);let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,p=0;if(f===void 0)return;let d=u!==null?u.array.length:f.array.length/3-1,v=new(f.count>=65535?sa:ia)(6*Math.ceil(d/3),1),m=v.array;if(u!==null){let _=u.array;p=u.version;for(let y=0,x=0;y<d;y+=3){let S=_[y+0],M=_[y+1],T=_[y+2];m[x++]=S,m[x++]=M,m[x++]=M,m[x++]=T,m[x++]=T,m[x++]=S}}else{p=f.version;for(let _=0,y=0;_<d;_+=3){let x=_+0,S=_+1,M=_+2;m[y++]=x,m[y++]=S,m[y++]=S,m[y++]=M,m[y++]=M,m[y++]=x}}v.version=p;let g=r.get(h);g&&e.remove(g),r.set(h,v)}return{get:function(h,u){return s[u.id]!==void 0||(u.addEventListener("dispose",a),s[u.id]=new WeakRef(u),o.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)},dispose:function(){for(let h in s){let u=s[h].deref();u!==void 0&&l(u)}}}}function sT(i,e,t){let n,s,r;this.setMode=function(o){n=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,a){i.drawElements(n,a,s,o*r),t.update(a,n,1)},this.renderInstances=function(o,a,l){l!==0&&(i.drawElementsInstanced(n,a,s,o*r,l),t.update(a,n,l))},this.renderMultiDraw=function(o,a,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,s,o,0,l);let c=0;for(let h=0;h<l;h++)c+=a[h];t.update(c,n,1)}}function rT(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,s){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=s*(t/3);break;case i.LINES:e.lines+=s*(t/2);break;case i.LINE_STRIP:e.lines+=s*(t-1);break;case i.LINE_LOOP:e.lines+=s*t;break;case i.POINTS:e.points+=s*t;break;default:Oe("WebGLInfo: Unknown draw mode:",n)}}}}function oT(i,e,t){let n=new WeakMap,s=new ft;return{update:function(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),d===!0&&(_=3);let y=o.attributes.position.count*_,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*x*4*h),M=new ta(S,y,x,h);M.type=ts,M.needsUpdate=!0;let T=4*_;for(let R=0;R<h;R++){let D=v[R],C=m[R],G=g[R],B=y*x*4*R;for(let N=0;N<D.count;N++){let z=N*T;f===!0&&(s.fromBufferAttribute(D,N),S[B+z+0]=s.x,S[B+z+1]=s.y,S[B+z+2]=s.z,S[B+z+3]=0),p===!0&&(s.fromBufferAttribute(C,N),S[B+z+4]=s.x,S[B+z+5]=s.y,S[B+z+6]=s.z,S[B+z+7]=0),d===!0&&(s.fromBufferAttribute(G,N),S[B+z+8]=s.x,S[B+z+9]=s.y,S[B+z+10]=s.z,S[B+z+11]=G.itemSize===4?s.w:1)}}u={count:h,texture:M,size:new ue(y,x)},n.set(o,u),o.addEventListener("dispose",function R(){M.dispose(),n.delete(o),o.removeEventListener("dispose",R)})}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let d=0;d<l.length;d++)f+=l[d];let p=o.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function aT(i,e,t,n,s){let r=new WeakMap;function o(a){let l=a.target;l.removeEventListener("dispose",o),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(a){let l=s.render.frame,c=a.geometry,h=e.get(a,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),r.get(a)!==l&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,l))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h},dispose:function(){r=new WeakMap}}}var lT={[Fd]:"LINEAR_TONE_MAPPING",[Bd]:"REINHARD_TONE_MAPPING",[Od]:"CINEON_TONE_MAPPING",[Ud]:"ACES_FILMIC_TONE_MAPPING",[kd]:"AGX_TONE_MAPPING",[Vd]:"NEUTRAL_TONE_MAPPING",[zd]:"CUSTOM_TONE_MAPPING"};function cT(i,e,t,n,s,r){let o=new Rn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new xt;h.setAttribute("position",new Le([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Le([0,2,0,0,2,0],2));let u=new Ac({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Vt(h,u),p=new kc(-1,1,1,-1,0,1),d,v=null,m=null,g=!1,_=null,y=[],x=!1;this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),l!==null&&l.setSize(S,M);for(let T=0;T<y.length;T++){let R=y[T];R.setSize&&R.setSize(S,M)}},this.setEffects=function(S){y=S,x=y.length>0&&y[0].isRenderPass===!0;let M=o.width,T=o.height;y.length>0&&a===null&&(a=new Rn(M,T,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Rn(M,T,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(D=>D.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&c===null&&(c=new es(M,T),r===!0&&(c.format=Rs,c.type=Js)),o.dispose(),o.depthTexture=R?c:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let D=0;D<y.length;D++){let C=y[D];C.setSize&&C.setSize(M,T),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,M){if(g||S.toneMapping===Mi&&y.length===0)return!1;if(_=M,M!==null){let T=M.width,R=M.height;o.width===T&&o.height===R||this.setSize(T,R)}return x===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=Mi,!0},this.hasRenderPass=function(){return x},this.end=function(S,M){S.toneMapping=d,g=!0;let T=o,R=a;for(let D=0;D<y.length;D++){let C=y[D];C.enabled!==!1&&(C.render(S,R,T,M),C.needsSwap!==!1&&(T=R,R=R===a?l:a))}if(v!==S.outputColorSpace||m!==S.toneMapping){v=S.outputColorSpace,m=S.toneMapping,u.defines={},st.getTransfer(v)===mt&&(u.defines.SRGB_TRANSFER="");let D=lT[m];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(_),S.render(f,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var wv=new mn,Ev=new es(1,1),Tv=new ua(1),Av=new ta,Cv=new oc,Rv=new ha,rv=[],ov=[],av=new Float32Array(16),lv=new Float32Array(9),cv=new Float32Array(4);function ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=rv[s];if(r===void 0&&(r=new Float32Array(s),rv[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Gt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ht(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function oh(i,e){let t=ov[e];t===void 0&&(t=new Int32Array(e),ov[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function hT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function uT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2fv(this.addr,e),Ht(t,e)}}function dT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Gt(t,e))return;i.uniform3fv(this.addr,e),Ht(t,e)}}function pT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4fv(this.addr,e),Ht(t,e)}}function fT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;cv.set(n),i.uniformMatrix2fv(this.addr,!1,cv),Ht(t,n)}}function mT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;lv.set(n),i.uniformMatrix3fv(this.addr,!1,lv),Ht(t,n)}}function gT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Gt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ht(t,e)}else{if(Gt(t,n))return;av.set(n),i.uniformMatrix4fv(this.addr,!1,av),Ht(t,n)}}function vT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _T(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2iv(this.addr,e),Ht(t,e)}}function yT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3iv(this.addr,e),Ht(t,e)}}function xT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4iv(this.addr,e),Ht(t,e)}}function ST(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function MT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Gt(t,e))return;i.uniform2uiv(this.addr,e),Ht(t,e)}}function bT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Gt(t,e))return;i.uniform3uiv(this.addr,e),Ht(t,e)}}function wT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Gt(t,e))return;i.uniform4uiv(this.addr,e),Ht(t,e)}}function ah(i){return i.version===0&&(i.compareFunction=Cp,i.needsUpdate=!0),i}function ET(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_2D_SHADOW?ah(Ev):wv,t.setTexture2D(e||r,s)}function TT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Cv,s)}function AT(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_CUBE_SHADOW?ah(Tv):Rv,t.setTextureCube(e||r,s)}function CT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Av,s)}function RT(i){switch(i){case 5126:return hT;case 35664:return uT;case 35665:return dT;case 35666:return pT;case 35674:return fT;case 35675:return mT;case 35676:return gT;case 5124:case 35670:return vT;case 35667:case 35671:return _T;case 35668:case 35672:return yT;case 35669:case 35673:return xT;case 5125:return ST;case 36294:return MT;case 36295:return bT;case 36296:return wT;case 35678:case 36198:case 36298:case 36306:case 35682:return ET;case 35679:case 36299:case 36307:return TT;case 35680:case 36300:case 36308:case 36293:return AT;case 36289:case 36303:case 36311:case 36292:return CT}}function PT(i,e){i.uniform1fv(this.addr,e)}function IT(i,e){let t=ro(e,this.size,2);i.uniform2fv(this.addr,t)}function LT(i,e){let t=ro(e,this.size,3);i.uniform3fv(this.addr,t)}function NT(i,e){let t=ro(e,this.size,4);i.uniform4fv(this.addr,t)}function DT(i,e){let t=ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function FT(i,e){let t=ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function BT(i,e){let t=ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function OT(i,e){i.uniform1iv(this.addr,e)}function UT(i,e){i.uniform2iv(this.addr,e)}function zT(i,e){i.uniform3iv(this.addr,e)}function kT(i,e){i.uniform4iv(this.addr,e)}function VT(i,e){i.uniform1uiv(this.addr,e)}function GT(i,e){i.uniform2uiv(this.addr,e)}function HT(i,e){i.uniform3uiv(this.addr,e)}function WT(i,e){i.uniform4uiv(this.addr,e)}function qT(i,e,t){let n=this.cache,s=e.length,r=oh(t,s),o;Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r)),o=this.type===i.SAMPLER_2D_SHADOW?ah(Ev):wv;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function XT(i,e,t){let n=this.cache,s=e.length,r=oh(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Cv,r[o])}function jT(i,e,t){let n=this.cache,s=e.length,r=oh(t,s),o;Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r)),o=this.type===i.SAMPLER_CUBE_SHADOW?ah(Tv):Rv;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function YT(i,e,t){let n=this.cache,s=e.length,r=oh(t,s);Gt(n,r)||(i.uniform1iv(this.addr,r),Ht(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Av,r[o])}function $T(i){switch(i){case 5126:return PT;case 35664:return IT;case 35665:return LT;case 35666:return NT;case 35674:return DT;case 35675:return FT;case 35676:return BT;case 5124:case 35670:return OT;case 35667:case 35671:return UT;case 35668:case 35672:return zT;case 35669:case 35673:return kT;case 5125:return VT;case 36294:return GT;case 36295:return HT;case 36296:return WT;case 35678:case 36198:case 36298:case 36306:case 35682:return qT;case 35679:case 36299:case 36307:return XT;case 35680:case 36300:case 36308:case 36293:return jT;case 36289:case 36303:case 36311:case 36292:return YT}}var Xp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=RT(t.type)}},jp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$T(t.type)}},Yp=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Wp=/(\w+)(\])?(\[|\.)?/g;function hv(i,e){i.seq.push(e),i.map[e.id]=e}function ZT(i,e,t){let n=i.name,s=n.length;for(Wp.lastIndex=0;;){let r=Wp.exec(n),o=Wp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===s){hv(t,c===void 0?new Xp(a,i,e):new jp(a,i,e));break}{let h=t.map[a];h===void 0&&(h=new Yp(a),hv(t,h)),t=h}}}var so=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o);ZT(a,e.getUniformLocation(t,a.name),this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function uv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var JT=0;function KT(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var dv=new ke;function QT(i){st._getMatrix(dv,st.workingColorSpace,i);let e=`mat3( ${dv.elements.map(t=>t.toFixed(4))} )`;switch(st.getTransfer(i)){case Ep:return[e,"LinearTransferOETF"];case mt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function pv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+KT(i.getShaderSource(e),o)}return s}function eA(i,e){let t=QT(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var tA={[Fd]:"Linear",[Bd]:"Reinhard",[Od]:"Cineon",[Ud]:"ACESFilmic",[kd]:"AgX",[Vd]:"Neutral",[zd]:"Custom"};function nA(i,e){let t=tA[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var ih=new P;function iA(){return st.getLuminanceCoefficients(ih),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${ih.x.toFixed(4)}, ${ih.y.toFixed(4)}, ${ih.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Pa).join(`
`)}function rA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function oA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Pa(i){return i!==""}function fv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function mv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var aA=/^[ \t]*#include +<([\w\d./]+)>/gm;function $p(i){return i.replace(aA,lA)}function lA(i,e){let t=Ze[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return $p(t)}var cA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gv(i){return i.replace(cA,hA)}function hA(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function vv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var uA={[wa]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function dA(i){return uA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var pA={[eo]:"ENVMAP_MODE_REFRACTION"};function fA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":pA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mA={[w0]:"ENVMAP_BLENDING_MULTIPLY",[E0]:"ENVMAP_BLENDING_MIX",[T0]:"ENVMAP_BLENDING_ADD"};function gA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mA[i.combine]||"ENVMAP_BLENDING_NONE"}function vA(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=dA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=fA(t),u=gA(t),f=sA(t),p=rA(r),d=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pa).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Pa).join(`
`),m.length>0&&(m+=`
`)):(v=[vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Pa).join(`
`),m=[vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mi?"#define TONE_MAPPING":"",t.toneMapping!==Mi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==Mi?nA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,eA("linearToOutputTexel",t.outputColorSpace),iA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Pa).join(`
`)),o=$p(o),o=fv(o,t),o=mv(o,t),a=$p(a),a=fv(a,t),a=mv(a,t),o=gv(o),a=gv(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Rp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Rp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,y=g+m+a,x=uv(s,s.VERTEX_SHADER,_),S=uv(s,s.FRAGMENT_SHADER,y);function M(C){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(x)||"",N=s.getShaderInfoLog(S)||"",z=G.trim(),k=B.trim(),O=N.trim(),U=!0,q=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,S);else{let K=pv(s,x,"vertex"),Z=pv(s,S,"fragment");Oe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+K+`
`+Z)}else z!==""?Fe("WebGLProgram: Program Info Log:",z):k!==""&&O!==""||(q=!1);q&&(C.diagnostics={runnable:U,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(x),s.deleteShader(S),T=new so(s,d),R=oA(s,d)}let T,R;s.attachShader(d,x),s.attachShader(d,S),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d),this.getUniforms=function(){return T===void 0&&M(this),T},this.getAttributes=function(){return R===void 0&&M(this),R};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(d,37297)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=JT++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=S,this}var _A=0,Zp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Jp(e),t.set(e,n)),n}},Jp=class{constructor(e){this.id=_A++,this.code=e,this.usedTimes=0}};function yA(i){return i===Ks||i===Kc||i===Qc}function xA(i,e,t,n,s,r){let o=new kr,a=new Zp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,m,g,_,y){let x=g.fog,S=_.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?g.environment:null,T=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,R=e.get(d.envMap||M,T),D=f[d.type],C=n.precision;d.precision!==null&&(C=n.getMaxPrecision(d.precision),C!==d.precision&&Fe("WebGLProgram.getParameters:",d.precision,"not supported, using",C,"instead."));let G=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,B=G!==void 0?G.length:0,N,z,k,O,U=0;if(S.morphAttributes.position!==void 0&&(U=1),S.morphAttributes.normal!==void 0&&(U=2),S.morphAttributes.color!==void 0&&(U=3),D){let Lt=Ei[D];N=Lt.vertexShader,z=Lt.fragmentShader}else{N=d.vertexShader,z=d.fragmentShader;let Lt=a.getVertexShaderStage(d),nn=a.getFragmentShaderStage(d);a.update(d,Lt,nn),k=Lt.id,O=nn.id}let q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),Z=_.isInstancedMesh===!0,de=_.isBatchedMesh===!0,H=!!d.map,he=!!d.matcap,pe=!!R,ae=pe&&R.isPMREMTexture===!0,fe=!!d.aoMap,le=!!d.lightMap,ye=!!d.bumpMap&&d.wireframe===!1,ve=!!d.normalMap,ne=!!d.displacementMap,Y=!!d.emissiveMap,se=!!d.metalnessMap,I=!!d.roughnessMap,te=d.anisotropy>0,E=d.clearcoat>0,b=d.diffuseRoughness>0,L=d.dispersion>0,j=d.retroreflectivity>0,X=d.iridescence>0,Q=d.sheen>0,oe=d.transmission>0,F=te&&!!d.anisotropyMap,re=E&&!!d.clearcoatMap,ge=E&&!!d.clearcoatNormalMap,Se=E&&!!d.clearcoatRoughnessMap,ce=b&&!!d.diffuseRoughnessMap,We=X&&!!d.iridescenceMap,be=X&&!!d.iridescenceThicknessMap,Ae=Q&&!!d.sheenColorMap,dt=Q&&!!d.sheenRoughnessMap,rt=!!d.specularMap,xe=!!d.specularColorMap,Ne=!!d.specularIntensityMap,$e=oe&&!!d.transmissionMap,It=oe&&!!d.thicknessMap,pt=!!d.gradientMap,Et=!!d.alphaMap,Tt=d.alphaTest>0,Re=!!d.alphaHash,tt=!!d.extensions,Qe=Mi;d.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(Qe=i.toneMapping));let tn=ae?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Xt={shaderID:D,shaderType:d.type,shaderName:d.name,vertexShader:N,fragmentShader:z,defines:d.defines,customVertexShaderID:k,customFragmentShaderID:O,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:C,batching:de,batchingColor:de&&_._colorsTexture!==null,instancing:Z,instancingColor:Z&&_.instanceColor!==null,instancingMorph:Z&&_.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:st.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:H,matcap:he,envMap:pe,envMapMode:pe&&R.mapping,envMapPMREM:ae,envMapMaxLod:ae?tn.length-1:null,envMapSize:ae?tn[0].width:null,aoMap:fe,lightMap:le,bumpMap:ye,normalMap:ve,displacementMap:ne,emissiveMap:Y,normalMapObjectSpace:ve&&d.normalMapType===O0,normalMapTangentSpace:ve&&d.normalMapType===wp,packedNormalMap:ve&&d.normalMapType===wp&&yA(d.normalMap.format),metalnessMap:se,roughnessMap:I,anisotropy:te,anisotropyMap:F,clearcoat:E,clearcoatMap:re,clearcoatNormalMap:ge,clearcoatRoughnessMap:Se,diffuseRoughness:b,diffuseRoughnessMap:ce,dispersion:L,retroreflection:j,iridescence:X,iridescenceMap:We,iridescenceThicknessMap:be,sheen:Q,sheenColorMap:Ae,sheenRoughnessMap:dt,specularMap:rt,specularColorMap:xe,specularIntensityMap:Ne,transmission:oe,transmissionMap:$e,thicknessMap:It,gradientMap:pt,opaque:d.transparent===!1&&d.blending===Ea&&d.alphaToCoverage===!1,alphaMap:Et,alphaTest:Tt,alphaHash:Re,combine:d.combine,mapUv:H&&p(d.map.channel),aoMapUv:fe&&p(d.aoMap.channel),lightMapUv:le&&p(d.lightMap.channel),bumpMapUv:ye&&p(d.bumpMap.channel),normalMapUv:ve&&p(d.normalMap.channel),displacementMapUv:ne&&p(d.displacementMap.channel),emissiveMapUv:Y&&p(d.emissiveMap.channel),metalnessMapUv:se&&p(d.metalnessMap.channel),roughnessMapUv:I&&p(d.roughnessMap.channel),anisotropyMapUv:F&&p(d.anisotropyMap.channel),clearcoatMapUv:re&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:ge&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ce&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:We&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:be&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:dt&&p(d.sheenRoughnessMap.channel),specularMapUv:rt&&p(d.specularMap.channel),specularColorMapUv:xe&&p(d.specularColorMap.channel),specularIntensityMapUv:Ne&&p(d.specularIntensityMap.channel),transmissionMapUv:$e&&p(d.transmissionMap.channel),thicknessMapUv:It&&p(d.thicknessMap.channel),alphaMapUv:Et&&p(d.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(ve||te),vertexNormals:!!S.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!S.attributes.uv&&(H||Et),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||S.attributes.normal===void 0&&ve===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:U,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:y.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:Qe,decodeVideoTexture:H&&d.map.isVideoTexture===!0&&st.getTransfer(d.map.colorSpace)===mt,decodeVideoTextureEmissive:Y&&d.emissiveMap.isVideoTexture===!0&&st.getTransfer(d.emissiveMap.colorSpace)===mt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Si,flipSided:d.side===on,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:tt&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&d.extensions.multiDraw===!0||de)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Xt.vertexUv1s=l.has(1),Xt.vertexUv2s=l.has(2),Xt.vertexUv3s=l.has(3),l.clear(),Xt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let m in d.defines)v.push(m),v.push(d.defines[m]);return d.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapPMREM),m.push(g.envMapMaxLod),m.push(g.envMapSize),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.diffuseRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.numSunLights),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numSunLightShadows),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.numLightProbeGrids),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(v,d),(function(m,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.diffuseRoughness&&o.enable(25),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),m.push(o.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],m;if(v){let g=Ei[v];m=Q0.clone(g.uniforms)}else m=d.uniforms;return m},acquireProgram:function(d,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new vA(i,v,d,s),c.push(m),h.set(v,m)),m},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){a.remove(d)},programs:c,dispose:function(){a.dispose()}}}function SA(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function MA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _v(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function yv(){let i=[],e=0,t=[],n=[],s=[];function r(a){let l=0;return a.isInstancedMesh&&(l+=2),a.isSkinnedMesh&&(l+=1),l}function o(a,l,c,h,u,f){let p=i[e];return p===void 0?(p={id:a.id,object:a,geometry:l,material:c,materialVariant:r(a),groupOrder:h,renderOrder:a.renderOrder,z:u,group:f},i[e]=p):(p.id=a.id,p.object=a,p.geometry=l,p.material=c,p.materialVariant=r(a),p.groupOrder=h,p.renderOrder=a.renderOrder,p.z=u,p.group=f),e++,p}return{opaque:t,transmissive:n,transparent:s,init:function(){e=0,t.length=0,n.length=0,s.length=0},push:function(a,l,c,h,u,f,p){p.reversedDepth===!0&&(u=-u);let d=o(a,l,c,h,u,f);c.transmission>0?n.push(d):c.transparent===!0?s.push(d):t.push(d)},unshift:function(a,l,c,h,u,f){let p=o(a,l,c,h,u,f);c.transmission>0?n.unshift(p):c.transparent===!0?s.unshift(p):t.unshift(p)},finish:function(){for(let a=e,l=i.length;a<l;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,l){t.length>1&&t.sort(a||MA),n.length>1&&n.sort(l||_v),s.length>1&&s.sort(l||_v)}}}function bA(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),s;return n===void 0?(s=new yv,i.set(e,[s])):t>=n.length?(s=new yv,n.push(s)):s=n[t],s},dispose:function(){i=new WeakMap}}}function wA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new Xe};break;case"SpotLight":t={position:new P,direction:new P,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new P,halfWidth:new P,halfHeight:new P}}return i[e.id]=t,t}}}function EA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ue,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var TA=0;function AA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function CA(i){let e=new wA,t=EA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new P);let s=new P,r=new Ge,o=new Ge;return{setup:function(a){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,f=0,p=0,d=0,v=0,m=0,g=0,_=0,y=0,x=0,S=0,M=0,T=0,R=0;a.sort(AA);for(let C=0,G=a.length;C<G;C++){let B=a[C],N=B.color,z=B.intensity,k=B.distance,O=null;if(B.shadow&&B.shadow.map&&(O=B.shadow.map.texture.format===Ks?B.shadow.map.texture:B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)l+=N.r*z,c+=N.g*z,h+=N.b*z;else if(B.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(B.sh.coefficients[U],z);R++}else if(B.isSunLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let q=B.shadow,K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[f]=K,n.sunShadowMap[f]=O;let Z=q.getViewportCount();for(let de=0;de<Z;de++)n.sunShadowMatrix[p+de]=q.getMatrix(de),n.sunShadowCascade[p+de]=q._cascadeData[de];p+=Z,f++}n.sun[u]=U,u++}else if(B.isDirectionalLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let q=B.shadow,K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=B.shadow.matrix,y++}n.directional[d]=U,d++}else if(B.isSpotLight){let U=e.get(B);U.position.setFromMatrixPosition(B.matrixWorld),U.color.copy(N).multiplyScalar(z),U.distance=k,U.coneCos=Math.cos(B.angle),U.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),U.decay=B.decay,n.spot[m]=U;let q=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,q.updateMatrices(B),B.castShadow&&T++),n.spotLightMatrix[m]=q.matrix,B.castShadow){let K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.spotShadow[m]=K,n.spotShadowMap[m]=O,S++}m++}else if(B.isRectAreaLight){let U=e.get(B);U.color.copy(N).multiplyScalar(z),U.halfWidth.set(.5*B.width,0,0),U.halfHeight.set(0,.5*B.height,0),n.rectArea[g]=U,g++}else if(B.isPointLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),U.distance=B.distance,U.decay=B.decay,B.castShadow){let q=B.shadow,K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=B.shadow.matrix,x++}n.point[v]=U,v++}else if(B.isHemisphereLight){let U=e.get(B);U.skyColor.copy(B.color).multiplyScalar(z),U.groundColor.copy(B.groundColor).multiplyScalar(z),n.hemi[_]=U,_++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let D=n.hash;D.sunLength===u&&D.directionalLength===d&&D.pointLength===v&&D.spotLength===m&&D.rectAreaLength===g&&D.hemiLength===_&&D.numSunShadows===f&&D.numDirectionalShadows===y&&D.numPointShadows===x&&D.numSpotShadows===S&&D.numSpotMaps===M&&D.numLightProbes===R||(n.sun.length=u,n.directional.length=d,n.spot.length=m,n.rectArea.length=g,n.point.length=v,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=R,D.sunLength=u,D.directionalLength=d,D.pointLength=v,D.spotLength=m,D.rectAreaLength=g,D.hemiLength=_,D.numSunShadows=f,D.numDirectionalShadows=y,D.numPointShadows=x,D.numSpotShadows=S,D.numSpotMaps=M,D.numLightProbes=R,n.version=TA++)},setupView:function(a,l){let c=0,h=0,u=0,f=0,p=0,d=0,v=l.matrixWorldInverse;for(let m=0,g=a.length;m<g;m++){let _=a[m];if(_.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),c++}else if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),h++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),f++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(_.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(.5*_.width,0,0),y.halfHeight.set(0,.5*_.height,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),u++}else if(_.isHemisphereLight){let y=n.hemi[d];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),d++}}},state:n}}function xv(i){let e=new CA(i),t=[],n=[],s=[],r={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(o){r.camera=o,t.length=0,n.length=0,s.length=0},state:r,setupLights:function(){e.setup(t),s.sort((o,a)=>o.priority-a.priority||o.id-a.id)},setupLightsView:function(o){e.setupView(t,o)},pushLight:function(o){o.isLightProbeGrid?s.push(o):t.push(o)},pushShadow:function(o){n.push(o)}}}function RA(i){let e=new WeakMap;return{get:function(t,n=0){let s=e.get(t),r;return s===void 0?(r=new xv(i),e.set(t,[r])):n>=s.length?(r=new xv(i),s.push(r)):r=s[n],r},dispose:function(){e=new WeakMap}}}var PA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IA=`uniform sampler2D shadow_pass;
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
}`,LA=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],NA=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],Sv=new Ge,Ra=new P,qp=new P;function DA(i,e,t){let n=new bs,s=new ue,r=new ue,o=new ft,a=new Cc,l=new Rc,c={},h=t.maxTextureSize,u={[Kr]:on,[on]:Kr,[Si]:Si},f=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ue},radius:{value:4}},vertexShader:PA,fragmentShader:IA}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new xt;d.setAttribute("position",new On(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Vt(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wa;let g=this.type;function _(M,T){let R=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Rn(s.x,s.y,{format:Ks,type:bi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,R,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,R,p,v,null)}function y(M,T,R,D){let C=null,G=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)C=G;else if(C=R.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let B=C.uuid,N=T.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let k=z[N];k===void 0&&(k=C.clone(),z[N]=k,T.addEventListener("dispose",S)),C=k}return C.visible=T.visible,C.wireframe=T.wireframe,C.side=D===Jr?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:u[T.side],C.alphaMap=T.alphaMap,C.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,C.map=T.map,C.clipShadows=T.clipShadows,C.clippingPlanes=T.clippingPlanes,C.clipIntersection=T.clipIntersection,C.displacementMap=T.displacementMap,C.displacementScale=T.displacementScale,C.displacementBias=T.displacementBias,C.wireframeLinewidth=T.wireframeLinewidth,C.linewidth=T.linewidth,R.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(i.properties.get(C).light=R),C}function x(M,T,R,D,C,G){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&G===Jr)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let N=e.update(M),z=M.material;if(Array.isArray(z)){let k=N.groups;for(let O=0,U=k.length;O<U;O++){let q=k[O],K=z[q.materialIndex];if(K&&K.visible){let Z=y(M,K,D,G);M.onBeforeShadow(i,M,T,R,N,Z,q),i.renderBufferDirect(R,null,N,Z,M,q),M.onAfterShadow(i,M,T,R,N,Z,q)}}}else if(z.visible){let k=y(M,z,D,G);M.onBeforeShadow(i,M,T,R,N,k,null),i.renderBufferDirect(R,null,N,k,M,null),M.onAfterShadow(i,M,T,R,N,k,null)}}let B=M.children;for(let N=0,z=B.length;N<z;N++)x(B[N],T,R,D,C,G)}function S(M){M.target.removeEventListener("dispose",S);for(let T in c){let R=c[T],D=M.target.uuid;D in R&&(R[D].dispose(),delete R[D])}}this.render=function(M,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===i0&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wa);let D=i.getRenderTarget(),C=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Zs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let N=g!==this.type;N&&T.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=M.length;z<k;z++){let O=M[z],U=O.shadow;if(U===void 0){Fe("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let q=U.getFrameExtents();s.multiply(q),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,U.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=K,U.map===null||N===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Jr){if(O.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Rn(s.x,s.y,{format:Ks,type:bi,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new es(s.x,s.y,ts),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=to,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ts,U.map.depthTexture.magFilter=Ts}else O.isPointLight?(U.map=new Ia(s.x),U.map.depthTexture=new ua(s.x,Cs)):(U.map=new Rn(s.x,s.y),U.map.depthTexture=new es(s.x,s.y,Cs)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=to,this.type===wa?(U.map.depthTexture.compareFunction=K?Ap:Tp,U.map.depthTexture.minFilter=Gn,U.map.depthTexture.magFilter=Gn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ts,U.map.depthTexture.magFilter=Ts);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===s.x&&U.map.height===s.y||U.map.setSize(s.x,s.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,R);let de=4294967294&U.camera.layers.mask?U.camera.layers:R.layers;for(let H=0;H<Z;H++){let he=U.getCamera(H);if(O.isPointLight){let pe=U.camera,ae=U.matrix,fe=O.distance||pe.far;fe!==pe.far&&(pe.far=fe,pe.updateProjectionMatrix()),Ra.setFromMatrixPosition(O.matrixWorld),pe.position.copy(Ra),qp.copy(pe.position),qp.add(LA[H]),pe.up.copy(NA[H]),pe.lookAt(qp),pe.updateMatrixWorld(),ae.makeTranslation(-Ra.x,-Ra.y,-Ra.z),Sv.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Sv,pe.coordinateSystem,pe.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,H),i.clear();else{H===0&&(i.setRenderTarget(U.map),i.clear());let pe=U.getViewport(H);o.set(r.x*pe.x,r.y*pe.y,r.x*pe.z,r.y*pe.w),B.viewport(o)}n=U.getFrustum(H),x(T,R,he,O,de,this.type)}U.isPointLightShadow!==!0&&this.type===Jr&&_(U,R),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(D,C,G)}}function FA(i,e){let t=new function(){let I=!1,te=new ft,E=null,b=new ft(0,0,0,0);return{setMask:function(L){E===L||I||(i.colorMask(L,L,L,L),E=L)},setLocked:function(L){I=L},setClear:function(L,j,X,Q,oe){oe===!0&&(L*=Q,j*=Q,X*=Q),te.set(L,j,X,Q),b.equals(te)===!1&&(i.clearColor(L,j,X,Q),b.copy(te))},reset:function(){I=!1,E=null,b.set(-1,0,0,0)}}},n=new function(){let I=!1,te=!1,E=null,b=null,L=null;return{setReversed:function(j){if(te!==j){let X=e.get("EXT_clip_control");j?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),te=j;let Q=L;L=null,this.setClear(Q)}},getReversed:function(){return te},setTest:function(j){j?ae(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(j){E===j||I||(i.depthMask(j),E=j)},setFunc:function(j){if(te&&(j=X0[j]),b!==j){switch(j){case Cd:i.depthFunc(i.NEVER);break;case Rd:i.depthFunc(i.ALWAYS);break;case Pd:i.depthFunc(i.LESS);break;case Hc:i.depthFunc(i.LEQUAL);break;case Id:i.depthFunc(i.EQUAL);break;case Ld:i.depthFunc(i.GEQUAL);break;case Nd:i.depthFunc(i.GREATER);break;case Dd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}b=j}},setLocked:function(j){I=j},setClear:function(j){L!==j&&(L=j,te&&(j=1-j),i.clearDepth(j))},reset:function(){I=!1,E=null,b=null,L=null,te=!1}}},s=new function(){let I=!1,te=null,E=null,b=null,L=null,j=null,X=null,Q=null,oe=null;return{setTest:function(F){I||(F?ae(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(F){te===F||I||(i.stencilMask(F),te=F)},setFunc:function(F,re,ge){E===F&&b===re&&L===ge||(i.stencilFunc(F,re,ge),E=F,b=re,L=ge)},setOp:function(F,re,ge){j===F&&X===re&&Q===ge||(i.stencilOp(F,re,ge),j=F,X=re,Q=ge)},setLocked:function(F){I=F},setClear:function(F){oe!==F&&(i.clearStencil(F),oe=F)},reset:function(){I=!1,te=null,E=null,b=null,L=null,j=null,X=null,Q=null,oe=null}}},r={},o=new WeakMap,a={},l={},c={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,_=null,y=null,x=null,S=new Xe(0,0,0),M=0,T=!1,R=null,D=null,C=null,G=null,B=null,N=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=k>=2);let U=null,q={},K=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),de=new ft().fromArray(K),H=new ft().fromArray(Z);function he(I,te,E,b){let L=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<E;X++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(te+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return j}let pe={};function ae(I){a[I]!==!0&&(i.enable(I),a[I]=!0)}function fe(I){a[I]!==!1&&(i.disable(I),a[I]=!1)}pe[i.TEXTURE_2D]=he(i.TEXTURE_2D,i.TEXTURE_2D,1),pe[i.TEXTURE_CUBE_MAP]=he(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[i.TEXTURE_2D_ARRAY]=he(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),pe[i.TEXTURE_3D]=he(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),s.setClear(0),ae(i.DEPTH_TEST),n.setFunc(Hc),ne(!1),Y(wd),ae(i.CULL_FACE),ve(Zs);let le={[Qr]:i.FUNC_ADD,[r0]:i.FUNC_SUBTRACT,[o0]:i.FUNC_REVERSE_SUBTRACT};le[a0]=i.MIN,le[l0]=i.MAX;let ye={[c0]:i.ZERO,[h0]:i.ONE,[u0]:i.SRC_COLOR,[p0]:i.SRC_ALPHA,[y0]:i.SRC_ALPHA_SATURATE,[v0]:i.DST_COLOR,[m0]:i.DST_ALPHA,[d0]:i.ONE_MINUS_SRC_COLOR,[f0]:i.ONE_MINUS_SRC_ALPHA,[_0]:i.ONE_MINUS_DST_COLOR,[g0]:i.ONE_MINUS_DST_ALPHA,[x0]:i.CONSTANT_COLOR,[S0]:i.ONE_MINUS_CONSTANT_COLOR,[M0]:i.CONSTANT_ALPHA,[b0]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(I,te,E,b,L,j,X,Q,oe,F){if(I!==Zs){if(p===!1&&(ae(i.BLEND),p=!0),I===s0)L=L||te,j=j||E,X=X||b,te===v&&L===_||(i.blendEquationSeparate(le[te],le[L]),v=te,_=L),E===m&&b===g&&j===y&&X===x||(i.blendFuncSeparate(ye[E],ye[b],ye[j],ye[X]),m=E,g=b,y=j,x=X),Q.equals(S)!==!1&&oe===M||(i.blendColor(Q.r,Q.g,Q.b,oe),S.copy(Q),M=oe),d=I,T=!1;else if(I!==d||F!==T){if(v===Qr&&_===Qr||(i.blendEquation(i.FUNC_ADD),v=Qr,_=Qr),F)switch(I){case Ea:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ed:i.blendFunc(i.ONE,i.ONE);break;case Td:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ad:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Oe("WebGLState: Invalid blending: ",I)}else switch(I){case Ea:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ed:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Td:Oe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ad:Oe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Oe("WebGLState: Invalid blending: ",I)}m=null,g=null,y=null,x=null,S.set(0,0,0),M=0,d=I,T=F}}else p===!0&&(fe(i.BLEND),p=!1)}function ne(I){R!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),R=I)}function Y(I){I!==t0?(ae(i.CULL_FACE),I!==D&&(I===wd?i.cullFace(i.BACK):I===n0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),D=I}function se(I,te,E){I?(ae(i.POLYGON_OFFSET_FILL),G===te&&B===E||(G=te,B=E,n.getReversed()&&(te=-te,E=-E),i.polygonOffset(te,E))):fe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:s},enable:ae,disable:fe,bindFramebuffer:function(I,te){return c[I]!==te&&(i.bindFramebuffer(I,te),c[I]=te,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=te),!0)},drawBuffers:function(I,te){let E=u,b=!1;if(I){E=h.get(te),E===void 0&&(E=[],h.set(te,E));let L=I.textures;if(E.length!==L.length||E[0]!==i.COLOR_ATTACHMENT0){for(let j=0,X=L.length;j<X;j++)E[j]=i.COLOR_ATTACHMENT0+j;E.length=L.length,b=!0}}else E[0]!==i.BACK&&(E[0]=i.BACK,b=!0);b&&i.drawBuffers(E)},useProgram:function(I){return f!==I&&(i.useProgram(I),f=I,!0)},setBlending:ve,setMaterial:function(I,te){I.side===Si?fe(i.CULL_FACE):ae(i.CULL_FACE);let E=I.side===on;te&&(E=!E),ne(E),I.blending===Ea&&I.transparent===!1?ve(Zs):ve(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let b=I.stencilWrite;s.setTest(b),b&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),se(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ne,setCullFace:Y,setLineWidth:function(I){I!==C&&(z&&i.lineWidth(I),C=I)},setPolygonOffset:se,setScissorTest:function(I){I?ae(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+N-1),U!==I&&(i.activeTexture(I),U=I)},bindTexture:function(I,te,E){E===void 0&&(E=U===null?i.TEXTURE0+N-1:U);let b=q[E];b===void 0&&(b={type:void 0,texture:void 0},q[E]=b),b.type===I&&b.texture===te||(U!==E&&(i.activeTexture(E),U=E),i.bindTexture(I,te||pe[I]),b.type=I,b.texture=te)},unbindTexture:function(){let I=q[U];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}},pixelStorei:function(I,te){l[I]!==te&&(i.pixelStorei(I,te),l[I]=te)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,te){let E=o.get(te);E===void 0&&(E=new WeakMap,o.set(te,E));let b=E.get(I);b===void 0&&(b=i.getUniformBlockIndex(te,I.name),i.uniformBlockBinding(te,b,b),E.set(I,b))},uniformBlockBinding:function(I,te,E){let b=o.get(te).get(I);r[b]!==E&&(i.bindBufferBase(i.UNIFORM_BUFFER,b,E),r[b]=E)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){Oe("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){Oe("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Oe("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Oe("WebGLState:",I)}},scissor:function(I){de.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),de.copy(I))},viewport:function(I){H.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),H.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),a={},l={},U=null,q={},c={},r={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,_=null,y=null,x=null,S=new Xe(0,0,0),M=0,T=!1,R=null,D=null,C=null,G=null,B=null,de.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),s.reset()}}}function BA(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new ue,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(E=>d.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return m?new OffscreenCanvas(E,b):Qo("canvas")}function _(E,b,L){let j=1,X=te(E);if((X.width>L||X.height>L)&&(j=L/Math.max(X.width,X.height)),j<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(j*X.width),oe=Math.floor(j*X.height);f===void 0&&(f=g(Q,oe));let F=b?g(Q,oe):f;return F.width=Q,F.height=oe,F.getContext("2d").drawImage(E,0,0,Q,oe),Fe("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+Q+"x"+oe+")."),F}return"data"in E&&Fe("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),E}return E}function y(E){return E.generateMipmaps}function x(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,b,L,j,X,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe;j&&(oe=e.get("EXT_texture_norm16"),oe||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=b;if(b===i.RED&&(L===i.FLOAT&&(F=i.R32F),L===i.HALF_FLOAT&&(F=i.R16F),L===i.UNSIGNED_BYTE&&(F=i.R8),L===i.UNSIGNED_SHORT&&oe&&(F=oe.R16_EXT),L===i.SHORT&&oe&&(F=oe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(F=i.R8UI),L===i.UNSIGNED_SHORT&&(F=i.R16UI),L===i.UNSIGNED_INT&&(F=i.R32UI),L===i.BYTE&&(F=i.R8I),L===i.SHORT&&(F=i.R16I),L===i.INT&&(F=i.R32I)),b===i.RG&&(L===i.FLOAT&&(F=i.RG32F),L===i.HALF_FLOAT&&(F=i.RG16F),L===i.UNSIGNED_BYTE&&(F=i.RG8),L===i.UNSIGNED_SHORT&&oe&&(F=oe.RG16_EXT),L===i.SHORT&&oe&&(F=oe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(F=i.RG8UI),L===i.UNSIGNED_SHORT&&(F=i.RG16UI),L===i.UNSIGNED_INT&&(F=i.RG32UI),L===i.BYTE&&(F=i.RG8I),L===i.SHORT&&(F=i.RG16I),L===i.INT&&(F=i.RG32I)),b===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(F=i.RGB8UI),L===i.UNSIGNED_SHORT&&(F=i.RGB16UI),L===i.UNSIGNED_INT&&(F=i.RGB32UI),L===i.BYTE&&(F=i.RGB8I),L===i.SHORT&&(F=i.RGB16I),L===i.INT&&(F=i.RGB32I)),b===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),L===i.UNSIGNED_INT&&(F=i.RGBA32UI),L===i.BYTE&&(F=i.RGBA8I),L===i.SHORT&&(F=i.RGBA16I),L===i.INT&&(F=i.RGBA32I)),b===i.RGB&&(L===i.UNSIGNED_SHORT&&oe&&(F=oe.RGB16_EXT),L===i.SHORT&&oe&&(F=oe.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),b===i.RGBA){let re=Q?Ep:st.getTransfer(X);L===i.FLOAT&&(F=i.RGBA32F),L===i.HALF_FLOAT&&(F=i.RGBA16F),L===i.UNSIGNED_BYTE&&(F=re===mt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&oe&&(F=oe.RGBA16_EXT),L===i.SHORT&&oe&&(F=oe.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return F!==i.R16F&&F!==i.R32F&&F!==i.RG16F&&F!==i.RG32F&&F!==i.RGBA16F&&F!==i.RGBA32F||e.get("EXT_color_buffer_float"),F}function T(E,b){let L;return E?b===null||b===Cs||b===Js?L=i.DEPTH24_STENCIL8:b===ts?L=i.DEPTH32F_STENCIL8:b===Ca&&(L=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Cs||b===Js?L=i.DEPTH_COMPONENT24:b===ts?L=i.DEPTH_COMPONENT32F:b===Ca&&(L=i.DEPTH_COMPONENT16),L}function R(E,b){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ts&&E.minFilter!==Gn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function D(E){let b=new WeakRef(E);n.get(E).__ref=b,d.add(b),v.register(E,b,b)}function C(E){let b=n.get(E).__ref;b!==void 0&&(d.delete(b),v.unregister(b))}function G(E){N(E.target)}function B(E){z(E.target)}function N(E){E.removeEventListener("dispose",G),C(E),(function(b){let L=n.get(b);if(L.__webglInit===void 0)return;let j=b.source,X=p.get(j);if(X){let Q=X[L.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(b),Object.keys(X).length===0&&p.delete(j)}n.remove(b)})(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function z(E){E.removeEventListener("dispose",B),C(E),(function(b){let L=n.get(b);L.__depthDisposeCallback&&L.__depthDisposeCallback();let j=b.depthTexture;if(j&&j.renderTarget===b&&N(j),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(L.__webglFramebuffer[Q]))for(let oe=0;oe<L.__webglFramebuffer[Q].length;oe++)i.deleteFramebuffer(L.__webglFramebuffer[Q][oe]);else i.deleteFramebuffer(L.__webglFramebuffer[Q]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[Q])}else{if(Array.isArray(L.__webglFramebuffer))for(let Q=0;Q<L.__webglFramebuffer.length;Q++)i.deleteFramebuffer(L.__webglFramebuffer[Q]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let Q=0;Q<L.__webglColorRenderbuffer.length;Q++)L.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[Q]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let X=b.textures;for(let Q=0,oe=X.length;Q<oe;Q++){let F=n.get(X[Q]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(X[Q])}n.remove(b)})(E)}function k(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let L=E.source;delete p.get(L)[b.__cacheKey],o.memory.textures--}let O=0;function U(E,b){let L=n.get(E);if(E.isVideoTexture&&(function(j){let X=o.render.frame;h.get(j)!==X&&(h.set(j,X),j.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&L.__version!==E.version){let j=E.image;if(j===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void ae(L,E,b);Fe("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+b)}function q(E,b){let L=n.get(E);E.version>0&&L.__version!==E.version?(function(j,X,Q){if(X.image.length!==6)return;let oe=he(j,X),F=X.source;t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+Q);let re=n.get(F);if(F.version!==re.__version||oe===!0){t.activeTexture(i.TEXTURE0+Q);let ge=st.getPrimaries(st.workingColorSpace),Se=X.colorSpace===Qs?null:st.getPrimaries(X.colorSpace),ce=X.colorSpace===Qs||ge===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,X.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,X.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ce);let We=X.isCompressedTexture||X.image[0].isCompressedTexture,be=X.image[0]&&X.image[0].isDataTexture,Ae=[];for(let Re=0;Re<6;Re++)Ae[Re]=We||be?be?X.image[Re].image:X.image[Re]:_(X.image[Re],!0,s.maxCubemapSize),Ae[Re]=I(X,Ae[Re]);let dt=Ae[0],rt=r.convert(X.format,X.colorSpace),xe=r.convert(X.type),Ne=M(X.internalFormat,rt,xe,X.normalized,X.colorSpace),$e=X.isVideoTexture!==!0,It=re.__version===void 0||oe===!0,pt=F.dataReady,Et,Tt=R(X,dt);if(H(i.TEXTURE_CUBE_MAP,X),X.isDepthTexture){if(Ne=T(X.format===Rs,X.type),It)if($e)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ne,dt.width,dt.height);else for(let Re=0;Re<6;Re++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ne,dt.width,dt.height,0,rt,xe,null)}else if(We){$e&&It&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ne,dt.width,dt.height);for(let Re=0;Re<6;Re++){Et=Ae[Re].mipmaps;for(let tt=0;tt<Et.length;tt++){let Qe=Et[tt];X.format!==ns?rt!==null?$e?pt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt,0,0,Qe.width,Qe.height,rt,Qe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt,Ne,Qe.width,Qe.height,0,Qe.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$e?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt,0,0,Qe.width,Qe.height,rt,xe,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt,Ne,Qe.width,Qe.height,0,rt,xe,Qe.data)}}}else{if(Et=X.mipmaps,$e&&It){Et.length>0&&Tt++;let Re=te(Ae[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Tt,Ne,Re.width,Re.height)}for(let Re=0;Re<6;Re++)if(be){$e?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,Ae[Re].width,Ae[Re].height,rt,xe,Ae[Re].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ne,Ae[Re].width,Ae[Re].height,0,rt,xe,Ae[Re].data);for(let tt=0;tt<Et.length;tt++){let Qe=Et[tt].image[Re].image;$e?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt+1,0,0,Qe.width,Qe.height,rt,xe,Qe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt+1,Ne,Qe.width,Qe.height,0,rt,xe,Qe.data)}}else{$e?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,0,0,rt,xe,Ae[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,0,Ne,rt,xe,Ae[Re]);for(let tt=0;tt<Et.length;tt++){let Qe=Et[tt];$e?pt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt+1,0,0,rt,xe,Qe.image[Re]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Re,tt+1,Ne,rt,xe,Qe.image[Re])}}}y(X)&&X.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),re.__version=F.version,X.onUpdate&&X.onUpdate(X)}j.__version=X.version})(L,E,b):t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+b)}let K={[A0]:i.REPEAT,[Xc]:i.CLAMP_TO_EDGE,[C0]:i.MIRRORED_REPEAT},Z={[Ts]:i.NEAREST,[R0]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[jc]:i.LINEAR_MIPMAP_NEAREST,[As]:i.LINEAR_MIPMAP_LINEAR},de={[U0]:i.NEVER,[Cp]:i.ALWAYS,[z0]:i.LESS,[Tp]:i.LEQUAL,[k0]:i.EQUAL,[Ap]:i.GEQUAL,[V0]:i.GREATER,[G0]:i.NOTEQUAL};function H(E,b){if(b.type!==ts||e.has("OES_texture_float_linear")!==!1||b.magFilter!==Gn&&b.magFilter!==jc&&b.magFilter!==Aa&&b.magFilter!==As&&b.minFilter!==Gn&&b.minFilter!==jc&&b.minFilter!==Aa&&b.minFilter!==As||Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,K[b.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Z[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,de[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ts||b.minFilter!==Aa&&b.minFilter!==As||b.type===ts&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function he(E,b){let L=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",G),D(b));let j=b.source,X=p.get(j);X===void 0&&(X={},p.set(j,X));let Q=(function(oe){let F=[];return F.push(oe.wrapS),F.push(oe.wrapT),F.push(oe.wrapR||0),F.push(oe.magFilter),F.push(oe.minFilter),F.push(oe.anisotropy),F.push(oe.internalFormat),F.push(oe.format),F.push(oe.type),F.push(oe.generateMipmaps),F.push(oe.mipmapsAutoUpdate),F.push(oe.premultiplyAlpha),F.push(oe.flipY),F.push(oe.unpackAlignment),F.push(oe.colorSpace),F.join()})(b);if(Q!==E.__cacheKey){X[Q]===void 0&&(X[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,L=!0),X[Q].usedTimes++;let oe=X[E.__cacheKey];oe!==void 0&&(X[E.__cacheKey].usedTimes--,oe.usedTimes===0&&k(b)),E.__cacheKey=Q,E.__webglTexture=X[Q].texture}return L}function pe(E,b,L){return Math.floor(Math.floor(E/L)/b)}function ae(E,b,L){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let X=he(E,b),Q=b.source;t.bindTexture(j,E.__webglTexture,i.TEXTURE0+L);let oe=n.get(Q);if(Q.version!==oe.__version||X===!0){if(t.activeTexture(i.TEXTURE0+L),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let xe=st.getPrimaries(st.workingColorSpace),Ne=b.colorSpace===Qs?null:st.getPrimaries(b.colorSpace),$e=b.colorSpace===Qs||xe===Ne?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$e)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let F=_(b.image,!1,s.maxTextureSize);F=I(b,F);let re=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),Se,ce=M(b.internalFormat,re,ge,b.normalized,b.colorSpace,b.isVideoTexture);H(j,b);let We=b.mipmaps,be=b.isVideoTexture!==!0,Ae=oe.__version===void 0||X===!0,dt=Q.dataReady,rt=R(b,F);if(b.isDepthTexture)ce=T(b.format===Rs,b.type),Ae&&(be?t.texStorage2D(i.TEXTURE_2D,1,ce,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,ce,F.width,F.height,0,re,ge,null));else if(b.isDataTexture)if(We.length>0){be&&Ae&&t.texStorage2D(i.TEXTURE_2D,rt,ce,We[0].width,We[0].height);for(let xe=0,Ne=We.length;xe<Ne;xe++)Se=We[xe],be?dt&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,re,ge,Se.data):t.texImage2D(i.TEXTURE_2D,xe,ce,Se.width,Se.height,0,re,ge,Se.data);b.generateMipmaps=!1}else be?(Ae&&t.texStorage2D(i.TEXTURE_2D,rt,ce,F.width,F.height),dt&&(function(xe,Ne,$e,It){let pt=xe.updateRanges;if(pt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ne.width,Ne.height,$e,It,Ne.data);else{pt.sort((Qe,tn)=>Qe.start-tn.start);let Et=0;for(let Qe=1;Qe<pt.length;Qe++){let tn=pt[Et],Xt=pt[Qe],Lt=tn.start+tn.count,nn=pe(Xt.start,Ne.width,4),Fi=pe(tn.start,Ne.width,4);Xt.start<=Lt+1&&nn===Fi&&pe(Xt.start+Xt.count-1,Ne.width,4)===nn?tn.count=Math.max(tn.count,Xt.start+Xt.count-tn.start):(++Et,pt[Et]=Xt)}pt.length=Et+1;let Tt=t.getParameter(i.UNPACK_ROW_LENGTH),Re=t.getParameter(i.UNPACK_SKIP_PIXELS),tt=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Ne.width);for(let Qe=0,tn=pt.length;Qe<tn;Qe++){let Xt=pt[Qe],Lt=Math.floor(Xt.start/4),nn=Math.ceil(Xt.count/4),Fi=Lt%Ne.width,V=Math.floor(Lt/Ne.width),tl=nn;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Fi),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Fi,V,tl,1,$e,It,Ne.data)}xe.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Tt),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Re),t.pixelStorei(i.UNPACK_SKIP_ROWS,tt)}})(b,F,re,ge)):t.texImage2D(i.TEXTURE_2D,0,ce,F.width,F.height,0,re,ge,F.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){be&&Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ce,We[0].width,We[0].height,F.depth);for(let xe=0,Ne=We.length;xe<Ne;xe++)if(Se=We[xe],b.format!==ns)if(re!==null)if(be){if(dt)if(b.layerUpdates.size>0){let $e=Up(Se.width,Se.height,b.format,b.type);for(let It of b.layerUpdates){let pt=Se.data.subarray(It*$e/Se.data.BYTES_PER_ELEMENT,(It+1)*$e/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,It,Se.width,Se.height,1,re,pt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Se.width,Se.height,F.depth,re,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,ce,Se.width,Se.height,F.depth,0,Se.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?dt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Se.width,Se.height,F.depth,re,ge,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,ce,Se.width,Se.height,F.depth,0,re,ge,Se.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{be&&Ae&&t.texStorage2D(i.TEXTURE_2D,rt,ce,We[0].width,We[0].height);for(let xe=0,Ne=We.length;xe<Ne;xe++)Se=We[xe],b.format!==ns?re!==null?be?dt&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,re,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,ce,Se.width,Se.height,0,Se.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?dt&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,re,ge,Se.data):t.texImage2D(i.TEXTURE_2D,xe,ce,Se.width,Se.height,0,re,ge,Se.data)}else if(b.isDataArrayTexture)if(be){if(Ae&&t.texStorage3D(i.TEXTURE_2D_ARRAY,rt,ce,F.width,F.height,F.depth),dt)if(b.layerUpdates.size>0){let xe=Up(F.width,F.height,b.format,b.type);for(let Ne of b.layerUpdates){let $e=F.data.subarray(Ne*xe/F.data.BYTES_PER_ELEMENT,(Ne+1)*xe/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ne,F.width,F.height,1,re,ge,$e)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,re,ge,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,ce,F.width,F.height,F.depth,0,re,ge,F.data);else if(b.isData3DTexture)be?(Ae&&t.texStorage3D(i.TEXTURE_3D,rt,ce,F.width,F.height,F.depth),dt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,re,ge,F.data)):t.texImage3D(i.TEXTURE_3D,0,ce,F.width,F.height,F.depth,0,re,ge,F.data);else if(b.isFramebufferTexture){if(Ae)if(be)t.texStorage2D(i.TEXTURE_2D,rt,ce,F.width,F.height);else{let xe=F.width,Ne=F.height;for(let $e=0;$e<rt;$e++)t.texImage2D(i.TEXTURE_2D,$e,ce,xe,Ne,0,re,ge,null),xe>>=1,Ne>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),F.parentNode!==xe)return xe.appendChild(F),u.add(b),xe.onpaint=Ne=>{let $e=Ne.changedElements;for(let It of u)$e.includes(It.image)&&(It.needsUpdate=!0)},void xe.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,F);else{let $e=i.RGBA,It=i.RGBA,pt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,$e,It,pt,F)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(We.length>0){if(be&&Ae){let xe=te(We[0]);t.texStorage2D(i.TEXTURE_2D,rt,ce,xe.width,xe.height)}for(let xe=0,Ne=We.length;xe<Ne;xe++)Se=We[xe],be?dt&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,re,ge,Se):t.texImage2D(i.TEXTURE_2D,xe,ce,re,ge,Se);b.generateMipmaps=!1}else if(be){if(Ae){let xe=te(F);t.texStorage2D(i.TEXTURE_2D,rt,ce,xe.width,xe.height)}dt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ge,F)}else t.texImage2D(i.TEXTURE_2D,0,ce,re,ge,F);y(b)&&b.mipmapsAutoUpdate===!0&&x(j),oe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function fe(E,b,L,j,X,Q){let oe=r.convert(L.format,L.colorSpace),F=r.convert(L.type),re=M(L.internalFormat,oe,F,L.normalized,L.colorSpace),ge=n.get(b),Se=n.get(L);if(Se.__renderTarget=b,!ge.__hasExternalTextures){let ce=Math.max(1,b.width>>Q),We=Math.max(1,b.height>>Q);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,Q,re,ce,We,b.depth,0,oe,F,null):t.texImage2D(X,Q,re,ce,We,0,oe,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,X,Se.__webglTexture,0,Y(b)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,X,Se.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function le(E,b,L){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let j=b.depthTexture,X=j&&j.isDepthTexture?j.type:null,Q=T(b.stencilBuffer,X),oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(b),Q,b.width,b.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,E)}else{let j=b.textures;for(let X=0;X<j.length;X++){let Q=j[X],oe=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),re=M(Q.internalFormat,oe,F,Q.normalized,Q.colorSpace);se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(b),re,b.width,b.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(b),re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,re,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(E,b,L){let j=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(b.depthTexture);X.__renderTarget=b;let Q=j?b.depthTexture.image[0]:b.depthTexture.image;X.__webglTexture&&Q.width===b.width&&Q.height===b.height||(Q.width=b.width,Q.height=b.height,b.depthTexture.needsUpdate=!0),j?q(b.depthTexture,0):U(b.depthTexture,0);let oe=X.__webglTexture,F=Y(b),re=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ge=b.depthTexture.format===Rs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===to)se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,re,oe,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ge,re,oe,0);else{if(b.depthTexture.format!==Rs)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,re,oe,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ge,re,oe,0)}}function ve(E){let b=n.get(E),L=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let j=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let X=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",X)};j.addEventListener("dispose",X),b.__depthDisposeCallback=X}b.__boundDepthTexture=j}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(L)for(let j=0;j<6;j++)ye(b.__webglFramebuffer[j],E,j);else E.texture.mipmaps.length>0?ye(b.__webglFramebuffer[0],E,0):ye(b.__webglFramebuffer,E,0);else if(L){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),le(b.__webglDepthbuffer[j],E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,Q)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),le(b.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ne=[];function Y(E){return Math.min(s.maxSamples,E.samples)}function se(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function I(E,b){let L=E.colorSpace,j=E.format,X=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||L!==eh&&L!==Qs&&(st.getTransfer(L)===mt?j===ns&&X===ni||Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Oe("WebGLTextures: Unsupported texture color space:",L)),b}function te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=O;return E>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,E},this.resetTextureUnits=function(){O=0},this.getTextureUnits=function(){return O},this.setTextureUnits=function(E){O=E},this.setTexture2D=U,this.setTexture2DArray=function(E,b){let L=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version?ae(L,E,b):(E.isExternalTexture&&(L.__webglTexture=E.sourceTexture?E.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+b))},this.setTexture3D=function(E,b){let L=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&L.__version!==E.version?ae(L,E,b):t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+b)},this.setTextureCube=q,this.rebindTextures=function(E,b,L){let j=n.get(E);b!==void 0&&fe(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&ve(E)},this.setupRenderTarget=function(E){let b=E.texture,L=n.get(E),j=n.get(b);E.addEventListener("dispose",B),D(E);let X=E.textures,Q=E.isWebGLCubeRenderTarget===!0,oe=X.length>1;if(oe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),Q){L.__webglFramebuffer=[];for(let F=0;F<6;F++)if(b.mipmaps.length>0){L.__webglFramebuffer[F]=[];for(let re=0;re<b.mipmaps.length;re++)L.__webglFramebuffer[F][re]=i.createFramebuffer()}else L.__webglFramebuffer[F]=i.createFramebuffer()}else{if(b.mipmaps.length>0){L.__webglFramebuffer=[];for(let F=0;F<b.mipmaps.length;F++)L.__webglFramebuffer[F]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(oe)for(let F=0,re=X.length;F<re;F++){let ge=n.get(X[F]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&se(E)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let F=0;F<X.length;F++){let re=X[F];L.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[F]);let ge=r.convert(re.format,re.colorSpace),Se=r.convert(re.type),ce=M(re.internalFormat,ge,Se,re.normalized,re.colorSpace,E.isXRRenderTarget===!0),We=Y(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,We,ce,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,L.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),le(L.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),H(i.TEXTURE_CUBE_MAP,b);for(let F=0;F<6;F++)if(b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)fe(L.__webglFramebuffer[F][re],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,re);else fe(L.__webglFramebuffer[F],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);y(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let F=0,re=X.length;F<re;F++){let ge=X[F],Se=n.get(ge),ce=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ce=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ce,Se.__webglTexture),H(ce,ge),fe(L.__webglFramebuffer,E,ge,i.COLOR_ATTACHMENT0+F,ce,0),y(ge)&&x(ce)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,j.__webglTexture),H(F,b),b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)fe(L.__webglFramebuffer[re],E,b,i.COLOR_ATTACHMENT0,F,re);else fe(L.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,F,0);y(b)?x(F):b.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ve(E)},this.updateRenderTargetMipmap=function(E){let b=E.textures;for(let L=0,j=b.length;L<j;L++){let X=b[L];if(y(X)&&X.mipmapsAutoUpdate===!0){let Q=S(E),oe=n.get(X).__webglTexture;t.bindTexture(Q,oe),x(Q),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(se(E)===!1){let b=E.textures,L=E.width,j=E.height,X=i.COLOR_BUFFER_BIT,Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(E),F=b.length>1;if(F)for(let re=0;re<b.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<b.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ge=n.get(b[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,L,j,0,0,L,j,X,i.NEAREST),l===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ne.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let re=0;re<b.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ge=n.get(b[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=se,this.dispose=function(){for(let E of d){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):N(b))}d.clear(),u.clear()}}function OA(i,e){return{convert:function(t,n=Qs){let s,r=st.getTransfer(n);if(t===ni)return i.UNSIGNED_BYTE;if(t===Hd)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Wd)return i.UNSIGNED_SHORT_5_5_5_1;if(t===L0)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===N0)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===P0)return i.BYTE;if(t===I0)return i.SHORT;if(t===Ca)return i.UNSIGNED_SHORT;if(t===Gd)return i.INT;if(t===Cs)return i.UNSIGNED_INT;if(t===ts)return i.FLOAT;if(t===bi)return i.HALF_FLOAT;if(t===D0)return i.ALPHA;if(t===F0)return i.RGB;if(t===ns)return i.RGBA;if(t===to)return i.DEPTH_COMPONENT;if(t===Rs)return i.DEPTH_STENCIL;if(t===B0)return i.RED;if(t===qd)return i.RED_INTEGER;if(t===Ks)return i.RG;if(t===Xd)return i.RG_INTEGER;if(t===jd)return i.RGBA_INTEGER;if(t===Yc||t===$c||t===Zc||t===Jc)if(r===mt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===Yc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===$c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Zc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Jc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===Yc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===$c)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Zc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Jc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Yd||t===$d||t===Zd||t===Jd){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===Yd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===$d)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===Zd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===Jd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Kd||t===Qd||t===ep||t===tp||t===np||t===Kc||t===ip){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===Kd||t===Qd)return r===mt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===ep)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(t===tp)return s.COMPRESSED_R11_EAC;if(t===np)return s.COMPRESSED_SIGNED_R11_EAC;if(t===Kc)return s.COMPRESSED_RG11_EAC;if(t===ip)return s.COMPRESSED_SIGNED_RG11_EAC}if(t===sp||t===rp||t===op||t===ap||t===lp||t===cp||t===hp||t===up||t===dp||t===pp||t===fp||t===mp||t===gp||t===vp){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===sp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===rp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===op)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===ap)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===lp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===cp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===hp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===up)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===dp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===pp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===fp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===mp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===gp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===vp)return r===mt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===_p||t===yp||t===xp){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===_p)return r===mt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===yp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===xp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Sp||t===Mp||t===Qc||t===bp){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===Sp)return s.COMPRESSED_RED_RGTC1_EXT;if(t===Mp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Qc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===bp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Js?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var UA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zA=`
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

}`,Kp=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new da(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new xi({vertexShader:UA,fragmentShader:zA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Vt(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Qp=class extends vi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new Kp,g={},_=t.getContextAttributes(),y=null,x=null,S=[],M=[],T=new ue,R=null,D=null,C=new fn;C.viewport=new ft;let G=new fn;G.viewport=new ft;let B=[C,G],N=new Vc,z=null,k=null;function O(H){let he=M.indexOf(H.inputSource);if(he===-1)return;let pe=S[he];pe!==void 0&&(pe.update(H.inputSource,H.frame,c||o),pe.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let H=0;H<S.length;H++){let he=M[H];he!==null&&(M[H]=null,S[H].disconnect(he))}z=null,k=null,m.reset();for(let H in g)delete g[H];if(e.setRenderTarget(y),p=null,f=null,u=null,s=null,x=null,de.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(T.width,T.height,!1),D!==null){let H=D.camera;H.fov=D.fov,H.zoom=D.zoom,H.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}function q(H){for(let he=0;he<H.removed.length;he++){let pe=H.removed[he],ae=M.indexOf(pe);ae>=0&&(M[ae]=null,S[ae].disconnect(pe))}for(let he=0;he<H.added.length;he++){let pe=H.added[he],ae=M.indexOf(pe);if(ae===-1){for(let le=0;le<S.length;le++){if(le>=M.length){M.push(pe),ae=le;break}if(M[le]===null){M[le]=pe,ae=le;break}}if(ae===-1)break}let fe=S[ae];fe&&fe.connect(pe)}}function K(H,he){he===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(he.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let he=S[H];return he===void 0&&(he=new Vr,S[H]=he),he.getTargetRaySpace()},this.getControllerGrip=function(H){let he=S[H];return he===void 0&&(he=new Vr,S[H]=he),he.getGripSpace()},this.getHand=function(H){let he=S[H];return he===void 0&&(he=new Vr,S[H]=he),he.getHandSpace()},this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let he=null,pe=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,he=_.stencil?Rs:to,pe=_.stencil?Js:Cs);let fe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(fe),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Rn(f.textureWidth,f.textureHeight,{format:ns,type:ni,depthTexture:new es(f.textureWidth,f.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,he),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let he={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,he),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Rn(p.framebufferWidth,p.framebufferHeight,{format:ns,type:ni,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),de.setContext(s),de.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()},this.updateCamera=function(H){if(s===null)return;let he=H.near,pe=H.far;m.texture!==null&&(m.depthNear>0&&(he=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),N.near=G.near=C.near=he,N.far=G.far=C.far=pe,z===N.near&&k===N.far||(s.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,k=N.far),N.layers.mask=6|H.layers.mask,C.layers.mask=-5&N.layers.mask,G.layers.mask=-3&N.layers.mask;let ae=H.parent,fe=N.cameras;K(N,ae);for(let le=0;le<fe.length;le++)K(fe[le],ae);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&H.isPerspectiveCamera&&(D={camera:H,fov:H.fov,zoom:H.zoom}),(function(le,ye,ve){ve===null?le.matrix.copy(ye.matrixWorld):(le.matrix.copy(ve.matrixWorld),le.matrix.invert(),le.matrix.multiply(ye.matrixWorld)),le.matrix.decompose(le.position,le.quaternion,le.scale),le.updateMatrixWorld(!0),le.projectionMatrix.copy(ye.projectionMatrix),le.projectionMatrixInverse.copy(ye.projectionMatrixInverse),le.isPerspectiveCamera&&(le.fov=2*Ur*Math.atan(1/le.projectionMatrix.elements[5]),le.zoom=1)})(H,N,ae)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(H){return g[H]};let Z=null,de=new Mv;de.setAnimationLoop(function(H,he){if(h=he.getViewerPose(c||o),d=he,h!==null){let pe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ae=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,ae=!0);for(let le=0;le<pe.length;le++){let ye=pe[le],ve=null;if(p!==null)ve=p.getViewport(ye);else{let Y=u.getViewSubImage(f,ye);ve=Y.viewport,le===0&&(e.setRenderTargetTextures(x,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(x))}let ne=B[le];ne===void 0&&(ne=new fn,ne.layers.enable(le),ne.viewport=new ft,B[le]=ne),ne.matrix.fromArray(ye.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(ye.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ve.x,ve.y,ve.width,ve.height),le===0&&(N.matrix.copy(ne.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ae===!0&&N.cameras.push(ne)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let le=u.getDepthInformation(pe[0]);le&&le.isValid&&le.texture&&m.init(le,s.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let le=0;le<pe.length;le++){let ye=pe[le].camera;if(ye){let ve=g[ye];ve||(ve=new da,g[ye]=ve);let ne=u.getCameraImage(ye);ve.sourceTexture=ne}}}}for(let pe=0;pe<S.length;pe++){let ae=M[pe],fe=S[pe];ae!==null&&fe!==void 0&&fe.update(ae,he,c||o)}Z&&Z(H,he),he.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:he}),d=null}),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}},kA=new Ge,Pv=new ke;function VA(i,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function n(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===on&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===on&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let o=e.get(r),a=o.envMap,l=o.envMapRotation;a&&(s.envMap.value=a,s.envMapRotation.value.setFromMatrix4(kA.makeRotationFromEuler(l)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&s.envMapRotation.value.premultiply(Pv),s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,Bp(i)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,o,a,l){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?n(s,r):r.isMeshLambertMaterial?(n(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(n(s,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(s,r)):r.isMeshPhongMaterial?(n(s,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(n(s,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(s,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===on&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(s,r,l)):r.isMeshMatcapMaterial?(n(s,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(s,r)):r.isMeshDepthMaterial?n(s,r):r.isMeshDistanceMaterial?(n(s,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(s,r)):r.isMeshNormalMaterial?n(s,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(s,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(s,r)):r.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r,o,a):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function GA(i,e,t,n){let s={},r={};function o(u,f,p,d){if((function(v,m,g,_){let y=v.value,x=m+"_"+g;if(Array.isArray(y)){_[x]===void 0&&(_[x]=[]);let S=_[x],M=!1;for(let T=0;T<y.length;T++)l(y[T],S,T)===!0&&(M=!0);return M}return l(y,_,x)})(u,f,p,d)===!0){let v=u.__offset,m=u.value;if(Array.isArray(m)){let g=0;for(let _=0;_<m.length;_++){let y=m[_],x=c(y,!0);a(y,u.__data,g),g+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else a(m,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,u.__data)}}function a(u,f,p){typeof u=="number"||typeof u=="boolean"?f[p]=u:u.isMatrix3?(f[p]=u.elements[0],f[p+1]=u.elements[1],f[p+2]=u.elements[2],f[p+3]=0,f[p+4]=u.elements[3],f[p+5]=u.elements[4],f[p+6]=u.elements[5],f[p+7]=0,f[p+8]=u.elements[6],f[p+9]=u.elements[7],f[p+10]=u.elements[8],f[p+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-p),p):u.toArray(f,p)}function l(u,f,p){if(f[p]===void 0)return typeof u=="number"||typeof u=="boolean"?f[p]=u:ArrayBuffer.isView(u)?f[p]=u.slice():f[p]=u.clone(),!0;{let d=f[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return f[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,f){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let f=u.target;f.removeEventListener("dispose",h),i.deleteBuffer(s[f.id]),delete s[f.id],delete r[f.id]}return{bind:function(u,f){let p=f.program;n.uniformBlockBinding(u,p,s[u.id])},update:function(u,f){let p=s[u.id];p===void 0&&((function(m){let g=m.uniforms,_=0,y=16;for(let S=0,M=g.length;S<M;S++){let T=Array.isArray(g[S])?g[S]:[g[S]];for(let R=0,D=T.length;R<D;R++){let C=T[R],G=Array.isArray(C.value)?C.value:[C.value],B=Array.isArray(g[S])||Array.isArray(C.value),N=_;for(let k=0,O=G.length;k<O;k++){let U=c(G[k],B),q=_%y,K=q%U.boundary,Z=q+K;_+=K,Z!==0&&y-Z<U.storage&&(_+=y-Z),k===0&&(N=_),_+=U.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((_-N)/Float32Array.BYTES_PER_ELEMENT),C.__offset=N}}let x=_%y;x>0&&(_+=y-x),m.__size=_,m.__cache={}})(u),p=(function(m){let g=i.createBuffer(),_=m.__size,y=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),g})(u),s[u.id]=p,u.addEventListener("dispose",h));let d=f.program;n.updateUBOMapping(u,d);let v=e.render.frame;r[u.id]!==v&&((function(m){let g=s[m.id],_=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let x=0,S=_.length;x<S;x++){let M=_[x];if(Array.isArray(M))for(let T=0,R=M.length;T<R;T++)o(M[T],x,T,y);else o(M,x,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}}}Pv.set(-1,0,0,0,1,0,0,0,1);var HA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),wi=null;function WA(){return wi===null&&(wi=new aa(HA,16,16,Ks,bi),wi.name="DFG_LUT",wi.minFilter=Gn,wi.magFilter=Gn,wi.wrapS=Xc,wi.wrapT=Xc,wi.generateMipmaps=!1,wi.needsUpdate=!0),wi}var rh=class{constructor(e={}){let{canvas:t=H0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ni}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=p,m=new Set([jd,Xd,qd]),g=new Set([ni,Cs,Ca,Js,Hd,Wd]),_=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,M=null,T=[],R=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,G=!1,B=null,N=null,z=null,k=null;this._outputColorSpace=is;let O=0,U=0,q=null,K=-1,Z=null,de=new ft,H=new ft,he=null,pe=new Xe(0),ae=0,fe=t.width,le=t.height,ye=1,ve=null,ne=null,Y=new ft(0,0,fe,le),se=new ft(0,0,fe,le),I=!1,te=new bs,E=new ca,b=!1,L=!1,j=new Ge,X=new P,Q=new ft,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function re(){return q===null?ye:1}let ge,Se,ce,We,be,Ae,dt,rt,xe,Ne,$e,It,pt,Et,Tt,Re,tt,Qe,tn,Xt,Lt,nn,Fi,V=n;function tl(A,W){return t.getContext(A,W)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",cu,!1),t.addEventListener("webglcontextrestored",hu,!1),t.addEventListener("webglcontextcreationerror",uu,!1),V===null){let W="webgl2";if(V=tl(W,A),V===null)throw tl(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}lu()}catch(A){throw t.removeEventListener("webglcontextlost",cu,!1),t.removeEventListener("webglcontextrestored",hu,!1),t.removeEventListener("webglcontextcreationerror",uu,!1),Oe("WebGLRenderer: "+A.message),A}function lu(){ge=new nT(V),ge.init(),Lt=new OA(V,ge),Se=new YE(V,ge,e,Lt),ce=new FA(V,ge),Se.reversedDepthBuffer&&f&&ce.buffers.depth.setReversed(!0),N=V.createFramebuffer(),z=V.createFramebuffer(),k=V.createFramebuffer(),We=new rT(V),be=new SA,Ae=new BA(V,ge,ce,be,Se,Lt,We),dt=new tT(C),rt=new hb(V),nn=new XE(V,rt),xe=new iT(V,rt,We,nn),Ne=new aT(V,xe,rt,nn,We),Qe=new oT(V,Se,Ae),Tt=new $E(be),$e=new xA(C,dt,ge,Se,nn,Tt),It=new VA(C,be),pt=new bA,Et=new RA(ge),tt=new qE(C,dt,ce,Ne,d,l),Re=new DA(C,Ne,Se),Fi=new GA(V,We,Se,ce),tn=new jE(V,ge,We),Xt=new sT(V,ge,We),We.programs=$e.programs,C.capabilities=Se,C.extensions=ge,C.properties=be,C.renderLists=pt,C.shadowMap=Re,C.state=ce,C.info=We}v!==ni&&(D=new cT(v,t.width,t.height,a,s,r));let Bt=new Qp(C,V);function cu(A){A.preventDefault(),ea("WebGLRenderer: Context Lost."),G=!0}function hu(){ea("WebGLRenderer: Context Restored."),G=!1;let A=We.autoReset,W=Re.enabled,J=Re.autoUpdate,ie=Re.needsUpdate,ee=Re.type;lu(),We.autoReset=A,Re.enabled=W,Re.autoUpdate=J,Re.needsUpdate=ie,Re.type=ee}function uu(A){Oe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vm(A){let W=A.target;W.removeEventListener("dispose",vm),(function(J){(function(ie){let ee=be.get(ie).programs;ee!==void 0&&(ee.forEach(function(me){$e.releaseProgram(me)}),ie.isShaderMaterial&&$e.releaseShaderCache(ie))})(J),be.remove(J)})(W)}function _m(A,W,J,ie){B!==null&&A.isNodeMaterial&&B.setObject(ie,A),b===!0&&Tt.setState(A,J,!1),A.transparent===!0&&A.side===Si&&A.forceSinglePass===!1?(A.side=on,A.needsUpdate=!0,Mo(A,W,ie),A.side=Kr,A.needsUpdate=!0,Mo(A,W,ie),A.side=Si):Mo(A,W,ie)}this.xr=Bt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(A){A!==void 0&&(ye=A,this.setSize(fe,le,!1))},this.getSize=function(A){return A.set(fe,le)},this.setSize=function(A,W,J=!0){Bt.isPresenting?Fe("WebGLRenderer: Can't change size while VR device is presenting."):(fe=A,le=W,t.width=Math.floor(A*ye),t.height=Math.floor(W*ye),J===!0&&(t.style.width=A+"px",t.style.height=W+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,A,W))},this.getDrawingBufferSize=function(A){return A.set(fe*ye,le*ye).floor()},this.setDrawingBufferSize=function(A,W,J){fe=A,le=W,ye=J,t.width=Math.floor(A*J),t.height=Math.floor(W*J),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(v!==ni){if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(A||[])}else Oe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(de)},this.getViewport=function(A){return A.copy(Y)},this.setViewport=function(A,W,J,ie){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,W,J,ie),ce.viewport(de.copy(Y).multiplyScalar(re()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,W,J,ie){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,W,J,ie),ce.scissor(H.copy(se).multiplyScalar(re()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(A){ce.setScissorTest(I=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){ne=A},this.getClearColor=function(A){return A.copy(tt.getClearColor())},this.setClearColor=function(){tt.setClearColor(...arguments)},this.getClearAlpha=function(){return tt.getClearAlpha()},this.setClearAlpha=function(){tt.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,J=!0){let ie=0;if(A){let ee=!1;if(q!==null){let me=q.texture.format;ee=m.has(me)}if(ee){let me=q.texture.type,Me=g.has(me),we=tt.getClearColor(),Ce=tt.getClearAlpha(),De=we.r,ot=we.g,at=we.b;Me?(_[0]=De,_[1]=ot,_[2]=at,_[3]=Ce,V.clearBufferuiv(V.COLOR,0,_)):(y[0]=De,y[1]=ot,y[2]=at,y[3]=Ce,V.clearBufferiv(V.COLOR,0,y))}else ie|=V.COLOR_BUFFER_BIT}W&&(ie|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(ie|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&V.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",cu,!1),t.removeEventListener("webglcontextrestored",hu,!1),t.removeEventListener("webglcontextcreationerror",uu,!1),tt.dispose(),pt.dispose(),Et.dispose(),Ae.dispose(),be.dispose(),dt.dispose(),Ne.dispose(),xe.dispose(),nn.dispose(),Fi.dispose(),$e.dispose(),Bt.dispose(),Bt.removeEventListener("sessionstart",ym),Bt.removeEventListener("sessionend",xm),Os.stop()},this.renderBufferDirect=function(A,W,J,ie,ee,me){W===null&&(W=oe);let Me=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,we=(function(it,St,Kt,Ue,He){St.isScene!==!0&&(St=oe),Ae.resetTextureUnits();let jn=St.fog,fu=Ue.isMeshStandardMaterial||Ue.isMeshLambertMaterial||Ue.isMeshPhongMaterial?St.environment:null,bo=q===null?C.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:st.workingColorSpace,wo=Ue.isMeshStandardMaterial||Ue.isMeshLambertMaterial&&!Ue.envMap||Ue.isMeshPhongMaterial&&!Ue.envMap,oi=dt.get(Ue.envMap||fu,wo),hr=Ue.vertexColors===!0&&!!Kt.attributes.color&&Kt.attributes.color.itemSize===4,Bi=!!Kt.attributes.tangent&&(!!Ue.normalMap||Ue.anisotropy>0),mu=!!Kt.morphAttributes.position,ur=!!Kt.morphAttributes.normal,ox=!!Kt.morphAttributes.color,gu=Mi;Ue.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(gu=C.toneMapping));let Cm=Kt.morphAttributes.position||Kt.morphAttributes.normal||Kt.morphAttributes.color,ax=Cm!==void 0?Cm.length:0,Ye=be.get(Ue),Oi=M.state.lights;if(b===!0&&(L===!0||it!==Z)){let vt=it===Z&&Ue.id===K;Tt.setState(Ue,it,vt)}let Yn=!1,vu=!1;Ue.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==Oi.state.version||He.isBatchedMesh&&Ye.batching===!1?Yn=!0:He.isBatchedMesh||Ye.batching!==!0?He.isBatchedMesh&&Ye.batchingColor===!0&&He._colorsTexture===null||He.isBatchedMesh&&Ye.batchingColor===!1&&He._colorsTexture!==null||He.isInstancedMesh&&Ye.instancing===!1?Yn=!0:He.isInstancedMesh||Ye.instancing!==!0?He.isSkinnedMesh&&Ye.skinning===!1?Yn=!0:He.isSkinnedMesh||Ye.skinning!==!0?He.isInstancedMesh&&Ye.instancingColor===!0&&He.instanceColor===null||He.isInstancedMesh&&Ye.instancingColor===!1&&He.instanceColor!==null||He.isInstancedMesh&&Ye.instancingMorph===!0&&He.morphTexture===null||He.isInstancedMesh&&Ye.instancingMorph===!1&&He.morphTexture!==null||Ye.envMap!==oi||Ue.fog===!0&&Ye.fog!==jn?Yn=!0:Ye.numClippingPlanes===void 0||Ye.numClippingPlanes===Tt.numPlanes&&Ye.numIntersection===Tt.numIntersection?Ye.vertexAlphas!==hr||Ye.vertexTangents!==Bi||Ye.morphTargets!==mu||Ye.morphNormals!==ur||Ye.morphColors!==ox||Ye.morphTargetsCount!==ax||Ye.numLightProbeGrids!==wm(M.state.lightProbeGridArray)?Yn=!0:Ye.outputColorSpace===bo&&Ye.toneMapping===gu||(vu=!0):Yn=!0:Yn=!0:Yn=!0:Yn=!0:(Yn=!0,Ye.__version=Ue.version);let us=Ye.currentProgram;Yn!==!0&&vu!==!0||(us=vu===!0?(function(vt,Dn,$n,To,Pm){let Us=be.get(vt),Im=Us.currentProgram.id+","+To+","+Pm,Ao=Us.programVariants.get(Im);return Ao===void 0?(Ao=Mo(vt,Dn,$n),Us.programVariants.set(Im,Ao)):(Us.currentProgram=Ao,Us.uniformsList=null,Us.outputColorSpace=To,Us.toneMapping=Pm),Ao})(Ue,St,He,bo,gu):Mo(Ue,St,He),B&&Ue.isNodeMaterial&&B.onUpdateProgram(Ue,us,Ye));let Rm=!1,Eo=!1,_u=!1,Mt=us.getUniforms(),Ln=Ye.uniforms;if(ce.useProgram(us.program)&&(Rm=!0,Eo=!0,_u=!0),Ue.id!==K&&(K=Ue.id,Eo=!0),Rm||Z!==it){ce.buffers.depth.getReversed()&&it.reversedDepth!==!0&&(it._reversedDepth=!0,it.updateProjectionMatrix()),Mt.setValue(V,"projectionMatrix",it.projectionMatrix),Mt.setValue(V,"viewMatrix",it.matrixWorldInverse);let vt=Mt.map.cameraPosition;vt!==void 0&&vt.setValue(V,X.setFromMatrixPosition(it.matrixWorld)),Se.logarithmicDepthBuffer&&Mt.setValue(V,"logDepthBufFC",2/(Math.log(it.far+1)/Math.LN2)),(Ue.isMeshPhongMaterial||Ue.isMeshToonMaterial||Ue.isMeshLambertMaterial||Ue.isMeshBasicMaterial||Ue.isMeshStandardMaterial||Ue.isShaderMaterial)&&Mt.setValue(V,"isOrthographic",it.isOrthographicCamera===!0),Z!==it&&(Z=it,Eo=!0,_u=!0)}if(Ye.needsLights&&(Oi.state.sunShadowMap.length>0&&Mt.setValue(V,"sunShadowMap",Oi.state.sunShadowMap,Ae),Oi.state.directionalShadowMap.length>0&&Mt.setValue(V,"directionalShadowMap",Oi.state.directionalShadowMap,Ae),Oi.state.spotShadowMap.length>0&&Mt.setValue(V,"spotShadowMap",Oi.state.spotShadowMap,Ae),Oi.state.pointShadowMap.length>0&&Mt.setValue(V,"pointShadowMap",Oi.state.pointShadowMap,Ae)),He.isSkinnedMesh){Mt.setOptional(V,He,"bindMatrix"),Mt.setOptional(V,He,"bindMatrixInverse");let vt=He.skeleton;vt&&(vt.boneTexture===null&&vt.computeBoneTexture(),Mt.setValue(V,"boneTexture",vt.boneTexture,Ae))}He.isBatchedMesh&&(Mt.setOptional(V,He,"batchingTexture"),Mt.setValue(V,"batchingTexture",He._matricesTexture,Ae),Mt.setOptional(V,He,"batchingIdTexture"),Mt.setValue(V,"batchingIdTexture",He._indirectTexture,Ae),Mt.setOptional(V,He,"batchingColorTexture"),He._colorsTexture!==null&&Mt.setValue(V,"batchingColorTexture",He._colorsTexture,Ae));let yu=Kt.morphAttributes;if(yu.position===void 0&&yu.normal===void 0&&yu.color===void 0||Qe.update(He,Kt,us),(Eo||Ye.receiveShadow!==He.receiveShadow)&&(Ye.receiveShadow=He.receiveShadow,Mt.setValue(V,"receiveShadow",He.receiveShadow)),(Ue.isMeshStandardMaterial||Ue.isMeshLambertMaterial||Ue.isMeshPhongMaterial)&&Ue.envMap===null&&St.environment!==null&&(Ln.envMapIntensity.value=St.environmentIntensity),Ln.dfgLUT!==void 0&&(Ln.dfgLUT.value=WA()),Eo){if(Mt.setValue(V,"toneMappingExposure",C.toneMappingExposure),Ye.needsLights&&(wn=_u,(Nn=Ln).ambientLightColor.needsUpdate=wn,Nn.lightProbe.needsUpdate=wn,Nn.sunLights.needsUpdate=wn,Nn.sunLightShadows.needsUpdate=wn,Nn.directionalLights.needsUpdate=wn,Nn.directionalLightShadows.needsUpdate=wn,Nn.pointLights.needsUpdate=wn,Nn.pointLightShadows.needsUpdate=wn,Nn.spotLights.needsUpdate=wn,Nn.spotLightShadows.needsUpdate=wn,Nn.rectAreaLights.needsUpdate=wn,Nn.hemisphereLights.needsUpdate=wn),jn&&Ue.fog===!0&&It.refreshFogUniforms(Ln,jn),It.refreshMaterialUniforms(Ln,Ue,ye,le,M.state.transmissionRenderTarget[it.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){let vt=x,Dn=0;for(let $n of M.state.lightProbeGridArray)$n.texture!==null&&(vt.textures[Dn]=$n.texture,vt.min[Dn]=$n.boundingBox.min,vt.max[Dn]=$n.boundingBox.max,vt.resolution[Dn]=$n.resolution,Dn++);for(let $n in vt)vt[$n].length=Dn;Ln.probesSH.value=vt.textures,Ln.probesMin.value=vt.min,Ln.probesMax.value=vt.max,Ln.probesResolution.value=vt.resolution}so.upload(V,Em(Ye),Ln,Ae)}var Nn,wn;if(Ue.isShaderMaterial&&Ue.uniformsNeedUpdate===!0&&(so.upload(V,Em(Ye),Ln,Ae),Ue.uniformsNeedUpdate=!1),Ue.isSpriteMaterial&&Mt.setValue(V,"center",He.center),Mt.setValue(V,"modelViewMatrix",He.modelViewMatrix),Mt.setValue(V,"normalMatrix",He.normalMatrix),Mt.setValue(V,"modelMatrix",He.matrixWorld),Ue.uniformsGroups!==void 0){let vt=Ue.uniformsGroups;for(let Dn=0,$n=vt.length;Dn<$n;Dn++){let To=vt[Dn];Fi.update(To,us),Fi.bind(To,us)}}return us})(A,W,J,ie,ee);ce.setMaterial(ie,Me);let Ce=J.index,De=1;if(ie.wireframe===!0){if(Ce=xe.getWireframeAttribute(J),Ce===void 0)return;De=2}let ot=J.drawRange,at=J.attributes.position,Pe=ot.start*De,nt=(ot.start+ot.count)*De;me!==null&&(Pe=Math.max(Pe,me.start*De),nt=Math.min(nt,(me.start+me.count)*De)),Ce!==null?(Pe=Math.max(Pe,0),nt=Math.min(nt,Ce.count)):at!=null&&(Pe=Math.max(Pe,0),nt=Math.min(nt,at.count));let jt=nt-Pe;if(jt<0||jt===1/0)return;let At;nn.setup(ee,ie,we,J,Ce);let Ct=tn;if(Ce!==null&&(At=rt.get(Ce),Ct=Xt,Ct.setIndex(At)),ee.isMesh)ie.wireframe===!0?(ce.setLineWidth(ie.wireframeLinewidth*re()),Ct.setMode(V.LINES)):Ct.setMode(V.TRIANGLES);else if(ee.isLine){let it=ie.linewidth;it===void 0&&(it=1),ce.setLineWidth(it*re()),ee.isLineSegments?Ct.setMode(V.LINES):ee.isLineLoop?Ct.setMode(V.LINE_LOOP):Ct.setMode(V.LINE_STRIP)}else ee.isPoints?Ct.setMode(V.POINTS):ee.isSprite&&Ct.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))Ct.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let it=ee._multiDrawStarts,St=ee._multiDrawCounts,Kt=ee._multiDrawCount,Ue=Ce?rt.get(Ce).bytesPerElement:1,He=be.get(ie).currentProgram.getUniforms();for(let jn=0;jn<Kt;jn++)He.setValue(V,"_gl_DrawID",jn),Ct.render(it[jn]/Ue,St[jn])}else if(ee.isInstancedMesh)Ct.renderInstances(Pe,jt,ee.count);else if(J.isInstancedBufferGeometry){let it=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,St=Math.min(J.instanceCount,it);Ct.renderInstances(Pe,jt,St)}else Ct.render(Pe,jt)},this.compile=function(A,W,J=null){J===null&&(J=A),B!==null&&B.renderStart(A,W,J),M=Et.get(J),M.init(W),R.push(M),J.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),A!==J&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),L=this.localClippingEnabled,b=Tt.init(this.clippingPlanes,L),b===!0&&Tt.setGlobalState(this.clippingPlanes,W),B!==null&&Re.render(M.state.shadowsArray,J,W);let ie=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let me=ee.material;if(me)if(Array.isArray(me))for(let Me=0;Me<me.length;Me++){let we=me[Me];_m(we,J,W,ee),ie.add(we)}else _m(me,J,W,ee),ie.add(me)}),M=R.pop(),B!==null&&B.renderEnd(),ie},this.compileAsync=function(A,W,J=null){let ie=this.compile(A,W,J);return new Promise(ee=>{function me(){ie.forEach(function(Me){let we=be.get(Me).currentProgram;(we===void 0||we.isReady())&&ie.delete(Me)}),ie.size!==0?setTimeout(me,10):ee(A)}ge.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let du=null;function ym(){Os.stop()}function xm(){Os.start()}let Os=new Mv;function pu(A,W,J,ie){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let me=W.isArrayCamera?E:te;if(!A.frustumCulled||A.intersectsFrustum(me)){ie&&Q.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let Me=Ne.update(A),we=A.material;we.visible&&S.push(A,Me,we,J,Q.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let me=W.isArrayCamera?E:te;if(!A.frustumCulled||A.intersectsFrustum(me)){let Me=Ne.update(A),we=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Q.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),Q.copy(Me.boundingSphere.center)),Q.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(we)){let Ce=Me.groups;for(let De=0,ot=Ce.length;De<ot;De++){let at=Ce[De],Pe=we[at.materialIndex];Pe&&Pe.visible&&S.push(A,Me,Pe,J,Q.z,at,W)}}else we.visible&&S.push(A,Me,we,J,Q.z,null,W)}}}let ee=A.children;for(let me=0,Me=ee.length;me<Me;me++)pu(ee[me],W,J,ie)}function Sm(A,W,J,ie){let{opaque:ee,transmissive:me,transparent:Me}=A;M.setupLightsView(J),b===!0&&Tt.setGlobalState(C.clippingPlanes,J),ie&&ce.viewport(de.copy(ie)),ee.length>0&&nl(ee,W,J),me.length>0&&nl(me,W,J),Me.length>0&&nl(Me,W,J),ce.buffers.depth.setTest(!0),ce.buffers.depth.setMask(!0),ce.buffers.color.setMask(!0),ce.setPolygonOffset(!1)}function Mm(A,W,J,ie){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let at=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new Rn(1,1,{generateMipmaps:!0,type:at?bi:ni,minFilter:As,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:st.workingColorSpace})}let ee=M.state.transmissionRenderTarget[ie.id],me=ie.viewport||de;ee.setSize(me.z*C.transmissionResolutionScale,me.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),we=C.getActiveCubeFace(),Ce=C.getActiveMipmapLevel();C.setRenderTarget(ee),C.getClearColor(pe),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),F&&tt.render(J);let De=C.toneMapping;C.toneMapping=Mi;let ot=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),b===!0&&Tt.setGlobalState(C.clippingPlanes,ie),nl(A,J,ie),Ae.updateMultisampleRenderTarget(ee),Ae.updateRenderTargetMipmap(ee),ge.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Pe=0,nt=W.length;Pe<nt;Pe++){let jt=W[Pe],{object:At,geometry:Ct,material:it,group:St}=jt;if(it.side===Si&&At.layers.test(ie.layers)){let Kt=it.side;it.side=on,it.needsUpdate=!0,bm(At,J,ie,Ct,it,St),it.side=Kt,it.needsUpdate=!0,at=!0}}at===!0&&(Ae.updateMultisampleRenderTarget(ee),Ae.updateRenderTargetMipmap(ee))}C.setRenderTarget(Me,we,Ce),C.setClearColor(pe,ae),ot!==void 0&&(ie.viewport=ot),C.toneMapping=De}function nl(A,W,J){let ie=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,me=A.length;ee<me;ee++){let Me=A[ee],{object:we,geometry:Ce,group:De}=Me,ot=Me.material;ot.allowOverride===!0&&ie!==null&&(ot=ie),we.layers.test(J.layers)&&bm(we,W,J,Ce,ot,De)}}function bm(A,W,J,ie,ee,me){B!==null&&ee.isNodeMaterial&&B.setObject(A,ee),A.onBeforeRender(C,W,J,ie,ee,me),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(C,W,J,ie,A,me),ee.transparent===!0&&ee.side===Si&&ee.forceSinglePass===!1?(ee.side=on,ee.needsUpdate=!0,C.renderBufferDirect(J,W,ie,ee,A,me),ee.side=Kr,ee.needsUpdate=!0,C.renderBufferDirect(J,W,ie,ee,A,me),ee.side=Si):C.renderBufferDirect(J,W,ie,ee,A,me),A.onAfterRender(C,W,J,ie,ee,me)}function wm(A){let W=0;for(let J of A)J.texture!==null&&W++;return W}function Mo(A,W,J){W.isScene!==!0&&(W=oe);let ie=be.get(A),ee=M.state.lights,me=M.state.shadowsArray,Me=ee.state.version,we=$e.getParameters(A,ee.state,me,W,J,M.state.lightProbeGridArray),Ce=$e.getProgramCacheKey(we),De=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ie.fog=W.fog;let ot=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=dt.get(A.envMap||ie.environment,ot),ie.envMapRotation=ie.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,De===void 0&&(A.addEventListener("dispose",vm),De=new Map,ie.programs=De,ie.programVariants=new Map);let at=De.get(Ce);if(at!==void 0){if(ie.currentProgram===at&&ie.lightsStateVersion===Me)return Tm(A,we),at}else we.uniforms=$e.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,J,we),A.onBeforeCompile(we,C),at=$e.acquireProgram(we,Ce),De.set(Ce,at),ie.uniforms=we.uniforms;let Pe=ie.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Pe.clippingPlanes=Tt.uniform),Tm(A,we),ie.needsLights=(function(nt){return nt.isMeshLambertMaterial||nt.isMeshToonMaterial||nt.isMeshPhongMaterial||nt.isMeshStandardMaterial||nt.isShadowMaterial||nt.isShaderMaterial&&nt.lights===!0})(A),ie.lightsStateVersion=Me,ie.needsLights&&(Pe.ambientLightColor.value=ee.state.ambient,Pe.lightProbe.value=ee.state.probe,Pe.sunLights.value=ee.state.sun,Pe.sunLightShadows.value=ee.state.sunShadow,Pe.directionalLights.value=ee.state.directional,Pe.directionalLightShadows.value=ee.state.directionalShadow,Pe.spotLights.value=ee.state.spot,Pe.spotLightShadows.value=ee.state.spotShadow,Pe.rectAreaLights.value=ee.state.rectArea,Pe.ltc_1.value=ee.state.rectAreaLTC1,Pe.ltc_2.value=ee.state.rectAreaLTC2,Pe.pointLights.value=ee.state.point,Pe.pointLightShadows.value=ee.state.pointShadow,Pe.hemisphereLights.value=ee.state.hemi,Pe.sunShadowMatrix.value=ee.state.sunShadowMatrix,Pe.sunShadowCascade.value=ee.state.sunShadowCascade,Pe.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Pe.spotLightMatrix.value=ee.state.spotLightMatrix,Pe.spotLightMap.value=ee.state.spotLightMap,Pe.pointShadowMatrix.value=ee.state.pointShadowMatrix),ie.numLightProbeGrids=wm(M.state.lightProbeGridArray),ie.currentProgram=at,ie.uniformsList=null,at}function Em(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=so.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Tm(A,W){let J=be.get(A);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Am(A){let W=be.get(A);return W.__readFormat===A.format&&W.__readType===A.type||(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Se.textureFormatReadable(A.format),W.__typeReadable=Se.textureTypeReadable(A.type)),W}Os.setAnimationLoop(function(A){du&&du(A)}),typeof self<"u"&&Os.setContext(self),this.setAnimationLoop=function(A){du=A,Bt.setAnimationLoop(A),A===null?Os.stop():Os.start()},Bt.addEventListener("sessionstart",ym),Bt.addEventListener("sessionend",xm),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0)return void Oe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(G===!0)return;B!==null&&B.renderStart(A,W);let J=Bt.enabled===!0&&Bt.isPresenting===!0,ie=D!==null&&(q===null||J)&&D.begin(C,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Bt.enabled!==!0||Bt.isPresenting!==!0||D!==null&&D.isCompositing()!==!1||(Bt.cameraAutoUpdate===!0&&Bt.updateCamera(W),W=Bt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,W,q),M=Et.get(A,R.length),M.init(W),M.state.textureUnits=Ae.getTextureUnits(),R.push(M),j.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?E.setFromArrayCamera(W):te.setFromProjectionMatrix(j,Pp,W.reversedDepth),L=this.localClippingEnabled,b=Tt.init(this.clippingPlanes,L),S=pt.get(A,T.length),S.init(),T.push(S),this.info.render.frame++,Bt.enabled===!0&&Bt.isPresenting===!0){let me=C.xr.getDepthSensingMesh();me!==null&&pu(me,W,-1/0,C.sortObjects)}pu(A,W,0,C.sortObjects),S.finish(),B!==null&&B.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(ve,ne),F=Bt.enabled===!1||Bt.isPresenting===!1||Bt.hasDepthSensing()===!1,F&&tt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),b===!0&&Tt.beginShadows();let ee=M.state.shadowsArray;if(Re.render(ee,A,W),b===!0&&Tt.endShadows(),(ie&&D.hasRenderPass())===!1){let me=S.opaque,Me=S.transmissive;if(M.setupLights(),W.isArrayCamera){let we=W.cameras;if(Me.length>0)for(let Ce=0,De=we.length;Ce<De;Ce++)Mm(me,Me,A,we[Ce]);F&&tt.render(A);for(let Ce=0,De=we.length;Ce<De;Ce++){let ot=we[Ce];Sm(S,A,ot,ot.viewport)}}else Me.length>0&&Mm(me,Me,A,W),F&&tt.render(A),Sm(S,A,W)}q!==null&&U===0&&(Ae.updateMultisampleRenderTarget(q),Ae.updateRenderTargetMipmap(q)),ie&&D.end(C),A.isScene===!0&&A.onAfterRender(C,A,W),nn.resetDefaultState(),K=-1,Z=null,R.pop(),R.length>0?(M=R[R.length-1],Ae.setTextureUnits(M.state.textureUnits),b===!0&&Tt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,T.pop(),S=T.length>0?T[T.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,W,J){let ie=be.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),be.get(A.texture).__webglTexture=W,be.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:J,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let J=be.get(A);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,J=0){q=A,O=W,U=J;let ie=null,ee=!1,me=!1;if(A){let Me=be.get(A);if(Me.__useDefaultFramebuffer!==void 0)return ce.bindFramebuffer(V.FRAMEBUFFER,Me.__webglFramebuffer),de.copy(A.viewport),H.copy(A.scissor),he=A.scissorTest,ce.viewport(de),ce.scissor(H),ce.setScissorTest(he),void(K=-1);if(Me.__webglFramebuffer===void 0)Ae.setupRenderTarget(A);else if(Me.__hasExternalTextures)Ae.rebindTextures(A,be.get(A.texture).__webglTexture,be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let De=A.depthTexture;if(Me.__boundDepthTexture!==De){if(De!==null&&be.has(De)&&(A.width!==De.image.width||A.height!==De.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ae.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(me=!0);let Ce=be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ie=Array.isArray(Ce[W])?Ce[W][J]:Ce[W],ee=!0):ie=A.samples>0&&Ae.useMultisampledRTT(A)===!1?be.get(A).__webglMultisampledFramebuffer:Array.isArray(Ce)?Ce[J]:Ce,de.copy(A.viewport),H.copy(A.scissor),he=A.scissorTest}else de.copy(Y).multiplyScalar(ye).floor(),H.copy(se).multiplyScalar(ye).floor(),he=I;if(J!==0&&(ie=N),ce.bindFramebuffer(V.FRAMEBUFFER,ie)&&ce.drawBuffers(A,ie),ce.viewport(de),ce.scissor(H),ce.setScissorTest(he),ee){let Me=be.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,Me.__webglTexture,J)}else if(me){let Me=W;for(let we=0;we<A.textures.length;we++){let Ce=be.get(A.textures[we]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+we,Ce.__webglTexture,J,Me)}}else if(A!==null&&J!==0){let Me=be.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Me.__webglTexture,J)}K=-1},this.readRenderTargetPixels=function(A,W,J,ie,ee,me,Me,we=0){if(!A||!A.isWebGLRenderTarget)return void Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){ce.bindFramebuffer(V.FRAMEBUFFER,Ce);try{let De=A.textures[we],ot=De.format,at=De.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+we);let Pe=Am(De);if(Pe.__formatReadable===!1)return void Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)return void Oe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=A.width-ie&&J>=0&&J<=A.height-ee&&V.readPixels(W,J,ie,ee,Lt.convert(ot),Lt.convert(at),me)}finally{let De=q!==null?be.get(q).__webglFramebuffer:null;ce.bindFramebuffer(V.FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(A,W,J,ie,ee,me,Me,we=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ce=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ce=Ce[Me],Array.isArray(Ce)&&(Ce=Ce[0])),Ce){if(W>=0&&W<=A.width-ie&&J>=0&&J<=A.height-ee){ce.bindFramebuffer(V.FRAMEBUFFER,Ce);let De=A.textures[we],ot=De.format,at=De.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+we);let Pe=Am(De);if(Pe.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Pe.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let nt=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,nt),V.bufferData(V.PIXEL_PACK_BUFFER,me.byteLength,V.STREAM_READ),V.readPixels(W,J,ie,ee,Lt.convert(ot),Lt.convert(at),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let jt=q!==null?be.get(q).__webglFramebuffer:null;ce.bindFramebuffer(V.FRAMEBUFFER,jt);let At=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await q0(V,At,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,nt),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,me),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(nt),V.deleteSync(At),me}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,J=0){let ie=Math.pow(2,-J),ee=Math.floor(A.image.width*ie),me=Math.floor(A.image.height*ie),Me=W!==null?W.x:0,we=W!==null?W.y:0;Ae.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Me,we,ee,me),ce.unbindTexture()},this.copyTextureToTexture=function(A,W,J=null,ie=null,ee=0,me=0){let Me,we,Ce,De,ot,at,Pe,nt,jt,At=A.isCompressedTexture?A.mipmaps[me]:A.image;if(J!==null)Me=J.max.x-J.min.x,we=J.max.y-J.min.y,Ce=J.isBox3?J.max.z-J.min.z:1,De=J.min.x,ot=J.min.y,at=J.isBox3?J.min.z:0;else{let oi=Math.pow(2,-ee);Me=Math.floor(At.width*oi),we=Math.floor(At.height*oi),Ce=A.isDataArrayTexture?At.depth:A.isData3DTexture?Math.floor(At.depth*oi):1,De=0,ot=0,at=0}ie!==null?(Pe=ie.x,nt=ie.y,jt=ie.z):(Pe=0,nt=0,jt=0);let Ct=Lt.convert(W.format),it=Lt.convert(W.type),St;W.isData3DTexture?(Ae.setTexture3D(W,0),St=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ae.setTexture2DArray(W,0),St=V.TEXTURE_2D_ARRAY):(Ae.setTexture2D(W,0),St=V.TEXTURE_2D),ce.activeTexture(V.TEXTURE0),ce.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),ce.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),ce.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let Kt=ce.getParameter(V.UNPACK_ROW_LENGTH),Ue=ce.getParameter(V.UNPACK_IMAGE_HEIGHT),He=ce.getParameter(V.UNPACK_SKIP_PIXELS),jn=ce.getParameter(V.UNPACK_SKIP_ROWS),fu=ce.getParameter(V.UNPACK_SKIP_IMAGES);ce.pixelStorei(V.UNPACK_ROW_LENGTH,At.width),ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,At.height),ce.pixelStorei(V.UNPACK_SKIP_PIXELS,De),ce.pixelStorei(V.UNPACK_SKIP_ROWS,ot),ce.pixelStorei(V.UNPACK_SKIP_IMAGES,at);let bo=A.isDataArrayTexture||A.isData3DTexture,wo=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let oi=be.get(A),hr=be.get(W),Bi=be.get(oi.__renderTarget),mu=be.get(hr.__renderTarget);ce.bindFramebuffer(V.READ_FRAMEBUFFER,Bi.__webglFramebuffer),ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,mu.__webglFramebuffer);for(let ur=0;ur<Ce;ur++)bo&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.get(A).__webglTexture,ee,at+ur),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.get(W).__webglTexture,me,jt+ur)),V.blitFramebuffer(De,ot,De+Me,ot+we,Pe,nt,Pe+Me,nt+we,V.DEPTH_BUFFER_BIT,V.NEAREST);ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||be.has(A)){let oi=be.get(A),hr=be.get(W);ce.bindFramebuffer(V.READ_FRAMEBUFFER,z),ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let Bi=0;Bi<Ce;Bi++)bo?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,oi.__webglTexture,ee,at+Bi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,oi.__webglTexture,ee),wo?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,hr.__webglTexture,me,jt+Bi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,hr.__webglTexture,me),ee!==0?V.blitFramebuffer(De,ot,De+Me,ot+we,Pe,nt,Pe+Me,nt+we,V.COLOR_BUFFER_BIT,V.NEAREST):wo?V.copyTexSubImage3D(St,me,Pe,nt,jt+Bi,De,ot,Me,we):V.copyTexSubImage2D(St,me,Pe,nt,De,ot,Me,we);ce.bindFramebuffer(V.READ_FRAMEBUFFER,null),ce.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else wo?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(St,me,Pe,nt,jt,Me,we,Ce,Ct,it,At.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(St,me,Pe,nt,jt,Me,we,Ce,Ct,At.data):V.texSubImage3D(St,me,Pe,nt,jt,Me,we,Ce,Ct,it,At):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,me,Pe,nt,Me,we,Ct,it,At.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,me,Pe,nt,At.width,At.height,Ct,At.data):V.texSubImage2D(V.TEXTURE_2D,me,Pe,nt,Me,we,Ct,it,At);ce.pixelStorei(V.UNPACK_ROW_LENGTH,Kt),ce.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ue),ce.pixelStorei(V.UNPACK_SKIP_PIXELS,He),ce.pixelStorei(V.UNPACK_SKIP_ROWS,jn),ce.pixelStorei(V.UNPACK_SKIP_IMAGES,fu),me===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(St),ce.unbindTexture()},this.initRenderTarget=function(A){be.get(A).__webglFramebuffer===void 0&&Ae.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ae.setTextureCube(A,0):A.isData3DTexture?Ae.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ae.setTexture2DArray(A,0):Ae.setTexture2D(A,0),ce.unbindTexture()},this.resetState=function(){O=0,U=0,q=null,ce.reset(),nn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Pp}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=st._getDrawingBufferColorSpace(e),t.unpackColorSpace=st._getUnpackColorSpace()}};var ut={id:"trip",name:"\u51FA\u5DEE",caseShell:8034876,caseTrim:2370872,lining:5464178,lidInner:4674399,ground:1317410,bg:1185567,matcap:{key:[1,.95,.84],fill:[.42,.58,.86],ambient:[.46,.5,.58],rim:[.85,.95,1]},items:{},decals:["ring"],decalColor:"#fff6e0"},lh={"book.pages":16773583,"charger.plug":16752412,"bottle.label":16052194,"bottle.cap":883310,"ball.stripe":16774888,"camera.lens":13496319,"camera.shutter":16735581,"camera.plate":12831442,"book.label":16183782,"socks.cuff":14272767,"hat.band":5913890,"laptop.screen":11125990,"kit.zip":15331820,"toy.muzzle":16773590,"toy.belly":14086651},ef=[{id:"trip",name:"\u51FA\u5DEE",packed:!0},{id:"beach",name:"\u6D77\u6EE9",packed:!0},{id:"holiday",name:"\u8282\u65E5",packed:!1},{id:"winter",name:"\u51AC\u65E5",packed:!1}],tr=ut,oo=()=>tr,Ps=i=>typeof i=="number"?i:parseInt(String(i).replace("#",""),16);function qA(i){let e={};for(let n of ht)i.items&&i.items[n.id]!=null&&(e[n.id]=Ps(i.items[n.id]));let t={};for(let[n,s]of Object.entries(i.accents||{}))t[n]=Ps(s);return{...ut,...i,caseShell:Ps(i.caseShell??ut.caseShell),caseTrim:Ps(i.caseTrim??ut.caseTrim),lining:Ps(i.lining??ut.lining),lidInner:Ps(i.lidInner??ut.lidInner),ground:Ps(i.ground??ut.ground),bg:Ps(i.bg??ut.bg),matcap:{...ut.matcap,...i.matcap||{}},items:e,accents:{...lh,...t},decals:Array.isArray(i.decals)?i.decals:[]}}async function XA(i){let e=new AbortController,t=setTimeout(()=>e.abort(),2500);try{let n=await fetch(new URL("assets/themes/"+i+"/theme.json",document.baseURI).href,{signal:e.signal});if(!n.ok)throw new Error("HTTP "+n.status);return qA(await n.json())}finally{clearTimeout(t)}}async function Lv(i){let e=i;if(!e)try{e=localStorage.getItem("g01.theme")||"trip"}catch{e="trip"}return tf(e)}async function tf(i){let e=ef.find(t=>t.id===i);if(!e||!e.packed||i===ut.id)tr=ut;else try{tr=await XA(i)}catch{tr=ut}try{localStorage.setItem("g01.theme",tr.id)}catch{}return tr}function nf(i){let e=tr.decals||[];if(!e.length)return null;let t=2166136261;for(let n of i)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return e[t%e.length]}var Nv=i=>{let e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]},Dv=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2];function Fv(i=ut.matcap){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=n.createImageData(256,256),r=i.key||ut.matcap.key,o=i.fill||ut.matcap.fill,a=i.ambient||ut.matcap.ambient,l=i.rim||ut.matcap.rim,c=Nv([-.5,.62,.6]),h=Nv([.6,-.35,.5]);for(let f=0;f<256;f++)for(let p=0;p<256;p++){let d=(p+.5)/256*2-1,v=1-(f+.5)/256*2,m=d*d+v*v,g=Math.sqrt(Math.max(0,1-m)),_=[d,v,g],y=Math.max(0,Dv(_,c)),x=Math.max(0,Dv(_,h)),S=y**28*.55,M=(1-g)**3*.28,T=(f*256+p)*4;for(let R=0;R<3;R++){let D=a[R]+r[R]*(.78*y**1.5+S)+o[R]*.42*x+l[R]*M;s.data[T+R]=Math.round(Math.min(1,D)*255)}s.data[T+3]=255}n.putImageData(s,0,0);let u=new Qi(t);return u.colorSpace=is,u}var sf=(i,e,t)=>Math.max(e,Math.min(t,i));function et(i,e,t,n=.04,s=2){n=Math.min(n,i/2-1e-4,e/2-1e-4,t/2-1e-4);let r=new kn(i,e,t,s,s,s),o=i/2-n,a=e/2-n,l=t/2-n,c=r.attributes.position,h=r.attributes.normal;for(let u=0;u<c.count;u++){let f=c.getX(u),p=c.getY(u),d=c.getZ(u),v=sf(f,-o,o),m=sf(p,-a,a),g=sf(d,-l,l),_=f-v,y=p-m,x=d-g,S=Math.hypot(_,y,x)||1;_/=S,y/=S,x/=S,c.setXYZ(u,v+_*n,m+y*n,g+x*n),h.setXYZ(u,_,y,x)}return r}function Ve(i,e=[0,0,0],t=[0,0,0],n=null,s={}){let r=new Ge().compose(new P(e[0],e[1],e[2]),new Dt().setFromEuler(new Un(t[0],t[1],t[2])),new P(...n||[1,1,1]));return i.applyMatrix4(r),{geo:i,...s}}var rs=(i,e,t,n=18)=>new yi(i,e,t,n),Is=(i,e=16,t=12,...n)=>new jr(i,e,t,...n),ch=Math.PI/2;function YA(i){let e=[],t=[],n=[],s=[];for(let o of i){let a=o.geo.index?o.geo.toNonIndexed():o.geo,l=a.attributes.position,c=a.attributes.normal;for(let h=0;h<l.count;h++){let u=l.getX(h),f=l.getY(h),p=l.getZ(h);e.push(u,f,p),t.push(c.getX(h),c.getY(h),c.getZ(h)),n.push(o.where&&o.where(u,f,p)||o.accent||"base"),s.push(o.shade??1)}}let r=new xt;return r.setAttribute("position",new Le(e,3)),r.setAttribute("normal",new Le(t,3)),r.setAttribute("color",new Le(new Float32Array(e.length),3)),r.userData={role:n,shade:s},r.computeBoundingSphere(),r}function Bv(i,e,t){let n=new Xe(e),s=i.attributes.color,{role:r,shade:o}=i.userData,a={};for(let l=0;l<r.length;l++){let c=n;r[l]!=="base"&&(c=a[r[l]]||(a[r[l]]=new Xe(t[r[l]]??16777215))),s.setXYZ(l,c.r*o[l],c.g*o[l],c.b*o[l])}s.needsUpdate=!0}function $A(i,e,t,n,s=.01){let r=new Ys,o=i/2-s,a=e/2-s,l=.05;r.moveTo(-o+l,-a),r.lineTo(o-l,-a),r.quadraticCurveTo(o,-a,o,-a+l),r.lineTo(o,a-l),r.quadraticCurveTo(o,a,o-l,a),r.lineTo(n,a),r.absarc(0,a,n,0,Math.PI,!0),r.lineTo(-o+l,a),r.quadraticCurveTo(-o,a,-o,a-l),r.lineTo(-o,-a+l),r.quadraticCurveTo(-o,-a,-o+l,-a);let c=Math.max(.004,t-2*s),h=new Xr(r,{depth:c,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:10});return h.rotateX(Math.PI/2),h.translate(0,c/2,0),h}var ZA={shirt:()=>[Ve(et(.36,.2,.46,.06),[0,0,.01]),Ve(et(.13,.17,.22,.05),[-.225,0,-.09],[0,.22,0]),Ve(et(.13,.17,.22,.05),[.225,0,-.09],[0,-.22,0]),Ve(et(.17,.05,.07,.02),[0,.1,-.2],[0,0,0],null,{shade:.78}),Ve(et(.04,.014,.3,.006),[0,.103,.05],[0,0,0],null,{shade:.86})],jeans:()=>[Ve(et(.5,.26,.18,.06),[0,0,-.18]),Ve(et(.17,.26,.38,.055),[-.135,-.01,.08],[0,-.04,0]),Ve(et(.17,.26,.38,.055),[.135,-.01,.08],[0,.08,0])],book:()=>[Ve(et(.46,.32,.34,.025)),Ve(et(.24,.008,.16,.012),[0,.163,0],[0,0,0],null,{accent:"book.label"}),Ve(rs(.045,.045,.46,12),[0,0,-.165],[0,0,ch],null,{shade:.82}),Ve(et(.42,.27,.025,.01),[0,0,.172],[0,0,0],null,{accent:"book.pages"}),Ve(et(.04,.012,.1,.004),[.1,-.1,.225],[0,.15,0],null,{accent:"book.ribbon"})],charger:()=>[Ve(et(.2,.2,.16,.045),[-.1,0,0]),Ve(et(.07,.04,.06,.012),[-.1,.115,0],[0,0,0],null,{accent:"charger.plug"}),Ve(new Yr(.13,.03,8,28),[.08,-.07,0],[ch,0,0],null,{shade:.88})],bottle:()=>[Ve(rs(.135,.15,.3),[0,-.09,0],[0,0,0],null,{where:(i,e)=>Math.abs(e+.09)<.05?"bottle.label":null}),Ve(rs(.055,.135,.07),[0,.095,0]),Ve(rs(.05,.055,.09),[0,.17,0]),Ve(rs(.062,.062,.05,14),[0,.235,0],[0,0,0],null,{accent:"bottle.cap"})],ball:()=>[Ve(Is(.25,22,14),[0,0,0],[0,0,0],null,{where:(i,e,t)=>Math.floor((Math.atan2(t,i)+Math.PI)/(Math.PI/3))%2===0?"ball.stripe":null})],camera:()=>[Ve(et(.38,.2,.26,.03),[0,0,-.04]),Ve(et(.36,.014,.24,.012),[0,.103,-.04],[0,0,0],null,{accent:"camera.plate"}),Ve(rs(.115,.12,.17,20),[0,0,.185],[ch,0,0],null,{shade:1.2}),Ve(rs(.088,.088,.012,20),[0,0,.277],[ch,0,0],null,{accent:"camera.lens"}),Ve(et(.12,.05,.1,.02),[0,.115,-.06],[0,0,0],null,{accent:"camera.plate"}),Ve(et(.05,.02,.04,.006),[.12,.105,-.1],[0,0,0],null,{accent:"camera.shutter"})],socks:()=>[Ve(et(.13,.11,.24,.025),[-.035,0,-.03],[0,0,0],null,{where:(i,e,t)=>e>.02&&t<-.09?"socks.cuff":null}),Ve(et(.2,.11,.13,.025),[.035,0,.085])],hat:()=>[Ve(rs(.25,.25,.025,26),[0,-.075,0]),Ve(rs(.125,.145,.16,22),[0,0,0],[0,0,0],null,{where:(i,e)=>e<-.045?"hat.band":null})],laptop:()=>[Ve($A(.5,.36,.05,.05,.012)),Ve(et(.5,.03,.045,.012),[0,.012,-.165]),Ve(et(.42,.01,.25,.004),[0,.027,-.01],[0,0,0],null,{accent:"laptop.screen"})],kit:()=>[Ve(new yi(.1,.1,.28,18,1,!1,Math.PI,Math.PI).rotateZ(-Math.PI/2),[0,-.1,0]),Ve(et(.28,.03,.2,.012),[0,-.085,0]),Ve(et(.28,.012,.022,.005),[0,.1,0],[0,0,0],null,{accent:"kit.zip"}),Ve(et(.06,.012,.026,.005),[.165,.05,0],[0,0,.5],null,{accent:"kit.zip"})],toy:()=>[Ve(Is(.115,16,12),[0,-.04,0],[0,0,0],[1,.85,.75],{where:(i,e,t)=>e<-.04&&t>.055?"toy.belly":null}),Ve(Is(.09,16,12),[0,.065,.02]),Ve(Is(.042,10,8),[-.078,.145,.01]),Ve(Is(.042,10,8),[.078,.145,.01]),Ve(Is(.04,10,8),[0,.05,.105],[0,0,0],[1,.8,.6],{accent:"toy.muzzle"}),Ve(Is(.045,10,8),[-.135,-.03,.03]),Ve(Is(.045,10,8),[.135,-.03,.03])]};function Ov(i){let e=ht[i],t=YA((ZA[e.id]||(()=>[Ve(et(...e.size,.03))]))());return e.id==="socks"&&t.scale(1.3,1.3,1.3),t}function Uv(){return et(1,.026,.07,.008)}function zv(){return et(.085,.038,.1,.012)}function hh(i){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");if(i==="ring")n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.arc(64/2,64/2,64/2-6,0,Math.PI*2),n.stroke(),n.filter="blur(2px)",n.drawImage(t,0,0);else{let r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64)}let s=new Qi(t);return s.colorSpace=is,s}function kv(i,e=ut.decalColor){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(s.translate(256/2,256/2),s.fillStyle=e,s.strokeStyle=e,s.lineCap="round",s.lineJoin="round",i==="palm"){s.lineWidth=16,s.beginPath(),s.moveTo(-14,96),s.quadraticCurveTo(-6,20,14,-26),s.stroke(),s.lineWidth=12;for(let[o,a]of[[-92,-18],[-70,-62],[-16,-86],[40,-70],[78,-26]])s.beginPath(),s.moveTo(14,-26),s.quadraticCurveTo((14+o)/2,(a-26)/2-40,o,a),s.stroke()}else if(i==="sun"){s.beginPath(),s.arc(0,0,44,0,Math.PI*2),s.fill(),s.lineWidth=12;for(let o=0;o<8;o++){let a=o/8*Math.PI*2;s.beginPath(),s.moveTo(Math.cos(a)*66,Math.sin(a)*66),s.lineTo(Math.cos(a)*92,Math.sin(a)*92),s.stroke()}}else if(i==="shell"){s.beginPath(),s.moveTo(0,84);for(let o=0;o<=8;o++){let a=Math.PI+o/8*Math.PI;s.lineTo(Math.cos(a)*92,Math.sin(a)*92+14)}s.closePath(),s.fill()}else{s.beginPath();for(let o=0;o<10;o++){let a=o%2?40:96,l=-Math.PI/2+o/10*Math.PI*2;s.lineTo(Math.cos(l)*a,Math.sin(l)*a)}s.closePath(),s.fill()}let r=new Qi(n);return r.colorSpace=is,r}var ls=document.querySelector("#c"),rf=new URLSearchParams(location.search),Vv={aa:rf.get("aa")!=="0"&&Be.RENDER.antialias,pr:rf.has("pr")?Yt(Number(rf.get("pr"))||1,.25,2):Math.min(window.devicePixelRatio,Be.RENDER.maxPixelRatio)},JA=2,za=Be.CASE,as=null,Zt=null,Jt=null;var ph=new P(0,1.6,1).normalize(),Gv=new P(0,ph.z,-ph.y).normalize(),Hv=-.12,vh=ut,ao=null,uh=null,ho=null,_h=Be.LIMITS.maxItems,yh=ht.map((i,e)=>Ov(e)),pf=ht.map(i=>new Vn({color:16777215,vertexColors:!0,transparent:(i.alpha??1)<1,opacity:i.alpha??1})),KA=new Sn({color:0}),Ti=ht.map((i,e)=>{let t=new _i(yh[e],pf[e],_h);return t.instanceMatrix.setUsage(no),t.frustumCulled=!1,t.userData.type=e,t.count=0,t}),Ds=ht.map(()=>[]),Wn=new _i(new Hr(1,18).rotateX(-Math.PI/2),new Sn({map:hh("blob"),color:726048,transparent:!0,opacity:.78,depthWrite:!1}),_h);Wn.instanceMatrix.setUsage(no);Wn.frustumCulled=!1;Wn.count=0;Wn.renderOrder=1;var fh=[],cf=0,Kv=12,QA=2040627,eC=16758531,Wv=.012,Qv=new Vn({color:QA}),e_=new Vn({color:eC}),Ai=new _i(Uv(),Qv,Kv),cs=new _i(zv(),e_,Kv);for(let i of[Ai,cs])i.instanceMatrix.setUsage(no),i.frustumCulled=!1,i.count=0,i.visible=!1,i.renderOrder=2;var mh=[],Fa=0;function ff(){let i=Fa>0&&ho!=="silhouette";Ai.visible=i,cs.visible=i}var t_=11187910,tC="#1f2a44",nC=.03,n_=et(1,1,1,.12),i_=new Vn({color:t_}),qn=new _i(n_,i_,_h);function iC(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle=tC,t.font='bold 104px system-ui, -apple-system, "Segoe UI", "Noto Sans", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("?",128/2,128/2+6);let n=new Qi(e);return n.colorSpace=is,n}var Xn=new _i(new ti(1,1),new Sn({map:iC(),transparent:!0,depthWrite:!1}),_h);for(let i of[qn,Xn])i.instanceMatrix.setUsage(no),i.frustumCulled=!1,i.count=0,i.visible=!1;qn.userData.fog=!0;Xn.renderOrder=3;var ln=[],s_=!1;function r_(){qn.count=Xn.count=ln.length,xh()}function xh(){let i=s_&&ho!=="silhouette";qn.visible=i&&qn.count>0,Xn.visible=i&&Xn.count>0}function o_(i){s_=!!i,xh()}var Ba=new Vn({color:ut.caseShell}),Oa=new Vn({color:ut.lining}),hf=new Vn({color:ut.lidInner}),lo=new Vn({color:ut.caseTrim}),sC=new Sn({color:14278115}),mf=new Sn({color:ut.ground}),rC=new Sn({color:16777215}),Ua=new mi,a_=[],l_=io.degToRad(-105),oC=0,Mn={hinge:null,closed:!1,anim:null},Na=null,Da=null,Hn=null;function ii(i,e,t,n,s,r=Ua){let o=new Vt(i,e);return o.position.set(t,n,s),o.userData.mat=e,r.add(o),a_.push(o),o}function aC(){let{w:i,d:e,h:t,wall:n}=za,s=.01;ii(et(i+2*n+2*s,.16,e+2*n+2*s,.05),Oa,0,-.08,0);for(let a of[-1,1])ii(et(n,t,e+2*n+2*s,.03),Ba,a*(i/2+s+n/2),t/2,0),ii(new kn(s,t-.03,e),Oa,a*(i/2+s/2),(t-.03)/2,0),ii(et(i,t,n,.03),Ba,0,t/2,a*(e/2+s+n/2)),ii(new kn(i,t-.03,s),Oa,0,(t-.03)/2,a*(e/2+s/2)),ii(et(n+2*s+.04,.03,e+2*n+2*s+.04,.012),lo,a*(i/2+s+n/2),t+.015,0),ii(et(i,.03,n+2*s+.04,.012),lo,0,t+.015,a*(e/2+s+n/2));ii(et(i*.4,.08,.08,.03),lo,0,t*.55,e/2+s+n+.03);let r=new mi;r.position.set(0,t,-(e/2+s+n)),r.rotation.x=l_,Ua.add(r),ii(new yi(.045,.045,i*.92,10).rotateZ(Math.PI/2),lo,0,t,-(e/2+s+n));let o=e+2*n+2*s;ii(et(i+2*n+2*s,.12,o,.05),Ba,0,.06,o/2,r),ii(et(i-.1,.04,e-.1,.015),hf,0,-.02,o/2,r),Hn=new Vt(new ti(.7,.7),new Sn({transparent:!0,depthWrite:!1,opacity:.92})),Hn.rotation.x=Math.PI/2,Hn.position.set(i*.22,-.045,o/2),Hn.visible=!1,r.add(Hn),Mn.hinge=r}var uf=[],c_=null,lC=.9,of=new P;function cC(i){let e=0;for(let t of uf)of.copy(t).project(i),e=Math.max(e,Math.abs(of.x),Math.abs(of.y));return e}function h_(){as=new rh({canvas:ls,antialias:Vv.aa,powerPreference:"high-performance"}),as.setPixelRatio(Vv.pr),as.shadowMap.enabled=!1,Zt=new na,Zt.background=new Xe(ut.bg),Jt=new fn(48,1,.1,60),Na=new Vt(new ti(30,30),mf),Na.rotation.x=-Math.PI/2,Na.position.y=-.17,Zt.add(Na),Da=new Vt(new ti(za.w+2.4,za.d+2.4),new Sn({map:hh("blob"),color:924202,transparent:!0,opacity:.75,depthWrite:!1})),Da.rotation.x=-Math.PI/2,Da.position.y=-.165,Zt.add(Da),Zt.add(Ua),aC();for(let e of Ti)Zt.add(e);Zt.add(Wn),Zt.add(Ai),Zt.add(cs),Zt.add(qn),Zt.add(Xn);let i=hh("ring");for(let e=0;e<4;e++){let t=new oa(new Gr({map:i,color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));t.visible=!1,t.renderOrder=10,Zt.add(t),nr.push(t)}return gt.mesh=new Vt(yh[0],new Sn({color:16773800,side:on,transparent:!0,opacity:.9,depthWrite:!1})),gt.mesh.visible=!1,gt.mesh.renderOrder=5,Zt.add(gt.mesh),Ua.updateMatrixWorld(!0),Ua.traverse(e=>{if(!e.isMesh)return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;for(let n of[t.min.x,t.max.x])for(let s of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])uf.push(e.localToWorld(new P(n,s,r)))}),c_=new xn().setFromPoints(uf).getCenter(new P),Sh(vh),{renderer:as,scene:Zt,camera:Jt}}function Sh(i){vh=i,uh&&uh.dispose(),uh=Fv(i.matcap||ut.matcap);for(let e of[...pf,Ba,Oa,hf,lo,Qv,e_,i_])e.matcap=uh,e.needsUpdate=!0;ht.forEach((e,t)=>Bv(yh[t],(i.items&&i.items[e.id])??e.color,i.accents||lh)),Ba.color.set(i.caseShell),Oa.color.set(i.lining),hf.color.set(i.lidInner??i.lining),lo.color.set(i.caseTrim),Zt&&Zt.background.set(ho==="silhouette"?16777215:i.bg),mf.color.set(i.ground),Mh(ao)}function Mh(i){ao=i||null,Hn&&(Hn.visible=!!ao&&ho!=="silhouette",ao&&(Hn.material.map&&Hn.material.map.dispose(),Hn.material.map=kv(ao,vh.decalColor||ut.decalColor),Hn.material.needsUpdate=!0))}function u_(i){ho=i||null;let e=ho==="silhouette";Ti.forEach((t,n)=>t.material=e?KA:pf[n]);for(let t of a_)t.material=e?sC:t.userData.mat;Na.material=e?rC:mf,Zt.background.set(e?16777215:vh.bg),Wn.visible=!e,Da.visible=!e,ff(),xh();for(let t of nr)t.visible=!1;gt.item=null,Hn.visible=!e&&!!ao}function gf(i,e){let t=i?oC:l_;if(Mn.anim=null,Mn.closed=i,!e){Mn.hinge.rotation.x=t;return}Mn.anim={t0:performance.now(),from:Mn.hinge.rotation.x,to:t}}function d_(i){if(!Mn.anim)return;let e=Yt((i-Mn.anim.t0)/Be.LID_MS,0,1),t=1-(1-e)**3;Mn.hinge.rotation.x=Mn.anim.from+(Mn.anim.to-Mn.anim.from)*t,e>=1&&(Mn.anim=null)}function p_(){return Mn.closed}var en=new Ge,Ns=new P,gh=new Dt,hC=new P(1,1,1),uC=new Dt,Ci=new P;function qv(i){if(i.shadow<0)return;let{x:e,y:t,z:n,w:s}=i.body.quaternion,r=1-2*(t*t+n*n),o=2*(e*t-n*s),a=2*(e*n+t*s),l=2*(e*t+n*s),c=1-2*(e*e+n*n),h=2*(t*n-e*s),u=2*(e*n-t*s),f=2*(t*n+e*s),p=1-2*(e*e+t*t),d=i.half.x,v=i.half.y,m=i.half.z,g=Math.abs(r)*d+Math.abs(o)*v+Math.abs(a)*m,_=Math.abs(u)*d+Math.abs(f)*v+Math.abs(p)*m,y=Math.abs(l)*d+Math.abs(c)*v+Math.abs(h)*m;Ns.set(i.body.position.x,i.body.position.y-y+.006,i.body.position.z),Ci.set(g*1.3,1,_*1.3),en.compose(Ns,uC,Ci),Wn.setMatrixAt(i.shadow,en),Wn.instanceMatrix.needsUpdate=!0}function dC(i){i.shadow=fh.length?fh.pop():cf++,Wn.count=cf}function pC(i){i.shadow<0||(en.makeScale(0,0,0),Wn.setMatrixAt(i.shadow,en),Wn.instanceMatrix.needsUpdate=!0,fh.push(i.shadow),i.shadow=-1)}var fC=new Dt().setFromAxisAngle(new P(0,1,0),Math.PI/4),af=new Dt,dh=new P;function Xv(i){if(i.strap<0)return;let t=ht[i.type].shape==="box"?2*Math.hypot(i.half.x,i.half.z)*.92:2*i.half.x*.8;af.copy(i.body.quaternion).multiply(fC),dh.set(0,i.half.y+Wv,0).applyQuaternion(i.body.quaternion).add(i.body.position),Ci.set(t,1,1),en.compose(dh,af,Ci),Ai.setMatrixAt(i.strap,en),dh.set(0,i.half.y+Wv+.034,0).applyQuaternion(i.body.quaternion).add(i.body.position),en.compose(dh,af,hC),cs.setMatrixAt(i.strap,en),Ai.instanceMatrix.needsUpdate=!0,cs.instanceMatrix.needsUpdate=!0}function mC(i){i.strap=mh.length?mh.pop():Fa++,Ai.count=Fa,cs.count=Fa,ff()}function gC(i){i.strap<0||(en.makeScale(0,0,0),Ai.setMatrixAt(i.strap,en),cs.setMatrixAt(i.strap,en),Ai.instanceMatrix.needsUpdate=!0,cs.instanceMatrix.needsUpdate=!0,mh.push(i.strap),i.strap=-1)}function vC(i){let e=(i.pop||1)*2;Ns.copy(i.body.position),gh.copy(i.body.quaternion),Ci.set(i.half.x*e,i.half.y*e,i.half.z*e),en.compose(Ns,gh,Ci),qn.setMatrixAt(i.fogSlot,en),qn.instanceMatrix.needsUpdate=!0}function ir(i){if(i.fog){vC(i),i.needSync=!1,qv(i),Xv(i);return}Ns.copy(i.body.position),gh.copy(i.body.quaternion);let e=i.pop||1;Ci.set(e,e,e),en.compose(Ns,gh,Ci),Ti[i.type].setMatrixAt(i.slot,en),Ti[i.type].instanceMatrix.needsUpdate=!0,i.needSync=!1,qv(i),Xv(i)}function vf(i){let e=Ds[i.type];i.fog=!1,i.fogSlot=-1,i.slot=e.length,e.push(i),Ti[i.type].count=e.length,i.shadow>=0||dC(i),i.fixed&&!(i.strap>=0)&&mC(i),ir(i)}function f_(i){let e=Ds[i.type],t=e.length-1;if(i.slot!==t){let n=e[t];e[i.slot]=n,n.slot=i.slot,ir(n)}e.pop(),Ti[i.type].count=t,i.slot=-1}function m_(i){let e=ln.length-1;if(i.fogSlot!==e){let t=ln[e];ln[i.fogSlot]=t,t.fogSlot=i.fogSlot,ir(t)}ln.pop(),i.fogSlot=-1,r_()}function Fs(i){i.fog?m_(i):f_(i),pC(i),gC(i)}function g_(i){i.fog||i.slot<0||(f_(i),i.fogSlot=ln.length,ln.push(i),i.fog=!0,r_(),ir(i))}function v_(i){if(!i.fog)return;m_(i),i.fog=!1;let e=Ds[i.type];i.slot=e.length,e.push(i),Ti[i.type].count=e.length,ir(i)}function __(){for(let i of Ds)i.length=0;for(let i of Ti)i.count=0;fh.length=0,cf=0,Wn.count=0,mh.length=0,Fa=0,Ai.count=0,cs.count=0,ff(),ln.length=0,qn.count=0,Xn.count=0,xh()}function y_(){let i=ln.length;for(let e of Ds)i+=e.length;return i}function jv(i){return i.body.sleepState!==JA?(ir(i),i.needSync=!0,!0):i.needSync?(ir(i),!0):!1}function bh(){let i=!1;for(let e of Ds)for(let t of e)jv(t)&&(i=!0);for(let e of ln)jv(e)&&(i=!0);if(i)for(let e of Ti)e.count&&(e.instanceMatrix.needsUpdate=!0)}var co=new Map,nr=[],_C=0,gt={mesh:null,item:null,t0:0,ms:0},Ls=0,uo=!1,lf=0,Yv=new Un,$v=new Dt,df=new Dt;function _f(i){uo=!!i,uo&&yf()}function yf(){for(let i of co.keys())i.pop=1;co.clear();for(let i of nr)i.visible=!1;gt.item=null,Ls=0}function xf(i){uo||!i||i.state!=="inCase"||(co.set(i,performance.now()),i.needSync=!0)}function x_(i){if(uo||!nr.length)return;let e=nr[_C++%nr.length];e.position.set(i.x,i.y,i.z),e.userData.t0=performance.now(),e.visible=!0,e.material.opacity=.95}function Sf(i,e){uo||!gt.mesh||(gt.item=i,gt.t0=performance.now(),gt.ms=e)}function ka(i){uo||(Ls=Math.min(1,Ls+i))}function S_(i){let e=lf?Math.min(.1,(i-lf)/1e3):0;lf=i,Ls>0&&(Ls=Math.max(0,Ls-Ee.SHAKE_DECAY*e));for(let[t,n]of co){if(t.state!=="inCase"){t.pop=1,co.delete(t);continue}let s=(i-n)/Ee.PRESS_MS;s>=1?(t.pop=1,t.needSync=!0,co.delete(t)):(t.pop=1+(Ee.PRESS_POP-1)*(s<.35?s/.35:1-(s-.35)/.65),t.needSync=!0)}for(let t of nr){if(!t.visible)continue;let n=(i-t.userData.t0)/Ee.RING_MS;if(n>=1){t.visible=!1;continue}let s=Ee.RING_SIZE*(.25+.75*il.outCubic(n));t.scale.set(s,s,1),t.material.opacity=.95*(1-n*n)}if(gt.item){let t=gt.item;if((i-gt.t0)/gt.ms>=1||t.state!=="inCase")gt.item=null;else{if(gt.mesh.position.copy(t.body.position),gt.mesh.quaternion.copy(t.body.quaternion),t.fog){gt.mesh.geometry=n_;let s=(t.pop||1)*2*1.1;gt.mesh.scale.set(t.half.x*s,t.half.y*s,t.half.z*s)}else{gt.mesh.geometry=yh[t.type];let s=1.1+.035*Math.sin(i/45);gt.mesh.scale.set(s,s,s)}gt.mesh.material.opacity=.55+.4*Math.sin(i/60)}}gt.mesh.visible=!!gt.item}var wh=new ba,Zv=new ue,M_=new yn(new P(0,1,0),0),yC=new yn(new P(0,1,0),0),os=new P;function Mf(i,e){let t=ls.getBoundingClientRect();Zv.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),wh.setFromCamera(Zv,Jt)}var Jv=[...Ti,qn];function bf(i,e){Mf(i,e);for(let s of Jv)s.boundingSphere=null;let t=wh.intersectObjects(Jv,!1);if(!t.length)return null;let n=(t[0].object.userData.fog?ln:Ds[t[0].object.userData.type])[t[0].instanceId];return n&&n.state==="inCase"?{item:n,point:{x:t[0].point.x,y:t[0].point.y,z:t[0].point.z}}:null}function Eh(i,e){return Mf(i,e),wh.ray.intersectPlane(yC,os)&&Math.abs(os.x)<=za.w/2&&Math.abs(os.z)<=za.d/2?{x:os.x,z:os.z}:null}function b_(i){M_.constant=-i}function w_(i,e){return Mf(i,e),wh.ray.intersectPlane(M_,os)?{x:os.x,y:os.y,z:os.z}:null}var xC=new P;function wf(i,e,t){let n=xC.set(i,e,t).project(Jt),s=ls.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}function E_(){let i=ls.clientWidth,e=ls.clientHeight;if(!i||!e)return!1;as.setSize(i,e,!1),Jt.aspect=i/e,Jt.updateProjectionMatrix();let t=c_,n=2,s=40;for(let l=0;l<40;l++){let c=(n+s)/2,h=-Hv*c*Math.tan(io.degToRad(Jt.fov)/2),u=t.clone().addScaledVector(Gv,h);Jt.position.copy(u).addScaledVector(ph,c),Jt.lookAt(u),cC(Jt)<=lC?s=c:n=c}let r=s,o=-Hv*r*Math.tan(io.degToRad(Jt.fov)/2),a=t.clone().addScaledVector(Gv,o);return Jt.position.copy(a).addScaledVector(ph,r),Jt.lookAt(a),df.copy(Jt.quaternion),!0}function SC(){for(let i=0;i<ln.length;i++){let e=ln[i],{x:t,y:n,z:s,w:r}=e.body.quaternion,o=Math.abs(2*(t*n-s*r))*e.half.x+Math.abs(1-2*(t*t+s*s))*e.half.y+Math.abs(2*(n*s+t*r))*e.half.z,a=Yt(Math.min(e.half.x,e.half.z)*2.2,.16,.34);Ns.set(e.body.position.x,e.body.position.y+o+nC+a/2,e.body.position.z),Ci.set(a,a,a),en.compose(Ns,Jt.quaternion,Ci),Xn.setMatrixAt(i,en)}ln.length&&(Xn.instanceMatrix.needsUpdate=!0)}function T_(){let i={},e=0;for(let t of Ds)for(let n of t)n.strap>=0&&e++,n.state==="inCase"&&(i[n.id]="real");for(let t of ln)t.strap>=0&&e++,i[t.id]="fog";return{fog:qn.count,marks:Xn.count,fogVisible:qn.visible,markVisible:Xn.visible,color:t_,straps:Ai.visible?e:0,flash:gt.item?{id:gt.item.id,fog:!!gt.item.fog}:null,kinds:i}}function A_(){let i=io.degToRad(Ee.SHAKE_MAX_DEG)*Ls*Ls;if(i>0){let e=performance.now()/1e3;Yv.set(Math.sin(e*29.7)*i*.7,Math.sin(e*37.1+1.3)*i,Math.sin(e*43.3+2.1)*i*.6,"YXZ"),$v.setFromEuler(Yv),Jt.quaternion.copy(df).multiply($v)}else Jt.quaternion.copy(df);ln.length&&Xn.visible&&SC(),as.render(Zt,Jt)}function Th(){return{drawCalls:as.info.render.calls,triangles:as.info.render.triangles,pixelRatio:as.getPixelRatio()}}var Ri=Be.CASE;function Va(i){let e=i.cell??.6;return{cell:e,cols:Math.max(1,Math.floor((Ri.w-.1)/e)),rows:Math.max(1,Math.floor((Ri.d-.1)/e))}}function C_(i,e,t=!1){let{cols:n,rows:s,cell:r}=Va(i),o=n*s,a=i.types*i.perType-(t?1:0),l=null,c=null,h=-1;if(t){if(n<2||s<2)throw new Error(`\u5173\u5361\u300C${i.name}\u300D\u683C\u7F51 ${n}\xD7${s} \u653E\u4E0D\u4E0B\u5DE8\u578B\u4EF6\u7684 2\xD72 \u5757\u4F4D`);let x=Math.floor(e()*(n-1)),S=Math.floor(e()*(s-1));h=S*n+x,l=new Set([h,h+1,h+n,h+n+1]),c={x:(x+.5-(n-1)/2)*r,z:(S+.5-(s-1)/2)*r}}let u=Math.floor(a/o),f=new Array(o).fill(u),p=Zn(Fn(o),e);for(let x=0;x<a%o;x++)f[p[x]]++;if(i.mound){let x=(n-1)/2,S=(s-1)/2,M=C=>(C%n-x)**2+(Math.floor(C/n)-S)**2,T=Fn(o).sort((C,G)=>M(C)-M(G)),R=Math.max(0,Math.min(Math.floor(i.mound),u-1)),D=Math.floor(o/3);for(let C=0;C<D;C++)f[T[C]]+=R,f[T[o-1-C]]-=R}let d=x=>f[x]+(l&&l.has(x)?1:0),v=Math.max(...Fn(o).map(d)),m=[];for(let x=0;x<v;x++)m.push(Zn(Fn(o).filter(S=>l&&l.has(S)?x>=1&&x<f[S]+1:f[S]>x),e));let g=Math.floor(e()*i.types),_=[];l&&_.push({col:h,type:g%i.types,layer:0,giant:!0});let y=_.length;return m.forEach((x,S)=>{for(let M of x)_.push({col:M,type:(y+++g)%i.types,layer:S})}),_.block=l?[...l]:null,_.center=c,_}function R_(i,e){let t=i[0];if(!t||!t.giant)return!1;let n=i.findIndex((r,o)=>o>0&&r.type===e&&r.layer>0);if(n<0)return!1;let s=t.type;return t.type=e,i[n].type=s,!0}function Ah(i,e,t,n,s,r){let{cell:o,cols:a,rows:l}=t,c=s.x+.05,h=s.z+.05,u=Yt((i.col%a-(a-1)/2)*o+(r()-.5)*e.jitter,-Ri.w/2+c,Ri.w/2-c),f=Yt((Math.floor(i.col/a)-(l-1)/2)*o+(r()-.5)*e.jitter,-Ri.d/2+h,Ri.d/2-h),p=(n[i.col]??0)+s.y+.02;return{x:u,y:p,z:f,euler:[(r()-.5)*e.tilt,(r()-.5)*2*e.yaw,(r()-.5)*e.tilt]}}var Ef=.25;function P_(i,e,t,n){let s=Yt(i.x+(n()-.5)*e.jitter,-Ri.w/2+t.x+.05,Ri.w/2-t.x-.05),r=Yt(i.z+(n()-.5)*e.jitter,-Ri.d/2+t.z+.05,Ri.d/2-t.z-.05),o=t.y+.02;return{x:s,y:o,z:r,euler:[(n()-.5)*e.tilt*Ef,(n()-.5)*2*e.yaw*Ef,(n()-.5)*e.tilt*Ef]}}var I_="g01.";function Pi(i,e){try{let t=localStorage.getItem(I_+i);return t==null?e:JSON.parse(t)}catch{return e}}function Bs(i,e){try{localStorage.setItem(I_+i,JSON.stringify(e))}catch{}}var Ch=[1,5,10,20,50,100];function L_(i){let e=Pi("fail."+i,0)+1;return Bs("fail."+i,e),e}function Tf(i){let e=Pi("fail."+i,0),t=0;for(let n of Ch)e>=n&&(t=n);return{count:e,tier:t,next:Ch.find(n=>n>e)||null}}function Ga(){let i=Pi("streak",0);return Number.isInteger(i)&&i>0?i:0}function N_(i){let e=i?Ga()+1:0;return Bs("streak",e),e}function bC(i){let e=new TextEncoder().encode(JSON.stringify(i)),t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function wC(i){if(!i)return null;try{let e=i.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";let t=atob(e),n=Uint8Array.from(t,s=>s.charCodeAt(0));return JSON.parse(new TextDecoder().decode(n))}catch{return null}}function Rh(){return new Date(Date.now()+480*6e4).toISOString().slice(0,10)}var Ph=i=>"daily."+i;function EC(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return 1e3+e%9e3}function D_(i){return{name:"\u6BCF\u65E5\u884C\u674E\u7BB1",types:8,perType:3,seed:EC(i),jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:`\u6BCF\u65E5\u9650\u5B9A \xB7 ${Number(i.slice(5,7))} \u6708 ${Number(i.slice(8,10))} \u65E5 \xB7 \u8FDB\u5EA6\u81EA\u52A8\u4FDD\u5B58\uFF0C\u968F\u65F6\u56DE\u6765\u63A5\u7740\u88C5`}}function Ih(){let i=new URLSearchParams(location.search);return{share:wC(i.get("share")),theme:i.get("theme")||"",artgate:i.get("artgate")||"",dev:i.get("dev")==="1",daily:i.get("daily")==="1",yaw:i.get("yaw")||""}}function F_(i){return location.origin+location.pathname+"?share="+bC(i)}async function B_(i,e,t,n){try{if(window.wx&&typeof window.wx.updateAppMessageShareData=="function")return window.wx.updateAppMessageShareData({title:e,desc:t,link:i,imgUrl:n,success(){},cancel(){}}),"wx"}catch{}try{if(navigator.share)return await navigator.share({title:e,text:t,url:i}),"native"}catch(s){if(s&&s.name==="AbortError")return"abort"}try{return await navigator.clipboard.writeText(i),"copy"}catch{}return"none"}var Lh={PROP:"prop_extra",REVIVE:"revive"};var AC=()=>!!(window.wx&&typeof window.wx.createRewardedVideoAd=="function");function CC(){return Promise.resolve(!1)}var Af=null;function U_(i){Af=typeof i=="function"?i:null}var O_=null;function Cf(i){let e=async()=>AC()?CC(i):Af?!!await Af(i):!1,t=(O_||Promise.resolve()).then(e,e);return O_=t.then(()=>!1,()=>!1),t.catch(()=>!1)}var bt={FREE_USES:1,UNDO_DEPTH:10,STASH_CAP:3,MOVEOUT_MAX:3,REVIVE_MAX_GROUPS:2,REVIVE_BACK:2,REVIVE_PER_LEVEL:1,GIFT_STREAK:3,LIST:[{id:"undo",name:"\u64A4\u56DE",tip:"\u64A4\u9500\u4E0A\u4E00\u6B65"},{id:"shuffle",name:"\u6D17\u724C",tip:"\u7BB1\u5185\u91CD\u65B0\u6563\u5E03"},{id:"moveout",name:"\u79FB\u51FA",tip:"\u6258\u76D8\u6700\u591A 3 \u4EF6\u632A\u5230\u6682\u5B58\u533A"}]},z_=Object.fromEntries(bt.LIST.map(i=>[i.id,i.name]));function Rf(i,e){return(i>>>0)*7919+(e>>>0)*104729+2654435769>>>0}function Pf(i,e,t,n,s=null){let{cols:r,rows:o}=t,a=r*o,l=Math.floor(i/a),c=new Array(a).fill(l),h=Zn(Fn(a),n);for(let d=0;d<i%a;d++)c[h[d]]++;if(e.mound&&l>1){let d=(r-1)/2,v=(o-1)/2,m=x=>(x%r-d)**2+(Math.floor(x/r)-v)**2,g=Fn(a).sort((x,S)=>m(x)-m(S)),_=Math.max(0,Math.min(Math.floor(e.mound),l-1)),y=Math.floor(a/3);for(let x=0;x<y;x++)c[g[x]]+=_,c[g[a-1-x]]-=_}let u=d=>!!s&&s.includes(d),f=Math.max(...Fn(a).map(d=>c[d]+(u(d)?1:0))),p=[];for(let d=0;d<f;d++){let v=Zn(Fn(a).filter(m=>u(m)?d>=1&&d<c[m]+1:c[m]>d),n);for(let m of v)p.push(m)}return p}function k_(i,e){let t={};for(let n of i)t[n.type]=(t[n.type]||0)+1;return i.map((n,s)=>({s:n,i:s})).sort((n,s)=>t[n.s.type]-t[s.s.type]||s.i-n.i).slice(0,Math.max(0,e)).map(n=>n.s)}function If(i){let e={};for(let t of i)(t.state==="inCase"||t.state==="rack"||t.state==="stash")&&(e[t.type]=(e[t.type]||0)+1);return Object.values(e).reduce((t,n)=>t+Math.floor(n/3),0)}function V_(i,e){return e<bt.GIFT_STREAK?null:bt.LIST[Rf(i,e+1)%bt.LIST.length].id}function G_(i){let e={undo:0,shuffle:0,moveout:0},t=[],n=!1,s=null,r=0;function o(){e.undo=e.shuffle=e.moveout=bt.FREE_USES,t.length=0,n=!1,s=null,r=0}function a(m,g){m in e&&(e[m]+=g)}function l(){t.push(i.snapshot()),t.length>bt.UNDO_DEPTH&&t.shift()}function c(){t.length=0}function h(){return t.pop()||null}function u(m){return r<bt.REVIVE_PER_LEVEL&&m<=bt.REVIVE_MAX_GROUPS}function f(){r++}function p(m){s=m,a(m,1)}async function d(m){if(!(m in e)||n||!i.isPlaying())return!1;if(e[m]>0){if(!i.can(m))return!1;e[m]-=1;let _=!!i.apply(m);return _||(e[m]+=1),i.sync(),_}n=!0,i.sync();let g=!1;try{g=await i.watchAd(Lh.PROP)}catch{g=!1}return n=!1,i.sync(),i.isPlaying()?g?(e[m]+=1,i.toast(`${z_[m]} +1 \u6B21\uFF0C\u70B9\u4E00\u4E0B\u7528\u6389`),i.sync(),!0):(i.toast(`\u6CA1\u770B\u5B8C\u5E7F\u544A\uFF0C${z_[m]}\u6CA1\u52A0\u4E0A`),!1):!1}function v(){return{uses:{...e},undoDepth:t.length,busy:n,gift:s,reviveUsed:r,reviveCap:bt.REVIVE_PER_LEVEL}}return{reset:o,addUses:a,pushUndo:l,popUndo:h,clearUndo:c,setGift:p,use:d,state:v,uses:e,canRevive:u,markRevived:f}}var ze=i=>document.querySelector(i),J_=i=>"#"+i.toString(16).padStart(6,"0"),K_=ze("#app"),zf=ze("#fly"),RC=ze("#chips"),Lf=ze("#slotbar"),kf=[...document.querySelectorAll("#slotRow .slot")],Nh=ze("#mutBar"),PC=ze("#hud1"),IC=ze("#hud2"),LC=ze("#slotHint"),Nf=ze("#toast"),NC=ze("#flash"),bn=ze("#overlay"),Wa=ze("#ovTitle"),qa=ze("#ovSub"),Li=ze("#ovBtn"),sr=ze("#ovBtn2"),Uh=ze("#ovBadge"),zh=ze("#ovShare"),Q_=ze("#home"),H_=ze("#prog"),Dh=ze("#combo"),DC=ze("#comboN"),W_=ze("#ad"),FC=ze("#adTitle"),BC=ze("#adSub"),q_=ze("#adDone"),X_=ze("#adSkip"),ey={},cn=new Map,po=new Set,Vf=ht.map(i=>i.color),Fh=null,Ii=null,OC={play:"\u8FDB\u884C\u4E2D",win:"\u901A\u5173",lose:"\u7206\u7BB1",idle:"\u5F85\u673A"},ty=i=>Vf[i];function Gf(i){Vf=ht.map(t=>(i.items&&i.items[t.id])??t.color),document.documentElement.style.setProperty("--brand",J_(i.caseShell));let e=Ee.LAND_BACK-1;document.documentElement.style.setProperty("--pop0",(1+e*.245).toFixed(3)),document.documentElement.style.setProperty("--pop1",(1-e*.067).toFixed(3)),document.documentElement.style.setProperty("--magnet-ms",Ee.MAGNET_MS+"ms")}function Hf(i){Fh=i}function ny(i){for(let e of i){let t=cn.get(e.id);t&&rr(t,e)}for(let e of Gh){let t=Ni.get(e.id);t&&rr(t,e,Bf-6)}for(let e of Oh){let t=Xa.get(e.id);t&&rr(t,e,Df-6)}}function iy(i){LC.textContent=i}function Wf(i){document.body.classList.toggle("clean",!!i)}function rr(i,e,t){let n=ht[e.type],s=t||kf[0].offsetWidth||44,r=n.id==="bottle"?Math.round(s*.62):s,o=n.id==="laptop"?Math.round(s*.72):n.id==="hat"?Math.round(s*.8):s;i.dataset.type=n.id,i.style.setProperty("--col",J_(Vf[e.type])),i.style.setProperty("--chip",r+"px"),i.style.width=r+"px",i.style.height=o+"px"}function or(i){i.forEach((e,t)=>{let n=cn.get(e.id);n||(n=document.createElement("div"),n.className="chip "+ht[e.type].shape,rr(n,e),n.classList.add("landing"),RC.appendChild(n),cn.set(e.id,n));let s=kf[t];n.style.setProperty("--x",s.offsetLeft+(s.offsetWidth-n.offsetWidth)/2+"px"),n.style.setProperty("--y",s.offsetTop+(s.offsetHeight-n.offsetHeight)/2+"px")})}function sy(i,e,t){let n=cn.get(i.id);if(!n){t();return}let s=K_.getBoundingClientRect(),r={x:e.x-s.left,y:e.y-s.top},o=document.createElement("div");o.className="fly "+ht[i.type].shape,rr(o,i),n.classList.add("landing"),zf.appendChild(o);let a=o.offsetWidth/2,l=o.offsetHeight/2,c=n.getBoundingClientRect(),h={x:c.left-s.left+c.width/2,y:c.top-s.top+c.height/2},u=Ee.FLY_ARC*Math.hypot(h.x-r.x,h.y-r.y),f=performance.now(),p={done:!1,raf:0,timer:0,item:i,el:o},d=()=>{let v=Fh??Math.min(1,(performance.now()-f)/Ee.FLY_MS),m=il.outCubic(v),g=Lm(r,h,m,u),_=Ee.FLY_SCALE_FROM+(1-Ee.FLY_SCALE_FROM)*m;o.style.transform=`translate(${g.x-a}px, ${g.y-l}px) scale(${_})`,Fh===null&&v<1&&(p.raf=requestAnimationFrame(d))};p.land=()=>{p.done||(p.done=!0,cancelAnimationFrame(p.raf),clearTimeout(p.timer),po.delete(p),o.remove(),n.classList.remove("landing"),n.classList.add("pop"),UC(i),t())},po.add(p),d(),Fh===null&&(p.timer=setTimeout(p.land,Ee.FLY_MS))}function UC(i){let e=cn.get(i.id);if(!e)return;let t=r=>parseFloat(r.style.getPropertyValue("--x"))||0,n=t(e),s=[e];for(let[r,o]of cn){if(o===e||o.dataset.type!==e.dataset.type||o.classList.contains("clearing"))continue;let a=t(o)<n?1:-1;o.style.setProperty("--mx",a*Ee.MAGNET_PX+"px"),o.classList.remove("magnet"),o.offsetWidth,o.classList.add("magnet"),s.push(o)}e.style.setProperty("--mx",Ee.MAGNET_PX+"px"),setTimeout(()=>{for(let r of s)r.style.removeProperty("--mx")},Ee.MAGNET_MS+30)}function ry(i){for(let e of i){let t=cn.get(e);t&&(t.classList.remove("hitflash"),t.offsetWidth,t.classList.add("hitflash"))}}function oy(i,e){for(let t of i)cn.get(t)?.classList.add("clearing");setTimeout(()=>{for(let t of i)cn.get(t)?.remove(),cn.delete(t);e()},260)}function ay(i,e,t=1){let n=cn.get(i);if(!n)return;let s=n.getBoundingClientRect(),r=K_.getBoundingClientRect(),o=s.left-r.left+s.width/2,a=s.top-r.top+s.height/2;for(let l=0;l<Ee.BURST_PER_CHIP;l++){let c=document.createElement("i");c.className="pt";let h=5+Math.random()*7;c.style.width=c.style.height=h+"px",l%2&&(c.style.borderRadius="50%"),c.style.background=l%3===0?"#ffffff":e,zf.appendChild(c);let u=l/Ee.BURST_PER_CHIP*Math.PI*2+Math.random()*.7,f=Ee.BURST_PX*t*(.55+Math.random()*.6);c.animate([{transform:`translate(${o-h/2}px, ${a-h/2}px) scale(1)`,opacity:1},{transform:`translate(${o+Math.cos(u)*f-h/2}px, ${a+Math.sin(u)*f*.7-18+26-h/2}px) scale(.2)`,opacity:0}],{duration:Ee.BURST_MS,easing:"cubic-bezier(.1, .7, .3, 1)"}).onfinish=()=>c.remove()}}function ly(i){NC.animate([{opacity:i},{opacity:0}],{duration:140,easing:"ease-out"})}function cy(){Lf.classList.remove("pulse"),Lf.offsetWidth,Lf.classList.add("pulse")}function qf(){for(let i of po)i.done=!0,cancelAnimationFrame(i.raf),clearTimeout(i.timer);po.clear(),cn.forEach(i=>i.remove()),cn.clear(),zf.replaceChildren()}function Xf(i){qf(),or(i);for(let e of cn.values())e.classList.remove("landing")}function kh(i){for(let t of po)t.item&&t.item.id===i&&(t.done=!0,cancelAnimationFrame(t.raf),clearTimeout(t.timer),po.delete(t),t.el&&t.el.remove());let e=cn.get(i);e&&e.remove(),cn.delete(i)}function hy(i){for(let e of document.querySelectorAll("#props .prop")){let t=e.dataset.prop,n=bt.LIST.find(s=>s.id===t);ey[t]={btn:e,em:e.querySelector("em")},e.title=n?n.tip:"",e.onclick=()=>i.onUse(t)}}var j_="";function uy(i){let e=JSON.stringify([i.uses,i.can,!!i.busy]);if(e!==j_){j_=e;for(let t of bt.LIST){let n=ey[t.id];if(!n)continue;let s=(i.uses&&i.uses[t.id])|0;n.em.textContent=s>0?"\xD7"+s:"\u25B6",n.btn.classList.toggle("ad",s<=0),n.btn.classList.toggle("off",!(i.can&&i.can[t.id])),n.btn.classList.toggle("busy",!!i.busy)}}}var Ha=null;function dy(i,e,t=null){if(Ha&&Ha.left===i&&Ha.total===e&&Ha.giant===t)return;Ha={left:i,total:e,giant:t};let n={hidden:"\u672A\u9732\u51FA",shown:"\u5DF2\u9732\u51FA",taken:"\u5DF2\u6536\u8D70"}[t];H_.textContent=`\u5171 ${e} \u7EC4 \xB7 \u8FD8\u5269 ${i} \u7EC4${n?` \xB7 \u5927\u4EF6 ${n}`:""}`,H_.classList.toggle("near",i>0&&i<=Ee.NEAR_DONE_GROUPS)}var Y_=0;function Vh(i){i=i|0,i!==Y_&&i>=2&&(DC.textContent="\xD7"+i,Dh.classList.remove("pop"),Dh.offsetWidth,Dh.classList.add("pop")),Dh.classList.toggle("show",i>=2),Y_=i}var zC=ze("#stashRow"),Bh=ze("#stashCells"),Df=40,kC=6,Xa=new Map,Ff=null,Oh=[];function py(i){Ff=i}function fo(i){Oh=i||[],zC.classList.toggle("hidden",Oh.length===0),Xa.forEach(e=>e.remove()),Xa.clear(),Bh.replaceChildren();for(let e=0;e<bt.STASH_CAP;e++){let t=document.createElement("div");t.className="scell",Bh.appendChild(t)}Oh.forEach((e,t)=>{let n=document.createElement("div");n.className="chip schip "+ht[e.type].shape,rr(n,e,Df-6),n.style.setProperty("--x",t*(Df+kC)+3+"px"),n.style.setProperty("--y","3px"),n.addEventListener("pointerdown",s=>{s.preventDefault(),Ff&&Ff.onDown(e,s)}),Bh.appendChild(n),Xa.set(e.id,n)})}function fy(i){let t=(Xa.get(i.id)||Bh).getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}var ja=ze("#rackRow"),Ya=ze("#rackCells"),Bf=40,VC=6,Ni=new Map,Of=null,Gh=[],Hh=null;function my(i){Of=i}var $_=ze("#rackLabel");function gy(i,e,t=!1){Gh=e||[],Ni.forEach(s=>s.remove()),Ni.clear(),Hh=null,Ya.replaceChildren();let n=!(i>0)&&t;ja.classList.toggle("hidden",!(i>0)&&!t),ja.classList.toggle("sealed",n),$_&&($_.textContent=n?"\u6682\u5B58\u67B6 \xB7 \u5C01\u5B58":"\u6682\u5B58\u67B6");for(let s=0;s<i;s++){let r=document.createElement("div");r.className="rcell",Ya.appendChild(r)}}function vy(i){kf.forEach((e,t)=>e.classList.toggle("hidden",t>=i))}function _y(i,e=!1){let t=Array.isArray(i)?i:[];if(Nh.replaceChildren(),e){let n=document.createElement("span");n.className="mut boss",n.dataset.mut="boss",n.textContent="BOSS",Nh.appendChild(n)}for(let n of t){let s=document.createElement("span");s.className="mut",s.dataset.mut=n,s.textContent=xu[n]||n,Nh.appendChild(s)}Nh.classList.toggle("hidden",t.length===0&&!e)}function jf(i){Gh=i;let e=new Set;i.forEach((t,n)=>{e.add(t.id);let s=Ni.get(t.id);s||(s=document.createElement("div"),s.className="chip rchip "+ht[t.type].shape,rr(s,t,Bf-6),s.addEventListener("pointerdown",r=>{r.preventDefault(),Of&&Of.onDown(t,r)}),Ya.appendChild(s),Ni.set(t.id,s)),Hh!==t&&(s.classList.remove("drag"),s.style.setProperty("--x",n*(Bf+VC)+3+"px"),s.style.setProperty("--y","3px"))});for(let[t,n]of Ni)e.has(t)||(n.remove(),Ni.delete(t))}function yy(i){let t=(Ni.get(i.id)||Ya).getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}function xy(i){Hh=i;let e=Ni.get(i.id);e&&e.classList.add("drag")}function Sy(i,e,t){let n=Ni.get(i.id);if(!n)return;let s=Ya.getBoundingClientRect();n.style.setProperty("--x",e-s.left-n.offsetWidth/2+"px"),n.style.setProperty("--y",t-s.top-n.offsetHeight/2+"px")}function Yf(i){Hh=null,jf(Gh.filter(e=>e!==i).concat(i.state==="rack"?[i]:[]))}function My(){ja.classList.remove("shake"),ja.offsetWidth,ja.classList.add("shake")}function by(i,e){bn.classList.remove("card"),bn.classList.remove("revive"),bn.classList.toggle("win",i==="win");let t=e.custom?e.name:`\u7B2C ${e.level+1} \u5173 \xB7 ${e.name}`;Uh.replaceChildren(),zh.classList.toggle("hidden",i!=="lose");let n=i==="win"&&!!e.allClear;sr.classList.toggle("hidden",!n),i==="win"?n?(Wa.textContent="\u5168\u901A\u5173\uFF01",qa.textContent=`${e.total} \u5173\u5168\u90E8\u88C5\u5B8C \xB7 ${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Li.textContent="\u56DE\u4E3B\u9875",Li.onclick=e.onNext,sr.textContent=`\u518D\u88C5\u4E00\u6B21\u7B2C ${e.level+1} \u5173`,sr.onclick=e.onRetry):(Wa.textContent="\u51FA\u53D1\uFF01",qa.textContent=`${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Li.textContent=e.daily?"\u56DE\u4E3B\u9875":"\u4E0B\u4E00\u5173",Li.onclick=e.onNext):(Wa.textContent="\u7206\u7BB1\u4E86\uFF01",qa.textContent=`${t} \xB7 ${e.slotMax||7} \u4E2A\u69FD\u4F4D\u585E\u6EE1\uFF0C\u6CA1\u51D1\u9F50\u4E09\u4E2A\u540C\u6B3E \xB7 \u7528\u65F6 ${e.secs}s`,Li.textContent=e.shared?"\u6211\u81EA\u5DF1\u518D\u6765\u4E00\u5C40":"\u518D\u8BD5\u4E00\u6B21",Li.onclick=e.onRetry,e.fail&&Uh.appendChild(GC(e.fail)),zh.onclick=e.onShare),bn.classList.remove("hidden")}function GC(i){let e=document.createElement("div");e.className="badge";let t=document.createElement("span");t.className="medals";for(let s of Ch){let r=document.createElement("span");r.className="medal"+(i.count>=s?" on":""),r.textContent=String(s),t.appendChild(r)}let n=document.createElement("span");return n.className="medalNote",n.textContent=`\u8FD9\u5173\u8D25\u4E86 ${i.count} \u6B21${i.next?` \xB7 \u518D\u8D25 ${i.next-i.count} \u6B21\u89E3\u9501\u4E0B\u4E00\u679A\u5FBD\u7AE0`:" \xB7 \u5FBD\u7AE0\u5DF2\u96C6\u6EE1"}`,e.append(t,n),e}function mo(){bn.classList.add("hidden"),bn.classList.remove("card"),bn.classList.remove("revive")}function wy(i){bn.classList.remove("card"),bn.classList.remove("win"),bn.classList.add("revive"),Uh.replaceChildren(),zh.classList.add("hidden"),sr.classList.remove("hidden"),Wa.textContent="\u7206\u7BB1\u4E86\uFF01",qa.textContent=`\u5C31\u5DEE\u6700\u540E\u4E00\u53E3\u6C14\uFF1A\u770B\u6BB5\u5E7F\u544A\uFF0C\u628A\u6258\u76D8\u91CC ${bt.REVIVE_BACK} \u4EF6\u884C\u674E\u653E\u56DE\u7BB1\u9876\uFF0C\u63A5\u7740\u88C5`,Li.textContent="\u770B\u5E7F\u544A \xB7 \u7EED\u73A9",Li.onclick=()=>i.onAd(),sr.textContent="\u4E0D\u4E86\uFF0C\u5C31\u8FD9\u6837",sr.onclick=()=>i.onDecline(),bn.classList.remove("hidden")}var HC={prop_extra:"\u9053\u5177\u52A0\u6B21",revive:"\u5931\u8D25\u590D\u6D3B"};function Ey(i){return new Promise(e=>{let t=n=>{q_.onclick=X_.onclick=null,W_.classList.add("hidden"),e(n)};FC.textContent=`\u6FC0\u52B1\u89C6\u9891 \xB7 ${HC[i]||i}`,BC.textContent=`\u8BD5\u73A9\u5360\u4F4D\uFF08\u5E7F\u544A\u4F4D ${i}\uFF09\uFF1A\u8FD9\u91CC\u5C06\u6765\u662F\u5E7F\u544A\u3002\u70B9\u300C\u6A21\u62DF\u89C2\u770B\u5B8C\u6210\u300D= \u770B\u5B8C\u624D\u53D1\u5956\u52B1\uFF1B\u70B9\u300C\u8DF3\u8FC7\u300D= \u6CA1\u770B\u5B8C\uFF0C\u4E0D\u53D1\u3002`,q_.onclick=()=>t(!0),X_.onclick=()=>t(!1),W_.classList.remove("hidden")})}function Ty(i,e,t){bn.classList.add("card"),bn.classList.remove("win"),Uh.replaceChildren(),zh.classList.add("hidden"),sr.classList.add("hidden"),Wa.textContent=i,qa.textContent=e,Li.textContent="\u51FA\u53D1",Li.onclick=()=>{mo(),t&&t()},bn.classList.remove("hidden")}function Ay(i){Ii=i,ze("#btnHome").onclick=$a,ze("#homeClose").onclick=Uf,ze("#homeDaily").onclick=()=>{Uf(),i.onDaily()},ze("#tglSfx").onchange=e=>i.onToggle("sfx",e.target.checked),ze("#tglMusic").onchange=e=>i.onToggle("music",e.target.checked),ze("#tglVib").onchange=e=>i.onToggle("vib",e.target.checked)}function $a(i){if(!Ii)return;mo();let e=ze("#homeLevels");e.replaceChildren();let t=Ii.streak(),n=ze("#homeStreak");n.textContent=t.n>0?`\u5F53\u524D\u8FDE\u80DC \xD7${t.n} \xB7 ${t.n>=t.giftAt?"\u4E0B\u4E00\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177":`\u8FDE\u8D62 ${t.giftAt} \u5173\u8D77\uFF0C\u6BCF\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177`}`:`\u8FDE\u80DC \xD70 \xB7 \u8FDE\u8D62 ${t.giftAt} \u5173\u8D77\uFF0C\u6BCF\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177`,n.classList.toggle("on",t.n>0);let s=i||Ii.levels();for(let f=0;f*ds<s.length;f++){let p=s.slice(f*ds,(f+1)*ds),d=document.createElement("div");d.className="chap";let v=document.createElement("div");v.className="chapHead";let m=document.createElement("b");m.textContent=`\u7B2C ${f+1} \u7AE0${zs[f]?" \xB7 "+zs[f].name:""}`;let g=p.filter(M=>M.won).length,_=document.createElement("div");_.className="cbar";let y=document.createElement("i");y.style.width=Math.round(g/p.length*100)+"%",_.appendChild(y);let x=document.createElement("span");x.textContent=`${g} / ${p.length}`,v.append(m,_,x);let S=document.createElement("div");S.className="row",p.forEach((M,T)=>{let R=f*ds+T,D=document.createElement("button");D.className="lv";let C=document.createElement("b");C.textContent=`\u7B2C ${R+1} \u5173`;let G=document.createElement("span");G.textContent=M.name,D.append(C,G);let B=document.createElement("em");if(M.fail.count?B.textContent=`\u8D25 ${M.fail.count} \u6B21${M.fail.tier?` \xB7 \u5FBD\u7AE0 ${M.fail.tier}`:""}${M.won?" \xB7 \u5DF2\u901A":""}`:M.won?B.textContent="\u5DF2\u901A\u5173":B.textContent="\u8FD8\u6CA1\u73A9",D.appendChild(B),M.giant){let N=document.createElement("i");N.className="mut boss",N.dataset.mut="boss",N.textContent="BOSS",D.appendChild(N)}for(let N of M.mut||[]){let z=document.createElement("i");z.className="mut",z.dataset.mut=N,z.textContent=xu[N]||N,D.appendChild(z)}D.onclick=()=>{Uf(),Ii.onLevel(R)},S.appendChild(D)}),d.append(v,S),e.appendChild(d)}let r=Ii.daily(),o=ze("#homeDaily");o.replaceChildren();let a=document.createElement("b");a.textContent="\u6BCF\u65E5\u884C\u674E\u7BB1";let l=document.createElement("span"),c=r.saved&&Array.isArray(r.saved.gone)?r.saved.gone.length:0;l.textContent=r.saved?r.saved.done==="win"?`${r.day} \xB7 \u5DF2\u901A\u5173`:`${r.day} \xB7 \u5DF2\u88C5 ${c} / 24 \u4EF6 \xB7 \u63A5\u7740\u4E0A\u6B21\u7EE7\u7EED`:`${r.day} \xB7 \u4ECA\u65E5\u8FD8\u6CA1\u5F00\u7BB1 \xB7 \u8FDB\u5EA6\u53EF\u7EED\u6253`,o.append(a,l);let h=ze("#homeThemes");h.replaceChildren();for(let f of Ii.themes){let p=document.createElement("button");p.className="theme"+(f.id===Ii.theme()?" on":""),p.disabled=!f.packed,p.textContent=f.name+(f.packed?"":" \xB7 \u89C4\u5212\u4E2D"),p.onclick=()=>Ii.onTheme(f.id),h.appendChild(p)}let u=Ii.settings();ze("#tglSfx").checked=u.sfx,ze("#tglMusic").checked=u.music,ze("#tglVib").checked=u.vib,Q_.classList.remove("hidden")}function Uf(){Q_.classList.add("hidden")}var Z_=0;function wt(i){Nf.textContent=i,Nf.classList.add("show"),clearTimeout(Z_),Z_=setTimeout(()=>Nf.classList.remove("show"),1100)}function Cy(i){let e=i.custom?i.name:`\u7B2C${i.level+1}\u5173 ${i.name}`,t=i.rackMax>0?`\u3000\u67B6 ${i.rack}/${i.rackMax}`:i.rackSealed?"\u3000\u67B6 \u5C01\u5B58":"";PC.textContent=`${e}${i.shared?" \xB7 \u6C42\u52A9\u5C40":""}\u3000\u5269 ${i.inCase}${t}\u3000\u69FD ${i.slots}/${i.slotMax}\u3000\u6D88 ${i.triples}\u7EC4\u3000${i.secs}s`,IC.textContent=`fps ${i.fps<30?i.fps.toFixed(1):Math.round(i.fps)} \xB7 draw ${i.drawCalls} \xB7 \u7269\u4F53 ${i.inCase}(\u9192${i.awake}) \xB7 \u70B9/\u62D6/\u538B ${i.stats.taps}/${i.stats.drags}/${i.stats.buried} \xB7 seed ${i.seed} \xB7 ${OC[i.phase]||i.phase}${i.errors?" \xB7 ERR "+i.errors:""}`}function Ry(i){ze("#btnRestart").onclick=i.onRestart,ze("#btnNext").onclick=i.onNext;let e=!1;ze("#btnAuto").onclick=async()=>{if(e)return;e=!0;let t=await i.onAuto();e=!1,console.log("[autoplay]",JSON.stringify(t)),wt(`\u81EA\u52A8\u8BD5\u73A9\uFF1A${t.result} ${t.timeSec}s \u70B9${t.picks} \u7FFB${t.digs}`)}}function Py(i){let e={cfg:i.cfg,errors:i.errors,state:()=>{let t=i.getSlots(),n={};t.forEach(o=>n[o.type]=(n[o.type]||0)+1);let s=i.renderInfo(),r=i.getRack();return{level:i.state.level,name:i.state.name,seed:i.state.seed,dig:!!i.state.dig,fixed:i.items.filter(o=>o.state==="inCase"&&o.fixed).length,phase:i.state.phase,pendingEnd:i.state.pendingEnd,endResult:i.state.endResult,remaining:i.items.filter(o=>o.state==="inCase").length,flying:i.items.filter(o=>o.state==="flying").length,rack:r.length,rackCap:i.state.rackCap,sceneItems:i.sceneItems(),lidClosed:i.lidClosed(),slots:t.map(o=>o.id),slotTypes:t.map(o=>i.typeId(o.type)),slotCounts:n,remainingByType:i.remainingByType(),stats:{...i.stats},timeSec:+(((i.state.t1&&i.state.pendingEnd?i.state.t1:performance.now())-i.state.t0)/1e3).toFixed(1),fps:i.fps(),drawCalls:s.drawCalls,triangles:s.triangles,awake:i.awakeCount(),bodies:i.bodyCount(),physSteps:i.steps(),lockstep:i.getLockstep(),errors:[...i.errors]}},item:t=>{let n=i.items.find(s=>s.id===t);return n?{id:n.id,type:n.type,typeId:i.typeId(n.type),typeName:i.typeName(n.type),state:n.state,fixed:!!n.fixed,giant:!!n.giant,buried:i.isBuried(n),asleep:n.state==="inCase"?i.isAsleep(n.body):!1,pos:[n.body.position.x,n.body.position.y,n.body.position.z].map(s=>+s.toFixed(3)),half:[n.half.x,n.half.y,n.half.z].map(s=>+s.toFixed(3))}:null},items:()=>i.items.map(t=>e.item(t.id)),accessibleItems:()=>i.items.filter(t=>t.state==="inCase"&&!i.isBuried(t)).map(t=>t.id),rack:()=>i.getRack().map(t=>e.item(t.id)),rackCap:()=>i.state.rackCap,slotCount:()=>i.state.slotCount,shakeup:()=>i.shakeupInfo(),fog:()=>i.fogInfo(),fogActive:()=>i.fogActive(),returnToCase:(t,n,s)=>i.returnToCase(t,n,s),props:()=>i.propsState(),useProp:t=>i.useProp(t),logicSnapshot:()=>i.logicSnapshot(),stash:()=>i.getStash().map(t=>e.item(t.id)),recall:t=>{let n=i.items.find(s=>s.id===t);return n?i.recall(n):!1},progress:()=>i.progress(),comboN:()=>i.comboN(),wakeAll:()=>i.wakeAll(),floaters:()=>i.items.filter(t=>{if(t.state!=="inCase"||!i.isAsleep(t.body))return!1;let n=i.supportGap(t.body);return!n.wall&&n.gap>i.cfg.FLOAT_GAP}).map(t=>t.id),isBuried:t=>i.isBuried(i.items.find(n=>n.id===t)),blockersOf:t=>i.blockersOf(i.items.find(n=>n.id===t)),overlapsOf:t=>i.overlapsOf(t),trySelectById:t=>{let n=i.items.find(s=>s.id===t);return n?i.trySelect(n,"api"):!1},dragItem:t=>{let n=i.items.find(r=>r.id===t);if(!n||n.state!=="inCase"||i.dragInfo()||i.state.phase!=="play"||i.state.pendingEnd)return!1;let s=n.body;return i.beginDrag(n,s.position.x,s.position.y+n.half.y,s.position.z)},dragTarget:(t,n)=>i.moveDragTarget(t,n),drop:()=>i.endDrag(),dragState:()=>i.dragInfo(),lockstep:t=>i.setLockstep(t),advance:(t,n)=>new Promise(s=>{e.lockstep(!0);let r=Math.max(0,Math.round(t));if(n&&n.fast){for(;r-- >0;)i.stepPhysics();i.syncMeshes(),i.updateHud(),s();return}let o,a=l=>{let c=o===void 0?i.cfg.PHYS.step:Math.max(0,Math.min(.25,(l-o)/1e3));o=l;let h=Math.min(r,Math.max(1,Math.round(c/i.cfg.PHYS.step)));for(let u=0;u<h;u++)i.stepPhysics();r-=h,i.syncMeshes(),i.updateHud(),r>0?requestAnimationFrame(a):s()};r>0?requestAnimationFrame(a):s()}),screenPos:t=>{let n=i.items.find(s=>s.id===t);if(!n||n.state!=="inCase")return null;for(let[s,r]of i.coverOffsets){let o=i.worldToScreen(n.body.position.x+s*n.half.x,n.body.position.y+n.half.y,n.body.position.z+r*n.half.z);if(e.pickAt(o.x,o.y)===t)return o}return null},pickAt:(t,n)=>{let s=i.pickItem(t,n);return s?s.item.id:null},awakeBodies:i.awakeCount,perfReset:i.perfReset,perf:i.perfSnapshot,restart:()=>i.loadLevel(i.state.level),nextLevel:()=>i.loadLevel(i.state.level+1),loadLevel:i.loadLevel};return e}var Wh=i=>440*2**((i-69)/12),$f={hat:{noise:["highpass",7e3,.7],dur:.035,attack:.001,gain:.05},rim:{wave:"square",f0:1500,f1:900,dur:.03,attack:.001,gain:.06},shaker:{noise:["bandpass",5500,1.2],dur:.07,attack:.012,gain:.045},wood:{wave:"square",f0:1150,f1:880,dur:.035,attack:.001,gain:.07},luo:{wave:"triangle",f0:2093,f1:1900,dur:.16,attack:.002,gain:.07},gong:{wave:"sawtooth",f0:98,f1:92,dur:1.1,attack:.01,gain:.09,filter:["lowpass",420,.8]}},ar=[{id:"trip",name:"\u8F7B\u88C5\u4E0A\u8DEF",bpm:100,beats:4,div:2,bars:8,lp:3600,gain:1,scale:[72,74,76,79,81,84,86,88],chords:{C:[48,55],Am:[45,52],F:[53,48],G:[43,50]},prog:["C","Am","F","G","C","Am","F","G"],bassPat:"R.F.R.F.",bass:{wave:"triangle",len:.9,gain:.26,attack:.006,hold:.5},compPat:"..X...X.",comp:{C:[64,67],Am:[60,64],F:[57,60],G:[62,67]},compGain:.1,lead:{wave:"triangle",gain:.3,attack:.012,hold:.55,gate:.92},melody:[[[0,2,2],[2,3,1],[3,4,1],[4,5,4]],[[0,4,2],[2,3,2],[4,2,4]],[[0,1,1],[1,2,1],[2,3,2],[4,4,4]],[[0,4,2],[2,3,2],[4,2,2],[6,1,2]],[[0,2,1],[1,3,1],[2,4,2],[4,5,4]],[[0,5,2],[2,4,2],[4,3,4]],[[0,3,2],[2,2,2],[4,1,2],[6,2,2]],[[0,1,2],[2,2,2],[4,3,2],[6,4,2]]],perc:[["x.x.x.x.","hat"],["..X...X.","rim"]]},{id:"camp",name:"\u8425\u706B",bpm:68,beats:2,div:3,bars:8,lp:1700,gain:.85,scale:[69,72,74,76,79,81,84,86,88],chords:{Am:[45,52],F:[41,48],C:[48,55],G:[43,50]},arp:{Am:[57,64,60,69,64],F:[57,60,65,69,65],C:[55,60,64,67,64],G:[55,59,62,67,62]},prog:["Am","F","C","G","Am","F","G","Am"],bassPat:"R.....",bass:{wave:"sine",len:5,gain:.3,attack:.02,hold:.7},arpPat:".xxxxx",arpGain:.11,arpLen:.9,lead:{wave:"triangle",gain:.28,attack:.06,hold:.8,gate:1},melody:[[[0,3,3],[3,2,2],[5,1,1]],[[0,2,4],[4,3,2]],[[0,4,3],[3,3,3]],[[0,2,6]],[[0,5,3],[3,4,2],[5,3,1]],[[0,4,4],[4,2,2]],[[0,3,3],[3,1,3]],[[0,0,6]]],perc:[["XxxXxx","shaker"]]},{id:"reunion",name:"\u56DE\u5BB6",bpm:112,beats:4,div:4,bars:8,lp:2800,gain:1.25,scale:[74,76,78,81,83,86,88,90,93],chords:{D:[50,57],G:[43,50],A:[45,52]},prog:["D","D","G","A","D","G","A","D"],bassPat:"R..FR..FR..FR..F",bass:{wave:"triangle",len:.8,gain:.28,attack:.004,hold:.4},lead:{wave:"square",gain:.17,attack:.004,hold:.35,gate:.8},melody:[[[0,0,2],[2,1,2],[4,2,2],[6,3,2],[8,5,4],[12,4,2],[14,3,2]],[[0,5,2],[2,6,2],[4,7,2],[6,5,2],[8,3,4],[12,2,4]],[[0,4,2],[2,3,2],[4,4,2],[6,5,2],[8,6,6],[14,5,2]],[[0,4,2],[2,5,2],[4,7,2],[6,6,2],[8,5,4],[12,4,2],[14,3,2]],[[0,3,1],[1,4,1],[2,5,2],[4,5,2],[6,6,2],[8,7,4],[12,6,2],[14,5,2]],[[0,8,4],[4,7,2],[6,6,2],[8,5,4],[12,4,4]],[[0,3,2],[2,4,2],[4,5,2],[6,7,2],[8,6,4],[12,4,2],[14,3,2]],[[0,5,6],[6,4,2],[8,3,4],[12,5,4]]],perc:[["..x...Xx..x...Xx","wood"],["....x.......x...","luo"]],gong:!0}];for(let i of ar)i.spb=i.beats*i.div,i.loopSteps=i.spb*i.bars,i.stepSec=60/i.bpm/i.div,i.loopSec=+(i.loopSteps*i.stepSec).toFixed(1);function qh(i,e,t,n,s,r,o,a,l){let c=i.createOscillator(),h=i.createGain(),u=Math.min(o,s*.5);c.type=t,c.frequency.value=n,h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(r,l+u),h.gain.setValueAtTime(r,l+Math.max(u,s*a)),h.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(h).connect(e),c.start(l),c.stop(l+s+.03)}function Iy(i,e,t,n,s,r){let o=i.createGain();if(o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(t.gain*n,s+t.attack),o.gain.exponentialRampToValueAtTime(1e-4,s+t.dur),t.noise){let a=i.createBufferSource();a.buffer=r,a.loop=!0,a.connect(o).connect(e.perc),a.start(s,Math.random()*.9),a.stop(s+t.dur+.02)}else{let a=i.createOscillator();if(a.type=t.wave,a.frequency.setValueAtTime(t.f0,s),t.f1!==t.f0&&a.frequency.exponentialRampToValueAtTime(t.f1,s+t.dur),t.filter){let l=i.createBiquadFilter();l.type=t.filter[0],l.frequency.value=t.filter[1],l.Q.value=t.filter[2],a.connect(l).connect(o)}else a.connect(o);o.connect(e.bus),a.start(s),a.stop(s+t.dur+.02)}}function qC(i,e,t,n,s,r){let o=n%t.loopSteps,a=o/t.spb|0,l=o%t.spb,c=t.stepSec,h=t.lead;for(let p of t.melody[a])p[0]===l&&qh(i,e.lead,h.wave,Wh(t.scale[p[1]]),p[2]*c*h.gate,h.gain,h.attack,h.hold,s);let u=t.chords[t.prog[a]],f=t.bassPat[l];if(f!=="."&&qh(i,e.bus,t.bass.wave,Wh(f==="R"?u[0]:u[1]),t.bass.len*c,t.bass.gain,t.bass.attack,t.bass.hold,s),t.arp&&t.arpPat[l]!=="."){let p=t.arp[t.prog[a]][l-t.arpPat.indexOf("x")];qh(i,e.lead,"triangle",Wh(p),t.arpLen*c,t.arpGain,.01,.4,s)}if(t.comp&&t.compPat[l]!==".")for(let p of t.comp[t.prog[a]])qh(i,e.lead,"triangle",Wh(p),.5*c,t.compGain,.004,.4,s);for(let[p,d]of t.perc)p[l]!=="."&&Iy(i,e,$f[d],p[l]==="X"?1:.6,s,r);t.gong&&o%(t.spb*4)===0&&Iy(i,e,$f.gong,1,s,r)}function XC(i,e,t){let n=i.createGain();n.gain.value=0,n.connect(t);let s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=e.lp,s.connect(n);let r=null,o=e.perc.map(([,a])=>$f[a]).find(a=>a.noise);return o&&(r=i.createBiquadFilter(),r.type=o.noise[0],r.frequency.value=o.noise[1],r.Q.value=o.noise[2],r.connect(n)),{bus:n,lead:s,perc:r}}function jC(i){let e=i.createBuffer(1,i.sampleRate,i.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return e}function Ly(i){let a=null,l=!0,c=!1,h=null,u=0,f=0,p=null,d=0;function v(x){if(h!==x)return;let S=i.context();if(!S)return;S.state==="suspended"&&S.resume().catch(()=>{}),(!p||d!==S.sampleRate)&&(p=jC(S),d=S.sampleRate);let M=ar[x.theme],T=S.currentTime+.6;for(let R=0;x.next<T&&R++<64;)qC(S,x,M,x.step,x.next,p),x.next+=M.stepSec,x.step++,f++}function m(x,S){let M=i.context();if(clearInterval(x.timer),M){let T=M.currentTime,R=Math.min(1,(T-x.startAt)/x.fade)*x.level;x.bus.gain.cancelScheduledValues(T),x.bus.gain.setValueAtTime(R,T),x.bus.gain.linearRampToValueAtTime(0,T+S)}u++,setTimeout(()=>{try{x.bus.disconnect()}catch{}},S*1e3+150)}function g(x,S){let M=i.context();if(!M)return;h&&(m(h,.8),h=null);let T=ar[x],R=Object.assign(XC(M,T,M.destination),{theme:x,step:0,next:0,timer:0,startAt:0,fade:S,level:.12*T.gain});R.startAt=M.currentTime,R.next=R.startAt+.08,R.bus.gain.setValueAtTime(0,R.startAt),R.bus.gain.linearRampToValueAtTime(R.level,R.startAt+S),h=R,v(R),R.timer=setInterval(()=>v(R),150)}function _(x){h&&(m(h,x),h=null)}function y(x){a!=null&&l&&!c&&i.context()&&g(a,x)}return i.onUnlock(()=>y(1.2)),{playLevel(x){let S=(x%ar.length+ar.length)%ar.length;a===S&&h||(a=S,y(1.2))},stop(){a=null,_(.9)},setEnabled(x){l=!!x,l?y(.8):_(.3)},setPaused(x){c=!!x,c?_(.25):y(.6)},state(){let x=i.context(),S=h;return{ctx:i.contextState(),theme:a,themeId:a==null?null:ar[a].id,enabled:l,paused:c,scheduled:f,retired:u,voice:S&&x?{theme:S.theme,step:S.step,gain:+Math.min(1,(x.currentTime-S.startAt)/S.fade).toFixed(2)*S.level,fade:S.fade}:null}}}}var Qh=[],YC=0;function Uy(i){if(i instanceof Error)return i.message;if(typeof i=="string")return i;try{return JSON.stringify(i)}catch{return String(i)}}function om(i){Qh.push(String(i)),YC++}window.addEventListener("error",i=>om(i.message||i.error||i));window.addEventListener("unhandledrejection",i=>om("rejection: "+Uy(i.reason)));var $C=console.error.bind(console);console.error=(...i)=>{om("console.error: "+i.map(Uy).join(" ")),$C(...i)};var{renderer:zy,scene:ZC,camera:JC}=h_(),el=Nm(),Di=Ly(el),$h=Pi("sfx",!0),Kf=Pi("music",!0);Di.setEnabled(Kf);var Qf=Pi("vib",!0),Zh=0,_o=0,jh=0,Ny=0,Dy=0,Fy=0,em=0,yo=null,go=new Map;for(let i of["pointerdown","keydown"])window.addEventListener(i,()=>el.unlock(),{once:!0,capture:!0});function Nt(i,e){$h&&el.play(i,e)}function KC(i=1){if(!Qf)return;let e=Math.max(1,i|0);try{window.wx&&typeof window.wx.vibrateShort=="function"?window.wx.vibrateShort({type:e>=Ee.COMBO_VIB_HEAVY?"heavy":e>=Ee.COMBO_VIB_MEDIUM?"medium":"light"}):navigator.vibrate&&navigator.vibrate(Ee.VIBRATE_MS*Co(e,Ee.COMBO_VIB_GAIN_MS/Ee.VIBRATE_MS))}catch{}}function eu(i){if(lt)return;let e=performance.now();for(let t of i)t&&t.state==="inCase"&&go.set(t,{until:e+2500,falling:!1})}function QC(i){if(go.size)for(let[e,t]of go){if(e.state!=="inCase"||Cl(e.body)||i>t.until){go.delete(e);continue}e.body.velocity.y<-Ee.IMPACT_MIN_VY?t.falling=!0:t.falling&&(go.delete(e),i-Fy>=Ee.IMPACT_GAP_MS&&em<Ee.IMPACT_MAX&&(Fy=i,em++,Nt("impact",ht[e.type].mat)))}}var Ie=[],eR=1,Za=dr(1);function By(i,e=!1){let{body:t,half:n}=ag(i,e),s={id:eR++,type:i,body:t,half:n,state:"inCase",slot:-1,needSync:!1,selectedAt:0,pickPos:[0,0,0],fixed:!1,giant:!!e,blockCols:null,col:0,layer:0,rackIdx:-1,revealed:!1};return t.userData=s,s}function tR(i,e,t,n){if(i<=0||!e.length)return[];let s=c=>Math.max(0,(t[c.col]||1)-1-c.layer),r=new Map;for(let c of e)c.giant||(r.has(c.type)||r.set(c.type,[]),r.get(c.type).push(c));let o=new Map;for(let c of r.keys()){let h=Ie.filter(d=>d.type===c&&d.layer>0),u=h.length>0&&!h.some(d=>d.layer===0)?0:1,f=Math.min(...h.map(s)),p=Math.max(...h.map(s));o.set(c,[u,f<1?1:0,p])}let a=Zn([...r.values()],n);a.sort((c,h)=>{let u=o.get(c[0].type),f=o.get(h[0].type);for(let p=0;p<u.length;p++)if(u[p]!==f[p])return u[p]-f[p];return 0});for(let c of a)c.sort((h,u)=>s(h)-s(u)||h.id-u.id);let l=[];for(let c=0;l.length<i;c++){let h=!1;for(let u of a)u[c]&&l.length<i&&(l.push(u[c]),h=!0);if(!h)break}for(let c of l)c.fixed=!0;return l}var $={level:0,phase:"idle",pendingEnd:!1,endResult:null,t0:0,t1:0,seed:0,name:"",dig:!1,fixed:0,rackCap:0,mut:[],slotCount:Be.SLOT_COUNT,overrides:null,daily:null,shared:!1},lt=!1;function ky(){cg()}function am(){let i=0;for(let e of Ie)e.state==="inCase"&&!Cl(e.body)&&i++;return i}function So(i){for(let e of Ie)e.state==="inCase"&&e!==i&&e.body.wakeUp()}var hn={taps:0,drags:0,buried:0,triples:0},Vy=0,tm=94691760,Jh=0,tu=0,xo=!1,Ka=!1,Ke=[],vo=0,hs=0,lm="",nm=null,cm=!1,qt=[],Oy=new Set,Ft=[],lr=null,Gy=0,In={n:0,at:0,timer:0},Ja=null,hm=0;function nR(){clearTimeout(vo),clearTimeout(_o),clearTimeout(hm),clearTimeout(jh),clearTimeout(In.timer),go.clear(),yo=null,Uo();for(let i of Ie)i.state==="inCase"&&qi(i.body);Ie.length=0,qt=[],Ft=[],Gy=0,ri.reset(),In.n=0,In.at=0,Ja=null,__(),yf(),Ke=[],qf(),mo(),fo([]),Vh(0),gf(!1,!1)}function si(i,e){nR(),cm=!1,Hf(null),dg(),Qh.length=0,lt=!!(e&&e.lockstep),_f(lt),hs=0,Zh=0;let t=Object.assign({},vn[(i%vn.length+vn.length)%vn.length],e&&e.overrides||{});lr=t;let n=t.types*t.perType;if(t.perType%3!==0)throw new Error(`\u5173\u5361\u300C${t.name}\u300DperType=${t.perType} \u4E0D\u662F 3 \u7684\u500D\u6570\uFF0C\u4F1A\u6709\u540C\u6B3E\u6D88\u4E0D\u5E72\u51C0`);if(n>Be.LIMITS.maxItems)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u7269\u54C1\u6570 ${n} \u8D85\u8FC7\u5355\u5173\u4E0A\u9650 ${Be.LIMITS.maxItems}\uFF08\u7269\u7406\u9884\u7B97\uFF0C\u89C1 levels.js\uFF09`);Za=dr(t.seed),$.level=i,$.name=t.name,$.seed=t.seed,$.dig=!!t.dig,$.overrides=e&&e.overrides||null,$.daily=e&&e.daily||null,$.shared=!!(e&&e.shared),$.phase="play",$.pendingEnd=!1,$.endResult=null,lm="",nm=null,Object.assign(hn,{taps:0,drags:0,buried:0,triples:0}),Vy=0,iy(t.hint);let s=Va(t),r={},o=[],a={},l=t.giant?ht.findIndex(m=>m.id===t.giant):-1;if(t.giant&&l<0)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u5DE8\u578B\u4EF6\u6B3E ${t.giant} \u4E0D\u5B58\u5728`);let c=C_(t,Za,l>=0);if(l>=0&&!R_(c,l))throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u5DE8\u578B\u4EF6\u6B3E ${t.giant} \u5728\u5757\u5916\u8FD8\u6709\u5E95\u5C42\u4EF6\uFF0C\u6362\u4E0D\u4E86\u6B3E`);let h=null;if(l>=0){h=By(l,!0),h.col=c[0].col,h.layer=0,h.blockCols=c.block;let m=P_(c.center,t,h.half,Za);h.body.position.set(m.x,m.y,m.z),h.body.quaternion.setFromEuler(m.euler[0],m.euler[1],m.euler[2]),Al(h.body),Ie.push(h),o.push(h);for(let g of c.block)a[g]=1,r[g]=m.y+h.half.y}if(c.forEach((m,g)=>{if(g===0&&m.giant)return;let _=By(m.type);_.col=m.col,_.layer=r[m.col]===void 0?0:a[m.col];let y=Ah(m,t,s,r,_.half,Za);r[m.col]===void 0&&o.push(_),a[m.col]=(a[m.col]||0)+1,r[m.col]=y.y+_.half.y,_.body.position.set(y.x,y.y,y.z),_.body.quaternion.setFromEuler(y.euler[0],y.euler[1],y.euler[2]),Al(_.body),Ie.push(_)}),$.giant=!!h,$.fixed=tR(Yt(Math.floor(t.fixed||0),0,12),o,a,Za).length,$.mut=Array.isArray(t.mut)?t.mut.slice():[],$.rackCap=Math.max(0,Yt(Math.floor(t.rack??3),0,8)-($.mut.includes("racklock")?1:0)),qt=[],gy($.rackCap,qt,$.rackCap<=0),$.slotCount=Be.SLOT_COUNT-($.mut.includes("smalltray")?2:0),vy($.slotCount),_y($.mut,$.giant),Jh=$.mut.includes("shakeup")?Math.ceil(Ie.length/3/2):0,tu=0,xo=!1,Ka=$.mut.includes("fog"),o_(Ka),!Ka)for(let m of Ie)m.revealed=!0;for(let m=0;m<Be.PRESETTLE_STEPS;m++)Oo();Ie.forEach(m=>m.body.wakeUp());for(let m=0;m<Be.PRESETTLE_WAKE_STEPS;m++)Oo();for(let m of Ie)vf(m);iu(),ug(),$.t0=performance.now(),rm(),or(Ke),gn(!0),Di.playLevel($.level);let u=$.daily||$.shared||$.overrides||lt?null:V_($.seed,Ga());u&&(ri.setGift(u),Ja=`\u8FDE\u80DC \xD7${Ga()}\uFF0C\u8D60\u9001\u9053\u5177\uFF1A${bt.LIST.find(m=>m.id===u).name} +1`,gn(!0));let f=$.giant&&!lt&&!$.daily&&!$.shared&&!$.overrides?t.bossHint:null,p=()=>{Ja&&wt(Ja),f&&setTimeout(()=>wt(f),Ja?2600:0)},d=Math.min(zs.length-1,Math.floor((i%vn.length+vn.length)%vn.length/ds));(i%vn.length+vn.length)%vn.length%ds===0&&!lt&&!$.daily&&!$.shared&&!$.overrides&&!Oy.has(d)?(Oy.add(d),Ty(zs[d].card,`\u7B2C ${d+1} \u7AE0 \xB7 ${zs[d].name}`,()=>{$.t0=performance.now(),rm(),p()})):lt||p()}function nu(i){if(!i||i.state!=="inCase")return[];i.body.updateAABB();let e=i.body.aabb,t=[];for(let n of Ie){if(n===i||n.state!=="inCase")continue;n.body.updateAABB();let s=n.body.aabb;e.lowerBound.x<s.upperBound.x-.005&&e.upperBound.x>s.lowerBound.x+.005&&e.lowerBound.z<s.upperBound.z-.005&&e.upperBound.z>s.lowerBound.z+.005&&s.lowerBound.y>e.lowerBound.y+(e.upperBound.y-e.lowerBound.y)*.25&&t.push(n)}return t.sort((n,s)=>s.body.position.y-n.body.position.y)}function cr(i){if(!i||i.state!=="inCase")return!1;if(i.giant)return Wu(i).some(Boolean);if(i.fixed)return nu(i).length>0;let e=Hu(i);return!!e[0]||e.slice(1).filter(Boolean).length>=Be.BURIED_EDGE_MIN}function Hy(i){if(!i||i.state!=="inCase")return[];if(i.giant){let t=new Set;return Wu(i).filter(Boolean).sort((n,s)=>s.y-n.y).map(n=>n.item.id).filter(n=>!t.has(n)&&t.add(n))}if(i.fixed)return nu(i).map(t=>t.id);let e=new Set;return Hu(i).filter(Boolean).sort((t,n)=>n.y-t.y).map(t=>t.item.id).filter(t=>!e.has(t)&&e.add(t))}function iu(){if(Ka)for(let i of Ie)i.state!=="inCase"||i.revealed||((i.giant?!cr(i):nu(i).length===0)?su(i):i.fog||g_(i))}function su(i){i.revealed||(i.revealed=!0,v_(i))}function Wy(){return qt.length>=$.rackCap}function ru(){qt.forEach((i,e)=>i.rackIdx=e),jf(qt)}function um(i){let e=i.body;i.pickPos=[e.position.x,e.position.y+i.half.y,e.position.z],qi(e),su(i),Fs(i),i.state="rack",qt.push(i),ru(),So()}var iR="\u672C\u5173\u6682\u5B58\u67B6\u5C01\u5B58";function sR(){Nt("deny"),My(),wt($.rackCap<=0?iR:"\u6682\u5B58\u67B6\u6EE1\u4E86\uFF0C\u5148\u6536\u8D70\u6216\u653E\u56DE\u4E00\u4EF6")}function dm(i,e,t){let n=Be.CASE;e=Yt(e,-n.w/2+i.half.x+.03,n.w/2-i.half.x-.03),t=Yt(t,-n.d/2+i.half.z+.03,n.d/2-i.half.z-.03);let s=i.half.y;for(let o of Ie)o.state==="inCase"&&(s=Math.max(s,o.body.position.y+o.half.y));let r=i.body;r.position.set(e,s+i.half.y+.12,t),r.velocity.set(0,0,0),r.angularVelocity.set(0,0,0),r.wakeUp(),i.state="inCase",Al(r),vf(i),So(),!lt&&$.phase==="play"&&eu([i])}function qy(i,e,t){ou(),qt.splice(qt.indexOf(i),1),i.rackIdx=-1,ru(),dm(i,e,t),gn()}function Xy(i,e){return _r()===i||i.fixed||i.giant||i.state!=="inCase"?!1:Wy()?(sR(),!1):(So(i),b_(vg(i,e)),hn.drags++,lt||(yo=Ie.map(t=>t.state==="inCase"&&t!==i&&cr(t))),!0)}function rR(i){let e=i.body;e.wakeUp(),e.velocity.y+=Ee.DENY_KICK,Nt("deny"),wt("\u8FD9\u4EF6\u884C\u674E\u88AB\u7ED1\u4F4F\u4E86\uFF0C\u62D6\u4E0D\u52A8")}var oR="\u592A\u6C89\u4E86\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83";function aR(i){let e=i.body;e.wakeUp(),e.velocity.y+=Ee.DENY_KICK*.5,Nt("deny"),wt(oR)}function pm(){let i=_r();if(!Uo())return!1;let e=yo;return yo=null,i&&i.state==="inCase"&&(ou(),um(i),!lt&&$.phase==="play"&&Yy(e)),!0}function jy(){if(lt||$.phase!=="play"||$.pendingEnd)return;let i=performance.now();if(i-Ny<Ee.TOSS_COOLDOWN_MS)return;Ny=i;let e=Ie.map(n=>n.state==="inCase"&&n!==_r()&&cr(n)),t=[];for(let n of Ie){if(n.state!=="inCase"||n===_r()||n.fixed||n.giant)continue;let s=n.body;s.wakeUp(),s.velocity.y+=Ee.TOSS_VY*(.8+Math.random()*.4),s.velocity.x+=(Math.random()-.5)*2*Ee.TOSS_VXZ,s.velocity.z+=(Math.random()-.5)*2*Ee.TOSS_VXZ,s.angularVelocity.x+=(Math.random()-.5)*Ee.TOSS_SPIN,s.angularVelocity.z+=(Math.random()-.5)*Ee.TOSS_SPIN,t.push(n)}em=0,Vy++,ka(.18),Nt("toss"),eu(t),Yy(e)}function Yy(i){clearTimeout(jh),!(!i||lt)&&(jh=setTimeout(()=>{if(jh=0,$.phase!=="play"||$.pendingEnd)return;let e=new Map;for(let s of Ke)e.set(s.type,(e.get(s.type)||0)+1);let t=null,n=0;Ie.forEach((s,r)=>{if(s.state!=="inCase"||!i[r]||cr(s)||!s.revealed||!e.has(s.type))return;let o=e.get(s.type);o>n&&(t=s,n=o)}),t&&Ee.MAX_FOUND_PER_TURN>0&&(Sf(t,Ee.FOUND_FLASH_MS),Nt("found"))},Ee.FOUND_DELAY_MS))}window.addEventListener("devicemotion",i=>{let e=i.accelerationIncludingGravity;if(!e||e.x==null||lt||$.phase!=="play"||Math.hypot(e.x,e.y,e.z)<Ee.SHAKE_G)return;let t=performance.now();t-Dy<1e3&&jy(),Dy=t});var je=null;ls.addEventListener("pointerdown",i=>{if($.phase!=="play"||$.pendingEnd)return;let e=bf(i.clientX,i.clientY);if(!e){je=Eh(i.clientX,i.clientY)?{empty:!0,x:i.clientX,y:i.clientY,t:performance.now(),tossed:!1}:null;return}je={item:e.item,point:e.point,x:i.clientX,y:i.clientY,t:performance.now(),dragged:!1},xf(e.item)});my({onDown:(i,e)=>{$.phase!=="play"||$.pendingEnd||i.state!=="rack"||(je={rack:i,x:e.clientX,y:e.clientY,t:performance.now(),dragged:!1},xf(i))}});hy({onUse:nx});py({onDown:i=>tx(i)});U_(Ey);window.addEventListener("pointermove",i=>{if(!je)return;if(je.empty){if(je.tossed)return;let t=Math.hypot(i.clientX-je.x,i.clientY-je.y);t>=Ee.TOSS_MIN_PX&&t/Math.max(1,performance.now()-je.t)>=Ee.TOSS_SPEED&&(je.tossed=!0,jy());return}if(je.rack){if(!je.dragged){if(Math.hypot(i.clientX-je.x,i.clientY-je.y)<Be.DRAG_PX)return;if(je.rack.state!=="rack"){je=null;return}je.dragged=!0,xy(je.rack)}Sy(je.rack,i.clientX,i.clientY);let t=Eh(i.clientX,i.clientY);!!t!==je.over&&(je.over=!!t,t&&Nt("tick"));return}if(!je.dragged){if(Math.hypot(i.clientX-je.x,i.clientY-je.y)<Be.DRAG_PX)return;if(je.item.state!=="inCase"){je=null;return}if(!Xy(je.item,je.point)){je.item.fixed?rR(je.item):je.item.giant&&aR(je.item),je=null;return}je.dragged=!0}let e=w_(i.clientX,i.clientY);e&&qu(e.x,e.z)});window.addEventListener("pointerup",i=>{if(!je)return;let e=je;if(je=null,!e.empty){if(e.rack){if(e.dragged){let t=Eh(i.clientX,i.clientY);Yf(e.rack),t&&e.rack.state==="rack"&&(qy(e.rack,t.x,t.z),Nt("drop"))}else performance.now()-e.t<Be.TAP_MS&&im(e.rack,"tap");return}e.dragged?pm():performance.now()-e.t<Be.TAP_MS&&im(e.item,"tap")}});window.addEventListener("pointercancel",()=>{je?.dragged&&je.rack?Yf(je.rack):je?.dragged&&pm(),je=null});function lR(i){let e=Hy(i)[0];return e===void 0?null:Ie.find(t=>t.id===e)||null}function im(i,e){if($.phase!=="play"||$.pendingEnd)return!1;let t=i.state==="rack";if(!t&&i.state!=="inCase")return!1;if(!t&&cr(i)){hn.buried++;let n=lR(i),s=i.body;return s.wakeUp(),!i.fixed&&!i.giant&&(s.velocity.y+=1.2),Nt("deny"),n?(Sf(n,Ee.BURIED_FLASH_MS),wt(n.revealed?`\u88AB${ht[n.type].name}\u538B\u4F4F\u4E86\uFF0C\u5148\u628A\u5B83\u62D6\u5F00`:"\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6")):wt("\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6"),gn(!0),!1}return Qa(i,e,t),!0}function Qa(i,e,t){_r()===i&&(Uo(),yo=null),e!=="restore"&&ou();let n=i.body;t&&i.state==="rack"?(i.rackXY=yy(i),qt.splice(qt.indexOf(i),1),i.rackIdx=-1,ru()):(i.pickPos=[n.position.x,n.position.y+i.half.y,n.position.z],So(i),qi(n),su(i),Fs(i)),i.state="flying",i.selectedAt=performance.now(),hn.taps++,(e==="tap"||e==="api")&&(t||x_({x:i.pickPos[0],y:i.pickPos[1],z:i.pickPos[2]}),Nt("tap"),Nt("fly")),$y(i,!!t),gn(!0),fm()}function $y(i,e,t){let n=Ke.length;if(Be.GROUP_SAME_TYPE){for(let r=Ke.length-1;r>=0;r--)if(Ke[r].type===i.type){n=r+1;break}}Ke.splice(n,0,i),or(Ke);let s=t||(e?i.rackXY:wf(i.pickPos[0],i.pickPos[1],i.pickPos[2]));sy(i,s,()=>{i.state==="flying"&&(i.state="slot"),Ke.filter(r=>r.type===i.type&&r.state!=="cleared").length>=2&&!lt&&Nt("snap")}),!cm&&(cR(),Ke.length>=$.slotCount&&Kh("lose",Be.FLY_MS+250))}function cR(){let i=new Map;for(let e of Ke)i.set(e.type,(i.get(e.type)||0)+1);for(let[e,t]of i){if(t<3)continue;let n=Ke.filter(r=>r.type===e).slice(0,3);n.forEach(r=>{r.state="cleared",Ke.splice(Ke.indexOf(r),1)}),hn.triples++;let s=n.map(r=>r.id);clearTimeout(_o),lt||(_o=setTimeout(()=>{_o=0;let r=vR();Zh=Ee.HIT_STOP_FRAMES+(r>=Ee.COMBO_VIB_HEAVY?Ee.COMBO_HIT_STOP_EXTRA:0),ka(Ee.SHAKE_TRAUMA*Co(r,Ee.COMBO_TRAUMA_GAIN)),ry(s),ly(Ee.SCREEN_FLASH*Co(r,Ee.COMBO_FLASH_GAIN)),cy();for(let o of s)ay(o,ty(e),Co(r,Ee.COMBO_BURST_GAIN));Nt("triple",r),KC(r),fm()},Be.FLY_MS)),hm=setTimeout(()=>oy(s,()=>or(Ke)),Be.FLY_MS+60),hR(),Jh&&!tu&&!xo&&!$.pendingEnd&&hn.triples>=Jh&&(lt?Qy():xo=!0);break}}function hR(){Ie.filter(e=>e.state==="inCase"||e.state==="flying"||e.state==="rack").length===0&&Ke.length===0&&Ft.length===0&&Kh("win",Be.FLY_MS+Be.LID_MS+200)}function Kh(i,e){if(i==="lose"&&!lt&&ri.canRevive(If(Ie))){ri.markRevived(),$.pendingEnd=!0,$.endResult=i,$.t1=performance.now(),clearTimeout(vo),Di.stop(),vo=setTimeout(()=>{$.phase="lose",_R()},e);return}if($.pendingEnd=!0,$.endResult=i,$.t1=performance.now(),clearTimeout(vo),Di.stop(),i==="win")gf(!0,!0),$.daily||Bs("won."+$.level,!0),Nt("win");else{Nt("lose");let n=$.daily?"daily":$.level;L_(n),nm=Tf(n);let s=Zy();s.slots=s.slots.slice(0,$.slotCount-1),lm=F_(s)}!lt&&!$.daily&&!$.shared&&!$.overrides&&N_(i==="win"),fm();let t=i==="win"&&!$.daily&&$.level===vn.length-1;vo=setTimeout(()=>{$.phase=i,by(i,{level:$.level,name:$.name,secs:(($.t1-$.t0)/1e3).toFixed(1),triples:hn.triples,custom:!!$.overrides,daily:!!$.daily,shared:$.shared,allClear:t,total:vn.length,fail:nm,slotMax:$.slotCount,onNext:t?()=>$a():()=>$.daily?$a():si($.level+1),onRetry:()=>$.daily?mm():si($.level,{overrides:$.overrides&&!$.shared?$.overrides:null}),onShare:uR})},e)}async function uR(){let i=lm;if(!i)return;let e=Ie.filter(s=>s.state==="inCase").length,t=`${$.name}\u8FD8\u5269 ${e} \u4EF6\u6CA1\u88C5\u5B8C\uFF0C\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765`,n=await B_(i,"\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765",t,new URL("assets/cover/cover.jpg",document.baseURI).href);if(n==="copy")wt("\u6C42\u52A9\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427");else if(n==="none"){try{history.replaceState(null,"",i)}catch{}wt("\u590D\u5236\u5931\u8D25\uFF1A\u6C42\u52A9\u94FE\u63A5\u5DF2\u6362\u5230\u5730\u5740\u680F")}else n==="abort"&&wt("\u5DF2\u53D6\u6D88\u5206\u4EAB")}function Zy(){return{v:3,level:$.level,overrides:$.overrides,slots:Ke.map(i=>Ie.indexOf(i)),gone:Ie.filter(i=>i.state==="cleared").map(i=>Ie.indexOf(i)),rack:qt.map(i=>Ie.indexOf(i)),stash:Ft.map(i=>Ie.indexOf(i)),elapsed:Math.round(($.t1&&$.pendingEnd?$.t1:performance.now())-$.t0)}}function Jy(i){if(!i||i.v!==1&&i.v!==2&&i.v!==3||!Array.isArray(i.slots)||!Array.isArray(i.gone))return!1;let e=Array.isArray(i.rack)?i.rack:[],t=i.v>=3&&Array.isArray(i.stash)?i.stash:[],n=[...i.slots,...i.gone,...e,...t];if(n.some(s=>!Number.isInteger(s)||s<0||s>=Ie.length)||new Set(n).size!==n.length)return!1;for(let s of e){let r=Ie[s];if(r.state!=="inCase"||r.fixed||r.giant||Wy())return!1;um(r)}for(let s of t){let r=Ie[s];if(r.state!=="inCase"||r.fixed||r.giant||Ft.length>=bt.STASH_CAP)return!1;ex(r)}fo(Ft);for(let s of i.gone){let r=Ie[s];if(r.state!=="inCase")return!1;qi(r.body),Fs(r),r.state="cleared"}for(let s of i.slots){let r=Ie[s];if(r.state!=="inCase")return!1;Qa(r,"restore")}return i.elapsed>0&&($.t0-=Math.min(i.elapsed,36e5)),gn(!0),!0}function fm(){$.daily&&Bs(Ph($.daily),Object.assign(Zy(),{done:$.pendingEnd?$.endResult:null}))}function mm(){let i=Rh(),e=D_(i);si(2,{overrides:e,daily:i}),Mh(nf(i));let t=Pi(Ph(i),null);t&&t.done!=="win"&&Jy(t)?wt("\u63A5\u7740\u4E0A\u6B21\u7684\u8FDB\u5EA6\u88C5"):t&&t.done==="win"&&wt("\u4ECA\u65E5\u5DF2\u901A\u5173 \xB7 \u518D\u73A9\u4E00\u6B21\u4E0D\u8BA1\u8FDB\u5EA6")}function dR(i){let e=Number.isInteger(i.level)?i.level:0;si(e,{overrides:i.overrides||{seed:i.seed},shared:!0}),Jy(i)||wt("\u8FD9\u4E2A\u6C42\u52A9\u94FE\u63A5\u5BF9\u4E0D\u4E0A\uFF0C\u7ED9\u4F60\u5F00\u4E86\u4E00\u5C40\u65B0\u7684")}function Ky(){return{states:Ie.map(i=>i.state),slots:Ke.map(i=>Ie.indexOf(i)),rack:qt.map(i=>Ie.indexOf(i)),stash:Ft.map(i=>Ie.indexOf(i)),triples:hn.triples}}function ou(){lt||$.phase!=="play"||$.pendingEnd||ri.pushUndo()}function pR(i){clearTimeout(_o),clearTimeout(hm),_o=0,Uo(),yo=null,Ie.forEach((e,t)=>{if(e.state===i.states[t])return;if(i.states[t]==="cleared"){e.state==="inCase"&&(qi(e.body),Fs(e),e.state="cleared");return}if(e.state==="inCase")return;e.state==="rack"&&(qt.splice(qt.indexOf(e),1),e.rackIdx=-1),e.state==="stash"&&Ft.splice(Ft.indexOf(e),1),(e.state==="flying"||e.state==="slot")&&Ke.splice(Ke.indexOf(e),1);let n=e.pickPos;dm(e,n[0],n[2])}),qt=[];for(let e of i.rack){let t=Ie[e];t.state==="inCase"?um(t):qt.push(t)}Ft=[];for(let e of i.stash){let t=Ie[e];t.state==="inCase"?ex(t):Ft.push(t)}Ke=[];for(let e of i.slots){let t=Ie[e];t.state==="inCase"&&(qi(t.body),Fs(t)),t.state="slot",Ke.push(t)}hn.triples=i.triples,ru(),fo(Ft),Xf(Ke),gn(!0)}function fR(){let i=ri.popUndo();if(!i)return!1;pR(i),Nt("tap");let e=ri.state().undoDepth;return e>0&&wt(`\u5DF2\u64A4\u56DE\u4E00\u6B65\uFF08\u8FD8\u80FD\u8FDE\u64A4 ${e} \u6B65\uFF09`),!0}function mR(){let i=Ie.filter(a=>a.state==="inCase"&&!a.fixed&&!a.giant);if(i.length<2)return!1;let e=Va(lr),t=dr(Rf($.seed,Gy++)),n=Ie.find(a=>a.giant&&a.state==="inCase"),s=Pf(i.length,lr,e,t,n?n.blockCols:null),r=Zn(Fn(i.length),t),o={};if(n)for(let a of n.blockCols)o[a]=n.body.position.y+n.half.y;return r.forEach((a,l)=>{let c=i[a],h=Ah({col:s[l]},lr,e,o,c.half,t),u=c.body;u.position.set(h.x,h.y,h.z),u.quaternion.setFromEuler(h.euler[0],h.euler[1],h.euler[2]),u.velocity.set(0,0,0),u.angularVelocity.set(0,0,0),u.wakeUp(),o[s[l]]=h.y+c.half.y}),So(),ka(.22),Nt("toss"),lt||eu(i),wt("\u6D17\u724C\uFF1A\u7BB1\u5185\u91CD\u65B0\u6563\u5E03"),gn(!0),!0}function Qy(){xo=!1,tu++;let i=Ie.find(t=>t.giant&&t.state==="inCase"),e=Ie.filter(t=>t.state==="inCase"&&!t.giant);if(e.length){let t=Va(lr),n=dr(Math.imul($.seed>>>0,1597334677)+tm>>>0),s=Pf(e.length,lr,t,n,i?i.blockCols:null),r=e.map((c,h)=>c.fixed?h:-1).filter(c=>c>=0),o=e.map((c,h)=>c.fixed?-1:h).filter(c=>c>=0),a=Zn(r,n).concat(Zn(o,n)),l={};if(i)for(let c of i.blockCols)l[c]=i.body.position.y+i.half.y;a.forEach((c,h)=>{let u=e[c],f=Ah({col:s[h]},lr,t,l,u.half,n),p=u.body;p.position.set(f.x,f.y,f.z),p.quaternion.setFromEuler(f.euler[0],f.euler[1],f.euler[2]),p.velocity.set(0,0,0),p.angularVelocity.set(0,0,0),p.wakeUp(),l[s[h]]=f.y+u.half.y});for(let c=0;c<Be.PRESETTLE_STEPS;c++)Oo();Ie.forEach(c=>c.body.wakeUp());for(let c=0;c<Be.PRESETTLE_WAKE_STEPS;c++)Oo();for(let c of e)c.needSync=!0;lt||eu(e)}lt||(ka(.22),Nt("toss"),wt("\u98A0\u7C38\uFF1A\u7BB1\u5185\u91CD\u65B0\u6563\u5E03")),iu(),gn(!0)}function ex(i){qi(i.body),su(i),Fs(i),i.state="stash",Ft.push(i),kh(i.id)}function gR(){let i=k_(Ke,Math.min(bt.MOVEOUT_MAX,bt.STASH_CAP-Ft.length));if(!i.length)return!1;for(let e of i)Ke.splice(Ke.indexOf(e),1),e.state="stash",Ft.push(e),kh(e.id);return or(Ke),fo(Ft),Nt("drop"),gn(!0),!0}function tx(i){if(!i||i.state!=="stash"||$.phase!=="play"||$.pendingEnd)return!1;let e=fy(i);return ou(),Ft.splice(Ft.indexOf(i),1),fo(Ft),i.state="flying",i.selectedAt=performance.now(),hn.taps++,Nt("tap"),Nt("fly"),$y(i,!1,e),!0}function nx(i){return lt||$.phase!=="play"||$.pendingEnd?Promise.resolve(!1):ri.use(i)}function vR(){let i=performance.now();return In.n=i-In.at<=Ee.COMBO_WINDOW_MS?In.n+1:1,In.at=i,clearTimeout(In.timer),In.timer=setTimeout(()=>{In.n=0,Vh(0)},Ee.COMBO_WINDOW_MS),Vh(In.n),In.n}function _R(){wy({onAd:async()=>{mo(),await Cf(Lh.REVIVE)&&$.pendingEnd&&$.endResult==="lose"?yR():Kh("lose",0)},onDecline:()=>{mo(),Kh("lose",0)}})}function yR(){clearTimeout(vo);for(let i=0;i<bt.REVIVE_BACK&&Ke.length;i++){let e=Ke[Ke.length-1];Ke.pop(),kh(e.id);let t=e.pickPos;dm(e,t[0]*.6,t[2]*.6)}$.pendingEnd=!1,$.endResult=null,$.phase="play",Xf(Ke),Di.playLevel($.level),Nt("drop"),wt(`\u590D\u6D3B\uFF1A${bt.REVIVE_BACK} \u4EF6\u884C\u674E\u653E\u56DE\u7BB1\u9876\uFF0C\u63A5\u7740\u88C5`),gn(!0)}function ix(){let i=Math.round(Ie.length/3),e=Ie.find(t=>t.giant);return{total:i,left:i-hn.triples,outside:If(Ie),giant:e?e.state!=="inCase"?"taken":cr(e)?"hidden":"shown":null}}var ri=G_({isPlaying:()=>$.phase==="play"&&!$.pendingEnd&&!lt,can:i=>{if(i==="undo"){if(ri.state().undoDepth<=0)return wt("\u6CA1\u6709\u53EF\u64A4\u56DE\u7684\u64CD\u4F5C"),!1}else if(i==="shuffle"){if(Ie.filter(e=>e.state==="inCase"&&!e.fixed&&!e.giant).length<2)return wt("\u7BB1\u91CC\u6CA1\u5269\u51E0\u4EF6\uFF0C\u4E0D\u7528\u6D17"),!1}else if(i==="moveout"){if(!Ke.length)return wt("\u6258\u76D8\u662F\u7A7A\u7684\uFF0C\u6CA1\u5F97\u79FB\u51FA"),!1;if(Ft.length>=bt.STASH_CAP)return wt("\u6682\u5B58\u533A\u6EE1\u4E86\uFF0C\u5148\u6536\u56DE\u4E00\u4EF6"),!1}return!0},apply:i=>i==="undo"?fR():i==="shuffle"?mR():i==="moveout"?gR():!1,watchAd:async i=>{Di.setPaused(!0);try{return await Cf(i)}finally{Di.setPaused(!1)}},toast:i=>wt(i),snapshot:Ky,sync:()=>gn(!0)});function sx(i,e=12,t=.6,n=0){si(2,{overrides:{types:e,perType:3,jitter:0,yaw:0,tilt:0,cell:.5,dig:!1,mound:0,fixed:n}});let s=new Set,r=Math.ceil(e/4);for(let o of Ie.slice().sort((a,l)=>(l.fixed?1:0)-(a.fixed?1:0))){if(s.has(o.type)){qi(o.body),Fs(o),o.state="cleared";continue}s.add(o.type);let a=o.type%4,l=Math.floor(o.type/4);o.body.position.set((a-1.5)*.62,o.half.y+.002,(l-(r-1)/2)*t),o.body.quaternion.setFromEuler(0,i,0),o.body.velocity.set(0,0,0),o.body.angularVelocity.set(0,0,0),o.body.sleep(),o.needSync=!0}bh(),gn(!0)}window.__pickCheck=()=>sx(.3,8,.9,2);window.__homeCheck=i=>$a(i);window.__cover=()=>new Promise(i=>{Wf(!0),si(2,{overrides:{types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.55,dig:!0,mound:1}});let e=Ie.filter(t=>t.type===0);Qa(e[0],"cover"),setTimeout(()=>Qa(e[1],"cover"),60),setTimeout(()=>{cm=!0,Hf(.5),Qa(e[2],"cover"),i({slots:Ke.length})},Be.FLY_MS+80)});function xR(i){i&&(Wf(!0),i==="gray"&&(ls.style.filter="grayscale(1)"),i==="silhouette"&&u_("silhouette"),(i==="lineup"||i==="silhouette"||i==="gray")&&sx(Ih().yaw?Number(Ih().yaw):.35))}var gm=0,Xh=0,Zf=0,Jf=0,Wt={frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0},sm=!1;function rm(){Object.assign(Wt,{frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0}),sm=!1}function SR(){let i=Math.max(1,Wt.frames),e=Th();return{frames:Wt.frames,fps:+(Wt.frames*1e3/Math.max(1e-6,Wt.msSum)).toFixed(2),avgMs:+(Wt.msSum/i).toFixed(1),maxMs:+Wt.msMax.toFixed(1),physMsPerFrame:+(Wt.physMs/i).toFixed(2),physSteps:Wt.physSteps,physMsPerStep:+(Wt.physMs/Math.max(1,Wt.physSteps)).toFixed(2),renderMs:+(Wt.renderMs/i).toFixed(2),drawCalls:e.drawCalls,triangles:e.triangles,pixelRatio:e.pixelRatio}}function MR(){let i={};for(let e of Ie)e.state!=="cleared"&&(i[e.type]=(i[e.type]||0)+1);return i}function gn(){let i=Ie.filter(s=>s.state==="inCase").length,e=Th();Cy({level:$.level,name:$.name,inCase:i,rack:qt.length,rackMax:$.rackCap,rackSealed:$.rackCap<=0,slots:Ke.length,slotMax:$.slotCount,triples:hn.triples,secs:((($.t1&&$.pendingEnd?$.t1:performance.now())-$.t0)/1e3).toFixed(1),fps:gm,drawCalls:e.drawCalls,awake:am(),stats:{taps:hn.taps,drags:hn.drags,buried:hn.buried},seed:$.seed,phase:$.phase,errors:Qh.length,custom:!!$.overrides,shared:$.shared});let t=ri.state();uy({uses:t.uses,can:{undo:t.undoDepth>0,shuffle:Ie.some(s=>s.state==="inCase"&&!s.fixed&&!s.giant),moveout:Ke.length>0&&Ft.length<bt.STASH_CAP},busy:t.busy});let n=ix();dy(n.left,n.total,n.giant)}var au=Py({cfg:Be,errors:Qh,state:$,stats:hn,items:Ie,getSlots:()=>Ke,getLockstep:()=>lt,typeId:i=>ht[i].id,typeName:i=>ht[i].name,sceneItems:y_,lidClosed:p_,remainingByType:MR,fps:()=>gm,awakeCount:am,bodyCount:pg,steps:hg,renderInfo:Th,isBuried:cr,isAsleep:Cl,supportGap:gg,blockersOf:Hy,overlapsOf:i=>nu(Ie.find(e=>e.id===i)).map(e=>e.id),getRack:()=>qt,rackCap:()=>$.rackCap,slotCount:()=>$.slotCount,returnToCase:(i,e,t)=>{let n=Ie.find(s=>s.id===i);return!n||n.state!=="rack"?!1:(qy(n,e,t),!0)},dragInfo:_g,coverOffsets:Bo,wakeAll:()=>So(),trySelect:im,beginDrag:(i,e,t,n)=>Xy(i,{x:e,y:t,z:n}),moveDragTarget:qu,endDrag:pm,setLockstep:i=>{let e=lt;return lt=!!i,hs=0,_f(lt),e},stepPhysics:ky,syncMeshes:()=>{bh(),iu()},updateHud:gn,perfReset:rm,perfSnapshot:SR,worldToScreen:wf,pickItem:bf,loadLevel:si,propsState:()=>ri.state(),useProp:nx,logicSnapshot:Ky,shakeupInfo:()=>({at:Jh,count:tu,pending:xo,salt:tm,seed:Math.imul($.seed>>>0,1597334677)+tm>>>0}),fogInfo:()=>Object.assign(T_(),{revealed:Ie.filter(i=>i.revealed).length}),fogActive:()=>Ka,getStash:()=>Ft,recall:tx,progress:ix,comboN:()=>In.n});window.__game=au;window.__bgm=()=>Di.state();window.__autoplay=i=>Su(au,i);Object.assign(window,{renderer:zy,scene:ZC,camera:JC});Ry({onRestart:()=>si($.level,{overrides:$.overrides&&!$.shared?$.overrides:null}),onNext:()=>si($.level+1),onAuto:()=>Su(au)});Ay({levels:()=>vn.map((i,e)=>({name:i.name,fail:Tf(e),won:!!Pi("won."+e,!1),mut:i.mut||[],giant:!!i.giant})),daily:()=>({day:Rh(),saved:Pi(Ph(Rh()),null)}),themes:ef,theme:()=>oo().id,settings:()=>({sfx:$h,music:Kf,vib:Qf}),streak:()=>({n:Ga(),giftAt:bt.GIFT_STREAK}),onLevel:i=>si(i),onDaily:mm,onTheme:async i=>{await tf(i),Sh(oo()),Gf(oo()),Mh($.daily?nf($.daily):null),ny(Ke)},onToggle:(i,e)=>{i==="sfx"?($h=e,el.setEnabled(e),Bs("sfx",e)):i==="music"?(Kf=e,Di.setEnabled(e),Bs("music",e)):(Qf=e,Bs("vib",e))}});function rx(){E_()&&or(Ke)}new ResizeObserver(rx).observe(ls);var Yh=performance.now();document.addEventListener("visibilitychange",()=>{Yh=performance.now(),Di.setPaused(document.hidden)});zy.setAnimationLoop(()=>{let i=Math.max(0,(performance.now()-Yh)/1e3);Yh=performance.now();let e=Yh;if(sm){let o=i*1e3;Wt.frames++,Wt.msSum+=o,o>Wt.msMax&&(Wt.msMax=o)}else sm=!0;Xh+=i,Zf++,Xh>=.5&&(gm=Zf/Xh,Xh=0,Zf=0),xo&&!lt&&!$.pendingEnd&&!Xu()&&!Ie.some(o=>o.state==="flying")&&Qy();let t=Math.min(i,Be.PHYS.maxFrameDt),n=performance.now(),s=0;if(lt)hs=0;else if(Zh>0)Zh--,hs=0;else if(Xu()||am()>0){for(hs+=t;hs>=Be.PHYS.step&&s<Be.PHYS.maxSteps;)ky(),hs-=Be.PHYS.step,s++;s===Be.PHYS.maxSteps&&(hs=0)}else hs=0;Wt.physMs+=performance.now()-n,Wt.physSteps+=s,s>0&&iu(),lt||QC(e),S_(e),bh(),d_(e),Jf+=i,Jf>=.1&&(Jf=0,gn());let r=performance.now();A_(),Wt.renderMs+=performance.now()-r});async function bR(){let i=Ih();i.dev&&document.body.classList.add("dev"),el.setEnabled($h),await Lv(i.theme),Sh(oo()),Gf(oo()),rx(),i.artgate?xR(i.artgate):i.share?dR(i.share):i.daily?mm():si(0),console.log("[G01] ready",JSON.stringify(au.state()))}bR();
