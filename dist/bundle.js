var Te={FLY_MS:300,FLY_ARC:.24,FLY_SCALE_FROM:1.28,LAND_BACK:1.9,PRESS_POP:1.1,PRESS_MS:150,RING_MS:180,RING_SIZE:.8,MAGNET_MS:170,MAGNET_PX:3,HIT_STOP_FRAMES:3,HIT_FLASH_MS:90,SHAKE_TRAUMA:.32,SHAKE_DECAY:1.7,SHAKE_MAX_DEG:.9,SCREEN_FLASH:.14,VIBRATE_MS:15,COMBO_WINDOW_MS:2500,LADDER_HZ:[523.25,587.33,659.25,783.99,880],CHORD_HZ:[523.25,659.25,783.99,1046.5],BASS_HZ:130.81,COMBO_MAX:5,COMBO_TRAUMA_GAIN:.18,COMBO_FLASH_GAIN:.4,COMBO_BURST_GAIN:.3,COMBO_VIB_GAIN_MS:6,COMBO_VIB_MEDIUM:2,COMBO_VIB_HEAVY:4,COMBO_HIT_STOP_EXTRA:1,NEAR_DONE_GROUPS:2,BURST_PER_CHIP:7,BURST_PX:64,BURST_MS:540,TOSS_SPEED:1.3,TOSS_MIN_PX:46,TOSS_COOLDOWN_MS:900,DENY_KICK:1.4,TOSS_VY:3,TOSS_VXZ:.7,TOSS_SPIN:6,SHAKE_G:18,FOUND_DELAY_MS:1100,FOUND_FLASH_MS:900,BURIED_FLASH_MS:2e3,MAX_FOUND_PER_TURN:1,IMPACT_MIN_VY:.9,IMPACT_GAP_MS:45,IMPACT_MAX:6},xl={outCubic:i=>1-(1-i)**3,outBack:(i,e=Te.LAND_BACK)=>1+(e+1)*(i-1)**3+e*(i-1)**2};function Vo(i,e){return 1+e*(Math.min(Math.max(1,Math.floor(Number(i)||1)),Te.COMBO_MAX)-1)}function n0(i,e,t,n){let s=(i.x+e.x)/2,r=(i.y+e.y)/2-n,o=1-t;return{x:o*o*i.x+2*o*t*s+t*t*e.x,y:o*o*i.y+2*o*t*r+t*t*e.y}}function i0(){let i=null,e=null,t=null,n=!0,s=0;function r(){if(i||!(window.AudioContext||window.webkitAudioContext))return i;try{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=.55,e.connect(i.destination),t=i.createBuffer(1,i.sampleRate,i.sampleRate);let d=t.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1}catch{i=null}return i}let o=!1,a=[];function l(){let d=r();if(d&&d.state==="suspended"&&d.resume().catch(()=>{}),d&&!o){o=!0;for(let v of a)try{v(d)}catch{}}}function c(d){let v=d.f0??440,m=d.f1??v,g=d.dur??.12,y=d.vol??.2,_=i.currentTime+(d.delay??0),x=i.createOscillator(),S=i.createGain();x.type=d.type||"sine",x.frequency.setValueAtTime(v,_),m!==v&&x.frequency.exponentialRampToValueAtTime(Math.max(20,m),_+g),S.gain.setValueAtTime(1e-4,_),S.gain.exponentialRampToValueAtTime(y,_+(d.attack??.004)),S.gain.exponentialRampToValueAtTime(1e-4,_+g),x.connect(S).connect(e),x.start(_),x.stop(_+g+.03)}function h(d){let v=d.dur??.1,m=d.vol??.2,g=d.lp??2e3,y=i.currentTime+(d.delay??0),_=i.createBufferSource();_.buffer=t,_.loop=!0,_.playbackRate.value=.8+Math.random()*.4;let x=i.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(g,y),d.lp1&&d.lp1!==g&&x.frequency.exponentialRampToValueAtTime(Math.max(30,d.lp1),y+v);let S=i.createGain();S.gain.setValueAtTime(1e-4,y),S.gain.exponentialRampToValueAtTime(m,y+(d.attack??.003)),S.gain.exponentialRampToValueAtTime(1e-4,y+v);let M=_.connect(x);if(d.hp){let T=i.createBiquadFilter();T.type="highpass",T.frequency.value=d.hp,M=M.connect(T)}M.connect(S).connect(e),_.start(y,Math.random()*.5),_.stop(y+v+.03)}let u={tap:()=>c({f0:880,f1:1320,dur:.07,type:"triangle",vol:.2}),fly:()=>h({dur:.16,vol:.08,lp:700,lp1:2600,hp:400}),snap:()=>{c({f0:1760,dur:.05,vol:.14}),h({dur:.02,vol:.07,lp:5e3,hp:2e3})},deny:()=>c({f0:150,f1:110,dur:.13,type:"sawtooth",vol:.1}),toss:()=>h({dur:.26,vol:.13,lp:500,lp1:3200,hp:200}),found:()=>[1318.5,1568,1975.5].forEach((d,v)=>c({f0:d,dur:.09,type:"triangle",vol:.12,delay:v*.06})),soft:()=>{h({dur:.09,vol:.22,lp:420,lp1:160}),c({f0:120,f1:55,dur:.09,vol:.18})},hard:()=>{c({f0:1500,f1:900,dur:.03,type:"square",vol:.09}),h({dur:.03,vol:.16,lp:6e3,hp:1500})},hollow:()=>{c({f0:520,f1:260,dur:.12,type:"triangle",vol:.2}),h({dur:.02,vol:.08,lp:4e3,hp:1e3})},win:()=>Te.CHORD_HZ.forEach((d,v)=>c({f0:d,dur:.5,type:"triangle",vol:.13,delay:v*.09})),lose:()=>{c({f0:330,f1:220,dur:.25,type:"triangle",vol:.15}),c({f0:247,f1:165,dur:.35,type:"triangle",vol:.15,delay:.18})}};function f(d){let v=Math.max(1,Math.floor(Number(d)||1)),m=Te.LADDER_HZ;if(v>m.length)return Te.CHORD_HZ.forEach(y=>c({f0:y,dur:.55,type:"triangle",vol:.11})),c({f0:Te.BASS_HZ,dur:.7,vol:.2}),h({dur:.3,vol:.04,lp:6e3,hp:2500}),0;let g=m[v-1];return c({f0:g,f1:g*1.02,dur:.16,type:"triangle",vol:.18}),c({f0:g*2,dur:.1,vol:.06}),v}function p(d,v){if(!(!n||!i||i.state==="closed"))try{i.state==="suspended"&&i.resume().catch(()=>{});let m=performance.now();if(m-s<25&&d!=="triple")return;if(s=m,d==="triple")return f(v);if(d==="impact")return u[v==="hollow"?"hollow":v==="hard"?"hard":"soft"]();u[d]&&u[d]()}catch{}}return{unlock:l,play:p,setEnabled:d=>n=!!d,enabled:()=>n,contextState:()=>i?i.state:"none",context:()=>i,onUnlock:d=>a.push(d)}}var Ue={PHYS:{gravity:-22,step:1/60,maxFrameDt:.1,maxSteps:3,solverIterations:10,friction:.45,restitution:.02},ITEM:{linearDamping:.15,angularDamping:.45,sleepSpeedLimit:.35,sleepTimeLimit:.4},RENDER:{maxPixelRatio:1.5,shadowMapSize:1024,antialias:!0},LIMITS:{maxItems:36},CASE:{w:2.6,d:1.9,h:.9,wall:.12},SLOT_COUNT:7,GROUP_SAME_TYPE:!0,BURIED_EDGE_MIN:2,TAP_MS:300,DRAG_PX:12,DRAG_LIFT:.45,DRAG_MAX_Y:1.9,DRAG_FORCE:80,FLY_MS:Te.FLY_MS,LID_MS:650,PRESETTLE_STEPS:240,PRESETTLE_WAKE_STEPS:60,FLOAT_GAP:.05},ct=[{id:"shirt",name:"\u886C\u886B",color:16573082,shape:"box",size:[.58,.26,.48],mat:"soft"},{id:"jeans",name:"\u725B\u4ED4\u88E4",color:10868991,shape:"box",size:[.54,.3,.54],mat:"soft"},{id:"book",name:"\u4E66",color:16758741,shape:"box",size:[.46,.34,.38],mat:"hard"},{id:"charger",name:"\u5145\u7535\u5668",color:16774892,shape:"box",size:[.42,.26,.24],mat:"hard"},{id:"bottle",name:"\u6C34\u676F",color:11069135,shape:"cyl",size:[.17,.5],mat:"hollow",alpha:.86},{id:"ball",name:"\u7403",color:16566676,shape:"sphere",size:[.25],mat:"hollow"},{id:"camera",name:"\u76F8\u673A",color:16299208,shape:"box",size:[.38,.24,.38],mat:"hard"},{id:"socks",name:"\u889C\u5B50",color:13680639,shape:"box",size:[.3,.18,.3],mat:"soft"},{id:"hat",name:"\u5E3D\u5B50",color:16379064,shape:"box",size:[.5,.2,.5],mat:"soft"},{id:"laptop",name:"\u7B14\u8BB0\u672C",color:16163773,shape:"box",size:[.5,.08,.36],mat:"hard"},{id:"kit",name:"\u6D17\u6F31\u5305",color:11920335,shape:"box",size:[.3,.2,.2],mat:"soft"},{id:"toy",name:"\u73A9\u5076",color:11131122,shape:"box",size:[.36,.3,.22],mat:"soft"}],$s=[{name:"\u5468\u8FB9\u77ED\u9014",card:"\u5B66\u4F1A\u7FFB\u627E"},{name:"\u56FD\u5185\u957F\u7EBF",card:"\u9501\u6263\u4EF6\uFF1A\u62D6\u4E0D\u52A8\u3001\u538B\u7740\u70B9\u4E0D\u6389\uFF1B\u6682\u5B58\u67B6\u7F29\u5230 1 \u683C"},{name:"\u51FA\u5883\u521D\u4F53\u9A8C",card:"\u5806\u66F4\u6324\u4E86\uFF1A12 \u5217\u585E\u6EE1\u7BB1\u5E95\uFF0C\u5148\u6E05\u4E24\u7FFC\u518D\u7FFB\u5806\u5FC3"},{name:"\u73AF\u7403\u65C5\u884C",card:"\u59FF\u6001\u62C9\u6EE1\uFF1A\u6B6A\u659C\u4E71\u5806\uFF0C\u770B\u6E05\u518D\u7FFB"}],_s=5,Sl={jitter:.04,yaw:.4,tilt:.08},_i={jitter:.05,yaw:.5,tilt:.1},Ml={jitter:.06,yaw:.6,tilt:.12},Ux={jitter:.08,yaw:.7,tilt:.14};var zu={smalltray:"\u7A84\u69FD",shakeup:"\u98A0\u7C38",fog:"\u96FE\u9501",racklock:"\u5C01\u67B6"},Vt=(i,e,t,n,s,r,o,a,l,c,h=[],u={})=>({name:i,types:e,perType:3,seed:t,...n,cell:s,dig:r,mound:o,fixed:a,rack:l,hint:c,mut:h,...u}),En=[Vt("\u65E5\u5E38\u51FA\u5DEE",3,101,{jitter:0,yaw:0,tilt:0},.6,!1,0,0,3,"\u70B9\u4E00\u4E0B\u7269\u54C1\u653E\u8FDB\u69FD\u4F4D\uFF0C\u51D1 3 \u4E2A\u540C\u6B3E\u5C31\u80FD\u6D88\u9664"),Vt("\u5468\u672B\u9732\u8425",5,1,Sl,.5,!1,0,0,3,"\u770B\u51C6\u518D\u70B9\uFF1A5 \u6B3E\u6DF7\u653E\uFF0C7 \u4E2A\u69FD\u4F4D\u7ECF\u4E0D\u8D77\u4E71\u585E"),Vt("\u8FC7\u5E74\u56DE\u5BB6",8,15,Sl,.6,!0,0,0,3,"\u62D6\u5F00\u538B\u7740\u7684\u884C\u674E\u653E\u5230\u6682\u5B58\u67B6\uFF0C\u518D\u6309\u987A\u5E8F\u6536\u8FDB\u6258\u76D8"),Vt("\u6D77\u8FB9\u5EA6\u5047",8,13,Sl,.6,!0,1,0,3,"\u6E05\u6389\u4E24\u7FFC\u518D\u653B\u5806\u5FC3\uFF1A\u4E2D\u95F4\u90A3\u51E0\u4EF6\u57CB\u5F97\u6700\u6DF1"),Vt("\u5C71\u95F4\u5F92\u6B65",10,14,Sl,.6,!0,1,0,3,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u6709 3 \u683C\uFF0C\u6EE1\u4E86\u5148\u6536\u518D\u7FFB"),Vt("\u53E4\u9547\u5C0F\u4F4F",12,13,_i,.66,!0,0,2,1,"\u8BA4\u51C6\u675F\u5E26\uFF1A\u7ED1\u4F4F\u7684\u884C\u674E\u62D6\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u518D\u70B9\u8D70"),Vt("\u9AD8\u539F\u671D\u5723",12,7,_i,.66,!0,1,2,1,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u5269 1 \u683C\uFF0C\u62BD\u4E4B\u524D\u5148\u60F3\u597D\u653E\u54EA"),Vt("\u6C99\u6F20\u63A2\u9669",12,9,_i,.62,!0,2,3,1,"\u7ED5\u5F00\u675F\u5E26\u4EF6\uFF1A\u56FA\u5B9A\u4EF6\u8D8A\u591A\uFF0C\u8D8A\u8981\u5148\u70B9\u8D70\u5B83\u4EEC"),Vt("\u8349\u539F\u81EA\u9A7E",12,24,_i,.62,!0,0,3,1,"\u770B\u6E05\u671D\u5411\uFF1A\u5806\u66F4\u4E71\u4E86\uFF0C\u88AB\u538B\u4F4F\u7684\u5148\u62D6\u5F00\u538B\u4EF6"),Vt("\u6C5F\u5357\u6C34\u4E61",12,16,_i,.6,!0,0,4,1,"\u6311\u597D\u7FFB\u7684\u7FFB\uFF1A\u57CB\u5F97\u6D45\u7684\u5148\u6316\u51FA\u6765\uFF0C\u7701\u69FD\u4F4D",["fog"],{giant:"toy",bossHint:"\u76EF\u7D27\u5927\u4EF6\uFF1A\u96FE\u91CC\u90A3\u4EF6\u592A\u6C89\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83"}),Vt("\u6E2F\u6FB3\u8D2D\u7269",12,4,_i,.6,!0,1,4,1,"\u7FFB\u5806\u5148\u6E05\u4E24\u7FFC\uFF1A\u4E2D\u95F4\u90A3\u51E0\u5217\u57CB\u5F97\u6700\u6DF1\uFF0C\u5148\u70B9\u8D70\u80FD\u70B9\u7684"),Vt("\u6D77\u5C9B\u6D6E\u6F5C",12,11,_i,.58,!0,1,5,1,"\u7559\u795E\u69FD\u4F4D\uFF1A\u7FFB\u627E\u66F4\u8D39\u6B65\uFF0C\u5F00\u65B0\u6B3E\u524D\u5148\u60F3\u597D\u9000\u8DEF"),Vt("\u96EA\u56FD\u6E29\u6CC9",12,17,_i,.56,!0,1,5,1,"\u6E05\u51FA\u7A7A\u4F4D\u518D\u7FFB\uFF1A\u56FA\u5B9A\u4EF6\u6321\u8DEF\u65F6\uFF0C\u5148\u6E05\u5B83\u4E0A\u9762"),Vt("\u80CC\u5305\u7A77\u6E38",12,21,_i,.58,!0,2,5,1,"\u70B9\u8D70\u675F\u5E26\u4EF6\uFF1A\u538B\u7740\u522B\u4EBA\u7684\u5B83\u62D6\u4E0D\u52A8\uFF0C\u53EA\u80FD\u70B9\u8D70"),Vt("\u6FB3\u6D32\u81EA\u9A7E",12,8,_i,.62,!0,2,6,1,"\u8BB0\u4F4F\u6BCF\u4EF6\u675F\u5E26\u7684\u4F4D\u7F6E\uFF0C\u7FFB\u627E\u65F6\u7ED5\u7740\u8D70"),Vt("\u6B27\u6D32\u591A\u56FD",12,4,Ml,.6,!0,0,6,1,"\u9002\u5E94\u4E71\u5806\uFF1A\u59FF\u6001\u62C9\u6EE1\uFF0C\u659C\u9760\u7684\u5148\u62D6\u5F00\u518D\u70B9"),Vt("\u7F8E\u897F\u81EA\u9A7E",12,2,Ml,.6,!0,1,6,1,"\u7FFB\u5F97\u52E4\u4E00\u70B9\uFF1A\u6B6A\u659C\u7684\u5806\u66F4\u96BE\u770B\u6E05\uFF0C\u591A\u7FFB\u5C11\u731C"),Vt("\u975E\u6D32\u8349\u539F",12,4,Ml,.58,!0,0,6,1,"\u7A33\u4F4F\u69FD\u4F4D\uFF1A\u6700\u540E\u4E00\u7A0B\u4E71\u5230\u9876\uFF0C\u522B\u540C\u65F6\u5F00\u4E09\u6B3E"),Vt("\u5357\u7F8E\u9057\u8FF9",12,12,Ml,.56,!0,1,6,1,"\u6570\u6E05\u5C42\u6B21\uFF1A\u5E73\u9876\u5806\u53EA\u6709\u4E09\u5C42\uFF0C\u7FFB\u5230\u5E95\u518D\u5F00\u65B0\u6B3E"),Vt("\u73AF\u7403\u65C5\u884C",12,24,Ux,.6,!0,0,6,1,"\u653E\u5F00\u624B\u7FFB\uFF1A\u73AF\u7403\u65C5\u884C\u7684\u6700\u540E\u4E00\u7BB1\uFF0C\u7FFB\u5B8C\u5C31\u901A\u5173",["shakeup"],{giant:"camera",bossHint:"\u7A33\u4F4F\u5927\u4EF6\uFF1A\u98A0\u7BB1\u65F6\u5B83\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83"})];var zx=i=>new Promise(e=>setTimeout(e,i));async function ku(i,e={}){let t=e.mode==="tap"?"tap":e.mode==="random"||e.mode==="novice"?"random":"dig",n=e.stepMs??160,s=Math.max(360,e.digMs??500),r=e.maxMs??9e4,o=e.maxDigsPerTarget??6,a=e.dragDist??.85,l=i.cfg.PHYS.step,c=Z=>Math.max(1,Math.round(Z/1e3/l)),h=c(n),u=c(80),f=c(180),p=c(s-260),d=c(r),v=0,m=0,g=0,y=0,_=0,x=0,S=!1,M=new Set,T=[],P=(e.seed??1)>>>0||1,L=()=>{P=P+1831565813|0;let Z=P;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296},C=async Z=>{await i.advance(Z,{fast:e.fast}),v+=Z},G=()=>{e.onTurn&&e.onTurn(i)},B=()=>i.rackCap()||0,D=(Z,pe,H)=>{if(!Z.length||!H.length)return Z[0]||null;let ue=i.slotCount(),fe=pe.slots.length<=ue-2,ae={},me={};for(let ye of H)ye.buried||(ae[ye.type]=(ae[ye.type]||0)+1);for(let ye of Z)me[ye.type]=(me[ye.type]||0)+1;let ce=null,xe=-1;for(let ye of Z){let ne=ye.type,Y=pe.slotCounts[ne]||0;if(Y>0||me[ne]>=2&&fe||Z.length>=B()&&fe&&ae[ne])return ye;let se=Y+(me[ne]||0)+(ae[ne]||0);se>xe&&(xe=se,ce=ye)}return Z.length>=B()&&fe?ce:null},z=async()=>{let Z=i.rack();if(!Z.length)return!1;let pe=i.state(),H=i.items().filter(ne=>ne.state==="inCase"),ue={},fe={};for(let ne of H)ne.buried||(ue[ne.type]=(ue[ne.type]||0)+1);for(let ne of Z)fe[ne.type]=(fe[ne.type]||0)+1;let ae=null,me=1/0;for(let ne of Z){let Y=(pe.slotCounts[ne.type]||0)+(fe[ne.type]||0)+(ue[ne.type]||0);Y<me&&(me=Y,ae=ne)}let ce=i.cfg.CASE,xe=null,ye=1/0;for(let ne=-1.5;ne<=1.5;ne++)for(let Y=-1.5;Y<=1.5;Y++){let se=ne*(ce.w/2-ae.half[0]-.04)/1.5,I=Y*(ce.d/2-ae.half[2]-.04)/1.5,te=0;for(let E of H)Math.abs(E.pos[0]-se)<E.half[0]+ae.half[0]&&Math.abs(E.pos[2]-I)<E.half[2]+ae.half[2]&&(te=Math.max(te,E.pos[1]+E.half[1]));te<ye&&(ye=te,xe={x:se,z:I})}return i.returnToCase(ae.id,xe.x,xe.z)?(x++,await C(p),G(),!0):!1},k=async(Z,pe=0)=>{for(let ue=0;ue<o;ue++){let fe=i.state();if(fe.phase!=="play"||fe.pendingEnd)return!1;let ae=i.item(Z);if(!ae||ae.state!=="inCase")return!1;if(!ae.buried)return!0;let me=i.blockersOf(Z);if(!me.length)return!0;let ce=null;for(let Y of me){let se=i.item(Y);if(se&&se.state==="inCase"&&!se.fixed&&!se.giant){ce=se;break}}if(!ce){if(pe>=1)return!1;let Y=i.item(me[0]);if(!Y||Y.state!=="inCase"||Y.buried&&!await k(Y.id,pe+1))return!1;let se=i.state();if(se.slots.length>=i.slotCount()-1&&!(se.slotCounts[Y.type]>0))return!1;if(g++,!i.trySelectById(Y.id))return y++,!1;await C(h),G();continue}let xe=ce.pos[0]-ae.pos[0],ye=ce.pos[2]-ae.pos[2],ne=Math.hypot(xe,ye);if(ne<.12){let Y=i.cfg.CASE.w/2-Math.abs(ae.pos[0]),se=i.cfg.CASE.d/2-Math.abs(ae.pos[2]);Y<se?xe=Math.sign(ae.pos[0])||1:ye=Math.sign(ae.pos[2])||1}else xe/=ne,ye/=ne;if(i.rack().length>=B()||!i.dragItem(ce.id))return!1;m++,await C(u),i.dragTarget(ce.pos[0]+xe*a,ce.pos[2]+ye*a),await C(f),i.drop(),await C(p),G()}let H=i.item(Z);return!!(H&&H.state==="inCase"&&!H.buried)},O=i.lockstep(!0),U=0;try{for(;v<d;){let Z=i.state();if(Z.phase!=="play"||Z.pendingEnd)break;Z.stats.triples!==U&&(U=Z.stats.triples,M.clear());let pe=i.items().filter(ne=>ne.state==="inCase"),H=t==="dig"?i.rack():[];if(!pe.length&&!H.length)break;if(H.length){let ne=D(H,Z,pe);if(ne){g++,_++,i.trySelectById(ne.id)||y++,await C(h),G();continue}}if(!pe.length){S=!0;break}if(t==="random"){let ne=i.accessibleItems();if(!ne.length){S=!0;break}g++,i.trySelectById(ne[Math.floor(L()*ne.length)])||y++,await C(h),G();continue}let ue=[...new Set(pe.map(ne=>ne.type))].sort((ne,Y)=>ne-Y).map(ne=>{let Y=pe.filter(I=>I.type===ne),se=Y.filter(I=>!I.buried);return{t:ne,inSlot:Z.slotCounts[ne]||0,acc:se,buried:Y.filter(I=>I.buried)}}).filter(ne=>ne.acc.length||ne.buried.some(Y=>!M.has(Y.id)));if(!ue.length){S=!0;break}let fe=ue.some(ne=>ne.inSlot>0),ae=Z.slots.length>=i.slotCount()-1&&fe?ue.filter(ne=>ne.inSlot>0):ue,me=ne=>ne.inSlot*1e3+Math.min(ne.acc.length,3-ne.inSlot)*100+(ne.acc.length+ne.buried.length),ce=null;for(let ne of ae)(!ce||me(ne)>me(ce))&&(ce=ne);if(ce.acc.length){e.trace&&T.push({slot:Z.slots.length,type:ce.t,inSlot:ce.inSlot,acc:ce.acc.length,buried:ce.buried.length}),g++,i.trySelectById(ce.acc.map(ne=>ne.id).sort((ne,Y)=>ne-Y)[0])||y++,await C(h),G();continue}if(t==="tap"){let ne=ae.filter(se=>se.acc.length);if(!ne.length){S=!0;break}let Y=null;for(let se of ne)(!Y||me(se)>me(Y))&&(Y=se);g++,i.trySelectById(Y.acc.map(se=>se.id).sort((se,I)=>se-I)[0])||y++,await C(h),G();continue}if(H.length>=B()){if(!await z()){S=!0;break}continue}let xe=ce.buried.filter(ne=>!M.has(ne.id));if(!xe.length){S=!0;break}let ye=xe.reduce((ne,Y)=>Y.pos[1]>ne.pos[1]?Y:ne);g++,i.trySelectById(ye.id)||y++,await C(h),G(),await k(ye.id)?M.clear():M.add(ye.id)}}finally{i.drop(),i.lockstep(O)}for(let Z=0;Z<50;Z++){let pe=i.state();if(pe.phase==="win"||pe.phase==="lose")break;await zx(100)}let q=i.state(),K=Z=>Z.phase==="win"||Z.phase==="lose"?Z.phase:Z.endResult||"stuck";return{level:q.level,seed:q.seed,mode:t,result:K(q),timeSec:+(v*l).toFixed(1),simSteps:v,picks:g,digs:m,rejected:y,rackPicks:_,returns:x,triples:q.stats.triples,buriedRejects:q.stats.buried,slotsLeft:q.slots.length,remaining:q.remaining,stuck:S,...e.trace?{trace:T}:{}}}function Er(i){let e=i>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function oi(i,e){for(let t=i.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}return i}var Wn=i=>Array.from({length:i},(e,t)=>t),nn=(i,e,t)=>Math.max(e,Math.min(t,i));var Ss=class i{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new w);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new w);let n=this.elements,s=e.x,r=e.y,o=e.z;return t.x=n[0]*s+n[1]*r+n[2]*o,t.y=n[3]*s+n[4]*r+n[5]*o,t.z=n[6]*s+n[7]*r+n[8]*o,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new i);let n=this.elements,s=e.elements,r=t.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],u=n[5],f=n[6],p=n[7],d=n[8],v=s[0],m=s[1],g=s[2],y=s[3],_=s[4],x=s[5],S=s[6],M=s[7],T=s[8];return r[0]=o*v+a*y+l*S,r[1]=o*m+a*_+l*M,r[2]=o*g+a*x+l*T,r[3]=c*v+h*y+u*S,r[4]=c*m+h*_+u*M,r[5]=c*g+h*x+u*T,r[6]=f*v+p*y+d*S,r[7]=f*m+p*_+d*M,r[8]=f*g+p*x+d*T,t}scale(e,t){t===void 0&&(t=new i);let n=this.elements,s=t.elements;for(let r=0;r!==3;r++)s[3*r+0]=e.x*n[3*r+0],s[3*r+1]=e.y*n[3*r+1],s[3*r+2]=e.z*n[3*r+2];return t}solve(e,t){t===void 0&&(t=new w);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=e.x,r[7]=e.y,r[11]=e.z;let l=3,c=l,h,u=4,f;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){h=u;do f=u-h,r[f+s*o]+=r[f+s*a];while(--h);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){let p=r[o+s*a]/r[o+s*o];h=u;do f=u-h,r[f+s*a]=f<=o?0:r[f+s*a]-r[f+s*o]*p;while(--h)}}while(--l);if(t.z=r[2*s+3]/r[2*s+2],t.y=(r[1*s+3]-r[1*s+2]*t.z)/r[1*s+1],t.x=(r[0*s+3]-r[0*s+2]*t.z-r[0*s+1]*t.y)/r[0*s+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new i);let t=3,n=6,s=kx,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,l=a,c,h=n,u;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=h;do u=h-c,s[u+n*r]+=s[u+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){let f=s[r+n*o]/s[r+n*r];c=h;do u=h-c,s[u+n*o]=u<=r?0:s[u+n*o]-s[u+n*r]*f;while(--c)}}while(--a);r=2;do{o=r-1;do{let f=s[r+n*o]/s[r+n*r];c=n;do u=n-c,s[u+n*o]=s[u+n*o]-s[u+n*r]*f;while(--c)}while(o--)}while(--r);r=2;do{let f=1/s[r+n*r];c=n;do u=n-c,s[u+n*r]=s[u+n*r]*f;while(--c)}while(r--);r=2;do{o=2;do{if(u=s[t+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(r,o,u)}while(o--)}while(r--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,s=e.z,r=e.w,o=t+t,a=n+n,l=s+s,c=t*o,h=t*a,u=t*l,f=n*a,p=n*l,d=s*l,v=r*o,m=r*a,g=r*l,y=this.elements;return y[0]=1-(f+d),y[1]=h-g,y[2]=u+m,y[3]=h+g,y[4]=1-(c+d),y[5]=p-v,y[6]=u-m,y[7]=p+v,y[8]=1-(c+f),this}transpose(e){e===void 0&&(e=new i);let t=this.elements,n=e.elements,s;return n[0]=t[0],n[4]=t[4],n[8]=t[8],s=t[1],n[1]=t[3],n[3]=s,s=t[2],n[2]=t[6],n[6]=s,s=t[5],n[5]=t[7],n[7]=s,e}},kx=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w=class i{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new i);let n=e.x,s=e.y,r=e.z,o=this.x,a=this.y,l=this.z;return t.x=a*r-l*s,t.y=l*n-o*r,t.z=o*s-a*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new i(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new i(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new Ss([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,s=Math.sqrt(e*e+t*t+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=Math.sqrt(t*t+n*n+s*s);return r>0?(r=1/r,e.x=t*r,e.y=n*r,e.z=s*r):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z;return Math.sqrt((r-t)*(r-t)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z;return(r-t)*(r-t)+(o-n)*(o-n)+(a-s)*(a-s)}scale(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z;return t.x=e*n,t.y=e*s,t.z=e*r,t}vmul(e,t){return t===void 0&&(t=new i),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new i),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let s=Vx,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=Gx;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,e)):(o.set(0,1,0),s.cross(o,e)),s.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let s=this.x,r=this.y,o=this.z;n.x=s+(e.x-s)*t,n.y=r+(e.y-r)*t,n.z=o+(e.z-o)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(s0),s0.almostEquals(e,t)}clone(){return new i(this.x,this.y,this.z)}};w.ZERO=new w(0,0,0);w.UNIT_X=new w(1,0,0);w.UNIT_Y=new w(0,1,0);w.UNIT_Z=new w(0,0,1);var Vx=new w,Gx=new w,s0=new w,xn=class i{constructor(e){e===void 0&&(e={}),this.lowerBound=new w,this.upperBound=new w,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(e[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<e.length;l++){let c=e[l];a&&(a.vmult(c,r0),c=r0),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return t&&(t.vadd(r,r),t.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new i().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound,o=s.x<=n.x&&n.x<=r.x||t.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||t.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||t.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound;return t.x<=s.x&&n.x>=r.x&&t.y<=s.y&&n.y>=r.y&&t.z<=s.z&&n.z>=r.z}getCorners(e,t,n,s,r,o,a,l){let c=this.lowerBound,h=this.upperBound;e.copy(c),t.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),s.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(e,t){let n=o0,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToLocal(p,p)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=o0,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToWorld(p,p)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,s=1/t.x,r=1/t.y,o=1/t.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,f=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,f)),d=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,f));return!(d<0||p>d)}},r0=new w,o0=[new w,new w,new w,new w,new w,new w,new w,new w],Cl=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:s}=t;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(e,t,n){let{index:s}=e,{index:r}=t;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},Rl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let s=n[e].indexOf(t);return s!==-1&&n[e].splice(s,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,e)}return this}},_n=class i{constructor(e,t,n,s){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=e,this.y=t,this.z=n,this.w=s}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new w),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=Hx,s=Wx;e.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=e.x,l=e.y,c=e.z,h=e.w;return t.x=n*h+o*a+s*c-r*l,t.y=s*h+o*l+r*a-n*c,t.z=r*h+o*c+n*l-s*a,t.w=o*h-n*a-s*l-r*c,t}inverse(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(e);let o=1/(t*t+n*n+s*s+r*r);return e.x*=o,e.y*=o,e.z*=o,e.w*=o,e}conjugate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new w);let n=e.x,s=e.y,r=e.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*s,u=c*s+l*n-o*r,f=c*r+o*s-a*n,p=-o*n-a*s-l*r;return t.x=h*c+p*-o+u*-l-f*-a,t.y=u*c+p*-a+f*-o-h*-l,t.z=f*c+p*-l+h*-a-u*-o,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,s,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(t){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){let u=o*o,f=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*f-2*p),s=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*u-2*p)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=s,e.x=r}setFromEuler(e,t,n,s){s===void 0&&(s="XYZ");let r=Math.cos(e/2),o=Math.cos(t/2),a=Math.cos(n/2),l=Math.sin(e/2),c=Math.sin(t/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):s==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,l=e.x,c=e.y,h=e.z,u=e.w,f,p,d,v,m;return p=s*l+r*c+o*h+a*u,p<0&&(p=-p,l=-l,c=-c,h=-h,u=-u),1-p>1e-6?(f=Math.acos(p),d=Math.sin(f),v=Math.sin((1-t)*f)/d,m=Math.sin(t*f)/d):(v=1-t,m=t),n.x=v*s+m*l,n.y=v*r+m*c,n.z=v*o+m*h,n.w=v*a+m*u,n}integrate(e,t,n,s){s===void 0&&(s=new i);let r=e.x*n.x,o=e.y*n.y,a=e.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,f=t*.5;return s.x+=f*(r*u+o*h-a*c),s.y+=f*(o*u+a*l-r*h),s.z+=f*(a*u+r*c-o*l),s.w+=f*(-r*l-o*c-a*h),s}},Hx=new w,Wx=new w,qx={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ae=class i{constructor(e){e===void 0&&(e={}),this.id=i.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ae.idCounter=0;Ae.types=qx;var dt=class i{constructor(e){e===void 0&&(e={}),this.position=new w,this.quaternion=new _n,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return i.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return i.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),n.vsub(e,s),t.conjugate(a0),a0.vmult(s,s),s}static pointToWorldFrame(e,t,n,s){return s===void 0&&(s=new w),t.vmult(n,s),s.vadd(e,s),s}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new w),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),t.w*=-1,t.vmult(n,s),t.w*=-1,s}},a0=new _n,Pl=class i extends Ae{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=e;super({type:Ae.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let s=new w;for(let r=0;r!==e.length;r++){let o=e[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;t[o[l]].vsub(t[o[c]],s),s.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(s)||n[u].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let s=0;s<this.faces[e].length;s++)if(!this.vertices[this.faces[e][s]])throw new Error(`Vertex ${this.faces[e][s]} not found!`);let t=this.faceNormals[e]||new w;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[e].length;s++)console.warn(`.vertices[${this.faces[e][s]}] = Vec3(${this.vertices[this.faces[e][s]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,t)}static computeNormal(e,t,n,s){let r=new w,o=new w;t.vsub(e,o),n.vsub(t,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(e,t,n,s,r,o,a,l,c){let h=new w,u=-1,f=-Number.MAX_VALUE;for(let d=0;d<n.faces.length;d++){h.copy(n.faceNormals[d]),r.vmult(h,h);let v=h.dot(o);v>f&&(f=v,u=d)}let p=[];for(let d=0;d<n.faces[u].length;d++){let v=n.vertices[n.faces[u][d]],m=new w;m.copy(v),r.vmult(m,m),s.vadd(m,m),p.push(m)}u>=0&&this.clipFaceAgainstHull(o,e,t,p,a,l,c)}findSeparatingAxis(e,t,n,s,r,o,a,l){let c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let y=m.testSepAxis(c,e,t,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(c))}else{let g=a?a.length:m.faces.length;for(let y=0;y<g;y++){let _=a?a[y]:y;c.copy(m.faceNormals[_]),n.vmult(c,c);let x=m.testSepAxis(c,e,t,n,s,r);if(x===!1)return!1;x<v&&(v=x,o.copy(c))}}if(e.uniqueAxes)for(let g=0;g!==e.uniqueAxes.length;g++){r.vmult(e.uniqueAxes[g],h);let y=m.testSepAxis(h,e,t,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(h))}else{let g=l?l.length:e.faces.length;for(let y=0;y<g;y++){let _=l?l[y]:y;h.copy(e.faceNormals[_]),r.vmult(h,h);let x=m.testSepAxis(h,e,t,n,s,r);if(x===!1)return!1;x<v&&(v=x,o.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],f);for(let y=0;y!==e.uniqueEdges.length;y++)if(r.vmult(e.uniqueEdges[y],p),f.cross(p,d),!d.almostZero()){d.normalize();let _=m.testSepAxis(d,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,o.copy(d))}}return s.vsub(t,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(e,t,n,s,r,o){let a=this;i.project(a,e,n,s,Vu),i.project(t,e,r,o,Gu);let l=Vu[0],c=Vu[1],h=Gu[0],u=Gu[1];if(l<u||h<c)return!1;let f=l-u,p=h-c;return f<p?f:p}calculateLocalInertia(e,t){let n=new w,s=new w;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;t.x=1/12*e*(2*o*2*o+2*a*2*a),t.y=1/12*e*(2*r*2*r+2*a*2*a),t.z=1/12*e*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],s=this.vertices[t[0]];return-n.dot(s)}clipFaceAgainstHull(e,t,n,s,r,o,a){let l=new w,c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=new w,m=this,g=[],y=s,_=g,x=-1,S=Number.MAX_VALUE;for(let C=0;C<m.faces.length;C++){l.copy(m.faceNormals[C]),n.vmult(l,l);let G=l.dot(e);G<S&&(S=G,x=C)}if(x<0)return;let M=m.faces[x];M.connectedFaces=[];for(let C=0;C<m.faces.length;C++)for(let G=0;G<m.faces[C].length;G++)M.indexOf(m.faces[C][G])!==-1&&C!==x&&M.connectedFaces.indexOf(C)===-1&&M.connectedFaces.push(C);let T=M.length;for(let C=0;C<T;C++){let G=m.vertices[M[C]],B=m.vertices[M[(C+1)%T]];G.vsub(B,c),h.copy(c),n.vmult(h,h),t.vadd(h,h),u.copy(this.faceNormals[x]),n.vmult(u,u),t.vadd(u,u),h.cross(u,f),f.negate(f),p.copy(G),n.vmult(p,p),t.vadd(p,p);let D=M.connectedFaces[C];d.copy(this.faceNormals[D]);let z=this.getPlaneConstantOfFace(D);v.copy(d),n.vmult(v,v);let k=z-v.dot(t);for(this.clipFaceAgainstPlane(y,_,v,k);y.length;)y.shift();for(;_.length;)y.push(_.shift())}d.copy(this.faceNormals[x]);let P=this.getPlaneConstantOfFace(x);v.copy(d),n.vmult(v,v);let L=P-v.dot(t);for(let C=0;C<y.length;C++){let G=v.dot(y[C])+L;if(G<=r&&(console.log(`clamped: depth=${G} to minDist=${r}`),G=r),G<=o){let B=y[C];if(G<=1e-6){let D={point:B,normal:v,depth:G};a.push(D)}}}}clipFaceAgainstPlane(e,t,n,s){let r,o,a=e.length;if(a<2)return t;let l=e[e.length-1],c=e[0];r=n.dot(l)+s;for(let h=0;h<a;h++){if(c=e[h],o=n.dot(c)+s,r<0)if(o<0){let u=new w;u.copy(c),t.push(u)}else{let u=new w;l.lerp(c,r/(r-o),u),t.push(u)}else if(o<0){let u=new w;l.lerp(c,r/(r-o),u),t.push(u),t.push(c)}l=c,r=o}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new w);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)t.vmult(n[r],s[r]),e.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<e.x?e.x=r.x:r.x>t.x&&(t.x=r.x),r.y<e.y?e.y=r.y:r.y>t.y&&(t.y=r.y),r.z<e.z?e.z=r.z:r.z>t.z&&(t.z=r.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new w);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==t;r++)e.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let s=t[n].lengthSquared();s>e&&(e=s)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,s){let r=this.vertices,o,a,l,c,h,u,f=new w;for(let p=0;p<r.length;p++){f.copy(r[p]),t.vmult(f,f),e.vadd(f,f);let d=f;(o===void 0||d.x<o)&&(o=d.x),(c===void 0||d.x>c)&&(c=d.x),(a===void 0||d.y<a)&&(a=d.y),(h===void 0||d.y>h)&&(h=d.y),(l===void 0||d.z<l)&&(l=d.z),(u===void 0||d.z>u)&&(u=d.z)}n.set(o,a,l),s.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new w);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,s=this.vertices;if(t){for(let r=0;r<n;r++){let o=s[r];t.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];t.vmult(o,o)}}if(e)for(let r=0;r<n;r++){let o=s[r];o.vadd(e,o)}}pointIsInside(e){let t=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new w;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=s[a],c=t[n[a][0]],h=new w;e.vsub(c,h);let u=l.dot(h),f=new w;o.vsub(c,f);let p=l.dot(f);if(u<0&&p>0||u>0&&p<0)return!1}return r?1:-1}static project(e,t,n,s,r){let o=e.vertices.length,a=jx,l=0,c=0,h=Yx,u=e.vertices;h.setZero(),dt.vectorToLocalFrame(n,s,t,a),dt.pointToLocalFrame(n,s,h,h);let f=h.dot(a);c=l=u[0].dot(a);for(let p=1;p<o;p++){let d=u[p].dot(a);d>l&&(l=d),d<c&&(c=d)}if(c-=f,l-=f,c>l){let p=c;c=l,l=p}r[0]=l,r[1]=c}},Vu=[],Gu=[],Xx=new w,jx=new w,Yx=new w,Rr=class i extends Ae{constructor(e){super({type:Ae.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,s=w,r=[new s(-e,-t,-n),new s(e,-t,-n),new s(e,t,-n),new s(-e,t,-n),new s(-e,-t,n),new s(e,-t,n),new s(e,t,n),new s(-e,t,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new Pl({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new w),i.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let s=e;n.x=1/12*t*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*t*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*t*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(e,t){let n=e,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),t!==void 0)for(let r=0;r!==n.length;r++)t.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)xs.set(r[o][0],r[o][1],r[o][2]),t.vmult(xs,xs),e.vadd(xs,xs),n(xs.x,xs.y,xs.z)}calculateWorldAABB(e,t,n,s){let r=this.halfExtents;xi[0].set(r.x,r.y,r.z),xi[1].set(-r.x,r.y,r.z),xi[2].set(-r.x,-r.y,r.z),xi[3].set(-r.x,-r.y,-r.z),xi[4].set(r.x,-r.y,-r.z),xi[5].set(r.x,r.y,-r.z),xi[6].set(-r.x,r.y,-r.z),xi[7].set(r.x,-r.y,r.z);let o=xi[0];t.vmult(o,o),e.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=xi[a];t.vmult(l,l),e.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>s.x&&(s.x=c),h>s.y&&(s.y=h),u>s.z&&(s.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},xs=new w,xi=[new w,new w,new w,new w,new w,new w,new w,new w],ed={DYNAMIC:1,STATIC:2,KINEMATIC:4},td={AWAKE:0,SLEEPY:1,SLEEPING:2},Xe=class i extends Rl{constructor(e){e===void 0&&(e={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new w,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new w,this.previousPosition=new w,this.interpolatedPosition=new w,this.initPosition=new w,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new w,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new w,this.force=new w;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?i.STATIC:i.DYNAMIC,typeof e.type==typeof i.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new w,this.quaternion=new _n,this.initQuaternion=new _n,this.previousQuaternion=new _n,this.interpolatedQuaternion=new _n,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new w,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new w,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new w,this.invInertia=new w,this.invInertiaWorld=new Ss,this.invMassSolve=0,this.invInertiaSolve=new w,this.invInertiaWorldSolve=new Ss,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new w(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new w(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new xn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new w,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,e===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;t===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(i.sleepyEvent)):t===i.SLEEPY&&n>s?this.wakeUp():t===i.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new w),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new w),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}addShape(e,t,n){let s=new w,r=new _n;return t&&s.copy(t),n&&r.copy(n),this.shapes.push(e),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,s=0;for(let r=0;r!==n;r++){let o=e[r];o.updateBoundingSphereRadius();let a=t[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,s=e.length,r=$x,o=Zx,a=this.quaternion,l=this.aabb,c=Jx;for(let h=0;h!==s;h++){let u=e[h];a.vmult(t[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=Kx,s=Qx;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(t,n),n.mmult(s,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=t1;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=n1,s=i1;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyForce(n,s)}applyTorque(e){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=t,s=s1;s.copy(e),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=r1;n.cross(e,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=o1,s=a1;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyImpulse(n,s)}updateMassProperties(){let e=l1;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Rr.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new w;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,f=this.linearFactor,p=h*e;s.x+=a.x*p*f.x,s.y+=a.y*p*f.y,s.z+=a.z*p*f.z;let d=u.elements,v=this.angularFactor,m=l.x*v.x,g=l.y*v.y,y=l.z*v.z;r.x+=e*(d[0]*m+d[1]*g+d[2]*y),r.y+=e*(d[3]*m+d[4]*g+d[5]*y),r.z+=e*(d[6]*m+d[7]*g+d[8]*y),o.x+=s.x*e,o.y+=s.y*e,o.z+=s.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};Xe.idCounter=0;Xe.COLLIDE_EVENT_NAME="collide";Xe.DYNAMIC=ed.DYNAMIC;Xe.STATIC=ed.STATIC;Xe.KINEMATIC=ed.KINEMATIC;Xe.AWAKE=td.AWAKE;Xe.SLEEPY=td.SLEEPY;Xe.SLEEPING=td.SLEEPING;Xe.wakeupEvent={type:"wakeup"};Xe.sleepyEvent={type:"sleepy"};Xe.sleepEvent={type:"sleep"};var $x=new w,Zx=new _n,Jx=new xn,Kx=new Ss,Qx=new Ss,e1=new Ss,t1=new w,n1=new w,i1=new w,s1=new w,r1=new w,o1=new w,a1=new w,l1=new w,Il=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&Xe.STATIC)!==0||e.sleepState===Xe.SLEEPING)&&((t.type&Xe.STATIC)!==0||t.sleepState===Xe.SLEEPING))}intersectionTest(e,t,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,s):this.doBoundingSphereBroadphase(e,t,n,s)}doBoundingSphereBroadphase(e,t,n,s){let r=c1;t.position.vsub(e.position,r);let o=(e.boundingRadius+t.boundingRadius)**2;r.lengthSquared()<o&&(n.push(e),s.push(t))}doBoundingBoxBroadphase(e,t,n,s){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),s.push(t))}makePairsUnique(e,t){let n=h1,s=u1,r=d1,o=e.length;for(let a=0;a!==o;a++)s[a]=e[a],r[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==o;a++){let l=s[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];e.push(s[c]),t.push(r[c]),delete n[l]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new w;e.position.vsub(t.position,n);let s=e.shapes[0],r=t.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},c1=new w;new w;new _n;new w;var h1={keys:[]},u1=[],d1=[];new w;var f2=new w;new w;var ju=class extends Il{constructor(){super()}collisionPairs(e,t,n){let s=e.bodies,r=s.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let s=0;s<e.bodies.length;s++){let r=e.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}},Ji=class{constructor(){this.rayFromWorld=new w,this.rayToWorld=new w,this.hitNormalWorld=new w,this.hitPointWorld=new w,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,s,r,o,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},_0,x0,S0,M0,b0,w0,E0,nd={CLOSEST:1,ANY:2,ALL:4};_0=Ae.types.SPHERE;x0=Ae.types.PLANE;S0=Ae.types.BOX;M0=Ae.types.CYLINDER;b0=Ae.types.CONVEXPOLYHEDRON;w0=Ae.types.HEIGHTFIELD;E0=Ae.types.TRIMESH;var an=class i{get[_0](){return this._intersectSphere}get[x0](){return this._intersectPlane}get[S0](){return this._intersectBox}get[M0](){return this._intersectConvex}get[b0](){return this._intersectConvex}get[w0](){return this._intersectHeightfield}get[E0](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new w),t===void 0&&(t=new w),this.from=e.clone(),this.to=t.clone(),this.direction=new w,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new Ji,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||i.ANY,this.result=t.result||new Ji,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(l0),Hu.length=0,e.broadphase.aabbQuery(e,l0,Hu),this.intersectBodies(Hu),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=p1,r=f1;for(let o=0,a=e.shapes.length;o<a;o++){let l=e.shapes[o];if(!(n&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[o],r),e.quaternion.vmult(e.shapeOffsets[o],s),s.vadd(e.position,s),this.intersectShape(l,r,s,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,s=e.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,s){let r=this.from;if(P1(r,this.direction,n)>e.boundingSphereRadius)return;let a=this[e.type];a&&a.call(this,e,t,n,s,e)}_intersectBox(e,t,n,s,r){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,s,r)}_intersectPlane(e,t,n,s,r){let o=this.from,a=this.to,l=this.direction,c=new w(0,0,1);t.vmult(c,c);let h=new w;o.vsub(n,h);let u=h.dot(c);a.vsub(n,h);let f=h.dot(c);if(u*f>0||o.distanceTo(a)<u)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let d=new w,v=new w,m=new w;o.vsub(n,d);let g=-c.dot(d)/p;l.scale(g,v),o.vadd(v,m),this.reportIntersection(c,m,r,s,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,s=this.to,r=this.from;t.x=Math.min(s.x,r.x),t.y=Math.min(s.y,r.y),t.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(e,t,n,s,r){e.data,e.elementSize;let o=m1;o.from.copy(this.from),o.to.copy(this.to),dt.pointToLocalFrame(n,t,o.from,o.from),dt.pointToLocalFrame(n,t,o.to,o.to),o.updateDirection();let a=g1,l,c,h,u;l=c=0,h=u=e.data.length-1;let f=new xn;o.getAABB(f),e.getIndexOfPosition(f.lowerBound.x,f.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),e.getIndexOfPosition(f.upperBound.x,f.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let p=l;p<h;p++)for(let d=c;d<u;d++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(p,d,f),!!f.overlapsRay(o)){if(e.getConvexTrianglePillar(p,d,!1),dt.pointToWorldFrame(n,t,e.pillarOffset,bl),this._intersectConvex(e.pillarConvex,t,bl,s,r,c0),this.result.shouldStop)return;e.getConvexTrianglePillar(p,d,!0),dt.pointToWorldFrame(n,t,e.pillarOffset,bl),this._intersectConvex(e.pillarConvex,t,bl,s,r,c0)}}}_intersectSphere(e,t,n,s,r){let o=this.from,a=this.to,l=e.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,f=h**2-4*c*u,p=v1,d=y1;if(!(f<0))if(f===0)o.lerp(a,f,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1);else{let v=(-h-Math.sqrt(f))/(2*c),m=(-h+Math.sqrt(f))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(o.lerp(a,m,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1))}}_intersectConvex(e,t,n,s,r,o){let a=_1,l=h0,c=o&&o.faceList||null,h=e.faces,u=e.vertices,f=e.faceNormals,p=this.direction,d=this.from,v=this.to,m=d.distanceTo(v),g=c?c.length:h.length,y=this.result;for(let _=0;!y.shouldStop&&_<g;_++){let x=c?c[_]:_,S=h[x],M=f[x],T=t,P=n;l.copy(u[S[0]]),T.vmult(l,l),l.vadd(P,l),l.vsub(d,l),T.vmult(M,a);let L=p.dot(a);if(Math.abs(L)<this.precision)continue;let C=a.dot(l)/L;if(!(C<0)){p.scale(C,Tn),Tn.vadd(d,Tn),ai.copy(u[S[0]]),T.vmult(ai,ai),P.vadd(ai,ai);for(let G=1;!y.shouldStop&&G<S.length-1;G++){Si.copy(u[S[G]]),Mi.copy(u[S[G+1]]),T.vmult(Si,Si),T.vmult(Mi,Mi),P.vadd(Si,Si),P.vadd(Mi,Mi);let B=Tn.distanceTo(d);!(i.pointInTriangle(Tn,ai,Si,Mi)||i.pointInTriangle(Tn,Si,ai,Mi))||B>m||this.reportIntersection(a,Tn,r,s,x)}}}}_intersectTrimesh(e,t,n,s,r,o){let a=M1,l=C1,c=R1,h=h0,u=b1,f=w1,p=E1,d=A1,v=T1,m=e.indices;e.vertices;let g=this.from,y=this.to,_=this.direction;c.position.copy(n),c.quaternion.copy(t),dt.vectorToLocalFrame(n,t,_,u),dt.pointToLocalFrame(n,t,g,f),dt.pointToLocalFrame(n,t,y,p),p.x*=e.scale.x,p.y*=e.scale.y,p.z*=e.scale.z,f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,p.vsub(f,u),u.normalize();let x=f.distanceSquared(p);e.tree.rayQuery(this,c,l);for(let S=0,M=l.length;!this.result.shouldStop&&S!==M;S++){let T=l[S];e.getNormal(T,a),e.getVertex(m[T*3],ai),ai.vsub(f,h);let P=u.dot(a),L=a.dot(h)/P;if(L<0)continue;u.scale(L,Tn),Tn.vadd(f,Tn),e.getVertex(m[T*3+1],Si),e.getVertex(m[T*3+2],Mi);let C=Tn.distanceSquared(f);!(i.pointInTriangle(Tn,Si,ai,Mi)||i.pointInTriangle(Tn,ai,Si,Mi))||C>x||(dt.vectorToWorldFrame(t,a,v),dt.pointToWorldFrame(n,t,Tn,d),this.reportIntersection(v,d,r,s,T))}l.length=0}reportIntersection(e,t,n,s,r){let o=this.from,a=this.to,l=o.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(o,a,e,t,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,n,s){s.vsub(t,Js),n.vsub(t,Go),e.vsub(t,Wu);let r=Js.dot(Js),o=Js.dot(Go),a=Js.dot(Wu),l=Go.dot(Go),c=Go.dot(Wu),h,u;return(h=l*a-o*c)>=0&&(u=r*c-o*a)>=0&&h+u<r*l-o*o}};an.CLOSEST=nd.CLOSEST;an.ANY=nd.ANY;an.ALL=nd.ALL;var l0=new xn,Hu=[],Go=new w,Wu=new w,p1=new w,f1=new _n,Tn=new w,ai=new w,Si=new w,Mi=new w;new w;new Ji;var c0={faceList:[0]},bl=new w,m1=new an,g1=[],v1=new w,y1=new w,_1=new w,x1=new w,S1=new w,h0=new w,M1=new w,b1=new w,w1=new w,E1=new w,T1=new w,A1=new w;new xn;var C1=[],R1=new dt,Js=new w,wl=new w;function P1(i,e,t){t.vsub(i,Js);let n=Js.dot(e);return e.scale(n,wl),wl.vadd(i,wl),t.distanceTo(wl)}var Ll=class i extends Il{static checkBounds(e,t,n){let s,r;n===0?(s=e.position.x,r=t.position.x):n===1?(s=e.position.y,r=t.position.y):n===2&&(s=e.position.z,r=t.position.z);let o=e.boundingRadius,a=t.boundingRadius,l=s+o;return r-a<l}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)e[r+1]=e[r];e[r+1]=s}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let s=t.indexOf(n.body);s!==-1&&t.splice(s,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let s=this.axisList,r=s.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=s[a];for(l=a+1;l<r;l++){let h=s[l];if(this.needBroadphaseCollision(c,h)){if(!i.checkBounds(c,h,o))break;this.intersectionTest(c,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let s=0;s!==n;s++){let r=e[s];r.aabbNeedsUpdate&&r.updateAABB()}t===0?i.insertionSortX(e):t===1?i.insertionSortY(e):t===2&&i.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,s=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let d=a[p],v=d.position.x;e+=v,t+=v*v;let m=d.position.y;n+=m,s+=m*m;let g=d.position.z;r+=g,o+=g*g}let h=t-e*e*c,u=s-n*n*c,f=o-r*r*c;h>u?h>f?this.axisIndex=0:this.axisIndex=2:u>f?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let s=this.axisIndex,r="x";s===1&&(r="y"),s===2&&(r="z");let o=this.axisList;t.lowerBound[r],t.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&n.push(l)}return n}},Nl=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},Dl=class i{constructor(e,t,n){n===void 0&&(n={}),n=Nl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};Dl.idCounter=0;var Fl=class{constructor(){this.spatial=new w,this.rotational=new w}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},Xo=class i{constructor(e,t,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Fl,this.jacobianElementB=new Fl,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let s=t,r=e,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(e,t,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*e-s*t-o*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return e.spatial.dot(r)+t.spatial.dot(o)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,h=s.invMassSolve;return r.scale(c,u0),a.scale(h,d0),n.invInertiaWorldSolve.vmult(o,p0),s.invInertiaWorldSolve.vmult(l,f0),e.multiplyVectors(u0,p0)+t.multiplyVectors(d0,f0)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+o;return a.vmult(e.rotational,El),c+=El.dot(e.rotational),l.vmult(t.rotational,El),c+=El.dot(t.rotational),c}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=I1;s.vlambda.addScaledVector(s.invMassSolve*e,t.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*e,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(t.rotational,o),s.wlambda.addScaledVector(e,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(e,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};Xo.idCounter=0;var u0=new w,d0=new w,p0=new w,f0=new w,El=new w,I1=new w,Cr=class extends Xo{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new w,this.rj=new w,this.ni=new w}computeB(e){let t=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=L1,c=N1,h=s.velocity,u=s.angularVelocity;s.force,s.torque;let f=r.velocity,p=r.angularVelocity;r.force,r.torque;let d=D1,v=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;o.cross(g,l),a.cross(g,c),g.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(g),m.rotational.copy(c),d.copy(r.position),d.vadd(a,d),d.vsub(s.position,d),d.vsub(o,d);let y=g.dot(d),_=this.restitution+1,x=_*f.dot(g)-_*h.dot(g)+p.dot(c)-u.dot(l),S=this.computeGiMf();return-y*t-x*n-e*S}getImpactVelocityAlongNormal(){let e=F1,t=B1,n=O1,s=U1,r=z1;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(s,t),e.vsub(t,r),this.ni.dot(r)}},L1=new w,N1=new w,D1=new w,F1=new w,B1=new w,O1=new w,U1=new w,z1=new w,Bl=class extends Dl{constructor(e,t,n,s,r){t===void 0&&(t=new w),s===void 0&&(s=new w),r===void 0&&(r=1e6),super(e,n),this.pivotA=t.clone(),this.pivotB=s.clone();let o=this.equationX=new Cr(e,n),a=this.equationY=new Cr(e,n),l=this.equationZ=new Cr(e,n);this.equations.push(o,a,l),o.minForce=a.minForce=l.minForce=-r,o.maxForce=a.maxForce=l.maxForce=r,o.ni.set(1,0,0),a.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let e=this.bodyA,t=this.bodyB,n=this.equationX,s=this.equationY,r=this.equationZ;e.quaternion.vmult(this.pivotA,n.ri),t.quaternion.vmult(this.pivotB,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}};var m2=new w,g2=new w;var v2=new w,y2=new w;new w;new w;var _2=new w,x2=new w;var S2=new w,M2=new w,Ol=class extends Xo{constructor(e,t,n){super(e,t,-n,n),this.ri=new w,this.rj=new w,this.t=new w}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=k1,o=V1,a=this.t;n.cross(a,r),s.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*t-e*u}},k1=new w,V1=new w,Ks=class i{constructor(e,t,n){n=Nl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};Ks.idCounter=0;var Qs=class i{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=i.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};Qs.idCounter=0;var b2=new w,w2=new w,E2=new w,T2=new w,A2=new w,C2=new w,R2=new w,P2=new w,I2=new w,L2=new w,N2=new w;var D2=new w,F2=new w;new w;new w;new w;var B2=new w,O2=new w,U2=new w;new an;new w;var z2=new w,k2=new w,V2=[new w(1,0,0),new w(0,1,0),new w(0,0,1)],G2=new w;var H2=new w,W2=new w,q2=new w;var X2=new w,j2=new w,Y2=new w,$2=new w;var Z2=new w,J2=new w,K2=new w;var jo=class extends Ae{constructor(e){if(super({type:Ae.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new w);let n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,s){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=e[l]-r,s[l]=e[l]+r}}};var Q2=new w,eP=new w;var tP=new w,nP=new w,iP=new w,sP=new w,rP=new w,oP=new w,aP=new w,Ul=class extends Pl{constructor(e,t,n,s){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),s===void 0&&(s=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=s,o=[],a=[],l=[],c=[],h=[],u=Math.cos,f=Math.sin;o.push(new w(-t*f(0),-n*.5,t*u(0))),c.push(0),o.push(new w(-e*f(0),n*.5,e*u(0))),h.push(1);for(let d=0;d<r;d++){let v=2*Math.PI/r*(d+1),m=2*Math.PI/r*(d+.5);d<r-1?(o.push(new w(-t*f(v),-n*.5,t*u(v))),c.push(2*d+2),o.push(new w(-e*f(v),n*.5,e*u(v))),h.push(2*d+3),l.push([2*d,2*d+1,2*d+3,2*d+2])):l.push([2*d,2*d+1,1,0]),(r%2===1||d<r/2)&&a.push(new w(-f(m),0,u(m)))}l.push(c),a.push(new w(0,1,0));let p=[];for(let d=0;d<h.length;d++)p.push(h[h.length-d-1]);l.push(p),super({vertices:o,faces:l,axes:a}),this.type=Ae.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=s}};var lP=new w;var cP=new w,hP=new w,uP=new w,dP=new w,pP=new w,fP=new w,mP=new w,gP=new w,vP=new w;var yP=new w,_P=new xn;var xP=new w,SP=new xn,MP=new w,bP=new w,wP=new w,EP=new w,TP=new w,AP=new w,CP=new w,RP=new xn,PP=new w,IP=new dt,LP=new xn,Yu=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},$u=class extends Yu{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=t.bodies,c=l.length,h=e,u,f,p,d,v,m;if(a!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();let g=H1,y=W1,_=G1;g.length=a,y.length=a,_.length=a;for(let x=0;x!==a;x++){let S=o[x];_[x]=0,y[x]=S.computeB(h),g[x]=1/S.computeC()}if(a!==0){for(let M=0;M!==c;M++){let T=l[M],P=T.vlambda,L=T.wlambda;P.set(0,0,0),L.set(0,0,0)}for(n=0;n!==s;n++){d=0;for(let M=0;M!==a;M++){let T=o[M];u=y[M],f=g[M],m=_[M],v=T.computeGWlambda(),p=f*(u-v-T.eps*m),m+p<T.minForce?p=T.minForce-m:m+p>T.maxForce&&(p=T.maxForce-m),_[M]+=p,d+=p>0?p:-p,T.addToWlambda(p)}if(d*d<r)break}for(let M=0;M!==c;M++){let T=l[M],P=T.velocity,L=T.angularVelocity;T.vlambda.vmul(T.linearFactor,T.vlambda),P.vadd(T.vlambda,P),T.wlambda.vmul(T.angularFactor,T.wlambda),L.vadd(T.wlambda,L)}let x=o.length,S=1/h;for(;x--;)o[x].multiplier=_[x]*S}return n}},G1=[],H1=[],W1=[];var NP=Xe.STATIC;var Zu=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},Ju=class extends Zu{constructor(){super(...arguments),this.type=w}constructObject(){return new w}},_t={sphereSphere:Ae.types.SPHERE,spherePlane:Ae.types.SPHERE|Ae.types.PLANE,boxBox:Ae.types.BOX|Ae.types.BOX,sphereBox:Ae.types.SPHERE|Ae.types.BOX,planeBox:Ae.types.PLANE|Ae.types.BOX,convexConvex:Ae.types.CONVEXPOLYHEDRON,sphereConvex:Ae.types.SPHERE|Ae.types.CONVEXPOLYHEDRON,planeConvex:Ae.types.PLANE|Ae.types.CONVEXPOLYHEDRON,boxConvex:Ae.types.BOX|Ae.types.CONVEXPOLYHEDRON,sphereHeightfield:Ae.types.SPHERE|Ae.types.HEIGHTFIELD,boxHeightfield:Ae.types.BOX|Ae.types.HEIGHTFIELD,convexHeightfield:Ae.types.CONVEXPOLYHEDRON|Ae.types.HEIGHTFIELD,sphereParticle:Ae.types.PARTICLE|Ae.types.SPHERE,planeParticle:Ae.types.PLANE|Ae.types.PARTICLE,boxParticle:Ae.types.BOX|Ae.types.PARTICLE,convexParticle:Ae.types.PARTICLE|Ae.types.CONVEXPOLYHEDRON,cylinderCylinder:Ae.types.CYLINDER,sphereCylinder:Ae.types.SPHERE|Ae.types.CYLINDER,planeCylinder:Ae.types.PLANE|Ae.types.CYLINDER,boxCylinder:Ae.types.BOX|Ae.types.CYLINDER,convexCylinder:Ae.types.CONVEXPOLYHEDRON|Ae.types.CYLINDER,heightfieldCylinder:Ae.types.HEIGHTFIELD|Ae.types.CYLINDER,particleCylinder:Ae.types.PARTICLE|Ae.types.CYLINDER,sphereTrimesh:Ae.types.SPHERE|Ae.types.TRIMESH,planeTrimesh:Ae.types.PLANE|Ae.types.TRIMESH},Ku=class{get[_t.sphereSphere](){return this.sphereSphere}get[_t.spherePlane](){return this.spherePlane}get[_t.boxBox](){return this.boxBox}get[_t.sphereBox](){return this.sphereBox}get[_t.planeBox](){return this.planeBox}get[_t.convexConvex](){return this.convexConvex}get[_t.sphereConvex](){return this.sphereConvex}get[_t.planeConvex](){return this.planeConvex}get[_t.boxConvex](){return this.boxConvex}get[_t.sphereHeightfield](){return this.sphereHeightfield}get[_t.boxHeightfield](){return this.boxHeightfield}get[_t.convexHeightfield](){return this.convexHeightfield}get[_t.sphereParticle](){return this.sphereParticle}get[_t.planeParticle](){return this.planeParticle}get[_t.boxParticle](){return this.boxParticle}get[_t.convexParticle](){return this.convexParticle}get[_t.cylinderCylinder](){return this.convexConvex}get[_t.sphereCylinder](){return this.sphereConvex}get[_t.planeCylinder](){return this.planeConvex}get[_t.boxCylinder](){return this.boxConvex}get[_t.convexCylinder](){return this.convexConvex}get[_t.heightfieldCylinder](){return this.heightfieldCylinder}get[_t.particleCylinder](){return this.particleCylinder}get[_t.sphereTrimesh](){return this.sphereTrimesh}get[_t.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Ju,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new Cr(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,h=s.material||t.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(e,t){let n=e.bi,s=e.bj,r=e.si,o=e.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,u=o.material||s.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let f=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+s.invMass;p>0&&(p=1/p);let d=this.frictionEquationPool,v=d.length?d.pop():new Ol(n,s,f*p),m=d.length?d.pop():new Ol(n,s,f*p);return v.bi=m.bi=n,v.bj=m.bj=s,v.minForce=m.minForce=-f*p,v.maxForce=m.maxForce=f*p,v.ri.copy(e.ri),v.rj.copy(e.rj),m.ri.copy(e.ri),m.rj.copy(e.rj),e.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=m.enabled=e.enabled,t.push(v,m),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];Zs.setZero(),Tr.setZero(),Ar.setZero();let r=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==r?(Zs.vadd(t.ni,Zs),Tr.vadd(t.ri,Tr),Ar.vadd(t.rj,Ar)):(Zs.vsub(t.ni,Zs),Tr.vadd(t.rj,Tr),Ar.vadd(t.ri,Ar));let o=1/e;Tr.scale(o,n.ri),Ar.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),Zs.normalize(),Zs.tangents(n.t,s.t)}getContacts(e,t,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let l=j1,c=Y1,h=q1,u=X1;for(let f=0,p=e.length;f!==p;f++){let d=e[f],v=t[f],m=null;d.material&&v.material&&(m=n.getContactMaterial(d.material,v.material)||null);let g=d.type&Xe.KINEMATIC&&v.type&Xe.STATIC||d.type&Xe.STATIC&&v.type&Xe.KINEMATIC||d.type&Xe.KINEMATIC&&v.type&Xe.KINEMATIC;for(let y=0;y<d.shapes.length;y++){d.quaternion.mult(d.shapeOrientations[y],l),d.quaternion.vmult(d.shapeOffsets[y],h),h.vadd(d.position,h);let _=d.shapes[y];for(let x=0;x<v.shapes.length;x++){v.quaternion.mult(v.shapeOrientations[x],c),v.quaternion.vmult(v.shapeOffsets[x],u),u.vadd(v.position,u);let S=v.shapes[x];if(!(_.collisionFilterMask&S.collisionFilterGroup&&S.collisionFilterMask&_.collisionFilterGroup)||h.distanceTo(u)>_.boundingSphereRadius+S.boundingSphereRadius)continue;let M=null;_.material&&S.material&&(M=n.getContactMaterial(_.material,S.material)||null),this.currentContactMaterial=M||m||n.defaultContactMaterial;let T=_.type|S.type,P=this[T];if(P){let L=!1;_.type<S.type?L=P.call(this,_,S,h,u,l,c,d,v,_,S,g):L=P.call(this,S,_,u,h,c,l,v,d,_,S,g),L&&g&&(n.shapeOverlapKeeper.set(_.id,S.id),n.bodyOverlapKeeper.set(d.id,v.id))}}}}}sphereSphere(e,t,n,s,r,o,a,l,c,h,u){if(u)return n.distanceSquared(s)<(e.radius+t.radius)**2;let f=this.createContactEquation(a,l,e,t,c,h);s.vsub(n,f.ni),f.ni.normalize(),f.ri.copy(f.ni),f.rj.copy(f.ni),f.ri.scale(e.radius,f.ri),f.rj.scale(-t.radius,f.rj),f.ri.vadd(n,f.ri),f.ri.vsub(a.position,f.ri),f.rj.vadd(s,f.rj),f.rj.vsub(l.position,f.rj),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}spherePlane(e,t,n,s,r,o,a,l,c,h,u){let f=this.createContactEquation(a,l,e,t,c,h);if(f.ni.set(0,0,1),o.vmult(f.ni,f.ni),f.ni.negate(f.ni),f.ni.normalize(),f.ni.scale(e.radius,f.ri),n.vsub(s,Tl),f.ni.scale(f.ni.dot(Tl),m0),Tl.vsub(m0,f.rj),-Tl.dot(f.ni)<=e.radius){if(u)return!0;let p=f.ri,d=f.rj;p.vadd(n,p),p.vsub(a.position,p),d.vadd(s,d),d.vsub(l.position,d),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}}boxBox(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,s,r,o,a,l,e,t,u)}sphereBox(e,t,n,s,r,o,a,l,c,h,u){let f=this.v3pool,p=xS;n.vsub(s,Al),t.getSideNormals(p,o);let d=e.radius,v=!1,m=MS,g=bS,y=wS,_=null,x=0,S=0,M=0,T=null;for(let O=0,U=p.length;O!==U&&v===!1;O++){let q=vS;q.copy(p[O]);let K=q.length();q.normalize();let Z=Al.dot(q);if(Z<K+d&&Z>0){let pe=yS,H=_S;pe.copy(p[(O+1)%3]),H.copy(p[(O+2)%3]);let ue=pe.length(),fe=H.length();pe.normalize(),H.normalize();let ae=Al.dot(pe),me=Al.dot(H);if(ae<ue&&ae>-ue&&me<fe&&me>-fe){let ce=Math.abs(Z-K-d);if((T===null||ce<T)&&(T=ce,S=ae,M=me,_=K,m.copy(q),g.copy(pe),y.copy(H),x++,u))return!0}}}if(x){v=!0;let O=this.createContactEquation(a,l,e,t,c,h);m.scale(-d,O.ri),O.ni.copy(m),O.ni.negate(O.ni),m.scale(_,m),g.scale(S,g),m.vadd(g,m),y.scale(M,y),m.vadd(y,O.rj),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),O.rj.vadd(s,O.rj),O.rj.vsub(l.position,O.rj),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}let P=f.get(),L=SS;for(let O=0;O!==2&&!v;O++)for(let U=0;U!==2&&!v;U++)for(let q=0;q!==2&&!v;q++)if(P.set(0,0,0),O?P.vadd(p[0],P):P.vsub(p[0],P),U?P.vadd(p[1],P):P.vsub(p[1],P),q?P.vadd(p[2],P):P.vsub(p[2],P),s.vadd(P,L),L.vsub(n,L),L.lengthSquared()<d*d){if(u)return!0;v=!0;let K=this.createContactEquation(a,l,e,t,c,h);K.ri.copy(L),K.ri.normalize(),K.ni.copy(K.ri),K.ri.scale(d,K.ri),K.rj.copy(P),K.ri.vadd(n,K.ri),K.ri.vsub(a.position,K.ri),K.rj.vadd(s,K.rj),K.rj.vsub(l.position,K.rj),this.result.push(K),this.createFrictionEquationsFromContact(K,this.frictionResult)}f.release(P),P=null;let C=f.get(),G=f.get(),B=f.get(),D=f.get(),z=f.get(),k=p.length;for(let O=0;O!==k&&!v;O++)for(let U=0;U!==k&&!v;U++)if(O%3!==U%3){p[U].cross(p[O],C),C.normalize(),p[O].vadd(p[U],G),B.copy(n),B.vsub(G,B),B.vsub(s,B);let q=B.dot(C);C.scale(q,D);let K=0;for(;K===O%3||K===U%3;)K++;z.copy(n),z.vsub(D,z),z.vsub(G,z),z.vsub(s,z);let Z=Math.abs(q),pe=z.length();if(Z<p[K].length()&&pe<d){if(u)return!0;v=!0;let H=this.createContactEquation(a,l,e,t,c,h);G.vadd(D,H.rj),H.rj.copy(H.rj),z.negate(H.ni),H.ni.normalize(),H.ri.copy(H.rj),H.ri.vadd(s,H.ri),H.ri.vsub(n,H.ri),H.ri.normalize(),H.ri.scale(d,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),H.rj.vadd(s,H.rj),H.rj.vsub(l.position,H.rj),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}}f.release(C,G,B,D,z)}planeBox(e,t,n,s,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,s,r,o,a,l,e,t,u)}convexConvex(e,t,n,s,r,o,a,l,c,h,u,f,p){let d=zS;if(!(n.distanceTo(s)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,r,s,o,d,f,p)){let v=[],m=kS;e.clipAgainstHull(n,r,t,s,o,d,-100,100,v);let g=0;for(let y=0;y!==v.length;y++){if(u)return!0;let _=this.createContactEquation(a,l,e,t,c,h),x=_.ri,S=_.rj;d.negate(_.ni),v[y].normal.negate(m),m.scale(v[y].depth,m),v[y].point.vadd(m,x),S.copy(v[y].point),x.vsub(n,x),S.vsub(s,S),x.vadd(n,x),x.vsub(a.position,x),S.vadd(s,S),S.vsub(l.position,S),this.result.push(_),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(e,t,n,s,r,o,a,l,c,h,u){let f=this.v3pool;n.vsub(s,ES);let p=t.faceNormals,d=t.faces,v=t.vertices,m=e.radius,g=!1;for(let y=0;y!==v.length;y++){let _=v[y],x=RS;o.vmult(_,x),s.vadd(x,x);let S=CS;if(x.vsub(n,S),S.lengthSquared()<m*m){if(u)return!0;g=!0;let M=this.createContactEquation(a,l,e,t,c,h);M.ri.copy(S),M.ri.normalize(),M.ni.copy(M.ri),M.ri.scale(m,M.ri),x.vsub(s,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(s,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult);return}}for(let y=0,_=d.length;y!==_&&g===!1;y++){let x=p[y],S=d[y],M=PS;o.vmult(x,M);let T=IS;o.vmult(v[S[0]],T),T.vadd(s,T);let P=LS;M.scale(-m,P),n.vadd(P,P);let L=NS;P.vsub(T,L);let C=L.dot(M),G=DS;if(n.vsub(T,G),C<0&&G.dot(M)>0){let B=[];for(let D=0,z=S.length;D!==z;D++){let k=f.get();o.vmult(v[S[D]],k),s.vadd(k,k),B.push(k)}if(gS(B,M,n)){if(u)return!0;g=!0;let D=this.createContactEquation(a,l,e,t,c,h);M.scale(-m,D.ri),M.negate(D.ni);let z=f.get();M.scale(-C,z);let k=f.get();M.scale(-m,k),n.vsub(s,D.rj),D.rj.vadd(k,D.rj),D.rj.vadd(z,D.rj),D.rj.vadd(s,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),f.release(z),f.release(k),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let O=0,U=B.length;O!==U;O++)f.release(B[O]);return}else for(let D=0;D!==S.length;D++){let z=f.get(),k=f.get();o.vmult(v[S[(D+1)%S.length]],z),o.vmult(v[S[(D+2)%S.length]],k),s.vadd(z,z),s.vadd(k,k);let O=TS;k.vsub(z,O);let U=AS;O.unit(U);let q=f.get(),K=f.get();n.vsub(z,K);let Z=K.dot(U);U.scale(Z,q),q.vadd(z,q);let pe=f.get();if(q.vsub(n,pe),Z>0&&Z*Z<O.lengthSquared()&&pe.lengthSquared()<m*m){if(u)return!0;let H=this.createContactEquation(a,l,e,t,c,h);q.vsub(s,H.rj),q.vsub(n,H.ni),H.ni.normalize(),H.ni.scale(m,H.ri),H.rj.vadd(s,H.rj),H.rj.vsub(l.position,H.rj),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult);for(let ue=0,fe=B.length;ue!==fe;ue++)f.release(B[ue]);f.release(z),f.release(k),f.release(q),f.release(pe),f.release(K);return}f.release(z),f.release(k),f.release(q),f.release(pe),f.release(K)}for(let D=0,z=B.length;D!==z;D++)f.release(B[D])}}}planeConvex(e,t,n,s,r,o,a,l,c,h,u){let f=FS,p=BS;p.set(0,0,1),r.vmult(p,p);let d=0,v=OS;for(let m=0;m!==t.vertices.length;m++)if(f.copy(t.vertices[m]),o.vmult(f,f),s.vadd(f,f),f.vsub(n,v),p.dot(v)<=0){if(u)return!0;let y=this.createContactEquation(a,l,e,t,c,h),_=US;p.scale(p.dot(v),_),f.vsub(_,_),_.vsub(n,y.ri),y.ni.copy(p),f.vsub(s,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(s,y.rj),y.rj.vsub(l.position,y.rj),this.result.push(y),d++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&d&&this.createFrictionFromAverage(d)}boxConvex(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}sphereHeightfield(e,t,n,s,r,o,a,l,c,h,u){let f=t.data,p=e.radius,d=t.elementSize,v=KS,m=JS;dt.pointToLocalFrame(s,o,n,m);let g=Math.floor((m.x-p)/d)-1,y=Math.ceil((m.x+p)/d)+1,_=Math.floor((m.y-p)/d)-1,x=Math.ceil((m.y+p)/d)+1;if(y<0||x<0||g>f.length||_>f[0].length)return;g<0&&(g=0),y<0&&(y=0),_<0&&(_=0),x<0&&(x=0),g>=f.length&&(g=f.length-1),y>=f.length&&(y=f.length-1),x>=f[0].length&&(x=f[0].length-1),_>=f[0].length&&(_=f[0].length-1);let S=[];t.getRectMinMax(g,_,y,x,S);let M=S[0],T=S[1];if(m.z-p>T||m.z+p<M)return;let P=this.result;for(let L=g;L<y;L++)for(let C=_;C<x;C++){let G=P.length,B=!1;if(t.getConvexTrianglePillar(L,C,!1),dt.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B||(t.getConvexTrianglePillar(L,C,!0),dt.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B))return!0;if(P.length-G>2)return}}boxHeightfield(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}convexHeightfield(e,t,n,s,r,o,a,l,c,h,u){let f=t.data,p=t.elementSize,d=e.boundingSphereRadius,v=$S,m=ZS,g=YS;dt.pointToLocalFrame(s,o,n,g);let y=Math.floor((g.x-d)/p)-1,_=Math.ceil((g.x+d)/p)+1,x=Math.floor((g.y-d)/p)-1,S=Math.ceil((g.y+d)/p)+1;if(_<0||S<0||y>f.length||x>f[0].length)return;y<0&&(y=0),_<0&&(_=0),x<0&&(x=0),S<0&&(S=0),y>=f.length&&(y=f.length-1),_>=f.length&&(_=f.length-1),S>=f[0].length&&(S=f[0].length-1),x>=f[0].length&&(x=f[0].length-1);let M=[];t.getRectMinMax(y,x,_,S,M);let T=M[0],P=M[1];if(!(g.z-d>P||g.z+d<T))for(let L=y;L<_;L++)for(let C=x;C<S;C++){let G=!1;if(t.getConvexTrianglePillar(L,C,!1),dt.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(G=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,m,null)),u&&G||(t.getConvexTrianglePillar(L,C,!0),dt.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(G=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,m,null)),u&&G))return!0}}sphereParticle(e,t,n,s,r,o,a,l,c,h,u){let f=WS;if(f.set(0,0,1),s.vsub(n,f),f.lengthSquared()<=e.radius*e.radius){if(u)return!0;let d=this.createContactEquation(l,a,t,e,c,h);f.normalize(),d.rj.copy(f),d.rj.scale(e.radius,d.rj),d.ni.copy(f),d.ni.negate(d.ni),d.ri.set(0,0,0),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}planeParticle(e,t,n,s,r,o,a,l,c,h,u){let f=VS;f.set(0,0,1),a.quaternion.vmult(f,f);let p=GS;if(s.vsub(a.position,p),f.dot(p)<=0){if(u)return!0;let v=this.createContactEquation(l,a,t,e,c,h);v.ni.copy(f),v.ni.negate(v.ni),v.ri.set(0,0,0);let m=HS;f.scale(f.dot(s),m),s.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}convexParticle(e,t,n,s,r,o,a,l,c,h,u){let f=-1,p=XS,d=jS,v=null,m=qS;if(m.copy(s),m.vsub(n,m),r.conjugate(g0),g0.vmult(m,m),e.pointIsInside(m)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,r),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(r);for(let g=0,y=e.faces.length;g!==y;g++){let _=[e.worldVertices[e.faces[g][0]]],x=e.worldFaceNormals[g];s.vsub(_[0],v0);let S=-x.dot(v0);if(v===null||Math.abs(S)<Math.abs(v)){if(u)return!0;v=S,f=g,p.copy(x)}}if(f!==-1){let g=this.createContactEquation(l,a,t,e,c,h);p.scale(v,d),d.vadd(s,d),d.vsub(n,d),g.rj.copy(d),p.negate(g.ni),g.ri.set(0,0,0);let y=g.ri,_=g.rj;y.vadd(s,y),y.vsub(l.position,y),_.vadd(n,_),_.vsub(a.position,_),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,s,r,o,a,l,c,h,u){return this.convexHeightfield(t,e,s,n,o,r,l,a,c,h,u)}particleCylinder(e,t,n,s,r,o,a,l,c,h,u){return this.convexParticle(t,e,s,n,o,r,l,a,c,h,u)}sphereTrimesh(e,t,n,s,r,o,a,l,c,h,u){let f=nS,p=iS,d=sS,v=rS,m=oS,g=aS,y=uS,_=tS,x=Q1,S=dS;dt.pointToLocalFrame(s,o,n,m);let M=e.radius;y.lowerBound.set(m.x-M,m.y-M,m.z-M),y.upperBound.set(m.x+M,m.y+M,m.z+M),t.getTrianglesInAABB(y,S);let T=eS,P=e.radius*e.radius;for(let D=0;D<S.length;D++)for(let z=0;z<3;z++)if(t.getVertex(t.indices[S[D]*3+z],T),T.vsub(m,x),x.lengthSquared()<=P){if(_.copy(T),dt.pointToWorldFrame(s,o,_,T),T.vsub(n,x),u)return!0;let k=this.createContactEquation(a,l,e,t,c,h);k.ni.copy(x),k.ni.normalize(),k.ri.copy(k.ni),k.ri.scale(e.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.copy(T),k.rj.vsub(l.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}for(let D=0;D<S.length;D++)for(let z=0;z<3;z++){t.getVertex(t.indices[S[D]*3+z],f),t.getVertex(t.indices[S[D]*3+(z+1)%3],p),p.vsub(f,d),m.vsub(p,g);let k=g.dot(d);m.vsub(f,g);let O=g.dot(d);if(O>0&&k<0&&(m.vsub(f,g),v.copy(d),v.normalize(),O=g.dot(v),v.scale(O,g),g.vadd(f,g),g.distanceTo(m)<e.radius)){if(u)return!0;let q=this.createContactEquation(a,l,e,t,c,h);g.vsub(m,q.ni),q.ni.normalize(),q.ni.scale(e.radius,q.ri),q.ri.vadd(n,q.ri),q.ri.vsub(a.position,q.ri),dt.pointToWorldFrame(s,o,g,g),g.vsub(l.position,q.rj),dt.vectorToWorldFrame(o,q.ni,q.ni),dt.vectorToWorldFrame(o,q.ri,q.ri),this.result.push(q),this.createFrictionEquationsFromContact(q,this.frictionResult)}}let L=lS,C=cS,G=hS,B=K1;for(let D=0,z=S.length;D!==z;D++){t.getTriangleVertices(S[D],L,C,G),t.getNormal(S[D],B),m.vsub(L,g);let k=g.dot(B);if(B.scale(k,g),m.vsub(g,g),k=g.distanceTo(m),an.pointInTriangle(g,L,C,G)&&k<e.radius){if(u)return!0;let O=this.createContactEquation(a,l,e,t,c,h);g.vsub(m,O.ni),O.ni.normalize(),O.ni.scale(e.radius,O.ri),O.ri.vadd(n,O.ri),O.ri.vsub(a.position,O.ri),dt.pointToWorldFrame(s,o,g,g),g.vsub(l.position,O.rj),dt.vectorToWorldFrame(o,O.ni,O.ni),dt.vectorToWorldFrame(o,O.ri,O.ri),this.result.push(O),this.createFrictionEquationsFromContact(O,this.frictionResult)}}S.length=0}planeTrimesh(e,t,n,s,r,o,a,l,c,h,u){let f=new w,p=$1;p.set(0,0,1),r.vmult(p,p);for(let d=0;d<t.vertices.length/3;d++){t.getVertex(d,f);let v=new w;v.copy(f),dt.pointToWorldFrame(s,o,v,f);let m=Z1;if(f.vsub(n,m),p.dot(m)<=0){if(u)return!0;let y=this.createContactEquation(a,l,e,t,c,h);y.ni.copy(p);let _=J1;p.scale(m.dot(p),_),f.vsub(_,_),y.ri.copy(_),y.ri.vsub(a.position,y.ri),y.rj.copy(f),y.rj.vsub(l.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},Zs=new w,Tr=new w,Ar=new w,q1=new w,X1=new w,j1=new _n,Y1=new _n,$1=new w,Z1=new w,J1=new w,K1=new w,Q1=new w;new w;var eS=new w,tS=new w,nS=new w,iS=new w,sS=new w,rS=new w,oS=new w,aS=new w,lS=new w,cS=new w,hS=new w,uS=new xn,dS=[],Tl=new w,m0=new w,pS=new w,fS=new w,mS=new w;function gS(i,e,t){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=pS;i[(r+1)%s].vsub(o,a);let l=fS;a.cross(e,l);let c=mS;t.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Al=new w,vS=new w,yS=new w,_S=new w,xS=[new w,new w,new w,new w,new w,new w],SS=new w,MS=new w,bS=new w,wS=new w,ES=new w,TS=new w,AS=new w,CS=new w,RS=new w,PS=new w,IS=new w,LS=new w,NS=new w,DS=new w;new w;new w;var FS=new w,BS=new w,OS=new w,US=new w,zS=new w,kS=new w,VS=new w,GS=new w,HS=new w,WS=new w,g0=new _n,qS=new w;new w;var XS=new w,v0=new w,jS=new w,YS=new w,$S=new w,ZS=[0],JS=new w,KS=new w,zl=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>s[a];)a++;c=h===s[a],c||y0(e,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=s[l];for(;h>n[a];)a++;c=n[a]===h,c||y0(t,h)}}};function y0(i,e){i.push((e&4294901760)>>16,e&65535)}var qu=(i,e)=>i<e?`${i}-${e}`:`${e}-${i}`,Qu=class{constructor(){this.data={keys:[]}}get(e,t){let n=qu(e,t);return this.data[n]}set(e,t,n){let s=qu(e,t);this.get(e,t)||this.data.keys.push(s),this.data[s]=n}delete(e,t){let n=qu(e,t),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},kl=class extends Rl{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new w,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new w,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new ju,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new $u,this.constraints=[],this.narrowphase=new Ku(this),this.collisionMatrix=new Cl,this.collisionMatrixPrevious=new Cl,this.bodyOverlapKeeper=new zl,this.shapeOverlapKeeper=new zl,this.contactmaterials=[],this.contactMaterialTable=new Qu,this.defaultMaterial=new Qs("default"),this.defaultContactMaterial=new Ks(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof Ji?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,s){return n===void 0&&(n={}),n.mode=an.ALL,n.from=e,n.to=t,n.callback=s,Xu.intersectWorld(this,n)}raycastAny(e,t,n,s){return n===void 0&&(n={}),n.mode=an.ANY,n.from=e,n.to=t,n.result=s,Xu.intersectWorld(this,n)}raycastClosest(e,t,n,s){return n===void 0&&(n={}),n.mode=an.CLOSEST,n.from=e,n.to=t,n.result=s,Xu.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof Xe&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,s=n.indexOf(e);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let s=t[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===e)return o}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Xt.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let s=n-this.lastCallTime;this.step(e,s,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let s=Xt.now(),r=0;for(;this.accumulator>=e&&r<n&&(this.internalStep(e),this.accumulator-=e,r++,!(Xt.now()-s>e*1e3)););this.accumulator=this.accumulator%e;let o=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=iM,s=sM,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=Xe.DYNAMIC,f=-1/0,p=this.constraints,d=nM;l.length();let v=l.x,m=l.y,g=l.z,y=0;for(c&&(f=Xt.now()),y=0;y!==r;y++){let D=o[y];if(D.type===u){let z=D.force,k=D.mass;z.x+=k*v,z.y+=k*m,z.z+=k*g}}for(let D=0,z=this.subsystems.length;D!==z;D++)this.subsystems[D].update();c&&(f=Xt.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(h.broadphase=Xt.now()-f);let _=p.length;for(y=0;y!==_;y++){let D=p[y];if(!D.collideConnected)for(let z=n.length-1;z>=0;z-=1)(D.bodyA===n[z]&&D.bodyB===s[z]||D.bodyB===n[z]&&D.bodyA===s[z])&&(n.splice(z,1),s.splice(z,1))}this.collisionMatrixTick(),c&&(f=Xt.now());let x=tM,S=t.length;for(y=0;y!==S;y++)x.push(t[y]);t.length=0;let M=this.frictionEquations.length;for(y=0;y!==M;y++)d.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,t,x,this.frictionEquations,d),c&&(h.narrowphase=Xt.now()-f),c&&(f=Xt.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);let T=t.length;for(let D=0;D!==T;D++){let z=t[D],k=z.bi,O=z.bj,U=z.si,q=z.sj,K;if(k.material&&O.material?K=this.getContactMaterial(k.material,O.material)||this.defaultContactMaterial:K=this.defaultContactMaterial,K.friction,k.material&&O.material&&(k.material.friction>=0&&O.material.friction>=0&&k.material.friction*O.material.friction,k.material.restitution>=0&&O.material.restitution>=0&&(z.restitution=k.material.restitution*O.material.restitution)),a.addEquation(z),k.allowSleep&&k.type===Xe.DYNAMIC&&k.sleepState===Xe.SLEEPING&&O.sleepState===Xe.AWAKE&&O.type!==Xe.STATIC){let Z=O.velocity.lengthSquared()+O.angularVelocity.lengthSquared(),pe=O.sleepSpeedLimit**2;Z>=pe*2&&(k.wakeUpAfterNarrowphase=!0)}if(O.allowSleep&&O.type===Xe.DYNAMIC&&O.sleepState===Xe.SLEEPING&&k.sleepState===Xe.AWAKE&&k.type!==Xe.STATIC){let Z=k.velocity.lengthSquared()+k.angularVelocity.lengthSquared(),pe=k.sleepSpeedLimit**2;Z>=pe*2&&(O.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(k,O,!0),this.collisionMatrixPrevious.get(k,O)||(Ho.body=O,Ho.contact=z,k.dispatchEvent(Ho),Ho.body=k,O.dispatchEvent(Ho)),this.bodyOverlapKeeper.set(k.id,O.id),this.shapeOverlapKeeper.set(U.id,q.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Xt.now()-f,f=Xt.now()),y=0;y!==r;y++){let D=o[y];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(_=p.length,y=0;y!==_;y++){let D=p[y];D.update();for(let z=0,k=D.equations.length;z!==k;z++){let O=D.equations[z];a.addEquation(O)}}a.solve(e,this),c&&(h.solve=Xt.now()-f),a.removeAllEquations();let P=Math.pow;for(y=0;y!==r;y++){let D=o[y];if(D.type&u){let z=P(1-D.linearDamping,e),k=D.velocity;k.scale(z,k);let O=D.angularVelocity;if(O){let U=P(1-D.angularDamping,e);O.scale(U,O)}}}this.dispatchEvent(eM),c&&(f=Xt.now());let C=this.stepnumber%(this.quatNormalizeSkip+1)===0,G=this.quatNormalizeFast;for(y=0;y!==r;y++)o[y].integrate(e,C,G);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Xt.now()-f),this.stepnumber+=1,this.dispatchEvent(QS);let B=!0;if(this.allowSleep)for(B=!1,y=0;y!==r;y++){let D=o[y];D.sleepTick(this.time),D.sleepState!==Xe.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(ji,Yi),e){for(let r=0,o=ji.length;r<o;r+=2)Wo.bodyA=this.getBodyById(ji[r]),Wo.bodyB=this.getBodyById(ji[r+1]),this.dispatchEvent(Wo);Wo.bodyA=Wo.bodyB=null}if(t){for(let r=0,o=Yi.length;r<o;r+=2)qo.bodyA=this.getBodyById(Yi[r]),qo.bodyB=this.getBodyById(Yi[r+1]),this.dispatchEvent(qo);qo.bodyA=qo.bodyB=null}ji.length=Yi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(ji,Yi),n){for(let r=0,o=ji.length;r<o;r+=2){let a=this.getShapeById(ji[r]),l=this.getShapeById(ji[r+1]);$i.shapeA=a,$i.shapeB=l,a&&($i.bodyA=a.body),l&&($i.bodyB=l.body),this.dispatchEvent($i)}$i.bodyA=$i.bodyB=$i.shapeA=$i.shapeB=null}if(s){for(let r=0,o=Yi.length;r<o;r+=2){let a=this.getShapeById(Yi[r]),l=this.getShapeById(Yi[r+1]);Zi.shapeA=a,Zi.shapeB=l,a&&(Zi.bodyA=a.body),l&&(Zi.bodyB=l.body),this.dispatchEvent(Zi)}Zi.bodyA=Zi.bodyB=Zi.shapeA=Zi.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let s=e[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new xn;var Xu=new an,Xt=globalThis.performance||{};if(!Xt.now){let i=Date.now();Xt.timing&&Xt.timing.navigationStart&&(i=Xt.timing.navigationStart),Xt.now=()=>Date.now()-i}new w;var QS={type:"postStep"},eM={type:"preStep"},Ho={type:Xe.COLLIDE_EVENT_NAME,body:null,contact:null},tM=[],nM=[],iM=[],sM=[],ji=[],Yi=[],Wo={type:"beginContact",bodyA:null,bodyB:null},qo={type:"endContact",bodyA:null,bodyB:null},$i={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Zi={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var Qi=Ue.CASE,Lt=new kl({gravity:new w(0,Ue.PHYS.gravity,0)});Lt.broadphase=new Ll(Lt);Lt.allowSleep=!0;var oM=.001,id=new WeakMap;function aM(i){if(!id.has(i)){let e=null;if(i.halfExtents)e=[i.halfExtents.x,i.halfExtents.y,i.halfExtents.z];else if(i.vertices){let t=0,n=0,s=0;for(let r of i.vertices)t=Math.max(t,Math.abs(r.x)),n=Math.max(n,Math.abs(r.y)),s=Math.max(s,Math.abs(r.z));e=[t,n,s]}else i.radius!=null&&(e=[i.radius,i.radius,i.radius]);id.set(i,e)}return id.get(i)}function T0(i,e){if(i.shapes.length!==1)return!1;let t=aM(i.shapes[0]);if(!t)return!1;let n=e.position.x-i.position.x,s=e.position.y-i.position.y,r=e.position.z-i.position.z,o=i.quaternion,a=-o.x,l=-o.y,c=-o.z,h=2*(l*r-c*s),u=2*(c*n-a*r),f=2*(a*s-l*n),p=Math.max(0,Math.abs(n+o.w*h+(l*f-c*u))-t[0]),d=Math.max(0,Math.abs(s+o.w*u+(c*h-a*f))-t[1]),v=Math.max(0,Math.abs(r+o.w*f+(a*u-l*h))-t[2]),m=e.boundingRadius+oM;return p*p+d*d+v*v>m*m}var lM=Lt.broadphase.needBroadphaseCollision;Lt.broadphase.needBroadphaseCollision=function(i,e){return lM.call(this,i,e)&&!T0(i,e)&&!T0(e,i)};Lt.solver.iterations=Ue.PHYS.solverIterations;Lt.defaultContactMaterial.friction=Ue.PHYS.friction;Lt.defaultContactMaterial.restitution=Ue.PHYS.restitution;var Gl=new Qs("item"),P0=new Qs("case");Lt.addContactMaterial(new Ks(Gl,Gl,{friction:.5,restitution:.02}));Lt.addContactMaterial(new Ks(Gl,P0,{friction:.6,restitution:0}));if(Xe.SLEEPING!==2)throw new Error("cannon-es Body.SLEEPING \u4E0D\u662F 2\uFF1Arender.js \u7684 BODY_SLEEPING \u8981\u8DDF\u7740\u6539");function Yo(i,e,t,n,s,r){let o=new Xe({mass:0,material:P0,shape:new Rr(new w(i,e,t))});return o.position.set(n,s,r),Lt.addBody(o),o.updateAABB(),o}function cM(){let{w:i,d:e,wall:t}=Qi,n=.08;Yo(i/2+t,n,e/2+t,0,-n,0);let s=3;Yo(t/2,s/2,e/2+t,-(i/2+t/2),s/2-.01,0),Yo(t/2,s/2,e/2+t,i/2+t/2,s/2-.01,0),Yo(i/2+t,s/2,t/2,0,s/2-.01,-(e/2+t/2)),Yo(i/2+t,s/2,t/2,0,s/2-.01,e/2+t/2)}cM();function I0(i,e=!1){let t=ct[i],n=e?2:1,s,r,o;if(t.shape==="box"){let[l,c,h]=t.size;s=new Rr(new w(l/2*n,c/2,h/2*n)),r={x:l/2*n,y:c/2,z:h/2*n},o=l*c*h*n*n}else if(t.shape==="sphere"){let l=t.size[0];s=new jo(l),r={x:l,y:l,z:l},o=4/3*Math.PI*l**3}else{let[l,c]=t.size;s=new Ul(l*n,l*n,c,10),r={x:l*n,y:c/2,z:l*n},o=Math.PI*l*l*c*n*n}return{body:new Xe({mass:o,material:Gl,shape:s,linearDamping:Ue.ITEM.linearDamping,angularDamping:Ue.ITEM.angularDamping,allowSleep:!0,sleepSpeedLimit:Ue.ITEM.sleepSpeedLimit,sleepTimeLimit:Ue.ITEM.sleepTimeLimit}),half:r}}var od=0;function L0(){Lt.broadphase.dirty=!0,Lt.step(Ue.PHYS.step)}function N0(){L0(),od++}function Zo(){L0()}function D0(){return od}function F0(){od=0}function B0(){Lt.time=0,Lt.stepnumber=0}function Wl(i){Lt.addBody(i)}function es(i){Lt.removeBody(i)}function O0(){return Lt.bodies.length}function ql(i){return i.sleepState===Xe.SLEEPING}var hM=new an,sd=new xn,rd=[],Pr=.01;function ad(i,e,t,n){let s=hM;s.mode=t.mode,s.result=n||t.result||new Ji,s.skipBackfaces=!!t.skipBackfaces,s.collisionFilterMask=-1,s.collisionFilterGroup=-1,s.checkCollisionResponse=!0,s.from.copy(i),s.to.copy(e),s.callback=t.callback||(()=>{}),s.hasHit=!1,s.result.reset(),s.updateDirection(),s.getAABB(sd);let r=sd.lowerBound,o=sd.upperBound;rd.length=0;for(let a of Lt.bodies){a.aabbNeedsUpdate&&a.updateAABB();let l=a.aabb;l.lowerBound.x<=o.x+Pr&&l.upperBound.x>=r.x-Pr&&l.lowerBound.y<=o.y+Pr&&l.upperBound.y>=r.y-Pr&&l.lowerBound.z<=o.z+Pr&&l.upperBound.z>=r.z-Pr&&rd.push(a)}return s.intersectBodies(rd),s.hasHit}var Ki=new w,Hl=new w,bi=new Ji,U0=4,$o=[[0,0],[-.35,0],[.35,0],[0,-.35],[0,.35]];function ld(i){let e=$o.map(()=>null);if(i.state!=="inCase")return e;let t=i.body;t.updateAABB();let n=t.aabb.lowerBound,s=t.aabb.upperBound,r=(n.x+s.x)/2,o=(n.z+s.z)/2,a=(s.x-n.x)/2,l=(s.z-n.z)/2;return $o.forEach(([c,h],u)=>{Ki.set(r+c*a,U0,o+h*l),Hl.set(Ki.x,t.position.y,Ki.z),ad(Ki,Hl,{mode:an.CLOSEST,skipBackfaces:!1},bi),e[u]=bi.hasHit&&bi.body!==t?{item:bi.body.userData,y:bi.hitPointWorld.y}:null}),e}var A0=.9,uM=[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0],[0,-1],[0,1]],z0=[[0,0]];for(let i=0;i<8;i++)z0.push([Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);var dM=new w;function cd(i){let e=i.body,t=ct[i.type].shape==="box"?uM:z0,n=t.map(()=>null);return i.state!=="inCase"||(e.updateAABB(),t.forEach(([s,r],o)=>{e.pointToWorldFrame(dM.set(s*i.half.x*A0,0,r*i.half.z*A0),Ki),Ki.y=U0,Hl.set(Ki.x,e.position.y,Ki.z),ad(Ki,Hl,{mode:an.CLOSEST,skipBackfaces:!1},bi),n[o]=bi.hasHit&&bi.body!==e?{item:bi.body.userData,y:bi.hitPointWorld.y}:null})),n}var C0=new w,R0=new w,Vl=.02;function pM(i){let e=[];for(let t of i.shapes)if(t.halfExtents){let n=t.halfExtents;for(let s of[-1,1])for(let r of[-1,1])for(let o of[-1,1])e.push([s*n.x,r*n.y,o*n.z])}else if(t.radius)e.push([0,-t.radius,0]);else if(t.height)for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]])e.push([n*t.radiusBottom,-t.height/2,s*t.radiusBottom]);return e.map(([t,n,s])=>i.pointToWorldFrame(new w(t,n,s))).map(t=>[t.x,t.y,t.z]).sort((t,n)=>t[1]-n[1]).slice(0,4)}function k0(i){i.updateAABB();let e=i.aabb.lowerBound,t=i.aabb.upperBound,n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=(t.x-e.x)/2,o=(t.z-e.z)/2,a=1/0,l=$o.map(([h,u])=>[n+h*r,e.y-.001,s+u*o]);for(let h of pM(i))l.push([h[0],h[1]-.001,h[2]]);for(let[h,u,f]of l){let p=Lt.bodies.some(v=>{if(v===i||v.collisionFilterGroup===0)return!1;v.aabbNeedsUpdate&&v.updateAABB();let m=v.aabb;return m.lowerBound.x<=h&&m.upperBound.x>=h&&m.lowerBound.y<=u&&m.upperBound.y>=u&&m.lowerBound.z<=f&&m.upperBound.z>=f}),d;if(p)d=0;else{let v=-1/0;C0.set(h,u,f),R0.set(h,-.5,f),ad(C0,R0,{mode:an.ALL,skipBackfaces:!1,callback:m=>{m.body!==i&&m.hitPointWorld.y>v&&(v=m.hitPointWorld.y)}}),d=v===-1/0?0:e.y-v}d<a&&(a=d)}let c=e.x<=-Qi.w/2+Vl||t.x>=Qi.w/2-Vl||e.z<=-Qi.d/2+Vl||t.z>=Qi.d/2-Vl;return{gap:+a.toFixed(3),wall:c}}var wi=new Xe({mass:0,type:Xe.STATIC,shape:new jo(.05),collisionFilterGroup:0,collisionFilterMask:0});Lt.addBody(wi);var Gt={active:!1,item:null,constraint:null,planeY:0};function V0(i,e){let t=i.body;t.wakeUp(),t.allowSleep=!1;let n=t.pointToLocalFrame(new w(e.x,e.y,e.z));return wi.position.set(e.x,e.y,e.z),Gt.constraint=new Bl(t,n,wi,new w(0,0,0),t.mass*Ue.DRAG_FORCE),Lt.addConstraint(Gt.constraint),Gt.planeY=nn(e.y+Ue.DRAG_LIFT,.45,Ue.DRAG_MAX_Y),Gt.active=!0,Gt.item=i,Gt.planeY}function hd(i,e){if(!Gt.active)return null;let t=Gt.item,n=Math.min(t.half.x,t.half.z)*.6;return wi.position.set(nn(i,-Qi.w/2+n,Qi.w/2-n),Gt.planeY,nn(e,-Qi.d/2+n,Qi.d/2-n)),[wi.position.x,wi.position.y,wi.position.z].map(s=>+s.toFixed(3))}function Jo(){if(!Gt.active)return!1;Lt.removeConstraint(Gt.constraint);let i=Gt.item.body;return i.allowSleep=!0,i.velocity.scale(.3,i.velocity),Gt.active=!1,Gt.item=null,Gt.constraint=null,!0}function ud(){return Gt.active}function Ir(){return Gt.item}function G0(){return Gt.active?{itemId:Gt.item.id,planeY:+Gt.planeY.toFixed(3),target:[wi.position.x,wi.position.y,wi.position.z].map(i=>+i.toFixed(3))}:null}var Tg=0,Hd=1,Ag=2;var Oa=1,Cg=2,ho=3,uo=0,fn=1,Ii=2,or=0,Ua=1,Wd=2,qd=3,Xd=4,Rg=5;var po=100,Pg=101,Ig=102,Lg=103,Ng=104,Dg=200,Fg=201,Bg=202,Og=203,Ug=204,zg=205,kg=206,Vg=207,Gg=208,Hg=209,Wg=210,qg=211,Xg=212,jg=213,Yg=214,jd=0,Yd=1,$d=2,oh=3,Zd=4,Jd=5,Kd=6,Qd=7,$g=0,Zg=1,Jg=2,Li=0,ep=1,tp=2,np=3,ip=4,sp=5,rp=6,op=7;var za=301,fo=302,ah=303,lh=304,ch=1e3,hh=1001,Kg=1002,Fs=1003,Qg=1004;var ka=1005;var Zn=1006,uh=1007;var Bs=1008;var fi=1009,ev=1010,tv=1011,Va=1012,ap=1013,Os=1014,cs=1015,Ni=1016,lp=1017,cp=1018,ar=1020,nv=35902,iv=35899,sv=1021,rv=1022,hs=1023,mo=1026,Us=1027,ov=1028,hp=1029,lr=1030,up=1031;var dp=1033,dh=33776,ph=33777,fh=33778,mh=33779,pp=35840,fp=35841,mp=35842,gp=35843,vp=36196,yp=37492,_p=37496,xp=37488,Sp=37489,gh=37490,Mp=37491,bp=37808,wp=37809,Ep=37810,Tp=37811,Ap=37812,Cp=37813,Rp=37814,Pp=37815,Ip=37816,Lp=37817,Np=37818,Dp=37819,Fp=37820,Bp=37821,Op=36492,Up=36494,zp=36495,kp=36283,Vp=36284,vh=36285,Gp=36286;var Hp=0,av=1,cr="",mi="srgb",yh="srgb-linear",Wp="linear",gt="srgb";var lv=512,cv=513,hv=514,qp=515,uv=516,dv=517,Xp=518,jp=519;var hr=35048;var Yp="300 es",$p=2e3;function mM(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function gM(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function pv(){let i=Jr("canvas");return i.style.display="block",i}var H0={},Kr=null;function da(...i){let e="THREE."+i.shift();Kr?Kr("log",e,...i):console.log(e,...i)}function fv(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Oe(...i){let e="THREE."+(i=fv(i)).shift();if(Kr)Kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ze(...i){let e="THREE."+(i=fv(i)).shift();if(Kr)Kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function la(...i){let e=i.join(" ");e in H0||(H0[e]=!0,Oe(...i))}function mv(i,e,t){return new Promise(function(n,s){setTimeout(function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var gv={[jd]:0,[$d]:6,[Zd]:4,[oh]:5,[Yd]:1,[Kd]:2,[Qd]:7,[Jd]:3},Ci=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],W0=1234567,$r=Math.PI/180,Qr=180/Math.PI;function us(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(un[255&i]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[255&e]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[63&t|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[255&n]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Zp(i,e){return(i%e+e)%e}function vM(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function yM(i,e,t){return i!==e?(t-i)/(e-i):0}function ca(i,e,t){return(1-t)*i+t*e}function _M(i,e,t,n){return ca(i,e,1-Math.exp(-t*n))}function xM(i,e=1){return e-Math.abs(Zp(i,2*e)-e)}function SM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function MM(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function bM(i,e){return i+Math.floor(Math.random()*(e-i+1))}function wM(i,e){return i+Math.random()*(e-i)}function EM(i){return i*(.5-Math.random())}function TM(i){i!==void 0&&(W0=i);let e=W0+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function AM(i){return i*$r}function CM(i){return i*Qr}function RM(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function PM(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Jp(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function IM(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),d=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*h,a*c);break;default:Oe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _h(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(i,e){if(e.constructor===Float32Array)return i;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Qp(i,e){if(e.constructor===Float32Array)return i;let t=_h(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var go={DEG2RAD:$r,RAD2DEG:Qr,generateUUID:us,clamp:et,euclideanModulo:Zp,mapLinear:vM,inverseLerp:yM,lerp:ca,damp:_M,pingpong:xM,smoothstep:SM,smootherstep:MM,randInt:bM,randFloat:wM,randFloatSpread:EM,seededRandom:TM,degToRad:AM,radToDeg:CM,isPowerOfTwo:RM,ceilPowerOfTwo:PM,floorPowerOfTwo:Jp,setQuaternionFromProperEuler:IM,normalize:Qp,denormalize:Kp},rf=class rf{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rf.prototype.isVector2=!0;var de=rf,wt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==p||h!==d){let m=l*f+c*p+h*d+u*v;m<0&&(f=-f,p=-p,d=-d,v=-v,m=-m);let g=1-a;if(m<.9995){let y=Math.acos(m),_=Math.sin(y);g=Math.sin(g*y)/_,l=l*g+f*(a=Math.sin(a*y)/_),c=c*g+p*a,h=h*g+d*a,u=u*g+v*a}else{l=l*g+f*a,c=c*g+p*a,h=h*g+d*a,u=u*g+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-a*p,e[t+2]=c*d+h*p+a*f-l*u,e[t+3]=h*d-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},of=class of{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(q0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(q0.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dd.copy(this).projectOnVector(e),this.sub(dd)}reflect(e){return this.sub(dd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};of.prototype.isVector3=!0;var R=of,dd=new R,q0=new wt,af=class af{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],v=s[0],m=s[3],g=s[6],y=s[1],_=s[4],x=s[7],S=s[2],M=s[5],T=s[8];return r[0]=o*v+a*y+l*S,r[3]=o*m+a*_+l*M,r[6]=o*g+a*x+l*T,r[1]=c*v+h*y+u*S,r[4]=c*m+h*_+u*M,r[7]=c*g+h*x+u*T,r[2]=f*v+p*y+d*S,r[5]=f*m+p*_+d*M,r[8]=f*g+p*x+d*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,d=t*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return la("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(pd.makeScale(e,t)),this}rotate(e){return la("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(pd.makeRotation(-e)),this}translate(e,t){return la("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(pd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};af.prototype.isMatrix3=!0;var He=af,pd=new He,X0=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),j0=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function LM(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){return this.enabled!==!1&&r!==o&&r&&o&&(this.spaces[r].transfer==="srgb"&&(s.r=os(s.r),s.g=os(s.g),s.b=os(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer==="srgb"&&(s.r=Zr(s.r),s.g=Zr(s.g),s.b=Zr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?"linear":this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yh]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:X0,fromXYZ:j0,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[mi]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:X0,fromXYZ:j0,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var ot=LM();function os(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function Zr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Lr,Mc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Lr===void 0&&(Lr=Jr("canvas")),Lr.width=e.width,Lr.height=e.height;let s=Lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Lr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Jr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=255*os(r[o]/255);return n.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*os(t[n]/255)):t[n]=os(t[n]);return{data:t,width:e.width,height:e.height}}return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},NM=0,eo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:NM++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(fd(s[o].image)):r.push(fd(s[o]))}else r=fd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function fd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Mc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}var DM=0,md=new R,pn=class i extends Ci{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,s=1001,r=1006,o=1008,a=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:DM++}),this.uuid=us(),this.name="",this.source=new eo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(md).x}get height(){return this.source.getSize(md).y}get depth(){return this.source.getSize(md).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Oe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n:Oe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null,pn.DEFAULT_MAPPING=300,pn.DEFAULT_ANISOTROPY=1;var lf=class lf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+m)<.1&&Math.abs(c+p+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,S=(g+1)/2,M=(h+f)/4,T=(u+v)/4,P=(d+m)/4;return _>x&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=T/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=P/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=P/r),this.set(n,s,r,t),this}let y=Math.sqrt((m-d)*(m-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-d)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lf.prototype.isVector4=!0;var mt=lf,bc=class extends Ci{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new mt(0,0,e,t),this.scissorTest=!1,this.viewport=new mt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new eo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},On=class extends bc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},pa=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var wc=class extends pn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var rh=class rh{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,m)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=o,g[9]=a,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=f,g[3]=p,g[7]=d,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new rh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Nr.setFromMatrixColumn(e,0).length(),r=1/Nr.setFromMatrixColumn(e,1).length(),o=1/Nr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(FM,e,BM)}lookAt(e,t,n){let s=this.elements;return Nn.subVectors(e,t),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),Ms.crossVectors(n,Nn),Ms.lengthSq()===0&&(Math.abs(n.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),Ms.crossVectors(n,Nn)),Ms.normalize(),Xl.crossVectors(Nn,Ms),s[0]=Ms.x,s[4]=Xl.x,s[8]=Nn.x,s[1]=Ms.y,s[5]=Xl.y,s[9]=Nn.y,s[2]=Ms.z,s[6]=Xl.z,s[10]=Nn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],v=n[6],m=n[10],g=n[14],y=n[3],_=n[7],x=n[11],S=n[15],M=s[0],T=s[4],P=s[8],L=s[12],C=s[1],G=s[5],B=s[9],D=s[13],z=s[2],k=s[6],O=s[10],U=s[14],q=s[3],K=s[7],Z=s[11],pe=s[15];return r[0]=o*M+a*C+l*z+c*q,r[4]=o*T+a*G+l*k+c*K,r[8]=o*P+a*B+l*O+c*Z,r[12]=o*L+a*D+l*U+c*pe,r[1]=h*M+u*C+f*z+p*q,r[5]=h*T+u*G+f*k+p*K,r[9]=h*P+u*B+f*O+p*Z,r[13]=h*L+u*D+f*U+p*pe,r[2]=d*M+v*C+m*z+g*q,r[6]=d*T+v*G+m*k+g*K,r[10]=d*P+v*B+m*O+g*Z,r[14]=d*L+v*D+m*U+g*pe,r[3]=y*M+_*C+x*z+S*q,r[7]=y*T+_*G+x*k+S*K,r[11]=y*P+_*B+x*O+S*Z,r[15]=y*L+_*D+x*U+S*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],m=e[11],g=e[15],y=l*p-c*f,_=a*p-c*u,x=a*f-l*u,S=o*p-c*h,M=o*f-l*h,T=o*u-a*h;return t*(v*y-m*_+g*x)-n*(d*y-m*S+g*M)+s*(d*_-v*S+g*T)-r*(d*x-v*M+m*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],m=e[14],g=e[15],y=t*a-n*o,_=t*l-s*o,x=t*c-r*o,S=n*l-s*a,M=n*c-r*a,T=s*c-r*l,P=h*v-u*d,L=h*m-f*d,C=h*g-p*d,G=u*m-f*v,B=u*g-p*v,D=f*g-p*m,z=y*D-_*B+x*G+S*C-M*L+T*P;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return e[0]=(a*D-l*B+c*G)*k,e[1]=(s*B-n*D-r*G)*k,e[2]=(v*T-m*M+g*S)*k,e[3]=(f*M-u*T-p*S)*k,e[4]=(l*C-o*D-c*L)*k,e[5]=(t*D-s*C+r*L)*k,e[6]=(m*x-d*T-g*_)*k,e[7]=(h*T-f*x+p*_)*k,e[8]=(o*B-a*C+c*P)*k,e[9]=(n*C-t*B-r*P)*k,e[10]=(d*M-v*x+g*y)*k,e[11]=(u*x-h*M-p*y)*k,e[12]=(a*L-o*G-l*P)*k,e[13]=(t*G-n*L+s*P)*k,e[14]=(v*_-d*S-m*y)*k,e[15]=(h*S-u*_+f*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,d=r*u,v=o*h,m=o*u,g=a*u,y=l*c,_=l*h,x=l*u,S=n.x,M=n.y,T=n.z;return s[0]=(1-(v+g))*S,s[1]=(p+x)*S,s[2]=(d-_)*S,s[3]=0,s[4]=(p-x)*M,s[5]=(1-(f+g))*M,s[6]=(m+y)*M,s[7]=0,s[8]=(d+_)*T,s[9]=(m-y)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Nr.set(s[0],s[1],s[2]).length(),a=Nr.set(s[4],s[5],s[6]).length(),l=Nr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),li.copy(this);let c=1/o,h=1/a,u=1/l;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=u,li.elements[9]*=u,li.elements[10]*=u,t.setFromRotationMatrix(li),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===2e3)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-o/(o-r),v=-o*r/(o-r)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===2e3)d=-2/(o-r),v=-(o+r)/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);d=-1/(o-r),v=-r/(o-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};rh.prototype.isMatrix4=!0;var Ge=rh,Nr=new R,li=new Ge,FM=new R(0,0,0),BM=new R(1,1,1),Ms=new R,Xl=new R,Nn=new R,Y0=new Ge,$0=new wt,Un=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Y0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Y0,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return $0.setFromEuler(this),this.setFromQuaternion($0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Un.DEFAULT_ORDER="XYZ";var to=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},OM=0,Z0=new R,Dr=new wt,ts=new Ge,jl=new R,Ko=new R,UM=new R,zM=new wt,J0=new R(1,0,0),K0=new R(0,1,0),Q0=new R(0,0,1),eg={type:"added"},kM={type:"removed"},Fr={type:"childadded",child:null},gd={type:"childremoved",child:null},Bn=class i extends Ci{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:OM++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Un,n=new wt,s=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new He}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new to,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.multiply(Dr),this}rotateOnWorldAxis(e,t){return Dr.setFromAxisAngle(e,t),this.quaternion.premultiply(Dr),this}rotateX(e){return this.rotateOnAxis(J0,e)}rotateY(e){return this.rotateOnAxis(K0,e)}rotateZ(e){return this.rotateOnAxis(Q0,e)}translateOnAxis(e,t){return Z0.copy(e).applyQuaternion(this.quaternion),this.position.add(Z0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(J0,e)}translateY(e){return this.translateOnAxis(K0,e)}translateZ(e){return this.translateOnAxis(Q0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ts.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?jl.copy(e):jl.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ts.lookAt(Ko,jl,this.up):ts.lookAt(jl,Ko,this.up),this.quaternion.setFromRotationMatrix(ts),s&&(ts.extractRotation(s.matrixWorld),Dr.setFromRotationMatrix(ts),this.quaternion.premultiply(Dr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ze("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(eg),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null):ze("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(kM),gd.child=e,this.dispatchEvent(gd),gd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ts.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ts.multiply(e.parent.matrixWorld)),e.applyMatrix4(ts),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(eg),Fr.child=e,this.dispatchEvent(Fr),Fr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,UM),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,zM,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Bn.DEFAULT_UP=new R(0,1,0),Bn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ui=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},VM={type:"move"},no=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(VM)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ui;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},vv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Yl={h:0,s:0,l:0};function vd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var je=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=Zp(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vd(o,r,e+1/3),this.g=vd(o,r,e),this.b=vd(o,r,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Oe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=vv[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=os(e.r),this.g=os(e.g),this.b=os(e.b),this}copyLinearToSRGB(e){return this.r=Zr(e.r),this.g=Zr(e.g),this.b=Zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return ot.workingToColorSpace(dn.copy(this),e),65536*Math.round(et(255*dn.r,0,255))+256*Math.round(et(255*dn.g,0,255))+Math.round(et(255*dn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(dn.copy(this),t);let n=dn.r,s=dn.g,r=dn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(dn.copy(this),t),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e="srgb"){ot.workingToColorSpace(dn.copy(this),e);let t=dn.r,n=dn.g,s=dn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*s)})`}offsetHSL(e,t,n){return this.getHSL(bs),this.setHSL(bs.h+e,bs.s+t,bs.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(bs),e.getHSL(Yl);let n=ca(bs.h,Yl.h,t),s=ca(bs.s,Yl.s,t),r=ca(bs.l,Yl.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new je;je.NAMES=vv;var fa=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Un,this.environmentIntensity=1,this.environmentRotation=new Un,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ci=new R,ns=new R,yd=new R,is=new R,Br=new R,Or=new R,tg=new R,_d=new R,xd=new R,Sd=new R,Md=new mt,bd=new mt,wd=new mt,Ti=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),ci.subVectors(e,t),s.cross(ci);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){ci.subVectors(s,t),ns.subVectors(n,t),yd.subVectors(e,t);let o=ci.dot(ci),a=ci.dot(ns),l=ci.dot(yd),c=ns.dot(ns),h=ns.dot(yd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,is)!==null&&is.x>=0&&is.y>=0&&is.x+is.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,is)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,is.x),l.addScaledVector(o,is.y),l.addScaledVector(a,is.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Md.setScalar(0),bd.setScalar(0),wd.setScalar(0),Md.fromBufferAttribute(e,t),bd.fromBufferAttribute(e,n),wd.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Md,r.x),o.addScaledVector(bd,r.y),o.addScaledVector(wd,r.z),o}static isFrontFacing(e,t,n,s){return ci.subVectors(n,t),ns.subVectors(e,t),ci.cross(ns).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),ns.subVectors(this.a,this.b),.5*ci.cross(ns).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Br.subVectors(s,n),Or.subVectors(r,n),_d.subVectors(e,n);let l=Br.dot(_d),c=Or.dot(_d);if(l<=0&&c<=0)return t.copy(n);xd.subVectors(e,s);let h=Br.dot(xd),u=Or.dot(xd);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Br,o);Sd.subVectors(e,r);let p=Br.dot(Sd),d=Or.dot(Sd);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Or,a);let m=h*d-p*u;if(m<=0&&u-h>=0&&p-d>=0)return tg.subVectors(r,s),a=(u-h)/(u-h+(p-d)),t.copy(s).addScaledVector(tg,a);let g=1/(m+v+f);return o=v*g,a=f*g,t.copy(n).addScaledVector(Br,o).addScaledVector(Or,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Cn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(hi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(hi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=hi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,hi):hi.fromBufferAttribute(r,o),hi.applyMatrix4(e.matrixWorld),this.expandByPoint(hi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),$l.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),$l.copy(n.boundingBox)),$l.applyMatrix4(e.matrixWorld),this.union($l)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,hi),hi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Qo),Zl.subVectors(this.max,Qo),Ur.subVectors(e.a,Qo),zr.subVectors(e.b,Qo),kr.subVectors(e.c,Qo),ws.subVectors(zr,Ur),Es.subVectors(kr,zr),er.subVectors(Ur,kr);let t=[0,-ws.z,ws.y,0,-Es.z,Es.y,0,-er.z,er.y,ws.z,0,-ws.x,Es.z,0,-Es.x,er.z,0,-er.x,-ws.y,ws.x,0,-Es.y,Es.x,0,-er.y,er.x,0];return!!Ed(t,Ur,zr,kr,Zl)&&(t=[1,0,0,0,1,0,0,0,1],!!Ed(t,Ur,zr,kr,Zl)&&(Jl.crossVectors(ws,Es),t=[Jl.x,Jl.y,Jl.z],Ed(t,Ur,zr,kr,Zl)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,hi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(hi).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ss[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ss[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ss[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ss[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ss[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ss[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ss[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ss[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ss)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ss=[new R,new R,new R,new R,new R,new R,new R,new R],hi=new R,$l=new Cn,Ur=new R,zr=new R,kr=new R,ws=new R,Es=new R,er=new R,Qo=new R,Zl=new R,Jl=new R,tr=new R;function Ed(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){tr.fromArray(i,r);let a=s.x*Math.abs(tr.x)+s.y*Math.abs(tr.y)+s.z*Math.abs(tr.z),l=e.dot(tr),c=t.dot(tr),h=n.dot(tr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var BP=GM();function GM(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,s[l]=24,s[256|l]=24):(n[l]=31744,n[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}var Ht=new R,Kl=new de,HM=0,Xn=class extends Ci{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:HM++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?_h(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Kl.fromBufferAttribute(this,t),Kl.applyMatrix3(e),this.setXY(t,Kl.x,Kl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix3(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyMatrix4(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.applyNormalMatrix(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ht.fromBufferAttribute(this,t),Ht.transformDirection(e),this.setXYZ(t,Ht.x,Ht.y,Ht.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qp(e,this.array)}};var ma=class extends Xn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ga=class extends Xn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var De=class extends Xn{constructor(e,t,n){super(new Float32Array(e),t,n)}},WM=new Cn,ea=new R,Td=new R,jn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):WM.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ea.subVectors(e,this.center);let t=ea.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=.5*(n-this.radius);this.center.addScaledVector(ea,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Td.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ea.copy(e.center).add(Td)),this.expandByPoint(ea.copy(e.center).sub(Td))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},qM=0,qn=new Ge,Ad=new Bn,Vr=new R,Dn=new Cn,ta=new Cn,sn=new R,St=class i extends Ci{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qM++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(mM(e)?ga:ma)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return qn.makeRotationFromQuaternion(e),this.applyMatrix4(qn),this}rotateX(e){return qn.makeRotationX(e),this.applyMatrix4(qn),this}rotateY(e){return qn.makeRotationY(e),this.applyMatrix4(qn),this}rotateZ(e){return qn.makeRotationZ(e),this.applyMatrix4(qn),this}translate(e,t,n){return qn.makeTranslation(e,t,n),this.applyMatrix4(qn),this}scale(e,t,n){return qn.makeScale(e,t,n),this.applyMatrix4(qn),this}lookAt(e){return Ad.lookAt(e),Ad.updateMatrix(),this.applyMatrix4(Ad.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vr).negate(),this.translate(Vr.x,Vr.y,Vr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Cn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ze("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Dn.setFromBufferAttribute(r),this.morphTargetsRelative?(sn.addVectors(this.boundingBox.min,Dn.min),this.boundingBox.expandByPoint(sn),sn.addVectors(this.boundingBox.max,Dn.max),this.boundingBox.expandByPoint(sn)):(this.boundingBox.expandByPoint(Dn.min),this.boundingBox.expandByPoint(Dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ze('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new jn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ze("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(Dn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];ta.setFromBufferAttribute(a),this.morphTargetsRelative?(sn.addVectors(Dn.min,ta.min),Dn.expandByPoint(sn),sn.addVectors(Dn.max,ta.max),Dn.expandByPoint(sn)):(Dn.expandByPoint(ta.min),Dn.expandByPoint(ta.max))}Dn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)sn.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(sn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)sn.fromBufferAttribute(a,c),l&&(Vr.fromBufferAttribute(e,c),sn.add(Vr)),s=Math.max(s,n.distanceToSquared(sn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ze('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void ze("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");o!==void 0&&o.count===n.count||(o=new Xn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new R,l[L]=new R;let h=new R,u=new R,f=new R,p=new de,d=new de,v=new de,m=new R,g=new R;function y(L,C,G){c[L]=c[C]=c[G]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,C),f.fromBufferAttribute(n,G),p.fromBufferAttribute(r,L),d.fromBufferAttribute(r,C),v.fromBufferAttribute(r,G),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let B=1/(d.x*v.y-v.x*d.y);isFinite(B)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(B),g.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(B),a[L].add(m),a[C].add(m),a[G].add(m),l[L].add(g),l[C].add(g),l[G].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,C=_.length;L<C;++L){let G=_[L],B=G.start;for(let D=B,z=B+G.count;D<z;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new R,S=new R,M=new R,T=new R;function P(L){M.fromBufferAttribute(s,L),T.copy(M);let C=a[L];x.copy(C),x.sub(M.multiplyScalar(M.dot(C))).normalize(),S.crossVectors(T,C);let G=S.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,G)}for(let L=0,C=n.count;L<C;++L)c[L]&&P(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)sn.fromBufferAttribute(e,t),sn.normalize(),e.setXYZ(t,sn.x,sn.y,sn.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,m=l.length;v<m;v++){p=a.isInterleavedBufferAttribute?l[v]*a.data.stride+a.offset:l[v]*h;for(let g=0;g<h;g++)f[d++]=c[p++]}return new Xn(f,h,u)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=e(s[a],n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=e(c[h],n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ec=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=us()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ng(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ng(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ng(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=us()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Sn=new R,va=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?_h(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyMatrix4(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.applyNormalMatrix(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Sn.fromBufferAttribute(this,t),Sn.transformDirection(e),this.setXYZ(t,Sn.x,Sn.y,Sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){da("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Xn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){da("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Qp(e,this.data.array)}},Cd=new R,XM=new R,jM=new He,An=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Cd.subVectors(n,t).cross(XM.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Cd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||jM.getNormalMatrix(e),s=this.coplanarPoint(Cd).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gr,YM=0,as=class extends Ci{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:YM++}),this.uuid=us(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Oe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n:Oe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new An().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},io=class extends as{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new je(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},na=new R,Hr=new R,Wr=new R,qr=new de,ia=new de,yv=new Ge,Ql=new R,sa=new R,ec=new R,ig=new de,Rd=new de,sg=new de,ya=class extends Bn{constructor(e=new io){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new St;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ec(t,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new va(n,3,0,!1)),Gr.setAttribute("uv",new va(n,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ze('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hr.setFromMatrixScale(this.matrixWorld),yv.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hr.multiplyScalar(-Wr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;tc(Ql.set(-.5,-.5,0),Wr,o,Hr,s,r),tc(sa.set(.5,-.5,0),Wr,o,Hr,s,r),tc(ec.set(.5,.5,0),Wr,o,Hr,s,r),ig.set(0,0),Rd.set(1,0),sg.set(1,1);let a=e.ray.intersectTriangle(Ql,sa,ec,!1,na);if(a===null&&(tc(sa.set(-.5,.5,0),Wr,o,Hr,s,r),Rd.set(0,1),a=e.ray.intersectTriangle(Ql,ec,sa,!1,na),a===null))return;let l=e.ray.origin.distanceTo(na);l<e.near||l>e.far||t.push({distance:l,point:na.clone(),uv:Ti.getInterpolation(na,Ql,sa,ec,ig,Rd,sg,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function tc(i,e,t,n,s,r){qr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ia.x=r*qr.x-s*qr.y,ia.y=s*qr.x+r*qr.y):ia.copy(qr),i.copy(e),i.x+=ia.x,i.y+=ia.y,i.applyMatrix4(yv)}var OP=new R,UP=new R;var rs=new R,Pd=new R,nc=new R,ic=new R,Rs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rs.copy(this.origin).addScaledVector(this.direction,t),rs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Pd.copy(e).add(t).multiplyScalar(.5),nc.copy(t).sub(e).normalize(),ic.copy(this.origin).sub(Pd);let r=.5*e.distanceTo(t),o=-this.direction.dot(nc),a=ic.dot(this.direction),l=-ic.dot(nc),c=ic.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Pd).addScaledVector(nc,f),p}intersectSphere(e,t){if(e.radius<0)return null;rs.subVectors(e.center,this.origin);let n=rs.dot(this.direction),s=rs.dot(rs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s?null:((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s?null:((a>n||n!=n)&&(n=a),(l<s||s!=s)&&(s=l),s<0?null:this.at(n>=0?n:s,t)))}intersectsBox(e){return this.intersectBox(e,rs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,p=e.z-o.z,d=t.x-o.x,v=t.y-o.y,m=t.z-o.z,g=n.x-o.x,y=n.y-o.y,_=n.z-o.z,x=Math.abs(l),S=Math.abs(c),M=Math.abs(h),T,P,L,C,G,B,D,z,k,O,U,q;if(x>=S&&x>=M?(L=l,B=u,k=d,q=g,l>=0?(T=c,P=h,C=f,G=p,D=v,z=m,O=y,U=_):(T=h,P=c,C=p,G=f,D=m,z=v,O=_,U=y)):S>=M?(L=c,B=f,k=v,q=y,c>=0?(T=h,P=l,C=p,G=u,D=m,z=d,O=_,U=g):(T=l,P=h,C=u,G=p,D=d,z=m,O=g,U=_)):(L=h,B=p,k=m,q=_,h>=0?(T=l,P=c,C=u,G=f,D=d,z=v,O=g,U=y):(T=c,P=l,C=f,G=u,D=v,z=d,O=y,U=g)),L===0)return null;let K=T/L,Z=P/L,pe=C-K*B,H=G-Z*B,ue=D-K*k,fe=z-Z*k,ae=O-K*q,me=U-Z*q,ce=ae*fe-me*ue,xe=pe*me-H*ae,ye=ue*H-fe*pe;if(s){if(ce<0||xe<0||ye<0)return null}else if((ce<0||xe<0||ye<0)&&(ce>0||xe>0||ye>0))return null;let ne=ce+xe+ye;if(ne===0)return null;let Y=1/L*(ce*B+xe*k+ye*q);return(ne>0?Y<0:Y>0)?null:this.at(Y/ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rn=class extends as{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Un,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rg=new Ge,nr=new Rs,sc=new jn,og=new R,rc=new R,oc=new R,ac=new R,Id=new R,lc=new R,ag=new R,cc=new R,Ut=class extends Bn{constructor(e=new St,t=new rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){lc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(Id.fromBufferAttribute(u,e),o?lc.addScaledVector(Id,h):lc.addScaledVector(Id.sub(t),h))}t.add(lc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),sc.copy(n.boundingSphere),sc.applyMatrix4(r),nr.copy(e.ray).recast(e.near),sc.containsPoint(nr.origin)===!1&&(nr.intersectSphere(sc,og)===null||nr.origin.distanceToSquared(og)>(e.far-e.near)**2))return;rg.copy(r).invert(),nr.copy(e.ray).applyMatrix4(rg),n.boundingBox!==null&&nr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,nr)}}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex];for(let y=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));y<_;y+=3)s=hc(this,g,e,n,c,h,u,a.getX(y),a.getX(y+1),a.getX(y+2)),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);d<v;d+=3)s=hc(this,o,e,n,c,h,u,a.getX(d),a.getX(d+1),a.getX(d+2)),s&&(s.faceIndex=Math.floor(d/3),t.push(s));else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let m=f[d],g=o[m.materialIndex];for(let y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));y<_;y+=3)s=hc(this,g,e,n,c,h,u,y,y+1,y+2),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);d<v;d+=3)s=hc(this,o,e,n,c,h,u,d,d+1,d+2),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}};function $M(i,e,t,n,s,r,o,a){let l;if(l=e.side===1?n.intersectTriangle(o,r,s,!0,a):n.intersectTriangle(s,r,o,e.side===0,a),l===null)return null;cc.copy(a),cc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(cc);return c<t.near||c>t.far?null:{distance:c,point:cc.clone(),object:i}}function hc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,rc),i.getVertexPosition(l,oc),i.getVertexPosition(c,ac);let h=$M(i,e,t,n,rc,oc,ac,ag);if(h){let u=new R;Ti.getBarycoord(ag,rc,oc,ac,u),s&&(h.uv=Ti.getInterpolatedAttribute(s,a,l,c,u,new de)),r&&(h.uv1=Ti.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=Ti.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new R,materialIndex:0};Ti.getNormal(rc,oc,ac,f.normal),h.face=f,h.barycoord=u}return h}var zP=new mt,kP=new mt,VP=new mt,GP=new mt,HP=new Ge,WP=new R,qP=new jn,XP=new Ge,jP=new Rs;var _a=class extends pn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=1003,h=1003,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},YP=new Ge,$P=new Ge;var xa=class extends Xn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Xr=new Ge,lg=new Ge,uc=[],cg=new Cn,ZM=new Ge,ra=new Ut,oa=new jn,di=class extends Ut{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new xa(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,ZM)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Cn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),cg.copy(e.boundingBox).applyMatrix4(Xr),this.boundingBox.union(cg)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new jn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Xr),oa.copy(e.boundingSphere).applyMatrix4(Xr),this.boundingSphere.union(oa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),oa.copy(this.boundingSphere),oa.applyMatrix4(n),e.ray.intersectsSphere(oa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Xr),lg.multiplyMatrices(n,Xr),ra.matrixWorld=lg,ra.raycast(e,uc);for(let o=0,a=uc.length;o<a;o++){let l=uc[o];l.instanceId=r,l.object=this,t.push(l)}uc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new xa(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new _a(new Float32Array(s*this.count),s,this.count,1028,1015));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ir=new jn,JM=new de(.5,.5),dc=new R,Ps=class{constructor(e=new An,t=new An,n=new An,s=new An,r=new An,o=new An){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],m=r[10],g=r[11],y=r[12],_=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,g-d,S-y).normalize(),s[1].setComponents(c+o,p+h,g+d,S+y).normalize(),s[2].setComponents(c+a,p+u,g+v,S+_).normalize(),s[3].setComponents(c-a,p-u,g-v,S-_).normalize(),n)s[4].setComponents(l,f,m,x).normalize(),s[5].setComponents(c-l,p-f,g-m,S-x).normalize();else if(s[4].setComponents(c-l,p-f,g-m,S-x).normalize(),t===2e3)s[5].setComponents(c+l,p+f,g+m,S+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(l,f,m,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ir.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ir.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ir)}intersectsSprite(e){ir.center.set(0,0,0);let t=JM.distanceTo(e.center);return ir.radius=.7071067811865476+t,ir.applyMatrix4(e.matrixWorld),this.intersectsSphere(ir)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(dc.x=s.normal.x>0?e.max.x:e.min.x,dc.y=s.normal.y>0?e.max.y:e.min.y,dc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(dc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},hg=new Ge,Sa=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];hg.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ps),n[s].setFromProjectionMatrix(hg,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ps),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Bd=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},ZP=new Ge,JP=new je(1,1,1),KP=new Ps,QP=new Sa,eI=new Cn,tI=new jn,nI=new R,iI=new R,sI=new R,rI=new R,oI=new Bd,aI=new Ut;var lI=new R,cI=new R,hI=new Ge,uI=new Rs,dI=new jn,pI=new R,fI=new R;var mI=new R,gI=new R;var vI=new Ge,yI=new Rs,_I=new jn,xI=new R;var Ma=class extends pn{constructor(e=[],t=301,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ri=class extends pn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ls=class extends pn{constructor(e,t,n=1014,s,r,o,a=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new eo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ba=class extends ls{constructor(e,t=1014,n=301,s,r,o=1003,a=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},wa=class extends pn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Yn=class i extends St{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;function d(v,m,g,y,_,x,S,M,T,P,L){let C=x/T,G=S/P,B=x/2,D=S/2,z=M/2,k=T+1,O=P+1,U=0,q=0,K=new R;for(let Z=0;Z<O;Z++){let pe=Z*G-D;for(let H=0;H<k;H++){let ue=H*C-B;K[v]=ue*y,K[m]=pe*_,K[g]=z,c.push(K.x,K.y,K.z),K[v]=0,K[m]=0,K[g]=M>0?1:-1,h.push(K.x,K.y,K.z),u.push(H/T),u.push(1-Z/P),U+=1}}for(let Z=0;Z<P;Z++)for(let pe=0;pe<T;pe++){let H=f+pe+k*Z,ue=f+pe+k*(Z+1),fe=f+(pe+1)+k*(Z+1),ae=f+(pe+1)+k*Z;l.push(H,ue,ae),l.push(ue,fe,ae),q+=6}a.addGroup(p,q,L),p+=q,f+=U}d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Tc=class i extends St{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,d=2*n+r,v=s+1,m=new R,g=new R;for(let y=0;y<=d;y++){let _=0,x=0,S=0,M=0;if(y<=n){let L=y/n,C=L*Math.PI/2;x=-h-e*Math.cos(C),S=e*Math.sin(C),M=-e*Math.cos(C),_=L*u}else if(y<=n+r){let L=(y-n)/r;x=L*t-h,S=e,M=0,_=u+L*f}else{let L=(y-n-r)/n,C=L*Math.PI/2;x=h+e*Math.sin(C),S=e*Math.cos(C),M=e*Math.sin(C),_=u+f+L*u}let T=Math.max(0,Math.min(1,_/p)),P=0;y===0?P=.5/s:y===d&&(P=-.5/s);for(let L=0;L<=s;L++){let C=L/s,G=C*Math.PI*2,B=Math.sin(G),D=Math.cos(G);g.x=-S*D,g.y=x,g.z=S*B,a.push(g.x,g.y,g.z),m.set(-S*D,M,S*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+P,T)}if(y>0){let L=(y-1)*v;for(let C=0;C<s;C++){let G=L+C,B=L+C+1,D=y*v+C,z=y*v+C+1;o.push(G,B,D),o.push(B,z,D)}}}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},sr=class i extends St{constructor(e=1,t=32,n=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},bn=class i extends St{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],m=n/2,g=0;function y(_){let x=d,S=new de,M=new R,T=0,P=_===!0?e:t,L=_===!0?1:-1;for(let G=1;G<=s;G++)u.push(0,m*L,0),f.push(0,L,0),p.push(.5,.5),d++;let C=d;for(let G=0;G<=s;G++){let B=G/s*l+a,D=Math.cos(B),z=Math.sin(B);M.x=P*z,M.y=m*L,M.z=P*D,u.push(M.x,M.y,M.z),f.push(0,L,0),S.x=.5*D+.5,S.y=.5*z*L+.5,p.push(S.x,S.y),d++}for(let G=0;G<s;G++){let B=x+G,D=C+G;_===!0?h.push(D,D+1,B):h.push(D+1,D,B),T+=3}c.addGroup(g,T,_===!0?1:2),g+=T}(function(){let _=new R,x=new R,S=0,M=(t-e)/n;for(let T=0;T<=r;T++){let P=[],L=T/r,C=L*(t-e)+e;for(let G=0;G<=s;G++){let B=G/s,D=B*l+a,z=Math.sin(D),k=Math.cos(D);x.x=C*z,x.y=-L*n+m,x.z=C*k,u.push(x.x,x.y,x.z),_.set(z,M,k).normalize(),f.push(_.x,_.y,_.z),p.push(B,1-L),P.push(d++)}v.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let L=v[P][T],C=v[P+1][T],G=v[P+1][T+1],B=v[P][T+1];(e>0||P!==0)&&(h.push(L,C,B),S+=3),(t>0||P!==r-1)&&(h.push(C,G,B),S+=3)}c.addGroup(g,S,0),g+=S})(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Ac=class i extends bn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=2*Math.PI){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Is=class i extends St{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];function a(p,d,v,m){let g=m+1,y=[];for(let _=0;_<=g;_++){y[_]=[];let x=p.clone().lerp(v,_/g),S=d.clone().lerp(v,_/g),M=g-_;for(let T=0;T<=M;T++)y[_][T]=T===0&&_===g?x:x.clone().lerp(S,T/M)}for(let _=0;_<g;_++)for(let x=0;x<2*(g-_)-1;x++){let S=Math.floor(x/2);x%2==0?(l(y[_][S+1]),l(y[_+1][S]),l(y[_][S])):(l(y[_][S+1]),l(y[_+1][S+1]),l(y[_+1][S]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,d){let v=3*p;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function h(p,d,v,m){m<0&&p.x===1&&(o[d]=p.x-1),v.x===0&&v.z===0&&(o[d]=m/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new R,v=new R,m=new R;for(let g=0;g<t.length;g+=3)c(t[g+0],d),c(t[g+1],v),c(t[g+2],m),a(d,v,m,p)})(s),(function(p){let d=new R;for(let v=0;v<r.length;v+=3)d.x=r[v+0],d.y=r[v+1],d.z=r[v+2],d.normalize().multiplyScalar(p),r[v+0]=d.x,r[v+1]=d.y,r[v+2]=d.z})(n),(function(){let p=new R;for(let d=0;d<r.length;d+=3){p.x=r[d+0],p.y=r[d+1],p.z=r[d+2];let v=u(p)/2/Math.PI+.5,m=f(p)/Math.PI+.5;o.push(v,1-m)}(function(){let d=new R,v=new R,m=new R,g=new R,y=new de,_=new de,x=new de;for(let S=0,M=0;S<r.length;S+=9,M+=6){d.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),m.set(r[S+6],r[S+7],r[S+8]),y.set(o[M+0],o[M+1]),_.set(o[M+2],o[M+3]),x.set(o[M+4],o[M+5]),g.copy(d).add(v).add(m).divideScalar(3);let T=u(g);h(y,M+0,d,T),h(_,M+2,v,T),h(x,M+4,m,T)}})(),(function(){for(let d=0;d<o.length;d+=6){let v=o[d+0],m=o[d+2],g=o[d+4],y=Math.max(v,m,g),_=Math.min(v,m,g);y>.9&&_<.1&&(v<.2&&(o[d+0]+=1),m<.2&&(o[d+2]+=1),g<.2&&(o[d+4]+=1))}})()})(),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(r.slice(),3)),this.setAttribute("uv",new De(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Cc=class i extends Is{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},pc=new R,fc=new R,Ld=new R,mc=new Ti,Rc=class extends St{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos($r*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){o?(c[0]=o.getX(d),c[1]=o.getX(d+1),c[2]=o.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:m,c:g}=mc;if(v.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),g.fromBufferAttribute(a,c[2]),mc.getNormal(Ld),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let _=(y+1)%3,x=u[y],S=u[_],M=mc[h[y]],T=mc[h[_]],P=`${x}_${S}`,L=`${S}_${x}`,C=f.get(L);C?(Ld.dot(C.normal)<=r&&(p.push(M.x,M.y,M.z),p.push(T.x,T.y,T.z)),f.set(L,null)):f.has(P)||f.set(P,{index0:c[y],index1:c[_],normal:Ld.clone()})}}for(let d of f.values())if(d){let{index0:v,index1:m}=d;pc.fromBufferAttribute(a,v),fc.fromBufferAttribute(a,m),p.push(pc.x,pc.y,pc.z),p.push(fc.x,fc.y,fc.z)}this.setAttribute("position",new De(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},zn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Oe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;o=t||e*n[r-1];let a,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),a=n[s]-o,a<0)l=s+1;else{if(!(a>0)){c=s;break}c=s-1}if(s=c,n[s]===o)return s/(r-1);let h=n[s];return(s+(o-h)/(n[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],o=[],a=new R,l=new Ge;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(et(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(et(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},so=class extends zn{constructor(e=0,t=0,n=1,s=1,r=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=o?0:s),this.aClockwise!==!0||o||(r===s?r=-s:r-=s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Pc=class extends so{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r;return i+e*r+t*o+n*(o*r)}}}var ug=new R,dg=new R,Nd=new ef,Dd=new ef,Fd=new ef,Ic=class extends zn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?a=s[(c-1)%r]:(dg.subVectors(s[0],s[1]).add(s[0]),a=dg);let u=s[c%r],f=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(ug.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=ug),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(a.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),m=Math.pow(f.distanceToSquared(l),p);v<1e-4&&(v=1),d<1e-4&&(d=v),m<1e-4&&(m=v),Nd.initNonuniformCatmullRom(a.x,u.x,f.x,l.x,d,v,m),Dd.initNonuniformCatmullRom(a.y,u.y,f.y,l.y,d,v,m),Fd.initNonuniformCatmullRom(a.z,u.z,f.z,l.z,d,v,m)}else this.curveType==="catmullrom"&&(Nd.initCatmullRom(a.x,u.x,f.x,l.x,this.tension),Dd.initCatmullRom(a.y,u.y,f.y,l.y,this.tension),Fd.initCatmullRom(a.z,u.z,f.z,l.z,this.tension));return n.set(Nd.calc(h),Dd.calc(h),Fd.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function pg(i,e,t,n,s){let r=.5*(n-e),o=.5*(s-t),a=i*i;return(2*t-2*n+r+o)*(i*a)+(-3*t+3*n-2*r-o)*a+r*i+t}function KM(i,e){let t=1-i;return t*t*e}function QM(i,e){return 2*(1-i)*i*e}function eb(i,e){return i*i*e}function ha(i,e,t,n){return KM(i,e)+QM(i,t)+eb(i,n)}function tb(i,e){let t=1-i;return t*t*t*e}function nb(i,e){let t=1-i;return 3*t*t*i*e}function ib(i,e){return 3*(1-i)*i*i*e}function sb(i,e){return i*i*i*e}function ua(i,e,t,n,s){return tb(i,e)+nb(i,t)+ib(i,n)+sb(i,s)}var Ea=class extends zn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ua(e,s.x,r.x,o.x,a.x),ua(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Lc=class extends zn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ua(e,s.x,r.x,o.x,a.x),ua(e,s.y,r.y,o.y,a.y),ua(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ta=class extends zn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Nc=class extends zn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends zn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ha(e,s.x,r.x,o.x),ha(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends zn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(ha(e,s.x,r.x,o.x),ha(e,s.y,r.y,o.y),ha(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends zn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(pg(a,l.x,c.x,h.x,u.x),pg(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Dc=Object.freeze({__proto__:null,ArcCurve:Pc,CatmullRomCurve3:Ic,CubicBezierCurve:Ea,CubicBezierCurve3:Lc,EllipseCurve:so,LineCurve:Ta,LineCurve3:Nc,QuadraticBezierCurve:Aa,QuadraticBezierCurve3:Ca,SplineCurve:Ra}),Fc=class extends zn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Dc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Dc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Pa=class extends Fc{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ta(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Aa(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ea(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ra(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new so(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},pi=class extends Pa{constructor(e){super(e),this.uuid=us(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Pa().fromJSON(s))}return this}};function rb(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=_v(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=hb(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let p=i[f],d=i[f+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Ia(r,o,t,a,l,c,0),o}function _v(i,e,t,n,s){let r;if(s===Sb(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=fg(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=fg(o/n|0,i[o],i[o+1],r);return r&&ro(r,r.next)&&(Na(r),r=r.next),r}function rr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!ro(n,n.next)&&Nt(n.prev,n,n.next)!==0)n=n.next;else{if(Na(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Ia(i,e,t,n,s,r,o){if(!i)return;!o&&r&&mb(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?ab(i,n,s,r):ob(i))e.push(l.i,i.i,c.i),Na(i),i=c.next,a=c.next;else if((i=c)===a){o?o===1?Ia(i=lb(rr(i),e),e,t,n,s,r,2):o===2&&cb(i,e,t,n,s,r):Ia(rr(i),e,t,n,s,r,1);break}}}function ob(i){let e=i.prev,t=i,n=i.next;if(Nt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&aa(s,a,r,l,o,c,d.x,d.y)&&Nt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function ab(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Nt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(h,u,f),v=Math.max(a,l,c),m=Math.max(h,u,f),g=Od(p,d,e,t,n),y=Od(v,m,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=g&&x&&x.z<=y;){if(_.x>=p&&_.x<=v&&_.y>=d&&_.y<=m&&_!==s&&_!==o&&aa(a,h,l,u,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=v&&x.y>=d&&x.y<=m&&x!==s&&x!==o&&aa(a,h,l,u,c,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=g;){if(_.x>=p&&_.x<=v&&_.y>=d&&_.y<=m&&_!==s&&_!==o&&aa(a,h,l,u,c,f,_.x,_.y)&&Nt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=d&&x.y<=m&&x!==s&&x!==o&&aa(a,h,l,u,c,f,x.x,x.y)&&Nt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function lb(i,e){let t=i;do{let n=t.prev,s=t.next.next;!ro(n,s)&&Sv(n,t,t.next,s)&&La(n,s)&&La(s,n)&&(e.push(n.i,t.i,s.i),Na(t),Na(t.next),t=i=s),t=t.next}while(t!==i);return rr(t)}function cb(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&yb(o,a)){let l=Mv(o,a);return o=rr(o,o.next),l=rr(l,l.next),Ia(o,e,t,n,s,r,0),void Ia(l,e,t,n,s,r,0)}a=a.next}o=o.next}while(o!==i)}function hb(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=_v(i,e[r]*n,r<o-1?e[r+1]*n:i.length,n,!1);a===a.next&&(a.steiner=!0),s.push(vb(a))}s.sort(ub);for(let r=0;r<s.length;r++)t=db(s[r],t);return t}function ub(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function db(i,e){let t=pb(i,e);if(!t)return e;let n=Mv(t,i);return rr(n,n.next),rr(t,t.next)}function pb(i,e){let t=e,n=i.x,s=i.y,r,o=-1/0;if(ro(i,t))return t;do{if(ro(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>o&&(o=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&xv(s<c?n:o,s,l,c,s<c?o:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);La(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&fb(r,t)))&&(r=t,h=u)}t=t.next}while(t!==a);return r}function fb(i,e){return Nt(i.prev,i,e.prev)<0&&Nt(e.next,i,i.next)<0}function mb(i,e,t,n){let s=i;do s.z===0&&(s.z=Od(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,gb(s)}function gb(i){let e,t=1;do{let n,s=i;i=null;let r=null;for(e=0;s;){e++;let o=s,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||s.z<=o.z)?(n=s,s=s.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:i=n,n.prevZ=r,r=n;s=o}r.nextZ=null,t*=2}while(e>1);return i}function Od(i,e,t,n,s){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*s|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function vb(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function xv(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function aa(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&xv(i,e,t,n,s,r,o,a)}function yb(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!_b(i,e)&&(La(i,e)&&La(e,i)&&xb(i,e)&&(Nt(i.prev,i,e.prev)||Nt(i,e.prev,e))||ro(i,e)&&Nt(i.prev,i,i.next)>0&&Nt(e.prev,e,e.next)>0)}function Nt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function ro(i,e){return i.x===e.x&&i.y===e.y}function Sv(i,e,t,n){let s=vc(Nt(i,e,t)),r=vc(Nt(i,e,n)),o=vc(Nt(t,n,i)),a=vc(Nt(t,n,e));return s!==r&&o!==a||!(s!==0||!gc(i,t,e))||!(r!==0||!gc(i,n,e))||!(o!==0||!gc(t,i,n))||!(a!==0||!gc(t,e,n))}function gc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function vc(i){return i>0?1:i<0?-1:0}function _b(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Sv(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function La(i,e){return Nt(i.prev,i,i.next)<0?Nt(i,e,i.next)>=0&&Nt(i,i.prev,e)>=0:Nt(i,e,i.prev)<0||Nt(i,i.next,e)<0}function xb(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Mv(i,e){let t=Ud(i.i,i.x,i.y),n=Ud(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function fg(i,e,t,n){let s=Ud(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Na(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Ud(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Sb(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var zd=class{static triangulate(e,t,n=2){return rb(e,t,n)}},Ai=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];mg(e),gg(n,e);let o=e.length;t.forEach(mg);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,gg(n,t[l]);let a=zd.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function mg(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function gg(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Ls=class i extends St{constructor(e=new pi([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Mb,_,x,S,M,T,P=!1;if(g){_=g.getSpacedPoints(h),P=!0,f=!1;let Y=!!g.isCatmullRomCurve3&&g.closed;x=g.computeFrenetFrames(h,Y),S=new R,M=new R,T=new R}f||(m=0,p=0,d=0,v=0);let L=a.extractPoints(c),C=L.shape,G=L.holes;if(!Ai.isClockWise(C)){C=C.reverse();for(let Y=0,se=G.length;Y<se;Y++){let I=G[Y];Ai.isClockWise(I)&&(G[Y]=I.reverse())}}function B(Y){let se=10000000000000001e-36,I=Y[0];for(let te=1;te<=Y.length;te++){let E=te%Y.length,b=Y[E],N=b.x-I.x,j=b.y-I.y,X=N*N+j*j,Q=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(I.x),Math.abs(I.y));X<=se*Q*Q?(Y.splice(E,1),te--):I=b}}B(C),G.forEach(B);let D=G.length,z=C;for(let Y=0;Y<D;Y++){let se=G[Y];C=C.concat(se)}function k(Y,se,I){return se||ze("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(se,I)}let O=C.length;function U(Y,se,I){let te,E,b,N=Y.x-se.x,j=Y.y-se.y,X=I.x-Y.x,Q=I.y-Y.y,oe=N*N+j*j,F=N*Q-j*X;if(Math.abs(F)>Number.EPSILON){let re=Math.sqrt(oe),ve=Math.sqrt(X*X+Q*Q),Me=se.x-j/re,he=se.y+N/re,qe=((I.x-Q/ve-Me)*Q-(I.y+X/ve-he)*X)/(N*Q-j*X);te=Me+N*qe-Y.x,E=he+j*qe-Y.y;let we=te*te+E*E;if(we<=2)return new de(te,E);b=Math.sqrt(we/2)}else{let re=!1;N>Number.EPSILON?X>Number.EPSILON&&(re=!0):N<-Number.EPSILON?X<-Number.EPSILON&&(re=!0):Math.sign(j)===Math.sign(Q)&&(re=!0),re?(te=-j,E=N,b=Math.sqrt(oe)):(te=N,E=j,b=Math.sqrt(oe/2))}return new de(te/b,E/b)}let q=[];for(let Y=0,se=z.length,I=se-1,te=Y+1;Y<se;Y++,I++,te++)I===se&&(I=0),te===se&&(te=0),q[Y]=U(z[Y],z[I],z[te]);let K=[],Z,pe,H=q.concat();for(let Y=0,se=D;Y<se;Y++){let I=G[Y];Z=[];for(let te=0,E=I.length,b=E-1,N=te+1;te<E;te++,b++,N++)b===E&&(b=0),N===E&&(N=0),Z[te]=U(I[te],I[b],I[N]);K.push(Z),H=H.concat(Z)}if(m===0)pe=Ai.triangulateShape(z,G);else{let Y=[],se=[];for(let I=0;I<m;I++){let te=I/m,E=p*Math.cos(te*Math.PI/2),b=d*Math.sin(te*Math.PI/2)+v;for(let N=0,j=z.length;N<j;N++){let X=k(z[N],q[N],b);me(X.x,X.y,-E),te===0&&Y.push(X)}for(let N=0,j=D;N<j;N++){let X=G[N];Z=K[N];let Q=[];for(let oe=0,F=X.length;oe<F;oe++){let re=k(X[oe],Z[oe],b);me(re.x,re.y,-E),te===0&&Q.push(re)}te===0&&se.push(Q)}}pe=Ai.triangulateShape(Y,se)}let ue=pe.length,fe=d+v;for(let Y=0;Y<O;Y++){let se=f?k(C[Y],H[Y],fe):C[Y];P?(M.copy(x.normals[0]).multiplyScalar(se.x),S.copy(x.binormals[0]).multiplyScalar(se.y),T.copy(_[0]).add(M).add(S),me(T.x,T.y,T.z)):me(se.x,se.y,0)}for(let Y=1;Y<=h;Y++)for(let se=0;se<O;se++){let I=f?k(C[se],H[se],fe):C[se];P?(M.copy(x.normals[Y]).multiplyScalar(I.x),S.copy(x.binormals[Y]).multiplyScalar(I.y),T.copy(_[Y]).add(M).add(S),me(T.x,T.y,T.z)):me(I.x,I.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let se=Y/m,I=p*Math.cos(se*Math.PI/2),te=d*Math.sin(se*Math.PI/2)+v;for(let E=0,b=z.length;E<b;E++){let N=k(z[E],q[E],te);me(N.x,N.y,u+I)}for(let E=0,b=G.length;E<b;E++){let N=G[E];Z=K[E];for(let j=0,X=N.length;j<X;j++){let Q=k(N[j],Z[j],te);P?me(Q.x,Q.y+_[h-1].y,_[h-1].x+I):me(Q.x,Q.y,u+I)}}}function ae(Y,se){let I=Y.length;for(;--I>=0;){let te=I,E=I-1;E<0&&(E=Y.length-1);for(let b=0,N=h+2*m;b<N;b++){let j=O*b,X=O*(b+1);xe(se+te+j,se+E+j,se+E+X,se+te+X)}}}function me(Y,se,I){l.push(Y),l.push(se),l.push(I)}function ce(Y,se,I){ye(Y),ye(se),ye(I);let te=s.length/3,E=y.generateTopUV(n,s,te-3,te-2,te-1);ne(E[0]),ne(E[1]),ne(E[2])}function xe(Y,se,I,te){ye(Y),ye(se),ye(te),ye(se),ye(I),ye(te);let E=s.length/3,b=y.generateSideWallUV(n,s,E-6,E-3,E-2,E-1);ne(b[0]),ne(b[1]),ne(b[3]),ne(b[1]),ne(b[2]),ne(b[3])}function ye(Y){s.push(l[3*Y+0]),s.push(l[3*Y+1]),s.push(l[3*Y+2])}function ne(Y){r.push(Y.x),r.push(Y.y)}(function(){let Y=s.length/3;if(f){let se=0,I=O*se;for(let te=0;te<ue;te++){let E=pe[te];ce(E[2]+I,E[1]+I,E[0]+I)}se=h+2*m,I=O*se;for(let te=0;te<ue;te++){let E=pe[te];ce(E[0]+I,E[1]+I,E[2]+I)}}else{for(let se=0;se<ue;se++){let I=pe[se];ce(I[2],I[1],I[0])}for(let se=0;se<ue;se++){let I=pe[se];ce(I[0]+O*h,I[1]+O*h,I[2]+O*h)}}n.addGroup(Y,s.length/3-Y,0)})(),(function(){let Y=s.length/3,se=0;ae(z,se),se+=z.length;for(let I=0,te=G.length;I<te;I++){let E=G[I];ae(E,se),se+=E.length}n.addGroup(Y,s.length/3-Y,1)})()}this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return bb(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Dc[s.type]().fromJSON(s)),new i(n,e.options)}},Mb={generateTopUV:function(i,e,t,n,s){let r=e[3*t],o=e[3*t+1],a=e[3*n],l=e[3*n+1],c=e[3*s],h=e[3*s+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],f=e[3*s],p=e[3*s+1],d=e[3*s+2],v=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(f,1-d),new de(v,1-g)]:[new de(a,1-l),new de(h,1-u),new de(p,1-d),new de(m,1-g)]}};function bb(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Bc=class i extends Is{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Oc=class i extends St{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,2*Math.PI);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,f=new de,p=new R,d=new R,v=new R,m=0,g=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-m,p.z=0*g,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,g=e[y+1].y-e[y].y,p.x=1*g,p.y=-m,p.z=0*g,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let y=0;y<=t;y++){let _=n+y*h*s,x=Math.sin(_),S=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*S,o.push(u.x,u.y,u.z),f.x=y/t,f.y=M/(e.length-1),a.push(f.x,f.y);let T=l[3*M+0]*x,P=l[3*M+1],L=l[3*M+0]*S;c.push(T,P,L)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,S=x,M=x+e.length,T=x+e.length+1,P=x+1;r.push(S,M,P),r.push(T,P,M)}this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("uv",new De(a,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},Uc=class i extends Is{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},$n=class i extends St{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],d=[],v=[],m=[];for(let g=0;g<h;g++){let y=g*f-o;for(let _=0;_<c;_++){let x=_*u-r;d.push(x,-y,0),v.push(0,0,1),m.push(_/a),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let y=0;y<a;y++){let _=y+c*g,x=y+c*(g+1),S=y+1+c*(g+1),M=y+1+c*g;p.push(_,x,M),p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},zc=class i extends St{constructor(e=.5,t=1,n=32,s=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/(s=Math.max(1,s)),p=new R,d=new de;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*o;p.x=u*Math.cos(g),p.y=u*Math.sin(g),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let y=g+m,_=y,x=y+n+1,S=y+n+2,M=y+1;a.push(_,x,M),a.push(x,S,M)}}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},oo=class i extends St{constructor(e=new pi([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let u=s.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;Ai.isClockWise(p)===!1&&(p=p.reverse());for(let m=0,g=d.length;m<g;m++){let y=d[m];Ai.isClockWise(y)===!0&&(d[m]=y.reverse())}let v=Ai.triangulateShape(p,d);for(let m=0,g=d.length;m<g;m++){let y=d[m];p=p.concat(y)}for(let m=0,g=p.length;m<g;m++){let y=p[m];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,g=v.length;m<g;m++){let y=v[m],_=y[0]+u,x=y[1]+u,S=y[2]+u;n.push(_,x,S),l+=3}}this.setIndex(n),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(r,3)),this.setAttribute("uv",new De(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return wb(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function wb(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Ns=class i extends St{constructor(e=1,t=32,n=16,s=0,r=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,f=new R,p=[],d=[],v=[],m=[];for(let g=0;g<=n;g++){let y=[],_=g/n,x=o+_*a,S=e*Math.cos(x),M=Math.sqrt(e*e-S*S),T=0;g===0&&o===0?T=.5/t:g===n&&l===Math.PI&&(T=-.5/t);for(let P=0;P<=t;P++){let L=P/t,C=s+L*r;u.x=-M*Math.cos(C),u.y=S,u.z=M*Math.sin(C),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(L+T,1-_),y.push(c++)}h.push(y)}for(let g=0;g<n;g++)for(let y=0;y<t;y++){let _=h[g][y+1],x=h[g][y],S=h[g+1][y],M=h[g+1][y+1];(g!==0||o>0)&&p.push(_,x,M),(g!==n-1||l<Math.PI)&&p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},kc=class i extends Is{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Rn=class i extends St{constructor(e=1,t=.4,n=12,s=48,r=2*Math.PI,o=0,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new R,p=new R,d=new R;for(let v=0;v<=n;v++){let m=o+v/n*a;for(let g=0;g<=s;g++){let y=g/s*r;p.x=(e+t*Math.cos(m))*Math.cos(y),p.y=(e+t*Math.cos(m))*Math.sin(y),p.z=t*Math.sin(m),c.push(p.x,p.y,p.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,y=(s+1)*(v-1)+m-1,_=(s+1)*(v-1)+m,x=(s+1)*v+m;l.push(g,y,x),l.push(y,_,x)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Vc=class i extends St{constructor(e=1,t=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],h=[],u=new R,f=new R,p=new R,d=new R,v=new R,m=new R,g=new R;for(let _=0;_<=n;++_){let x=_/n*r*Math.PI*2;y(x,r,o,e,p),y(x+.01,r,o,e,d),m.subVectors(d,p),g.addVectors(d,p),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let S=0;S<=s;++S){let M=S/s*Math.PI*2,T=-t*Math.cos(M),P=t*Math.sin(M);u.x=p.x+(T*g.x+P*v.x),u.y=p.y+(T*g.y+P*v.y),u.z=p.z+(T*g.z+P*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(S/s)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let S=(s+1)*(_-1)+(x-1),M=(s+1)*_+(x-1),T=(s+1)*_+x,P=(s+1)*(_-1)+x;a.push(S,M,P),a.push(M,T,P)}function y(_,x,S,M,T){let P=Math.cos(_),L=Math.sin(_),C=S/x*_,G=Math.cos(C);T.x=M*(2+G)*.5*P,T.y=M*(2+G)*L*.5,T.z=M*Math.sin(C)*.5}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Gc=class i extends St{constructor(e=new Ca(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new de,h=new R,u=[],f=[],p=[],d=[];function v(m){h=e.getPointAt(m/t,h);let g=o.normals[m],y=o.binormals[m];for(let _=0;_<=s;_++){let x=_/s*Math.PI*2,S=Math.sin(x),M=-Math.cos(x);l.x=M*g.x+S*y.x,l.y=M*g.y+S*y.y,l.z=M*g.z+S*y.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}(function(){for(let m=0;m<t;m++)v(m);v(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=s;g++)c.x=m/t,c.y=g/s,p.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=s;g++){let y=(s+1)*(m-1)+(g-1),_=(s+1)*m+(g-1),x=(s+1)*m+g,S=(s+1)*(m-1)+g;d.push(y,_,S),d.push(_,x,S)}})()})(),this.setIndex(d),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Dc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},Hc=class extends St{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new R,r=new R;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let p=f,d=f+u.count;p<d;p+=3)for(let v=0;v<3;v++){let m=a.getX(p+v),g=a.getX(p+(v+1)%3);s.fromBufferAttribute(o,m),r.fromBufferAttribute(o,g),vg(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),vg(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function vg(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(s)!==!0&&(t.add(n),t.add(s),!0)}var SI=Object.freeze({__proto__:null,BoxGeometry:Yn,CapsuleGeometry:Tc,CircleGeometry:sr,ConeGeometry:Ac,CylinderGeometry:bn,DodecahedronGeometry:Cc,EdgesGeometry:Rc,ExtrudeGeometry:Ls,IcosahedronGeometry:Bc,LatheGeometry:Oc,OctahedronGeometry:Uc,PlaneGeometry:$n,PolyhedronGeometry:Is,RingGeometry:zc,ShapeGeometry:oo,SphereGeometry:Ns,TetrahedronGeometry:kc,TorusGeometry:Rn,TorusKnotGeometry:Vc,TubeGeometry:Gc,WireframeGeometry:Hc});function ur(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(yg(s))s.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(yg(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function mn(i){let e={};for(let t=0;t<i.length;t++){let n=ur(i[t]);for(let s in n)e[s]=n[s]}return e}function yg(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Eb(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function tf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var bv={clone:ur,merge:mn},Tb=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ab=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Pi=class extends as{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tb,this.fragmentShader=Ab,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ur(e.uniforms),this.uniformsGroups=Eb(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new je().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new mt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Wc=class extends Pi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var qc=class extends as{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Xc=class extends as{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},ln=class extends as{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new je(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function jr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function yc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},jc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,a=2*t-n;break;case 2402:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,l=2*n-t;break;case 2402:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),v=d*d,m=v*d,g=-f*m+2*f*v-f*d,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*d+1,_=(-1-p)*m+(1.5+p)*v+.5*d,x=p*m-p*v;for(let S=0;S!==a;++S)r[S]=g*o[h+S]+y*o[c+S]+_*o[l+S]+x*o[u+S];return r}},Yc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},$c=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Zc=class extends Ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(s-t),v=1-d;for(let m=0;m!==a;++m)r[m]=o[c+m]*v+o[l+m]*d;return r}let f=2*a,p=e-1;for(let d=0;d!==a;++d){let v=o[c+d],m=o[l+d],g=p*f+2*d,y=u[g],_=u[g+1],x=e*f+2*d,S=h[x],M=h[x+1],T=Rb(n,t,y,S,s);r[d]=wv(T,v,_,M,m)}return r}};function wv(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Cb(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Rb(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=wv(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Cb(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var Fn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jr(t,this.TimeBufferType),this.values=jr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jr(e.times,Array),values:jr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),yc(e.settings)&&(n.settings={inTangents:jr(e.settings.inTangents,Array),outTangents:jr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new $c(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new jc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Zc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Oe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;yc(this.settings)&&(_g(this.settings.inTangents,e),_g(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;yc(this.settings)&&(xg(this.settings.inTangents,e),xg(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ze("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ze("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ze("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ze("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&gM(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ze("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let d=t[h+p];if(d!==t[u+p]||d!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,yc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function _g(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function xg(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}Fn.prototype.ValueTypeName="",Fn.prototype.TimeBufferType=Float32Array,Fn.prototype.ValueBufferType=Float32Array,Fn.prototype.DefaultInterpolation=2301;var As=class extends Fn{constructor(e,t,n){super(e,t,n)}};As.prototype.ValueTypeName="bool",As.prototype.ValueBufferType=Array,As.prototype.DefaultInterpolation=2300,As.prototype.InterpolantFactoryMethodLinear=void 0,As.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Jc.prototype.ValueTypeName="color";var Kc=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};Kc.prototype.ValueTypeName="number";var Qc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)wt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Da=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion",Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Cs=class extends Fn{constructor(e,t,n){super(e,t,n)}};Cs.prototype.ValueTypeName="string",Cs.prototype.ValueBufferType=Array,Cs.prototype.DefaultInterpolation=2300,Cs.prototype.InterpolantFactoryMethodLinear=void 0,Cs.prototype.InterpolantFactoryMethodSmooth=void 0;var eh=class extends Fn{constructor(e,t,n,s){super(e,t,n,s)}};eh.prototype.ValueTypeName="vector";var Sc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Sg(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Sg(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Sg(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var th=class{constructor(e,t,n){let s=this,r,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,o===!1&&s.onStart!==void 0&&s.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ev=new th,ao=class{constructor(e){this.manager=e!==void 0?e:Ev,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yr=new WeakMap,nh=class extends ao{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Sc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=Yr.get(o);u===void 0&&(u=[],Yr.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=Jr("img");function l(){h(),t&&t(this);let u=Yr.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}Yr.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),Sc.remove(`image:${e}`);let f=Yr.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}Yr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Fa=class extends ao{constructor(e){super(e)}load(e,t,n,s){let r=new pn,o=new nh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var MI=new Ge,bI=new R,wI=new R;var _c=new R,xc=new wt,Ei=new R,lo=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(_c,xc,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,xc,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(_c,xc,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(_c,xc,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ts=new R,Mg=new de,bg=new de,Mn=class extends lo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*Qr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*$r*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*Qr*Math.atan(Math.tan(.5*$r*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ts.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z),Ts.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ts.x,Ts.y).multiplyScalar(-e/Ts.z)}getViewSize(e,t){return this.getViewBounds(e,Mg,bg),t.subVectors(bg,Mg)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*$r*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var ih=class extends lo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var EI=new Ge,TI=new Ge,AI=new Ge;var co=class extends Bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(-90,1,e,t);s.layers=this.layers,this.add(s);let r=new Mn(-90,1,e,t);r.layers=this.layers,this.add(r);let o=new Mn(-90,1,e,t);o.layers=this.layers,this.add(o);let a=new Mn(-90,1,e,t);a.layers=this.layers,this.add(a);let l=new Mn(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new Mn(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;m=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},sh=class extends Mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var CI=new R,RI=new wt,PI=new R,II=new R,LI=new R;var NI=new R,DI=new wt,FI=new R,BI=new R;var Pb=new RegExp("[\\[\\]\\.:\\/]","g"),nf="[^\\[\\]\\.:\\/]",Ib="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Lb=/((?:WC+[\/:])*)/.source.replace("WC",nf),Nb=/(WCOD+)?/.source.replace("WCOD",Ib),Db=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",nf),Fb=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",nf),Bb=new RegExp("^"+Lb+Nb+Db+Fb+"$"),Ob=["material","materials","bones","map"],kd=class{constructor(e,t,n){let s=n||xt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},xt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Pb,"")}static parseTrackName(e){let t=Bb.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Ob.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Oe("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void ze("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void ze("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void ze("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void ze("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void ze("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void ze("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void ze("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[s];if(o===void 0)return void ze("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+s+" but it wasn't found.",e);let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void ze("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xt.Composite=kd,xt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},xt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},xt.prototype.GetterByBindingType=[xt.prototype._getValue_direct,xt.prototype._getValue_array,xt.prototype._getValue_arrayElement,xt.prototype._getValue_toArray],xt.prototype.SetterByBindingTypeAndVersioning=[[xt.prototype._setValue_direct,xt.prototype._setValue_direct_setNeedsUpdate,xt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_array,xt.prototype._setValue_array_setNeedsUpdate,xt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_arrayElement,xt.prototype._setValue_arrayElement_setNeedsUpdate,xt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xt.prototype._setValue_fromArray,xt.prototype._setValue_fromArray_setNeedsUpdate,xt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var OI=new Float32Array(1);var wg=new Ge,Ba=class{constructor(e,t,n=0,s=1/0){this.ray=new Rs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new to,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ze("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return wg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(wg),this}intersectObject(e,t=!0,n=[]){return Vd(e,this,n,t),n.sort(Eg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Vd(e[s],this,n,t);return n.sort(Eg),n}};function Eg(i,e){return i.distance-e.distance}function Vd(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)Vd(r[o],e,t,!0)}}var cf=class cf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};cf.prototype.isMatrix2=!0;var Gd=cf,UI=new de;var zI=new R,kI=new R,VI=new R,GI=new R,HI=new R,WI=new R,qI=new R;var XI=new R;var jI=new R,YI=new Ge,$I=new Ge;var ZI=new R,JI=new je,KI=new je;var QI=new R,e3=new R,t3=new R;var n3=new R,i3=new lo;var s3=new Cn;var r3=new R;function sf(i,e,t,n){let s=Ub(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/s.components*s.byteLength;case 1030:case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ub(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Xv(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function kb(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,(function(r,o){let a=r.array,l=r.usage,c=a.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(o,h),i.bufferData(o,a,l),r.onUploadCallback(),a instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)u=i.HALF_FLOAT;else if(a instanceof Uint16Array)u=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=i.SHORT;else if(a instanceof Uint32Array)u=i.UNSIGNED_INT;else if(a instanceof Int32Array)u=i.INT;else if(a instanceof Int8Array)u=i.BYTE;else if(a instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,n));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,o,a){let l=o.array,c=o.updateRanges;if(i.bindBuffer(a,r),c.length===0)i.bufferSubData(a,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],p=c[u];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let p=c[u];i.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(s.buffer,t,n),s.version=t.version}}}}var Vb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gb=`#ifdef USE_ALPHAHASH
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
#endif`,Hb=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Xb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jb=`#ifdef USE_AOMAP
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
#endif`,Yb=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$b=`#ifdef USE_BATCHING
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
#endif`,Zb=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Jb=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Kb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Qb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ew=`#ifdef USE_IRIDESCENCE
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
#endif`,tw=`#ifdef USE_BUMPMAP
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
#endif`,nw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,iw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,rw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ow=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,aw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hw=`#define PI 3.141592653589793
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
} // validated`,uw=`vec3 transformedNormal = objectNormal;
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
#endif`,dw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,mw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,gw="gl_FragColor = linearToOutputTexel( gl_FragColor );",vw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yw=`#ifdef USE_ENVMAP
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
#endif`,_w=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,xw=`#ifdef USE_ENVMAP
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
#endif`,Sw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mw=`#ifdef USE_ENVMAP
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
#endif`,bw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ww=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ew=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tw=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Aw=`#ifdef USE_GRADIENTMAP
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
}`,Cw=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rw=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Iw=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lw=`#ifdef USE_ENVMAP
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
#endif`,Nw=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fw=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bw=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ow=`PhysicalMaterial material;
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
#endif`,Uw=`uniform sampler2D dfgLUT;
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
}`,zw=`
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
#endif`,kw=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vw=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gw=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hw=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ww=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xw=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jw=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yw=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$w=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zw=`#if defined( USE_POINTS_UV )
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
#endif`,Jw=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Kw=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qw=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eE=`#if defined( USE_MORPHCOLORS )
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
#endif`,tE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nE=`#ifdef USE_MORPHTARGETS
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
#endif`,iE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,rE=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,aE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cE=`#ifdef USE_NORMALMAP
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
#endif`,hE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,mE=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,gE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,_E=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,SE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ME=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bE=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wE=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,EE=`float getShadowMask() {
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
}`,TE=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,AE=`#ifdef USE_SKINNING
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
#endif`,CE=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RE=`#ifdef USE_SKINNING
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
#endif`,PE=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,IE=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LE=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,NE=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,DE=`#ifdef USE_TRANSMISSION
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
#endif`,FE=`#ifdef USE_TRANSMISSION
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
#endif`,BE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,UE=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zE=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kE=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VE=`uniform sampler2D t2D;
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
}`,GE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HE=`uniform float backgroundBlurriness;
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
}`,WE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qE=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XE=`#include <common>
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
}`,jE=`#if DEPTH_PACKING == 3200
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
}`,YE=`#define DISTANCE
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
}`,$E=`#define DISTANCE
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
}`,ZE=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JE=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,KE=`uniform float scale;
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
}`,QE=`uniform vec3 diffuse;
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
}`,eT=`#include <common>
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
}`,tT=`uniform vec3 diffuse;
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
}`,nT=`#define LAMBERT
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
}`,iT=`#define LAMBERT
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
}`,sT=`#define MATCAP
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
}`,rT=`#define MATCAP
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
}`,oT=`#define NORMAL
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
}`,aT=`#define NORMAL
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
}`,lT=`#define PHONG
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
}`,cT=`#define PHONG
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
}`,hT=`#define STANDARD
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
}`,uT=`#define STANDARD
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
}`,dT=`#define TOON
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
}`,pT=`#define TOON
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
}`,fT=`uniform float size;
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
}`,mT=`uniform vec3 diffuse;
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
}`,gT=`#include <common>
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
}`,vT=`uniform vec3 color;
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
}`,yT=`uniform float rotation;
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
}`,_T=`uniform vec3 diffuse;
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
}`,Ke={alphahash_fragment:Vb,alphahash_pars_fragment:Gb,alphamap_fragment:Hb,alphamap_pars_fragment:Wb,alphatest_fragment:qb,alphatest_pars_fragment:Xb,aomap_fragment:jb,aomap_pars_fragment:Yb,batching_pars_vertex:$b,batching_vertex:Zb,begin_vertex:Jb,beginnormal_vertex:Kb,bsdfs:Qb,iridescence_fragment:ew,bumpmap_pars_fragment:tw,clipping_planes_fragment:nw,clipping_planes_pars_fragment:iw,clipping_planes_pars_vertex:sw,clipping_planes_vertex:rw,color_fragment:ow,color_pars_fragment:aw,color_pars_vertex:lw,color_vertex:cw,common:hw,defaultnormal_vertex:uw,displacementmap_pars_vertex:dw,displacementmap_vertex:pw,emissivemap_fragment:fw,emissivemap_pars_fragment:mw,colorspace_fragment:gw,colorspace_pars_fragment:vw,envmap_fragment:yw,envmap_common_pars_fragment:_w,envmap_pars_fragment:xw,envmap_pars_vertex:Sw,envmap_physical_pars_fragment:Lw,envmap_vertex:Mw,fog_vertex:bw,fog_pars_vertex:ww,fog_fragment:Ew,fog_pars_fragment:Tw,gradientmap_pars_fragment:Aw,lightmap_pars_fragment:Cw,lights_lambert_fragment:Rw,lights_lambert_pars_fragment:Pw,lights_pars_begin:Iw,lights_toon_fragment:Nw,lights_toon_pars_fragment:Dw,lights_phong_fragment:Fw,lights_phong_pars_fragment:Bw,lights_physical_fragment:Ow,lights_physical_pars_fragment:Uw,lights_fragment_begin:zw,lights_fragment_maps:kw,lights_fragment_end:Vw,lightprobes_pars_fragment:Gw,logdepthbuf_fragment:Hw,logdepthbuf_pars_fragment:Ww,logdepthbuf_pars_vertex:qw,logdepthbuf_vertex:Xw,map_fragment:jw,map_pars_fragment:Yw,map_particle_fragment:$w,map_particle_pars_fragment:Zw,metalnessmap_fragment:Jw,metalnessmap_pars_fragment:Kw,morphinstance_vertex:Qw,morphcolor_vertex:eE,morphnormal_vertex:tE,morphtarget_pars_vertex:nE,morphtarget_vertex:iE,normal_fragment_begin:sE,normal_fragment_maps:rE,normal_pars_fragment:oE,normal_pars_vertex:aE,normal_vertex:lE,normalmap_pars_fragment:cE,clearcoat_normal_fragment_begin:hE,clearcoat_normal_fragment_maps:uE,clearcoat_pars_fragment:dE,iridescence_pars_fragment:pE,opaque_fragment:fE,packing:mE,premultiplied_alpha_fragment:gE,project_vertex:vE,dithering_fragment:yE,dithering_pars_fragment:_E,roughnessmap_fragment:xE,roughnessmap_pars_fragment:SE,shadowmap_pars_fragment:ME,shadowmap_pars_vertex:bE,shadowmap_vertex:wE,shadowmask_pars_fragment:EE,skinbase_vertex:TE,skinning_pars_vertex:AE,skinning_vertex:CE,skinnormal_vertex:RE,specularmap_fragment:PE,specularmap_pars_fragment:IE,tonemapping_fragment:LE,tonemapping_pars_fragment:NE,transmission_fragment:DE,transmission_pars_fragment:FE,uv_pars_fragment:BE,uv_pars_vertex:OE,uv_vertex:UE,worldpos_vertex:zE,background_vert:kE,background_frag:VE,backgroundCube_vert:GE,backgroundCube_frag:HE,cube_vert:WE,cube_frag:qE,depth_vert:XE,depth_frag:jE,distance_vert:YE,distance_frag:$E,equirect_vert:ZE,equirect_frag:JE,linedashed_vert:KE,linedashed_frag:QE,meshbasic_vert:eT,meshbasic_frag:tT,meshlambert_vert:nT,meshlambert_frag:iT,meshmatcap_vert:sT,meshmatcap_frag:rT,meshnormal_vert:oT,meshnormal_frag:aT,meshphong_vert:lT,meshphong_frag:cT,meshphysical_vert:hT,meshphysical_frag:uT,meshtoon_vert:dT,meshtoon_frag:pT,points_vert:fT,points_frag:mT,shadow_vert:gT,shadow_frag:vT,sprite_vert:yT,sprite_frag:_T},_e={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Fi={basic:{uniforms:mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Ke.meshbasic_vert,fragmentShader:Ke.meshbasic_frag},lambert:{uniforms:mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:Ke.meshlambert_vert,fragmentShader:Ke.meshlambert_frag},phong:{uniforms:mn([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphong_vert,fragmentShader:Ke.meshphong_frag},standard:{uniforms:mn([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag},toon:{uniforms:mn([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new je(0)}}]),vertexShader:Ke.meshtoon_vert,fragmentShader:Ke.meshtoon_frag},matcap:{uniforms:mn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Ke.meshmatcap_vert,fragmentShader:Ke.meshmatcap_frag},points:{uniforms:mn([_e.points,_e.fog]),vertexShader:Ke.points_vert,fragmentShader:Ke.points_frag},dashed:{uniforms:mn([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ke.linedashed_vert,fragmentShader:Ke.linedashed_frag},depth:{uniforms:mn([_e.common,_e.displacementmap]),vertexShader:Ke.depth_vert,fragmentShader:Ke.depth_frag},normal:{uniforms:mn([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Ke.meshnormal_vert,fragmentShader:Ke.meshnormal_frag},sprite:{uniforms:mn([_e.sprite,_e.fog]),vertexShader:Ke.sprite_vert,fragmentShader:Ke.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ke.background_vert,fragmentShader:Ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Ke.backgroundCube_vert,fragmentShader:Ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ke.cube_vert,fragmentShader:Ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ke.equirect_vert,fragmentShader:Ke.equirect_frag},distance:{uniforms:mn([_e.common,_e.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ke.distance_vert,fragmentShader:Ke.distance_frag},shadow:{uniforms:mn([_e.lights,_e.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:Ke.shadow_vert,fragmentShader:Ke.shadow_frag}};Fi.physical={uniforms:mn([Fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Ke.meshphysical_vert,fragmentShader:Ke.meshphysical_frag};var xh={r:0,b:0,g:0},xT=new Ge,jv=new He;function ST(i,e,t,n,s,r){let o=new je(0),a,l,c=s===!0?0:1,h=null,u=0,f=null;function p(v){let m=v.isScene===!0?v.background:null;if(m&&m.isTexture){let g=v.backgroundBlurriness>0;m=e.get(m,g)}return m}function d(v,m){v.getRGB(xh,tf(i)),t.buffers.color.setClear(xh.r,xh.g,xh.b,m,r)}return{getClearColor:function(){return o},setClearColor:function(v,m=1){o.set(v),c=m,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(o,c)},render:function(v){let m=!1,g=p(v);g===null?d(o,c):g&&g.isColor&&(d(g,1),m=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,m){let g=p(m);g&&g.isCubeTexture?(l===void 0&&(l=new Ut(new Yn(1,1,1),new Pi({name:"BackgroundCubeMaterial",uniforms:ur(Fi.backgroundCube.uniforms),vertexShader:Fi.backgroundCube.vertexShader,fragmentShader:Fi.backgroundCube.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(xT.makeRotationFromEuler(m.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(jv),l.material.toneMapped=ot.getTransfer(g.colorSpace)!==gt,h===g&&u===g.version&&f===i.toneMapping||(l.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(a===void 0&&(a=new Ut(new $n(2,2),new Pi({name:"BackgroundMaterial",uniforms:ur(Fi.background.uniforms),vertexShader:Fi.background.vertexShader,fragmentShader:Fi.background.fragmentShader,side:uo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=g,a.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,a.material.toneMapped=ot.getTransfer(g.colorSpace)!==gt,g.matrixAutoUpdate===!0&&g.updateMatrix(),a.material.uniforms.uvTransform.value.copy(g.matrix),h===g&&u===g.version&&f===i.toneMapping||(a.material.needsUpdate=!0,h=g,u=g.version,f=i.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}}}function MT(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let y=[],_=[],x=[];for(let S=0;S<t;S++)y[S]=0,_[S]=0,x[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:_,attributeDivisors:x,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let y=0,_=g.length;y<_;y++)g[y]=0}function u(g){f(g,0)}function f(g,y){let _=r.newAttributes,x=r.enabledAttributes,S=r.attributeDivisors;_[g]=1,x[g]===0&&(i.enableVertexAttribArray(g),x[g]=1),S[g]!==y&&(i.vertexAttribDivisor(g,y),S[g]=y)}function p(){let g=r.newAttributes,y=r.enabledAttributes;for(let _=0,x=y.length;_<x;_++)y[_]!==g[_]&&(i.disableVertexAttribArray(_),y[_]=0)}function d(g,y,_,x,S,M,T){T===!0?i.vertexAttribIPointer(g,y,_,S,M):i.vertexAttribPointer(g,y,_,x,S,M)}function v(){m(),o=!0,r!==s&&(r=s,a(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(g,y,_,x,S){let M=!1,T=(function(P,L,C,G){let B=G.wireframe===!0,D=n[L.id];D===void 0&&(D={},n[L.id]=D);let z=P.isInstancedMesh===!0?P.id:0,k=D[z];k===void 0&&(k={},D[z]=k);let O=k[C.id];O===void 0&&(O={},k[C.id]=O);let U=O[B];return U===void 0&&(U=c(i.createVertexArray()),O[B]=U),U})(g,x,_,y);r!==T&&(r=T,a(r.object)),M=(function(P,L,C,G){let B=r.attributes,D=L.attributes,z=0,k=C.getAttributes();for(let O in k)if(k[O].location>=0){let U=B[O],q=D[O];if(q===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(q=P.instanceColor)),U===void 0||U.attribute!==q||q&&U.data!==q.data)return!0;z++}return r.attributesNum!==z||r.index!==G})(g,x,_,S),M&&(function(P,L,C,G){let B={},D=L.attributes,z=0,k=C.getAttributes();for(let O in k)if(k[O].location>=0){let U=D[O];U===void 0&&(O==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),O==="instanceColor"&&P.instanceColor&&(U=P.instanceColor));let q={};q.attribute=U,U&&U.data&&(q.data=U.data),B[O]=q,z++}r.attributes=B,r.attributesNum=z,r.index=G})(g,x,_,S),S!==null&&e.update(S,i.ELEMENT_ARRAY_BUFFER),(M||o)&&(o=!1,(function(P,L,C,G){h();let B=G.attributes,D=C.getAttributes(),z=L.defaultAttributeValues;for(let k in D){let O=D[k];if(O.location>=0){let U=B[k];if(U===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let q=U.normalized,K=U.itemSize,Z=e.get(U);if(Z===void 0)continue;let pe=Z.buffer,H=Z.type,ue=Z.bytesPerElement,fe=H===i.INT||H===i.UNSIGNED_INT||U.gpuType===ap;if(U.isInterleavedBufferAttribute){let ae=U.data,me=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,ce=U.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let xe=0;xe<O.locationSize;xe++)f(O.location+xe,ae.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let xe=0;xe<O.locationSize;xe++)u(O.location+xe);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let xe=0;xe<O.locationSize;xe++)d(O.location+xe,K/O.locationSize,H,q,me*ue,(ce+K/O.locationSize*xe)*ue,fe)}else{if(U.isInstancedBufferAttribute){for(let ae=0;ae<O.locationSize;ae++)f(O.location+ae,U.meshPerAttribute);P.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ae=0;ae<O.locationSize;ae++)u(O.location+ae);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ae=0;ae<O.locationSize;ae++)d(O.location+ae,K/O.locationSize,H,q,K*ue,K/O.locationSize*ae*ue,fe)}}else if(z!==void 0){let q=z[k];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(O.location,q);break;case 3:i.vertexAttrib3fv(O.location,q);break;case 4:i.vertexAttrib4fv(O.location,q);break;default:i.vertexAttrib1fv(O.location,q)}}}}p()})(g,y,_,x),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let y=n[g];for(let _ in y){let x=y[_];for(let S in x){let M=x[S];for(let T in M)l(M[T].object),delete M[T];delete x[S]}}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let y=n[g.id];for(let _ in y){let x=y[_];for(let S in x){let M=x[S];for(let T in M)l(M[T].object),delete M[T];delete x[S]}}delete n[g.id]},releaseStatesOfObject:function(g){for(let y in n){let _=n[y],x=g.isInstancedMesh===!0?g.id:0,S=_[x];if(S!==void 0){for(let M in S){let T=S[M];for(let P in T)l(T[P].object),delete T[P];delete S[M]}delete _[x],Object.keys(_).length===0&&delete n[y]}}},releaseStatesOfProgram:function(g){for(let y in n){let _=n[y];for(let x in _){let S=_[x];if(S[g.id]===void 0)continue;let M=S[g.id];for(let T in M)l(M[T].object),delete M[T];delete S[g.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function bT(i,e,t){let n;this.setMode=function(s){n=s},this.render=function(s,r){i.drawArrays(n,s,r),t.update(r,n,1)},this.renderInstances=function(s,r,o){o!==0&&(i.drawArraysInstanced(n,s,r,o),t.update(r,n,o))},this.renderMultiDraw=function(s,r,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,r,0,o);let a=0;for(let l=0;l<o;l++)a+=r[l];t.update(a,n,1)}}function wT(i,e,t,n){let s;function r(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=r(o);a!==o&&(Oe("WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(h){return h===hs||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===Ni&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==fi&&h!==cs&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function ET(i){let e=this,t=null,n=0,s=!1,r=!1,o=new An,a=new He,l={value:null,needsUpdate:!1};function c(h,u,f,p){let d=h!==null?h.length:0,v=null;if(d!==0){if(v=l.value,p!==!0||v===null){let m=f+4*d,g=u.matrixWorldInverse;a.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let y=0,_=f;y!==d;++y,_+=4)o.copy(h[y]).applyMatrix4(g,a),o.normal.toArray(v,_),v[_+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,d=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!s||p===null||p.length===0||r&&!v)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=r?0:n,y=4*g,_=m.clippingState||null;l.value=_,_=c(p,u,y,f);for(let x=0;x!==y;++x)_[x]=t[x];m.clippingState=_,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=g}}}jv.set(-1,0,0,0,1,0,0,0,1);var Wa=class extends On{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ma(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Yn(5,5,5),r=new Pi({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:fn,blending:or});r.uniforms.tEquirect.value=t;let o=new Ut(s,r),a=t.minFilter;return t.minFilter===Bs&&(t.minFilter=Zn),new co(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var TT=new R,AT=new je,Mh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new co(1,10,null),this._boxMesh=new Ut(new Yn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=TT}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(AT));let m=new co(n,s,h);return m.position.copy(a),m.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cv(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Av(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Jp(e))}_fromTexture(e,t){e.mapping===za||e.mapping===fo?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Tv(e,!1,!1),n=Math.log2(e)-3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Tv(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===za||e.mapping===fo?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cv()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Av()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=CT(),this._integrationMaterial=RT());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/16);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-3)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=PT());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function Tv(i,e,t){return new Wa(i,{minFilter:Bs,generateMipmaps:e,type:Ni,colorSpace:yh,depthBuffer:t})}function qa(i,e,t){return new Pi({name:i,uniforms:e,vertexShader:Ke.cube_vert,fragmentShader:t,side:fn,blending:or,depthTest:!1,depthWrite:!1})}function CT(){return qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function RT(){return qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function PT(){return qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Av(){return qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cv(){return qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function IT(i){let e=new WeakMap,t=new WeakMap,n=null;function s(a,l){return l===ah?a.mapping=za:l===lh&&(a.mapping=fo),a}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(a,l=!1){return a==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===ah||h===lh,f=h===za||h===fo;if(u||f){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new Mh(i)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return u&&v&&v.height>0||f&&v&&(function(m){let g=0,y=6;for(let _=0;_<y;_++)m[_]!==void 0&&g++;return g===y})(v)?(n===null&&(n=new Mh(i)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",o),p.texture):null}}}return c})(a):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===ah||h===lh){if(e.has(c))return s(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new Wa(u.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",r),s(f.texture,c.mapping)}return null}}}return c})(a)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function LT(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&la("WebGLRenderer: "+n+" extension not supported."),s}}}function NT(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(h=>delete s[h]);function a(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",a),delete s[h.id],o.unregister(h);let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,p=0;if(f===void 0)return;let d=u!==null?u.array.length:f.array.length/3-1,v=new(f.count>=65535?ga:ma)(6*Math.ceil(d/3),1),m=v.array;if(u!==null){let y=u.array;p=u.version;for(let _=0,x=0;_<d;_+=3){let S=y[_+0],M=y[_+1],T=y[_+2];m[x++]=S,m[x++]=M,m[x++]=M,m[x++]=T,m[x++]=T,m[x++]=S}}else{p=f.version;for(let y=0,_=0;y<d;y+=3){let x=y+0,S=y+1,M=y+2;m[_++]=x,m[_++]=S,m[_++]=S,m[_++]=M,m[_++]=M,m[_++]=x}}v.version=p;let g=r.get(h);g&&e.remove(g),r.set(h,v)}return{get:function(h,u){return s[u.id]!==void 0||(u.addEventListener("dispose",a),s[u.id]=new WeakRef(u),o.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)},dispose:function(){for(let h in s){let u=s[h].deref();u!==void 0&&l(u)}}}}function DT(i,e,t){let n,s,r;this.setMode=function(o){n=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,a){i.drawElements(n,a,s,o*r),t.update(a,n,1)},this.renderInstances=function(o,a,l){l!==0&&(i.drawElementsInstanced(n,a,s,o*r,l),t.update(a,n,l))},this.renderMultiDraw=function(o,a,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,s,o,0,l);let c=0;for(let h=0;h<l;h++)c+=a[h];t.update(c,n,1)}}function FT(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,s){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=s*(t/3);break;case i.LINES:e.lines+=s*(t/2);break;case i.LINE_STRIP:e.lines+=s*(t-1);break;case i.LINE_LOOP:e.lines+=s*t;break;case i.POINTS:e.points+=s*t;break;default:ze("WebGLInfo: Unknown draw mode:",n)}}}}function BT(i,e,t){let n=new WeakMap,s=new mt;return{update:function(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],g=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),d===!0&&(y=3);let _=o.attributes.position.count*y,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*x*4*h),M=new pa(S,_,x,h);M.type=cs,M.needsUpdate=!0;let T=4*y;for(let P=0;P<h;P++){let L=v[P],C=m[P],G=g[P],B=_*x*4*P;for(let D=0;D<L.count;D++){let z=D*T;f===!0&&(s.fromBufferAttribute(L,D),S[B+z+0]=s.x,S[B+z+1]=s.y,S[B+z+2]=s.z,S[B+z+3]=0),p===!0&&(s.fromBufferAttribute(C,D),S[B+z+4]=s.x,S[B+z+5]=s.y,S[B+z+6]=s.z,S[B+z+7]=0),d===!0&&(s.fromBufferAttribute(G,D),S[B+z+8]=s.x,S[B+z+9]=s.y,S[B+z+10]=s.z,S[B+z+11]=G.itemSize===4?s.w:1)}}u={count:h,texture:M,size:new de(_,x)},n.set(o,u),o.addEventListener("dispose",function P(){M.dispose(),n.delete(o),o.removeEventListener("dispose",P)})}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let d=0;d<l.length;d++)f+=l[d];let p=o.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function OT(i,e,t,n,s){let r=new WeakMap;function o(a){let l=a.target;l.removeEventListener("dispose",o),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(a){let l=s.render.frame,c=a.geometry,h=e.get(a,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),r.get(a)!==l&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,l))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h},dispose:function(){r=new WeakMap}}}var UT={[ep]:"LINEAR_TONE_MAPPING",[tp]:"REINHARD_TONE_MAPPING",[np]:"CINEON_TONE_MAPPING",[ip]:"ACES_FILMIC_TONE_MAPPING",[rp]:"AGX_TONE_MAPPING",[op]:"NEUTRAL_TONE_MAPPING",[sp]:"CUSTOM_TONE_MAPPING"};function zT(i,e,t,n,s,r){let o=new On(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new St;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let u=new Wc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new Ut(h,u),p=new ih(-1,1,1,-1,0,1),d,v=null,m=null,g=!1,y=null,_=[],x=!1;this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),l!==null&&l.setSize(S,M);for(let T=0;T<_.length;T++){let P=_[T];P.setSize&&P.setSize(S,M)}},this.setEffects=function(S){_=S,x=_.length>0&&_[0].isRenderPass===!0;let M=o.width,T=o.height;_.length>0&&a===null&&(a=new On(M,T,{type:Ni,depthBuffer:!1,stencilBuffer:!1}),l=new On(M,T,{type:Ni,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&_.some(L=>L.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new ls(M,T),r===!0&&(c.format=Us,c.type=ar)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let L=0;L<_.length;L++){let C=_[L];C.setSize&&C.setSize(M,T),P&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(S,M){if(g||S.toneMapping===Li&&_.length===0)return!1;if(y=M,M!==null){let T=M.width,P=M.height;o.width===T&&o.height===P||this.setSize(T,P)}return x===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=Li,!0},this.hasRenderPass=function(){return x},this.end=function(S,M){S.toneMapping=d,g=!0;let T=o,P=a;for(let L=0;L<_.length;L++){let C=_[L];C.enabled!==!1&&(C.render(S,P,T,M),C.needsSwap!==!1&&(T=P,P=P===a?l:a))}if(v!==S.outputColorSpace||m!==S.toneMapping){v=S.outputColorSpace,m=S.toneMapping,u.defines={},ot.getTransfer(v)===gt&&(u.defines.SRGB_TRANSFER="");let L=UT[m];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(y),S.render(f,p),y=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Yv=new pn,$v=new ls(1,1),Zv=new ba(1),Jv=new pa,Kv=new wc,Qv=new Ma,Rv=[],Pv=[],Iv=new Float32Array(16),Lv=new Float32Array(9),Nv=new Float32Array(4);function yo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=Rv[s];if(r===void 0&&(r=new Float32Array(s),Rv[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function jt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function wh(i,e){let t=Pv[e];t===void 0&&(t=new Int32Array(e),Pv[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function kT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function VT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2fv(this.addr,e),Yt(t,e)}}function GT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(jt(t,e))return;i.uniform3fv(this.addr,e),Yt(t,e)}}function HT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4fv(this.addr,e),Yt(t,e)}}function WT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Nv.set(n),i.uniformMatrix2fv(this.addr,!1,Nv),Yt(t,n)}}function qT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Lv.set(n),i.uniformMatrix3fv(this.addr,!1,Lv),Yt(t,n)}}function XT(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(jt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Yt(t,e)}else{if(jt(t,n))return;Iv.set(n),i.uniformMatrix4fv(this.addr,!1,Iv),Yt(t,n)}}function jT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function YT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2iv(this.addr,e),Yt(t,e)}}function $T(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3iv(this.addr,e),Yt(t,e)}}function ZT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4iv(this.addr,e),Yt(t,e)}}function JT(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function KT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(jt(t,e))return;i.uniform2uiv(this.addr,e),Yt(t,e)}}function QT(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(jt(t,e))return;i.uniform3uiv(this.addr,e),Yt(t,e)}}function eA(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(jt(t,e))return;i.uniform4uiv(this.addr,e),Yt(t,e)}}function Eh(i){return i.version===0&&(i.compareFunction=jp,i.needsUpdate=!0),i}function tA(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_2D_SHADOW?Eh($v):Yv,t.setTexture2D(e||r,s)}function nA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Kv,s)}function iA(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_CUBE_SHADOW?Eh(Zv):Qv,t.setTextureCube(e||r,s)}function sA(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Jv,s)}function rA(i){switch(i){case 5126:return kT;case 35664:return VT;case 35665:return GT;case 35666:return HT;case 35674:return WT;case 35675:return qT;case 35676:return XT;case 5124:case 35670:return jT;case 35667:case 35671:return YT;case 35668:case 35672:return $T;case 35669:case 35673:return ZT;case 5125:return JT;case 36294:return KT;case 36295:return QT;case 36296:return eA;case 35678:case 36198:case 36298:case 36306:case 35682:return tA;case 35679:case 36299:case 36307:return nA;case 35680:case 36300:case 36308:case 36293:return iA;case 36289:case 36303:case 36311:case 36292:return sA}}function oA(i,e){i.uniform1fv(this.addr,e)}function aA(i,e){let t=yo(e,this.size,2);i.uniform2fv(this.addr,t)}function lA(i,e){let t=yo(e,this.size,3);i.uniform3fv(this.addr,t)}function cA(i,e){let t=yo(e,this.size,4);i.uniform4fv(this.addr,t)}function hA(i,e){let t=yo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function uA(i,e){let t=yo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function dA(i,e){let t=yo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function pA(i,e){i.uniform1iv(this.addr,e)}function fA(i,e){i.uniform2iv(this.addr,e)}function mA(i,e){i.uniform3iv(this.addr,e)}function gA(i,e){i.uniform4iv(this.addr,e)}function vA(i,e){i.uniform1uiv(this.addr,e)}function yA(i,e){i.uniform2uiv(this.addr,e)}function _A(i,e){i.uniform3uiv(this.addr,e)}function xA(i,e){i.uniform4uiv(this.addr,e)}function SA(i,e,t){let n=this.cache,s=e.length,r=wh(t,s),o;jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r)),o=this.type===i.SAMPLER_2D_SHADOW?Eh($v):Yv;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function MA(i,e,t){let n=this.cache,s=e.length,r=wh(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Kv,r[o])}function bA(i,e,t){let n=this.cache,s=e.length,r=wh(t,s),o;jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r)),o=this.type===i.SAMPLER_CUBE_SHADOW?Eh(Zv):Qv;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function wA(i,e,t){let n=this.cache,s=e.length,r=wh(t,s);jt(n,r)||(i.uniform1iv(this.addr,r),Yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||Jv,r[o])}function EA(i){switch(i){case 5126:return oA;case 35664:return aA;case 35665:return lA;case 35666:return cA;case 35674:return hA;case 35675:return uA;case 35676:return dA;case 5124:case 35670:return pA;case 35667:case 35671:return fA;case 35668:case 35672:return mA;case 35669:case 35673:return gA;case 5125:return vA;case 36294:return yA;case 36295:return _A;case 36296:return xA;case 35678:case 36198:case 36298:case 36306:case 35682:return SA;case 35679:case 36299:case 36307:return MA;case 35680:case 36300:case 36308:case 36293:return bA;case 36289:case 36303:case 36311:case 36292:return wA}}var df=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=rA(t.type)}},pf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=EA(t.type)}},ff=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},hf=/(\w+)(\])?(\[|\.)?/g;function Dv(i,e){i.seq.push(e),i.map[e.id]=e}function TA(i,e,t){let n=i.name,s=n.length;for(hf.lastIndex=0;;){let r=hf.exec(n),o=hf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===s){Dv(t,c===void 0?new df(a,i,e):new pf(a,i,e));break}{let h=t.map[a];h===void 0&&(h=new ff(a),Dv(t,h)),t=h}}}var vo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o);TA(a,e.getUniformLocation(t,a.name),this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Fv(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var AA=0;function CA(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Bv=new He;function RA(i){ot._getMatrix(Bv,ot.workingColorSpace,i);let e=`mat3( ${Bv.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Wp:return[e,"LinearTransferOETF"];case gt:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Ov(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+CA(i.getShaderSource(e),o)}return s}function PA(i,e){let t=RA(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var IA={[ep]:"Linear",[tp]:"Reinhard",[np]:"Cineon",[ip]:"ACESFilmic",[rp]:"AgX",[op]:"Neutral",[sp]:"Custom"};function LA(i,e){let t=IA[e];return t===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Sh=new R;function NA(){return ot.getLuminanceCoefficients(Sh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Sh.x.toFixed(4)}, ${Sh.y.toFixed(4)}, ${Sh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DA(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function FA(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function BA(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ha(i){return i!==""}function Uv(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function zv(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var OA=/^[ \t]*#include +<([\w\d./]+)>/gm;function mf(i){return i.replace(OA,UA)}function UA(i,e){let t=Ke[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return mf(t)}var zA=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kv(i){return i.replace(zA,kA)}function kA(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vv(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var VA={[Oa]:"SHADOWMAP_TYPE_PCF",[ho]:"SHADOWMAP_TYPE_VSM"};function GA(i){return VA[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var HA={[fo]:"ENVMAP_MODE_REFRACTION"};function WA(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":HA[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var qA={[$g]:"ENVMAP_BLENDING_MULTIPLY",[Zg]:"ENVMAP_BLENDING_MIX",[Jg]:"ENVMAP_BLENDING_ADD"};function XA(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":qA[i.combine]||"ENVMAP_BLENDING_NONE"}function jA(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=GA(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=WA(t),u=XA(t),f=DA(t),p=FA(r),d=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(Ha).join(`
`),m.length>0&&(m+=`
`)):(v=[Vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),m=[Vv(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Li?"#define TONE_MAPPING":"",t.toneMapping!==Li?Ke.tonemapping_pars_fragment:"",t.toneMapping!==Li?LA("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ke.colorspace_pars_fragment,PA("linearToOutputTexel",t.outputColorSpace),NA(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),o=mf(o),o=Uv(o,t),o=zv(o,t),a=mf(a),a=Uv(a,t),a=zv(a,t),o=kv(o),a=kv(a),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Yp?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Yp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=g+v+o,_=g+m+a,x=Fv(s,s.VERTEX_SHADER,y),S=Fv(s,s.FRAGMENT_SHADER,_);function M(C){if(i.debug.checkShaderErrors){let G=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",z=G.trim(),k=B.trim(),O=D.trim(),U=!0,q=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,S);else{let K=Ov(s,x,"vertex"),Z=Ov(s,S,"fragment");ze("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+K+`
`+Z)}else z!==""?Oe("WebGLProgram: Program Info Log:",z):k!==""&&O!==""||(q=!1);q&&(C.diagnostics={runnable:U,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:O,prefix:m}})}s.deleteShader(x),s.deleteShader(S),T=new vo(s,d),P=BA(s,d)}let T,P;s.attachShader(d,x),s.attachShader(d,S),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d),this.getUniforms=function(){return T===void 0&&M(this),T},this.getAttributes=function(){return P===void 0&&M(this),P};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(d,37297)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=AA++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=S,this}var YA=0,gf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vf(e),t.set(e,n)),n}},vf=class{constructor(e){this.id=YA++,this.code=e,this.usedTimes=0}};function $A(i){return i===lr||i===gh||i===vh}function ZA(i,e,t,n,s,r){let o=new to,a=new gf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,m,g,y,_){let x=g.fog,S=y.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?g.environment:null,T=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,P=e.get(d.envMap||M,T),L=f[d.type],C=n.precision;d.precision!==null&&(C=n.getMaxPrecision(d.precision),C!==d.precision&&Oe("WebGLProgram.getParameters:",d.precision,"not supported, using",C,"instead."));let G=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,B=G!==void 0?G.length:0,D,z,k,O,U=0;if(S.morphAttributes.position!==void 0&&(U=1),S.morphAttributes.normal!==void 0&&(U=2),S.morphAttributes.color!==void 0&&(U=3),L){let Bt=Fi[L];D=Bt.vertexShader,z=Bt.fragmentShader}else{D=d.vertexShader,z=d.fragmentShader;let Bt=a.getVertexShaderStage(d),hn=a.getFragmentShaderStage(d);a.update(d,Bt,hn),k=Bt.id,O=hn.id}let q=i.getRenderTarget(),K=i.state.buffers.depth.getReversed(),Z=y.isInstancedMesh===!0,pe=y.isBatchedMesh===!0,H=!!d.map,ue=!!d.matcap,fe=!!P,ae=fe&&P.isPMREMTexture===!0,me=!!d.aoMap,ce=!!d.lightMap,xe=!!d.bumpMap&&d.wireframe===!1,ye=!!d.normalMap,ne=!!d.displacementMap,Y=!!d.emissiveMap,se=!!d.metalnessMap,I=!!d.roughnessMap,te=d.anisotropy>0,E=d.clearcoat>0,b=d.diffuseRoughness>0,N=d.dispersion>0,j=d.retroreflectivity>0,X=d.iridescence>0,Q=d.sheen>0,oe=d.transmission>0,F=te&&!!d.anisotropyMap,re=E&&!!d.clearcoatMap,ve=E&&!!d.clearcoatNormalMap,Me=E&&!!d.clearcoatRoughnessMap,he=b&&!!d.diffuseRoughnessMap,qe=X&&!!d.iridescenceMap,we=X&&!!d.iridescenceThicknessMap,Ce=Q&&!!d.sheenColorMap,pt=Q&&!!d.sheenRoughnessMap,at=!!d.specularMap,Se=!!d.specularColorMap,Fe=!!d.specularIntensityMap,Je=oe&&!!d.transmissionMap,Ft=oe&&!!d.thicknessMap,ft=!!d.gradientMap,Ct=!!d.alphaMap,Rt=d.alphaTest>0,Pe=!!d.alphaHash,it=!!d.extensions,nt=Li;d.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(nt=i.toneMapping));let cn=ae?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,en={shaderID:L,shaderType:d.type,shaderName:d.name,vertexShader:D,fragmentShader:z,defines:d.defines,customVertexShaderID:k,customFragmentShaderID:O,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:C,batching:pe,batchingColor:pe&&y._colorsTexture!==null,instancing:Z,instancingColor:Z&&y.instanceColor!==null,instancingMorph:Z&&y.morphTexture!==null,outputColorSpace:q===null?i.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:H,matcap:ue,envMap:fe,envMapMode:fe&&P.mapping,envMapPMREM:ae,envMapMaxLod:ae?cn.length-1:null,envMapSize:ae?cn[0].width:null,aoMap:me,lightMap:ce,bumpMap:xe,normalMap:ye,displacementMap:ne,emissiveMap:Y,normalMapObjectSpace:ye&&d.normalMapType===av,normalMapTangentSpace:ye&&d.normalMapType===Hp,packedNormalMap:ye&&d.normalMapType===Hp&&$A(d.normalMap.format),metalnessMap:se,roughnessMap:I,anisotropy:te,anisotropyMap:F,clearcoat:E,clearcoatMap:re,clearcoatNormalMap:ve,clearcoatRoughnessMap:Me,diffuseRoughness:b,diffuseRoughnessMap:he,dispersion:N,retroreflection:j,iridescence:X,iridescenceMap:qe,iridescenceThicknessMap:we,sheen:Q,sheenColorMap:Ce,sheenRoughnessMap:pt,specularMap:at,specularColorMap:Se,specularIntensityMap:Fe,transmission:oe,transmissionMap:Je,thicknessMap:Ft,gradientMap:ft,opaque:d.transparent===!1&&d.blending===Ua&&d.alphaToCoverage===!1,alphaMap:Ct,alphaTest:Rt,alphaHash:Pe,combine:d.combine,mapUv:H&&p(d.map.channel),aoMapUv:me&&p(d.aoMap.channel),lightMapUv:ce&&p(d.lightMap.channel),bumpMapUv:xe&&p(d.bumpMap.channel),normalMapUv:ye&&p(d.normalMap.channel),displacementMapUv:ne&&p(d.displacementMap.channel),emissiveMapUv:Y&&p(d.emissiveMap.channel),metalnessMapUv:se&&p(d.metalnessMap.channel),roughnessMapUv:I&&p(d.roughnessMap.channel),anisotropyMapUv:F&&p(d.anisotropyMap.channel),clearcoatMapUv:re&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:qe&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:pt&&p(d.sheenRoughnessMap.channel),specularMapUv:at&&p(d.specularMap.channel),specularColorMapUv:Se&&p(d.specularColorMap.channel),specularIntensityMapUv:Fe&&p(d.specularIntensityMap.channel),transmissionMapUv:Je&&p(d.transmissionMap.channel),thicknessMapUv:Ft&&p(d.thicknessMap.channel),alphaMapUv:Ct&&p(d.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(ye||te),vertexNormals:!!S.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!S.attributes.uv&&(H||Ct),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||S.attributes.normal===void 0&&ye===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:K,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:U,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:_.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:H&&d.map.isVideoTexture===!0&&ot.getTransfer(d.map.colorSpace)===gt,decodeVideoTextureEmissive:Y&&d.emissiveMap.isVideoTexture===!0&&ot.getTransfer(d.emissiveMap.colorSpace)===gt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Ii,flipSided:d.side===fn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:it&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(it&&d.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return en.vertexUv1s=l.has(1),en.vertexUv2s=l.has(2),en.vertexUv3s=l.has(3),l.clear(),en},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let m in d.defines)v.push(m),v.push(d.defines[m]);return d.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapPMREM),m.push(g.envMapMaxLod),m.push(g.envMapSize),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.diffuseRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.numSunLights),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numSunLightShadows),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.numLightProbeGrids),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(v,d),(function(m,g){o.disableAll(),g.instancing&&o.enable(0),g.instancingColor&&o.enable(1),g.instancingMorph&&o.enable(2),g.matcap&&o.enable(3),g.envMap&&o.enable(4),g.normalMapObjectSpace&&o.enable(5),g.normalMapTangentSpace&&o.enable(6),g.clearcoat&&o.enable(7),g.iridescence&&o.enable(8),g.alphaTest&&o.enable(9),g.vertexColors&&o.enable(10),g.vertexAlphas&&o.enable(11),g.vertexUv1s&&o.enable(12),g.vertexUv2s&&o.enable(13),g.vertexUv3s&&o.enable(14),g.vertexTangents&&o.enable(15),g.anisotropy&&o.enable(16),g.alphaHash&&o.enable(17),g.batching&&o.enable(18),g.dispersion&&o.enable(19),g.retroreflection&&o.enable(24),g.diffuseRoughness&&o.enable(25),g.batchingColor&&o.enable(20),g.gradientMap&&o.enable(21),g.packedNormalMap&&o.enable(22),g.vertexNormals&&o.enable(23),m.push(o.mask),o.disableAll(),g.fog&&o.enable(0),g.useFog&&o.enable(1),g.flatShading&&o.enable(2),g.logarithmicDepthBuffer&&o.enable(3),g.reversedDepthBuffer&&o.enable(4),g.skinning&&o.enable(5),g.morphTargets&&o.enable(6),g.morphNormals&&o.enable(7),g.morphColors&&o.enable(8),g.premultipliedAlpha&&o.enable(9),g.shadowMapEnabled&&o.enable(10),g.doubleSided&&o.enable(11),g.flipSided&&o.enable(12),g.useDepthPacking&&o.enable(13),g.dithering&&o.enable(14),g.transmission&&o.enable(15),g.sheen&&o.enable(16),g.opaque&&o.enable(17),g.pointsUvs&&o.enable(18),g.decodeVideoTexture&&o.enable(19),g.decodeVideoTextureEmissive&&o.enable(20),g.alphaToCoverage&&o.enable(21),g.numLightProbeGrids>0&&o.enable(22),g.hasPositionAttribute&&o.enable(23),m.push(o.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],m;if(v){let g=Fi[v];m=bv.clone(g.uniforms)}else m=d.uniforms;return m},acquireProgram:function(d,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new jA(i,v,d,s),c.push(m),h.set(v,m)),m},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){a.remove(d)},programs:c,dispose:function(){a.dispose()}}}function JA(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function KA(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Gv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Hv(){let i=[],e=0,t=[],n=[],s=[];function r(a){let l=0;return a.isInstancedMesh&&(l+=2),a.isSkinnedMesh&&(l+=1),l}function o(a,l,c,h,u,f){let p=i[e];return p===void 0?(p={id:a.id,object:a,geometry:l,material:c,materialVariant:r(a),groupOrder:h,renderOrder:a.renderOrder,z:u,group:f},i[e]=p):(p.id=a.id,p.object=a,p.geometry=l,p.material=c,p.materialVariant=r(a),p.groupOrder=h,p.renderOrder=a.renderOrder,p.z=u,p.group=f),e++,p}return{opaque:t,transmissive:n,transparent:s,init:function(){e=0,t.length=0,n.length=0,s.length=0},push:function(a,l,c,h,u,f,p){p.reversedDepth===!0&&(u=-u);let d=o(a,l,c,h,u,f);c.transmission>0?n.push(d):c.transparent===!0?s.push(d):t.push(d)},unshift:function(a,l,c,h,u,f){let p=o(a,l,c,h,u,f);c.transmission>0?n.unshift(p):c.transparent===!0?s.unshift(p):t.unshift(p)},finish:function(){for(let a=e,l=i.length;a<l;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,l){t.length>1&&t.sort(a||KA),n.length>1&&n.sort(l||Gv),s.length>1&&s.sort(l||Gv)}}}function QA(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),s;return n===void 0?(s=new Hv,i.set(e,[s])):t>=n.length?(s=new Hv,n.push(s)):s=n[t],s},dispose:function(){i=new WeakMap}}}function eC(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new je};break;case"SpotLight":t={position:new R,direction:new R,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new R,halfWidth:new R,halfHeight:new R}}return i[e.id]=t,t}}}function tC(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var nC=0;function iC(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function sC(i){let e=new eC,t=tC(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new R);let s=new R,r=new Ge,o=new Ge;return{setup:function(a){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,f=0,p=0,d=0,v=0,m=0,g=0,y=0,_=0,x=0,S=0,M=0,T=0,P=0;a.sort(iC);for(let C=0,G=a.length;C<G;C++){let B=a[C],D=B.color,z=B.intensity,k=B.distance,O=null;if(B.shadow&&B.shadow.map&&(O=B.shadow.map.texture.format===lr?B.shadow.map.texture:B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)l+=D.r*z,c+=D.g*z,h+=D.b*z;else if(B.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(B.sh.coefficients[U],z);P++}else if(B.isSunLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let q=B.shadow,K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),n.sunShadow[f]=K,n.sunShadowMap[f]=O;let Z=q.getViewportCount();for(let pe=0;pe<Z;pe++)n.sunShadowMatrix[p+pe]=q.getMatrix(pe),n.sunShadowCascade[p+pe]=q._cascadeData[pe];p+=Z,f++}n.sun[u]=U,u++}else if(B.isDirectionalLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let q=B.shadow,K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.directionalShadow[d]=K,n.directionalShadowMap[d]=O,n.directionalShadowMatrix[d]=B.shadow.matrix,_++}n.directional[d]=U,d++}else if(B.isSpotLight){let U=e.get(B);U.position.setFromMatrixPosition(B.matrixWorld),U.color.copy(D).multiplyScalar(z),U.distance=k,U.coneCos=Math.cos(B.angle),U.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),U.decay=B.decay,n.spot[m]=U;let q=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,q.updateMatrices(B),B.castShadow&&T++),n.spotLightMatrix[m]=q.matrix,B.castShadow){let K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,n.spotShadow[m]=K,n.spotShadowMap[m]=O,S++}m++}else if(B.isRectAreaLight){let U=e.get(B);U.color.copy(D).multiplyScalar(z),U.halfWidth.set(.5*B.width,0,0),U.halfHeight.set(0,.5*B.height,0),n.rectArea[g]=U,g++}else if(B.isPointLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),U.distance=B.distance,U.decay=B.decay,B.castShadow){let q=B.shadow,K=t.get(B);K.shadowIntensity=q.intensity,K.shadowBias=q.bias,K.shadowNormalBias=q.normalBias,K.shadowRadius=q.radius,K.shadowMapSize=q.mapSize,K.shadowCameraNear=q.camera.near,K.shadowCameraFar=q.camera.far,n.pointShadow[v]=K,n.pointShadowMap[v]=O,n.pointShadowMatrix[v]=B.shadow.matrix,x++}n.point[v]=U,v++}else if(B.isHemisphereLight){let U=e.get(B);U.skyColor.copy(B.color).multiplyScalar(z),U.groundColor.copy(B.groundColor).multiplyScalar(z),n.hemi[y]=U,y++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let L=n.hash;L.sunLength===u&&L.directionalLength===d&&L.pointLength===v&&L.spotLength===m&&L.rectAreaLength===g&&L.hemiLength===y&&L.numSunShadows===f&&L.numDirectionalShadows===_&&L.numPointShadows===x&&L.numSpotShadows===S&&L.numSpotMaps===M&&L.numLightProbes===P||(n.sun.length=u,n.directional.length=d,n.spot.length=m,n.rectArea.length=g,n.point.length=v,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,L.sunLength=u,L.directionalLength=d,L.pointLength=v,L.spotLength=m,L.rectAreaLength=g,L.hemiLength=y,L.numSunShadows=f,L.numDirectionalShadows=_,L.numPointShadows=x,L.numSpotShadows=S,L.numSpotMaps=M,L.numLightProbes=P,n.version=nC++)},setupView:function(a,l){let c=0,h=0,u=0,f=0,p=0,d=0,v=l.matrixWorldInverse;for(let m=0,g=a.length;m<g;m++){let y=a[m];if(y.isSunLight){let _=n.sun[c];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(v),c++}else if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),h++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),f++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),o.identity(),r.copy(y.matrixWorld),r.premultiply(v),o.extractRotation(r),_.halfWidth.set(.5*y.width,0,0),_.halfHeight.set(0,.5*y.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),u++}else if(y.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(v),d++}}},state:n}}function Wv(i){let e=new sC(i),t=[],n=[],s=[],r={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(o){r.camera=o,t.length=0,n.length=0,s.length=0},state:r,setupLights:function(){e.setup(t),s.sort((o,a)=>o.priority-a.priority||o.id-a.id)},setupLightsView:function(o){e.setupView(t,o)},pushLight:function(o){o.isLightProbeGrid?s.push(o):t.push(o)},pushShadow:function(o){n.push(o)}}}function rC(i){let e=new WeakMap;return{get:function(t,n=0){let s=e.get(t),r;return s===void 0?(r=new Wv(i),e.set(t,[r])):n>=s.length?(r=new Wv(i),s.push(r)):r=s[n],r},dispose:function(){e=new WeakMap}}}var oC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,aC=`uniform sampler2D shadow_pass;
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
}`,lC=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],cC=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],qv=new Ge,Ga=new R,uf=new R;function hC(i,e,t){let n=new Ps,s=new de,r=new de,o=new mt,a=new qc,l=new Xc,c={},h=t.maxTextureSize,u={[uo]:fn,[fn]:uo,[Ii]:Ii},f=new Pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:oC,fragmentShader:aC}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new St;d.setAttribute("position",new Xn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ut(d,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Oa;let g=this.type;function y(M,T){let P=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new On(s.x,s.y,{format:lr,type:Ni}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,P,p,v,null)}function _(M,T,P,L){let C=null,G=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(G!==void 0)C=G;else if(C=P.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let B=C.uuid,D=T.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let k=z[D];k===void 0&&(k=C.clone(),z[D]=k,T.addEventListener("dispose",S)),C=k}return C.visible=T.visible,C.wireframe=T.wireframe,C.side=L===ho?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:u[T.side],C.alphaMap=T.alphaMap,C.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,C.map=T.map,C.clipShadows=T.clipShadows,C.clippingPlanes=T.clippingPlanes,C.clipIntersection=T.clipIntersection,C.displacementMap=T.displacementMap,C.displacementScale=T.displacementScale,C.displacementBias=T.displacementBias,C.wireframeLinewidth=T.wireframeLinewidth,C.linewidth=T.linewidth,P.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(i.properties.get(C).light=P),C}function x(M,T,P,L,C,G){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&G===ho)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let D=e.update(M),z=M.material;if(Array.isArray(z)){let k=D.groups;for(let O=0,U=k.length;O<U;O++){let q=k[O],K=z[q.materialIndex];if(K&&K.visible){let Z=_(M,K,L,G);M.onBeforeShadow(i,M,T,P,D,Z,q),i.renderBufferDirect(P,null,D,Z,M,q),M.onAfterShadow(i,M,T,P,D,Z,q)}}}else if(z.visible){let k=_(M,z,L,G);M.onBeforeShadow(i,M,T,P,D,k,null),i.renderBufferDirect(P,null,D,k,M,null),M.onAfterShadow(i,M,T,P,D,k,null)}}let B=M.children;for(let D=0,z=B.length;D<z;D++)x(B[D],T,P,L,C,G)}function S(M){M.target.removeEventListener("dispose",S);for(let T in c){let P=c[T],L=M.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}this.render=function(M,T,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Cg&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Oa);let L=i.getRenderTarget(),C=i.getActiveCubeFace(),G=i.getActiveMipmapLevel(),B=i.state;B.setBlending(or),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=g!==this.type;D&&T.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=M.length;z<k;z++){let O=M[z],U=O.shadow;if(U===void 0){Oe("WebGLShadowMap:",O,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let q=U.getFrameExtents();s.multiply(q),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/q.x),s.x=r.x*q.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/q.y),s.y=r.y*q.y,U.mapSize.y=r.y));let K=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=K,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===ho){if(O.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new On(s.x,s.y,{format:lr,type:Ni,minFilter:Zn,magFilter:Zn,generateMipmaps:!1}),U.map.texture.name=O.name+".shadowMap",U.map.depthTexture=new ls(s.x,s.y,cs),U.map.depthTexture.name=O.name+".shadowMapDepth",U.map.depthTexture.format=mo,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Fs,U.map.depthTexture.magFilter=Fs}else O.isPointLight?(U.map=new Wa(s.x),U.map.depthTexture=new ba(s.x,Os)):(U.map=new On(s.x,s.y),U.map.depthTexture=new ls(s.x,s.y,Os)),U.map.depthTexture.name=O.name+".shadowMap",U.map.depthTexture.format=mo,this.type===Oa?(U.map.depthTexture.compareFunction=K?Xp:qp,U.map.depthTexture.minFilter=Zn,U.map.depthTexture.magFilter=Zn):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Fs,U.map.depthTexture.magFilter=Fs);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===s.x&&U.map.height===s.y||U.map.setSize(s.x,s.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();O.isPointLight!==!0&&U.updateMatrices(O,P);let pe=4294967294&U.camera.layers.mask?U.camera.layers:P.layers;for(let H=0;H<Z;H++){let ue=U.getCamera(H);if(O.isPointLight){let fe=U.camera,ae=U.matrix,me=O.distance||fe.far;me!==fe.far&&(fe.far=me,fe.updateProjectionMatrix()),Ga.setFromMatrixPosition(O.matrixWorld),fe.position.copy(Ga),uf.copy(fe.position),uf.add(lC[H]),fe.up.copy(cC[H]),fe.lookAt(uf),fe.updateMatrixWorld(),ae.makeTranslation(-Ga.x,-Ga.y,-Ga.z),qv.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),U._frustum.setFromProjectionMatrix(qv,fe.coordinateSystem,fe.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,H),i.clear();else{H===0&&(i.setRenderTarget(U.map),i.clear());let fe=U.getViewport(H);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),B.viewport(o)}n=U.getFrustum(H),x(T,P,ue,O,pe,this.type)}U.isPointLightShadow!==!0&&this.type===ho&&y(U,P),U.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(L,C,G)}}function uC(i,e){let t=new function(){let I=!1,te=new mt,E=null,b=new mt(0,0,0,0);return{setMask:function(N){E===N||I||(i.colorMask(N,N,N,N),E=N)},setLocked:function(N){I=N},setClear:function(N,j,X,Q,oe){oe===!0&&(N*=Q,j*=Q,X*=Q),te.set(N,j,X,Q),b.equals(te)===!1&&(i.clearColor(N,j,X,Q),b.copy(te))},reset:function(){I=!1,E=null,b.set(-1,0,0,0)}}},n=new function(){let I=!1,te=!1,E=null,b=null,N=null;return{setReversed:function(j){if(te!==j){let X=e.get("EXT_clip_control");j?X.clipControlEXT(X.LOWER_LEFT_EXT,X.ZERO_TO_ONE_EXT):X.clipControlEXT(X.LOWER_LEFT_EXT,X.NEGATIVE_ONE_TO_ONE_EXT),te=j;let Q=N;N=null,this.setClear(Q)}},getReversed:function(){return te},setTest:function(j){j?ae(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(j){E===j||I||(i.depthMask(j),E=j)},setFunc:function(j){if(te&&(j=gv[j]),b!==j){switch(j){case jd:i.depthFunc(i.NEVER);break;case Yd:i.depthFunc(i.ALWAYS);break;case $d:i.depthFunc(i.LESS);break;case oh:i.depthFunc(i.LEQUAL);break;case Zd:i.depthFunc(i.EQUAL);break;case Jd:i.depthFunc(i.GEQUAL);break;case Kd:i.depthFunc(i.GREATER);break;case Qd:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}b=j}},setLocked:function(j){I=j},setClear:function(j){N!==j&&(N=j,te&&(j=1-j),i.clearDepth(j))},reset:function(){I=!1,E=null,b=null,N=null,te=!1}}},s=new function(){let I=!1,te=null,E=null,b=null,N=null,j=null,X=null,Q=null,oe=null;return{setTest:function(F){I||(F?ae(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(F){te===F||I||(i.stencilMask(F),te=F)},setFunc:function(F,re,ve){E===F&&b===re&&N===ve||(i.stencilFunc(F,re,ve),E=F,b=re,N=ve)},setOp:function(F,re,ve){j===F&&X===re&&Q===ve||(i.stencilOp(F,re,ve),j=F,X=re,Q=ve)},setLocked:function(F){I=F},setClear:function(F){oe!==F&&(i.clearStencil(F),oe=F)},reset:function(){I=!1,te=null,E=null,b=null,N=null,j=null,X=null,Q=null,oe=null}}},r={},o=new WeakMap,a={},l={},c={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,y=null,_=null,x=null,S=new je(0,0,0),M=0,T=!1,P=null,L=null,C=null,G=null,B=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,O=i.getParameter(i.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),z=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),z=k>=2);let U=null,q={},K=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),pe=new mt().fromArray(K),H=new mt().fromArray(Z);function ue(I,te,E,b){let N=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let X=0;X<E;X++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(te+X,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return j}let fe={};function ae(I){a[I]!==!0&&(i.enable(I),a[I]=!0)}function me(I){a[I]!==!1&&(i.disable(I),a[I]=!1)}fe[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),s.setClear(0),ae(i.DEPTH_TEST),n.setFunc(oh),ne(!1),Y(Hd),ae(i.CULL_FACE),ye(or);let ce={[po]:i.FUNC_ADD,[Pg]:i.FUNC_SUBTRACT,[Ig]:i.FUNC_REVERSE_SUBTRACT};ce[Lg]=i.MIN,ce[Ng]=i.MAX;let xe={[Dg]:i.ZERO,[Fg]:i.ONE,[Bg]:i.SRC_COLOR,[Ug]:i.SRC_ALPHA,[Wg]:i.SRC_ALPHA_SATURATE,[Gg]:i.DST_COLOR,[kg]:i.DST_ALPHA,[Og]:i.ONE_MINUS_SRC_COLOR,[zg]:i.ONE_MINUS_SRC_ALPHA,[Hg]:i.ONE_MINUS_DST_COLOR,[Vg]:i.ONE_MINUS_DST_ALPHA,[qg]:i.CONSTANT_COLOR,[Xg]:i.ONE_MINUS_CONSTANT_COLOR,[jg]:i.CONSTANT_ALPHA,[Yg]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(I,te,E,b,N,j,X,Q,oe,F){if(I!==or){if(p===!1&&(ae(i.BLEND),p=!0),I===Rg)N=N||te,j=j||E,X=X||b,te===v&&N===y||(i.blendEquationSeparate(ce[te],ce[N]),v=te,y=N),E===m&&b===g&&j===_&&X===x||(i.blendFuncSeparate(xe[E],xe[b],xe[j],xe[X]),m=E,g=b,_=j,x=X),Q.equals(S)!==!1&&oe===M||(i.blendColor(Q.r,Q.g,Q.b,oe),S.copy(Q),M=oe),d=I,T=!1;else if(I!==d||F!==T){if(v===po&&y===po||(i.blendEquation(i.FUNC_ADD),v=po,y=po),F)switch(I){case Ua:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wd:i.blendFunc(i.ONE,i.ONE);break;case qd:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xd:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ze("WebGLState: Invalid blending: ",I)}else switch(I){case Ua:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wd:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qd:ze("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xd:ze("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ze("WebGLState: Invalid blending: ",I)}m=null,g=null,_=null,x=null,S.set(0,0,0),M=0,d=I,T=F}}else p===!0&&(me(i.BLEND),p=!1)}function ne(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function Y(I){I!==Tg?(ae(i.CULL_FACE),I!==L&&(I===Hd?i.cullFace(i.BACK):I===Ag?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),L=I}function se(I,te,E){I?(ae(i.POLYGON_OFFSET_FILL),G===te&&B===E||(G=te,B=E,n.getReversed()&&(te=-te,E=-E),i.polygonOffset(te,E))):me(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:s},enable:ae,disable:me,bindFramebuffer:function(I,te){return c[I]!==te&&(i.bindFramebuffer(I,te),c[I]=te,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=te),!0)},drawBuffers:function(I,te){let E=u,b=!1;if(I){E=h.get(te),E===void 0&&(E=[],h.set(te,E));let N=I.textures;if(E.length!==N.length||E[0]!==i.COLOR_ATTACHMENT0){for(let j=0,X=N.length;j<X;j++)E[j]=i.COLOR_ATTACHMENT0+j;E.length=N.length,b=!0}}else E[0]!==i.BACK&&(E[0]=i.BACK,b=!0);b&&i.drawBuffers(E)},useProgram:function(I){return f!==I&&(i.useProgram(I),f=I,!0)},setBlending:ye,setMaterial:function(I,te){I.side===Ii?me(i.CULL_FACE):ae(i.CULL_FACE);let E=I.side===fn;te&&(E=!E),ne(E),I.blending===Ua&&I.transparent===!1?ye(or):ye(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let b=I.stencilWrite;s.setTest(b),b&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),se(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ne,setCullFace:Y,setLineWidth:function(I){I!==C&&(z&&i.lineWidth(I),C=I)},setPolygonOffset:se,setScissorTest:function(I){I?ae(i.SCISSOR_TEST):me(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+D-1),U!==I&&(i.activeTexture(I),U=I)},bindTexture:function(I,te,E){E===void 0&&(E=U===null?i.TEXTURE0+D-1:U);let b=q[E];b===void 0&&(b={type:void 0,texture:void 0},q[E]=b),b.type===I&&b.texture===te||(U!==E&&(i.activeTexture(E),U=E),i.bindTexture(I,te||fe[I]),b.type=I,b.texture=te)},unbindTexture:function(){let I=q[U];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){ze("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){ze("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){ze("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){ze("WebGLState:",I)}},pixelStorei:function(I,te){l[I]!==te&&(i.pixelStorei(I,te),l[I]=te)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,te){let E=o.get(te);E===void 0&&(E=new WeakMap,o.set(te,E));let b=E.get(I);b===void 0&&(b=i.getUniformBlockIndex(te,I.name),i.uniformBlockBinding(te,b,b),E.set(I,b))},uniformBlockBinding:function(I,te,E){let b=o.get(te).get(I);r[b]!==E&&(i.bindBufferBase(i.UNIFORM_BUFFER,b,E),r[b]=E)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){ze("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){ze("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ze("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ze("WebGLState:",I)}},scissor:function(I){pe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),pe.copy(I))},viewport:function(I){H.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),H.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),a={},l={},U=null,q={},c={},r={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,m=null,g=null,y=null,_=null,x=null,S=new je(0,0,0),M=0,T=!1,P=null,L=null,C=null,G=null,B=null,pe.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),s.reset()}}}function dC(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(E=>d.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,b){return m?new OffscreenCanvas(E,b):Jr("canvas")}function y(E,b,N){let j=1,X=te(E);if((X.width>N||X.height>N)&&(j=N/Math.max(X.width,X.height)),j<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(j*X.width),oe=Math.floor(j*X.height);f===void 0&&(f=g(Q,oe));let F=b?g(Q,oe):f;return F.width=Q,F.height=oe,F.getContext("2d").drawImage(E,0,0,Q,oe),Oe("WebGLRenderer: Texture has been resized from ("+X.width+"x"+X.height+") to ("+Q+"x"+oe+")."),F}return"data"in E&&Oe("WebGLRenderer: Image in DataTexture is too big ("+X.width+"x"+X.height+")."),E}return E}function _(E){return E.generateMipmaps}function x(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,b,N,j,X,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe;j&&(oe=e.get("EXT_texture_norm16"),oe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let F=b;if(b===i.RED&&(N===i.FLOAT&&(F=i.R32F),N===i.HALF_FLOAT&&(F=i.R16F),N===i.UNSIGNED_BYTE&&(F=i.R8),N===i.UNSIGNED_SHORT&&oe&&(F=oe.R16_EXT),N===i.SHORT&&oe&&(F=oe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.R8UI),N===i.UNSIGNED_SHORT&&(F=i.R16UI),N===i.UNSIGNED_INT&&(F=i.R32UI),N===i.BYTE&&(F=i.R8I),N===i.SHORT&&(F=i.R16I),N===i.INT&&(F=i.R32I)),b===i.RG&&(N===i.FLOAT&&(F=i.RG32F),N===i.HALF_FLOAT&&(F=i.RG16F),N===i.UNSIGNED_BYTE&&(F=i.RG8),N===i.UNSIGNED_SHORT&&oe&&(F=oe.RG16_EXT),N===i.SHORT&&oe&&(F=oe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.RG8UI),N===i.UNSIGNED_SHORT&&(F=i.RG16UI),N===i.UNSIGNED_INT&&(F=i.RG32UI),N===i.BYTE&&(F=i.RG8I),N===i.SHORT&&(F=i.RG16I),N===i.INT&&(F=i.RG32I)),b===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.RGB8UI),N===i.UNSIGNED_SHORT&&(F=i.RGB16UI),N===i.UNSIGNED_INT&&(F=i.RGB32UI),N===i.BYTE&&(F=i.RGB8I),N===i.SHORT&&(F=i.RGB16I),N===i.INT&&(F=i.RGB32I)),b===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(F=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(F=i.RGBA16UI),N===i.UNSIGNED_INT&&(F=i.RGBA32UI),N===i.BYTE&&(F=i.RGBA8I),N===i.SHORT&&(F=i.RGBA16I),N===i.INT&&(F=i.RGBA32I)),b===i.RGB&&(N===i.UNSIGNED_SHORT&&oe&&(F=oe.RGB16_EXT),N===i.SHORT&&oe&&(F=oe.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(F=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(F=i.R11F_G11F_B10F)),b===i.RGBA){let re=Q?Wp:ot.getTransfer(X);N===i.FLOAT&&(F=i.RGBA32F),N===i.HALF_FLOAT&&(F=i.RGBA16F),N===i.UNSIGNED_BYTE&&(F=re===gt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&oe&&(F=oe.RGBA16_EXT),N===i.SHORT&&oe&&(F=oe.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(F=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(F=i.RGB5_A1)}return F!==i.R16F&&F!==i.R32F&&F!==i.RG16F&&F!==i.RG32F&&F!==i.RGBA16F&&F!==i.RGBA32F||e.get("EXT_color_buffer_float"),F}function T(E,b){let N;return E?b===null||b===Os||b===ar?N=i.DEPTH24_STENCIL8:b===cs?N=i.DEPTH32F_STENCIL8:b===Va&&(N=i.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Os||b===ar?N=i.DEPTH_COMPONENT24:b===cs?N=i.DEPTH_COMPONENT32F:b===Va&&(N=i.DEPTH_COMPONENT16),N}function P(E,b){return _(E)===!0||E.isFramebufferTexture&&E.minFilter!==Fs&&E.minFilter!==Zn?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function L(E){let b=new WeakRef(E);n.get(E).__ref=b,d.add(b),v.register(E,b,b)}function C(E){let b=n.get(E).__ref;b!==void 0&&(d.delete(b),v.unregister(b))}function G(E){D(E.target)}function B(E){z(E.target)}function D(E){E.removeEventListener("dispose",G),C(E),(function(b){let N=n.get(b);if(N.__webglInit===void 0)return;let j=b.source,X=p.get(j);if(X){let Q=X[N.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(b),Object.keys(X).length===0&&p.delete(j)}n.remove(b)})(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function z(E){E.removeEventListener("dispose",B),C(E),(function(b){let N=n.get(b);N.__depthDisposeCallback&&N.__depthDisposeCallback();let j=b.depthTexture;if(j&&j.renderTarget===b&&D(j),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(N.__webglFramebuffer[Q]))for(let oe=0;oe<N.__webglFramebuffer[Q].length;oe++)i.deleteFramebuffer(N.__webglFramebuffer[Q][oe]);else i.deleteFramebuffer(N.__webglFramebuffer[Q]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[Q])}else{if(Array.isArray(N.__webglFramebuffer))for(let Q=0;Q<N.__webglFramebuffer.length;Q++)i.deleteFramebuffer(N.__webglFramebuffer[Q]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Q=0;Q<N.__webglColorRenderbuffer.length;Q++)N.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[Q]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let X=b.textures;for(let Q=0,oe=X.length;Q<oe;Q++){let F=n.get(X[Q]);F.__webglTexture&&(i.deleteTexture(F.__webglTexture),o.memory.textures--),n.remove(X[Q])}n.remove(b)})(E)}function k(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let N=E.source;delete p.get(N)[b.__cacheKey],o.memory.textures--}let O=0;function U(E,b){let N=n.get(E);if(E.isVideoTexture&&(function(j){let X=o.render.frame;h.get(j)!==X&&(h.set(j,X),j.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let j=E.image;if(j===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void ae(N,E,b);Oe("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+b)}function q(E,b){let N=n.get(E);E.version>0&&N.__version!==E.version?(function(j,X,Q){if(X.image.length!==6)return;let oe=ue(j,X),F=X.source;t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+Q);let re=n.get(F);if(F.version!==re.__version||oe===!0){t.activeTexture(i.TEXTURE0+Q);let ve=ot.getPrimaries(ot.workingColorSpace),Me=X.colorSpace===cr?null:ot.getPrimaries(X.colorSpace),he=X.colorSpace===cr||ve===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,X.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,X.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let qe=X.isCompressedTexture||X.image[0].isCompressedTexture,we=X.image[0]&&X.image[0].isDataTexture,Ce=[];for(let Pe=0;Pe<6;Pe++)Ce[Pe]=qe||we?we?X.image[Pe].image:X.image[Pe]:y(X.image[Pe],!0,s.maxCubemapSize),Ce[Pe]=I(X,Ce[Pe]);let pt=Ce[0],at=r.convert(X.format,X.colorSpace),Se=r.convert(X.type),Fe=M(X.internalFormat,at,Se,X.normalized,X.colorSpace),Je=X.isVideoTexture!==!0,Ft=re.__version===void 0||oe===!0,ft=F.dataReady,Ct,Rt=P(X,pt);if(H(i.TEXTURE_CUBE_MAP,X),X.isDepthTexture){if(Fe=T(X.format===Us,X.type),Ft)if(Je)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Fe,pt.width,pt.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Fe,pt.width,pt.height,0,at,Se,null)}else if(qe){Je&&Ft&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Fe,pt.width,pt.height);for(let Pe=0;Pe<6;Pe++){Ct=Ce[Pe].mipmaps;for(let it=0;it<Ct.length;it++){let nt=Ct[it];X.format!==hs?at!==null?Je?ft&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it,0,0,nt.width,nt.height,at,nt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it,Fe,nt.width,nt.height,0,nt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it,0,0,nt.width,nt.height,at,Se,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it,Fe,nt.width,nt.height,0,at,Se,nt.data)}}}else{if(Ct=X.mipmaps,Je&&Ft){Ct.length>0&&Rt++;let Pe=te(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Rt,Fe,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(we){Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ce[Pe].width,Ce[Pe].height,at,Se,Ce[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Fe,Ce[Pe].width,Ce[Pe].height,0,at,Se,Ce[Pe].data);for(let it=0;it<Ct.length;it++){let nt=Ct[it].image[Pe].image;Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it+1,0,0,nt.width,nt.height,at,Se,nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it+1,Fe,nt.width,nt.height,0,at,Se,nt.data)}}else{Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,at,Se,Ce[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Fe,at,Se,Ce[Pe]);for(let it=0;it<Ct.length;it++){let nt=Ct[it];Je?ft&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it+1,0,0,at,Se,nt.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,it+1,Fe,at,Se,nt.image[Pe])}}}_(X)&&X.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),re.__version=F.version,X.onUpdate&&X.onUpdate(X)}j.__version=X.version})(N,E,b):t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+b)}let K={[ch]:i.REPEAT,[hh]:i.CLAMP_TO_EDGE,[Kg]:i.MIRRORED_REPEAT},Z={[Fs]:i.NEAREST,[Qg]:i.NEAREST_MIPMAP_NEAREST,[ka]:i.NEAREST_MIPMAP_LINEAR,[Zn]:i.LINEAR,[uh]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},pe={[lv]:i.NEVER,[jp]:i.ALWAYS,[cv]:i.LESS,[qp]:i.LEQUAL,[hv]:i.EQUAL,[Xp]:i.GEQUAL,[uv]:i.GREATER,[dv]:i.NOTEQUAL};function H(E,b){if(b.type!==cs||e.has("OES_texture_float_linear")!==!1||b.magFilter!==Zn&&b.magFilter!==uh&&b.magFilter!==ka&&b.magFilter!==Bs&&b.minFilter!==Zn&&b.minFilter!==uh&&b.minFilter!==ka&&b.minFilter!==Bs||Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,K[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,K[b.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,K[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Z[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Fs||b.minFilter!==ka&&b.minFilter!==Bs||b.type===cs&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(E,b){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",G),L(b));let j=b.source,X=p.get(j);X===void 0&&(X={},p.set(j,X));let Q=(function(oe){let F=[];return F.push(oe.wrapS),F.push(oe.wrapT),F.push(oe.wrapR||0),F.push(oe.magFilter),F.push(oe.minFilter),F.push(oe.anisotropy),F.push(oe.internalFormat),F.push(oe.format),F.push(oe.type),F.push(oe.generateMipmaps),F.push(oe.mipmapsAutoUpdate),F.push(oe.premultiplyAlpha),F.push(oe.flipY),F.push(oe.unpackAlignment),F.push(oe.colorSpace),F.join()})(b);if(Q!==E.__cacheKey){X[Q]===void 0&&(X[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),X[Q].usedTimes++;let oe=X[E.__cacheKey];oe!==void 0&&(X[E.__cacheKey].usedTimes--,oe.usedTimes===0&&k(b)),E.__cacheKey=Q,E.__webglTexture=X[Q].texture}return N}function fe(E,b,N){return Math.floor(Math.floor(E/N)/b)}function ae(E,b,N){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let X=ue(E,b),Q=b.source;t.bindTexture(j,E.__webglTexture,i.TEXTURE0+N);let oe=n.get(Q);if(Q.version!==oe.__version||X===!0){if(t.activeTexture(i.TEXTURE0+N),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let Se=ot.getPrimaries(ot.workingColorSpace),Fe=b.colorSpace===cr?null:ot.getPrimaries(b.colorSpace),Je=b.colorSpace===cr||Se===Fe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Je)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let F=y(b.image,!1,s.maxTextureSize);F=I(b,F);let re=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Me,he=M(b.internalFormat,re,ve,b.normalized,b.colorSpace,b.isVideoTexture);H(j,b);let qe=b.mipmaps,we=b.isVideoTexture!==!0,Ce=oe.__version===void 0||X===!0,pt=Q.dataReady,at=P(b,F);if(b.isDepthTexture)he=T(b.format===Us,b.type),Ce&&(we?t.texStorage2D(i.TEXTURE_2D,1,he,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,he,F.width,F.height,0,re,ve,null));else if(b.isDataTexture)if(qe.length>0){we&&Ce&&t.texStorage2D(i.TEXTURE_2D,at,he,qe[0].width,qe[0].height);for(let Se=0,Fe=qe.length;Se<Fe;Se++)Me=qe[Se],we?pt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Me.width,Me.height,re,ve,Me.data):t.texImage2D(i.TEXTURE_2D,Se,he,Me.width,Me.height,0,re,ve,Me.data);b.generateMipmaps=!1}else we?(Ce&&t.texStorage2D(i.TEXTURE_2D,at,he,F.width,F.height),pt&&(function(Se,Fe,Je,Ft){let ft=Se.updateRanges;if(ft.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Fe.width,Fe.height,Je,Ft,Fe.data);else{ft.sort((nt,cn)=>nt.start-cn.start);let Ct=0;for(let nt=1;nt<ft.length;nt++){let cn=ft[Ct],en=ft[nt],Bt=cn.start+cn.count,hn=fe(en.start,Fe.width,4),Wi=fe(cn.start,Fe.width,4);en.start<=Bt+1&&hn===Wi&&fe(en.start+en.count-1,Fe.width,4)===hn?cn.count=Math.max(cn.count,en.start+en.count-cn.start):(++Ct,ft[Ct]=en)}ft.length=Ct+1;let Rt=t.getParameter(i.UNPACK_ROW_LENGTH),Pe=t.getParameter(i.UNPACK_SKIP_PIXELS),it=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Fe.width);for(let nt=0,cn=ft.length;nt<cn;nt++){let en=ft[nt],Bt=Math.floor(en.start/4),hn=Math.ceil(en.count/4),Wi=Bt%Fe.width,V=Math.floor(Bt/Fe.width),yl=hn;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Wi),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,Wi,V,yl,1,Je,Ft,Fe.data)}Se.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Rt),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,it)}})(b,F,re,ve)):t.texImage2D(i.TEXTURE_2D,0,he,F.width,F.height,0,re,ve,F.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){we&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,he,qe[0].width,qe[0].height,F.depth);for(let Se=0,Fe=qe.length;Se<Fe;Se++)if(Me=qe[Se],b.format!==hs)if(re!==null)if(we){if(pt)if(b.layerUpdates.size>0){let Je=sf(Me.width,Me.height,b.format,b.type);for(let Ft of b.layerUpdates){let ft=Me.data.subarray(Ft*Je/Me.data.BYTES_PER_ELEMENT,(Ft+1)*Je/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Ft,Me.width,Me.height,1,re,ft)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Me.width,Me.height,F.depth,re,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,he,Me.width,Me.height,F.depth,0,Me.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?pt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Me.width,Me.height,F.depth,re,ve,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,he,Me.width,Me.height,F.depth,0,re,ve,Me.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{we&&Ce&&t.texStorage2D(i.TEXTURE_2D,at,he,qe[0].width,qe[0].height);for(let Se=0,Fe=qe.length;Se<Fe;Se++)Me=qe[Se],b.format!==hs?re!==null?we?pt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Me.width,Me.height,re,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,he,Me.width,Me.height,0,Me.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?pt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Me.width,Me.height,re,ve,Me.data):t.texImage2D(i.TEXTURE_2D,Se,he,Me.width,Me.height,0,re,ve,Me.data)}else if(b.isDataArrayTexture)if(we){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,at,he,F.width,F.height,F.depth),pt)if(b.layerUpdates.size>0){let Se=sf(F.width,F.height,b.format,b.type);for(let Fe of b.layerUpdates){let Je=F.data.subarray(Fe*Se/F.data.BYTES_PER_ELEMENT,(Fe+1)*Se/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Fe,F.width,F.height,1,re,ve,Je)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,re,ve,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,F.width,F.height,F.depth,0,re,ve,F.data);else if(b.isData3DTexture)we?(Ce&&t.texStorage3D(i.TEXTURE_3D,at,he,F.width,F.height,F.depth),pt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,re,ve,F.data)):t.texImage3D(i.TEXTURE_3D,0,he,F.width,F.height,F.depth,0,re,ve,F.data);else if(b.isFramebufferTexture){if(Ce)if(we)t.texStorage2D(i.TEXTURE_2D,at,he,F.width,F.height);else{let Se=F.width,Fe=F.height;for(let Je=0;Je<at;Je++)t.texImage2D(i.TEXTURE_2D,Je,he,Se,Fe,0,re,ve,null),Se>>=1,Fe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Se=i.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),F.parentNode!==Se)return Se.appendChild(F),u.add(b),Se.onpaint=Fe=>{let Je=Fe.changedElements;for(let Ft of u)Je.includes(Ft.image)&&(Ft.needsUpdate=!0)},void Se.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,F);else{let Je=i.RGBA,Ft=i.RGBA,ft=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Je,Ft,ft,F)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qe.length>0){if(we&&Ce){let Se=te(qe[0]);t.texStorage2D(i.TEXTURE_2D,at,he,Se.width,Se.height)}for(let Se=0,Fe=qe.length;Se<Fe;Se++)Me=qe[Se],we?pt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,re,ve,Me):t.texImage2D(i.TEXTURE_2D,Se,he,re,ve,Me);b.generateMipmaps=!1}else if(we){if(Ce){let Se=te(F);t.texStorage2D(i.TEXTURE_2D,at,he,Se.width,Se.height)}pt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ve,F)}else t.texImage2D(i.TEXTURE_2D,0,he,re,ve,F);_(b)&&b.mipmapsAutoUpdate===!0&&x(j),oe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function me(E,b,N,j,X,Q){let oe=r.convert(N.format,N.colorSpace),F=r.convert(N.type),re=M(N.internalFormat,oe,F,N.normalized,N.colorSpace),ve=n.get(b),Me=n.get(N);if(Me.__renderTarget=b,!ve.__hasExternalTextures){let he=Math.max(1,b.width>>Q),qe=Math.max(1,b.height>>Q);X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?t.texImage3D(X,Q,re,he,qe,b.depth,0,oe,F,null):t.texImage2D(X,Q,re,he,qe,0,oe,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,X,Me.__webglTexture,0,Y(b)):(X===i.TEXTURE_2D||X>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&X<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,X,Me.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(E,b,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let j=b.depthTexture,X=j&&j.isDepthTexture?j.type:null,Q=T(b.stencilBuffer,X),oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(b),Q,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,E)}else{let j=b.textures;for(let X=0;X<j.length;X++){let Q=j[X],oe=r.convert(Q.format,Q.colorSpace),F=r.convert(Q.type),re=M(Q.internalFormat,oe,F,Q.normalized,Q.colorSpace);se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(b),re,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(b),re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,re,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(E,b,N){let j=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let X=n.get(b.depthTexture);X.__renderTarget=b;let Q=j?b.depthTexture.image[0]:b.depthTexture.image;X.__webglTexture&&Q.width===b.width&&Q.height===b.height||(Q.width=b.width,Q.height=b.height,b.depthTexture.needsUpdate=!0),j?q(b.depthTexture,0):U(b.depthTexture,0);let oe=X.__webglTexture,F=Y(b),re=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ve=b.depthTexture.format===Us?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===mo)se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,re,oe,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ve,re,oe,0);else{if(b.depthTexture.format!==Us)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,re,oe,0,F):i.framebufferTexture2D(i.FRAMEBUFFER,ve,re,oe,0)}}function ye(E){let b=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let j=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let X=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",X)};j.addEventListener("dispose",X),b.__depthDisposeCallback=X}b.__boundDepthTexture=j}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(N)for(let j=0;j<6;j++)xe(b.__webglFramebuffer[j],E,j);else E.texture.mipmaps.length>0?xe(b.__webglFramebuffer[0],E,0):xe(b.__webglFramebuffer,E,0);else if(N){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),ce(b.__webglDepthbuffer[j],E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,Q)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ce(b.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ne=[];function Y(E){return Math.min(s.maxSamples,E.samples)}function se(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function I(E,b){let N=E.colorSpace,j=E.format,X=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==yh&&N!==cr&&(ot.getTransfer(N)===gt?j===hs&&X===fi||Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ze("WebGLTextures: Unsupported texture color space:",N)),b}function te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=O;return E>=s.maxTextures&&Oe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),O+=1,E},this.resetTextureUnits=function(){O=0},this.getTextureUnits=function(){return O},this.setTextureUnits=function(E){O=E},this.setTexture2D=U,this.setTexture2DArray=function(E,b){let N=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version?ae(N,E,b):(E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+b))},this.setTexture3D=function(E,b){let N=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version?ae(N,E,b):t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+b)},this.setTextureCube=q,this.rebindTextures=function(E,b,N){let j=n.get(E);b!==void 0&&me(j.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ye(E)},this.setupRenderTarget=function(E){let b=E.texture,N=n.get(E),j=n.get(b);E.addEventListener("dispose",B),L(E);let X=E.textures,Q=E.isWebGLCubeRenderTarget===!0,oe=X.length>1;if(oe||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,o.memory.textures++),Q){N.__webglFramebuffer=[];for(let F=0;F<6;F++)if(b.mipmaps.length>0){N.__webglFramebuffer[F]=[];for(let re=0;re<b.mipmaps.length;re++)N.__webglFramebuffer[F][re]=i.createFramebuffer()}else N.__webglFramebuffer[F]=i.createFramebuffer()}else{if(b.mipmaps.length>0){N.__webglFramebuffer=[];for(let F=0;F<b.mipmaps.length;F++)N.__webglFramebuffer[F]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(oe)for(let F=0,re=X.length;F<re;F++){let ve=n.get(X[F]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&se(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let F=0;F<X.length;F++){let re=X[F];N.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[F]);let ve=r.convert(re.format,re.colorSpace),Me=r.convert(re.type),he=M(re.internalFormat,ve,Me,re.normalized,re.colorSpace,E.isXRRenderTarget===!0),qe=Y(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,he,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,N.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),H(i.TEXTURE_CUBE_MAP,b);for(let F=0;F<6;F++)if(b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)me(N.__webglFramebuffer[F][re],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,re);else me(N.__webglFramebuffer[F],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);_(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let F=0,re=X.length;F<re;F++){let ve=X[F],Me=n.get(ve),he=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(he=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Me.__webglTexture),H(he,ve),me(N.__webglFramebuffer,E,ve,i.COLOR_ATTACHMENT0+F,he,0),_(ve)&&x(he)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(F=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,j.__webglTexture),H(F,b),b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)me(N.__webglFramebuffer[re],E,b,i.COLOR_ATTACHMENT0,F,re);else me(N.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,F,0);_(b)?x(F):b.mipmaps.length>0&&i.texParameteri(F,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ye(E)},this.updateRenderTargetMipmap=function(E){let b=E.textures;for(let N=0,j=b.length;N<j;N++){let X=b[N];if(_(X)&&X.mipmapsAutoUpdate===!0){let Q=S(E),oe=n.get(X).__webglTexture;t.bindTexture(Q,oe),x(Q),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(se(E)===!1){let b=E.textures,N=E.width,j=E.height,X=i.COLOR_BUFFER_BIT,Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(E),F=b.length>1;if(F)for(let re=0;re<b.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<b.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(X|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(X|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ve=n.get(b[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,N,j,0,0,N,j,X,i.NEAREST),l===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ne.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let re=0;re<b.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ve=n.get(b[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=me,this.useMultisampledRTT=se,this.dispose=function(){for(let E of d){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):D(b))}d.clear(),u.clear()}}function pC(i,e){return{convert:function(t,n=cr){let s,r=ot.getTransfer(n);if(t===fi)return i.UNSIGNED_BYTE;if(t===lp)return i.UNSIGNED_SHORT_4_4_4_4;if(t===cp)return i.UNSIGNED_SHORT_5_5_5_1;if(t===nv)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===iv)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===ev)return i.BYTE;if(t===tv)return i.SHORT;if(t===Va)return i.UNSIGNED_SHORT;if(t===ap)return i.INT;if(t===Os)return i.UNSIGNED_INT;if(t===cs)return i.FLOAT;if(t===Ni)return i.HALF_FLOAT;if(t===sv)return i.ALPHA;if(t===rv)return i.RGB;if(t===hs)return i.RGBA;if(t===mo)return i.DEPTH_COMPONENT;if(t===Us)return i.DEPTH_STENCIL;if(t===ov)return i.RED;if(t===hp)return i.RED_INTEGER;if(t===lr)return i.RG;if(t===up)return i.RG_INTEGER;if(t===dp)return i.RGBA_INTEGER;if(t===dh||t===ph||t===fh||t===mh)if(r===gt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===dh)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===ph)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===fh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===mh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===dh)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===ph)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===fh)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===mh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===pp||t===fp||t===mp||t===gp){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===pp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===fp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===mp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===gp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===vp||t===yp||t===_p||t===xp||t===Sp||t===gh||t===Mp){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===vp||t===yp)return r===gt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===_p)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(t===xp)return s.COMPRESSED_R11_EAC;if(t===Sp)return s.COMPRESSED_SIGNED_R11_EAC;if(t===gh)return s.COMPRESSED_RG11_EAC;if(t===Mp)return s.COMPRESSED_SIGNED_RG11_EAC}if(t===bp||t===wp||t===Ep||t===Tp||t===Ap||t===Cp||t===Rp||t===Pp||t===Ip||t===Lp||t===Np||t===Dp||t===Fp||t===Bp){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===bp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===wp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===Ep)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===Tp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===Ap)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===Cp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===Rp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===Pp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===Ip)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Lp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Np)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===Dp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===Fp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Bp)return r===gt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Op||t===Up||t===zp){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===Op)return r===gt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Up)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===zp)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===kp||t===Vp||t===vh||t===Gp){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===kp)return s.COMPRESSED_RED_RGTC1_EXT;if(t===Vp)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===vh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Gp)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===ar?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var fC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mC=`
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

}`,yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new wa(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Pi({vertexShader:fC,fragmentShader:mC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ut(new $n(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_f=class extends Ci{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",m=new yf,g={},y=t.getContextAttributes(),_=null,x=null,S=[],M=[],T=new de,P=null,L=null,C=new Mn;C.viewport=new mt;let G=new Mn;G.viewport=new mt;let B=[C,G],D=new sh,z=null,k=null;function O(H){let ue=M.indexOf(H.inputSource);if(ue===-1)return;let fe=S[ue];fe!==void 0&&(fe.update(H.inputSource,H.frame,c||o),fe.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",q);for(let H=0;H<S.length;H++){let ue=M[H];ue!==null&&(M[H]=null,S[H].disconnect(ue))}z=null,k=null,m.reset();for(let H in g)delete g[H];if(e.setRenderTarget(_),p=null,f=null,u=null,s=null,x=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),L!==null){let H=L.camera;H.fov=L.fov,H.zoom=L.zoom,H.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}function q(H){for(let ue=0;ue<H.removed.length;ue++){let fe=H.removed[ue],ae=M.indexOf(fe);ae>=0&&(M[ae]=null,S[ae].disconnect(fe))}for(let ue=0;ue<H.added.length;ue++){let fe=H.added[ue],ae=M.indexOf(fe);if(ae===-1){for(let ce=0;ce<S.length;ce++){if(ce>=M.length){M.push(fe),ae=ce;break}if(M[ce]===null){M[ce]=fe,ae=ce;break}}if(ae===-1)break}let me=S[ae];me&&me.connect(fe)}}function K(H,ue){ue===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ue.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ue=S[H];return ue===void 0&&(ue=new no,S[H]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(H){let ue=S[H];return ue===void 0&&(ue=new no,S[H]=ue),ue.getGripSpace()},this.getHand=function(H){let ue=S[H];return ue===void 0&&(ue=new no,S[H]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",U),s.addEventListener("inputsourceschange",q),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,fe=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=y.stencil?Us:mo,fe=y.stencil?ar:Os);let me={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new On(f.textureWidth,f.textureHeight,{format:hs,type:fi,depthTexture:new ls(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new On(p.framebufferWidth,p.framebufferHeight,{format:hs,type:fi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()},this.updateCamera=function(H){if(s===null)return;let ue=H.near,fe=H.far;m.texture!==null&&(m.depthNear>0&&(ue=m.depthNear),m.depthFar>0&&(fe=m.depthFar)),D.near=G.near=C.near=ue,D.far=G.far=C.far=fe,z===D.near&&k===D.far||(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,k=D.far),D.layers.mask=6|H.layers.mask,C.layers.mask=-5&D.layers.mask,G.layers.mask=-3&D.layers.mask;let ae=H.parent,me=D.cameras;K(D,ae);for(let ce=0;ce<me.length;ce++)K(me[ce],ae);D.projectionMatrix.copy(C.projectionMatrix),D.projectionMatrixInverse.copy(C.projectionMatrixInverse),L===null&&H.isPerspectiveCamera&&(L={camera:H,fov:H.fov,zoom:H.zoom}),(function(ce,xe,ye){ye===null?ce.matrix.copy(xe.matrixWorld):(ce.matrix.copy(ye.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(xe.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(xe.projectionMatrix),ce.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=2*Qr*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)})(H,D,ae)},this.getCamera=function(){return D},this.getFoveation=function(){if(f!==null||p!==null)return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(H){return g[H]};let Z=null,pe=new Xv;pe.setAnimationLoop(function(H,ue){if(h=ue.getViewerPose(c||o),d=ue,h!==null){let fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ae=!1;fe.length!==D.cameras.length&&(D.cameras.length=0,ae=!0);for(let ce=0;ce<fe.length;ce++){let xe=fe[ce],ye=null;if(p!==null)ye=p.getViewport(xe);else{let Y=u.getViewSubImage(f,xe);ye=Y.viewport,ce===0&&(e.setRenderTargetTextures(x,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(x))}let ne=B[ce];ne===void 0&&(ne=new Mn,ne.layers.enable(ce),ne.viewport=new mt,B[ce]=ne),ne.matrix.fromArray(xe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(xe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ye.x,ye.y,ye.width,ye.height),ce===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ae===!0&&D.cameras.push(ne)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ce=u.getDepthInformation(fe[0]);ce&&ce.isValid&&ce.texture&&m.init(ce,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ce=0;ce<fe.length;ce++){let xe=fe[ce].camera;if(xe){let ye=g[xe];ye||(ye=new wa,g[xe]=ye);let ne=u.getCameraImage(xe);ye.sourceTexture=ne}}}}for(let fe=0;fe<S.length;fe++){let ae=M[fe],me=S[fe];ae!==null&&me!==void 0&&me.update(ae,ue,c||o)}Z&&Z(H,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),d=null}),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}},gC=new Ge,ey=new He;function vC(i,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function n(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===fn&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===fn&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let o=e.get(r),a=o.envMap,l=o.envMapRotation;a&&(s.envMap.value=a,s.envMapRotation.value.setFromMatrix4(gC.makeRotationFromEuler(l)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&s.envMapRotation.value.premultiply(ey),s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,tf(i)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,o,a,l){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?n(s,r):r.isMeshLambertMaterial?(n(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(n(s,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(s,r)):r.isMeshPhongMaterial?(n(s,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(n(s,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(s,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===fn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(s,r,l)):r.isMeshMatcapMaterial?(n(s,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(s,r)):r.isMeshDepthMaterial?n(s,r):r.isMeshDistanceMaterial?(n(s,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(s,r)):r.isMeshNormalMaterial?n(s,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(s,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(s,r)):r.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r,o,a):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function yC(i,e,t,n){let s={},r={};function o(u,f,p,d){if((function(v,m,g,y){let _=v.value,x=m+"_"+g;if(Array.isArray(_)){y[x]===void 0&&(y[x]=[]);let S=y[x],M=!1;for(let T=0;T<_.length;T++)l(_[T],S,T)===!0&&(M=!0);return M}return l(_,y,x)})(u,f,p,d)===!0){let v=u.__offset,m=u.value;if(Array.isArray(m)){let g=0;for(let y=0;y<m.length;y++){let _=m[y],x=c(_,!0);a(_,u.__data,g),g+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else a(m,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,u.__data)}}function a(u,f,p){typeof u=="number"||typeof u=="boolean"?f[p]=u:u.isMatrix3?(f[p]=u.elements[0],f[p+1]=u.elements[1],f[p+2]=u.elements[2],f[p+3]=0,f[p+4]=u.elements[3],f[p+5]=u.elements[4],f[p+6]=u.elements[5],f[p+7]=0,f[p+8]=u.elements[6],f[p+9]=u.elements[7],f[p+10]=u.elements[8],f[p+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-p),p):u.toArray(f,p)}function l(u,f,p){if(f[p]===void 0)return typeof u=="number"||typeof u=="boolean"?f[p]=u:ArrayBuffer.isView(u)?f[p]=u.slice():f[p]=u.clone(),!0;{let d=f[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return f[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,f){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let f=u.target;f.removeEventListener("dispose",h),i.deleteBuffer(s[f.id]),delete s[f.id],delete r[f.id]}return{bind:function(u,f){let p=f.program;n.uniformBlockBinding(u,p,s[u.id])},update:function(u,f){let p=s[u.id];p===void 0&&((function(m){let g=m.uniforms,y=0,_=16;for(let S=0,M=g.length;S<M;S++){let T=Array.isArray(g[S])?g[S]:[g[S]];for(let P=0,L=T.length;P<L;P++){let C=T[P],G=Array.isArray(C.value)?C.value:[C.value],B=Array.isArray(g[S])||Array.isArray(C.value),D=y;for(let k=0,O=G.length;k<O;k++){let U=c(G[k],B),q=y%_,K=q%U.boundary,Z=q+K;y+=K,Z!==0&&_-Z<U.storage&&(y+=_-Z),k===0&&(D=y),y+=U.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((y-D)/Float32Array.BYTES_PER_ELEMENT),C.__offset=D}}let x=y%_;x>0&&(y+=_-x),m.__size=y,m.__cache={}})(u),p=(function(m){let g=i.createBuffer(),y=m.__size,_=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),g})(u),s[u.id]=p,u.addEventListener("dispose",h));let d=f.program;n.updateUBOMapping(u,d);let v=e.render.frame;r[u.id]!==v&&((function(m){let g=s[m.id],y=m.uniforms,_=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let x=0,S=y.length;x<S;x++){let M=y[x];if(Array.isArray(M))for(let T=0,P=M.length;T<P;T++)o(M[T],x,T,_);else o(M,x,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}}}ey.set(-1,0,0,0,1,0,0,0,1);var _C=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function xC(){return Di===null&&(Di=new _a(_C,16,16,lr,Ni),Di.name="DFG_LUT",Di.minFilter=Zn,Di.magFilter=Zn,Di.wrapS=hh,Di.wrapT=hh,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var bh=class{constructor(e={}){let{canvas:t=pv(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=fi}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=p,m=new Set([dp,up,hp]),g=new Set([fi,Os,Va,ar,lp,cp]),y=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,M=null,T=[],P=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Li,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,G=!1,B=null,D=null,z=null,k=null;this._outputColorSpace=mi;let O=0,U=0,q=null,K=-1,Z=null,pe=new mt,H=new mt,ue=null,fe=new je(0),ae=0,me=t.width,ce=t.height,xe=1,ye=null,ne=null,Y=new mt(0,0,me,ce),se=new mt(0,0,me,ce),I=!1,te=new Ps,E=new Sa,b=!1,N=!1,j=new Ge,X=new R,Q=new mt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},F=!1;function re(){return q===null?xe:1}let ve,Me,he,qe,we,Ce,pt,at,Se,Fe,Je,Ft,ft,Ct,Rt,Pe,it,nt,cn,en,Bt,hn,Wi,V=n;function yl(A,W){return t.getContext(A,W)}try{let A={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",Cu,!1),t.addEventListener("webglcontextrestored",Ru,!1),t.addEventListener("webglcontextcreationerror",Pu,!1),V===null){let W="webgl2";if(V=yl(W,A),V===null)throw yl(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Au()}catch(A){throw t.removeEventListener("webglcontextlost",Cu,!1),t.removeEventListener("webglcontextrestored",Ru,!1),t.removeEventListener("webglcontextcreationerror",Pu,!1),ze("WebGLRenderer: "+A.message),A}function Au(){ve=new LT(V),ve.init(),Bt=new pC(V,ve),Me=new wT(V,ve,e,Bt),he=new uC(V,ve),Me.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),D=V.createFramebuffer(),z=V.createFramebuffer(),k=V.createFramebuffer(),qe=new FT(V),we=new JA,Ce=new dC(V,ve,he,we,Me,Bt,qe),pt=new IT(C),at=new kb(V),hn=new MT(V,at),Se=new NT(V,at,qe,hn),Fe=new OT(V,Se,at,hn,qe),nt=new BT(V,Me,Ce),Rt=new ET(we),Je=new ZA(C,pt,ve,Me,hn,Rt),Ft=new vC(C,we),ft=new QA,Ct=new rC(ve),it=new ST(C,pt,he,Fe,d,l),Pe=new hC(C,Fe,Me),Wi=new yC(V,qe,Me,he),cn=new bT(V,ve,qe),en=new DT(V,ve,qe),qe.programs=Je.programs,C.capabilities=Me,C.extensions=ve,C.properties=we,C.renderLists=ft,C.shadowMap=Pe,C.state=he,C.info=qe}v!==fi&&(L=new zT(v,t.width,t.height,a,s,r));let kt=new _f(C,V);function Cu(A){A.preventDefault(),da("WebGLRenderer: Context Lost."),G=!0}function Ru(){da("WebGLRenderer: Context Restored."),G=!1;let A=qe.autoReset,W=Pe.enabled,J=Pe.autoUpdate,ie=Pe.needsUpdate,ee=Pe.type;Au(),qe.autoReset=A,Pe.enabled=W,Pe.autoUpdate=J,Pe.needsUpdate=ie,Pe.type=ee}function Pu(A){ze("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Vm(A){let W=A.target;W.removeEventListener("dispose",Vm),(function(J){(function(ie){let ee=we.get(ie).programs;ee!==void 0&&(ee.forEach(function(ge){Je.releaseProgram(ge)}),ie.isShaderMaterial&&Je.releaseShaderCache(ie))})(J),we.remove(J)})(W)}function Gm(A,W,J,ie){B!==null&&A.isNodeMaterial&&B.setObject(ie,A),b===!0&&Rt.setState(A,J,!1),A.transparent===!0&&A.side===Ii&&A.forceSinglePass===!1?(A.side=fn,A.needsUpdate=!0,Fo(A,W,ie),A.side=uo,A.needsUpdate=!0,Fo(A,W,ie),A.side=Ii):Fo(A,W,ie)}this.xr=kt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=ve.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ve.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(A){A!==void 0&&(xe=A,this.setSize(me,ce,!1))},this.getSize=function(A){return A.set(me,ce)},this.setSize=function(A,W,J=!0){kt.isPresenting?Oe("WebGLRenderer: Can't change size while VR device is presenting."):(me=A,ce=W,t.width=Math.floor(A*xe),t.height=Math.floor(W*xe),J===!0&&(t.style.width=A+"px",t.style.height=W+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,A,W))},this.getDrawingBufferSize=function(A){return A.set(me*xe,ce*xe).floor()},this.setDrawingBufferSize=function(A,W,J){me=A,ce=W,xe=J,t.width=Math.floor(A*J),t.height=Math.floor(W*J),this.setViewport(0,0,A,W)},this.setEffects=function(A){if(v!==fi){if(A){for(let W=0;W<A.length;W++)if(A[W].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(A||[])}else ze("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(pe)},this.getViewport=function(A){return A.copy(Y)},this.setViewport=function(A,W,J,ie){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,W,J,ie),he.viewport(pe.copy(Y).multiplyScalar(re()).round())},this.getScissor=function(A){return A.copy(se)},this.setScissor=function(A,W,J,ie){A.isVector4?se.set(A.x,A.y,A.z,A.w):se.set(A,W,J,ie),he.scissor(H.copy(se).multiplyScalar(re()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(A){he.setScissorTest(I=A)},this.setOpaqueSort=function(A){ye=A},this.setTransparentSort=function(A){ne=A},this.getClearColor=function(A){return A.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(A=!0,W=!0,J=!0){let ie=0;if(A){let ee=!1;if(q!==null){let ge=q.texture.format;ee=m.has(ge)}if(ee){let ge=q.texture.type,be=g.has(ge),Ee=it.getClearColor(),Re=it.getClearAlpha(),Be=Ee.r,lt=Ee.g,ht=Ee.b;be?(y[0]=Be,y[1]=lt,y[2]=ht,y[3]=Re,V.clearBufferuiv(V.COLOR,0,y)):(_[0]=Be,_[1]=lt,_[2]=ht,_[3]=Re,V.clearBufferiv(V.COLOR,0,_))}else ie|=V.COLOR_BUFFER_BIT}W&&(ie|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&(ie|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&V.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",Cu,!1),t.removeEventListener("webglcontextrestored",Ru,!1),t.removeEventListener("webglcontextcreationerror",Pu,!1),it.dispose(),ft.dispose(),Ct.dispose(),Ce.dispose(),we.dispose(),pt.dispose(),Fe.dispose(),Se.dispose(),hn.dispose(),Wi.dispose(),Je.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",Hm),kt.removeEventListener("sessionend",Wm),js.stop()},this.renderBufferDirect=function(A,W,J,ie,ee,ge){W===null&&(W=oe);let be=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ee=(function(rt,Mt,on,Ve,We){Mt.isScene!==!0&&(Mt=oe),Ce.resetTextureUnits();let ii=Mt.fog,Nu=Ve.isMeshStandardMaterial||Ve.isMeshLambertMaterial||Ve.isMeshPhongMaterial?Mt.environment:null,Bo=q===null?C.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:ot.workingColorSpace,Oo=Ve.isMeshStandardMaterial||Ve.isMeshLambertMaterial&&!Ve.envMap||Ve.isMeshPhongMaterial&&!Ve.envMap,yi=pt.get(Ve.envMap||Nu,Oo),br=Ve.vertexColors===!0&&!!on.attributes.color&&on.attributes.color.itemSize===4,qi=!!on.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),Du=!!on.morphAttributes.position,wr=!!on.morphAttributes.normal,Bx=!!on.morphAttributes.color,Fu=Li;Ve.toneMapped&&(q!==null&&q.isXRRenderTarget!==!0||(Fu=C.toneMapping));let Km=on.morphAttributes.position||on.morphAttributes.normal||on.morphAttributes.color,Ox=Km!==void 0?Km.length:0,$e=we.get(Ve),Xi=M.state.lights;if(b===!0&&(N===!0||rt!==Z)){let yt=rt===Z&&Ve.id===K;Rt.setState(Ve,rt,yt)}let si=!1,Bu=!1;Ve.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Xi.state.version||We.isBatchedMesh&&$e.batching===!1?si=!0:We.isBatchedMesh||$e.batching!==!0?We.isBatchedMesh&&$e.batchingColor===!0&&We._colorsTexture===null||We.isBatchedMesh&&$e.batchingColor===!1&&We._colorsTexture!==null||We.isInstancedMesh&&$e.instancing===!1?si=!0:We.isInstancedMesh||$e.instancing!==!0?We.isSkinnedMesh&&$e.skinning===!1?si=!0:We.isSkinnedMesh||$e.skinning!==!0?We.isInstancedMesh&&$e.instancingColor===!0&&We.instanceColor===null||We.isInstancedMesh&&$e.instancingColor===!1&&We.instanceColor!==null||We.isInstancedMesh&&$e.instancingMorph===!0&&We.morphTexture===null||We.isInstancedMesh&&$e.instancingMorph===!1&&We.morphTexture!==null||$e.envMap!==yi||Ve.fog===!0&&$e.fog!==ii?si=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===Rt.numPlanes&&$e.numIntersection===Rt.numIntersection?$e.vertexAlphas!==br||$e.vertexTangents!==qi||$e.morphTargets!==Du||$e.morphNormals!==wr||$e.morphColors!==Bx||$e.morphTargetsCount!==Ox||$e.numLightProbeGrids!==Ym(M.state.lightProbeGridArray)?si=!0:$e.outputColorSpace===Bo&&$e.toneMapping===Fu||(Bu=!0):si=!0:si=!0:si=!0:si=!0:(si=!0,$e.__version=Ve.version);let ys=$e.currentProgram;si!==!0&&Bu!==!0||(ys=Bu===!0?(function(yt,Hn,ri,zo,e0){let Ys=we.get(yt),t0=Ys.currentProgram.id+","+zo+","+e0,ko=Ys.programVariants.get(t0);return ko===void 0?(ko=Fo(yt,Hn,ri),Ys.programVariants.set(t0,ko)):(Ys.currentProgram=ko,Ys.uniformsList=null,Ys.outputColorSpace=zo,Ys.toneMapping=e0),ko})(Ve,Mt,We,Bo,Fu):Fo(Ve,Mt,We),B&&Ve.isNodeMaterial&&B.onUpdateProgram(Ve,ys,$e));let Qm=!1,Uo=!1,Ou=!1,bt=ys.getUniforms(),Vn=$e.uniforms;if(he.useProgram(ys.program)&&(Qm=!0,Uo=!0,Ou=!0),Ve.id!==K&&(K=Ve.id,Uo=!0),Qm||Z!==rt){he.buffers.depth.getReversed()&&rt.reversedDepth!==!0&&(rt._reversedDepth=!0,rt.updateProjectionMatrix()),bt.setValue(V,"projectionMatrix",rt.projectionMatrix),bt.setValue(V,"viewMatrix",rt.matrixWorldInverse);let yt=bt.map.cameraPosition;yt!==void 0&&yt.setValue(V,X.setFromMatrixPosition(rt.matrixWorld)),Me.logarithmicDepthBuffer&&bt.setValue(V,"logDepthBufFC",2/(Math.log(rt.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&bt.setValue(V,"isOrthographic",rt.isOrthographicCamera===!0),Z!==rt&&(Z=rt,Uo=!0,Ou=!0)}if($e.needsLights&&(Xi.state.sunShadowMap.length>0&&bt.setValue(V,"sunShadowMap",Xi.state.sunShadowMap,Ce),Xi.state.directionalShadowMap.length>0&&bt.setValue(V,"directionalShadowMap",Xi.state.directionalShadowMap,Ce),Xi.state.spotShadowMap.length>0&&bt.setValue(V,"spotShadowMap",Xi.state.spotShadowMap,Ce),Xi.state.pointShadowMap.length>0&&bt.setValue(V,"pointShadowMap",Xi.state.pointShadowMap,Ce)),We.isSkinnedMesh){bt.setOptional(V,We,"bindMatrix"),bt.setOptional(V,We,"bindMatrixInverse");let yt=We.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),bt.setValue(V,"boneTexture",yt.boneTexture,Ce))}We.isBatchedMesh&&(bt.setOptional(V,We,"batchingTexture"),bt.setValue(V,"batchingTexture",We._matricesTexture,Ce),bt.setOptional(V,We,"batchingIdTexture"),bt.setValue(V,"batchingIdTexture",We._indirectTexture,Ce),bt.setOptional(V,We,"batchingColorTexture"),We._colorsTexture!==null&&bt.setValue(V,"batchingColorTexture",We._colorsTexture,Ce));let Uu=on.morphAttributes;if(Uu.position===void 0&&Uu.normal===void 0&&Uu.color===void 0||nt.update(We,on,ys),(Uo||$e.receiveShadow!==We.receiveShadow)&&($e.receiveShadow=We.receiveShadow,bt.setValue(V,"receiveShadow",We.receiveShadow)),(Ve.isMeshStandardMaterial||Ve.isMeshLambertMaterial||Ve.isMeshPhongMaterial)&&Ve.envMap===null&&Mt.environment!==null&&(Vn.envMapIntensity.value=Mt.environmentIntensity),Vn.dfgLUT!==void 0&&(Vn.dfgLUT.value=xC()),Uo){if(bt.setValue(V,"toneMappingExposure",C.toneMappingExposure),$e.needsLights&&(Ln=Ou,(Gn=Vn).ambientLightColor.needsUpdate=Ln,Gn.lightProbe.needsUpdate=Ln,Gn.sunLights.needsUpdate=Ln,Gn.sunLightShadows.needsUpdate=Ln,Gn.directionalLights.needsUpdate=Ln,Gn.directionalLightShadows.needsUpdate=Ln,Gn.pointLights.needsUpdate=Ln,Gn.pointLightShadows.needsUpdate=Ln,Gn.spotLights.needsUpdate=Ln,Gn.spotLightShadows.needsUpdate=Ln,Gn.rectAreaLights.needsUpdate=Ln,Gn.hemisphereLights.needsUpdate=Ln),ii&&Ve.fog===!0&&Ft.refreshFogUniforms(Vn,ii),Ft.refreshMaterialUniforms(Vn,Ve,xe,ce,M.state.transmissionRenderTarget[rt.id]),$e.needsLights&&$e.numLightProbeGrids>0){let yt=x,Hn=0;for(let ri of M.state.lightProbeGridArray)ri.texture!==null&&(yt.textures[Hn]=ri.texture,yt.min[Hn]=ri.boundingBox.min,yt.max[Hn]=ri.boundingBox.max,yt.resolution[Hn]=ri.resolution,Hn++);for(let ri in yt)yt[ri].length=Hn;Vn.probesSH.value=yt.textures,Vn.probesMin.value=yt.min,Vn.probesMax.value=yt.max,Vn.probesResolution.value=yt.resolution}vo.upload(V,$m($e),Vn,Ce)}var Gn,Ln;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(vo.upload(V,$m($e),Vn,Ce),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&bt.setValue(V,"center",We.center),bt.setValue(V,"modelViewMatrix",We.modelViewMatrix),bt.setValue(V,"normalMatrix",We.normalMatrix),bt.setValue(V,"modelMatrix",We.matrixWorld),Ve.uniformsGroups!==void 0){let yt=Ve.uniformsGroups;for(let Hn=0,ri=yt.length;Hn<ri;Hn++){let zo=yt[Hn];Wi.update(zo,ys),Wi.bind(zo,ys)}}return ys})(A,W,J,ie,ee);he.setMaterial(ie,be);let Re=J.index,Be=1;if(ie.wireframe===!0){if(Re=Se.getWireframeAttribute(J),Re===void 0)return;Be=2}let lt=J.drawRange,ht=J.attributes.position,Ie=lt.start*Be,st=(lt.start+lt.count)*Be;ge!==null&&(Ie=Math.max(Ie,ge.start*Be),st=Math.min(st,(ge.start+ge.count)*Be)),Re!==null?(Ie=Math.max(Ie,0),st=Math.min(st,Re.count)):ht!=null&&(Ie=Math.max(Ie,0),st=Math.min(st,ht.count));let tn=st-Ie;if(tn<0||tn===1/0)return;let Pt;hn.setup(ee,ie,Ee,J,Re);let It=cn;if(Re!==null&&(Pt=at.get(Re),It=en,It.setIndex(Pt)),ee.isMesh)ie.wireframe===!0?(he.setLineWidth(ie.wireframeLinewidth*re()),It.setMode(V.LINES)):It.setMode(V.TRIANGLES);else if(ee.isLine){let rt=ie.linewidth;rt===void 0&&(rt=1),he.setLineWidth(rt*re()),ee.isLineSegments?It.setMode(V.LINES):ee.isLineLoop?It.setMode(V.LINE_LOOP):It.setMode(V.LINE_STRIP)}else ee.isPoints?It.setMode(V.POINTS):ee.isSprite&&It.setMode(V.TRIANGLES);if(ee.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))It.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let rt=ee._multiDrawStarts,Mt=ee._multiDrawCounts,on=ee._multiDrawCount,Ve=Re?at.get(Re).bytesPerElement:1,We=we.get(ie).currentProgram.getUniforms();for(let ii=0;ii<on;ii++)We.setValue(V,"_gl_DrawID",ii),It.render(rt[ii]/Ve,Mt[ii])}else if(ee.isInstancedMesh)It.renderInstances(Ie,tn,ee.count);else if(J.isInstancedBufferGeometry){let rt=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Mt=Math.min(J.instanceCount,rt);It.renderInstances(Ie,tn,Mt)}else It.render(Ie,tn)},this.compile=function(A,W,J=null){J===null&&(J=A),B!==null&&B.renderStart(A,W,J),M=Ct.get(J),M.init(W),P.push(M),J.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),A!==J&&A.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),N=this.localClippingEnabled,b=Rt.init(this.clippingPlanes,N),b===!0&&Rt.setGlobalState(this.clippingPlanes,W),B!==null&&Pe.render(M.state.shadowsArray,J,W);let ie=new Set;return A.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ge=ee.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){let Ee=ge[be];Gm(Ee,J,W,ee),ie.add(Ee)}else Gm(ge,J,W,ee),ie.add(ge)}),M=P.pop(),B!==null&&B.renderEnd(),ie},this.compileAsync=function(A,W,J=null){let ie=this.compile(A,W,J);return new Promise(ee=>{function ge(){ie.forEach(function(be){let Ee=we.get(be).currentProgram;(Ee===void 0||Ee.isReady())&&ie.delete(be)}),ie.size!==0?setTimeout(ge,10):ee(A)}ve.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Iu=null;function Hm(){js.stop()}function Wm(){js.start()}let js=new Xv;function Lu(A,W,J,ie){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)M.pushLight(A),A.castShadow&&M.pushShadow(A);else if(A.isSprite){let ge=W.isArrayCamera?E:te;if(!A.frustumCulled||A.intersectsFrustum(ge)){ie&&Q.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let be=Fe.update(A),Ee=A.material;Ee.visible&&S.push(A,be,Ee,J,Q.z,null,W)}}else if(A.isMesh||A.isLine||A.isPoints){let ge=W.isArrayCamera?E:te;if(!A.frustumCulled||A.intersectsFrustum(ge)){let be=Fe.update(A),Ee=A.material;if(ie&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Q.copy(A.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Q.copy(be.boundingSphere.center)),Q.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(Ee)){let Re=be.groups;for(let Be=0,lt=Re.length;Be<lt;Be++){let ht=Re[Be],Ie=Ee[ht.materialIndex];Ie&&Ie.visible&&S.push(A,be,Ie,J,Q.z,ht,W)}}else Ee.visible&&S.push(A,be,Ee,J,Q.z,null,W)}}}let ee=A.children;for(let ge=0,be=ee.length;ge<be;ge++)Lu(ee[ge],W,J,ie)}function qm(A,W,J,ie){let{opaque:ee,transmissive:ge,transparent:be}=A;M.setupLightsView(J),b===!0&&Rt.setGlobalState(C.clippingPlanes,J),ie&&he.viewport(pe.copy(ie)),ee.length>0&&_l(ee,W,J),ge.length>0&&_l(ge,W,J),be.length>0&&_l(be,W,J),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function Xm(A,W,J,ie){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let ht=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new On(1,1,{generateMipmaps:!0,type:ht?Ni:fi,minFilter:Bs,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let ee=M.state.transmissionRenderTarget[ie.id],ge=ie.viewport||pe;ee.setSize(ge.z*C.transmissionResolutionScale,ge.w*C.transmissionResolutionScale);let be=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Re=C.getActiveMipmapLevel();C.setRenderTarget(ee),C.getClearColor(fe),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),F&&it.render(J);let Be=C.toneMapping;C.toneMapping=Li;let lt=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),b===!0&&Rt.setGlobalState(C.clippingPlanes,ie),_l(A,J,ie),Ce.updateMultisampleRenderTarget(ee),Ce.updateRenderTargetMipmap(ee),ve.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Ie=0,st=W.length;Ie<st;Ie++){let tn=W[Ie],{object:Pt,geometry:It,material:rt,group:Mt}=tn;if(rt.side===Ii&&Pt.layers.test(ie.layers)){let on=rt.side;rt.side=fn,rt.needsUpdate=!0,jm(Pt,J,ie,It,rt,Mt),rt.side=on,rt.needsUpdate=!0,ht=!0}}ht===!0&&(Ce.updateMultisampleRenderTarget(ee),Ce.updateRenderTargetMipmap(ee))}C.setRenderTarget(be,Ee,Re),C.setClearColor(fe,ae),lt!==void 0&&(ie.viewport=lt),C.toneMapping=Be}function _l(A,W,J){let ie=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,ge=A.length;ee<ge;ee++){let be=A[ee],{object:Ee,geometry:Re,group:Be}=be,lt=be.material;lt.allowOverride===!0&&ie!==null&&(lt=ie),Ee.layers.test(J.layers)&&jm(Ee,W,J,Re,lt,Be)}}function jm(A,W,J,ie,ee,ge){B!==null&&ee.isNodeMaterial&&B.setObject(A,ee),A.onBeforeRender(C,W,J,ie,ee,ge),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),ee.onBeforeRender(C,W,J,ie,A,ge),ee.transparent===!0&&ee.side===Ii&&ee.forceSinglePass===!1?(ee.side=fn,ee.needsUpdate=!0,C.renderBufferDirect(J,W,ie,ee,A,ge),ee.side=uo,ee.needsUpdate=!0,C.renderBufferDirect(J,W,ie,ee,A,ge),ee.side=Ii):C.renderBufferDirect(J,W,ie,ee,A,ge),A.onAfterRender(C,W,J,ie,ee,ge)}function Ym(A){let W=0;for(let J of A)J.texture!==null&&W++;return W}function Fo(A,W,J){W.isScene!==!0&&(W=oe);let ie=we.get(A),ee=M.state.lights,ge=M.state.shadowsArray,be=ee.state.version,Ee=Je.getParameters(A,ee.state,ge,W,J,M.state.lightProbeGridArray),Re=Je.getProgramCacheKey(Ee),Be=ie.programs;ie.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?W.environment:null,ie.fog=W.fog;let lt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ie.envMap=pt.get(A.envMap||ie.environment,lt),ie.envMapRotation=ie.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Be===void 0&&(A.addEventListener("dispose",Vm),Be=new Map,ie.programs=Be,ie.programVariants=new Map);let ht=Be.get(Re);if(ht!==void 0){if(ie.currentProgram===ht&&ie.lightsStateVersion===be)return Zm(A,Ee),ht}else Ee.uniforms=Je.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,J,Ee),A.onBeforeCompile(Ee,C),ht=Je.acquireProgram(Ee,Re),Be.set(Re,ht),ie.uniforms=Ee.uniforms;let Ie=ie.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Ie.clippingPlanes=Rt.uniform),Zm(A,Ee),ie.needsLights=(function(st){return st.isMeshLambertMaterial||st.isMeshToonMaterial||st.isMeshPhongMaterial||st.isMeshStandardMaterial||st.isShadowMaterial||st.isShaderMaterial&&st.lights===!0})(A),ie.lightsStateVersion=be,ie.needsLights&&(Ie.ambientLightColor.value=ee.state.ambient,Ie.lightProbe.value=ee.state.probe,Ie.sunLights.value=ee.state.sun,Ie.sunLightShadows.value=ee.state.sunShadow,Ie.directionalLights.value=ee.state.directional,Ie.directionalLightShadows.value=ee.state.directionalShadow,Ie.spotLights.value=ee.state.spot,Ie.spotLightShadows.value=ee.state.spotShadow,Ie.rectAreaLights.value=ee.state.rectArea,Ie.ltc_1.value=ee.state.rectAreaLTC1,Ie.ltc_2.value=ee.state.rectAreaLTC2,Ie.pointLights.value=ee.state.point,Ie.pointLightShadows.value=ee.state.pointShadow,Ie.hemisphereLights.value=ee.state.hemi,Ie.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ie.sunShadowCascade.value=ee.state.sunShadowCascade,Ie.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ie.spotLightMatrix.value=ee.state.spotLightMatrix,Ie.spotLightMap.value=ee.state.spotLightMap,Ie.pointShadowMatrix.value=ee.state.pointShadowMatrix),ie.numLightProbeGrids=Ym(M.state.lightProbeGridArray),ie.currentProgram=ht,ie.uniformsList=null,ht}function $m(A){if(A.uniformsList===null){let W=A.currentProgram.getUniforms();A.uniformsList=vo.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function Zm(A,W){let J=we.get(A);J.outputColorSpace=W.outputColorSpace,J.batching=W.batching,J.batchingColor=W.batchingColor,J.instancing=W.instancing,J.instancingColor=W.instancingColor,J.instancingMorph=W.instancingMorph,J.skinning=W.skinning,J.morphTargets=W.morphTargets,J.morphNormals=W.morphNormals,J.morphColors=W.morphColors,J.morphTargetsCount=W.morphTargetsCount,J.numClippingPlanes=W.numClippingPlanes,J.numIntersection=W.numClipIntersection,J.vertexAlphas=W.vertexAlphas,J.vertexTangents=W.vertexTangents,J.toneMapping=W.toneMapping}function Jm(A){let W=we.get(A);return W.__readFormat===A.format&&W.__readType===A.type||(W.__readFormat=A.format,W.__readType=A.type,W.__formatReadable=Me.textureFormatReadable(A.format),W.__typeReadable=Me.textureTypeReadable(A.type)),W}js.setAnimationLoop(function(A){Iu&&Iu(A)}),typeof self<"u"&&js.setContext(self),this.setAnimationLoop=function(A){Iu=A,kt.setAnimationLoop(A),A===null?js.stop():js.start()},kt.addEventListener("sessionstart",Hm),kt.addEventListener("sessionend",Wm),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0)return void ze("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(G===!0)return;B!==null&&B.renderStart(A,W);let J=kt.enabled===!0&&kt.isPresenting===!0,ie=L!==null&&(q===null||J)&&L.begin(C,q);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),kt.enabled!==!0||kt.isPresenting!==!0||L!==null&&L.isCompositing()!==!1||(kt.cameraAutoUpdate===!0&&kt.updateCamera(W),W=kt.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,W,q),M=Ct.get(A,P.length),M.init(W),M.state.textureUnits=Ce.getTextureUnits(),P.push(M),j.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?E.setFromArrayCamera(W):te.setFromProjectionMatrix(j,$p,W.reversedDepth),N=this.localClippingEnabled,b=Rt.init(this.clippingPlanes,N),S=ft.get(A,T.length),S.init(),T.push(S),this.info.render.frame++,kt.enabled===!0&&kt.isPresenting===!0){let ge=C.xr.getDepthSensingMesh();ge!==null&&Lu(ge,W,-1/0,C.sortObjects)}Lu(A,W,0,C.sortObjects),S.finish(),B!==null&&B.updateLights(M.state.lightsArray),C.sortObjects===!0&&S.sort(ye,ne),F=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,F&&it.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),b===!0&&Rt.beginShadows();let ee=M.state.shadowsArray;if(Pe.render(ee,A,W),b===!0&&Rt.endShadows(),(ie&&L.hasRenderPass())===!1){let ge=S.opaque,be=S.transmissive;if(M.setupLights(),W.isArrayCamera){let Ee=W.cameras;if(be.length>0)for(let Re=0,Be=Ee.length;Re<Be;Re++)Xm(ge,be,A,Ee[Re]);F&&it.render(A);for(let Re=0,Be=Ee.length;Re<Be;Re++){let lt=Ee[Re];qm(S,A,lt,lt.viewport)}}else be.length>0&&Xm(ge,be,A,W),F&&it.render(A),qm(S,A,W)}q!==null&&U===0&&(Ce.updateMultisampleRenderTarget(q),Ce.updateRenderTargetMipmap(q)),ie&&L.end(C),A.isScene===!0&&A.onAfterRender(C,A,W),hn.resetDefaultState(),K=-1,Z=null,P.pop(),P.length>0?(M=P[P.length-1],Ce.setTextureUnits(M.state.textureUnits),b===!0&&Rt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,T.pop(),S=T.length>0?T[T.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(A,W,J){let ie=we.get(A);ie.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),we.get(A.texture).__webglTexture=W,we.get(A.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:J,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,W){let J=we.get(A);J.__webglFramebuffer=W,J.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(A,W=0,J=0){q=A,O=W,U=J;let ie=null,ee=!1,ge=!1;if(A){let be=we.get(A);if(be.__useDefaultFramebuffer!==void 0)return he.bindFramebuffer(V.FRAMEBUFFER,be.__webglFramebuffer),pe.copy(A.viewport),H.copy(A.scissor),ue=A.scissorTest,he.viewport(pe),he.scissor(H),he.setScissorTest(ue),void(K=-1);if(be.__webglFramebuffer===void 0)Ce.setupRenderTarget(A);else if(be.__hasExternalTextures)Ce.rebindTextures(A,we.get(A.texture).__webglTexture,we.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Be=A.depthTexture;if(be.__boundDepthTexture!==Be){if(Be!==null&&we.has(Be)&&(A.width!==Be.image.width||A.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(A)}}let Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ge=!0);let Re=we.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ie=Array.isArray(Re[W])?Re[W][J]:Re[W],ee=!0):ie=A.samples>0&&Ce.useMultisampledRTT(A)===!1?we.get(A).__webglMultisampledFramebuffer:Array.isArray(Re)?Re[J]:Re,pe.copy(A.viewport),H.copy(A.scissor),ue=A.scissorTest}else pe.copy(Y).multiplyScalar(xe).floor(),H.copy(se).multiplyScalar(xe).floor(),ue=I;if(J!==0&&(ie=D),he.bindFramebuffer(V.FRAMEBUFFER,ie)&&he.drawBuffers(A,ie),he.viewport(pe),he.scissor(H),he.setScissorTest(ue),ee){let be=we.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+W,be.__webglTexture,J)}else if(ge){let be=W;for(let Ee=0;Ee<A.textures.length;Ee++){let Re=we.get(A.textures[Ee]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ee,Re.__webglTexture,J,be)}}else if(A!==null&&J!==0){let be=we.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,be.__webglTexture,J)}K=-1},this.readRenderTargetPixels=function(A,W,J,ie,ee,ge,be,Ee=0){if(!A||!A.isWebGLRenderTarget)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be],Array.isArray(Re)&&(Re=Re[0])),Re){he.bindFramebuffer(V.FRAMEBUFFER,Re);try{let Be=A.textures[Ee],lt=Be.format,ht=Be.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let Ie=Jm(Be);if(Ie.__formatReadable===!1)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)return void ze("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=A.width-ie&&J>=0&&J<=A.height-ee&&V.readPixels(W,J,ie,ee,Bt.convert(lt),Bt.convert(ht),ge)}finally{let Be=q!==null?we.get(q).__webglFramebuffer:null;he.bindFramebuffer(V.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(A,W,J,ie,ee,ge,be,Ee=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=we.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be],Array.isArray(Re)&&(Re=Re[0])),Re){if(W>=0&&W<=A.width-ie&&J>=0&&J<=A.height-ee){he.bindFramebuffer(V.FRAMEBUFFER,Re);let Be=A.textures[Ee],lt=Be.format,ht=Be.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+Ee);let Ie=Jm(Be);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,st),V.bufferData(V.PIXEL_PACK_BUFFER,ge.byteLength,V.STREAM_READ),V.readPixels(W,J,ie,ee,Bt.convert(lt),Bt.convert(ht),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let tn=q!==null?we.get(q).__webglFramebuffer:null;he.bindFramebuffer(V.FRAMEBUFFER,tn);let Pt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await mv(V,Pt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,st),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ge),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(st),V.deleteSync(Pt),ge}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,J=0){let ie=Math.pow(2,-J),ee=Math.floor(A.image.width*ie),ge=Math.floor(A.image.height*ie),be=W!==null?W.x:0,Ee=W!==null?W.y:0;Ce.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,be,Ee,ee,ge),he.unbindTexture()},this.copyTextureToTexture=function(A,W,J=null,ie=null,ee=0,ge=0){let be,Ee,Re,Be,lt,ht,Ie,st,tn,Pt=A.isCompressedTexture?A.mipmaps[ge]:A.image;if(J!==null)be=J.max.x-J.min.x,Ee=J.max.y-J.min.y,Re=J.isBox3?J.max.z-J.min.z:1,Be=J.min.x,lt=J.min.y,ht=J.isBox3?J.min.z:0;else{let yi=Math.pow(2,-ee);be=Math.floor(Pt.width*yi),Ee=Math.floor(Pt.height*yi),Re=A.isDataArrayTexture?Pt.depth:A.isData3DTexture?Math.floor(Pt.depth*yi):1,Be=0,lt=0,ht=0}ie!==null?(Ie=ie.x,st=ie.y,tn=ie.z):(Ie=0,st=0,tn=0);let It=Bt.convert(W.format),rt=Bt.convert(W.type),Mt;W.isData3DTexture?(Ce.setTexture3D(W,0),Mt=V.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ce.setTexture2DArray(W,0),Mt=V.TEXTURE_2D_ARRAY):(Ce.setTexture2D(W,0),Mt=V.TEXTURE_2D),he.activeTexture(V.TEXTURE0),he.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,W.flipY),he.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),he.pixelStorei(V.UNPACK_ALIGNMENT,W.unpackAlignment);let on=he.getParameter(V.UNPACK_ROW_LENGTH),Ve=he.getParameter(V.UNPACK_IMAGE_HEIGHT),We=he.getParameter(V.UNPACK_SKIP_PIXELS),ii=he.getParameter(V.UNPACK_SKIP_ROWS),Nu=he.getParameter(V.UNPACK_SKIP_IMAGES);he.pixelStorei(V.UNPACK_ROW_LENGTH,Pt.width),he.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pt.height),he.pixelStorei(V.UNPACK_SKIP_PIXELS,Be),he.pixelStorei(V.UNPACK_SKIP_ROWS,lt),he.pixelStorei(V.UNPACK_SKIP_IMAGES,ht);let Bo=A.isDataArrayTexture||A.isData3DTexture,Oo=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){let yi=we.get(A),br=we.get(W),qi=we.get(yi.__renderTarget),Du=we.get(br.__renderTarget);he.bindFramebuffer(V.READ_FRAMEBUFFER,qi.__webglFramebuffer),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,Du.__webglFramebuffer);for(let wr=0;wr<Re;wr++)Bo&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.get(A).__webglTexture,ee,ht+wr),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,we.get(W).__webglTexture,ge,tn+wr)),V.blitFramebuffer(Be,lt,Be+be,lt+Ee,Ie,st,Ie+be,st+Ee,V.DEPTH_BUFFER_BIT,V.NEAREST);he.bindFramebuffer(V.READ_FRAMEBUFFER,null),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(ee!==0||A.isRenderTargetTexture||we.has(A)){let yi=we.get(A),br=we.get(W);he.bindFramebuffer(V.READ_FRAMEBUFFER,z),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let qi=0;qi<Re;qi++)Bo?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,yi.__webglTexture,ee,ht+qi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,yi.__webglTexture,ee),Oo?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,br.__webglTexture,ge,tn+qi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,br.__webglTexture,ge),ee!==0?V.blitFramebuffer(Be,lt,Be+be,lt+Ee,Ie,st,Ie+be,st+Ee,V.COLOR_BUFFER_BIT,V.NEAREST):Oo?V.copyTexSubImage3D(Mt,ge,Ie,st,tn+qi,Be,lt,be,Ee):V.copyTexSubImage2D(Mt,ge,Ie,st,Be,lt,be,Ee);he.bindFramebuffer(V.READ_FRAMEBUFFER,null),he.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Oo?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Mt,ge,Ie,st,tn,be,Ee,Re,It,rt,Pt.data):W.isCompressedArrayTexture?V.compressedTexSubImage3D(Mt,ge,Ie,st,tn,be,Ee,Re,It,Pt.data):V.texSubImage3D(Mt,ge,Ie,st,tn,be,Ee,Re,It,rt,Pt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ge,Ie,st,be,Ee,It,rt,Pt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ge,Ie,st,Pt.width,Pt.height,It,Pt.data):V.texSubImage2D(V.TEXTURE_2D,ge,Ie,st,be,Ee,It,rt,Pt);he.pixelStorei(V.UNPACK_ROW_LENGTH,on),he.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ve),he.pixelStorei(V.UNPACK_SKIP_PIXELS,We),he.pixelStorei(V.UNPACK_SKIP_ROWS,ii),he.pixelStorei(V.UNPACK_SKIP_IMAGES,Nu),ge===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&V.generateMipmap(Mt),he.unbindTexture()},this.initRenderTarget=function(A){we.get(A).__webglFramebuffer===void 0&&Ce.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ce.setTextureCube(A,0):A.isData3DTexture?Ce.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ce.setTexture2DArray(A,0):Ce.setTexture2D(A,0),he.unbindTexture()},this.resetState=function(){O=0,U=0,q=null,he.reset(),hn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return $p}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var Qe={id:"trip",name:"\u51FA\u5DEE",caseShell:16758741,caseTrim:16774892,casePaw:16092077,casePocket:13680639,lidStrap:16092077,rug:11069135,rugEdge:16774892,lining:13212275,lidInner:15982528,ground:16242878,bg:16642009,matcap:{key:[1,.95,.84],fill:[.62,.72,.9],ambient:[.64,.61,.58],rim:[1,.96,.9],keyGain:.5},items:{},decals:["ring"],decalColor:"#f58bad"},Th={"shirt.collar":16774892,"shirt.button":16752575,"shirt.pin":16777215,"jeans.bow":16774892,"jeans.heart":16758741,"jeans.stitch":16777215,"book.pages":16774892,"book.spine":16229315,"book.ribbon":13680639,"book.heart":16092077,"book.sticker":16777215,"book.sticker.face":16507840,"book.sticker.ear":13219317,"charger.cable":11069135,"charger.plug":16767144,"charger.plug.tip":16774892,"charger.star":16774079,"charger.eye":9071210,"charger.blush":16361656,"bottle.lid":9427390,"bottle.straw":16758741,"bottle.bow":16774892,"bottle.face":5982824,"bottle.blush":16361656,"ball.stripe":16774892,"ball.mint":11069135,"ball.heart":16752575,"ball.star":16774079,"ball.valve":16774892,"camera.plate":16774892,"camera.side":10868991,"camera.ring":11069135,"camera.ring2":16767144,"camera.glass":5982824,"camera.shutter":16092077,"camera.window":16774079,"camera.bow":16758741,"camera.strap":16774892,"camera.charm":10868991,"socks.cuff":16774892,"socks.bow":16774892,"socks.paw":16774892,"hat.band":16767144,"hat.bow":16758741,"hat.flower":16777215,"hat.flower.core":16774079,"laptop.screen":16774892,"laptop.keys":16774892,"laptop.rainbow1":16758741,"laptop.rainbow2":16774079,"laptop.rainbow3":11069135,"laptop.star1":16767144,"laptop.star2":16758741,"laptop.star3":13680639,"laptop.sticker":16777215,"laptop.sticker.ear":16758741,"laptop.heart":16092077,"kit.zip":16774892,"kit.paw":16774892,"kit.charm":16111024,"toy.muzzle":16767144,"toy.belly":16774892,"toy.earInner":14086651,"toy.nose":9067068,"toy.eye":4861474,"toy.blush":16361656,"toy.bow":16774892},xf=[{id:"trip",name:"\u51FA\u5DEE",packed:!0},{id:"beach",name:"\u6D77\u6EE9",packed:!0},{id:"holiday",name:"\u8282\u65E5",packed:!1},{id:"winter",name:"\u51AC\u65E5",packed:!1}],dr=Qe,_o=()=>dr,zs=i=>typeof i=="number"?i:parseInt(String(i).replace("#",""),16);function SC(i){let e={};for(let n of ct)i.items&&i.items[n.id]!=null&&(e[n.id]=zs(i.items[n.id]));let t={};for(let[n,s]of Object.entries(i.accents||{}))t[n]=zs(s);return{...Qe,...i,caseShell:zs(i.caseShell??Qe.caseShell),caseTrim:zs(i.caseTrim??Qe.caseTrim),lining:zs(i.lining??Qe.lining),lidInner:zs(i.lidInner??Qe.lidInner),ground:zs(i.ground??Qe.ground),bg:zs(i.bg??Qe.bg),matcap:{...Qe.matcap,...i.matcap||{}},items:e,accents:{...Th,...t},decals:Array.isArray(i.decals)?i.decals:[]}}async function MC(i){let e=new AbortController,t=setTimeout(()=>e.abort(),2500);try{let n=await fetch(new URL("assets/themes/"+i+"/theme.json",document.baseURI).href,{signal:e.signal});if(!n.ok)throw new Error("HTTP "+n.status);return SC(await n.json())}finally{clearTimeout(t)}}async function ny(i){let e=i;if(!e)try{e=localStorage.getItem("g01.theme")||"trip"}catch{e="trip"}return Sf(e)}async function Sf(i){let e=xf.find(t=>t.id===i);if(!e||!e.packed||i===Qe.id)dr=Qe;else try{dr=await MC(i)}catch{dr=Qe}try{localStorage.setItem("g01.theme",dr.id)}catch{}return dr}function Mf(i){let e=dr.decals||[];if(!e.length)return null;let t=2166136261;for(let n of i)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return e[t%e.length]}var iy=i=>{let e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]},sy=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2];function ry(i=Qe.matcap){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=n.createImageData(256,256),r=i.key||Qe.matcap.key,o=i.fill||Qe.matcap.fill,a=i.ambient||Qe.matcap.ambient,l=i.rim||Qe.matcap.rim,c=i.keyGain??.78,h=iy([-.5,.62,.6]),u=iy([.6,-.35,.5]);for(let p=0;p<256;p++)for(let d=0;d<256;d++){let v=(d+.5)/256*2-1,m=1-(p+.5)/256*2,g=v*v+m*m,y=Math.sqrt(Math.max(0,1-g)),_=[v,m,y],x=Math.max(0,sy(_,h)),S=Math.max(0,sy(_,u)),M=x**28*.55,T=(1-y)**3*.28,P=(p*256+d)*4;for(let L=0;L<3;L++){let C=a[L]+r[L]*(c*x**1.5+M)+o[L]*.42*S+l[L]*T;s.data[P+L]=Math.round(Math.min(1,C)*255)}s.data[P+3]=255}n.putImageData(s,0,0);let f=new Ri(t);return f.colorSpace=mi,f}var bf=(i,e,t)=>Math.max(e,Math.min(t,i));function Le(i,e,t,n=.04,s=2){n=Math.min(n,i/2-1e-4,e/2-1e-4,t/2-1e-4);let r=new Yn(i,e,t,s,s,s),o=i/2-n,a=e/2-n,l=t/2-n,c=r.attributes.position,h=r.attributes.normal;for(let u=0;u<c.count;u++){let f=c.getX(u),p=c.getY(u),d=c.getZ(u),v=bf(f,-o,o),m=bf(p,-a,a),g=bf(d,-l,l),y=f-v,_=p-m,x=d-g,S=Math.hypot(y,_,x)||1;y/=S,_/=S,x/=S,c.setXYZ(u,v+y*n,m+_*n,g+x*n),h.setXYZ(u,y,_,x)}return r}function le(i,e=[0,0,0],t=[0,0,0],n=null,s={}){let r=new Ge().compose(new R(e[0],e[1],e[2]),new wt().setFromEuler(new Un(t[0],t[1],t[2])),new R(...n||[1,1,1]));return i.applyMatrix4(r),{geo:i,...s}}var Wt=(i,e,t,n=18)=>new bn(i,e,t,n),Ze=(i,e=16,t=12,...n)=>new Ns(i,e,t,...n),$t=Math.PI/2;function oy(i,e=[0,0,0],t=[0,0,0]){let n=new Ge().compose(new R(e[0],e[1],e[2]),new wt().setFromEuler(new Un(t[0],t[1],t[2])),new R(1,1,1));for(let s of i)s.geo.applyMatrix4(n);return i}function Vs(i,e,t=[0,0,0],n=[0,0,0]){let s=o=>le(Ze(i*.55,10,8),[o*i*.62,0,0],[0,0,o*.5],[1.3,.5,.8],{accent:e}),r=le(Ze(i*.32,8,6),[0,0,.004],[0,0,0],[1,.75,1],{accent:e});return oy([s(-1),s(1),r],t,n)}function xo(i,e=.02){let t=i,n=new pi;n.moveTo(0,-t),n.bezierCurveTo(-1.4*t,-.4*t,-1.6*t,.75*t,-.55*t,.85*t),n.bezierCurveTo(-.2*t,.9*t,0,.7*t,0,.45*t),n.bezierCurveTo(0,.7*t,.2*t,.9*t,.55*t,.85*t),n.bezierCurveTo(1.6*t,.75*t,1.4*t,-.4*t,0,-t);let s=new Ls(n,{depth:e,bevelEnabled:!0,bevelThickness:e*.3,bevelSize:e*.3,bevelSegments:2,curveSegments:10});return s.translate(0,0,-e/2),s}var Ah=(i,e,t,n=.02)=>le(xo(i,n),t,[-$t,0,0],null,{accent:e});function wC(i,e=.012){let t=new pi;for(let s=0;s<10;s++){let r=s%2?i*.45:i,o=Math.PI/2+s/10*Math.PI*2;s?t.lineTo(Math.cos(o)*r,Math.sin(o)*r):t.moveTo(Math.cos(o)*r,Math.sin(o)*r)}t.closePath();let n=new Ls(t,{depth:e,bevelEnabled:!1,curveSegments:4});return n.translate(0,0,-e/2),n}var ks=(i,e,t,n=0)=>le(wC(i),t,[-$t,0,n],[1,1,1],{accent:e});function Xa(i,e,t,n=[0,0,0]){let s=[le(Ze(i,10,8),[0,-i*.9,0],[0,0,0],[1.15,1,.4],{accent:e})];for(let[r,o,a]of[[-1.15,.45,.55],[-.42,1.05,.6],[.42,1.05,.6],[1.15,.45,.55]])s.push(le(Ze(i*a,8,6),[r*i,o*i,0],[0,0,0],[1,1,.4],{accent:e}));return oy(s,t,n)}function Ch(i){let e=[],t=[],n=[],s=[];for(let o of i){let a=o.geo.index?o.geo.toNonIndexed():o.geo,l=a.attributes.position,c=a.attributes.normal;for(let h=0;h<l.count;h++){let u=l.getX(h),f=l.getY(h),p=l.getZ(h);e.push(u,f,p),t.push(c.getX(h),c.getY(h),c.getZ(h)),n.push(o.where&&o.where(u,f,p)||o.accent||"base"),s.push(o.shade??1)}}let r=new St;return r.setAttribute("position",new De(e,3)),r.setAttribute("normal",new De(t,3)),r.setAttribute("color",new De(new Float32Array(e.length),3)),r.userData={role:n,shade:s},r.computeBoundingSphere(),r}function ay(i,e,t){let n=new je(e),s=i.attributes.color,{role:r,shade:o}=i.userData,a={};for(let l=0;l<r.length;l++){let c=n;r[l]!=="base"&&(c=a[r[l]]||(a[r[l]]=new je(t[r[l]]??16777215))),s.setXYZ(l,c.r*o[l],c.g*o[l],c.b*o[l])}s.needsUpdate=!0}function EC(i,e,t,n,s=.01){let r=new pi,o=i/2-s,a=e/2-s,l=.05;r.moveTo(-o+l,-a),r.lineTo(o-l,-a),r.quadraticCurveTo(o,-a,o,-a+l),r.lineTo(o,a-l),r.quadraticCurveTo(o,a,o-l,a),r.lineTo(n,a),r.absarc(0,a,n,0,Math.PI,!0),r.lineTo(-o+l,a),r.quadraticCurveTo(-o,a,-o,a-l),r.lineTo(-o,-a+l),r.quadraticCurveTo(-o,-a,-o+l,-a);let c=Math.max(.004,t-2*s),h=new Ls(r,{depth:c,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:10});return h.rotateX(Math.PI/2),h.translate(0,c/2,0),h}var TC={shirt:()=>[le(Le(.36,.2,.46,.06),[0,0,.01]),le(Le(.13,.17,.22,.05),[-.225,0,-.09],[0,.22,0]),le(Le(.13,.17,.22,.05),[.225,0,-.09],[0,-.22,0]),le(Le(.37,.08,.08,.035),[0,-.06,.21],[0,0,0],null,{shade:1.05}),le(Le(.17,.05,.07,.02),[0,.1,-.2],[0,0,0],null,{accent:"shirt.collar"}),le(Le(.04,.014,.26,.006),[0,.103,.04],[0,0,0],null,{shade:.9}),Ah(.034,"shirt.button",[0,.1,.07],.014),le(Ze(.028,8,6),[-.075,.102,.02],[0,.3,0],[1.4,.3,.7],{accent:"shirt.pin"}),le(Ze(.02,8,6),[.07,.102,.1],[0,-.4,0],[1.3,.3,.6],{accent:"shirt.pin"})],jeans:()=>[le(Le(.5,.26,.18,.06),[0,0,-.18]),le(Le(.17,.26,.38,.055),[-.135,-.01,.08],[0,-.04,0]),le(Le(.17,.26,.38,.055),[.135,-.01,.08],[0,.08,0]),le(Le(.5,.02,.05,.01),[0,.135,-.245],[0,0,0],null,{shade:1.06}),le(Le(.12,.012,.09,.02),[-.15,.134,-.17],[0,0,0],null,{shade:.93}),le(Le(.12,.012,.09,.02),[.15,.134,-.17],[0,0,0],null,{shade:.93}),...Vs(.045,"jeans.bow",[0,.142,-.21],[.15,0,0]),Ah(.045,"jeans.heart",[.135,.124,.02],.012),...[-.218,-.052,.052,.218].map(i=>le(Le(.012,.012,.34,.004),[i,.124,.09],[0,0,0],null,{accent:"jeans.stitch"}))],book:()=>[le(Le(.46,.32,.34,.025)),le(Wt(.045,.045,.46,12),[0,0,-.165],[0,0,$t],null,{accent:"book.spine"}),le(Le(.42,.27,.025,.01),[0,0,.172],[0,0,0],null,{accent:"book.pages"}),le(Le(.04,.012,.1,.004),[.1,-.1,.225],[0,0,.15],null,{accent:"book.ribbon"}),Ah(.075,"book.heart",[0,.163,0],.016),le(Wt(.062,.062,.012,16),[.12,.163,-.08],[0,0,0],[1,1,1],{accent:"book.sticker"}),le(Wt(.04,.04,.014,14),[.12,.164,-.08],[0,0,0],[1,1,1],{accent:"book.sticker.face"}),le(Ze(.016,8,6),[.095,.166,-.105],[0,0,0],[.8,.4,1.2],{accent:"book.sticker.ear"}),le(Ze(.016,8,6),[.145,.166,-.105],[0,0,0],[.8,.4,1.2],{accent:"book.sticker.ear"})],charger:()=>[le(Le(.2,.2,.16,.045),[-.1,0,0]),le(Wt(.018,.018,.07,8),[-.14,.13,0],[0,0,0],[1,1,1],{shade:.96}),le(Wt(.018,.018,.07,8),[-.06,.13,0],[0,0,0],[1,1,1],{shade:.96}),le(Wt(.009,.009,.012,6),[-.125,.03,.082],[$t,0,0],[1,1,1],{accent:"charger.eye"}),le(Wt(.009,.009,.012,6),[-.075,.03,.082],[$t,0,0],[1,1,1],{accent:"charger.eye"}),le(Ze(.03,8,6),[-.145,-.01,.08],[0,0,0],[1,.7,.3],{accent:"charger.blush"}),le(Ze(.03,8,6),[-.055,-.01,.08],[0,0,0],[1,.7,.3],{accent:"charger.blush"}),le(new Rn(.13,.03,8,28),[.08,-.07,0],[$t,0,0],null,{accent:"charger.cable"}),le(new Rn(.1,.028,8,28),[.08,-.072,0],[$t,0,0],null,{accent:"charger.cable"}),le(Wt(.022,.022,.08,10),[.08,-.01,-.15],[$t,0,0],null,{accent:"charger.plug"}),le(Wt(.012,.012,.03,8),[.08,-.01,-.2],[$t,0,0],null,{accent:"charger.plug.tip"}),ks(.035,"charger.star",[-.03,-.035,.17],.4)],bottle:()=>[le(Wt(.15,.135,.34,20),[0,-.07,0]),le(Wt(.155,.155,.03,20),[0,.1,0],[0,0,0],null,{accent:"bottle.lid"}),le(Ze(.15,20,12),[0,.1,0],[0,0,0],[1,.55,1],{accent:"bottle.lid"}),le(Ze(.045,10,8),[-.085,.175,0],[0,0,0],[1,1,.6],{accent:"bottle.lid"}),le(Ze(.045,10,8),[.085,.175,0],[0,0,0],[1,1,.6],{accent:"bottle.lid"}),le(Wt(.014,.014,.16,8),[.03,.18,0],[0,0,-.25],null,{accent:"bottle.straw"}),...Vs(.03,"bottle.bow",[.02,.195,.02],[0,0,0]),le(Ze(.012,8,6),[-.045,0,.152],[0,0,0],[1,.5,.4],{accent:"bottle.face"}),le(Ze(.012,8,6),[.045,0,.152],[0,0,0],[1,.5,.4],{accent:"bottle.face"}),le(Ze(.009,6,5),[0,-.02,.153],[0,0,0],[1,1,.4],{accent:"bottle.face"}),le(Ze(.022,8,6),[-.078,-.015,.138],[0,0,0],[1,.7,.3],{accent:"bottle.blush"}),le(Ze(.022,8,6),[.078,-.015,.138],[0,0,0],[1,.7,.3],{accent:"bottle.blush"})],ball:()=>[le(Ze(.25,22,14),[0,0,0],[0,0,0],null,{where:(i,e,t)=>{let n=Math.floor((Math.atan2(t,i)+Math.PI)/(Math.PI/3));return n===2?"ball.mint":n%2===0?"ball.stripe":null}}),le(xo(.05,.02),[.02,.03,.242],[0,0,0],null,{accent:"ball.heart"}),ks(.022,"ball.star",[-.1,-.08,.222],.3),ks(.018,"ball.star",[-.04,-.14,.196],-.4),ks(.02,"ball.star",[.05,-.13,.206],.8),le(Wt(.025,.025,.015,10),[0,.248,0],[0,0,0],null,{accent:"ball.valve"})],camera:()=>[le(Le(.38,.2,.26,.03),[0,0,-.04]),le(Le(.26,.014,.24,.012),[-.05,.103,-.04],[0,0,0],null,{accent:"camera.plate"}),le(Le(.1,.014,.24,.006),[.13,.103,-.04],[0,0,0],null,{accent:"camera.side"}),le(Le(.012,.16,.22,.006),[.19,0,-.04],[0,0,0],null,{accent:"camera.side"}),le(Wt(.115,.12,.17,20),[0,0,.185],[$t,0,0],null,{shade:1.12}),le(Wt(.095,.095,.03,20),[0,0,.262],[$t,0,0],null,{accent:"camera.ring"}),le(Wt(.08,.08,.012,20),[0,0,.279],[$t,0,0],null,{accent:"camera.ring2"}),le(Wt(.065,.065,.012,20),[0,0,.286],[$t,0,0],null,{accent:"camera.glass"}),le(Le(.12,.05,.1,.02),[0,.115,-.06],[0,0,0],null,{accent:"camera.plate"}),le(Le(.05,.02,.012,.004),[0,.125,-.008],[0,0,0],null,{accent:"camera.ring"}),le(Le(.05,.02,.04,.006),[-.12,.105,-.1],[0,0,0],null,{accent:"camera.shutter"}),le(Le(.05,.014,.04,.004),[.1,.104,-.12],[0,0,0],null,{accent:"camera.window"}),...Vs(.045,"camera.bow",[.14,.118,-.02],[0,.3,0]),le(Le(.022,.012,.12,.005),[.17,-.1,.08],[0,0,0],null,{accent:"camera.strap"}),le(new Rn(.07,.011,6,18),[.14,-.112,.16],[$t,0,0],null,{accent:"camera.strap"}),le(Ze(.02,8,6),[.14,-.09,.235],[0,0,0],[1,1,.8],{accent:"camera.charm"})],socks:()=>[le(Le(.13,.11,.24,.025),[-.035,0,-.03],[0,0,0],null,{where:(i,e,t)=>e>.02&&t<-.09?"socks.cuff":null}),le(Le(.2,.11,.13,.025),[.035,0,.085]),...Vs(.03,"socks.bow",[-.035,.058,-.075],[0,0,0]),...Xa(.011,"socks.paw",[0,.056,.075],[-$t,0,0]),...Xa(.011,"socks.paw",[.07,.056,.1],[-$t,.3,0])],hat:()=>[le(Wt(.25,.23,.03,26),[0,-.075,0]),le(Wt(.125,.145,.16,22),[0,0,0],[0,0,0],null,{where:(i,e)=>e<-.045?"hat.band":null}),...Vs(.06,"hat.bow",[.03,-.055,.155],[.1,0,0]),le(Ze(.02,8,6),[-.04,-.045,.15],[0,0,0],[1,1,.5],{accent:"hat.flower"}),le(Ze(.01,6,5),[-.04,-.043,.158],[0,0,0],[1,1,.5],{accent:"hat.flower.core"})],laptop:()=>[le(EC(.5,.36,.05,.05,.012)),le(Le(.5,.03,.045,.012),[0,.012,-.165],[0,0,0],null,{shade:.92}),le(Le(.42,.01,.16,.004),[0,.027,-.08],[0,0,0],null,{accent:"laptop.screen"}),le(new Rn(.07,.004,4,14,Math.PI),[.1,.033,-.05],[-$t,0,0],null,{accent:"laptop.rainbow1"}),le(new Rn(.06,.004,4,14,Math.PI),[.1,.033,-.05],[-$t,0,0],null,{accent:"laptop.rainbow2"}),le(new Rn(.05,.004,4,14,Math.PI),[.1,.033,-.05],[-$t,0,0],null,{accent:"laptop.rainbow3"}),ks(.014,"laptop.star1",[-.12,.033,-.1],.2),ks(.014,"laptop.star2",[-.05,.033,-.05],-.3),ks(.014,"laptop.star3",[.02,.033,-.12],.5),ks(.014,"laptop.star1",[-.13,.033,-.03],.1),...[0,.035,.07].map((i,e)=>le(Le(.3,.008,.028,.004),[0,.028,i],[0,0,0],null,{accent:"laptop.keys",shade:e%2?.96:1})),le(Le(.08,.006,.04,.004),[0,.029,.105],[0,0,0],null,{accent:"laptop.keys",shade:.97}),le(Wt(.03,.03,.008,14),[-.1,.03,.13],[0,0,0],null,{accent:"laptop.sticker"}),le(Ze(.008,6,5),[-.11,.034,.112],[0,0,0],[.6,.3,1.3],{accent:"laptop.sticker.ear"}),le(Ze(.008,6,5),[-.09,.034,.112],[0,0,0],[.6,.3,1.3],{accent:"laptop.sticker.ear"}),Ah(.018,"laptop.heart",[-.07,.03,.14],.008)],kit:()=>[le(new bn(.1,.1,.28,18,1,!1,Math.PI,Math.PI).rotateZ(-Math.PI/2),[0,-.1,0]),le(Le(.28,.03,.2,.012),[0,-.085,0]),le(Le(.28,.014,.02,.005),[0,.004,0],[0,0,0],null,{accent:"kit.zip"}),le(Le(.06,.012,.026,.005),[.165,-.01,0],[0,0,.5],null,{accent:"kit.zip"}),...Xa(.016,"kit.paw",[0,-.02,.078],[-.78,0,0]),le(Ze(.018,8,6),[.185,-.035,0],[0,0,0],[1,1,.9],{accent:"kit.charm"})],toy:()=>[le(Ze(.115,16,12),[0,-.04,0],[0,0,0],[1,.85,.75],{where:(i,e,t)=>e<-.04&&t>.055?"toy.belly":null}),le(Ze(.09,16,12),[0,.065,.02]),le(Ze(.042,10,8),[-.078,.145,.01]),le(Ze(.042,10,8),[.078,.145,.01]),le(Ze(.026,8,6),[-.078,.148,.046],[0,0,0],[1,1,.5],{accent:"toy.earInner"}),le(Ze(.026,8,6),[.078,.148,.046],[0,0,0],[1,1,.5],{accent:"toy.earInner"}),le(Ze(.04,10,8),[0,.05,.105],[0,0,0],[1,.8,.6],{accent:"toy.muzzle"}),le(Ze(.012,6,5),[0,.058,.128],[0,0,0],[1,.8,.6],{accent:"toy.nose"}),le(Ze(.014,8,6),[-.035,.085,.1],[0,0,0],[1,1,.5],{accent:"toy.eye"}),le(Ze(.014,8,6),[.035,.085,.1],[0,0,0],[1,1,.5],{accent:"toy.eye"}),le(Ze(.018,8,6),[-.06,.045,.09],[0,0,0],[1,.7,.4],{accent:"toy.blush"}),le(Ze(.018,8,6),[.06,.045,.09],[0,0,0],[1,.7,.4],{accent:"toy.blush"}),le(Ze(.045,10,8),[-.135,-.03,.03]),le(Ze(.045,10,8),[.135,-.03,.03]),le(Ze(.035,8,6),[-.07,-.11,.07]),le(Ze(.035,8,6),[.07,-.11,.07]),...Vs(.032,"toy.bow",[.1,.172,.02],[0,0,-.5])]};function ly(i){let e=ct[i],t=Ch((TC[e.id]||(()=>[le(Le(...e.size,.03))]))());return e.id==="socks"&&t.scale(1.3,1.3,1.3),t}function cy(){return Le(1,.026,.07,.008)}function hy(){return Le(.085,.038,.1,.012)}function Rh(i){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");if(i==="ring")n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.arc(64/2,64/2,64/2-6,0,Math.PI*2),n.stroke(),n.filter="blur(2px)",n.drawImage(t,0,0);else{let r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64)}let s=new Ri(t);return s.colorSpace=mi,s}function uy(i,e=Qe.decalColor){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(s.translate(256/2,256/2),s.fillStyle=e,s.strokeStyle=e,s.lineCap="round",s.lineJoin="round",i==="palm"){s.lineWidth=16,s.beginPath(),s.moveTo(-14,96),s.quadraticCurveTo(-6,20,14,-26),s.stroke(),s.lineWidth=12;for(let[o,a]of[[-92,-18],[-70,-62],[-16,-86],[40,-70],[78,-26]])s.beginPath(),s.moveTo(14,-26),s.quadraticCurveTo((14+o)/2,(a-26)/2-40,o,a),s.stroke()}else if(i==="sun"){s.beginPath(),s.arc(0,0,44,0,Math.PI*2),s.fill(),s.lineWidth=12;for(let o=0;o<8;o++){let a=o/8*Math.PI*2;s.beginPath(),s.moveTo(Math.cos(a)*66,Math.sin(a)*66),s.lineTo(Math.cos(a)*92,Math.sin(a)*92),s.stroke()}}else if(i==="shell"){s.beginPath(),s.moveTo(0,84);for(let o=0;o<=8;o++){let a=Math.PI+o/8*Math.PI;s.lineTo(Math.cos(a)*92,Math.sin(a)*92+14)}s.closePath(),s.fill()}else{s.beginPath();for(let o=0;o<10;o++){let a=o%2?40:96,l=-Math.PI/2+o/10*Math.PI*2;s.lineTo(Math.cos(l)*a,Math.sin(l)*a)}s.closePath(),s.fill()}let r=new Ri(n);return r.colorSpace=mi,r}var ms=document.querySelector("#c"),wf=new URLSearchParams(location.search),dy={aa:wf.get("aa")!=="0"&&Ue.RENDER.antialias,pr:wf.has("pr")?nn(Number(wf.get("pr"))||1,.25,2):Math.min(window.devicePixelRatio,Ue.RENDER.maxPixelRatio)},AC=2,Qa=Ue.CASE,ps=null,qt=null,Jt=null;var wo=new R(0,1.6,1).normalize(),py=new R(0,wo.z,-wo.y).normalize(),fy=-.12,Oh=Qe,So=null,Ph=null,mr=null,el=Ue.LIMITS.maxItems,tl=ct.map((i,e)=>ly(e)),Bf=ct.map(i=>new ln({color:16777215,vertexColors:!0,transparent:(i.alpha??1)<1,opacity:i.alpha??1})),CC=new rn({color:0}),Bi=ct.map((i,e)=>{let t=new di(tl[e],Bf[e],el);return t.instanceMatrix.setUsage(hr),t.frustumCulled=!1,t.userData.type=e,t.count=0,t}),Ws=ct.map(()=>[]),Qn=new di(new sr(1,18).rotateX(-Math.PI/2),new rn({map:Rh("blob"),color:7032678,transparent:!0,opacity:.5,depthWrite:!1}),el);Qn.instanceMatrix.setUsage(hr);Qn.frustumCulled=!1;Qn.count=0;Qn.renderOrder=1;var Lh=[],Pf=0,wy=12,RC=7297678,PC=16758531,my=.012,Ey=new ln({color:RC}),Ty=new ln({color:PC}),Oi=new di(cy(),Ey,wy),gs=new di(hy(),Ty,wy);for(let i of[Oi,gs])i.instanceMatrix.setUsage(hr),i.frustumCulled=!1,i.count=0,i.visible=!1,i.renderOrder=2;var Nh=[],Za=0;function Of(){let i=Za>0&&mr!=="silhouette";Oi.visible=i,gs.visible=i}var Ay={shirt:{aspect:512/384},jeans:{aspect:443/512},book:{aspect:512/493},charger:{aspect:512/471},bottle:{aspect:361/512,face:"cam"},ball:{aspect:512/461,face:"cam"},camera:{aspect:512/441},socks:{aspect:394/512},hat:{aspect:512/321},laptop:{aspect:512/430},kit:{aspect:512/363},toy:{aspect:451/512,face:"cam"}},fs={},IC=new Fa;for(let[i,e]of Object.entries(Ay)){let t="assets/items/"+i+".png",n=IC.load(t,()=>{fs[i].ready=!0,Uf(fs[i])},void 0,()=>console.error("[pic] \u8D34\u9762\u56FE\u52A0\u8F7D\u5931\u8D25: "+t));n.colorSpace=mi,n.anisotropy=4;let s=new di(new $n(1,1),new rn({map:n,transparent:!0,alphaTest:.05}),el);s.instanceMatrix.setUsage(hr),s.frustumCulled=!1,s.count=0,s.visible=!1,s.renderOrder=2,fs[i]={mesh:s,free:[],count:0,aspect:e.aspect,face:e.face||"top",ready:!1}}var LC=tl.map(i=>{i.computeBoundingBox();let e=i.boundingBox;return{top:e.max.y,w:e.max.x-e.min.x,h:e.max.y-e.min.y,d:e.max.z-e.min.z}}),NC=new wt().setFromAxisAngle(new R(1,0,0),-Math.PI/2),ja=new wt,pr=new R;function Uf(i){i.mesh.visible=i.ready&&i.count>0&&mr!=="silhouette"}function gy(i){if(i.pic===void 0||i.pic<0)return;let e=i.type,t=fs[ct[e].id];if(!t)return;if(i.fog){Dt.makeScale(0,0,0),t.mesh.setMatrixAt(i.pic,Dt),t.mesh.instanceMatrix.needsUpdate=!0;return}let n=LC[e],s=i.pop||1,r,o;if(t.face==="cam"){r=Math.min(2*i.half.x,n.w)*.92,o=r/t.aspect;let a=Math.min(2*i.half.y,n.h)*.92;o>a&&(o=a,r=o*t.aspect),ja.copy(i.body.quaternion).invert(),pr.copy(wo).applyQuaternion(ja);let l=(Math.abs(pr.x)*i.half.x+Math.abs(pr.y)*i.half.y+Math.abs(pr.z)*i.half.z+.004)*s;pr.copy(wo).multiplyScalar(l).add(i.body.position),ja.copy(Jt.quaternion)}else{r=Math.min(2*i.half.x,n.w)*.92,o=r/t.aspect;let a=Math.min(2*i.half.z,n.d)*.92;o>a&&(o=a,r=o*t.aspect),ja.copy(i.body.quaternion).multiply(NC),pr.set(0,(Math.max(i.half.y,n.top)+.004)*s,0).applyQuaternion(i.body.quaternion).add(i.body.position)}ni.set(r*s,o*s,1),Dt.compose(pr,ja,ni),t.mesh.setMatrixAt(i.pic,Dt),t.mesh.instanceMatrix.needsUpdate=!0}function DC(i){let e=fs[ct[i.type].id];e&&(i.pic=e.free.length?e.free.pop():e.count++,e.mesh.count=e.count,Uf(e))}function FC(i){if(i.pic===void 0||i.pic<0)return;let e=fs[ct[i.type].id];e&&(Dt.makeScale(0,0,0),e.mesh.setMatrixAt(i.pic,Dt),e.mesh.instanceMatrix.needsUpdate=!0,e.free.push(i.pic)),i.pic=-1}var Cy=11187910,BC="#1f2a44",OC=.03,Ry=Le(1,1,1,.12),Py=new ln({color:Cy}),ei=new di(Ry,Py,el);function UC(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle=BC,t.font='bold 104px system-ui, -apple-system, "Segoe UI", "Noto Sans", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("?",128/2,128/2+6);let n=new Ri(e);return n.colorSpace=mi,n}var ti=new di(new $n(1,1),new rn({map:UC(),transparent:!0,depthWrite:!1}),el);for(let i of[ei,ti])i.instanceMatrix.setUsage(hr),i.frustumCulled=!1,i.count=0,i.visible=!1;ei.userData.fog=!0;ti.renderOrder=3;var gn=[],Iy=!1;function Ly(){ei.count=ti.count=gn.length,Uh()}function Uh(){let i=Iy&&mr!=="silhouette";ei.visible=i&&ei.count>0,ti.visible=i&&ti.count>0}function Ny(i){Iy=!!i,Uh()}var Mo=new ln({color:Qe.caseShell}),Ja=new ln({color:Qe.lining}),If=new ln({color:Qe.lidInner}),Jn=new ln({color:Qe.caseTrim}),Dh=new ln({color:Qe.casePaw}),Lf=new ln({color:Qe.casePocket}),Fh=new ln({color:Qe.caseTrim}),Nf=new ln({color:Qe.lidStrap}),zC=new rn({color:14278115}),zf=new rn({color:Qe.ground}),kC=new rn({color:16777215}),Ka=new ui,Dy=[],Fy=go.degToRad(-105),VC=0,Pn={hinge:null,closed:!1,anim:null},Ya=null,$a=null,Kn=null;function Et(i,e,t,n,s,r=Ka){let o=new Ut(i,e);return o.position.set(t,n,s),o.userData.mat=e,r.add(o),Dy.push(o),o}function GC(){let{w:i,d:e,h:t,wall:n}=Qa,s=.01;Et(Le(i+2*n+2*s,.16,e+2*n+2*s,.05),Ja,0,-.08,0);for(let y of[-1,1])Et(Le(n,t,e+2*n+2*s,.03),Mo,y*(i/2+s+n/2),t/2,0),Et(new Yn(s,t-.03,e),Ja,y*(i/2+s/2),(t-.03)/2,0),Et(Le(i,t,n,.03),Mo,0,t/2,y*(e/2+s+n/2)),Et(new Yn(i,t-.03,s),Ja,0,(t-.03)/2,y*(e/2+s/2)),Et(Le(n+2*s+.04,.03,e+2*n+2*s+.04,.012),Jn,y*(i/2+s+n/2),t+.015,0),Et(Le(i,.03,n+2*s+.04,.012),Jn,0,t+.015,y*(e/2+s+n/2));let r=i/2+s+n/2,o=e/2+s+n/2,a=e/2+s+n;for(let y of[-1,1])for(let _ of[-1,1])Et(Le(.28,.28,.28,.09),Jn,y*r,-.02,_*o);Et(Le(i*.4,.08,.08,.03),Mo,0,t*.55,a+.03),Et(Ch(Vs(.12,null,[0,0,0],[Math.PI/2,0,0])),Jn,-.16,t*.55,a+.075),Et(new Rn(.03,.008,6,12),Jn,.28,t*.55-.045,a+.06),Et(xo(.11,.03),Jn,.28,t*.55-.19,a+.06),Et(xo(.065,.014),Dh,.28,t*.55-.19,a+.082);for(let[y,_,x]of[[.78,.26,.2],[1.02,.58,-.35],[-.92,.33,.5]])Et(Ch(Xa(.055,null,[0,0,0],[0,0,x])),Dh,y,_,a+.004);let l=new ui;l.position.set(0,t,-(e/2+s+n)),l.rotation.x=Fy,Ka.add(l),Et(new bn(.045,.045,i*.92,10).rotateZ(Math.PI/2),Jn,0,t,-(e/2+s+n));let c=e+2*n+2*s;Et(Le(i+2*n+2*s,.12,c,.05),Mo,0,.06,c/2,l),Et(Le(i-.1,.04,e-.1,.015),If,0,-.02,c/2,l);for(let y of[-1,1])for(let _ of[.03,c-.03])Et(Le(.26,.2,.26,.08),Jn,y*(i/2+n+s),.06,_,l);Et(Le(i-.4,.012,c*.38,.01),Lf,0,-.047,c*.78,l);let h=i-.4,u=c*.38,f=c*.78;for(let y=0;y<5;y++)Et(Le(.014,.004,u-.08,.002),Fh,-h/2+.1+y*(h-.2)/4,-.0545,f,l);for(let y=0;y<3;y++)Et(Le(h-.08,.004,.014,.002),Fh,0,-.0545,f-u/2+.1+y*(u-.2)/2,l);Et(Le(h+.06,.014,.07,.006),Jn,0,-.05,f-u/2,l);let p=.5,d=.2,v=.92,m=Math.hypot(2*p,v-d),g=Math.atan2(v-d,2*p);for(let y of[-1,1]){let _=y*(p+.08),x=(d+v)/2;for(let S of[-1,1])Et(Le(m,.01,.07,.005),Nf,_,-.047,x,l).rotation.y=S*g;for(let S of[-1,1])for(let M of[-1,1])Et(Le(.1,.012,.1,.03),Jn,_+S*p,-.05,x+M*(v-d)/2,l)}Kn=new Ut(new $n(.7,.7),new rn({transparent:!0,depthWrite:!1,opacity:.92})),Kn.rotation.x=Math.PI/2,Kn.position.set(i*.22,-.045,c*.42),Kn.visible=!1,l.add(Kn),Pn.hinge=l}var zh=new ui,By=[],Oy=new rn({color:Qe.rug}),Uy=new rn({color:Qe.rugEdge}),Zt={w:5.4,d:4.8,x:0,z:.3,r:.42,inset:.24};function Ef(i,e,t){let n=new pi,s=i/2,r=e/2;return n.moveTo(-s+t,-r),n.lineTo(s-t,-r),n.absarc(s-t,-r+t,t,-Math.PI/2,0,!1),n.lineTo(s,r-t),n.absarc(s-t,r-t,t,0,Math.PI/2,!1),n.lineTo(-s+t,r),n.absarc(-s+t,r-t,t,Math.PI/2,Math.PI,!1),n.lineTo(-s,-r+t),n.absarc(-s+t,-r+t,t,Math.PI,Math.PI*1.5,!1),n}function Tf(i,e,t,n,s){let r=new oo(i,6);r.rotateX(-Math.PI/2);let o=new Ut(r,e);return o.position.set(n,t,s),zh.add(o),o}function HC(i){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");n.fillStyle=i,n.beginPath(),n.arc(64/2,64/2,64*.16,0,Math.PI*2),n.fill();let s=new Ri(t);return s.colorSpace=mi,s.wrapS=s.wrapT=ch,s}function WC(){Tf(Ef(Zt.w,Zt.d,Zt.r),Uy,-.17,Zt.x,Zt.z),Tf(Ef(Zt.w-2*Zt.inset,Zt.d-2*Zt.inset,Zt.r-.2),Oy,-.169,Zt.x,Zt.z);let i=HC("#fff6ec");i.repeat.set(1/.6,1/.6),Tf(Ef(Zt.w-2*Zt.inset,Zt.d-2*Zt.inset,Zt.r-.2),new rn({map:i,transparent:!0,depthWrite:!1}),-.167,Zt.x,Zt.z);let e=-.17,t=x=>{let S=new ln({color:x});return By.push(S),S},n=t(11069135),s=t(9427390),r=t(16092077),o=t(16774892),a=t(10868991),l=t(13680639),c=t(15982528),h=(x,S,M,T,P,L)=>{let C=new Ut(x,S);return C.position.set(M,T,P),L&&C.rotation.set(L[0],L[1],L[2]),zh.add(C),C},u=(x,S,M)=>new Ns(.15,10,8).scale(x,S,M),f=-1.82,p=1.35;h(new bn(.2,.15,.26,12),r,f,e+.13,p),h(new bn(.17,.17,.02,12),c,f,e+.26,p),h(u(1.25,.45,.75),n,f-.11,e+.36,p+.03,[0,.4,.5]),h(u(1.25,.45,.75),s,f+.11,e+.36,p-.02,[0,-.6,-.45]),h(u(.5,1.6,.5),n,f,e+.45,p,[.2,0,.1]);let d=1.08,v=1.52;h(Le(.44,.018,.3,.008),o,d,e+.01,v,[0,.18,0]),h(Le(.44,.018,.3,.008),a,d+.02,e+.03,v+.01,[0,-.1,0]),h(Le(.44,.018,.3,.008),l,d-.01,e+.05,v-.01,[0,.05,0]),h(xo(.09,.012),r,d,e+.068,v-.01,[-Math.PI/2,0,.4]);let m=-.78,g=1.74;h(new bn(.15,.12,.3,14),o,m,e+.15,g),h(new sr(.12,14).rotateX(-Math.PI/2),r,m,e+.302,g),h(new Rn(.085,.022,8,14),o,m+.17,e+.16,g,[0,Math.PI/2,0]);let y=1.92,_=.5;h(new bn(.075,.075,.62,12).rotateX(Math.PI/2),c,y,e+.075,_),h(new bn(.08,.08,.09,12).rotateX(Math.PI/2),l,y,e+.075,_)}var Df=[],zy=null,qC=.9,Af=new R;function XC(i){let e=0;for(let t of Df)Af.copy(t).project(i),e=Math.max(e,Math.abs(Af.x),Math.abs(Af.y));return e}function ky(){ps=new bh({canvas:ms,antialias:dy.aa,powerPreference:"high-performance"}),ps.setPixelRatio(dy.pr),ps.shadowMap.enabled=!1,qt=new fa,qt.background=new je(Qe.bg),Jt=new Mn(48,1,.1,60),Ya=new Ut(new $n(30,30),zf),Ya.rotation.x=-Math.PI/2,Ya.position.y=-.17,qt.add(Ya),$a=new Ut(new $n(Qa.w+2.4,Qa.d+2.4),new rn({map:Rh("blob"),color:13209504,transparent:!0,opacity:.6,depthWrite:!1})),$a.rotation.x=-Math.PI/2,$a.position.y=-.165,qt.add($a),qt.add(zh),WC(),qt.add(Ka),GC();for(let e of Bi)qt.add(e);qt.add(Qn),qt.add(Oi),qt.add(gs),qt.add(ei),qt.add(ti);for(let e of Object.values(fs))qt.add(e.mesh);let i=Rh("ring");for(let e=0;e<4;e++){let t=new ya(new io({map:i,color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));t.visible=!1,t.renderOrder=10,qt.add(t),fr.push(t)}return vt.mesh=new Ut(tl[0],new rn({color:16773800,side:fn,transparent:!0,opacity:.9,depthWrite:!1})),vt.mesh.visible=!1,vt.mesh.renderOrder=5,qt.add(vt.mesh),Ka.updateMatrixWorld(!0),Ka.traverse(e=>{if(!e.isMesh)return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;for(let n of[t.min.x,t.max.x])for(let s of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])Df.push(e.localToWorld(new R(n,s,r)))}),zy=new Cn().setFromPoints(Df).getCenter(new R),kh(Oh),{renderer:ps,scene:qt,camera:Jt}}function kh(i){Oh=i,Ph&&Ph.dispose(),Ph=ry(i.matcap||Qe.matcap);for(let e of[...Bf,Mo,Ja,If,Jn,Dh,Lf,Fh,Nf,Ey,Ty,Py,...By])e.matcap=Ph,e.needsUpdate=!0;ct.forEach((e,t)=>ay(tl[t],(i.items&&i.items[e.id])??e.color,i.accents||Th)),Mo.color.set(i.caseShell),Ja.color.set(i.lining),If.color.set(i.lidInner??i.lining),Jn.color.set(i.caseTrim),Dh.color.set(i.casePaw??Qe.casePaw),Lf.color.set(i.casePocket??Qe.casePocket),Fh.color.set(i.caseTrim),Nf.color.set(i.lidStrap??Qe.lidStrap),qt&&qt.background.set(mr==="silhouette"?16777215:i.bg),zf.color.set(i.ground),Oy.color.set(i.rug??Qe.rug),Uy.color.set(i.rugEdge??Qe.rugEdge),Vh(So)}function Vh(i){So=i||null,Kn&&(Kn.visible=!!So&&mr!=="silhouette",So&&(Kn.material.map&&Kn.material.map.dispose(),Kn.material.map=uy(So,Oh.decalColor||Qe.decalColor),Kn.material.needsUpdate=!0))}function Vy(i){mr=i||null;let e=mr==="silhouette";Bi.forEach((t,n)=>t.material=e?CC:Bf[n]);for(let t of Dy)t.material=e?zC:t.userData.mat;Ya.material=e?kC:zf,qt.background.set(e?16777215:Oh.bg),Qn.visible=!e,$a.visible=!e,zh.visible=!e,Of();for(let t of Object.values(fs))Uf(t);Uh();for(let t of fr)t.visible=!1;vt.item=null,Kn.visible=!e&&!!So}function kf(i,e){let t=i?VC:Fy;if(Pn.anim=null,Pn.closed=i,!e){Pn.hinge.rotation.x=t;return}Pn.anim={t0:performance.now(),from:Pn.hinge.rotation.x,to:t}}function Gy(i){if(!Pn.anim)return;let e=nn((i-Pn.anim.t0)/Ue.LID_MS,0,1),t=1-(1-e)**3;Pn.hinge.rotation.x=Pn.anim.from+(Pn.anim.to-Pn.anim.from)*t,e>=1&&(Pn.anim=null)}function Hy(){return Pn.closed}var Dt=new Ge,Hs=new R,Bh=new wt,jC=new R(1,1,1),YC=new wt,ni=new R;function vy(i){if(i.shadow<0)return;let{x:e,y:t,z:n,w:s}=i.body.quaternion,r=1-2*(t*t+n*n),o=2*(e*t-n*s),a=2*(e*n+t*s),l=2*(e*t+n*s),c=1-2*(e*e+n*n),h=2*(t*n-e*s),u=2*(e*n-t*s),f=2*(t*n+e*s),p=1-2*(e*e+t*t),d=i.half.x,v=i.half.y,m=i.half.z,g=Math.abs(r)*d+Math.abs(o)*v+Math.abs(a)*m,y=Math.abs(u)*d+Math.abs(f)*v+Math.abs(p)*m,_=Math.abs(l)*d+Math.abs(c)*v+Math.abs(h)*m;Hs.set(i.body.position.x,i.body.position.y-_+.006,i.body.position.z),ni.set(g*1.3,1,y*1.3),Dt.compose(Hs,YC,ni),Qn.setMatrixAt(i.shadow,Dt),Qn.instanceMatrix.needsUpdate=!0}function $C(i){i.shadow=Lh.length?Lh.pop():Pf++,Qn.count=Pf}function ZC(i){i.shadow<0||(Dt.makeScale(0,0,0),Qn.setMatrixAt(i.shadow,Dt),Qn.instanceMatrix.needsUpdate=!0,Lh.push(i.shadow),i.shadow=-1)}var JC=new wt().setFromAxisAngle(new R(0,1,0),Math.PI/4),Cf=new wt,Ih=new R;function yy(i){if(i.strap<0)return;let t=ct[i.type].shape==="box"?2*Math.hypot(i.half.x,i.half.z)*.92:2*i.half.x*.8;Cf.copy(i.body.quaternion).multiply(JC),Ih.set(0,i.half.y+my,0).applyQuaternion(i.body.quaternion).add(i.body.position),ni.set(t,1,1),Dt.compose(Ih,Cf,ni),Oi.setMatrixAt(i.strap,Dt),Ih.set(0,i.half.y+my+.034,0).applyQuaternion(i.body.quaternion).add(i.body.position),Dt.compose(Ih,Cf,jC),gs.setMatrixAt(i.strap,Dt),Oi.instanceMatrix.needsUpdate=!0,gs.instanceMatrix.needsUpdate=!0}function KC(i){i.strap=Nh.length?Nh.pop():Za++,Oi.count=Za,gs.count=Za,Of()}function QC(i){i.strap<0||(Dt.makeScale(0,0,0),Oi.setMatrixAt(i.strap,Dt),gs.setMatrixAt(i.strap,Dt),Oi.instanceMatrix.needsUpdate=!0,gs.instanceMatrix.needsUpdate=!0,Nh.push(i.strap),i.strap=-1)}function eR(i){let e=(i.pop||1)*2;Hs.copy(i.body.position),Bh.copy(i.body.quaternion),ni.set(i.half.x*e,i.half.y*e,i.half.z*e),Dt.compose(Hs,Bh,ni),ei.setMatrixAt(i.fogSlot,Dt),ei.instanceMatrix.needsUpdate=!0}function gr(i){if(i.fog){eR(i),i.needSync=!1,vy(i),yy(i),gy(i);return}Hs.copy(i.body.position),Bh.copy(i.body.quaternion);let e=i.pop||1;ni.set(e,e,e),Dt.compose(Hs,Bh,ni),Bi[i.type].setMatrixAt(i.slot,Dt),Bi[i.type].instanceMatrix.needsUpdate=!0,i.needSync=!1,vy(i),yy(i),gy(i)}function Vf(i){let e=Ws[i.type];i.fog=!1,i.fogSlot=-1,i.slot=e.length,e.push(i),Bi[i.type].count=e.length,i.shadow>=0||$C(i),i.fixed&&!(i.strap>=0)&&KC(i),Ay[ct[i.type].id]&&!(i.pic>=0)&&DC(i),gr(i)}function Wy(i){let e=Ws[i.type],t=e.length-1;if(i.slot!==t){let n=e[t];e[i.slot]=n,n.slot=i.slot,gr(n)}e.pop(),Bi[i.type].count=t,i.slot=-1}function qy(i){let e=gn.length-1;if(i.fogSlot!==e){let t=gn[e];gn[i.fogSlot]=t,t.fogSlot=i.fogSlot,gr(t)}gn.pop(),i.fogSlot=-1,Ly()}function qs(i){i.fog?qy(i):Wy(i),ZC(i),QC(i),FC(i)}function Xy(i){i.fog||i.slot<0||(Wy(i),i.fogSlot=gn.length,gn.push(i),i.fog=!0,Ly(),gr(i))}function jy(i){if(!i.fog)return;qy(i),i.fog=!1;let e=Ws[i.type];i.slot=e.length,e.push(i),Bi[i.type].count=e.length,gr(i)}function Yy(){for(let i of Ws)i.length=0;for(let i of Bi)i.count=0;Lh.length=0,Pf=0,Qn.count=0,Nh.length=0,Za=0,Oi.count=0,gs.count=0,Of();for(let i of Object.values(fs))i.free.length=0,i.count=0,i.mesh.count=0,i.mesh.visible=!1;gn.length=0,ei.count=0,ti.count=0,Uh()}function $y(){let i=gn.length;for(let e of Ws)i+=e.length;return i}function _y(i){return i.body.sleepState!==AC?(gr(i),i.needSync=!0,!0):i.needSync?(gr(i),!0):!1}function Gh(){let i=!1;for(let e of Ws)for(let t of e)_y(t)&&(i=!0);for(let e of gn)_y(e)&&(i=!0);if(i)for(let e of Bi)e.count&&(e.instanceMatrix.needsUpdate=!0)}var bo=new Map,fr=[],tR=0,vt={mesh:null,item:null,t0:0,ms:0},Gs=0,Eo=!1,Rf=0,xy=new Un,Sy=new wt,Ff=new wt;function Gf(i){Eo=!!i,Eo&&Hf()}function Hf(){for(let i of bo.keys())i.pop=1;bo.clear();for(let i of fr)i.visible=!1;vt.item=null,Gs=0}function Wf(i){Eo||!i||i.state!=="inCase"||(bo.set(i,performance.now()),i.needSync=!0)}function Zy(i){if(Eo||!fr.length)return;let e=fr[tR++%fr.length];e.position.set(i.x,i.y,i.z),e.userData.t0=performance.now(),e.visible=!0,e.material.opacity=.95}function qf(i,e){Eo||!vt.mesh||(vt.item=i,vt.t0=performance.now(),vt.ms=e)}function nl(i){Eo||(Gs=Math.min(1,Gs+i))}function Jy(i){let e=Rf?Math.min(.1,(i-Rf)/1e3):0;Rf=i,Gs>0&&(Gs=Math.max(0,Gs-Te.SHAKE_DECAY*e));for(let[t,n]of bo){if(t.state!=="inCase"){t.pop=1,bo.delete(t);continue}let s=(i-n)/Te.PRESS_MS;s>=1?(t.pop=1,t.needSync=!0,bo.delete(t)):(t.pop=1+(Te.PRESS_POP-1)*(s<.35?s/.35:1-(s-.35)/.65),t.needSync=!0)}for(let t of fr){if(!t.visible)continue;let n=(i-t.userData.t0)/Te.RING_MS;if(n>=1){t.visible=!1;continue}let s=Te.RING_SIZE*(.25+.75*xl.outCubic(n));t.scale.set(s,s,1),t.material.opacity=.95*(1-n*n)}if(vt.item){let t=vt.item;if((i-vt.t0)/vt.ms>=1||t.state!=="inCase")vt.item=null;else{if(vt.mesh.position.copy(t.body.position),vt.mesh.quaternion.copy(t.body.quaternion),t.fog){vt.mesh.geometry=Ry;let s=(t.pop||1)*2*1.1;vt.mesh.scale.set(t.half.x*s,t.half.y*s,t.half.z*s)}else{vt.mesh.geometry=tl[t.type];let s=1.1+.035*Math.sin(i/45);vt.mesh.scale.set(s,s,s)}vt.mesh.material.opacity=.55+.4*Math.sin(i/60)}}vt.mesh.visible=!!vt.item}var Hh=new Ba,My=new de,Ky=new An(new R(0,1,0),0),nR=new An(new R(0,1,0),0),ds=new R;function Xf(i,e){let t=ms.getBoundingClientRect();My.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Hh.setFromCamera(My,Jt)}var by=[...Bi,ei];function jf(i,e){Xf(i,e);for(let s of by)s.boundingSphere=null;let t=Hh.intersectObjects(by,!1);if(!t.length)return null;let n=(t[0].object.userData.fog?gn:Ws[t[0].object.userData.type])[t[0].instanceId];return n&&n.state==="inCase"?{item:n,point:{x:t[0].point.x,y:t[0].point.y,z:t[0].point.z}}:null}function Wh(i,e){return Xf(i,e),Hh.ray.intersectPlane(nR,ds)&&Math.abs(ds.x)<=Qa.w/2&&Math.abs(ds.z)<=Qa.d/2?{x:ds.x,z:ds.z}:null}function Qy(i){Ky.constant=-i}function e_(i,e){return Xf(i,e),Hh.ray.intersectPlane(Ky,ds)?{x:ds.x,y:ds.y,z:ds.z}:null}var iR=new R;function Yf(i,e,t){let n=iR.set(i,e,t).project(Jt),s=ms.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}function t_(){let i=ms.clientWidth,e=ms.clientHeight;if(!i||!e)return!1;ps.setSize(i,e,!1),Jt.aspect=i/e,Jt.updateProjectionMatrix();let t=zy,n=2,s=40;for(let l=0;l<40;l++){let c=(n+s)/2,h=-fy*c*Math.tan(go.degToRad(Jt.fov)/2),u=t.clone().addScaledVector(py,h);Jt.position.copy(u).addScaledVector(wo,c),Jt.lookAt(u),XC(Jt)<=qC?s=c:n=c}let r=s,o=-fy*r*Math.tan(go.degToRad(Jt.fov)/2),a=t.clone().addScaledVector(py,o);return Jt.position.copy(a).addScaledVector(wo,r),Jt.lookAt(a),Ff.copy(Jt.quaternion),!0}function sR(){for(let i=0;i<gn.length;i++){let e=gn[i],{x:t,y:n,z:s,w:r}=e.body.quaternion,o=Math.abs(2*(t*n-s*r))*e.half.x+Math.abs(1-2*(t*t+s*s))*e.half.y+Math.abs(2*(n*s+t*r))*e.half.z,a=nn(Math.min(e.half.x,e.half.z)*2.2,.16,.34);Hs.set(e.body.position.x,e.body.position.y+o+OC+a/2,e.body.position.z),ni.set(a,a,a),Dt.compose(Hs,Jt.quaternion,ni),ti.setMatrixAt(i,Dt)}gn.length&&(ti.instanceMatrix.needsUpdate=!0)}function n_(){let i={},e=0;for(let t of Ws)for(let n of t)n.strap>=0&&e++,n.state==="inCase"&&(i[n.id]="real");for(let t of gn)t.strap>=0&&e++,i[t.id]="fog";return{fog:ei.count,marks:ti.count,fogVisible:ei.visible,markVisible:ti.visible,color:Cy,straps:Oi.visible?e:0,flash:vt.item?{id:vt.item.id,fog:!!vt.item.fog}:null,kinds:i}}function i_(){let i=go.degToRad(Te.SHAKE_MAX_DEG)*Gs*Gs;if(i>0){let e=performance.now()/1e3;xy.set(Math.sin(e*29.7)*i*.7,Math.sin(e*37.1+1.3)*i,Math.sin(e*43.3+2.1)*i*.6,"YXZ"),Sy.setFromEuler(xy),Jt.quaternion.copy(Ff).multiply(Sy)}else Jt.quaternion.copy(Ff);gn.length&&ti.visible&&sR(),ps.render(qt,Jt)}function qh(){return{drawCalls:ps.info.render.calls,triangles:ps.info.render.triangles,pixelRatio:ps.getPixelRatio()}}var Ui=Ue.CASE;function il(i){let e=i.cell??.6;return{cell:e,cols:Math.max(1,Math.floor((Ui.w-.1)/e)),rows:Math.max(1,Math.floor((Ui.d-.1)/e))}}function s_(i,e,t=!1){let{cols:n,rows:s,cell:r}=il(i),o=n*s,a=i.types*i.perType-(t?1:0),l=null,c=null,h=-1;if(t){if(n<2||s<2)throw new Error(`\u5173\u5361\u300C${i.name}\u300D\u683C\u7F51 ${n}\xD7${s} \u653E\u4E0D\u4E0B\u5DE8\u578B\u4EF6\u7684 2\xD72 \u5757\u4F4D`);let x=Math.floor(e()*(n-1)),S=Math.floor(e()*(s-1));h=S*n+x,l=new Set([h,h+1,h+n,h+n+1]),c={x:(x+.5-(n-1)/2)*r,z:(S+.5-(s-1)/2)*r}}let u=Math.floor(a/o),f=new Array(o).fill(u),p=oi(Wn(o),e);for(let x=0;x<a%o;x++)f[p[x]]++;if(i.mound){let x=(n-1)/2,S=(s-1)/2,M=C=>(C%n-x)**2+(Math.floor(C/n)-S)**2,T=Wn(o).sort((C,G)=>M(C)-M(G)),P=Math.max(0,Math.min(Math.floor(i.mound),u-1)),L=Math.floor(o/3);for(let C=0;C<L;C++)f[T[C]]+=P,f[T[o-1-C]]-=P}let d=x=>f[x]+(l&&l.has(x)?1:0),v=Math.max(...Wn(o).map(d)),m=[];for(let x=0;x<v;x++)m.push(oi(Wn(o).filter(S=>l&&l.has(S)?x>=1&&x<f[S]+1:f[S]>x),e));let g=Math.floor(e()*i.types),y=[];l&&y.push({col:h,type:g%i.types,layer:0,giant:!0});let _=y.length;return m.forEach((x,S)=>{for(let M of x)y.push({col:M,type:(_+++g)%i.types,layer:S})}),y.block=l?[...l]:null,y.center=c,y}function r_(i,e){let t=i[0];if(!t||!t.giant)return!1;let n=i.findIndex((r,o)=>o>0&&r.type===e&&r.layer>0);if(n<0)return!1;let s=t.type;return t.type=e,i[n].type=s,!0}function Xh(i,e,t,n,s,r){let{cell:o,cols:a,rows:l}=t,c=s.x+.05,h=s.z+.05,u=nn((i.col%a-(a-1)/2)*o+(r()-.5)*e.jitter,-Ui.w/2+c,Ui.w/2-c),f=nn((Math.floor(i.col/a)-(l-1)/2)*o+(r()-.5)*e.jitter,-Ui.d/2+h,Ui.d/2-h),p=(n[i.col]??0)+s.y+.02;return{x:u,y:p,z:f,euler:[(r()-.5)*e.tilt,(r()-.5)*2*e.yaw,(r()-.5)*e.tilt]}}var $f=.25;function o_(i,e,t,n){let s=nn(i.x+(n()-.5)*e.jitter,-Ui.w/2+t.x+.05,Ui.w/2-t.x-.05),r=nn(i.z+(n()-.5)*e.jitter,-Ui.d/2+t.z+.05,Ui.d/2-t.z-.05),o=t.y+.02;return{x:s,y:o,z:r,euler:[(n()-.5)*e.tilt*$f,(n()-.5)*2*e.yaw*$f,(n()-.5)*e.tilt*$f]}}var a_="g01.";function zi(i,e){try{let t=localStorage.getItem(a_+i);return t==null?e:JSON.parse(t)}catch{return e}}function Xs(i,e){try{localStorage.setItem(a_+i,JSON.stringify(e))}catch{}}var jh=[1,5,10,20,50,100];function l_(i){let e=zi("fail."+i,0)+1;return Xs("fail."+i,e),e}function Zf(i){let e=zi("fail."+i,0),t=0;for(let n of jh)e>=n&&(t=n);return{count:e,tier:t,next:jh.find(n=>n>e)||null}}function sl(){let i=zi("streak",0);return Number.isInteger(i)&&i>0?i:0}function c_(i){let e=i?sl()+1:0;return Xs("streak",e),e}function oR(i){let e=new TextEncoder().encode(JSON.stringify(i)),t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function aR(i){if(!i)return null;try{let e=i.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";let t=atob(e),n=Uint8Array.from(t,s=>s.charCodeAt(0));return JSON.parse(new TextDecoder().decode(n))}catch{return null}}function Yh(){return new Date(Date.now()+480*6e4).toISOString().slice(0,10)}var $h=i=>"daily."+i;function lR(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return 1e3+e%9e3}function h_(i){return{name:"\u6BCF\u65E5\u884C\u674E\u7BB1",types:8,perType:3,seed:lR(i),jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:`\u6BCF\u65E5\u9650\u5B9A \xB7 ${Number(i.slice(5,7))} \u6708 ${Number(i.slice(8,10))} \u65E5 \xB7 \u8FDB\u5EA6\u81EA\u52A8\u4FDD\u5B58\uFF0C\u968F\u65F6\u56DE\u6765\u63A5\u7740\u88C5`}}function Zh(){let i=new URLSearchParams(location.search);return{share:aR(i.get("share")),theme:i.get("theme")||"",artgate:i.get("artgate")||"",dev:i.get("dev")==="1",daily:i.get("daily")==="1",yaw:i.get("yaw")||""}}function u_(i){return location.origin+location.pathname+"?share="+oR(i)}async function d_(i,e,t,n){try{if(window.wx&&typeof window.wx.updateAppMessageShareData=="function")return window.wx.updateAppMessageShareData({title:e,desc:t,link:i,imgUrl:n,success(){},cancel(){}}),"wx"}catch{}try{if(navigator.share)return await navigator.share({title:e,text:t,url:i}),"native"}catch(s){if(s&&s.name==="AbortError")return"abort"}try{return await navigator.clipboard.writeText(i),"copy"}catch{}return"none"}var Jh={PROP:"prop_extra",REVIVE:"revive"};var hR=()=>!!(window.wx&&typeof window.wx.createRewardedVideoAd=="function");function uR(){return Promise.resolve(!1)}var Jf=null;function f_(i){Jf=typeof i=="function"?i:null}var p_=null;function Kf(i){let e=async()=>hR()?uR(i):Jf?!!await Jf(i):!1,t=(p_||Promise.resolve()).then(e,e);return p_=t.then(()=>!1,()=>!1),t.catch(()=>!1)}var Tt={FREE_USES:1,UNDO_DEPTH:10,STASH_CAP:3,MOVEOUT_MAX:3,REVIVE_MAX_GROUPS:2,REVIVE_BACK:2,REVIVE_PER_LEVEL:1,GIFT_STREAK:3,LIST:[{id:"undo",name:"\u64A4\u56DE",tip:"\u64A4\u9500\u4E0A\u4E00\u6B65"},{id:"shuffle",name:"\u6D17\u724C",tip:"\u7BB1\u5185\u91CD\u65B0\u6563\u5E03"},{id:"moveout",name:"\u79FB\u51FA",tip:"\u6258\u76D8\u6700\u591A 3 \u4EF6\u632A\u5230\u6682\u5B58\u533A"}]},m_=Object.fromEntries(Tt.LIST.map(i=>[i.id,i.name]));function Qf(i,e){return(i>>>0)*7919+(e>>>0)*104729+2654435769>>>0}function em(i,e,t,n,s=null){let{cols:r,rows:o}=t,a=r*o,l=Math.floor(i/a),c=new Array(a).fill(l),h=oi(Wn(a),n);for(let d=0;d<i%a;d++)c[h[d]]++;if(e.mound&&l>1){let d=(r-1)/2,v=(o-1)/2,m=x=>(x%r-d)**2+(Math.floor(x/r)-v)**2,g=Wn(a).sort((x,S)=>m(x)-m(S)),y=Math.max(0,Math.min(Math.floor(e.mound),l-1)),_=Math.floor(a/3);for(let x=0;x<_;x++)c[g[x]]+=y,c[g[a-1-x]]-=y}let u=d=>!!s&&s.includes(d),f=Math.max(...Wn(a).map(d=>c[d]+(u(d)?1:0))),p=[];for(let d=0;d<f;d++){let v=oi(Wn(a).filter(m=>u(m)?d>=1&&d<c[m]+1:c[m]>d),n);for(let m of v)p.push(m)}return p}function g_(i,e){let t={};for(let n of i)t[n.type]=(t[n.type]||0)+1;return i.map((n,s)=>({s:n,i:s})).sort((n,s)=>t[n.s.type]-t[s.s.type]||s.i-n.i).slice(0,Math.max(0,e)).map(n=>n.s)}function tm(i){let e={};for(let t of i)(t.state==="inCase"||t.state==="rack"||t.state==="stash")&&(e[t.type]=(e[t.type]||0)+1);return Object.values(e).reduce((t,n)=>t+Math.floor(n/3),0)}function v_(i,e){return e<Tt.GIFT_STREAK?null:Tt.LIST[Qf(i,e+1)%Tt.LIST.length].id}function y_(i){let e={undo:0,shuffle:0,moveout:0},t=[],n=!1,s=null,r=0;function o(){e.undo=e.shuffle=e.moveout=Tt.FREE_USES,t.length=0,n=!1,s=null,r=0}function a(m,g){m in e&&(e[m]+=g)}function l(){t.push(i.snapshot()),t.length>Tt.UNDO_DEPTH&&t.shift()}function c(){t.length=0}function h(){return t.pop()||null}function u(m){return r<Tt.REVIVE_PER_LEVEL&&m<=Tt.REVIVE_MAX_GROUPS}function f(){r++}function p(m){s=m,a(m,1)}async function d(m){if(!(m in e)||n||!i.isPlaying())return!1;if(e[m]>0){if(!i.can(m))return!1;e[m]-=1;let y=!!i.apply(m);return y||(e[m]+=1),i.sync(),y}n=!0,i.sync();let g=!1;try{g=await i.watchAd(Jh.PROP)}catch{g=!1}return n=!1,i.sync(),i.isPlaying()?g?(e[m]+=1,i.toast(`${m_[m]} +1 \u6B21\uFF0C\u70B9\u4E00\u4E0B\u7528\u6389`),i.sync(),!0):(i.toast(`\u6CA1\u770B\u5B8C\u5E7F\u544A\uFF0C${m_[m]}\u6CA1\u52A0\u4E0A`),!1):!1}function v(){return{uses:{...e},undoDepth:t.length,busy:n,gift:s,reviveUsed:r,reviveCap:Tt.REVIVE_PER_LEVEL}}return{reset:o,addUses:a,pushUndo:l,popUndo:h,clearUndo:c,setGift:p,use:d,state:v,uses:e,canRevive:u,markRevived:f}}var ke=i=>document.querySelector(i),A_=i=>"#"+i.toString(16).padStart(6,"0"),C_=ke("#app"),hm=ke("#fly"),dR=ke("#chips"),nm=ke("#slotbar"),im=ke("#slotRow"),ol=[...document.querySelectorAll("#slotRow .slot")],Kh=ke("#mutBar"),pR=ke("#hud1"),fR=ke("#hud2"),mR=ke("#slotHint"),sm=ke("#toast"),gR=ke("#flash"),In=ke("#overlay"),al=ke("#ovTitle"),ll=ke("#ovSub"),Vi=ke("#ovBtn"),vr=ke("#ovBtn2"),iu=ke("#ovBadge"),su=ke("#ovShare"),R_=ke("#home"),__=ke("#prog"),Qh=ke("#combo"),vR=ke("#comboN"),x_=ke("#ad"),yR=ke("#adTitle"),_R=ke("#adSub"),S_=ke("#adDone"),M_=ke("#adSkip"),P_={},vn=new Map,To=new Set,um=ct.map(i=>i.color),eu=null,ki=null,xR={play:"\u8FDB\u884C\u4E2D",win:"\u901A\u5173",lose:"\u7206\u7BB1",idle:"\u5F85\u673A"},I_=i=>um[i];function dm(i){um=ct.map(t=>(i.items&&i.items[t.id])??t.color),document.documentElement.style.setProperty("--brand",A_(i.caseShell));let e=Te.LAND_BACK-1;document.documentElement.style.setProperty("--pop0",(1+e*.245).toFixed(3)),document.documentElement.style.setProperty("--pop1",(1-e*.067).toFixed(3)),document.documentElement.style.setProperty("--magnet-ms",Te.MAGNET_MS+"ms")}function pm(i){eu=i}function L_(i){for(let e of i){let t=vn.get(e.id);t&&yr(t,e)}for(let e of au){let t=Gi.get(e.id);t&&yr(t,e,am-6)}for(let e of nu){let t=cl.get(e.id);t&&yr(t,e,rm-6)}}function N_(i){mR.textContent=i}function fm(i){document.body.classList.toggle("clean",!!i)}function yr(i,e,t){let n=ct[e.type],s=t||ol[0].offsetWidth||44,r=n.id==="bottle"?Math.round(s*.62):s,o=n.id==="laptop"?Math.round(s*.72):n.id==="hat"?Math.round(s*.8):s;i.dataset.type=n.id,i.classList.add("pic"),i.style.setProperty("--col",A_(um[e.type])),i.style.setProperty("--chip",r+"px"),i.style.width=r+"px",i.style.height=o+"px",i.style.backgroundImage='url("'+new URL("assets/items/"+n.id+".png",document.baseURI).href+'")'}function _r(i){i.forEach((e,t)=>{let n=vn.get(e.id);n||(n=document.createElement("div"),n.className="chip "+ct[e.type].shape,yr(n,e),n.classList.add("landing"),dR.appendChild(n),vn.set(e.id,n));let s=ol[t];n.style.setProperty("--x",s.offsetLeft+(s.offsetWidth-n.offsetWidth)/2+"px"),n.style.setProperty("--y",s.offsetTop+(s.offsetHeight-n.offsetHeight)/2+"px")})}function D_(i,e,t){let n=vn.get(i.id);if(!n){t();return}let s=C_.getBoundingClientRect(),r={x:e.x-s.left,y:e.y-s.top},o=document.createElement("div");o.className="fly "+ct[i.type].shape,yr(o,i),n.classList.add("landing"),hm.appendChild(o);let a=o.offsetWidth/2,l=o.offsetHeight/2,c=n.getBoundingClientRect(),h={x:c.left-s.left+c.width/2,y:c.top-s.top+c.height/2},u=Te.FLY_ARC*Math.hypot(h.x-r.x,h.y-r.y),f=performance.now(),p={done:!1,raf:0,timer:0,item:i,el:o},d=()=>{let v=eu??Math.min(1,(performance.now()-f)/Te.FLY_MS),m=xl.outCubic(v),g=n0(r,h,m,u),y=Te.FLY_SCALE_FROM+(1-Te.FLY_SCALE_FROM)*m;o.style.transform=`translate(${g.x-a}px, ${g.y-l}px) scale(${y})`,eu===null&&v<1&&(p.raf=requestAnimationFrame(d))};p.land=()=>{p.done||(p.done=!0,cancelAnimationFrame(p.raf),clearTimeout(p.timer),To.delete(p),o.remove(),n.classList.remove("landing"),n.classList.add("pop"),SR(i),t())},To.add(p),d(),eu===null&&(p.timer=setTimeout(p.land,Te.FLY_MS))}function SR(i){let e=vn.get(i.id);if(!e)return;let t=r=>parseFloat(r.style.getPropertyValue("--x"))||0,n=t(e),s=[e];for(let[r,o]of vn){if(o===e||o.dataset.type!==e.dataset.type||o.classList.contains("clearing"))continue;let a=t(o)<n?1:-1;o.style.setProperty("--mx",a*Te.MAGNET_PX+"px"),o.classList.remove("magnet"),o.offsetWidth,o.classList.add("magnet"),s.push(o)}e.style.setProperty("--mx",Te.MAGNET_PX+"px"),setTimeout(()=>{for(let r of s)r.style.removeProperty("--mx")},Te.MAGNET_MS+30)}function F_(i){for(let e of i){let t=vn.get(e);t&&(t.classList.remove("hitflash"),t.offsetWidth,t.classList.add("hitflash"))}}function B_(i,e){for(let t of i)vn.get(t)?.classList.add("clearing");setTimeout(()=>{for(let t of i)vn.get(t)?.remove(),vn.delete(t);e()},260)}function O_(i,e,t=1){let n=vn.get(i);if(!n)return;let s=n.getBoundingClientRect(),r=C_.getBoundingClientRect(),o=s.left-r.left+s.width/2,a=s.top-r.top+s.height/2;for(let l=0;l<Te.BURST_PER_CHIP;l++){let c=document.createElement("i");c.className="pt";let h=5+Math.random()*7;c.style.width=c.style.height=h+"px",l%2&&(c.style.borderRadius="50%"),c.style.background=l%3===0?"#ffffff":e,hm.appendChild(c);let u=l/Te.BURST_PER_CHIP*Math.PI*2+Math.random()*.7,f=Te.BURST_PX*t*(.55+Math.random()*.6);c.animate([{transform:`translate(${o-h/2}px, ${a-h/2}px) scale(1)`,opacity:1},{transform:`translate(${o+Math.cos(u)*f-h/2}px, ${a+Math.sin(u)*f*.7-18+26-h/2}px) scale(.2)`,opacity:0}],{duration:Te.BURST_MS,easing:"cubic-bezier(.1, .7, .3, 1)"}).onfinish=()=>c.remove()}}function U_(i){gR.animate([{opacity:i},{opacity:0}],{duration:140,easing:"ease-out"})}function z_(){nm.classList.remove("pulse"),nm.offsetWidth,nm.classList.add("pulse")}function mm(){for(let i of To)i.done=!0,cancelAnimationFrame(i.raf),clearTimeout(i.timer);To.clear(),vn.forEach(i=>i.remove()),vn.clear(),hm.replaceChildren()}function gm(i){mm(),_r(i);for(let e of vn.values())e.classList.remove("landing")}function ru(i){for(let t of To)t.item&&t.item.id===i&&(t.done=!0,cancelAnimationFrame(t.raf),clearTimeout(t.timer),To.delete(t),t.el&&t.el.remove());let e=vn.get(i);e&&e.remove(),vn.delete(i)}function k_(i){for(let e of document.querySelectorAll("#props .prop")){let t=e.dataset.prop,n=Tt.LIST.find(s=>s.id===t);P_[t]={btn:e,em:e.querySelector("em")},e.title=n?n.tip:"",e.onclick=()=>i.onUse(t)}}var b_="";function V_(i){let e=JSON.stringify([i.uses,i.can,!!i.busy]);if(e!==b_){b_=e;for(let t of Tt.LIST){let n=P_[t.id];if(!n)continue;let s=(i.uses&&i.uses[t.id])|0;n.em.textContent=s>0?"\xD7"+s:"\u25B6",n.btn.classList.toggle("ad",s<=0),n.btn.classList.toggle("off",!(i.can&&i.can[t.id])),n.btn.classList.toggle("busy",!!i.busy)}}}var rl=null;function G_(i,e,t=null){if(rl&&rl.left===i&&rl.total===e&&rl.giant===t)return;rl={left:i,total:e,giant:t};let n={hidden:"\u672A\u9732\u51FA",shown:"\u5DF2\u9732\u51FA",taken:"\u5DF2\u6536\u8D70"}[t];__.textContent=`\u5171 ${e} \u7EC4 \xB7 \u8FD8\u5269 ${i} \u7EC4${n?` \xB7 \u5927\u4EF6 ${n}`:""}`,__.classList.toggle("near",i>0&&i<=Te.NEAR_DONE_GROUPS)}var w_=0;function ou(i){i=i|0,i!==w_&&i>=2&&(vR.textContent="\xD7"+i,Qh.classList.remove("pop"),Qh.offsetWidth,Qh.classList.add("pop")),Qh.classList.toggle("show",i>=2),w_=i}var MR=ke("#stashRow"),tu=ke("#stashCells"),rm=40,bR=6,cl=new Map,om=null,nu=[];function H_(i){om=i}function Ao(i){nu=i||[],MR.classList.toggle("hidden",nu.length===0),cl.forEach(e=>e.remove()),cl.clear(),tu.replaceChildren();for(let e=0;e<Tt.STASH_CAP;e++){let t=document.createElement("div");t.className="scell",tu.appendChild(t)}nu.forEach((e,t)=>{let n=document.createElement("div");n.className="chip schip "+ct[e.type].shape,yr(n,e,rm-6),n.style.setProperty("--x",t*(rm+bR)+3+"px"),n.style.setProperty("--y","3px"),n.addEventListener("pointerdown",s=>{s.preventDefault(),om&&om.onDown(e,s)}),tu.appendChild(n),cl.set(e.id,n)})}function W_(i){let t=(cl.get(i.id)||tu).getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}var hl=ke("#rackRow"),ul=ke("#rackCells"),am=40,wR=6,Gi=new Map,lm=null,au=[],lu=null;function q_(i){lm=i}var E_=ke("#rackLabel");function X_(i,e,t=!1){au=e||[],Gi.forEach(s=>s.remove()),Gi.clear(),lu=null,ul.replaceChildren();let n=!(i>0)&&t;hl.classList.toggle("hidden",!(i>0)&&!t),hl.classList.toggle("sealed",n),E_&&(E_.textContent=n?"\u6682\u5B58\u67B6 \xB7 \u5C01\u5B58":"\u6682\u5B58\u67B6");for(let s=0;s<i;s++){let r=document.createElement("div");r.className="rcell",ul.appendChild(r)}}var ER=7,TR=8;function j_(i){let e=Math.max(0,i|0);for(;ol.length<e;){let t=document.createElement("div");t.className="slot",im.appendChild(t),ol.push(t)}ol.forEach((t,n)=>t.classList.toggle("hidden",n>=e)),e>ER?im.style.setProperty("--slot",`min(52px, calc((100vw - 24px - ${(e-1)*TR}px) / ${e}))`):im.style.removeProperty("--slot")}function Y_(i,e=!1){let t=Array.isArray(i)?i:[];if(Kh.replaceChildren(),e){let n=document.createElement("span");n.className="mut boss",n.dataset.mut="boss",n.textContent="BOSS",Kh.appendChild(n)}for(let n of t){let s=document.createElement("span");s.className="mut",s.dataset.mut=n,s.textContent=zu[n]||n,Kh.appendChild(s)}Kh.classList.toggle("hidden",t.length===0&&!e)}function vm(i){au=i;let e=new Set;i.forEach((t,n)=>{e.add(t.id);let s=Gi.get(t.id);s||(s=document.createElement("div"),s.className="chip rchip "+ct[t.type].shape,yr(s,t,am-6),s.addEventListener("pointerdown",r=>{r.preventDefault(),lm&&lm.onDown(t,r)}),ul.appendChild(s),Gi.set(t.id,s)),lu!==t&&(s.classList.remove("drag"),s.style.setProperty("--x",n*(am+wR)+3+"px"),s.style.setProperty("--y","3px"))});for(let[t,n]of Gi)e.has(t)||(n.remove(),Gi.delete(t))}function $_(i){let t=(Gi.get(i.id)||ul).getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}function Z_(i){lu=i;let e=Gi.get(i.id);e&&e.classList.add("drag")}function J_(i,e,t){let n=Gi.get(i.id);if(!n)return;let s=ul.getBoundingClientRect();n.style.setProperty("--x",e-s.left-n.offsetWidth/2+"px"),n.style.setProperty("--y",t-s.top-n.offsetHeight/2+"px")}function ym(i){lu=null,vm(au.filter(e=>e!==i).concat(i.state==="rack"?[i]:[]))}function K_(){hl.classList.remove("shake"),hl.offsetWidth,hl.classList.add("shake")}function Q_(i,e){In.classList.remove("card"),In.classList.remove("revive"),In.classList.toggle("win",i==="win");let t=e.custom?e.name:`\u7B2C ${e.level+1} \u5173 \xB7 ${e.name}`;iu.replaceChildren(),su.classList.toggle("hidden",i!=="lose");let n=i==="win"&&!!e.allClear;vr.classList.toggle("hidden",!n),i==="win"?n?(al.textContent="\u5168\u901A\u5173\uFF01",ll.textContent=`${e.total} \u5173\u5168\u90E8\u88C5\u5B8C \xB7 ${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Vi.textContent="\u56DE\u4E3B\u9875",Vi.onclick=e.onNext,vr.textContent=`\u518D\u88C5\u4E00\u6B21\u7B2C ${e.level+1} \u5173`,vr.onclick=e.onRetry):(al.textContent="\u51FA\u53D1\uFF01",ll.textContent=`${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Vi.textContent=e.daily?"\u56DE\u4E3B\u9875":"\u4E0B\u4E00\u5173",Vi.onclick=e.onNext):(al.textContent="\u7206\u7BB1\u4E86\uFF01",ll.textContent=`${t} \xB7 ${e.slotMax||7} \u4E2A\u69FD\u4F4D\u585E\u6EE1\uFF0C\u6CA1\u51D1\u9F50\u4E09\u4E2A\u540C\u6B3E \xB7 \u7528\u65F6 ${e.secs}s`,Vi.textContent=e.shared?"\u6211\u81EA\u5DF1\u518D\u6765\u4E00\u5C40":"\u518D\u8BD5\u4E00\u6B21",Vi.onclick=e.onRetry,e.fail&&iu.appendChild(AR(e.fail)),su.onclick=e.onShare),In.classList.remove("hidden")}function AR(i){let e=document.createElement("div");e.className="badge";let t=document.createElement("span");t.className="medals";for(let s of jh){let r=document.createElement("span");r.className="medal"+(i.count>=s?" on":""),r.textContent=String(s),t.appendChild(r)}let n=document.createElement("span");return n.className="medalNote",n.textContent=`\u8FD9\u5173\u8D25\u4E86 ${i.count} \u6B21${i.next?` \xB7 \u518D\u8D25 ${i.next-i.count} \u6B21\u89E3\u9501\u4E0B\u4E00\u679A\u5FBD\u7AE0`:" \xB7 \u5FBD\u7AE0\u5DF2\u96C6\u6EE1"}`,e.append(t,n),e}function Co(){In.classList.add("hidden"),In.classList.remove("card"),In.classList.remove("revive")}function ex(i){In.classList.remove("card"),In.classList.remove("win"),In.classList.add("revive"),iu.replaceChildren(),su.classList.add("hidden"),vr.classList.remove("hidden"),al.textContent="\u7206\u7BB1\u4E86\uFF01",ll.textContent=`\u5C31\u5DEE\u6700\u540E\u4E00\u53E3\u6C14\uFF1A\u770B\u6BB5\u5E7F\u544A\uFF0C\u628A\u6258\u76D8\u91CC ${Tt.REVIVE_BACK} \u4EF6\u884C\u674E\u653E\u56DE\u7BB1\u9876\uFF0C\u63A5\u7740\u88C5`,Vi.textContent="\u770B\u5E7F\u544A \xB7 \u7EED\u73A9",Vi.onclick=()=>i.onAd(),vr.textContent="\u4E0D\u4E86\uFF0C\u5C31\u8FD9\u6837",vr.onclick=()=>i.onDecline(),In.classList.remove("hidden")}var CR={prop_extra:"\u9053\u5177\u52A0\u6B21",revive:"\u5931\u8D25\u590D\u6D3B"};function tx(i){return new Promise(e=>{let t=n=>{S_.onclick=M_.onclick=null,x_.classList.add("hidden"),e(n)};yR.textContent=`\u6FC0\u52B1\u89C6\u9891 \xB7 ${CR[i]||i}`,_R.textContent=`\u8BD5\u73A9\u5360\u4F4D\uFF08\u5E7F\u544A\u4F4D ${i}\uFF09\uFF1A\u8FD9\u91CC\u5C06\u6765\u662F\u5E7F\u544A\u3002\u70B9\u300C\u6A21\u62DF\u89C2\u770B\u5B8C\u6210\u300D= \u770B\u5B8C\u624D\u53D1\u5956\u52B1\uFF1B\u70B9\u300C\u8DF3\u8FC7\u300D= \u6CA1\u770B\u5B8C\uFF0C\u4E0D\u53D1\u3002`,S_.onclick=()=>t(!0),M_.onclick=()=>t(!1),x_.classList.remove("hidden")})}function nx(i,e,t){In.classList.add("card"),In.classList.remove("win"),iu.replaceChildren(),su.classList.add("hidden"),vr.classList.add("hidden"),al.textContent=i,ll.textContent=e,Vi.textContent="\u51FA\u53D1",Vi.onclick=()=>{Co(),t&&t()},In.classList.remove("hidden")}function ix(i){ki=i,ke("#btnHome").onclick=dl,ke("#homeClose").onclick=cm,ke("#homeDaily").onclick=()=>{cm(),i.onDaily()},ke("#tglSfx").onchange=e=>i.onToggle("sfx",e.target.checked),ke("#tglMusic").onchange=e=>i.onToggle("music",e.target.checked),ke("#tglVib").onchange=e=>i.onToggle("vib",e.target.checked)}function dl(i){if(!ki)return;Co();let e=ke("#homeLevels");e.replaceChildren();let t=ki.streak(),n=ke("#homeStreak");n.textContent=t.n>0?`\u5F53\u524D\u8FDE\u80DC \xD7${t.n} \xB7 ${t.n>=t.giftAt?"\u4E0B\u4E00\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177":`\u8FDE\u8D62 ${t.giftAt} \u5173\u8D77\uFF0C\u6BCF\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177`}`:`\u8FDE\u80DC \xD70 \xB7 \u8FDE\u8D62 ${t.giftAt} \u5173\u8D77\uFF0C\u6BCF\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177`,n.classList.toggle("on",t.n>0);let s=i||ki.levels();for(let f=0;f*_s<s.length;f++){let p=s.slice(f*_s,(f+1)*_s),d=document.createElement("div");d.className="chap";let v=document.createElement("div");v.className="chapHead";let m=document.createElement("b");m.textContent=`\u7B2C ${f+1} \u7AE0${$s[f]?" \xB7 "+$s[f].name:""}`;let g=p.filter(M=>M.won).length,y=document.createElement("div");y.className="cbar";let _=document.createElement("i");_.style.width=Math.round(g/p.length*100)+"%",y.appendChild(_);let x=document.createElement("span");x.textContent=`${g} / ${p.length}`,v.append(m,y,x);let S=document.createElement("div");S.className="row",p.forEach((M,T)=>{let P=f*_s+T,L=document.createElement("button");L.className="lv";let C=document.createElement("b");C.textContent=`\u7B2C ${P+1} \u5173`;let G=document.createElement("span");G.textContent=M.name,L.append(C,G);let B=document.createElement("em");if(M.fail.count?B.textContent=`\u8D25 ${M.fail.count} \u6B21${M.fail.tier?` \xB7 \u5FBD\u7AE0 ${M.fail.tier}`:""}${M.won?" \xB7 \u5DF2\u901A":""}`:M.won?B.textContent="\u5DF2\u901A\u5173":B.textContent="\u8FD8\u6CA1\u73A9",L.appendChild(B),M.giant){let D=document.createElement("i");D.className="mut boss",D.dataset.mut="boss",D.textContent="BOSS",L.appendChild(D)}for(let D of M.mut||[]){let z=document.createElement("i");z.className="mut",z.dataset.mut=D,z.textContent=zu[D]||D,L.appendChild(z)}L.onclick=()=>{cm(),ki.onLevel(P)},S.appendChild(L)}),d.append(v,S),e.appendChild(d)}let r=ki.daily(),o=ke("#homeDaily");o.replaceChildren();let a=document.createElement("b");a.textContent="\u6BCF\u65E5\u884C\u674E\u7BB1";let l=document.createElement("span"),c=r.saved&&Array.isArray(r.saved.gone)?r.saved.gone.length:0;l.textContent=r.saved?r.saved.done==="win"?`${r.day} \xB7 \u5DF2\u901A\u5173`:`${r.day} \xB7 \u5DF2\u88C5 ${c} / 24 \u4EF6 \xB7 \u63A5\u7740\u4E0A\u6B21\u7EE7\u7EED`:`${r.day} \xB7 \u4ECA\u65E5\u8FD8\u6CA1\u5F00\u7BB1 \xB7 \u8FDB\u5EA6\u53EF\u7EED\u6253`,o.append(a,l);let h=ke("#homeThemes");h.replaceChildren();for(let f of ki.themes){let p=document.createElement("button");p.className="theme"+(f.id===ki.theme()?" on":""),p.disabled=!f.packed,p.textContent=f.name+(f.packed?"":" \xB7 \u89C4\u5212\u4E2D"),p.onclick=()=>ki.onTheme(f.id),h.appendChild(p)}let u=ki.settings();ke("#tglSfx").checked=u.sfx,ke("#tglMusic").checked=u.music,ke("#tglVib").checked=u.vib,R_.classList.remove("hidden")}function cm(){R_.classList.add("hidden")}var T_=0;function At(i){sm.textContent=i,sm.classList.add("show"),clearTimeout(T_),T_=setTimeout(()=>sm.classList.remove("show"),1100)}function sx(i){let e=i.custom?i.name:`\u7B2C${i.level+1}\u5173 ${i.name}`,t=i.rackMax>0?`\u3000\u67B6 ${i.rack}/${i.rackMax}`:i.rackSealed?"\u3000\u67B6 \u5C01\u5B58":"";pR.textContent=`${e}${i.shared?" \xB7 \u6C42\u52A9\u5C40":""}\u3000\u5269 ${i.inCase}${t}\u3000\u69FD ${i.slots}/${i.slotMax}\u3000\u6D88 ${i.triples}\u7EC4\u3000${i.secs}s`,fR.textContent=`fps ${i.fps<30?i.fps.toFixed(1):Math.round(i.fps)} \xB7 draw ${i.drawCalls} \xB7 \u7269\u4F53 ${i.inCase}(\u9192${i.awake}) \xB7 \u70B9/\u62D6/\u538B ${i.stats.taps}/${i.stats.drags}/${i.stats.buried} \xB7 seed ${i.seed} \xB7 ${xR[i.phase]||i.phase}${i.errors?" \xB7 ERR "+i.errors:""}`}function rx(i){ke("#btnRestart").onclick=i.onRestart,ke("#btnNext").onclick=i.onNext;let e=!1;ke("#btnAuto").onclick=async()=>{if(e)return;e=!0;let t=await i.onAuto();e=!1,console.log("[autoplay]",JSON.stringify(t)),At(`\u81EA\u52A8\u8BD5\u73A9\uFF1A${t.result} ${t.timeSec}s \u70B9${t.picks} \u7FFB${t.digs}`)}}function ox(i){let e={cfg:i.cfg,errors:i.errors,state:()=>{let t=i.getSlots(),n={};t.forEach(o=>n[o.type]=(n[o.type]||0)+1);let s=i.renderInfo(),r=i.getRack();return{level:i.state.level,name:i.state.name,seed:i.state.seed,dig:!!i.state.dig,fixed:i.items.filter(o=>o.state==="inCase"&&o.fixed).length,phase:i.state.phase,pendingEnd:i.state.pendingEnd,endResult:i.state.endResult,remaining:i.items.filter(o=>o.state==="inCase").length,flying:i.items.filter(o=>o.state==="flying").length,rack:r.length,rackCap:i.state.rackCap,sceneItems:i.sceneItems(),lidClosed:i.lidClosed(),slots:t.map(o=>o.id),slotTypes:t.map(o=>i.typeId(o.type)),slotCounts:n,remainingByType:i.remainingByType(),stats:{...i.stats},timeSec:+(((i.state.t1&&i.state.pendingEnd?i.state.t1:performance.now())-i.state.t0)/1e3).toFixed(1),fps:i.fps(),drawCalls:s.drawCalls,triangles:s.triangles,awake:i.awakeCount(),bodies:i.bodyCount(),physSteps:i.steps(),lockstep:i.getLockstep(),errors:[...i.errors]}},item:t=>{let n=i.items.find(s=>s.id===t);return n?{id:n.id,type:n.type,typeId:i.typeId(n.type),typeName:i.typeName(n.type),state:n.state,fixed:!!n.fixed,giant:!!n.giant,buried:i.isBuried(n),asleep:n.state==="inCase"?i.isAsleep(n.body):!1,pos:[n.body.position.x,n.body.position.y,n.body.position.z].map(s=>+s.toFixed(3)),half:[n.half.x,n.half.y,n.half.z].map(s=>+s.toFixed(3))}:null},items:()=>i.items.map(t=>e.item(t.id)),accessibleItems:()=>i.items.filter(t=>t.state==="inCase"&&!i.isBuried(t)).map(t=>t.id),rack:()=>i.getRack().map(t=>e.item(t.id)),rackCap:()=>i.state.rackCap,slotCount:()=>i.state.slotCount,shakeup:()=>i.shakeupInfo(),fog:()=>i.fogInfo(),fogActive:()=>i.fogActive(),returnToCase:(t,n,s)=>i.returnToCase(t,n,s),props:()=>i.propsState(),useProp:t=>i.useProp(t),logicSnapshot:()=>i.logicSnapshot(),stash:()=>i.getStash().map(t=>e.item(t.id)),recall:t=>{let n=i.items.find(s=>s.id===t);return n?i.recall(n):!1},progress:()=>i.progress(),comboN:()=>i.comboN(),wakeAll:()=>i.wakeAll(),floaters:()=>i.items.filter(t=>{if(t.state!=="inCase"||!i.isAsleep(t.body))return!1;let n=i.supportGap(t.body);return!n.wall&&n.gap>i.cfg.FLOAT_GAP}).map(t=>t.id),isBuried:t=>i.isBuried(i.items.find(n=>n.id===t)),blockersOf:t=>i.blockersOf(i.items.find(n=>n.id===t)),overlapsOf:t=>i.overlapsOf(t),trySelectById:t=>{let n=i.items.find(s=>s.id===t);return n?i.trySelect(n,"api"):!1},dragItem:t=>{let n=i.items.find(r=>r.id===t);if(!n||n.state!=="inCase"||i.dragInfo()||i.state.phase!=="play"||i.state.pendingEnd)return!1;let s=n.body;return i.beginDrag(n,s.position.x,s.position.y+n.half.y,s.position.z)},dragTarget:(t,n)=>i.moveDragTarget(t,n),drop:()=>i.endDrag(),dragState:()=>i.dragInfo(),lockstep:t=>i.setLockstep(t),advance:(t,n)=>new Promise(s=>{e.lockstep(!0);let r=Math.max(0,Math.round(t));if(n&&n.fast){for(;r-- >0;)i.stepPhysics();i.syncMeshes(),i.updateHud(),s();return}let o,a=l=>{let c=o===void 0?i.cfg.PHYS.step:Math.max(0,Math.min(.25,(l-o)/1e3));o=l;let h=Math.min(r,Math.max(1,Math.round(c/i.cfg.PHYS.step)));for(let u=0;u<h;u++)i.stepPhysics();r-=h,i.syncMeshes(),i.updateHud(),r>0?requestAnimationFrame(a):s()};r>0?requestAnimationFrame(a):s()}),screenPos:t=>{let n=i.items.find(s=>s.id===t);if(!n||n.state!=="inCase")return null;for(let[s,r]of i.coverOffsets){let o=i.worldToScreen(n.body.position.x+s*n.half.x,n.body.position.y+n.half.y,n.body.position.z+r*n.half.z);if(e.pickAt(o.x,o.y)===t)return o}return null},pickAt:(t,n)=>{let s=i.pickItem(t,n);return s?s.item.id:null},awakeBodies:i.awakeCount,perfReset:i.perfReset,perf:i.perfSnapshot,restart:()=>i.loadLevel(i.state.level),nextLevel:()=>i.loadLevel(i.state.level+1),loadLevel:i.loadLevel};return e}var cu=i=>440*2**((i-69)/12),_m={hat:{noise:["highpass",7e3,.7],dur:.035,attack:.001,gain:.05},rim:{wave:"square",f0:1500,f1:900,dur:.03,attack:.001,gain:.06},shaker:{noise:["bandpass",5500,1.2],dur:.07,attack:.012,gain:.045},wood:{wave:"square",f0:1150,f1:880,dur:.035,attack:.001,gain:.07},luo:{wave:"triangle",f0:2093,f1:1900,dur:.16,attack:.002,gain:.07},gong:{wave:"sawtooth",f0:98,f1:92,dur:1.1,attack:.01,gain:.09,filter:["lowpass",420,.8]}},xr=[{id:"trip",name:"\u8F7B\u88C5\u4E0A\u8DEF",bpm:100,beats:4,div:2,bars:8,lp:3600,gain:1,scale:[72,74,76,79,81,84,86,88],chords:{C:[48,55],Am:[45,52],F:[53,48],G:[43,50]},prog:["C","Am","F","G","C","Am","F","G"],bassPat:"R.F.R.F.",bass:{wave:"triangle",len:.9,gain:.26,attack:.006,hold:.5},compPat:"..X...X.",comp:{C:[64,67],Am:[60,64],F:[57,60],G:[62,67]},compGain:.1,lead:{wave:"triangle",gain:.3,attack:.012,hold:.55,gate:.92},melody:[[[0,2,2],[2,3,1],[3,4,1],[4,5,4]],[[0,4,2],[2,3,2],[4,2,4]],[[0,1,1],[1,2,1],[2,3,2],[4,4,4]],[[0,4,2],[2,3,2],[4,2,2],[6,1,2]],[[0,2,1],[1,3,1],[2,4,2],[4,5,4]],[[0,5,2],[2,4,2],[4,3,4]],[[0,3,2],[2,2,2],[4,1,2],[6,2,2]],[[0,1,2],[2,2,2],[4,3,2],[6,4,2]]],perc:[["x.x.x.x.","hat"],["..X...X.","rim"]]},{id:"camp",name:"\u8425\u706B",bpm:68,beats:2,div:3,bars:8,lp:1700,gain:.85,scale:[69,72,74,76,79,81,84,86,88],chords:{Am:[45,52],F:[41,48],C:[48,55],G:[43,50]},arp:{Am:[57,64,60,69,64],F:[57,60,65,69,65],C:[55,60,64,67,64],G:[55,59,62,67,62]},prog:["Am","F","C","G","Am","F","G","Am"],bassPat:"R.....",bass:{wave:"sine",len:5,gain:.3,attack:.02,hold:.7},arpPat:".xxxxx",arpGain:.11,arpLen:.9,lead:{wave:"triangle",gain:.28,attack:.06,hold:.8,gate:1},melody:[[[0,3,3],[3,2,2],[5,1,1]],[[0,2,4],[4,3,2]],[[0,4,3],[3,3,3]],[[0,2,6]],[[0,5,3],[3,4,2],[5,3,1]],[[0,4,4],[4,2,2]],[[0,3,3],[3,1,3]],[[0,0,6]]],perc:[["XxxXxx","shaker"]]},{id:"reunion",name:"\u56DE\u5BB6",bpm:112,beats:4,div:4,bars:8,lp:2800,gain:1.25,scale:[74,76,78,81,83,86,88,90,93],chords:{D:[50,57],G:[43,50],A:[45,52]},prog:["D","D","G","A","D","G","A","D"],bassPat:"R..FR..FR..FR..F",bass:{wave:"triangle",len:.8,gain:.28,attack:.004,hold:.4},lead:{wave:"square",gain:.17,attack:.004,hold:.35,gate:.8},melody:[[[0,0,2],[2,1,2],[4,2,2],[6,3,2],[8,5,4],[12,4,2],[14,3,2]],[[0,5,2],[2,6,2],[4,7,2],[6,5,2],[8,3,4],[12,2,4]],[[0,4,2],[2,3,2],[4,4,2],[6,5,2],[8,6,6],[14,5,2]],[[0,4,2],[2,5,2],[4,7,2],[6,6,2],[8,5,4],[12,4,2],[14,3,2]],[[0,3,1],[1,4,1],[2,5,2],[4,5,2],[6,6,2],[8,7,4],[12,6,2],[14,5,2]],[[0,8,4],[4,7,2],[6,6,2],[8,5,4],[12,4,4]],[[0,3,2],[2,4,2],[4,5,2],[6,7,2],[8,6,4],[12,4,2],[14,3,2]],[[0,5,6],[6,4,2],[8,3,4],[12,5,4]]],perc:[["..x...Xx..x...Xx","wood"],["....x.......x...","luo"]],gong:!0}];for(let i of xr)i.spb=i.beats*i.div,i.loopSteps=i.spb*i.bars,i.stepSec=60/i.bpm/i.div,i.loopSec=+(i.loopSteps*i.stepSec).toFixed(1);function hu(i,e,t,n,s,r,o,a,l){let c=i.createOscillator(),h=i.createGain(),u=Math.min(o,s*.5);c.type=t,c.frequency.value=n,h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(r,l+u),h.gain.setValueAtTime(r,l+Math.max(u,s*a)),h.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(h).connect(e),c.start(l),c.stop(l+s+.03)}function ax(i,e,t,n,s,r){let o=i.createGain();if(o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(t.gain*n,s+t.attack),o.gain.exponentialRampToValueAtTime(1e-4,s+t.dur),t.noise){let a=i.createBufferSource();a.buffer=r,a.loop=!0,a.connect(o).connect(e.perc),a.start(s,Math.random()*.9),a.stop(s+t.dur+.02)}else{let a=i.createOscillator();if(a.type=t.wave,a.frequency.setValueAtTime(t.f0,s),t.f1!==t.f0&&a.frequency.exponentialRampToValueAtTime(t.f1,s+t.dur),t.filter){let l=i.createBiquadFilter();l.type=t.filter[0],l.frequency.value=t.filter[1],l.Q.value=t.filter[2],a.connect(l).connect(o)}else a.connect(o);o.connect(e.bus),a.start(s),a.stop(s+t.dur+.02)}}function PR(i,e,t,n,s,r){let o=n%t.loopSteps,a=o/t.spb|0,l=o%t.spb,c=t.stepSec,h=t.lead;for(let p of t.melody[a])p[0]===l&&hu(i,e.lead,h.wave,cu(t.scale[p[1]]),p[2]*c*h.gate,h.gain,h.attack,h.hold,s);let u=t.chords[t.prog[a]],f=t.bassPat[l];if(f!=="."&&hu(i,e.bus,t.bass.wave,cu(f==="R"?u[0]:u[1]),t.bass.len*c,t.bass.gain,t.bass.attack,t.bass.hold,s),t.arp&&t.arpPat[l]!=="."){let p=t.arp[t.prog[a]][l-t.arpPat.indexOf("x")];hu(i,e.lead,"triangle",cu(p),t.arpLen*c,t.arpGain,.01,.4,s)}if(t.comp&&t.compPat[l]!==".")for(let p of t.comp[t.prog[a]])hu(i,e.lead,"triangle",cu(p),.5*c,t.compGain,.004,.4,s);for(let[p,d]of t.perc)p[l]!=="."&&ax(i,e,_m[d],p[l]==="X"?1:.6,s,r);t.gong&&o%(t.spb*4)===0&&ax(i,e,_m.gong,1,s,r)}function IR(i,e,t){let n=i.createGain();n.gain.value=0,n.connect(t);let s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=e.lp,s.connect(n);let r=null,o=e.perc.map(([,a])=>_m[a]).find(a=>a.noise);return o&&(r=i.createBiquadFilter(),r.type=o.noise[0],r.frequency.value=o.noise[1],r.Q.value=o.noise[2],r.connect(n)),{bus:n,lead:s,perc:r}}function LR(i){let e=i.createBuffer(1,i.sampleRate,i.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return e}function lx(i){let a=null,l=!0,c=!1,h=null,u=0,f=0,p=null,d=0;function v(x){if(h!==x)return;let S=i.context();if(!S)return;S.state==="suspended"&&S.resume().catch(()=>{}),(!p||d!==S.sampleRate)&&(p=LR(S),d=S.sampleRate);let M=xr[x.theme],T=S.currentTime+.6;for(let P=0;x.next<T&&P++<64;)PR(S,x,M,x.step,x.next,p),x.next+=M.stepSec,x.step++,f++}function m(x,S){let M=i.context();if(clearInterval(x.timer),M){let T=M.currentTime,P=Math.min(1,(T-x.startAt)/x.fade)*x.level;x.bus.gain.cancelScheduledValues(T),x.bus.gain.setValueAtTime(P,T),x.bus.gain.linearRampToValueAtTime(0,T+S)}u++,setTimeout(()=>{try{x.bus.disconnect()}catch{}},S*1e3+150)}function g(x,S){let M=i.context();if(!M)return;h&&(m(h,.8),h=null);let T=xr[x],P=Object.assign(IR(M,T,M.destination),{theme:x,step:0,next:0,timer:0,startAt:0,fade:S,level:.12*T.gain});P.startAt=M.currentTime,P.next=P.startAt+.08,P.bus.gain.setValueAtTime(0,P.startAt),P.bus.gain.linearRampToValueAtTime(P.level,P.startAt+S),h=P,v(P),P.timer=setInterval(()=>v(P),150)}function y(x){h&&(m(h,x),h=null)}function _(x){a!=null&&l&&!c&&i.context()&&g(a,x)}return i.onUnlock(()=>_(1.2)),{playLevel(x){let S=(x%xr.length+xr.length)%xr.length;a===S&&h||(a=S,_(1.2))},stop(){a=null,y(.9)},setEnabled(x){l=!!x,l?_(.8):y(.3)},setPaused(x){c=!!x,c?y(.25):_(.6)},state(){let x=i.context(),S=h;return{ctx:i.contextState(),theme:a,themeId:a==null?null:xr[a].id,enabled:l,paused:c,scheduled:f,retired:u,voice:S&&x?{theme:S.theme,step:S.step,gain:+Math.min(1,(x.currentTime-S.startAt)/S.fade).toFixed(2)*S.level,fade:S.fade}:null}}}}var yu=[],NR=0;function fx(i){if(i instanceof Error)return i.message;if(typeof i=="string")return i;try{return JSON.stringify(i)}catch{return String(i)}}function Pm(i){yu.push(String(i)),NR++}window.addEventListener("error",i=>Pm(i.message||i.error||i));window.addEventListener("unhandledrejection",i=>Pm("rejection: "+fx(i.reason)));var DR=console.error.bind(console);console.error=(...i)=>{Pm("console.error: "+i.map(fx).join(" ")),DR(...i)};var{renderer:mx,scene:FR,camera:BR}=ky(),vl=i0(),Hi=lx(vl),fu=zi("sfx",!0),Mm=zi("music",!0);Hi.setEnabled(Mm);var bm=zi("vib",!0),mu=0,Io=0,du=0,cx=0,hx=0,ux=0,wm=0,Lo=null,Ro=new Map;for(let i of["pointerdown","keydown"])window.addEventListener(i,()=>vl.unlock(),{once:!0,capture:!0});function Ot(i,e){fu&&vl.play(i,e)}function OR(i=1){if(!bm)return;let e=Math.max(1,i|0);try{window.wx&&typeof window.wx.vibrateShort=="function"?window.wx.vibrateShort({type:e>=Te.COMBO_VIB_HEAVY?"heavy":e>=Te.COMBO_VIB_MEDIUM?"medium":"light"}):navigator.vibrate&&navigator.vibrate(Te.VIBRATE_MS*Vo(e,Te.COMBO_VIB_GAIN_MS/Te.VIBRATE_MS))}catch{}}function _u(i){if(ut)return;let e=performance.now();for(let t of i)t&&t.state==="inCase"&&Ro.set(t,{until:e+2500,falling:!1})}function UR(i){if(Ro.size)for(let[e,t]of Ro){if(e.state!=="inCase"||ql(e.body)||i>t.until){Ro.delete(e);continue}e.body.velocity.y<-Te.IMPACT_MIN_VY?t.falling=!0:t.falling&&(Ro.delete(e),i-ux>=Te.IMPACT_GAP_MS&&wm<Te.IMPACT_MAX&&(ux=i,wm++,Ot("impact",ct[e.type].mat)))}}var Ne=[],zR=1,pl=Er(1);function dx(i,e=!1){let{body:t,half:n}=I0(i,e),s={id:zR++,type:i,body:t,half:n,state:"inCase",slot:-1,needSync:!1,selectedAt:0,pickPos:[0,0,0],fixed:!1,giant:!!e,blockCols:null,col:0,layer:0,rackIdx:-1,revealed:!1};return t.userData=s,s}function kR(i,e,t,n){if(i<=0||!e.length)return[];let s=c=>Math.max(0,(t[c.col]||1)-1-c.layer),r=new Map;for(let c of e)c.giant||(r.has(c.type)||r.set(c.type,[]),r.get(c.type).push(c));let o=new Map;for(let c of r.keys()){let h=Ne.filter(d=>d.type===c&&d.layer>0),u=h.length>0&&!h.some(d=>d.layer===0)?0:1,f=Math.min(...h.map(s)),p=Math.max(...h.map(s));o.set(c,[u,f<1?1:0,p])}let a=oi([...r.values()],n);a.sort((c,h)=>{let u=o.get(c[0].type),f=o.get(h[0].type);for(let p=0;p<u.length;p++)if(u[p]!==f[p])return u[p]-f[p];return 0});for(let c of a)c.sort((h,u)=>s(h)-s(u)||h.id-u.id);let l=[];for(let c=0;l.length<i;c++){let h=!1;for(let u of a)u[c]&&l.length<i&&(l.push(u[c]),h=!0);if(!h)break}for(let c of l)c.fixed=!0;return l}var $={level:0,phase:"idle",pendingEnd:!1,endResult:null,t0:0,t1:0,seed:0,name:"",dig:!1,fixed:0,rackCap:0,mut:[],slotCount:Ue.SLOT_COUNT,overrides:null,daily:null,shared:!1},ut=!1;function gx(){N0()}function Im(){let i=0;for(let e of Ne)e.state==="inCase"&&!ql(e.body)&&i++;return i}function Do(i){for(let e of Ne)e.state==="inCase"&&e!==i&&e.body.wakeUp()}var yn={taps:0,drags:0,buried:0,triples:0},vx=0,Em=94691760,gu=0,xu=0,No=!1,ml=!1,tt=[],Po=0,vs=0,Lm="",Tm=null,Nm=!1,Qt=[],px=new Set,zt=[],Sr=null,yx=0,kn={n:0,at:0,timer:0},fl=null,Dm=0;function VR(){clearTimeout(Po),clearTimeout(Io),clearTimeout(Dm),clearTimeout(du),clearTimeout(kn.timer),Ro.clear(),Lo=null,Jo();for(let i of Ne)i.state==="inCase"&&es(i.body);Ne.length=0,Qt=[],zt=[],yx=0,vi.reset(),kn.n=0,kn.at=0,fl=null,Yy(),Hf(),tt=[],mm(),Co(),Ao([]),ou(0),kf(!1,!1)}function gi(i,e){VR(),Nm=!1,pm(null),B0(),yu.length=0,ut=!!(e&&e.lockstep),Gf(ut),vs=0,mu=0;let t=Object.assign({},En[(i%En.length+En.length)%En.length],e&&e.overrides||{});Sr=t;let n=t.types*t.perType;if(t.perType%3!==0)throw new Error(`\u5173\u5361\u300C${t.name}\u300DperType=${t.perType} \u4E0D\u662F 3 \u7684\u500D\u6570\uFF0C\u4F1A\u6709\u540C\u6B3E\u6D88\u4E0D\u5E72\u51C0`);if(n>Ue.LIMITS.maxItems)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u7269\u54C1\u6570 ${n} \u8D85\u8FC7\u5355\u5173\u4E0A\u9650 ${Ue.LIMITS.maxItems}\uFF08\u7269\u7406\u9884\u7B97\uFF0C\u89C1 levels.js\uFF09`);pl=Er(t.seed),$.level=i,$.name=t.name,$.seed=t.seed,$.dig=!!t.dig,$.overrides=e&&e.overrides||null,$.daily=e&&e.daily||null,$.shared=!!(e&&e.shared),$.phase="play",$.pendingEnd=!1,$.endResult=null,Lm="",Tm=null,Object.assign(yn,{taps:0,drags:0,buried:0,triples:0}),vx=0,N_(t.hint);let s=il(t),r={},o=[],a={},l=t.giant?ct.findIndex(m=>m.id===t.giant):-1;if(t.giant&&l<0)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u5DE8\u578B\u4EF6\u6B3E ${t.giant} \u4E0D\u5B58\u5728`);let c=s_(t,pl,l>=0);if(l>=0&&!r_(c,l))throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u5DE8\u578B\u4EF6\u6B3E ${t.giant} \u5728\u5757\u5916\u8FD8\u6709\u5E95\u5C42\u4EF6\uFF0C\u6362\u4E0D\u4E86\u6B3E`);let h=null;if(l>=0){h=dx(l,!0),h.col=c[0].col,h.layer=0,h.blockCols=c.block;let m=o_(c.center,t,h.half,pl);h.body.position.set(m.x,m.y,m.z),h.body.quaternion.setFromEuler(m.euler[0],m.euler[1],m.euler[2]),Wl(h.body),Ne.push(h),o.push(h);for(let g of c.block)a[g]=1,r[g]=m.y+h.half.y}if(c.forEach((m,g)=>{if(g===0&&m.giant)return;let y=dx(m.type);y.col=m.col,y.layer=r[m.col]===void 0?0:a[m.col];let _=Xh(m,t,s,r,y.half,pl);r[m.col]===void 0&&o.push(y),a[m.col]=(a[m.col]||0)+1,r[m.col]=_.y+y.half.y,y.body.position.set(_.x,_.y,_.z),y.body.quaternion.setFromEuler(_.euler[0],_.euler[1],_.euler[2]),Wl(y.body),Ne.push(y)}),$.giant=!!h,$.fixed=kR(nn(Math.floor(t.fixed||0),0,12),o,a,pl).length,$.mut=Array.isArray(t.mut)?t.mut.slice():[],$.rackCap=Math.max(0,nn(Math.floor(t.rack??3),0,8)-($.mut.includes("racklock")?1:0)),Qt=[],X_($.rackCap,Qt,$.rackCap<=0),$.slotCount=Ue.SLOT_COUNT-($.mut.includes("smalltray")?2:0),j_($.slotCount),Y_($.mut,$.giant),gu=$.mut.includes("shakeup")?Math.ceil(Ne.length/3/2):0,xu=0,No=!1,ml=$.mut.includes("fog"),Ny(ml),!ml)for(let m of Ne)m.revealed=!0;for(let m=0;m<Ue.PRESETTLE_STEPS;m++)Zo();Ne.forEach(m=>m.body.wakeUp());for(let m=0;m<Ue.PRESETTLE_WAKE_STEPS;m++)Zo();for(let m of Ne)Vf(m);Mu(),F0(),$.t0=performance.now(),Rm(),_r(tt),wn(!0),Hi.playLevel($.level);let u=$.daily||$.shared||$.overrides||ut?null:v_($.seed,sl());u&&(vi.setGift(u),fl=`\u8FDE\u80DC \xD7${sl()}\uFF0C\u8D60\u9001\u9053\u5177\uFF1A${Tt.LIST.find(m=>m.id===u).name} +1`,wn(!0));let f=$.giant&&!ut&&!$.daily&&!$.shared&&!$.overrides?t.bossHint:null,p=()=>{fl&&At(fl),f&&setTimeout(()=>At(f),fl?2600:0)},d=Math.min($s.length-1,Math.floor((i%En.length+En.length)%En.length/_s));(i%En.length+En.length)%En.length%_s===0&&!ut&&!$.daily&&!$.shared&&!$.overrides&&!px.has(d)?(px.add(d),nx($s[d].card,`\u7B2C ${d+1} \u7AE0 \xB7 ${$s[d].name}`,()=>{$.t0=performance.now(),Rm(),p()})):ut||p()}function Su(i){if(!i||i.state!=="inCase")return[];i.body.updateAABB();let e=i.body.aabb,t=[];for(let n of Ne){if(n===i||n.state!=="inCase")continue;n.body.updateAABB();let s=n.body.aabb;e.lowerBound.x<s.upperBound.x-.005&&e.upperBound.x>s.lowerBound.x+.005&&e.lowerBound.z<s.upperBound.z-.005&&e.upperBound.z>s.lowerBound.z+.005&&s.lowerBound.y>e.lowerBound.y+(e.upperBound.y-e.lowerBound.y)*.25&&t.push(n)}return t.sort((n,s)=>s.body.position.y-n.body.position.y)}function Mr(i){if(!i||i.state!=="inCase")return!1;if(i.giant)return cd(i).some(Boolean);if(i.fixed)return Su(i).length>0;let e=ld(i);return!!e[0]||e.slice(1).filter(Boolean).length>=Ue.BURIED_EDGE_MIN}function _x(i){if(!i||i.state!=="inCase")return[];if(i.giant){let t=new Set;return cd(i).filter(Boolean).sort((n,s)=>s.y-n.y).map(n=>n.item.id).filter(n=>!t.has(n)&&t.add(n))}if(i.fixed)return Su(i).map(t=>t.id);let e=new Set;return ld(i).filter(Boolean).sort((t,n)=>n.y-t.y).map(t=>t.item.id).filter(t=>!e.has(t)&&e.add(t))}function Mu(){if(ml)for(let i of Ne)i.state!=="inCase"||i.revealed||((i.giant?!Mr(i):Su(i).length===0)?bu(i):i.fog||Xy(i))}function bu(i){i.revealed||(i.revealed=!0,jy(i))}function xx(){return Qt.length>=$.rackCap}function wu(){Qt.forEach((i,e)=>i.rackIdx=e),vm(Qt)}function Fm(i){let e=i.body;i.pickPos=[e.position.x,e.position.y+i.half.y,e.position.z],es(e),bu(i),qs(i),i.state="rack",Qt.push(i),wu(),Do()}var GR="\u672C\u5173\u6682\u5B58\u67B6\u5C01\u5B58";function HR(){Ot("deny"),K_(),At($.rackCap<=0?GR:"\u6682\u5B58\u67B6\u6EE1\u4E86\uFF0C\u5148\u6536\u8D70\u6216\u653E\u56DE\u4E00\u4EF6")}function Bm(i,e,t){let n=Ue.CASE;e=nn(e,-n.w/2+i.half.x+.03,n.w/2-i.half.x-.03),t=nn(t,-n.d/2+i.half.z+.03,n.d/2-i.half.z-.03);let s=i.half.y;for(let o of Ne)o.state==="inCase"&&(s=Math.max(s,o.body.position.y+o.half.y));let r=i.body;r.position.set(e,s+i.half.y+.12,t),r.velocity.set(0,0,0),r.angularVelocity.set(0,0,0),r.wakeUp(),i.state="inCase",Wl(r),Vf(i),Do(),!ut&&$.phase==="play"&&_u([i])}function Sx(i,e,t){Eu(),Qt.splice(Qt.indexOf(i),1),i.rackIdx=-1,wu(),Bm(i,e,t),wn()}function Mx(i,e){return Ir()===i||i.fixed||i.giant||i.state!=="inCase"?!1:xx()?(HR(),!1):(Do(i),Qy(V0(i,e)),yn.drags++,ut||(Lo=Ne.map(t=>t.state==="inCase"&&t!==i&&Mr(t))),!0)}function WR(i){let e=i.body;e.wakeUp(),e.velocity.y+=Te.DENY_KICK,Ot("deny"),At("\u8FD9\u4EF6\u884C\u674E\u88AB\u7ED1\u4F4F\u4E86\uFF0C\u62D6\u4E0D\u52A8")}var qR="\u592A\u6C89\u4E86\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83";function XR(i){let e=i.body;e.wakeUp(),e.velocity.y+=Te.DENY_KICK*.5,Ot("deny"),At(qR)}function Om(){let i=Ir();if(!Jo())return!1;let e=Lo;return Lo=null,i&&i.state==="inCase"&&(Eu(),Fm(i),!ut&&$.phase==="play"&&wx(e)),!0}function bx(){if(ut||$.phase!=="play"||$.pendingEnd)return;let i=performance.now();if(i-cx<Te.TOSS_COOLDOWN_MS)return;cx=i;let e=Ne.map(n=>n.state==="inCase"&&n!==Ir()&&Mr(n)),t=[];for(let n of Ne){if(n.state!=="inCase"||n===Ir()||n.fixed||n.giant)continue;let s=n.body;s.wakeUp(),s.velocity.y+=Te.TOSS_VY*(.8+Math.random()*.4),s.velocity.x+=(Math.random()-.5)*2*Te.TOSS_VXZ,s.velocity.z+=(Math.random()-.5)*2*Te.TOSS_VXZ,s.angularVelocity.x+=(Math.random()-.5)*Te.TOSS_SPIN,s.angularVelocity.z+=(Math.random()-.5)*Te.TOSS_SPIN,t.push(n)}wm=0,vx++,nl(.18),Ot("toss"),_u(t),wx(e)}function wx(i){clearTimeout(du),!(!i||ut)&&(du=setTimeout(()=>{if(du=0,$.phase!=="play"||$.pendingEnd)return;let e=new Map;for(let s of tt)e.set(s.type,(e.get(s.type)||0)+1);let t=null,n=0;Ne.forEach((s,r)=>{if(s.state!=="inCase"||!i[r]||Mr(s)||!s.revealed||!e.has(s.type))return;let o=e.get(s.type);o>n&&(t=s,n=o)}),t&&Te.MAX_FOUND_PER_TURN>0&&(qf(t,Te.FOUND_FLASH_MS),Ot("found"))},Te.FOUND_DELAY_MS))}window.addEventListener("devicemotion",i=>{let e=i.accelerationIncludingGravity;if(!e||e.x==null||ut||$.phase!=="play"||Math.hypot(e.x,e.y,e.z)<Te.SHAKE_G)return;let t=performance.now();t-hx<1e3&&bx(),hx=t});var Ye=null;ms.addEventListener("pointerdown",i=>{if($.phase!=="play"||$.pendingEnd)return;let e=jf(i.clientX,i.clientY);if(!e){Ye=Wh(i.clientX,i.clientY)?{empty:!0,x:i.clientX,y:i.clientY,t:performance.now(),tossed:!1}:null;return}Ye={item:e.item,point:e.point,x:i.clientX,y:i.clientY,t:performance.now(),dragged:!1},Wf(e.item)});q_({onDown:(i,e)=>{$.phase!=="play"||$.pendingEnd||i.state!=="rack"||(Ye={rack:i,x:e.clientX,y:e.clientY,t:performance.now(),dragged:!1},Wf(i))}});k_({onUse:Lx});H_({onDown:i=>Ix(i)});f_(tx);window.addEventListener("pointermove",i=>{if(!Ye)return;if(Ye.empty){if(Ye.tossed)return;let t=Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y);t>=Te.TOSS_MIN_PX&&t/Math.max(1,performance.now()-Ye.t)>=Te.TOSS_SPEED&&(Ye.tossed=!0,bx());return}if(Ye.rack){if(!Ye.dragged){if(Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)<Ue.DRAG_PX)return;if(Ye.rack.state!=="rack"){Ye=null;return}Ye.dragged=!0,Z_(Ye.rack)}J_(Ye.rack,i.clientX,i.clientY);let t=Wh(i.clientX,i.clientY);!!t!==Ye.over&&(Ye.over=!!t,t&&Ot("tick"));return}if(!Ye.dragged){if(Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)<Ue.DRAG_PX)return;if(Ye.item.state!=="inCase"){Ye=null;return}if(!Mx(Ye.item,Ye.point)){Ye.item.fixed?WR(Ye.item):Ye.item.giant&&XR(Ye.item),Ye=null;return}Ye.dragged=!0}let e=e_(i.clientX,i.clientY);e&&hd(e.x,e.z)});window.addEventListener("pointerup",i=>{if(!Ye)return;let e=Ye;if(Ye=null,!e.empty){if(e.rack){if(e.dragged){let t=Wh(i.clientX,i.clientY);ym(e.rack),t&&e.rack.state==="rack"&&(Sx(e.rack,t.x,t.z),Ot("drop"))}else performance.now()-e.t<Ue.TAP_MS&&Am(e.rack,"tap");return}e.dragged?Om():performance.now()-e.t<Ue.TAP_MS&&Am(e.item,"tap")}});window.addEventListener("pointercancel",()=>{Ye?.dragged&&Ye.rack?ym(Ye.rack):Ye?.dragged&&Om(),Ye=null});function jR(i){let e=_x(i)[0];return e===void 0?null:Ne.find(t=>t.id===e)||null}function Am(i,e){if($.phase!=="play"||$.pendingEnd)return!1;let t=i.state==="rack";if(!t&&i.state!=="inCase")return!1;if(!t&&Mr(i)){yn.buried++;let n=jR(i),s=i.body;return s.wakeUp(),!i.fixed&&!i.giant&&(s.velocity.y+=1.2),Ot("deny"),n?(qf(n,Te.BURIED_FLASH_MS),At(n.revealed?`\u88AB${ct[n.type].name}\u538B\u4F4F\u4E86\uFF0C\u5148\u628A\u5B83\u62D6\u5F00`:"\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6")):At("\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6"),wn(!0),!1}return gl(i,e,t),!0}function gl(i,e,t){Ir()===i&&(Jo(),Lo=null),e!=="restore"&&Eu();let n=i.body;t&&i.state==="rack"?(i.rackXY=$_(i),Qt.splice(Qt.indexOf(i),1),i.rackIdx=-1,wu()):(i.pickPos=[n.position.x,n.position.y+i.half.y,n.position.z],Do(i),es(n),bu(i),qs(i)),i.state="flying",i.selectedAt=performance.now(),yn.taps++,(e==="tap"||e==="api")&&(t||Zy({x:i.pickPos[0],y:i.pickPos[1],z:i.pickPos[2]}),Ot("tap"),Ot("fly")),Ex(i,!!t),wn(!0),Um()}function Ex(i,e,t){let n=tt.length;if(Ue.GROUP_SAME_TYPE){for(let r=tt.length-1;r>=0;r--)if(tt[r].type===i.type){n=r+1;break}}tt.splice(n,0,i),_r(tt);let s=t||(e?i.rackXY:Yf(i.pickPos[0],i.pickPos[1],i.pickPos[2]));D_(i,s,()=>{i.state==="flying"&&(i.state="slot"),tt.filter(r=>r.type===i.type&&r.state!=="cleared").length>=2&&!ut&&Ot("snap")}),!Nm&&(YR(),tt.length>=$.slotCount&&vu("lose",Ue.FLY_MS+250))}function YR(){let i=new Map;for(let e of tt)i.set(e.type,(i.get(e.type)||0)+1);for(let[e,t]of i){if(t<3)continue;let n=tt.filter(r=>r.type===e).slice(0,3);n.forEach(r=>{r.state="cleared",tt.splice(tt.indexOf(r),1)}),yn.triples++;let s=n.map(r=>r.id);clearTimeout(Io),ut||(Io=setTimeout(()=>{Io=0;let r=n2();mu=Te.HIT_STOP_FRAMES+(r>=Te.COMBO_VIB_HEAVY?Te.COMBO_HIT_STOP_EXTRA:0),nl(Te.SHAKE_TRAUMA*Vo(r,Te.COMBO_TRAUMA_GAIN)),F_(s),U_(Te.SCREEN_FLASH*Vo(r,Te.COMBO_FLASH_GAIN)),z_();for(let o of s)O_(o,I_(e),Vo(r,Te.COMBO_BURST_GAIN));Ot("triple",r),OR(r),Um()},Ue.FLY_MS)),Dm=setTimeout(()=>B_(s,()=>_r(tt)),Ue.FLY_MS+60),$R(),gu&&!xu&&!No&&!$.pendingEnd&&yn.triples>=gu&&(ut?Rx():No=!0);break}}function $R(){Ne.filter(e=>e.state==="inCase"||e.state==="flying"||e.state==="rack").length===0&&tt.length===0&&zt.length===0&&vu("win",Ue.FLY_MS+Ue.LID_MS+200)}function vu(i,e){if(i==="lose"&&!ut&&vi.canRevive(tm(Ne))){vi.markRevived(),$.pendingEnd=!0,$.endResult=i,$.t1=performance.now(),clearTimeout(Po),Hi.stop(),Po=setTimeout(()=>{$.phase="lose",i2()},e);return}if($.pendingEnd=!0,$.endResult=i,$.t1=performance.now(),clearTimeout(Po),Hi.stop(),i==="win")kf(!0,!0),$.daily||Xs("won."+$.level,!0),Ot("win");else{Ot("lose");let n=$.daily?"daily":$.level;l_(n),Tm=Zf(n);let s=Tx();s.slots=s.slots.slice(0,$.slotCount-1),Lm=u_(s)}!ut&&!$.daily&&!$.shared&&!$.overrides&&c_(i==="win"),Um();let t=i==="win"&&!$.daily&&$.level===En.length-1;Po=setTimeout(()=>{$.phase=i,Q_(i,{level:$.level,name:$.name,secs:(($.t1-$.t0)/1e3).toFixed(1),triples:yn.triples,custom:!!$.overrides,daily:!!$.daily,shared:$.shared,allClear:t,total:En.length,fail:Tm,slotMax:$.slotCount,onNext:t?()=>dl():()=>$.daily?dl():gi($.level+1),onRetry:()=>$.daily?zm():gi($.level,{overrides:$.overrides&&!$.shared?$.overrides:null}),onShare:ZR})},e)}async function ZR(){let i=Lm;if(!i)return;let e=Ne.filter(s=>s.state==="inCase").length,t=`${$.name}\u8FD8\u5269 ${e} \u4EF6\u6CA1\u88C5\u5B8C\uFF0C\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765`,n=await d_(i,"\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765",t,new URL("assets/cover/cover.jpg",document.baseURI).href);if(n==="copy")At("\u6C42\u52A9\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427");else if(n==="none"){try{history.replaceState(null,"",i)}catch{}At("\u590D\u5236\u5931\u8D25\uFF1A\u6C42\u52A9\u94FE\u63A5\u5DF2\u6362\u5230\u5730\u5740\u680F")}else n==="abort"&&At("\u5DF2\u53D6\u6D88\u5206\u4EAB")}function Tx(){return{v:3,level:$.level,overrides:$.overrides,slots:tt.map(i=>Ne.indexOf(i)),gone:Ne.filter(i=>i.state==="cleared").map(i=>Ne.indexOf(i)),rack:Qt.map(i=>Ne.indexOf(i)),stash:zt.map(i=>Ne.indexOf(i)),elapsed:Math.round(($.t1&&$.pendingEnd?$.t1:performance.now())-$.t0)}}function Ax(i){if(!i||i.v!==1&&i.v!==2&&i.v!==3||!Array.isArray(i.slots)||!Array.isArray(i.gone))return!1;let e=Array.isArray(i.rack)?i.rack:[],t=i.v>=3&&Array.isArray(i.stash)?i.stash:[],n=[...i.slots,...i.gone,...e,...t];if(n.some(s=>!Number.isInteger(s)||s<0||s>=Ne.length)||new Set(n).size!==n.length)return!1;for(let s of e){let r=Ne[s];if(r.state!=="inCase"||r.fixed||r.giant||xx())return!1;Fm(r)}for(let s of t){let r=Ne[s];if(r.state!=="inCase"||r.fixed||r.giant||zt.length>=Tt.STASH_CAP)return!1;Px(r)}Ao(zt);for(let s of i.gone){let r=Ne[s];if(r.state!=="inCase")return!1;es(r.body),qs(r),r.state="cleared"}for(let s of i.slots){let r=Ne[s];if(r.state!=="inCase")return!1;gl(r,"restore")}return i.elapsed>0&&($.t0-=Math.min(i.elapsed,36e5)),wn(!0),!0}function Um(){$.daily&&Xs($h($.daily),Object.assign(Tx(),{done:$.pendingEnd?$.endResult:null}))}function zm(){let i=Yh(),e=h_(i);gi(2,{overrides:e,daily:i}),Vh(Mf(i));let t=zi($h(i),null);t&&t.done!=="win"&&Ax(t)?At("\u63A5\u7740\u4E0A\u6B21\u7684\u8FDB\u5EA6\u88C5"):t&&t.done==="win"&&At("\u4ECA\u65E5\u5DF2\u901A\u5173 \xB7 \u518D\u73A9\u4E00\u6B21\u4E0D\u8BA1\u8FDB\u5EA6")}function JR(i){let e=Number.isInteger(i.level)?i.level:0;gi(e,{overrides:i.overrides||{seed:i.seed},shared:!0}),Ax(i)||At("\u8FD9\u4E2A\u6C42\u52A9\u94FE\u63A5\u5BF9\u4E0D\u4E0A\uFF0C\u7ED9\u4F60\u5F00\u4E86\u4E00\u5C40\u65B0\u7684")}function Cx(){return{states:Ne.map(i=>i.state),slots:tt.map(i=>Ne.indexOf(i)),rack:Qt.map(i=>Ne.indexOf(i)),stash:zt.map(i=>Ne.indexOf(i)),triples:yn.triples}}function Eu(){ut||$.phase!=="play"||$.pendingEnd||vi.pushUndo()}function KR(i){clearTimeout(Io),clearTimeout(Dm),Io=0,Jo(),Lo=null,Ne.forEach((e,t)=>{if(e.state===i.states[t])return;if(i.states[t]==="cleared"){e.state==="inCase"&&(es(e.body),qs(e),e.state="cleared");return}if(e.state==="inCase")return;e.state==="rack"&&(Qt.splice(Qt.indexOf(e),1),e.rackIdx=-1),e.state==="stash"&&zt.splice(zt.indexOf(e),1),(e.state==="flying"||e.state==="slot")&&tt.splice(tt.indexOf(e),1);let n=e.pickPos;Bm(e,n[0],n[2])}),Qt=[];for(let e of i.rack){let t=Ne[e];t.state==="inCase"?Fm(t):Qt.push(t)}zt=[];for(let e of i.stash){let t=Ne[e];t.state==="inCase"?Px(t):zt.push(t)}tt=[];for(let e of i.slots){let t=Ne[e];t.state==="inCase"&&(es(t.body),qs(t)),t.state="slot",tt.push(t)}yn.triples=i.triples,wu(),Ao(zt),gm(tt),wn(!0)}function QR(){let i=vi.popUndo();if(!i)return!1;KR(i),Ot("tap");let e=vi.state().undoDepth;return e>0&&At(`\u5DF2\u64A4\u56DE\u4E00\u6B65\uFF08\u8FD8\u80FD\u8FDE\u64A4 ${e} \u6B65\uFF09`),!0}function e2(){let i=Ne.filter(a=>a.state==="inCase"&&!a.fixed&&!a.giant);if(i.length<2)return!1;let e=il(Sr),t=Er(Qf($.seed,yx++)),n=Ne.find(a=>a.giant&&a.state==="inCase"),s=em(i.length,Sr,e,t,n?n.blockCols:null),r=oi(Wn(i.length),t),o={};if(n)for(let a of n.blockCols)o[a]=n.body.position.y+n.half.y;return r.forEach((a,l)=>{let c=i[a],h=Xh({col:s[l]},Sr,e,o,c.half,t),u=c.body;u.position.set(h.x,h.y,h.z),u.quaternion.setFromEuler(h.euler[0],h.euler[1],h.euler[2]),u.velocity.set(0,0,0),u.angularVelocity.set(0,0,0),u.wakeUp(),o[s[l]]=h.y+c.half.y}),Do(),nl(.22),Ot("toss"),ut||_u(i),At("\u6D17\u724C\uFF1A\u7BB1\u5185\u91CD\u65B0\u6563\u5E03"),wn(!0),!0}function Rx(){No=!1,xu++;let i=Ne.find(t=>t.giant&&t.state==="inCase"),e=Ne.filter(t=>t.state==="inCase"&&!t.giant);if(e.length){let t=il(Sr),n=Er(Math.imul($.seed>>>0,1597334677)+Em>>>0),s=em(e.length,Sr,t,n,i?i.blockCols:null),r=e.map((c,h)=>c.fixed?h:-1).filter(c=>c>=0),o=e.map((c,h)=>c.fixed?-1:h).filter(c=>c>=0),a=oi(r,n).concat(oi(o,n)),l={};if(i)for(let c of i.blockCols)l[c]=i.body.position.y+i.half.y;a.forEach((c,h)=>{let u=e[c],f=Xh({col:s[h]},Sr,t,l,u.half,n),p=u.body;p.position.set(f.x,f.y,f.z),p.quaternion.setFromEuler(f.euler[0],f.euler[1],f.euler[2]),p.velocity.set(0,0,0),p.angularVelocity.set(0,0,0),p.wakeUp(),l[s[h]]=f.y+u.half.y});for(let c=0;c<Ue.PRESETTLE_STEPS;c++)Zo();Ne.forEach(c=>c.body.wakeUp());for(let c=0;c<Ue.PRESETTLE_WAKE_STEPS;c++)Zo();for(let c of e)c.needSync=!0;ut||_u(e)}ut||(nl(.22),Ot("toss"),At("\u98A0\u7C38\uFF1A\u7BB1\u5185\u91CD\u65B0\u6563\u5E03")),Mu(),wn(!0)}function Px(i){es(i.body),bu(i),qs(i),i.state="stash",zt.push(i),ru(i.id)}function t2(){let i=g_(tt,Math.min(Tt.MOVEOUT_MAX,Tt.STASH_CAP-zt.length));if(!i.length)return!1;for(let e of i)tt.splice(tt.indexOf(e),1),e.state="stash",zt.push(e),ru(e.id);return _r(tt),Ao(zt),Ot("drop"),wn(!0),!0}function Ix(i){if(!i||i.state!=="stash"||$.phase!=="play"||$.pendingEnd)return!1;let e=W_(i);return Eu(),zt.splice(zt.indexOf(i),1),Ao(zt),i.state="flying",i.selectedAt=performance.now(),yn.taps++,Ot("tap"),Ot("fly"),Ex(i,!1,e),!0}function Lx(i){return ut||$.phase!=="play"||$.pendingEnd?Promise.resolve(!1):vi.use(i)}function n2(){let i=performance.now();return kn.n=i-kn.at<=Te.COMBO_WINDOW_MS?kn.n+1:1,kn.at=i,clearTimeout(kn.timer),kn.timer=setTimeout(()=>{kn.n=0,ou(0)},Te.COMBO_WINDOW_MS),ou(kn.n),kn.n}function i2(){ex({onAd:async()=>{Co(),await Kf(Jh.REVIVE)&&$.pendingEnd&&$.endResult==="lose"?s2():vu("lose",0)},onDecline:()=>{Co(),vu("lose",0)}})}function s2(){clearTimeout(Po);for(let i=0;i<Tt.REVIVE_BACK&&tt.length;i++){let e=tt[tt.length-1];tt.pop(),ru(e.id);let t=e.pickPos;Bm(e,t[0]*.6,t[2]*.6)}$.pendingEnd=!1,$.endResult=null,$.phase="play",gm(tt),Hi.playLevel($.level),Ot("drop"),At(`\u590D\u6D3B\uFF1A${Tt.REVIVE_BACK} \u4EF6\u884C\u674E\u653E\u56DE\u7BB1\u9876\uFF0C\u63A5\u7740\u88C5`),wn(!0)}function Nx(){let i=Math.round(Ne.length/3),e=Ne.find(t=>t.giant);return{total:i,left:i-yn.triples,outside:tm(Ne),giant:e?e.state!=="inCase"?"taken":Mr(e)?"hidden":"shown":null}}var vi=y_({isPlaying:()=>$.phase==="play"&&!$.pendingEnd&&!ut,can:i=>{if(i==="undo"){if(vi.state().undoDepth<=0)return At("\u6CA1\u6709\u53EF\u64A4\u56DE\u7684\u64CD\u4F5C"),!1}else if(i==="shuffle"){if(Ne.filter(e=>e.state==="inCase"&&!e.fixed&&!e.giant).length<2)return At("\u7BB1\u91CC\u6CA1\u5269\u51E0\u4EF6\uFF0C\u4E0D\u7528\u6D17"),!1}else if(i==="moveout"){if(!tt.length)return At("\u6258\u76D8\u662F\u7A7A\u7684\uFF0C\u6CA1\u5F97\u79FB\u51FA"),!1;if(zt.length>=Tt.STASH_CAP)return At("\u6682\u5B58\u533A\u6EE1\u4E86\uFF0C\u5148\u6536\u56DE\u4E00\u4EF6"),!1}return!0},apply:i=>i==="undo"?QR():i==="shuffle"?e2():i==="moveout"?t2():!1,watchAd:async i=>{Hi.setPaused(!0);try{return await Kf(i)}finally{Hi.setPaused(!1)}},toast:i=>At(i),snapshot:Cx,sync:()=>wn(!0)});function Dx(i,e=12,t=.6,n=0){gi(2,{overrides:{types:e,perType:3,jitter:0,yaw:0,tilt:0,cell:.5,dig:!1,mound:0,fixed:n}});let s=new Set,r=Math.ceil(e/4);for(let o of Ne.slice().sort((a,l)=>(l.fixed?1:0)-(a.fixed?1:0))){if(s.has(o.type)){es(o.body),qs(o),o.state="cleared";continue}s.add(o.type);let a=o.type%4,l=Math.floor(o.type/4);o.body.position.set((a-1.5)*.62,o.half.y+.002,(l-(r-1)/2)*t),o.body.quaternion.setFromEuler(0,i,0),o.body.velocity.set(0,0,0),o.body.angularVelocity.set(0,0,0),o.body.sleep(),o.needSync=!0}Gh(),wn(!0)}window.__pickCheck=()=>Dx(.3,8,.9,2);window.__homeCheck=i=>dl(i);window.__cover=()=>new Promise(i=>{fm(!0),gi(2,{overrides:{types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.55,dig:!0,mound:1}});let e=Ne.filter(t=>t.type===0);gl(e[0],"cover"),setTimeout(()=>gl(e[1],"cover"),60),setTimeout(()=>{Nm=!0,pm(.5),gl(e[2],"cover"),i({slots:tt.length})},Ue.FLY_MS+80)});function r2(i){i&&(fm(!0),i==="gray"&&(ms.style.filter="grayscale(1)"),i==="silhouette"&&Vy("silhouette"),(i==="lineup"||i==="silhouette"||i==="gray")&&Dx(Zh().yaw?Number(Zh().yaw):.35))}var km=0,uu=0,xm=0,Sm=0,Kt={frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0},Cm=!1;function Rm(){Object.assign(Kt,{frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0}),Cm=!1}function o2(){let i=Math.max(1,Kt.frames),e=qh();return{frames:Kt.frames,fps:+(Kt.frames*1e3/Math.max(1e-6,Kt.msSum)).toFixed(2),avgMs:+(Kt.msSum/i).toFixed(1),maxMs:+Kt.msMax.toFixed(1),physMsPerFrame:+(Kt.physMs/i).toFixed(2),physSteps:Kt.physSteps,physMsPerStep:+(Kt.physMs/Math.max(1,Kt.physSteps)).toFixed(2),renderMs:+(Kt.renderMs/i).toFixed(2),drawCalls:e.drawCalls,triangles:e.triangles,pixelRatio:e.pixelRatio}}function a2(){let i={};for(let e of Ne)e.state!=="cleared"&&(i[e.type]=(i[e.type]||0)+1);return i}function wn(){let i=Ne.filter(s=>s.state==="inCase").length,e=qh();sx({level:$.level,name:$.name,inCase:i,rack:Qt.length,rackMax:$.rackCap,rackSealed:$.rackCap<=0,slots:tt.length,slotMax:$.slotCount,triples:yn.triples,secs:((($.t1&&$.pendingEnd?$.t1:performance.now())-$.t0)/1e3).toFixed(1),fps:km,drawCalls:e.drawCalls,awake:Im(),stats:{taps:yn.taps,drags:yn.drags,buried:yn.buried},seed:$.seed,phase:$.phase,errors:yu.length,custom:!!$.overrides,shared:$.shared});let t=vi.state();V_({uses:t.uses,can:{undo:t.undoDepth>0,shuffle:Ne.some(s=>s.state==="inCase"&&!s.fixed&&!s.giant),moveout:tt.length>0&&zt.length<Tt.STASH_CAP},busy:t.busy});let n=Nx();G_(n.left,n.total,n.giant)}var Tu=ox({cfg:Ue,errors:yu,state:$,stats:yn,items:Ne,getSlots:()=>tt,getLockstep:()=>ut,typeId:i=>ct[i].id,typeName:i=>ct[i].name,sceneItems:$y,lidClosed:Hy,remainingByType:a2,fps:()=>km,awakeCount:Im,bodyCount:O0,steps:D0,renderInfo:qh,isBuried:Mr,isAsleep:ql,supportGap:k0,blockersOf:_x,overlapsOf:i=>Su(Ne.find(e=>e.id===i)).map(e=>e.id),getRack:()=>Qt,rackCap:()=>$.rackCap,slotCount:()=>$.slotCount,returnToCase:(i,e,t)=>{let n=Ne.find(s=>s.id===i);return!n||n.state!=="rack"?!1:(Sx(n,e,t),!0)},dragInfo:G0,coverOffsets:$o,wakeAll:()=>Do(),trySelect:Am,beginDrag:(i,e,t,n)=>Mx(i,{x:e,y:t,z:n}),moveDragTarget:hd,endDrag:Om,setLockstep:i=>{let e=ut;return ut=!!i,vs=0,Gf(ut),e},stepPhysics:gx,syncMeshes:()=>{Gh(),Mu()},updateHud:wn,perfReset:Rm,perfSnapshot:o2,worldToScreen:Yf,pickItem:jf,loadLevel:gi,propsState:()=>vi.state(),useProp:Lx,logicSnapshot:Cx,shakeupInfo:()=>({at:gu,count:xu,pending:No,salt:Em,seed:Math.imul($.seed>>>0,1597334677)+Em>>>0}),fogInfo:()=>Object.assign(n_(),{revealed:Ne.filter(i=>i.revealed).length}),fogActive:()=>ml,getStash:()=>zt,recall:Ix,progress:Nx,comboN:()=>kn.n});window.__game=Tu;window.__bgm=()=>Hi.state();window.__autoplay=i=>ku(Tu,i);Object.assign(window,{renderer:mx,scene:FR,camera:BR});rx({onRestart:()=>gi($.level,{overrides:$.overrides&&!$.shared?$.overrides:null}),onNext:()=>gi($.level+1),onAuto:()=>ku(Tu)});ix({levels:()=>En.map((i,e)=>({name:i.name,fail:Zf(e),won:!!zi("won."+e,!1),mut:i.mut||[],giant:!!i.giant})),daily:()=>({day:Yh(),saved:zi($h(Yh()),null)}),themes:xf,theme:()=>_o().id,settings:()=>({sfx:fu,music:Mm,vib:bm}),streak:()=>({n:sl(),giftAt:Tt.GIFT_STREAK}),onLevel:i=>gi(i),onDaily:zm,onTheme:async i=>{await Sf(i),kh(_o()),dm(_o()),Vh($.daily?Mf($.daily):null),L_(tt)},onToggle:(i,e)=>{i==="sfx"?(fu=e,vl.setEnabled(e),Xs("sfx",e)):i==="music"?(Mm=e,Hi.setEnabled(e),Xs("music",e)):(bm=e,Xs("vib",e))}});function Fx(){t_()&&_r(tt)}new ResizeObserver(Fx).observe(ms);var pu=performance.now();document.addEventListener("visibilitychange",()=>{pu=performance.now(),Hi.setPaused(document.hidden)});mx.setAnimationLoop(()=>{let i=Math.max(0,(performance.now()-pu)/1e3);pu=performance.now();let e=pu;if(Cm){let o=i*1e3;Kt.frames++,Kt.msSum+=o,o>Kt.msMax&&(Kt.msMax=o)}else Cm=!0;uu+=i,xm++,uu>=.5&&(km=xm/uu,uu=0,xm=0),No&&!ut&&!$.pendingEnd&&!ud()&&!Ne.some(o=>o.state==="flying")&&Rx();let t=Math.min(i,Ue.PHYS.maxFrameDt),n=performance.now(),s=0;if(ut)vs=0;else if(mu>0)mu--,vs=0;else if(ud()||Im()>0){for(vs+=t;vs>=Ue.PHYS.step&&s<Ue.PHYS.maxSteps;)gx(),vs-=Ue.PHYS.step,s++;s===Ue.PHYS.maxSteps&&(vs=0)}else vs=0;Kt.physMs+=performance.now()-n,Kt.physSteps+=s,s>0&&Mu(),ut||UR(e),Jy(e),Gh(),Gy(e),Sm+=i,Sm>=.1&&(Sm=0,wn());let r=performance.now();i_(),Kt.renderMs+=performance.now()-r});async function l2(){let i=Zh();i.dev&&document.body.classList.add("dev"),vl.setEnabled(fu),await ny(i.theme),kh(_o()),dm(_o()),Fx(),i.artgate?r2(i.artgate):i.share?JR(i.share):i.daily?zm():gi(0),console.log("[G01] ready",JSON.stringify(Tu.state()))}l2();
