var Te={FLY_MS:300,FLY_ARC:.24,FLY_SCALE_FROM:1.28,LAND_BACK:1.9,PRESS_POP:1.1,PRESS_MS:150,RING_MS:180,RING_SIZE:.8,MAGNET_MS:170,MAGNET_PX:3,HIT_STOP_FRAMES:3,HIT_FLASH_MS:90,SHAKE_TRAUMA:.32,SHAKE_DECAY:1.7,SHAKE_MAX_DEG:.9,SCREEN_FLASH:.14,VIBRATE_MS:15,COMBO_WINDOW_MS:2500,LADDER_HZ:[523.25,587.33,659.25,783.99,880],CHORD_HZ:[523.25,659.25,783.99,1046.5],BASS_HZ:130.81,COMBO_MAX:5,COMBO_TRAUMA_GAIN:.18,COMBO_FLASH_GAIN:.4,COMBO_BURST_GAIN:.3,COMBO_VIB_GAIN_MS:6,COMBO_VIB_MEDIUM:2,COMBO_VIB_HEAVY:4,COMBO_HIT_STOP_EXTRA:1,NEAR_DONE_GROUPS:2,BURST_PER_CHIP:7,BURST_PX:64,BURST_MS:540,TOSS_SPEED:1.3,TOSS_MIN_PX:46,TOSS_COOLDOWN_MS:900,DENY_KICK:1.4,TOSS_VY:3,TOSS_VXZ:.7,TOSS_SPIN:6,SHAKE_G:18,FOUND_DELAY_MS:1100,FOUND_FLASH_MS:900,BURIED_FLASH_MS:2e3,MAX_FOUND_PER_TURN:1,IMPACT_MIN_VY:.9,IMPACT_GAP_MS:45,IMPACT_MAX:6},ll={outCubic:i=>1-(1-i)**3,outBack:(i,e=Te.LAND_BACK)=>1+(e+1)*(i-1)**3+e*(i-1)**2};function Lo(i,e){return 1+e*(Math.min(Math.max(1,Math.floor(Number(i)||1)),Te.COMBO_MAX)-1)}function km(i,e,t,n){let s=(i.x+e.x)/2,r=(i.y+e.y)/2-n,o=1-t;return{x:o*o*i.x+2*o*t*s+t*t*e.x,y:o*o*i.y+2*o*t*r+t*t*e.y}}function Vm(){let i=null,e=null,t=null,n=!0,s=0;function r(){if(i||!(window.AudioContext||window.webkitAudioContext))return i;try{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=.55,e.connect(i.destination),t=i.createBuffer(1,i.sampleRate,i.sampleRate);let d=t.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1}catch{i=null}return i}let o=!1,a=[];function l(){let d=r();if(d&&d.state==="suspended"&&d.resume().catch(()=>{}),d&&!o){o=!0;for(let v of a)try{v(d)}catch{}}}function c(d){let v=d.f0??440,m=d.f1??v,g=d.dur??.12,_=d.vol??.2,y=i.currentTime+(d.delay??0),x=i.createOscillator(),S=i.createGain();x.type=d.type||"sine",x.frequency.setValueAtTime(v,y),m!==v&&x.frequency.exponentialRampToValueAtTime(Math.max(20,m),y+g),S.gain.setValueAtTime(1e-4,y),S.gain.exponentialRampToValueAtTime(_,y+(d.attack??.004)),S.gain.exponentialRampToValueAtTime(1e-4,y+g),x.connect(S).connect(e),x.start(y),x.stop(y+g+.03)}function h(d){let v=d.dur??.1,m=d.vol??.2,g=d.lp??2e3,_=i.currentTime+(d.delay??0),y=i.createBufferSource();y.buffer=t,y.loop=!0,y.playbackRate.value=.8+Math.random()*.4;let x=i.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(g,_),d.lp1&&d.lp1!==g&&x.frequency.exponentialRampToValueAtTime(Math.max(30,d.lp1),_+v);let S=i.createGain();S.gain.setValueAtTime(1e-4,_),S.gain.exponentialRampToValueAtTime(m,_+(d.attack??.003)),S.gain.exponentialRampToValueAtTime(1e-4,_+v);let M=y.connect(x);if(d.hp){let T=i.createBiquadFilter();T.type="highpass",T.frequency.value=d.hp,M=M.connect(T)}M.connect(S).connect(e),y.start(_,Math.random()*.5),y.stop(_+v+.03)}let u={tap:()=>c({f0:880,f1:1320,dur:.07,type:"triangle",vol:.2}),fly:()=>h({dur:.16,vol:.08,lp:700,lp1:2600,hp:400}),snap:()=>{c({f0:1760,dur:.05,vol:.14}),h({dur:.02,vol:.07,lp:5e3,hp:2e3})},deny:()=>c({f0:150,f1:110,dur:.13,type:"sawtooth",vol:.1}),toss:()=>h({dur:.26,vol:.13,lp:500,lp1:3200,hp:200}),found:()=>[1318.5,1568,1975.5].forEach((d,v)=>c({f0:d,dur:.09,type:"triangle",vol:.12,delay:v*.06})),soft:()=>{h({dur:.09,vol:.22,lp:420,lp1:160}),c({f0:120,f1:55,dur:.09,vol:.18})},hard:()=>{c({f0:1500,f1:900,dur:.03,type:"square",vol:.09}),h({dur:.03,vol:.16,lp:6e3,hp:1500})},hollow:()=>{c({f0:520,f1:260,dur:.12,type:"triangle",vol:.2}),h({dur:.02,vol:.08,lp:4e3,hp:1e3})},win:()=>Te.CHORD_HZ.forEach((d,v)=>c({f0:d,dur:.5,type:"triangle",vol:.13,delay:v*.09})),lose:()=>{c({f0:330,f1:220,dur:.25,type:"triangle",vol:.15}),c({f0:247,f1:165,dur:.35,type:"triangle",vol:.15,delay:.18})}};function f(d){let v=Math.max(1,Math.floor(Number(d)||1)),m=Te.LADDER_HZ;if(v>m.length)return Te.CHORD_HZ.forEach(_=>c({f0:_,dur:.55,type:"triangle",vol:.11})),c({f0:Te.BASS_HZ,dur:.7,vol:.2}),h({dur:.3,vol:.04,lp:6e3,hp:2500}),0;let g=m[v-1];return c({f0:g,f1:g*1.02,dur:.16,type:"triangle",vol:.18}),c({f0:g*2,dur:.1,vol:.06}),v}function p(d,v){if(!(!n||!i||i.state==="closed"))try{i.state==="suspended"&&i.resume().catch(()=>{});let m=performance.now();if(m-s<25&&d!=="triple")return;if(s=m,d==="triple")return f(v);if(d==="impact")return u[v==="hollow"?"hollow":v==="hard"?"hard":"soft"]();u[d]&&u[d]()}catch{}}return{unlock:l,play:p,setEnabled:d=>n=!!d,enabled:()=>n,contextState:()=>i?i.state:"none",context:()=>i,onUnlock:d=>a.push(d)}}var Ue={PHYS:{gravity:-22,step:1/60,maxFrameDt:.1,maxSteps:3,solverIterations:10,friction:.45,restitution:.02},ITEM:{linearDamping:.15,angularDamping:.45,sleepSpeedLimit:.35,sleepTimeLimit:.4},RENDER:{maxPixelRatio:1.5,shadowMapSize:1024,antialias:!0},LIMITS:{maxItems:36},CASE:{w:2.6,d:1.9,h:.9,wall:.12},SLOT_COUNT:7,GROUP_SAME_TYPE:!0,BURIED_EDGE_MIN:2,TAP_MS:300,DRAG_PX:12,DRAG_LIFT:.45,DRAG_MAX_Y:1.9,DRAG_FORCE:80,FLY_MS:Te.FLY_MS,LID_MS:650,PRESETTLE_STEPS:240,PRESETTLE_WAKE_STEPS:60,FLOAT_GAP:.05},dt=[{id:"shirt",name:"\u886C\u886B",color:16573082,shape:"box",size:[.58,.26,.48],mat:"soft"},{id:"jeans",name:"\u725B\u4ED4\u88E4",color:10868991,shape:"box",size:[.54,.3,.54],mat:"soft"},{id:"book",name:"\u4E66",color:16758741,shape:"box",size:[.46,.34,.38],mat:"hard"},{id:"charger",name:"\u5145\u7535\u5668",color:16774892,shape:"box",size:[.42,.26,.24],mat:"hard"},{id:"bottle",name:"\u6C34\u676F",color:11069135,shape:"cyl",size:[.17,.5],mat:"hollow",alpha:.86},{id:"ball",name:"\u7403",color:16566676,shape:"sphere",size:[.25],mat:"hollow"},{id:"camera",name:"\u76F8\u673A",color:16299208,shape:"box",size:[.38,.24,.38],mat:"hard"},{id:"socks",name:"\u889C\u5B50",color:13680639,shape:"box",size:[.3,.18,.3],mat:"soft"},{id:"hat",name:"\u5E3D\u5B50",color:16379064,shape:"box",size:[.5,.2,.5],mat:"soft"},{id:"laptop",name:"\u7B14\u8BB0\u672C",color:16163773,shape:"box",size:[.5,.08,.36],mat:"hard"},{id:"kit",name:"\u6D17\u6F31\u5305",color:11920335,shape:"box",size:[.3,.2,.2],mat:"soft"},{id:"toy",name:"\u73A9\u5076",color:11131122,shape:"box",size:[.36,.3,.22],mat:"soft"}],Xs=[{name:"\u5468\u8FB9\u77ED\u9014",card:"\u5B66\u4F1A\u7FFB\u627E"},{name:"\u56FD\u5185\u957F\u7EBF",card:"\u9501\u6263\u4EF6\uFF1A\u62D6\u4E0D\u52A8\u3001\u538B\u7740\u70B9\u4E0D\u6389\uFF1B\u6682\u5B58\u67B6\u7F29\u5230 1 \u683C"},{name:"\u51FA\u5883\u521D\u4F53\u9A8C",card:"\u5806\u66F4\u6324\u4E86\uFF1A12 \u5217\u585E\u6EE1\u7BB1\u5E95\uFF0C\u5148\u6E05\u4E24\u7FFC\u518D\u7FFB\u5806\u5FC3"},{name:"\u73AF\u7403\u65C5\u884C",card:"\u59FF\u6001\u62C9\u6EE1\uFF1A\u6B6A\u659C\u4E71\u5806\uFF0C\u770B\u6E05\u518D\u7FFB"}],vs=5,cl={jitter:.04,yaw:.4,tilt:.08},ui={jitter:.05,yaw:.5,tilt:.1},hl={jitter:.06,yaw:.6,tilt:.12},vx={jitter:.08,yaw:.7,tilt:.14};var Au={smalltray:"\u7A84\u69FD",shakeup:"\u98A0\u7C38",fog:"\u96FE\u9501",racklock:"\u5C01\u67B6"},Ut=(i,e,t,n,s,r,o,a,l,c,h=[],u={})=>({name:i,types:e,perType:3,seed:t,...n,cell:s,dig:r,mound:o,fixed:a,rack:l,hint:c,mut:h,...u}),Sn=[Ut("\u65E5\u5E38\u51FA\u5DEE",3,101,{jitter:0,yaw:0,tilt:0},.6,!1,0,0,3,"\u70B9\u4E00\u4E0B\u7269\u54C1\u653E\u8FDB\u69FD\u4F4D\uFF0C\u51D1 3 \u4E2A\u540C\u6B3E\u5C31\u80FD\u6D88\u9664"),Ut("\u5468\u672B\u9732\u8425",5,1,cl,.5,!1,0,0,3,"\u770B\u51C6\u518D\u70B9\uFF1A5 \u6B3E\u6DF7\u653E\uFF0C7 \u4E2A\u69FD\u4F4D\u7ECF\u4E0D\u8D77\u4E71\u585E"),Ut("\u8FC7\u5E74\u56DE\u5BB6",8,15,cl,.6,!0,0,0,3,"\u62D6\u5F00\u538B\u7740\u7684\u884C\u674E\u653E\u5230\u6682\u5B58\u67B6\uFF0C\u518D\u6309\u987A\u5E8F\u6536\u8FDB\u6258\u76D8"),Ut("\u6D77\u8FB9\u5EA6\u5047",8,13,cl,.6,!0,1,0,3,"\u6E05\u6389\u4E24\u7FFC\u518D\u653B\u5806\u5FC3\uFF1A\u4E2D\u95F4\u90A3\u51E0\u4EF6\u57CB\u5F97\u6700\u6DF1"),Ut("\u5C71\u95F4\u5F92\u6B65",10,14,cl,.6,!0,1,0,3,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u6709 3 \u683C\uFF0C\u6EE1\u4E86\u5148\u6536\u518D\u7FFB"),Ut("\u53E4\u9547\u5C0F\u4F4F",12,13,ui,.66,!0,0,2,1,"\u8BA4\u51C6\u675F\u5E26\uFF1A\u7ED1\u4F4F\u7684\u884C\u674E\u62D6\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u518D\u70B9\u8D70"),Ut("\u9AD8\u539F\u671D\u5723",12,7,ui,.66,!0,1,2,1,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u5269 1 \u683C\uFF0C\u62BD\u4E4B\u524D\u5148\u60F3\u597D\u653E\u54EA"),Ut("\u6C99\u6F20\u63A2\u9669",12,9,ui,.62,!0,2,3,1,"\u7ED5\u5F00\u675F\u5E26\u4EF6\uFF1A\u56FA\u5B9A\u4EF6\u8D8A\u591A\uFF0C\u8D8A\u8981\u5148\u70B9\u8D70\u5B83\u4EEC"),Ut("\u8349\u539F\u81EA\u9A7E",12,24,ui,.62,!0,0,3,1,"\u770B\u6E05\u671D\u5411\uFF1A\u5806\u66F4\u4E71\u4E86\uFF0C\u88AB\u538B\u4F4F\u7684\u5148\u62D6\u5F00\u538B\u4EF6"),Ut("\u6C5F\u5357\u6C34\u4E61",12,16,ui,.6,!0,0,4,1,"\u6311\u597D\u7FFB\u7684\u7FFB\uFF1A\u57CB\u5F97\u6D45\u7684\u5148\u6316\u51FA\u6765\uFF0C\u7701\u69FD\u4F4D",["fog"],{giant:"toy",bossHint:"\u76EF\u7D27\u5927\u4EF6\uFF1A\u96FE\u91CC\u90A3\u4EF6\u592A\u6C89\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83"}),Ut("\u6E2F\u6FB3\u8D2D\u7269",12,4,ui,.6,!0,1,4,1,"\u7FFB\u5806\u5148\u6E05\u4E24\u7FFC\uFF1A\u4E2D\u95F4\u90A3\u51E0\u5217\u57CB\u5F97\u6700\u6DF1\uFF0C\u5148\u70B9\u8D70\u80FD\u70B9\u7684"),Ut("\u6D77\u5C9B\u6D6E\u6F5C",12,11,ui,.58,!0,1,5,1,"\u7559\u795E\u69FD\u4F4D\uFF1A\u7FFB\u627E\u66F4\u8D39\u6B65\uFF0C\u5F00\u65B0\u6B3E\u524D\u5148\u60F3\u597D\u9000\u8DEF"),Ut("\u96EA\u56FD\u6E29\u6CC9",12,17,ui,.56,!0,1,5,1,"\u6E05\u51FA\u7A7A\u4F4D\u518D\u7FFB\uFF1A\u56FA\u5B9A\u4EF6\u6321\u8DEF\u65F6\uFF0C\u5148\u6E05\u5B83\u4E0A\u9762"),Ut("\u80CC\u5305\u7A77\u6E38",12,21,ui,.58,!0,2,5,1,"\u70B9\u8D70\u675F\u5E26\u4EF6\uFF1A\u538B\u7740\u522B\u4EBA\u7684\u5B83\u62D6\u4E0D\u52A8\uFF0C\u53EA\u80FD\u70B9\u8D70"),Ut("\u6FB3\u6D32\u81EA\u9A7E",12,8,ui,.62,!0,2,6,1,"\u8BB0\u4F4F\u6BCF\u4EF6\u675F\u5E26\u7684\u4F4D\u7F6E\uFF0C\u7FFB\u627E\u65F6\u7ED5\u7740\u8D70"),Ut("\u6B27\u6D32\u591A\u56FD",12,4,hl,.6,!0,0,6,1,"\u9002\u5E94\u4E71\u5806\uFF1A\u59FF\u6001\u62C9\u6EE1\uFF0C\u659C\u9760\u7684\u5148\u62D6\u5F00\u518D\u70B9"),Ut("\u7F8E\u897F\u81EA\u9A7E",12,2,hl,.6,!0,1,6,1,"\u7FFB\u5F97\u52E4\u4E00\u70B9\uFF1A\u6B6A\u659C\u7684\u5806\u66F4\u96BE\u770B\u6E05\uFF0C\u591A\u7FFB\u5C11\u731C"),Ut("\u975E\u6D32\u8349\u539F",12,4,hl,.58,!0,0,6,1,"\u7A33\u4F4F\u69FD\u4F4D\uFF1A\u6700\u540E\u4E00\u7A0B\u4E71\u5230\u9876\uFF0C\u522B\u540C\u65F6\u5F00\u4E09\u6B3E"),Ut("\u5357\u7F8E\u9057\u8FF9",12,12,hl,.56,!0,1,6,1,"\u6570\u6E05\u5C42\u6B21\uFF1A\u5E73\u9876\u5806\u53EA\u6709\u4E09\u5C42\uFF0C\u7FFB\u5230\u5E95\u518D\u5F00\u65B0\u6B3E"),Ut("\u73AF\u7403\u65C5\u884C",12,24,vx,.6,!0,0,6,1,"\u653E\u5F00\u624B\u7FFB\uFF1A\u73AF\u7403\u65C5\u884C\u7684\u6700\u540E\u4E00\u7BB1\uFF0C\u7FFB\u5B8C\u5C31\u901A\u5173",["shakeup"],{giant:"camera",bossHint:"\u7A33\u4F4F\u5927\u4EF6\uFF1A\u98A0\u7BB1\u65F6\u5B83\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83"})];var _x=i=>new Promise(e=>setTimeout(e,i));async function Cu(i,e={}){let t=e.mode==="tap"?"tap":e.mode==="random"||e.mode==="novice"?"random":"dig",n=e.stepMs??160,s=Math.max(360,e.digMs??500),r=e.maxMs??9e4,o=e.maxDigsPerTarget??6,a=e.dragDist??.85,l=i.cfg.PHYS.step,c=Z=>Math.max(1,Math.round(Z/1e3/l)),h=c(n),u=c(80),f=c(180),p=c(s-260),d=c(r),v=0,m=0,g=0,_=0,y=0,x=0,S=!1,M=new Set,T=[],P=(e.seed??1)>>>0||1,L=()=>{P=P+1831565813|0;let Z=P;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296},C=async Z=>{await i.advance(Z,{fast:e.fast}),v+=Z},G=()=>{e.onTurn&&e.onTurn(i)},B=()=>i.rackCap()||0,D=(Z,pe,H)=>{if(!Z.length||!H.length)return Z[0]||null;let ue=i.slotCount(),fe=pe.slots.length<=ue-2,ae={},me={};for(let _e of H)_e.buried||(ae[_e.type]=(ae[_e.type]||0)+1);for(let _e of Z)me[_e.type]=(me[_e.type]||0)+1;let ce=null,xe=-1;for(let _e of Z){let ne=_e.type,Y=pe.slotCounts[ne]||0;if(Y>0||me[ne]>=2&&fe||Z.length>=B()&&fe&&ae[ne])return _e;let se=Y+(me[ne]||0)+(ae[ne]||0);se>xe&&(xe=se,ce=_e)}return Z.length>=B()&&fe?ce:null},z=async()=>{let Z=i.rack();if(!Z.length)return!1;let pe=i.state(),H=i.items().filter(ne=>ne.state==="inCase"),ue={},fe={};for(let ne of H)ne.buried||(ue[ne.type]=(ue[ne.type]||0)+1);for(let ne of Z)fe[ne.type]=(fe[ne.type]||0)+1;let ae=null,me=1/0;for(let ne of Z){let Y=(pe.slotCounts[ne.type]||0)+(fe[ne.type]||0)+(ue[ne.type]||0);Y<me&&(me=Y,ae=ne)}let ce=i.cfg.CASE,xe=null,_e=1/0;for(let ne=-1.5;ne<=1.5;ne++)for(let Y=-1.5;Y<=1.5;Y++){let se=ne*(ce.w/2-ae.half[0]-.04)/1.5,I=Y*(ce.d/2-ae.half[2]-.04)/1.5,te=0;for(let E of H)Math.abs(E.pos[0]-se)<E.half[0]+ae.half[0]&&Math.abs(E.pos[2]-I)<E.half[2]+ae.half[2]&&(te=Math.max(te,E.pos[1]+E.half[1]));te<_e&&(_e=te,xe={x:se,z:I})}return i.returnToCase(ae.id,xe.x,xe.z)?(x++,await C(p),G(),!0):!1},k=async(Z,pe=0)=>{for(let ue=0;ue<o;ue++){let fe=i.state();if(fe.phase!=="play"||fe.pendingEnd)return!1;let ae=i.item(Z);if(!ae||ae.state!=="inCase")return!1;if(!ae.buried)return!0;let me=i.blockersOf(Z);if(!me.length)return!0;let ce=null;for(let Y of me){let se=i.item(Y);if(se&&se.state==="inCase"&&!se.fixed&&!se.giant){ce=se;break}}if(!ce){if(pe>=1)return!1;let Y=i.item(me[0]);if(!Y||Y.state!=="inCase"||Y.buried&&!await k(Y.id,pe+1))return!1;let se=i.state();if(se.slots.length>=i.slotCount()-1&&!(se.slotCounts[Y.type]>0))return!1;if(g++,!i.trySelectById(Y.id))return _++,!1;await C(h),G();continue}let xe=ce.pos[0]-ae.pos[0],_e=ce.pos[2]-ae.pos[2],ne=Math.hypot(xe,_e);if(ne<.12){let Y=i.cfg.CASE.w/2-Math.abs(ae.pos[0]),se=i.cfg.CASE.d/2-Math.abs(ae.pos[2]);Y<se?xe=Math.sign(ae.pos[0])||1:_e=Math.sign(ae.pos[2])||1}else xe/=ne,_e/=ne;if(i.rack().length>=B()||!i.dragItem(ce.id))return!1;m++,await C(u),i.dragTarget(ce.pos[0]+xe*a,ce.pos[2]+_e*a),await C(f),i.drop(),await C(p),G()}let H=i.item(Z);return!!(H&&H.state==="inCase"&&!H.buried)},O=i.lockstep(!0),U=0;try{for(;v<d;){let Z=i.state();if(Z.phase!=="play"||Z.pendingEnd)break;Z.stats.triples!==U&&(U=Z.stats.triples,M.clear());let pe=i.items().filter(ne=>ne.state==="inCase"),H=t==="dig"?i.rack():[];if(!pe.length&&!H.length)break;if(H.length){let ne=D(H,Z,pe);if(ne){g++,y++,i.trySelectById(ne.id)||_++,await C(h),G();continue}}if(!pe.length){S=!0;break}if(t==="random"){let ne=i.accessibleItems();if(!ne.length){S=!0;break}g++,i.trySelectById(ne[Math.floor(L()*ne.length)])||_++,await C(h),G();continue}let ue=[...new Set(pe.map(ne=>ne.type))].sort((ne,Y)=>ne-Y).map(ne=>{let Y=pe.filter(I=>I.type===ne),se=Y.filter(I=>!I.buried);return{t:ne,inSlot:Z.slotCounts[ne]||0,acc:se,buried:Y.filter(I=>I.buried)}}).filter(ne=>ne.acc.length||ne.buried.some(Y=>!M.has(Y.id)));if(!ue.length){S=!0;break}let fe=ue.some(ne=>ne.inSlot>0),ae=Z.slots.length>=i.slotCount()-1&&fe?ue.filter(ne=>ne.inSlot>0):ue,me=ne=>ne.inSlot*1e3+Math.min(ne.acc.length,3-ne.inSlot)*100+(ne.acc.length+ne.buried.length),ce=null;for(let ne of ae)(!ce||me(ne)>me(ce))&&(ce=ne);if(ce.acc.length){e.trace&&T.push({slot:Z.slots.length,type:ce.t,inSlot:ce.inSlot,acc:ce.acc.length,buried:ce.buried.length}),g++,i.trySelectById(ce.acc.map(ne=>ne.id).sort((ne,Y)=>ne-Y)[0])||_++,await C(h),G();continue}if(t==="tap"){let ne=ae.filter(se=>se.acc.length);if(!ne.length){S=!0;break}let Y=null;for(let se of ne)(!Y||me(se)>me(Y))&&(Y=se);g++,i.trySelectById(Y.acc.map(se=>se.id).sort((se,I)=>se-I)[0])||_++,await C(h),G();continue}if(H.length>=B()){if(!await z()){S=!0;break}continue}let xe=ce.buried.filter(ne=>!M.has(ne.id));if(!xe.length){S=!0;break}let _e=xe.reduce((ne,Y)=>Y.pos[1]>ne.pos[1]?Y:ne);g++,i.trySelectById(_e.id)||_++,await C(h),G(),await k(_e.id)?M.clear():M.add(_e.id)}}finally{i.drop(),i.lockstep(O)}for(let Z=0;Z<50;Z++){let pe=i.state();if(pe.phase==="win"||pe.phase==="lose")break;await _x(100)}let q=i.state(),K=Z=>Z.phase==="win"||Z.phase==="lose"?Z.phase:Z.endResult||"stuck";return{level:q.level,seed:q.seed,mode:t,result:K(q),timeSec:+(v*l).toFixed(1),simSteps:v,picks:g,digs:m,rejected:_,rackPicks:y,returns:x,triples:q.stats.triples,buriedRejects:q.stats.buried,slotsLeft:q.slots.length,remaining:q.remaining,stuck:S,...e.trace?{trace:T}:{}}}function _r(i){let e=i>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function ti(i,e){for(let t=i.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}return i}var Gn=i=>Array.from({length:i},(e,t)=>t),Kt=(i,e,t)=>Math.max(e,Math.min(t,i));var ys=class i{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new w);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new w);let n=this.elements,s=e.x,r=e.y,o=e.z;return t.x=n[0]*s+n[1]*r+n[2]*o,t.y=n[3]*s+n[4]*r+n[5]*o,t.z=n[6]*s+n[7]*r+n[8]*o,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new i);let n=this.elements,s=e.elements,r=t.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],u=n[5],f=n[6],p=n[7],d=n[8],v=s[0],m=s[1],g=s[2],_=s[3],y=s[4],x=s[5],S=s[6],M=s[7],T=s[8];return r[0]=o*v+a*_+l*S,r[1]=o*m+a*y+l*M,r[2]=o*g+a*x+l*T,r[3]=c*v+h*_+u*S,r[4]=c*m+h*y+u*M,r[5]=c*g+h*x+u*T,r[6]=f*v+p*_+d*S,r[7]=f*m+p*y+d*M,r[8]=f*g+p*x+d*T,t}scale(e,t){t===void 0&&(t=new i);let n=this.elements,s=t.elements;for(let r=0;r!==3;r++)s[3*r+0]=e.x*n[3*r+0],s[3*r+1]=e.y*n[3*r+1],s[3*r+2]=e.z*n[3*r+2];return t}solve(e,t){t===void 0&&(t=new w);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=e.x,r[7]=e.y,r[11]=e.z;let l=3,c=l,h,u=4,f;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){h=u;do f=u-h,r[f+s*o]+=r[f+s*a];while(--h);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){let p=r[o+s*a]/r[o+s*o];h=u;do f=u-h,r[f+s*a]=f<=o?0:r[f+s*a]-r[f+s*o]*p;while(--h)}}while(--l);if(t.z=r[2*s+3]/r[2*s+2],t.y=(r[1*s+3]-r[1*s+2]*t.z)/r[1*s+1],t.x=(r[0*s+3]-r[0*s+2]*t.z-r[0*s+1]*t.y)/r[0*s+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new i);let t=3,n=6,s=yx,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,l=a,c,h=n,u;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=h;do u=h-c,s[u+n*r]+=s[u+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){let f=s[r+n*o]/s[r+n*r];c=h;do u=h-c,s[u+n*o]=u<=r?0:s[u+n*o]-s[u+n*r]*f;while(--c)}}while(--a);r=2;do{o=r-1;do{let f=s[r+n*o]/s[r+n*r];c=n;do u=n-c,s[u+n*o]=s[u+n*o]-s[u+n*r]*f;while(--c)}while(o--)}while(--r);r=2;do{let f=1/s[r+n*r];c=n;do u=n-c,s[u+n*r]=s[u+n*r]*f;while(--c)}while(r--);r=2;do{o=2;do{if(u=s[t+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(r,o,u)}while(o--)}while(r--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,s=e.z,r=e.w,o=t+t,a=n+n,l=s+s,c=t*o,h=t*a,u=t*l,f=n*a,p=n*l,d=s*l,v=r*o,m=r*a,g=r*l,_=this.elements;return _[0]=1-(f+d),_[1]=h-g,_[2]=u+m,_[3]=h+g,_[4]=1-(c+d),_[5]=p-v,_[6]=u-m,_[7]=p+v,_[8]=1-(c+f),this}transpose(e){e===void 0&&(e=new i);let t=this.elements,n=e.elements,s;return n[0]=t[0],n[4]=t[4],n[8]=t[8],s=t[1],n[1]=t[3],n[3]=s,s=t[2],n[2]=t[6],n[6]=s,s=t[5],n[5]=t[7],n[7]=s,e}},yx=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w=class i{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new i);let n=e.x,s=e.y,r=e.z,o=this.x,a=this.y,l=this.z;return t.x=a*r-l*s,t.y=l*n-o*r,t.z=o*s-a*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new i(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new i(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new ys([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,s=Math.sqrt(e*e+t*t+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=Math.sqrt(t*t+n*n+s*s);return r>0?(r=1/r,e.x=t*r,e.y=n*r,e.z=s*r):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z;return Math.sqrt((r-t)*(r-t)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z;return(r-t)*(r-t)+(o-n)*(o-n)+(a-s)*(a-s)}scale(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z;return t.x=e*n,t.y=e*s,t.z=e*r,t}vmul(e,t){return t===void 0&&(t=new i),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new i),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let s=xx,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=Sx;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,e)):(o.set(0,1,0),s.cross(o,e)),s.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let s=this.x,r=this.y,o=this.z;n.x=s+(e.x-s)*t,n.y=r+(e.y-r)*t,n.z=o+(e.z-o)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(Gm),Gm.almostEquals(e,t)}clone(){return new i(this.x,this.y,this.z)}};w.ZERO=new w(0,0,0);w.UNIT_X=new w(1,0,0);w.UNIT_Y=new w(0,1,0);w.UNIT_Z=new w(0,0,1);var xx=new w,Sx=new w,Gm=new w,gn=class i{constructor(e){e===void 0&&(e={}),this.lowerBound=new w,this.upperBound=new w,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(e[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<e.length;l++){let c=e[l];a&&(a.vmult(c,Hm),c=Hm),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return t&&(t.vadd(r,r),t.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new i().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound,o=s.x<=n.x&&n.x<=r.x||t.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||t.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||t.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound;return t.x<=s.x&&n.x>=r.x&&t.y<=s.y&&n.y>=r.y&&t.z<=s.z&&n.z>=r.z}getCorners(e,t,n,s,r,o,a,l){let c=this.lowerBound,h=this.upperBound;e.copy(c),t.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),s.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(e,t){let n=Wm,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToLocal(p,p)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=Wm,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToWorld(p,p)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,s=1/t.x,r=1/t.y,o=1/t.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,f=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,f)),d=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,f));return!(d<0||p>d)}},Hm=new w,Wm=[new w,new w,new w,new w,new w,new w,new w,new w],gl=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:s}=t;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(e,t,n){let{index:s}=e,{index:r}=t;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},vl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let s=n[e].indexOf(t);return s!==-1&&n[e].splice(s,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,e)}return this}},mn=class i{constructor(e,t,n,s){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=e,this.y=t,this.z=n,this.w=s}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new w),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=Mx,s=bx;e.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=e.x,l=e.y,c=e.z,h=e.w;return t.x=n*h+o*a+s*c-r*l,t.y=s*h+o*l+r*a-n*c,t.z=r*h+o*c+n*l-s*a,t.w=o*h-n*a-s*l-r*c,t}inverse(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(e);let o=1/(t*t+n*n+s*s+r*r);return e.x*=o,e.y*=o,e.z*=o,e.w*=o,e}conjugate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new w);let n=e.x,s=e.y,r=e.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*s,u=c*s+l*n-o*r,f=c*r+o*s-a*n,p=-o*n-a*s-l*r;return t.x=h*c+p*-o+u*-l-f*-a,t.y=u*c+p*-a+f*-o-h*-l,t.z=f*c+p*-l+h*-a-u*-o,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,s,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(t){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){let u=o*o,f=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*f-2*p),s=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*u-2*p)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=s,e.x=r}setFromEuler(e,t,n,s){s===void 0&&(s="XYZ");let r=Math.cos(e/2),o=Math.cos(t/2),a=Math.cos(n/2),l=Math.sin(e/2),c=Math.sin(t/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):s==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,l=e.x,c=e.y,h=e.z,u=e.w,f,p,d,v,m;return p=s*l+r*c+o*h+a*u,p<0&&(p=-p,l=-l,c=-c,h=-h,u=-u),1-p>1e-6?(f=Math.acos(p),d=Math.sin(f),v=Math.sin((1-t)*f)/d,m=Math.sin(t*f)/d):(v=1-t,m=t),n.x=v*s+m*l,n.y=v*r+m*c,n.z=v*o+m*h,n.w=v*a+m*u,n}integrate(e,t,n,s){s===void 0&&(s=new i);let r=e.x*n.x,o=e.y*n.y,a=e.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,f=t*.5;return s.x+=f*(r*u+o*h-a*c),s.y+=f*(o*u+a*l-r*h),s.z+=f*(a*u+r*c-o*l),s.w+=f*(-r*l-o*c-a*h),s}},Mx=new w,bx=new w,wx={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ae=class i{constructor(e){e===void 0&&(e={}),this.id=i.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ae.idCounter=0;Ae.types=wx;var ut=class i{constructor(e){e===void 0&&(e={}),this.position=new w,this.quaternion=new mn,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return i.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return i.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),n.vsub(e,s),t.conjugate(qm),qm.vmult(s,s),s}static pointToWorldFrame(e,t,n,s){return s===void 0&&(s=new w),t.vmult(n,s),s.vadd(e,s),s}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new w),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),t.w*=-1,t.vmult(n,s),t.w*=-1,s}},qm=new mn,_l=class i extends Ae{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=e;super({type:Ae.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let s=new w;for(let r=0;r!==e.length;r++){let o=e[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;t[o[l]].vsub(t[o[c]],s),s.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(s)||n[u].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let s=0;s<this.faces[e].length;s++)if(!this.vertices[this.faces[e][s]])throw new Error(`Vertex ${this.faces[e][s]} not found!`);let t=this.faceNormals[e]||new w;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[e].length;s++)console.warn(`.vertices[${this.faces[e][s]}] = Vec3(${this.vertices[this.faces[e][s]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,t)}static computeNormal(e,t,n,s){let r=new w,o=new w;t.vsub(e,o),n.vsub(t,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(e,t,n,s,r,o,a,l,c){let h=new w,u=-1,f=-Number.MAX_VALUE;for(let d=0;d<n.faces.length;d++){h.copy(n.faceNormals[d]),r.vmult(h,h);let v=h.dot(o);v>f&&(f=v,u=d)}let p=[];for(let d=0;d<n.faces[u].length;d++){let v=n.vertices[n.faces[u][d]],m=new w;m.copy(v),r.vmult(m,m),s.vadd(m,m),p.push(m)}u>=0&&this.clipFaceAgainstHull(o,e,t,p,a,l,c)}findSeparatingAxis(e,t,n,s,r,o,a,l){let c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let _=m.testSepAxis(c,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,o.copy(c))}else{let g=a?a.length:m.faces.length;for(let _=0;_<g;_++){let y=a?a[_]:_;c.copy(m.faceNormals[y]),n.vmult(c,c);let x=m.testSepAxis(c,e,t,n,s,r);if(x===!1)return!1;x<v&&(v=x,o.copy(c))}}if(e.uniqueAxes)for(let g=0;g!==e.uniqueAxes.length;g++){r.vmult(e.uniqueAxes[g],h);let _=m.testSepAxis(h,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,o.copy(h))}else{let g=l?l.length:e.faces.length;for(let _=0;_<g;_++){let y=l?l[_]:_;h.copy(e.faceNormals[y]),r.vmult(h,h);let x=m.testSepAxis(h,e,t,n,s,r);if(x===!1)return!1;x<v&&(v=x,o.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],f);for(let _=0;_!==e.uniqueEdges.length;_++)if(r.vmult(e.uniqueEdges[_],p),f.cross(p,d),!d.almostZero()){d.normalize();let y=m.testSepAxis(d,e,t,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(d))}}return s.vsub(t,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(e,t,n,s,r,o){let a=this;i.project(a,e,n,s,Ru),i.project(t,e,r,o,Pu);let l=Ru[0],c=Ru[1],h=Pu[0],u=Pu[1];if(l<u||h<c)return!1;let f=l-u,p=h-c;return f<p?f:p}calculateLocalInertia(e,t){let n=new w,s=new w;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;t.x=1/12*e*(2*o*2*o+2*a*2*a),t.y=1/12*e*(2*r*2*r+2*a*2*a),t.z=1/12*e*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],s=this.vertices[t[0]];return-n.dot(s)}clipFaceAgainstHull(e,t,n,s,r,o,a){let l=new w,c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=new w,m=this,g=[],_=s,y=g,x=-1,S=Number.MAX_VALUE;for(let C=0;C<m.faces.length;C++){l.copy(m.faceNormals[C]),n.vmult(l,l);let G=l.dot(e);G<S&&(S=G,x=C)}if(x<0)return;let M=m.faces[x];M.connectedFaces=[];for(let C=0;C<m.faces.length;C++)for(let G=0;G<m.faces[C].length;G++)M.indexOf(m.faces[C][G])!==-1&&C!==x&&M.connectedFaces.indexOf(C)===-1&&M.connectedFaces.push(C);let T=M.length;for(let C=0;C<T;C++){let G=m.vertices[M[C]],B=m.vertices[M[(C+1)%T]];G.vsub(B,c),h.copy(c),n.vmult(h,h),t.vadd(h,h),u.copy(this.faceNormals[x]),n.vmult(u,u),t.vadd(u,u),h.cross(u,f),f.negate(f),p.copy(G),n.vmult(p,p),t.vadd(p,p);let D=M.connectedFaces[C];d.copy(this.faceNormals[D]);let z=this.getPlaneConstantOfFace(D);v.copy(d),n.vmult(v,v);let k=z-v.dot(t);for(this.clipFaceAgainstPlane(_,y,v,k);_.length;)_.shift();for(;y.length;)_.push(y.shift())}d.copy(this.faceNormals[x]);let P=this.getPlaneConstantOfFace(x);v.copy(d),n.vmult(v,v);let L=P-v.dot(t);for(let C=0;C<_.length;C++){let G=v.dot(_[C])+L;if(G<=r&&(console.log(`clamped: depth=${G} to minDist=${r}`),G=r),G<=o){let B=_[C];if(G<=1e-6){let D={point:B,normal:v,depth:G};a.push(D)}}}}clipFaceAgainstPlane(e,t,n,s){let r,o,a=e.length;if(a<2)return t;let l=e[e.length-1],c=e[0];r=n.dot(l)+s;for(let h=0;h<a;h++){if(c=e[h],o=n.dot(c)+s,r<0)if(o<0){let u=new w;u.copy(c),t.push(u)}else{let u=new w;l.lerp(c,r/(r-o),u),t.push(u)}else if(o<0){let u=new w;l.lerp(c,r/(r-o),u),t.push(u),t.push(c)}l=c,r=o}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new w);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)t.vmult(n[r],s[r]),e.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<e.x?e.x=r.x:r.x>t.x&&(t.x=r.x),r.y<e.y?e.y=r.y:r.y>t.y&&(t.y=r.y),r.z<e.z?e.z=r.z:r.z>t.z&&(t.z=r.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new w);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==t;r++)e.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let s=t[n].lengthSquared();s>e&&(e=s)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,s){let r=this.vertices,o,a,l,c,h,u,f=new w;for(let p=0;p<r.length;p++){f.copy(r[p]),t.vmult(f,f),e.vadd(f,f);let d=f;(o===void 0||d.x<o)&&(o=d.x),(c===void 0||d.x>c)&&(c=d.x),(a===void 0||d.y<a)&&(a=d.y),(h===void 0||d.y>h)&&(h=d.y),(l===void 0||d.z<l)&&(l=d.z),(u===void 0||d.z>u)&&(u=d.z)}n.set(o,a,l),s.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new w);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,s=this.vertices;if(t){for(let r=0;r<n;r++){let o=s[r];t.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];t.vmult(o,o)}}if(e)for(let r=0;r<n;r++){let o=s[r];o.vadd(e,o)}}pointIsInside(e){let t=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new w;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=s[a],c=t[n[a][0]],h=new w;e.vsub(c,h);let u=l.dot(h),f=new w;o.vsub(c,f);let p=l.dot(f);if(u<0&&p>0||u>0&&p<0)return!1}return r?1:-1}static project(e,t,n,s,r){let o=e.vertices.length,a=Tx,l=0,c=0,h=Ax,u=e.vertices;h.setZero(),ut.vectorToLocalFrame(n,s,t,a),ut.pointToLocalFrame(n,s,h,h);let f=h.dot(a);c=l=u[0].dot(a);for(let p=1;p<o;p++){let d=u[p].dot(a);d>l&&(l=d),d<c&&(c=d)}if(c-=f,l-=f,c>l){let p=c;c=l,l=p}r[0]=l,r[1]=c}},Ru=[],Pu=[],Ex=new w,Tx=new w,Ax=new w,Mr=class i extends Ae{constructor(e){super({type:Ae.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,s=w,r=[new s(-e,-t,-n),new s(e,-t,-n),new s(e,t,-n),new s(-e,t,-n),new s(-e,-t,n),new s(e,-t,n),new s(e,t,n),new s(-e,t,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new _l({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new w),i.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let s=e;n.x=1/12*t*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*t*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*t*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(e,t){let n=e,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),t!==void 0)for(let r=0;r!==n.length;r++)t.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)_s.set(r[o][0],r[o][1],r[o][2]),t.vmult(_s,_s),e.vadd(_s,_s),n(_s.x,_s.y,_s.z)}calculateWorldAABB(e,t,n,s){let r=this.halfExtents;di[0].set(r.x,r.y,r.z),di[1].set(-r.x,r.y,r.z),di[2].set(-r.x,-r.y,r.z),di[3].set(-r.x,-r.y,-r.z),di[4].set(r.x,-r.y,-r.z),di[5].set(r.x,r.y,-r.z),di[6].set(-r.x,r.y,-r.z),di[7].set(r.x,-r.y,r.z);let o=di[0];t.vmult(o,o),e.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=di[a];t.vmult(l,l),e.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>s.x&&(s.x=c),h>s.y&&(s.y=h),u>s.z&&(s.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},_s=new w,di=[new w,new w,new w,new w,new w,new w,new w,new w],Gu={DYNAMIC:1,STATIC:2,KINEMATIC:4},Hu={AWAKE:0,SLEEPY:1,SLEEPING:2},Xe=class i extends vl{constructor(e){e===void 0&&(e={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new w,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new w,this.previousPosition=new w,this.interpolatedPosition=new w,this.initPosition=new w,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new w,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new w,this.force=new w;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?i.STATIC:i.DYNAMIC,typeof e.type==typeof i.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new w,this.quaternion=new mn,this.initQuaternion=new mn,this.previousQuaternion=new mn,this.interpolatedQuaternion=new mn,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new w,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new w,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new w,this.invInertia=new w,this.invInertiaWorld=new ys,this.invMassSolve=0,this.invInertiaSolve=new w,this.invInertiaWorldSolve=new ys,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new w(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new w(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new gn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new w,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,e===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;t===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(i.sleepyEvent)):t===i.SLEEPY&&n>s?this.wakeUp():t===i.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new w),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new w),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}addShape(e,t,n){let s=new w,r=new mn;return t&&s.copy(t),n&&r.copy(n),this.shapes.push(e),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,s=0;for(let r=0;r!==n;r++){let o=e[r];o.updateBoundingSphereRadius();let a=t[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,s=e.length,r=Cx,o=Rx,a=this.quaternion,l=this.aabb,c=Px;for(let h=0;h!==s;h++){let u=e[h];a.vmult(t[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=Ix,s=Lx;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(t,n),n.mmult(s,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=Dx;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=Fx,s=Bx;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyForce(n,s)}applyTorque(e){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=t,s=Ox;s.copy(e),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=Ux;n.cross(e,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=zx,s=kx;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyImpulse(n,s)}updateMassProperties(){let e=Vx;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Mr.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new w;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,f=this.linearFactor,p=h*e;s.x+=a.x*p*f.x,s.y+=a.y*p*f.y,s.z+=a.z*p*f.z;let d=u.elements,v=this.angularFactor,m=l.x*v.x,g=l.y*v.y,_=l.z*v.z;r.x+=e*(d[0]*m+d[1]*g+d[2]*_),r.y+=e*(d[3]*m+d[4]*g+d[5]*_),r.z+=e*(d[6]*m+d[7]*g+d[8]*_),o.x+=s.x*e,o.y+=s.y*e,o.z+=s.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Xe.idCounter=0;Xe.COLLIDE_EVENT_NAME="collide";Xe.DYNAMIC=Gu.DYNAMIC;Xe.STATIC=Gu.STATIC;Xe.KINEMATIC=Gu.KINEMATIC;Xe.AWAKE=Hu.AWAKE;Xe.SLEEPY=Hu.SLEEPY;Xe.SLEEPING=Hu.SLEEPING;Xe.wakeupEvent={type:"wakeup"};Xe.sleepyEvent={type:"sleepy"};Xe.sleepEvent={type:"sleep"};var Cx=new w,Rx=new mn,Px=new gn,Ix=new ys,Lx=new ys,Nx=new ys,Dx=new w,Fx=new w,Bx=new w,Ox=new w,Ux=new w,zx=new w,kx=new w,Vx=new w,yl=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&Xe.STATIC)!==0||e.sleepState===Xe.SLEEPING)&&((t.type&Xe.STATIC)!==0||t.sleepState===Xe.SLEEPING))}intersectionTest(e,t,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,s):this.doBoundingSphereBroadphase(e,t,n,s)}doBoundingSphereBroadphase(e,t,n,s){let r=Gx;t.position.vsub(e.position,r);let o=(e.boundingRadius+t.boundingRadius)**2;r.lengthSquared()<o&&(n.push(e),s.push(t))}doBoundingBoxBroadphase(e,t,n,s){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),s.push(t))}makePairsUnique(e,t){let n=Hx,s=Wx,r=qx,o=e.length;for(let a=0;a!==o;a++)s[a]=e[a],r[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==o;a++){let l=s[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];e.push(s[c]),t.push(r[c]),delete n[l]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new w;e.position.vsub(t.position,n);let s=e.shapes[0],r=t.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},Gx=new w;new w;new mn;new w;var Hx={keys:[]},Wx=[],qx=[];new w;var UR=new w;new w;var Fu=class extends yl{constructor(){super()}collisionPairs(e,t,n){let s=e.bodies,r=s.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let s=0;s<e.bodies.length;s++){let r=e.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}},ji=class{constructor(){this.rayFromWorld=new w,this.rayToWorld=new w,this.hitNormalWorld=new w,this.hitPointWorld=new w,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,s,r,o,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},i0,s0,r0,o0,a0,l0,c0,Wu={CLOSEST:1,ANY:2,ALL:4};i0=Ae.types.SPHERE;s0=Ae.types.PLANE;r0=Ae.types.BOX;o0=Ae.types.CYLINDER;a0=Ae.types.CONVEXPOLYHEDRON;l0=Ae.types.HEIGHTFIELD;c0=Ae.types.TRIMESH;var sn=class i{get[i0](){return this._intersectSphere}get[s0](){return this._intersectPlane}get[r0](){return this._intersectBox}get[o0](){return this._intersectConvex}get[a0](){return this._intersectConvex}get[l0](){return this._intersectHeightfield}get[c0](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new w),t===void 0&&(t=new w),this.from=e.clone(),this.to=t.clone(),this.direction=new w,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new ji,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||i.ANY,this.result=t.result||new ji,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Xm),Iu.length=0,e.broadphase.aabbQuery(e,Xm,Iu),this.intersectBodies(Iu),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=Xx,r=jx;for(let o=0,a=e.shapes.length;o<a;o++){let l=e.shapes[o];if(!(n&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[o],r),e.quaternion.vmult(e.shapeOffsets[o],s),s.vadd(e.position,s),this.intersectShape(l,r,s,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,s=e.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,s){let r=this.from;if(c1(r,this.direction,n)>e.boundingSphereRadius)return;let a=this[e.type];a&&a.call(this,e,t,n,s,e)}_intersectBox(e,t,n,s,r){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,s,r)}_intersectPlane(e,t,n,s,r){let o=this.from,a=this.to,l=this.direction,c=new w(0,0,1);t.vmult(c,c);let h=new w;o.vsub(n,h);let u=h.dot(c);a.vsub(n,h);let f=h.dot(c);if(u*f>0||o.distanceTo(a)<u)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let d=new w,v=new w,m=new w;o.vsub(n,d);let g=-c.dot(d)/p;l.scale(g,v),o.vadd(v,m),this.reportIntersection(c,m,r,s,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,s=this.to,r=this.from;t.x=Math.min(s.x,r.x),t.y=Math.min(s.y,r.y),t.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(e,t,n,s,r){e.data,e.elementSize;let o=Yx;o.from.copy(this.from),o.to.copy(this.to),ut.pointToLocalFrame(n,t,o.from,o.from),ut.pointToLocalFrame(n,t,o.to,o.to),o.updateDirection();let a=$x,l,c,h,u;l=c=0,h=u=e.data.length-1;let f=new gn;o.getAABB(f),e.getIndexOfPosition(f.lowerBound.x,f.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),e.getIndexOfPosition(f.upperBound.x,f.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let p=l;p<h;p++)for(let d=c;d<u;d++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(p,d,f),!!f.overlapsRay(o)){if(e.getConvexTrianglePillar(p,d,!1),ut.pointToWorldFrame(n,t,e.pillarOffset,ul),this._intersectConvex(e.pillarConvex,t,ul,s,r,jm),this.result.shouldStop)return;e.getConvexTrianglePillar(p,d,!0),ut.pointToWorldFrame(n,t,e.pillarOffset,ul),this._intersectConvex(e.pillarConvex,t,ul,s,r,jm)}}}_intersectSphere(e,t,n,s,r){let o=this.from,a=this.to,l=e.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,f=h**2-4*c*u,p=Zx,d=Jx;if(!(f<0))if(f===0)o.lerp(a,f,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1);else{let v=(-h-Math.sqrt(f))/(2*c),m=(-h+Math.sqrt(f))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1))}}_intersectConvex(e,t,n,s,r,o){let a=Kx,l=Ym,c=o&&o.faceList||null,h=e.faces,u=e.vertices,f=e.faceNormals,p=this.direction,d=this.from,v=this.to,m=d.distanceTo(v),g=c?c.length:h.length,_=this.result;for(let y=0;!_.shouldStop&&y<g;y++){let x=c?c[y]:y,S=h[x],M=f[x],T=t,P=n;l.copy(u[S[0]]),T.vmult(l,l),l.vadd(P,l),l.vsub(d,l),T.vmult(M,a);let L=p.dot(a);if(Math.abs(L)<this.precision)continue;let C=a.dot(l)/L;if(!(C<0)){p.scale(C,Mn),Mn.vadd(d,Mn),ni.copy(u[S[0]]),T.vmult(ni,ni),P.vadd(ni,ni);for(let G=1;!_.shouldStop&&G<S.length-1;G++){pi.copy(u[S[G]]),fi.copy(u[S[G+1]]),T.vmult(pi,pi),T.vmult(fi,fi),P.vadd(pi,pi),P.vadd(fi,fi);let B=Mn.distanceTo(d);!(i.pointInTriangle(Mn,ni,pi,fi)||i.pointInTriangle(Mn,pi,ni,fi))||B>m||this.reportIntersection(a,Mn,r,s,x)}}}}_intersectTrimesh(e,t,n,s,r,o){let a=t1,l=a1,c=l1,h=Ym,u=n1,f=i1,p=s1,d=o1,v=r1,m=e.indices;e.vertices;let g=this.from,_=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(t),ut.vectorToLocalFrame(n,t,y,u),ut.pointToLocalFrame(n,t,g,f),ut.pointToLocalFrame(n,t,_,p),p.x*=e.scale.x,p.y*=e.scale.y,p.z*=e.scale.z,f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,p.vsub(f,u),u.normalize();let x=f.distanceSquared(p);e.tree.rayQuery(this,c,l);for(let S=0,M=l.length;!this.result.shouldStop&&S!==M;S++){let T=l[S];e.getNormal(T,a),e.getVertex(m[T*3],ni),ni.vsub(f,h);let P=u.dot(a),L=a.dot(h)/P;if(L<0)continue;u.scale(L,Mn),Mn.vadd(f,Mn),e.getVertex(m[T*3+1],pi),e.getVertex(m[T*3+2],fi);let C=Mn.distanceSquared(f);!(i.pointInTriangle(Mn,pi,ni,fi)||i.pointInTriangle(Mn,ni,pi,fi))||C>x||(ut.vectorToWorldFrame(t,a,v),ut.pointToWorldFrame(n,t,Mn,d),this.reportIntersection(v,d,r,s,T))}l.length=0}reportIntersection(e,t,n,s,r){let o=this.from,a=this.to,l=o.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(o,a,e,t,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,n,s){s.vsub(t,Ys),n.vsub(t,No),e.vsub(t,Lu);let r=Ys.dot(Ys),o=Ys.dot(No),a=Ys.dot(Lu),l=No.dot(No),c=No.dot(Lu),h,u;return(h=l*a-o*c)>=0&&(u=r*c-o*a)>=0&&h+u<r*l-o*o}};sn.CLOSEST=Wu.CLOSEST;sn.ANY=Wu.ANY;sn.ALL=Wu.ALL;var Xm=new gn,Iu=[],No=new w,Lu=new w,Xx=new w,jx=new mn,Mn=new w,ni=new w,pi=new w,fi=new w;new w;new ji;var jm={faceList:[0]},ul=new w,Yx=new sn,$x=[],Zx=new w,Jx=new w,Kx=new w,Qx=new w,e1=new w,Ym=new w,t1=new w,n1=new w,i1=new w,s1=new w,r1=new w,o1=new w;new gn;var a1=[],l1=new ut,Ys=new w,dl=new w;function c1(i,e,t){t.vsub(i,Ys);let n=Ys.dot(e);return e.scale(n,dl),dl.vadd(i,dl),t.distanceTo(dl)}var xl=class i extends yl{static checkBounds(e,t,n){let s,r;n===0?(s=e.position.x,r=t.position.x):n===1?(s=e.position.y,r=t.position.y):n===2&&(s=e.position.z,r=t.position.z);let o=e.boundingRadius,a=t.boundingRadius,l=s+o;return r-a<l}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)e[r+1]=e[r];e[r+1]=s}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let s=t.indexOf(n.body);s!==-1&&t.splice(s,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let s=this.axisList,r=s.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=s[a];for(l=a+1;l<r;l++){let h=s[l];if(this.needBroadphaseCollision(c,h)){if(!i.checkBounds(c,h,o))break;this.intersectionTest(c,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let s=0;s!==n;s++){let r=e[s];r.aabbNeedsUpdate&&r.updateAABB()}t===0?i.insertionSortX(e):t===1?i.insertionSortY(e):t===2&&i.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,s=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let d=a[p],v=d.position.x;e+=v,t+=v*v;let m=d.position.y;n+=m,s+=m*m;let g=d.position.z;r+=g,o+=g*g}let h=t-e*e*c,u=s-n*n*c,f=o-r*r*c;h>u?h>f?this.axisIndex=0:this.axisIndex=2:u>f?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let s=this.axisIndex,r="x";s===1&&(r="y"),s===2&&(r="z");let o=this.axisList;t.lowerBound[r],t.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&n.push(l)}return n}},Sl=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},Ml=class i{constructor(e,t,n){n===void 0&&(n={}),n=Sl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};Ml.idCounter=0;var bl=class{constructor(){this.spatial=new w,this.rotational=new w}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},Oo=class i{constructor(e,t,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new bl,this.jacobianElementB=new bl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let s=t,r=e,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(e,t,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*e-s*t-o*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return e.spatial.dot(r)+t.spatial.dot(o)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,h=s.invMassSolve;return r.scale(c,$m),a.scale(h,Zm),n.invInertiaWorldSolve.vmult(o,Jm),s.invInertiaWorldSolve.vmult(l,Km),e.multiplyVectors($m,Jm)+t.multiplyVectors(Zm,Km)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+o;return a.vmult(e.rotational,pl),c+=pl.dot(e.rotational),l.vmult(t.rotational,pl),c+=pl.dot(t.rotational),c}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=h1;s.vlambda.addScaledVector(s.invMassSolve*e,t.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*e,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(t.rotational,o),s.wlambda.addScaledVector(e,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(e,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Oo.idCounter=0;var $m=new w,Zm=new w,Jm=new w,Km=new w,pl=new w,h1=new w,Sr=class extends Oo{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new w,this.rj=new w,this.ni=new w}computeB(e){let t=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=u1,c=d1,h=s.velocity,u=s.angularVelocity;s.force,s.torque;let f=r.velocity,p=r.angularVelocity;r.force,r.torque;let d=p1,v=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(g),m.rotational.copy(c),d.copy(r.position),d.vadd(a,d),d.vsub(s.position,d),d.vsub(o,d);let _=g.dot(d),y=this.restitution+1,x=y*f.dot(g)-y*h.dot(g)+p.dot(c)-u.dot(l),S=this.computeGiMf();return-_*t-x*n-e*S}getImpactVelocityAlongNormal(){let e=f1,t=m1,n=g1,s=v1,r=_1;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(s,t),e.vsub(t,r),this.ni.dot(r)}},u1=new w,d1=new w,p1=new w,f1=new w,m1=new w,g1=new w,v1=new w,_1=new w,wl=class extends Ml{constructor(e,t,n,s,r){t===void 0&&(t=new w),s===void 0&&(s=new w),r===void 0&&(r=1e6),super(e,n),this.pivotA=t.clone(),this.pivotB=s.clone();let o=this.equationX=new Sr(e,n),a=this.equationY=new Sr(e,n),l=this.equationZ=new Sr(e,n);this.equations.push(o,a,l),o.minForce=a.minForce=l.minForce=-r,o.maxForce=a.maxForce=l.maxForce=r,o.ni.set(1,0,0),a.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let e=this.bodyA,t=this.bodyB,n=this.equationX,s=this.equationY,r=this.equationZ;e.quaternion.vmult(this.pivotA,n.ri),t.quaternion.vmult(this.pivotB,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}};var zR=new w,kR=new w;var VR=new w,GR=new w;new w;new w;var HR=new w,WR=new w;var qR=new w,XR=new w,El=class extends Oo{constructor(e,t,n){super(e,t,-n,n),this.ri=new w,this.rj=new w,this.t=new w}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=y1,o=x1,a=this.t;n.cross(a,r),s.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*t-e*u}},y1=new w,x1=new w,$s=class i{constructor(e,t,n){n=Sl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};$s.idCounter=0;var Zs=class i{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=i.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};Zs.idCounter=0;var jR=new w,YR=new w,$R=new w,ZR=new w,JR=new w,KR=new w,QR=new w,e2=new w,t2=new w,n2=new w,i2=new w;var s2=new w,r2=new w;new w;new w;new w;var o2=new w,a2=new w,l2=new w;new sn;new w;var c2=new w,h2=new w,u2=[new w(1,0,0),new w(0,1,0),new w(0,0,1)],d2=new w;var p2=new w,f2=new w,m2=new w;var g2=new w,v2=new w,_2=new w,y2=new w;var x2=new w,S2=new w,M2=new w;var Uo=class extends Ae{constructor(e){if(super({type:Ae.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new w);let n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,s){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=e[l]-r,s[l]=e[l]+r}}};var b2=new w,w2=new w;var E2=new w,T2=new w,A2=new w,C2=new w,R2=new w,P2=new w,I2=new w,Tl=class extends _l{constructor(e,t,n,s){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),s===void 0&&(s=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=s,o=[],a=[],l=[],c=[],h=[],u=Math.cos,f=Math.sin;o.push(new w(-t*f(0),-n*.5,t*u(0))),c.push(0),o.push(new w(-e*f(0),n*.5,e*u(0))),h.push(1);for(let d=0;d<r;d++){let v=2*Math.PI/r*(d+1),m=2*Math.PI/r*(d+.5);d<r-1?(o.push(new w(-t*f(v),-n*.5,t*u(v))),c.push(2*d+2),o.push(new w(-e*f(v),n*.5,e*u(v))),h.push(2*d+3),l.push([2*d,2*d+1,2*d+3,2*d+2])):l.push([2*d,2*d+1,1,0]),(r%2===1||d<r/2)&&a.push(new w(-f(m),0,u(m)))}l.push(c),a.push(new w(0,1,0));let p=[];for(let d=0;d<h.length;d++)p.push(h[h.length-d-1]);l.push(p),super({vertices:o,faces:l,axes:a}),this.type=Ae.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=s}};var L2=new w;var N2=new w,D2=new w,F2=new w,B2=new w,O2=new w,U2=new w,z2=new w,k2=new w,V2=new w;var G2=new w,H2=new gn;var W2=new w,q2=new gn,X2=new w,j2=new w,Y2=new w,$2=new w,Z2=new w,J2=new w,K2=new w,Q2=new gn,eP=new w,tP=new ut,nP=new gn,Bu=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},Ou=class extends Bu{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=t.bodies,c=l.length,h=e,u,f,p,d,v,m;if(a!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();let g=M1,_=b1,y=S1;g.length=a,_.length=a,y.length=a;for(let x=0;x!==a;x++){let S=o[x];y[x]=0,_[x]=S.computeB(h),g[x]=1/S.computeC()}if(a!==0){for(let M=0;M!==c;M++){let T=l[M],P=T.vlambda,L=T.wlambda;P.set(0,0,0),L.set(0,0,0)}for(n=0;n!==s;n++){d=0;for(let M=0;M!==a;M++){let T=o[M];u=_[M],f=g[M],m=y[M],v=T.computeGWlambda(),p=f*(u-v-T.eps*m),m+p<T.minForce?p=T.minForce-m:m+p>T.maxForce&&(p=T.maxForce-m),y[M]+=p,d+=p>0?p:-p,T.addToWlambda(p)}if(d*d<r)break}for(let M=0;M!==c;M++){let T=l[M],P=T.velocity,L=T.angularVelocity;T.vlambda.vmul(T.linearFactor,T.vlambda),P.vadd(T.vlambda,P),T.wlambda.vmul(T.angularFactor,T.wlambda),L.vadd(T.wlambda,L)}let x=o.length,S=1/h;for(;x--;)o[x].multiplier=y[x]*S}return n}},S1=[],M1=[],b1=[];var iP=Xe.STATIC;var Uu=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},zu=class extends Uu{constructor(){super(...arguments),this.type=w}constructObject(){return new w}},yt={sphereSphere:Ae.types.SPHERE,spherePlane:Ae.types.SPHERE|Ae.types.PLANE,boxBox:Ae.types.BOX|Ae.types.BOX,sphereBox:Ae.types.SPHERE|Ae.types.BOX,planeBox:Ae.types.PLANE|Ae.types.BOX,convexConvex:Ae.types.CONVEXPOLYHEDRON,sphereConvex:Ae.types.SPHERE|Ae.types.CONVEXPOLYHEDRON,planeConvex:Ae.types.PLANE|Ae.types.CONVEXPOLYHEDRON,boxConvex:Ae.types.BOX|Ae.types.CONVEXPOLYHEDRON,sphereHeightfield:Ae.types.SPHERE|Ae.types.HEIGHTFIELD,boxHeightfield:Ae.types.BOX|Ae.types.HEIGHTFIELD,convexHeightfield:Ae.types.CONVEXPOLYHEDRON|Ae.types.HEIGHTFIELD,sphereParticle:Ae.types.PARTICLE|Ae.types.SPHERE,planeParticle:Ae.types.PLANE|Ae.types.PARTICLE,boxParticle:Ae.types.BOX|Ae.types.PARTICLE,convexParticle:Ae.types.PARTICLE|Ae.types.CONVEXPOLYHEDRON,cylinderCylinder:Ae.types.CYLINDER,sphereCylinder:Ae.types.SPHERE|Ae.types.CYLINDER,planeCylinder:Ae.types.PLANE|Ae.types.CYLINDER,boxCylinder:Ae.types.BOX|Ae.types.CYLINDER,convexCylinder:Ae.types.CONVEXPOLYHEDRON|Ae.types.CYLINDER,heightfieldCylinder:Ae.types.HEIGHTFIELD|Ae.types.CYLINDER,particleCylinder:Ae.types.PARTICLE|Ae.types.CYLINDER,sphereTrimesh:Ae.types.SPHERE|Ae.types.TRIMESH,planeTrimesh:Ae.types.PLANE|Ae.types.TRIMESH},ku=class{get[yt.sphereSphere](){return this.sphereSphere}get[yt.spherePlane](){return this.spherePlane}get[yt.boxBox](){return this.boxBox}get[yt.sphereBox](){return this.sphereBox}get[yt.planeBox](){return this.planeBox}get[yt.convexConvex](){return this.convexConvex}get[yt.sphereConvex](){return this.sphereConvex}get[yt.planeConvex](){return this.planeConvex}get[yt.boxConvex](){return this.boxConvex}get[yt.sphereHeightfield](){return this.sphereHeightfield}get[yt.boxHeightfield](){return this.boxHeightfield}get[yt.convexHeightfield](){return this.convexHeightfield}get[yt.sphereParticle](){return this.sphereParticle}get[yt.planeParticle](){return this.planeParticle}get[yt.boxParticle](){return this.boxParticle}get[yt.convexParticle](){return this.convexParticle}get[yt.cylinderCylinder](){return this.convexConvex}get[yt.sphereCylinder](){return this.sphereConvex}get[yt.planeCylinder](){return this.planeConvex}get[yt.boxCylinder](){return this.boxConvex}get[yt.convexCylinder](){return this.convexConvex}get[yt.heightfieldCylinder](){return this.heightfieldCylinder}get[yt.particleCylinder](){return this.particleCylinder}get[yt.sphereTrimesh](){return this.sphereTrimesh}get[yt.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new zu,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new Sr(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,h=s.material||t.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(e,t){let n=e.bi,s=e.bj,r=e.si,o=e.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,u=o.material||s.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let f=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+s.invMass;p>0&&(p=1/p);let d=this.frictionEquationPool,v=d.length?d.pop():new El(n,s,f*p),m=d.length?d.pop():new El(n,s,f*p);return v.bi=m.bi=n,v.bj=m.bj=s,v.minForce=m.minForce=-f*p,v.maxForce=m.maxForce=f*p,v.ri.copy(e.ri),v.rj.copy(e.rj),m.ri.copy(e.ri),m.rj.copy(e.rj),e.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=m.enabled=e.enabled,t.push(v,m),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];js.setZero(),yr.setZero(),xr.setZero();let r=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==r?(js.vadd(t.ni,js),yr.vadd(t.ri,yr),xr.vadd(t.rj,xr)):(js.vsub(t.ni,js),yr.vadd(t.rj,yr),xr.vadd(t.ri,xr));let o=1/e;yr.scale(o,n.ri),xr.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),js.normalize(),js.tangents(n.t,s.t)}getContacts(e,t,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let l=T1,c=A1,h=w1,u=E1;for(let f=0,p=e.length;f!==p;f++){let d=e[f],v=t[f],m=null;d.material&&v.material&&(m=n.getContactMaterial(d.material,v.material)||null);let g=d.type&Xe.KINEMATIC&&v.type&Xe.STATIC||d.type&Xe.STATIC&&v.type&Xe.KINEMATIC||d.type&Xe.KINEMATIC&&v.type&Xe.KINEMATIC;for(let _=0;_<d.shapes.length;_++){d.quaternion.mult(d.shapeOrientations[_],l),d.quaternion.vmult(d.shapeOffsets[_],h),h.vadd(d.position,h);let y=d.shapes[_];for(let x=0;x<v.shapes.length;x++){v.quaternion.mult(v.shapeOrientations[x],c),v.quaternion.vmult(v.shapeOffsets[x],u),u.vadd(v.position,u);let S=v.shapes[x];if(!(y.collisionFilterMask&S.collisionFilterGroup&&S.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(u)>y.boundingSphereRadius+S.boundingSphereRadius)continue;let M=null;y.material&&S.material&&(M=n.getContactMaterial(y.material,S.material)||null),this.currentContactMaterial=M||m||n.defaultContactMaterial;let T=y.type|S.type,P=this[T];if(P){let L=!1;y.type<S.type?L=P.call(this,y,S,h,u,l,c,d,v,y,S,g):L=P.call(this,S,y,u,h,c,l,v,d,y,S,g),L&&g&&(n.shapeOverlapKeeper.set(y.id,S.id),n.bodyOverlapKeeper.set(d.id,v.id))}}}}}sphereSphere(e,t,n,s,r,o,a,l,c,h,u){if(u)return n.distanceSquared(s)<(e.radius+t.radius)**2;let f=this.createContactEquation(a,l,e,t,c,h);s.vsub(n,f.ni),f.ni.normalize(),f.ri.copy(f.ni),f.rj.copy(f.ni),f.ri.scale(e.radius,f.ri),f.rj.scale(-t.radius,f.rj),f.ri.vadd(n,f.ri),f.ri.vsub(a.position,f.ri),f.rj.vadd(s,f.rj),f.rj.vsub(l.position,f.rj),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}spherePlane(e,t,n,s,r,o,a,l,c,h,u){let f=this.createContactEquation(a,l,e,t,c,h);if(f.ni.set(0,0,1),o.vmult(f.ni,f.ni),f.ni.negate(f.ni),f.ni.normalize(),f.ni.scale(e.radius,f.ri),n.vsub(s,fl),f.ni.scale(f.ni.dot(fl),Qm),fl.vsub(Qm,f.rj),-fl.dot(f.ni)<=e.radius){if(u)return!0;let p=f.ri,d=f.rj;p.vadd(n,p),p.vsub(a.position,p),d.vadd(s,d),d.vsub(l.position,d),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}}boxBox(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,s,r,o,a,l,e,t,u)}sphereBox(e,t,n,s,r,o,a,l,c,h,u){let f=this.v3pool,p=Q1;n.vsub(s,ml),t.getSideNormals(p,o);let d=e.radius,v=!1,m=tS,g=nS,_=iS,y=null,x=0,S=0,M=0,T=null;for(let O=0,U=p.length;O!==U&&v===!1;O++){let q=Z1;q.copy(p[O]);let K=q.length();q.normalize();let Z=ml.dot(q);if(Z<K+d&&Z>0){let pe=J1,H=K1;pe.copy(p[(O+1)%3]),H.copy(p[(O+2)%3]);let ue=pe.length(),fe=H.length();pe.normalize(),H.normalize();let ae=ml.dot(pe),me=ml.dot(H);if(ae<ue&&ae>-ue&&me<fe&&me>-fe){let ce=Math.abs(Z-K-d);if((T===null||ce<T)&&(T=ce,S=ae,M=me,y=K,m.copy(q),g.copy(pe),_.copy(H),x++,u))return!0}}}if(x){v=!0;let O=this.createContactEquation(a,l,e,t,c,h);m.scale(-d,O.ri),O.ni.copy(m),O.ni.negate(O.ni),m.scale(y,m),g.scale(S,g),m.vadd(g,m),_.scale(M,_),m.vadd(_,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(s,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let P=f.get(),L=eS;for(let O=0;O!==2&&!v;O++)for(let U=0;U!==2&&!v;U++)for(let q=0;q!==2&&!v;q++)if(P.set(0,0,0),O?P.vadd(p[0],P):P.vsub(p[0],P),U?P.vadd(p[1],P):P.vsub(p[1],P),q?P.vadd(p[2],P):P.vsub(p[2],P),s.vadd(P,L),L.vsub(n,L),L.lengthSquared()<d*d){if(u)return!0;v=!0;let K=this.createContactEquation(a,l,e,t,c,h);K.ri.copy(L),K.ri.normalize(),K.ni.copy(K.ri),K.ri.scale(d,K.ri),K.rj.copy(P),K.ri.vadd(n,K.ri),K.ri.vsub(a.position,K.ri),K.rj.vadd(s,K.rj),K.rj.vsub(l.position,K.rj),this.result.push(K),this.createFrictionEquationsFromContact(K,this.frictionResult)}f.release(P),P=null;let C=f.get(),G=f.get(),B=f.get(),D=f.get(),z=f.get(),k=p.length;for(let O=0;O!==k&&!v;O++)for(let U=0;U!==k&&!v;U++)if(O%3!==U%3){p[U].cross(p[O],C),C.normalize(),p[O].vadd(p[U],G),B.copy(n),B.vsub(G,B),B.vsub(s,B);let q=B.dot(C);C.scale(q,D);let K=0;for(;K===O%3||K===U%3;)K++;z.copy(n),z.vsub(D,z),z.vsub(G,z),z.vsub(s,z);let Z=Math.abs(q),pe=z.length();if(Z<p[K].length()&&pe<d){if(u)return!0;v=!0;let H=this.createContactEquation(a,l,e,t,c,h);G.vadd(D,H.rj),H.rj.copy(H.rj),z.negate(H.ni),H.ni.normalize(),H.ri.copy(H.rj),H.ri.vadd(s,H.ri),H.ri.vsub(n,H.ri),H.ri.normalize(),H.ri.scale(d,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),H.rj.vadd(s,H.rj),H.rj.vsub(l.position,H.rj),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}}f.release(C,G,B,D,z)}planeBox(e,t,n,s,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,s,r,o,a,l,e,t,u)}convexConvex(e,t,n,s,r,o,a,l,c,h,u,f,p){let d=_S;if(!(n.distanceTo(s)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,r,s,o,d,f,p)){let v=[],m=yS;e.clipAgainstHull(n,r,t,s,o,d,-100,100,v);let g=0;for(let _=0;_!==v.length;_++){if(u)return!0;let y=this.createContactEquation(a,l,e,t,c,h),x=y.ri,S=y.rj;d.negate(y.ni),v[_].normal.negate(m),m.scale(v[_].depth,m),v[_].point.vadd(m,x),S.copy(v[_].point),x.vsub(n,x),S.vsub(s,S),x.vadd(n,x),x.vsub(a.position,x),S.vadd(s,S),S.vsub(l.position,S),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(e,t,n,s,r,o,a,l,c,h,u){let f=this.v3pool;n.vsub(s,sS);let p=t.faceNormals,d=t.faces,v=t.vertices,m=e.radius,g=!1;for(let _=0;_!==v.length;_++){let y=v[_],x=lS;o.vmult(y,x),s.vadd(x,x);let S=aS;if(x.vsub(n,S),S.lengthSquared()<m*m){if(u)return!0;g=!0;let M=this.createContactEquation(a,l,e,t,c,h);M.ri.copy(S),M.ri.normalize(),M.ni.copy(M.ri),M.ri.scale(m,M.ri),x.vsub(s,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(s,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult);return}}for(let _=0,y=d.length;_!==y&&g===!1;_++){let x=p[_],S=d[_],M=cS;o.vmult(x,M);let T=hS;o.vmult(v[S[0]],T),T.vadd(s,T);let P=uS;M.scale(-m,P),n.vadd(P,P);let L=dS;P.vsub(T,L);let C=L.dot(M),G=pS;if(n.vsub(T,G),C<0&&G.dot(M)>0){let B=[];for(let D=0,z=S.length;D!==z;D++){let k=f.get();o.vmult(v[S[D]],k),s.vadd(k,k),B.push(k)}if($1(B,M,n)){if(u)return!0;g=!0;let D=this.createContactEquation(a,l,e,t,c,h);M.scale(-m,D.ri),M.negate(D.ni);let z=f.get();M.scale(-C,z);let k=f.get();M.scale(-m,k),n.vsub(s,D.rj),D.rj.vadd(k,D.rj),D.rj.vadd(z,D.rj),D.rj.vadd(s,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),f.release(z),f.release(k),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let O=0,U=B.length;O!==U;O++)f.release(B[O]);return}else for(let D=0;D!==S.length;D++){let z=f.get(),k=f.get();o.vmult(v[S[(D+1)%S.length]],z),o.vmult(v[S[(D+2)%S.length]],k),s.vadd(z,z),s.vadd(k,k);let O=rS;k.vsub(z,O);let U=oS;O.unit(U);let q=f.get(),K=f.get();n.vsub(z,K);let Z=K.dot(U);U.scale(Z,q),q.vadd(z,q);let pe=f.get();if(q.vsub(n,pe),Z>0&&Z*Z<O.lengthSquared()&&pe.lengthSquared()<m*m){if(u)return!0;let H=this.createContactEquation(a,l,e,t,c,h);q.vsub(s,H.rj),q.vsub(n,H.ni),H.ni.normalize(),H.ni.scale(m,H.ri),H.rj.vadd(s,H.rj),H.rj.vsub(l.position,H.rj),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult);for(let ue=0,fe=B.length;ue!==fe;ue++)f.release(B[ue]);f.release(z),f.release(k),f.release(q),f.release(pe),f.release(K);return}f.release(z),f.release(k),f.release(q),f.release(pe),f.release(K)}for(let D=0,z=B.length;D!==z;D++)f.release(B[D])}}}planeConvex(e,t,n,s,r,o,a,l,c,h,u){let f=fS,p=mS;p.set(0,0,1),r.vmult(p,p);let d=0,v=gS;for(let m=0;m!==t.vertices.length;m++)if(f.copy(t.vertices[m]),o.vmult(f,f),s.vadd(f,f),f.vsub(n,v),p.dot(v)<=0){if(u)return!0;let _=this.createContactEquation(a,l,e,t,c,h),y=vS;p.scale(p.dot(v),y),f.vsub(y,y),y.vsub(n,_.ri),_.ni.copy(p),f.vsub(s,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(a.position,_.ri),_.rj.vadd(s,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),d++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&d&&this.createFrictionFromAverage(d)}boxConvex(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}sphereHeightfield(e,t,n,s,r,o,a,l,c,h,u){let f=t.data,p=e.radius,d=t.elementSize,v=IS,m=PS;ut.pointToLocalFrame(s,o,n,m);let g=Math.floor((m.x-p)/d)-1,_=Math.ceil((m.x+p)/d)+1,y=Math.floor((m.y-p)/d)-1,x=Math.ceil((m.y+p)/d)+1;if(_<0||x<0||g>f.length||y>f[0].length)return;g<0&&(g=0),_<0&&(_=0),y<0&&(y=0),x<0&&(x=0),g>=f.length&&(g=f.length-1),_>=f.length&&(_=f.length-1),x>=f[0].length&&(x=f[0].length-1),y>=f[0].length&&(y=f[0].length-1);let S=[];t.getRectMinMax(g,y,_,x,S);let M=S[0],T=S[1];if(m.z-p>T||m.z+p<M)return;let P=this.result;for(let L=g;L<_;L++)for(let C=y;C<x;C++){let G=P.length,B=!1;if(t.getConvexTrianglePillar(L,C,!1),ut.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B||(t.getConvexTrianglePillar(L,C,!0),ut.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B))return!0;if(P.length-G>2)return}}boxHeightfield(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}convexHeightfield(e,t,n,s,r,o,a,l,c,h,u){let f=t.data,p=t.elementSize,d=e.boundingSphereRadius,v=CS,m=RS,g=AS;ut.pointToLocalFrame(s,o,n,g);let _=Math.floor((g.x-d)/p)-1,y=Math.ceil((g.x+d)/p)+1,x=Math.floor((g.y-d)/p)-1,S=Math.ceil((g.y+d)/p)+1;if(y<0||S<0||_>f.length||x>f[0].length)return;_<0&&(_=0),y<0&&(y=0),x<0&&(x=0),S<0&&(S=0),_>=f.length&&(_=f.length-1),y>=f.length&&(y=f.length-1),S>=f[0].length&&(S=f[0].length-1),x>=f[0].length&&(x=f[0].length-1);let M=[];t.getRectMinMax(_,x,y,S,M);let T=M[0],P=M[1];if(!(g.z-d>P||g.z+d<T))for(let L=_;L<y;L++)for(let C=x;C<S;C++){let G=!1;if(t.getConvexTrianglePillar(L,C,!1),ut.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(G=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,m,null)),u&&G||(t.getConvexTrianglePillar(L,C,!0),ut.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(G=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,m,null)),u&&G))return!0}}sphereParticle(e,t,n,s,r,o,a,l,c,h,u){let f=bS;if(f.set(0,0,1),s.vsub(n,f),f.lengthSquared()<=e.radius*e.radius){if(u)return!0;let d=this.createContactEquation(l,a,t,e,c,h);f.normalize(),d.rj.copy(f),d.rj.scale(e.radius,d.rj),d.ni.copy(f),d.ni.negate(d.ni),d.ri.set(0,0,0),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}planeParticle(e,t,n,s,r,o,a,l,c,h,u){let f=xS;f.set(0,0,1),a.quaternion.vmult(f,f);let p=SS;if(s.vsub(a.position,p),f.dot(p)<=0){if(u)return!0;let v=this.createContactEquation(l,a,t,e,c,h);v.ni.copy(f),v.ni.negate(v.ni),v.ri.set(0,0,0);let m=MS;f.scale(f.dot(s),m),s.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}convexParticle(e,t,n,s,r,o,a,l,c,h,u){let f=-1,p=ES,d=TS,v=null,m=wS;if(m.copy(s),m.vsub(n,m),r.conjugate(e0),e0.vmult(m,m),e.pointIsInside(m)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,r),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(r);for(let g=0,_=e.faces.length;g!==_;g++){let y=[e.worldVertices[e.faces[g][0]]],x=e.worldFaceNormals[g];s.vsub(y[0],t0);let S=-x.dot(t0);if(v===null||Math.abs(S)<Math.abs(v)){if(u)return!0;v=S,f=g,p.copy(x)}}if(f!==-1){let g=this.createContactEquation(l,a,t,e,c,h);p.scale(v,d),d.vadd(s,d),d.vsub(n,d),g.rj.copy(d),p.negate(g.ni),g.ri.set(0,0,0);let _=g.ri,y=g.rj;_.vadd(s,_),_.vsub(l.position,_),y.vadd(n,y),y.vsub(a.position,y),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,s,r,o,a,l,c,h,u){return this.convexHeightfield(t,e,s,n,o,r,l,a,c,h,u)}particleCylinder(e,t,n,s,r,o,a,l,c,h,u){return this.convexParticle(t,e,s,n,o,r,l,a,c,h,u)}sphereTrimesh(e,t,n,s,r,o,a,l,c,h,u){let f=F1,p=B1,d=O1,v=U1,m=z1,g=k1,_=W1,y=D1,x=L1,S=q1;ut.pointToLocalFrame(s,o,n,m);let M=e.radius;_.lowerBound.set(m.x-M,m.y-M,m.z-M),_.upperBound.set(m.x+M,m.y+M,m.z+M),t.getTrianglesInAABB(_,S);let T=N1,P=e.radius*e.radius;for(let D=0;D<S.length;D++)for(let z=0;z<3;z++)if(t.getVertex(t.indices[S[D]*3+z],T),T.vsub(m,x),x.lengthSquared()<=P){if(y.copy(T),ut.pointToWorldFrame(s,o,y,T),T.vsub(n,x),u)return!0;let k=this.createContactEquation(a,l,e,t,c,h);k.ni.copy(x),k.ni.normalize(),k.ri.copy(k.ni),k.ri.scale(e.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.copy(T),k.rj.vsub(l.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}for(let D=0;D<S.length;D++)for(let z=0;z<3;z++){t.getVertex(t.indices[S[D]*3+z],f),t.getVertex(t.indices[S[D]*3+(z+1)%3],p),p.vsub(f,d),m.vsub(p,g);let k=g.dot(d);m.vsub(f,g);let O=g.dot(d);if(O>0&&k<0&&(m.vsub(f,g),v.copy(d),v.normalize(),O=g.dot(v),v.scale(O,g),g.vadd(f,g),g.distanceTo(m)<e.radius)){if(u)return!0;let q=this.createContactEquation(a,l,e,t,c,h);g.vsub(m,q.ni),q.ni.normalize(),q.ni.scale(e.radius,q.ri),q.ri.vadd(n,q.ri),q.ri.vsub(a.position,q.ri),ut.pointToWorldFrame(s,o,g,g),g.vsub(l.position,q.rj),ut.vectorToWorldFrame(o,q.ni,q.ni),ut.vectorToWorldFrame(o,q.ri,q.ri),this.result.push(q),this.createFrictionEquationsFromContact(q,this.frictionResult)}}let L=V1,C=G1,G=H1,B=I1;for(let D=0,z=S.length;D!==z;D++){t.getTriangleVertices(S[D],L,C,G),t.getNormal(S[D],B),m.vsub(L,g);let k=g.dot(B);if(B.scale(k,g),m.vsub(g,g),k=g.distanceTo(m),sn.pointInTriangle(g,L,C,G)&&k<e.radius){if(u)return!0;let O=this.createContactEquation(a,l,e,t,c,h);g.vsub(m,O.ni),O.ni.normalize(),O.ni.scale(e.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),ut.pointToWorldFrame(s,o,g,g),g.vsub(l.position,O.rj),ut.vectorToWorldFrame(o,O.ni,O.ni),ut.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}S.length=0}planeTrimesh(e,t,n,s,r,o,a,l,c,h,u){let f=new w,p=C1;p.set(0,0,1),r.vmult(p,p);for(let d=0;d<t.vertices.length/3;d++){t.getVertex(d,f);let v=new w;v.copy(f),ut.pointToWorldFrame(s,o,v,f);let m=R1;if(f.vsub(n,m),p.dot(m)<=0){if(u)return!0;let _=this.createContactEquation(a,l,e,t,c,h);_.ni.copy(p);let y=P1;p.scale(m.dot(p),y),f.vsub(y,y),_.ri.copy(y),_.ri.vsub(a.position,_.ri),_.rj.copy(f),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},js=new w,yr=new w,xr=new w,w1=new w,E1=new w,T1=new mn,A1=new mn,C1=new w,R1=new w,P1=new w,I1=new w,L1=new w;new w;var N1=new w,D1=new w,F1=new w,B1=new w,O1=new w,U1=new w,z1=new w,k1=new w,V1=new w,G1=new w,H1=new w,W1=new gn,q1=[],fl=new w,Qm=new w,X1=new w,j1=new w,Y1=new w;function $1(i,e,t){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=X1;i[(r+1)%s].vsub(o,a);let l=j1;a.cross(e,l);let c=Y1;t.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var ml=new w,Z1=new w,J1=new w,K1=new w,Q1=[new w,new w,new w,new w,new w,new w],eS=new w,tS=new w,nS=new w,iS=new w,sS=new w,rS=new w,oS=new w,aS=new w,lS=new w,cS=new w,hS=new w,uS=new w,dS=new w,pS=new w;new w;new w;var fS=new w,mS=new w,gS=new w,vS=new w,_S=new w,yS=new w,xS=new w,SS=new w,MS=new w,bS=new w,e0=new mn,wS=new w;new w;var ES=new w,t0=new w,TS=new w,AS=new w,CS=new w,RS=[0],PS=new w,IS=new w,Al=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>s[a];)a++;c=h===s[a],c||n0(e,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=s[l];for(;h>n[a];)a++;c=n[a]===h,c||n0(t,h)}}};function n0(i,e){i.push((e&4294901760)>>16,e&65535)}var Nu=(i,e)=>i<e?`${i}-${e}`:`${e}-${i}`,Vu=class{constructor(){this.data={keys:[]}}get(e,t){let n=Nu(e,t);return this.data[n]}set(e,t,n){let s=Nu(e,t);this.get(e,t)||this.data.keys.push(s),this.data[s]=n}delete(e,t){let n=Nu(e,t),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},Cl=class extends vl{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new w,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new w,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new Fu,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new Ou,this.constraints=[],this.narrowphase=new ku(this),this.collisionMatrix=new gl,this.collisionMatrixPrevious=new gl,this.bodyOverlapKeeper=new Al,this.shapeOverlapKeeper=new Al,this.contactmaterials=[],this.contactMaterialTable=new Vu,this.defaultMaterial=new Zs("default"),this.defaultContactMaterial=new $s(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof ji?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,s){return n===void 0&&(n={}),n.mode=sn.ALL,n.from=e,n.to=t,n.callback=s,Du.intersectWorld(this,n)}raycastAny(e,t,n,s){return n===void 0&&(n={}),n.mode=sn.ANY,n.from=e,n.to=t,n.result=s,Du.intersectWorld(this,n)}raycastClosest(e,t,n,s){return n===void 0&&(n={}),n.mode=sn.CLOSEST,n.from=e,n.to=t,n.result=s,Du.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof Xe&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,s=n.indexOf(e);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let s=t[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===e)return o}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Gt.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let s=n-this.lastCallTime;this.step(e,s,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let s=Gt.now(),r=0;for(;this.accumulator>=e&&r<n&&(this.internalStep(e),this.accumulator-=e,r++,!(Gt.now()-s>e*1e3)););this.accumulator=this.accumulator%e;let o=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=BS,s=OS,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=Xe.DYNAMIC,f=-1/0,p=this.constraints,d=FS;l.length();let v=l.x,m=l.y,g=l.z,_=0;for(c&&(f=Gt.now()),_=0;_!==r;_++){let D=o[_];if(D.type===u){let z=D.force,k=D.mass;z.x+=k*v,z.y+=k*m,z.z+=k*g}}for(let D=0,z=this.subsystems.length;D!==z;D++)this.subsystems[D].update();c&&(f=Gt.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(h.broadphase=Gt.now()-f);let y=p.length;for(_=0;_!==y;_++){let D=p[_];if(!D.collideConnected)for(let z=n.length-1;z>=0;z-=1)(D.bodyA===n[z]&&D.bodyB===s[z]||D.bodyB===n[z]&&D.bodyA===s[z])&&(n.splice(z,1),s.splice(z,1))}this.collisionMatrixTick(),c&&(f=Gt.now());let x=DS,S=t.length;for(_=0;_!==S;_++)x.push(t[_]);t.length=0;let M=this.frictionEquations.length;for(_=0;_!==M;_++)d.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,t,x,this.frictionEquations,d),c&&(h.narrowphase=Gt.now()-f),c&&(f=Gt.now()),_=0;_<this.frictionEquations.length;_++)a.addEquation(this.frictionEquations[_]);let T=t.length;for(let D=0;D!==T;D++){let z=t[D],k=z.bi,O=z.bj,U=z.si,q=z.sj,K;if(k.material&&O.material?K=this.getContactMaterial(k.material,O.material)||this.defaultContactMaterial:K=this.defaultContactMaterial,K.friction,k.material&&O.material&&(k.material.friction>=0&&O.material.friction>=0&&k.material.friction*O.material.friction,k.material.restitution>=0&&O.material.restitution>=0&&(z.restitution=k.material.restitution*O.material.restitution)),a.addEquation(z),k.allowSleep&&k.type===Xe.DYNAMIC&&k.sleepState===Xe.SLEEPING&&O.sleepState===Xe.AWAKE&&O.type!==Xe.STATIC){let Z=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),pe=O.sleepSpeedLimit**2;Z>=pe*2&&(k.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===Xe.DYNAMIC&&O.sleepState===Xe.SLEEPING&&k.sleepState===Xe.AWAKE&&k.type!==Xe.STATIC){let Z=k.velocity.lengthSquared()+k.angularVelocity.lengthSquared(),pe=k.sleepSpeedLimit**2;Z>=pe*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(k,O,!0),this.collisionMatrixPrevious.get(k,O)||(Do.body=O,Do.contact=z,k.dispatchEvent(Do),Do.body=k,O.dispatchEvent(Do)),this.bodyOverlapKeeper.set(k.id,O.id),this.shapeOverlapKeeper.set(U.id,q.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Gt.now()-f,f=Gt.now()),_=0;_!==r;_++){let D=o[_];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(y=p.length,_=0;_!==y;_++){let D=p[_];D.update();for(let z=0,k=D.equations.length;z!==k;z++){let O=D.equations[z];a.addEquation(O)}}a.solve(e,this),c&&(h.solve=Gt.now()-f),a.removeAllEquations();let P=Math.pow;for(_=0;_!==r;_++){let D=o[_];if(D.type&u){let z=P(1-D.linearDamping,e),k=D.velocity;k.scale(z,k);let O=D.angularVelocity;if(O){let U=P(1-D.angularDamping,e);O.scale(U,O)}}}this.dispatchEvent(NS),c&&(f=Gt.now());let C=this.stepnumber%(this.quatNormalizeSkip+1)===0,G=this.quatNormalizeFast;for(_=0;_!==r;_++)o[_].integrate(e,C,G);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Gt.now()-f),this.stepnumber+=1,this.dispatchEvent(LS);let B=!0;if(this.allowSleep)for(B=!1,_=0;_!==r;_++){let D=o[_];D.sleepTick(this.time),D.sleepState!==Xe.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(Hi,Wi),e){for(let r=0,o=Hi.length;r<o;r+=2)Fo.bodyA=this.getBodyById(Hi[r]),Fo.bodyB=this.getBodyById(Hi[r+1]),this.dispatchEvent(Fo);Fo.bodyA=Fo.bodyB=null}if(t){for(let r=0,o=Wi.length;r<o;r+=2)Bo.bodyA=this.getBodyById(Wi[r]),Bo.bodyB=this.getBodyById(Wi[r+1]),this.dispatchEvent(Bo);Bo.bodyA=Bo.bodyB=null}Hi.length=Wi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(Hi,Wi),n){for(let r=0,o=Hi.length;r<o;r+=2){let a=this.getShapeById(Hi[r]),l=this.getShapeById(Hi[r+1]);qi.shapeA=a,qi.shapeB=l,a&&(qi.bodyA=a.body),l&&(qi.bodyB=l.body),this.dispatchEvent(qi)}qi.bodyA=qi.bodyB=qi.shapeA=qi.shapeB=null}if(s){for(let r=0,o=Wi.length;r<o;r+=2){let a=this.getShapeById(Wi[r]),l=this.getShapeById(Wi[r+1]);Xi.shapeA=a,Xi.shapeB=l,a&&(Xi.bodyA=a.body),l&&(Xi.bodyB=l.body),this.dispatchEvent(Xi)}Xi.bodyA=Xi.bodyB=Xi.shapeA=Xi.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let s=e[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new gn;var Du=new sn,Gt=globalThis.performance||{};if(!Gt.now){let i=Date.now();Gt.timing&&Gt.timing.navigationStart&&(i=Gt.timing.navigationStart),Gt.now=()=>Date.now()-i}new w;var LS={type:"postStep"},NS={type:"preStep"},Do={type:Xe.COLLIDE_EVENT_NAME,body:null,contact:null},DS=[],FS=[],BS=[],OS=[],Hi=[],Wi=[],Fo={type:"beginContact",bodyA:null,bodyB:null},Bo={type:"endContact",bodyA:null,bodyB:null},qi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Xi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var $i=Ue.CASE,Pt=new Cl({gravity:new w(0,Ue.PHYS.gravity,0)});Pt.broadphase=new xl(Pt);Pt.allowSleep=!0;var zS=.001,qu=new WeakMap;function kS(i){if(!qu.has(i)){let e=null;if(i.halfExtents)e=[i.halfExtents.x,i.halfExtents.y,i.halfExtents.z];else if(i.vertices){let t=0,n=0,s=0;for(let r of i.vertices)t=Math.max(t,Math.abs(r.x)),n=Math.max(n,Math.abs(r.y)),s=Math.max(s,Math.abs(r.z));e=[t,n,s]}else i.radius!=null&&(e=[i.radius,i.radius,i.radius]);qu.set(i,e)}return qu.get(i)}function h0(i,e){if(i.shapes.length!==1)return!1;let t=kS(i.shapes[0]);if(!t)return!1;let n=e.position.x-i.position.x,s=e.position.y-i.position.y,r=e.position.z-i.position.z,o=i.quaternion,a=-o.x,l=-o.y,c=-o.z,h=2*(l*r-c*s),u=2*(c*n-a*r),f=2*(a*s-l*n),p=Math.max(0,Math.abs(n+o.w*h+(l*f-c*u))-t[0]),d=Math.max(0,Math.abs(s+o.w*u+(c*h-a*f))-t[1]),v=Math.max(0,Math.abs(r+o.w*f+(a*u-l*h))-t[2]),m=e.boundingRadius+zS;return p*p+d*d+v*v>m*m}var VS=Pt.broadphase.needBroadphaseCollision;Pt.broadphase.needBroadphaseCollision=function(i,e){return VS.call(this,i,e)&&!h0(i,e)&&!h0(e,i)};Pt.solver.iterations=Ue.PHYS.solverIterations;Pt.defaultContactMaterial.friction=Ue.PHYS.friction;Pt.defaultContactMaterial.restitution=Ue.PHYS.restitution;var Pl=new Zs("item"),f0=new Zs("case");Pt.addContactMaterial(new $s(Pl,Pl,{friction:.5,restitution:.02}));Pt.addContactMaterial(new $s(Pl,f0,{friction:.6,restitution:0}));if(Xe.SLEEPING!==2)throw new Error("cannon-es Body.SLEEPING \u4E0D\u662F 2\uFF1Arender.js \u7684 BODY_SLEEPING \u8981\u8DDF\u7740\u6539");function zo(i,e,t,n,s,r){let o=new Xe({mass:0,material:f0,shape:new Mr(new w(i,e,t))});return o.position.set(n,s,r),Pt.addBody(o),o.updateAABB(),o}function GS(){let{w:i,d:e,wall:t}=$i,n=.08;zo(i/2+t,n,e/2+t,0,-n,0);let s=3;zo(t/2,s/2,e/2+t,-(i/2+t/2),s/2-.01,0),zo(t/2,s/2,e/2+t,i/2+t/2,s/2-.01,0),zo(i/2+t,s/2,t/2,0,s/2-.01,-(e/2+t/2)),zo(i/2+t,s/2,t/2,0,s/2-.01,e/2+t/2)}GS();function m0(i,e=!1){let t=dt[i],n=e?2:1,s,r,o;if(t.shape==="box"){let[l,c,h]=t.size;s=new Mr(new w(l/2*n,c/2,h/2*n)),r={x:l/2*n,y:c/2,z:h/2*n},o=l*c*h*n*n}else if(t.shape==="sphere"){let l=t.size[0];s=new Uo(l),r={x:l,y:l,z:l},o=4/3*Math.PI*l**3}else{let[l,c]=t.size;s=new Tl(l*n,l*n,c,10),r={x:l*n,y:c/2,z:l*n},o=Math.PI*l*l*c*n*n}return{body:new Xe({mass:o,material:Pl,shape:s,linearDamping:Ue.ITEM.linearDamping,angularDamping:Ue.ITEM.angularDamping,allowSleep:!0,sleepSpeedLimit:Ue.ITEM.sleepSpeedLimit,sleepTimeLimit:Ue.ITEM.sleepTimeLimit}),half:r}}var Yu=0;function g0(){Pt.broadphase.dirty=!0,Pt.step(Ue.PHYS.step)}function v0(){g0(),Yu++}function Vo(){g0()}function _0(){return Yu}function y0(){Yu=0}function x0(){Pt.time=0,Pt.stepnumber=0}function Ll(i){Pt.addBody(i)}function Zi(i){Pt.removeBody(i)}function S0(){return Pt.bodies.length}function Nl(i){return i.sleepState===Xe.SLEEPING}var HS=new sn,Xu=new gn,ju=[],br=.01;function $u(i,e,t,n){let s=HS;s.mode=t.mode,s.result=n||t.result||new ji,s.skipBackfaces=!!t.skipBackfaces,s.collisionFilterMask=-1,s.collisionFilterGroup=-1,s.checkCollisionResponse=!0,s.from.copy(i),s.to.copy(e),s.callback=t.callback||(()=>{}),s.hasHit=!1,s.result.reset(),s.updateDirection(),s.getAABB(Xu);let r=Xu.lowerBound,o=Xu.upperBound;ju.length=0;for(let a of Pt.bodies){a.aabbNeedsUpdate&&a.updateAABB();let l=a.aabb;l.lowerBound.x<=o.x+br&&l.upperBound.x>=r.x-br&&l.lowerBound.y<=o.y+br&&l.upperBound.y>=r.y-br&&l.lowerBound.z<=o.z+br&&l.upperBound.z>=r.z-br&&ju.push(a)}return s.intersectBodies(ju),s.hasHit}var Yi=new w,Il=new w,mi=new ji,M0=4,ko=[[0,0],[-.35,0],[.35,0],[0,-.35],[0,.35]];function Zu(i){let e=ko.map(()=>null);if(i.state!=="inCase")return e;let t=i.body;t.updateAABB();let n=t.aabb.lowerBound,s=t.aabb.upperBound,r=(n.x+s.x)/2,o=(n.z+s.z)/2,a=(s.x-n.x)/2,l=(s.z-n.z)/2;return ko.forEach(([c,h],u)=>{Yi.set(r+c*a,M0,o+h*l),Il.set(Yi.x,t.position.y,Yi.z),$u(Yi,Il,{mode:sn.CLOSEST,skipBackfaces:!1},mi),e[u]=mi.hasHit&&mi.body!==t?{item:mi.body.userData,y:mi.hitPointWorld.y}:null}),e}var u0=.9,WS=[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0],[0,-1],[0,1]],b0=[[0,0]];for(let i=0;i<8;i++)b0.push([Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);var qS=new w;function Ju(i){let e=i.body,t=dt[i.type].shape==="box"?WS:b0,n=t.map(()=>null);return i.state!=="inCase"||(e.updateAABB(),t.forEach(([s,r],o)=>{e.pointToWorldFrame(qS.set(s*i.half.x*u0,0,r*i.half.z*u0),Yi),Yi.y=M0,Il.set(Yi.x,e.position.y,Yi.z),$u(Yi,Il,{mode:sn.CLOSEST,skipBackfaces:!1},mi),n[o]=mi.hasHit&&mi.body!==e?{item:mi.body.userData,y:mi.hitPointWorld.y}:null})),n}var d0=new w,p0=new w,Rl=.02;function XS(i){let e=[];for(let t of i.shapes)if(t.halfExtents){let n=t.halfExtents;for(let s of[-1,1])for(let r of[-1,1])for(let o of[-1,1])e.push([s*n.x,r*n.y,o*n.z])}else if(t.radius)e.push([0,-t.radius,0]);else if(t.height)for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]])e.push([n*t.radiusBottom,-t.height/2,s*t.radiusBottom]);return e.map(([t,n,s])=>i.pointToWorldFrame(new w(t,n,s))).map(t=>[t.x,t.y,t.z]).sort((t,n)=>t[1]-n[1]).slice(0,4)}function w0(i){i.updateAABB();let e=i.aabb.lowerBound,t=i.aabb.upperBound,n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=(t.x-e.x)/2,o=(t.z-e.z)/2,a=1/0,l=ko.map(([h,u])=>[n+h*r,e.y-.001,s+u*o]);for(let h of XS(i))l.push([h[0],h[1]-.001,h[2]]);for(let[h,u,f]of l){let p=Pt.bodies.some(v=>{if(v===i||v.collisionFilterGroup===0)return!1;v.aabbNeedsUpdate&&v.updateAABB();let m=v.aabb;return m.lowerBound.x<=h&&m.upperBound.x>=h&&m.lowerBound.y<=u&&m.upperBound.y>=u&&m.lowerBound.z<=f&&m.upperBound.z>=f}),d;if(p)d=0;else{let v=-1/0;d0.set(h,u,f),p0.set(h,-.5,f),$u(d0,p0,{mode:sn.ALL,skipBackfaces:!1,callback:m=>{m.body!==i&&m.hitPointWorld.y>v&&(v=m.hitPointWorld.y)}}),d=v===-1/0?0:e.y-v}d<a&&(a=d)}let c=e.x<=-$i.w/2+Rl||t.x>=$i.w/2-Rl||e.z<=-$i.d/2+Rl||t.z>=$i.d/2-Rl;return{gap:+a.toFixed(3),wall:c}}var gi=new Xe({mass:0,type:Xe.STATIC,shape:new Uo(.05),collisionFilterGroup:0,collisionFilterMask:0});Pt.addBody(gi);var zt={active:!1,item:null,constraint:null,planeY:0};function E0(i,e){let t=i.body;t.wakeUp(),t.allowSleep=!1;let n=t.pointToLocalFrame(new w(e.x,e.y,e.z));return gi.position.set(e.x,e.y,e.z),zt.constraint=new wl(t,n,gi,new w(0,0,0),t.mass*Ue.DRAG_FORCE),Pt.addConstraint(zt.constraint),zt.planeY=Kt(e.y+Ue.DRAG_LIFT,.45,Ue.DRAG_MAX_Y),zt.active=!0,zt.item=i,zt.planeY}function Ku(i,e){if(!zt.active)return null;let t=zt.item,n=Math.min(t.half.x,t.half.z)*.6;return gi.position.set(Kt(i,-$i.w/2+n,$i.w/2-n),zt.planeY,Kt(e,-$i.d/2+n,$i.d/2-n)),[gi.position.x,gi.position.y,gi.position.z].map(s=>+s.toFixed(3))}function Go(){if(!zt.active)return!1;Pt.removeConstraint(zt.constraint);let i=zt.item.body;return i.allowSleep=!0,i.velocity.scale(.3,i.velocity),zt.active=!1,zt.item=null,zt.constraint=null,!0}function Qu(){return zt.active}function wr(){return zt.item}function T0(){return zt.active?{itemId:zt.item.id,planeY:+zt.planeY.toFixed(3),target:[gi.position.x,gi.position.y,gi.position.z].map(i=>+i.toFixed(3))}:null}var cg=0,Id=1,hg=2;var Ca=1,ug=2,to=3,no=0,hn=1,Ei=2,nr=0,Ra=1,Ld=2,Nd=3,Dd=4,dg=5;var io=100,pg=101,fg=102,mg=103,gg=104,vg=200,_g=201,yg=202,xg=203,Sg=204,Mg=205,bg=206,wg=207,Eg=208,Tg=209,Ag=210,Cg=211,Rg=212,Pg=213,Ig=214,Fd=0,Bd=1,Od=2,Yc=3,Ud=4,zd=5,kd=6,Vd=7,Lg=0,Ng=1,Dg=2,Ti=0,Gd=1,Hd=2,Wd=3,qd=4,Xd=5,jd=6,Yd=7;var Pa=301,so=302,$c=303,Zc=304,Fg=1e3,Jc=1001,Bg=1002,Ls=1003,Og=1004;var Ia=1005;var jn=1006,Kc=1007;var Ns=1008;var ai=1009,Ug=1010,zg=1011,La=1012,$d=1013,Ds=1014,as=1015,Ai=1016,Zd=1017,Jd=1018,ir=1020,kg=35902,Vg=35899,Gg=1021,Hg=1022,ls=1023,ro=1026,Fs=1027,Wg=1028,Kd=1029,sr=1030,Qd=1031;var ep=1033,Qc=33776,eh=33777,th=33778,nh=33779,tp=35840,np=35841,ip=35842,sp=35843,rp=36196,op=37492,ap=37496,lp=37488,cp=37489,ih=37490,hp=37491,up=37808,dp=37809,pp=37810,fp=37811,mp=37812,gp=37813,vp=37814,_p=37815,yp=37816,xp=37817,Sp=37818,Mp=37819,bp=37820,wp=37821,Ep=36492,Tp=36494,Ap=36495,Cp=36283,Rp=36284,sh=36285,Pp=36286;var Ip=0,qg=1,rr="",cs="srgb",rh="srgb-linear",Lp="linear",gt="srgb";var Xg=512,jg=513,Yg=514,Np=515,$g=516,Zg=517,Dp=518,Fp=519;var oo=35048;var Bp="300 es",Op=2e3;function YS(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function $S(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ia(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jg(){let i=ia("canvas");return i.style.display="block",i}var A0={},Hr=null;function sa(...i){let e="THREE."+i.shift();Hr?Hr("log",e,...i):console.log(e,...i)}function Kg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){let e="THREE."+(i=Kg(i)).shift();if(Hr)Hr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){let e="THREE."+(i=Kg(i)).shift();if(Hr)Hr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function Qo(...i){let e=i.join(" ");e in A0||(A0[e]=!0,Be(...i))}function Qg(i,e,t){return new Promise(function(n,s){setTimeout(function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var ev={[Fd]:0,[Od]:6,[Ud]:4,[Yc]:5,[Bd]:1,[kd]:2,[Vd]:7,[zd]:3},Si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],C0=1234567,Vr=Math.PI/180,Wr=180/Math.PI;function hs(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(ln[255&i]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]+"-"+ln[255&e]+ln[e>>8&255]+"-"+ln[e>>16&15|64]+ln[e>>24&255]+"-"+ln[63&t|128]+ln[t>>8&255]+"-"+ln[t>>16&255]+ln[t>>24&255]+ln[255&n]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]).toLowerCase()}function Qe(i,e,t){return Math.max(e,Math.min(t,i))}function Up(i,e){return(i%e+e)%e}function ZS(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function JS(i,e,t){return i!==e?(t-i)/(e-i):0}function ea(i,e,t){return(1-t)*i+t*e}function KS(i,e,t,n){return ea(i,e,1-Math.exp(-t*n))}function QS(i,e=1){return e-Math.abs(Up(i,2*e)-e)}function eM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function tM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function nM(i,e){return i+Math.floor(Math.random()*(e-i+1))}function iM(i,e){return i+Math.random()*(e-i)}function sM(i){return i*(.5-Math.random())}function rM(i){i!==void 0&&(C0=i);let e=C0+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function oM(i){return i*Vr}function aM(i){return i*Wr}function lM(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function cM(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function zp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function hM(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),d=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*h,a*c);break;default:Be("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function oh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function kp(i,e){if(e.constructor===Float32Array)return i;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Vp(i,e){if(e.constructor===Float32Array)return i;let t=oh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ao={DEG2RAD:Vr,RAD2DEG:Wr,generateUUID:hs,clamp:Qe,euclideanModulo:Up,mapLinear:ZS,inverseLerp:JS,lerp:ea,damp:KS,pingpong:QS,smoothstep:eM,smootherstep:tM,randInt:nM,randFloat:iM,randFloatSpread:sM,seededRandom:rM,degToRad:oM,radToDeg:aM,isPowerOfTwo:lM,ceilPowerOfTwo:cM,floorPowerOfTwo:zp,setQuaternionFromProperEuler:hM,normalize:Vp,denormalize:kp},Xp=class Xp{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Xp.prototype.isVector2=!0;var de=Xp,Dt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,l=l*g+f*(a=Math.sin(a*_)/y),c=c*g+p*a,h=h*g+d*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+p*a,h=h*g+d*a,u=u*g+v*a;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-a*p,e[t+2]=c*d+h*p+a*f-l*u,e[t+3]=h*d-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qe(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},jp=class jp{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(R0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(R0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ed.copy(this).projectOnVector(e),this.sub(ed)}reflect(e){return this.sub(ed.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qe(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};jp.prototype.isVector3=!0;var R=jp,ed=new R,R0=new Dt,Yp=class Yp{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],x=s[7],S=s[2],M=s[5],T=s[8];return r[0]=o*v+a*_+l*S,r[3]=o*m+a*y+l*M,r[6]=o*g+a*x+l*T,r[1]=c*v+h*_+u*S,r[4]=c*m+h*y+u*M,r[7]=c*g+h*x+u*T,r[2]=f*v+p*_+d*S,r[5]=f*m+p*y+d*M,r[8]=f*g+p*x+d*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,d=t*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return Qo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(td.makeScale(e,t)),this}rotate(e){return Qo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(td.makeRotation(-e)),this}translate(e,t){return Qo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(td.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Yp.prototype.isMatrix3=!0;var He=Yp,td=new He,P0=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I0=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uM(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){return this.enabled!==!1&&r!==o&&r&&o&&(this.spaces[r].transfer==="srgb"&&(s.r=ns(s.r),s.g=ns(s.g),s.b=ns(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer==="srgb"&&(s.r=Gr(s.r),s.g=Gr(s.g),s.b=Gr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?"linear":this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rh]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:P0,fromXYZ:I0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[cs]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:P0,fromXYZ:I0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var rt=uM();function ns(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Gr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Er,cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Er===void 0&&(Er=ia("canvas")),Er.width=e.width,Er.height=e.height;let s=Er.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Er}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ia("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=255*ns(r[o]/255);return n.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ns(t[n]/255)):t[n]=ns(t[n]);return{data:t,width:e.width,height:e.height}}return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},dM=0,qr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dM++}),this.uuid=hs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(nd(s[o].image)):r.push(nd(s[o]))}else r=nd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function nd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var pM=0,id=new R,yn=class i extends Si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,s=1001,r=1006,o=1008,a=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pM++}),this.uuid=hs(),this.name="",this.source=new qr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(id).x}get height(){return this.source.getSize(id).y}get depth(){return this.source.getSize(id).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Be(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n:Be(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null,yn.DEFAULT_MAPPING=300,yn.DEFAULT_ANISOTROPY=1;var $p=class $p{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,x=(p+1)/2,S=(g+1)/2,M=(h+f)/4,T=(u+v)/4,P=(d+m)/4;return y>x&&y>S?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=M/n,r=T/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=P/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=P/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(_)<.001&&(_=1),this.x=(m-d)/_,this.y=(u-v)/_,this.z=(f-h)/_,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Qe(this.x,e.x,t.x),this.y=Qe(this.y,e.y,t.y),this.z=Qe(this.z,e.z,t.z),this.w=Qe(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Qe(this.x,e,t),this.y=Qe(this.y,e,t),this.z=Qe(this.z,e,t),this.w=Qe(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Qe(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};$p.prototype.isVector4=!0;var mt=$p,hc=class extends Si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new yn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new qr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dn=class extends hc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ra=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var uc=class extends yn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var jc=class jc{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Tr.setFromMatrixColumn(e,0).length(),r=1/Tr.setFromMatrixColumn(e,1).length(),o=1/Tr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fM,e,mM)}lookAt(e,t,n){let s=this.elements;return Pn.subVectors(e,t),Pn.lengthSq()===0&&(Pn.z=1),Pn.normalize(),xs.crossVectors(n,Pn),xs.lengthSq()===0&&(Math.abs(n.z)===1?Pn.x+=1e-4:Pn.z+=1e-4,Pn.normalize(),xs.crossVectors(n,Pn)),xs.normalize(),Dl.crossVectors(Pn,xs),s[0]=xs.x,s[4]=Dl.x,s[8]=Pn.x,s[1]=xs.y,s[5]=Dl.y,s[9]=Pn.y,s[2]=xs.z,s[6]=Dl.z,s[10]=Pn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],x=n[11],S=n[15],M=s[0],T=s[4],P=s[8],L=s[12],C=s[1],G=s[5],B=s[9],D=s[13],z=s[2],k=s[6],O=s[10],U=s[14],q=s[3],K=s[7],Z=s[11],pe=s[15];return r[0]=o*M+a*C+l*z+c*q,r[4]=o*T+a*G+l*k+c*K,r[8]=o*P+a*B+l*O+c*Z,r[12]=o*L+a*D+l*U+c*pe,r[1]=h*M+u*C+f*z+p*q,r[5]=h*T+u*G+f*k+p*K,r[9]=h*P+u*B+f*O+p*Z,r[13]=h*L+u*D+f*U+p*pe,r[2]=d*M+v*C+m*z+g*q,r[6]=d*T+v*G+m*k+g*K,r[10]=d*P+v*B+m*O+g*Z,r[14]=d*L+v*D+m*U+g*pe,r[3]=_*M+y*C+x*z+S*q,r[7]=_*T+y*G+x*k+S*K,r[11]=_*P+y*B+x*O+S*Z,r[15]=_*L+y*D+x*U+S*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],m=e[11],g=e[15],_=l*p-c*f,y=a*p-c*u,x=a*f-l*u,S=o*p-c*h,M=o*f-l*h,T=o*u-a*h;return t*(v*_-m*y+g*x)-n*(d*_-m*S+g*M)+s*(d*y-v*S+g*T)-r*(d*x-v*M+m*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],m=e[14],g=e[15],_=t*a-n*o,y=t*l-s*o,x=t*c-r*o,S=n*l-s*a,M=n*c-r*a,T=s*c-r*l,P=h*v-u*d,L=h*m-f*d,C=h*g-p*d,G=u*m-f*v,B=u*g-p*v,D=f*g-p*m,z=_*D-y*B+x*G+S*C-M*L+T*P;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return e[0]=(a*D-l*B+c*G)*k,e[1]=(s*B-n*D-r*G)*k,e[2]=(v*T-m*M+g*S)*k,e[3]=(f*M-u*T-p*S)*k,e[4]=(l*C-o*D-c*L)*k,e[5]=(t*D-s*C+r*L)*k,e[6]=(m*x-d*T-g*y)*k,e[7]=(h*T-f*x+p*y)*k,e[8]=(o*B-a*C+c*P)*k,e[9]=(n*C-t*B-r*P)*k,e[10]=(d*M-v*x+g*_)*k,e[11]=(u*x-h*M-p*_)*k,e[12]=(a*L-o*G-l*P)*k,e[13]=(t*G-n*L+s*P)*k,e[14]=(v*y-d*S-m*_)*k,e[15]=(h*S-u*y+f*_)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,d=r*u,v=o*h,m=o*u,g=a*u,_=l*c,y=l*h,x=l*u,S=n.x,M=n.y,T=n.z;return s[0]=(1-(v+g))*S,s[1]=(p+x)*S,s[2]=(d-y)*S,s[3]=0,s[4]=(p-x)*M,s[5]=(1-(f+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(d+y)*T,s[9]=(m-_)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Tr.set(s[0],s[1],s[2]).length(),a=Tr.set(s[4],s[5],s[6]).length(),l=Tr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),ii.copy(this);let c=1/o,h=1/a,u=1/l;return ii.elements[0]*=c,ii.elements[1]*=c,ii.elements[2]*=c,ii.elements[4]*=h,ii.elements[5]*=h,ii.elements[6]*=h,ii.elements[8]*=u,ii.elements[9]*=u,ii.elements[10]*=u,t.setFromRotationMatrix(ii),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===2e3)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-o/(o-r),v=-o*r/(o-r)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===2e3)d=-2/(o-r),v=-(o+r)/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);d=-1/(o-r),v=-r/(o-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};jc.prototype.isMatrix4=!0;var Ge=jc,Tr=new R,ii=new Ge,fM=new R(0,0,0),mM=new R(1,1,1),xs=new R,Dl=new R,Pn=new R,L0=new Ge,N0=new Dt,Fn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return L0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(L0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return N0.setFromEuler(this),this.setFromQuaternion(N0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var Xr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gM=0,D0=new R,Ar=new Dt,Ji=new Ge,Fl=new R,Ho=new R,vM=new R,_M=new Dt,F0=new R(1,0,0),B0=new R(0,1,0),O0=new R(0,0,1),U0={type:"added"},yM={type:"removed"},Cr={type:"childadded",child:null},sd={type:"childremoved",child:null},Nn=class i extends Si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gM++}),this.uuid=hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Fn,n=new Dt,s=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new He}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.multiply(Ar),this}rotateOnWorldAxis(e,t){return Ar.setFromAxisAngle(e,t),this.quaternion.premultiply(Ar),this}rotateX(e){return this.rotateOnAxis(F0,e)}rotateY(e){return this.rotateOnAxis(B0,e)}rotateZ(e){return this.rotateOnAxis(O0,e)}translateOnAxis(e,t){return D0.copy(e).applyQuaternion(this.quaternion),this.position.add(D0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(F0,e)}translateY(e){return this.translateOnAxis(B0,e)}translateZ(e){return this.translateOnAxis(O0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ji.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fl.copy(e):Fl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ji.lookAt(Ho,Fl,this.up):Ji.lookAt(Fl,Ho,this.up),this.quaternion.setFromRotationMatrix(Ji),s&&(Ji.extractRotation(s.matrixWorld),Ar.setFromRotationMatrix(Ji),this.quaternion.premultiply(Ar.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(U0),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yM),sd.child=e,this.dispatchEvent(sd),sd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ji.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ji.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ji),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(U0),Cr.child=e,this.dispatchEvent(Cr),Cr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,e,vM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ho,_M,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Nn.DEFAULT_UP=new R(0,1,0),Nn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var yi=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},xM={type:"move"},jr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(xM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new yi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},tv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ss={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function rd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,rt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=rt.workingColorSpace){return this.r=e,this.g=t,this.b=n,rt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=rt.workingColorSpace){if(e=Up(e,1),t=Qe(t,0,1),n=Qe(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=rd(o,r,e+1/3),this.g=rd(o,r,e),this.b=rd(o,r,e-1/3)}return rt.colorSpaceToWorking(this,s),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=tv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ns(e.r),this.g=ns(e.g),this.b=ns(e.b),this}copyLinearToSRGB(e){return this.r=Gr(e.r),this.g=Gr(e.g),this.b=Gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return rt.workingToColorSpace(cn.copy(this),e),65536*Math.round(Qe(255*cn.r,0,255))+256*Math.round(Qe(255*cn.g,0,255))+Math.round(Qe(255*cn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=rt.workingColorSpace){rt.workingToColorSpace(cn.copy(this),t);let n=cn.r,s=cn.g,r=cn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=rt.workingColorSpace){return rt.workingToColorSpace(cn.copy(this),t),e.r=cn.r,e.g=cn.g,e.b=cn.b,e}getStyle(e="srgb"){rt.workingToColorSpace(cn.copy(this),e);let t=cn.r,n=cn.g,s=cn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*s)})`}offsetHSL(e,t,n){return this.getHSL(Ss),this.setHSL(Ss.h+e,Ss.s+t,Ss.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ss),e.getHSL(Bl);let n=ea(Ss.h,Bl.h,t),s=ea(Ss.s,Bl.s,t),r=ea(Ss.l,Bl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new je;je.NAMES=tv;var oa=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=new R,Ki=new R,od=new R,Qi=new R,Rr=new R,Pr=new R,z0=new R,ad=new R,ld=new R,cd=new R,hd=new mt,ud=new mt,dd=new mt,_i=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),si.subVectors(e,t),s.cross(si);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){si.subVectors(s,t),Ki.subVectors(n,t),od.subVectors(e,t);let o=si.dot(si),a=si.dot(Ki),l=si.dot(od),c=Ki.dot(Ki),h=Ki.dot(od),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Qi)!==null&&Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return hd.setScalar(0),ud.setScalar(0),dd.setScalar(0),hd.fromBufferAttribute(e,t),ud.fromBufferAttribute(e,n),dd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(hd,r.x),o.addScaledVector(ud,r.y),o.addScaledVector(dd,r.z),o}static isFrontFacing(e,t,n,s){return si.subVectors(n,t),Ki.subVectors(e,t),si.cross(Ki).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return si.subVectors(this.c,this.b),Ki.subVectors(this.a,this.b),.5*si.cross(Ki).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Rr.subVectors(s,n),Pr.subVectors(r,n),ad.subVectors(e,n);let l=Rr.dot(ad),c=Pr.dot(ad);if(l<=0&&c<=0)return t.copy(n);ld.subVectors(e,s);let h=Rr.dot(ld),u=Pr.dot(ld);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Rr,o);cd.subVectors(e,r);let p=Rr.dot(cd),d=Pr.dot(cd);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Pr,a);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return z0.subVectors(r,s),a=(u-h)/(u-h+(p-d)),t.copy(s).addScaledVector(z0,a);let g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Rr,o).addScaledVector(Pr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},wn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ri.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ri.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ri.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,ri):ri.fromBufferAttribute(r,o),ri.applyMatrix4(e.matrixWorld),this.expandByPoint(ri);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ol.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ol.copy(n.boundingBox)),Ol.applyMatrix4(e.matrixWorld),this.union(Ol)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ri),ri.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Wo),Ul.subVectors(this.max,Wo),Ir.subVectors(e.a,Wo),Lr.subVectors(e.b,Wo),Nr.subVectors(e.c,Wo),Ms.subVectors(Lr,Ir),bs.subVectors(Nr,Lr),Js.subVectors(Ir,Nr);let t=[0,-Ms.z,Ms.y,0,-bs.z,bs.y,0,-Js.z,Js.y,Ms.z,0,-Ms.x,bs.z,0,-bs.x,Js.z,0,-Js.x,-Ms.y,Ms.x,0,-bs.y,bs.x,0,-Js.y,Js.x,0];return!!pd(t,Ir,Lr,Nr,Ul)&&(t=[1,0,0,0,1,0,0,0,1],!!pd(t,Ir,Lr,Nr,Ul)&&(zl.crossVectors(Ms,bs),t=[zl.x,zl.y,zl.z],pd(t,Ir,Lr,Nr,Ul)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ri).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(ri).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},es=[new R,new R,new R,new R,new R,new R,new R,new R],ri=new R,Ol=new wn,Ir=new R,Lr=new R,Nr=new R,Ms=new R,bs=new R,Js=new R,Wo=new R,Ul=new R,zl=new R,Ks=new R;function pd(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=e.dot(Ks),c=t.dot(Ks),h=n.dot(Ks);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var oP=SM();function SM(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,s[l]=24,s[256|l]=24):(n[l]=31744,n[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}var kt=new R,kl=new de,MM=0,Wn=class extends Si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:MM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?oh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)kl.fromBufferAttribute(this,t),kl.applyMatrix3(e),this.setXY(t,kl.x,kl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix3(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyMatrix4(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.applyNormalMatrix(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)kt.fromBufferAttribute(this,t),kt.transformDirection(e),this.setXYZ(t,kt.x,kt.y,kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vp(e,this.array)}};var aa=class extends Wn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var la=class extends Wn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ne=class extends Wn{constructor(e,t,n){super(new Float32Array(e),t,n)}},bM=new wn,qo=new R,fd=new R,qn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):bM.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;qo.subVectors(e,this.center);let t=qo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=.5*(n-this.radius);this.center.addScaledVector(qo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(qo.copy(e.center).add(fd)),this.expandByPoint(qo.copy(e.center).sub(fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},wM=0,Hn=new Ge,md=new Nn,Dr=new R,In=new wn,Xo=new wn,Qt=new R,St=class i extends Si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wM++}),this.uuid=hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(YS(e)?la:aa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Hn.makeRotationFromQuaternion(e),this.applyMatrix4(Hn),this}rotateX(e){return Hn.makeRotationX(e),this.applyMatrix4(Hn),this}rotateY(e){return Hn.makeRotationY(e),this.applyMatrix4(Hn),this}rotateZ(e){return Hn.makeRotationZ(e),this.applyMatrix4(Hn),this}translate(e,t,n){return Hn.makeTranslation(e,t,n),this.applyMatrix4(Hn),this}scale(e,t,n){return Hn.makeScale(e,t,n),this.applyMatrix4(Hn),this}lookAt(e){return md.lookAt(e),md.updateMatrix(),this.applyMatrix4(md.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new wn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];In.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,In.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,In.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(In.min),this.boundingBox.expandByPoint(In.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(In.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Xo.setFromBufferAttribute(a),this.morphTargetsRelative?(Qt.addVectors(In.min,Xo.min),In.expandByPoint(Qt),Qt.addVectors(In.max,Xo.max),In.expandByPoint(Qt)):(In.expandByPoint(Xo.min),In.expandByPoint(Xo.max))}In.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Qt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qt.fromBufferAttribute(a,c),l&&(Dr.fromBufferAttribute(e,c),Qt.add(Dr)),s=Math.max(s,n.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");o!==void 0&&o.count===n.count||(o=new Wn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new R,l[L]=new R;let h=new R,u=new R,f=new R,p=new de,d=new de,v=new de,m=new R,g=new R;function _(L,C,G){c[L]=c[C]=c[G]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,G),p.fromBufferAttribute(r,L),d.fromBufferAttribute(r,C),v.fromBufferAttribute(r,G),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let B=1/(d.x*v.y-v.x*d.y);isFinite(B)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(B),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(B),a[L].add(m),a[C].add(m),a[G].add(m),l[L].add(g),l[C].add(g),l[G].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let L=0,C=y.length;L<C;++L){let G=y[L],B=G.start;for(let D=B,z=B+G.count;D<z;D+=3)_(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new R,S=new R,M=new R,T=new R;function P(L){M.fromBufferAttribute(s,L),T.copy(M);let C=a[L];x.copy(C),x.sub(M.multiplyScalar(M.dot(C))).normalize(),S.crossVectors(T,C);let G=S.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,G)}for(let L=0,C=n.count;L<C;++L)c[L]&&P(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Wn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Qt.fromBufferAttribute(e,t),Qt.normalize(),e.setXYZ(t,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){p=a.isInterleavedBufferAttribute?l[v]*a.data.stride+a.offset:l[v]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Wn(f,h,u)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=e(s[a],n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=e(c[h],n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=hs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=k0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=k0(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function k0(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var vn=new R,ca=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?oh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyMatrix4(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.applyNormalMatrix(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)vn.fromBufferAttribute(this,t),vn.transformDirection(e),this.setXYZ(t,vn.x,vn.y,vn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){sa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Wn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){sa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):kp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Vp(e,this.data.array)}},gd=new R,EM=new R,TM=new He,bn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=gd.subVectors(n,t).cross(EM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(gd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||TM.getNormalMatrix(e),s=this.coplanarPoint(gd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Fr,AM=0,is=class extends Si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:AM++}),this.uuid=hs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Be(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n:Be(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new bn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Yr=class extends is{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},jo=new R,Br=new R,Or=new R,Ur=new de,Yo=new de,nv=new Ge,Vl=new R,$o=new R,Gl=new R,V0=new de,vd=new de,G0=new de,ha=class extends Nn{constructor(e=new Yr){if(super(),this.isSprite=!0,this.type="Sprite",Fr===void 0){Fr=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dc(t,5);Fr.setIndex([0,1,2,0,2,3]),Fr.setAttribute("position",new ca(n,3,0,!1)),Fr.setAttribute("uv",new ca(n,2,3,!1))}this.geometry=Fr,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Br.setFromMatrixScale(this.matrixWorld),nv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Or.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Br.multiplyScalar(-Or.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Hl(Vl.set(-.5,-.5,0),Or,o,Br,s,r),Hl($o.set(.5,-.5,0),Or,o,Br,s,r),Hl(Gl.set(.5,.5,0),Or,o,Br,s,r),V0.set(0,0),vd.set(1,0),G0.set(1,1);let a=e.ray.intersectTriangle(Vl,$o,Gl,!1,jo);if(a===null&&(Hl($o.set(-.5,.5,0),Or,o,Br,s,r),vd.set(0,1),a=e.ray.intersectTriangle(Vl,Gl,$o,!1,jo),a===null))return;let l=e.ray.origin.distanceTo(jo);l<e.near||l>e.far||t.push({distance:l,point:jo.clone(),uv:_i.getInterpolation(jo,Vl,$o,Gl,V0,vd,G0,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function Hl(i,e,t,n,s,r){Ur.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(Yo.x=r*Ur.x-s*Ur.y,Yo.y=s*Ur.x+r*Ur.y):Yo.copy(Ur),i.copy(e),i.x+=Yo.x,i.y+=Yo.y,i.applyMatrix4(nv)}var aP=new R,lP=new R;var ts=new R,_d=new R,Wl=new R,ql=new R,As=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ts.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,t),ts.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){_d.copy(e).add(t).multiplyScalar(.5),Wl.copy(t).sub(e).normalize(),ql.copy(this.origin).sub(_d);let r=.5*e.distanceTo(t),o=-this.direction.dot(Wl),a=ql.dot(this.direction),l=-ql.dot(Wl),c=ql.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(_d).addScaledVector(Wl,f),p}intersectSphere(e,t){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);let n=ts.dot(this.direction),s=ts.dot(ts)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s?null:((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s?null:((a>n||n!=n)&&(n=a),(l<s||s!=s)&&(s=l),s<0?null:this.at(n>=0?n:s,t)))}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,p=e.z-o.z,d=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,_=n.y-o.y,y=n.z-o.z,x=Math.abs(l),S=Math.abs(c),M=Math.abs(h),T,P,L,C,G,B,D,z,k,O,U,q;if(x>=S&&x>=M?(L=l,B=u,k=d,q=g,l>=0?(T=c,P=h,C=f,G=p,D=v,z=m,O=_,U=y):(T=h,P=c,C=p,G=f,D=m,z=v,O=y,U=_)):S>=M?(L=c,B=f,k=v,q=_,c>=0?(T=h,P=l,C=p,G=u,D=m,z=d,O=y,U=g):(T=l,P=h,C=u,G=p,D=d,z=m,O=g,U=y)):(L=h,B=p,k=m,q=y,h>=0?(T=l,P=c,C=u,G=f,D=d,z=v,O=g,U=_):(T=c,P=l,C=f,G=u,D=v,z=d,O=_,U=g)),L===0)return null;let K=T/L,Z=P/L,pe=C-K*B,H=G-Z*B,ue=D-K*k,fe=z-Z*k,ae=O-K*q,me=U-Z*q,ce=ae*fe-me*ue,xe=pe*me-H*ae,_e=ue*H-fe*pe;if(s){if(ce<0||xe<0||_e<0)return null}else if((ce<0||xe<0||_e<0)&&(ce>0||xe>0||_e>0))return null;let ne=ce+xe+_e;if(ne===0)return null;let Y=1/L*(ce*B+xe*k+_e*q);return(ne>0?Y<0:Y>0)?null:this.at(Y/ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},En=class extends is{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},H0=new Ge,Qs=new As,Xl=new qn,W0=new R,jl=new R,Yl=new R,$l=new R,yd=new R,Zl=new R,q0=new R,Jl=new R,Ht=class extends Nn{constructor(e=new St,t=new En){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Zl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(yd.fromBufferAttribute(u,e),o?Zl.addScaledVector(yd,h):Zl.addScaledVector(yd.sub(t),h))}t.add(Zl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),Xl.copy(n.boundingSphere),Xl.applyMatrix4(r),Qs.copy(e.ray).recast(e.near),Xl.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Xl,W0)===null||Qs.origin.distanceToSquared(W0)>(e.far-e.near)**2))return;H0.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(H0),n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,Qs)}}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)s=Kl(this,g,e,n,c,h,u,a.getX(_),a.getX(_+1),a.getX(_+2)),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);d<v;d+=3)s=Kl(this,o,e,n,c,h,u,a.getX(d),a.getX(d+1),a.getX(d+2)),s&&(s.faceIndex=Math.floor(d/3),t.push(s));else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex];for(let _=Math.max(m.start,p.start),y=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));_<y;_+=3)s=Kl(this,g,e,n,c,h,u,_,_+1,_+2),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);d<v;d+=3)s=Kl(this,o,e,n,c,h,u,d,d+1,d+2),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}};function CM(i,e,t,n,s,r,o,a){let l;if(l=e.side===1?n.intersectTriangle(o,r,s,!0,a):n.intersectTriangle(s,r,o,e.side===0,a),l===null)return null;Jl.copy(a),Jl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Jl);return c<t.near||c>t.far?null:{distance:c,point:Jl.clone(),object:i}}function Kl(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,jl),i.getVertexPosition(l,Yl),i.getVertexPosition(c,$l);let h=CM(i,e,t,n,jl,Yl,$l,q0);if(h){let u=new R;_i.getBarycoord(q0,jl,Yl,$l,u),s&&(h.uv=_i.getInterpolatedAttribute(s,a,l,c,u,new de)),r&&(h.uv1=_i.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=_i.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new R,materialIndex:0};_i.getNormal(jl,Yl,$l,f.normal),h.face=f,h.barycoord=u}return h}var cP=new mt,hP=new mt,uP=new mt,dP=new mt,pP=new Ge,fP=new R,mP=new qn,gP=new Ge,vP=new As;var ua=class extends yn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=1003,h=1003,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},_P=new Ge,yP=new Ge;var da=class extends Wn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},zr=new Ge,X0=new Ge,Ql=[],j0=new wn,RM=new Ge,Zo=new Ht,Jo=new qn,Mi=class extends Ht{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new da(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,RM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new wn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),j0.copy(e.boundingBox).applyMatrix4(zr),this.boundingBox.union(j0)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,zr),Jo.copy(e.boundingSphere).applyMatrix4(zr),this.boundingSphere.union(Jo)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Zo.geometry=this.geometry,Zo.material=this.material,Zo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jo.copy(this.boundingSphere),Jo.applyMatrix4(n),e.ray.intersectsSphere(Jo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,zr),X0.multiplyMatrices(n,zr),Zo.matrixWorld=X0,Zo.raycast(e,Ql);for(let o=0,a=Ql.length;o<a;o++){let l=Ql[o];l.instanceId=r,l.object=this,t.push(l)}Ql.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new da(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ua(new Float32Array(s*this.count),s,this.count,1028,1015));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},er=new qn,PM=new de(.5,.5),ec=new R,Cs=class{constructor(e=new bn,t=new bn,n=new bn,s=new bn,r=new bn,o=new bn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,g-d,S-_).normalize(),s[1].setComponents(c+o,p+h,g+d,S+_).normalize(),s[2].setComponents(c+a,p+u,g+v,S+y).normalize(),s[3].setComponents(c-a,p-u,g-v,S-y).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,p-f,g-m,S-x).normalize();else if(s[4].setComponents(c-l,p-f,g-m,S-x).normalize(),t===2e3)s[5].setComponents(c+l,p+f,g+m,S+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(l,f,m,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),er.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),er.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(er)}intersectsSprite(e){er.center.set(0,0,0);let t=PM.distanceTo(e.center);return er.radius=.7071067811865476+t,er.applyMatrix4(e.matrixWorld),this.intersectsSphere(er)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ec.x=s.normal.x>0?e.max.x:e.min.x,ec.y=s.normal.y>0?e.max.y:e.min.y,ec.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ec)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Y0=new Ge,pa=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Y0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Cs),n[s].setFromProjectionMatrix(Y0,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Cs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var wd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},xP=new Ge,SP=new je(1,1,1),MP=new Cs,bP=new pa,wP=new wn,EP=new qn,TP=new R,AP=new R,CP=new R,RP=new R,PP=new wd,IP=new Ht;var LP=new R,NP=new R,DP=new Ge,FP=new As,BP=new qn,OP=new R,UP=new R;var zP=new R,kP=new R;var VP=new Ge,GP=new As,HP=new qn,WP=new R;var fa=class extends yn{constructor(e=[],t=301,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ss=class extends yn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var rs=class extends yn{constructor(e,t,n=1014,s,r,o,a=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ma=class extends rs{constructor(e,t=1014,n=301,s,r,o=1003,a=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ga=class extends yn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Xn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;function d(v,m,g,_,y,x,S,M,T,P,L){let C=x/T,G=S/P,B=x/2,D=S/2,z=M/2,k=T+1,O=P+1,U=0,q=0,K=new R;for(let Z=0;Z<O;Z++){let pe=Z*G-D;for(let H=0;H<k;H++){let ue=H*C-B;K[v]=ue*_,K[m]=pe*y,K[g]=z,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[g]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(H/T),u.push(1-Z/P),U+=1}}for(let Z=0;Z<P;Z++)for(let pe=0;pe<T;pe++){let H=f+pe+k*Z,ue=f+pe+k*(Z+1),fe=f+(pe+1)+k*(Z+1),ae=f+(pe+1)+k*Z;l.push(H,ue,ae),l.push(ue,fe,ae),q+=6}a.addGroup(p,q,L),p+=q,f+=U}d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},pc=class i extends St{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,d=2*n+r,v=s+1,m=new R,g=new R;for(let _=0;_<=d;_++){let y=0,x=0,S=0,M=0;if(_<=n){let L=_/n,C=L*Math.PI/2;x=-h-e*Math.cos(C),S=e*Math.sin(C),M=-e*Math.cos(C),y=L*u}else if(_<=n+r){let L=(_-n)/r;x=L*t-h,S=e,M=0,y=u+L*f}else{let L=(_-n-r)/n,C=L*Math.PI/2;x=h+e*Math.sin(C),S=e*Math.cos(C),M=e*Math.sin(C),y=u+f+L*u}let T=Math.max(0,Math.min(1,y/p)),P=0;_===0?P=.5/s:_===d&&(P=-.5/s);for(let L=0;L<=s;L++){let C=L/s,G=C*Math.PI*2,B=Math.sin(G),D=Math.cos(G);g.x=-S*D,g.y=x,g.z=S*B,a.push(g.x,g.y,g.z),m.set(-S*D,M,S*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+P,T)}if(_>0){let L=(_-1)*v;for(let C=0;C<s;C++){let G=L+C,B=L+C+1,D=_*v+C,z=_*v+C+1;o.push(G,B,D),o.push(B,z,D)}}}this.setIndex(o),this.setAttribute("position",new Ne(a,3)),this.setAttribute("normal",new Ne(l,3)),this.setAttribute("uv",new Ne(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},$r=class i extends St{constructor(e=1,t=32,n=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("normal",new Ne(a,3)),this.setAttribute("uv",new Ne(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bi=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],m=n/2,g=0;function _(y){let x=d,S=new de,M=new R,T=0,P=y===!0?e:t,L=y===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*L,0),f.push(0,L,0),p.push(.5,.5),d++;let C=d;for(let G=0;G<=s;G++){let B=G/s*l+a,D=Math.cos(B),z=Math.sin(B);M.x=P*z,M.y=m*L,M.z=P*D,u.push(M.x,M.y,M.z),f.push(0,L,0),S.x=.5*D+.5,S.y=.5*z*L+.5,p.push(S.x,S.y),d++}for(let G=0;G<s;G++){let B=x+G,D=C+G;y===!0?h.push(D,D+1,B):h.push(D+1,D,B),T+=3}c.addGroup(g,T,y===!0?1:2),g+=T}(function(){let y=new R,x=new R,S=0,M=(t-e)/n;for(let T=0;T<=r;T++){let P=[],L=T/r,C=L*(t-e)+e;for(let G=0;G<=s;G++){let B=G/s,D=B*l+a,z=Math.sin(D),k=Math.cos(D);x.x=C*z,x.y=-L*n+m,x.z=C*k,u.push(x.x,x.y,x.z),y.set(z,M,k).normalize(),f.push(y.x,y.y,y.z),p.push(B,1-L),P.push(d++)}v.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let L=v[P][T],C=v[P+1][T],G=v[P+1][T+1],B=v[P][T+1];(e>0||P!==0)&&(h.push(L,C,B),S+=3),(t>0||P!==r-1)&&(h.push(C,G,B),S+=3)}c.addGroup(g,S,0),g+=S})(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},fc=class i extends bi{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=2*Math.PI){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Rs=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];function a(p,d,v,m){let g=m+1,_=[];for(let y=0;y<=g;y++){_[y]=[];let x=p.clone().lerp(v,y/g),S=d.clone().lerp(v,y/g),M=g-y;for(let T=0;T<=M;T++)_[y][T]=T===0&&y===g?x:x.clone().lerp(S,T/M)}for(let y=0;y<g;y++)for(let x=0;x<2*(g-y)-1;x++){let S=Math.floor(x/2);x%2==0?(l(_[y][S+1]),l(_[y+1][S]),l(_[y][S])):(l(_[y][S+1]),l(_[y+1][S+1]),l(_[y+1][S]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,d){let v=3*p;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function h(p,d,v,m){m<0&&p.x===1&&(o[d]=p.x-1),v.x===0&&v.z===0&&(o[d]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new R,v=new R,m=new R;for(let g=0;g<t.length;g+=3)c(t[g+0],d),c(t[g+1],v),c(t[g+2],m),a(d,v,m,p)})(s),(function(p){let d=new R;for(let v=0;v<r.length;v+=3)d.x=r[v+0],d.y=r[v+1],d.z=r[v+2],d.normalize().multiplyScalar(p),r[v+0]=d.x,r[v+1]=d.y,r[v+2]=d.z})(n),(function(){let p=new R;for(let d=0;d<r.length;d+=3){p.x=r[d+0],p.y=r[d+1],p.z=r[d+2];let v=u(p)/2/Math.PI+.5,m=f(p)/Math.PI+.5;o.push(v,1-m)}(function(){let d=new R,v=new R,m=new R,g=new R,_=new de,y=new de,x=new de;for(let S=0,M=0;S<r.length;S+=9,M+=6){d.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),m.set(r[S+6],r[S+7],r[S+8]),_.set(o[M+0],o[M+1]),y.set(o[M+2],o[M+3]),x.set(o[M+4],o[M+5]),g.copy(d).add(v).add(m).divideScalar(3);let T=u(g);h(_,M+0,d,T),h(y,M+2,v,T),h(x,M+4,m,T)}})(),(function(){for(let d=0;d<o.length;d+=6){let v=o[d+0],m=o[d+2],g=o[d+4],_=Math.max(v,m,g),y=Math.min(v,m,g);_>.9&&y<.1&&(v<.2&&(o[d+0]+=1),m<.2&&(o[d+2]+=1),g<.2&&(o[d+4]+=1))}})()})(),this.setAttribute("position",new Ne(r,3)),this.setAttribute("normal",new Ne(r.slice(),3)),this.setAttribute("uv",new Ne(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},mc=class i extends Rs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},tc=new R,nc=new R,xd=new R,ic=new _i,gc=class extends St{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(Vr*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){o?(c[0]=o.getX(d),c[1]=o.getX(d+1),c[2]=o.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:m,c:g}=ic;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),ic.getNormal(xd),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,x=u[_],S=u[y],M=ic[h[_]],T=ic[h[y]],P=`${x}_${S}`,L=`${S}_${x}`,C=f.get(L);C?(xd.dot(C.normal)<=r&&(p.push(M.x,M.y,M.z),p.push(T.x,T.y,T.z)),f.set(L,null)):f.has(P)||f.set(P,{index0:c[_],index1:c[y],normal:xd.clone()})}}for(let d of f.values())if(d){let{index0:v,index1:m}=d;tc.fromBufferAttribute(a,v),nc.fromBufferAttribute(a,m),p.push(tc.x,tc.y,tc.z),p.push(nc.x,nc.y,nc.z)}this.setAttribute("position",new Ne(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Bn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;o=t||e*n[r-1];let a,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),a=n[s]-o,a<0)l=s+1;else{if(!(a>0)){c=s;break}c=s-1}if(s=c,n[s]===o)return s/(r-1);let h=n[s];return(s+(o-h)/(n[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],o=[],a=new R,l=new Ge;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Qe(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(Qe(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Zr=class extends Bn{constructor(e=0,t=0,n=1,s=1,r=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=o?0:s),this.aClockwise!==!0||o||(r===s?r=-s:r-=s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vc=class extends Zr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Gp(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r;return i+e*r+t*o+n*(o*r)}}}var $0=new R,Z0=new R,Sd=new Gp,Md=new Gp,bd=new Gp,_c=class extends Bn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?a=s[(c-1)%r]:(Z0.subVectors(s[0],s[1]).add(s[0]),a=Z0);let u=s[c%r],f=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:($0.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=$0),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(a.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(l),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),Sd.initNonuniformCatmullRom(a.x,u.x,f.x,l.x,d,v,m),Md.initNonuniformCatmullRom(a.y,u.y,f.y,l.y,d,v,m),bd.initNonuniformCatmullRom(a.z,u.z,f.z,l.z,d,v,m)}else this.curveType==="catmullrom"&&(Sd.initCatmullRom(a.x,u.x,f.x,l.x,this.tension),Md.initCatmullRom(a.y,u.y,f.y,l.y,this.tension),bd.initCatmullRom(a.z,u.z,f.z,l.z,this.tension));return n.set(Sd.calc(h),Md.calc(h),bd.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function J0(i,e,t,n,s){let r=.5*(n-e),o=.5*(s-t),a=i*i;return(2*t-2*n+r+o)*(i*a)+(-3*t+3*n-2*r-o)*a+r*i+t}function IM(i,e){let t=1-i;return t*t*e}function LM(i,e){return 2*(1-i)*i*e}function NM(i,e){return i*i*e}function ta(i,e,t,n){return IM(i,e)+LM(i,t)+NM(i,n)}function DM(i,e){let t=1-i;return t*t*t*e}function FM(i,e){let t=1-i;return 3*t*t*i*e}function BM(i,e){return 3*(1-i)*i*i*e}function OM(i,e){return i*i*i*e}function na(i,e,t,n,s){return DM(i,e)+FM(i,t)+BM(i,n)+OM(i,s)}var va=class extends Bn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,s.x,r.x,o.x,a.x),na(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},yc=class extends Bn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(na(e,s.x,r.x,o.x,a.x),na(e,s.y,r.y,o.y,a.y),na(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_a=class extends Bn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xc=class extends Bn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Bn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,s.x,r.x,o.x),ta(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Bn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ta(e,s.x,r.x,o.x),ta(e,s.y,r.y,o.y),ta(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sa=class extends Bn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(J0(a,l.x,c.x,h.x,u.x),J0(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:_c,CubicBezierCurve:va,CubicBezierCurve3:yc,EllipseCurve:Zr,LineCurve:_a,LineCurve3:xc,QuadraticBezierCurve:ya,QuadraticBezierCurve3:xa,SplineCurve:Sa}),Mc=class extends Bn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Sc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ma=class extends Mc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new _a(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new ya(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new va(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Sa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new Zr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},os=class extends Ma{constructor(e){super(e),this.uuid=hs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ma().fromJSON(s))}return this}};function UM(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=iv(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=HM(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let p=i[f],d=i[f+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return ba(r,o,t,a,l,c,0),o}function iv(i,e,t,n,s){let r;if(s===eb(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=K0(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=K0(o/n|0,i[o],i[o+1],r);return r&&Jr(r,r.next)&&(Ea(r),r=r.next),r}function tr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!Jr(n,n.next)&&It(n.prev,n,n.next)!==0)n=n.next;else{if(Ea(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function ba(i,e,t,n,s,r,o){if(!i)return;!o&&r&&YM(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?kM(i,n,s,r):zM(i))e.push(l.i,i.i,c.i),Ea(i),i=c.next,a=c.next;else if((i=c)===a){o?o===1?ba(i=VM(tr(i),e),e,t,n,s,r,2):o===2&&GM(i,e,t,n,s,r):ba(tr(i),e,t,n,s,r,1);break}}}function zM(i){let e=i.prev,t=i,n=i.next;if(It(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&Ko(s,a,r,l,o,c,d.x,d.y)&&It(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function kM(i,e,t,n){let s=i.prev,r=i,o=i.next;if(It(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),g=Ed(p,d,e,t,n),_=Ed(v,m,e,t,n),y=i.prevZ,x=i.nextZ;for(;y&&y.z>=g&&x&&x.z<=_;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Ko(a,h,l,u,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0||(y=y.prevZ,x.x>=p&&x.x<=v&&x.y>=d&&x.y<=m&&x!==s&&x!==o&&Ko(a,h,l,u,c,f,x.x,x.y)&&It(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;y&&y.z>=g;){if(y.x>=p&&y.x<=v&&y.y>=d&&y.y<=m&&y!==s&&y!==o&&Ko(a,h,l,u,c,f,y.x,y.y)&&It(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=v&&x.y>=d&&x.y<=m&&x!==s&&x!==o&&Ko(a,h,l,u,c,f,x.x,x.y)&&It(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function VM(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Jr(n,s)&&rv(n,t,t.next,s)&&wa(n,s)&&wa(s,n)&&(e.push(n.i,t.i,s.i),Ea(t),Ea(t.next),t=i=s),t=t.next}while(t!==i);return tr(t)}function GM(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&JM(o,a)){let l=ov(o,a);return o=tr(o,o.next),l=tr(l,l.next),ba(o,e,t,n,s,r,0),void ba(l,e,t,n,s,r,0)}a=a.next}o=o.next}while(o!==i)}function HM(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=iv(i,e[r]*n,r<o-1?e[r+1]*n:i.length,n,!1);a===a.next&&(a.steiner=!0),s.push(ZM(a))}s.sort(WM);for(let r=0;r<s.length;r++)t=qM(s[r],t);return t}function WM(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function qM(i,e){let t=XM(i,e);if(!t)return e;let n=ov(t,i);return tr(n,n.next),tr(t,t.next)}function XM(i,e){let t=e,n=i.x,s=i.y,r,o=-1/0;if(Jr(i,t))return t;do{if(Jr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>o&&(o=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&sv(s<c?n:o,s,l,c,s<c?o:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);wa(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&jM(r,t)))&&(r=t,h=u)}t=t.next}while(t!==a);return r}function jM(i,e){return It(i.prev,i,e.prev)<0&&It(e.next,i,i.next)<0}function YM(i,e,t,n){let s=i;do s.z===0&&(s.z=Ed(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,$M(s)}function $M(i){let e,t=1;do{let n,s=i;i=null;let r=null;for(e=0;s;){e++;let o=s,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||s.z<=o.z)?(n=s,s=s.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:i=n,n.prevZ=r,r=n;s=o}r.nextZ=null,t*=2}while(e>1);return i}function Ed(i,e,t,n,s){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*s|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function ZM(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function sv(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ko(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&sv(i,e,t,n,s,r,o,a)}function JM(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!KM(i,e)&&(wa(i,e)&&wa(e,i)&&QM(i,e)&&(It(i.prev,i,e.prev)||It(i,e.prev,e))||Jr(i,e)&&It(i.prev,i,i.next)>0&&It(e.prev,e,e.next)>0)}function It(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Jr(i,e){return i.x===e.x&&i.y===e.y}function rv(i,e,t,n){let s=rc(It(i,e,t)),r=rc(It(i,e,n)),o=rc(It(t,n,i)),a=rc(It(t,n,e));return s!==r&&o!==a||!(s!==0||!sc(i,t,e))||!(r!==0||!sc(i,n,e))||!(o!==0||!sc(t,i,n))||!(a!==0||!sc(t,e,n))}function sc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function rc(i){return i>0?1:i<0?-1:0}function KM(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&rv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function wa(i,e){return It(i.prev,i,i.next)<0?It(i,e,i.next)>=0&&It(i,i.prev,e)>=0:It(i,e,i.prev)<0||It(i,i.next,e)<0}function QM(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function ov(i,e){let t=Td(i.i,i.x,i.y),n=Td(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function K0(i,e,t,n){let s=Td(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Ea(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Td(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function eb(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Ad=class{static triangulate(e,t,n=2){return UM(e,t,n)}},xi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Q0(e),eg(n,e);let o=e.length;t.forEach(Q0);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,eg(n,t[l]);let a=Ad.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Q0(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function eg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ps=class i extends St{constructor(e=new os([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:tb,y,x,S,M,T,P=!1;if(g){y=g.getSpacedPoints(h),P=!0,f=!1;let Y=!!g.isCatmullRomCurve3&&g.closed;x=g.computeFrenetFrames(h,Y),S=new R,M=new R,T=new R}f||(m=0,p=0,d=0,v=0);let L=a.extractPoints(c),C=L.shape,G=L.holes;if(!xi.isClockWise(C)){C=C.reverse();for(let Y=0,se=G.length;Y<se;Y++){let I=G[Y];xi.isClockWise(I)&&(G[Y]=I.reverse())}}function B(Y){let se=10000000000000001e-36,I=Y[0];for(let te=1;te<=Y.length;te++){let E=te%Y.length,b=Y[E],N=b.x-I.x,j=b.y-I.y,X=N*N+j*j,Q=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(I.x),Math.abs(I.y));X<=se*Q*Q?(Y.splice(E,1),te--):I=b}}B(C),G.forEach(B);let D=G.length,z=C;for(let Y=0;Y<D;Y++){let se=G[Y];C=C.concat(se)}function k(Y,se,I){return se||ze("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(se,I)}let O=C.length;function U(Y,se,I){let te,E,b,N=Y.x-se.x,j=Y.y-se.y,X=I.x-Y.x,Q=I.y-Y.y,oe=N*N+j*j,F=N*Q-j*X;if(Math.abs(F)>Number.EPSILON){let re=Math.sqrt(oe),ve=Math.sqrt(X*X+Q*Q),Me=se.x-j/re,he=se.y+N/re,qe=((I.x-Q/ve-Me)*Q-(I.y+X/ve-he)*X)/(N*Q-j*X);te=Me+N*qe-Y.x,E=he+j*qe-Y.y;let we=te*te+E*E;if(we<=2)return new de(te,E);b=Math.sqrt(we/2)}else{let re=!1;N>Number.EPSILON?X>Number.EPSILON&&(re=!0):N<-Number.EPSILON?X<-Number.EPSILON&&(re=!0):Math.sign(j)===Math.sign(Q)&&(re=!0),re?(te=-j,E=N,b=Math.sqrt(oe)):(te=N,E=j,b=Math.sqrt(oe/2))}return new de(te/b,E/b)}let q=[];for(let Y=0,se=z.length,I=se-1,te=Y+1;Y<se;Y++,I++,te++)I===se&&(I=0),te===se&&(te=0),q[Y]=U(z[Y],z[I],z[te]);let K=[],Z,pe,H=q.concat();for(let Y=0,se=D;Y<se;Y++){let I=G[Y];Z=[];for(let te=0,E=I.length,b=E-1,N=te+1;te<E;te++,b++,N++)b===E&&(b=0),N===E&&(N=0),Z[te]=U(I[te],I[b],I[N]);K.push(Z),H=H.concat(Z)}if(m===0)pe=xi.triangulateShape(z,G);else{let Y=[],se=[];for(let I=0;I<m;I++){let te=I/m,E=p*Math.cos(te*Math.PI/2),b=d*Math.sin(te*Math.PI/2)+v;for(let N=0,j=z.length;N<j;N++){let X=k(z[N],q[N],b);me(X.x,X.y,-E),te===0&&Y.push(X)}for(let N=0,j=D;N<j;N++){let X=G[N];Z=K[N];let Q=[];for(let oe=0,F=X.length;oe<F;oe++){let re=k(X[oe],Z[oe],b);me(re.x,re.y,-E),te===0&&Q.push(re)}te===0&&se.push(Q)}}pe=xi.triangulateShape(Y,se)}let ue=pe.length,fe=d+v;for(let Y=0;Y<O;Y++){let se=f?k(C[Y],H[Y],fe):C[Y];P?(M.copy(x.normals[0]).multiplyScalar(se.x),S.copy(x.binormals[0]).multiplyScalar(se.y),T.copy(y[0]).add(M).add(S),me(T.x,T.y,T.z)):me(se.x,se.y,0)}for(let Y=1;Y<=h;Y++)for(let se=0;se<O;se++){let I=f?k(C[se],H[se],fe):C[se];P?(M.copy(x.normals[Y]).multiplyScalar(I.x),S.copy(x.binormals[Y]).multiplyScalar(I.y),T.copy(y[Y]).add(M).add(S),me(T.x,T.y,T.z)):me(I.x,I.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let se=Y/m,I=p*Math.cos(se*Math.PI/2),te=d*Math.sin(se*Math.PI/2)+v;for(let E=0,b=z.length;E<b;E++){let N=k(z[E],q[E],te);me(N.x,N.y,u+I)}for(let E=0,b=G.length;E<b;E++){let N=G[E];Z=K[E];for(let j=0,X=N.length;j<X;j++){let Q=k(N[j],Z[j],te);P?me(Q.x,Q.y+y[h-1].y,y[h-1].x+I):me(Q.x,Q.y,u+I)}}}function ae(Y,se){let I=Y.length;for(;--I>=0;){let te=I,E=I-1;E<0&&(E=Y.length-1);for(let b=0,N=h+2*m;b<N;b++){let j=O*b,X=O*(b+1);xe(se+te+j,se+E+j,se+E+X,se+te+X)}}}function me(Y,se,I){l.push(Y),l.push(se),l.push(I)}function ce(Y,se,I){_e(Y),_e(se),_e(I);let te=s.length/3,E=_.generateTopUV(n,s,te-3,te-2,te-1);ne(E[0]),ne(E[1]),ne(E[2])}function xe(Y,se,I,te){_e(Y),_e(se),_e(te),_e(se),_e(I),_e(te);let E=s.length/3,b=_.generateSideWallUV(n,s,E-6,E-3,E-2,E-1);ne(b[0]),ne(b[1]),ne(b[3]),ne(b[1]),ne(b[2]),ne(b[3])}function _e(Y){s.push(l[3*Y+0]),s.push(l[3*Y+1]),s.push(l[3*Y+2])}function ne(Y){r.push(Y.x),r.push(Y.y)}(function(){let Y=s.length/3;if(f){let se=0,I=O*se;for(let te=0;te<ue;te++){let E=pe[te];ce(E[2]+I,E[1]+I,E[0]+I)}se=h+2*m,I=O*se;for(let te=0;te<ue;te++){let E=pe[te];ce(E[0]+I,E[1]+I,E[2]+I)}}else{for(let se=0;se<ue;se++){let I=pe[se];ce(I[2],I[1],I[0])}for(let se=0;se<ue;se++){let I=pe[se];ce(I[0]+O*h,I[1]+O*h,I[2]+O*h)}}n.addGroup(Y,s.length/3-Y,0)})(),(function(){let Y=s.length/3,se=0;ae(z,se),se+=z.length;for(let I=0,te=G.length;I<te;I++){let E=G[I];ae(E,se),se+=E.length}n.addGroup(Y,s.length/3-Y,1)})()}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return nb(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Sc[s.type]().fromJSON(s)),new i(n,e.options)}},tb={generateTopUV:function(i,e,t,n,s){let r=e[3*t],o=e[3*t+1],a=e[3*n],l=e[3*n+1],c=e[3*s],h=e[3*s+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],f=e[3*s],p=e[3*s+1],d=e[3*s+2],v=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(f,1-d),new de(v,1-g)]:[new de(a,1-l),new de(h,1-u),new de(p,1-d),new de(m,1-g)]}};function nb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var bc=class i extends Rs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},wc=class i extends St{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Qe(s,0,2*Math.PI);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,f=new de,p=new R,d=new R,v=new R,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,p.x=1*g,p.y=-m,p.z=0*g,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let _=0;_<=t;_++){let y=n+_*h*s,x=Math.sin(y),S=Math.cos(y);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*S,o.push(u.x,u.y,u.z),f.x=_/t,f.y=M/(e.length-1),a.push(f.x,f.y);let T=l[3*M+0]*x,P=l[3*M+1],L=l[3*M+0]*S;c.push(T,P,L)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let x=y+_*e.length,S=x,M=x+e.length,T=x+e.length+1,P=x+1;r.push(S,M,P),r.push(T,P,M)}this.setIndex(r),this.setAttribute("position",new Ne(o,3)),this.setAttribute("uv",new Ne(a,2)),this.setAttribute("normal",new Ne(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Ec=class i extends Rs{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},oi=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*f-o;for(let y=0;y<c;y++){let x=y*u-r;d.push(x,-_,0),v.push(0,0,1),m.push(y/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<a;_++){let y=_+c*g,x=_+c*(g+1),S=_+1+c*(g+1),M=_+1+c*g;p.push(y,x,M),p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Tc=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/(s=Math.max(1,s)),p=new R,d=new de;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,y=_,x=_+n+1,S=_+n+2,M=_+1;a.push(y,x,M),a.push(x,S,M)}}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Ac=class i extends St{constructor(e=new os([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let u=s.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;xi.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let _=d[m];xi.isClockWise(_)===!0&&(d[m]=_.reverse())}let v=xi.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let _=d[m];p=p.concat(_)}for(let m=0,g=p.length;m<g;m++){let _=p[m];s.push(_.x,_.y,0),r.push(0,0,1),o.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+u,x=_[1]+u,S=_[2]+u;n.push(y,x,S),l+=3}}this.setIndex(n),this.setAttribute("position",new Ne(s,3)),this.setAttribute("normal",new Ne(r,3)),this.setAttribute("uv",new Ne(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ib(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function ib(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Kr=class i extends St{constructor(e=1,t=32,n=16,s=0,r=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,f=new R,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,x=o+y*a,S=e*Math.cos(x),M=Math.sqrt(e*e-S*S),T=0;g===0&&o===0?T=.5/t:g===n&&l===Math.PI&&(T=-.5/t);for(let P=0;P<=t;P++){let L=P/t,C=s+L*r;u.x=-M*Math.cos(C),u.y=S,u.z=M*Math.sin(C),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(L+T,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let y=h[g][_+1],x=h[g][_],S=h[g+1][_],M=h[g+1][_+1];(g!==0||o>0)&&p.push(y,x,M),(g!==n-1||l<Math.PI)&&p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new Ne(d,3)),this.setAttribute("normal",new Ne(v,3)),this.setAttribute("uv",new Ne(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Cc=class i extends Rs{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},On=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=2*Math.PI,o=0,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new R,p=new R,d=new R;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let _=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(_),p.y=(e+t*Math.cos(m))*Math.sin(_),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(_),f.y=e*Math.sin(_),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(g,_,x),l.push(_,y,x)}this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Rc=class i extends St{constructor(e=1,t=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],h=[],u=new R,f=new R,p=new R,d=new R,v=new R,m=new R,g=new R;for(let y=0;y<=n;++y){let x=y/n*r*Math.PI*2;_(x,r,o,e,p),_(x+.01,r,o,e,d),m.subVectors(d,p),g.addVectors(d,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let S=0;S<=s;++S){let M=S/s*Math.PI*2,T=-t*Math.cos(M),P=t*Math.sin(M);u.x=p.x+(T*g.x+P*v.x),u.y=p.y+(T*g.y+P*v.y),u.z=p.z+(T*g.z+P*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(y/n),h.push(S/s)}}for(let y=1;y<=n;y++)for(let x=1;x<=s;x++){let S=(s+1)*(y-1)+(x-1),M=(s+1)*y+(x-1),T=(s+1)*y+x,P=(s+1)*(y-1)+x;a.push(S,M,P),a.push(M,T,P)}function _(y,x,S,M,T){let P=Math.cos(y),L=Math.sin(y),C=S/x*y,G=Math.cos(C);T.x=M*(2+G)*.5*P,T.y=M*(2+G)*L*.5,T.z=M*Math.sin(C)*.5}this.setIndex(a),this.setAttribute("position",new Ne(l,3)),this.setAttribute("normal",new Ne(c,3)),this.setAttribute("uv",new Ne(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Pc=class i extends St{constructor(e=new xa(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new de,h=new R,u=[],f=[],p=[],d=[];function v(m){h=e.getPointAt(m/t,h);let g=o.normals[m],_=o.binormals[m];for(let y=0;y<=s;y++){let x=y/s*Math.PI*2,S=Math.sin(x),M=-Math.cos(x);l.x=M*g.x+S*_.x,l.y=M*g.y+S*_.y,l.z=M*g.z+S*_.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}(function(){for(let m=0;m<t;m++)v(m);v(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=s;g++)c.x=m/t,c.y=g/s,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=s;g++){let _=(s+1)*(m-1)+(g-1),y=(s+1)*m+(g-1),x=(s+1)*m+g,S=(s+1)*(m-1)+g;d.push(_,y,S),d.push(y,x,S)}})()})(),this.setIndex(d),this.setAttribute("position",new Ne(u,3)),this.setAttribute("normal",new Ne(f,3)),this.setAttribute("uv",new Ne(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Sc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Ic=class extends St{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new R,r=new R;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let p=f,d=f+u.count;p<d;p+=3)for(let v=0;v<3;v++){let m=a.getX(p+v),g=a.getX(p+(v+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,g),tg(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),tg(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Ne(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function tg(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(s)!==!0&&(t.add(n),t.add(s),!0)}var qP=Object.freeze({__proto__:null,BoxGeometry:Xn,CapsuleGeometry:pc,CircleGeometry:$r,ConeGeometry:fc,CylinderGeometry:bi,DodecahedronGeometry:mc,EdgesGeometry:gc,ExtrudeGeometry:Ps,IcosahedronGeometry:bc,LatheGeometry:wc,OctahedronGeometry:Ec,PlaneGeometry:oi,PolyhedronGeometry:Rs,RingGeometry:Tc,ShapeGeometry:Ac,SphereGeometry:Kr,TetrahedronGeometry:Cc,TorusGeometry:On,TorusKnotGeometry:Rc,TubeGeometry:Pc,WireframeGeometry:Ic});function or(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(ng(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(ng(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function un(i){let e={};for(let t=0;t<i.length;t++){let n=or(i[t]);for(let s in n)e[s]=n[s]}return e}function ng(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function sb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Hp(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:rt.workingColorSpace}var av={clone:or,merge:un},rb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ob=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,wi=class extends is{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rb,this.fragmentShader=ob,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=or(e.uniforms),this.uniformsGroups=sb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lc=class extends wi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Nc=class extends is{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Dc=class extends is{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Tn=class extends is{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new je(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function kr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function oc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Is=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Fc=class extends Is{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,a=2*t-n;break;case 2402:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,l=2*n-t;break;case 2402:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,_=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,y=(-1-p)*m+(1.5+p)*v+.5*d,x=p*m-p*v;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+_*o[c+S]+y*o[l+S]+x*o[u+S];return r}},Bc=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},Oc=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Uc=class extends Is{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(s-t),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let f=2*a,p=e-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=p*f+2*d,_=u[g],y=u[g+1],x=e*f+2*d,S=h[x],M=h[x+1],T=lb(n,t,_,S,s);r[d]=lv(T,v,y,M,m)}return r}};function lv(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function ab(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function lb(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=lv(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=ab(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Ln=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kr(t,this.TimeBufferType),this.values=kr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kr(e.times,Array),values:kr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),oc(e.settings)&&(n.settings={inTangents:kr(e.settings.inTangents,Array),outTangents:kr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Bc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Fc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Uc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Be("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;oc(this.settings)&&(ig(this.settings.inTangents,e),ig(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;oc(this.settings)&&(sg(this.settings.inTangents,e),sg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&$S(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let d=t[h+p];if(d!==t[u+p]||d!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,oc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function ig(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function sg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Ln.prototype.ValueTypeName="",Ln.prototype.TimeBufferType=Float32Array,Ln.prototype.ValueBufferType=Float32Array,Ln.prototype.DefaultInterpolation=2301;var Es=class extends Ln{constructor(e,t,n){super(e,t,n)}};Es.prototype.ValueTypeName="bool",Es.prototype.ValueBufferType=Array,Es.prototype.DefaultInterpolation=2300,Es.prototype.InterpolantFactoryMethodLinear=void 0,Es.prototype.InterpolantFactoryMethodSmooth=void 0;var zc=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};zc.prototype.ValueTypeName="color";var kc=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};kc.prototype.ValueTypeName="number";var Vc=class extends Is{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Dt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Ta=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Vc(this.times,this.values,this.getValueSize(),e)}};Ta.prototype.ValueTypeName="quaternion",Ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Ts=class extends Ln{constructor(e,t,n){super(e,t,n)}};Ts.prototype.ValueTypeName="string",Ts.prototype.ValueBufferType=Array,Ts.prototype.DefaultInterpolation=2300,Ts.prototype.InterpolantFactoryMethodLinear=void 0,Ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Gc=class extends Ln{constructor(e,t,n,s){super(e,t,n,s)}};Gc.prototype.ValueTypeName="vector";var Hc=class{constructor(e,t,n){let s=this,r,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,o===!1&&s.onStart!==void 0&&s.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},cv=new Hc,Wc=class{constructor(e){this.manager=e!==void 0?e:cv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var XP=new Ge,jP=new R,YP=new R;var ac=new R,lc=new Dt,vi=new R,Qr=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ac,lc,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(ac,lc,vi),vi.x===1&&vi.y===1&&vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ac,lc,vi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ws=new R,rg=new de,og=new de,_n=class extends Qr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Wr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*Vr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Wr*Math.atan(Math.tan(.5*Vr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ws.x,ws.y).multiplyScalar(-e/ws.z),ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ws.x,ws.y).multiplyScalar(-e/ws.z)}getViewSize(e,t){return this.getViewBounds(e,rg,og),t.subVectors(og,rg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*Vr*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var qc=class extends Qr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var $P=new Ge,ZP=new Ge,JP=new Ge;var eo=class extends Nn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(-90,1,e,t);s.layers=this.layers,this.add(s);let r=new _n(-90,1,e,t);r.layers=this.layers,this.add(r);let o=new _n(-90,1,e,t);o.layers=this.layers,this.add(o);let a=new _n(-90,1,e,t);a.layers=this.layers,this.add(a);let l=new _n(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new _n(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;m=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},Xc=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var KP=new R,QP=new Dt,eI=new R,tI=new R,nI=new R;var iI=new R,sI=new Dt,rI=new R,oI=new R;var cb=new RegExp("[\\[\\]\\.:\\/]","g"),Wp="[^\\[\\]\\.:\\/]",hb="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",ub=/((?:WC+[\/:])*)/.source.replace("WC",Wp),db=/(WCOD+)?/.source.replace("WCOD",hb),pb=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Wp),fb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Wp),mb=new RegExp("^"+ub+db+pb+fb+"$"),gb=["material","materials","bones","map"],Cd=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(cb,"")}static parseTrackName(e){let t=mb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);gb.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Be("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void ze("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void ze("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void ze("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[s];if(o===void 0)return void ze("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+s+" but it wasn't found.",e);let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=Cd,xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray],xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var aI=new Float32Array(1);var ag=new Ge,Aa=class{constructor(e,t,n=0,s=1/0){this.ray=new As(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new Xr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return ag.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ag),this}intersectObject(e,t=!0,n=[]){return Rd(e,this,n,t),n.sort(lg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Rd(e[s],this,n,t);return n.sort(lg),n}};function lg(i,e){return i.distance-e.distance}function Rd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Rd(r[o],e,t,!0)}}var Zp=class Zp{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Zp.prototype.isMatrix2=!0;var Pd=Zp,lI=new de;var cI=new R,hI=new R,uI=new R,dI=new R,pI=new R,fI=new R,mI=new R;var gI=new R;var vI=new R,_I=new Ge,yI=new Ge;var xI=new R,SI=new je,MI=new je;var bI=new R,wI=new R,EI=new R;var TI=new R,AI=new Qr;var CI=new wn;var RI=new R;function qp(i,e,t,n){let s=vb(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/s.components*s.byteLength;case 1030:case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function vb(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Pv(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function yb(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,(function(r,o){let a=r.array,l=r.usage,c=a.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(o,h),i.bufferData(o,a,l),r.onUploadCallback(),a instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)u=i.HALF_FLOAT;else if(a instanceof Uint16Array)u=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=i.SHORT;else if(a instanceof Uint32Array)u=i.UNSIGNED_INT;else if(a instanceof Int32Array)u=i.INT;else if(a instanceof Int8Array)u=i.BYTE;else if(a instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,n));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,o,a){let l=o.array,c=o.updateRanges;if(i.bindBuffer(a,r),c.length===0)i.bufferSubData(a,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],p=c[u];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let p=c[u];i.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(s.buffer,t,n),s.version=t.version}}}}var xb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sb=`#ifdef USE_ALPHAHASH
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
#endif`,Mb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,bb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Eb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Tb=`#ifdef USE_AOMAP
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
#endif`,Ab=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cb=`#ifdef USE_BATCHING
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
#endif`,Rb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ib=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nb=`#ifdef USE_IRIDESCENCE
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
#endif`,Db=`#ifdef USE_BUMPMAP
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
#endif`,Fb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ob=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ub=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,kb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gb=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Hb=`#define PI 3.141592653589793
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
} // validated`,Wb=`vec3 transformedNormal = objectNormal;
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
#endif`,qb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Xb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Yb=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$b="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jb=`#ifdef USE_ENVMAP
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
#endif`,Kb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Qb=`#ifdef USE_ENVMAP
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
#endif`,ew=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tw=`#ifdef USE_ENVMAP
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
#endif`,nw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,sw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,rw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ow=`#ifdef USE_GRADIENTMAP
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
}`,aw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,hw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,uw=`#ifdef USE_ENVMAP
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
#endif`,dw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gw=`PhysicalMaterial material;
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
#endif`,vw=`uniform sampler2D dfgLUT;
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
}`,_w=`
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
#endif`,yw=`#if defined( RE_IndirectDiffuse )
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
#endif`,xw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Mw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ww=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ew=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Tw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Aw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cw=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Rw=`#if defined( USE_POINTS_UV )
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
#endif`,Pw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Iw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Lw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nw=`#if defined( USE_MORPHCOLORS )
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
#endif`,Dw=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fw=`#ifdef USE_MORPHTARGETS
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
#endif`,Bw=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ow=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Uw=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,kw=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vw=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gw=`#ifdef USE_NORMALMAP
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
#endif`,Hw=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ww=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qw=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Xw=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jw=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Yw=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$w=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Zw=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Jw=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Kw=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Qw=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,eE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,nE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,iE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,sE=`float getShadowMask() {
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
}`,rE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,oE=`#ifdef USE_SKINNING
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
#endif`,aE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,lE=`#ifdef USE_SKINNING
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
#endif`,cE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,uE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,pE=`#ifdef USE_TRANSMISSION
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
#endif`,fE=`#ifdef USE_TRANSMISSION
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
#endif`,mE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_E=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,yE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,xE=`uniform sampler2D t2D;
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
}`,SE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ME=`uniform float backgroundBlurriness;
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
}`,bE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,EE=`#include <common>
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
}`,TE=`#if DEPTH_PACKING == 3200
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
}`,AE=`#define DISTANCE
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
}`,CE=`#define DISTANCE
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
}`,RE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,PE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,IE=`uniform float scale;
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
}`,LE=`uniform vec3 diffuse;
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
}`,NE=`#include <common>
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
}`,DE=`uniform vec3 diffuse;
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
}`,FE=`#define LAMBERT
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
}`,BE=`#define LAMBERT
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
}`,OE=`#define MATCAP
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
}`,UE=`#define MATCAP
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
}`,zE=`#define NORMAL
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
}`,kE=`#define NORMAL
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
}`,VE=`#define PHONG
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
}`,GE=`#define PHONG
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
}`,HE=`#define STANDARD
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
}`,WE=`#define STANDARD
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
}`,qE=`#define TOON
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
}`,XE=`#define TOON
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
}`,jE=`uniform float size;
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
}`,YE=`uniform vec3 diffuse;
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
}`,$E=`#include <common>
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
}`,ZE=`uniform vec3 color;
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
}`,JE=`uniform float rotation;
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
}`,KE=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:xb,alphahash_pars_fragment:Sb,alphamap_fragment:Mb,alphamap_pars_fragment:bb,alphatest_fragment:wb,alphatest_pars_fragment:Eb,aomap_fragment:Tb,aomap_pars_fragment:Ab,batching_pars_vertex:Cb,batching_vertex:Rb,begin_vertex:Pb,beginnormal_vertex:Ib,bsdfs:Lb,iridescence_fragment:Nb,bumpmap_pars_fragment:Db,clipping_planes_fragment:Fb,clipping_planes_pars_fragment:Bb,clipping_planes_pars_vertex:Ob,clipping_planes_vertex:Ub,color_fragment:zb,color_pars_fragment:kb,color_pars_vertex:Vb,color_vertex:Gb,common:Hb,defaultnormal_vertex:Wb,displacementmap_pars_vertex:qb,displacementmap_vertex:Xb,emissivemap_fragment:jb,emissivemap_pars_fragment:Yb,colorspace_fragment:$b,colorspace_pars_fragment:Zb,envmap_fragment:Jb,envmap_common_pars_fragment:Kb,envmap_pars_fragment:Qb,envmap_pars_vertex:ew,envmap_physical_pars_fragment:uw,envmap_vertex:tw,fog_vertex:nw,fog_pars_vertex:iw,fog_fragment:sw,fog_pars_fragment:rw,gradientmap_pars_fragment:ow,lightmap_pars_fragment:aw,lights_lambert_fragment:lw,lights_lambert_pars_fragment:cw,lights_pars_begin:hw,lights_toon_fragment:dw,lights_toon_pars_fragment:pw,lights_phong_fragment:fw,lights_phong_pars_fragment:mw,lights_physical_fragment:gw,lights_physical_pars_fragment:vw,lights_fragment_begin:_w,lights_fragment_maps:yw,lights_fragment_end:xw,lightprobes_pars_fragment:Sw,logdepthbuf_fragment:Mw,logdepthbuf_pars_fragment:bw,logdepthbuf_pars_vertex:ww,logdepthbuf_vertex:Ew,map_fragment:Tw,map_pars_fragment:Aw,map_particle_fragment:Cw,map_particle_pars_fragment:Rw,metalnessmap_fragment:Pw,metalnessmap_pars_fragment:Iw,morphinstance_vertex:Lw,morphcolor_vertex:Nw,morphnormal_vertex:Dw,morphtarget_pars_vertex:Fw,morphtarget_vertex:Bw,normal_fragment_begin:Ow,normal_fragment_maps:Uw,normal_pars_fragment:zw,normal_pars_vertex:kw,normal_vertex:Vw,normalmap_pars_fragment:Gw,clearcoat_normal_fragment_begin:Hw,clearcoat_normal_fragment_maps:Ww,clearcoat_pars_fragment:qw,iridescence_pars_fragment:Xw,opaque_fragment:jw,packing:Yw,premultiplied_alpha_fragment:$w,project_vertex:Zw,dithering_fragment:Jw,dithering_pars_fragment:Kw,roughnessmap_fragment:Qw,roughnessmap_pars_fragment:eE,shadowmap_pars_fragment:tE,shadowmap_pars_vertex:nE,shadowmap_vertex:iE,shadowmask_pars_fragment:sE,skinbase_vertex:rE,skinning_pars_vertex:oE,skinning_vertex:aE,skinnormal_vertex:lE,specularmap_fragment:cE,specularmap_pars_fragment:hE,tonemapping_fragment:uE,tonemapping_pars_fragment:dE,transmission_fragment:pE,transmission_pars_fragment:fE,uv_pars_fragment:mE,uv_pars_vertex:gE,uv_vertex:vE,worldpos_vertex:_E,background_vert:yE,background_frag:xE,backgroundCube_vert:SE,backgroundCube_frag:ME,cube_vert:bE,cube_frag:wE,depth_vert:EE,depth_frag:TE,distance_vert:AE,distance_frag:CE,equirect_vert:RE,equirect_frag:PE,linedashed_vert:IE,linedashed_frag:LE,meshbasic_vert:NE,meshbasic_frag:DE,meshlambert_vert:FE,meshlambert_frag:BE,meshmatcap_vert:OE,meshmatcap_frag:UE,meshnormal_vert:zE,meshnormal_frag:kE,meshphong_vert:VE,meshphong_frag:GE,meshphysical_vert:HE,meshphysical_frag:WE,meshtoon_vert:qE,meshtoon_frag:XE,points_vert:jE,points_frag:YE,shadow_vert:$E,shadow_frag:ZE,sprite_vert:JE,sprite_frag:KE},ye={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Ri={basic:{uniforms:un([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:un([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:un([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:un([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:un([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:un([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:un([ye.points,ye.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:un([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:un([ye.common,ye.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:un([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:un([ye.sprite,ye.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:un([ye.common,ye.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:un([ye.lights,ye.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Ri.physical={uniforms:un([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var ah={r:0,b:0,g:0},QE=new Ge,Iv=new He;function eT(i,e,t,n,s,r){let o=new je(0),a,l,c=s===!0?0:1,h=null,u=0,f=null;function p(v){let m=v.isScene===!0?v.background:null;if(m&&m.isTexture){let g=v.backgroundBlurriness>0;m=e.get(m,g)}return m}function d(v,m){v.getRGB(ah,Hp(i)),t.buffers.color.setClear(ah.r,ah.g,ah.b,m,r)}return{getClearColor:function(){return o},setClearColor:function(v,m=1){o.set(v),c=m,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(o,c)},render:function(v){let m=!1,g=p(v);g===null?d(o,c):g&&g.isColor&&(d(g,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,m){let g=p(m);g&&g.isCubeTexture?(l===void 0&&(l=new Ht(new Xn(1,1,1),new wi({name:"BackgroundCubeMaterial",uniforms:or(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(QE.makeRotationFromEuler(m.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Iv),l.material.toneMapped=rt.getTransfer(g.colorSpace)!==gt,h===g&&u===g.version&&f===i.toneMapping||(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(a===void 0&&(a=new Ht(new oi(2,2),new wi({name:"BackgroundMaterial",uniforms:or(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:no,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=g,a.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,a.material.toneMapped=rt.getTransfer(g.colorSpace)!==gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),a.material.uniforms.uvTransform.value.copy(g.matrix),h===g&&u===g.version&&f===i.toneMapping||(a.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}}}function tT(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let _=[],y=[],x=[];for(let S=0;S<t;S++)_[S]=0,y[S]=0,x[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let _=0,y=g.length;_<y;_++)g[_]=0}function u(g){f(g,0)}function f(g,_){let y=r.newAttributes,x=r.enabledAttributes,S=r.attributeDivisors;y[g]=1,x[g]===0&&(i.enableVertexAttribArray(g),x[g]=1),S[g]!==_&&(i.vertexAttribDivisor(g,_),S[g]=_)}function p(){let g=r.newAttributes,_=r.enabledAttributes;for(let y=0,x=_.length;y<x;y++)_[y]!==g[y]&&(i.disableVertexAttribArray(y),_[y]=0)}function d(g,_,y,x,S,M,T){T===!0?i.vertexAttribIPointer(g,_,y,S,M):i.vertexAttribPointer(g,_,y,x,S,M)}function v(){m(),o=!0,r!==s&&(r=s,a(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(g,_,y,x,S){let M=!1,T=(function(P,L,C,G){let B=G.wireframe===!0,D=n[L.id];D===void 0&&(D={},n[L.id]=D);let z=P.isInstancedMesh===!0?P.id:0,k=D[z];k===void 0&&(k={},D[z]=k);let O=k[C.id];O===void 0&&(O={},k[C.id]=O);let U=O[B];return U===void 0&&(U=c(i.createVertexArray()),O[B]=U),U})(g,x,y,_);r!==T&&(r=T,a(r.object)),M=(function(P,L,C,G){let B=r.attributes,D=L.attributes,z=0,k=C.getAttributes();for(let O in k)if(k[O].location>=0){let U=B[O],q=D[O];if(q===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),U===void 0||U.attribute!==q||q&&U.data!==q.data)return!0;z++}return r.attributesNum!==z||r.index!==G})(g,x,y,S),M&&(function(P,L,C,G){let B={},D=L.attributes,z=0,k=C.getAttributes();for(let O in k)if(k[O].location>=0){let U=D[O];U===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(U=P.instanceColor));let q={};q.attribute=U,U&&U.data&&(q.data=U.data),B[O]=q,z++}r.attributes=B,r.attributesNum=z,r.index=G})(g,x,y,S),S!==null&&e.update(S,i.ELEMENT_ARRAY_BUFFER),(M||o)&&(o=!1,(function(P,L,C,G){h();let B=G.attributes,D=C.getAttributes(),z=L.defaultAttributeValues;for(let k in D){let O=D[k];if(O.location>=0){let U=B[k];if(U===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let q=U.normalized,K=U.itemSize,Z=e.get(U);if(Z===void 0)continue;let pe=Z.buffer,H=Z.type,ue=Z.bytesPerElement,fe=H===i.INT||H===i.UNSIGNED_INT||U.gpuType===$d;if(U.isInterleavedBufferAttribute){let ae=U.data,me=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,ce=U.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let xe=0;xe<O.locationSize;xe++)f(O.location+xe,ae.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let xe=0;xe<O.locationSize;xe++)u(O.location+xe);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let xe=0;xe<O.locationSize;xe++)d(O.location+xe,K/O.locationSize,H,q,me*ue,(ce+K/O.locationSize*xe)*ue,fe)}else{if(U.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)f(O.location+ae,U.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ae=0;ae<O.locationSize;ae++)u(O.location+ae);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ae=0;ae<O.locationSize;ae++)d(O.location+ae,K/O.locationSize,H,q,K*ue,K/O.locationSize*ae*ue,fe)}}else if(z!==void 0){let q=z[k];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(O.location,q);break;case 3:i.vertexAttrib3fv(O.location,q);break;case 4:i.vertexAttrib4fv(O.location,q);break;default:i.vertexAttrib1fv(O.location,q)}}}}p()})(g,_,y,x),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let _=n[g];for(let y in _){let x=_[y];for(let S in x){let M=x[S];for(let T in M)l(M[T].object),delete M[T];delete x[S]}}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let y in _){let x=_[y];for(let S in x){let M=x[S];for(let T in M)l(M[T].object),delete M[T];delete x[S]}}delete n[g.id]},releaseStatesOfObject:function(g){for(let _ in n){let y=n[_],x=g.isInstancedMesh===!0?g.id:0,S=y[x];if(S!==void 0){for(let M in S){let T=S[M];for(let P in T)l(T[P].object),delete T[P];delete S[M]}delete y[x],Object.keys(y).length===0&&delete n[_]}}},releaseStatesOfProgram:function(g){for(let _ in n){let y=n[_];for(let x in y){let S=y[x];if(S[g.id]===void 0)continue;let M=S[g.id];for(let T in M)l(M[T].object),delete M[T];delete S[g.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function nT(i,e,t){let n;this.setMode=function(s){n=s},this.render=function(s,r){i.drawArrays(n,s,r),t.update(r,n,1)},this.renderInstances=function(s,r,o){o!==0&&(i.drawArraysInstanced(n,s,r,o),t.update(r,n,o))},this.renderMultiDraw=function(s,r,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,r,0,o);let a=0;for(let l=0;l<o;l++)a+=r[l];t.update(a,n,1)}}function iT(i,e,t,n){let s;function r(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=r(o);a!==o&&(Be("WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(h){return h===ls||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===Ai&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==ai&&h!==as&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function sT(i){let e=this,t=null,n=0,s=!1,r=!1,o=new bn,a=new He,l={value:null,needsUpdate:!1};function c(h,u,f,p){let d=h!==null?h.length:0,v=null;if(d!==0){if(v=l.value,p!==!0||v===null){let m=f+4*d,g=u.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,y=f;_!==d;++_,y+=4)o.copy(h[_]).applyMatrix4(g,a),o.normal.toArray(v,y),v[y+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,d=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!v)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=r?0:n,_=4*g,y=m.clippingState||null;l.value=y,y=c(p,u,_,f);for(let x=0;x!==_;++x)y[x]=t[x];m.clippingState=y,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=g}}}Iv.set(-1,0,0,0,1,0,0,0,1);var Fa=class extends Dn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xn(5,5,5),r=new wi({name:"CubemapFromEquirect",uniforms:or(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:hn,blending:nr});r.uniforms.tEquirect.value=t;let o=new Ht(s,r),a=t.minFilter;return t.minFilter===Ns&&(t.minFilter=jn),new eo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var rT=new R,oT=new je,ch=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new eo(1,10,null),this._boxMesh=new Ht(new Xn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=rT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(oT));let m=new eo(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uv(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,zp(e))}_fromTexture(e,t){e.mapping===Pa||e.mapping===so?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=hv(e,!1,!1),n=Math.log2(e)-3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=hv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Pa||e.mapping===so?(this._cubemapMaterial===null&&(this._cubemapMaterial=dv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=uv()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=aT(),this._integrationMaterial=lT());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/16);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-3)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=cT());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function hv(i,e,t){return new Fa(i,{minFilter:Ns,generateMipmaps:e,type:Ai,colorSpace:rh,depthBuffer:t})}function Ba(i,e,t){return new wi({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:hn,blending:nr,depthTest:!1,depthWrite:!1})}function aT(){return Ba("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function lT(){return Ba("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function cT(){return Ba("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function uv(){return Ba("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function dv(){return Ba("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hT(i){let e=new WeakMap,t=new WeakMap,n=null;function s(a,l){return l===$c?a.mapping=Pa:l===Zc&&(a.mapping=so),a}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(a,l=!1){return a==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===$c||h===Zc,f=h===Pa||h===so;if(u||f){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new ch(i)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return u&&v&&v.height>0||f&&v&&(function(m){let g=0,_=6;for(let y=0;y<_;y++)m[y]!==void 0&&g++;return g===_})(v)?(n===null&&(n=new ch(i)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",o),p.texture):null}}}return c})(a):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===$c||h===Zc){if(e.has(c))return s(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new Fa(u.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",r),s(f.texture,c.mapping)}return null}}}return c})(a)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function uT(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&Qo("WebGLRenderer: "+n+" extension not supported."),s}}}function dT(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(h=>delete s[h]);function a(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",a),delete s[h.id],o.unregister(h);let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,p=0;if(f===void 0)return;let d=u!==null?u.array.length:f.array.length/3-1,v=new(f.count>=65535?la:aa)(6*Math.ceil(d/3),1),m=v.array;if(u!==null){let _=u.array;p=u.version;for(let y=0,x=0;y<d;y+=3){let S=_[y+0],M=_[y+1],T=_[y+2];m[x++]=S,m[x++]=M,m[x++]=M,m[x++]=T,m[x++]=T,m[x++]=S}}else{p=f.version;for(let _=0,y=0;_<d;_+=3){let x=_+0,S=_+1,M=_+2;m[y++]=x,m[y++]=S,m[y++]=S,m[y++]=M,m[y++]=M,m[y++]=x}}v.version=p;let g=r.get(h);g&&e.remove(g),r.set(h,v)}return{get:function(h,u){return s[u.id]!==void 0||(u.addEventListener("dispose",a),s[u.id]=new WeakRef(u),o.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)},dispose:function(){for(let h in s){let u=s[h].deref();u!==void 0&&l(u)}}}}function pT(i,e,t){let n,s,r;this.setMode=function(o){n=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,a){i.drawElements(n,a,s,o*r),t.update(a,n,1)},this.renderInstances=function(o,a,l){l!==0&&(i.drawElementsInstanced(n,a,s,o*r,l),t.update(a,n,l))},this.renderMultiDraw=function(o,a,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,s,o,0,l);let c=0;for(let h=0;h<l;h++)c+=a[h];t.update(c,n,1)}}function fT(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,s){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=s*(t/3);break;case i.LINES:e.lines+=s*(t/2);break;case i.LINE_STRIP:e.lines+=s*(t-1);break;case i.LINE_LOOP:e.lines+=s*t;break;case i.POINTS:e.points+=s*t;break;default:ze("WebGLInfo: Unknown draw mode:",n)}}}}function mT(i,e,t){let n=new WeakMap,s=new mt;return{update:function(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],_=0;f===!0&&(_=1),p===!0&&(_=2),d===!0&&(_=3);let y=o.attributes.position.count*_,x=1;y>e.maxTextureSize&&(x=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let S=new Float32Array(y*x*4*h),M=new ra(S,y,x,h);M.type=as,M.needsUpdate=!0;let T=4*_;for(let P=0;P<h;P++){let L=v[P],C=m[P],G=g[P],B=y*x*4*P;for(let D=0;D<L.count;D++){let z=D*T;f===!0&&(s.fromBufferAttribute(L,D),S[B+z+0]=s.x,S[B+z+1]=s.y,S[B+z+2]=s.z,S[B+z+3]=0),p===!0&&(s.fromBufferAttribute(C,D),S[B+z+4]=s.x,S[B+z+5]=s.y,S[B+z+6]=s.z,S[B+z+7]=0),d===!0&&(s.fromBufferAttribute(G,D),S[B+z+8]=s.x,S[B+z+9]=s.y,S[B+z+10]=s.z,S[B+z+11]=G.itemSize===4?s.w:1)}}u={count:h,texture:M,size:new de(y,x)},n.set(o,u),o.addEventListener("dispose",function P(){M.dispose(),n.delete(o),o.removeEventListener("dispose",P)})}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let d=0;d<l.length;d++)f+=l[d];let p=o.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function gT(i,e,t,n,s){let r=new WeakMap;function o(a){let l=a.target;l.removeEventListener("dispose",o),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(a){let l=s.render.frame,c=a.geometry,h=e.get(a,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),r.get(a)!==l&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,l))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h},dispose:function(){r=new WeakMap}}}var vT={[Gd]:"LINEAR_TONE_MAPPING",[Hd]:"REINHARD_TONE_MAPPING",[Wd]:"CINEON_TONE_MAPPING",[qd]:"ACES_FILMIC_TONE_MAPPING",[jd]:"AGX_TONE_MAPPING",[Yd]:"NEUTRAL_TONE_MAPPING",[Xd]:"CUSTOM_TONE_MAPPING"};function _T(i,e,t,n,s,r){let o=new Dn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new St;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let u=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ht(h,u),p=new qc(-1,1,1,-1,0,1),d,v=null,m=null,g=!1,_=null,y=[],x=!1;this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),l!==null&&l.setSize(S,M);for(let T=0;T<y.length;T++){let P=y[T];P.setSize&&P.setSize(S,M)}},this.setEffects=function(S){y=S,x=y.length>0&&y[0].isRenderPass===!0;let M=o.width,T=o.height;y.length>0&&a===null&&(a=new Dn(M,T,{type:Ai,depthBuffer:!1,stencilBuffer:!1}),l=new Dn(M,T,{type:Ai,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&y.some(L=>L.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new rs(M,T),r===!0&&(c.format=Fs,c.type=ir)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let L=0;L<y.length;L++){let C=y[L];C.setSize&&C.setSize(M,T),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,M){if(g||S.toneMapping===Ti&&y.length===0)return!1;if(_=M,M!==null){let T=M.width,P=M.height;o.width===T&&o.height===P||this.setSize(T,P)}return x===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=Ti,!0},this.hasRenderPass=function(){return x},this.end=function(S,M){S.toneMapping=d,g=!0;let T=o,P=a;for(let L=0;L<y.length;L++){let C=y[L];C.enabled!==!1&&(C.render(S,P,T,M),C.needsSwap!==!1&&(T=P,P=P===a?l:a))}if(v!==S.outputColorSpace||m!==S.toneMapping){v=S.outputColorSpace,m=S.toneMapping,u.defines={},rt.getTransfer(v)===gt&&(u.defines.SRGB_TRANSFER="");let L=vT[m];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(_),S.render(f,p),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Lv=new yn,Nv=new rs(1,1),Dv=new ma(1),Fv=new ra,Bv=new uc,Ov=new fa,pv=[],fv=[],mv=new Float32Array(16),gv=new Float32Array(9),vv=new Float32Array(4);function co(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=pv[s];if(r===void 0&&(r=new Float32Array(s),pv[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function Wt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function qt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function uh(i,e){let t=fv[e];t===void 0&&(t=new Int32Array(e),fv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function yT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function xT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2fv(this.addr,e),qt(t,e)}}function ST(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Wt(t,e))return;i.uniform3fv(this.addr,e),qt(t,e)}}function MT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4fv(this.addr,e),qt(t,e)}}function bT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;vv.set(n),i.uniformMatrix2fv(this.addr,!1,vv),qt(t,n)}}function wT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;gv.set(n),i.uniformMatrix3fv(this.addr,!1,gv),qt(t,n)}}function ET(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Wt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Wt(t,n))return;mv.set(n),i.uniformMatrix4fv(this.addr,!1,mv),qt(t,n)}}function TT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function AT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2iv(this.addr,e),qt(t,e)}}function CT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3iv(this.addr,e),qt(t,e)}}function RT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4iv(this.addr,e),qt(t,e)}}function PT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function IT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Wt(t,e))return;i.uniform2uiv(this.addr,e),qt(t,e)}}function LT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Wt(t,e))return;i.uniform3uiv(this.addr,e),qt(t,e)}}function NT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Wt(t,e))return;i.uniform4uiv(this.addr,e),qt(t,e)}}function dh(i){return i.version===0&&(i.compareFunction=Fp,i.needsUpdate=!0),i}function DT(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_2D_SHADOW?dh(Nv):Lv,t.setTexture2D(e||r,s)}function FT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Bv,s)}function BT(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_CUBE_SHADOW?dh(Dv):Ov,t.setTextureCube(e||r,s)}function OT(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Fv,s)}function UT(i){switch(i){case 5126:return yT;case 35664:return xT;case 35665:return ST;case 35666:return MT;case 35674:return bT;case 35675:return wT;case 35676:return ET;case 5124:case 35670:return TT;case 35667:case 35671:return AT;case 35668:case 35672:return CT;case 35669:case 35673:return RT;case 5125:return PT;case 36294:return IT;case 36295:return LT;case 36296:return NT;case 35678:case 36198:case 36298:case 36306:case 35682:return DT;case 35679:case 36299:case 36307:return FT;case 35680:case 36300:case 36308:case 36293:return BT;case 36289:case 36303:case 36311:case 36292:return OT}}function zT(i,e){i.uniform1fv(this.addr,e)}function kT(i,e){let t=co(e,this.size,2);i.uniform2fv(this.addr,t)}function VT(i,e){let t=co(e,this.size,3);i.uniform3fv(this.addr,t)}function GT(i,e){let t=co(e,this.size,4);i.uniform4fv(this.addr,t)}function HT(i,e){let t=co(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function WT(i,e){let t=co(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function qT(i,e){let t=co(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function XT(i,e){i.uniform1iv(this.addr,e)}function jT(i,e){i.uniform2iv(this.addr,e)}function YT(i,e){i.uniform3iv(this.addr,e)}function $T(i,e){i.uniform4iv(this.addr,e)}function ZT(i,e){i.uniform1uiv(this.addr,e)}function JT(i,e){i.uniform2uiv(this.addr,e)}function KT(i,e){i.uniform3uiv(this.addr,e)}function QT(i,e){i.uniform4uiv(this.addr,e)}function eA(i,e,t){let n=this.cache,s=e.length,r=uh(t,s),o;Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r)),o=this.type===i.SAMPLER_2D_SHADOW?dh(Nv):Lv;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function tA(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Bv,r[o])}function nA(i,e,t){let n=this.cache,s=e.length,r=uh(t,s),o;Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r)),o=this.type===i.SAMPLER_CUBE_SHADOW?dh(Dv):Ov;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function iA(i,e,t){let n=this.cache,s=e.length,r=uh(t,s);Wt(n,r)||(i.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Fv,r[o])}function sA(i){switch(i){case 5126:return zT;case 35664:return kT;case 35665:return VT;case 35666:return GT;case 35674:return HT;case 35675:return WT;case 35676:return qT;case 5124:case 35670:return XT;case 35667:case 35671:return jT;case 35668:case 35672:return YT;case 35669:case 35673:return $T;case 5125:return ZT;case 36294:return JT;case 36295:return KT;case 36296:return QT;case 35678:case 36198:case 36298:case 36306:case 35682:return eA;case 35679:case 36299:case 36307:return tA;case 35680:case 36300:case 36308:case 36293:return nA;case 36289:case 36303:case 36311:case 36292:return iA}}var Qp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=UT(t.type)}},ef=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=sA(t.type)}},tf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Jp=/(\w+)(\])?(\[|\.)?/g;function _v(i,e){i.seq.push(e),i.map[e.id]=e}function rA(i,e,t){let n=i.name,s=n.length;for(Jp.lastIndex=0;;){let r=Jp.exec(n),o=Jp.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===s){_v(t,c===void 0?new Qp(a,i,e):new ef(a,i,e));break}{let h=t.map[a];h===void 0&&(h=new tf(a),_v(t,h)),t=h}}}var lo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o);rA(a,e.getUniformLocation(t,a.name),this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function yv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var oA=0;function aA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var xv=new He;function lA(i){rt._getMatrix(xv,rt.workingColorSpace,i);let e=`mat3( ${xv.elements.map(t=>t.toFixed(4))} )`;switch(rt.getTransfer(i)){case Lp:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Sv(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+aA(i.getShaderSource(e),o)}return s}function cA(i,e){let t=lA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var hA={[Gd]:"Linear",[Hd]:"Reinhard",[Wd]:"Cineon",[qd]:"ACESFilmic",[jd]:"AgX",[Yd]:"Neutral",[Xd]:"Custom"};function uA(i,e){let t=hA[e];return t===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lh=new R;function dA(){return rt.getLuminanceCoefficients(lh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${lh.x.toFixed(4)}, ${lh.y.toFixed(4)}, ${lh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Da).join(`
`)}function fA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function mA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Da(i){return i!==""}function Mv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function bv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var gA=/^[ \t]*#include +<([\w\d./]+)>/gm;function nf(i){return i.replace(gA,vA)}function vA(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return nf(t)}var _A=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wv(i){return i.replace(_A,yA)}function yA(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ev(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var xA={[Ca]:"SHADOWMAP_TYPE_PCF",[to]:"SHADOWMAP_TYPE_VSM"};function SA(i){return xA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var MA={[so]:"ENVMAP_MODE_REFRACTION"};function bA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":MA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wA={[Lg]:"ENVMAP_BLENDING_MULTIPLY",[Ng]:"ENVMAP_BLENDING_MIX",[Dg]:"ENVMAP_BLENDING_ADD"};function EA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wA[i.combine]||"ENVMAP_BLENDING_NONE"}function TA(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=SA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=bA(t),u=EA(t),f=pA(t),p=fA(r),d=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Da).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Da).join(`
`),m.length>0&&(m+=`
`)):(v=[Ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Da).join(`
`),m=[Ev(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ti?"#define TONE_MAPPING":"",t.toneMapping!==Ti?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Ti?uA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,cA("linearToOutputTexel",t.outputColorSpace),dA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Da).join(`
`)),o=nf(o),o=Mv(o,t),o=bv(o,t),a=nf(a),a=Mv(a,t),a=bv(a,t),o=wv(o),a=wv(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Bp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+o,y=g+m+a,x=yv(s,s.VERTEX_SHADER,_),S=yv(s,s.FRAGMENT_SHADER,y);function M(C){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",z=G.trim(),k=B.trim(),O=D.trim(),U=!0,q=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,S);else{let K=Sv(s,x,"vertex"),Z=Sv(s,S,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+K+`
`+Z)}else z!==""?Be("WebGLProgram: Program Info Log:",z):k!==""&&O!==""||(q=!1);q&&(C.diagnostics={runnable:U,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(x),s.deleteShader(S),T=new lo(s,d),P=mA(s,d)}let T,P;s.attachShader(d,x),s.attachShader(d,S),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d),this.getUniforms=function(){return T===void 0&&M(this),T},this.getAttributes=function(){return P===void 0&&M(this),P};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(d,37297)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=oA++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=S,this}var AA=0,sf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rf(e),t.set(e,n)),n}},rf=class{constructor(e){this.id=AA++,this.code=e,this.usedTimes=0}};function CA(i){return i===sr||i===ih||i===sh}function RA(i,e,t,n,s,r){let o=new Xr,a=new sf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,m,g,_,y){let x=g.fog,S=_.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?g.environment:null,T=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,P=e.get(d.envMap||M,T),L=f[d.type],C=n.precision;d.precision!==null&&(C=n.getMaxPrecision(d.precision),C!==d.precision&&Be("WebGLProgram.getParameters:",d.precision,"not supported, using",C,"instead."));let G=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,B=G!==void 0?G.length:0,D,z,k,O,U=0;if(S.morphAttributes.position!==void 0&&(U=1),S.morphAttributes.normal!==void 0&&(U=2),S.morphAttributes.color!==void 0&&(U=3),L){let Nt=Ri[L];D=Nt.vertexShader,z=Nt.fragmentShader}else{D=d.vertexShader,z=d.fragmentShader;let Nt=a.getVertexShaderStage(d),an=a.getFragmentShaderStage(d);a.update(d,Nt,an),k=Nt.id,O=an.id}let q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),Z=_.isInstancedMesh===!0,pe=_.isBatchedMesh===!0,H=!!d.map,ue=!!d.matcap,fe=!!P,ae=fe&&P.isPMREMTexture===!0,me=!!d.aoMap,ce=!!d.lightMap,xe=!!d.bumpMap&&d.wireframe===!1,_e=!!d.normalMap,ne=!!d.displacementMap,Y=!!d.emissiveMap,se=!!d.metalnessMap,I=!!d.roughnessMap,te=d.anisotropy>0,E=d.clearcoat>0,b=d.diffuseRoughness>0,N=d.dispersion>0,j=d.retroreflectivity>0,X=d.iridescence>0,Q=d.sheen>0,oe=d.transmission>0,F=te&&!!d.anisotropyMap,re=E&&!!d.clearcoatMap,ve=E&&!!d.clearcoatNormalMap,Me=E&&!!d.clearcoatRoughnessMap,he=b&&!!d.diffuseRoughnessMap,qe=X&&!!d.iridescenceMap,we=X&&!!d.iridescenceThicknessMap,Ce=Q&&!!d.sheenColorMap,pt=Q&&!!d.sheenRoughnessMap,ot=!!d.specularMap,Se=!!d.specularColorMap,De=!!d.specularIntensityMap,Je=oe&&!!d.transmissionMap,Lt=oe&&!!d.thicknessMap,ft=!!d.gradientMap,Tt=!!d.alphaMap,At=d.alphaTest>0,Pe=!!d.alphaHash,nt=!!d.extensions,tt=Ti;d.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(tt=i.toneMapping));let on=ae?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Zt={shaderID:L,shaderType:d.type,shaderName:d.name,vertexShader:D,fragmentShader:z,defines:d.defines,customVertexShaderID:k,customFragmentShaderID:O,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:C,batching:pe,batchingColor:pe&&_._colorsTexture!==null,instancing:Z,instancingColor:Z&&_.instanceColor!==null,instancingMorph:Z&&_.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:rt.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:H,matcap:ue,envMap:fe,envMapMode:fe&&P.mapping,envMapPMREM:ae,envMapMaxLod:ae?on.length-1:null,envMapSize:ae?on[0].width:null,aoMap:me,lightMap:ce,bumpMap:xe,normalMap:_e,displacementMap:ne,emissiveMap:Y,normalMapObjectSpace:_e&&d.normalMapType===qg,normalMapTangentSpace:_e&&d.normalMapType===Ip,packedNormalMap:_e&&d.normalMapType===Ip&&CA(d.normalMap.format),metalnessMap:se,roughnessMap:I,anisotropy:te,anisotropyMap:F,clearcoat:E,clearcoatMap:re,clearcoatNormalMap:ve,clearcoatRoughnessMap:Me,diffuseRoughness:b,diffuseRoughnessMap:he,dispersion:N,retroreflection:j,iridescence:X,iridescenceMap:qe,iridescenceThicknessMap:we,sheen:Q,sheenColorMap:Ce,sheenRoughnessMap:pt,specularMap:ot,specularColorMap:Se,specularIntensityMap:De,transmission:oe,transmissionMap:Je,thicknessMap:Lt,gradientMap:ft,opaque:d.transparent===!1&&d.blending===Ra&&d.alphaToCoverage===!1,alphaMap:Tt,alphaTest:At,alphaHash:Pe,combine:d.combine,mapUv:H&&p(d.map.channel),aoMapUv:me&&p(d.aoMap.channel),lightMapUv:ce&&p(d.lightMap.channel),bumpMapUv:xe&&p(d.bumpMap.channel),normalMapUv:_e&&p(d.normalMap.channel),displacementMapUv:ne&&p(d.displacementMap.channel),emissiveMapUv:Y&&p(d.emissiveMap.channel),metalnessMapUv:se&&p(d.metalnessMap.channel),roughnessMapUv:I&&p(d.roughnessMap.channel),anisotropyMapUv:F&&p(d.anisotropyMap.channel),clearcoatMapUv:re&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:qe&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:pt&&p(d.sheenRoughnessMap.channel),specularMapUv:ot&&p(d.specularMap.channel),specularColorMapUv:Se&&p(d.specularColorMap.channel),specularIntensityMapUv:De&&p(d.specularIntensityMap.channel),transmissionMapUv:Je&&p(d.transmissionMap.channel),thicknessMapUv:Lt&&p(d.thicknessMap.channel),alphaMapUv:Tt&&p(d.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(_e||te),vertexNormals:!!S.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!S.attributes.uv&&(H||Tt),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||S.attributes.normal===void 0&&_e===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:U,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:y.filter(Nt=>Nt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:tt,decodeVideoTexture:H&&d.map.isVideoTexture===!0&&rt.getTransfer(d.map.colorSpace)===gt,decodeVideoTextureEmissive:Y&&d.emissiveMap.isVideoTexture===!0&&rt.getTransfer(d.emissiveMap.colorSpace)===gt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ei,flipSided:d.side===hn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:nt&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(nt&&d.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return Zt.vertexUv1s=l.has(1),Zt.vertexUv2s=l.has(2),Zt.vertexUv3s=l.has(3),l.clear(),Zt},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let m in d.defines)v.push(m),v.push(d.defines[m]);return d.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapPMREM),m.push(g.envMapMaxLod),m.push(g.envMapSize),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.diffuseRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.numSunLights),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numSunLightShadows),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.numLightProbeGrids),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(v,d),(function(m,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.diffuseRoughness&&o.enable(25),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),m.push(o.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],m;if(v){let g=Ri[v];m=av.clone(g.uniforms)}else m=d.uniforms;return m},acquireProgram:function(d,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new TA(i,v,d,s),c.push(m),h.set(v,m)),m},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){a.remove(d)},programs:c,dispose:function(){a.dispose()}}}function PA(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function IA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Tv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Av(){let i=[],e=0,t=[],n=[],s=[];function r(a){let l=0;return a.isInstancedMesh&&(l+=2),a.isSkinnedMesh&&(l+=1),l}function o(a,l,c,h,u,f){let p=i[e];return p===void 0?(p={id:a.id,object:a,geometry:l,material:c,materialVariant:r(a),groupOrder:h,renderOrder:a.renderOrder,z:u,group:f},i[e]=p):(p.id=a.id,p.object=a,p.geometry=l,p.material=c,p.materialVariant=r(a),p.groupOrder=h,p.renderOrder=a.renderOrder,p.z=u,p.group=f),e++,p}return{opaque:t,transmissive:n,transparent:s,init:function(){e=0,t.length=0,n.length=0,s.length=0},push:function(a,l,c,h,u,f,p){p.reversedDepth===!0&&(u=-u);let d=o(a,l,c,h,u,f);c.transmission>0?n.push(d):c.transparent===!0?s.push(d):t.push(d)},unshift:function(a,l,c,h,u,f){let p=o(a,l,c,h,u,f);c.transmission>0?n.unshift(p):c.transparent===!0?s.unshift(p):t.unshift(p)},finish:function(){for(let a=e,l=i.length;a<l;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,l){t.length>1&&t.sort(a||IA),n.length>1&&n.sort(l||Tv),s.length>1&&s.sort(l||Tv)}}}function LA(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),s;return n===void 0?(s=new Av,i.set(e,[s])):t>=n.length?(s=new Av,n.push(s)):s=n[t],s},dispose:function(){i=new WeakMap}}}function NA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new je};break;case"SpotLight":t={position:new R,direction:new R,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new R,halfWidth:new R,halfHeight:new R}}return i[e.id]=t,t}}}function DA(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var FA=0;function BA(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function OA(i){let e=new NA,t=DA(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new R);let s=new R,r=new Ge,o=new Ge;return{setup:function(a){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,f=0,p=0,d=0,v=0,m=0,g=0,_=0,y=0,x=0,S=0,M=0,T=0,P=0;a.sort(BA);for(let C=0,G=a.length;C<G;C++){let B=a[C],D=B.color,z=B.intensity,k=B.distance,O=null;if(B.shadow&&B.shadow.map&&(O=B.shadow.map.texture.format===sr?B.shadow.map.texture:B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)l+=D.r*z,c+=D.g*z,h+=D.b*z;else if(B.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(B.sh.coefficients[U],z);P++}else if(B.isSunLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let q=B.shadow,K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[f]=K,n.sunShadowMap[f]=O;let Z=q.getViewportCount();for(let pe=0;pe<Z;pe++)n.sunShadowMatrix[p+pe]=q.getMatrix(pe),n.sunShadowCascade[p+pe]=q._cascadeData[pe];p+=Z,f++}n.sun[u]=U,u++}else if(B.isDirectionalLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let q=B.shadow,K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=B.shadow.matrix,y++}n.directional[d]=U,d++}else if(B.isSpotLight){let U=e.get(B);U.position.setFromMatrixPosition(B.matrixWorld),U.color.copy(D).multiplyScalar(z),U.distance=k,U.coneCos=Math.cos(B.angle),U.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),U.decay=B.decay,n.spot[m]=U;let q=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,q.updateMatrices(B),B.castShadow&&T++),n.spotLightMatrix[m]=q.matrix,B.castShadow){let K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.spotShadow[m]=K,n.spotShadowMap[m]=O,S++}m++}else if(B.isRectAreaLight){let U=e.get(B);U.color.copy(D).multiplyScalar(z),U.halfWidth.set(.5*B.width,0,0),U.halfHeight.set(0,.5*B.height,0),n.rectArea[g]=U,g++}else if(B.isPointLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),U.distance=B.distance,U.decay=B.decay,B.castShadow){let q=B.shadow,K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=B.shadow.matrix,x++}n.point[v]=U,v++}else if(B.isHemisphereLight){let U=e.get(B);U.skyColor.copy(B.color).multiplyScalar(z),U.groundColor.copy(B.groundColor).multiplyScalar(z),n.hemi[_]=U,_++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ye.LTC_FLOAT_1,n.rectAreaLTC2=ye.LTC_FLOAT_2):(n.rectAreaLTC1=ye.LTC_HALF_1,n.rectAreaLTC2=ye.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let L=n.hash;L.sunLength===u&&L.directionalLength===d&&L.pointLength===v&&L.spotLength===m&&L.rectAreaLength===g&&L.hemiLength===_&&L.numSunShadows===f&&L.numDirectionalShadows===y&&L.numPointShadows===x&&L.numSpotShadows===S&&L.numSpotMaps===M&&L.numLightProbes===P||(n.sun.length=u,n.directional.length=d,n.spot.length=m,n.rectArea.length=g,n.point.length=v,n.hemi.length=_,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,L.sunLength=u,L.directionalLength=d,L.pointLength=v,L.spotLength=m,L.rectAreaLength=g,L.hemiLength=_,L.numSunShadows=f,L.numDirectionalShadows=y,L.numPointShadows=x,L.numSpotShadows=S,L.numSpotMaps=M,L.numLightProbes=P,n.version=FA++)},setupView:function(a,l){let c=0,h=0,u=0,f=0,p=0,d=0,v=l.matrixWorldInverse;for(let m=0,g=a.length;m<g;m++){let _=a[m];if(_.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),c++}else if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),h++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),f++}else if(_.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),o.identity(),r.copy(_.matrixWorld),r.premultiply(v),o.extractRotation(r),y.halfWidth.set(.5*_.width,0,0),y.halfHeight.set(0,.5*_.height,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(_.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),u++}else if(_.isHemisphereLight){let y=n.hemi[d];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),d++}}},state:n}}function Cv(i){let e=new OA(i),t=[],n=[],s=[],r={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(o){r.camera=o,t.length=0,n.length=0,s.length=0},state:r,setupLights:function(){e.setup(t),s.sort((o,a)=>o.priority-a.priority||o.id-a.id)},setupLightsView:function(o){e.setupView(t,o)},pushLight:function(o){o.isLightProbeGrid?s.push(o):t.push(o)},pushShadow:function(o){n.push(o)}}}function UA(i){let e=new WeakMap;return{get:function(t,n=0){let s=e.get(t),r;return s===void 0?(r=new Cv(i),e.set(t,[r])):n>=s.length?(r=new Cv(i),s.push(r)):r=s[n],r},dispose:function(){e=new WeakMap}}}var zA=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,kA=`uniform sampler2D shadow_pass;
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
}`,VA=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],GA=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],Rv=new Ge,Na=new R,Kp=new R;function HA(i,e,t){let n=new Cs,s=new de,r=new de,o=new mt,a=new Nc,l=new Dc,c={},h=t.maxTextureSize,u={[no]:hn,[hn]:no,[Ei]:Ei},f=new wi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:zA,fragmentShader:kA}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new St;d.setAttribute("position",new Wn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ht(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ca;let g=this.type;function _(M,T){let P=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Dn(s.x,s.y,{format:sr,type:Ai}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,P,p,v,null)}function y(M,T,P,L){let C=null,G=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)C=G;else if(C=P.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let B=C.uuid,D=T.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let k=z[D];k===void 0&&(k=C.clone(),z[D]=k,T.addEventListener("dispose",S)),C=k}return C.visible=T.visible,C.wireframe=T.wireframe,C.side=L===to?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:u[T.side],C.alphaMap=T.alphaMap,C.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,C.map=T.map,C.clipShadows=T.clipShadows,C.clippingPlanes=T.clippingPlanes,C.clipIntersection=T.clipIntersection,C.displacementMap=T.displacementMap,C.displacementScale=T.displacementScale,C.displacementBias=T.displacementBias,C.wireframeLinewidth=T.wireframeLinewidth,C.linewidth=T.linewidth,P.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(i.properties.get(C).light=P),C}function x(M,T,P,L,C,G){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&G===to)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let D=e.update(M),z=M.material;if(Array.isArray(z)){let k=D.groups;for(let O=0,U=k.length;O<U;O++){let q=k[O],K=z[q.materialIndex];if(K&&K.visible){let Z=y(M,K,L,G);M.onBeforeShadow(i,M,T,P,D,Z,q),i.renderBufferDirect(P,null,D,Z,M,q),M.onAfterShadow(i,M,T,P,D,Z,q)}}}else if(z.visible){let k=y(M,z,L,G);M.onBeforeShadow(i,M,T,P,D,k,null),i.renderBufferDirect(P,null,D,k,M,null),M.onAfterShadow(i,M,T,P,D,k,null)}}let B=M.children;for(let D=0,z=B.length;D<z;D++)x(B[D],T,P,L,C,G)}function S(M){M.target.removeEventListener("dispose",S);for(let T in c){let P=c[T],L=M.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}this.render=function(M,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===ug&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ca);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),B=i.state;B.setBlending(nr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=g!==this.type;D&&T.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=M.length;z<k;z++){let O=M[z],U=O.shadow;if(U===void 0){Be("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let q=U.getFrameExtents();s.multiply(q),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,U.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=K,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===to){if(O.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Dn(s.x,s.y,{format:sr,type:Ai,minFilter:jn,magFilter:jn,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new rs(s.x,s.y,as),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=ro,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ls,U.map.depthTexture.magFilter=Ls}else O.isPointLight?(U.map=new Fa(s.x),U.map.depthTexture=new ma(s.x,Ds)):(U.map=new Dn(s.x,s.y),U.map.depthTexture=new rs(s.x,s.y,Ds)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=ro,this.type===Ca?(U.map.depthTexture.compareFunction=K?Dp:Np,U.map.depthTexture.minFilter=jn,U.map.depthTexture.magFilter=jn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Ls,U.map.depthTexture.magFilter=Ls);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===s.x&&U.map.height===s.y||U.map.setSize(s.x,s.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,P);let pe=4294967294&U.camera.layers.mask?U.camera.layers:P.layers;for(let H=0;H<Z;H++){let ue=U.getCamera(H);if(O.isPointLight){let fe=U.camera,ae=U.matrix,me=O.distance||fe.far;me!==fe.far&&(fe.far=me,fe.updateProjectionMatrix()),Na.setFromMatrixPosition(O.matrixWorld),fe.position.copy(Na),Kp.copy(fe.position),Kp.add(VA[H]),fe.up.copy(GA[H]),fe.lookAt(Kp),fe.updateMatrixWorld(),ae.makeTranslation(-Na.x,-Na.y,-Na.z),Rv.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Rv,fe.coordinateSystem,fe.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,H),i.clear();else{H===0&&(i.setRenderTarget(U.map),i.clear());let fe=U.getViewport(H);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),B.viewport(o)}n=U.getFrustum(H),x(T,P,ue,O,pe,this.type)}U.isPointLightShadow!==!0&&this.type===to&&_(U,P),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,G)}}function WA(i,e){let t=new function(){let I=!1,te=new mt,E=null,b=new mt(0,0,0,0);return{setMask:function(N){E===N||I||(i.colorMask(N,N,N,N),E=N)},setLocked:function(N){I=N},setClear:function(N,j,X,Q,oe){oe===!0&&(N*=Q,j*=Q,X*=Q),te.set(N,j,X,Q),b.equals(te)===!1&&(i.clearColor(N,j,X,Q),b.copy(te))},reset:function(){I=!1,E=null,b.set(-1,0,0,0)}}},n=new function(){let I=!1,te=!1,E=null,b=null,N=null;return{setReversed:function(j){if(te!==j){let X=e.get("EXT_clip_control");j?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),te=j;let Q=N;N=null,this.setClear(Q)}},getReversed:function(){return te},setTest:function(j){j?ae(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(j){E===j||I||(i.depthMask(j),E=j)},setFunc:function(j){if(te&&(j=ev[j]),b!==j){switch(j){case Fd:i.depthFunc(i.NEVER);break;case Bd:i.depthFunc(i.ALWAYS);break;case Od:i.depthFunc(i.LESS);break;case Yc:i.depthFunc(i.LEQUAL);break;case Ud:i.depthFunc(i.EQUAL);break;case zd:i.depthFunc(i.GEQUAL);break;case kd:i.depthFunc(i.GREATER);break;case Vd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}b=j}},setLocked:function(j){I=j},setClear:function(j){N!==j&&(N=j,te&&(j=1-j),i.clearDepth(j))},reset:function(){I=!1,E=null,b=null,N=null,te=!1}}},s=new function(){let I=!1,te=null,E=null,b=null,N=null,j=null,X=null,Q=null,oe=null;return{setTest:function(F){I||(F?ae(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(F){te===F||I||(i.stencilMask(F),te=F)},setFunc:function(F,re,ve){E===F&&b===re&&N===ve||(i.stencilFunc(F,re,ve),E=F,b=re,N=ve)},setOp:function(F,re,ve){j===F&&X===re&&Q===ve||(i.stencilOp(F,re,ve),j=F,X=re,Q=ve)},setLocked:function(F){I=F},setClear:function(F){oe!==F&&(i.clearStencil(F),oe=F)},reset:function(){I=!1,te=null,E=null,b=null,N=null,j=null,X=null,Q=null,oe=null}}},r={},o=new WeakMap,a={},l={},c={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,_=null,y=null,x=null,S=new je(0,0,0),M=0,T=!1,P=null,L=null,C=null,G=null,B=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=k>=2);let U=null,q={},K=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),pe=new mt().fromArray(K),H=new mt().fromArray(Z);function ue(I,te,E,b){let N=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<E;X++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(te+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return j}let fe={};function ae(I){a[I]!==!0&&(i.enable(I),a[I]=!0)}function me(I){a[I]!==!1&&(i.disable(I),a[I]=!1)}fe[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),s.setClear(0),ae(i.DEPTH_TEST),n.setFunc(Yc),ne(!1),Y(Id),ae(i.CULL_FACE),_e(nr);let ce={[io]:i.FUNC_ADD,[pg]:i.FUNC_SUBTRACT,[fg]:i.FUNC_REVERSE_SUBTRACT};ce[mg]=i.MIN,ce[gg]=i.MAX;let xe={[vg]:i.ZERO,[_g]:i.ONE,[yg]:i.SRC_COLOR,[Sg]:i.SRC_ALPHA,[Ag]:i.SRC_ALPHA_SATURATE,[Eg]:i.DST_COLOR,[bg]:i.DST_ALPHA,[xg]:i.ONE_MINUS_SRC_COLOR,[Mg]:i.ONE_MINUS_SRC_ALPHA,[Tg]:i.ONE_MINUS_DST_COLOR,[wg]:i.ONE_MINUS_DST_ALPHA,[Cg]:i.CONSTANT_COLOR,[Rg]:i.ONE_MINUS_CONSTANT_COLOR,[Pg]:i.CONSTANT_ALPHA,[Ig]:i.ONE_MINUS_CONSTANT_ALPHA};function _e(I,te,E,b,N,j,X,Q,oe,F){if(I!==nr){if(p===!1&&(ae(i.BLEND),p=!0),I===dg)N=N||te,j=j||E,X=X||b,te===v&&N===_||(i.blendEquationSeparate(ce[te],ce[N]),v=te,_=N),E===m&&b===g&&j===y&&X===x||(i.blendFuncSeparate(xe[E],xe[b],xe[j],xe[X]),m=E,g=b,y=j,x=X),Q.equals(S)!==!1&&oe===M||(i.blendColor(Q.r,Q.g,Q.b,oe),S.copy(Q),M=oe),d=I,T=!1;else if(I!==d||F!==T){if(v===io&&_===io||(i.blendEquation(i.FUNC_ADD),v=io,_=io),F)switch(I){case Ra:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ld:i.blendFunc(i.ONE,i.ONE);break;case Nd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Dd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",I)}else switch(I){case Ra:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ld:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Nd:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Dd:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",I)}m=null,g=null,y=null,x=null,S.set(0,0,0),M=0,d=I,T=F}}else p===!0&&(me(i.BLEND),p=!1)}function ne(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function Y(I){I!==cg?(ae(i.CULL_FACE),I!==L&&(I===Id?i.cullFace(i.BACK):I===hg?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),L=I}function se(I,te,E){I?(ae(i.POLYGON_OFFSET_FILL),G===te&&B===E||(G=te,B=E,n.getReversed()&&(te=-te,E=-E),i.polygonOffset(te,E))):me(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:s},enable:ae,disable:me,bindFramebuffer:function(I,te){return c[I]!==te&&(i.bindFramebuffer(I,te),c[I]=te,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=te),!0)},drawBuffers:function(I,te){let E=u,b=!1;if(I){E=h.get(te),E===void 0&&(E=[],h.set(te,E));let N=I.textures;if(E.length!==N.length||E[0]!==i.COLOR_ATTACHMENT0){for(let j=0,X=N.length;j<X;j++)E[j]=i.COLOR_ATTACHMENT0+j;E.length=N.length,b=!0}}else E[0]!==i.BACK&&(E[0]=i.BACK,b=!0);b&&i.drawBuffers(E)},useProgram:function(I){return f!==I&&(i.useProgram(I),f=I,!0)},setBlending:_e,setMaterial:function(I,te){I.side===Ei?me(i.CULL_FACE):ae(i.CULL_FACE);let E=I.side===hn;te&&(E=!E),ne(E),I.blending===Ra&&I.transparent===!1?_e(nr):_e(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let b=I.stencilWrite;s.setTest(b),b&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),se(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ne,setCullFace:Y,setLineWidth:function(I){I!==C&&(z&&i.lineWidth(I),C=I)},setPolygonOffset:se,setScissorTest:function(I){I?ae(i.SCISSOR_TEST):me(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+D-1),U!==I&&(i.activeTexture(I),U=I)},bindTexture:function(I,te,E){E===void 0&&(E=U===null?i.TEXTURE0+D-1:U);let b=q[E];b===void 0&&(b={type:void 0,texture:void 0},q[E]=b),b.type===I&&b.texture===te||(U!==E&&(i.activeTexture(E),U=E),i.bindTexture(I,te||fe[I]),b.type=I,b.texture=te)},unbindTexture:function(){let I=q[U];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){ze("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){ze("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){ze("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){ze("WebGLState:",I)}},pixelStorei:function(I,te){l[I]!==te&&(i.pixelStorei(I,te),l[I]=te)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,te){let E=o.get(te);E===void 0&&(E=new WeakMap,o.set(te,E));let b=E.get(I);b===void 0&&(b=i.getUniformBlockIndex(te,I.name),i.uniformBlockBinding(te,b,b),E.set(I,b))},uniformBlockBinding:function(I,te,E){let b=o.get(te).get(I);r[b]!==E&&(i.bindBufferBase(i.UNIFORM_BUFFER,b,E),r[b]=E)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){ze("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){ze("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}},scissor:function(I){pe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),pe.copy(I))},viewport:function(I){H.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),H.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),a={},l={},U=null,q={},c={},r={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,_=null,y=null,x=null,S=new je(0,0,0),M=0,T=!1,P=null,L=null,C=null,G=null,B=null,pe.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),s.reset()}}}function qA(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(E=>d.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return m?new OffscreenCanvas(E,b):ia("canvas")}function _(E,b,N){let j=1,X=te(E);if((X.width>N||X.height>N)&&(j=N/Math.max(X.width,X.height)),j<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(j*X.width),oe=Math.floor(j*X.height);f===void 0&&(f=g(Q,oe));let F=b?g(Q,oe):f;return F.width=Q,F.height=oe,F.getContext("2d").drawImage(E,0,0,Q,oe),Be("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+Q+"x"+oe+")."),F}return"data"in E&&Be("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),E}return E}function y(E){return E.generateMipmaps}function x(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,b,N,j,X,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe;j&&(oe=e.get("EXT_texture_norm16"),oe||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=b;if(b===i.RED&&(N===i.FLOAT&&(F=i.R32F),N===i.HALF_FLOAT&&(F=i.R16F),N===i.UNSIGNED_BYTE&&(F=i.R8),N===i.UNSIGNED_SHORT&&oe&&(F=oe.R16_EXT),N===i.SHORT&&oe&&(F=oe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.R8UI),N===i.UNSIGNED_SHORT&&(F=i.R16UI),N===i.UNSIGNED_INT&&(F=i.R32UI),N===i.BYTE&&(F=i.R8I),N===i.SHORT&&(F=i.R16I),N===i.INT&&(F=i.R32I)),b===i.RG&&(N===i.FLOAT&&(F=i.RG32F),N===i.HALF_FLOAT&&(F=i.RG16F),N===i.UNSIGNED_BYTE&&(F=i.RG8),N===i.UNSIGNED_SHORT&&oe&&(F=oe.RG16_EXT),N===i.SHORT&&oe&&(F=oe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.RG8UI),N===i.UNSIGNED_SHORT&&(F=i.RG16UI),N===i.UNSIGNED_INT&&(F=i.RG32UI),N===i.BYTE&&(F=i.RG8I),N===i.SHORT&&(F=i.RG16I),N===i.INT&&(F=i.RG32I)),b===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.RGB8UI),N===i.UNSIGNED_SHORT&&(F=i.RGB16UI),N===i.UNSIGNED_INT&&(F=i.RGB32UI),N===i.BYTE&&(F=i.RGB8I),N===i.SHORT&&(F=i.RGB16I),N===i.INT&&(F=i.RGB32I)),b===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),N===i.UNSIGNED_INT&&(F=i.RGBA32UI),N===i.BYTE&&(F=i.RGBA8I),N===i.SHORT&&(F=i.RGBA16I),N===i.INT&&(F=i.RGBA32I)),b===i.RGB&&(N===i.UNSIGNED_SHORT&&oe&&(F=oe.RGB16_EXT),N===i.SHORT&&oe&&(F=oe.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),b===i.RGBA){let re=Q?Lp:rt.getTransfer(X);N===i.FLOAT&&(F=i.RGBA32F),N===i.HALF_FLOAT&&(F=i.RGBA16F),N===i.UNSIGNED_BYTE&&(F=re===gt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&oe&&(F=oe.RGBA16_EXT),N===i.SHORT&&oe&&(F=oe.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return F!==i.R16F&&F!==i.R32F&&F!==i.RG16F&&F!==i.RG32F&&F!==i.RGBA16F&&F!==i.RGBA32F||e.get("EXT_color_buffer_float"),F}function T(E,b){let N;return E?b===null||b===Ds||b===ir?N=i.DEPTH24_STENCIL8:b===as?N=i.DEPTH32F_STENCIL8:b===La&&(N=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ds||b===ir?N=i.DEPTH_COMPONENT24:b===as?N=i.DEPTH_COMPONENT32F:b===La&&(N=i.DEPTH_COMPONENT16),N}function P(E,b){return y(E)===!0||E.isFramebufferTexture&&E.minFilter!==Ls&&E.minFilter!==jn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function L(E){let b=new WeakRef(E);n.get(E).__ref=b,d.add(b),v.register(E,b,b)}function C(E){let b=n.get(E).__ref;b!==void 0&&(d.delete(b),v.unregister(b))}function G(E){D(E.target)}function B(E){z(E.target)}function D(E){E.removeEventListener("dispose",G),C(E),(function(b){let N=n.get(b);if(N.__webglInit===void 0)return;let j=b.source,X=p.get(j);if(X){let Q=X[N.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(b),Object.keys(X).length===0&&p.delete(j)}n.remove(b)})(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function z(E){E.removeEventListener("dispose",B),C(E),(function(b){let N=n.get(b);N.__depthDisposeCallback&&N.__depthDisposeCallback();let j=b.depthTexture;if(j&&j.renderTarget===b&&D(j),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(N.__webglFramebuffer[Q]))for(let oe=0;oe<N.__webglFramebuffer[Q].length;oe++)i.deleteFramebuffer(N.__webglFramebuffer[Q][oe]);else i.deleteFramebuffer(N.__webglFramebuffer[Q]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[Q])}else{if(Array.isArray(N.__webglFramebuffer))for(let Q=0;Q<N.__webglFramebuffer.length;Q++)i.deleteFramebuffer(N.__webglFramebuffer[Q]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Q=0;Q<N.__webglColorRenderbuffer.length;Q++)N.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[Q]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let X=b.textures;for(let Q=0,oe=X.length;Q<oe;Q++){let F=n.get(X[Q]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(X[Q])}n.remove(b)})(E)}function k(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let N=E.source;delete p.get(N)[b.__cacheKey],o.memory.textures--}let O=0;function U(E,b){let N=n.get(E);if(E.isVideoTexture&&(function(j){let X=o.render.frame;h.get(j)!==X&&(h.set(j,X),j.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let j=E.image;if(j===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void ae(N,E,b);Be("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+b)}function q(E,b){let N=n.get(E);E.version>0&&N.__version!==E.version?(function(j,X,Q){if(X.image.length!==6)return;let oe=ue(j,X),F=X.source;t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+Q);let re=n.get(F);if(F.version!==re.__version||oe===!0){t.activeTexture(i.TEXTURE0+Q);let ve=rt.getPrimaries(rt.workingColorSpace),Me=X.colorSpace===rr?null:rt.getPrimaries(X.colorSpace),he=X.colorSpace===rr||ve===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,X.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,X.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let qe=X.isCompressedTexture||X.image[0].isCompressedTexture,we=X.image[0]&&X.image[0].isDataTexture,Ce=[];for(let Pe=0;Pe<6;Pe++)Ce[Pe]=qe||we?we?X.image[Pe].image:X.image[Pe]:_(X.image[Pe],!0,s.maxCubemapSize),Ce[Pe]=I(X,Ce[Pe]);let pt=Ce[0],ot=r.convert(X.format,X.colorSpace),Se=r.convert(X.type),De=M(X.internalFormat,ot,Se,X.normalized,X.colorSpace),Je=X.isVideoTexture!==!0,Lt=re.__version===void 0||oe===!0,ft=F.dataReady,Tt,At=P(X,pt);if(H(i.TEXTURE_CUBE_MAP,X),X.isDepthTexture){if(De=T(X.format===Fs,X.type),Lt)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,De,pt.width,pt.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,De,pt.width,pt.height,0,ot,Se,null)}else if(qe){Je&&Lt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,At,De,pt.width,pt.height);for(let Pe=0;Pe<6;Pe++){Tt=Ce[Pe].mipmaps;for(let nt=0;nt<Tt.length;nt++){let tt=Tt[nt];X.format!==ls?ot!==null?Je?ft&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,0,0,tt.width,tt.height,ot,tt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,De,tt.width,tt.height,0,tt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,0,0,tt.width,tt.height,ot,Se,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt,De,tt.width,tt.height,0,ot,Se,tt.data)}}}else{if(Tt=X.mipmaps,Je&&Lt){Tt.length>0&&At++;let Pe=te(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,At,De,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(we){Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ce[Pe].width,Ce[Pe].height,ot,Se,Ce[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,De,Ce[Pe].width,Ce[Pe].height,0,ot,Se,Ce[Pe].data);for(let nt=0;nt<Tt.length;nt++){let tt=Tt[nt].image[Pe].image;Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,0,0,tt.width,tt.height,ot,Se,tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,De,tt.width,tt.height,0,ot,Se,tt.data)}}else{Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,ot,Se,Ce[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,De,ot,Se,Ce[Pe]);for(let nt=0;nt<Tt.length;nt++){let tt=Tt[nt];Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,0,0,ot,Se,tt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,nt+1,De,ot,Se,tt.image[Pe])}}}y(X)&&X.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),re.__version=F.version,X.onUpdate&&X.onUpdate(X)}j.__version=X.version})(N,E,b):t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+b)}let K={[Fg]:i.REPEAT,[Jc]:i.CLAMP_TO_EDGE,[Bg]:i.MIRRORED_REPEAT},Z={[Ls]:i.NEAREST,[Og]:i.NEAREST_MIPMAP_NEAREST,[Ia]:i.NEAREST_MIPMAP_LINEAR,[jn]:i.LINEAR,[Kc]:i.LINEAR_MIPMAP_NEAREST,[Ns]:i.LINEAR_MIPMAP_LINEAR},pe={[Xg]:i.NEVER,[Fp]:i.ALWAYS,[jg]:i.LESS,[Np]:i.LEQUAL,[Yg]:i.EQUAL,[Dp]:i.GEQUAL,[$g]:i.GREATER,[Zg]:i.NOTEQUAL};function H(E,b){if(b.type!==as||e.has("OES_texture_float_linear")!==!1||b.magFilter!==jn&&b.magFilter!==Kc&&b.magFilter!==Ia&&b.magFilter!==Ns&&b.minFilter!==jn&&b.minFilter!==Kc&&b.minFilter!==Ia&&b.minFilter!==Ns||Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,K[b.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Z[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ls||b.minFilter!==Ia&&b.minFilter!==Ns||b.type===as&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(E,b){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",G),L(b));let j=b.source,X=p.get(j);X===void 0&&(X={},p.set(j,X));let Q=(function(oe){let F=[];return F.push(oe.wrapS),F.push(oe.wrapT),F.push(oe.wrapR||0),F.push(oe.magFilter),F.push(oe.minFilter),F.push(oe.anisotropy),F.push(oe.internalFormat),F.push(oe.format),F.push(oe.type),F.push(oe.generateMipmaps),F.push(oe.mipmapsAutoUpdate),F.push(oe.premultiplyAlpha),F.push(oe.flipY),F.push(oe.unpackAlignment),F.push(oe.colorSpace),F.join()})(b);if(Q!==E.__cacheKey){X[Q]===void 0&&(X[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),X[Q].usedTimes++;let oe=X[E.__cacheKey];oe!==void 0&&(X[E.__cacheKey].usedTimes--,oe.usedTimes===0&&k(b)),E.__cacheKey=Q,E.__webglTexture=X[Q].texture}return N}function fe(E,b,N){return Math.floor(Math.floor(E/N)/b)}function ae(E,b,N){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let X=ue(E,b),Q=b.source;t.bindTexture(j,E.__webglTexture,i.TEXTURE0+N);let oe=n.get(Q);if(Q.version!==oe.__version||X===!0){if(t.activeTexture(i.TEXTURE0+N),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let Se=rt.getPrimaries(rt.workingColorSpace),De=b.colorSpace===rr?null:rt.getPrimaries(b.colorSpace),Je=b.colorSpace===rr||Se===De?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let F=_(b.image,!1,s.maxTextureSize);F=I(b,F);let re=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Me,he=M(b.internalFormat,re,ve,b.normalized,b.colorSpace,b.isVideoTexture);H(j,b);let qe=b.mipmaps,we=b.isVideoTexture!==!0,Ce=oe.__version===void 0||X===!0,pt=Q.dataReady,ot=P(b,F);if(b.isDepthTexture)he=T(b.format===Fs,b.type),Ce&&(we?t.texStorage2D(i.TEXTURE_2D,1,he,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,he,F.width,F.height,0,re,ve,null));else if(b.isDataTexture)if(qe.length>0){we&&Ce&&t.texStorage2D(i.TEXTURE_2D,ot,he,qe[0].width,qe[0].height);for(let Se=0,De=qe.length;Se<De;Se++)Me=qe[Se],we?pt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Me.width,Me.height,re,ve,Me.data):t.texImage2D(i.TEXTURE_2D,Se,he,Me.width,Me.height,0,re,ve,Me.data);b.generateMipmaps=!1}else we?(Ce&&t.texStorage2D(i.TEXTURE_2D,ot,he,F.width,F.height),pt&&(function(Se,De,Je,Lt){let ft=Se.updateRanges;if(ft.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,De.width,De.height,Je,Lt,De.data);else{ft.sort((tt,on)=>tt.start-on.start);let Tt=0;for(let tt=1;tt<ft.length;tt++){let on=ft[Tt],Zt=ft[tt],Nt=on.start+on.count,an=fe(Zt.start,De.width,4),ki=fe(on.start,De.width,4);Zt.start<=Nt+1&&an===ki&&fe(Zt.start+Zt.count-1,De.width,4)===an?on.count=Math.max(on.count,Zt.start+Zt.count-on.start):(++Tt,ft[Tt]=Zt)}ft.length=Tt+1;let At=t.getParameter(i.UNPACK_ROW_LENGTH),Pe=t.getParameter(i.UNPACK_SKIP_PIXELS),nt=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,De.width);for(let tt=0,on=ft.length;tt<on;tt++){let Zt=ft[tt],Nt=Math.floor(Zt.start/4),an=Math.ceil(Zt.count/4),ki=Nt%De.width,V=Math.floor(Nt/De.width),ol=an;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ki),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,ki,V,ol,1,Je,Lt,De.data)}Se.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,At),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,nt)}})(b,F,re,ve)):t.texImage2D(i.TEXTURE_2D,0,he,F.width,F.height,0,re,ve,F.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){we&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,he,qe[0].width,qe[0].height,F.depth);for(let Se=0,De=qe.length;Se<De;Se++)if(Me=qe[Se],b.format!==ls)if(re!==null)if(we){if(pt)if(b.layerUpdates.size>0){let Je=qp(Me.width,Me.height,b.format,b.type);for(let Lt of b.layerUpdates){let ft=Me.data.subarray(Lt*Je/Me.data.BYTES_PER_ELEMENT,(Lt+1)*Je/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Lt,Me.width,Me.height,1,re,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Me.width,Me.height,F.depth,re,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,he,Me.width,Me.height,F.depth,0,Me.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?pt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Me.width,Me.height,F.depth,re,ve,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,he,Me.width,Me.height,F.depth,0,re,ve,Me.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{we&&Ce&&t.texStorage2D(i.TEXTURE_2D,ot,he,qe[0].width,qe[0].height);for(let Se=0,De=qe.length;Se<De;Se++)Me=qe[Se],b.format!==ls?re!==null?we?pt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Me.width,Me.height,re,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,he,Me.width,Me.height,0,Me.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?pt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Me.width,Me.height,re,ve,Me.data):t.texImage2D(i.TEXTURE_2D,Se,he,Me.width,Me.height,0,re,ve,Me.data)}else if(b.isDataArrayTexture)if(we){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ot,he,F.width,F.height,F.depth),pt)if(b.layerUpdates.size>0){let Se=qp(F.width,F.height,b.format,b.type);for(let De of b.layerUpdates){let Je=F.data.subarray(De*Se/F.data.BYTES_PER_ELEMENT,(De+1)*Se/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,De,F.width,F.height,1,re,ve,Je)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,re,ve,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,F.width,F.height,F.depth,0,re,ve,F.data);else if(b.isData3DTexture)we?(Ce&&t.texStorage3D(i.TEXTURE_3D,ot,he,F.width,F.height,F.depth),pt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,re,ve,F.data)):t.texImage3D(i.TEXTURE_3D,0,he,F.width,F.height,F.depth,0,re,ve,F.data);else if(b.isFramebufferTexture){if(Ce)if(we)t.texStorage2D(i.TEXTURE_2D,ot,he,F.width,F.height);else{let Se=F.width,De=F.height;for(let Je=0;Je<ot;Je++)t.texImage2D(i.TEXTURE_2D,Je,he,Se,De,0,re,ve,null),Se>>=1,De>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Se=i.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),F.parentNode!==Se)return Se.appendChild(F),u.add(b),Se.onpaint=De=>{let Je=De.changedElements;for(let Lt of u)Je.includes(Lt.image)&&(Lt.needsUpdate=!0)},void Se.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,F);else{let Je=i.RGBA,Lt=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Lt,ft,F)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qe.length>0){if(we&&Ce){let Se=te(qe[0]);t.texStorage2D(i.TEXTURE_2D,ot,he,Se.width,Se.height)}for(let Se=0,De=qe.length;Se<De;Se++)Me=qe[Se],we?pt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,re,ve,Me):t.texImage2D(i.TEXTURE_2D,Se,he,re,ve,Me);b.generateMipmaps=!1}else if(we){if(Ce){let Se=te(F);t.texStorage2D(i.TEXTURE_2D,ot,he,Se.width,Se.height)}pt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ve,F)}else t.texImage2D(i.TEXTURE_2D,0,he,re,ve,F);y(b)&&b.mipmapsAutoUpdate===!0&&x(j),oe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function me(E,b,N,j,X,Q){let oe=r.convert(N.format,N.colorSpace),F=r.convert(N.type),re=M(N.internalFormat,oe,F,N.normalized,N.colorSpace),ve=n.get(b),Me=n.get(N);if(Me.__renderTarget=b,!ve.__hasExternalTextures){let he=Math.max(1,b.width>>Q),qe=Math.max(1,b.height>>Q);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,Q,re,he,qe,b.depth,0,oe,F,null):t.texImage2D(X,Q,re,he,qe,0,oe,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,X,Me.__webglTexture,0,Y(b)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,X,Me.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(E,b,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let j=b.depthTexture,X=j&&j.isDepthTexture?j.type:null,Q=T(b.stencilBuffer,X),oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(b),Q,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,E)}else{let j=b.textures;for(let X=0;X<j.length;X++){let Q=j[X],oe=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),re=M(Q.internalFormat,oe,F,Q.normalized,Q.colorSpace);se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(b),re,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(b),re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,re,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(E,b,N){let j=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(b.depthTexture);X.__renderTarget=b;let Q=j?b.depthTexture.image[0]:b.depthTexture.image;X.__webglTexture&&Q.width===b.width&&Q.height===b.height||(Q.width=b.width,Q.height=b.height,b.depthTexture.needsUpdate=!0),j?q(b.depthTexture,0):U(b.depthTexture,0);let oe=X.__webglTexture,F=Y(b),re=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ve=b.depthTexture.format===Fs?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===ro)se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,re,oe,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ve,re,oe,0);else{if(b.depthTexture.format!==Fs)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,re,oe,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ve,re,oe,0)}}function _e(E){let b=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let j=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let X=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",X)};j.addEventListener("dispose",X),b.__depthDisposeCallback=X}b.__boundDepthTexture=j}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)xe(b.__webglFramebuffer[j],E,j);else E.texture.mipmaps.length>0?xe(b.__webglFramebuffer[0],E,0):xe(b.__webglFramebuffer,E,0);else if(N){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),ce(b.__webglDepthbuffer[j],E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,Q)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ce(b.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ne=[];function Y(E){return Math.min(s.maxSamples,E.samples)}function se(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function I(E,b){let N=E.colorSpace,j=E.format,X=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==rh&&N!==rr&&(rt.getTransfer(N)===gt?j===ls&&X===ai||Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",N)),b}function te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=O;return E>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,E},this.resetTextureUnits=function(){O=0},this.getTextureUnits=function(){return O},this.setTextureUnits=function(E){O=E},this.setTexture2D=U,this.setTexture2DArray=function(E,b){let N=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version?ae(N,E,b):(E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+b))},this.setTexture3D=function(E,b){let N=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version?ae(N,E,b):t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+b)},this.setTextureCube=q,this.rebindTextures=function(E,b,N){let j=n.get(E);b!==void 0&&me(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&_e(E)},this.setupRenderTarget=function(E){let b=E.texture,N=n.get(E),j=n.get(b);E.addEventListener("dispose",B),L(E);let X=E.textures,Q=E.isWebGLCubeRenderTarget===!0,oe=X.length>1;if(oe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),Q){N.__webglFramebuffer=[];for(let F=0;F<6;F++)if(b.mipmaps.length>0){N.__webglFramebuffer[F]=[];for(let re=0;re<b.mipmaps.length;re++)N.__webglFramebuffer[F][re]=i.createFramebuffer()}else N.__webglFramebuffer[F]=i.createFramebuffer()}else{if(b.mipmaps.length>0){N.__webglFramebuffer=[];for(let F=0;F<b.mipmaps.length;F++)N.__webglFramebuffer[F]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(oe)for(let F=0,re=X.length;F<re;F++){let ve=n.get(X[F]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&se(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let F=0;F<X.length;F++){let re=X[F];N.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[F]);let ve=r.convert(re.format,re.colorSpace),Me=r.convert(re.type),he=M(re.internalFormat,ve,Me,re.normalized,re.colorSpace,E.isXRRenderTarget===!0),qe=Y(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,he,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,N.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),H(i.TEXTURE_CUBE_MAP,b);for(let F=0;F<6;F++)if(b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)me(N.__webglFramebuffer[F][re],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,re);else me(N.__webglFramebuffer[F],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);y(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let F=0,re=X.length;F<re;F++){let ve=X[F],Me=n.get(ve),he=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(he=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Me.__webglTexture),H(he,ve),me(N.__webglFramebuffer,E,ve,i.COLOR_ATTACHMENT0+F,he,0),y(ve)&&x(he)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,j.__webglTexture),H(F,b),b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)me(N.__webglFramebuffer[re],E,b,i.COLOR_ATTACHMENT0,F,re);else me(N.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,F,0);y(b)?x(F):b.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&_e(E)},this.updateRenderTargetMipmap=function(E){let b=E.textures;for(let N=0,j=b.length;N<j;N++){let X=b[N];if(y(X)&&X.mipmapsAutoUpdate===!0){let Q=S(E),oe=n.get(X).__webglTexture;t.bindTexture(Q,oe),x(Q),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(se(E)===!1){let b=E.textures,N=E.width,j=E.height,X=i.COLOR_BUFFER_BIT,Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(E),F=b.length>1;if(F)for(let re=0;re<b.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<b.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ve=n.get(b[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,N,j,0,0,N,j,X,i.NEAREST),l===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ne.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let re=0;re<b.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ve=n.get(b[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=_e,this.setupFrameBufferTexture=me,this.useMultisampledRTT=se,this.dispose=function(){for(let E of d){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):D(b))}d.clear(),u.clear()}}function XA(i,e){return{convert:function(t,n=rr){let s,r=rt.getTransfer(n);if(t===ai)return i.UNSIGNED_BYTE;if(t===Zd)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Jd)return i.UNSIGNED_SHORT_5_5_5_1;if(t===kg)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Vg)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Ug)return i.BYTE;if(t===zg)return i.SHORT;if(t===La)return i.UNSIGNED_SHORT;if(t===$d)return i.INT;if(t===Ds)return i.UNSIGNED_INT;if(t===as)return i.FLOAT;if(t===Ai)return i.HALF_FLOAT;if(t===Gg)return i.ALPHA;if(t===Hg)return i.RGB;if(t===ls)return i.RGBA;if(t===ro)return i.DEPTH_COMPONENT;if(t===Fs)return i.DEPTH_STENCIL;if(t===Wg)return i.RED;if(t===Kd)return i.RED_INTEGER;if(t===sr)return i.RG;if(t===Qd)return i.RG_INTEGER;if(t===ep)return i.RGBA_INTEGER;if(t===Qc||t===eh||t===th||t===nh)if(r===gt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===Qc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===eh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===th)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===nh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===Qc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===eh)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===th)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===nh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===tp||t===np||t===ip||t===sp){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===tp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===np)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===ip)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===sp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===rp||t===op||t===ap||t===lp||t===cp||t===ih||t===hp){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===rp||t===op)return r===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===ap)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(t===lp)return s.COMPRESSED_R11_EAC;if(t===cp)return s.COMPRESSED_SIGNED_R11_EAC;if(t===ih)return s.COMPRESSED_RG11_EAC;if(t===hp)return s.COMPRESSED_SIGNED_RG11_EAC}if(t===up||t===dp||t===pp||t===fp||t===mp||t===gp||t===vp||t===_p||t===yp||t===xp||t===Sp||t===Mp||t===bp||t===wp){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===up)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===dp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===pp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===fp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===mp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===gp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===vp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===_p)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===yp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===xp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Sp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Mp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===bp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===wp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ep||t===Tp||t===Ap){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===Ep)return r===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Tp)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Ap)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Cp||t===Rp||t===sh||t===Pp){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===Cp)return s.COMPRESSED_RED_RGTC1_EXT;if(t===Rp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===sh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Pp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ir?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var jA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,YA=`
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

}`,of=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ga(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new wi({vertexShader:jA,fragmentShader:YA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ht(new oi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},af=class extends Si{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new of,g={},_=t.getContextAttributes(),y=null,x=null,S=[],M=[],T=new de,P=null,L=null,C=new _n;C.viewport=new mt;let G=new _n;G.viewport=new mt;let B=[C,G],D=new Xc,z=null,k=null;function O(H){let ue=M.indexOf(H.inputSource);if(ue===-1)return;let fe=S[ue];fe!==void 0&&(fe.update(H.inputSource,H.frame,c||o),fe.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let H=0;H<S.length;H++){let ue=M[H];ue!==null&&(M[H]=null,S[H].disconnect(ue))}z=null,k=null,m.reset();for(let H in g)delete g[H];if(e.setRenderTarget(y),p=null,f=null,u=null,s=null,x=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),L!==null){let H=L.camera;H.fov=L.fov,H.zoom=L.zoom,H.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}function q(H){for(let ue=0;ue<H.removed.length;ue++){let fe=H.removed[ue],ae=M.indexOf(fe);ae>=0&&(M[ae]=null,S[ae].disconnect(fe))}for(let ue=0;ue<H.added.length;ue++){let fe=H.added[ue],ae=M.indexOf(fe);if(ae===-1){for(let ce=0;ce<S.length;ce++){if(ce>=M.length){M.push(fe),ae=ce;break}if(M[ce]===null){M[ce]=fe,ae=ce;break}}if(ae===-1)break}let me=S[ae];me&&me.connect(fe)}}function K(H,ue){ue===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ue.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ue=S[H];return ue===void 0&&(ue=new jr,S[H]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(H){let ue=S[H];return ue===void 0&&(ue=new jr,S[H]=ue),ue.getGripSpace()},this.getHand=function(H){let ue=S[H];return ue===void 0&&(ue=new jr,S[H]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),_.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,fe=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=_.stencil?Fs:ro,fe=_.stencil?ir:Ds);let me={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Dn(f.textureWidth,f.textureHeight,{format:ls,type:ai,depthTexture:new rs(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Dn(p.framebufferWidth,p.framebufferHeight,{format:ls,type:ai,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()},this.updateCamera=function(H){if(s===null)return;let ue=H.near,fe=H.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),D.near=G.near=C.near=ue,D.far=G.far=C.far=fe,z===D.near&&k===D.far||(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,k=D.far),D.layers.mask=6|H.layers.mask,C.layers.mask=-5&D.layers.mask,G.layers.mask=-3&D.layers.mask;let ae=H.parent,me=D.cameras;K(D,ae);for(let ce=0;ce<me.length;ce++)K(me[ce],ae);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&H.isPerspectiveCamera&&(L={camera:H,fov:H.fov,zoom:H.zoom}),(function(ce,xe,_e){_e===null?ce.matrix.copy(xe.matrixWorld):(ce.matrix.copy(_e.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(xe.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(xe.projectionMatrix),ce.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=2*Wr*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)})(H,D,ae)},this.getCamera=function(){return D},this.getFoveation=function(){if(f!==null||p!==null)return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(H){return g[H]};let Z=null,pe=new Pv;pe.setAnimationLoop(function(H,ue){if(h=ue.getViewerPose(c||o),d=ue,h!==null){let fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ae=!1;fe.length!==D.cameras.length&&(D.cameras.length=0,ae=!0);for(let ce=0;ce<fe.length;ce++){let xe=fe[ce],_e=null;if(p!==null)_e=p.getViewport(xe);else{let Y=u.getViewSubImage(f,xe);_e=Y.viewport,ce===0&&(e.setRenderTargetTextures(x,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(x))}let ne=B[ce];ne===void 0&&(ne=new _n,ne.layers.enable(ce),ne.viewport=new mt,B[ce]=ne),ne.matrix.fromArray(xe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(xe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(_e.x,_e.y,_e.width,_e.height),ce===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ae===!0&&D.cameras.push(ne)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ce=u.getDepthInformation(fe[0]);ce&&ce.isValid&&ce.texture&&m.init(ce,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ce=0;ce<fe.length;ce++){let xe=fe[ce].camera;if(xe){let _e=g[xe];_e||(_e=new ga,g[xe]=_e);let ne=u.getCameraImage(xe);_e.sourceTexture=ne}}}}for(let fe=0;fe<S.length;fe++){let ae=M[fe],me=S[fe];ae!==null&&me!==void 0&&me.update(ae,ue,c||o)}Z&&Z(H,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),d=null}),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}},$A=new Ge,Uv=new He;function ZA(i,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function n(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===hn&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===hn&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let o=e.get(r),a=o.envMap,l=o.envMapRotation;a&&(s.envMap.value=a,s.envMapRotation.value.setFromMatrix4($A.makeRotationFromEuler(l)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&s.envMapRotation.value.premultiply(Uv),s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,Hp(i)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,o,a,l){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?n(s,r):r.isMeshLambertMaterial?(n(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(n(s,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(s,r)):r.isMeshPhongMaterial?(n(s,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(n(s,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(s,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===hn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(s,r,l)):r.isMeshMatcapMaterial?(n(s,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(s,r)):r.isMeshDepthMaterial?n(s,r):r.isMeshDistanceMaterial?(n(s,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(s,r)):r.isMeshNormalMaterial?n(s,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(s,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(s,r)):r.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r,o,a):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function JA(i,e,t,n){let s={},r={};function o(u,f,p,d){if((function(v,m,g,_){let y=v.value,x=m+"_"+g;if(Array.isArray(y)){_[x]===void 0&&(_[x]=[]);let S=_[x],M=!1;for(let T=0;T<y.length;T++)l(y[T],S,T)===!0&&(M=!0);return M}return l(y,_,x)})(u,f,p,d)===!0){let v=u.__offset,m=u.value;if(Array.isArray(m)){let g=0;for(let _=0;_<m.length;_++){let y=m[_],x=c(y,!0);a(y,u.__data,g),g+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else a(m,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,u.__data)}}function a(u,f,p){typeof u=="number"||typeof u=="boolean"?f[p]=u:u.isMatrix3?(f[p]=u.elements[0],f[p+1]=u.elements[1],f[p+2]=u.elements[2],f[p+3]=0,f[p+4]=u.elements[3],f[p+5]=u.elements[4],f[p+6]=u.elements[5],f[p+7]=0,f[p+8]=u.elements[6],f[p+9]=u.elements[7],f[p+10]=u.elements[8],f[p+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-p),p):u.toArray(f,p)}function l(u,f,p){if(f[p]===void 0)return typeof u=="number"||typeof u=="boolean"?f[p]=u:ArrayBuffer.isView(u)?f[p]=u.slice():f[p]=u.clone(),!0;{let d=f[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return f[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,f){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let f=u.target;f.removeEventListener("dispose",h),i.deleteBuffer(s[f.id]),delete s[f.id],delete r[f.id]}return{bind:function(u,f){let p=f.program;n.uniformBlockBinding(u,p,s[u.id])},update:function(u,f){let p=s[u.id];p===void 0&&((function(m){let g=m.uniforms,_=0,y=16;for(let S=0,M=g.length;S<M;S++){let T=Array.isArray(g[S])?g[S]:[g[S]];for(let P=0,L=T.length;P<L;P++){let C=T[P],G=Array.isArray(C.value)?C.value:[C.value],B=Array.isArray(g[S])||Array.isArray(C.value),D=_;for(let k=0,O=G.length;k<O;k++){let U=c(G[k],B),q=_%y,K=q%U.boundary,Z=q+K;_+=K,Z!==0&&y-Z<U.storage&&(_+=y-Z),k===0&&(D=_),_+=U.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((_-D)/Float32Array.BYTES_PER_ELEMENT),C.__offset=D}}let x=_%y;x>0&&(_+=y-x),m.__size=_,m.__cache={}})(u),p=(function(m){let g=i.createBuffer(),_=m.__size,y=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),g})(u),s[u.id]=p,u.addEventListener("dispose",h));let d=f.program;n.updateUBOMapping(u,d);let v=e.render.frame;r[u.id]!==v&&((function(m){let g=s[m.id],_=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let x=0,S=_.length;x<S;x++){let M=_[x];if(Array.isArray(M))for(let T=0,P=M.length;T<P;T++)o(M[T],x,T,y);else o(M,x,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}}}Uv.set(-1,0,0,0,1,0,0,0,1);var KA=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ci=null;function QA(){return Ci===null&&(Ci=new ua(KA,16,16,sr,Ai),Ci.name="DFG_LUT",Ci.minFilter=jn,Ci.magFilter=jn,Ci.wrapS=Jc,Ci.wrapT=Jc,Ci.generateMipmaps=!1,Ci.needsUpdate=!0),Ci}var hh=class{constructor(e={}){let{canvas:t=Jg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ai}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=p,m=new Set([ep,Qd,Kd]),g=new Set([ai,Ds,La,ir,Zd,Jd]),_=new Uint32Array(4),y=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,M=null,T=[],P=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,G=!1,B=null,D=null,z=null,k=null;this._outputColorSpace=cs;let O=0,U=0,q=null,K=-1,Z=null,pe=new mt,H=new mt,ue=null,fe=new je(0),ae=0,me=t.width,ce=t.height,xe=1,_e=null,ne=null,Y=new mt(0,0,me,ce),se=new mt(0,0,me,ce),I=!1,te=new Cs,E=new pa,b=!1,N=!1,j=new Ge,X=new R,Q=new mt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function re(){return q===null?xe:1}let ve,Me,he,qe,we,Ce,pt,ot,Se,De,Je,Lt,ft,Tt,At,Pe,nt,tt,on,Zt,Nt,an,ki,V=n;function ol(A,W){return t.getContext(A,W)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",gu,!1),t.addEventListener("webglcontextrestored",vu,!1),t.addEventListener("webglcontextcreationerror",_u,!1),V===null){let W="webgl2";if(V=ol(W,A),V===null)throw ol(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}mu()}catch(A){throw t.removeEventListener("webglcontextlost",gu,!1),t.removeEventListener("webglcontextrestored",vu,!1),t.removeEventListener("webglcontextcreationerror",_u,!1),ze("WebGLRenderer: "+A.message),A}function mu(){ve=new uT(V),ve.init(),Nt=new XA(V,ve),Me=new iT(V,ve,e,Nt),he=new WA(V,ve),Me.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),D=V.createFramebuffer(),z=V.createFramebuffer(),k=V.createFramebuffer(),qe=new fT(V),we=new PA,Ce=new qA(V,ve,he,we,Me,Nt,qe),pt=new hT(C),ot=new yb(V),an=new tT(V,ot),Se=new dT(V,ot,qe,an),De=new gT(V,Se,ot,an,qe),tt=new mT(V,Me,Ce),At=new sT(we),Je=new RA(C,pt,ve,Me,an,At),Lt=new ZA(C,we),ft=new LA,Tt=new UA(ve),nt=new eT(C,pt,he,De,d,l),Pe=new HA(C,De,Me),ki=new JA(V,qe,Me,he),on=new nT(V,ve,qe),Zt=new pT(V,ve,qe),qe.programs=Je.programs,C.capabilities=Me,C.extensions=ve,C.properties=we,C.renderLists=ft,C.shadowMap=Pe,C.state=he,C.info=qe}v!==ai&&(L=new _T(v,t.width,t.height,a,s,r));let Ot=new af(C,V);function gu(A){A.preventDefault(),sa("WebGLRenderer: Context Lost."),G=!0}function vu(){sa("WebGLRenderer: Context Restored."),G=!1;let A=qe.autoReset,W=Pe.enabled,J=Pe.autoUpdate,ie=Pe.needsUpdate,ee=Pe.type;mu(),qe.autoReset=A,Pe.enabled=W,Pe.autoUpdate=J,Pe.needsUpdate=ie,Pe.type=ee}function _u(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Em(A){let W=A.target;W.removeEventListener("dispose",Em),(function(J){(function(ie){let ee=we.get(ie).programs;ee!==void 0&&(ee.forEach(function(ge){Je.releaseProgram(ge)}),ie.isShaderMaterial&&Je.releaseShaderCache(ie))})(J),we.remove(J)})(W)}function Tm(A,W,J,ie){B!==null&&A.isNodeMaterial&&B.setObject(ie,A),b===!0&&At.setState(A,J,!1),A.transparent===!0&&A.side===Ei&&A.forceSinglePass===!1?(A.side=hn,A.needsUpdate=!0,To(A,W,ie),A.side=no,A.needsUpdate=!0,To(A,W,ie),A.side=Ei):To(A,W,ie)}this.xr=Ot,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A!==void 0&&(xe=A,this.setSize(me,ce,!1))},this.getSize=function(A){return A.set(me,ce)},this.setSize=function(A,W,J=!0){Ot.isPresenting?Be("WebGLRenderer: Can't change size while VR device is presenting."):(me=A,ce=W,t.width=Math.floor(A*xe),t.height=Math.floor(W*xe),J===!0&&(t.style.width=A+"px",t.style.height=W+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,W))},this.getDrawingBufferSize=function(A){return A.set(me*xe,ce*xe).floor()},this.setDrawingBufferSize=function(A,W,J){me=A,ce=W,xe=J,t.width=Math.floor(A*J),t.height=Math.floor(W*J),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(v!==ai){if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])}else ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(pe)},this.getViewport=function(A){return A.copy(Y)},this.setViewport=function(A,W,J,ie){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,W,J,ie),he.viewport(pe.copy(Y).multiplyScalar(re()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,W,J,ie){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,W,J,ie),he.scissor(H.copy(se).multiplyScalar(re()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(A){he.setScissorTest(I=A)},this.setOpaqueSort=function(A){_e=A},this.setTransparentSort=function(A){ne=A},this.getClearColor=function(A){return A.copy(nt.getClearColor())},this.setClearColor=function(){nt.setClearColor(...arguments)},this.getClearAlpha=function(){return nt.getClearAlpha()},this.setClearAlpha=function(){nt.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,J=!0){let ie=0;if(A){let ee=!1;if(q!==null){let ge=q.texture.format;ee=m.has(ge)}if(ee){let ge=q.texture.type,be=g.has(ge),Ee=nt.getClearColor(),Re=nt.getClearAlpha(),Fe=Ee.r,at=Ee.g,ct=Ee.b;be?(_[0]=Fe,_[1]=at,_[2]=ct,_[3]=Re,V.clearBufferuiv(V.COLOR,0,_)):(y[0]=Fe,y[1]=at,y[2]=ct,y[3]=Re,V.clearBufferiv(V.COLOR,0,y))}else ie|=V.COLOR_BUFFER_BIT}W&&(ie|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(ie|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&V.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",gu,!1),t.removeEventListener("webglcontextrestored",vu,!1),t.removeEventListener("webglcontextcreationerror",_u,!1),nt.dispose(),ft.dispose(),Tt.dispose(),Ce.dispose(),we.dispose(),pt.dispose(),De.dispose(),Se.dispose(),an.dispose(),ki.dispose(),Je.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",Am),Ot.removeEventListener("sessionend",Cm),Ws.stop()},this.renderBufferDirect=function(A,W,J,ie,ee,ge){W===null&&(W=oe);let be=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ee=(function(st,Mt,nn,ke,We){Mt.isScene!==!0&&(Mt=oe),Ce.resetTextureUnits();let Kn=Mt.fog,Su=ke.isMeshStandardMaterial||ke.isMeshLambertMaterial||ke.isMeshPhongMaterial?Mt.environment:null,Ao=q===null?C.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:rt.workingColorSpace,Co=ke.isMeshStandardMaterial||ke.isMeshLambertMaterial&&!ke.envMap||ke.isMeshPhongMaterial&&!ke.envMap,hi=pt.get(ke.envMap||Su,Co),gr=ke.vertexColors===!0&&!!nn.attributes.color&&nn.attributes.color.itemSize===4,Vi=!!nn.attributes.tangent&&(!!ke.normalMap||ke.anisotropy>0),Mu=!!nn.morphAttributes.position,vr=!!nn.morphAttributes.normal,mx=!!nn.morphAttributes.color,bu=Ti;ke.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(bu=C.toneMapping));let Bm=nn.morphAttributes.position||nn.morphAttributes.normal||nn.morphAttributes.color,gx=Bm!==void 0?Bm.length:0,$e=we.get(ke),Gi=M.state.lights;if(b===!0&&(N===!0||st!==Z)){let _t=st===Z&&ke.id===K;At.setState(ke,st,_t)}let Qn=!1,wu=!1;ke.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Gi.state.version||We.isBatchedMesh&&$e.batching===!1?Qn=!0:We.isBatchedMesh||$e.batching!==!0?We.isBatchedMesh&&$e.batchingColor===!0&&We._colorsTexture===null||We.isBatchedMesh&&$e.batchingColor===!1&&We._colorsTexture!==null||We.isInstancedMesh&&$e.instancing===!1?Qn=!0:We.isInstancedMesh||$e.instancing!==!0?We.isSkinnedMesh&&$e.skinning===!1?Qn=!0:We.isSkinnedMesh||$e.skinning!==!0?We.isInstancedMesh&&$e.instancingColor===!0&&We.instanceColor===null||We.isInstancedMesh&&$e.instancingColor===!1&&We.instanceColor!==null||We.isInstancedMesh&&$e.instancingMorph===!0&&We.morphTexture===null||We.isInstancedMesh&&$e.instancingMorph===!1&&We.morphTexture!==null||$e.envMap!==hi||ke.fog===!0&&$e.fog!==Kn?Qn=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===At.numPlanes&&$e.numIntersection===At.numIntersection?$e.vertexAlphas!==gr||$e.vertexTangents!==Vi||$e.morphTargets!==Mu||$e.morphNormals!==vr||$e.morphColors!==mx||$e.morphTargetsCount!==gx||$e.numLightProbeGrids!==Lm(M.state.lightProbeGridArray)?Qn=!0:$e.outputColorSpace===Ao&&$e.toneMapping===bu||(wu=!0):Qn=!0:Qn=!0:Qn=!0:Qn=!0:(Qn=!0,$e.__version=ke.version);let gs=$e.currentProgram;Qn!==!0&&wu!==!0||(gs=wu===!0?(function(_t,Vn,ei,Po,Um){let qs=we.get(_t),zm=qs.currentProgram.id+","+Po+","+Um,Io=qs.programVariants.get(zm);return Io===void 0?(Io=To(_t,Vn,ei),qs.programVariants.set(zm,Io)):(qs.currentProgram=Io,qs.uniformsList=null,qs.outputColorSpace=Po,qs.toneMapping=Um),Io})(ke,Mt,We,Ao,bu):To(ke,Mt,We),B&&ke.isNodeMaterial&&B.onUpdateProgram(ke,gs,$e));let Om=!1,Ro=!1,Eu=!1,bt=gs.getUniforms(),zn=$e.uniforms;if(he.useProgram(gs.program)&&(Om=!0,Ro=!0,Eu=!0),ke.id!==K&&(K=ke.id,Ro=!0),Om||Z!==st){he.buffers.depth.getReversed()&&st.reversedDepth!==!0&&(st._reversedDepth=!0,st.updateProjectionMatrix()),bt.setValue(V,"projectionMatrix",st.projectionMatrix),bt.setValue(V,"viewMatrix",st.matrixWorldInverse);let _t=bt.map.cameraPosition;_t!==void 0&&_t.setValue(V,X.setFromMatrixPosition(st.matrixWorld)),Me.logarithmicDepthBuffer&&bt.setValue(V,"logDepthBufFC",2/(Math.log(st.far+1)/Math.LN2)),(ke.isMeshPhongMaterial||ke.isMeshToonMaterial||ke.isMeshLambertMaterial||ke.isMeshBasicMaterial||ke.isMeshStandardMaterial||ke.isShaderMaterial)&&bt.setValue(V,"isOrthographic",st.isOrthographicCamera===!0),Z!==st&&(Z=st,Ro=!0,Eu=!0)}if($e.needsLights&&(Gi.state.sunShadowMap.length>0&&bt.setValue(V,"sunShadowMap",Gi.state.sunShadowMap,Ce),Gi.state.directionalShadowMap.length>0&&bt.setValue(V,"directionalShadowMap",Gi.state.directionalShadowMap,Ce),Gi.state.spotShadowMap.length>0&&bt.setValue(V,"spotShadowMap",Gi.state.spotShadowMap,Ce),Gi.state.pointShadowMap.length>0&&bt.setValue(V,"pointShadowMap",Gi.state.pointShadowMap,Ce)),We.isSkinnedMesh){bt.setOptional(V,We,"bindMatrix"),bt.setOptional(V,We,"bindMatrixInverse");let _t=We.skeleton;_t&&(_t.boneTexture===null&&_t.computeBoneTexture(),bt.setValue(V,"boneTexture",_t.boneTexture,Ce))}We.isBatchedMesh&&(bt.setOptional(V,We,"batchingTexture"),bt.setValue(V,"batchingTexture",We._matricesTexture,Ce),bt.setOptional(V,We,"batchingIdTexture"),bt.setValue(V,"batchingIdTexture",We._indirectTexture,Ce),bt.setOptional(V,We,"batchingColorTexture"),We._colorsTexture!==null&&bt.setValue(V,"batchingColorTexture",We._colorsTexture,Ce));let Tu=nn.morphAttributes;if(Tu.position===void 0&&Tu.normal===void 0&&Tu.color===void 0||tt.update(We,nn,gs),(Ro||$e.receiveShadow!==We.receiveShadow)&&($e.receiveShadow=We.receiveShadow,bt.setValue(V,"receiveShadow",We.receiveShadow)),(ke.isMeshStandardMaterial||ke.isMeshLambertMaterial||ke.isMeshPhongMaterial)&&ke.envMap===null&&Mt.environment!==null&&(zn.envMapIntensity.value=Mt.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=QA()),Ro){if(bt.setValue(V,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&(Rn=Eu,(kn=zn).ambientLightColor.needsUpdate=Rn,kn.lightProbe.needsUpdate=Rn,kn.sunLights.needsUpdate=Rn,kn.sunLightShadows.needsUpdate=Rn,kn.directionalLights.needsUpdate=Rn,kn.directionalLightShadows.needsUpdate=Rn,kn.pointLights.needsUpdate=Rn,kn.pointLightShadows.needsUpdate=Rn,kn.spotLights.needsUpdate=Rn,kn.spotLightShadows.needsUpdate=Rn,kn.rectAreaLights.needsUpdate=Rn,kn.hemisphereLights.needsUpdate=Rn),Kn&&ke.fog===!0&&Lt.refreshFogUniforms(zn,Kn),Lt.refreshMaterialUniforms(zn,ke,xe,ce,M.state.transmissionRenderTarget[st.id]),$e.needsLights&&$e.numLightProbeGrids>0){let _t=x,Vn=0;for(let ei of M.state.lightProbeGridArray)ei.texture!==null&&(_t.textures[Vn]=ei.texture,_t.min[Vn]=ei.boundingBox.min,_t.max[Vn]=ei.boundingBox.max,_t.resolution[Vn]=ei.resolution,Vn++);for(let ei in _t)_t[ei].length=Vn;zn.probesSH.value=_t.textures,zn.probesMin.value=_t.min,zn.probesMax.value=_t.max,zn.probesResolution.value=_t.resolution}lo.upload(V,Nm($e),zn,Ce)}var kn,Rn;if(ke.isShaderMaterial&&ke.uniformsNeedUpdate===!0&&(lo.upload(V,Nm($e),zn,Ce),ke.uniformsNeedUpdate=!1),ke.isSpriteMaterial&&bt.setValue(V,"center",We.center),bt.setValue(V,"modelViewMatrix",We.modelViewMatrix),bt.setValue(V,"normalMatrix",We.normalMatrix),bt.setValue(V,"modelMatrix",We.matrixWorld),ke.uniformsGroups!==void 0){let _t=ke.uniformsGroups;for(let Vn=0,ei=_t.length;Vn<ei;Vn++){let Po=_t[Vn];ki.update(Po,gs),ki.bind(Po,gs)}}return gs})(A,W,J,ie,ee);he.setMaterial(ie,be);let Re=J.index,Fe=1;if(ie.wireframe===!0){if(Re=Se.getWireframeAttribute(J),Re===void 0)return;Fe=2}let at=J.drawRange,ct=J.attributes.position,Ie=at.start*Fe,it=(at.start+at.count)*Fe;ge!==null&&(Ie=Math.max(Ie,ge.start*Fe),it=Math.min(it,(ge.start+ge.count)*Fe)),Re!==null?(Ie=Math.max(Ie,0),it=Math.min(it,Re.count)):ct!=null&&(Ie=Math.max(Ie,0),it=Math.min(it,ct.count));let Jt=it-Ie;if(Jt<0||Jt===1/0)return;let Ct;an.setup(ee,ie,Ee,J,Re);let Rt=on;if(Re!==null&&(Ct=ot.get(Re),Rt=Zt,Rt.setIndex(Ct)),ee.isMesh)ie.wireframe===!0?(he.setLineWidth(ie.wireframeLinewidth*re()),Rt.setMode(V.LINES)):Rt.setMode(V.TRIANGLES);else if(ee.isLine){let st=ie.linewidth;st===void 0&&(st=1),he.setLineWidth(st*re()),ee.isLineSegments?Rt.setMode(V.LINES):ee.isLineLoop?Rt.setMode(V.LINE_LOOP):Rt.setMode(V.LINE_STRIP)}else ee.isPoints?Rt.setMode(V.POINTS):ee.isSprite&&Rt.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let st=ee._multiDrawStarts,Mt=ee._multiDrawCounts,nn=ee._multiDrawCount,ke=Re?ot.get(Re).bytesPerElement:1,We=we.get(ie).currentProgram.getUniforms();for(let Kn=0;Kn<nn;Kn++)We.setValue(V,"_gl_DrawID",Kn),Rt.render(st[Kn]/ke,Mt[Kn])}else if(ee.isInstancedMesh)Rt.renderInstances(Ie,Jt,ee.count);else if(J.isInstancedBufferGeometry){let st=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Mt=Math.min(J.instanceCount,st);Rt.renderInstances(Ie,Jt,Mt)}else Rt.render(Ie,Jt)},this.compile=function(A,W,J=null){J===null&&(J=A),B!==null&&B.renderStart(A,W,J),M=Tt.get(J),M.init(W),P.push(M),J.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),A!==J&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),N=this.localClippingEnabled,b=At.init(this.clippingPlanes,N),b===!0&&At.setGlobalState(this.clippingPlanes,W),B!==null&&Pe.render(M.state.shadowsArray,J,W);let ie=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ge=ee.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){let Ee=ge[be];Tm(Ee,J,W,ee),ie.add(Ee)}else Tm(ge,J,W,ee),ie.add(ge)}),M=P.pop(),B!==null&&B.renderEnd(),ie},this.compileAsync=function(A,W,J=null){let ie=this.compile(A,W,J);return new Promise(ee=>{function ge(){ie.forEach(function(be){let Ee=we.get(be).currentProgram;(Ee===void 0||Ee.isReady())&&ie.delete(be)}),ie.size!==0?setTimeout(ge,10):ee(A)}ve.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let yu=null;function Am(){Ws.stop()}function Cm(){Ws.start()}let Ws=new Pv;function xu(A,W,J,ie){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let ge=W.isArrayCamera?E:te;if(!A.frustumCulled||A.intersectsFrustum(ge)){ie&&Q.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let be=De.update(A),Ee=A.material;Ee.visible&&S.push(A,be,Ee,J,Q.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let ge=W.isArrayCamera?E:te;if(!A.frustumCulled||A.intersectsFrustum(ge)){let be=De.update(A),Ee=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Q.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Q.copy(be.boundingSphere.center)),Q.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(Ee)){let Re=be.groups;for(let Fe=0,at=Re.length;Fe<at;Fe++){let ct=Re[Fe],Ie=Ee[ct.materialIndex];Ie&&Ie.visible&&S.push(A,be,Ie,J,Q.z,ct,W)}}else Ee.visible&&S.push(A,be,Ee,J,Q.z,null,W)}}}let ee=A.children;for(let ge=0,be=ee.length;ge<be;ge++)xu(ee[ge],W,J,ie)}function Rm(A,W,J,ie){let{opaque:ee,transmissive:ge,transparent:be}=A;M.setupLightsView(J),b===!0&&At.setGlobalState(C.clippingPlanes,J),ie&&he.viewport(pe.copy(ie)),ee.length>0&&al(ee,W,J),ge.length>0&&al(ge,W,J),be.length>0&&al(be,W,J),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Pm(A,W,J,ie){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let ct=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new Dn(1,1,{generateMipmaps:!0,type:ct?Ai:ai,minFilter:Ns,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:rt.workingColorSpace})}let ee=M.state.transmissionRenderTarget[ie.id],ge=ie.viewport||pe;ee.setSize(ge.z*C.transmissionResolutionScale,ge.w*C.transmissionResolutionScale);let be=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Re=C.getActiveMipmapLevel();C.setRenderTarget(ee),C.getClearColor(fe),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),F&&nt.render(J);let Fe=C.toneMapping;C.toneMapping=Ti;let at=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),b===!0&&At.setGlobalState(C.clippingPlanes,ie),al(A,J,ie),Ce.updateMultisampleRenderTarget(ee),Ce.updateRenderTargetMipmap(ee),ve.has("WEBGL_multisampled_render_to_texture")===!1){let ct=!1;for(let Ie=0,it=W.length;Ie<it;Ie++){let Jt=W[Ie],{object:Ct,geometry:Rt,material:st,group:Mt}=Jt;if(st.side===Ei&&Ct.layers.test(ie.layers)){let nn=st.side;st.side=hn,st.needsUpdate=!0,Im(Ct,J,ie,Rt,st,Mt),st.side=nn,st.needsUpdate=!0,ct=!0}}ct===!0&&(Ce.updateMultisampleRenderTarget(ee),Ce.updateRenderTargetMipmap(ee))}C.setRenderTarget(be,Ee,Re),C.setClearColor(fe,ae),at!==void 0&&(ie.viewport=at),C.toneMapping=Fe}function al(A,W,J){let ie=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,ge=A.length;ee<ge;ee++){let be=A[ee],{object:Ee,geometry:Re,group:Fe}=be,at=be.material;at.allowOverride===!0&&ie!==null&&(at=ie),Ee.layers.test(J.layers)&&Im(Ee,W,J,Re,at,Fe)}}function Im(A,W,J,ie,ee,ge){B!==null&&ee.isNodeMaterial&&B.setObject(A,ee),A.onBeforeRender(C,W,J,ie,ee,ge),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(C,W,J,ie,A,ge),ee.transparent===!0&&ee.side===Ei&&ee.forceSinglePass===!1?(ee.side=hn,ee.needsUpdate=!0,C.renderBufferDirect(J,W,ie,ee,A,ge),ee.side=no,ee.needsUpdate=!0,C.renderBufferDirect(J,W,ie,ee,A,ge),ee.side=Ei):C.renderBufferDirect(J,W,ie,ee,A,ge),A.onAfterRender(C,W,J,ie,ee,ge)}function Lm(A){let W=0;for(let J of A)J.texture!==null&&W++;return W}function To(A,W,J){W.isScene!==!0&&(W=oe);let ie=we.get(A),ee=M.state.lights,ge=M.state.shadowsArray,be=ee.state.version,Ee=Je.getParameters(A,ee.state,ge,W,J,M.state.lightProbeGridArray),Re=Je.getProgramCacheKey(Ee),Fe=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ie.fog=W.fog;let at=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=pt.get(A.envMap||ie.environment,at),ie.envMapRotation=ie.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Fe===void 0&&(A.addEventListener("dispose",Em),Fe=new Map,ie.programs=Fe,ie.programVariants=new Map);let ct=Fe.get(Re);if(ct!==void 0){if(ie.currentProgram===ct&&ie.lightsStateVersion===be)return Dm(A,Ee),ct}else Ee.uniforms=Je.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,J,Ee),A.onBeforeCompile(Ee,C),ct=Je.acquireProgram(Ee,Re),Fe.set(Re,ct),ie.uniforms=Ee.uniforms;let Ie=ie.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ie.clippingPlanes=At.uniform),Dm(A,Ee),ie.needsLights=(function(it){return it.isMeshLambertMaterial||it.isMeshToonMaterial||it.isMeshPhongMaterial||it.isMeshStandardMaterial||it.isShadowMaterial||it.isShaderMaterial&&it.lights===!0})(A),ie.lightsStateVersion=be,ie.needsLights&&(Ie.ambientLightColor.value=ee.state.ambient,Ie.lightProbe.value=ee.state.probe,Ie.sunLights.value=ee.state.sun,Ie.sunLightShadows.value=ee.state.sunShadow,Ie.directionalLights.value=ee.state.directional,Ie.directionalLightShadows.value=ee.state.directionalShadow,Ie.spotLights.value=ee.state.spot,Ie.spotLightShadows.value=ee.state.spotShadow,Ie.rectAreaLights.value=ee.state.rectArea,Ie.ltc_1.value=ee.state.rectAreaLTC1,Ie.ltc_2.value=ee.state.rectAreaLTC2,Ie.pointLights.value=ee.state.point,Ie.pointLightShadows.value=ee.state.pointShadow,Ie.hemisphereLights.value=ee.state.hemi,Ie.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ie.sunShadowCascade.value=ee.state.sunShadowCascade,Ie.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ie.spotLightMatrix.value=ee.state.spotLightMatrix,Ie.spotLightMap.value=ee.state.spotLightMap,Ie.pointShadowMatrix.value=ee.state.pointShadowMatrix),ie.numLightProbeGrids=Lm(M.state.lightProbeGridArray),ie.currentProgram=ct,ie.uniformsList=null,ct}function Nm(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=lo.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Dm(A,W){let J=we.get(A);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Fm(A){let W=we.get(A);return W.__readFormat===A.format&&W.__readType===A.type||(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Me.textureFormatReadable(A.format),W.__typeReadable=Me.textureTypeReadable(A.type)),W}Ws.setAnimationLoop(function(A){yu&&yu(A)}),typeof self<"u"&&Ws.setContext(self),this.setAnimationLoop=function(A){yu=A,Ot.setAnimationLoop(A),A===null?Ws.stop():Ws.start()},Ot.addEventListener("sessionstart",Am),Ot.addEventListener("sessionend",Cm),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0)return void ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(G===!0)return;B!==null&&B.renderStart(A,W);let J=Ot.enabled===!0&&Ot.isPresenting===!0,ie=L!==null&&(q===null||J)&&L.begin(C,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Ot.enabled!==!0||Ot.isPresenting!==!0||L!==null&&L.isCompositing()!==!1||(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(W),W=Ot.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,W,q),M=Tt.get(A,P.length),M.init(W),M.state.textureUnits=Ce.getTextureUnits(),P.push(M),j.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?E.setFromArrayCamera(W):te.setFromProjectionMatrix(j,Op,W.reversedDepth),N=this.localClippingEnabled,b=At.init(this.clippingPlanes,N),S=ft.get(A,T.length),S.init(),T.push(S),this.info.render.frame++,Ot.enabled===!0&&Ot.isPresenting===!0){let ge=C.xr.getDepthSensingMesh();ge!==null&&xu(ge,W,-1/0,C.sortObjects)}xu(A,W,0,C.sortObjects),S.finish(),B!==null&&B.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(_e,ne),F=Ot.enabled===!1||Ot.isPresenting===!1||Ot.hasDepthSensing()===!1,F&&nt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),b===!0&&At.beginShadows();let ee=M.state.shadowsArray;if(Pe.render(ee,A,W),b===!0&&At.endShadows(),(ie&&L.hasRenderPass())===!1){let ge=S.opaque,be=S.transmissive;if(M.setupLights(),W.isArrayCamera){let Ee=W.cameras;if(be.length>0)for(let Re=0,Fe=Ee.length;Re<Fe;Re++)Pm(ge,be,A,Ee[Re]);F&&nt.render(A);for(let Re=0,Fe=Ee.length;Re<Fe;Re++){let at=Ee[Re];Rm(S,A,at,at.viewport)}}else be.length>0&&Pm(ge,be,A,W),F&&nt.render(A),Rm(S,A,W)}q!==null&&U===0&&(Ce.updateMultisampleRenderTarget(q),Ce.updateRenderTargetMipmap(q)),ie&&L.end(C),A.isScene===!0&&A.onAfterRender(C,A,W),an.resetDefaultState(),K=-1,Z=null,P.pop(),P.length>0?(M=P[P.length-1],Ce.setTextureUnits(M.state.textureUnits),b===!0&&At.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,T.pop(),S=T.length>0?T[T.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,W,J){let ie=we.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),we.get(A.texture).__webglTexture=W,we.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:J,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let J=we.get(A);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,J=0){q=A,O=W,U=J;let ie=null,ee=!1,ge=!1;if(A){let be=we.get(A);if(be.__useDefaultFramebuffer!==void 0)return he.bindFramebuffer(V.FRAMEBUFFER,be.__webglFramebuffer),pe.copy(A.viewport),H.copy(A.scissor),ue=A.scissorTest,he.viewport(pe),he.scissor(H),he.setScissorTest(ue),void(K=-1);if(be.__webglFramebuffer===void 0)Ce.setupRenderTarget(A);else if(be.__hasExternalTextures)Ce.rebindTextures(A,we.get(A.texture).__webglTexture,we.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Fe=A.depthTexture;if(be.__boundDepthTexture!==Fe){if(Fe!==null&&we.has(Fe)&&(A.width!==Fe.image.width||A.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(A)}}let Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ge=!0);let Re=we.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ie=Array.isArray(Re[W])?Re[W][J]:Re[W],ee=!0):ie=A.samples>0&&Ce.useMultisampledRTT(A)===!1?we.get(A).__webglMultisampledFramebuffer:Array.isArray(Re)?Re[J]:Re,pe.copy(A.viewport),H.copy(A.scissor),ue=A.scissorTest}else pe.copy(Y).multiplyScalar(xe).floor(),H.copy(se).multiplyScalar(xe).floor(),ue=I;if(J!==0&&(ie=D),he.bindFramebuffer(V.FRAMEBUFFER,ie)&&he.drawBuffers(A,ie),he.viewport(pe),he.scissor(H),he.setScissorTest(ue),ee){let be=we.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,be.__webglTexture,J)}else if(ge){let be=W;for(let Ee=0;Ee<A.textures.length;Ee++){let Re=we.get(A.textures[Ee]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ee,Re.__webglTexture,J,be)}}else if(A!==null&&J!==0){let be=we.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,J)}K=-1},this.readRenderTargetPixels=function(A,W,J,ie,ee,ge,be,Ee=0){if(!A||!A.isWebGLRenderTarget)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be],Array.isArray(Re)&&(Re=Re[0])),Re){he.bindFramebuffer(V.FRAMEBUFFER,Re);try{let Fe=A.textures[Ee],at=Fe.format,ct=Fe.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let Ie=Fm(Fe);if(Ie.__formatReadable===!1)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=A.width-ie&&J>=0&&J<=A.height-ee&&V.readPixels(W,J,ie,ee,Nt.convert(at),Nt.convert(ct),ge)}finally{let Fe=q!==null?we.get(q).__webglFramebuffer:null;he.bindFramebuffer(V.FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(A,W,J,ie,ee,ge,be,Ee=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be],Array.isArray(Re)&&(Re=Re[0])),Re){if(W>=0&&W<=A.width-ie&&J>=0&&J<=A.height-ee){he.bindFramebuffer(V.FRAMEBUFFER,Re);let Fe=A.textures[Ee],at=Fe.format,ct=Fe.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let Ie=Fm(Fe);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let it=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,it),V.bufferData(V.PIXEL_PACK_BUFFER,ge.byteLength,V.STREAM_READ),V.readPixels(W,J,ie,ee,Nt.convert(at),Nt.convert(ct),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Jt=q!==null?we.get(q).__webglFramebuffer:null;he.bindFramebuffer(V.FRAMEBUFFER,Jt);let Ct=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Qg(V,Ct,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,it),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ge),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(it),V.deleteSync(Ct),ge}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,J=0){let ie=Math.pow(2,-J),ee=Math.floor(A.image.width*ie),ge=Math.floor(A.image.height*ie),be=W!==null?W.x:0,Ee=W!==null?W.y:0;Ce.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,be,Ee,ee,ge),he.unbindTexture()},this.copyTextureToTexture=function(A,W,J=null,ie=null,ee=0,ge=0){let be,Ee,Re,Fe,at,ct,Ie,it,Jt,Ct=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(J!==null)be=J.max.x-J.min.x,Ee=J.max.y-J.min.y,Re=J.isBox3?J.max.z-J.min.z:1,Fe=J.min.x,at=J.min.y,ct=J.isBox3?J.min.z:0;else{let hi=Math.pow(2,-ee);be=Math.floor(Ct.width*hi),Ee=Math.floor(Ct.height*hi),Re=A.isDataArrayTexture?Ct.depth:A.isData3DTexture?Math.floor(Ct.depth*hi):1,Fe=0,at=0,ct=0}ie!==null?(Ie=ie.x,it=ie.y,Jt=ie.z):(Ie=0,it=0,Jt=0);let Rt=Nt.convert(W.format),st=Nt.convert(W.type),Mt;W.isData3DTexture?(Ce.setTexture3D(W,0),Mt=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ce.setTexture2DArray(W,0),Mt=V.TEXTURE_2D_ARRAY):(Ce.setTexture2D(W,0),Mt=V.TEXTURE_2D),he.activeTexture(V.TEXTURE0),he.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),he.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),he.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let nn=he.getParameter(V.UNPACK_ROW_LENGTH),ke=he.getParameter(V.UNPACK_IMAGE_HEIGHT),We=he.getParameter(V.UNPACK_SKIP_PIXELS),Kn=he.getParameter(V.UNPACK_SKIP_ROWS),Su=he.getParameter(V.UNPACK_SKIP_IMAGES);he.pixelStorei(V.UNPACK_ROW_LENGTH,Ct.width),he.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ct.height),he.pixelStorei(V.UNPACK_SKIP_PIXELS,Fe),he.pixelStorei(V.UNPACK_SKIP_ROWS,at),he.pixelStorei(V.UNPACK_SKIP_IMAGES,ct);let Ao=A.isDataArrayTexture||A.isData3DTexture,Co=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let hi=we.get(A),gr=we.get(W),Vi=we.get(hi.__renderTarget),Mu=we.get(gr.__renderTarget);he.bindFramebuffer(V.READ_FRAMEBUFFER,Vi.__webglFramebuffer),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,Mu.__webglFramebuffer);for(let vr=0;vr<Re;vr++)Ao&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.get(A).__webglTexture,ee,ct+vr),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.get(W).__webglTexture,ge,Jt+vr)),V.blitFramebuffer(Fe,at,Fe+be,at+Ee,Ie,it,Ie+be,it+Ee,V.DEPTH_BUFFER_BIT,V.NEAREST);he.bindFramebuffer(V.READ_FRAMEBUFFER,null),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||we.has(A)){let hi=we.get(A),gr=we.get(W);he.bindFramebuffer(V.READ_FRAMEBUFFER,z),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let Vi=0;Vi<Re;Vi++)Ao?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,hi.__webglTexture,ee,ct+Vi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,hi.__webglTexture,ee),Co?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,gr.__webglTexture,ge,Jt+Vi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,gr.__webglTexture,ge),ee!==0?V.blitFramebuffer(Fe,at,Fe+be,at+Ee,Ie,it,Ie+be,it+Ee,V.COLOR_BUFFER_BIT,V.NEAREST):Co?V.copyTexSubImage3D(Mt,ge,Ie,it,Jt+Vi,Fe,at,be,Ee):V.copyTexSubImage2D(Mt,ge,Ie,it,Fe,at,be,Ee);he.bindFramebuffer(V.READ_FRAMEBUFFER,null),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Co?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Mt,ge,Ie,it,Jt,be,Ee,Re,Rt,st,Ct.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Mt,ge,Ie,it,Jt,be,Ee,Re,Rt,Ct.data):V.texSubImage3D(Mt,ge,Ie,it,Jt,be,Ee,Re,Rt,st,Ct):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ge,Ie,it,be,Ee,Rt,st,Ct.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ge,Ie,it,Ct.width,Ct.height,Rt,Ct.data):V.texSubImage2D(V.TEXTURE_2D,ge,Ie,it,be,Ee,Rt,st,Ct);he.pixelStorei(V.UNPACK_ROW_LENGTH,nn),he.pixelStorei(V.UNPACK_IMAGE_HEIGHT,ke),he.pixelStorei(V.UNPACK_SKIP_PIXELS,We),he.pixelStorei(V.UNPACK_SKIP_ROWS,Kn),he.pixelStorei(V.UNPACK_SKIP_IMAGES,Su),ge===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(Mt),he.unbindTexture()},this.initRenderTarget=function(A){we.get(A).__webglFramebuffer===void 0&&Ce.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ce.setTextureCube(A,0):A.isData3DTexture?Ce.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ce.setTexture2DArray(A,0):Ce.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){O=0,U=0,q=null,he.reset(),an.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Op}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=rt._getDrawingBufferColorSpace(e),t.unpackColorSpace=rt._getUnpackColorSpace()}};var lt={id:"trip",name:"\u51FA\u5DEE",caseShell:16758741,caseTrim:16774892,casePaw:16092077,casePocket:13680639,lining:13212275,lidInner:15982528,ground:16242878,bg:16642009,matcap:{key:[1,.95,.84],fill:[.62,.72,.9],ambient:[.64,.61,.58],rim:[1,.96,.9],keyGain:.5},items:{},decals:["ring"],decalColor:"#f58bad"},ph={"shirt.collar":16774892,"shirt.button":16752575,"shirt.pin":16777215,"jeans.bow":16774892,"jeans.heart":16758741,"jeans.stitch":16777215,"book.pages":16774892,"book.spine":16229315,"book.ribbon":13680639,"book.heart":16092077,"book.sticker":16777215,"book.sticker.face":16507840,"book.sticker.ear":13219317,"charger.cable":11069135,"charger.plug":16767144,"charger.plug.tip":16774892,"charger.star":16774079,"charger.eye":9071210,"charger.blush":16361656,"bottle.lid":9427390,"bottle.straw":16758741,"bottle.bow":16774892,"bottle.face":5982824,"bottle.blush":16361656,"ball.stripe":16774892,"ball.mint":11069135,"ball.heart":16752575,"ball.star":16774079,"ball.valve":16774892,"camera.plate":16774892,"camera.side":10868991,"camera.ring":11069135,"camera.ring2":16767144,"camera.glass":5982824,"camera.shutter":16092077,"camera.window":16774079,"camera.bow":16758741,"camera.strap":16774892,"camera.charm":10868991,"socks.cuff":16774892,"socks.bow":16774892,"socks.paw":16774892,"hat.band":16767144,"hat.bow":16758741,"hat.flower":16777215,"hat.flower.core":16774079,"laptop.screen":16774892,"laptop.keys":16774892,"laptop.rainbow1":16758741,"laptop.rainbow2":16774079,"laptop.rainbow3":11069135,"laptop.star1":16767144,"laptop.star2":16758741,"laptop.star3":13680639,"laptop.sticker":16777215,"laptop.sticker.ear":16758741,"laptop.heart":16092077,"kit.zip":16774892,"kit.paw":16774892,"kit.charm":16111024,"toy.muzzle":16767144,"toy.belly":16774892,"toy.earInner":14086651,"toy.nose":9067068,"toy.eye":4861474,"toy.blush":16361656,"toy.bow":16774892},lf=[{id:"trip",name:"\u51FA\u5DEE",packed:!0},{id:"beach",name:"\u6D77\u6EE9",packed:!0},{id:"holiday",name:"\u8282\u65E5",packed:!1},{id:"winter",name:"\u51AC\u65E5",packed:!1}],ar=lt,ho=()=>ar,Bs=i=>typeof i=="number"?i:parseInt(String(i).replace("#",""),16);function eC(i){let e={};for(let n of dt)i.items&&i.items[n.id]!=null&&(e[n.id]=Bs(i.items[n.id]));let t={};for(let[n,s]of Object.entries(i.accents||{}))t[n]=Bs(s);return{...lt,...i,caseShell:Bs(i.caseShell??lt.caseShell),caseTrim:Bs(i.caseTrim??lt.caseTrim),lining:Bs(i.lining??lt.lining),lidInner:Bs(i.lidInner??lt.lidInner),ground:Bs(i.ground??lt.ground),bg:Bs(i.bg??lt.bg),matcap:{...lt.matcap,...i.matcap||{}},items:e,accents:{...ph,...t},decals:Array.isArray(i.decals)?i.decals:[]}}async function tC(i){let e=new AbortController,t=setTimeout(()=>e.abort(),2500);try{let n=await fetch(new URL("assets/themes/"+i+"/theme.json",document.baseURI).href,{signal:e.signal});if(!n.ok)throw new Error("HTTP "+n.status);return eC(await n.json())}finally{clearTimeout(t)}}async function kv(i){let e=i;if(!e)try{e=localStorage.getItem("g01.theme")||"trip"}catch{e="trip"}return cf(e)}async function cf(i){let e=lf.find(t=>t.id===i);if(!e||!e.packed||i===lt.id)ar=lt;else try{ar=await tC(i)}catch{ar=lt}try{localStorage.setItem("g01.theme",ar.id)}catch{}return ar}function hf(i){let e=ar.decals||[];if(!e.length)return null;let t=2166136261;for(let n of i)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return e[t%e.length]}var Vv=i=>{let e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]},Gv=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2];function Hv(i=lt.matcap){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=n.createImageData(256,256),r=i.key||lt.matcap.key,o=i.fill||lt.matcap.fill,a=i.ambient||lt.matcap.ambient,l=i.rim||lt.matcap.rim,c=i.keyGain??.78,h=Vv([-.5,.62,.6]),u=Vv([.6,-.35,.5]);for(let p=0;p<256;p++)for(let d=0;d<256;d++){let v=(d+.5)/256*2-1,m=1-(p+.5)/256*2,g=v*v+m*m,_=Math.sqrt(Math.max(0,1-g)),y=[v,m,_],x=Math.max(0,Gv(y,h)),S=Math.max(0,Gv(y,u)),M=x**28*.55,T=(1-_)**3*.28,P=(p*256+d)*4;for(let L=0;L<3;L++){let C=a[L]+r[L]*(c*x**1.5+M)+o[L]*.42*S+l[L]*T;s.data[P+L]=Math.round(Math.min(1,C)*255)}s.data[P+3]=255}n.putImageData(s,0,0);let f=new ss(t);return f.colorSpace=cs,f}var uf=(i,e,t)=>Math.max(e,Math.min(t,i));function Oe(i,e,t,n=.04,s=2){n=Math.min(n,i/2-1e-4,e/2-1e-4,t/2-1e-4);let r=new Xn(i,e,t,s,s,s),o=i/2-n,a=e/2-n,l=t/2-n,c=r.attributes.position,h=r.attributes.normal;for(let u=0;u<c.count;u++){let f=c.getX(u),p=c.getY(u),d=c.getZ(u),v=uf(f,-o,o),m=uf(p,-a,a),g=uf(d,-l,l),_=f-v,y=p-m,x=d-g,S=Math.hypot(_,y,x)||1;_/=S,y/=S,x/=S,c.setXYZ(u,v+_*n,m+y*n,g+x*n),h.setXYZ(u,_,y,x)}return r}function le(i,e=[0,0,0],t=[0,0,0],n=null,s={}){let r=new Ge().compose(new R(e[0],e[1],e[2]),new Dt().setFromEuler(new Fn(t[0],t[1],t[2])),new R(...n||[1,1,1]));return i.applyMatrix4(r),{geo:i,...s}}var Vt=(i,e,t,n=18)=>new bi(i,e,t,n),Ze=(i,e=16,t=12,...n)=>new Kr(i,e,t,...n),Xt=Math.PI/2;function Wv(i,e=[0,0,0],t=[0,0,0]){let n=new Ge().compose(new R(e[0],e[1],e[2]),new Dt().setFromEuler(new Fn(t[0],t[1],t[2])),new R(1,1,1));for(let s of i)s.geo.applyMatrix4(n);return i}function Us(i,e,t=[0,0,0],n=[0,0,0]){let s=o=>le(Ze(i*.55,10,8),[o*i*.62,0,0],[0,0,o*.5],[1.3,.5,.8],{accent:e}),r=le(Ze(i*.32,8,6),[0,0,.004],[0,0,0],[1,.75,1],{accent:e});return Wv([s(-1),s(1),r],t,n)}function Ua(i,e=.02){let t=i,n=new os;n.moveTo(0,-t),n.bezierCurveTo(-1.4*t,-.4*t,-1.6*t,.75*t,-.55*t,.85*t),n.bezierCurveTo(-.2*t,.9*t,0,.7*t,0,.45*t),n.bezierCurveTo(0,.7*t,.2*t,.9*t,.55*t,.85*t),n.bezierCurveTo(1.6*t,.75*t,1.4*t,-.4*t,0,-t);let s=new Ps(n,{depth:e,bevelEnabled:!0,bevelThickness:e*.3,bevelSize:e*.3,bevelSegments:2,curveSegments:10});return s.translate(0,0,-e/2),s}var fh=(i,e,t,n=.02)=>le(Ua(i,n),t,[-Xt,0,0],null,{accent:e});function iC(i,e=.012){let t=new os;for(let s=0;s<10;s++){let r=s%2?i*.45:i,o=Math.PI/2+s/10*Math.PI*2;s?t.lineTo(Math.cos(o)*r,Math.sin(o)*r):t.moveTo(Math.cos(o)*r,Math.sin(o)*r)}t.closePath();let n=new Ps(t,{depth:e,bevelEnabled:!1,curveSegments:4});return n.translate(0,0,-e/2),n}var Os=(i,e,t,n=0)=>le(iC(i),t,[-Xt,0,n],[1,1,1],{accent:e});function Oa(i,e,t,n=[0,0,0]){let s=[le(Ze(i,10,8),[0,-i*.9,0],[0,0,0],[1.15,1,.4],{accent:e})];for(let[r,o,a]of[[-1.15,.45,.55],[-.42,1.05,.6],[.42,1.05,.6],[1.15,.45,.55]])s.push(le(Ze(i*a,8,6),[r*i,o*i,0],[0,0,0],[1,1,.4],{accent:e}));return Wv(s,t,n)}function mh(i){let e=[],t=[],n=[],s=[];for(let o of i){let a=o.geo.index?o.geo.toNonIndexed():o.geo,l=a.attributes.position,c=a.attributes.normal;for(let h=0;h<l.count;h++){let u=l.getX(h),f=l.getY(h),p=l.getZ(h);e.push(u,f,p),t.push(c.getX(h),c.getY(h),c.getZ(h)),n.push(o.where&&o.where(u,f,p)||o.accent||"base"),s.push(o.shade??1)}}let r=new St;return r.setAttribute("position",new Ne(e,3)),r.setAttribute("normal",new Ne(t,3)),r.setAttribute("color",new Ne(new Float32Array(e.length),3)),r.userData={role:n,shade:s},r.computeBoundingSphere(),r}function qv(i,e,t){let n=new je(e),s=i.attributes.color,{role:r,shade:o}=i.userData,a={};for(let l=0;l<r.length;l++){let c=n;r[l]!=="base"&&(c=a[r[l]]||(a[r[l]]=new je(t[r[l]]??16777215))),s.setXYZ(l,c.r*o[l],c.g*o[l],c.b*o[l])}s.needsUpdate=!0}function sC(i,e,t,n,s=.01){let r=new os,o=i/2-s,a=e/2-s,l=.05;r.moveTo(-o+l,-a),r.lineTo(o-l,-a),r.quadraticCurveTo(o,-a,o,-a+l),r.lineTo(o,a-l),r.quadraticCurveTo(o,a,o-l,a),r.lineTo(n,a),r.absarc(0,a,n,0,Math.PI,!0),r.lineTo(-o+l,a),r.quadraticCurveTo(-o,a,-o,a-l),r.lineTo(-o,-a+l),r.quadraticCurveTo(-o,-a,-o+l,-a);let c=Math.max(.004,t-2*s),h=new Ps(r,{depth:c,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:10});return h.rotateX(Math.PI/2),h.translate(0,c/2,0),h}var rC={shirt:()=>[le(Oe(.36,.2,.46,.06),[0,0,.01]),le(Oe(.13,.17,.22,.05),[-.225,0,-.09],[0,.22,0]),le(Oe(.13,.17,.22,.05),[.225,0,-.09],[0,-.22,0]),le(Oe(.37,.08,.08,.035),[0,-.06,.21],[0,0,0],null,{shade:1.05}),le(Oe(.17,.05,.07,.02),[0,.1,-.2],[0,0,0],null,{accent:"shirt.collar"}),le(Oe(.04,.014,.26,.006),[0,.103,.04],[0,0,0],null,{shade:.9}),fh(.034,"shirt.button",[0,.1,.07],.014),le(Ze(.028,8,6),[-.075,.102,.02],[0,.3,0],[1.4,.3,.7],{accent:"shirt.pin"}),le(Ze(.02,8,6),[.07,.102,.1],[0,-.4,0],[1.3,.3,.6],{accent:"shirt.pin"})],jeans:()=>[le(Oe(.5,.26,.18,.06),[0,0,-.18]),le(Oe(.17,.26,.38,.055),[-.135,-.01,.08],[0,-.04,0]),le(Oe(.17,.26,.38,.055),[.135,-.01,.08],[0,.08,0]),le(Oe(.5,.02,.05,.01),[0,.135,-.245],[0,0,0],null,{shade:1.06}),le(Oe(.12,.012,.09,.02),[-.15,.134,-.17],[0,0,0],null,{shade:.93}),le(Oe(.12,.012,.09,.02),[.15,.134,-.17],[0,0,0],null,{shade:.93}),...Us(.045,"jeans.bow",[0,.142,-.21],[.15,0,0]),fh(.045,"jeans.heart",[.135,.124,.02],.012),...[-.218,-.052,.052,.218].map(i=>le(Oe(.012,.012,.34,.004),[i,.124,.09],[0,0,0],null,{accent:"jeans.stitch"}))],book:()=>[le(Oe(.46,.32,.34,.025)),le(Vt(.045,.045,.46,12),[0,0,-.165],[0,0,Xt],null,{accent:"book.spine"}),le(Oe(.42,.27,.025,.01),[0,0,.172],[0,0,0],null,{accent:"book.pages"}),le(Oe(.04,.012,.1,.004),[.1,-.1,.225],[0,0,.15],null,{accent:"book.ribbon"}),fh(.075,"book.heart",[0,.163,0],.016),le(Vt(.062,.062,.012,16),[.12,.163,-.08],[0,0,0],[1,1,1],{accent:"book.sticker"}),le(Vt(.04,.04,.014,14),[.12,.164,-.08],[0,0,0],[1,1,1],{accent:"book.sticker.face"}),le(Ze(.016,8,6),[.095,.166,-.105],[0,0,0],[.8,.4,1.2],{accent:"book.sticker.ear"}),le(Ze(.016,8,6),[.145,.166,-.105],[0,0,0],[.8,.4,1.2],{accent:"book.sticker.ear"})],charger:()=>[le(Oe(.2,.2,.16,.045),[-.1,0,0]),le(Vt(.018,.018,.07,8),[-.14,.13,0],[0,0,0],[1,1,1],{shade:.96}),le(Vt(.018,.018,.07,8),[-.06,.13,0],[0,0,0],[1,1,1],{shade:.96}),le(Vt(.009,.009,.012,6),[-.125,.03,.082],[Xt,0,0],[1,1,1],{accent:"charger.eye"}),le(Vt(.009,.009,.012,6),[-.075,.03,.082],[Xt,0,0],[1,1,1],{accent:"charger.eye"}),le(Ze(.03,8,6),[-.145,-.01,.08],[0,0,0],[1,.7,.3],{accent:"charger.blush"}),le(Ze(.03,8,6),[-.055,-.01,.08],[0,0,0],[1,.7,.3],{accent:"charger.blush"}),le(new On(.13,.03,8,28),[.08,-.07,0],[Xt,0,0],null,{accent:"charger.cable"}),le(new On(.1,.028,8,28),[.08,-.072,0],[Xt,0,0],null,{accent:"charger.cable"}),le(Vt(.022,.022,.08,10),[.08,-.01,-.15],[Xt,0,0],null,{accent:"charger.plug"}),le(Vt(.012,.012,.03,8),[.08,-.01,-.2],[Xt,0,0],null,{accent:"charger.plug.tip"}),Os(.035,"charger.star",[-.03,-.035,.17],.4)],bottle:()=>[le(Vt(.15,.135,.34,20),[0,-.07,0]),le(Vt(.155,.155,.03,20),[0,.1,0],[0,0,0],null,{accent:"bottle.lid"}),le(Ze(.15,20,12),[0,.1,0],[0,0,0],[1,.55,1],{accent:"bottle.lid"}),le(Ze(.045,10,8),[-.085,.175,0],[0,0,0],[1,1,.6],{accent:"bottle.lid"}),le(Ze(.045,10,8),[.085,.175,0],[0,0,0],[1,1,.6],{accent:"bottle.lid"}),le(Vt(.014,.014,.16,8),[.03,.18,0],[0,0,-.25],null,{accent:"bottle.straw"}),...Us(.03,"bottle.bow",[.02,.195,.02],[0,0,0]),le(Ze(.012,8,6),[-.045,0,.152],[0,0,0],[1,.5,.4],{accent:"bottle.face"}),le(Ze(.012,8,6),[.045,0,.152],[0,0,0],[1,.5,.4],{accent:"bottle.face"}),le(Ze(.009,6,5),[0,-.02,.153],[0,0,0],[1,1,.4],{accent:"bottle.face"}),le(Ze(.022,8,6),[-.078,-.015,.138],[0,0,0],[1,.7,.3],{accent:"bottle.blush"}),le(Ze(.022,8,6),[.078,-.015,.138],[0,0,0],[1,.7,.3],{accent:"bottle.blush"})],ball:()=>[le(Ze(.25,22,14),[0,0,0],[0,0,0],null,{where:(i,e,t)=>{let n=Math.floor((Math.atan2(t,i)+Math.PI)/(Math.PI/3));return n===2?"ball.mint":n%2===0?"ball.stripe":null}}),le(Ua(.05,.02),[.02,.03,.242],[0,0,0],null,{accent:"ball.heart"}),Os(.022,"ball.star",[-.1,-.08,.222],.3),Os(.018,"ball.star",[-.04,-.14,.196],-.4),Os(.02,"ball.star",[.05,-.13,.206],.8),le(Vt(.025,.025,.015,10),[0,.248,0],[0,0,0],null,{accent:"ball.valve"})],camera:()=>[le(Oe(.38,.2,.26,.03),[0,0,-.04]),le(Oe(.26,.014,.24,.012),[-.05,.103,-.04],[0,0,0],null,{accent:"camera.plate"}),le(Oe(.1,.014,.24,.006),[.13,.103,-.04],[0,0,0],null,{accent:"camera.side"}),le(Oe(.012,.16,.22,.006),[.19,0,-.04],[0,0,0],null,{accent:"camera.side"}),le(Vt(.115,.12,.17,20),[0,0,.185],[Xt,0,0],null,{shade:1.12}),le(Vt(.095,.095,.03,20),[0,0,.262],[Xt,0,0],null,{accent:"camera.ring"}),le(Vt(.08,.08,.012,20),[0,0,.279],[Xt,0,0],null,{accent:"camera.ring2"}),le(Vt(.065,.065,.012,20),[0,0,.286],[Xt,0,0],null,{accent:"camera.glass"}),le(Oe(.12,.05,.1,.02),[0,.115,-.06],[0,0,0],null,{accent:"camera.plate"}),le(Oe(.05,.02,.012,.004),[0,.125,-.008],[0,0,0],null,{accent:"camera.ring"}),le(Oe(.05,.02,.04,.006),[-.12,.105,-.1],[0,0,0],null,{accent:"camera.shutter"}),le(Oe(.05,.014,.04,.004),[.1,.104,-.12],[0,0,0],null,{accent:"camera.window"}),...Us(.045,"camera.bow",[.14,.118,-.02],[0,.3,0]),le(Oe(.022,.012,.12,.005),[.17,-.1,.08],[0,0,0],null,{accent:"camera.strap"}),le(new On(.07,.011,6,18),[.14,-.112,.16],[Xt,0,0],null,{accent:"camera.strap"}),le(Ze(.02,8,6),[.14,-.09,.235],[0,0,0],[1,1,.8],{accent:"camera.charm"})],socks:()=>[le(Oe(.13,.11,.24,.025),[-.035,0,-.03],[0,0,0],null,{where:(i,e,t)=>e>.02&&t<-.09?"socks.cuff":null}),le(Oe(.2,.11,.13,.025),[.035,0,.085]),...Us(.03,"socks.bow",[-.035,.058,-.075],[0,0,0]),...Oa(.011,"socks.paw",[0,.056,.075],[-Xt,0,0]),...Oa(.011,"socks.paw",[.07,.056,.1],[-Xt,.3,0])],hat:()=>[le(Vt(.25,.23,.03,26),[0,-.075,0]),le(Vt(.125,.145,.16,22),[0,0,0],[0,0,0],null,{where:(i,e)=>e<-.045?"hat.band":null}),...Us(.06,"hat.bow",[.03,-.055,.155],[.1,0,0]),le(Ze(.02,8,6),[-.04,-.045,.15],[0,0,0],[1,1,.5],{accent:"hat.flower"}),le(Ze(.01,6,5),[-.04,-.043,.158],[0,0,0],[1,1,.5],{accent:"hat.flower.core"})],laptop:()=>[le(sC(.5,.36,.05,.05,.012)),le(Oe(.5,.03,.045,.012),[0,.012,-.165],[0,0,0],null,{shade:.92}),le(Oe(.42,.01,.16,.004),[0,.027,-.08],[0,0,0],null,{accent:"laptop.screen"}),le(new On(.07,.004,4,14,Math.PI),[.1,.033,-.05],[-Xt,0,0],null,{accent:"laptop.rainbow1"}),le(new On(.06,.004,4,14,Math.PI),[.1,.033,-.05],[-Xt,0,0],null,{accent:"laptop.rainbow2"}),le(new On(.05,.004,4,14,Math.PI),[.1,.033,-.05],[-Xt,0,0],null,{accent:"laptop.rainbow3"}),Os(.014,"laptop.star1",[-.12,.033,-.1],.2),Os(.014,"laptop.star2",[-.05,.033,-.05],-.3),Os(.014,"laptop.star3",[.02,.033,-.12],.5),Os(.014,"laptop.star1",[-.13,.033,-.03],.1),...[0,.035,.07].map((i,e)=>le(Oe(.3,.008,.028,.004),[0,.028,i],[0,0,0],null,{accent:"laptop.keys",shade:e%2?.96:1})),le(Oe(.08,.006,.04,.004),[0,.029,.105],[0,0,0],null,{accent:"laptop.keys",shade:.97}),le(Vt(.03,.03,.008,14),[-.1,.03,.13],[0,0,0],null,{accent:"laptop.sticker"}),le(Ze(.008,6,5),[-.11,.034,.112],[0,0,0],[.6,.3,1.3],{accent:"laptop.sticker.ear"}),le(Ze(.008,6,5),[-.09,.034,.112],[0,0,0],[.6,.3,1.3],{accent:"laptop.sticker.ear"}),fh(.018,"laptop.heart",[-.07,.03,.14],.008)],kit:()=>[le(new bi(.1,.1,.28,18,1,!1,Math.PI,Math.PI).rotateZ(-Math.PI/2),[0,-.1,0]),le(Oe(.28,.03,.2,.012),[0,-.085,0]),le(Oe(.28,.014,.02,.005),[0,.004,0],[0,0,0],null,{accent:"kit.zip"}),le(Oe(.06,.012,.026,.005),[.165,-.01,0],[0,0,.5],null,{accent:"kit.zip"}),...Oa(.016,"kit.paw",[0,-.02,.078],[-.78,0,0]),le(Ze(.018,8,6),[.185,-.035,0],[0,0,0],[1,1,.9],{accent:"kit.charm"})],toy:()=>[le(Ze(.115,16,12),[0,-.04,0],[0,0,0],[1,.85,.75],{where:(i,e,t)=>e<-.04&&t>.055?"toy.belly":null}),le(Ze(.09,16,12),[0,.065,.02]),le(Ze(.042,10,8),[-.078,.145,.01]),le(Ze(.042,10,8),[.078,.145,.01]),le(Ze(.026,8,6),[-.078,.148,.046],[0,0,0],[1,1,.5],{accent:"toy.earInner"}),le(Ze(.026,8,6),[.078,.148,.046],[0,0,0],[1,1,.5],{accent:"toy.earInner"}),le(Ze(.04,10,8),[0,.05,.105],[0,0,0],[1,.8,.6],{accent:"toy.muzzle"}),le(Ze(.012,6,5),[0,.058,.128],[0,0,0],[1,.8,.6],{accent:"toy.nose"}),le(Ze(.014,8,6),[-.035,.085,.1],[0,0,0],[1,1,.5],{accent:"toy.eye"}),le(Ze(.014,8,6),[.035,.085,.1],[0,0,0],[1,1,.5],{accent:"toy.eye"}),le(Ze(.018,8,6),[-.06,.045,.09],[0,0,0],[1,.7,.4],{accent:"toy.blush"}),le(Ze(.018,8,6),[.06,.045,.09],[0,0,0],[1,.7,.4],{accent:"toy.blush"}),le(Ze(.045,10,8),[-.135,-.03,.03]),le(Ze(.045,10,8),[.135,-.03,.03]),le(Ze(.035,8,6),[-.07,-.11,.07]),le(Ze(.035,8,6),[.07,-.11,.07]),...Us(.032,"toy.bow",[.1,.172,.02],[0,0,-.5])]};function Xv(i){let e=dt[i],t=mh((rC[e.id]||(()=>[le(Oe(...e.size,.03))]))());return e.id==="socks"&&t.scale(1.3,1.3,1.3),t}function jv(){return Oe(1,.026,.07,.008)}function Yv(){return Oe(.085,.038,.1,.012)}function gh(i){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");if(i==="ring")n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.arc(64/2,64/2,64/2-6,0,Math.PI*2),n.stroke(),n.filter="blur(2px)",n.drawImage(t,0,0);else{let r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64)}let s=new ss(t);return s.colorSpace=cs,s}function $v(i,e=lt.decalColor){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(s.translate(256/2,256/2),s.fillStyle=e,s.strokeStyle=e,s.lineCap="round",s.lineJoin="round",i==="palm"){s.lineWidth=16,s.beginPath(),s.moveTo(-14,96),s.quadraticCurveTo(-6,20,14,-26),s.stroke(),s.lineWidth=12;for(let[o,a]of[[-92,-18],[-70,-62],[-16,-86],[40,-70],[78,-26]])s.beginPath(),s.moveTo(14,-26),s.quadraticCurveTo((14+o)/2,(a-26)/2-40,o,a),s.stroke()}else if(i==="sun"){s.beginPath(),s.arc(0,0,44,0,Math.PI*2),s.fill(),s.lineWidth=12;for(let o=0;o<8;o++){let a=o/8*Math.PI*2;s.beginPath(),s.moveTo(Math.cos(a)*66,Math.sin(a)*66),s.lineTo(Math.cos(a)*92,Math.sin(a)*92),s.stroke()}}else if(i==="shell"){s.beginPath(),s.moveTo(0,84);for(let o=0;o<=8;o++){let a=Math.PI+o/8*Math.PI;s.lineTo(Math.cos(a)*92,Math.sin(a)*92+14)}s.closePath(),s.fill()}else{s.beginPath();for(let o=0;o<10;o++){let a=o%2?40:96,l=-Math.PI/2+o/10*Math.PI*2;s.lineTo(Math.cos(l)*a,Math.sin(l)*a)}s.closePath(),s.fill()}let r=new ss(n);return r.colorSpace=cs,r}var ps=document.querySelector("#c"),df=new URLSearchParams(location.search),Zv={aa:df.get("aa")!=="0"&&Ue.RENDER.antialias,pr:df.has("pr")?Kt(Number(df.get("pr"))||1,.25,2):Math.min(window.devicePixelRatio,Ue.RENDER.maxPixelRatio)},oC=2,Wa=Ue.CASE,ds=null,en=null,tn=null;var yh=new R(0,1.6,1).normalize(),Jv=new R(0,yh.z,-yh.y).normalize(),Kv=-.12,wh=lt,uo=null,vh=null,mo=null,Eh=Ue.LIMITS.maxItems,Th=dt.map((i,e)=>Xv(e)),Sf=dt.map(i=>new Tn({color:16777215,vertexColors:!0,transparent:(i.alpha??1)<1,opacity:i.alpha??1})),aC=new En({color:0}),Ii=dt.map((i,e)=>{let t=new Mi(Th[e],Sf[e],Eh);return t.instanceMatrix.setUsage(oo),t.frustumCulled=!1,t.userData.type=e,t.count=0,t}),Vs=dt.map(()=>[]),$n=new Mi(new $r(1,18).rotateX(-Math.PI/2),new En({map:gh("blob"),color:7032678,transparent:!0,opacity:.5,depthWrite:!1}),Eh);$n.instanceMatrix.setUsage(oo);$n.frustumCulled=!1;$n.count=0;$n.renderOrder=1;var xh=[],gf=0,a_=12,lC=7297678,cC=16758531,Qv=.012,l_=new Tn({color:lC}),c_=new Tn({color:cC}),Li=new Mi(jv(),l_,a_),fs=new Mi(Yv(),c_,a_);for(let i of[Li,fs])i.instanceMatrix.setUsage(oo),i.frustumCulled=!1,i.count=0,i.visible=!1,i.renderOrder=2;var Sh=[],Va=0;function Mf(){let i=Va>0&&mo!=="silhouette";Li.visible=i,fs.visible=i}var h_=11187910,hC="#1f2a44",uC=.03,u_=Oe(1,1,1,.12),d_=new Tn({color:h_}),Zn=new Mi(u_,d_,Eh);function dC(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle=hC,t.font='bold 104px system-ui, -apple-system, "Segoe UI", "Noto Sans", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("?",128/2,128/2+6);let n=new ss(e);return n.colorSpace=cs,n}var Jn=new Mi(new oi(1,1),new En({map:dC(),transparent:!0,depthWrite:!1}),Eh);for(let i of[Zn,Jn])i.instanceMatrix.setUsage(oo),i.frustumCulled=!1,i.count=0,i.visible=!1;Zn.userData.fog=!0;Jn.renderOrder=3;var dn=[],p_=!1;function f_(){Zn.count=Jn.count=dn.length,Ah()}function Ah(){let i=p_&&mo!=="silhouette";Zn.visible=i&&Zn.count>0,Jn.visible=i&&Jn.count>0}function m_(i){p_=!!i,Ah()}var po=new Tn({color:lt.caseShell}),Ga=new Tn({color:lt.lining}),vf=new Tn({color:lt.lidInner}),Pi=new Tn({color:lt.caseTrim}),Mh=new Tn({color:lt.casePaw}),_f=new Tn({color:lt.casePocket}),pC=new En({color:14278115}),bf=new En({color:lt.ground}),fC=new En({color:16777215}),Ha=new yi,g_=[],v_=ao.degToRad(-105),mC=0,An={hinge:null,closed:!1,anim:null},za=null,ka=null,Yn=null;function jt(i,e,t,n,s,r=Ha){let o=new Ht(i,e);return o.position.set(t,n,s),o.userData.mat=e,r.add(o),g_.push(o),o}function gC(){let{w:i,d:e,h:t,wall:n}=Wa,s=.01;jt(Oe(i+2*n+2*s,.16,e+2*n+2*s,.05),Ga,0,-.08,0);for(let h of[-1,1])jt(Oe(n,t,e+2*n+2*s,.03),po,h*(i/2+s+n/2),t/2,0),jt(new Xn(s,t-.03,e),Ga,h*(i/2+s/2),(t-.03)/2,0),jt(Oe(i,t,n,.03),po,0,t/2,h*(e/2+s+n/2)),jt(new Xn(i,t-.03,s),Ga,0,(t-.03)/2,h*(e/2+s/2)),jt(Oe(n+2*s+.04,.03,e+2*n+2*s+.04,.012),Pi,h*(i/2+s+n/2),t+.015,0),jt(Oe(i,.03,n+2*s+.04,.012),Pi,0,t+.015,h*(e/2+s+n/2));let r=i/2+s+n/2,o=e/2+s+n/2,a=e/2+s+n;for(let h of[-1,1])for(let u of[-1,1])jt(Oe(.28,.28,.28,.09),Pi,h*r,-.02,u*o);jt(Oe(i*.4,.08,.08,.03),po,0,t*.55,a+.03),jt(mh(Us(.12,null,[0,0,0],[Math.PI/2,0,0])),Pi,-.16,t*.55,a+.075),jt(new On(.03,.008,6,12),Pi,.28,t*.55-.045,a+.06),jt(Ua(.11,.03),Pi,.28,t*.55-.19,a+.06),jt(Ua(.065,.014),Mh,.28,t*.55-.19,a+.082);for(let[h,u,f]of[[.78,.26,.2],[1.02,.58,-.35],[-.92,.33,.5]])jt(mh(Oa(.055,null,[0,0,0],[0,0,f])),Mh,h,u,a+.004);let l=new yi;l.position.set(0,t,-(e/2+s+n)),l.rotation.x=v_,Ha.add(l),jt(new bi(.045,.045,i*.92,10).rotateZ(Math.PI/2),Pi,0,t,-(e/2+s+n));let c=e+2*n+2*s;jt(Oe(i+2*n+2*s,.12,c,.05),po,0,.06,c/2,l),jt(Oe(i-.1,.04,e-.1,.015),vf,0,-.02,c/2,l);for(let h of[-1,1])for(let u of[.03,c-.03])jt(Oe(.26,.2,.26,.08),Pi,h*(i/2+n+s),.06,u,l);jt(Oe(i-.4,.012,c*.38,.01),_f,0,-.047,c*.78,l),Yn=new Ht(new oi(.7,.7),new En({transparent:!0,depthWrite:!1,opacity:.92})),Yn.rotation.x=Math.PI/2,Yn.position.set(i*.22,-.045,c*.42),Yn.visible=!1,l.add(Yn),An.hinge=l}var yf=[],__=null,vC=.9,pf=new R;function _C(i){let e=0;for(let t of yf)pf.copy(t).project(i),e=Math.max(e,Math.abs(pf.x),Math.abs(pf.y));return e}function y_(){ds=new hh({canvas:ps,antialias:Zv.aa,powerPreference:"high-performance"}),ds.setPixelRatio(Zv.pr),ds.shadowMap.enabled=!1,en=new oa,en.background=new je(lt.bg),tn=new _n(48,1,.1,60),za=new Ht(new oi(30,30),bf),za.rotation.x=-Math.PI/2,za.position.y=-.17,en.add(za),ka=new Ht(new oi(Wa.w+2.4,Wa.d+2.4),new En({map:gh("blob"),color:13209504,transparent:!0,opacity:.6,depthWrite:!1})),ka.rotation.x=-Math.PI/2,ka.position.y=-.165,en.add(ka),en.add(Ha),gC();for(let e of Ii)en.add(e);en.add($n),en.add(Li),en.add(fs),en.add(Zn),en.add(Jn);let i=gh("ring");for(let e=0;e<4;e++){let t=new ha(new Yr({map:i,color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));t.visible=!1,t.renderOrder=10,en.add(t),lr.push(t)}return vt.mesh=new Ht(Th[0],new En({color:16773800,side:hn,transparent:!0,opacity:.9,depthWrite:!1})),vt.mesh.visible=!1,vt.mesh.renderOrder=5,en.add(vt.mesh),Ha.updateMatrixWorld(!0),Ha.traverse(e=>{if(!e.isMesh)return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;for(let n of[t.min.x,t.max.x])for(let s of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])yf.push(e.localToWorld(new R(n,s,r)))}),__=new wn().setFromPoints(yf).getCenter(new R),Ch(wh),{renderer:ds,scene:en,camera:tn}}function Ch(i){wh=i,vh&&vh.dispose(),vh=Hv(i.matcap||lt.matcap);for(let e of[...Sf,po,Ga,vf,Pi,Mh,_f,l_,c_,d_])e.matcap=vh,e.needsUpdate=!0;dt.forEach((e,t)=>qv(Th[t],(i.items&&i.items[e.id])??e.color,i.accents||ph)),po.color.set(i.caseShell),Ga.color.set(i.lining),vf.color.set(i.lidInner??i.lining),Pi.color.set(i.caseTrim),Mh.color.set(i.casePaw??lt.casePaw),_f.color.set(i.casePocket??lt.casePocket),en&&en.background.set(mo==="silhouette"?16777215:i.bg),bf.color.set(i.ground),Rh(uo)}function Rh(i){uo=i||null,Yn&&(Yn.visible=!!uo&&mo!=="silhouette",uo&&(Yn.material.map&&Yn.material.map.dispose(),Yn.material.map=$v(uo,wh.decalColor||lt.decalColor),Yn.material.needsUpdate=!0))}function x_(i){mo=i||null;let e=mo==="silhouette";Ii.forEach((t,n)=>t.material=e?aC:Sf[n]);for(let t of g_)t.material=e?pC:t.userData.mat;za.material=e?fC:bf,en.background.set(e?16777215:wh.bg),$n.visible=!e,ka.visible=!e,Mf(),Ah();for(let t of lr)t.visible=!1;vt.item=null,Yn.visible=!e&&!!uo}function wf(i,e){let t=i?mC:v_;if(An.anim=null,An.closed=i,!e){An.hinge.rotation.x=t;return}An.anim={t0:performance.now(),from:An.hinge.rotation.x,to:t}}function S_(i){if(!An.anim)return;let e=Kt((i-An.anim.t0)/Ue.LID_MS,0,1),t=1-(1-e)**3;An.hinge.rotation.x=An.anim.from+(An.anim.to-An.anim.from)*t,e>=1&&(An.anim=null)}function M_(){return An.closed}var rn=new Ge,ks=new R,bh=new Dt,yC=new R(1,1,1),xC=new Dt,Ni=new R;function e_(i){if(i.shadow<0)return;let{x:e,y:t,z:n,w:s}=i.body.quaternion,r=1-2*(t*t+n*n),o=2*(e*t-n*s),a=2*(e*n+t*s),l=2*(e*t+n*s),c=1-2*(e*e+n*n),h=2*(t*n-e*s),u=2*(e*n-t*s),f=2*(t*n+e*s),p=1-2*(e*e+t*t),d=i.half.x,v=i.half.y,m=i.half.z,g=Math.abs(r)*d+Math.abs(o)*v+Math.abs(a)*m,_=Math.abs(u)*d+Math.abs(f)*v+Math.abs(p)*m,y=Math.abs(l)*d+Math.abs(c)*v+Math.abs(h)*m;ks.set(i.body.position.x,i.body.position.y-y+.006,i.body.position.z),Ni.set(g*1.3,1,_*1.3),rn.compose(ks,xC,Ni),$n.setMatrixAt(i.shadow,rn),$n.instanceMatrix.needsUpdate=!0}function SC(i){i.shadow=xh.length?xh.pop():gf++,$n.count=gf}function MC(i){i.shadow<0||(rn.makeScale(0,0,0),$n.setMatrixAt(i.shadow,rn),$n.instanceMatrix.needsUpdate=!0,xh.push(i.shadow),i.shadow=-1)}var bC=new Dt().setFromAxisAngle(new R(0,1,0),Math.PI/4),ff=new Dt,_h=new R;function t_(i){if(i.strap<0)return;let t=dt[i.type].shape==="box"?2*Math.hypot(i.half.x,i.half.z)*.92:2*i.half.x*.8;ff.copy(i.body.quaternion).multiply(bC),_h.set(0,i.half.y+Qv,0).applyQuaternion(i.body.quaternion).add(i.body.position),Ni.set(t,1,1),rn.compose(_h,ff,Ni),Li.setMatrixAt(i.strap,rn),_h.set(0,i.half.y+Qv+.034,0).applyQuaternion(i.body.quaternion).add(i.body.position),rn.compose(_h,ff,yC),fs.setMatrixAt(i.strap,rn),Li.instanceMatrix.needsUpdate=!0,fs.instanceMatrix.needsUpdate=!0}function wC(i){i.strap=Sh.length?Sh.pop():Va++,Li.count=Va,fs.count=Va,Mf()}function EC(i){i.strap<0||(rn.makeScale(0,0,0),Li.setMatrixAt(i.strap,rn),fs.setMatrixAt(i.strap,rn),Li.instanceMatrix.needsUpdate=!0,fs.instanceMatrix.needsUpdate=!0,Sh.push(i.strap),i.strap=-1)}function TC(i){let e=(i.pop||1)*2;ks.copy(i.body.position),bh.copy(i.body.quaternion),Ni.set(i.half.x*e,i.half.y*e,i.half.z*e),rn.compose(ks,bh,Ni),Zn.setMatrixAt(i.fogSlot,rn),Zn.instanceMatrix.needsUpdate=!0}function cr(i){if(i.fog){TC(i),i.needSync=!1,e_(i),t_(i);return}ks.copy(i.body.position),bh.copy(i.body.quaternion);let e=i.pop||1;Ni.set(e,e,e),rn.compose(ks,bh,Ni),Ii[i.type].setMatrixAt(i.slot,rn),Ii[i.type].instanceMatrix.needsUpdate=!0,i.needSync=!1,e_(i),t_(i)}function Ef(i){let e=Vs[i.type];i.fog=!1,i.fogSlot=-1,i.slot=e.length,e.push(i),Ii[i.type].count=e.length,i.shadow>=0||SC(i),i.fixed&&!(i.strap>=0)&&wC(i),cr(i)}function b_(i){let e=Vs[i.type],t=e.length-1;if(i.slot!==t){let n=e[t];e[i.slot]=n,n.slot=i.slot,cr(n)}e.pop(),Ii[i.type].count=t,i.slot=-1}function w_(i){let e=dn.length-1;if(i.fogSlot!==e){let t=dn[e];dn[i.fogSlot]=t,t.fogSlot=i.fogSlot,cr(t)}dn.pop(),i.fogSlot=-1,f_()}function Gs(i){i.fog?w_(i):b_(i),MC(i),EC(i)}function E_(i){i.fog||i.slot<0||(b_(i),i.fogSlot=dn.length,dn.push(i),i.fog=!0,f_(),cr(i))}function T_(i){if(!i.fog)return;w_(i),i.fog=!1;let e=Vs[i.type];i.slot=e.length,e.push(i),Ii[i.type].count=e.length,cr(i)}function A_(){for(let i of Vs)i.length=0;for(let i of Ii)i.count=0;xh.length=0,gf=0,$n.count=0,Sh.length=0,Va=0,Li.count=0,fs.count=0,Mf(),dn.length=0,Zn.count=0,Jn.count=0,Ah()}function C_(){let i=dn.length;for(let e of Vs)i+=e.length;return i}function n_(i){return i.body.sleepState!==oC?(cr(i),i.needSync=!0,!0):i.needSync?(cr(i),!0):!1}function Ph(){let i=!1;for(let e of Vs)for(let t of e)n_(t)&&(i=!0);for(let e of dn)n_(e)&&(i=!0);if(i)for(let e of Ii)e.count&&(e.instanceMatrix.needsUpdate=!0)}var fo=new Map,lr=[],AC=0,vt={mesh:null,item:null,t0:0,ms:0},zs=0,go=!1,mf=0,i_=new Fn,s_=new Dt,xf=new Dt;function Tf(i){go=!!i,go&&Af()}function Af(){for(let i of fo.keys())i.pop=1;fo.clear();for(let i of lr)i.visible=!1;vt.item=null,zs=0}function Cf(i){go||!i||i.state!=="inCase"||(fo.set(i,performance.now()),i.needSync=!0)}function R_(i){if(go||!lr.length)return;let e=lr[AC++%lr.length];e.position.set(i.x,i.y,i.z),e.userData.t0=performance.now(),e.visible=!0,e.material.opacity=.95}function Rf(i,e){go||!vt.mesh||(vt.item=i,vt.t0=performance.now(),vt.ms=e)}function qa(i){go||(zs=Math.min(1,zs+i))}function P_(i){let e=mf?Math.min(.1,(i-mf)/1e3):0;mf=i,zs>0&&(zs=Math.max(0,zs-Te.SHAKE_DECAY*e));for(let[t,n]of fo){if(t.state!=="inCase"){t.pop=1,fo.delete(t);continue}let s=(i-n)/Te.PRESS_MS;s>=1?(t.pop=1,t.needSync=!0,fo.delete(t)):(t.pop=1+(Te.PRESS_POP-1)*(s<.35?s/.35:1-(s-.35)/.65),t.needSync=!0)}for(let t of lr){if(!t.visible)continue;let n=(i-t.userData.t0)/Te.RING_MS;if(n>=1){t.visible=!1;continue}let s=Te.RING_SIZE*(.25+.75*ll.outCubic(n));t.scale.set(s,s,1),t.material.opacity=.95*(1-n*n)}if(vt.item){let t=vt.item;if((i-vt.t0)/vt.ms>=1||t.state!=="inCase")vt.item=null;else{if(vt.mesh.position.copy(t.body.position),vt.mesh.quaternion.copy(t.body.quaternion),t.fog){vt.mesh.geometry=u_;let s=(t.pop||1)*2*1.1;vt.mesh.scale.set(t.half.x*s,t.half.y*s,t.half.z*s)}else{vt.mesh.geometry=Th[t.type];let s=1.1+.035*Math.sin(i/45);vt.mesh.scale.set(s,s,s)}vt.mesh.material.opacity=.55+.4*Math.sin(i/60)}}vt.mesh.visible=!!vt.item}var Ih=new Aa,r_=new de,I_=new bn(new R(0,1,0),0),CC=new bn(new R(0,1,0),0),us=new R;function Pf(i,e){let t=ps.getBoundingClientRect();r_.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Ih.setFromCamera(r_,tn)}var o_=[...Ii,Zn];function If(i,e){Pf(i,e);for(let s of o_)s.boundingSphere=null;let t=Ih.intersectObjects(o_,!1);if(!t.length)return null;let n=(t[0].object.userData.fog?dn:Vs[t[0].object.userData.type])[t[0].instanceId];return n&&n.state==="inCase"?{item:n,point:{x:t[0].point.x,y:t[0].point.y,z:t[0].point.z}}:null}function Lh(i,e){return Pf(i,e),Ih.ray.intersectPlane(CC,us)&&Math.abs(us.x)<=Wa.w/2&&Math.abs(us.z)<=Wa.d/2?{x:us.x,z:us.z}:null}function L_(i){I_.constant=-i}function N_(i,e){return Pf(i,e),Ih.ray.intersectPlane(I_,us)?{x:us.x,y:us.y,z:us.z}:null}var RC=new R;function Lf(i,e,t){let n=RC.set(i,e,t).project(tn),s=ps.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}function D_(){let i=ps.clientWidth,e=ps.clientHeight;if(!i||!e)return!1;ds.setSize(i,e,!1),tn.aspect=i/e,tn.updateProjectionMatrix();let t=__,n=2,s=40;for(let l=0;l<40;l++){let c=(n+s)/2,h=-Kv*c*Math.tan(ao.degToRad(tn.fov)/2),u=t.clone().addScaledVector(Jv,h);tn.position.copy(u).addScaledVector(yh,c),tn.lookAt(u),_C(tn)<=vC?s=c:n=c}let r=s,o=-Kv*r*Math.tan(ao.degToRad(tn.fov)/2),a=t.clone().addScaledVector(Jv,o);return tn.position.copy(a).addScaledVector(yh,r),tn.lookAt(a),xf.copy(tn.quaternion),!0}function PC(){for(let i=0;i<dn.length;i++){let e=dn[i],{x:t,y:n,z:s,w:r}=e.body.quaternion,o=Math.abs(2*(t*n-s*r))*e.half.x+Math.abs(1-2*(t*t+s*s))*e.half.y+Math.abs(2*(n*s+t*r))*e.half.z,a=Kt(Math.min(e.half.x,e.half.z)*2.2,.16,.34);ks.set(e.body.position.x,e.body.position.y+o+uC+a/2,e.body.position.z),Ni.set(a,a,a),rn.compose(ks,tn.quaternion,Ni),Jn.setMatrixAt(i,rn)}dn.length&&(Jn.instanceMatrix.needsUpdate=!0)}function F_(){let i={},e=0;for(let t of Vs)for(let n of t)n.strap>=0&&e++,n.state==="inCase"&&(i[n.id]="real");for(let t of dn)t.strap>=0&&e++,i[t.id]="fog";return{fog:Zn.count,marks:Jn.count,fogVisible:Zn.visible,markVisible:Jn.visible,color:h_,straps:Li.visible?e:0,flash:vt.item?{id:vt.item.id,fog:!!vt.item.fog}:null,kinds:i}}function B_(){let i=ao.degToRad(Te.SHAKE_MAX_DEG)*zs*zs;if(i>0){let e=performance.now()/1e3;i_.set(Math.sin(e*29.7)*i*.7,Math.sin(e*37.1+1.3)*i,Math.sin(e*43.3+2.1)*i*.6,"YXZ"),s_.setFromEuler(i_),tn.quaternion.copy(xf).multiply(s_)}else tn.quaternion.copy(xf);dn.length&&Jn.visible&&PC(),ds.render(en,tn)}function Nh(){return{drawCalls:ds.info.render.calls,triangles:ds.info.render.triangles,pixelRatio:ds.getPixelRatio()}}var Di=Ue.CASE;function Xa(i){let e=i.cell??.6;return{cell:e,cols:Math.max(1,Math.floor((Di.w-.1)/e)),rows:Math.max(1,Math.floor((Di.d-.1)/e))}}function O_(i,e,t=!1){let{cols:n,rows:s,cell:r}=Xa(i),o=n*s,a=i.types*i.perType-(t?1:0),l=null,c=null,h=-1;if(t){if(n<2||s<2)throw new Error(`\u5173\u5361\u300C${i.name}\u300D\u683C\u7F51 ${n}\xD7${s} \u653E\u4E0D\u4E0B\u5DE8\u578B\u4EF6\u7684 2\xD72 \u5757\u4F4D`);let x=Math.floor(e()*(n-1)),S=Math.floor(e()*(s-1));h=S*n+x,l=new Set([h,h+1,h+n,h+n+1]),c={x:(x+.5-(n-1)/2)*r,z:(S+.5-(s-1)/2)*r}}let u=Math.floor(a/o),f=new Array(o).fill(u),p=ti(Gn(o),e);for(let x=0;x<a%o;x++)f[p[x]]++;if(i.mound){let x=(n-1)/2,S=(s-1)/2,M=C=>(C%n-x)**2+(Math.floor(C/n)-S)**2,T=Gn(o).sort((C,G)=>M(C)-M(G)),P=Math.max(0,Math.min(Math.floor(i.mound),u-1)),L=Math.floor(o/3);for(let C=0;C<L;C++)f[T[C]]+=P,f[T[o-1-C]]-=P}let d=x=>f[x]+(l&&l.has(x)?1:0),v=Math.max(...Gn(o).map(d)),m=[];for(let x=0;x<v;x++)m.push(ti(Gn(o).filter(S=>l&&l.has(S)?x>=1&&x<f[S]+1:f[S]>x),e));let g=Math.floor(e()*i.types),_=[];l&&_.push({col:h,type:g%i.types,layer:0,giant:!0});let y=_.length;return m.forEach((x,S)=>{for(let M of x)_.push({col:M,type:(y+++g)%i.types,layer:S})}),_.block=l?[...l]:null,_.center=c,_}function U_(i,e){let t=i[0];if(!t||!t.giant)return!1;let n=i.findIndex((r,o)=>o>0&&r.type===e&&r.layer>0);if(n<0)return!1;let s=t.type;return t.type=e,i[n].type=s,!0}function Dh(i,e,t,n,s,r){let{cell:o,cols:a,rows:l}=t,c=s.x+.05,h=s.z+.05,u=Kt((i.col%a-(a-1)/2)*o+(r()-.5)*e.jitter,-Di.w/2+c,Di.w/2-c),f=Kt((Math.floor(i.col/a)-(l-1)/2)*o+(r()-.5)*e.jitter,-Di.d/2+h,Di.d/2-h),p=(n[i.col]??0)+s.y+.02;return{x:u,y:p,z:f,euler:[(r()-.5)*e.tilt,(r()-.5)*2*e.yaw,(r()-.5)*e.tilt]}}var Nf=.25;function z_(i,e,t,n){let s=Kt(i.x+(n()-.5)*e.jitter,-Di.w/2+t.x+.05,Di.w/2-t.x-.05),r=Kt(i.z+(n()-.5)*e.jitter,-Di.d/2+t.z+.05,Di.d/2-t.z-.05),o=t.y+.02;return{x:s,y:o,z:r,euler:[(n()-.5)*e.tilt*Nf,(n()-.5)*2*e.yaw*Nf,(n()-.5)*e.tilt*Nf]}}var k_="g01.";function Fi(i,e){try{let t=localStorage.getItem(k_+i);return t==null?e:JSON.parse(t)}catch{return e}}function Hs(i,e){try{localStorage.setItem(k_+i,JSON.stringify(e))}catch{}}var Fh=[1,5,10,20,50,100];function V_(i){let e=Fi("fail."+i,0)+1;return Hs("fail."+i,e),e}function Df(i){let e=Fi("fail."+i,0),t=0;for(let n of Fh)e>=n&&(t=n);return{count:e,tier:t,next:Fh.find(n=>n>e)||null}}function ja(){let i=Fi("streak",0);return Number.isInteger(i)&&i>0?i:0}function G_(i){let e=i?ja()+1:0;return Hs("streak",e),e}function LC(i){let e=new TextEncoder().encode(JSON.stringify(i)),t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function NC(i){if(!i)return null;try{let e=i.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";let t=atob(e),n=Uint8Array.from(t,s=>s.charCodeAt(0));return JSON.parse(new TextDecoder().decode(n))}catch{return null}}function Bh(){return new Date(Date.now()+480*6e4).toISOString().slice(0,10)}var Oh=i=>"daily."+i;function DC(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return 1e3+e%9e3}function H_(i){return{name:"\u6BCF\u65E5\u884C\u674E\u7BB1",types:8,perType:3,seed:DC(i),jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:`\u6BCF\u65E5\u9650\u5B9A \xB7 ${Number(i.slice(5,7))} \u6708 ${Number(i.slice(8,10))} \u65E5 \xB7 \u8FDB\u5EA6\u81EA\u52A8\u4FDD\u5B58\uFF0C\u968F\u65F6\u56DE\u6765\u63A5\u7740\u88C5`}}function Uh(){let i=new URLSearchParams(location.search);return{share:NC(i.get("share")),theme:i.get("theme")||"",artgate:i.get("artgate")||"",dev:i.get("dev")==="1",daily:i.get("daily")==="1",yaw:i.get("yaw")||""}}function W_(i){return location.origin+location.pathname+"?share="+LC(i)}async function q_(i,e,t,n){try{if(window.wx&&typeof window.wx.updateAppMessageShareData=="function")return window.wx.updateAppMessageShareData({title:e,desc:t,link:i,imgUrl:n,success(){},cancel(){}}),"wx"}catch{}try{if(navigator.share)return await navigator.share({title:e,text:t,url:i}),"native"}catch(s){if(s&&s.name==="AbortError")return"abort"}try{return await navigator.clipboard.writeText(i),"copy"}catch{}return"none"}var zh={PROP:"prop_extra",REVIVE:"revive"};var BC=()=>!!(window.wx&&typeof window.wx.createRewardedVideoAd=="function");function OC(){return Promise.resolve(!1)}var Ff=null;function j_(i){Ff=typeof i=="function"?i:null}var X_=null;function Bf(i){let e=async()=>BC()?OC(i):Ff?!!await Ff(i):!1,t=(X_||Promise.resolve()).then(e,e);return X_=t.then(()=>!1,()=>!1),t.catch(()=>!1)}var wt={FREE_USES:1,UNDO_DEPTH:10,STASH_CAP:3,MOVEOUT_MAX:3,REVIVE_MAX_GROUPS:2,REVIVE_BACK:2,REVIVE_PER_LEVEL:1,GIFT_STREAK:3,LIST:[{id:"undo",name:"\u64A4\u56DE",tip:"\u64A4\u9500\u4E0A\u4E00\u6B65"},{id:"shuffle",name:"\u6D17\u724C",tip:"\u7BB1\u5185\u91CD\u65B0\u6563\u5E03"},{id:"moveout",name:"\u79FB\u51FA",tip:"\u6258\u76D8\u6700\u591A 3 \u4EF6\u632A\u5230\u6682\u5B58\u533A"}]},Y_=Object.fromEntries(wt.LIST.map(i=>[i.id,i.name]));function Of(i,e){return(i>>>0)*7919+(e>>>0)*104729+2654435769>>>0}function Uf(i,e,t,n,s=null){let{cols:r,rows:o}=t,a=r*o,l=Math.floor(i/a),c=new Array(a).fill(l),h=ti(Gn(a),n);for(let d=0;d<i%a;d++)c[h[d]]++;if(e.mound&&l>1){let d=(r-1)/2,v=(o-1)/2,m=x=>(x%r-d)**2+(Math.floor(x/r)-v)**2,g=Gn(a).sort((x,S)=>m(x)-m(S)),_=Math.max(0,Math.min(Math.floor(e.mound),l-1)),y=Math.floor(a/3);for(let x=0;x<y;x++)c[g[x]]+=_,c[g[a-1-x]]-=_}let u=d=>!!s&&s.includes(d),f=Math.max(...Gn(a).map(d=>c[d]+(u(d)?1:0))),p=[];for(let d=0;d<f;d++){let v=ti(Gn(a).filter(m=>u(m)?d>=1&&d<c[m]+1:c[m]>d),n);for(let m of v)p.push(m)}return p}function $_(i,e){let t={};for(let n of i)t[n.type]=(t[n.type]||0)+1;return i.map((n,s)=>({s:n,i:s})).sort((n,s)=>t[n.s.type]-t[s.s.type]||s.i-n.i).slice(0,Math.max(0,e)).map(n=>n.s)}function zf(i){let e={};for(let t of i)(t.state==="inCase"||t.state==="rack"||t.state==="stash")&&(e[t.type]=(e[t.type]||0)+1);return Object.values(e).reduce((t,n)=>t+Math.floor(n/3),0)}function Z_(i,e){return e<wt.GIFT_STREAK?null:wt.LIST[Of(i,e+1)%wt.LIST.length].id}function J_(i){let e={undo:0,shuffle:0,moveout:0},t=[],n=!1,s=null,r=0;function o(){e.undo=e.shuffle=e.moveout=wt.FREE_USES,t.length=0,n=!1,s=null,r=0}function a(m,g){m in e&&(e[m]+=g)}function l(){t.push(i.snapshot()),t.length>wt.UNDO_DEPTH&&t.shift()}function c(){t.length=0}function h(){return t.pop()||null}function u(m){return r<wt.REVIVE_PER_LEVEL&&m<=wt.REVIVE_MAX_GROUPS}function f(){r++}function p(m){s=m,a(m,1)}async function d(m){if(!(m in e)||n||!i.isPlaying())return!1;if(e[m]>0){if(!i.can(m))return!1;e[m]-=1;let _=!!i.apply(m);return _||(e[m]+=1),i.sync(),_}n=!0,i.sync();let g=!1;try{g=await i.watchAd(zh.PROP)}catch{g=!1}return n=!1,i.sync(),i.isPlaying()?g?(e[m]+=1,i.toast(`${Y_[m]} +1 \u6B21\uFF0C\u70B9\u4E00\u4E0B\u7528\u6389`),i.sync(),!0):(i.toast(`\u6CA1\u770B\u5B8C\u5E7F\u544A\uFF0C${Y_[m]}\u6CA1\u52A0\u4E0A`),!1):!1}function v(){return{uses:{...e},undoDepth:t.length,busy:n,gift:s,reviveUsed:r,reviveCap:wt.REVIVE_PER_LEVEL}}return{reset:o,addUses:a,pushUndo:l,popUndo:h,clearUndo:c,setGift:p,use:d,state:v,uses:e,canRevive:u,markRevived:f}}var Ve=i=>document.querySelector(i),oy=i=>"#"+i.toString(16).padStart(6,"0"),ay=Ve("#app"),jf=Ve("#fly"),UC=Ve("#chips"),kf=Ve("#slotbar"),Yf=[...document.querySelectorAll("#slotRow .slot")],kh=Ve("#mutBar"),zC=Ve("#hud1"),kC=Ve("#hud2"),VC=Ve("#slotHint"),Vf=Ve("#toast"),GC=Ve("#flash"),Cn=Ve("#overlay"),$a=Ve("#ovTitle"),Za=Ve("#ovSub"),Oi=Ve("#ovBtn"),hr=Ve("#ovBtn2"),qh=Ve("#ovBadge"),Xh=Ve("#ovShare"),ly=Ve("#home"),K_=Ve("#prog"),Vh=Ve("#combo"),HC=Ve("#comboN"),Q_=Ve("#ad"),WC=Ve("#adTitle"),qC=Ve("#adSub"),ey=Ve("#adDone"),ty=Ve("#adSkip"),cy={},pn=new Map,vo=new Set,$f=dt.map(i=>i.color),Gh=null,Bi=null,XC={play:"\u8FDB\u884C\u4E2D",win:"\u901A\u5173",lose:"\u7206\u7BB1",idle:"\u5F85\u673A"},hy=i=>$f[i];function Zf(i){$f=dt.map(t=>(i.items&&i.items[t.id])??t.color),document.documentElement.style.setProperty("--brand",oy(i.caseShell));let e=Te.LAND_BACK-1;document.documentElement.style.setProperty("--pop0",(1+e*.245).toFixed(3)),document.documentElement.style.setProperty("--pop1",(1-e*.067).toFixed(3)),document.documentElement.style.setProperty("--magnet-ms",Te.MAGNET_MS+"ms")}function Jf(i){Gh=i}function uy(i){for(let e of i){let t=pn.get(e.id);t&&ur(t,e)}for(let e of $h){let t=Ui.get(e.id);t&&ur(t,e,Wf-6)}for(let e of Wh){let t=Ja.get(e.id);t&&ur(t,e,Gf-6)}}function dy(i){VC.textContent=i}function Kf(i){document.body.classList.toggle("clean",!!i)}function ur(i,e,t){let n=dt[e.type],s=t||Yf[0].offsetWidth||44,r=n.id==="bottle"?Math.round(s*.62):s,o=n.id==="laptop"?Math.round(s*.72):n.id==="hat"?Math.round(s*.8):s;i.dataset.type=n.id,i.style.setProperty("--col",oy($f[e.type])),i.style.setProperty("--chip",r+"px"),i.style.width=r+"px",i.style.height=o+"px"}function dr(i){i.forEach((e,t)=>{let n=pn.get(e.id);n||(n=document.createElement("div"),n.className="chip "+dt[e.type].shape,ur(n,e),n.classList.add("landing"),UC.appendChild(n),pn.set(e.id,n));let s=Yf[t];n.style.setProperty("--x",s.offsetLeft+(s.offsetWidth-n.offsetWidth)/2+"px"),n.style.setProperty("--y",s.offsetTop+(s.offsetHeight-n.offsetHeight)/2+"px")})}function py(i,e,t){let n=pn.get(i.id);if(!n){t();return}let s=ay.getBoundingClientRect(),r={x:e.x-s.left,y:e.y-s.top},o=document.createElement("div");o.className="fly "+dt[i.type].shape,ur(o,i),n.classList.add("landing"),jf.appendChild(o);let a=o.offsetWidth/2,l=o.offsetHeight/2,c=n.getBoundingClientRect(),h={x:c.left-s.left+c.width/2,y:c.top-s.top+c.height/2},u=Te.FLY_ARC*Math.hypot(h.x-r.x,h.y-r.y),f=performance.now(),p={done:!1,raf:0,timer:0,item:i,el:o},d=()=>{let v=Gh??Math.min(1,(performance.now()-f)/Te.FLY_MS),m=ll.outCubic(v),g=km(r,h,m,u),_=Te.FLY_SCALE_FROM+(1-Te.FLY_SCALE_FROM)*m;o.style.transform=`translate(${g.x-a}px, ${g.y-l}px) scale(${_})`,Gh===null&&v<1&&(p.raf=requestAnimationFrame(d))};p.land=()=>{p.done||(p.done=!0,cancelAnimationFrame(p.raf),clearTimeout(p.timer),vo.delete(p),o.remove(),n.classList.remove("landing"),n.classList.add("pop"),jC(i),t())},vo.add(p),d(),Gh===null&&(p.timer=setTimeout(p.land,Te.FLY_MS))}function jC(i){let e=pn.get(i.id);if(!e)return;let t=r=>parseFloat(r.style.getPropertyValue("--x"))||0,n=t(e),s=[e];for(let[r,o]of pn){if(o===e||o.dataset.type!==e.dataset.type||o.classList.contains("clearing"))continue;let a=t(o)<n?1:-1;o.style.setProperty("--mx",a*Te.MAGNET_PX+"px"),o.classList.remove("magnet"),o.offsetWidth,o.classList.add("magnet"),s.push(o)}e.style.setProperty("--mx",Te.MAGNET_PX+"px"),setTimeout(()=>{for(let r of s)r.style.removeProperty("--mx")},Te.MAGNET_MS+30)}function fy(i){for(let e of i){let t=pn.get(e);t&&(t.classList.remove("hitflash"),t.offsetWidth,t.classList.add("hitflash"))}}function my(i,e){for(let t of i)pn.get(t)?.classList.add("clearing");setTimeout(()=>{for(let t of i)pn.get(t)?.remove(),pn.delete(t);e()},260)}function gy(i,e,t=1){let n=pn.get(i);if(!n)return;let s=n.getBoundingClientRect(),r=ay.getBoundingClientRect(),o=s.left-r.left+s.width/2,a=s.top-r.top+s.height/2;for(let l=0;l<Te.BURST_PER_CHIP;l++){let c=document.createElement("i");c.className="pt";let h=5+Math.random()*7;c.style.width=c.style.height=h+"px",l%2&&(c.style.borderRadius="50%"),c.style.background=l%3===0?"#ffffff":e,jf.appendChild(c);let u=l/Te.BURST_PER_CHIP*Math.PI*2+Math.random()*.7,f=Te.BURST_PX*t*(.55+Math.random()*.6);c.animate([{transform:`translate(${o-h/2}px, ${a-h/2}px) scale(1)`,opacity:1},{transform:`translate(${o+Math.cos(u)*f-h/2}px, ${a+Math.sin(u)*f*.7-18+26-h/2}px) scale(.2)`,opacity:0}],{duration:Te.BURST_MS,easing:"cubic-bezier(.1, .7, .3, 1)"}).onfinish=()=>c.remove()}}function vy(i){GC.animate([{opacity:i},{opacity:0}],{duration:140,easing:"ease-out"})}function _y(){kf.classList.remove("pulse"),kf.offsetWidth,kf.classList.add("pulse")}function Qf(){for(let i of vo)i.done=!0,cancelAnimationFrame(i.raf),clearTimeout(i.timer);vo.clear(),pn.forEach(i=>i.remove()),pn.clear(),jf.replaceChildren()}function em(i){Qf(),dr(i);for(let e of pn.values())e.classList.remove("landing")}function jh(i){for(let t of vo)t.item&&t.item.id===i&&(t.done=!0,cancelAnimationFrame(t.raf),clearTimeout(t.timer),vo.delete(t),t.el&&t.el.remove());let e=pn.get(i);e&&e.remove(),pn.delete(i)}function yy(i){for(let e of document.querySelectorAll("#props .prop")){let t=e.dataset.prop,n=wt.LIST.find(s=>s.id===t);cy[t]={btn:e,em:e.querySelector("em")},e.title=n?n.tip:"",e.onclick=()=>i.onUse(t)}}var ny="";function xy(i){let e=JSON.stringify([i.uses,i.can,!!i.busy]);if(e!==ny){ny=e;for(let t of wt.LIST){let n=cy[t.id];if(!n)continue;let s=(i.uses&&i.uses[t.id])|0;n.em.textContent=s>0?"\xD7"+s:"\u25B6",n.btn.classList.toggle("ad",s<=0),n.btn.classList.toggle("off",!(i.can&&i.can[t.id])),n.btn.classList.toggle("busy",!!i.busy)}}}var Ya=null;function Sy(i,e,t=null){if(Ya&&Ya.left===i&&Ya.total===e&&Ya.giant===t)return;Ya={left:i,total:e,giant:t};let n={hidden:"\u672A\u9732\u51FA",shown:"\u5DF2\u9732\u51FA",taken:"\u5DF2\u6536\u8D70"}[t];K_.textContent=`\u5171 ${e} \u7EC4 \xB7 \u8FD8\u5269 ${i} \u7EC4${n?` \xB7 \u5927\u4EF6 ${n}`:""}`,K_.classList.toggle("near",i>0&&i<=Te.NEAR_DONE_GROUPS)}var iy=0;function Yh(i){i=i|0,i!==iy&&i>=2&&(HC.textContent="\xD7"+i,Vh.classList.remove("pop"),Vh.offsetWidth,Vh.classList.add("pop")),Vh.classList.toggle("show",i>=2),iy=i}var YC=Ve("#stashRow"),Hh=Ve("#stashCells"),Gf=40,$C=6,Ja=new Map,Hf=null,Wh=[];function My(i){Hf=i}function _o(i){Wh=i||[],YC.classList.toggle("hidden",Wh.length===0),Ja.forEach(e=>e.remove()),Ja.clear(),Hh.replaceChildren();for(let e=0;e<wt.STASH_CAP;e++){let t=document.createElement("div");t.className="scell",Hh.appendChild(t)}Wh.forEach((e,t)=>{let n=document.createElement("div");n.className="chip schip "+dt[e.type].shape,ur(n,e,Gf-6),n.style.setProperty("--x",t*(Gf+$C)+3+"px"),n.style.setProperty("--y","3px"),n.addEventListener("pointerdown",s=>{s.preventDefault(),Hf&&Hf.onDown(e,s)}),Hh.appendChild(n),Ja.set(e.id,n)})}function by(i){let t=(Ja.get(i.id)||Hh).getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}var Ka=Ve("#rackRow"),Qa=Ve("#rackCells"),Wf=40,ZC=6,Ui=new Map,qf=null,$h=[],Zh=null;function wy(i){qf=i}var sy=Ve("#rackLabel");function Ey(i,e,t=!1){$h=e||[],Ui.forEach(s=>s.remove()),Ui.clear(),Zh=null,Qa.replaceChildren();let n=!(i>0)&&t;Ka.classList.toggle("hidden",!(i>0)&&!t),Ka.classList.toggle("sealed",n),sy&&(sy.textContent=n?"\u6682\u5B58\u67B6 \xB7 \u5C01\u5B58":"\u6682\u5B58\u67B6");for(let s=0;s<i;s++){let r=document.createElement("div");r.className="rcell",Qa.appendChild(r)}}function Ty(i){Yf.forEach((e,t)=>e.classList.toggle("hidden",t>=i))}function Ay(i,e=!1){let t=Array.isArray(i)?i:[];if(kh.replaceChildren(),e){let n=document.createElement("span");n.className="mut boss",n.dataset.mut="boss",n.textContent="BOSS",kh.appendChild(n)}for(let n of t){let s=document.createElement("span");s.className="mut",s.dataset.mut=n,s.textContent=Au[n]||n,kh.appendChild(s)}kh.classList.toggle("hidden",t.length===0&&!e)}function tm(i){$h=i;let e=new Set;i.forEach((t,n)=>{e.add(t.id);let s=Ui.get(t.id);s||(s=document.createElement("div"),s.className="chip rchip "+dt[t.type].shape,ur(s,t,Wf-6),s.addEventListener("pointerdown",r=>{r.preventDefault(),qf&&qf.onDown(t,r)}),Qa.appendChild(s),Ui.set(t.id,s)),Zh!==t&&(s.classList.remove("drag"),s.style.setProperty("--x",n*(Wf+ZC)+3+"px"),s.style.setProperty("--y","3px"))});for(let[t,n]of Ui)e.has(t)||(n.remove(),Ui.delete(t))}function Cy(i){let t=(Ui.get(i.id)||Qa).getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}function Ry(i){Zh=i;let e=Ui.get(i.id);e&&e.classList.add("drag")}function Py(i,e,t){let n=Ui.get(i.id);if(!n)return;let s=Qa.getBoundingClientRect();n.style.setProperty("--x",e-s.left-n.offsetWidth/2+"px"),n.style.setProperty("--y",t-s.top-n.offsetHeight/2+"px")}function nm(i){Zh=null,tm($h.filter(e=>e!==i).concat(i.state==="rack"?[i]:[]))}function Iy(){Ka.classList.remove("shake"),Ka.offsetWidth,Ka.classList.add("shake")}function Ly(i,e){Cn.classList.remove("card"),Cn.classList.remove("revive"),Cn.classList.toggle("win",i==="win");let t=e.custom?e.name:`\u7B2C ${e.level+1} \u5173 \xB7 ${e.name}`;qh.replaceChildren(),Xh.classList.toggle("hidden",i!=="lose");let n=i==="win"&&!!e.allClear;hr.classList.toggle("hidden",!n),i==="win"?n?($a.textContent="\u5168\u901A\u5173\uFF01",Za.textContent=`${e.total} \u5173\u5168\u90E8\u88C5\u5B8C \xB7 ${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Oi.textContent="\u56DE\u4E3B\u9875",Oi.onclick=e.onNext,hr.textContent=`\u518D\u88C5\u4E00\u6B21\u7B2C ${e.level+1} \u5173`,hr.onclick=e.onRetry):($a.textContent="\u51FA\u53D1\uFF01",Za.textContent=`${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Oi.textContent=e.daily?"\u56DE\u4E3B\u9875":"\u4E0B\u4E00\u5173",Oi.onclick=e.onNext):($a.textContent="\u7206\u7BB1\u4E86\uFF01",Za.textContent=`${t} \xB7 ${e.slotMax||7} \u4E2A\u69FD\u4F4D\u585E\u6EE1\uFF0C\u6CA1\u51D1\u9F50\u4E09\u4E2A\u540C\u6B3E \xB7 \u7528\u65F6 ${e.secs}s`,Oi.textContent=e.shared?"\u6211\u81EA\u5DF1\u518D\u6765\u4E00\u5C40":"\u518D\u8BD5\u4E00\u6B21",Oi.onclick=e.onRetry,e.fail&&qh.appendChild(JC(e.fail)),Xh.onclick=e.onShare),Cn.classList.remove("hidden")}function JC(i){let e=document.createElement("div");e.className="badge";let t=document.createElement("span");t.className="medals";for(let s of Fh){let r=document.createElement("span");r.className="medal"+(i.count>=s?" on":""),r.textContent=String(s),t.appendChild(r)}let n=document.createElement("span");return n.className="medalNote",n.textContent=`\u8FD9\u5173\u8D25\u4E86 ${i.count} \u6B21${i.next?` \xB7 \u518D\u8D25 ${i.next-i.count} \u6B21\u89E3\u9501\u4E0B\u4E00\u679A\u5FBD\u7AE0`:" \xB7 \u5FBD\u7AE0\u5DF2\u96C6\u6EE1"}`,e.append(t,n),e}function yo(){Cn.classList.add("hidden"),Cn.classList.remove("card"),Cn.classList.remove("revive")}function Ny(i){Cn.classList.remove("card"),Cn.classList.remove("win"),Cn.classList.add("revive"),qh.replaceChildren(),Xh.classList.add("hidden"),hr.classList.remove("hidden"),$a.textContent="\u7206\u7BB1\u4E86\uFF01",Za.textContent=`\u5C31\u5DEE\u6700\u540E\u4E00\u53E3\u6C14\uFF1A\u770B\u6BB5\u5E7F\u544A\uFF0C\u628A\u6258\u76D8\u91CC ${wt.REVIVE_BACK} \u4EF6\u884C\u674E\u653E\u56DE\u7BB1\u9876\uFF0C\u63A5\u7740\u88C5`,Oi.textContent="\u770B\u5E7F\u544A \xB7 \u7EED\u73A9",Oi.onclick=()=>i.onAd(),hr.textContent="\u4E0D\u4E86\uFF0C\u5C31\u8FD9\u6837",hr.onclick=()=>i.onDecline(),Cn.classList.remove("hidden")}var KC={prop_extra:"\u9053\u5177\u52A0\u6B21",revive:"\u5931\u8D25\u590D\u6D3B"};function Dy(i){return new Promise(e=>{let t=n=>{ey.onclick=ty.onclick=null,Q_.classList.add("hidden"),e(n)};WC.textContent=`\u6FC0\u52B1\u89C6\u9891 \xB7 ${KC[i]||i}`,qC.textContent=`\u8BD5\u73A9\u5360\u4F4D\uFF08\u5E7F\u544A\u4F4D ${i}\uFF09\uFF1A\u8FD9\u91CC\u5C06\u6765\u662F\u5E7F\u544A\u3002\u70B9\u300C\u6A21\u62DF\u89C2\u770B\u5B8C\u6210\u300D= \u770B\u5B8C\u624D\u53D1\u5956\u52B1\uFF1B\u70B9\u300C\u8DF3\u8FC7\u300D= \u6CA1\u770B\u5B8C\uFF0C\u4E0D\u53D1\u3002`,ey.onclick=()=>t(!0),ty.onclick=()=>t(!1),Q_.classList.remove("hidden")})}function Fy(i,e,t){Cn.classList.add("card"),Cn.classList.remove("win"),qh.replaceChildren(),Xh.classList.add("hidden"),hr.classList.add("hidden"),$a.textContent=i,Za.textContent=e,Oi.textContent="\u51FA\u53D1",Oi.onclick=()=>{yo(),t&&t()},Cn.classList.remove("hidden")}function By(i){Bi=i,Ve("#btnHome").onclick=el,Ve("#homeClose").onclick=Xf,Ve("#homeDaily").onclick=()=>{Xf(),i.onDaily()},Ve("#tglSfx").onchange=e=>i.onToggle("sfx",e.target.checked),Ve("#tglMusic").onchange=e=>i.onToggle("music",e.target.checked),Ve("#tglVib").onchange=e=>i.onToggle("vib",e.target.checked)}function el(i){if(!Bi)return;yo();let e=Ve("#homeLevels");e.replaceChildren();let t=Bi.streak(),n=Ve("#homeStreak");n.textContent=t.n>0?`\u5F53\u524D\u8FDE\u80DC \xD7${t.n} \xB7 ${t.n>=t.giftAt?"\u4E0B\u4E00\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177":`\u8FDE\u8D62 ${t.giftAt} \u5173\u8D77\uFF0C\u6BCF\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177`}`:`\u8FDE\u80DC \xD70 \xB7 \u8FDE\u8D62 ${t.giftAt} \u5173\u8D77\uFF0C\u6BCF\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177`,n.classList.toggle("on",t.n>0);let s=i||Bi.levels();for(let f=0;f*vs<s.length;f++){let p=s.slice(f*vs,(f+1)*vs),d=document.createElement("div");d.className="chap";let v=document.createElement("div");v.className="chapHead";let m=document.createElement("b");m.textContent=`\u7B2C ${f+1} \u7AE0${Xs[f]?" \xB7 "+Xs[f].name:""}`;let g=p.filter(M=>M.won).length,_=document.createElement("div");_.className="cbar";let y=document.createElement("i");y.style.width=Math.round(g/p.length*100)+"%",_.appendChild(y);let x=document.createElement("span");x.textContent=`${g} / ${p.length}`,v.append(m,_,x);let S=document.createElement("div");S.className="row",p.forEach((M,T)=>{let P=f*vs+T,L=document.createElement("button");L.className="lv";let C=document.createElement("b");C.textContent=`\u7B2C ${P+1} \u5173`;let G=document.createElement("span");G.textContent=M.name,L.append(C,G);let B=document.createElement("em");if(M.fail.count?B.textContent=`\u8D25 ${M.fail.count} \u6B21${M.fail.tier?` \xB7 \u5FBD\u7AE0 ${M.fail.tier}`:""}${M.won?" \xB7 \u5DF2\u901A":""}`:M.won?B.textContent="\u5DF2\u901A\u5173":B.textContent="\u8FD8\u6CA1\u73A9",L.appendChild(B),M.giant){let D=document.createElement("i");D.className="mut boss",D.dataset.mut="boss",D.textContent="BOSS",L.appendChild(D)}for(let D of M.mut||[]){let z=document.createElement("i");z.className="mut",z.dataset.mut=D,z.textContent=Au[D]||D,L.appendChild(z)}L.onclick=()=>{Xf(),Bi.onLevel(P)},S.appendChild(L)}),d.append(v,S),e.appendChild(d)}let r=Bi.daily(),o=Ve("#homeDaily");o.replaceChildren();let a=document.createElement("b");a.textContent="\u6BCF\u65E5\u884C\u674E\u7BB1";let l=document.createElement("span"),c=r.saved&&Array.isArray(r.saved.gone)?r.saved.gone.length:0;l.textContent=r.saved?r.saved.done==="win"?`${r.day} \xB7 \u5DF2\u901A\u5173`:`${r.day} \xB7 \u5DF2\u88C5 ${c} / 24 \u4EF6 \xB7 \u63A5\u7740\u4E0A\u6B21\u7EE7\u7EED`:`${r.day} \xB7 \u4ECA\u65E5\u8FD8\u6CA1\u5F00\u7BB1 \xB7 \u8FDB\u5EA6\u53EF\u7EED\u6253`,o.append(a,l);let h=Ve("#homeThemes");h.replaceChildren();for(let f of Bi.themes){let p=document.createElement("button");p.className="theme"+(f.id===Bi.theme()?" on":""),p.disabled=!f.packed,p.textContent=f.name+(f.packed?"":" \xB7 \u89C4\u5212\u4E2D"),p.onclick=()=>Bi.onTheme(f.id),h.appendChild(p)}let u=Bi.settings();Ve("#tglSfx").checked=u.sfx,Ve("#tglMusic").checked=u.music,Ve("#tglVib").checked=u.vib,ly.classList.remove("hidden")}function Xf(){ly.classList.add("hidden")}var ry=0;function Et(i){Vf.textContent=i,Vf.classList.add("show"),clearTimeout(ry),ry=setTimeout(()=>Vf.classList.remove("show"),1100)}function Oy(i){let e=i.custom?i.name:`\u7B2C${i.level+1}\u5173 ${i.name}`,t=i.rackMax>0?`\u3000\u67B6 ${i.rack}/${i.rackMax}`:i.rackSealed?"\u3000\u67B6 \u5C01\u5B58":"";zC.textContent=`${e}${i.shared?" \xB7 \u6C42\u52A9\u5C40":""}\u3000\u5269 ${i.inCase}${t}\u3000\u69FD ${i.slots}/${i.slotMax}\u3000\u6D88 ${i.triples}\u7EC4\u3000${i.secs}s`,kC.textContent=`fps ${i.fps<30?i.fps.toFixed(1):Math.round(i.fps)} \xB7 draw ${i.drawCalls} \xB7 \u7269\u4F53 ${i.inCase}(\u9192${i.awake}) \xB7 \u70B9/\u62D6/\u538B ${i.stats.taps}/${i.stats.drags}/${i.stats.buried} \xB7 seed ${i.seed} \xB7 ${XC[i.phase]||i.phase}${i.errors?" \xB7 ERR "+i.errors:""}`}function Uy(i){Ve("#btnRestart").onclick=i.onRestart,Ve("#btnNext").onclick=i.onNext;let e=!1;Ve("#btnAuto").onclick=async()=>{if(e)return;e=!0;let t=await i.onAuto();e=!1,console.log("[autoplay]",JSON.stringify(t)),Et(`\u81EA\u52A8\u8BD5\u73A9\uFF1A${t.result} ${t.timeSec}s \u70B9${t.picks} \u7FFB${t.digs}`)}}function zy(i){let e={cfg:i.cfg,errors:i.errors,state:()=>{let t=i.getSlots(),n={};t.forEach(o=>n[o.type]=(n[o.type]||0)+1);let s=i.renderInfo(),r=i.getRack();return{level:i.state.level,name:i.state.name,seed:i.state.seed,dig:!!i.state.dig,fixed:i.items.filter(o=>o.state==="inCase"&&o.fixed).length,phase:i.state.phase,pendingEnd:i.state.pendingEnd,endResult:i.state.endResult,remaining:i.items.filter(o=>o.state==="inCase").length,flying:i.items.filter(o=>o.state==="flying").length,rack:r.length,rackCap:i.state.rackCap,sceneItems:i.sceneItems(),lidClosed:i.lidClosed(),slots:t.map(o=>o.id),slotTypes:t.map(o=>i.typeId(o.type)),slotCounts:n,remainingByType:i.remainingByType(),stats:{...i.stats},timeSec:+(((i.state.t1&&i.state.pendingEnd?i.state.t1:performance.now())-i.state.t0)/1e3).toFixed(1),fps:i.fps(),drawCalls:s.drawCalls,triangles:s.triangles,awake:i.awakeCount(),bodies:i.bodyCount(),physSteps:i.steps(),lockstep:i.getLockstep(),errors:[...i.errors]}},item:t=>{let n=i.items.find(s=>s.id===t);return n?{id:n.id,type:n.type,typeId:i.typeId(n.type),typeName:i.typeName(n.type),state:n.state,fixed:!!n.fixed,giant:!!n.giant,buried:i.isBuried(n),asleep:n.state==="inCase"?i.isAsleep(n.body):!1,pos:[n.body.position.x,n.body.position.y,n.body.position.z].map(s=>+s.toFixed(3)),half:[n.half.x,n.half.y,n.half.z].map(s=>+s.toFixed(3))}:null},items:()=>i.items.map(t=>e.item(t.id)),accessibleItems:()=>i.items.filter(t=>t.state==="inCase"&&!i.isBuried(t)).map(t=>t.id),rack:()=>i.getRack().map(t=>e.item(t.id)),rackCap:()=>i.state.rackCap,slotCount:()=>i.state.slotCount,shakeup:()=>i.shakeupInfo(),fog:()=>i.fogInfo(),fogActive:()=>i.fogActive(),returnToCase:(t,n,s)=>i.returnToCase(t,n,s),props:()=>i.propsState(),useProp:t=>i.useProp(t),logicSnapshot:()=>i.logicSnapshot(),stash:()=>i.getStash().map(t=>e.item(t.id)),recall:t=>{let n=i.items.find(s=>s.id===t);return n?i.recall(n):!1},progress:()=>i.progress(),comboN:()=>i.comboN(),wakeAll:()=>i.wakeAll(),floaters:()=>i.items.filter(t=>{if(t.state!=="inCase"||!i.isAsleep(t.body))return!1;let n=i.supportGap(t.body);return!n.wall&&n.gap>i.cfg.FLOAT_GAP}).map(t=>t.id),isBuried:t=>i.isBuried(i.items.find(n=>n.id===t)),blockersOf:t=>i.blockersOf(i.items.find(n=>n.id===t)),overlapsOf:t=>i.overlapsOf(t),trySelectById:t=>{let n=i.items.find(s=>s.id===t);return n?i.trySelect(n,"api"):!1},dragItem:t=>{let n=i.items.find(r=>r.id===t);if(!n||n.state!=="inCase"||i.dragInfo()||i.state.phase!=="play"||i.state.pendingEnd)return!1;let s=n.body;return i.beginDrag(n,s.position.x,s.position.y+n.half.y,s.position.z)},dragTarget:(t,n)=>i.moveDragTarget(t,n),drop:()=>i.endDrag(),dragState:()=>i.dragInfo(),lockstep:t=>i.setLockstep(t),advance:(t,n)=>new Promise(s=>{e.lockstep(!0);let r=Math.max(0,Math.round(t));if(n&&n.fast){for(;r-- >0;)i.stepPhysics();i.syncMeshes(),i.updateHud(),s();return}let o,a=l=>{let c=o===void 0?i.cfg.PHYS.step:Math.max(0,Math.min(.25,(l-o)/1e3));o=l;let h=Math.min(r,Math.max(1,Math.round(c/i.cfg.PHYS.step)));for(let u=0;u<h;u++)i.stepPhysics();r-=h,i.syncMeshes(),i.updateHud(),r>0?requestAnimationFrame(a):s()};r>0?requestAnimationFrame(a):s()}),screenPos:t=>{let n=i.items.find(s=>s.id===t);if(!n||n.state!=="inCase")return null;for(let[s,r]of i.coverOffsets){let o=i.worldToScreen(n.body.position.x+s*n.half.x,n.body.position.y+n.half.y,n.body.position.z+r*n.half.z);if(e.pickAt(o.x,o.y)===t)return o}return null},pickAt:(t,n)=>{let s=i.pickItem(t,n);return s?s.item.id:null},awakeBodies:i.awakeCount,perfReset:i.perfReset,perf:i.perfSnapshot,restart:()=>i.loadLevel(i.state.level),nextLevel:()=>i.loadLevel(i.state.level+1),loadLevel:i.loadLevel};return e}var Jh=i=>440*2**((i-69)/12),im={hat:{noise:["highpass",7e3,.7],dur:.035,attack:.001,gain:.05},rim:{wave:"square",f0:1500,f1:900,dur:.03,attack:.001,gain:.06},shaker:{noise:["bandpass",5500,1.2],dur:.07,attack:.012,gain:.045},wood:{wave:"square",f0:1150,f1:880,dur:.035,attack:.001,gain:.07},luo:{wave:"triangle",f0:2093,f1:1900,dur:.16,attack:.002,gain:.07},gong:{wave:"sawtooth",f0:98,f1:92,dur:1.1,attack:.01,gain:.09,filter:["lowpass",420,.8]}},pr=[{id:"trip",name:"\u8F7B\u88C5\u4E0A\u8DEF",bpm:100,beats:4,div:2,bars:8,lp:3600,gain:1,scale:[72,74,76,79,81,84,86,88],chords:{C:[48,55],Am:[45,52],F:[53,48],G:[43,50]},prog:["C","Am","F","G","C","Am","F","G"],bassPat:"R.F.R.F.",bass:{wave:"triangle",len:.9,gain:.26,attack:.006,hold:.5},compPat:"..X...X.",comp:{C:[64,67],Am:[60,64],F:[57,60],G:[62,67]},compGain:.1,lead:{wave:"triangle",gain:.3,attack:.012,hold:.55,gate:.92},melody:[[[0,2,2],[2,3,1],[3,4,1],[4,5,4]],[[0,4,2],[2,3,2],[4,2,4]],[[0,1,1],[1,2,1],[2,3,2],[4,4,4]],[[0,4,2],[2,3,2],[4,2,2],[6,1,2]],[[0,2,1],[1,3,1],[2,4,2],[4,5,4]],[[0,5,2],[2,4,2],[4,3,4]],[[0,3,2],[2,2,2],[4,1,2],[6,2,2]],[[0,1,2],[2,2,2],[4,3,2],[6,4,2]]],perc:[["x.x.x.x.","hat"],["..X...X.","rim"]]},{id:"camp",name:"\u8425\u706B",bpm:68,beats:2,div:3,bars:8,lp:1700,gain:.85,scale:[69,72,74,76,79,81,84,86,88],chords:{Am:[45,52],F:[41,48],C:[48,55],G:[43,50]},arp:{Am:[57,64,60,69,64],F:[57,60,65,69,65],C:[55,60,64,67,64],G:[55,59,62,67,62]},prog:["Am","F","C","G","Am","F","G","Am"],bassPat:"R.....",bass:{wave:"sine",len:5,gain:.3,attack:.02,hold:.7},arpPat:".xxxxx",arpGain:.11,arpLen:.9,lead:{wave:"triangle",gain:.28,attack:.06,hold:.8,gate:1},melody:[[[0,3,3],[3,2,2],[5,1,1]],[[0,2,4],[4,3,2]],[[0,4,3],[3,3,3]],[[0,2,6]],[[0,5,3],[3,4,2],[5,3,1]],[[0,4,4],[4,2,2]],[[0,3,3],[3,1,3]],[[0,0,6]]],perc:[["XxxXxx","shaker"]]},{id:"reunion",name:"\u56DE\u5BB6",bpm:112,beats:4,div:4,bars:8,lp:2800,gain:1.25,scale:[74,76,78,81,83,86,88,90,93],chords:{D:[50,57],G:[43,50],A:[45,52]},prog:["D","D","G","A","D","G","A","D"],bassPat:"R..FR..FR..FR..F",bass:{wave:"triangle",len:.8,gain:.28,attack:.004,hold:.4},lead:{wave:"square",gain:.17,attack:.004,hold:.35,gate:.8},melody:[[[0,0,2],[2,1,2],[4,2,2],[6,3,2],[8,5,4],[12,4,2],[14,3,2]],[[0,5,2],[2,6,2],[4,7,2],[6,5,2],[8,3,4],[12,2,4]],[[0,4,2],[2,3,2],[4,4,2],[6,5,2],[8,6,6],[14,5,2]],[[0,4,2],[2,5,2],[4,7,2],[6,6,2],[8,5,4],[12,4,2],[14,3,2]],[[0,3,1],[1,4,1],[2,5,2],[4,5,2],[6,6,2],[8,7,4],[12,6,2],[14,5,2]],[[0,8,4],[4,7,2],[6,6,2],[8,5,4],[12,4,4]],[[0,3,2],[2,4,2],[4,5,2],[6,7,2],[8,6,4],[12,4,2],[14,3,2]],[[0,5,6],[6,4,2],[8,3,4],[12,5,4]]],perc:[["..x...Xx..x...Xx","wood"],["....x.......x...","luo"]],gong:!0}];for(let i of pr)i.spb=i.beats*i.div,i.loopSteps=i.spb*i.bars,i.stepSec=60/i.bpm/i.div,i.loopSec=+(i.loopSteps*i.stepSec).toFixed(1);function Kh(i,e,t,n,s,r,o,a,l){let c=i.createOscillator(),h=i.createGain(),u=Math.min(o,s*.5);c.type=t,c.frequency.value=n,h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(r,l+u),h.gain.setValueAtTime(r,l+Math.max(u,s*a)),h.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(h).connect(e),c.start(l),c.stop(l+s+.03)}function ky(i,e,t,n,s,r){let o=i.createGain();if(o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(t.gain*n,s+t.attack),o.gain.exponentialRampToValueAtTime(1e-4,s+t.dur),t.noise){let a=i.createBufferSource();a.buffer=r,a.loop=!0,a.connect(o).connect(e.perc),a.start(s,Math.random()*.9),a.stop(s+t.dur+.02)}else{let a=i.createOscillator();if(a.type=t.wave,a.frequency.setValueAtTime(t.f0,s),t.f1!==t.f0&&a.frequency.exponentialRampToValueAtTime(t.f1,s+t.dur),t.filter){let l=i.createBiquadFilter();l.type=t.filter[0],l.frequency.value=t.filter[1],l.Q.value=t.filter[2],a.connect(l).connect(o)}else a.connect(o);o.connect(e.bus),a.start(s),a.stop(s+t.dur+.02)}}function eR(i,e,t,n,s,r){let o=n%t.loopSteps,a=o/t.spb|0,l=o%t.spb,c=t.stepSec,h=t.lead;for(let p of t.melody[a])p[0]===l&&Kh(i,e.lead,h.wave,Jh(t.scale[p[1]]),p[2]*c*h.gate,h.gain,h.attack,h.hold,s);let u=t.chords[t.prog[a]],f=t.bassPat[l];if(f!=="."&&Kh(i,e.bus,t.bass.wave,Jh(f==="R"?u[0]:u[1]),t.bass.len*c,t.bass.gain,t.bass.attack,t.bass.hold,s),t.arp&&t.arpPat[l]!=="."){let p=t.arp[t.prog[a]][l-t.arpPat.indexOf("x")];Kh(i,e.lead,"triangle",Jh(p),t.arpLen*c,t.arpGain,.01,.4,s)}if(t.comp&&t.compPat[l]!==".")for(let p of t.comp[t.prog[a]])Kh(i,e.lead,"triangle",Jh(p),.5*c,t.compGain,.004,.4,s);for(let[p,d]of t.perc)p[l]!=="."&&ky(i,e,im[d],p[l]==="X"?1:.6,s,r);t.gong&&o%(t.spb*4)===0&&ky(i,e,im.gong,1,s,r)}function tR(i,e,t){let n=i.createGain();n.gain.value=0,n.connect(t);let s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=e.lp,s.connect(n);let r=null,o=e.perc.map(([,a])=>im[a]).find(a=>a.noise);return o&&(r=i.createBiquadFilter(),r.type=o.noise[0],r.frequency.value=o.noise[1],r.Q.value=o.noise[2],r.connect(n)),{bus:n,lead:s,perc:r}}function nR(i){let e=i.createBuffer(1,i.sampleRate,i.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return e}function Vy(i){let a=null,l=!0,c=!1,h=null,u=0,f=0,p=null,d=0;function v(x){if(h!==x)return;let S=i.context();if(!S)return;S.state==="suspended"&&S.resume().catch(()=>{}),(!p||d!==S.sampleRate)&&(p=nR(S),d=S.sampleRate);let M=pr[x.theme],T=S.currentTime+.6;for(let P=0;x.next<T&&P++<64;)eR(S,x,M,x.step,x.next,p),x.next+=M.stepSec,x.step++,f++}function m(x,S){let M=i.context();if(clearInterval(x.timer),M){let T=M.currentTime,P=Math.min(1,(T-x.startAt)/x.fade)*x.level;x.bus.gain.cancelScheduledValues(T),x.bus.gain.setValueAtTime(P,T),x.bus.gain.linearRampToValueAtTime(0,T+S)}u++,setTimeout(()=>{try{x.bus.disconnect()}catch{}},S*1e3+150)}function g(x,S){let M=i.context();if(!M)return;h&&(m(h,.8),h=null);let T=pr[x],P=Object.assign(tR(M,T,M.destination),{theme:x,step:0,next:0,timer:0,startAt:0,fade:S,level:.12*T.gain});P.startAt=M.currentTime,P.next=P.startAt+.08,P.bus.gain.setValueAtTime(0,P.startAt),P.bus.gain.linearRampToValueAtTime(P.level,P.startAt+S),h=P,v(P),P.timer=setInterval(()=>v(P),150)}function _(x){h&&(m(h,x),h=null)}function y(x){a!=null&&l&&!c&&i.context()&&g(a,x)}return i.onUnlock(()=>y(1.2)),{playLevel(x){let S=(x%pr.length+pr.length)%pr.length;a===S&&h||(a=S,y(1.2))},stop(){a=null,_(.9)},setEnabled(x){l=!!x,l?y(.8):_(.3)},setPaused(x){c=!!x,c?_(.25):y(.6)},state(){let x=i.context(),S=h;return{ctx:i.contextState(),theme:a,themeId:a==null?null:pr[a].id,enabled:l,paused:c,scheduled:f,retired:u,voice:S&&x?{theme:S.theme,step:S.step,gain:+Math.min(1,(x.currentTime-S.startAt)/S.fade).toFixed(2)*S.level,fade:S.fade}:null}}}}var ou=[],iR=0;function jy(i){if(i instanceof Error)return i.message;if(typeof i=="string")return i;try{return JSON.stringify(i)}catch{return String(i)}}function fm(i){ou.push(String(i)),iR++}window.addEventListener("error",i=>fm(i.message||i.error||i));window.addEventListener("unhandledrejection",i=>fm("rejection: "+jy(i.reason)));var sR=console.error.bind(console);console.error=(...i)=>{fm("console.error: "+i.map(jy).join(" ")),sR(...i)};var{renderer:Yy,scene:rR,camera:oR}=y_(),rl=Vm(),zi=Vy(rl),nu=Fi("sfx",!0),om=Fi("music",!0);zi.setEnabled(om);var am=Fi("vib",!0),iu=0,Mo=0,eu=0,Gy=0,Hy=0,Wy=0,lm=0,bo=null,xo=new Map;for(let i of["pointerdown","keydown"])window.addEventListener(i,()=>rl.unlock(),{once:!0,capture:!0});function Ft(i,e){nu&&rl.play(i,e)}function aR(i=1){if(!am)return;let e=Math.max(1,i|0);try{window.wx&&typeof window.wx.vibrateShort=="function"?window.wx.vibrateShort({type:e>=Te.COMBO_VIB_HEAVY?"heavy":e>=Te.COMBO_VIB_MEDIUM?"medium":"light"}):navigator.vibrate&&navigator.vibrate(Te.VIBRATE_MS*Lo(e,Te.COMBO_VIB_GAIN_MS/Te.VIBRATE_MS))}catch{}}function au(i){if(ht)return;let e=performance.now();for(let t of i)t&&t.state==="inCase"&&xo.set(t,{until:e+2500,falling:!1})}function lR(i){if(xo.size)for(let[e,t]of xo){if(e.state!=="inCase"||Nl(e.body)||i>t.until){xo.delete(e);continue}e.body.velocity.y<-Te.IMPACT_MIN_VY?t.falling=!0:t.falling&&(xo.delete(e),i-Wy>=Te.IMPACT_GAP_MS&&lm<Te.IMPACT_MAX&&(Wy=i,lm++,Ft("impact",dt[e.type].mat)))}}var Le=[],cR=1,tl=_r(1);function qy(i,e=!1){let{body:t,half:n}=m0(i,e),s={id:cR++,type:i,body:t,half:n,state:"inCase",slot:-1,needSync:!1,selectedAt:0,pickPos:[0,0,0],fixed:!1,giant:!!e,blockCols:null,col:0,layer:0,rackIdx:-1,revealed:!1};return t.userData=s,s}function hR(i,e,t,n){if(i<=0||!e.length)return[];let s=c=>Math.max(0,(t[c.col]||1)-1-c.layer),r=new Map;for(let c of e)c.giant||(r.has(c.type)||r.set(c.type,[]),r.get(c.type).push(c));let o=new Map;for(let c of r.keys()){let h=Le.filter(d=>d.type===c&&d.layer>0),u=h.length>0&&!h.some(d=>d.layer===0)?0:1,f=Math.min(...h.map(s)),p=Math.max(...h.map(s));o.set(c,[u,f<1?1:0,p])}let a=ti([...r.values()],n);a.sort((c,h)=>{let u=o.get(c[0].type),f=o.get(h[0].type);for(let p=0;p<u.length;p++)if(u[p]!==f[p])return u[p]-f[p];return 0});for(let c of a)c.sort((h,u)=>s(h)-s(u)||h.id-u.id);let l=[];for(let c=0;l.length<i;c++){let h=!1;for(let u of a)u[c]&&l.length<i&&(l.push(u[c]),h=!0);if(!h)break}for(let c of l)c.fixed=!0;return l}var $={level:0,phase:"idle",pendingEnd:!1,endResult:null,t0:0,t1:0,seed:0,name:"",dig:!1,fixed:0,rackCap:0,mut:[],slotCount:Ue.SLOT_COUNT,overrides:null,daily:null,shared:!1},ht=!1;function $y(){v0()}function mm(){let i=0;for(let e of Le)e.state==="inCase"&&!Nl(e.body)&&i++;return i}function Eo(i){for(let e of Le)e.state==="inCase"&&e!==i&&e.body.wakeUp()}var fn={taps:0,drags:0,buried:0,triples:0},Zy=0,cm=94691760,su=0,lu=0,wo=!1,il=!1,et=[],So=0,ms=0,gm="",hm=null,vm=!1,$t=[],Xy=new Set,Bt=[],fr=null,Jy=0,Un={n:0,at:0,timer:0},nl=null,_m=0;function uR(){clearTimeout(So),clearTimeout(Mo),clearTimeout(_m),clearTimeout(eu),clearTimeout(Un.timer),xo.clear(),bo=null,Go();for(let i of Le)i.state==="inCase"&&Zi(i.body);Le.length=0,$t=[],Bt=[],Jy=0,ci.reset(),Un.n=0,Un.at=0,nl=null,A_(),Af(),et=[],Qf(),yo(),_o([]),Yh(0),wf(!1,!1)}function li(i,e){uR(),vm=!1,Jf(null),x0(),ou.length=0,ht=!!(e&&e.lockstep),Tf(ht),ms=0,iu=0;let t=Object.assign({},Sn[(i%Sn.length+Sn.length)%Sn.length],e&&e.overrides||{});fr=t;let n=t.types*t.perType;if(t.perType%3!==0)throw new Error(`\u5173\u5361\u300C${t.name}\u300DperType=${t.perType} \u4E0D\u662F 3 \u7684\u500D\u6570\uFF0C\u4F1A\u6709\u540C\u6B3E\u6D88\u4E0D\u5E72\u51C0`);if(n>Ue.LIMITS.maxItems)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u7269\u54C1\u6570 ${n} \u8D85\u8FC7\u5355\u5173\u4E0A\u9650 ${Ue.LIMITS.maxItems}\uFF08\u7269\u7406\u9884\u7B97\uFF0C\u89C1 levels.js\uFF09`);tl=_r(t.seed),$.level=i,$.name=t.name,$.seed=t.seed,$.dig=!!t.dig,$.overrides=e&&e.overrides||null,$.daily=e&&e.daily||null,$.shared=!!(e&&e.shared),$.phase="play",$.pendingEnd=!1,$.endResult=null,gm="",hm=null,Object.assign(fn,{taps:0,drags:0,buried:0,triples:0}),Zy=0,dy(t.hint);let s=Xa(t),r={},o=[],a={},l=t.giant?dt.findIndex(m=>m.id===t.giant):-1;if(t.giant&&l<0)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u5DE8\u578B\u4EF6\u6B3E ${t.giant} \u4E0D\u5B58\u5728`);let c=O_(t,tl,l>=0);if(l>=0&&!U_(c,l))throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u5DE8\u578B\u4EF6\u6B3E ${t.giant} \u5728\u5757\u5916\u8FD8\u6709\u5E95\u5C42\u4EF6\uFF0C\u6362\u4E0D\u4E86\u6B3E`);let h=null;if(l>=0){h=qy(l,!0),h.col=c[0].col,h.layer=0,h.blockCols=c.block;let m=z_(c.center,t,h.half,tl);h.body.position.set(m.x,m.y,m.z),h.body.quaternion.setFromEuler(m.euler[0],m.euler[1],m.euler[2]),Ll(h.body),Le.push(h),o.push(h);for(let g of c.block)a[g]=1,r[g]=m.y+h.half.y}if(c.forEach((m,g)=>{if(g===0&&m.giant)return;let _=qy(m.type);_.col=m.col,_.layer=r[m.col]===void 0?0:a[m.col];let y=Dh(m,t,s,r,_.half,tl);r[m.col]===void 0&&o.push(_),a[m.col]=(a[m.col]||0)+1,r[m.col]=y.y+_.half.y,_.body.position.set(y.x,y.y,y.z),_.body.quaternion.setFromEuler(y.euler[0],y.euler[1],y.euler[2]),Ll(_.body),Le.push(_)}),$.giant=!!h,$.fixed=hR(Kt(Math.floor(t.fixed||0),0,12),o,a,tl).length,$.mut=Array.isArray(t.mut)?t.mut.slice():[],$.rackCap=Math.max(0,Kt(Math.floor(t.rack??3),0,8)-($.mut.includes("racklock")?1:0)),$t=[],Ey($.rackCap,$t,$.rackCap<=0),$.slotCount=Ue.SLOT_COUNT-($.mut.includes("smalltray")?2:0),Ty($.slotCount),Ay($.mut,$.giant),su=$.mut.includes("shakeup")?Math.ceil(Le.length/3/2):0,lu=0,wo=!1,il=$.mut.includes("fog"),m_(il),!il)for(let m of Le)m.revealed=!0;for(let m=0;m<Ue.PRESETTLE_STEPS;m++)Vo();Le.forEach(m=>m.body.wakeUp());for(let m=0;m<Ue.PRESETTLE_WAKE_STEPS;m++)Vo();for(let m of Le)Ef(m);hu(),y0(),$.t0=performance.now(),pm(),dr(et),xn(!0),zi.playLevel($.level);let u=$.daily||$.shared||$.overrides||ht?null:Z_($.seed,ja());u&&(ci.setGift(u),nl=`\u8FDE\u80DC \xD7${ja()}\uFF0C\u8D60\u9001\u9053\u5177\uFF1A${wt.LIST.find(m=>m.id===u).name} +1`,xn(!0));let f=$.giant&&!ht&&!$.daily&&!$.shared&&!$.overrides?t.bossHint:null,p=()=>{nl&&Et(nl),f&&setTimeout(()=>Et(f),nl?2600:0)},d=Math.min(Xs.length-1,Math.floor((i%Sn.length+Sn.length)%Sn.length/vs));(i%Sn.length+Sn.length)%Sn.length%vs===0&&!ht&&!$.daily&&!$.shared&&!$.overrides&&!Xy.has(d)?(Xy.add(d),Fy(Xs[d].card,`\u7B2C ${d+1} \u7AE0 \xB7 ${Xs[d].name}`,()=>{$.t0=performance.now(),pm(),p()})):ht||p()}function cu(i){if(!i||i.state!=="inCase")return[];i.body.updateAABB();let e=i.body.aabb,t=[];for(let n of Le){if(n===i||n.state!=="inCase")continue;n.body.updateAABB();let s=n.body.aabb;e.lowerBound.x<s.upperBound.x-.005&&e.upperBound.x>s.lowerBound.x+.005&&e.lowerBound.z<s.upperBound.z-.005&&e.upperBound.z>s.lowerBound.z+.005&&s.lowerBound.y>e.lowerBound.y+(e.upperBound.y-e.lowerBound.y)*.25&&t.push(n)}return t.sort((n,s)=>s.body.position.y-n.body.position.y)}function mr(i){if(!i||i.state!=="inCase")return!1;if(i.giant)return Ju(i).some(Boolean);if(i.fixed)return cu(i).length>0;let e=Zu(i);return!!e[0]||e.slice(1).filter(Boolean).length>=Ue.BURIED_EDGE_MIN}function Ky(i){if(!i||i.state!=="inCase")return[];if(i.giant){let t=new Set;return Ju(i).filter(Boolean).sort((n,s)=>s.y-n.y).map(n=>n.item.id).filter(n=>!t.has(n)&&t.add(n))}if(i.fixed)return cu(i).map(t=>t.id);let e=new Set;return Zu(i).filter(Boolean).sort((t,n)=>n.y-t.y).map(t=>t.item.id).filter(t=>!e.has(t)&&e.add(t))}function hu(){if(il)for(let i of Le)i.state!=="inCase"||i.revealed||((i.giant?!mr(i):cu(i).length===0)?uu(i):i.fog||E_(i))}function uu(i){i.revealed||(i.revealed=!0,T_(i))}function Qy(){return $t.length>=$.rackCap}function du(){$t.forEach((i,e)=>i.rackIdx=e),tm($t)}function ym(i){let e=i.body;i.pickPos=[e.position.x,e.position.y+i.half.y,e.position.z],Zi(e),uu(i),Gs(i),i.state="rack",$t.push(i),du(),Eo()}var dR="\u672C\u5173\u6682\u5B58\u67B6\u5C01\u5B58";function pR(){Ft("deny"),Iy(),Et($.rackCap<=0?dR:"\u6682\u5B58\u67B6\u6EE1\u4E86\uFF0C\u5148\u6536\u8D70\u6216\u653E\u56DE\u4E00\u4EF6")}function xm(i,e,t){let n=Ue.CASE;e=Kt(e,-n.w/2+i.half.x+.03,n.w/2-i.half.x-.03),t=Kt(t,-n.d/2+i.half.z+.03,n.d/2-i.half.z-.03);let s=i.half.y;for(let o of Le)o.state==="inCase"&&(s=Math.max(s,o.body.position.y+o.half.y));let r=i.body;r.position.set(e,s+i.half.y+.12,t),r.velocity.set(0,0,0),r.angularVelocity.set(0,0,0),r.wakeUp(),i.state="inCase",Ll(r),Ef(i),Eo(),!ht&&$.phase==="play"&&au([i])}function ex(i,e,t){pu(),$t.splice($t.indexOf(i),1),i.rackIdx=-1,du(),xm(i,e,t),xn()}function tx(i,e){return wr()===i||i.fixed||i.giant||i.state!=="inCase"?!1:Qy()?(pR(),!1):(Eo(i),L_(E0(i,e)),fn.drags++,ht||(bo=Le.map(t=>t.state==="inCase"&&t!==i&&mr(t))),!0)}function fR(i){let e=i.body;e.wakeUp(),e.velocity.y+=Te.DENY_KICK,Ft("deny"),Et("\u8FD9\u4EF6\u884C\u674E\u88AB\u7ED1\u4F4F\u4E86\uFF0C\u62D6\u4E0D\u52A8")}var mR="\u592A\u6C89\u4E86\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83";function gR(i){let e=i.body;e.wakeUp(),e.velocity.y+=Te.DENY_KICK*.5,Ft("deny"),Et(mR)}function Sm(){let i=wr();if(!Go())return!1;let e=bo;return bo=null,i&&i.state==="inCase"&&(pu(),ym(i),!ht&&$.phase==="play"&&ix(e)),!0}function nx(){if(ht||$.phase!=="play"||$.pendingEnd)return;let i=performance.now();if(i-Gy<Te.TOSS_COOLDOWN_MS)return;Gy=i;let e=Le.map(n=>n.state==="inCase"&&n!==wr()&&mr(n)),t=[];for(let n of Le){if(n.state!=="inCase"||n===wr()||n.fixed||n.giant)continue;let s=n.body;s.wakeUp(),s.velocity.y+=Te.TOSS_VY*(.8+Math.random()*.4),s.velocity.x+=(Math.random()-.5)*2*Te.TOSS_VXZ,s.velocity.z+=(Math.random()-.5)*2*Te.TOSS_VXZ,s.angularVelocity.x+=(Math.random()-.5)*Te.TOSS_SPIN,s.angularVelocity.z+=(Math.random()-.5)*Te.TOSS_SPIN,t.push(n)}lm=0,Zy++,qa(.18),Ft("toss"),au(t),ix(e)}function ix(i){clearTimeout(eu),!(!i||ht)&&(eu=setTimeout(()=>{if(eu=0,$.phase!=="play"||$.pendingEnd)return;let e=new Map;for(let s of et)e.set(s.type,(e.get(s.type)||0)+1);let t=null,n=0;Le.forEach((s,r)=>{if(s.state!=="inCase"||!i[r]||mr(s)||!s.revealed||!e.has(s.type))return;let o=e.get(s.type);o>n&&(t=s,n=o)}),t&&Te.MAX_FOUND_PER_TURN>0&&(Rf(t,Te.FOUND_FLASH_MS),Ft("found"))},Te.FOUND_DELAY_MS))}window.addEventListener("devicemotion",i=>{let e=i.accelerationIncludingGravity;if(!e||e.x==null||ht||$.phase!=="play"||Math.hypot(e.x,e.y,e.z)<Te.SHAKE_G)return;let t=performance.now();t-Hy<1e3&&nx(),Hy=t});var Ye=null;ps.addEventListener("pointerdown",i=>{if($.phase!=="play"||$.pendingEnd)return;let e=If(i.clientX,i.clientY);if(!e){Ye=Lh(i.clientX,i.clientY)?{empty:!0,x:i.clientX,y:i.clientY,t:performance.now(),tossed:!1}:null;return}Ye={item:e.item,point:e.point,x:i.clientX,y:i.clientY,t:performance.now(),dragged:!1},Cf(e.item)});wy({onDown:(i,e)=>{$.phase!=="play"||$.pendingEnd||i.state!=="rack"||(Ye={rack:i,x:e.clientX,y:e.clientY,t:performance.now(),dragged:!1},Cf(i))}});yy({onUse:ux});My({onDown:i=>hx(i)});j_(Dy);window.addEventListener("pointermove",i=>{if(!Ye)return;if(Ye.empty){if(Ye.tossed)return;let t=Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y);t>=Te.TOSS_MIN_PX&&t/Math.max(1,performance.now()-Ye.t)>=Te.TOSS_SPEED&&(Ye.tossed=!0,nx());return}if(Ye.rack){if(!Ye.dragged){if(Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)<Ue.DRAG_PX)return;if(Ye.rack.state!=="rack"){Ye=null;return}Ye.dragged=!0,Ry(Ye.rack)}Py(Ye.rack,i.clientX,i.clientY);let t=Lh(i.clientX,i.clientY);!!t!==Ye.over&&(Ye.over=!!t,t&&Ft("tick"));return}if(!Ye.dragged){if(Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)<Ue.DRAG_PX)return;if(Ye.item.state!=="inCase"){Ye=null;return}if(!tx(Ye.item,Ye.point)){Ye.item.fixed?fR(Ye.item):Ye.item.giant&&gR(Ye.item),Ye=null;return}Ye.dragged=!0}let e=N_(i.clientX,i.clientY);e&&Ku(e.x,e.z)});window.addEventListener("pointerup",i=>{if(!Ye)return;let e=Ye;if(Ye=null,!e.empty){if(e.rack){if(e.dragged){let t=Lh(i.clientX,i.clientY);nm(e.rack),t&&e.rack.state==="rack"&&(ex(e.rack,t.x,t.z),Ft("drop"))}else performance.now()-e.t<Ue.TAP_MS&&um(e.rack,"tap");return}e.dragged?Sm():performance.now()-e.t<Ue.TAP_MS&&um(e.item,"tap")}});window.addEventListener("pointercancel",()=>{Ye?.dragged&&Ye.rack?nm(Ye.rack):Ye?.dragged&&Sm(),Ye=null});function vR(i){let e=Ky(i)[0];return e===void 0?null:Le.find(t=>t.id===e)||null}function um(i,e){if($.phase!=="play"||$.pendingEnd)return!1;let t=i.state==="rack";if(!t&&i.state!=="inCase")return!1;if(!t&&mr(i)){fn.buried++;let n=vR(i),s=i.body;return s.wakeUp(),!i.fixed&&!i.giant&&(s.velocity.y+=1.2),Ft("deny"),n?(Rf(n,Te.BURIED_FLASH_MS),Et(n.revealed?`\u88AB${dt[n.type].name}\u538B\u4F4F\u4E86\uFF0C\u5148\u628A\u5B83\u62D6\u5F00`:"\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6")):Et("\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6"),xn(!0),!1}return sl(i,e,t),!0}function sl(i,e,t){wr()===i&&(Go(),bo=null),e!=="restore"&&pu();let n=i.body;t&&i.state==="rack"?(i.rackXY=Cy(i),$t.splice($t.indexOf(i),1),i.rackIdx=-1,du()):(i.pickPos=[n.position.x,n.position.y+i.half.y,n.position.z],Eo(i),Zi(n),uu(i),Gs(i)),i.state="flying",i.selectedAt=performance.now(),fn.taps++,(e==="tap"||e==="api")&&(t||R_({x:i.pickPos[0],y:i.pickPos[1],z:i.pickPos[2]}),Ft("tap"),Ft("fly")),sx(i,!!t),xn(!0),Mm()}function sx(i,e,t){let n=et.length;if(Ue.GROUP_SAME_TYPE){for(let r=et.length-1;r>=0;r--)if(et[r].type===i.type){n=r+1;break}}et.splice(n,0,i),dr(et);let s=t||(e?i.rackXY:Lf(i.pickPos[0],i.pickPos[1],i.pickPos[2]));py(i,s,()=>{i.state==="flying"&&(i.state="slot"),et.filter(r=>r.type===i.type&&r.state!=="cleared").length>=2&&!ht&&Ft("snap")}),!vm&&(_R(),et.length>=$.slotCount&&ru("lose",Ue.FLY_MS+250))}function _R(){let i=new Map;for(let e of et)i.set(e.type,(i.get(e.type)||0)+1);for(let[e,t]of i){if(t<3)continue;let n=et.filter(r=>r.type===e).slice(0,3);n.forEach(r=>{r.state="cleared",et.splice(et.indexOf(r),1)}),fn.triples++;let s=n.map(r=>r.id);clearTimeout(Mo),ht||(Mo=setTimeout(()=>{Mo=0;let r=TR();iu=Te.HIT_STOP_FRAMES+(r>=Te.COMBO_VIB_HEAVY?Te.COMBO_HIT_STOP_EXTRA:0),qa(Te.SHAKE_TRAUMA*Lo(r,Te.COMBO_TRAUMA_GAIN)),fy(s),vy(Te.SCREEN_FLASH*Lo(r,Te.COMBO_FLASH_GAIN)),_y();for(let o of s)gy(o,hy(e),Lo(r,Te.COMBO_BURST_GAIN));Ft("triple",r),aR(r),Mm()},Ue.FLY_MS)),_m=setTimeout(()=>my(s,()=>dr(et)),Ue.FLY_MS+60),yR(),su&&!lu&&!wo&&!$.pendingEnd&&fn.triples>=su&&(ht?lx():wo=!0);break}}function yR(){Le.filter(e=>e.state==="inCase"||e.state==="flying"||e.state==="rack").length===0&&et.length===0&&Bt.length===0&&ru("win",Ue.FLY_MS+Ue.LID_MS+200)}function ru(i,e){if(i==="lose"&&!ht&&ci.canRevive(zf(Le))){ci.markRevived(),$.pendingEnd=!0,$.endResult=i,$.t1=performance.now(),clearTimeout(So),zi.stop(),So=setTimeout(()=>{$.phase="lose",AR()},e);return}if($.pendingEnd=!0,$.endResult=i,$.t1=performance.now(),clearTimeout(So),zi.stop(),i==="win")wf(!0,!0),$.daily||Hs("won."+$.level,!0),Ft("win");else{Ft("lose");let n=$.daily?"daily":$.level;V_(n),hm=Df(n);let s=rx();s.slots=s.slots.slice(0,$.slotCount-1),gm=W_(s)}!ht&&!$.daily&&!$.shared&&!$.overrides&&G_(i==="win"),Mm();let t=i==="win"&&!$.daily&&$.level===Sn.length-1;So=setTimeout(()=>{$.phase=i,Ly(i,{level:$.level,name:$.name,secs:(($.t1-$.t0)/1e3).toFixed(1),triples:fn.triples,custom:!!$.overrides,daily:!!$.daily,shared:$.shared,allClear:t,total:Sn.length,fail:hm,slotMax:$.slotCount,onNext:t?()=>el():()=>$.daily?el():li($.level+1),onRetry:()=>$.daily?bm():li($.level,{overrides:$.overrides&&!$.shared?$.overrides:null}),onShare:xR})},e)}async function xR(){let i=gm;if(!i)return;let e=Le.filter(s=>s.state==="inCase").length,t=`${$.name}\u8FD8\u5269 ${e} \u4EF6\u6CA1\u88C5\u5B8C\uFF0C\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765`,n=await q_(i,"\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765",t,new URL("assets/cover/cover.jpg",document.baseURI).href);if(n==="copy")Et("\u6C42\u52A9\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427");else if(n==="none"){try{history.replaceState(null,"",i)}catch{}Et("\u590D\u5236\u5931\u8D25\uFF1A\u6C42\u52A9\u94FE\u63A5\u5DF2\u6362\u5230\u5730\u5740\u680F")}else n==="abort"&&Et("\u5DF2\u53D6\u6D88\u5206\u4EAB")}function rx(){return{v:3,level:$.level,overrides:$.overrides,slots:et.map(i=>Le.indexOf(i)),gone:Le.filter(i=>i.state==="cleared").map(i=>Le.indexOf(i)),rack:$t.map(i=>Le.indexOf(i)),stash:Bt.map(i=>Le.indexOf(i)),elapsed:Math.round(($.t1&&$.pendingEnd?$.t1:performance.now())-$.t0)}}function ox(i){if(!i||i.v!==1&&i.v!==2&&i.v!==3||!Array.isArray(i.slots)||!Array.isArray(i.gone))return!1;let e=Array.isArray(i.rack)?i.rack:[],t=i.v>=3&&Array.isArray(i.stash)?i.stash:[],n=[...i.slots,...i.gone,...e,...t];if(n.some(s=>!Number.isInteger(s)||s<0||s>=Le.length)||new Set(n).size!==n.length)return!1;for(let s of e){let r=Le[s];if(r.state!=="inCase"||r.fixed||r.giant||Qy())return!1;ym(r)}for(let s of t){let r=Le[s];if(r.state!=="inCase"||r.fixed||r.giant||Bt.length>=wt.STASH_CAP)return!1;cx(r)}_o(Bt);for(let s of i.gone){let r=Le[s];if(r.state!=="inCase")return!1;Zi(r.body),Gs(r),r.state="cleared"}for(let s of i.slots){let r=Le[s];if(r.state!=="inCase")return!1;sl(r,"restore")}return i.elapsed>0&&($.t0-=Math.min(i.elapsed,36e5)),xn(!0),!0}function Mm(){$.daily&&Hs(Oh($.daily),Object.assign(rx(),{done:$.pendingEnd?$.endResult:null}))}function bm(){let i=Bh(),e=H_(i);li(2,{overrides:e,daily:i}),Rh(hf(i));let t=Fi(Oh(i),null);t&&t.done!=="win"&&ox(t)?Et("\u63A5\u7740\u4E0A\u6B21\u7684\u8FDB\u5EA6\u88C5"):t&&t.done==="win"&&Et("\u4ECA\u65E5\u5DF2\u901A\u5173 \xB7 \u518D\u73A9\u4E00\u6B21\u4E0D\u8BA1\u8FDB\u5EA6")}function SR(i){let e=Number.isInteger(i.level)?i.level:0;li(e,{overrides:i.overrides||{seed:i.seed},shared:!0}),ox(i)||Et("\u8FD9\u4E2A\u6C42\u52A9\u94FE\u63A5\u5BF9\u4E0D\u4E0A\uFF0C\u7ED9\u4F60\u5F00\u4E86\u4E00\u5C40\u65B0\u7684")}function ax(){return{states:Le.map(i=>i.state),slots:et.map(i=>Le.indexOf(i)),rack:$t.map(i=>Le.indexOf(i)),stash:Bt.map(i=>Le.indexOf(i)),triples:fn.triples}}function pu(){ht||$.phase!=="play"||$.pendingEnd||ci.pushUndo()}function MR(i){clearTimeout(Mo),clearTimeout(_m),Mo=0,Go(),bo=null,Le.forEach((e,t)=>{if(e.state===i.states[t])return;if(i.states[t]==="cleared"){e.state==="inCase"&&(Zi(e.body),Gs(e),e.state="cleared");return}if(e.state==="inCase")return;e.state==="rack"&&($t.splice($t.indexOf(e),1),e.rackIdx=-1),e.state==="stash"&&Bt.splice(Bt.indexOf(e),1),(e.state==="flying"||e.state==="slot")&&et.splice(et.indexOf(e),1);let n=e.pickPos;xm(e,n[0],n[2])}),$t=[];for(let e of i.rack){let t=Le[e];t.state==="inCase"?ym(t):$t.push(t)}Bt=[];for(let e of i.stash){let t=Le[e];t.state==="inCase"?cx(t):Bt.push(t)}et=[];for(let e of i.slots){let t=Le[e];t.state==="inCase"&&(Zi(t.body),Gs(t)),t.state="slot",et.push(t)}fn.triples=i.triples,du(),_o(Bt),em(et),xn(!0)}function bR(){let i=ci.popUndo();if(!i)return!1;MR(i),Ft("tap");let e=ci.state().undoDepth;return e>0&&Et(`\u5DF2\u64A4\u56DE\u4E00\u6B65\uFF08\u8FD8\u80FD\u8FDE\u64A4 ${e} \u6B65\uFF09`),!0}function wR(){let i=Le.filter(a=>a.state==="inCase"&&!a.fixed&&!a.giant);if(i.length<2)return!1;let e=Xa(fr),t=_r(Of($.seed,Jy++)),n=Le.find(a=>a.giant&&a.state==="inCase"),s=Uf(i.length,fr,e,t,n?n.blockCols:null),r=ti(Gn(i.length),t),o={};if(n)for(let a of n.blockCols)o[a]=n.body.position.y+n.half.y;return r.forEach((a,l)=>{let c=i[a],h=Dh({col:s[l]},fr,e,o,c.half,t),u=c.body;u.position.set(h.x,h.y,h.z),u.quaternion.setFromEuler(h.euler[0],h.euler[1],h.euler[2]),u.velocity.set(0,0,0),u.angularVelocity.set(0,0,0),u.wakeUp(),o[s[l]]=h.y+c.half.y}),Eo(),qa(.22),Ft("toss"),ht||au(i),Et("\u6D17\u724C\uFF1A\u7BB1\u5185\u91CD\u65B0\u6563\u5E03"),xn(!0),!0}function lx(){wo=!1,lu++;let i=Le.find(t=>t.giant&&t.state==="inCase"),e=Le.filter(t=>t.state==="inCase"&&!t.giant);if(e.length){let t=Xa(fr),n=_r(Math.imul($.seed>>>0,1597334677)+cm>>>0),s=Uf(e.length,fr,t,n,i?i.blockCols:null),r=e.map((c,h)=>c.fixed?h:-1).filter(c=>c>=0),o=e.map((c,h)=>c.fixed?-1:h).filter(c=>c>=0),a=ti(r,n).concat(ti(o,n)),l={};if(i)for(let c of i.blockCols)l[c]=i.body.position.y+i.half.y;a.forEach((c,h)=>{let u=e[c],f=Dh({col:s[h]},fr,t,l,u.half,n),p=u.body;p.position.set(f.x,f.y,f.z),p.quaternion.setFromEuler(f.euler[0],f.euler[1],f.euler[2]),p.velocity.set(0,0,0),p.angularVelocity.set(0,0,0),p.wakeUp(),l[s[h]]=f.y+u.half.y});for(let c=0;c<Ue.PRESETTLE_STEPS;c++)Vo();Le.forEach(c=>c.body.wakeUp());for(let c=0;c<Ue.PRESETTLE_WAKE_STEPS;c++)Vo();for(let c of e)c.needSync=!0;ht||au(e)}ht||(qa(.22),Ft("toss"),Et("\u98A0\u7C38\uFF1A\u7BB1\u5185\u91CD\u65B0\u6563\u5E03")),hu(),xn(!0)}function cx(i){Zi(i.body),uu(i),Gs(i),i.state="stash",Bt.push(i),jh(i.id)}function ER(){let i=$_(et,Math.min(wt.MOVEOUT_MAX,wt.STASH_CAP-Bt.length));if(!i.length)return!1;for(let e of i)et.splice(et.indexOf(e),1),e.state="stash",Bt.push(e),jh(e.id);return dr(et),_o(Bt),Ft("drop"),xn(!0),!0}function hx(i){if(!i||i.state!=="stash"||$.phase!=="play"||$.pendingEnd)return!1;let e=by(i);return pu(),Bt.splice(Bt.indexOf(i),1),_o(Bt),i.state="flying",i.selectedAt=performance.now(),fn.taps++,Ft("tap"),Ft("fly"),sx(i,!1,e),!0}function ux(i){return ht||$.phase!=="play"||$.pendingEnd?Promise.resolve(!1):ci.use(i)}function TR(){let i=performance.now();return Un.n=i-Un.at<=Te.COMBO_WINDOW_MS?Un.n+1:1,Un.at=i,clearTimeout(Un.timer),Un.timer=setTimeout(()=>{Un.n=0,Yh(0)},Te.COMBO_WINDOW_MS),Yh(Un.n),Un.n}function AR(){Ny({onAd:async()=>{yo(),await Bf(zh.REVIVE)&&$.pendingEnd&&$.endResult==="lose"?CR():ru("lose",0)},onDecline:()=>{yo(),ru("lose",0)}})}function CR(){clearTimeout(So);for(let i=0;i<wt.REVIVE_BACK&&et.length;i++){let e=et[et.length-1];et.pop(),jh(e.id);let t=e.pickPos;xm(e,t[0]*.6,t[2]*.6)}$.pendingEnd=!1,$.endResult=null,$.phase="play",em(et),zi.playLevel($.level),Ft("drop"),Et(`\u590D\u6D3B\uFF1A${wt.REVIVE_BACK} \u4EF6\u884C\u674E\u653E\u56DE\u7BB1\u9876\uFF0C\u63A5\u7740\u88C5`),xn(!0)}function dx(){let i=Math.round(Le.length/3),e=Le.find(t=>t.giant);return{total:i,left:i-fn.triples,outside:zf(Le),giant:e?e.state!=="inCase"?"taken":mr(e)?"hidden":"shown":null}}var ci=J_({isPlaying:()=>$.phase==="play"&&!$.pendingEnd&&!ht,can:i=>{if(i==="undo"){if(ci.state().undoDepth<=0)return Et("\u6CA1\u6709\u53EF\u64A4\u56DE\u7684\u64CD\u4F5C"),!1}else if(i==="shuffle"){if(Le.filter(e=>e.state==="inCase"&&!e.fixed&&!e.giant).length<2)return Et("\u7BB1\u91CC\u6CA1\u5269\u51E0\u4EF6\uFF0C\u4E0D\u7528\u6D17"),!1}else if(i==="moveout"){if(!et.length)return Et("\u6258\u76D8\u662F\u7A7A\u7684\uFF0C\u6CA1\u5F97\u79FB\u51FA"),!1;if(Bt.length>=wt.STASH_CAP)return Et("\u6682\u5B58\u533A\u6EE1\u4E86\uFF0C\u5148\u6536\u56DE\u4E00\u4EF6"),!1}return!0},apply:i=>i==="undo"?bR():i==="shuffle"?wR():i==="moveout"?ER():!1,watchAd:async i=>{zi.setPaused(!0);try{return await Bf(i)}finally{zi.setPaused(!1)}},toast:i=>Et(i),snapshot:ax,sync:()=>xn(!0)});function px(i,e=12,t=.6,n=0){li(2,{overrides:{types:e,perType:3,jitter:0,yaw:0,tilt:0,cell:.5,dig:!1,mound:0,fixed:n}});let s=new Set,r=Math.ceil(e/4);for(let o of Le.slice().sort((a,l)=>(l.fixed?1:0)-(a.fixed?1:0))){if(s.has(o.type)){Zi(o.body),Gs(o),o.state="cleared";continue}s.add(o.type);let a=o.type%4,l=Math.floor(o.type/4);o.body.position.set((a-1.5)*.62,o.half.y+.002,(l-(r-1)/2)*t),o.body.quaternion.setFromEuler(0,i,0),o.body.velocity.set(0,0,0),o.body.angularVelocity.set(0,0,0),o.body.sleep(),o.needSync=!0}Ph(),xn(!0)}window.__pickCheck=()=>px(.3,8,.9,2);window.__homeCheck=i=>el(i);window.__cover=()=>new Promise(i=>{Kf(!0),li(2,{overrides:{types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.55,dig:!0,mound:1}});let e=Le.filter(t=>t.type===0);sl(e[0],"cover"),setTimeout(()=>sl(e[1],"cover"),60),setTimeout(()=>{vm=!0,Jf(.5),sl(e[2],"cover"),i({slots:et.length})},Ue.FLY_MS+80)});function RR(i){i&&(Kf(!0),i==="gray"&&(ps.style.filter="grayscale(1)"),i==="silhouette"&&x_("silhouette"),(i==="lineup"||i==="silhouette"||i==="gray")&&px(Uh().yaw?Number(Uh().yaw):.35))}var wm=0,Qh=0,sm=0,rm=0,Yt={frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0},dm=!1;function pm(){Object.assign(Yt,{frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0}),dm=!1}function PR(){let i=Math.max(1,Yt.frames),e=Nh();return{frames:Yt.frames,fps:+(Yt.frames*1e3/Math.max(1e-6,Yt.msSum)).toFixed(2),avgMs:+(Yt.msSum/i).toFixed(1),maxMs:+Yt.msMax.toFixed(1),physMsPerFrame:+(Yt.physMs/i).toFixed(2),physSteps:Yt.physSteps,physMsPerStep:+(Yt.physMs/Math.max(1,Yt.physSteps)).toFixed(2),renderMs:+(Yt.renderMs/i).toFixed(2),drawCalls:e.drawCalls,triangles:e.triangles,pixelRatio:e.pixelRatio}}function IR(){let i={};for(let e of Le)e.state!=="cleared"&&(i[e.type]=(i[e.type]||0)+1);return i}function xn(){let i=Le.filter(s=>s.state==="inCase").length,e=Nh();Oy({level:$.level,name:$.name,inCase:i,rack:$t.length,rackMax:$.rackCap,rackSealed:$.rackCap<=0,slots:et.length,slotMax:$.slotCount,triples:fn.triples,secs:((($.t1&&$.pendingEnd?$.t1:performance.now())-$.t0)/1e3).toFixed(1),fps:wm,drawCalls:e.drawCalls,awake:mm(),stats:{taps:fn.taps,drags:fn.drags,buried:fn.buried},seed:$.seed,phase:$.phase,errors:ou.length,custom:!!$.overrides,shared:$.shared});let t=ci.state();xy({uses:t.uses,can:{undo:t.undoDepth>0,shuffle:Le.some(s=>s.state==="inCase"&&!s.fixed&&!s.giant),moveout:et.length>0&&Bt.length<wt.STASH_CAP},busy:t.busy});let n=dx();Sy(n.left,n.total,n.giant)}var fu=zy({cfg:Ue,errors:ou,state:$,stats:fn,items:Le,getSlots:()=>et,getLockstep:()=>ht,typeId:i=>dt[i].id,typeName:i=>dt[i].name,sceneItems:C_,lidClosed:M_,remainingByType:IR,fps:()=>wm,awakeCount:mm,bodyCount:S0,steps:_0,renderInfo:Nh,isBuried:mr,isAsleep:Nl,supportGap:w0,blockersOf:Ky,overlapsOf:i=>cu(Le.find(e=>e.id===i)).map(e=>e.id),getRack:()=>$t,rackCap:()=>$.rackCap,slotCount:()=>$.slotCount,returnToCase:(i,e,t)=>{let n=Le.find(s=>s.id===i);return!n||n.state!=="rack"?!1:(ex(n,e,t),!0)},dragInfo:T0,coverOffsets:ko,wakeAll:()=>Eo(),trySelect:um,beginDrag:(i,e,t,n)=>tx(i,{x:e,y:t,z:n}),moveDragTarget:Ku,endDrag:Sm,setLockstep:i=>{let e=ht;return ht=!!i,ms=0,Tf(ht),e},stepPhysics:$y,syncMeshes:()=>{Ph(),hu()},updateHud:xn,perfReset:pm,perfSnapshot:PR,worldToScreen:Lf,pickItem:If,loadLevel:li,propsState:()=>ci.state(),useProp:ux,logicSnapshot:ax,shakeupInfo:()=>({at:su,count:lu,pending:wo,salt:cm,seed:Math.imul($.seed>>>0,1597334677)+cm>>>0}),fogInfo:()=>Object.assign(F_(),{revealed:Le.filter(i=>i.revealed).length}),fogActive:()=>il,getStash:()=>Bt,recall:hx,progress:dx,comboN:()=>Un.n});window.__game=fu;window.__bgm=()=>zi.state();window.__autoplay=i=>Cu(fu,i);Object.assign(window,{renderer:Yy,scene:rR,camera:oR});Uy({onRestart:()=>li($.level,{overrides:$.overrides&&!$.shared?$.overrides:null}),onNext:()=>li($.level+1),onAuto:()=>Cu(fu)});By({levels:()=>Sn.map((i,e)=>({name:i.name,fail:Df(e),won:!!Fi("won."+e,!1),mut:i.mut||[],giant:!!i.giant})),daily:()=>({day:Bh(),saved:Fi(Oh(Bh()),null)}),themes:lf,theme:()=>ho().id,settings:()=>({sfx:nu,music:om,vib:am}),streak:()=>({n:ja(),giftAt:wt.GIFT_STREAK}),onLevel:i=>li(i),onDaily:bm,onTheme:async i=>{await cf(i),Ch(ho()),Zf(ho()),Rh($.daily?hf($.daily):null),uy(et)},onToggle:(i,e)=>{i==="sfx"?(nu=e,rl.setEnabled(e),Hs("sfx",e)):i==="music"?(om=e,zi.setEnabled(e),Hs("music",e)):(am=e,Hs("vib",e))}});function fx(){D_()&&dr(et)}new ResizeObserver(fx).observe(ps);var tu=performance.now();document.addEventListener("visibilitychange",()=>{tu=performance.now(),zi.setPaused(document.hidden)});Yy.setAnimationLoop(()=>{let i=Math.max(0,(performance.now()-tu)/1e3);tu=performance.now();let e=tu;if(dm){let o=i*1e3;Yt.frames++,Yt.msSum+=o,o>Yt.msMax&&(Yt.msMax=o)}else dm=!0;Qh+=i,sm++,Qh>=.5&&(wm=sm/Qh,Qh=0,sm=0),wo&&!ht&&!$.pendingEnd&&!Qu()&&!Le.some(o=>o.state==="flying")&&lx();let t=Math.min(i,Ue.PHYS.maxFrameDt),n=performance.now(),s=0;if(ht)ms=0;else if(iu>0)iu--,ms=0;else if(Qu()||mm()>0){for(ms+=t;ms>=Ue.PHYS.step&&s<Ue.PHYS.maxSteps;)$y(),ms-=Ue.PHYS.step,s++;s===Ue.PHYS.maxSteps&&(ms=0)}else ms=0;Yt.physMs+=performance.now()-n,Yt.physSteps+=s,s>0&&hu(),ht||lR(e),P_(e),Ph(),S_(e),rm+=i,rm>=.1&&(rm=0,xn());let r=performance.now();B_(),Yt.renderMs+=performance.now()-r});async function LR(){let i=Uh();i.dev&&document.body.classList.add("dev"),rl.setEnabled(nu),await kv(i.theme),Ch(ho()),Zf(ho()),fx(),i.artgate?RR(i.artgate):i.share?SR(i.share):i.daily?bm():li(0),console.log("[G01] ready",JSON.stringify(fu.state()))}LR();
