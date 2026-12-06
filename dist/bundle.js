var q1=Object.defineProperty;var j1=(i,e)=>{for(var t in e)q1(i,t,{get:e[t],enumerable:!0})};var Te={FLY_MS:300,FLY_ARC:.24,FLY_SCALE_FROM:1.28,LAND_BACK:1.9,PRESS_POP:1.1,PRESS_MS:150,RING_MS:180,RING_SIZE:.8,MAGNET_MS:170,MAGNET_PX:3,HIT_STOP_FRAMES:3,HIT_FLASH_MS:90,SHAKE_TRAUMA:.32,SHAKE_DECAY:1.7,SHAKE_MAX_DEG:.9,SCREEN_FLASH:.14,VIBRATE_MS:15,COMBO_WINDOW_MS:2500,LADDER_HZ:[523.25,587.33,659.25,783.99,880],CHORD_HZ:[523.25,659.25,783.99,1046.5],BASS_HZ:130.81,COMBO_MAX:5,COMBO_TRAUMA_GAIN:.18,COMBO_FLASH_GAIN:.4,COMBO_BURST_GAIN:.3,COMBO_VIB_GAIN_MS:6,COMBO_VIB_MEDIUM:2,COMBO_VIB_HEAVY:4,COMBO_HIT_STOP_EXTRA:1,NEAR_DONE_GROUPS:2,BURST_PER_CHIP:7,BURST_PX:64,BURST_MS:540,TOSS_SPEED:1.3,TOSS_MIN_PX:46,TOSS_COOLDOWN_MS:900,DENY_KICK:1.4,TOSS_VY:3,TOSS_VXZ:.7,TOSS_SPIN:6,SHAKE_G:18,FOUND_DELAY_MS:1100,FOUND_FLASH_MS:900,BURIED_FLASH_MS:2e3,MAX_FOUND_PER_TURN:1,IMPACT_MIN_VY:.9,IMPACT_GAP_MS:45,IMPACT_MAX:6},zl={outCubic:i=>1-(1-i)**3,outBack:(i,e=Te.LAND_BACK)=>1+(e+1)*(i-1)**3+e*(i-1)**2};function ia(i,e){return 1+e*(Math.min(Math.max(1,Math.floor(Number(i)||1)),Te.COMBO_MAX)-1)}function Z0(i,e,t,n){let s=(i.x+e.x)/2,r=(i.y+e.y)/2-n,o=1-t;return{x:o*o*i.x+2*o*t*s+t*t*e.x,y:o*o*i.y+2*o*t*r+t*t*e.y}}function K0(){let i=null,e=null,t=null,n=!0,s=0;function r(){if(i||!(window.AudioContext||window.webkitAudioContext))return i;try{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=.55,e.connect(i.destination),t=i.createBuffer(1,i.sampleRate,i.sampleRate);let d=t.getChannelData(0);for(let v=0;v<d.length;v++)d[v]=Math.random()*2-1}catch{i=null}return i}let o=!1,a=[];function l(){let d=r();if(d&&d.state==="suspended"&&d.resume().catch(()=>{}),d&&!o){o=!0;for(let v of a)try{v(d)}catch{}}}function c(d){let v=d.f0??440,g=d.f1??v,m=d.dur??.12,y=d.vol??.2,_=i.currentTime+(d.delay??0),x=i.createOscillator(),S=i.createGain();x.type=d.type||"sine",x.frequency.setValueAtTime(v,_),g!==v&&x.frequency.exponentialRampToValueAtTime(Math.max(20,g),_+m),S.gain.setValueAtTime(1e-4,_),S.gain.exponentialRampToValueAtTime(y,_+(d.attack??.004)),S.gain.exponentialRampToValueAtTime(1e-4,_+m),x.connect(S).connect(e),x.start(_),x.stop(_+m+.03)}function h(d){let v=d.dur??.1,g=d.vol??.2,m=d.lp??2e3,y=i.currentTime+(d.delay??0),_=i.createBufferSource();_.buffer=t,_.loop=!0,_.playbackRate.value=.8+Math.random()*.4;let x=i.createBiquadFilter();x.type="lowpass",x.frequency.setValueAtTime(m,y),d.lp1&&d.lp1!==m&&x.frequency.exponentialRampToValueAtTime(Math.max(30,d.lp1),y+v);let S=i.createGain();S.gain.setValueAtTime(1e-4,y),S.gain.exponentialRampToValueAtTime(g,y+(d.attack??.003)),S.gain.exponentialRampToValueAtTime(1e-4,y+v);let M=_.connect(x);if(d.hp){let T=i.createBiquadFilter();T.type="highpass",T.frequency.value=d.hp,M=M.connect(T)}M.connect(S).connect(e),_.start(y,Math.random()*.5),_.stop(y+v+.03)}let u={tap:()=>c({f0:880,f1:1320,dur:.07,type:"triangle",vol:.2}),fly:()=>h({dur:.16,vol:.08,lp:700,lp1:2600,hp:400}),snap:()=>{c({f0:1760,dur:.05,vol:.14}),h({dur:.02,vol:.07,lp:5e3,hp:2e3})},deny:()=>c({f0:150,f1:110,dur:.13,type:"sawtooth",vol:.1}),toss:()=>h({dur:.26,vol:.13,lp:500,lp1:3200,hp:200}),found:()=>[1318.5,1568,1975.5].forEach((d,v)=>c({f0:d,dur:.09,type:"triangle",vol:.12,delay:v*.06})),soft:()=>{h({dur:.09,vol:.22,lp:420,lp1:160}),c({f0:120,f1:55,dur:.09,vol:.18})},hard:()=>{c({f0:1500,f1:900,dur:.03,type:"square",vol:.09}),h({dur:.03,vol:.16,lp:6e3,hp:1500})},hollow:()=>{c({f0:520,f1:260,dur:.12,type:"triangle",vol:.2}),h({dur:.02,vol:.08,lp:4e3,hp:1e3})},win:()=>Te.CHORD_HZ.forEach((d,v)=>c({f0:d,dur:.5,type:"triangle",vol:.13,delay:v*.09})),lose:()=>{c({f0:330,f1:220,dur:.25,type:"triangle",vol:.15}),c({f0:247,f1:165,dur:.35,type:"triangle",vol:.15,delay:.18})}};function f(d){let v=Math.max(1,Math.floor(Number(d)||1)),g=Te.LADDER_HZ;if(v>g.length)return Te.CHORD_HZ.forEach(y=>c({f0:y,dur:.55,type:"triangle",vol:.11})),c({f0:Te.BASS_HZ,dur:.7,vol:.2}),h({dur:.3,vol:.04,lp:6e3,hp:2500}),0;let m=g[v-1];return c({f0:m,f1:m*1.02,dur:.16,type:"triangle",vol:.18}),c({f0:m*2,dur:.1,vol:.06}),v}function p(d,v){if(!(!n||!i||i.state==="closed"))try{i.state==="suspended"&&i.resume().catch(()=>{});let g=performance.now();if(g-s<25&&d!=="triple")return;if(s=g,d==="triple")return f(v);if(d==="impact")return u[v==="hollow"?"hollow":v==="hard"?"hard":"soft"]();u[d]&&u[d]()}catch{}}return{unlock:l,play:p,setEnabled:d=>n=!!d,enabled:()=>n,contextState:()=>i?i.state:"none",context:()=>i,onUnlock:d=>a.push(d)}}var ze={PHYS:{gravity:-22,step:1/60,maxFrameDt:.1,maxSteps:3,solverIterations:10,friction:.45,restitution:.02},ITEM:{linearDamping:.15,angularDamping:.45,sleepSpeedLimit:.35,sleepTimeLimit:.4},RENDER:{maxPixelRatio:1.5,shadowMapSize:1024,antialias:!0},LIMITS:{maxItems:36},CASE:{w:2.6,d:1.9,h:.9,wall:.12},SLOT_COUNT:7,GROUP_SAME_TYPE:!0,BURIED_EDGE_MIN:2,TAP_MS:300,DRAG_PX:12,DRAG_LIFT:.45,DRAG_MAX_Y:1.9,DRAG_FORCE:80,FLY_MS:Te.FLY_MS,LID_MS:650,PRESETTLE_STEPS:240,PRESETTLE_WAKE_STEPS:60,FLOAT_GAP:.05},ut=[{id:"shirt",name:"\u886C\u886B",color:16573082,shape:"box",size:[.58,.26,.48],mat:"soft"},{id:"jeans",name:"\u725B\u4ED4\u88E4",color:10868991,shape:"box",size:[.54,.3,.54],mat:"soft"},{id:"book",name:"\u4E66",color:16758741,shape:"box",size:[.46,.34,.38],mat:"hard"},{id:"charger",name:"\u5145\u7535\u5668",color:16774892,shape:"box",size:[.42,.26,.24],mat:"hard"},{id:"bottle",name:"\u6C34\u676F",color:11069135,shape:"cyl",size:[.17,.5],mat:"hollow",alpha:.86},{id:"ball",name:"\u7403",color:16566676,shape:"sphere",size:[.25],mat:"hollow"},{id:"camera",name:"\u76F8\u673A",color:16299208,shape:"box",size:[.38,.24,.38],mat:"hard"},{id:"socks",name:"\u889C\u5B50",color:13680639,shape:"box",size:[.3,.18,.3],mat:"soft"},{id:"hat",name:"\u5E3D\u5B50",color:16379064,shape:"box",size:[.5,.2,.5],mat:"soft"},{id:"laptop",name:"\u7B14\u8BB0\u672C",color:16163773,shape:"box",size:[.5,.08,.36],mat:"hard"},{id:"kit",name:"\u6D17\u6F31\u5305",color:11920335,shape:"box",size:[.3,.2,.2],mat:"soft"},{id:"toy",name:"\u73A9\u5076",color:11131122,shape:"box",size:[.36,.3,.22],mat:"soft"}],ir=[{name:"\u5468\u8FB9\u77ED\u9014",card:"\u5B66\u4F1A\u7FFB\u627E"},{name:"\u56FD\u5185\u957F\u7EBF",card:"\u9501\u6263\u4EF6\uFF1A\u62D6\u4E0D\u52A8\u3001\u538B\u7740\u70B9\u4E0D\u6389\uFF1B\u6682\u5B58\u67B6\u7F29\u5230 1 \u683C"},{name:"\u51FA\u5883\u521D\u4F53\u9A8C",card:"\u5806\u66F4\u6324\u4E86\uFF1A12 \u5217\u585E\u6EE1\u7BB1\u5E95\uFF0C\u5148\u6E05\u4E24\u7FFC\u518D\u7FFB\u5806\u5FC3"},{name:"\u73AF\u7403\u65C5\u884C",card:"\u59FF\u6001\u62C9\u6EE1\uFF1A\u6B6A\u659C\u4E71\u5806\uFF0C\u770B\u6E05\u518D\u7FFB"}],As=5,kl={jitter:.04,yaw:.4,tilt:.08},Ci={jitter:.05,yaw:.5,tilt:.1},Vl={jitter:.06,yaw:.6,tilt:.12},X1={jitter:.08,yaw:.7,tilt:.14};var md={smalltray:"\u7A84\u69FD",shakeup:"\u98A0\u7C38",fog:"\u96FE\u9501",racklock:"\u5C01\u67B6"},Gt=(i,e,t,n,s,r,o,a,l,c,h=[],u={})=>({name:i,types:e,perType:3,seed:t,...n,cell:s,dig:r,mound:o,fixed:a,rack:l,hint:c,mut:h,...u}),Ht=[Gt("\u65E5\u5E38\u51FA\u5DEE",3,101,{jitter:0,yaw:0,tilt:0},.6,!1,0,0,3,"\u70B9\u4E00\u4E0B\u7269\u54C1\u653E\u8FDB\u69FD\u4F4D\uFF0C\u51D1 3 \u4E2A\u540C\u6B3E\u5C31\u80FD\u6D88\u9664"),Gt("\u5468\u672B\u9732\u8425",5,1,kl,.5,!1,0,0,3,"\u770B\u51C6\u518D\u70B9\uFF1A5 \u6B3E\u6DF7\u653E\uFF0C7 \u4E2A\u69FD\u4F4D\u7ECF\u4E0D\u8D77\u4E71\u585E"),Gt("\u8FC7\u5E74\u56DE\u5BB6",8,15,kl,.6,!0,0,0,3,"\u62D6\u5F00\u538B\u7740\u7684\u884C\u674E\u653E\u5230\u6682\u5B58\u67B6\uFF0C\u518D\u6309\u987A\u5E8F\u6536\u8FDB\u6258\u76D8"),Gt("\u6D77\u8FB9\u5EA6\u5047",8,13,kl,.6,!0,1,0,3,"\u6E05\u6389\u4E24\u7FFC\u518D\u653B\u5806\u5FC3\uFF1A\u4E2D\u95F4\u90A3\u51E0\u4EF6\u57CB\u5F97\u6700\u6DF1"),Gt("\u5C71\u95F4\u5F92\u6B65",10,14,kl,.6,!0,1,0,3,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u6709 3 \u683C\uFF0C\u6EE1\u4E86\u5148\u6536\u518D\u7FFB"),Gt("\u53E4\u9547\u5C0F\u4F4F",12,13,Ci,.66,!0,0,2,1,"\u8BA4\u51C6\u675F\u5E26\uFF1A\u7ED1\u4F4F\u7684\u884C\u674E\u62D6\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u518D\u70B9\u8D70"),Gt("\u9AD8\u539F\u671D\u5723",12,7,Ci,.66,!0,1,2,1,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u5269 1 \u683C\uFF0C\u62BD\u4E4B\u524D\u5148\u60F3\u597D\u653E\u54EA"),Gt("\u6C99\u6F20\u63A2\u9669",12,9,Ci,.62,!0,2,3,1,"\u7ED5\u5F00\u675F\u5E26\u4EF6\uFF1A\u56FA\u5B9A\u4EF6\u8D8A\u591A\uFF0C\u8D8A\u8981\u5148\u70B9\u8D70\u5B83\u4EEC"),Gt("\u8349\u539F\u81EA\u9A7E",12,24,Ci,.62,!0,0,3,1,"\u770B\u6E05\u671D\u5411\uFF1A\u5806\u66F4\u4E71\u4E86\uFF0C\u88AB\u538B\u4F4F\u7684\u5148\u62D6\u5F00\u538B\u4EF6"),Gt("\u6C5F\u5357\u6C34\u4E61",12,16,Ci,.6,!0,0,4,1,"\u6311\u597D\u7FFB\u7684\u7FFB\uFF1A\u57CB\u5F97\u6D45\u7684\u5148\u6316\u51FA\u6765\uFF0C\u7701\u69FD\u4F4D",["fog"],{giant:"toy",bossHint:"\u76EF\u7D27\u5927\u4EF6\uFF1A\u96FE\u91CC\u90A3\u4EF6\u592A\u6C89\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83"}),Gt("\u6E2F\u6FB3\u8D2D\u7269",12,4,Ci,.6,!0,1,4,1,"\u7FFB\u5806\u5148\u6E05\u4E24\u7FFC\uFF1A\u4E2D\u95F4\u90A3\u51E0\u5217\u57CB\u5F97\u6700\u6DF1\uFF0C\u5148\u70B9\u8D70\u80FD\u70B9\u7684"),Gt("\u6D77\u5C9B\u6D6E\u6F5C",12,11,Ci,.58,!0,1,5,1,"\u7559\u795E\u69FD\u4F4D\uFF1A\u7FFB\u627E\u66F4\u8D39\u6B65\uFF0C\u5F00\u65B0\u6B3E\u524D\u5148\u60F3\u597D\u9000\u8DEF"),Gt("\u96EA\u56FD\u6E29\u6CC9",12,17,Ci,.56,!0,1,5,1,"\u6E05\u51FA\u7A7A\u4F4D\u518D\u7FFB\uFF1A\u56FA\u5B9A\u4EF6\u6321\u8DEF\u65F6\uFF0C\u5148\u6E05\u5B83\u4E0A\u9762"),Gt("\u80CC\u5305\u7A77\u6E38",12,21,Ci,.58,!0,2,5,1,"\u70B9\u8D70\u675F\u5E26\u4EF6\uFF1A\u538B\u7740\u522B\u4EBA\u7684\u5B83\u62D6\u4E0D\u52A8\uFF0C\u53EA\u80FD\u70B9\u8D70"),Gt("\u6FB3\u6D32\u81EA\u9A7E",12,8,Ci,.62,!0,2,6,1,"\u8BB0\u4F4F\u6BCF\u4EF6\u675F\u5E26\u7684\u4F4D\u7F6E\uFF0C\u7FFB\u627E\u65F6\u7ED5\u7740\u8D70"),Gt("\u6B27\u6D32\u591A\u56FD",12,4,Vl,.6,!0,0,6,1,"\u9002\u5E94\u4E71\u5806\uFF1A\u59FF\u6001\u62C9\u6EE1\uFF0C\u659C\u9760\u7684\u5148\u62D6\u5F00\u518D\u70B9"),Gt("\u7F8E\u897F\u81EA\u9A7E",12,2,Vl,.6,!0,1,6,1,"\u7FFB\u5F97\u52E4\u4E00\u70B9\uFF1A\u6B6A\u659C\u7684\u5806\u66F4\u96BE\u770B\u6E05\uFF0C\u591A\u7FFB\u5C11\u731C"),Gt("\u975E\u6D32\u8349\u539F",12,4,Vl,.58,!0,0,6,1,"\u7A33\u4F4F\u69FD\u4F4D\uFF1A\u6700\u540E\u4E00\u7A0B\u4E71\u5230\u9876\uFF0C\u522B\u540C\u65F6\u5F00\u4E09\u6B3E"),Gt("\u5357\u7F8E\u9057\u8FF9",12,12,Vl,.56,!0,1,6,1,"\u6570\u6E05\u5C42\u6B21\uFF1A\u5E73\u9876\u5806\u53EA\u6709\u4E09\u5C42\uFF0C\u7FFB\u5230\u5E95\u518D\u5F00\u65B0\u6B3E"),Gt("\u73AF\u7403\u65C5\u884C",12,24,X1,.6,!0,0,6,1,"\u653E\u5F00\u624B\u7FFB\uFF1A\u73AF\u7403\u65C5\u884C\u7684\u6700\u540E\u4E00\u7BB1\uFF0C\u7FFB\u5B8C\u5C31\u901A\u5173",["shakeup"],{giant:"camera",bossHint:"\u7A33\u4F4F\u5927\u4EF6\uFF1A\u98A0\u7BB1\u65F6\u5B83\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83"})];var Y1=i=>new Promise(e=>setTimeout(e,i));async function gd(i,e={}){let t=e.mode==="tap"?"tap":e.mode==="random"||e.mode==="novice"?"random":"dig",n=e.stepMs??160,s=Math.max(360,e.digMs??500),r=e.maxMs??9e4,o=e.maxDigsPerTarget??6,a=e.dragDist??.85,l=i.cfg.PHYS.step,c=Z=>Math.max(1,Math.round(Z/1e3/l)),h=c(n),u=c(80),f=c(180),p=c(s-260),d=c(r),v=0,g=0,m=0,y=0,_=0,x=0,S=!1,M=new Set,T=[],P=(e.seed??1)>>>0||1,L=()=>{P=P+1831565813|0;let Z=P;return Z=Math.imul(Z^Z>>>15,Z|1),Z^=Z+Math.imul(Z^Z>>>7,Z|61),((Z^Z>>>14)>>>0)/4294967296},A=async Z=>{await i.advance(Z,{fast:e.fast}),v+=Z},q=()=>{e.onTurn&&e.onTurn(i)},B=()=>i.rackCap()||0,D=(Z,pe,H)=>{if(!Z.length||!H.length)return Z[0]||null;let ue=i.slotCount(),fe=pe.slots.length<=ue-2,ae={},me={};for(let ye of H)ye.buried||(ae[ye.type]=(ae[ye.type]||0)+1);for(let ye of Z)me[ye.type]=(me[ye.type]||0)+1;let ce=null,xe=-1;for(let ye of Z){let ne=ye.type,$=pe.slotCounts[ne]||0;if($>0||me[ne]>=2&&fe||Z.length>=B()&&fe&&ae[ne])return ye;let se=$+(me[ne]||0)+(ae[ne]||0);se>xe&&(xe=se,ce=ye)}return Z.length>=B()&&fe?ce:null},z=async()=>{let Z=i.rack();if(!Z.length)return!1;let pe=i.state(),H=i.items().filter(ne=>ne.state==="inCase"),ue={},fe={};for(let ne of H)ne.buried||(ue[ne.type]=(ue[ne.type]||0)+1);for(let ne of Z)fe[ne.type]=(fe[ne.type]||0)+1;let ae=null,me=1/0;for(let ne of Z){let $=(pe.slotCounts[ne.type]||0)+(fe[ne.type]||0)+(ue[ne.type]||0);$<me&&(me=$,ae=ne)}let ce=i.cfg.CASE,xe=null,ye=1/0;for(let ne=-1.5;ne<=1.5;ne++)for(let $=-1.5;$<=1.5;$++){let se=ne*(ce.w/2-ae.half[0]-.04)/1.5,I=$*(ce.d/2-ae.half[2]-.04)/1.5,te=0;for(let E of H)Math.abs(E.pos[0]-se)<E.half[0]+ae.half[0]&&Math.abs(E.pos[2]-I)<E.half[2]+ae.half[2]&&(te=Math.max(te,E.pos[1]+E.half[1]));te<ye&&(ye=te,xe={x:se,z:I})}return i.returnToCase(ae.id,xe.x,xe.z)?(x++,await A(p),q(),!0):!1},k=async(Z,pe=0)=>{for(let ue=0;ue<o;ue++){let fe=i.state();if(fe.phase!=="play"||fe.pendingEnd)return!1;let ae=i.item(Z);if(!ae||ae.state!=="inCase")return!1;if(!ae.buried)return!0;let me=i.blockersOf(Z);if(!me.length)return!0;let ce=null;for(let $ of me){let se=i.item($);if(se&&se.state==="inCase"&&!se.fixed&&!se.giant){ce=se;break}}if(!ce){if(pe>=1)return!1;let $=i.item(me[0]);if(!$||$.state!=="inCase"||$.buried&&!await k($.id,pe+1))return!1;let se=i.state();if(se.slots.length>=i.slotCount()-1&&!(se.slotCounts[$.type]>0))return!1;if(m++,!i.trySelectById($.id))return y++,!1;await A(h),q();continue}let xe=ce.pos[0]-ae.pos[0],ye=ce.pos[2]-ae.pos[2],ne=Math.hypot(xe,ye);if(ne<.12){let $=i.cfg.CASE.w/2-Math.abs(ae.pos[0]),se=i.cfg.CASE.d/2-Math.abs(ae.pos[2]);$<se?xe=Math.sign(ae.pos[0])||1:ye=Math.sign(ae.pos[2])||1}else xe/=ne,ye/=ne;if(i.rack().length>=B()||!i.dragItem(ce.id))return!1;g++,await A(u),i.dragTarget(ce.pos[0]+xe*a,ce.pos[2]+ye*a),await A(f),i.drop(),await A(p),q()}let H=i.item(Z);return!!(H&&H.state==="inCase"&&!H.buried)},F=i.lockstep(!0),U=0;try{for(;v<d;){let Z=i.state();if(Z.phase!=="play"||Z.pendingEnd)break;Z.stats.triples!==U&&(U=Z.stats.triples,M.clear());let pe=i.items().filter(ne=>ne.state==="inCase"),H=t==="dig"?i.rack():[];if(!pe.length&&!H.length)break;if(H.length){let ne=D(H,Z,pe);if(ne){m++,_++,i.trySelectById(ne.id)||y++,await A(h),q();continue}}if(!pe.length){S=!0;break}if(t==="random"){let ne=i.accessibleItems();if(!ne.length){S=!0;break}m++,i.trySelectById(ne[Math.floor(L()*ne.length)])||y++,await A(h),q();continue}let ue=[...new Set(pe.map(ne=>ne.type))].sort((ne,$)=>ne-$).map(ne=>{let $=pe.filter(I=>I.type===ne),se=$.filter(I=>!I.buried);return{t:ne,inSlot:Z.slotCounts[ne]||0,acc:se,buried:$.filter(I=>I.buried)}}).filter(ne=>ne.acc.length||ne.buried.some($=>!M.has($.id)));if(!ue.length){S=!0;break}let fe=ue.some(ne=>ne.inSlot>0),ae=Z.slots.length>=i.slotCount()-1&&fe?ue.filter(ne=>ne.inSlot>0):ue,me=ne=>ne.inSlot*1e3+Math.min(ne.acc.length,3-ne.inSlot)*100+(ne.acc.length+ne.buried.length),ce=null;for(let ne of ae)(!ce||me(ne)>me(ce))&&(ce=ne);if(ce.acc.length){e.trace&&T.push({slot:Z.slots.length,type:ce.t,inSlot:ce.inSlot,acc:ce.acc.length,buried:ce.buried.length}),m++,i.trySelectById(ce.acc.map(ne=>ne.id).sort((ne,$)=>ne-$)[0])||y++,await A(h),q();continue}if(t==="tap"){let ne=ae.filter(se=>se.acc.length);if(!ne.length){S=!0;break}let $=null;for(let se of ne)(!$||me(se)>me($))&&($=se);m++,i.trySelectById($.acc.map(se=>se.id).sort((se,I)=>se-I)[0])||y++,await A(h),q();continue}if(H.length>=B()){if(!await z()){S=!0;break}continue}let xe=ce.buried.filter(ne=>!M.has(ne.id));if(!xe.length){S=!0;break}let ye=xe.reduce((ne,$)=>$.pos[1]>ne.pos[1]?$:ne);m++,i.trySelectById(ye.id)||y++,await A(h),q(),await k(ye.id)?M.clear():M.add(ye.id)}}finally{i.drop(),i.lockstep(F)}for(let Z=0;Z<50;Z++){let pe=i.state();if(pe.phase==="win"||pe.phase==="lose")break;await Y1(100)}let V=i.state(),J=Z=>Z.phase==="win"||Z.phase==="lose"?Z.phase:Z.endResult||"stuck";return{level:V.level,seed:V.seed,mode:t,result:J(V),timeSec:+(v*l).toFixed(1),simSteps:v,picks:m,digs:g,rejected:y,rackPicks:_,returns:x,triples:V.stats.triples,buriedRejects:V.stats.buried,slotsLeft:V.slots.length,remaining:V.remaining,stuck:S,...e.trace?{trace:T}:{}}}function Br(i){let e=i>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function mi(i,e){for(let t=i.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}return i}var Zn=i=>Array.from({length:i},(e,t)=>t),on=(i,e,t)=>Math.max(e,Math.min(t,i));var Rs=class i{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new w);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new w);let n=this.elements,s=e.x,r=e.y,o=e.z;return t.x=n[0]*s+n[1]*r+n[2]*o,t.y=n[3]*s+n[4]*r+n[5]*o,t.z=n[6]*s+n[7]*r+n[8]*o,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new i);let n=this.elements,s=e.elements,r=t.elements,o=n[0],a=n[1],l=n[2],c=n[3],h=n[4],u=n[5],f=n[6],p=n[7],d=n[8],v=s[0],g=s[1],m=s[2],y=s[3],_=s[4],x=s[5],S=s[6],M=s[7],T=s[8];return r[0]=o*v+a*y+l*S,r[1]=o*g+a*_+l*M,r[2]=o*m+a*x+l*T,r[3]=c*v+h*y+u*S,r[4]=c*g+h*_+u*M,r[5]=c*m+h*x+u*T,r[6]=f*v+p*y+d*S,r[7]=f*g+p*_+d*M,r[8]=f*m+p*x+d*T,t}scale(e,t){t===void 0&&(t=new i);let n=this.elements,s=t.elements;for(let r=0;r!==3;r++)s[3*r+0]=e.x*n[3*r+0],s[3*r+1]=e.y*n[3*r+1],s[3*r+2]=e.z*n[3*r+2];return t}solve(e,t){t===void 0&&(t=new w);let n=3,s=4,r=[],o,a;for(o=0;o<n*s;o++)r.push(0);for(o=0;o<3;o++)for(a=0;a<3;a++)r[o+s*a]=this.elements[o+3*a];r[3]=e.x,r[7]=e.y,r[11]=e.z;let l=3,c=l,h,u=4,f;do{if(o=c-l,r[o+s*o]===0){for(a=o+1;a<c;a++)if(r[o+s*a]!==0){h=u;do f=u-h,r[f+s*o]+=r[f+s*a];while(--h);break}}if(r[o+s*o]!==0)for(a=o+1;a<c;a++){let p=r[o+s*a]/r[o+s*o];h=u;do f=u-h,r[f+s*a]=f<=o?0:r[f+s*a]-r[f+s*o]*p;while(--h)}}while(--l);if(t.z=r[2*s+3]/r[2*s+2],t.y=(r[1*s+3]-r[1*s+2]*t.z)/r[1*s+1],t.x=(r[0*s+3]-r[0*s+2]*t.z-r[0*s+1]*t.y)/r[0*s+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new i);let t=3,n=6,s=$1,r,o;for(r=0;r<3;r++)for(o=0;o<3;o++)s[r+n*o]=this.elements[r+3*o];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let a=3,l=a,c,h=n,u;do{if(r=l-a,s[r+n*r]===0){for(o=r+1;o<l;o++)if(s[r+n*o]!==0){c=h;do u=h-c,s[u+n*r]+=s[u+n*o];while(--c);break}}if(s[r+n*r]!==0)for(o=r+1;o<l;o++){let f=s[r+n*o]/s[r+n*r];c=h;do u=h-c,s[u+n*o]=u<=r?0:s[u+n*o]-s[u+n*r]*f;while(--c)}}while(--a);r=2;do{o=r-1;do{let f=s[r+n*o]/s[r+n*r];c=n;do u=n-c,s[u+n*o]=s[u+n*o]-s[u+n*r]*f;while(--c)}while(o--)}while(--r);r=2;do{let f=1/s[r+n*r];c=n;do u=n-c,s[u+n*r]=s[u+n*r]*f;while(--c)}while(r--);r=2;do{o=2;do{if(u=s[t+o+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(r,o,u)}while(o--)}while(r--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,s=e.z,r=e.w,o=t+t,a=n+n,l=s+s,c=t*o,h=t*a,u=t*l,f=n*a,p=n*l,d=s*l,v=r*o,g=r*a,m=r*l,y=this.elements;return y[0]=1-(f+d),y[1]=h-m,y[2]=u+g,y[3]=h+m,y[4]=1-(c+d),y[5]=p-v,y[6]=u-g,y[7]=p+v,y[8]=1-(c+f),this}transpose(e){e===void 0&&(e=new i);let t=this.elements,n=e.elements,s;return n[0]=t[0],n[4]=t[4],n[8]=t[8],s=t[1],n[1]=t[3],n[3]=s,s=t[2],n[2]=t[6],n[6]=s,s=t[5],n[5]=t[7],n[7]=s,e}},$1=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w=class i{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new i);let n=e.x,s=e.y,r=e.z,o=this.x,a=this.y,l=this.z;return t.x=a*r-l*s,t.y=l*n-o*r,t.z=o*s-a*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new i(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new i(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new Rs([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,s=Math.sqrt(e*e+t*t+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=Math.sqrt(t*t+n*n+s*s);return r>0?(r=1/r,e.x=t*r,e.y=n*r,e.z=s*r):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z;return Math.sqrt((r-t)*(r-t)+(o-n)*(o-n)+(a-s)*(a-s))}distanceSquared(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z;return(r-t)*(r-t)+(o-n)*(o-n)+(a-s)*(a-s)}scale(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z;return t.x=e*n,t.y=e*s,t.z=e*r,t}vmul(e,t){return t===void 0&&(t=new i),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new i),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let s=Z1,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let o=K1;Math.abs(s.x)<.9?(o.set(1,0,0),s.cross(o,e)):(o.set(0,1,0),s.cross(o,e)),s.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let s=this.x,r=this.y,o=this.z;n.x=s+(e.x-s)*t,n.y=r+(e.y-r)*t,n.z=o+(e.z-o)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(J0),J0.almostEquals(e,t)}clone(){return new i(this.x,this.y,this.z)}};w.ZERO=new w(0,0,0);w.UNIT_X=new w(1,0,0);w.UNIT_Y=new w(0,1,0);w.UNIT_Z=new w(0,0,1);var Z1=new w,K1=new w,J0=new w,En=class i{constructor(e){e===void 0&&(e={}),this.lowerBound=new w,this.upperBound=new w,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,s){let r=this.lowerBound,o=this.upperBound,a=n;r.copy(e[0]),a&&a.vmult(r,r),o.copy(r);for(let l=1;l<e.length;l++){let c=e[l];a&&(a.vmult(c,Q0),c=Q0),c.x>o.x&&(o.x=c.x),c.x<r.x&&(r.x=c.x),c.y>o.y&&(o.y=c.y),c.y<r.y&&(r.y=c.y),c.z>o.z&&(o.z=c.z),c.z<r.z&&(r.z=c.z)}return t&&(t.vadd(r,r),t.vadd(o,o)),s&&(r.x-=s,r.y-=s,r.z-=s,o.x+=s,o.y+=s,o.z+=s),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new i().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound,o=s.x<=n.x&&n.x<=r.x||t.x<=r.x&&r.x<=n.x,a=s.y<=n.y&&n.y<=r.y||t.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||t.z<=r.z&&r.z<=n.z;return o&&a&&l}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound;return t.x<=s.x&&n.x>=r.x&&t.y<=s.y&&n.y>=r.y&&t.z<=s.z&&n.z>=r.z}getCorners(e,t,n,s,r,o,a,l){let c=this.lowerBound,h=this.upperBound;e.copy(c),t.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),s.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),o.set(c.x,h.y,c.z),a.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(e,t){let n=eg,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToLocal(p,p)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=eg,s=n[0],r=n[1],o=n[2],a=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,o,a,l,c,h,u);for(let f=0;f!==8;f++){let p=n[f];e.pointToWorld(p,p)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,s=1/t.x,r=1/t.y,o=1/t.z,a=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*o,f=(this.upperBound.z-n.z)*o,p=Math.max(Math.max(Math.min(a,l),Math.min(c,h)),Math.min(u,f)),d=Math.min(Math.min(Math.max(a,l),Math.max(c,h)),Math.max(u,f));return!(d<0||p>d)}},Q0=new w,eg=[new w,new w,new w,new w,new w,new w,new w,new w],Xl=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:s}=t;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(e,t,n){let{index:s}=e,{index:r}=t;if(r>s){let o=r;r=s,s=o}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},Yl=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let s=n[e].indexOf(t);return s!==-1&&n[e].splice(s,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,e)}return this}},wn=class i{constructor(e,t,n,s){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=e,this.y=t,this.z=n,this.w=s}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new w),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=J1,s=Q1;e.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z,o=this.w,a=e.x,l=e.y,c=e.z,h=e.w;return t.x=n*h+o*a+s*c-r*l,t.y=s*h+o*l+r*a-n*c,t.z=r*h+o*c+n*l-s*a,t.w=o*h-n*a-s*l-r*c,t}inverse(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(e);let o=1/(t*t+n*n+s*s+r*r);return e.x*=o,e.y*=o,e.z*=o,e.w*=o,e}conjugate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new w);let n=e.x,s=e.y,r=e.z,o=this.x,a=this.y,l=this.z,c=this.w,h=c*n+a*r-l*s,u=c*s+l*n-o*r,f=c*r+o*s-a*n,p=-o*n-a*s-l*r;return t.x=h*c+p*-o+u*-l-f*-a,t.y=u*c+p*-a+f*-o-h*-l,t.z=f*c+p*-l+h*-a-u*-o,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,s,r,o=this.x,a=this.y,l=this.z,c=this.w;switch(t){case"YZX":let h=o*a+l*c;if(h>.499&&(n=2*Math.atan2(o,c),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(o,c),s=-Math.PI/2,r=0),n===void 0){let u=o*o,f=a*a,p=l*l;n=Math.atan2(2*a*c-2*o*l,1-2*f-2*p),s=Math.asin(2*h),r=Math.atan2(2*o*c-2*a*l,1-2*u-2*p)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=s,e.x=r}setFromEuler(e,t,n,s){s===void 0&&(s="XYZ");let r=Math.cos(e/2),o=Math.cos(t/2),a=Math.cos(n/2),l=Math.sin(e/2),c=Math.sin(t/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="YXZ"?(this.x=l*o*a+r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="ZXY"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a-l*c*h):s==="ZYX"?(this.x=l*o*a-r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a+l*c*h):s==="YZX"?(this.x=l*o*a+r*c*h,this.y=r*c*a+l*o*h,this.z=r*o*h-l*c*a,this.w=r*o*a-l*c*h):s==="XZY"&&(this.x=l*o*a-r*c*h,this.y=r*c*a-l*o*h,this.z=r*o*h+l*c*a,this.w=r*o*a+l*c*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new i);let s=this.x,r=this.y,o=this.z,a=this.w,l=e.x,c=e.y,h=e.z,u=e.w,f,p,d,v,g;return p=s*l+r*c+o*h+a*u,p<0&&(p=-p,l=-l,c=-c,h=-h,u=-u),1-p>1e-6?(f=Math.acos(p),d=Math.sin(f),v=Math.sin((1-t)*f)/d,g=Math.sin(t*f)/d):(v=1-t,g=t),n.x=v*s+g*l,n.y=v*r+g*c,n.z=v*o+g*h,n.w=v*a+g*u,n}integrate(e,t,n,s){s===void 0&&(s=new i);let r=e.x*n.x,o=e.y*n.y,a=e.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,f=t*.5;return s.x+=f*(r*u+o*h-a*c),s.y+=f*(o*u+a*l-r*h),s.z+=f*(a*u+r*c-o*l),s.w+=f*(-r*l-o*c-a*h),s}},J1=new w,Q1=new w,eS={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Ae=class i{constructor(e){e===void 0&&(e={}),this.id=i.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Ae.idCounter=0;Ae.types=eS;var ft=class i{constructor(e){e===void 0&&(e={}),this.position=new w,this.quaternion=new wn,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return i.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return i.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),n.vsub(e,s),t.conjugate(tg),tg.vmult(s,s),s}static pointToWorldFrame(e,t,n,s){return s===void 0&&(s=new w),t.vmult(n,s),s.vadd(e,s),s}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new w),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),t.w*=-1,t.vmult(n,s),t.w*=-1,s}},tg=new wn,$l=class i extends Ae{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:o}=e;super({type:Ae.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),o?this.boundingSphereRadius=o:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let s=new w;for(let r=0;r!==e.length;r++){let o=e[r],a=o.length;for(let l=0;l!==a;l++){let c=(l+1)%a;t[o[l]].vsub(t[o[c]],s),s.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(s)||n[u].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let s=0;s<this.faces[e].length;s++)if(!this.vertices[this.faces[e][s]])throw new Error(`Vertex ${this.faces[e][s]} not found!`);let t=this.faceNormals[e]||new w;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[e].length;s++)console.warn(`.vertices[${this.faces[e][s]}] = Vec3(${this.vertices[this.faces[e][s]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],s=this.vertices[n[0]],r=this.vertices[n[1]],o=this.vertices[n[2]];i.computeNormal(s,r,o,t)}static computeNormal(e,t,n,s){let r=new w,o=new w;t.vsub(e,o),n.vsub(t,r),r.cross(o,s),s.isZero()||s.normalize()}clipAgainstHull(e,t,n,s,r,o,a,l,c){let h=new w,u=-1,f=-Number.MAX_VALUE;for(let d=0;d<n.faces.length;d++){h.copy(n.faceNormals[d]),r.vmult(h,h);let v=h.dot(o);v>f&&(f=v,u=d)}let p=[];for(let d=0;d<n.faces[u].length;d++){let v=n.vertices[n.faces[u][d]],g=new w;g.copy(v),r.vmult(g,g),s.vadd(g,g),p.push(g)}u>=0&&this.clipFaceAgainstHull(o,e,t,p,a,l,c)}findSeparatingAxis(e,t,n,s,r,o,a,l){let c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=Number.MAX_VALUE,g=this;if(g.uniqueAxes)for(let m=0;m!==g.uniqueAxes.length;m++){n.vmult(g.uniqueAxes[m],c);let y=g.testSepAxis(c,e,t,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(c))}else{let m=a?a.length:g.faces.length;for(let y=0;y<m;y++){let _=a?a[y]:y;c.copy(g.faceNormals[_]),n.vmult(c,c);let x=g.testSepAxis(c,e,t,n,s,r);if(x===!1)return!1;x<v&&(v=x,o.copy(c))}}if(e.uniqueAxes)for(let m=0;m!==e.uniqueAxes.length;m++){r.vmult(e.uniqueAxes[m],h);let y=g.testSepAxis(h,e,t,n,s,r);if(y===!1)return!1;y<v&&(v=y,o.copy(h))}else{let m=l?l.length:e.faces.length;for(let y=0;y<m;y++){let _=l?l[y]:y;h.copy(e.faceNormals[_]),r.vmult(h,h);let x=g.testSepAxis(h,e,t,n,s,r);if(x===!1)return!1;x<v&&(v=x,o.copy(h))}}for(let m=0;m!==g.uniqueEdges.length;m++){n.vmult(g.uniqueEdges[m],f);for(let y=0;y!==e.uniqueEdges.length;y++)if(r.vmult(e.uniqueEdges[y],p),f.cross(p,d),!d.almostZero()){d.normalize();let _=g.testSepAxis(d,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,o.copy(d))}}return s.vsub(t,u),u.dot(o)>0&&o.negate(o),!0}testSepAxis(e,t,n,s,r,o){let a=this;i.project(a,e,n,s,vd),i.project(t,e,r,o,yd);let l=vd[0],c=vd[1],h=yd[0],u=yd[1];if(l<u||h<c)return!1;let f=l-u,p=h-c;return f<p?f:p}calculateLocalInertia(e,t){let n=new w,s=new w;this.computeLocalAABB(s,n);let r=n.x-s.x,o=n.y-s.y,a=n.z-s.z;t.x=1/12*e*(2*o*2*o+2*a*2*a),t.y=1/12*e*(2*r*2*r+2*a*2*a),t.z=1/12*e*(2*o*2*o+2*r*2*r)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],s=this.vertices[t[0]];return-n.dot(s)}clipFaceAgainstHull(e,t,n,s,r,o,a){let l=new w,c=new w,h=new w,u=new w,f=new w,p=new w,d=new w,v=new w,g=this,m=[],y=s,_=m,x=-1,S=Number.MAX_VALUE;for(let A=0;A<g.faces.length;A++){l.copy(g.faceNormals[A]),n.vmult(l,l);let q=l.dot(e);q<S&&(S=q,x=A)}if(x<0)return;let M=g.faces[x];M.connectedFaces=[];for(let A=0;A<g.faces.length;A++)for(let q=0;q<g.faces[A].length;q++)M.indexOf(g.faces[A][q])!==-1&&A!==x&&M.connectedFaces.indexOf(A)===-1&&M.connectedFaces.push(A);let T=M.length;for(let A=0;A<T;A++){let q=g.vertices[M[A]],B=g.vertices[M[(A+1)%T]];q.vsub(B,c),h.copy(c),n.vmult(h,h),t.vadd(h,h),u.copy(this.faceNormals[x]),n.vmult(u,u),t.vadd(u,u),h.cross(u,f),f.negate(f),p.copy(q),n.vmult(p,p),t.vadd(p,p);let D=M.connectedFaces[A];d.copy(this.faceNormals[D]);let z=this.getPlaneConstantOfFace(D);v.copy(d),n.vmult(v,v);let k=z-v.dot(t);for(this.clipFaceAgainstPlane(y,_,v,k);y.length;)y.shift();for(;_.length;)y.push(_.shift())}d.copy(this.faceNormals[x]);let P=this.getPlaneConstantOfFace(x);v.copy(d),n.vmult(v,v);let L=P-v.dot(t);for(let A=0;A<y.length;A++){let q=v.dot(y[A])+L;if(q<=r&&(console.log(`clamped: depth=${q} to minDist=${r}`),q=r),q<=o){let B=y[A];if(q<=1e-6){let D={point:B,normal:v,depth:q};a.push(D)}}}}clipFaceAgainstPlane(e,t,n,s){let r,o,a=e.length;if(a<2)return t;let l=e[e.length-1],c=e[0];r=n.dot(l)+s;for(let h=0;h<a;h++){if(c=e[h],o=n.dot(c)+s,r<0)if(o<0){let u=new w;u.copy(c),t.push(u)}else{let u=new w;l.lerp(c,r/(r-o),u),t.push(u)}else if(o<0){let u=new w;l.lerp(c,r/(r-o),u),t.push(u),t.push(c)}l=c,r=o}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new w);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)t.vmult(n[r],s[r]),e.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<e.x?e.x=r.x:r.x>t.x&&(t.x=r.x),r.y<e.y?e.y=r.y:r.y>t.y&&(t.y=r.y),r.z<e.z?e.z=r.z:r.z>t.z&&(t.z=r.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new w);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==t;r++)e.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let s=t[n].lengthSquared();s>e&&(e=s)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,s){let r=this.vertices,o,a,l,c,h,u,f=new w;for(let p=0;p<r.length;p++){f.copy(r[p]),t.vmult(f,f),e.vadd(f,f);let d=f;(o===void 0||d.x<o)&&(o=d.x),(c===void 0||d.x>c)&&(c=d.x),(a===void 0||d.y<a)&&(a=d.y),(h===void 0||d.y>h)&&(h=d.y),(l===void 0||d.z<l)&&(l=d.z),(u===void 0||d.z>u)&&(u=d.z)}n.set(o,a,l),s.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new w);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,s=this.vertices;if(t){for(let r=0;r<n;r++){let o=s[r];t.vmult(o,o)}for(let r=0;r<this.faceNormals.length;r++){let o=this.faceNormals[r];t.vmult(o,o)}}if(e)for(let r=0;r<n;r++){let o=s[r];o.vadd(e,o)}}pointIsInside(e){let t=this.vertices,n=this.faces,s=this.faceNormals,r=null,o=new w;this.getAveragePointLocal(o);for(let a=0;a<this.faces.length;a++){let l=s[a],c=t[n[a][0]],h=new w;e.vsub(c,h);let u=l.dot(h),f=new w;o.vsub(c,f);let p=l.dot(f);if(u<0&&p>0||u>0&&p<0)return!1}return r?1:-1}static project(e,t,n,s,r){let o=e.vertices.length,a=nS,l=0,c=0,h=iS,u=e.vertices;h.setZero(),ft.vectorToLocalFrame(n,s,t,a),ft.pointToLocalFrame(n,s,h,h);let f=h.dot(a);c=l=u[0].dot(a);for(let p=1;p<o;p++){let d=u[p].dot(a);d>l&&(l=d),d<c&&(c=d)}if(c-=f,l-=f,c>l){let p=c;c=l,l=p}r[0]=l,r[1]=c}},vd=[],yd=[],tS=new w,nS=new w,iS=new w,kr=class i extends Ae{constructor(e){super({type:Ae.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,s=w,r=[new s(-e,-t,-n),new s(e,-t,-n),new s(e,t,-n),new s(-e,t,-n),new s(-e,-t,n),new s(e,-t,n),new s(e,t,n),new s(-e,t,n)],o=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],a=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new $l({vertices:r,faces:o,axes:a});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new w),i.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let s=e;n.x=1/12*t*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*t*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*t*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(e,t){let n=e,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),t!==void 0)for(let r=0;r!==n.length;r++)t.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let o=0;o<r.length;o++)Cs.set(r[o][0],r[o][1],r[o][2]),t.vmult(Cs,Cs),e.vadd(Cs,Cs),n(Cs.x,Cs.y,Cs.z)}calculateWorldAABB(e,t,n,s){let r=this.halfExtents;Ri[0].set(r.x,r.y,r.z),Ri[1].set(-r.x,r.y,r.z),Ri[2].set(-r.x,-r.y,r.z),Ri[3].set(-r.x,-r.y,-r.z),Ri[4].set(r.x,-r.y,-r.z),Ri[5].set(r.x,r.y,-r.z),Ri[6].set(-r.x,r.y,-r.z),Ri[7].set(r.x,-r.y,r.z);let o=Ri[0];t.vmult(o,o),e.vadd(o,o),s.copy(o),n.copy(o);for(let a=1;a<8;a++){let l=Ri[a];t.vmult(l,l),e.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>s.x&&(s.x=c),h>s.y&&(s.y=h),u>s.z&&(s.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},Cs=new w,Ri=[new w,new w,new w,new w,new w,new w,new w,new w],Pd={DYNAMIC:1,STATIC:2,KINEMATIC:4},Id={AWAKE:0,SLEEPY:1,SLEEPING:2},je=class i extends Yl{constructor(e){e===void 0&&(e={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new w,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new w,this.previousPosition=new w,this.interpolatedPosition=new w,this.initPosition=new w,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new w,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new w,this.force=new w;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?i.STATIC:i.DYNAMIC,typeof e.type==typeof i.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new w,this.quaternion=new wn,this.initQuaternion=new wn,this.previousQuaternion=new wn,this.interpolatedQuaternion=new wn,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new w,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new w,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new w,this.invInertia=new w,this.invInertiaWorld=new Rs,this.invMassSolve=0,this.invInertiaSolve=new w,this.invInertiaWorldSolve=new Rs,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new w(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new w(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new En,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new w,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,e===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;t===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(i.sleepyEvent)):t===i.SLEEPY&&n>s?this.wakeUp():t===i.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new w),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new w),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}addShape(e,t,n){let s=new w,r=new wn;return t&&s.copy(t),n&&r.copy(n),this.shapes.push(e),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,s=0;for(let r=0;r!==n;r++){let o=e[r];o.updateBoundingSphereRadius();let a=t[r].length(),l=o.boundingSphereRadius;a+l>s&&(s=a+l)}this.boundingRadius=s}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,s=e.length,r=sS,o=rS,a=this.quaternion,l=this.aabb,c=oS;for(let h=0;h!==s;h++){let u=e[h];a.vmult(t[h],r),r.vadd(this.position,r),a.mult(n[h],o),u.calculateWorldAABB(r,o,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=aS,s=lS;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(t,n),n.mmult(s,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=hS;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=uS,s=dS;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyForce(n,s)}applyTorque(e){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=t,s=pS;s.copy(e),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=fS;n.cross(e,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=mS,s=gS;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyImpulse(n,s)}updateMassProperties(){let e=vS;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),kr.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new w;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,o=this.position,a=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,f=this.linearFactor,p=h*e;s.x+=a.x*p*f.x,s.y+=a.y*p*f.y,s.z+=a.z*p*f.z;let d=u.elements,v=this.angularFactor,g=l.x*v.x,m=l.y*v.y,y=l.z*v.z;r.x+=e*(d[0]*g+d[1]*m+d[2]*y),r.y+=e*(d[3]*g+d[4]*m+d[5]*y),r.z+=e*(d[6]*g+d[7]*m+d[8]*y),o.x+=s.x*e,o.y+=s.y*e,o.z+=s.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};je.idCounter=0;je.COLLIDE_EVENT_NAME="collide";je.DYNAMIC=Pd.DYNAMIC;je.STATIC=Pd.STATIC;je.KINEMATIC=Pd.KINEMATIC;je.AWAKE=Id.AWAKE;je.SLEEPY=Id.SLEEPY;je.SLEEPING=Id.SLEEPING;je.wakeupEvent={type:"wakeup"};je.sleepyEvent={type:"sleepy"};je.sleepEvent={type:"sleep"};var sS=new w,rS=new wn,oS=new En,aS=new Rs,lS=new Rs,cS=new Rs,hS=new w,uS=new w,dS=new w,pS=new w,fS=new w,mS=new w,gS=new w,vS=new w,Zl=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&je.STATIC)!==0||e.sleepState===je.SLEEPING)&&((t.type&je.STATIC)!==0||t.sleepState===je.SLEEPING))}intersectionTest(e,t,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,s):this.doBoundingSphereBroadphase(e,t,n,s)}doBoundingSphereBroadphase(e,t,n,s){let r=yS;t.position.vsub(e.position,r);let o=(e.boundingRadius+t.boundingRadius)**2;r.lengthSquared()<o&&(n.push(e),s.push(t))}doBoundingBoxBroadphase(e,t,n,s){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),s.push(t))}makePairsUnique(e,t){let n=_S,s=xS,r=SS,o=e.length;for(let a=0;a!==o;a++)s[a]=e[a],r[a]=t[a];e.length=0,t.length=0;for(let a=0;a!==o;a++){let l=s[a].id,c=r[a].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=a,n.keys.push(h)}for(let a=0;a!==n.keys.length;a++){let l=n.keys.pop(),c=n[l];e.push(s[c]),t.push(r[c]),delete n[l]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new w;e.position.vsub(t.position,n);let s=e.shapes[0],r=t.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},yS=new w;new w;new wn;new w;var _S={keys:[]},xS=[],SS=[];new w;var RP=new w;new w;var bd=class extends Zl{constructor(){super()}collisionPairs(e,t,n){let s=e.bodies,r=s.length,o,a;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)o=s[l],a=s[c],this.needBroadphaseCollision(o,a)&&this.intersectionTest(o,a,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let s=0;s<e.bodies.length;s++){let r=e.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}},is=class{constructor(){this.rayFromWorld=new w,this.rayToWorld=new w,this.hitNormalWorld=new w,this.hitPointWorld=new w,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,s,r,o,a){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=o,this.distance=a}},pg,fg,mg,gg,vg,yg,_g,Ld={CLOSEST:1,ANY:2,ALL:4};pg=Ae.types.SPHERE;fg=Ae.types.PLANE;mg=Ae.types.BOX;gg=Ae.types.CYLINDER;vg=Ae.types.CONVEXPOLYHEDRON;yg=Ae.types.HEIGHTFIELD;_g=Ae.types.TRIMESH;var un=class i{get[pg](){return this._intersectSphere}get[fg](){return this._intersectPlane}get[mg](){return this._intersectBox}get[gg](){return this._intersectConvex}get[vg](){return this._intersectConvex}get[yg](){return this._intersectHeightfield}get[_g](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new w),t===void 0&&(t=new w),this.from=e.clone(),this.to=t.clone(),this.direction=new w,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new is,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||i.ANY,this.result=t.result||new is,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(ng),_d.length=0,e.broadphase.aabbQuery(e,ng,_d),this.intersectBodies(_d),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=MS,r=bS;for(let o=0,a=e.shapes.length;o<a;o++){let l=e.shapes[o];if(!(n&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[o],r),e.quaternion.vmult(e.shapeOffsets[o],s),s.vadd(e.position,s),this.intersectShape(l,r,s,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,s=e.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,s){let r=this.from;if(zS(r,this.direction,n)>e.boundingSphereRadius)return;let a=this[e.type];a&&a.call(this,e,t,n,s,e)}_intersectBox(e,t,n,s,r){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,s,r)}_intersectPlane(e,t,n,s,r){let o=this.from,a=this.to,l=this.direction,c=new w(0,0,1);t.vmult(c,c);let h=new w;o.vsub(n,h);let u=h.dot(c);a.vsub(n,h);let f=h.dot(c);if(u*f>0||o.distanceTo(a)<u)return;let p=c.dot(l);if(Math.abs(p)<this.precision)return;let d=new w,v=new w,g=new w;o.vsub(n,d);let m=-c.dot(d)/p;l.scale(m,v),o.vadd(v,g),this.reportIntersection(c,g,r,s,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,s=this.to,r=this.from;t.x=Math.min(s.x,r.x),t.y=Math.min(s.y,r.y),t.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(e,t,n,s,r){e.data,e.elementSize;let o=wS;o.from.copy(this.from),o.to.copy(this.to),ft.pointToLocalFrame(n,t,o.from,o.from),ft.pointToLocalFrame(n,t,o.to,o.to),o.updateDirection();let a=ES,l,c,h,u;l=c=0,h=u=e.data.length-1;let f=new En;o.getAABB(f),e.getIndexOfPosition(f.lowerBound.x,f.lowerBound.y,a,!0),l=Math.max(l,a[0]),c=Math.max(c,a[1]),e.getIndexOfPosition(f.upperBound.x,f.upperBound.y,a,!0),h=Math.min(h,a[0]+1),u=Math.min(u,a[1]+1);for(let p=l;p<h;p++)for(let d=c;d<u;d++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(p,d,f),!!f.overlapsRay(o)){if(e.getConvexTrianglePillar(p,d,!1),ft.pointToWorldFrame(n,t,e.pillarOffset,Gl),this._intersectConvex(e.pillarConvex,t,Gl,s,r,ig),this.result.shouldStop)return;e.getConvexTrianglePillar(p,d,!0),ft.pointToWorldFrame(n,t,e.pillarOffset,Gl),this._intersectConvex(e.pillarConvex,t,Gl,s,r,ig)}}}_intersectSphere(e,t,n,s,r){let o=this.from,a=this.to,l=e.radius,c=(a.x-o.x)**2+(a.y-o.y)**2+(a.z-o.z)**2,h=2*((a.x-o.x)*(o.x-n.x)+(a.y-o.y)*(o.y-n.y)+(a.z-o.z)*(o.z-n.z)),u=(o.x-n.x)**2+(o.y-n.y)**2+(o.z-n.z)**2-l**2,f=h**2-4*c*u,p=TS,d=AS;if(!(f<0))if(f===0)o.lerp(a,f,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1);else{let v=(-h-Math.sqrt(f))/(2*c),g=(-h+Math.sqrt(f))/(2*c);if(v>=0&&v<=1&&(o.lerp(a,v,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1)),this.result.shouldStop)return;g>=0&&g<=1&&(o.lerp(a,g,p),p.vsub(n,d),d.normalize(),this.reportIntersection(d,p,r,s,-1))}}_intersectConvex(e,t,n,s,r,o){let a=CS,l=sg,c=o&&o.faceList||null,h=e.faces,u=e.vertices,f=e.faceNormals,p=this.direction,d=this.from,v=this.to,g=d.distanceTo(v),m=c?c.length:h.length,y=this.result;for(let _=0;!y.shouldStop&&_<m;_++){let x=c?c[_]:_,S=h[x],M=f[x],T=t,P=n;l.copy(u[S[0]]),T.vmult(l,l),l.vadd(P,l),l.vsub(d,l),T.vmult(M,a);let L=p.dot(a);if(Math.abs(L)<this.precision)continue;let A=a.dot(l)/L;if(!(A<0)){p.scale(A,Rn),Rn.vadd(d,Rn),gi.copy(u[S[0]]),T.vmult(gi,gi),P.vadd(gi,gi);for(let q=1;!y.shouldStop&&q<S.length-1;q++){Pi.copy(u[S[q]]),Ii.copy(u[S[q+1]]),T.vmult(Pi,Pi),T.vmult(Ii,Ii),P.vadd(Pi,Pi),P.vadd(Ii,Ii);let B=Rn.distanceTo(d);!(i.pointInTriangle(Rn,gi,Pi,Ii)||i.pointInTriangle(Rn,Pi,gi,Ii))||B>g||this.reportIntersection(a,Rn,r,s,x)}}}}_intersectTrimesh(e,t,n,s,r,o){let a=IS,l=FS,c=US,h=sg,u=LS,f=NS,p=DS,d=BS,v=OS,g=e.indices;e.vertices;let m=this.from,y=this.to,_=this.direction;c.position.copy(n),c.quaternion.copy(t),ft.vectorToLocalFrame(n,t,_,u),ft.pointToLocalFrame(n,t,m,f),ft.pointToLocalFrame(n,t,y,p),p.x*=e.scale.x,p.y*=e.scale.y,p.z*=e.scale.z,f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,p.vsub(f,u),u.normalize();let x=f.distanceSquared(p);e.tree.rayQuery(this,c,l);for(let S=0,M=l.length;!this.result.shouldStop&&S!==M;S++){let T=l[S];e.getNormal(T,a),e.getVertex(g[T*3],gi),gi.vsub(f,h);let P=u.dot(a),L=a.dot(h)/P;if(L<0)continue;u.scale(L,Rn),Rn.vadd(f,Rn),e.getVertex(g[T*3+1],Pi),e.getVertex(g[T*3+2],Ii);let A=Rn.distanceSquared(f);!(i.pointInTriangle(Rn,Pi,gi,Ii)||i.pointInTriangle(Rn,gi,Pi,Ii))||A>x||(ft.vectorToWorldFrame(t,a,v),ft.pointToWorldFrame(n,t,Rn,d),this.reportIntersection(v,d,r,s,T))}l.length=0}reportIntersection(e,t,n,s,r){let o=this.from,a=this.to,l=o.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(o,a,e,t,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(o,a,e,t,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,n,s){s.vsub(t,rr),n.vsub(t,sa),e.vsub(t,xd);let r=rr.dot(rr),o=rr.dot(sa),a=rr.dot(xd),l=sa.dot(sa),c=sa.dot(xd),h,u;return(h=l*a-o*c)>=0&&(u=r*c-o*a)>=0&&h+u<r*l-o*o}};un.CLOSEST=Ld.CLOSEST;un.ANY=Ld.ANY;un.ALL=Ld.ALL;var ng=new En,_d=[],sa=new w,xd=new w,MS=new w,bS=new wn,Rn=new w,gi=new w,Pi=new w,Ii=new w;new w;new is;var ig={faceList:[0]},Gl=new w,wS=new un,ES=[],TS=new w,AS=new w,CS=new w,RS=new w,PS=new w,sg=new w,IS=new w,LS=new w,NS=new w,DS=new w,OS=new w,BS=new w;new En;var FS=[],US=new ft,rr=new w,Hl=new w;function zS(i,e,t){t.vsub(i,rr);let n=rr.dot(e);return e.scale(n,Hl),Hl.vadd(i,Hl),t.distanceTo(Hl)}var Kl=class i extends Zl{static checkBounds(e,t,n){let s,r;n===0?(s=e.position.x,r=t.position.x):n===1?(s=e.position.y,r=t.position.y):n===2&&(s=e.position.z,r=t.position.z);let o=e.boundingRadius,a=t.boundingRadius,l=s+o;return r-a<l}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)e[r+1]=e[r];e[r+1]=s}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let s=t.indexOf(n.body);s!==-1&&t.splice(s,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let s=this.axisList,r=s.length,o=this.axisIndex,a,l;for(this.dirty&&(this.sortList(),this.dirty=!1),a=0;a!==r;a++){let c=s[a];for(l=a+1;l<r;l++){let h=s[l];if(this.needBroadphaseCollision(c,h)){if(!i.checkBounds(c,h,o))break;this.intersectionTest(c,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let s=0;s!==n;s++){let r=e[s];r.aabbNeedsUpdate&&r.updateAABB()}t===0?i.insertionSortX(e):t===1?i.insertionSortY(e):t===2&&i.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,s=0,r=0,o=0,a=this.axisList,l=a.length,c=1/l;for(let p=0;p!==l;p++){let d=a[p],v=d.position.x;e+=v,t+=v*v;let g=d.position.y;n+=g,s+=g*g;let m=d.position.z;r+=m,o+=m*m}let h=t-e*e*c,u=s-n*n*c,f=o-r*r*c;h>u?h>f?this.axisIndex=0:this.axisIndex=2:u>f?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let s=this.axisIndex,r="x";s===1&&(r="y"),s===2&&(r="z");let o=this.axisList;t.lowerBound[r],t.upperBound[r];for(let a=0;a<o.length;a++){let l=o[a];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&n.push(l)}return n}},Jl=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},Ql=class i{constructor(e,t,n){n===void 0&&(n={}),n=Jl.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};Ql.idCounter=0;var ec=class{constructor(){this.spatial=new w,this.rotational=new w}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},la=class i{constructor(e,t,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new ec,this.jacobianElementB=new ec,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let s=t,r=e,o=n;this.a=4/(o*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(o*o*r*(1+4*s))}computeB(e,t,n){let s=this.computeGW(),r=this.computeGq(),o=this.computeGiMf();return-r*e-s*t-o*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,o=s.position;return e.spatial.dot(r)+t.spatial.dot(o)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,o=s.velocity,a=n.angularVelocity,l=s.angularVelocity;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,o=s.vlambda,a=n.wlambda,l=s.wlambda;return e.multiplyVectors(r,a)+t.multiplyVectors(o,l)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,o=n.torque,a=s.force,l=s.torque,c=n.invMassSolve,h=s.invMassSolve;return r.scale(c,rg),a.scale(h,og),n.invInertiaWorldSolve.vmult(o,ag),s.invInertiaWorldSolve.vmult(l,lg),e.multiplyVectors(rg,ag)+t.multiplyVectors(og,lg)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,o=s.invMassSolve,a=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+o;return a.vmult(e.rotational,Wl),c+=Wl.dot(e.rotational),l.vmult(t.rotational,Wl),c+=Wl.dot(t.rotational),c}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,o=kS;s.vlambda.addScaledVector(s.invMassSolve*e,t.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*e,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(t.rotational,o),s.wlambda.addScaledVector(e,o,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,o),r.wlambda.addScaledVector(e,o,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};la.idCounter=0;var rg=new w,og=new w,ag=new w,lg=new w,Wl=new w,kS=new w,zr=class extends la{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new w,this.rj=new w,this.ni=new w}computeB(e){let t=this.a,n=this.b,s=this.bi,r=this.bj,o=this.ri,a=this.rj,l=VS,c=GS,h=s.velocity,u=s.angularVelocity;s.force,s.torque;let f=r.velocity,p=r.angularVelocity;r.force,r.torque;let d=HS,v=this.jacobianElementA,g=this.jacobianElementB,m=this.ni;o.cross(m,l),a.cross(m,c),m.negate(v.spatial),l.negate(v.rotational),g.spatial.copy(m),g.rotational.copy(c),d.copy(r.position),d.vadd(a,d),d.vsub(s.position,d),d.vsub(o,d);let y=m.dot(d),_=this.restitution+1,x=_*f.dot(m)-_*h.dot(m)+p.dot(c)-u.dot(l),S=this.computeGiMf();return-y*t-x*n-e*S}getImpactVelocityAlongNormal(){let e=WS,t=qS,n=jS,s=XS,r=YS;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(s,t),e.vsub(t,r),this.ni.dot(r)}},VS=new w,GS=new w,HS=new w,WS=new w,qS=new w,jS=new w,XS=new w,YS=new w,tc=class extends Ql{constructor(e,t,n,s,r){t===void 0&&(t=new w),s===void 0&&(s=new w),r===void 0&&(r=1e6),super(e,n),this.pivotA=t.clone(),this.pivotB=s.clone();let o=this.equationX=new zr(e,n),a=this.equationY=new zr(e,n),l=this.equationZ=new zr(e,n);this.equations.push(o,a,l),o.minForce=a.minForce=l.minForce=-r,o.maxForce=a.maxForce=l.maxForce=r,o.ni.set(1,0,0),a.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let e=this.bodyA,t=this.bodyB,n=this.equationX,s=this.equationY,r=this.equationZ;e.quaternion.vmult(this.pivotA,n.ri),t.quaternion.vmult(this.pivotB,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}};var PP=new w,IP=new w;var LP=new w,NP=new w;new w;new w;var DP=new w,OP=new w;var BP=new w,FP=new w,nc=class extends la{constructor(e,t,n){super(e,t,-n,n),this.ri=new w,this.rj=new w,this.t=new w}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=$S,o=ZS,a=this.t;n.cross(a,r),s.cross(a,o);let l=this.jacobianElementA,c=this.jacobianElementB;a.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(a),c.rotational.copy(o);let h=this.computeGW(),u=this.computeGiMf();return-h*t-e*u}},$S=new w,ZS=new w,or=class i{constructor(e,t,n){n=Jl.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};or.idCounter=0;var ar=class i{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=i.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};ar.idCounter=0;var UP=new w,zP=new w,kP=new w,VP=new w,GP=new w,HP=new w,WP=new w,qP=new w,jP=new w,XP=new w,YP=new w;var $P=new w,ZP=new w;new w;new w;new w;var KP=new w,JP=new w,QP=new w;new un;new w;var eI=new w,tI=new w,nI=[new w(1,0,0),new w(0,1,0),new w(0,0,1)],iI=new w;var sI=new w,rI=new w,oI=new w;var aI=new w,lI=new w,cI=new w,hI=new w;var uI=new w,dI=new w,pI=new w;var ca=class extends Ae{constructor(e){if(super({type:Ae.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new w);let n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,s){let r=this.radius,o=["x","y","z"];for(let a=0;a<o.length;a++){let l=o[a];n[l]=e[l]-r,s[l]=e[l]+r}}};var fI=new w,mI=new w;var gI=new w,vI=new w,yI=new w,_I=new w,xI=new w,SI=new w,MI=new w,ic=class extends $l{constructor(e,t,n,s){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),s===void 0&&(s=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=s,o=[],a=[],l=[],c=[],h=[],u=Math.cos,f=Math.sin;o.push(new w(-t*f(0),-n*.5,t*u(0))),c.push(0),o.push(new w(-e*f(0),n*.5,e*u(0))),h.push(1);for(let d=0;d<r;d++){let v=2*Math.PI/r*(d+1),g=2*Math.PI/r*(d+.5);d<r-1?(o.push(new w(-t*f(v),-n*.5,t*u(v))),c.push(2*d+2),o.push(new w(-e*f(v),n*.5,e*u(v))),h.push(2*d+3),l.push([2*d,2*d+1,2*d+3,2*d+2])):l.push([2*d,2*d+1,1,0]),(r%2===1||d<r/2)&&a.push(new w(-f(g),0,u(g)))}l.push(c),a.push(new w(0,1,0));let p=[];for(let d=0;d<h.length;d++)p.push(h[h.length-d-1]);l.push(p),super({vertices:o,faces:l,axes:a}),this.type=Ae.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=s}};var bI=new w;var wI=new w,EI=new w,TI=new w,AI=new w,CI=new w,RI=new w,PI=new w,II=new w,LI=new w;var NI=new w,DI=new En;var OI=new w,BI=new En,FI=new w,UI=new w,zI=new w,kI=new w,VI=new w,GI=new w,HI=new w,WI=new En,qI=new w,jI=new ft,XI=new En,wd=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},Ed=class extends wd{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,o=this.equations,a=o.length,l=t.bodies,c=l.length,h=e,u,f,p,d,v,g;if(a!==0)for(let x=0;x!==c;x++)l[x].updateSolveMassProperties();let m=JS,y=QS,_=KS;m.length=a,y.length=a,_.length=a;for(let x=0;x!==a;x++){let S=o[x];_[x]=0,y[x]=S.computeB(h),m[x]=1/S.computeC()}if(a!==0){for(let M=0;M!==c;M++){let T=l[M],P=T.vlambda,L=T.wlambda;P.set(0,0,0),L.set(0,0,0)}for(n=0;n!==s;n++){d=0;for(let M=0;M!==a;M++){let T=o[M];u=y[M],f=m[M],g=_[M],v=T.computeGWlambda(),p=f*(u-v-T.eps*g),g+p<T.minForce?p=T.minForce-g:g+p>T.maxForce&&(p=T.maxForce-g),_[M]+=p,d+=p>0?p:-p,T.addToWlambda(p)}if(d*d<r)break}for(let M=0;M!==c;M++){let T=l[M],P=T.velocity,L=T.angularVelocity;T.vlambda.vmul(T.linearFactor,T.vlambda),P.vadd(T.vlambda,P),T.wlambda.vmul(T.angularFactor,T.wlambda),L.vadd(T.wlambda,L)}let x=o.length,S=1/h;for(;x--;)o[x].multiplier=_[x]*S}return n}},KS=[],JS=[],QS=[];var YI=je.STATIC;var Td=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},Ad=class extends Td{constructor(){super(...arguments),this.type=w}constructObject(){return new w}},St={sphereSphere:Ae.types.SPHERE,spherePlane:Ae.types.SPHERE|Ae.types.PLANE,boxBox:Ae.types.BOX|Ae.types.BOX,sphereBox:Ae.types.SPHERE|Ae.types.BOX,planeBox:Ae.types.PLANE|Ae.types.BOX,convexConvex:Ae.types.CONVEXPOLYHEDRON,sphereConvex:Ae.types.SPHERE|Ae.types.CONVEXPOLYHEDRON,planeConvex:Ae.types.PLANE|Ae.types.CONVEXPOLYHEDRON,boxConvex:Ae.types.BOX|Ae.types.CONVEXPOLYHEDRON,sphereHeightfield:Ae.types.SPHERE|Ae.types.HEIGHTFIELD,boxHeightfield:Ae.types.BOX|Ae.types.HEIGHTFIELD,convexHeightfield:Ae.types.CONVEXPOLYHEDRON|Ae.types.HEIGHTFIELD,sphereParticle:Ae.types.PARTICLE|Ae.types.SPHERE,planeParticle:Ae.types.PLANE|Ae.types.PARTICLE,boxParticle:Ae.types.BOX|Ae.types.PARTICLE,convexParticle:Ae.types.PARTICLE|Ae.types.CONVEXPOLYHEDRON,cylinderCylinder:Ae.types.CYLINDER,sphereCylinder:Ae.types.SPHERE|Ae.types.CYLINDER,planeCylinder:Ae.types.PLANE|Ae.types.CYLINDER,boxCylinder:Ae.types.BOX|Ae.types.CYLINDER,convexCylinder:Ae.types.CONVEXPOLYHEDRON|Ae.types.CYLINDER,heightfieldCylinder:Ae.types.HEIGHTFIELD|Ae.types.CYLINDER,particleCylinder:Ae.types.PARTICLE|Ae.types.CYLINDER,sphereTrimesh:Ae.types.SPHERE|Ae.types.TRIMESH,planeTrimesh:Ae.types.PLANE|Ae.types.TRIMESH},Cd=class{get[St.sphereSphere](){return this.sphereSphere}get[St.spherePlane](){return this.spherePlane}get[St.boxBox](){return this.boxBox}get[St.sphereBox](){return this.sphereBox}get[St.planeBox](){return this.planeBox}get[St.convexConvex](){return this.convexConvex}get[St.sphereConvex](){return this.sphereConvex}get[St.planeConvex](){return this.planeConvex}get[St.boxConvex](){return this.boxConvex}get[St.sphereHeightfield](){return this.sphereHeightfield}get[St.boxHeightfield](){return this.boxHeightfield}get[St.convexHeightfield](){return this.convexHeightfield}get[St.sphereParticle](){return this.sphereParticle}get[St.planeParticle](){return this.planeParticle}get[St.boxParticle](){return this.boxParticle}get[St.convexParticle](){return this.convexParticle}get[St.cylinderCylinder](){return this.convexConvex}get[St.sphereCylinder](){return this.sphereConvex}get[St.planeCylinder](){return this.planeConvex}get[St.boxCylinder](){return this.boxConvex}get[St.convexCylinder](){return this.convexConvex}get[St.heightfieldCylinder](){return this.heightfieldCylinder}get[St.particleCylinder](){return this.particleCylinder}get[St.sphereTrimesh](){return this.sphereTrimesh}get[St.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Ad,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,s,r,o){let a;this.contactPointPool.length?(a=this.contactPointPool.pop(),a.bi=e,a.bj=t):a=new zr(e,t),a.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;a.restitution=l.restitution,a.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,h=s.material||t.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(a.restitution=c.restitution*h.restitution),a.si=r||n,a.sj=o||s,a}createFrictionEquationsFromContact(e,t){let n=e.bi,s=e.bj,r=e.si,o=e.sj,a=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,u=o.material||s.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let f=c*(a.frictionGravity||a.gravity).length(),p=n.invMass+s.invMass;p>0&&(p=1/p);let d=this.frictionEquationPool,v=d.length?d.pop():new nc(n,s,f*p),g=d.length?d.pop():new nc(n,s,f*p);return v.bi=g.bi=n,v.bj=g.bj=s,v.minForce=g.minForce=-f*p,v.maxForce=g.maxForce=f*p,v.ri.copy(e.ri),v.rj.copy(e.rj),g.ri.copy(e.ri),g.rj.copy(e.rj),e.ni.tangents(v.t,g.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),g.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,a.dt),v.enabled=g.enabled=e.enabled,t.push(v,g),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];sr.setZero(),Fr.setZero(),Ur.setZero();let r=t.bi;t.bj;for(let a=0;a!==e;a++)t=this.result[this.result.length-1-a],t.bi!==r?(sr.vadd(t.ni,sr),Fr.vadd(t.ri,Fr),Ur.vadd(t.rj,Ur)):(sr.vsub(t.ni,sr),Fr.vadd(t.rj,Fr),Ur.vadd(t.ri,Ur));let o=1/e;Fr.scale(o,n.ri),Ur.scale(o,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),sr.normalize(),sr.tangents(n.t,s.t)}getContacts(e,t,n,s,r,o,a){this.contactPointPool=r,this.frictionEquationPool=a,this.result=s,this.frictionResult=o;let l=nM,c=iM,h=eM,u=tM;for(let f=0,p=e.length;f!==p;f++){let d=e[f],v=t[f],g=null;d.material&&v.material&&(g=n.getContactMaterial(d.material,v.material)||null);let m=d.type&je.KINEMATIC&&v.type&je.STATIC||d.type&je.STATIC&&v.type&je.KINEMATIC||d.type&je.KINEMATIC&&v.type&je.KINEMATIC;for(let y=0;y<d.shapes.length;y++){d.quaternion.mult(d.shapeOrientations[y],l),d.quaternion.vmult(d.shapeOffsets[y],h),h.vadd(d.position,h);let _=d.shapes[y];for(let x=0;x<v.shapes.length;x++){v.quaternion.mult(v.shapeOrientations[x],c),v.quaternion.vmult(v.shapeOffsets[x],u),u.vadd(v.position,u);let S=v.shapes[x];if(!(_.collisionFilterMask&S.collisionFilterGroup&&S.collisionFilterMask&_.collisionFilterGroup)||h.distanceTo(u)>_.boundingSphereRadius+S.boundingSphereRadius)continue;let M=null;_.material&&S.material&&(M=n.getContactMaterial(_.material,S.material)||null),this.currentContactMaterial=M||g||n.defaultContactMaterial;let T=_.type|S.type,P=this[T];if(P){let L=!1;_.type<S.type?L=P.call(this,_,S,h,u,l,c,d,v,_,S,m):L=P.call(this,S,_,u,h,c,l,v,d,_,S,m),L&&m&&(n.shapeOverlapKeeper.set(_.id,S.id),n.bodyOverlapKeeper.set(d.id,v.id))}}}}}sphereSphere(e,t,n,s,r,o,a,l,c,h,u){if(u)return n.distanceSquared(s)<(e.radius+t.radius)**2;let f=this.createContactEquation(a,l,e,t,c,h);s.vsub(n,f.ni),f.ni.normalize(),f.ri.copy(f.ni),f.rj.copy(f.ni),f.ri.scale(e.radius,f.ri),f.rj.scale(-t.radius,f.rj),f.ri.vadd(n,f.ri),f.ri.vsub(a.position,f.ri),f.rj.vadd(s,f.rj),f.rj.vsub(l.position,f.rj),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}spherePlane(e,t,n,s,r,o,a,l,c,h,u){let f=this.createContactEquation(a,l,e,t,c,h);if(f.ni.set(0,0,1),o.vmult(f.ni,f.ni),f.ni.negate(f.ni),f.ni.normalize(),f.ni.scale(e.radius,f.ri),n.vsub(s,ql),f.ni.scale(f.ni.dot(ql),cg),ql.vsub(cg,f.rj),-ql.dot(f.ni)<=e.radius){if(u)return!0;let p=f.ri,d=f.rj;p.vadd(n,p),p.vsub(a.position,p),d.vadd(s,d),d.vsub(l.position,d),this.result.push(f),this.createFrictionEquationsFromContact(f,this.frictionResult)}}boxBox(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,s,r,o,a,l,e,t,u)}sphereBox(e,t,n,s,r,o,a,l,c,h,u){let f=this.v3pool,p=RM;n.vsub(s,jl),t.getSideNormals(p,o);let d=e.radius,v=!1,g=IM,m=LM,y=NM,_=null,x=0,S=0,M=0,T=null;for(let F=0,U=p.length;F!==U&&v===!1;F++){let V=TM;V.copy(p[F]);let J=V.length();V.normalize();let Z=jl.dot(V);if(Z<J+d&&Z>0){let pe=AM,H=CM;pe.copy(p[(F+1)%3]),H.copy(p[(F+2)%3]);let ue=pe.length(),fe=H.length();pe.normalize(),H.normalize();let ae=jl.dot(pe),me=jl.dot(H);if(ae<ue&&ae>-ue&&me<fe&&me>-fe){let ce=Math.abs(Z-J-d);if((T===null||ce<T)&&(T=ce,S=ae,M=me,_=J,g.copy(V),m.copy(pe),y.copy(H),x++,u))return!0}}}if(x){v=!0;let F=this.createContactEquation(a,l,e,t,c,h);g.scale(-d,F.ri),F.ni.copy(g),F.ni.negate(F.ni),g.scale(_,g),m.scale(S,m),g.vadd(m,g),y.scale(M,y),g.vadd(y,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),F.rj.vadd(s,F.rj),F.rj.vsub(l.position,F.rj),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}let P=f.get(),L=PM;for(let F=0;F!==2&&!v;F++)for(let U=0;U!==2&&!v;U++)for(let V=0;V!==2&&!v;V++)if(P.set(0,0,0),F?P.vadd(p[0],P):P.vsub(p[0],P),U?P.vadd(p[1],P):P.vsub(p[1],P),V?P.vadd(p[2],P):P.vsub(p[2],P),s.vadd(P,L),L.vsub(n,L),L.lengthSquared()<d*d){if(u)return!0;v=!0;let J=this.createContactEquation(a,l,e,t,c,h);J.ri.copy(L),J.ri.normalize(),J.ni.copy(J.ri),J.ri.scale(d,J.ri),J.rj.copy(P),J.ri.vadd(n,J.ri),J.ri.vsub(a.position,J.ri),J.rj.vadd(s,J.rj),J.rj.vsub(l.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}f.release(P),P=null;let A=f.get(),q=f.get(),B=f.get(),D=f.get(),z=f.get(),k=p.length;for(let F=0;F!==k&&!v;F++)for(let U=0;U!==k&&!v;U++)if(F%3!==U%3){p[U].cross(p[F],A),A.normalize(),p[F].vadd(p[U],q),B.copy(n),B.vsub(q,B),B.vsub(s,B);let V=B.dot(A);A.scale(V,D);let J=0;for(;J===F%3||J===U%3;)J++;z.copy(n),z.vsub(D,z),z.vsub(q,z),z.vsub(s,z);let Z=Math.abs(V),pe=z.length();if(Z<p[J].length()&&pe<d){if(u)return!0;v=!0;let H=this.createContactEquation(a,l,e,t,c,h);q.vadd(D,H.rj),H.rj.copy(H.rj),z.negate(H.ni),H.ni.normalize(),H.ri.copy(H.rj),H.ri.vadd(s,H.ri),H.ri.vsub(n,H.ri),H.ri.normalize(),H.ri.scale(d,H.ri),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),H.rj.vadd(s,H.rj),H.rj.vsub(l.position,H.rj),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult)}}f.release(A,q,B,D,z)}planeBox(e,t,n,s,r,o,a,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,s,r,o,a,l,e,t,u)}convexConvex(e,t,n,s,r,o,a,l,c,h,u,f,p){let d=YM;if(!(n.distanceTo(s)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,r,s,o,d,f,p)){let v=[],g=$M;e.clipAgainstHull(n,r,t,s,o,d,-100,100,v);let m=0;for(let y=0;y!==v.length;y++){if(u)return!0;let _=this.createContactEquation(a,l,e,t,c,h),x=_.ri,S=_.rj;d.negate(_.ni),v[y].normal.negate(g),g.scale(v[y].depth,g),v[y].point.vadd(g,x),S.copy(v[y].point),x.vsub(n,x),S.vsub(s,S),x.vadd(n,x),x.vsub(a.position,x),S.vadd(s,S),S.vsub(l.position,S),this.result.push(_),m++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&m&&this.createFrictionFromAverage(m)}}sphereConvex(e,t,n,s,r,o,a,l,c,h,u){let f=this.v3pool;n.vsub(s,DM);let p=t.faceNormals,d=t.faces,v=t.vertices,g=e.radius,m=!1;for(let y=0;y!==v.length;y++){let _=v[y],x=UM;o.vmult(_,x),s.vadd(x,x);let S=FM;if(x.vsub(n,S),S.lengthSquared()<g*g){if(u)return!0;m=!0;let M=this.createContactEquation(a,l,e,t,c,h);M.ri.copy(S),M.ri.normalize(),M.ni.copy(M.ri),M.ri.scale(g,M.ri),x.vsub(s,M.rj),M.ri.vadd(n,M.ri),M.ri.vsub(a.position,M.ri),M.rj.vadd(s,M.rj),M.rj.vsub(l.position,M.rj),this.result.push(M),this.createFrictionEquationsFromContact(M,this.frictionResult);return}}for(let y=0,_=d.length;y!==_&&m===!1;y++){let x=p[y],S=d[y],M=zM;o.vmult(x,M);let T=kM;o.vmult(v[S[0]],T),T.vadd(s,T);let P=VM;M.scale(-g,P),n.vadd(P,P);let L=GM;P.vsub(T,L);let A=L.dot(M),q=HM;if(n.vsub(T,q),A<0&&q.dot(M)>0){let B=[];for(let D=0,z=S.length;D!==z;D++){let k=f.get();o.vmult(v[S[D]],k),s.vadd(k,k),B.push(k)}if(EM(B,M,n)){if(u)return!0;m=!0;let D=this.createContactEquation(a,l,e,t,c,h);M.scale(-g,D.ri),M.negate(D.ni);let z=f.get();M.scale(-A,z);let k=f.get();M.scale(-g,k),n.vsub(s,D.rj),D.rj.vadd(k,D.rj),D.rj.vadd(z,D.rj),D.rj.vadd(s,D.rj),D.rj.vsub(l.position,D.rj),D.ri.vadd(n,D.ri),D.ri.vsub(a.position,D.ri),f.release(z),f.release(k),this.result.push(D),this.createFrictionEquationsFromContact(D,this.frictionResult);for(let F=0,U=B.length;F!==U;F++)f.release(B[F]);return}else for(let D=0;D!==S.length;D++){let z=f.get(),k=f.get();o.vmult(v[S[(D+1)%S.length]],z),o.vmult(v[S[(D+2)%S.length]],k),s.vadd(z,z),s.vadd(k,k);let F=OM;k.vsub(z,F);let U=BM;F.unit(U);let V=f.get(),J=f.get();n.vsub(z,J);let Z=J.dot(U);U.scale(Z,V),V.vadd(z,V);let pe=f.get();if(V.vsub(n,pe),Z>0&&Z*Z<F.lengthSquared()&&pe.lengthSquared()<g*g){if(u)return!0;let H=this.createContactEquation(a,l,e,t,c,h);V.vsub(s,H.rj),V.vsub(n,H.ni),H.ni.normalize(),H.ni.scale(g,H.ri),H.rj.vadd(s,H.rj),H.rj.vsub(l.position,H.rj),H.ri.vadd(n,H.ri),H.ri.vsub(a.position,H.ri),this.result.push(H),this.createFrictionEquationsFromContact(H,this.frictionResult);for(let ue=0,fe=B.length;ue!==fe;ue++)f.release(B[ue]);f.release(z),f.release(k),f.release(V),f.release(pe),f.release(J);return}f.release(z),f.release(k),f.release(V),f.release(pe),f.release(J)}for(let D=0,z=B.length;D!==z;D++)f.release(B[D])}}}planeConvex(e,t,n,s,r,o,a,l,c,h,u){let f=WM,p=qM;p.set(0,0,1),r.vmult(p,p);let d=0,v=jM;for(let g=0;g!==t.vertices.length;g++)if(f.copy(t.vertices[g]),o.vmult(f,f),s.vadd(f,f),f.vsub(n,v),p.dot(v)<=0){if(u)return!0;let y=this.createContactEquation(a,l,e,t,c,h),_=XM;p.scale(p.dot(v),_),f.vsub(_,_),_.vsub(n,y.ri),y.ni.copy(p),f.vsub(s,y.rj),y.ri.vadd(n,y.ri),y.ri.vsub(a.position,y.ri),y.rj.vadd(s,y.rj),y.rj.vsub(l.position,y.rj),this.result.push(y),d++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&d&&this.createFrictionFromAverage(d)}boxConvex(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}sphereHeightfield(e,t,n,s,r,o,a,l,c,h,u){let f=t.data,p=e.radius,d=t.elementSize,v=ab,g=ob;ft.pointToLocalFrame(s,o,n,g);let m=Math.floor((g.x-p)/d)-1,y=Math.ceil((g.x+p)/d)+1,_=Math.floor((g.y-p)/d)-1,x=Math.ceil((g.y+p)/d)+1;if(y<0||x<0||m>f.length||_>f[0].length)return;m<0&&(m=0),y<0&&(y=0),_<0&&(_=0),x<0&&(x=0),m>=f.length&&(m=f.length-1),y>=f.length&&(y=f.length-1),x>=f[0].length&&(x=f[0].length-1),_>=f[0].length&&(_=f[0].length-1);let S=[];t.getRectMinMax(m,_,y,x,S);let M=S[0],T=S[1];if(g.z-p>T||g.z+p<M)return;let P=this.result;for(let L=m;L<y;L++)for(let A=_;A<x;A++){let q=P.length,B=!1;if(t.getConvexTrianglePillar(L,A,!1),ft.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B||(t.getConvexTrianglePillar(L,A,!0),ft.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,o,a,l,e,t,u)),u&&B))return!0;if(P.length-q>2)return}}boxHeightfield(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}convexHeightfield(e,t,n,s,r,o,a,l,c,h,u){let f=t.data,p=t.elementSize,d=e.boundingSphereRadius,v=sb,g=rb,m=ib;ft.pointToLocalFrame(s,o,n,m);let y=Math.floor((m.x-d)/p)-1,_=Math.ceil((m.x+d)/p)+1,x=Math.floor((m.y-d)/p)-1,S=Math.ceil((m.y+d)/p)+1;if(_<0||S<0||y>f.length||x>f[0].length)return;y<0&&(y=0),_<0&&(_=0),x<0&&(x=0),S<0&&(S=0),y>=f.length&&(y=f.length-1),_>=f.length&&(_=f.length-1),S>=f[0].length&&(S=f[0].length-1),x>=f[0].length&&(x=f[0].length-1);let M=[];t.getRectMinMax(y,x,_,S,M);let T=M[0],P=M[1];if(!(m.z-d>P||m.z+d<T))for(let L=y;L<_;L++)for(let A=x;A<S;A++){let q=!1;if(t.getConvexTrianglePillar(L,A,!1),ft.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(q=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,g,null)),u&&q||(t.getConvexTrianglePillar(L,A,!0),ft.pointToWorldFrame(s,o,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(q=this.convexConvex(e,t.pillarConvex,n,v,r,o,a,l,null,null,u,g,null)),u&&q))return!0}}sphereParticle(e,t,n,s,r,o,a,l,c,h,u){let f=QM;if(f.set(0,0,1),s.vsub(n,f),f.lengthSquared()<=e.radius*e.radius){if(u)return!0;let d=this.createContactEquation(l,a,t,e,c,h);f.normalize(),d.rj.copy(f),d.rj.scale(e.radius,d.rj),d.ni.copy(f),d.ni.negate(d.ni),d.ri.set(0,0,0),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}planeParticle(e,t,n,s,r,o,a,l,c,h,u){let f=ZM;f.set(0,0,1),a.quaternion.vmult(f,f);let p=KM;if(s.vsub(a.position,p),f.dot(p)<=0){if(u)return!0;let v=this.createContactEquation(l,a,t,e,c,h);v.ni.copy(f),v.ni.negate(v.ni),v.ri.set(0,0,0);let g=JM;f.scale(f.dot(s),g),s.vsub(g,g),v.rj.copy(g),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,s,r,o,a,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,s,r,o,a,l,e,t,u)}convexParticle(e,t,n,s,r,o,a,l,c,h,u){let f=-1,p=tb,d=nb,v=null,g=eb;if(g.copy(s),g.vsub(n,g),r.conjugate(hg),hg.vmult(g,g),e.pointIsInside(g)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,r),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(r);for(let m=0,y=e.faces.length;m!==y;m++){let _=[e.worldVertices[e.faces[m][0]]],x=e.worldFaceNormals[m];s.vsub(_[0],ug);let S=-x.dot(ug);if(v===null||Math.abs(S)<Math.abs(v)){if(u)return!0;v=S,f=m,p.copy(x)}}if(f!==-1){let m=this.createContactEquation(l,a,t,e,c,h);p.scale(v,d),d.vadd(s,d),d.vsub(n,d),m.rj.copy(d),p.negate(m.ni),m.ri.set(0,0,0);let y=m.ri,_=m.rj;y.vadd(s,y),y.vsub(l.position,y),_.vadd(n,_),_.vsub(a.position,_),this.result.push(m),this.createFrictionEquationsFromContact(m,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,s,r,o,a,l,c,h,u){return this.convexHeightfield(t,e,s,n,o,r,l,a,c,h,u)}particleCylinder(e,t,n,s,r,o,a,l,c,h,u){return this.convexParticle(t,e,s,n,o,r,l,a,c,h,u)}sphereTrimesh(e,t,n,s,r,o,a,l,c,h,u){let f=uM,p=dM,d=pM,v=fM,g=mM,m=gM,y=xM,_=hM,x=lM,S=SM;ft.pointToLocalFrame(s,o,n,g);let M=e.radius;y.lowerBound.set(g.x-M,g.y-M,g.z-M),y.upperBound.set(g.x+M,g.y+M,g.z+M),t.getTrianglesInAABB(y,S);let T=cM,P=e.radius*e.radius;for(let D=0;D<S.length;D++)for(let z=0;z<3;z++)if(t.getVertex(t.indices[S[D]*3+z],T),T.vsub(g,x),x.lengthSquared()<=P){if(_.copy(T),ft.pointToWorldFrame(s,o,_,T),T.vsub(n,x),u)return!0;let k=this.createContactEquation(a,l,e,t,c,h);k.ni.copy(x),k.ni.normalize(),k.ri.copy(k.ni),k.ri.scale(e.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(a.position,k.ri),k.rj.copy(T),k.rj.vsub(l.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}for(let D=0;D<S.length;D++)for(let z=0;z<3;z++){t.getVertex(t.indices[S[D]*3+z],f),t.getVertex(t.indices[S[D]*3+(z+1)%3],p),p.vsub(f,d),g.vsub(p,m);let k=m.dot(d);g.vsub(f,m);let F=m.dot(d);if(F>0&&k<0&&(g.vsub(f,m),v.copy(d),v.normalize(),F=m.dot(v),v.scale(F,m),m.vadd(f,m),m.distanceTo(g)<e.radius)){if(u)return!0;let V=this.createContactEquation(a,l,e,t,c,h);m.vsub(g,V.ni),V.ni.normalize(),V.ni.scale(e.radius,V.ri),V.ri.vadd(n,V.ri),V.ri.vsub(a.position,V.ri),ft.pointToWorldFrame(s,o,m,m),m.vsub(l.position,V.rj),ft.vectorToWorldFrame(o,V.ni,V.ni),ft.vectorToWorldFrame(o,V.ri,V.ri),this.result.push(V),this.createFrictionEquationsFromContact(V,this.frictionResult)}}let L=vM,A=yM,q=_M,B=aM;for(let D=0,z=S.length;D!==z;D++){t.getTriangleVertices(S[D],L,A,q),t.getNormal(S[D],B),g.vsub(L,m);let k=m.dot(B);if(B.scale(k,m),g.vsub(m,m),k=m.distanceTo(g),un.pointInTriangle(m,L,A,q)&&k<e.radius){if(u)return!0;let F=this.createContactEquation(a,l,e,t,c,h);m.vsub(g,F.ni),F.ni.normalize(),F.ni.scale(e.radius,F.ri),F.ri.vadd(n,F.ri),F.ri.vsub(a.position,F.ri),ft.pointToWorldFrame(s,o,m,m),m.vsub(l.position,F.rj),ft.vectorToWorldFrame(o,F.ni,F.ni),ft.vectorToWorldFrame(o,F.ri,F.ri),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult)}}S.length=0}planeTrimesh(e,t,n,s,r,o,a,l,c,h,u){let f=new w,p=sM;p.set(0,0,1),r.vmult(p,p);for(let d=0;d<t.vertices.length/3;d++){t.getVertex(d,f);let v=new w;v.copy(f),ft.pointToWorldFrame(s,o,v,f);let g=rM;if(f.vsub(n,g),p.dot(g)<=0){if(u)return!0;let y=this.createContactEquation(a,l,e,t,c,h);y.ni.copy(p);let _=oM;p.scale(g.dot(p),_),f.vsub(_,_),y.ri.copy(_),y.ri.vsub(a.position,y.ri),y.rj.copy(f),y.rj.vsub(l.position,y.rj),this.result.push(y),this.createFrictionEquationsFromContact(y,this.frictionResult)}}}},sr=new w,Fr=new w,Ur=new w,eM=new w,tM=new w,nM=new wn,iM=new wn,sM=new w,rM=new w,oM=new w,aM=new w,lM=new w;new w;var cM=new w,hM=new w,uM=new w,dM=new w,pM=new w,fM=new w,mM=new w,gM=new w,vM=new w,yM=new w,_M=new w,xM=new En,SM=[],ql=new w,cg=new w,MM=new w,bM=new w,wM=new w;function EM(i,e,t){let n=null,s=i.length;for(let r=0;r!==s;r++){let o=i[r],a=MM;i[(r+1)%s].vsub(o,a);let l=bM;a.cross(e,l);let c=wM;t.vsub(o,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var jl=new w,TM=new w,AM=new w,CM=new w,RM=[new w,new w,new w,new w,new w,new w],PM=new w,IM=new w,LM=new w,NM=new w,DM=new w,OM=new w,BM=new w,FM=new w,UM=new w,zM=new w,kM=new w,VM=new w,GM=new w,HM=new w;new w;new w;var WM=new w,qM=new w,jM=new w,XM=new w,YM=new w,$M=new w,ZM=new w,KM=new w,JM=new w,QM=new w,hg=new wn,eb=new w;new w;var tb=new w,ug=new w,nb=new w,ib=new w,sb=new w,rb=[0],ob=new w,ab=new w,sc=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let o=s.length-1;o>=r;o--)s[o+1]=s[o];s[r]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,s=this.previous,r=n.length,o=s.length,a=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>s[a];)a++;c=h===s[a],c||dg(e,h)}a=0;for(let l=0;l<o;l++){let c=!1,h=s[l];for(;h>n[a];)a++;c=n[a]===h,c||dg(t,h)}}};function dg(i,e){i.push((e&4294901760)>>16,e&65535)}var Sd=(i,e)=>i<e?`${i}-${e}`:`${e}-${i}`,Rd=class{constructor(){this.data={keys:[]}}get(e,t){let n=Sd(e,t);return this.data[n]}set(e,t,n){let s=Sd(e,t);this.get(e,t)||this.data.keys.push(s),this.data[s]=n}delete(e,t){let n=Sd(e,t),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},rc=class extends Yl{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new w,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new w,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new bd,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new Ed,this.constraints=[],this.narrowphase=new Cd(this),this.collisionMatrix=new Xl,this.collisionMatrixPrevious=new Xl,this.bodyOverlapKeeper=new sc,this.shapeOverlapKeeper=new sc,this.contactmaterials=[],this.contactMaterialTable=new Rd,this.defaultMaterial=new ar("default"),this.defaultContactMaterial=new or(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof is?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,s){return n===void 0&&(n={}),n.mode=un.ALL,n.from=e,n.to=t,n.callback=s,Md.intersectWorld(this,n)}raycastAny(e,t,n,s){return n===void 0&&(n={}),n.mode=un.ANY,n.from=e,n.to=t,n.result=s,Md.intersectWorld(this,n)}raycastClosest(e,t,n,s){return n===void 0&&(n={}),n.mode=un.CLOSEST,n.from=e,n.to=t,n.result=s,Md.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof je&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,s=n.indexOf(e);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let s=t[n].shapes;for(let r=0;r<s.length;r++){let o=s[r];if(o.id===e)return o}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Yt.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let s=n-this.lastCallTime;this.step(e,s,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let s=Yt.now(),r=0;for(;this.accumulator>=e&&r<n&&(this.internalStep(e),this.accumulator-=e,r++,!(Yt.now()-s>e*1e3)););this.accumulator=this.accumulator%e;let o=this.accumulator/e;for(let a=0;a!==this.bodies.length;a++){let l=this.bodies[a];l.previousPosition.lerp(l.position,o,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,o,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=db,s=pb,r=this.bodies.length,o=this.bodies,a=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=je.DYNAMIC,f=-1/0,p=this.constraints,d=ub;l.length();let v=l.x,g=l.y,m=l.z,y=0;for(c&&(f=Yt.now()),y=0;y!==r;y++){let D=o[y];if(D.type===u){let z=D.force,k=D.mass;z.x+=k*v,z.y+=k*g,z.z+=k*m}}for(let D=0,z=this.subsystems.length;D!==z;D++)this.subsystems[D].update();c&&(f=Yt.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(h.broadphase=Yt.now()-f);let _=p.length;for(y=0;y!==_;y++){let D=p[y];if(!D.collideConnected)for(let z=n.length-1;z>=0;z-=1)(D.bodyA===n[z]&&D.bodyB===s[z]||D.bodyB===n[z]&&D.bodyA===s[z])&&(n.splice(z,1),s.splice(z,1))}this.collisionMatrixTick(),c&&(f=Yt.now());let x=hb,S=t.length;for(y=0;y!==S;y++)x.push(t[y]);t.length=0;let M=this.frictionEquations.length;for(y=0;y!==M;y++)d.push(this.frictionEquations[y]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,t,x,this.frictionEquations,d),c&&(h.narrowphase=Yt.now()-f),c&&(f=Yt.now()),y=0;y<this.frictionEquations.length;y++)a.addEquation(this.frictionEquations[y]);let T=t.length;for(let D=0;D!==T;D++){let z=t[D],k=z.bi,F=z.bj,U=z.si,V=z.sj,J;if(k.material&&F.material?J=this.getContactMaterial(k.material,F.material)||this.defaultContactMaterial:J=this.defaultContactMaterial,J.friction,k.material&&F.material&&(k.material.friction>=0&&F.material.friction>=0&&k.material.friction*F.material.friction,k.material.restitution>=0&&F.material.restitution>=0&&(z.restitution=k.material.restitution*F.material.restitution)),a.addEquation(z),k.allowSleep&&k.type===je.DYNAMIC&&k.sleepState===je.SLEEPING&&F.sleepState===je.AWAKE&&F.type!==je.STATIC){let Z=F.velocity.lengthSquared()+F.angularVelocity.lengthSquared(),pe=F.sleepSpeedLimit**2;Z>=pe*2&&(k.wakeUpAfterNarrowphase=!0)}if(F.allowSleep&&F.type===je.DYNAMIC&&F.sleepState===je.SLEEPING&&k.sleepState===je.AWAKE&&k.type!==je.STATIC){let Z=k.velocity.lengthSquared()+k.angularVelocity.lengthSquared(),pe=k.sleepSpeedLimit**2;Z>=pe*2&&(F.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(k,F,!0),this.collisionMatrixPrevious.get(k,F)||(ra.body=F,ra.contact=z,k.dispatchEvent(ra),ra.body=k,F.dispatchEvent(ra)),this.bodyOverlapKeeper.set(k.id,F.id),this.shapeOverlapKeeper.set(U.id,V.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Yt.now()-f,f=Yt.now()),y=0;y!==r;y++){let D=o[y];D.wakeUpAfterNarrowphase&&(D.wakeUp(),D.wakeUpAfterNarrowphase=!1)}for(_=p.length,y=0;y!==_;y++){let D=p[y];D.update();for(let z=0,k=D.equations.length;z!==k;z++){let F=D.equations[z];a.addEquation(F)}}a.solve(e,this),c&&(h.solve=Yt.now()-f),a.removeAllEquations();let P=Math.pow;for(y=0;y!==r;y++){let D=o[y];if(D.type&u){let z=P(1-D.linearDamping,e),k=D.velocity;k.scale(z,k);let F=D.angularVelocity;if(F){let U=P(1-D.angularDamping,e);F.scale(U,F)}}}this.dispatchEvent(cb),c&&(f=Yt.now());let A=this.stepnumber%(this.quatNormalizeSkip+1)===0,q=this.quatNormalizeFast;for(y=0;y!==r;y++)o[y].integrate(e,A,q);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Yt.now()-f),this.stepnumber+=1,this.dispatchEvent(lb);let B=!0;if(this.allowSleep)for(B=!1,y=0;y!==r;y++){let D=o[y];D.sleepTick(this.time),D.sleepState!==je.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(Qi,es),e){for(let r=0,o=Qi.length;r<o;r+=2)oa.bodyA=this.getBodyById(Qi[r]),oa.bodyB=this.getBodyById(Qi[r+1]),this.dispatchEvent(oa);oa.bodyA=oa.bodyB=null}if(t){for(let r=0,o=es.length;r<o;r+=2)aa.bodyA=this.getBodyById(es[r]),aa.bodyB=this.getBodyById(es[r+1]),this.dispatchEvent(aa);aa.bodyA=aa.bodyB=null}Qi.length=es.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(Qi,es),n){for(let r=0,o=Qi.length;r<o;r+=2){let a=this.getShapeById(Qi[r]),l=this.getShapeById(Qi[r+1]);ts.shapeA=a,ts.shapeB=l,a&&(ts.bodyA=a.body),l&&(ts.bodyB=l.body),this.dispatchEvent(ts)}ts.bodyA=ts.bodyB=ts.shapeA=ts.shapeB=null}if(s){for(let r=0,o=es.length;r<o;r+=2){let a=this.getShapeById(es[r]),l=this.getShapeById(es[r+1]);ns.shapeA=a,ns.shapeB=l,a&&(ns.bodyA=a.body),l&&(ns.bodyB=l.body),this.dispatchEvent(ns)}ns.bodyA=ns.bodyB=ns.shapeA=ns.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let s=e[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new En;var Md=new un,Yt=globalThis.performance||{};if(!Yt.now){let i=Date.now();Yt.timing&&Yt.timing.navigationStart&&(i=Yt.timing.navigationStart),Yt.now=()=>Date.now()-i}new w;var lb={type:"postStep"},cb={type:"preStep"},ra={type:je.COLLIDE_EVENT_NAME,body:null,contact:null},hb=[],ub=[],db=[],pb=[],Qi=[],es=[],oa={type:"beginContact",bodyA:null,bodyB:null},aa={type:"endContact",bodyA:null,bodyB:null},ts={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},ns={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var rs=ze.CASE,Nt=new rc({gravity:new w(0,ze.PHYS.gravity,0)});Nt.broadphase=new Kl(Nt);Nt.allowSleep=!0;var mb=.001,Nd=new WeakMap;function gb(i){if(!Nd.has(i)){let e=null;if(i.halfExtents)e=[i.halfExtents.x,i.halfExtents.y,i.halfExtents.z];else if(i.vertices){let t=0,n=0,s=0;for(let r of i.vertices)t=Math.max(t,Math.abs(r.x)),n=Math.max(n,Math.abs(r.y)),s=Math.max(s,Math.abs(r.z));e=[t,n,s]}else i.radius!=null&&(e=[i.radius,i.radius,i.radius]);Nd.set(i,e)}return Nd.get(i)}function xg(i,e){if(i.shapes.length!==1)return!1;let t=gb(i.shapes[0]);if(!t)return!1;let n=e.position.x-i.position.x,s=e.position.y-i.position.y,r=e.position.z-i.position.z,o=i.quaternion,a=-o.x,l=-o.y,c=-o.z,h=2*(l*r-c*s),u=2*(c*n-a*r),f=2*(a*s-l*n),p=Math.max(0,Math.abs(n+o.w*h+(l*f-c*u))-t[0]),d=Math.max(0,Math.abs(s+o.w*u+(c*h-a*f))-t[1]),v=Math.max(0,Math.abs(r+o.w*f+(a*u-l*h))-t[2]),g=e.boundingRadius+mb;return p*p+d*d+v*v>g*g}var vb=Nt.broadphase.needBroadphaseCollision;Nt.broadphase.needBroadphaseCollision=function(i,e){return vb.call(this,i,e)&&!xg(i,e)&&!xg(e,i)};Nt.solver.iterations=ze.PHYS.solverIterations;Nt.defaultContactMaterial.friction=ze.PHYS.friction;Nt.defaultContactMaterial.restitution=ze.PHYS.restitution;var ac=new ar("item"),wg=new ar("case");Nt.addContactMaterial(new or(ac,ac,{friction:.5,restitution:.02}));Nt.addContactMaterial(new or(ac,wg,{friction:.6,restitution:0}));if(je.SLEEPING!==2)throw new Error("cannon-es Body.SLEEPING \u4E0D\u662F 2\uFF1Arender.js \u7684 BODY_SLEEPING \u8981\u8DDF\u7740\u6539");function ha(i,e,t,n,s,r){let o=new je({mass:0,material:wg,shape:new kr(new w(i,e,t))});return o.position.set(n,s,r),Nt.addBody(o),o.updateAABB(),o}function yb(){let{w:i,d:e,wall:t}=rs,n=.08;ha(i/2+t,n,e/2+t,0,-n,0);let s=3;ha(t/2,s/2,e/2+t,-(i/2+t/2),s/2-.01,0),ha(t/2,s/2,e/2+t,i/2+t/2,s/2-.01,0),ha(i/2+t,s/2,t/2,0,s/2-.01,-(e/2+t/2)),ha(i/2+t,s/2,t/2,0,s/2-.01,e/2+t/2)}yb();function Eg(i,e=!1){let t=ut[i],n=e?2:1,s,r,o;if(t.shape==="box"){let[l,c,h]=t.size;s=new kr(new w(l/2*n,c/2,h/2*n)),r={x:l/2*n,y:c/2,z:h/2*n},o=l*c*h*n*n}else if(t.shape==="sphere"){let l=t.size[0];s=new ca(l),r={x:l,y:l,z:l},o=4/3*Math.PI*l**3}else{let[l,c]=t.size;s=new ic(l*n,l*n,c,10),r={x:l*n,y:c/2,z:l*n},o=Math.PI*l*l*c*n*n}return{body:new je({mass:o,material:ac,shape:s,linearDamping:ze.ITEM.linearDamping,angularDamping:ze.ITEM.angularDamping,allowSleep:!0,sleepSpeedLimit:ze.ITEM.sleepSpeedLimit,sleepTimeLimit:ze.ITEM.sleepTimeLimit}),half:r}}var Bd=0;function Tg(){Nt.broadphase.dirty=!0,Nt.step(ze.PHYS.step)}function Ag(){Tg(),Bd++}function da(){Tg()}function Cg(){return Bd}function Rg(){Bd=0}function Pg(){Nt.time=0,Nt.stepnumber=0}function cc(i){Nt.addBody(i)}function os(i){Nt.removeBody(i)}function Ig(){return Nt.bodies.length}function hc(i){return i.sleepState===je.SLEEPING}var _b=new un,Dd=new En,Od=[],Vr=.01;function Fd(i,e,t,n){let s=_b;s.mode=t.mode,s.result=n||t.result||new is,s.skipBackfaces=!!t.skipBackfaces,s.collisionFilterMask=-1,s.collisionFilterGroup=-1,s.checkCollisionResponse=!0,s.from.copy(i),s.to.copy(e),s.callback=t.callback||(()=>{}),s.hasHit=!1,s.result.reset(),s.updateDirection(),s.getAABB(Dd);let r=Dd.lowerBound,o=Dd.upperBound;Od.length=0;for(let a of Nt.bodies){a.aabbNeedsUpdate&&a.updateAABB();let l=a.aabb;l.lowerBound.x<=o.x+Vr&&l.upperBound.x>=r.x-Vr&&l.lowerBound.y<=o.y+Vr&&l.upperBound.y>=r.y-Vr&&l.lowerBound.z<=o.z+Vr&&l.upperBound.z>=r.z-Vr&&Od.push(a)}return s.intersectBodies(Od),s.hasHit}var ss=new w,lc=new w,Li=new is,Lg=4,ua=[[0,0],[-.35,0],[.35,0],[0,-.35],[0,.35]];function Ud(i){let e=ua.map(()=>null);if(i.state!=="inCase")return e;let t=i.body;t.updateAABB();let n=t.aabb.lowerBound,s=t.aabb.upperBound,r=(n.x+s.x)/2,o=(n.z+s.z)/2,a=(s.x-n.x)/2,l=(s.z-n.z)/2;return ua.forEach(([c,h],u)=>{ss.set(r+c*a,Lg,o+h*l),lc.set(ss.x,t.position.y,ss.z),Fd(ss,lc,{mode:un.CLOSEST,skipBackfaces:!1},Li),e[u]=Li.hasHit&&Li.body!==t?{item:Li.body.userData,y:Li.hitPointWorld.y}:null}),e}var Sg=.9,xb=[[0,0],[-1,-1],[1,-1],[-1,1],[1,1],[-1,0],[1,0],[0,-1],[0,1]],Ng=[[0,0]];for(let i=0;i<8;i++)Ng.push([Math.cos(i*Math.PI/4),Math.sin(i*Math.PI/4)]);var Sb=new w;function zd(i){let e=i.body,t=ut[i.type].shape==="box"?xb:Ng,n=t.map(()=>null);return i.state!=="inCase"||(e.updateAABB(),t.forEach(([s,r],o)=>{e.pointToWorldFrame(Sb.set(s*i.half.x*Sg,0,r*i.half.z*Sg),ss),ss.y=Lg,lc.set(ss.x,e.position.y,ss.z),Fd(ss,lc,{mode:un.CLOSEST,skipBackfaces:!1},Li),n[o]=Li.hasHit&&Li.body!==e?{item:Li.body.userData,y:Li.hitPointWorld.y}:null})),n}var Mg=new w,bg=new w,oc=.02;function Mb(i){let e=[];for(let t of i.shapes)if(t.halfExtents){let n=t.halfExtents;for(let s of[-1,1])for(let r of[-1,1])for(let o of[-1,1])e.push([s*n.x,r*n.y,o*n.z])}else if(t.radius)e.push([0,-t.radius,0]);else if(t.height)for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]])e.push([n*t.radiusBottom,-t.height/2,s*t.radiusBottom]);return e.map(([t,n,s])=>i.pointToWorldFrame(new w(t,n,s))).map(t=>[t.x,t.y,t.z]).sort((t,n)=>t[1]-n[1]).slice(0,4)}function Dg(i){i.updateAABB();let e=i.aabb.lowerBound,t=i.aabb.upperBound,n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=(t.x-e.x)/2,o=(t.z-e.z)/2,a=1/0,l=ua.map(([h,u])=>[n+h*r,e.y-.001,s+u*o]);for(let h of Mb(i))l.push([h[0],h[1]-.001,h[2]]);for(let[h,u,f]of l){let p=Nt.bodies.some(v=>{if(v===i||v.collisionFilterGroup===0)return!1;v.aabbNeedsUpdate&&v.updateAABB();let g=v.aabb;return g.lowerBound.x<=h&&g.upperBound.x>=h&&g.lowerBound.y<=u&&g.upperBound.y>=u&&g.lowerBound.z<=f&&g.upperBound.z>=f}),d;if(p)d=0;else{let v=-1/0;Mg.set(h,u,f),bg.set(h,-.5,f),Fd(Mg,bg,{mode:un.ALL,skipBackfaces:!1,callback:g=>{g.body!==i&&g.hitPointWorld.y>v&&(v=g.hitPointWorld.y)}}),d=v===-1/0?0:e.y-v}d<a&&(a=d)}let c=e.x<=-rs.w/2+oc||t.x>=rs.w/2-oc||e.z<=-rs.d/2+oc||t.z>=rs.d/2-oc;return{gap:+a.toFixed(3),wall:c}}var Ni=new je({mass:0,type:je.STATIC,shape:new ca(.05),collisionFilterGroup:0,collisionFilterMask:0});Nt.addBody(Ni);var Wt={active:!1,item:null,constraint:null,planeY:0};function Og(i,e){let t=i.body;t.wakeUp(),t.allowSleep=!1;let n=t.pointToLocalFrame(new w(e.x,e.y,e.z));return Ni.position.set(e.x,e.y,e.z),Wt.constraint=new tc(t,n,Ni,new w(0,0,0),t.mass*ze.DRAG_FORCE),Nt.addConstraint(Wt.constraint),Wt.planeY=on(e.y+ze.DRAG_LIFT,.45,ze.DRAG_MAX_Y),Wt.active=!0,Wt.item=i,Wt.planeY}function kd(i,e){if(!Wt.active)return null;let t=Wt.item,n=Math.min(t.half.x,t.half.z)*.6;return Ni.position.set(on(i,-rs.w/2+n,rs.w/2-n),Wt.planeY,on(e,-rs.d/2+n,rs.d/2-n)),[Ni.position.x,Ni.position.y,Ni.position.z].map(s=>+s.toFixed(3))}function pa(){if(!Wt.active)return!1;Nt.removeConstraint(Wt.constraint);let i=Wt.item.body;return i.allowSleep=!0,i.velocity.scale(.3,i.velocity),Wt.active=!1,Wt.item=null,Wt.constraint=null,!0}function Vd(){return Wt.active}function Gr(){return Wt.item}function Bg(){return Wt.active?{itemId:Wt.item.id,planeY:+Wt.planeY.toFixed(3),target:[Ni.position.x,Ni.position.y,Ni.position.z].map(i=>+i.toFixed(3))}:null}var xv=0,_p=1,Sv=2;var Qa=1,Mv=2,Mo=3,bo=0,yn=1,ki=2,fr=0,el=1,xp=2,Sp=3,Mp=4,bv=5;var wo=100,wv=101,Ev=102,Tv=103,Av=104,Cv=200,Rv=201,Pv=202,Iv=203,Lv=204,Nv=205,Dv=206,Ov=207,Bv=208,Fv=209,Uv=210,zv=211,kv=212,Vv=213,Gv=214,bp=0,wp=1,Ep=2,Eh=3,Tp=4,Ap=5,Cp=6,Rp=7,Hv=0,Wv=1,qv=2,Vi=0,Pp=1,Ip=2,Lp=3,Np=4,Dp=5,Op=6,Bp=7;var tl=301,Eo=302,Th=303,Ah=304,Ch=1e3,Rh=1001,jv=1002,Hs=1003,Xv=1004;var nl=1005;var ni=1006,Ph=1007;var Ws=1008;var bi=1009,Yv=1010,$v=1011,il=1012,Fp=1013,qs=1014,ms=1015,Gi=1016,Up=1017,zp=1018,mr=1020,Zv=35902,Kv=35899,Jv=1021,Qv=1022,gs=1023,To=1026,js=1027,ey=1028,kp=1029,gr=1030,Vp=1031;var Gp=1033,Ih=33776,Lh=33777,Nh=33778,Dh=33779,Hp=35840,Wp=35841,qp=35842,jp=35843,Xp=36196,Yp=37492,$p=37496,Zp=37488,Kp=37489,Oh=37490,Jp=37491,Qp=37808,ef=37809,tf=37810,nf=37811,sf=37812,rf=37813,of=37814,af=37815,lf=37816,cf=37817,hf=37818,uf=37819,df=37820,pf=37821,ff=36492,mf=36494,gf=36495,vf=36283,yf=36284,Bh=36285,_f=36286;var xf=0,ty=1,vr="",wi="srgb",Fh="srgb-linear",Sf="linear",yt="srgb";var ny=512,iy=513,sy=514,Mf=515,ry=516,oy=517,bf=518,wf=519;var yr=35048;var Ef="300 es",Tf=2e3;function wb(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Eb(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function lo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ay(){let i=lo("canvas");return i.style.display="block",i}var Fg={},co=null;function Ca(...i){let e="THREE."+i.shift();co?co("log",e,...i):console.log(e,...i)}function ly(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Fe(...i){let e="THREE."+(i=ly(i)).shift();if(co)co("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ke(...i){let e="THREE."+(i=ly(i)).shift();if(co)co("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function wa(...i){let e=i.join(" ");e in Fg||(Fg[e]=!0,Fe(...i))}function cy(i,e,t){return new Promise(function(n,s){setTimeout(function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var hy={[bp]:0,[Ep]:6,[Tp]:4,[Eh]:5,[wp]:1,[Cp]:2,[Rp]:7,[Ap]:3},Fi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Ug=1234567,oo=Math.PI/180,ho=180/Math.PI;function vs(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return(mn[255&i]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[255&e]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[63&t|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[255&n]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function et(i,e,t){return Math.max(e,Math.min(t,i))}function Af(i,e){return(i%e+e)%e}function Tb(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Ab(i,e,t){return i!==e?(t-i)/(e-i):0}function Ea(i,e,t){return(1-t)*i+t*e}function Cb(i,e,t,n){return Ea(i,e,1-Math.exp(-t*n))}function Rb(i,e=1){return e-Math.abs(Af(i,2*e)-e)}function Pb(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function Ib(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function Lb(i,e){return i+Math.floor(Math.random()*(e-i+1))}function Nb(i,e){return i+Math.random()*(e-i)}function Db(i){return i*(.5-Math.random())}function Ob(i){i!==void 0&&(Ug=i);let e=Ug+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function Bb(i){return i*oo}function Fb(i){return i*ho}function Ub(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function zb(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Cf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function kb(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),h=o((e+n)/2),u=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),d=o((n-e)/2);switch(s){case"XYX":i.set(a*h,l*u,l*f,a*c);break;case"YZY":i.set(l*f,a*h,l*u,a*c);break;case"ZXZ":i.set(l*u,l*f,a*h,a*c);break;case"XZX":i.set(a*h,l*d,l*p,a*c);break;case"YXY":i.set(l*p,a*h,l*d,a*c);break;case"ZYZ":i.set(l*d,l*p,a*h,a*c);break;default:Fe("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Uh(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Rf(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Pf(i,e){if(e.constructor===Float32Array)return i;let t=Uh(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ao={DEG2RAD:oo,RAD2DEG:ho,generateUUID:vs,clamp:et,euclideanModulo:Af,mapLinear:Tb,inverseLerp:Ab,lerp:Ea,damp:Cb,pingpong:Rb,smoothstep:Pb,smootherstep:Ib,randInt:Lb,randFloat:Nb,randFloatSpread:Db,seededRandom:Ob,degToRad:Bb,radToDeg:Fb,isPowerOfTwo:Ub,ceilPowerOfTwo:zb,floorPowerOfTwo:Cf,setQuaternionFromProperEuler:kb,normalize:Pf,denormalize:Rf},Of=class Of{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Of.prototype.isVector2=!0;var de=Of,Tt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[o+0],p=r[o+1],d=r[o+2],v=r[o+3];if(u!==v||l!==f||c!==p||h!==d){let g=l*f+c*p+h*d+u*v;g<0&&(f=-f,p=-p,d=-d,v=-v,g=-g);let m=1-a;if(g<.9995){let y=Math.acos(g),_=Math.sin(y);m=Math.sin(m*y)/_,l=l*m+f*(a=Math.sin(a*y)/_),c=c*m+p*a,h=h*m+d*a,u=u*m+v*a}else{l=l*m+f*a,c=c*m+p*a,h=h*m+d*a,u=u*m+v*a;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[o],f=r[o+1],p=r[o+2],d=r[o+3];return e[t]=a*d+h*u+l*p-c*f,e[t+1]=l*d+h*f+c*u-a*p,e[t+2]=c*d+h*p+a*f-l*u,e[t+3]=h*d-a*u-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),h=a(s/2),u=a(r/2),f=l(n/2),p=l(s/2),d=l(r/2);switch(o){case"XYZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"YXZ":this._x=f*h*u+c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"ZXY":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u-f*p*d;break;case"ZYX":this._x=f*h*u-c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u+f*p*d;break;case"YZX":this._x=f*h*u+c*p*d,this._y=c*p*u+f*h*d,this._z=c*h*d-f*p*u,this._w=c*h*u-f*p*d;break;case"XZY":this._x=f*h*u-c*p*d,this._y=c*p*u-f*h*d,this._z=c*h*d+f*p*u,this._w=c*h*u+f*p*d;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10],f=n+a+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>a&&n>u){let p=2*Math.sqrt(1+n-a-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>u){let p=2*Math.sqrt(1+a-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-n*c,this._z=r*h+o*c+n*l-s*a,this._w=o*h-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Bf=class Bf{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zg.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zg.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*s-a*n),h=2*(a*t-r*s),u=2*(r*n-o*t);return this.x=t+l*c+o*u-a*h,this.y=n+l*h+a*c-r*u,this.z=s+l*u+r*h-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Gd.copy(this).projectOnVector(e),this.sub(Gd)}reflect(e){return this.sub(Gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(et(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Bf.prototype.isVector3=!0;var R=Bf,Gd=new R,zg=new Tt,Ff=class Ff{constructor(e,t,n,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c)}set(e,t,n,s,r,o,a,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=a,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],d=n[8],v=s[0],g=s[3],m=s[6],y=s[1],_=s[4],x=s[7],S=s[2],M=s[5],T=s[8];return r[0]=o*v+a*y+l*S,r[3]=o*g+a*_+l*M,r[6]=o*m+a*x+l*T,r[1]=c*v+h*y+u*S,r[4]=c*g+h*_+u*M,r[7]=c*m+h*x+u*T,r[2]=f*v+p*y+d*S,r[5]=f*g+p*_+d*M,r[8]=f*m+p*x+d*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return t*o*h-t*a*c-n*r*h+n*a*l+s*r*c-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=h*o-a*c,f=a*l-h*r,p=c*r-o*l,d=t*u+n*f+s*p;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-s*c,s*l,-s*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return wa("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Hd.makeScale(e,t)),this}rotate(e){return wa("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Hd.makeRotation(-e)),this}translate(e,t){return wa("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Hd.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ff.prototype.isMatrix3=!0;var He=Ff,Hd=new He,kg=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vg=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Vb(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,o){return this.enabled!==!1&&r!==o&&r&&o&&(this.spaces[r].transfer==="srgb"&&(s.r=ds(s.r),s.g=ds(s.g),s.b=ds(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer==="srgb"&&(s.r=ao(s.r),s.g=ao(s.g),s.b=ao(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?"linear":this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Fh]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:kg,fromXYZ:Vg,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[wi]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:kg,fromXYZ:Vg,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var at=Vb();function ds(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function ao(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var Hr,Vc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Hr===void 0&&(Hr=lo("canvas")),Hr.width=e.width,Hr.height=e.height;let s=Hr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Hr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=lo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=255*ds(r[o]/255);return n.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*ds(t[n]/255)):t[n]=ds(t[n]);return{data:t,width:e.width,height:e.height}}return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gb=0,uo=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Gb++}),this.uuid=vs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Wd(s[o].image)):r.push(Wd(s[o]))}else r=Wd(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Wd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}var Hb=0,qd=new R,vn=class i extends Fi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,s=1001,r=1006,o=1008,a=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hb++}),this.uuid=vs(),this.name="",this.source=new uo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new de(0,0),this.repeat=new de(1,1),this.center=new de(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qd).x}get height(){return this.source.getSize(qd).y}get depth(){return this.source.getSize(qd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Fe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n:Fe(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null,vn.DEFAULT_MAPPING=300,vn.DEFAULT_ANISOTROPY=1;var Uf=class Uf{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],d=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(d-g)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(d+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,x=(p+1)/2,S=(m+1)/2,M=(h+f)/4,T=(u+v)/4,P=(d+g)/4;return _>x&&_>S?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=M/n,r=T/n):x>S?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=M/s,r=P/s):S<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),n=T/r,s=P/r),this.set(n,s,r,t),this}let y=Math.sqrt((g-d)*(g-d)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(g-d)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(et(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Uf.prototype.isVector4=!0;var vt=Uf,Gc=class extends Fi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new vt(0,0,e,t),this.scissorTest=!1,this.viewport=new vt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new uo(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gn=class extends Gc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ra=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var wh=class wh{constructor(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,g)}set(e,t,n,s,r,o,a,l,c,h,u,f,p,d,v,g){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=f,m[3]=p,m[7]=d,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wh().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Wr.setFromMatrixColumn(e,0).length(),r=1/Wr.setFromMatrixColumn(e,1).length(),o=1/Wr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let f=o*h,p=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=p+d*c,t[5]=f-v*c,t[9]=-a*l,t[2]=v-f*c,t[6]=d+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f+v*a,t[4]=d*a-p,t[8]=o*c,t[1]=o*u,t[5]=o*h,t[9]=-a,t[2]=p*a-d,t[6]=v+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*h,p=l*u,d=c*h,v=c*u;t[0]=f-v*a,t[4]=-o*u,t[8]=d+p*a,t[1]=p+d*a,t[5]=o*h,t[9]=v-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*h,p=o*u,d=a*h,v=a*u;t[0]=l*h,t[4]=d*c-p,t[8]=f*c+v,t[1]=l*u,t[5]=v*c+f,t[9]=p*c-d,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=v-f*u,t[8]=d*u+p,t[1]=u,t[5]=o*h,t[9]=-a*h,t[2]=-c*h,t[6]=p*u+d,t[10]=f-v*u}else if(e.order==="XZY"){let f=o*l,p=o*c,d=a*l,v=a*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=f*u+v,t[5]=o*h,t[9]=p*u-d,t[2]=d*u-p,t[6]=a*h,t[10]=v*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Wb,e,qb)}lookAt(e,t,n){let s=this.elements;return Un.subVectors(e,t),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Ps.crossVectors(n,Un),Ps.lengthSq()===0&&(Math.abs(n.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Ps.crossVectors(n,Un)),Ps.normalize(),uc.crossVectors(Un,Ps),s[0]=Ps.x,s[4]=uc.x,s[8]=Un.x,s[1]=Ps.y,s[5]=uc.y,s[9]=Un.y,s[2]=Ps.z,s[6]=uc.z,s[10]=Un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],d=n[2],v=n[6],g=n[10],m=n[14],y=n[3],_=n[7],x=n[11],S=n[15],M=s[0],T=s[4],P=s[8],L=s[12],A=s[1],q=s[5],B=s[9],D=s[13],z=s[2],k=s[6],F=s[10],U=s[14],V=s[3],J=s[7],Z=s[11],pe=s[15];return r[0]=o*M+a*A+l*z+c*V,r[4]=o*T+a*q+l*k+c*J,r[8]=o*P+a*B+l*F+c*Z,r[12]=o*L+a*D+l*U+c*pe,r[1]=h*M+u*A+f*z+p*V,r[5]=h*T+u*q+f*k+p*J,r[9]=h*P+u*B+f*F+p*Z,r[13]=h*L+u*D+f*U+p*pe,r[2]=d*M+v*A+g*z+m*V,r[6]=d*T+v*q+g*k+m*J,r[10]=d*P+v*B+g*F+m*Z,r[14]=d*L+v*D+g*U+m*pe,r[3]=y*M+_*A+x*z+S*V,r[7]=y*T+_*q+x*k+S*J,r[11]=y*P+_*B+x*F+S*Z,r[15]=y*L+_*D+x*U+S*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],h=e[2],u=e[6],f=e[10],p=e[14],d=e[3],v=e[7],g=e[11],m=e[15],y=l*p-c*f,_=a*p-c*u,x=a*f-l*u,S=o*p-c*h,M=o*f-l*h,T=o*u-a*h;return t*(v*y-g*_+m*x)-n*(d*y-g*S+m*M)+s*(d*_-v*S+m*T)-r*(d*x-v*M+g*T)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],c=e[6],h=e[10];return t*(o*h-a*c)-n*(r*h-a*l)+s*(r*c-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],h=e[8],u=e[9],f=e[10],p=e[11],d=e[12],v=e[13],g=e[14],m=e[15],y=t*a-n*o,_=t*l-s*o,x=t*c-r*o,S=n*l-s*a,M=n*c-r*a,T=s*c-r*l,P=h*v-u*d,L=h*g-f*d,A=h*m-p*d,q=u*g-f*v,B=u*m-p*v,D=f*m-p*g,z=y*D-_*B+x*q+S*A-M*L+T*P;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return e[0]=(a*D-l*B+c*q)*k,e[1]=(s*B-n*D-r*q)*k,e[2]=(v*T-g*M+m*S)*k,e[3]=(f*M-u*T-p*S)*k,e[4]=(l*A-o*D-c*L)*k,e[5]=(t*D-s*A+r*L)*k,e[6]=(g*x-d*T-m*_)*k,e[7]=(h*T-f*x+p*_)*k,e[8]=(o*B-a*A+c*P)*k,e[9]=(n*A-t*B-r*P)*k,e[10]=(d*M-v*x+m*y)*k,e[11]=(u*x-h*M-p*y)*k,e[12]=(a*L-o*q-l*P)*k,e[13]=(t*q-n*L+s*P)*k,e[14]=(v*_-d*S-g*y)*k,e[15]=(h*S-u*_+f*y)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,h=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+n,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,h=o+o,u=a+a,f=r*c,p=r*h,d=r*u,v=o*h,g=o*u,m=a*u,y=l*c,_=l*h,x=l*u,S=n.x,M=n.y,T=n.z;return s[0]=(1-(v+m))*S,s[1]=(p+x)*S,s[2]=(d-_)*S,s[3]=0,s[4]=(p-x)*M,s[5]=(1-(f+m))*M,s[6]=(g+y)*M,s[7]=0,s[8]=(d+_)*T,s[9]=(g-y)*T,s[10]=(1-(f+v))*T,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=Wr.set(s[0],s[1],s[2]).length(),a=Wr.set(s[4],s[5],s[6]).length(),l=Wr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),vi.copy(this);let c=1/o,h=1/a,u=1/l;return vi.elements[0]*=c,vi.elements[1]*=c,vi.elements[2]*=c,vi.elements[4]*=h,vi.elements[5]*=h,vi.elements[6]*=h,vi.elements[8]*=u,vi.elements[9]*=u,vi.elements[10]*=u,t.setFromRotationMatrix(vi),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),f=(t+e)/(t-e),p=(n+s)/(n-s),d,v;if(l)d=r/(o-r),v=o*r/(o-r);else if(a===2e3)d=-(o+r)/(o-r),v=-2*o*r/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);d=-o/(o-r),v=-o*r/(o-r)}return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),f=-(t+e)/(t-e),p=-(n+s)/(n-s),d,v;if(l)d=1/(o-r),v=o/(o-r);else if(a===2e3)d=-2/(o-r),v=-(o+r)/(o-r);else{if(a!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);d=-1/(o-r),v=-r/(o-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};wh.prototype.isMatrix4=!0;var Ge=wh,Wr=new R,vi=new Ge,Wb=new R(0,0,0),qb=new R(1,1,1),Ps=new R,uc=new R,Un=new R,Gg=new Ge,Hg=new Tt,Hn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Gg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gg,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Hg.setFromEuler(this),this.setFromQuaternion(Hg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Hn.DEFAULT_ORDER="XYZ";var po=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},jb=0,Wg=new R,qr=new Tt,as=new Ge,dc=new R,fa=new R,Xb=new R,Yb=new Tt,qg=new R(1,0,0),jg=new R(0,1,0),Xg=new R(0,0,1),Yg={type:"added"},$b={type:"removed"},jr={type:"childadded",child:null},jd={type:"childremoved",child:null},Vn=class i extends Fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:jb++}),this.uuid=vs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new R,t=new Hn,n=new Tt,s=new R(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new He}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new po,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.multiply(qr),this}rotateOnWorldAxis(e,t){return qr.setFromAxisAngle(e,t),this.quaternion.premultiply(qr),this}rotateX(e){return this.rotateOnAxis(qg,e)}rotateY(e){return this.rotateOnAxis(jg,e)}rotateZ(e){return this.rotateOnAxis(Xg,e)}translateOnAxis(e,t){return Wg.copy(e).applyQuaternion(this.quaternion),this.position.add(Wg.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(qg,e)}translateY(e){return this.translateOnAxis(jg,e)}translateZ(e){return this.translateOnAxis(Xg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?dc.copy(e):dc.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),fa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(fa,dc,this.up):as.lookAt(dc,fa,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),qr.setFromRotationMatrix(as),this.quaternion.premultiply(qr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ke("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yg),jr.child=e,this.dispatchEvent(jr),jr.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($b),jd.child=e,this.dispatchEvent(jd),jd.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yg),jr.child=e,this.dispatchEvent(jr),jr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,e,Xb),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fa,Yb,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),h=o(e.images),u=o(e.shapes),f=o(e.skeletons),p=o(e.animations),d=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),d.length>0&&(n.nodes=d)}return n.object=s,n;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Vn.DEFAULT_UP=new R(0,1,0),Vn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Vn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xi=class extends Vn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zb={type:"move"},fo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let g=t.getJointPose(v,n),m=this._getHandJoint(c,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,d=.005;c.inputState.pinching&&f>p+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zb)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},uy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Is={h:0,s:0,l:0},pc={h:0,s:0,l:0};function Xd(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var Xe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=at.workingColorSpace){return this.r=e,this.g=t,this.b=n,at.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=at.workingColorSpace){if(e=Af(e,1),t=et(t,0,1),n=et(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Xd(o,r,e+1/3),this.g=Xd(o,r,e),this.b=Xd(o,r,e-1/3)}return at.colorSpaceToWorking(this,s),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Fe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=uy[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ds(e.r),this.g=ds(e.g),this.b=ds(e.b),this}copyLinearToSRGB(e){return this.r=ao(e.r),this.g=ao(e.g),this.b=ao(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return at.workingToColorSpace(gn.copy(this),e),65536*Math.round(et(255*gn.r,0,255))+256*Math.round(et(255*gn.g,0,255))+Math.round(et(255*gn.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let u=o-a;switch(c=h<=.5?u/(o+a):u/(2-o-a),o){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e="srgb"){at.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*s)})`}offsetHSL(e,t,n){return this.getHSL(Is),this.setHSL(Is.h+e,Is.s+t,Is.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Is),e.getHSL(pc);let n=Ea(Is.h,pc.h,t),s=Ea(Is.s,pc.s,t),r=Ea(Is.l,pc.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Xe;Xe.NAMES=uy;var Pa=class extends Vn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Hn,this.environmentIntensity=1,this.environmentRotation=new Hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},yi=new R,ls=new R,Yd=new R,cs=new R,Xr=new R,Yr=new R,$g=new R,$d=new R,Zd=new R,Kd=new R,Jd=new vt,Qd=new vt,ep=new vt,Oi=class i{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),yi.subVectors(e,t),s.cross(yi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){yi.subVectors(s,t),ls.subVectors(n,t),Yd.subVectors(e,t);let o=yi.dot(yi),a=yi.dot(ls),l=yi.dot(Yd),c=ls.dot(ls),h=ls.dot(Yd),u=o*c-a*a;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-a*h)*f,d=(o*h-a*l)*f;return r.set(1-p-d,d,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,cs)!==null&&cs.x>=0&&cs.y>=0&&cs.x+cs.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,cs)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,cs.x),l.addScaledVector(o,cs.y),l.addScaledVector(a,cs.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Jd.setScalar(0),Qd.setScalar(0),ep.setScalar(0),Jd.fromBufferAttribute(e,t),Qd.fromBufferAttribute(e,n),ep.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Jd,r.x),o.addScaledVector(Qd,r.y),o.addScaledVector(ep,r.z),o}static isFrontFacing(e,t,n,s){return yi.subVectors(n,t),ls.subVectors(e,t),yi.cross(ls).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return yi.subVectors(this.c,this.b),ls.subVectors(this.a,this.b),.5*yi.cross(ls).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Xr.subVectors(s,n),Yr.subVectors(r,n),$d.subVectors(e,n);let l=Xr.dot($d),c=Yr.dot($d);if(l<=0&&c<=0)return t.copy(n);Zd.subVectors(e,s);let h=Xr.dot(Zd),u=Yr.dot(Zd);if(h>=0&&u<=h)return t.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),t.copy(n).addScaledVector(Xr,o);Kd.subVectors(e,r);let p=Xr.dot(Kd),d=Yr.dot(Kd);if(d>=0&&p<=d)return t.copy(r);let v=p*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(n).addScaledVector(Yr,a);let g=h*d-p*u;if(g<=0&&u-h>=0&&p-d>=0)return $g.subVectors(r,s),a=(u-h)/(u-h+(p-d)),t.copy(s).addScaledVector($g,a);let m=1/(g+v+f);return o=v*m,a=f*m,t.copy(n).addScaledVector(Xr,o).addScaledVector(Yr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},In=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(_i.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(_i.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=_i.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,_i):_i.fromBufferAttribute(r,o),_i.applyMatrix4(e.matrixWorld),this.expandByPoint(_i);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fc.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fc.copy(n.boundingBox)),fc.applyMatrix4(e.matrixWorld),this.union(fc)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_i),_i.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ma),mc.subVectors(this.max,ma),$r.subVectors(e.a,ma),Zr.subVectors(e.b,ma),Kr.subVectors(e.c,ma),Ls.subVectors(Zr,$r),Ns.subVectors(Kr,Zr),lr.subVectors($r,Kr);let t=[0,-Ls.z,Ls.y,0,-Ns.z,Ns.y,0,-lr.z,lr.y,Ls.z,0,-Ls.x,Ns.z,0,-Ns.x,lr.z,0,-lr.x,-Ls.y,Ls.x,0,-Ns.y,Ns.x,0,-lr.y,lr.x,0];return!!tp(t,$r,Zr,Kr,mc)&&(t=[1,0,0,0,1,0,0,0,1],!!tp(t,$r,Zr,Kr,mc)&&(gc.crossVectors(Ls,Ns),t=[gc.x,gc.y,gc.z],tp(t,$r,Zr,Kr,mc)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_i).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(_i).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new R,new R,new R,new R,new R,new R,new R,new R],_i=new R,fc=new In,$r=new R,Zr=new R,Kr=new R,Ls=new R,Ns=new R,lr=new R,ma=new R,mc=new R,gc=new R,cr=new R;function tp(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){cr.fromArray(i,r);let a=s.x*Math.abs(cr.x)+s.y*Math.abs(cr.y)+s.z*Math.abs(cr.z),l=e.dot(cr),c=t.dot(cr),h=n.dot(cr);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var KI=Kb();function Kb(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,s[l]=24,s[256|l]=24):(n[l]=31744,n[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),a=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)o[l]=l<<23;o[31]=1199570944,o[32]=2147483648;for(let l=33;l<63;++l)o[l]=2147483648+(l-32<<23);o[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(a[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:a}}var qt=new R,vc=new de,Jb=0,Jn=class extends Fi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Jb++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?Uh(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vc.fromBufferAttribute(this,t),vc.applyMatrix3(e),this.setXY(t,vc.x,vc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix3(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyMatrix4(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.applyNormalMatrix(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)qt.fromBufferAttribute(this,t),qt.transformDirection(e),this.setXYZ(t,qt.x,qt.y,qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rf(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.array)}};var Ia=class extends Jn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var La=class extends Jn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var De=class extends Jn{constructor(e,t,n){super(new Float32Array(e),t,n)}},Qb=new In,ga=new R,np=new R,Qn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Qb.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ga.subVectors(e,this.center);let t=ga.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=.5*(n-this.radius);this.center.addScaledVector(ga,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(np.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ga.copy(e.center).add(np)),this.expandByPoint(ga.copy(e.center).sub(np))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ew=0,Kn=new Ge,ip=new Vn,Jr=new R,zn=new In,va=new In,an=new R,bt=class i extends Fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ew++}),this.uuid=vs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(wb(e)?La:Ia)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new He().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,t,n){return Kn.makeTranslation(e,t,n),this.applyMatrix4(Kn),this}scale(e,t,n){return Kn.makeScale(e,t,n),this.applyMatrix4(Kn),this}lookAt(e){return ip.lookAt(e),ip.updateMatrix(),this.applyMatrix4(ip.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Jr).negate(),this.translate(Jr.x,Jr.y,Jr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new De(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new In);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new R,1/0);if(e){let n=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];va.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(zn.min,va.min),zn.expandByPoint(an),an.addVectors(zn.max,va.max),zn.expandByPoint(an)):(zn.expandByPoint(va.min),zn.expandByPoint(va.max))}zn.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)an.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(an));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)an.fromBufferAttribute(a,c),l&&(Jr.fromBufferAttribute(e,c),an.add(Jr)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");o!==void 0&&o.count===n.count||(o=new Jn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(n.count);for(let L=0;L<n.count;L++)a[L]=new R,l[L]=new R;let h=new R,u=new R,f=new R,p=new de,d=new de,v=new de,g=new R,m=new R;function y(L,A,q){c[L]=c[A]=c[q]=1,h.fromBufferAttribute(n,L),u.fromBufferAttribute(n,A),f.fromBufferAttribute(n,q),p.fromBufferAttribute(r,L),d.fromBufferAttribute(r,A),v.fromBufferAttribute(r,q),u.sub(h),f.sub(h),d.sub(p),v.sub(p);let B=1/(d.x*v.y-v.x*d.y);isFinite(B)&&(g.copy(u).multiplyScalar(v.y).addScaledVector(f,-d.y).multiplyScalar(B),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-v.x).multiplyScalar(B),a[L].add(g),a[A].add(g),a[q].add(g),l[L].add(m),l[A].add(m),l[q].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let L=0,A=_.length;L<A;++L){let q=_[L],B=q.start;for(let D=B,z=B+q.count;D<z;D+=3)y(e.getX(D+0),e.getX(D+1),e.getX(D+2))}let x=new R,S=new R,M=new R,T=new R;function P(L){M.fromBufferAttribute(s,L),T.copy(M);let A=a[L];x.copy(A),x.sub(M.multiplyScalar(M.dot(A))).normalize(),S.crossVectors(T,A);let q=S.dot(l[L])<0?-1:1;o.setXYZW(L,x.x,x.y,x.z,q)}for(let L=0,A=n.count;L<A;++L)c[L]&&P(L);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Jn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new R,r=new R,o=new R,a=new R,l=new R,c=new R,h=new R,u=new R;if(e)for(let f=0,p=e.count;f<p;f+=3){let d=e.getX(f+0),v=e.getX(f+1),g=e.getX(f+2);s.fromBufferAttribute(t,d),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,g),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,g),a.add(h),l.add(h),c.add(h),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,h=a.itemSize,u=a.normalized,f=new c.constructor(l.length*h),p=0,d=0;for(let v=0,g=l.length;v<g;v++){p=a.isInterleavedBufferAttribute?l[v]*a.data.stride+a.offset:l[v]*h;for(let m=0;m<h;m++)f[d++]=c[p++]}return new Jn(f,h,u)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=e(s[a],n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,u=c.length;h<u;h++){let f=e(c[h],n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wc=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=vs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Zg(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Zg(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=vs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Tn=new R,Na=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Uh(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyMatrix4(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.applyNormalMatrix(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Tn.fromBufferAttribute(this,t),Tn.transformDirection(e),this.setXYZ(t,Tn.x,Tn.y,Tn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Ca("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Jn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Ca("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Rf(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Pf(e,this.data.array)}},sp=new R,tw=new R,nw=new He,Pn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=sp.subVectors(n,t).cross(tw.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(sp),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||nw.getNormalMatrix(e),s=this.coplanarPoint(sp).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Qr,iw=0,ps=class extends Fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:iw++}),this.uuid=vs(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xe(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Fe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n:Fe(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Xe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Pn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new de().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new de().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},mo=class extends ps{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ya=new R,eo=new R,to=new R,no=new de,_a=new de,dy=new Ge,yc=new R,xa=new R,_c=new R,Kg=new de,rp=new de,Jg=new de,Da=class extends Vn{constructor(e=new mo){if(super(),this.isSprite=!0,this.type="Sprite",Qr===void 0){Qr=new bt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Wc(t,5);Qr.setIndex([0,1,2,0,2,3]),Qr.setAttribute("position",new Na(n,3,0,!1)),Qr.setAttribute("uv",new Na(n,2,3,!1))}this.geometry=Qr,this.material=e,this.center=new de(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),eo.setFromMatrixScale(this.matrixWorld),dy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),to.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&eo.multiplyScalar(-to.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;xc(yc.set(-.5,-.5,0),to,o,eo,s,r),xc(xa.set(.5,-.5,0),to,o,eo,s,r),xc(_c.set(.5,.5,0),to,o,eo,s,r),Kg.set(0,0),rp.set(1,0),Jg.set(1,1);let a=e.ray.intersectTriangle(yc,xa,_c,!1,ya);if(a===null&&(xc(xa.set(-.5,.5,0),to,o,eo,s,r),rp.set(0,1),a=e.ray.intersectTriangle(yc,_c,xa,!1,ya),a===null))return;let l=e.ray.origin.distanceTo(ya);l<e.near||l>e.far||t.push({distance:l,point:ya.clone(),uv:Oi.getInterpolation(ya,yc,xa,_c,Kg,rp,Jg,new de),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function xc(i,e,t,n,s,r){no.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(_a.x=r*no.x-s*no.y,_a.y=s*no.x+r*no.y):_a.copy(no),i.copy(e),i.x+=_a.x,i.y+=_a.y,i.applyMatrix4(dy)}var JI=new R,QI=new R;var us=new R,op=new R,Sc=new R,Mc=new R,Fs=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){op.copy(e).add(t).multiplyScalar(.5),Sc.copy(t).sub(e).normalize(),Mc.copy(this.origin).sub(op);let r=.5*e.distanceTo(t),o=-this.direction.dot(Sc),a=Mc.dot(this.direction),l=-Mc.dot(Sc),c=Mc.lengthSq(),h=Math.abs(1-o*o),u,f,p,d;if(h>0)if(u=o*l-a,f=o*a-l,d=r*h,u>=0)if(f>=-d)if(f<=d){let v=1/h;u*=v,f*=v,p=u*(u+o*f+2*a)+f*(o*u+f+2*l)+c}else f=r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;else f<=-d?(u=Math.max(0,-(-o*r+a)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=d?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(o*r+a)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=o>0?-r:r,u=Math.max(0,-(o*f+a)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(op).addScaledVector(Sc,f),p}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(e.min.x-f.x)*c,s=(e.max.x-f.x)*c):(n=(e.max.x-f.x)*c,s=(e.min.x-f.x)*c),h>=0?(r=(e.min.y-f.y)*h,o=(e.max.y-f.y)*h):(r=(e.max.y-f.y)*h,o=(e.min.y-f.y)*h),n>o||r>s?null:((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(a=(e.min.z-f.z)*u,l=(e.max.z-f.z)*u):(a=(e.max.z-f.z)*u,l=(e.min.z-f.z)*u),n>l||a>s?null:((a>n||n!=n)&&(n=a),(l<s||s!=s)&&(s=l),s<0?null:this.at(n>=0?n:s,t)))}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,u=e.x-o.x,f=e.y-o.y,p=e.z-o.z,d=t.x-o.x,v=t.y-o.y,g=t.z-o.z,m=n.x-o.x,y=n.y-o.y,_=n.z-o.z,x=Math.abs(l),S=Math.abs(c),M=Math.abs(h),T,P,L,A,q,B,D,z,k,F,U,V;if(x>=S&&x>=M?(L=l,B=u,k=d,V=m,l>=0?(T=c,P=h,A=f,q=p,D=v,z=g,F=y,U=_):(T=h,P=c,A=p,q=f,D=g,z=v,F=_,U=y)):S>=M?(L=c,B=f,k=v,V=y,c>=0?(T=h,P=l,A=p,q=u,D=g,z=d,F=_,U=m):(T=l,P=h,A=u,q=p,D=d,z=g,F=m,U=_)):(L=h,B=p,k=g,V=_,h>=0?(T=l,P=c,A=u,q=f,D=d,z=v,F=m,U=y):(T=c,P=l,A=f,q=u,D=v,z=d,F=y,U=m)),L===0)return null;let J=T/L,Z=P/L,pe=A-J*B,H=q-Z*B,ue=D-J*k,fe=z-Z*k,ae=F-J*V,me=U-Z*V,ce=ae*fe-me*ue,xe=pe*me-H*ae,ye=ue*H-fe*pe;if(s){if(ce<0||xe<0||ye<0)return null}else if((ce<0||xe<0||ye<0)&&(ce>0||xe>0||ye>0))return null;let ne=ce+xe+ye;if(ne===0)return null;let $=1/L*(ce*B+xe*k+ye*V);return(ne>0?$<0:$>0)?null:this.at($/ne,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ln=class extends ps{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Hn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Qg=new Ge,hr=new Fs,bc=new Qn,ev=new R,wc=new R,Ec=new R,Tc=new R,ap=new R,Ac=new R,tv=new R,Cc=new R,zt=class extends Vn{constructor(e=new bt,t=new ln){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let o=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Ac.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],u=r[l];h!==0&&(ap.fromBufferAttribute(u,e),o?Ac.addScaledVector(ap,h):Ac.addScaledVector(ap.sub(t),h))}t.add(Ac)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),hr.copy(e.ray).recast(e.near),bc.containsPoint(hr.origin)===!1&&(hr.intersectSphere(bc,ev)===null||hr.origin.distanceToSquared(ev)>(e.far-e.near)**2))return;Qg.copy(r).invert(),hr.copy(e.ray).applyMatrix4(Qg),n.boundingBox!==null&&hr.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,hr)}}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=o[g.materialIndex];for(let y=Math.max(g.start,p.start),_=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));y<_;y+=3)s=Rc(this,m,e,n,c,h,u,a.getX(y),a.getX(y+1),a.getX(y+2)),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);d<v;d+=3)s=Rc(this,o,e,n,c,h,u,a.getX(d),a.getX(d+1),a.getX(d+2)),s&&(s.faceIndex=Math.floor(d/3),t.push(s));else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=f.length;d<v;d++){let g=f[d],m=o[g.materialIndex];for(let y=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));y<_;y+=3)s=Rc(this,m,e,n,c,h,u,y,y+1,y+2),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,t.push(s))}else for(let d=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);d<v;d+=3)s=Rc(this,o,e,n,c,h,u,d,d+1,d+2),s&&(s.faceIndex=Math.floor(d/3),t.push(s))}};function sw(i,e,t,n,s,r,o,a){let l;if(l=e.side===1?n.intersectTriangle(o,r,s,!0,a):n.intersectTriangle(s,r,o,e.side===0,a),l===null)return null;Cc.copy(a),Cc.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cc);return c<t.near||c>t.far?null:{distance:c,point:Cc.clone(),object:i}}function Rc(i,e,t,n,s,r,o,a,l,c){i.getVertexPosition(a,wc),i.getVertexPosition(l,Ec),i.getVertexPosition(c,Tc);let h=sw(i,e,t,n,wc,Ec,Tc,tv);if(h){let u=new R;Oi.getBarycoord(tv,wc,Ec,Tc,u),s&&(h.uv=Oi.getInterpolatedAttribute(s,a,l,c,u,new de)),r&&(h.uv1=Oi.getInterpolatedAttribute(r,a,l,c,u,new de)),o&&(h.normal=Oi.getInterpolatedAttribute(o,a,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new R,materialIndex:0};Oi.getNormal(wc,Ec,Tc,f.normal),h.face=f,h.barycoord=u}return h}var e3=new vt,t3=new vt,n3=new vt,i3=new vt,s3=new Ge,r3=new R,o3=new Qn,a3=new Ge,l3=new Fs;var Oa=class extends vn{constructor(e=null,t=1,n=1,s,r,o,a,l,c=1003,h=1003,u,f){super(null,o,a,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},c3=new Ge,h3=new Ge;var Ba=class extends Jn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},io=new Ge,nv=new Ge,Pc=[],iv=new In,rw=new Ge,Sa=new zt,Ma=new Qn,Si=class extends zt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ba(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,rw)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new In),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,io),iv.copy(e.boundingBox).applyMatrix4(io),this.boundingBox.union(iv)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Qn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,io),Ma.copy(e.boundingSphere).applyMatrix4(io),this.boundingSphere.union(Ma)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let o=0;o<n.length;o++)n[o]=s[r+o]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Sa.geometry=this.geometry,Sa.material=this.material,Sa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ma.copy(this.boundingSphere),Ma.applyMatrix4(n),e.ray.intersectsSphere(Ma)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,io),nv.multiplyMatrices(n,io),Sa.matrixWorld=nv,Sa.raycast(e,Pc);for(let o=0,a=Pc.length;o<a;o++){let l=Pc[o];l.instanceId=r,l.object=this,t.push(l)}Pc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ba(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Oa(new Float32Array(s*this.count),s,this.count,1028,1015));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ur=new Qn,ow=new de(.5,.5),Ic=new R,Us=class{constructor(e=new Pn,t=new Pn,n=new Pn,s=new Pn,r=new Pn,o=new Pn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],u=r[5],f=r[6],p=r[7],d=r[8],v=r[9],g=r[10],m=r[11],y=r[12],_=r[13],x=r[14],S=r[15];if(s[0].setComponents(c-o,p-h,m-d,S-y).normalize(),s[1].setComponents(c+o,p+h,m+d,S+y).normalize(),s[2].setComponents(c+a,p+u,m+v,S+_).normalize(),s[3].setComponents(c-a,p-u,m-v,S-_).normalize(),n)s[4].setComponents(l,f,g,x).normalize(),s[5].setComponents(c-l,p-f,m-g,S-x).normalize();else if(s[4].setComponents(c-l,p-f,m-g,S-x).normalize(),t===2e3)s[5].setComponents(c+l,p+f,m+g,S+x).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(l,f,g,x).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ur.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ur.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ur)}intersectsSprite(e){ur.center.set(0,0,0);let t=ow.distanceTo(e.center);return ur.radius=.7071067811865476+t,ur.applyMatrix4(e.matrixWorld),this.intersectsSphere(ur)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Ic.x=s.normal.x>0?e.max.x:e.min.x,Ic.y=s.normal.y>0?e.max.y:e.min.y,Ic.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ic)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},sv=new Ge,Fa=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];sv.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Us),n[s].setFromProjectionMatrix(sv,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var dp=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,o=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let a=r[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=n,a.index=s}reset(){this.list.length=0,this.index=0}},u3=new Ge,d3=new Xe(1,1,1),p3=new Us,f3=new Fa,m3=new In,g3=new Qn,v3=new R,y3=new R,_3=new R,x3=new R,S3=new dp,M3=new zt;var b3=new R,w3=new R,E3=new Ge,T3=new Fs,A3=new Qn,C3=new R,R3=new R;var P3=new R,I3=new R;var L3=new Ge,N3=new Fs,D3=new Qn,O3=new R;var Ua=class extends vn{constructor(e=[],t=301,n,s,r,o,a,l,c,h){super(e,t,n,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ui=class extends vn{constructor(e,t,n,s,r,o,a,l,c){super(e,t,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var fs=class extends vn{constructor(e,t,n=1014,s,r,o,a=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},s,r,o,a,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new uo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},za=class extends fs{constructor(e,t=1014,n=301,s,r,o=1003,a=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,o,a,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ka=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ei=class i extends bt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],u=[],f=0,p=0;function d(v,g,m,y,_,x,S,M,T,P,L){let A=x/T,q=S/P,B=x/2,D=S/2,z=M/2,k=T+1,F=P+1,U=0,V=0,J=new R;for(let Z=0;Z<F;Z++){let pe=Z*q-D;for(let H=0;H<k;H++){let ue=H*A-B;J[v]=ue*y,J[g]=pe*_,J[m]=z,c.push(J.x,J.y,J.z),J[v]=0,J[g]=0,J[m]=M>0?1:-1,h.push(J.x,J.y,J.z),u.push(H/T),u.push(1-Z/P),U+=1}}for(let Z=0;Z<P;Z++)for(let pe=0;pe<T;pe++){let H=f+pe+k*Z,ue=f+pe+k*(Z+1),fe=f+(pe+1)+k*(Z+1),ae=f+(pe+1)+k*Z;l.push(H,ue,ae),l.push(ue,fe,ae),V+=6}a.addGroup(p,V,L),p+=V,f+=U}d("z","y","x",-1,-1,n,t,e,o,r,0),d("z","y","x",1,-1,n,t,-e,o,r,1),d("x","z","y",1,1,e,n,t,s,o,2),d("x","z","y",1,-1,e,n,-t,s,o,3),d("x","y","z",1,-1,e,t,n,s,r,4),d("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},qc=class i extends bt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let o=[],a=[],l=[],c=[],h=t/2,u=Math.PI/2*e,f=t,p=2*u+f,d=2*n+r,v=s+1,g=new R,m=new R;for(let y=0;y<=d;y++){let _=0,x=0,S=0,M=0;if(y<=n){let L=y/n,A=L*Math.PI/2;x=-h-e*Math.cos(A),S=e*Math.sin(A),M=-e*Math.cos(A),_=L*u}else if(y<=n+r){let L=(y-n)/r;x=L*t-h,S=e,M=0,_=u+L*f}else{let L=(y-n-r)/n,A=L*Math.PI/2;x=h+e*Math.sin(A),S=e*Math.cos(A),M=e*Math.sin(A),_=u+f+L*u}let T=Math.max(0,Math.min(1,_/p)),P=0;y===0?P=.5/s:y===d&&(P=-.5/s);for(let L=0;L<=s;L++){let A=L/s,q=A*Math.PI*2,B=Math.sin(q),D=Math.cos(q);m.x=-S*D,m.y=x,m.z=S*B,a.push(m.x,m.y,m.z),g.set(-S*D,M,S*B),g.normalize(),l.push(g.x,g.y,g.z),c.push(A+P,T)}if(y>0){let L=(y-1)*v;for(let A=0;A<s;A++){let q=L+A,B=L+A+1,D=y*v+A,z=y*v+A+1;o.push(q,B,D),o.push(B,z,D)}}}this.setIndex(o),this.setAttribute("position",new De(a,3)),this.setAttribute("normal",new De(l,3)),this.setAttribute("uv",new De(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},dr=class i extends bt{constructor(e=1,t=32,n=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,h=new de;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let u=0,f=3;u<=t;u++,f+=3){let p=n+u/t*s;c.x=e*Math.cos(p),c.y=e*Math.sin(p),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[f]/e+1)/2,h.y=(o[f+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("normal",new De(a,3)),this.setAttribute("uv",new De(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Cn=class i extends bt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],d=0,v=[],g=n/2,m=0;function y(_){let x=d,S=new de,M=new R,T=0,P=_===!0?e:t,L=_===!0?1:-1;for(let q=1;q<=s;q++)u.push(0,g*L,0),f.push(0,L,0),p.push(.5,.5),d++;let A=d;for(let q=0;q<=s;q++){let B=q/s*l+a,D=Math.cos(B),z=Math.sin(B);M.x=P*z,M.y=g*L,M.z=P*D,u.push(M.x,M.y,M.z),f.push(0,L,0),S.x=.5*D+.5,S.y=.5*z*L+.5,p.push(S.x,S.y),d++}for(let q=0;q<s;q++){let B=x+q,D=A+q;_===!0?h.push(D,D+1,B):h.push(D+1,D,B),T+=3}c.addGroup(m,T,_===!0?1:2),m+=T}(function(){let _=new R,x=new R,S=0,M=(t-e)/n;for(let T=0;T<=r;T++){let P=[],L=T/r,A=L*(t-e)+e;for(let q=0;q<=s;q++){let B=q/s,D=B*l+a,z=Math.sin(D),k=Math.cos(D);x.x=A*z,x.y=-L*n+g,x.z=A*k,u.push(x.x,x.y,x.z),_.set(z,M,k).normalize(),f.push(_.x,_.y,_.z),p.push(B,1-L),P.push(d++)}v.push(P)}for(let T=0;T<s;T++)for(let P=0;P<r;P++){let L=v[P][T],A=v[P+1][T],q=v[P+1][T+1],B=v[P][T+1];(e>0||P!==0)&&(h.push(L,A,B),S+=3),(t>0||P!==r-1)&&(h.push(A,q,B),S+=3)}c.addGroup(m,S,0),m+=S})(),o===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},jc=class i extends Cn{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=2*Math.PI){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},zs=class i extends bt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],o=[];function a(p,d,v,g){let m=g+1,y=[];for(let _=0;_<=m;_++){y[_]=[];let x=p.clone().lerp(v,_/m),S=d.clone().lerp(v,_/m),M=m-_;for(let T=0;T<=M;T++)y[_][T]=T===0&&_===m?x:x.clone().lerp(S,T/M)}for(let _=0;_<m;_++)for(let x=0;x<2*(m-_)-1;x++){let S=Math.floor(x/2);x%2==0?(l(y[_][S+1]),l(y[_+1][S]),l(y[_][S])):(l(y[_][S+1]),l(y[_+1][S+1]),l(y[_+1][S]))}}function l(p){r.push(p.x,p.y,p.z)}function c(p,d){let v=3*p;d.x=e[v+0],d.y=e[v+1],d.z=e[v+2]}function h(p,d,v,g){g<0&&p.x===1&&(o[d]=p.x-1),v.x===0&&v.z===0&&(o[d]=g/2/Math.PI+.5)}function u(p){return Math.atan2(p.z,-p.x)}function f(p){return Math.atan2(-p.y,Math.sqrt(p.x*p.x+p.z*p.z))}(function(p){let d=new R,v=new R,g=new R;for(let m=0;m<t.length;m+=3)c(t[m+0],d),c(t[m+1],v),c(t[m+2],g),a(d,v,g,p)})(s),(function(p){let d=new R;for(let v=0;v<r.length;v+=3)d.x=r[v+0],d.y=r[v+1],d.z=r[v+2],d.normalize().multiplyScalar(p),r[v+0]=d.x,r[v+1]=d.y,r[v+2]=d.z})(n),(function(){let p=new R;for(let d=0;d<r.length;d+=3){p.x=r[d+0],p.y=r[d+1],p.z=r[d+2];let v=u(p)/2/Math.PI+.5,g=f(p)/Math.PI+.5;o.push(v,1-g)}(function(){let d=new R,v=new R,g=new R,m=new R,y=new de,_=new de,x=new de;for(let S=0,M=0;S<r.length;S+=9,M+=6){d.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),g.set(r[S+6],r[S+7],r[S+8]),y.set(o[M+0],o[M+1]),_.set(o[M+2],o[M+3]),x.set(o[M+4],o[M+5]),m.copy(d).add(v).add(g).divideScalar(3);let T=u(m);h(y,M+0,d,T),h(_,M+2,v,T),h(x,M+4,g,T)}})(),(function(){for(let d=0;d<o.length;d+=6){let v=o[d+0],g=o[d+2],m=o[d+4],y=Math.max(v,g,m),_=Math.min(v,g,m);y>.9&&_<.1&&(v<.2&&(o[d+0]+=1),g<.2&&(o[d+2]+=1),m<.2&&(o[d+4]+=1))}})()})(),this.setAttribute("position",new De(r,3)),this.setAttribute("normal",new De(r.slice(),3)),this.setAttribute("uv",new De(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Xc=class i extends zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Lc=new R,Nc=new R,lp=new R,Dc=new Oi,Yc=class extends bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(oo*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f=new Map,p=[];for(let d=0;d<l;d+=3){o?(c[0]=o.getX(d),c[1]=o.getX(d+1),c[2]=o.getX(d+2)):(c[0]=d,c[1]=d+1,c[2]=d+2);let{a:v,b:g,c:m}=Dc;if(v.fromBufferAttribute(a,c[0]),g.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),Dc.getNormal(lp),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let y=0;y<3;y++){let _=(y+1)%3,x=u[y],S=u[_],M=Dc[h[y]],T=Dc[h[_]],P=`${x}_${S}`,L=`${S}_${x}`,A=f.get(L);A?(lp.dot(A.normal)<=r&&(p.push(M.x,M.y,M.z),p.push(T.x,T.y,T.z)),f.set(L,null)):f.has(P)||f.set(P,{index0:c[y],index1:c[_],normal:lp.clone()})}}for(let d of f.values())if(d){let{index0:v,index1:g}=d;Lc.fromBufferAttribute(a,v),Nc.fromBufferAttribute(a,g),p.push(Lc.x,Lc.y,Lc.z),p.push(Nc.x,Nc.y,Nc.z)}this.setAttribute("position",new De(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Fe("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;o=t||e*n[r-1];let a,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),a=n[s]-o,a<0)l=s+1;else{if(!(a>0)){c=s;break}c=s-1}if(s=c,n[s]===o)return s/(r-1);let h=n[s];return(s+(o-h)/(n[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new de:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,s=[],r=[],o=[],a=new R,l=new Ge;for(let p=0;p<=e;p++){let d=p/e;s[p]=this.getTangentAt(d,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),f<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let p=1;p<=e;p++){if(r[p]=r[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(s[p-1],s[p]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(et(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(a,d))}o[p].crossVectors(s[p],r[p])}if(t===!0){let p=Math.acos(et(r[0].dot(r[e]),-1,1));p/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(p=-p);for(let d=1;d<=e;d++)r[d].applyMatrix4(l.makeRotationAxis(s[d],p*d)),o[d].crossVectors(s[d],r[d])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},go=class extends Wn{constructor(e=0,t=0,n=1,s=1,r=0,o=2*Math.PI,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new de){let n=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=o?0:s),this.aClockwise!==!0||o||(r===s?r=-s:r-=s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),f=l-this.aX,p=c-this.aY;l=f*h-p*u+this.aX,c=f*u+p*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},$c=class extends go{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function If(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,u){let f=(o-r)/c-(a-r)/(c+h)+(a-o)/h,p=(a-o)/h-(l-o)/(h+u)+(l-a)/u;f*=h,p*=h,s(o,a,f,p)},calc:function(r){let o=r*r;return i+e*r+t*o+n*(o*r)}}}var rv=new R,ov=new R,cp=new If,hp=new If,up=new If,Zc=class extends Wn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new R){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a,l,c=Math.floor(o),h=o-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?a=s[(c-1)%r]:(ov.subVectors(s[0],s[1]).add(s[0]),a=ov);let u=s[c%r],f=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(rv.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=rv),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,d=Math.pow(a.distanceToSquared(u),p),v=Math.pow(u.distanceToSquared(f),p),g=Math.pow(f.distanceToSquared(l),p);v<1e-4&&(v=1),d<1e-4&&(d=v),g<1e-4&&(g=v),cp.initNonuniformCatmullRom(a.x,u.x,f.x,l.x,d,v,g),hp.initNonuniformCatmullRom(a.y,u.y,f.y,l.y,d,v,g),up.initNonuniformCatmullRom(a.z,u.z,f.z,l.z,d,v,g)}else this.curveType==="catmullrom"&&(cp.initCatmullRom(a.x,u.x,f.x,l.x,this.tension),hp.initCatmullRom(a.y,u.y,f.y,l.y,this.tension),up.initCatmullRom(a.z,u.z,f.z,l.z,this.tension));return n.set(cp.calc(h),hp.calc(h),up.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new R().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function av(i,e,t,n,s){let r=.5*(n-e),o=.5*(s-t),a=i*i;return(2*t-2*n+r+o)*(i*a)+(-3*t+3*n-2*r-o)*a+r*i+t}function aw(i,e){let t=1-i;return t*t*e}function lw(i,e){return 2*(1-i)*i*e}function cw(i,e){return i*i*e}function Ta(i,e,t,n){return aw(i,e)+lw(i,t)+cw(i,n)}function hw(i,e){let t=1-i;return t*t*t*e}function uw(i,e){let t=1-i;return 3*t*t*i*e}function dw(i,e){return 3*(1-i)*i*i*e}function pw(i,e){return i*i*i*e}function Aa(i,e,t,n,s){return hw(i,e)+uw(i,t)+dw(i,n)+pw(i,s)}var Va=class extends Wn{constructor(e=new de,t=new de,n=new de,s=new de){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Aa(e,s.x,r.x,o.x,a.x),Aa(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Kc=class extends Wn{constructor(e=new R,t=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Aa(e,s.x,r.x,o.x,a.x),Aa(e,s.y,r.y,o.y,a.y),Aa(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ga=class extends Wn{constructor(e=new de,t=new de){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new de){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new de){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Jc=class extends Wn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ha=class extends Wn{constructor(e=new de,t=new de,n=new de){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new de){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ta(e,s.x,r.x,o.x),Ta(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Wa=class extends Wn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Ta(e,s.x,r.x,o.x),Ta(e,s.y,r.y,o.y),Ta(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qa=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new de){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],u=s[o>s.length-3?s.length-1:o+2];return n.set(av(a,l.x,c.x,h.x,u.x),av(a,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new de().fromArray(s))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:$c,CatmullRomCurve3:Zc,CubicBezierCurve:Va,CubicBezierCurve3:Kc,EllipseCurve:go,LineCurve:Ga,LineCurve3:Jc,QuadraticBezierCurve:Ha,QuadraticBezierCurve3:Wa,SplineCurve:qa}),eh=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?2*e:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Qc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ja=class extends eh{constructor(e){super(),this.type="Path",this.currentPoint=new de,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ga(this.currentPoint.clone(),new de(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Ha(this.currentPoint.clone(),new de(e,t),new de(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Va(this.currentPoint.clone(),new de(e,t),new de(n,s),new de(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new qa(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let c=new go(e,t,n,s,r,o,a,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Mi=class extends ja{constructor(e){super(e),this.uuid=vs(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new ja().fromJSON(s))}return this}};function fw(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=py(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(n&&(r=_w(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let h=a,u=l;for(let f=t;f<s;f+=t){let p=i[f],d=i[f+1];p<a&&(a=p),d<l&&(l=d),p>h&&(h=p),d>u&&(u=d)}c=Math.max(h-a,u-l),c=c!==0?32767/c:0}return Xa(r,o,t,a,l,c,0),o}function py(i,e,t,n,s){let r;if(s===Pw(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=lv(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=lv(o/n|0,i[o],i[o+1],r);return r&&vo(r,r.next)&&($a(r),r=r.next),r}function pr(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!vo(n,n.next)&&Dt(n.prev,n,n.next)!==0)n=n.next;else{if($a(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function Xa(i,e,t,n,s,r,o){if(!i)return;!o&&r&&ww(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?gw(i,n,s,r):mw(i))e.push(l.i,i.i,c.i),$a(i),i=c.next,a=c.next;else if((i=c)===a){o?o===1?Xa(i=vw(pr(i),e),e,t,n,s,r,2):o===2&&yw(i,e,t,n,s,r):Xa(pr(i),e,t,n,s,r,1);break}}}function mw(i){let e=i.prev,t=i,n=i.next;if(Dt(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,h=Math.min(s,r,o),u=Math.min(a,l,c),f=Math.max(s,r,o),p=Math.max(a,l,c),d=n.next;for(;d!==e;){if(d.x>=h&&d.x<=f&&d.y>=u&&d.y<=p&&ba(s,a,r,l,o,c,d.x,d.y)&&Dt(d.prev,d,d.next)>=0)return!1;d=d.next}return!0}function gw(i,e,t,n){let s=i.prev,r=i,o=i.next;if(Dt(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,u=r.y,f=o.y,p=Math.min(a,l,c),d=Math.min(h,u,f),v=Math.max(a,l,c),g=Math.max(h,u,f),m=pp(p,d,e,t,n),y=pp(v,g,e,t,n),_=i.prevZ,x=i.nextZ;for(;_&&_.z>=m&&x&&x.z<=y;){if(_.x>=p&&_.x<=v&&_.y>=d&&_.y<=g&&_!==s&&_!==o&&ba(a,h,l,u,c,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0||(_=_.prevZ,x.x>=p&&x.x<=v&&x.y>=d&&x.y<=g&&x!==s&&x!==o&&ba(a,h,l,u,c,f,x.x,x.y)&&Dt(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;_&&_.z>=m;){if(_.x>=p&&_.x<=v&&_.y>=d&&_.y<=g&&_!==s&&_!==o&&ba(a,h,l,u,c,f,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;x&&x.z<=y;){if(x.x>=p&&x.x<=v&&x.y>=d&&x.y<=g&&x!==s&&x!==o&&ba(a,h,l,u,c,f,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function vw(i,e){let t=i;do{let n=t.prev,s=t.next.next;!vo(n,s)&&my(n,t,t.next,s)&&Ya(n,s)&&Ya(s,n)&&(e.push(n.i,t.i,s.i),$a(t),$a(t.next),t=i=s),t=t.next}while(t!==i);return pr(t)}function yw(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Aw(o,a)){let l=gy(o,a);return o=pr(o,o.next),l=pr(l,l.next),Xa(o,e,t,n,s,r,0),void Xa(l,e,t,n,s,r,0)}a=a.next}o=o.next}while(o!==i)}function _w(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=py(i,e[r]*n,r<o-1?e[r+1]*n:i.length,n,!1);a===a.next&&(a.steiner=!0),s.push(Tw(a))}s.sort(xw);for(let r=0;r<s.length;r++)t=Sw(s[r],t);return t}function xw(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function Sw(i,e){let t=Mw(i,e);if(!t)return e;let n=gy(t,i);return pr(n,n.next),pr(t,t.next)}function Mw(i,e){let t=e,n=i.x,s=i.y,r,o=-1/0;if(vo(i,t))return t;do{if(vo(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>o&&(o=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let a=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&fy(s<c?n:o,s,l,c,s<c?o:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);Ya(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&bw(r,t)))&&(r=t,h=u)}t=t.next}while(t!==a);return r}function bw(i,e){return Dt(i.prev,i,e.prev)<0&&Dt(e.next,i,i.next)<0}function ww(i,e,t,n){let s=i;do s.z===0&&(s.z=pp(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Ew(s)}function Ew(i){let e,t=1;do{let n,s=i;i=null;let r=null;for(e=0;s;){e++;let o=s,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||s.z<=o.z)?(n=s,s=s.nextZ,a--):(n=o,o=o.nextZ,l--),r?r.nextZ=n:i=n,n.prevZ=r,r=n;s=o}r.nextZ=null,t*=2}while(e>1);return i}function pp(i,e,t,n,s){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*s|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function Tw(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function fy(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function ba(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&fy(i,e,t,n,s,r,o,a)}function Aw(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Cw(i,e)&&(Ya(i,e)&&Ya(e,i)&&Rw(i,e)&&(Dt(i.prev,i,e.prev)||Dt(i,e.prev,e))||vo(i,e)&&Dt(i.prev,i,i.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function vo(i,e){return i.x===e.x&&i.y===e.y}function my(i,e,t,n){let s=Bc(Dt(i,e,t)),r=Bc(Dt(i,e,n)),o=Bc(Dt(t,n,i)),a=Bc(Dt(t,n,e));return s!==r&&o!==a||!(s!==0||!Oc(i,t,e))||!(r!==0||!Oc(i,n,e))||!(o!==0||!Oc(t,i,n))||!(a!==0||!Oc(t,e,n))}function Oc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function Bc(i){return i>0?1:i<0?-1:0}function Cw(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&my(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Ya(i,e){return Dt(i.prev,i,i.next)<0?Dt(i,e,i.next)>=0&&Dt(i,i.prev,e)>=0:Dt(i,e,i.prev)<0||Dt(i,i.next,e)<0}function Rw(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function gy(i,e){let t=fp(i.i,i.x,i.y),n=fp(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function lv(i,e,t,n){let s=fp(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function fp(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pw(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var mp=class{static triangulate(e,t,n=2){return fw(e,t,n)}},Bi=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];cv(e),hv(n,e);let o=e.length;t.forEach(cv);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,hv(n,t[l]);let a=mp.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function cv(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function hv(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var ks=class i extends bt{constructor(e=new Mi([new de(.5,.5),new de(-.5,.5),new de(-.5,-.5),new de(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++)o(e[a]);function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,f=t.bevelEnabled===void 0||t.bevelEnabled,p=t.bevelThickness!==void 0?t.bevelThickness:.2,d=t.bevelSize!==void 0?t.bevelSize:p-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,g=t.bevelSegments!==void 0?t.bevelSegments:3,m=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Iw,_,x,S,M,T,P=!1;if(m){_=m.getSpacedPoints(h),P=!0,f=!1;let $=!!m.isCatmullRomCurve3&&m.closed;x=m.computeFrenetFrames(h,$),S=new R,M=new R,T=new R}f||(g=0,p=0,d=0,v=0);let L=a.extractPoints(c),A=L.shape,q=L.holes;if(!Bi.isClockWise(A)){A=A.reverse();for(let $=0,se=q.length;$<se;$++){let I=q[$];Bi.isClockWise(I)&&(q[$]=I.reverse())}}function B($){let se=10000000000000001e-36,I=$[0];for(let te=1;te<=$.length;te++){let E=te%$.length,b=$[E],N=b.x-I.x,X=b.y-I.y,j=N*N+X*X,Q=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(I.x),Math.abs(I.y));j<=se*Q*Q?($.splice(E,1),te--):I=b}}B(A),q.forEach(B);let D=q.length,z=A;for(let $=0;$<D;$++){let se=q[$];A=A.concat(se)}function k($,se,I){return se||ke("ExtrudeGeometry: vec does not exist"),$.clone().addScaledVector(se,I)}let F=A.length;function U($,se,I){let te,E,b,N=$.x-se.x,X=$.y-se.y,j=I.x-$.x,Q=I.y-$.y,oe=N*N+X*X,O=N*Q-X*j;if(Math.abs(O)>Number.EPSILON){let re=Math.sqrt(oe),ve=Math.sqrt(j*j+Q*Q),Me=se.x-X/re,he=se.y+N/re,qe=((I.x-Q/ve-Me)*Q-(I.y+j/ve-he)*j)/(N*Q-X*j);te=Me+N*qe-$.x,E=he+X*qe-$.y;let we=te*te+E*E;if(we<=2)return new de(te,E);b=Math.sqrt(we/2)}else{let re=!1;N>Number.EPSILON?j>Number.EPSILON&&(re=!0):N<-Number.EPSILON?j<-Number.EPSILON&&(re=!0):Math.sign(X)===Math.sign(Q)&&(re=!0),re?(te=-X,E=N,b=Math.sqrt(oe)):(te=N,E=X,b=Math.sqrt(oe/2))}return new de(te/b,E/b)}let V=[];for(let $=0,se=z.length,I=se-1,te=$+1;$<se;$++,I++,te++)I===se&&(I=0),te===se&&(te=0),V[$]=U(z[$],z[I],z[te]);let J=[],Z,pe,H=V.concat();for(let $=0,se=D;$<se;$++){let I=q[$];Z=[];for(let te=0,E=I.length,b=E-1,N=te+1;te<E;te++,b++,N++)b===E&&(b=0),N===E&&(N=0),Z[te]=U(I[te],I[b],I[N]);J.push(Z),H=H.concat(Z)}if(g===0)pe=Bi.triangulateShape(z,q);else{let $=[],se=[];for(let I=0;I<g;I++){let te=I/g,E=p*Math.cos(te*Math.PI/2),b=d*Math.sin(te*Math.PI/2)+v;for(let N=0,X=z.length;N<X;N++){let j=k(z[N],V[N],b);me(j.x,j.y,-E),te===0&&$.push(j)}for(let N=0,X=D;N<X;N++){let j=q[N];Z=J[N];let Q=[];for(let oe=0,O=j.length;oe<O;oe++){let re=k(j[oe],Z[oe],b);me(re.x,re.y,-E),te===0&&Q.push(re)}te===0&&se.push(Q)}}pe=Bi.triangulateShape($,se)}let ue=pe.length,fe=d+v;for(let $=0;$<F;$++){let se=f?k(A[$],H[$],fe):A[$];P?(M.copy(x.normals[0]).multiplyScalar(se.x),S.copy(x.binormals[0]).multiplyScalar(se.y),T.copy(_[0]).add(M).add(S),me(T.x,T.y,T.z)):me(se.x,se.y,0)}for(let $=1;$<=h;$++)for(let se=0;se<F;se++){let I=f?k(A[se],H[se],fe):A[se];P?(M.copy(x.normals[$]).multiplyScalar(I.x),S.copy(x.binormals[$]).multiplyScalar(I.y),T.copy(_[$]).add(M).add(S),me(T.x,T.y,T.z)):me(I.x,I.y,u/h*$)}for(let $=g-1;$>=0;$--){let se=$/g,I=p*Math.cos(se*Math.PI/2),te=d*Math.sin(se*Math.PI/2)+v;for(let E=0,b=z.length;E<b;E++){let N=k(z[E],V[E],te);me(N.x,N.y,u+I)}for(let E=0,b=q.length;E<b;E++){let N=q[E];Z=J[E];for(let X=0,j=N.length;X<j;X++){let Q=k(N[X],Z[X],te);P?me(Q.x,Q.y+_[h-1].y,_[h-1].x+I):me(Q.x,Q.y,u+I)}}}function ae($,se){let I=$.length;for(;--I>=0;){let te=I,E=I-1;E<0&&(E=$.length-1);for(let b=0,N=h+2*g;b<N;b++){let X=F*b,j=F*(b+1);xe(se+te+X,se+E+X,se+E+j,se+te+j)}}}function me($,se,I){l.push($),l.push(se),l.push(I)}function ce($,se,I){ye($),ye(se),ye(I);let te=s.length/3,E=y.generateTopUV(n,s,te-3,te-2,te-1);ne(E[0]),ne(E[1]),ne(E[2])}function xe($,se,I,te){ye($),ye(se),ye(te),ye(se),ye(I),ye(te);let E=s.length/3,b=y.generateSideWallUV(n,s,E-6,E-3,E-2,E-1);ne(b[0]),ne(b[1]),ne(b[3]),ne(b[1]),ne(b[2]),ne(b[3])}function ye($){s.push(l[3*$+0]),s.push(l[3*$+1]),s.push(l[3*$+2])}function ne($){r.push($.x),r.push($.y)}(function(){let $=s.length/3;if(f){let se=0,I=F*se;for(let te=0;te<ue;te++){let E=pe[te];ce(E[2]+I,E[1]+I,E[0]+I)}se=h+2*g,I=F*se;for(let te=0;te<ue;te++){let E=pe[te];ce(E[0]+I,E[1]+I,E[2]+I)}}else{for(let se=0;se<ue;se++){let I=pe[se];ce(I[2],I[1],I[0])}for(let se=0;se<ue;se++){let I=pe[se];ce(I[0]+F*h,I[1]+F*h,I[2]+F*h)}}n.addGroup($,s.length/3-$,0)})(),(function(){let $=s.length/3,se=0;ae(z,se),se+=z.length;for(let I=0,te=q.length;I<te;I++){let E=q[I];ae(E,se),se+=E.length}n.addGroup($,s.length/3-$,1)})()}this.setAttribute("position",new De(s,3)),this.setAttribute("uv",new De(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Lw(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Qc[s.type]().fromJSON(s)),new i(n,e.options)}},Iw={generateTopUV:function(i,e,t,n,s){let r=e[3*t],o=e[3*t+1],a=e[3*n],l=e[3*n+1],c=e[3*s],h=e[3*s+1];return[new de(r,o),new de(a,l),new de(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[3*t],a=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],f=e[3*s],p=e[3*s+1],d=e[3*s+2],v=e[3*r],g=e[3*r+1],m=e[3*r+2];return Math.abs(a-h)<Math.abs(o-c)?[new de(o,1-l),new de(c,1-u),new de(f,1-d),new de(v,1-m)]:[new de(a,1-l),new de(h,1-u),new de(p,1-d),new de(g,1-m)]}};function Lw(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var th=class i extends zs{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},nh=class i extends bt{constructor(e=[new de(0,-.5),new de(.5,0),new de(0,.5)],t=12,n=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=et(s,0,2*Math.PI);let r=[],o=[],a=[],l=[],c=[],h=1/t,u=new R,f=new de,p=new R,d=new R,v=new R,g=0,m=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-g,p.z=0*m,v.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:g=e[y+1].x-e[y].x,m=e[y+1].y-e[y].y,p.x=1*m,p.y=-g,p.z=0*m,d.copy(p),p.x+=v.x,p.y+=v.y,p.z+=v.z,p.normalize(),l.push(p.x,p.y,p.z),v.copy(d)}for(let y=0;y<=t;y++){let _=n+y*h*s,x=Math.sin(_),S=Math.cos(_);for(let M=0;M<=e.length-1;M++){u.x=e[M].x*x,u.y=e[M].y,u.z=e[M].x*S,o.push(u.x,u.y,u.z),f.x=y/t,f.y=M/(e.length-1),a.push(f.x,f.y);let T=l[3*M+0]*x,P=l[3*M+1],L=l[3*M+0]*S;c.push(T,P,L)}}for(let y=0;y<t;y++)for(let _=0;_<e.length-1;_++){let x=_+y*e.length,S=x,M=x+e.length,T=x+e.length+1,P=x+1;r.push(S,M,P),r.push(T,P,M)}this.setIndex(r),this.setAttribute("position",new De(o,3)),this.setAttribute("uv",new De(a,2)),this.setAttribute("normal",new De(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},ih=class i extends zs{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ti=class i extends bt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),c=a+1,h=l+1,u=e/a,f=t/l,p=[],d=[],v=[],g=[];for(let m=0;m<h;m++){let y=m*f-o;for(let _=0;_<c;_++){let x=_*u-r;d.push(x,-y,0),v.push(0,0,1),g.push(_/a),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<a;y++){let _=y+c*m,x=y+c*(m+1),S=y+1+c*(m+1),M=y+1+c*m;p.push(_,x,M),p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},sh=class i extends bt{constructor(e=.5,t=1,n=32,s=1,r=0,o=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n);let a=[],l=[],c=[],h=[],u=e,f=(t-e)/(s=Math.max(1,s)),p=new R,d=new de;for(let v=0;v<=s;v++){for(let g=0;g<=n;g++){let m=r+g/n*o;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),d.x=(p.x/t+1)/2,d.y=(p.y/t+1)/2,h.push(d.x,d.y)}u+=f}for(let v=0;v<s;v++){let g=v*(n+1);for(let m=0;m<n;m++){let y=m+g,_=y,x=y+n+1,S=y+n+2,M=y+1;a.push(_,x,M),a.push(x,S,M)}}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},yo=class i extends bt{constructor(e=new Mi([new de(0,.5),new de(-.5,-.5),new de(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(a,l,h),a+=l,l=0;function c(h){let u=s.length/3,f=h.extractPoints(t),p=f.shape,d=f.holes;Bi.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,m=d.length;g<m;g++){let y=d[g];Bi.isClockWise(y)===!0&&(d[g]=y.reverse())}let v=Bi.triangulateShape(p,d);for(let g=0,m=d.length;g<m;g++){let y=d[g];p=p.concat(y)}for(let g=0,m=p.length;g<m;g++){let y=p[g];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let g=0,m=v.length;g<m;g++){let y=v[g],_=y[0]+u,x=y[1]+u,S=y[2]+u;n.push(_,x,S),l+=3}}this.setIndex(n),this.setAttribute("position",new De(s,3)),this.setAttribute("normal",new De(r,3)),this.setAttribute("uv",new De(o,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Nw(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function Nw(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Vs=class i extends bt{constructor(e=1,t=32,n=16,s=0,r=2*Math.PI,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,h=[],u=new R,f=new R,p=[],d=[],v=[],g=[];for(let m=0;m<=n;m++){let y=[],_=m/n,x=o+_*a,S=e*Math.cos(x),M=Math.sqrt(e*e-S*S),T=0;m===0&&o===0?T=.5/t:m===n&&l===Math.PI&&(T=-.5/t);for(let P=0;P<=t;P++){let L=P/t,A=s+L*r;u.x=-M*Math.cos(A),u.y=S,u.z=M*Math.sin(A),d.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),g.push(L+T,1-_),y.push(c++)}h.push(y)}for(let m=0;m<n;m++)for(let y=0;y<t;y++){let _=h[m][y+1],x=h[m][y],S=h[m+1][y],M=h[m+1][y+1];(m!==0||o>0)&&p.push(_,x,M),(m!==n-1||l<Math.PI)&&p.push(x,S,M)}this.setIndex(p),this.setAttribute("position",new De(d,3)),this.setAttribute("normal",new De(v,3)),this.setAttribute("uv",new De(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},rh=class i extends zs{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ln=class i extends bt{constructor(e=1,t=.4,n=12,s=48,r=2*Math.PI,o=0,a=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],f=new R,p=new R,d=new R;for(let v=0;v<=n;v++){let g=o+v/n*a;for(let m=0;m<=s;m++){let y=m/s*r;p.x=(e+t*Math.cos(g))*Math.cos(y),p.y=(e+t*Math.cos(g))*Math.sin(y),p.z=t*Math.sin(g),c.push(p.x,p.y,p.z),f.x=e*Math.cos(y),f.y=e*Math.sin(y),d.subVectors(p,f).normalize(),h.push(d.x,d.y,d.z),u.push(m/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let g=1;g<=s;g++){let m=(s+1)*v+g-1,y=(s+1)*(v-1)+g-1,_=(s+1)*(v-1)+g,x=(s+1)*v+g;l.push(m,y,x),l.push(y,_,x)}this.setIndex(l),this.setAttribute("position",new De(c,3)),this.setAttribute("normal",new De(h,3)),this.setAttribute("uv",new De(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},oh=class i extends bt{constructor(e=1,t=.4,n=64,s=8,r=2,o=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:o},n=Math.floor(n),s=Math.floor(s);let a=[],l=[],c=[],h=[],u=new R,f=new R,p=new R,d=new R,v=new R,g=new R,m=new R;for(let _=0;_<=n;++_){let x=_/n*r*Math.PI*2;y(x,r,o,e,p),y(x+.01,r,o,e,d),g.subVectors(d,p),m.addVectors(d,p),v.crossVectors(g,m),m.crossVectors(v,g),v.normalize(),m.normalize();for(let S=0;S<=s;++S){let M=S/s*Math.PI*2,T=-t*Math.cos(M),P=t*Math.sin(M);u.x=p.x+(T*m.x+P*v.x),u.y=p.y+(T*m.y+P*v.y),u.z=p.z+(T*m.z+P*v.z),l.push(u.x,u.y,u.z),f.subVectors(u,p).normalize(),c.push(f.x,f.y,f.z),h.push(_/n),h.push(S/s)}}for(let _=1;_<=n;_++)for(let x=1;x<=s;x++){let S=(s+1)*(_-1)+(x-1),M=(s+1)*_+(x-1),T=(s+1)*_+x,P=(s+1)*(_-1)+x;a.push(S,M,P),a.push(M,T,P)}function y(_,x,S,M,T){let P=Math.cos(_),L=Math.sin(_),A=S/x*_,q=Math.cos(A);T.x=M*(2+q)*.5*P,T.y=M*(2+q)*L*.5,T.z=M*Math.sin(A)*.5}this.setIndex(a),this.setAttribute("position",new De(l,3)),this.setAttribute("normal",new De(c,3)),this.setAttribute("uv",new De(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},ah=class i extends bt{constructor(e=new Wa(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new R,l=new R,c=new de,h=new R,u=[],f=[],p=[],d=[];function v(g){h=e.getPointAt(g/t,h);let m=o.normals[g],y=o.binormals[g];for(let _=0;_<=s;_++){let x=_/s*Math.PI*2,S=Math.sin(x),M=-Math.cos(x);l.x=M*m.x+S*y.x,l.y=M*m.y+S*y.y,l.z=M*m.z+S*y.z,l.normalize(),f.push(l.x,l.y,l.z),a.x=h.x+n*l.x,a.y=h.y+n*l.y,a.z=h.z+n*l.z,u.push(a.x,a.y,a.z)}}(function(){for(let g=0;g<t;g++)v(g);v(r===!1?t:0),(function(){for(let g=0;g<=t;g++)for(let m=0;m<=s;m++)c.x=g/t,c.y=m/s,p.push(c.x,c.y)})(),(function(){for(let g=1;g<=t;g++)for(let m=1;m<=s;m++){let y=(s+1)*(g-1)+(m-1),_=(s+1)*g+(m-1),x=(s+1)*g+m,S=(s+1)*(g-1)+m;d.push(y,_,S),d.push(_,x,S)}})()})(),this.setIndex(d),this.setAttribute("position",new De(u,3)),this.setAttribute("normal",new De(f,3)),this.setAttribute("uv",new De(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Qc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},lh=class extends bt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new R,r=new R;if(e.index!==null){let o=e.attributes.position,a=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:a.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],f=u.start;for(let p=f,d=f+u.count;p<d;p+=3)for(let v=0;v<3;v++){let g=a.getX(p+v),m=a.getX(p+(v+1)%3);s.fromBufferAttribute(o,g),r.fromBufferAttribute(o,m),uv(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let o=e.attributes.position;for(let a=0,l=o.count/3;a<l;a++)for(let c=0;c<3;c++){let h=3*a+c,u=3*a+(c+1)%3;s.fromBufferAttribute(o,h),r.fromBufferAttribute(o,u),uv(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new De(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function uv(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(s)!==!0&&(t.add(n),t.add(s),!0)}var B3=Object.freeze({__proto__:null,BoxGeometry:ei,CapsuleGeometry:qc,CircleGeometry:dr,ConeGeometry:jc,CylinderGeometry:Cn,DodecahedronGeometry:Xc,EdgesGeometry:Yc,ExtrudeGeometry:ks,IcosahedronGeometry:th,LatheGeometry:nh,OctahedronGeometry:ih,PlaneGeometry:ti,PolyhedronGeometry:zs,RingGeometry:sh,ShapeGeometry:yo,SphereGeometry:Vs,TetrahedronGeometry:rh,TorusGeometry:Ln,TorusKnotGeometry:oh,TubeGeometry:ah,WireframeGeometry:lh});function _r(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(dv(s))s.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(dv(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _n(i){let e={};for(let t=0;t<i.length;t++){let n=_r(i[t]);for(let s in n)e[s]=n[s]}return e}function dv(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Dw(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Lf(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var vy={clone:_r,merge:_n},Ow=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zi=class extends ps{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ow,this.fragmentShader=Bw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_r(e.uniforms),this.uniformsGroups=Dw(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Xe().setHex(s.value);break;case"v2":this.uniforms[n].value=new de().fromArray(s.value);break;case"v3":this.uniforms[n].value=new R().fromArray(s.value);break;case"v4":this.uniforms[n].value=new vt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new He().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Ge().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},ch=class extends zi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var hh=class extends ps{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uh=class extends ps{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},dn=class extends ps{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new Xe(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new de(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function so(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function Fc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Gs=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},dh=class extends Gs{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,a=2*t-n;break;case 2402:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:o=e,l=2*n-t;break;case 2402:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,d=(n-t)/(s-t),v=d*d,g=v*d,m=-f*g+2*f*v-f*d,y=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*d+1,_=(-1-p)*g+(1.5+p)*v+.5*d,x=p*g-p*v;for(let S=0;S!==a;++S)r[S]=m*o[h+S]+y*o[c+S]+_*o[l+S]+x*o[u+S];return r}},ph=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=(n-t)/(s-t),u=1-h;for(let f=0;f!==a;++f)r[f]=o[c+f]*u+o[l+f]*h;return r}},fh=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mh=class extends Gs{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,h=this.inTangents,u=this.outTangents;if(!h||!u){let d=(n-t)/(s-t),v=1-d;for(let g=0;g!==a;++g)r[g]=o[c+g]*v+o[l+g]*d;return r}let f=2*a,p=e-1;for(let d=0;d!==a;++d){let v=o[c+d],g=o[l+d],m=p*f+2*d,y=u[m],_=u[m+1],x=e*f+2*d,S=h[x],M=h[x+1],T=Uw(n,t,y,S,s);r[d]=yy(T,v,_,M,g)}return r}};function yy(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Fw(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Uw(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=yy(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Fw(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var kn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=so(t,this.TimeBufferType),this.values=so(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:so(e.times,Array),values:so(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Fc(e.settings)&&(n.settings={inTangents:so(e.settings.inTangents,Array),outTangents:so(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new fh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ph(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dh(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mh(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return Fe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Fc(this.settings)&&(pv(this.settings.inTangents,e),pv(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Fc(this.settings)&&(fv(this.settings.inTangents,e),fv(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Eb(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ke("KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a];if(c!==e[a+1]&&(a!==1||c!==e[0]))if(s)l=!0;else{let h=a*n,u=h-n,f=h+n;for(let p=0;p!==n;++p){let d=t[h+p];if(d!==t[u+p]||d!==t[f+p]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,u=o*n;for(let f=0;f!==n;++f)t[u+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,Fc(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function pv(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function fv(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}kn.prototype.ValueTypeName="",kn.prototype.TimeBufferType=Float32Array,kn.prototype.ValueBufferType=Float32Array,kn.prototype.DefaultInterpolation=2301;var Os=class extends kn{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="bool",Os.prototype.ValueBufferType=Array,Os.prototype.DefaultInterpolation=2300,Os.prototype.InterpolantFactoryMethodLinear=void 0,Os.prototype.InterpolantFactoryMethodSmooth=void 0;var gh=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};gh.prototype.ValueTypeName="color";var vh=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};vh.prototype.ValueTypeName="number";var yh=class extends Gs{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),c=e*a;for(let h=c+a;c!==h;c+=4)Tt.slerpFlat(r,0,o,c-a,o,c,l);return r}},Za=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new yh(this.times,this.values,this.getValueSize(),e)}};Za.prototype.ValueTypeName="quaternion",Za.prototype.InterpolantFactoryMethodSmooth=void 0;var Bs=class extends kn{constructor(e,t,n){super(e,t,n)}};Bs.prototype.ValueTypeName="string",Bs.prototype.ValueBufferType=Array,Bs.prototype.DefaultInterpolation=2300,Bs.prototype.InterpolantFactoryMethodLinear=void 0,Bs.prototype.InterpolantFactoryMethodSmooth=void 0;var _h=class extends kn{constructor(e,t,n,s){super(e,t,n,s)}};_h.prototype.ValueTypeName="vector";var kc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(mv(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!mv(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function mv(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var xh=class{constructor(e,t,n){let s=this,r,o=!1,a=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,o===!1&&s.onStart!==void 0&&s.onStart(h,a,l),o=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(o=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],d=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return d}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},_y=new xh,_o=class{constructor(e){this.manager=e!==void 0?e:_y,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};_o.DEFAULT_MATERIAL_NAME="__DEFAULT";var ro=new WeakMap,Sh=class extends _o{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=kc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let u=ro.get(o);u===void 0&&(u=[],ro.set(o,u)),u.push({onLoad:t,onError:s})}return o}let a=lo("img");function l(){h(),t&&t(this);let u=ro.get(this)||[];for(let f=0;f<u.length;f++){let p=u[f];p.onLoad&&p.onLoad(this)}ro.delete(this),r.manager.itemEnd(e)}function c(u){h(),s&&s(u),kc.remove(`image:${e}`);let f=ro.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onError&&d.onError(u)}ro.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),kc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var Ka=class extends _o{constructor(e){super(e)}load(e,t,n,s){let r=new vn,o=new Sh(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}};var F3=new Ge,U3=new R,z3=new R;var Uc=new R,zc=new Tt,Di=new R,xo=class extends Vn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Uc,zc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,zc,Di.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Uc,zc,Di),Di.x===1&&Di.y===1&&Di.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Uc,zc,Di.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ds=new R,gv=new de,vv=new de,An=class extends xo{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*ho*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*oo*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*ho*Math.atan(Math.tan(.5*oo*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ds.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z),Ds.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ds.x,Ds.y).multiplyScalar(-e/Ds.z)}getViewSize(e,t){return this.getViewBounds(e,gv,vv),t.subVectors(vv,gv)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*oo*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Mh=class extends xo{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var k3=new Ge,V3=new Ge,G3=new Ge;var So=class extends Vn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(-90,1,e,t);s.layers=this.layers,this.add(s);let r=new An(-90,1,e,t);r.layers=this.layers,this.add(r);let o=new An(-90,1,e,t);o.layers=this.layers,this.add(o);let a=new An(-90,1,e,t);a.layers=this.layers,this.add(a);let l=new An(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new An(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,u=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),d=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;g=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,f,p),e.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},bh=class extends An{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var H3=new R,W3=new Tt,q3=new R,j3=new R,X3=new R;var Y3=new R,$3=new Tt,Z3=new R,K3=new R;var zw=new RegExp("[\\[\\]\\.:\\/]","g"),Nf="[^\\[\\]\\.:\\/]",kw="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",Vw=/((?:WC+[\/:])*)/.source.replace("WC",Nf),Gw=/(WCOD+)?/.source.replace("WCOD",kw),Hw=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Nf),Ww=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Nf),qw=new RegExp("^"+Vw+Gw+Hw+Ww+"$"),jw=["material","materials","bones","map"],gp=class{constructor(e,t,n){let s=n||Mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Mt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(zw,"")}static parseTrackName(e){let t=qw.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);jw.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void Fe("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void ke("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void ke("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let o=e[s];if(o===void 0)return void ke("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+s+" but it wasn't found.",e);let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Mt.Composite=gp,Mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Mt.prototype.GetterByBindingType=[Mt.prototype._getValue_direct,Mt.prototype._getValue_array,Mt.prototype._getValue_arrayElement,Mt.prototype._getValue_toArray],Mt.prototype.SetterByBindingTypeAndVersioning=[[Mt.prototype._setValue_direct,Mt.prototype._setValue_direct_setNeedsUpdate,Mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_array,Mt.prototype._setValue_array_setNeedsUpdate,Mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_arrayElement,Mt.prototype._setValue_arrayElement_setNeedsUpdate,Mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Mt.prototype._setValue_fromArray,Mt.prototype._setValue_fromArray_setNeedsUpdate,Mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var J3=new Float32Array(1);var yv=new Ge,Ja=class{constructor(e,t,n=0,s=1/0){this.ray=new Fs(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new po,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):ke("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return yv.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(yv),this}intersectObject(e,t=!0,n=[]){return vp(e,this,n,t),n.sort(_v),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)vp(e[s],this,n,t);return n.sort(_v),n}};function _v(i,e){return i.distance-e.distance}function vp(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let o=0,a=r.length;o<a;o++)vp(r[o],e,t,!0)}}var zf=class zf{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};zf.prototype.isMatrix2=!0;var yp=zf,Q3=new de;var eL=new R,tL=new R,nL=new R,iL=new R,sL=new R,rL=new R,oL=new R;var aL=new R;var lL=new R,cL=new Ge,hL=new Ge;var uL=new R,dL=new Xe,pL=new Xe;var fL=new R,mL=new R,gL=new R;var vL=new R,yL=new xo;var _L=new In;var xL=new R;function Df(i,e,t,n){let s=Xw(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/s.components*s.byteLength;case 1030:case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xw(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function ky(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function $w(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,(function(r,o){let a=r.array,l=r.usage,c=a.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(o,h),i.bufferData(o,a,l),r.onUploadCallback(),a instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&a instanceof Float16Array)u=i.HALF_FLOAT;else if(a instanceof Uint16Array)u=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(a instanceof Int16Array)u=i.SHORT;else if(a instanceof Uint32Array)u=i.UNSIGNED_INT;else if(a instanceof Int32Array)u=i.INT;else if(a instanceof Int8Array)u=i.BYTE;else if(a instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(a instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+a);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:a.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,n));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,o,a){let l=o.array,c=o.updateRanges;if(i.bindBuffer(a,r),c.length===0)i.bufferSubData(a,0,l);else{c.sort((u,f)=>u.start-f.start);let h=0;for(let u=1;u<c.length;u++){let f=c[h],p=c[u];p.start<=f.start+f.count+1?f.count=Math.max(f.count,p.start+p.count-f.start):(++h,c[h]=p)}c.length=h+1;for(let u=0,f=c.length;u<f;u++){let p=c[u];i.bufferSubData(a,p.start*l.BYTES_PER_ELEMENT,l,p.start,p.count)}o.clearUpdateRanges()}o.onUploadCallback()})(s.buffer,t,n),s.version=t.version}}}}var Zw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Kw=`#ifdef USE_ALPHAHASH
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
#endif`,Jw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,eE=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tE=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,nE=`#ifdef USE_AOMAP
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
#endif`,iE=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,sE=`#ifdef USE_BATCHING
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
#endif`,rE=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,oE=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,aE=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,lE=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,cE=`#ifdef USE_IRIDESCENCE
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
#endif`,hE=`#ifdef USE_BUMPMAP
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
#endif`,uE=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,dE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,pE=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fE=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,mE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,gE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,vE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,yE=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_E=`#define PI 3.141592653589793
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
} // validated`,xE=`vec3 transformedNormal = objectNormal;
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
#endif`,SE=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ME=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bE=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wE=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,EE="gl_FragColor = linearToOutputTexel( gl_FragColor );",TE=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,AE=`#ifdef USE_ENVMAP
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
#endif`,CE=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,RE=`#ifdef USE_ENVMAP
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
#endif`,PE=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,IE=`#ifdef USE_ENVMAP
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
#endif`,LE=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,NE=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,DE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,OE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,BE=`#ifdef USE_GRADIENTMAP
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
}`,FE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,UE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,zE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kE=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,VE=`#ifdef USE_ENVMAP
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
#endif`,GE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,HE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,WE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,qE=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,jE=`PhysicalMaterial material;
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
#endif`,XE=`uniform sampler2D dfgLUT;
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
}`,YE=`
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
#endif`,$E=`#if defined( RE_IndirectDiffuse )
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
#endif`,ZE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,KE=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,JE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,QE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,eT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,nT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,iT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,sT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rT=`#if defined( USE_POINTS_UV )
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
#endif`,oT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,aT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,lT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cT=`#if defined( USE_MORPHCOLORS )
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
#endif`,hT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uT=`#ifdef USE_MORPHTARGETS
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
#endif`,dT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,fT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,mT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,yT=`#ifdef USE_NORMALMAP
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
#endif`,_T=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ST=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,MT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,wT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ET=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,TT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,AT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,CT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,RT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,PT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,IT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,LT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,NT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,DT=`float getShadowMask() {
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
}`,OT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,BT=`#ifdef USE_SKINNING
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
#endif`,FT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,UT=`#ifdef USE_SKINNING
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
#endif`,zT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,VT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,GT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,HT=`#ifdef USE_TRANSMISSION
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
#endif`,WT=`#ifdef USE_TRANSMISSION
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
#endif`,qT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,XT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,YT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$T=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ZT=`uniform sampler2D t2D;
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
}`,KT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JT=`uniform float backgroundBlurriness;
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
}`,QT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,eA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tA=`#include <common>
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
}`,nA=`#if DEPTH_PACKING == 3200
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
}`,iA=`#define DISTANCE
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
}`,sA=`#define DISTANCE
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
}`,rA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,oA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,aA=`uniform float scale;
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
}`,lA=`uniform vec3 diffuse;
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
}`,cA=`#include <common>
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
}`,hA=`uniform vec3 diffuse;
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
}`,uA=`#define LAMBERT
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
}`,dA=`#define LAMBERT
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
}`,pA=`#define MATCAP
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
}`,fA=`#define MATCAP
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
}`,mA=`#define NORMAL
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
}`,gA=`#define NORMAL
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
}`,vA=`#define PHONG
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
}`,yA=`#define PHONG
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
}`,_A=`#define STANDARD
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
}`,xA=`#define STANDARD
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
}`,SA=`#define TOON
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
}`,MA=`#define TOON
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
}`,bA=`uniform float size;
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
}`,wA=`uniform vec3 diffuse;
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
}`,EA=`#include <common>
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
}`,TA=`uniform vec3 color;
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
}`,AA=`uniform float rotation;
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
}`,CA=`uniform vec3 diffuse;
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
}`,Je={alphahash_fragment:Zw,alphahash_pars_fragment:Kw,alphamap_fragment:Jw,alphamap_pars_fragment:Qw,alphatest_fragment:eE,alphatest_pars_fragment:tE,aomap_fragment:nE,aomap_pars_fragment:iE,batching_pars_vertex:sE,batching_vertex:rE,begin_vertex:oE,beginnormal_vertex:aE,bsdfs:lE,iridescence_fragment:cE,bumpmap_pars_fragment:hE,clipping_planes_fragment:uE,clipping_planes_pars_fragment:dE,clipping_planes_pars_vertex:pE,clipping_planes_vertex:fE,color_fragment:mE,color_pars_fragment:gE,color_pars_vertex:vE,color_vertex:yE,common:_E,defaultnormal_vertex:xE,displacementmap_pars_vertex:SE,displacementmap_vertex:ME,emissivemap_fragment:bE,emissivemap_pars_fragment:wE,colorspace_fragment:EE,colorspace_pars_fragment:TE,envmap_fragment:AE,envmap_common_pars_fragment:CE,envmap_pars_fragment:RE,envmap_pars_vertex:PE,envmap_physical_pars_fragment:VE,envmap_vertex:IE,fog_vertex:LE,fog_pars_vertex:NE,fog_fragment:DE,fog_pars_fragment:OE,gradientmap_pars_fragment:BE,lightmap_pars_fragment:FE,lights_lambert_fragment:UE,lights_lambert_pars_fragment:zE,lights_pars_begin:kE,lights_toon_fragment:GE,lights_toon_pars_fragment:HE,lights_phong_fragment:WE,lights_phong_pars_fragment:qE,lights_physical_fragment:jE,lights_physical_pars_fragment:XE,lights_fragment_begin:YE,lights_fragment_maps:$E,lights_fragment_end:ZE,lightprobes_pars_fragment:KE,logdepthbuf_fragment:JE,logdepthbuf_pars_fragment:QE,logdepthbuf_pars_vertex:eT,logdepthbuf_vertex:tT,map_fragment:nT,map_pars_fragment:iT,map_particle_fragment:sT,map_particle_pars_fragment:rT,metalnessmap_fragment:oT,metalnessmap_pars_fragment:aT,morphinstance_vertex:lT,morphcolor_vertex:cT,morphnormal_vertex:hT,morphtarget_pars_vertex:uT,morphtarget_vertex:dT,normal_fragment_begin:pT,normal_fragment_maps:fT,normal_pars_fragment:mT,normal_pars_vertex:gT,normal_vertex:vT,normalmap_pars_fragment:yT,clearcoat_normal_fragment_begin:_T,clearcoat_normal_fragment_maps:xT,clearcoat_pars_fragment:ST,iridescence_pars_fragment:MT,opaque_fragment:bT,packing:wT,premultiplied_alpha_fragment:ET,project_vertex:TT,dithering_fragment:AT,dithering_pars_fragment:CT,roughnessmap_fragment:RT,roughnessmap_pars_fragment:PT,shadowmap_pars_fragment:IT,shadowmap_pars_vertex:LT,shadowmap_vertex:NT,shadowmask_pars_fragment:DT,skinbase_vertex:OT,skinning_pars_vertex:BT,skinning_vertex:FT,skinnormal_vertex:UT,specularmap_fragment:zT,specularmap_pars_fragment:kT,tonemapping_fragment:VT,tonemapping_pars_fragment:GT,transmission_fragment:HT,transmission_pars_fragment:WT,uv_pars_fragment:qT,uv_pars_vertex:jT,uv_vertex:XT,worldpos_vertex:YT,background_vert:$T,background_frag:ZT,backgroundCube_vert:KT,backgroundCube_frag:JT,cube_vert:QT,cube_frag:eA,depth_vert:tA,depth_frag:nA,distance_vert:iA,distance_frag:sA,equirect_vert:rA,equirect_frag:oA,linedashed_vert:aA,linedashed_frag:lA,meshbasic_vert:cA,meshbasic_frag:hA,meshlambert_vert:uA,meshlambert_frag:dA,meshmatcap_vert:pA,meshmatcap_frag:fA,meshnormal_vert:mA,meshnormal_frag:gA,meshphong_vert:vA,meshphong_frag:yA,meshphysical_vert:_A,meshphysical_frag:xA,meshtoon_vert:SA,meshtoon_frag:MA,points_vert:bA,points_frag:wA,shadow_vert:EA,shadow_frag:TA,sprite_vert:AA,sprite_frag:CA},_e={common:{diffuse:{value:new Xe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new de(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Xe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new Xe(16777215)},opacity:{value:1},center:{value:new de(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Wi={basic:{uniforms:_n([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:Je.meshbasic_vert,fragmentShader:Je.meshbasic_frag},lambert:{uniforms:_n([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)},envMapIntensity:{value:1}}]),vertexShader:Je.meshlambert_vert,fragmentShader:Je.meshlambert_frag},phong:{uniforms:_n([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)},specular:{value:new Xe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Je.meshphong_vert,fragmentShader:Je.meshphong_frag},standard:{uniforms:_n([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag},toon:{uniforms:_n([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new Xe(0)}}]),vertexShader:Je.meshtoon_vert,fragmentShader:Je.meshtoon_frag},matcap:{uniforms:_n([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:Je.meshmatcap_vert,fragmentShader:Je.meshmatcap_frag},points:{uniforms:_n([_e.points,_e.fog]),vertexShader:Je.points_vert,fragmentShader:Je.points_frag},dashed:{uniforms:_n([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Je.linedashed_vert,fragmentShader:Je.linedashed_frag},depth:{uniforms:_n([_e.common,_e.displacementmap]),vertexShader:Je.depth_vert,fragmentShader:Je.depth_frag},normal:{uniforms:_n([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:Je.meshnormal_vert,fragmentShader:Je.meshnormal_frag},sprite:{uniforms:_n([_e.sprite,_e.fog]),vertexShader:Je.sprite_vert,fragmentShader:Je.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Je.background_vert,fragmentShader:Je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:Je.backgroundCube_vert,fragmentShader:Je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Je.cube_vert,fragmentShader:Je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Je.equirect_vert,fragmentShader:Je.equirect_frag},distance:{uniforms:_n([_e.common,_e.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Je.distance_vert,fragmentShader:Je.distance_frag},shadow:{uniforms:_n([_e.lights,_e.fog,{color:{value:new Xe(0)},opacity:{value:1}}]),vertexShader:Je.shadow_vert,fragmentShader:Je.shadow_frag}};Wi.physical={uniforms:_n([Wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new de(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new Xe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new de},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new Xe(0)},specularColor:{value:new Xe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new de},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:Je.meshphysical_vert,fragmentShader:Je.meshphysical_frag};var zh={r:0,b:0,g:0},RA=new Ge,Vy=new He;function PA(i,e,t,n,s,r){let o=new Xe(0),a,l,c=s===!0?0:1,h=null,u=0,f=null;function p(v){let g=v.isScene===!0?v.background:null;if(g&&g.isTexture){let m=v.backgroundBlurriness>0;g=e.get(g,m)}return g}function d(v,g){v.getRGB(zh,Lf(i)),t.buffers.color.setClear(zh.r,zh.g,zh.b,g,r)}return{getClearColor:function(){return o},setClearColor:function(v,g=1){o.set(v),c=g,d(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,d(o,c)},render:function(v){let g=!1,m=p(v);m===null?d(o,c):m&&m.isColor&&(d(m,1),g=!0);let y=i.xr.getEnvironmentBlendMode();y==="additive"?t.buffers.color.setClear(0,0,0,1,r):y==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||g)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,g){let m=p(g);m&&m.isCubeTexture?(l===void 0&&(l=new zt(new ei(1,1,1),new zi({name:"BackgroundCubeMaterial",uniforms:_r(Wi.backgroundCube.uniforms),vertexShader:Wi.backgroundCube.vertexShader,fragmentShader:Wi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(y,_,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=m,l.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(RA.makeRotationFromEuler(g.backgroundRotation)).transpose(),m.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Vy),l.material.toneMapped=at.getTransfer(m.colorSpace)!==yt,h===m&&u===m.version&&f===i.toneMapping||(l.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):m&&m.isTexture&&(a===void 0&&(a=new zt(new ti(2,2),new zi({name:"BackgroundMaterial",uniforms:_r(Wi.background.uniforms),vertexShader:Wi.background.vertexShader,fragmentShader:Wi.background.fragmentShader,side:bo,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),a.geometry.deleteAttribute("normal"),Object.defineProperty(a.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(a)),a.material.uniforms.t2D.value=m,a.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,a.material.toneMapped=at.getTransfer(m.colorSpace)!==yt,m.matrixAutoUpdate===!0&&m.updateMatrix(),a.material.uniforms.uvTransform.value.copy(m.matrix),h===m&&u===m.version&&f===i.toneMapping||(a.material.needsUpdate=!0,h=m,u=m.version,f=i.toneMapping),a.layers.enableAll(),v.unshift(a,a.geometry,a.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),a!==void 0&&(a.geometry.dispose(),a.material.dispose(),a=void 0)}}}function IA(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(m){return i.bindVertexArray(m)}function l(m){return i.deleteVertexArray(m)}function c(m){let y=[],_=[],x=[];for(let S=0;S<t;S++)y[S]=0,_[S]=0,x[S]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:y,enabledAttributes:_,attributeDivisors:x,object:m,attributes:{},index:null}}function h(){let m=r.newAttributes;for(let y=0,_=m.length;y<_;y++)m[y]=0}function u(m){f(m,0)}function f(m,y){let _=r.newAttributes,x=r.enabledAttributes,S=r.attributeDivisors;_[m]=1,x[m]===0&&(i.enableVertexAttribArray(m),x[m]=1),S[m]!==y&&(i.vertexAttribDivisor(m,y),S[m]=y)}function p(){let m=r.newAttributes,y=r.enabledAttributes;for(let _=0,x=y.length;_<x;_++)y[_]!==m[_]&&(i.disableVertexAttribArray(_),y[_]=0)}function d(m,y,_,x,S,M,T){T===!0?i.vertexAttribIPointer(m,y,_,S,M):i.vertexAttribPointer(m,y,_,x,S,M)}function v(){g(),o=!0,r!==s&&(r=s,a(r.object))}function g(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(m,y,_,x,S){let M=!1,T=(function(P,L,A,q){let B=q.wireframe===!0,D=n[L.id];D===void 0&&(D={},n[L.id]=D);let z=P.isInstancedMesh===!0?P.id:0,k=D[z];k===void 0&&(k={},D[z]=k);let F=k[A.id];F===void 0&&(F={},k[A.id]=F);let U=F[B];return U===void 0&&(U=c(i.createVertexArray()),F[B]=U),U})(m,x,_,y);r!==T&&(r=T,a(r.object)),M=(function(P,L,A,q){let B=r.attributes,D=L.attributes,z=0,k=A.getAttributes();for(let F in k)if(k[F].location>=0){let U=B[F],V=D[F];if(V===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(V=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(V=P.instanceColor)),U===void 0||U.attribute!==V||V&&U.data!==V.data)return!0;z++}return r.attributesNum!==z||r.index!==q})(m,x,_,S),M&&(function(P,L,A,q){let B={},D=L.attributes,z=0,k=A.getAttributes();for(let F in k)if(k[F].location>=0){let U=D[F];U===void 0&&(F==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),F==="instanceColor"&&P.instanceColor&&(U=P.instanceColor));let V={};V.attribute=U,U&&U.data&&(V.data=U.data),B[F]=V,z++}r.attributes=B,r.attributesNum=z,r.index=q})(m,x,_,S),S!==null&&e.update(S,i.ELEMENT_ARRAY_BUFFER),(M||o)&&(o=!1,(function(P,L,A,q){h();let B=q.attributes,D=A.getAttributes(),z=L.defaultAttributeValues;for(let k in D){let F=D[k];if(F.location>=0){let U=B[k];if(U===void 0&&(k==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),k==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){let V=U.normalized,J=U.itemSize,Z=e.get(U);if(Z===void 0)continue;let pe=Z.buffer,H=Z.type,ue=Z.bytesPerElement,fe=H===i.INT||H===i.UNSIGNED_INT||U.gpuType===Fp;if(U.isInterleavedBufferAttribute){let ae=U.data,me=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,ce=U.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let xe=0;xe<F.locationSize;xe++)f(F.location+xe,ae.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let xe=0;xe<F.locationSize;xe++)u(F.location+xe);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let xe=0;xe<F.locationSize;xe++)d(F.location+xe,J/F.locationSize,H,V,me*ue,(ce+J/F.locationSize*xe)*ue,fe)}else{if(U.isInstancedBufferAttribute){for(let ae=0;ae<F.locationSize;ae++)f(F.location+ae,U.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ae=0;ae<F.locationSize;ae++)u(F.location+ae);i.bindBuffer(i.ARRAY_BUFFER,pe);for(let ae=0;ae<F.locationSize;ae++)d(F.location+ae,J/F.locationSize,H,V,J*ue,J/F.locationSize*ae*ue,fe)}}else if(z!==void 0){let V=z[k];if(V!==void 0)switch(V.length){case 2:i.vertexAttrib2fv(F.location,V);break;case 3:i.vertexAttrib3fv(F.location,V);break;case 4:i.vertexAttrib4fv(F.location,V);break;default:i.vertexAttrib1fv(F.location,V)}}}}p()})(m,y,_,x),S!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(S).buffer))},reset:v,resetDefaultState:g,dispose:function(){v();for(let m in n){let y=n[m];for(let _ in y){let x=y[_];for(let S in x){let M=x[S];for(let T in M)l(M[T].object),delete M[T];delete x[S]}}delete n[m]}},releaseStatesOfGeometry:function(m){if(n[m.id]===void 0)return;let y=n[m.id];for(let _ in y){let x=y[_];for(let S in x){let M=x[S];for(let T in M)l(M[T].object),delete M[T];delete x[S]}}delete n[m.id]},releaseStatesOfObject:function(m){for(let y in n){let _=n[y],x=m.isInstancedMesh===!0?m.id:0,S=_[x];if(S!==void 0){for(let M in S){let T=S[M];for(let P in T)l(T[P].object),delete T[P];delete S[M]}delete _[x],Object.keys(_).length===0&&delete n[y]}}},releaseStatesOfProgram:function(m){for(let y in n){let _=n[y];for(let x in _){let S=_[x];if(S[m.id]===void 0)continue;let M=S[m.id];for(let T in M)l(M[T].object),delete M[T];delete S[m.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:p}}function LA(i,e,t){let n;this.setMode=function(s){n=s},this.render=function(s,r){i.drawArrays(n,s,r),t.update(r,n,1)},this.renderInstances=function(s,r,o){o!==0&&(i.drawArraysInstanced(n,s,r,o),t.update(r,n,o))},this.renderMultiDraw=function(s,r,o){if(o===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,r,0,o);let a=0;for(let l=0;l<o;l++)a+=r[l];t.update(a,n,1)}}function NA(i,e,t,n){let s;function r(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=t.precision!==void 0?t.precision:"highp",a=r(o);a!==o&&(Fe("WebGLRenderer:",o,"not supported, using",a,"instead."),o=a);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(h){return h===gs||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===Gi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==bi&&h!==ms&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function DA(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Pn,a=new He,l={value:null,needsUpdate:!1};function c(h,u,f,p){let d=h!==null?h.length:0,v=null;if(d!==0){if(v=l.value,p!==!0||v===null){let g=f+4*d,m=u.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<g)&&(v=new Float32Array(g));for(let y=0,_=f;y!==d;++y,_+=4)o.copy(h[y]).applyMatrix4(m,a),o.normal.toArray(v,_),v[_+3]=o.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let f=h.length!==0||u||n!==0||s;return s=u,n=h.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,f){let p=h.clippingPlanes,d=h.clipIntersection,v=h.clipShadows,g=i.get(h);if(!s||p===null||p.length===0||r&&!v)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let m=r?0:n,y=4*m,_=g.clippingState||null;l.value=_,_=c(p,u,y,f);for(let x=0;x!==y;++x)_[x]=t[x];g.clippingState=_,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=m}}}Vy.set(-1,0,0,0,1,0,0,0,1);var ol=class extends Gn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ua(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ei(5,5,5),r=new zi({name:"CubemapFromEquirect",uniforms:_r(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:yn,blending:fr});r.uniforms.tEquirect.value=t;let o=new zt(s,r),a=t.minFilter;return t.minFilter===Ws&&(t.minFilter=ni),new So(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}};var OA=new R,BA=new Xe,Vh=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new So(1,10,null),this._boxMesh=new zt(new ei(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=OA}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,f=l.autoClearColor,p=l.autoClearDepth,d=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(BA));let g=new So(n,s,h);return g.position.copy(a),g.update(l,e),l.autoClear=u,l.autoClearColor=f,l.autoClearDepth=p,l.autoClearStencil=d,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=My(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sy(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,Cf(e))}_fromTexture(e,t){e.mapping===tl||e.mapping===Eo?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=xy(e,!1,!1),n=Math.log2(e)-3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=xy(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===tl||e.mapping===Eo?(this._cubemapMaterial===null&&(this._cubemapMaterial=My()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Sy()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=FA(),this._integrationMaterial=UA());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/16);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-3)r.roughness.value=a,this._renderCube(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=zA());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function xy(i,e,t){return new ol(i,{minFilter:Ws,generateMipmaps:e,type:Gi,colorSpace:Fh,depthBuffer:t})}function al(i,e,t){return new zi({name:i,uniforms:e,vertexShader:Je.cube_vert,fragmentShader:t,side:yn,blending:fr,depthTest:!1,depthWrite:!1})}function FA(){return al("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function UA(){return al("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function zA(){return al("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function Sy(){return al("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function My(){return al("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function kA(i){let e=new WeakMap,t=new WeakMap,n=null;function s(a,l){return l===Th?a.mapping=tl:l===Ah&&(a.mapping=Eo),a}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(a){let l=a.target;l.removeEventListener("dispose",o);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(a,l=!1){return a==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===Th||h===Ah,f=h===tl||h===Eo;if(u||f){let p=t.get(c),d=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==d)return n===null&&(n=new Vh(i)),p=u?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let v=c.image;return u&&v&&v.height>0||f&&v&&(function(g){let m=0,y=6;for(let _=0;_<y;_++)g[_]!==void 0&&m++;return m===y})(v)?(n===null&&(n=new Vh(i)),p=u?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",o),p.texture):null}}}return c})(a):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===Th||h===Ah){if(e.has(c))return s(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let f=new ol(u.height);return f.fromEquirectangularTexture(i,c),e.set(c,f),c.addEventListener("dispose",r),s(f.texture,c.mapping)}return null}}}return c})(a)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function VA(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&wa("WebGLRenderer: "+n+" extension not supported."),s}}}function GA(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(h=>delete s[h]);function a(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let f in h.attributes)e.remove(h.attributes[f]);h.removeEventListener("dispose",a),delete s[h.id],o.unregister(h);let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,f=h.attributes.position,p=0;if(f===void 0)return;let d=u!==null?u.array.length:f.array.length/3-1,v=new(f.count>=65535?La:Ia)(6*Math.ceil(d/3),1),g=v.array;if(u!==null){let y=u.array;p=u.version;for(let _=0,x=0;_<d;_+=3){let S=y[_+0],M=y[_+1],T=y[_+2];g[x++]=S,g[x++]=M,g[x++]=M,g[x++]=T,g[x++]=T,g[x++]=S}}else{p=f.version;for(let y=0,_=0;y<d;y+=3){let x=y+0,S=y+1,M=y+2;g[_++]=x,g[_++]=S,g[_++]=S,g[_++]=M,g[_++]=M,g[_++]=x}}v.version=p;let m=r.get(h);m&&e.remove(m),r.set(h,v)}return{get:function(h,u){return s[u.id]!==void 0||(u.addEventListener("dispose",a),s[u.id]=new WeakRef(u),o.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let f in u)e.update(u[f],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=r.get(h);if(u){let f=h.index;f!==null&&u.version<f.version&&c(h)}else c(h);return r.get(h)},dispose:function(){for(let h in s){let u=s[h].deref();u!==void 0&&l(u)}}}}function HA(i,e,t){let n,s,r;this.setMode=function(o){n=o},this.setIndex=function(o){s=o.type,r=o.bytesPerElement},this.render=function(o,a){i.drawElements(n,a,s,o*r),t.update(a,n,1)},this.renderInstances=function(o,a,l){l!==0&&(i.drawElementsInstanced(n,a,s,o*r,l),t.update(a,n,l))},this.renderMultiDraw=function(o,a,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,a,0,s,o,0,l);let c=0;for(let h=0;h<l;h++)c+=a[h];t.update(c,n,1)}}function WA(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,s){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=s*(t/3);break;case i.LINES:e.lines+=s*(t/2);break;case i.LINE_STRIP:e.lines+=s*(t-1);break;case i.LINE_LOOP:e.lines+=s*t;break;case i.POINTS:e.points+=s*t;break;default:ke("WebGLInfo: Unknown draw mode:",n)}}}}function qA(i,e,t){let n=new WeakMap,s=new vt;return{update:function(r,o,a){let l=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(o);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,d=o.morphAttributes.color!==void 0,v=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],m=o.morphAttributes.color||[],y=0;f===!0&&(y=1),p===!0&&(y=2),d===!0&&(y=3);let _=o.attributes.position.count*y,x=1;_>e.maxTextureSize&&(x=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);let S=new Float32Array(_*x*4*h),M=new Ra(S,_,x,h);M.type=ms,M.needsUpdate=!0;let T=4*y;for(let P=0;P<h;P++){let L=v[P],A=g[P],q=m[P],B=_*x*4*P;for(let D=0;D<L.count;D++){let z=D*T;f===!0&&(s.fromBufferAttribute(L,D),S[B+z+0]=s.x,S[B+z+1]=s.y,S[B+z+2]=s.z,S[B+z+3]=0),p===!0&&(s.fromBufferAttribute(A,D),S[B+z+4]=s.x,S[B+z+5]=s.y,S[B+z+6]=s.z,S[B+z+7]=0),d===!0&&(s.fromBufferAttribute(q,D),S[B+z+8]=s.x,S[B+z+9]=s.y,S[B+z+10]=s.z,S[B+z+11]=q.itemSize===4?s.w:1)}}u={count:h,texture:M,size:new de(_,x)},n.set(o,u),o.addEventListener("dispose",function P(){M.dispose(),n.delete(o),o.removeEventListener("dispose",P)})}if(r.isInstancedMesh===!0&&r.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let f=0;for(let d=0;d<l.length;d++)f+=l[d];let p=o.morphTargetsRelative?1:1-f;a.getUniforms().setValue(i,"morphTargetBaseInfluence",p),a.getUniforms().setValue(i,"morphTargetInfluences",l)}a.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),a.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function jA(i,e,t,n,s){let r=new WeakMap;function o(a){let l=a.target;l.removeEventListener("dispose",o),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(a){let l=s.render.frame,c=a.geometry,h=e.get(a,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),a.isInstancedMesh&&(a.hasEventListener("dispose",o)===!1&&a.addEventListener("dispose",o),r.get(a)!==l&&(t.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,i.ARRAY_BUFFER),r.set(a,l))),a.isSkinnedMesh){let u=a.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h},dispose:function(){r=new WeakMap}}}var XA={[Pp]:"LINEAR_TONE_MAPPING",[Ip]:"REINHARD_TONE_MAPPING",[Lp]:"CINEON_TONE_MAPPING",[Np]:"ACES_FILMIC_TONE_MAPPING",[Op]:"AGX_TONE_MAPPING",[Bp]:"NEUTRAL_TONE_MAPPING",[Dp]:"CUSTOM_TONE_MAPPING"};function YA(i,e,t,n,s,r){let o=new Gn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new bt;h.setAttribute("position",new De([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new De([0,2,0,0,2,0],2));let u=new ch({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new zt(h,u),p=new Mh(-1,1,1,-1,0,1),d,v=null,g=null,m=!1,y=null,_=[],x=!1;this.setSize=function(S,M){o.setSize(S,M),a!==null&&a.setSize(S,M),l!==null&&l.setSize(S,M);for(let T=0;T<_.length;T++){let P=_[T];P.setSize&&P.setSize(S,M)}},this.setEffects=function(S){_=S,x=_.length>0&&_[0].isRenderPass===!0;let M=o.width,T=o.height;_.length>0&&a===null&&(a=new Gn(M,T,{type:Gi,depthBuffer:!1,stencilBuffer:!1}),l=new Gn(M,T,{type:Gi,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&_.some(L=>L.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&c===null&&(c=new fs(M,T),r===!0&&(c.format=js,c.type=mr)),o.dispose(),o.depthTexture=P?c:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let L=0;L<_.length;L++){let A=_[L];A.setSize&&A.setSize(M,T),P&&A.needsDepthTexture===!0&&A.setDepthTexture&&A.setDepthTexture(c)}},this.begin=function(S,M){if(m||S.toneMapping===Vi&&_.length===0)return!1;if(y=M,M!==null){let T=M.width,P=M.height;o.width===T&&o.height===P||this.setSize(T,P)}return x===!1&&S.setRenderTarget(o),d=S.toneMapping,S.toneMapping=Vi,!0},this.hasRenderPass=function(){return x},this.end=function(S,M){S.toneMapping=d,m=!0;let T=o,P=a;for(let L=0;L<_.length;L++){let A=_[L];A.enabled!==!1&&(A.render(S,P,T,M),A.needsSwap!==!1&&(T=P,P=P===a?l:a))}if(v!==S.outputColorSpace||g!==S.toneMapping){v=S.outputColorSpace,g=S.toneMapping,u.defines={},at.getTransfer(v)===yt&&(u.defines.SRGB_TRANSFER="");let L=XA[g];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,S.setRenderTarget(y),S.render(f,p),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Gy=new vn,Hy=new fs(1,1),Wy=new za(1),qy=new Ra,jy=new Hc,Xy=new Ua,by=[],wy=[],Ey=new Float32Array(16),Ty=new Float32Array(9),Ay=new Float32Array(4);function Ro(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=by[s];if(r===void 0&&(r=new Float32Array(s),by[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function $t(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Zt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hh(i,e){let t=wy[e];t===void 0&&(t=new Int32Array(e),wy[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function $A(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function ZA(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2fv(this.addr,e),Zt(t,e)}}function KA(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if($t(t,e))return;i.uniform3fv(this.addr,e),Zt(t,e)}}function JA(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4fv(this.addr,e),Zt(t,e)}}function QA(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Ay.set(n),i.uniformMatrix2fv(this.addr,!1,Ay),Zt(t,n)}}function eC(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Ty.set(n),i.uniformMatrix3fv(this.addr,!1,Ty),Zt(t,n)}}function tC(i,e){let t=this.cache,n=e.elements;if(n===void 0){if($t(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Zt(t,e)}else{if($t(t,n))return;Ey.set(n),i.uniformMatrix4fv(this.addr,!1,Ey),Zt(t,n)}}function nC(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function iC(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2iv(this.addr,e),Zt(t,e)}}function sC(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3iv(this.addr,e),Zt(t,e)}}function rC(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4iv(this.addr,e),Zt(t,e)}}function oC(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function aC(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if($t(t,e))return;i.uniform2uiv(this.addr,e),Zt(t,e)}}function lC(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if($t(t,e))return;i.uniform3uiv(this.addr,e),Zt(t,e)}}function cC(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if($t(t,e))return;i.uniform4uiv(this.addr,e),Zt(t,e)}}function Wh(i){return i.version===0&&(i.compareFunction=wf,i.needsUpdate=!0),i}function hC(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_2D_SHADOW?Wh(Hy):Gy,t.setTexture2D(e||r,s)}function uC(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||jy,s)}function dC(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_CUBE_SHADOW?Wh(Wy):Xy,t.setTextureCube(e||r,s)}function pC(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||qy,s)}function fC(i){switch(i){case 5126:return $A;case 35664:return ZA;case 35665:return KA;case 35666:return JA;case 35674:return QA;case 35675:return eC;case 35676:return tC;case 5124:case 35670:return nC;case 35667:case 35671:return iC;case 35668:case 35672:return sC;case 35669:case 35673:return rC;case 5125:return oC;case 36294:return aC;case 36295:return lC;case 36296:return cC;case 35678:case 36198:case 36298:case 36306:case 35682:return hC;case 35679:case 36299:case 36307:return uC;case 35680:case 36300:case 36308:case 36293:return dC;case 36289:case 36303:case 36311:case 36292:return pC}}function mC(i,e){i.uniform1fv(this.addr,e)}function gC(i,e){let t=Ro(e,this.size,2);i.uniform2fv(this.addr,t)}function vC(i,e){let t=Ro(e,this.size,3);i.uniform3fv(this.addr,t)}function yC(i,e){let t=Ro(e,this.size,4);i.uniform4fv(this.addr,t)}function _C(i,e){let t=Ro(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xC(i,e){let t=Ro(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function SC(i,e){let t=Ro(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function MC(i,e){i.uniform1iv(this.addr,e)}function bC(i,e){i.uniform2iv(this.addr,e)}function wC(i,e){i.uniform3iv(this.addr,e)}function EC(i,e){i.uniform4iv(this.addr,e)}function TC(i,e){i.uniform1uiv(this.addr,e)}function AC(i,e){i.uniform2uiv(this.addr,e)}function CC(i,e){i.uniform3uiv(this.addr,e)}function RC(i,e){i.uniform4uiv(this.addr,e)}function PC(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s),o;$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r)),o=this.type===i.SAMPLER_2D_SHADOW?Wh(Hy):Gy;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function IC(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||jy,r[o])}function LC(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s),o;$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r)),o=this.type===i.SAMPLER_CUBE_SHADOW?Wh(Wy):Xy;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function NC(i,e,t){let n=this.cache,s=e.length,r=Hh(t,s);$t(n,r)||(i.uniform1iv(this.addr,r),Zt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||qy,r[o])}function DC(i){switch(i){case 5126:return mC;case 35664:return gC;case 35665:return vC;case 35666:return yC;case 35674:return _C;case 35675:return xC;case 35676:return SC;case 5124:case 35670:return MC;case 35667:case 35671:return bC;case 35668:case 35672:return wC;case 35669:case 35673:return EC;case 5125:return TC;case 36294:return AC;case 36295:return CC;case 36296:return RC;case 35678:case 36198:case 36298:case 36306:case 35682:return PC;case 35679:case 36299:case 36307:return IC;case 35680:case 36300:case 36308:case 36293:return LC;case 36289:case 36303:case 36311:case 36292:return NC}}var Gf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=fC(t.type)}},Hf=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=DC(t.type)}},Wf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},kf=/(\w+)(\])?(\[|\.)?/g;function Cy(i,e){i.seq.push(e),i.map[e.id]=e}function OC(i,e,t){let n=i.name,s=n.length;for(kf.lastIndex=0;;){let r=kf.exec(n),o=kf.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a|=0),c===void 0||c==="["&&o+2===s){Cy(t,c===void 0?new Gf(a,i,e):new Hf(a,i,e));break}{let h=t.map[a];h===void 0&&(h=new Wf(a),Cy(t,h)),t=h}}}var Co=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o);OC(a,e.getUniformLocation(t,a.name),this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function Ry(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var BC=0;function FC(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var Py=new He;function UC(i){at._getMatrix(Py,at.workingColorSpace,i);let e=`mat3( ${Py.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(i)){case Sf:return[e,"LinearTransferOETF"];case yt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Iy(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+FC(i.getShaderSource(e),o)}return s}function zC(i,e){let t=UC(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var kC={[Pp]:"Linear",[Ip]:"Reinhard",[Lp]:"Cineon",[Np]:"ACESFilmic",[Op]:"AgX",[Bp]:"Neutral",[Dp]:"Custom"};function VC(i,e){let t=kC[e];return t===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kh=new R;function GC(){return at.getLuminanceCoefficients(kh),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${kh.x.toFixed(4)}, ${kh.y.toFixed(4)}, ${kh.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function HC(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rl).join(`
`)}function WC(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function qC(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function rl(i){return i!==""}function Ly(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Ny(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jC=/^[ \t]*#include +<([\w\d./]+)>/gm;function qf(i){return i.replace(jC,XC)}function XC(i,e){let t=Je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return qf(t)}var YC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dy(i){return i.replace(YC,$C)}function $C(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Oy(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ZC={[Qa]:"SHADOWMAP_TYPE_PCF",[Mo]:"SHADOWMAP_TYPE_VSM"};function KC(i){return ZC[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var JC={[Eo]:"ENVMAP_MODE_REFRACTION"};function QC(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":JC[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var eR={[Hv]:"ENVMAP_BLENDING_MULTIPLY",[Wv]:"ENVMAP_BLENDING_MIX",[qv]:"ENVMAP_BLENDING_ADD"};function tR(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":eR[i.combine]||"ENVMAP_BLENDING_NONE"}function nR(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=KC(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=QC(t),u=tR(t),f=HC(t),p=WC(r),d=s.createProgram(),v,g,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(rl).join(`
`),v.length>0&&(v+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p].filter(rl).join(`
`),g.length>0&&(g+=`
`)):(v=[Oy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rl).join(`
`),g=[Oy(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,p,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?Je.tonemapping_pars_fragment:"",t.toneMapping!==Vi?VC("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Je.colorspace_pars_fragment,zC("linearToOutputTexel",t.outputColorSpace),GC(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rl).join(`
`)),o=qf(o),o=Ly(o,t),o=Ny(o,t),a=qf(a),a=Ly(a,t),a=Ny(a,t),o=Dy(o),a=Dy(a),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,g=["#define varying in",t.glslVersion===Ef?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ef?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let y=m+v+o,_=m+g+a,x=Ry(s,s.VERTEX_SHADER,y),S=Ry(s,s.FRAGMENT_SHADER,_);function M(A){if(i.debug.checkShaderErrors){let q=s.getProgramInfoLog(d)||"",B=s.getShaderInfoLog(x)||"",D=s.getShaderInfoLog(S)||"",z=q.trim(),k=B.trim(),F=D.trim(),U=!0,V=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,d,x,S);else{let J=Iy(s,x,"vertex"),Z=Iy(s,S,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+A.name+`
Material Type: `+A.type+`

Program Info Log: `+z+`
`+J+`
`+Z)}else z!==""?Fe("WebGLProgram: Program Info Log:",z):k!==""&&F!==""||(V=!1);V&&(A.diagnostics={runnable:U,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:F,prefix:g}})}s.deleteShader(x),s.deleteShader(S),T=new Co(s,d),P=qC(s,d)}let T,P;s.attachShader(d,x),s.attachShader(d,S),t.index0AttributeName!==void 0?s.bindAttribLocation(d,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d),this.getUniforms=function(){return T===void 0&&M(this),T},this.getAttributes=function(){return P===void 0&&M(this),P};let L=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return L===!1&&(L=s.getProgramParameter(d,37297)),L},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=BC++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=x,this.fragmentShader=S,this}var iR=0,jf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Xf(e),t.set(e,n)),n}},Xf=class{constructor(e){this.id=iR++,this.code=e,this.usedTimes=0}};function sR(i){return i===gr||i===Oh||i===Bh}function rR(i,e,t,n,s,r){let o=new po,a=new jf,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(d){return l.add(d),d===0?"uv":`uv${d}`}return{getParameters:function(d,v,g,m,y,_){let x=m.fog,S=y.geometry,M=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?m.environment:null,T=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,P=e.get(d.envMap||M,T),L=f[d.type],A=n.precision;d.precision!==null&&(A=n.getMaxPrecision(d.precision),A!==d.precision&&Fe("WebGLProgram.getParameters:",d.precision,"not supported, using",A,"instead."));let q=S.morphAttributes.position||S.morphAttributes.normal||S.morphAttributes.color,B=q!==void 0?q.length:0,D,z,k,F,U=0;if(S.morphAttributes.position!==void 0&&(U=1),S.morphAttributes.normal!==void 0&&(U=2),S.morphAttributes.color!==void 0&&(U=3),L){let Ft=Wi[L];D=Ft.vertexShader,z=Ft.fragmentShader}else{D=d.vertexShader,z=d.fragmentShader;let Ft=a.getVertexShaderStage(d),fn=a.getFragmentShaderStage(d);a.update(d,Ft,fn),k=Ft.id,F=fn.id}let V=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),Z=y.isInstancedMesh===!0,pe=y.isBatchedMesh===!0,H=!!d.map,ue=!!d.matcap,fe=!!P,ae=fe&&P.isPMREMTexture===!0,me=!!d.aoMap,ce=!!d.lightMap,xe=!!d.bumpMap&&d.wireframe===!1,ye=!!d.normalMap,ne=!!d.displacementMap,$=!!d.emissiveMap,se=!!d.metalnessMap,I=!!d.roughnessMap,te=d.anisotropy>0,E=d.clearcoat>0,b=d.diffuseRoughness>0,N=d.dispersion>0,X=d.retroreflectivity>0,j=d.iridescence>0,Q=d.sheen>0,oe=d.transmission>0,O=te&&!!d.anisotropyMap,re=E&&!!d.clearcoatMap,ve=E&&!!d.clearcoatNormalMap,Me=E&&!!d.clearcoatRoughnessMap,he=b&&!!d.diffuseRoughnessMap,qe=j&&!!d.iridescenceMap,we=j&&!!d.iridescenceThicknessMap,Ce=Q&&!!d.sheenColorMap,mt=Q&&!!d.sheenRoughnessMap,lt=!!d.specularMap,Se=!!d.specularColorMap,Oe=!!d.specularIntensityMap,Ke=oe&&!!d.transmissionMap,Bt=oe&&!!d.thicknessMap,gt=!!d.gradientMap,Rt=!!d.alphaMap,Pt=d.alphaTest>0,Pe=!!d.alphaHash,st=!!d.extensions,it=Vi;d.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(it=i.toneMapping));let pn=ae?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,sn={shaderID:L,shaderType:d.type,shaderName:d.name,vertexShader:D,fragmentShader:z,defines:d.defines,customVertexShaderID:k,customFragmentShaderID:F,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:A,batching:pe,batchingColor:pe&&y._colorsTexture!==null,instancing:Z,instancingColor:Z&&y.instanceColor!==null,instancingMorph:Z&&y.morphTexture!==null,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:at.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:H,matcap:ue,envMap:fe,envMapMode:fe&&P.mapping,envMapPMREM:ae,envMapMaxLod:ae?pn.length-1:null,envMapSize:ae?pn[0].width:null,aoMap:me,lightMap:ce,bumpMap:xe,normalMap:ye,displacementMap:ne,emissiveMap:$,normalMapObjectSpace:ye&&d.normalMapType===ty,normalMapTangentSpace:ye&&d.normalMapType===xf,packedNormalMap:ye&&d.normalMapType===xf&&sR(d.normalMap.format),metalnessMap:se,roughnessMap:I,anisotropy:te,anisotropyMap:O,clearcoat:E,clearcoatMap:re,clearcoatNormalMap:ve,clearcoatRoughnessMap:Me,diffuseRoughness:b,diffuseRoughnessMap:he,dispersion:N,retroreflection:X,iridescence:j,iridescenceMap:qe,iridescenceThicknessMap:we,sheen:Q,sheenColorMap:Ce,sheenRoughnessMap:mt,specularMap:lt,specularColorMap:Se,specularIntensityMap:Oe,transmission:oe,transmissionMap:Ke,thicknessMap:Bt,gradientMap:gt,opaque:d.transparent===!1&&d.blending===el&&d.alphaToCoverage===!1,alphaMap:Rt,alphaTest:Pt,alphaHash:Pe,combine:d.combine,mapUv:H&&p(d.map.channel),aoMapUv:me&&p(d.aoMap.channel),lightMapUv:ce&&p(d.lightMap.channel),bumpMapUv:xe&&p(d.bumpMap.channel),normalMapUv:ye&&p(d.normalMap.channel),displacementMapUv:ne&&p(d.displacementMap.channel),emissiveMapUv:$&&p(d.emissiveMap.channel),metalnessMapUv:se&&p(d.metalnessMap.channel),roughnessMapUv:I&&p(d.roughnessMap.channel),anisotropyMapUv:O&&p(d.anisotropyMap.channel),clearcoatMapUv:re&&p(d.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&p(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:he&&p(d.diffuseRoughnessMap.channel),iridescenceMapUv:qe&&p(d.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(d.iridescenceThicknessMap.channel),sheenColorMapUv:Ce&&p(d.sheenColorMap.channel),sheenRoughnessMapUv:mt&&p(d.sheenRoughnessMap.channel),specularMapUv:lt&&p(d.specularMap.channel),specularColorMapUv:Se&&p(d.specularColorMap.channel),specularIntensityMapUv:Oe&&p(d.specularIntensityMap.channel),transmissionMapUv:Ke&&p(d.transmissionMap.channel),thicknessMapUv:Bt&&p(d.thicknessMap.channel),alphaMapUv:Rt&&p(d.alphaMap.channel),vertexTangents:!!S.attributes.tangent&&(ye||te),vertexNormals:!!S.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!S.attributes.color&&S.attributes.color.itemSize===4,pointsUvs:y.isPoints===!0&&!!S.attributes.uv&&(H||Rt),fog:!!x,useFog:d.fog===!0,fogExp2:!!x&&x.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||S.attributes.normal===void 0&&ye===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:y.isSkinnedMesh===!0,hasPositionAttribute:S.attributes.position!==void 0,morphTargets:S.morphAttributes.position!==void 0,morphNormals:S.morphAttributes.normal!==void 0,morphColors:S.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:U,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:_.filter(Ft=>Ft.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&g.length>0,shadowMapType:i.shadowMap.type,toneMapping:it,decodeVideoTexture:H&&d.map.isVideoTexture===!0&&at.getTransfer(d.map.colorSpace)===yt,decodeVideoTextureEmissive:$&&d.emissiveMap.isVideoTexture===!0&&at.getTransfer(d.emissiveMap.colorSpace)===yt,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===ki,flipSided:d.side===yn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:st&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(st&&d.extensions.multiDraw===!0||pe)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return sn.vertexUv1s=l.has(1),sn.vertexUv2s=l.has(2),sn.vertexUv3s=l.has(3),l.clear(),sn},getProgramCacheKey:function(d){let v=[];if(d.shaderID?v.push(d.shaderID):(v.push(d.customVertexShaderID),v.push(d.customFragmentShaderID)),d.defines!==void 0)for(let g in d.defines)v.push(g),v.push(d.defines[g]);return d.isRawShaderMaterial===!1&&((function(g,m){g.push(m.precision),g.push(m.outputColorSpace),g.push(m.envMapMode),g.push(m.envMapPMREM),g.push(m.envMapMaxLod),g.push(m.envMapSize),g.push(m.mapUv),g.push(m.alphaMapUv),g.push(m.lightMapUv),g.push(m.aoMapUv),g.push(m.bumpMapUv),g.push(m.normalMapUv),g.push(m.displacementMapUv),g.push(m.emissiveMapUv),g.push(m.metalnessMapUv),g.push(m.roughnessMapUv),g.push(m.anisotropyMapUv),g.push(m.clearcoatMapUv),g.push(m.clearcoatNormalMapUv),g.push(m.clearcoatRoughnessMapUv),g.push(m.diffuseRoughnessMapUv),g.push(m.iridescenceMapUv),g.push(m.iridescenceThicknessMapUv),g.push(m.sheenColorMapUv),g.push(m.sheenRoughnessMapUv),g.push(m.specularMapUv),g.push(m.specularColorMapUv),g.push(m.specularIntensityMapUv),g.push(m.transmissionMapUv),g.push(m.thicknessMapUv),g.push(m.combine),g.push(m.fogExp2),g.push(m.sizeAttenuation),g.push(m.morphTargetsCount),g.push(m.numSunLights),g.push(m.numDirLights),g.push(m.numPointLights),g.push(m.numSpotLights),g.push(m.numSpotLightMaps),g.push(m.numHemiLights),g.push(m.numRectAreaLights),g.push(m.numSunLightShadows),g.push(m.numDirLightShadows),g.push(m.numPointLightShadows),g.push(m.numSpotLightShadows),g.push(m.numSpotLightShadowsWithMaps),g.push(m.numLightProbes),g.push(m.numLightProbeGrids),g.push(m.shadowMapType),g.push(m.toneMapping),g.push(m.numClippingPlanes),g.push(m.numClipIntersection),g.push(m.depthPacking)})(v,d),(function(g,m){o.disableAll(),m.instancing&&o.enable(0),m.instancingColor&&o.enable(1),m.instancingMorph&&o.enable(2),m.matcap&&o.enable(3),m.envMap&&o.enable(4),m.normalMapObjectSpace&&o.enable(5),m.normalMapTangentSpace&&o.enable(6),m.clearcoat&&o.enable(7),m.iridescence&&o.enable(8),m.alphaTest&&o.enable(9),m.vertexColors&&o.enable(10),m.vertexAlphas&&o.enable(11),m.vertexUv1s&&o.enable(12),m.vertexUv2s&&o.enable(13),m.vertexUv3s&&o.enable(14),m.vertexTangents&&o.enable(15),m.anisotropy&&o.enable(16),m.alphaHash&&o.enable(17),m.batching&&o.enable(18),m.dispersion&&o.enable(19),m.retroreflection&&o.enable(24),m.diffuseRoughness&&o.enable(25),m.batchingColor&&o.enable(20),m.gradientMap&&o.enable(21),m.packedNormalMap&&o.enable(22),m.vertexNormals&&o.enable(23),g.push(o.mask),o.disableAll(),m.fog&&o.enable(0),m.useFog&&o.enable(1),m.flatShading&&o.enable(2),m.logarithmicDepthBuffer&&o.enable(3),m.reversedDepthBuffer&&o.enable(4),m.skinning&&o.enable(5),m.morphTargets&&o.enable(6),m.morphNormals&&o.enable(7),m.morphColors&&o.enable(8),m.premultipliedAlpha&&o.enable(9),m.shadowMapEnabled&&o.enable(10),m.doubleSided&&o.enable(11),m.flipSided&&o.enable(12),m.useDepthPacking&&o.enable(13),m.dithering&&o.enable(14),m.transmission&&o.enable(15),m.sheen&&o.enable(16),m.opaque&&o.enable(17),m.pointsUvs&&o.enable(18),m.decodeVideoTexture&&o.enable(19),m.decodeVideoTextureEmissive&&o.enable(20),m.alphaToCoverage&&o.enable(21),m.numLightProbeGrids>0&&o.enable(22),m.hasPositionAttribute&&o.enable(23),g.push(o.mask)})(v,d),v.push(i.outputColorSpace)),v.push(d.customProgramCacheKey),v.join()},getUniforms:function(d){let v=f[d.type],g;if(v){let m=Wi[v];g=vy.clone(m.uniforms)}else g=d.uniforms;return g},acquireProgram:function(d,v){let g=h.get(v);return g!==void 0?++g.usedTimes:(g=new nR(i,v,d,s),c.push(g),h.set(v,g)),g},releaseProgram:function(d){if(--d.usedTimes===0){let v=c.indexOf(d);c[v]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}},releaseShaderCache:function(d){a.remove(d)},programs:c,dispose:function(){a.dispose()}}}function oR(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function aR(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function By(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Fy(){let i=[],e=0,t=[],n=[],s=[];function r(a){let l=0;return a.isInstancedMesh&&(l+=2),a.isSkinnedMesh&&(l+=1),l}function o(a,l,c,h,u,f){let p=i[e];return p===void 0?(p={id:a.id,object:a,geometry:l,material:c,materialVariant:r(a),groupOrder:h,renderOrder:a.renderOrder,z:u,group:f},i[e]=p):(p.id=a.id,p.object=a,p.geometry=l,p.material=c,p.materialVariant=r(a),p.groupOrder=h,p.renderOrder=a.renderOrder,p.z=u,p.group=f),e++,p}return{opaque:t,transmissive:n,transparent:s,init:function(){e=0,t.length=0,n.length=0,s.length=0},push:function(a,l,c,h,u,f,p){p.reversedDepth===!0&&(u=-u);let d=o(a,l,c,h,u,f);c.transmission>0?n.push(d):c.transparent===!0?s.push(d):t.push(d)},unshift:function(a,l,c,h,u,f){let p=o(a,l,c,h,u,f);c.transmission>0?n.unshift(p):c.transparent===!0?s.unshift(p):t.unshift(p)},finish:function(){for(let a=e,l=i.length;a<l;a++){let c=i[a];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(a,l){t.length>1&&t.sort(a||aR),n.length>1&&n.sort(l||By),s.length>1&&s.sort(l||By)}}}function lR(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),s;return n===void 0?(s=new Fy,i.set(e,[s])):t>=n.length?(s=new Fy,n.push(s)):s=n[t],s},dispose:function(){i=new WeakMap}}}function cR(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new R,color:new Xe};break;case"SpotLight":t={position:new R,direction:new R,color:new Xe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new Xe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new Xe,groundColor:new Xe};break;case"RectAreaLight":t={color:new Xe,position:new R,halfWidth:new R,halfHeight:new R}}return i[e.id]=t,t}}}function hR(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new de,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var uR=0;function dR(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function pR(i){let e=new cR,t=hR(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let a=0;a<9;a++)n.probe.push(new R);let s=new R,r=new Ge,o=new Ge;return{setup:function(a){let l=0,c=0,h=0;for(let A=0;A<9;A++)n.probe[A].set(0,0,0);let u=0,f=0,p=0,d=0,v=0,g=0,m=0,y=0,_=0,x=0,S=0,M=0,T=0,P=0;a.sort(dR);for(let A=0,q=a.length;A<q;A++){let B=a[A],D=B.color,z=B.intensity,k=B.distance,F=null;if(B.shadow&&B.shadow.map&&(F=B.shadow.map.texture.format===gr?B.shadow.map.texture:B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)l+=D.r*z,c+=D.g*z,h+=D.b*z;else if(B.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(B.sh.coefficients[U],z);P++}else if(B.isSunLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let V=B.shadow,J=t.get(B);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize.copy(V.mapSize).multiply(V.getFrameExtents()),n.sunShadow[f]=J,n.sunShadowMap[f]=F;let Z=V.getViewportCount();for(let pe=0;pe<Z;pe++)n.sunShadowMatrix[p+pe]=V.getMatrix(pe),n.sunShadowCascade[p+pe]=V._cascadeData[pe];p+=Z,f++}n.sun[u]=U,u++}else if(B.isDirectionalLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let V=B.shadow,J=t.get(B);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.directionalShadow[d]=J,n.directionalShadowMap[d]=F,n.directionalShadowMatrix[d]=B.shadow.matrix,_++}n.directional[d]=U,d++}else if(B.isSpotLight){let U=e.get(B);U.position.setFromMatrixPosition(B.matrixWorld),U.color.copy(D).multiplyScalar(z),U.distance=k,U.coneCos=Math.cos(B.angle),U.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),U.decay=B.decay,n.spot[g]=U;let V=B.shadow;if(B.map&&(n.spotLightMap[M]=B.map,M++,V.updateMatrices(B),B.castShadow&&T++),n.spotLightMatrix[g]=V.matrix,B.castShadow){let J=t.get(B);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,n.spotShadow[g]=J,n.spotShadowMap[g]=F,S++}g++}else if(B.isRectAreaLight){let U=e.get(B);U.color.copy(D).multiplyScalar(z),U.halfWidth.set(.5*B.width,0,0),U.halfHeight.set(0,.5*B.height,0),n.rectArea[m]=U,m++}else if(B.isPointLight){let U=e.get(B);if(U.color.copy(B.color).multiplyScalar(B.intensity),U.distance=B.distance,U.decay=B.decay,B.castShadow){let V=B.shadow,J=t.get(B);J.shadowIntensity=V.intensity,J.shadowBias=V.bias,J.shadowNormalBias=V.normalBias,J.shadowRadius=V.radius,J.shadowMapSize=V.mapSize,J.shadowCameraNear=V.camera.near,J.shadowCameraFar=V.camera.far,n.pointShadow[v]=J,n.pointShadowMap[v]=F,n.pointShadowMatrix[v]=B.shadow.matrix,x++}n.point[v]=U,v++}else if(B.isHemisphereLight){let U=e.get(B);U.skyColor.copy(B.color).multiplyScalar(z),U.groundColor.copy(B.groundColor).multiplyScalar(z),n.hemi[y]=U,y++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let L=n.hash;L.sunLength===u&&L.directionalLength===d&&L.pointLength===v&&L.spotLength===g&&L.rectAreaLength===m&&L.hemiLength===y&&L.numSunShadows===f&&L.numDirectionalShadows===_&&L.numPointShadows===x&&L.numSpotShadows===S&&L.numSpotMaps===M&&L.numLightProbes===P||(n.sun.length=u,n.directional.length=d,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=y,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=p,n.sunShadowCascade.length=p,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.directionalShadowMatrix.length=_,n.pointShadow.length=x,n.pointShadowMap.length=x,n.pointShadowMatrix.length=x,n.spotShadow.length=S,n.spotShadowMap.length=S,n.spotLightMatrix.length=S+M-T,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=P,L.sunLength=u,L.directionalLength=d,L.pointLength=v,L.spotLength=g,L.rectAreaLength=m,L.hemiLength=y,L.numSunShadows=f,L.numDirectionalShadows=_,L.numPointShadows=x,L.numSpotShadows=S,L.numSpotMaps=M,L.numLightProbes=P,n.version=uR++)},setupView:function(a,l){let c=0,h=0,u=0,f=0,p=0,d=0,v=l.matrixWorldInverse;for(let g=0,m=a.length;g<m;g++){let y=a[g];if(y.isSunLight){let _=n.sun[c];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(v),c++}else if(y.isDirectionalLight){let _=n.directional[h];_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),h++}else if(y.isSpotLight){let _=n.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),_.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(v),f++}else if(y.isRectAreaLight){let _=n.rectArea[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),o.identity(),r.copy(y.matrixWorld),r.premultiply(v),o.extractRotation(r),_.halfWidth.set(.5*y.width,0,0),_.halfHeight.set(0,.5*y.height,0),_.halfWidth.applyMatrix4(o),_.halfHeight.applyMatrix4(o),p++}else if(y.isPointLight){let _=n.point[u];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(v),u++}else if(y.isHemisphereLight){let _=n.hemi[d];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(v),d++}}},state:n}}function Uy(i){let e=new pR(i),t=[],n=[],s=[],r={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(o){r.camera=o,t.length=0,n.length=0,s.length=0},state:r,setupLights:function(){e.setup(t),s.sort((o,a)=>o.priority-a.priority||o.id-a.id)},setupLightsView:function(o){e.setupView(t,o)},pushLight:function(o){o.isLightProbeGrid?s.push(o):t.push(o)},pushShadow:function(o){n.push(o)}}}function fR(i){let e=new WeakMap;return{get:function(t,n=0){let s=e.get(t),r;return s===void 0?(r=new Uy(i),e.set(t,[r])):n>=s.length?(r=new Uy(i),s.push(r)):r=s[n],r},dispose:function(){e=new WeakMap}}}var mR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,gR=`uniform sampler2D shadow_pass;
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
}`,vR=[new R(1,0,0),new R(-1,0,0),new R(0,1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1)],yR=[new R(0,-1,0),new R(0,-1,0),new R(0,0,1),new R(0,0,-1),new R(0,-1,0),new R(0,-1,0)],zy=new Ge,sl=new R,Vf=new R;function _R(i,e,t){let n=new Us,s=new de,r=new de,o=new vt,a=new hh,l=new uh,c={},h=t.maxTextureSize,u={[bo]:yn,[yn]:bo,[ki]:ki},f=new zi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new de},radius:{value:4}},vertexShader:mR,fragmentShader:gR}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let d=new bt;d.setAttribute("position",new Jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new zt(d,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qa;let m=this.type;function y(M,T){let P=e.update(v);f.defines.VSM_SAMPLES!==M.blurSamples&&(f.defines.VSM_SAMPLES=M.blurSamples,p.defines.VSM_SAMPLES=M.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),M.mapPass===null?M.mapPass=new Gn(s.x,s.y,{format:gr,type:Gi}):M.mapPass.width===M.map.width&&M.mapPass.height===M.map.height||M.mapPass.setSize(M.map.width,M.map.height),f.uniforms.shadow_pass.value=M.map.depthTexture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(T,null,P,f,v,null),p.uniforms.shadow_pass.value=M.mapPass.texture,p.uniforms.resolution.value.set(M.map.width,M.map.height),p.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(T,null,P,p,v,null)}function _(M,T,P,L){let A=null,q=P.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(q!==void 0)A=q;else if(A=P.isPointLight===!0?l:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let B=A.uuid,D=T.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let k=z[D];k===void 0&&(k=A.clone(),z[D]=k,T.addEventListener("dispose",S)),A=k}return A.visible=T.visible,A.wireframe=T.wireframe,A.side=L===Mo?T.shadowSide!==null?T.shadowSide:T.side:T.shadowSide!==null?T.shadowSide:u[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,P.isPointLight===!0&&A.isMeshDistanceMaterial===!0&&(i.properties.get(A).light=P),A}function x(M,T,P,L,A,q){if(M.visible===!1)return;if(M.layers.test(A)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&q===Mo)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,M.matrixWorld);let D=e.update(M),z=M.material;if(Array.isArray(z)){let k=D.groups;for(let F=0,U=k.length;F<U;F++){let V=k[F],J=z[V.materialIndex];if(J&&J.visible){let Z=_(M,J,L,q);M.onBeforeShadow(i,M,T,P,D,Z,V),i.renderBufferDirect(P,null,D,Z,M,V),M.onAfterShadow(i,M,T,P,D,Z,V)}}}else if(z.visible){let k=_(M,z,L,q);M.onBeforeShadow(i,M,T,P,D,k,null),i.renderBufferDirect(P,null,D,k,M,null),M.onAfterShadow(i,M,T,P,D,k,null)}}let B=M.children;for(let D=0,z=B.length;D<z;D++)x(B[D],T,P,L,A,q)}function S(M){M.target.removeEventListener("dispose",S);for(let T in c){let P=c[T],L=M.target.uuid;L in P&&(P[L].dispose(),delete P[L])}}this.render=function(M,T,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||M.length===0)return;this.type===Mv&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Qa);let L=i.getRenderTarget(),A=i.getActiveCubeFace(),q=i.getActiveMipmapLevel(),B=i.state;B.setBlending(fr),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let D=m!==this.type;D&&T.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=M.length;z<k;z++){let F=M[z],U=F.shadow;if(U===void 0){Fe("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;s.copy(U.mapSize);let V=U.getFrameExtents();s.multiply(V),r.copy(U.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/V.x),s.x=r.x*V.x,U.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/V.y),s.y=r.y*V.y,U.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(U.camera._reversedDepth=J,U.map===null||D===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Mo){if(F.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new Gn(s.x,s.y,{format:gr,type:Gi,minFilter:ni,magFilter:ni,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new fs(s.x,s.y,ms),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=To,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Hs,U.map.depthTexture.magFilter=Hs}else F.isPointLight?(U.map=new ol(s.x),U.map.depthTexture=new za(s.x,qs)):(U.map=new Gn(s.x,s.y),U.map.depthTexture=new fs(s.x,s.y,qs)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=To,this.type===Qa?(U.map.depthTexture.compareFunction=J?bf:Mf,U.map.depthTexture.minFilter=ni,U.map.depthTexture.magFilter=ni):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=Hs,U.map.depthTexture.magFilter=Hs);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget===!0||U.map.width===s.x&&U.map.height===s.y||U.map.setSize(s.x,s.y);let Z=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,P);let pe=4294967294&U.camera.layers.mask?U.camera.layers:P.layers;for(let H=0;H<Z;H++){let ue=U.getCamera(H);if(F.isPointLight){let fe=U.camera,ae=U.matrix,me=F.distance||fe.far;me!==fe.far&&(fe.far=me,fe.updateProjectionMatrix()),sl.setFromMatrixPosition(F.matrixWorld),fe.position.copy(sl),Vf.copy(fe.position),Vf.add(vR[H]),fe.up.copy(yR[H]),fe.lookAt(Vf),fe.updateMatrixWorld(),ae.makeTranslation(-sl.x,-sl.y,-sl.z),zy.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse),U._frustum.setFromProjectionMatrix(zy,fe.coordinateSystem,fe.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)i.setRenderTarget(U.map,H),i.clear();else{H===0&&(i.setRenderTarget(U.map),i.clear());let fe=U.getViewport(H);o.set(r.x*fe.x,r.y*fe.y,r.x*fe.z,r.y*fe.w),B.viewport(o)}n=U.getFrustum(H),x(T,P,ue,F,pe,this.type)}U.isPointLightShadow!==!0&&this.type===Mo&&y(U,P),U.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(L,A,q)}}function xR(i,e){let t=new function(){let I=!1,te=new vt,E=null,b=new vt(0,0,0,0);return{setMask:function(N){E===N||I||(i.colorMask(N,N,N,N),E=N)},setLocked:function(N){I=N},setClear:function(N,X,j,Q,oe){oe===!0&&(N*=Q,X*=Q,j*=Q),te.set(N,X,j,Q),b.equals(te)===!1&&(i.clearColor(N,X,j,Q),b.copy(te))},reset:function(){I=!1,E=null,b.set(-1,0,0,0)}}},n=new function(){let I=!1,te=!1,E=null,b=null,N=null;return{setReversed:function(X){if(te!==X){let j=e.get("EXT_clip_control");X?j.clipControlEXT(j.LOWER_LEFT_EXT,j.ZERO_TO_ONE_EXT):j.clipControlEXT(j.LOWER_LEFT_EXT,j.NEGATIVE_ONE_TO_ONE_EXT),te=X;let Q=N;N=null,this.setClear(Q)}},getReversed:function(){return te},setTest:function(X){X?ae(i.DEPTH_TEST):me(i.DEPTH_TEST)},setMask:function(X){E===X||I||(i.depthMask(X),E=X)},setFunc:function(X){if(te&&(X=hy[X]),b!==X){switch(X){case bp:i.depthFunc(i.NEVER);break;case wp:i.depthFunc(i.ALWAYS);break;case Ep:i.depthFunc(i.LESS);break;case Eh:i.depthFunc(i.LEQUAL);break;case Tp:i.depthFunc(i.EQUAL);break;case Ap:i.depthFunc(i.GEQUAL);break;case Cp:i.depthFunc(i.GREATER);break;case Rp:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}b=X}},setLocked:function(X){I=X},setClear:function(X){N!==X&&(N=X,te&&(X=1-X),i.clearDepth(X))},reset:function(){I=!1,E=null,b=null,N=null,te=!1}}},s=new function(){let I=!1,te=null,E=null,b=null,N=null,X=null,j=null,Q=null,oe=null;return{setTest:function(O){I||(O?ae(i.STENCIL_TEST):me(i.STENCIL_TEST))},setMask:function(O){te===O||I||(i.stencilMask(O),te=O)},setFunc:function(O,re,ve){E===O&&b===re&&N===ve||(i.stencilFunc(O,re,ve),E=O,b=re,N=ve)},setOp:function(O,re,ve){X===O&&j===re&&Q===ve||(i.stencilOp(O,re,ve),X=O,j=re,Q=ve)},setLocked:function(O){I=O},setClear:function(O){oe!==O&&(i.clearStencil(O),oe=O)},reset:function(){I=!1,te=null,E=null,b=null,N=null,X=null,j=null,Q=null,oe=null}}},r={},o=new WeakMap,a={},l={},c={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,g=null,m=null,y=null,_=null,x=null,S=new Xe(0,0,0),M=0,T=!1,P=null,L=null,A=null,q=null,B=null,D=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,F=i.getParameter(i.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),z=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),z=k>=2);let U=null,V={},J=i.getParameter(i.SCISSOR_BOX),Z=i.getParameter(i.VIEWPORT),pe=new vt().fromArray(J),H=new vt().fromArray(Z);function ue(I,te,E,b){let N=new Uint8Array(4),X=i.createTexture();i.bindTexture(I,X),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let j=0;j<E;j++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(te,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,N):i.texImage2D(te+j,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,N);return X}let fe={};function ae(I){a[I]!==!0&&(i.enable(I),a[I]=!0)}function me(I){a[I]!==!1&&(i.disable(I),a[I]=!1)}fe[i.TEXTURE_2D]=ue(i.TEXTURE_2D,i.TEXTURE_2D,1),fe[i.TEXTURE_CUBE_MAP]=ue(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),fe[i.TEXTURE_2D_ARRAY]=ue(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),fe[i.TEXTURE_3D]=ue(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),s.setClear(0),ae(i.DEPTH_TEST),n.setFunc(Eh),ne(!1),$(_p),ae(i.CULL_FACE),ye(fr);let ce={[wo]:i.FUNC_ADD,[wv]:i.FUNC_SUBTRACT,[Ev]:i.FUNC_REVERSE_SUBTRACT};ce[Tv]=i.MIN,ce[Av]=i.MAX;let xe={[Cv]:i.ZERO,[Rv]:i.ONE,[Pv]:i.SRC_COLOR,[Lv]:i.SRC_ALPHA,[Uv]:i.SRC_ALPHA_SATURATE,[Bv]:i.DST_COLOR,[Dv]:i.DST_ALPHA,[Iv]:i.ONE_MINUS_SRC_COLOR,[Nv]:i.ONE_MINUS_SRC_ALPHA,[Fv]:i.ONE_MINUS_DST_COLOR,[Ov]:i.ONE_MINUS_DST_ALPHA,[zv]:i.CONSTANT_COLOR,[kv]:i.ONE_MINUS_CONSTANT_COLOR,[Vv]:i.CONSTANT_ALPHA,[Gv]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(I,te,E,b,N,X,j,Q,oe,O){if(I!==fr){if(p===!1&&(ae(i.BLEND),p=!0),I===bv)N=N||te,X=X||E,j=j||b,te===v&&N===y||(i.blendEquationSeparate(ce[te],ce[N]),v=te,y=N),E===g&&b===m&&X===_&&j===x||(i.blendFuncSeparate(xe[E],xe[b],xe[X],xe[j]),g=E,m=b,_=X,x=j),Q.equals(S)!==!1&&oe===M||(i.blendColor(Q.r,Q.g,Q.b,oe),S.copy(Q),M=oe),d=I,T=!1;else if(I!==d||O!==T){if(v===wo&&y===wo||(i.blendEquation(i.FUNC_ADD),v=wo,y=wo),O)switch(I){case el:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xp:i.blendFunc(i.ONE,i.ONE);break;case Sp:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Mp:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",I)}else switch(I){case el:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xp:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Sp:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mp:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",I)}g=null,m=null,_=null,x=null,S.set(0,0,0),M=0,d=I,T=O}}else p===!0&&(me(i.BLEND),p=!1)}function ne(I){P!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),P=I)}function $(I){I!==xv?(ae(i.CULL_FACE),I!==L&&(I===_p?i.cullFace(i.BACK):I===Sv?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):me(i.CULL_FACE),L=I}function se(I,te,E){I?(ae(i.POLYGON_OFFSET_FILL),q===te&&B===E||(q=te,B=E,n.getReversed()&&(te=-te,E=-E),i.polygonOffset(te,E))):me(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:s},enable:ae,disable:me,bindFramebuffer:function(I,te){return c[I]!==te&&(i.bindFramebuffer(I,te),c[I]=te,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=te),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=te),!0)},drawBuffers:function(I,te){let E=u,b=!1;if(I){E=h.get(te),E===void 0&&(E=[],h.set(te,E));let N=I.textures;if(E.length!==N.length||E[0]!==i.COLOR_ATTACHMENT0){for(let X=0,j=N.length;X<j;X++)E[X]=i.COLOR_ATTACHMENT0+X;E.length=N.length,b=!0}}else E[0]!==i.BACK&&(E[0]=i.BACK,b=!0);b&&i.drawBuffers(E)},useProgram:function(I){return f!==I&&(i.useProgram(I),f=I,!0)},setBlending:ye,setMaterial:function(I,te){I.side===ki?me(i.CULL_FACE):ae(i.CULL_FACE);let E=I.side===yn;te&&(E=!E),ne(E),I.blending===el&&I.transparent===!1?ye(fr):ye(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let b=I.stencilWrite;s.setTest(b),b&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),se(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):me(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ne,setCullFace:$,setLineWidth:function(I){I!==A&&(z&&i.lineWidth(I),A=I)},setPolygonOffset:se,setScissorTest:function(I){I?ae(i.SCISSOR_TEST):me(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+D-1),U!==I&&(i.activeTexture(I),U=I)},bindTexture:function(I,te,E){E===void 0&&(E=U===null?i.TEXTURE0+D-1:U);let b=V[E];b===void 0&&(b={type:void 0,texture:void 0},V[E]=b),b.type===I&&b.texture===te||(U!==E&&(i.activeTexture(E),U=E),i.bindTexture(I,te||fe[I]),b.type=I,b.texture=te)},unbindTexture:function(){let I=V[U];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){ke("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){ke("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){ke("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){ke("WebGLState:",I)}},pixelStorei:function(I,te){l[I]!==te&&(i.pixelStorei(I,te),l[I]=te)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,te){let E=o.get(te);E===void 0&&(E=new WeakMap,o.set(te,E));let b=E.get(I);b===void 0&&(b=i.getUniformBlockIndex(te,I.name),i.uniformBlockBinding(te,b,b),E.set(I,b))},uniformBlockBinding:function(I,te,E){let b=o.get(te).get(I);r[b]!==E&&(i.bindBufferBase(i.UNIFORM_BUFFER,b,E),r[b]=E)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){ke("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){ke("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){ke("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){ke("WebGLState:",I)}},scissor:function(I){pe.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),pe.copy(I))},viewport:function(I){H.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),H.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),a={},l={},U=null,V={},c={},r={},h=new WeakMap,u=[],f=null,p=!1,d=null,v=null,g=null,m=null,y=null,_=null,x=null,S=new Xe(0,0,0),M=0,T=!1,P=null,L=null,A=null,q=null,B=null,pe.set(0,0,i.canvas.width,i.canvas.height),H.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),s.reset()}}}function SR(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new de,h=new WeakMap,u=new Set,f,p=new WeakMap,d=new Set,v=new FinalizationRegistry(E=>d.delete(E)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,b){return g?new OffscreenCanvas(E,b):lo("canvas")}function y(E,b,N){let X=1,j=te(E);if((j.width>N||j.height>N)&&(X=N/Math.max(j.width,j.height)),X<1){if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let Q=Math.floor(X*j.width),oe=Math.floor(X*j.height);f===void 0&&(f=m(Q,oe));let O=b?m(Q,oe):f;return O.width=Q,O.height=oe,O.getContext("2d").drawImage(E,0,0,Q,oe),Fe("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Q+"x"+oe+")."),O}return"data"in E&&Fe("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E}return E}function _(E){return E.generateMipmaps}function x(E){i.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(E,b,N,X,j,Q=!1){if(E!==null){if(i[E]!==void 0)return i[E];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let oe;X&&(oe=e.get("EXT_texture_norm16"),oe||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=b;if(b===i.RED&&(N===i.FLOAT&&(O=i.R32F),N===i.HALF_FLOAT&&(O=i.R16F),N===i.UNSIGNED_BYTE&&(O=i.R8),N===i.UNSIGNED_SHORT&&oe&&(O=oe.R16_EXT),N===i.SHORT&&oe&&(O=oe.R16_SNORM_EXT)),b===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.R8UI),N===i.UNSIGNED_SHORT&&(O=i.R16UI),N===i.UNSIGNED_INT&&(O=i.R32UI),N===i.BYTE&&(O=i.R8I),N===i.SHORT&&(O=i.R16I),N===i.INT&&(O=i.R32I)),b===i.RG&&(N===i.FLOAT&&(O=i.RG32F),N===i.HALF_FLOAT&&(O=i.RG16F),N===i.UNSIGNED_BYTE&&(O=i.RG8),N===i.UNSIGNED_SHORT&&oe&&(O=oe.RG16_EXT),N===i.SHORT&&oe&&(O=oe.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RG8UI),N===i.UNSIGNED_SHORT&&(O=i.RG16UI),N===i.UNSIGNED_INT&&(O=i.RG32UI),N===i.BYTE&&(O=i.RG8I),N===i.SHORT&&(O=i.RG16I),N===i.INT&&(O=i.RG32I)),b===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RGB8UI),N===i.UNSIGNED_SHORT&&(O=i.RGB16UI),N===i.UNSIGNED_INT&&(O=i.RGB32UI),N===i.BYTE&&(O=i.RGB8I),N===i.SHORT&&(O=i.RGB16I),N===i.INT&&(O=i.RGB32I)),b===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),N===i.UNSIGNED_INT&&(O=i.RGBA32UI),N===i.BYTE&&(O=i.RGBA8I),N===i.SHORT&&(O=i.RGBA16I),N===i.INT&&(O=i.RGBA32I)),b===i.RGB&&(N===i.UNSIGNED_SHORT&&oe&&(O=oe.RGB16_EXT),N===i.SHORT&&oe&&(O=oe.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(O=i.R11F_G11F_B10F)),b===i.RGBA){let re=Q?Sf:at.getTransfer(j);N===i.FLOAT&&(O=i.RGBA32F),N===i.HALF_FLOAT&&(O=i.RGBA16F),N===i.UNSIGNED_BYTE&&(O=re===yt?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&oe&&(O=oe.RGBA16_EXT),N===i.SHORT&&oe&&(O=oe.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return O!==i.R16F&&O!==i.R32F&&O!==i.RG16F&&O!==i.RG32F&&O!==i.RGBA16F&&O!==i.RGBA32F||e.get("EXT_color_buffer_float"),O}function T(E,b){let N;return E?b===null||b===qs||b===mr?N=i.DEPTH24_STENCIL8:b===ms?N=i.DEPTH32F_STENCIL8:b===il&&(N=i.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===qs||b===mr?N=i.DEPTH_COMPONENT24:b===ms?N=i.DEPTH_COMPONENT32F:b===il&&(N=i.DEPTH_COMPONENT16),N}function P(E,b){return _(E)===!0||E.isFramebufferTexture&&E.minFilter!==Hs&&E.minFilter!==ni?Math.log2(Math.max(b.width,b.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?b.mipmaps.length:1}function L(E){let b=new WeakRef(E);n.get(E).__ref=b,d.add(b),v.register(E,b,b)}function A(E){let b=n.get(E).__ref;b!==void 0&&(d.delete(b),v.unregister(b))}function q(E){D(E.target)}function B(E){z(E.target)}function D(E){E.removeEventListener("dispose",q),A(E),(function(b){let N=n.get(b);if(N.__webglInit===void 0)return;let X=b.source,j=p.get(X);if(j){let Q=j[N.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&k(b),Object.keys(j).length===0&&p.delete(X)}n.remove(b)})(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function z(E){E.removeEventListener("dispose",B),A(E),(function(b){let N=n.get(b);N.__depthDisposeCallback&&N.__depthDisposeCallback();let X=b.depthTexture;if(X&&X.renderTarget===b&&D(X),b.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(N.__webglFramebuffer[Q]))for(let oe=0;oe<N.__webglFramebuffer[Q].length;oe++)i.deleteFramebuffer(N.__webglFramebuffer[Q][oe]);else i.deleteFramebuffer(N.__webglFramebuffer[Q]);N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer[Q])}else{if(Array.isArray(N.__webglFramebuffer))for(let Q=0;Q<N.__webglFramebuffer.length;Q++)i.deleteFramebuffer(N.__webglFramebuffer[Q]);else i.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&i.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&i.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Q=0;Q<N.__webglColorRenderbuffer.length;Q++)N.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(N.__webglColorRenderbuffer[Q]);N.__webglDepthRenderbuffer&&i.deleteRenderbuffer(N.__webglDepthRenderbuffer)}let j=b.textures;for(let Q=0,oe=j.length;Q<oe;Q++){let O=n.get(j[Q]);O.__webglTexture&&(i.deleteTexture(O.__webglTexture),o.memory.textures--),n.remove(j[Q])}n.remove(b)})(E)}function k(E){let b=n.get(E);i.deleteTexture(b.__webglTexture);let N=E.source;delete p.get(N)[b.__cacheKey],o.memory.textures--}let F=0;function U(E,b){let N=n.get(E);if(E.isVideoTexture&&(function(X){let j=o.render.frame;h.get(X)!==j&&(h.set(X,j),X.update())})(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&N.__version!==E.version){let X=E.image;if(X===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else{if(X.complete!==!1)return void ae(N,E,b);Fe("WebGLRenderer: Texture marked for update but image is incomplete")}}else E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+b)}function V(E,b){let N=n.get(E);E.version>0&&N.__version!==E.version?(function(X,j,Q){if(j.image.length!==6)return;let oe=ue(X,j),O=j.source;t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture,i.TEXTURE0+Q);let re=n.get(O);if(O.version!==re.__version||oe===!0){t.activeTexture(i.TEXTURE0+Q);let ve=at.getPrimaries(at.workingColorSpace),Me=j.colorSpace===vr?null:at.getPrimaries(j.colorSpace),he=j.colorSpace===vr||ve===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,j.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,j.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let qe=j.isCompressedTexture||j.image[0].isCompressedTexture,we=j.image[0]&&j.image[0].isDataTexture,Ce=[];for(let Pe=0;Pe<6;Pe++)Ce[Pe]=qe||we?we?j.image[Pe].image:j.image[Pe]:y(j.image[Pe],!0,s.maxCubemapSize),Ce[Pe]=I(j,Ce[Pe]);let mt=Ce[0],lt=r.convert(j.format,j.colorSpace),Se=r.convert(j.type),Oe=M(j.internalFormat,lt,Se,j.normalized,j.colorSpace),Ke=j.isVideoTexture!==!0,Bt=re.__version===void 0||oe===!0,gt=O.dataReady,Rt,Pt=P(j,mt);if(H(i.TEXTURE_CUBE_MAP,j),j.isDepthTexture){if(Oe=T(j.format===js,j.type),Bt)if(Ke)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Oe,mt.width,mt.height);else for(let Pe=0;Pe<6;Pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Oe,mt.width,mt.height,0,lt,Se,null)}else if(qe){Ke&&Bt&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Oe,mt.width,mt.height);for(let Pe=0;Pe<6;Pe++){Rt=Ce[Pe].mipmaps;for(let st=0;st<Rt.length;st++){let it=Rt[st];j.format!==gs?lt!==null?Ke?gt&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,0,0,it.width,it.height,lt,it.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,Oe,it.width,it.height,0,it.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,0,0,it.width,it.height,lt,Se,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st,Oe,it.width,it.height,0,lt,Se,it.data)}}}else{if(Rt=j.mipmaps,Ke&&Bt){Rt.length>0&&Pt++;let Pe=te(Ce[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Pt,Oe,Pe.width,Pe.height)}for(let Pe=0;Pe<6;Pe++)if(we){Ke?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,Ce[Pe].width,Ce[Pe].height,lt,Se,Ce[Pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Oe,Ce[Pe].width,Ce[Pe].height,0,lt,Se,Ce[Pe].data);for(let st=0;st<Rt.length;st++){let it=Rt[st].image[Pe].image;Ke?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,0,0,it.width,it.height,lt,Se,it.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,Oe,it.width,it.height,0,lt,Se,it.data)}}else{Ke?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,0,0,lt,Se,Ce[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,0,Oe,lt,Se,Ce[Pe]);for(let st=0;st<Rt.length;st++){let it=Rt[st];Ke?gt&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,0,0,lt,Se,it.image[Pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Pe,st+1,Oe,lt,Se,it.image[Pe])}}}_(j)&&j.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),re.__version=O.version,j.onUpdate&&j.onUpdate(j)}X.__version=j.version})(N,E,b):t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+b)}let J={[Ch]:i.REPEAT,[Rh]:i.CLAMP_TO_EDGE,[jv]:i.MIRRORED_REPEAT},Z={[Hs]:i.NEAREST,[Xv]:i.NEAREST_MIPMAP_NEAREST,[nl]:i.NEAREST_MIPMAP_LINEAR,[ni]:i.LINEAR,[Ph]:i.LINEAR_MIPMAP_NEAREST,[Ws]:i.LINEAR_MIPMAP_LINEAR},pe={[ny]:i.NEVER,[wf]:i.ALWAYS,[iy]:i.LESS,[Mf]:i.LEQUAL,[sy]:i.EQUAL,[bf]:i.GEQUAL,[ry]:i.GREATER,[oy]:i.NOTEQUAL};function H(E,b){if(b.type!==ms||e.has("OES_texture_float_linear")!==!1||b.magFilter!==ni&&b.magFilter!==Ph&&b.magFilter!==nl&&b.magFilter!==Ws&&b.minFilter!==ni&&b.minFilter!==Ph&&b.minFilter!==nl&&b.minFilter!==Ws||Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,J[b.wrapT]),E!==i.TEXTURE_3D&&E!==i.TEXTURE_2D_ARRAY||i.texParameteri(E,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,Z[b.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,Z[b.minFilter]),b.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,pe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Hs||b.minFilter!==nl&&b.minFilter!==Ws||b.type===ms&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let N=e.get("EXT_texture_filter_anisotropic");i.texParameterf(E,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ue(E,b){let N=!1;E.__webglInit===void 0&&(E.__webglInit=!0,b.addEventListener("dispose",q),L(b));let X=b.source,j=p.get(X);j===void 0&&(j={},p.set(X,j));let Q=(function(oe){let O=[];return O.push(oe.wrapS),O.push(oe.wrapT),O.push(oe.wrapR||0),O.push(oe.magFilter),O.push(oe.minFilter),O.push(oe.anisotropy),O.push(oe.internalFormat),O.push(oe.format),O.push(oe.type),O.push(oe.generateMipmaps),O.push(oe.mipmapsAutoUpdate),O.push(oe.premultiplyAlpha),O.push(oe.flipY),O.push(oe.unpackAlignment),O.push(oe.colorSpace),O.join()})(b);if(Q!==E.__cacheKey){j[Q]===void 0&&(j[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,N=!0),j[Q].usedTimes++;let oe=j[E.__cacheKey];oe!==void 0&&(j[E.__cacheKey].usedTimes--,oe.usedTimes===0&&k(b)),E.__cacheKey=Q,E.__webglTexture=j[Q].texture}return N}function fe(E,b,N){return Math.floor(Math.floor(E/N)/b)}function ae(E,b,N){let X=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(X=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(X=i.TEXTURE_3D);let j=ue(E,b),Q=b.source;t.bindTexture(X,E.__webglTexture,i.TEXTURE0+N);let oe=n.get(Q);if(Q.version!==oe.__version||j===!0){if(t.activeTexture(i.TEXTURE0+N),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let Se=at.getPrimaries(at.workingColorSpace),Oe=b.colorSpace===vr?null:at.getPrimaries(b.colorSpace),Ke=b.colorSpace===vr||Se===Oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ke)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let O=y(b.image,!1,s.maxTextureSize);O=I(b,O);let re=r.convert(b.format,b.colorSpace),ve=r.convert(b.type),Me,he=M(b.internalFormat,re,ve,b.normalized,b.colorSpace,b.isVideoTexture);H(X,b);let qe=b.mipmaps,we=b.isVideoTexture!==!0,Ce=oe.__version===void 0||j===!0,mt=Q.dataReady,lt=P(b,O);if(b.isDepthTexture)he=T(b.format===js,b.type),Ce&&(we?t.texStorage2D(i.TEXTURE_2D,1,he,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,he,O.width,O.height,0,re,ve,null));else if(b.isDataTexture)if(qe.length>0){we&&Ce&&t.texStorage2D(i.TEXTURE_2D,lt,he,qe[0].width,qe[0].height);for(let Se=0,Oe=qe.length;Se<Oe;Se++)Me=qe[Se],we?mt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Me.width,Me.height,re,ve,Me.data):t.texImage2D(i.TEXTURE_2D,Se,he,Me.width,Me.height,0,re,ve,Me.data);b.generateMipmaps=!1}else we?(Ce&&t.texStorage2D(i.TEXTURE_2D,lt,he,O.width,O.height),mt&&(function(Se,Oe,Ke,Bt){let gt=Se.updateRanges;if(gt.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Oe.width,Oe.height,Ke,Bt,Oe.data);else{gt.sort((it,pn)=>it.start-pn.start);let Rt=0;for(let it=1;it<gt.length;it++){let pn=gt[Rt],sn=gt[it],Ft=pn.start+pn.count,fn=fe(sn.start,Oe.width,4),Zi=fe(pn.start,Oe.width,4);sn.start<=Ft+1&&fn===Zi&&fe(sn.start+sn.count-1,Oe.width,4)===fn?pn.count=Math.max(pn.count,sn.start+sn.count-pn.start):(++Rt,gt[Rt]=sn)}gt.length=Rt+1;let Pt=t.getParameter(i.UNPACK_ROW_LENGTH),Pe=t.getParameter(i.UNPACK_SKIP_PIXELS),st=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Oe.width);for(let it=0,pn=gt.length;it<pn;it++){let sn=gt[it],Ft=Math.floor(sn.start/4),fn=Math.ceil(sn.count/4),Zi=Ft%Oe.width,G=Math.floor(Ft/Oe.width),Fl=fn;t.pixelStorei(i.UNPACK_SKIP_PIXELS,Zi),t.pixelStorei(i.UNPACK_SKIP_ROWS,G),t.texSubImage2D(i.TEXTURE_2D,0,Zi,G,Fl,1,Ke,Bt,Oe.data)}Se.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,Pt),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(i.UNPACK_SKIP_ROWS,st)}})(b,O,re,ve)):t.texImage2D(i.TEXTURE_2D,0,he,O.width,O.height,0,re,ve,O.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){we&&Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,he,qe[0].width,qe[0].height,O.depth);for(let Se=0,Oe=qe.length;Se<Oe;Se++)if(Me=qe[Se],b.format!==gs)if(re!==null)if(we){if(mt)if(b.layerUpdates.size>0){let Ke=Df(Me.width,Me.height,b.format,b.type);for(let Bt of b.layerUpdates){let gt=Me.data.subarray(Bt*Ke/Me.data.BYTES_PER_ELEMENT,(Bt+1)*Ke/Me.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,Bt,Me.width,Me.height,1,re,gt)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Me.width,Me.height,O.depth,re,Me.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Se,he,Me.width,Me.height,O.depth,0,Me.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else we?mt&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Se,0,0,0,Me.width,Me.height,O.depth,re,ve,Me.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Se,he,Me.width,Me.height,O.depth,0,re,ve,Me.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{we&&Ce&&t.texStorage2D(i.TEXTURE_2D,lt,he,qe[0].width,qe[0].height);for(let Se=0,Oe=qe.length;Se<Oe;Se++)Me=qe[Se],b.format!==gs?re!==null?we?mt&&t.compressedTexSubImage2D(i.TEXTURE_2D,Se,0,0,Me.width,Me.height,re,Me.data):t.compressedTexImage2D(i.TEXTURE_2D,Se,he,Me.width,Me.height,0,Me.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?mt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,Me.width,Me.height,re,ve,Me.data):t.texImage2D(i.TEXTURE_2D,Se,he,Me.width,Me.height,0,re,ve,Me.data)}else if(b.isDataArrayTexture)if(we){if(Ce&&t.texStorage3D(i.TEXTURE_2D_ARRAY,lt,he,O.width,O.height,O.depth),mt)if(b.layerUpdates.size>0){let Se=Df(O.width,O.height,b.format,b.type);for(let Oe of b.layerUpdates){let Ke=O.data.subarray(Oe*Se/O.data.BYTES_PER_ELEMENT,(Oe+1)*Se/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Oe,O.width,O.height,1,re,ve,Ke)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,re,ve,O.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,he,O.width,O.height,O.depth,0,re,ve,O.data);else if(b.isData3DTexture)we?(Ce&&t.texStorage3D(i.TEXTURE_3D,lt,he,O.width,O.height,O.depth),mt&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,re,ve,O.data)):t.texImage3D(i.TEXTURE_3D,0,he,O.width,O.height,O.depth,0,re,ve,O.data);else if(b.isFramebufferTexture){if(Ce)if(we)t.texStorage2D(i.TEXTURE_2D,lt,he,O.width,O.height);else{let Se=O.width,Oe=O.height;for(let Ke=0;Ke<lt;Ke++)t.texImage2D(i.TEXTURE_2D,Ke,he,Se,Oe,0,re,ve,null),Se>>=1,Oe>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let Se=i.canvas;if(Se.hasAttribute("layoutsubtree")||Se.setAttribute("layoutsubtree","true"),O.parentNode!==Se)return Se.appendChild(O),u.add(b),Se.onpaint=Oe=>{let Ke=Oe.changedElements;for(let Bt of u)Ke.includes(Bt.image)&&(Bt.needsUpdate=!0)},void Se.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,O);else{let Ke=i.RGBA,Bt=i.RGBA,gt=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Ke,Bt,gt,O)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(qe.length>0){if(we&&Ce){let Se=te(qe[0]);t.texStorage2D(i.TEXTURE_2D,lt,he,Se.width,Se.height)}for(let Se=0,Oe=qe.length;Se<Oe;Se++)Me=qe[Se],we?mt&&t.texSubImage2D(i.TEXTURE_2D,Se,0,0,re,ve,Me):t.texImage2D(i.TEXTURE_2D,Se,he,re,ve,Me);b.generateMipmaps=!1}else if(we){if(Ce){let Se=te(O);t.texStorage2D(i.TEXTURE_2D,lt,he,Se.width,Se.height)}mt&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,re,ve,O)}else t.texImage2D(i.TEXTURE_2D,0,he,re,ve,O);_(b)&&b.mipmapsAutoUpdate===!0&&x(X),oe.__version=Q.version,b.onUpdate&&b.onUpdate(b)}E.__version=b.version}function me(E,b,N,X,j,Q){let oe=r.convert(N.format,N.colorSpace),O=r.convert(N.type),re=M(N.internalFormat,oe,O,N.normalized,N.colorSpace),ve=n.get(b),Me=n.get(N);if(Me.__renderTarget=b,!ve.__hasExternalTextures){let he=Math.max(1,b.width>>Q),qe=Math.max(1,b.height>>Q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?t.texImage3D(j,Q,re,he,qe,b.depth,0,oe,O,null):t.texImage2D(j,Q,re,he,qe,0,oe,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,E),se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,X,j,Me.__webglTexture,0,$(b)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,X,j,Me.__webglTexture,Q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ce(E,b,N){if(i.bindRenderbuffer(i.RENDERBUFFER,E),b.depthBuffer){let X=b.depthTexture,j=X&&X.isDepthTexture?X.type:null,Q=T(b.stencilBuffer,j),oe=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(b),Q,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(b),Q,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,Q,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,oe,i.RENDERBUFFER,E)}else{let X=b.textures;for(let j=0;j<X.length;j++){let Q=X[j],oe=r.convert(Q.format,Q.colorSpace),O=r.convert(Q.type),re=M(Q.internalFormat,oe,O,Q.normalized,Q.colorSpace);se(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$(b),re,b.width,b.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,$(b),re,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,re,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xe(E,b,N){let X=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,E),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(b.depthTexture);j.__renderTarget=b;let Q=X?b.depthTexture.image[0]:b.depthTexture.image;j.__webglTexture&&Q.width===b.width&&Q.height===b.height||(Q.width=b.width,Q.height=b.height,b.depthTexture.needsUpdate=!0),X?V(b.depthTexture,0):U(b.depthTexture,0);let oe=j.__webglTexture,O=$(b),re=X?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,ve=b.depthTexture.format===js?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===To)se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,re,oe,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,ve,re,oe,0);else{if(b.depthTexture.format!==js)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");se(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ve,re,oe,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,ve,re,oe,0)}}function ye(E){let b=n.get(E),N=E.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==E.depthTexture){let X=E.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),X){let j=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,X.removeEventListener("dispose",j)};X.addEventListener("dispose",j),b.__depthDisposeCallback=j}b.__boundDepthTexture=X}if(E.depthTexture&&!b.__autoAllocateDepthBuffer)if(N)for(let X=0;X<6;X++)xe(b.__webglFramebuffer[X],E,X);else E.texture.mipmaps.length>0?xe(b.__webglFramebuffer[0],E,0):xe(b.__webglFramebuffer,E,0);else if(N){b.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[X]),b.__webglDepthbuffer[X]===void 0)b.__webglDepthbuffer[X]=i.createRenderbuffer(),ce(b.__webglDepthbuffer[X],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Q=b.__webglDepthbuffer[X];i.bindRenderbuffer(i.RENDERBUFFER,Q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Q)}}else if(E.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),ce(b.__webglDepthbuffer,E,!1);else{let X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,j)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let ne=[];function $(E){return Math.min(s.maxSamples,E.samples)}function se(E){let b=n.get(E);return E.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function I(E,b){let N=E.colorSpace,X=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||N!==Fh&&N!==vr&&(at.getTransfer(N)===yt?X===gs&&j===bi||Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",N)),b}function te(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=function(){let E=F;return E>=s.maxTextures&&Fe("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,E},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(E){F=E},this.setTexture2D=U,this.setTexture2DArray=function(E,b){let N=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version?ae(N,E,b):(E.isExternalTexture&&(N.__webglTexture=E.sourceTexture?E.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+b))},this.setTexture3D=function(E,b){let N=n.get(E);E.isRenderTargetTexture===!1&&E.version>0&&N.__version!==E.version?ae(N,E,b):t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+b)},this.setTextureCube=V,this.rebindTextures=function(E,b,N){let X=n.get(E);b!==void 0&&me(X.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&ye(E)},this.setupRenderTarget=function(E){let b=E.texture,N=n.get(E),X=n.get(b);E.addEventListener("dispose",B),L(E);let j=E.textures,Q=E.isWebGLCubeRenderTarget===!0,oe=j.length>1;if(oe||(X.__webglTexture===void 0&&(X.__webglTexture=i.createTexture()),X.__version=b.version,o.memory.textures++),Q){N.__webglFramebuffer=[];for(let O=0;O<6;O++)if(b.mipmaps.length>0){N.__webglFramebuffer[O]=[];for(let re=0;re<b.mipmaps.length;re++)N.__webglFramebuffer[O][re]=i.createFramebuffer()}else N.__webglFramebuffer[O]=i.createFramebuffer()}else{if(b.mipmaps.length>0){N.__webglFramebuffer=[];for(let O=0;O<b.mipmaps.length;O++)N.__webglFramebuffer[O]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(oe)for(let O=0,re=j.length;O<re;O++){let ve=n.get(j[O]);ve.__webglTexture===void 0&&(ve.__webglTexture=i.createTexture(),o.memory.textures++)}if(E.samples>0&&se(E)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let O=0;O<j.length;O++){let re=j[O];N.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[O]);let ve=r.convert(re.format,re.colorSpace),Me=r.convert(re.type),he=M(re.internalFormat,ve,Me,re.normalized,re.colorSpace,E.isXRRenderTarget===!0),qe=$(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,qe,he,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,N.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),ce(N.__webglDepthRenderbuffer,E,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Q){t.bindTexture(i.TEXTURE_CUBE_MAP,X.__webglTexture),H(i.TEXTURE_CUBE_MAP,b);for(let O=0;O<6;O++)if(b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)me(N.__webglFramebuffer[O][re],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,re);else me(N.__webglFramebuffer[O],E,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);_(b)?x(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(oe){for(let O=0,re=j.length;O<re;O++){let ve=j[O],Me=n.get(ve),he=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(he=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(he,Me.__webglTexture),H(he,ve),me(N.__webglFramebuffer,E,ve,i.COLOR_ATTACHMENT0+O,he,0),_(ve)&&x(he)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(O=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,X.__webglTexture),H(O,b),b.mipmaps.length>0)for(let re=0;re<b.mipmaps.length;re++)me(N.__webglFramebuffer[re],E,b,i.COLOR_ATTACHMENT0,O,re);else me(N.__webglFramebuffer,E,b,i.COLOR_ATTACHMENT0,O,0);_(b)?x(O):b.mipmaps.length>0&&i.texParameteri(O,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}E.depthBuffer&&ye(E)},this.updateRenderTargetMipmap=function(E){let b=E.textures;for(let N=0,X=b.length;N<X;N++){let j=b[N];if(_(j)&&j.mipmapsAutoUpdate===!0){let Q=S(E),oe=n.get(j).__webglTexture;t.bindTexture(Q,oe),x(Q),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(E){if(E.samples>0){if(se(E)===!1){let b=E.textures,N=E.width,X=E.height,j=i.COLOR_BUFFER_BIT,Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,oe=n.get(E),O=b.length>1;if(O)for(let re=0;re<b.length;re++)t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,oe.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let re=0;re<b.length;re++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ve=n.get(b[re]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ve,0)}i.blitFramebuffer(0,0,N,X,0,0,N,X,j,i.NEAREST),l===!0&&(ne.length=0,ne.push(i.COLOR_ATTACHMENT0+re),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ne.push(Q),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ne))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let re=0;re<b.length;re++){t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,oe.__webglColorRenderbuffer[re]);let ve=n.get(b[re]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,oe.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,ve,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,oe.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let b=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=me,this.useMultisampledRTT=se,this.dispose=function(){for(let E of d){let b=E.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):D(b))}d.clear(),u.clear()}}function MR(i,e){return{convert:function(t,n=vr){let s,r=at.getTransfer(n);if(t===bi)return i.UNSIGNED_BYTE;if(t===Up)return i.UNSIGNED_SHORT_4_4_4_4;if(t===zp)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Zv)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Kv)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Yv)return i.BYTE;if(t===$v)return i.SHORT;if(t===il)return i.UNSIGNED_SHORT;if(t===Fp)return i.INT;if(t===qs)return i.UNSIGNED_INT;if(t===ms)return i.FLOAT;if(t===Gi)return i.HALF_FLOAT;if(t===Jv)return i.ALPHA;if(t===Qv)return i.RGB;if(t===gs)return i.RGBA;if(t===To)return i.DEPTH_COMPONENT;if(t===js)return i.DEPTH_STENCIL;if(t===ey)return i.RED;if(t===kp)return i.RED_INTEGER;if(t===gr)return i.RG;if(t===Vp)return i.RG_INTEGER;if(t===Gp)return i.RGBA_INTEGER;if(t===Ih||t===Lh||t===Nh||t===Dh)if(r===yt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===Ih)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===Lh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===Nh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===Dh)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===Ih)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===Lh)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===Nh)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===Dh)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===Hp||t===Wp||t===qp||t===jp){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===Hp)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===Wp)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===qp)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===jp)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===Xp||t===Yp||t===$p||t===Zp||t===Kp||t===Oh||t===Jp){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===Xp||t===Yp)return r===yt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===$p)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(t===Zp)return s.COMPRESSED_R11_EAC;if(t===Kp)return s.COMPRESSED_SIGNED_R11_EAC;if(t===Oh)return s.COMPRESSED_RG11_EAC;if(t===Jp)return s.COMPRESSED_SIGNED_RG11_EAC}if(t===Qp||t===ef||t===tf||t===nf||t===sf||t===rf||t===of||t===af||t===lf||t===cf||t===hf||t===uf||t===df||t===pf){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===Qp)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===ef)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===tf)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===nf)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===sf)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===rf)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===of)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===af)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===lf)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===cf)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===hf)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===uf)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===df)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===pf)return r===yt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===ff||t===mf||t===gf){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===ff)return r===yt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===mf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===gf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===vf||t===yf||t===Bh||t===_f){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===vf)return s.COMPRESSED_RED_RGTC1_EXT;if(t===yf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===Bh)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===_f)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===mr?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var bR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,wR=`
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

}`,Yf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new ka(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new zi({vertexShader:bR,fragmentShader:wR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new ti(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$f=class extends Fi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,d=null,v=typeof XRWebGLBinding<"u",g=new Yf,m={},y=t.getContextAttributes(),_=null,x=null,S=[],M=[],T=new de,P=null,L=null,A=new An;A.viewport=new vt;let q=new An;q.viewport=new vt;let B=[A,q],D=new bh,z=null,k=null;function F(H){let ue=M.indexOf(H.inputSource);if(ue===-1)return;let fe=S[ue];fe!==void 0&&(fe.update(H.inputSource,H.frame,c||o),fe.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",V);for(let H=0;H<S.length;H++){let ue=M[H];ue!==null&&(M[H]=null,S[H].disconnect(ue))}z=null,k=null,g.reset();for(let H in m)delete m[H];if(e.setRenderTarget(_),p=null,f=null,u=null,s=null,x=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(T.width,T.height,!1),L!==null){let H=L.camera;H.fov=L.fov,H.zoom=L.zoom,H.updateProjectionMatrix(),L=null}n.dispatchEvent({type:"sessionend"})}function V(H){for(let ue=0;ue<H.removed.length;ue++){let fe=H.removed[ue],ae=M.indexOf(fe);ae>=0&&(M[ae]=null,S[ae].disconnect(fe))}for(let ue=0;ue<H.added.length;ue++){let fe=H.added[ue],ae=M.indexOf(fe);if(ae===-1){for(let ce=0;ce<S.length;ce++){if(ce>=M.length){M.push(fe),ae=ce;break}if(M[ce]===null){M[ce]=fe,ae=ce;break}}if(ae===-1)break}let me=S[ae];me&&me.connect(fe)}}function J(H,ue){ue===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(ue.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let ue=S[H];return ue===void 0&&(ue=new fo,S[H]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(H){let ue=S[H];return ue===void 0&&(ue=new fo,S[H]=ue),ue.getGripSpace()},this.getHand=function(H){let ue=S[H];return ue===void 0&&(ue=new fo,S[H]=ue),ue.getHandSpace()},this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,n.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return d},this.getSession=function(){return s},this.setSession=async function(H){if(s=H,s!==null){if(_=e.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",U),s.addEventListener("inputsourceschange",V),y.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(T),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ue=null,fe=null,ae=null;y.depth&&(ae=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=y.stencil?js:To,fe=y.stencil?mr:qs);let me={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),f=u.createProjectionLayer(me),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),x=new Gn(f.textureWidth,f.textureHeight,{format:gs,type:bi,depthTexture:new fs(f.textureWidth,f.textureHeight,fe,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let ue={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,ue),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new Gn(p.framebufferWidth,p.framebufferHeight,{format:gs,type:bi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),pe.setContext(s),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()},this.updateCamera=function(H){if(s===null)return;let ue=H.near,fe=H.far;g.texture!==null&&(g.depthNear>0&&(ue=g.depthNear),g.depthFar>0&&(fe=g.depthFar)),D.near=q.near=A.near=ue,D.far=q.far=A.far=fe,z===D.near&&k===D.far||(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,k=D.far),D.layers.mask=6|H.layers.mask,A.layers.mask=-5&D.layers.mask,q.layers.mask=-3&D.layers.mask;let ae=H.parent,me=D.cameras;J(D,ae);for(let ce=0;ce<me.length;ce++)J(me[ce],ae);D.projectionMatrix.copy(A.projectionMatrix),D.projectionMatrixInverse.copy(A.projectionMatrixInverse),L===null&&H.isPerspectiveCamera&&(L={camera:H,fov:H.fov,zoom:H.zoom}),(function(ce,xe,ye){ye===null?ce.matrix.copy(xe.matrixWorld):(ce.matrix.copy(ye.matrixWorld),ce.matrix.invert(),ce.matrix.multiply(xe.matrixWorld)),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.updateMatrixWorld(!0),ce.projectionMatrix.copy(xe.projectionMatrix),ce.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ce.isPerspectiveCamera&&(ce.fov=2*ho*Math.atan(1/ce.projectionMatrix.elements[5]),ce.zoom=1)})(H,D,ae)},this.getCamera=function(){return D},this.getFoveation=function(){if(f!==null||p!==null)return l},this.setFoveation=function(H){l=H,f!==null&&(f.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(H){return m[H]};let Z=null,pe=new ky;pe.setAnimationLoop(function(H,ue){if(h=ue.getViewerPose(c||o),d=ue,h!==null){let fe=h.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let ae=!1;fe.length!==D.cameras.length&&(D.cameras.length=0,ae=!0);for(let ce=0;ce<fe.length;ce++){let xe=fe[ce],ye=null;if(p!==null)ye=p.getViewport(xe);else{let $=u.getViewSubImage(f,xe);ye=$.viewport,ce===0&&(e.setRenderTargetTextures(x,$.colorTexture,$.depthStencilTexture),e.setRenderTarget(x))}let ne=B[ce];ne===void 0&&(ne=new An,ne.layers.enable(ce),ne.viewport=new vt,B[ce]=ne),ne.matrix.fromArray(xe.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(xe.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(ye.x,ye.y,ye.width,ye.height),ce===0&&(D.matrix.copy(ne.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ae===!0&&D.cameras.push(ne)}let me=s.enabledFeatures;if(me&&me.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let ce=u.getDepthInformation(fe[0]);ce&&ce.isValid&&ce.texture&&g.init(ce,s.renderState)}if(me&&me.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let ce=0;ce<fe.length;ce++){let xe=fe[ce].camera;if(xe){let ye=m[xe];ye||(ye=new ka,m[xe]=ye);let ne=u.getCameraImage(xe);ye.sourceTexture=ne}}}}for(let fe=0;fe<S.length;fe++){let ae=M[fe],me=S[fe];ae!==null&&me!==void 0&&me.update(ae,ue,c||o)}Z&&Z(H,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),d=null}),this.setAnimationLoop=function(H){Z=H},this.dispose=function(){}}},ER=new Ge,Yy=new He;function TR(i,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function n(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===yn&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===yn&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let o=e.get(r),a=o.envMap,l=o.envMapRotation;a&&(s.envMap.value=a,s.envMapRotation.value.setFromMatrix4(ER.makeRotationFromEuler(l)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&s.envMapRotation.value.premultiply(Yy),s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,Lf(i)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,o,a,l){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?n(s,r):r.isMeshLambertMaterial?(n(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(n(s,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(s,r)):r.isMeshPhongMaterial?(n(s,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(n(s,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(s,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===yn&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(s,r,l)):r.isMeshMatcapMaterial?(n(s,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(s,r)):r.isMeshDepthMaterial?n(s,r):r.isMeshDistanceMaterial?(n(s,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(s,r)):r.isMeshNormalMaterial?n(s,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(s,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(s,r)):r.isPointsMaterial?(function(c,h,u,f){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*f,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r,o,a):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function AR(i,e,t,n){let s={},r={};function o(u,f,p,d){if((function(v,g,m,y){let _=v.value,x=g+"_"+m;if(Array.isArray(_)){y[x]===void 0&&(y[x]=[]);let S=y[x],M=!1;for(let T=0;T<_.length;T++)l(_[T],S,T)===!0&&(M=!0);return M}return l(_,y,x)})(u,f,p,d)===!0){let v=u.__offset,g=u.value;if(Array.isArray(g)){let m=0;for(let y=0;y<g.length;y++){let _=g[y],x=c(_,!0);a(_,u.__data,m),m+=x.storage/Float32Array.BYTES_PER_ELEMENT}}else a(g,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,u.__data)}}function a(u,f,p){typeof u=="number"||typeof u=="boolean"?f[p]=u:u.isMatrix3?(f[p]=u.elements[0],f[p+1]=u.elements[1],f[p+2]=u.elements[2],f[p+3]=0,f[p+4]=u.elements[3],f[p+5]=u.elements[4],f[p+6]=u.elements[5],f[p+7]=0,f[p+8]=u.elements[6],f[p+9]=u.elements[7],f[p+10]=u.elements[8],f[p+11]=0):ArrayBuffer.isView(u)?f.set(u.subarray(0,f.length-p),p):u.toArray(f,p)}function l(u,f,p){if(f[p]===void 0)return typeof u=="number"||typeof u=="boolean"?f[p]=u:ArrayBuffer.isView(u)?f[p]=u.slice():f[p]=u.clone(),!0;{let d=f[p];if(typeof u=="number"||typeof u=="boolean"){if(d!==u)return f[p]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(d.equals(u)===!1)return d.copy(u),!0}}return!1}function c(u,f){let p={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(p.boundary=4,p.storage=4):u.isVector2?(p.boundary=8,p.storage=8):u.isVector3||u.isColor?(p.boundary=16,p.storage=12):u.isVector4?(p.boundary=16,p.storage=16):u.isMatrix3?(p.boundary=16,p.storage=48):u.isMatrix4?(p.boundary=16,p.storage=64):u.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(p.boundary=16,p.storage=u.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",u),f===!0&&(p.boundary=16,p.storage=16*Math.ceil(p.storage/16)),p}function h(u){let f=u.target;f.removeEventListener("dispose",h),i.deleteBuffer(s[f.id]),delete s[f.id],delete r[f.id]}return{bind:function(u,f){let p=f.program;n.uniformBlockBinding(u,p,s[u.id])},update:function(u,f){let p=s[u.id];p===void 0&&((function(g){let m=g.uniforms,y=0,_=16;for(let S=0,M=m.length;S<M;S++){let T=Array.isArray(m[S])?m[S]:[m[S]];for(let P=0,L=T.length;P<L;P++){let A=T[P],q=Array.isArray(A.value)?A.value:[A.value],B=Array.isArray(m[S])||Array.isArray(A.value),D=y;for(let k=0,F=q.length;k<F;k++){let U=c(q[k],B),V=y%_,J=V%U.boundary,Z=V+J;y+=J,Z!==0&&_-Z<U.storage&&(y+=_-Z),k===0&&(D=y),y+=U.storage}let z=A.type==="int"?Int32Array:A.type==="uint"?Uint32Array:Float32Array;A.__data=new z((y-D)/Float32Array.BYTES_PER_ELEMENT),A.__offset=D}}let x=y%_;x>0&&(y+=_-x),g.__size=y,g.__cache={}})(u),p=(function(g){let m=i.createBuffer(),y=g.__size,_=g.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,y,_),i.bindBuffer(i.UNIFORM_BUFFER,null),m})(u),s[u.id]=p,u.addEventListener("dispose",h));let d=f.program;n.updateUBOMapping(u,d);let v=e.render.frame;r[u.id]!==v&&((function(g){let m=s[g.id],y=g.uniforms,_=g.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let x=0,S=y.length;x<S;x++){let M=y[x];if(Array.isArray(M))for(let T=0,P=M.length;T<P;T++)o(M[T],x,T,_);else o(M,x,0,_)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}}}Yy.set(-1,0,0,0,1,0,0,0,1);var CR=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Hi=null;function RR(){return Hi===null&&(Hi=new Oa(CR,16,16,gr,Gi),Hi.name="DFG_LUT",Hi.minFilter=ni,Hi.magFilter=ni,Hi.wrapS=Rh,Hi.wrapT=Rh,Hi.generateMipmaps=!1,Hi.needsUpdate=!0),Hi}var Gh=class{constructor(e={}){let{canvas:t=ay(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=bi}=e,d;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let v=p,g=new Set([Gp,Vp,kp]),m=new Set([bi,qs,il,mr,Up,zp]),y=new Uint32Array(4),_=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,M=null,T=[],P=[],L=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,q=!1,B=null,D=null,z=null,k=null;this._outputColorSpace=wi;let F=0,U=0,V=null,J=-1,Z=null,pe=new vt,H=new vt,ue=null,fe=new Xe(0),ae=0,me=t.width,ce=t.height,xe=1,ye=null,ne=null,$=new vt(0,0,me,ce),se=new vt(0,0,me,ce),I=!1,te=new Us,E=new Fa,b=!1,N=!1,X=new Ge,j=new R,Q=new vt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},O=!1;function re(){return V===null?xe:1}let ve,Me,he,qe,we,Ce,mt,lt,Se,Oe,Ke,Bt,gt,Rt,Pt,Pe,st,it,pn,sn,Ft,fn,Zi,G=n;function Fl(C,W){return t.getContext(C,W)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",sd,!1),t.addEventListener("webglcontextrestored",rd,!1),t.addEventListener("webglcontextcreationerror",od,!1),G===null){let W="webgl2";if(G=Fl(W,C),G===null)throw Fl(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}id()}catch(C){throw t.removeEventListener("webglcontextlost",sd,!1),t.removeEventListener("webglcontextrestored",rd,!1),t.removeEventListener("webglcontextcreationerror",od,!1),ke("WebGLRenderer: "+C.message),C}function id(){ve=new VA(G),ve.init(),Ft=new MR(G,ve),Me=new NA(G,ve,e,Ft),he=new xR(G,ve),Me.reversedDepthBuffer&&f&&he.buffers.depth.setReversed(!0),D=G.createFramebuffer(),z=G.createFramebuffer(),k=G.createFramebuffer(),qe=new WA(G),we=new oR,Ce=new SR(G,ve,he,we,Me,Ft,qe),mt=new kA(A),lt=new $w(G),fn=new IA(G,lt),Se=new GA(G,lt,qe,fn),Oe=new jA(G,Se,lt,fn,qe),it=new qA(G,Me,Ce),Pt=new DA(we),Ke=new rR(A,mt,ve,Me,fn,Pt),Bt=new TR(A,we),gt=new lR,Rt=new fR(ve),st=new PA(A,mt,he,Oe,d,l),Pe=new _R(A,Oe,Me),Zi=new AR(G,qe,Me,he),pn=new LA(G,ve,qe),sn=new HA(G,ve,qe),qe.programs=Ke.programs,A.capabilities=Me,A.extensions=ve,A.properties=we,A.renderLists=gt,A.shadowMap=Pe,A.state=he,A.info=qe}v!==bi&&(L=new YA(v,t.width,t.height,a,s,r));let Vt=new $f(A,G);function sd(C){C.preventDefault(),Ca("WebGLRenderer: Context Lost."),q=!0}function rd(){Ca("WebGLRenderer: Context Restored."),q=!1;let C=qe.autoReset,W=Pe.enabled,K=Pe.autoUpdate,ie=Pe.needsUpdate,ee=Pe.type;id(),qe.autoReset=C,Pe.enabled=W,Pe.autoUpdate=K,Pe.needsUpdate=ie,Pe.type=ee}function od(C){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function O0(C){let W=C.target;W.removeEventListener("dispose",O0),(function(K){(function(ie){let ee=we.get(ie).programs;ee!==void 0&&(ee.forEach(function(ge){Ke.releaseProgram(ge)}),ie.isShaderMaterial&&Ke.releaseShaderCache(ie))})(K),we.remove(K)})(W)}function B0(C,W,K,ie){B!==null&&C.isNodeMaterial&&B.setObject(ie,C),b===!0&&Pt.setState(C,K,!1),C.transparent===!0&&C.side===ki&&C.forceSinglePass===!1?(C.side=yn,C.needsUpdate=!0,Ko(C,W,ie),C.side=bo,C.needsUpdate=!0,Ko(C,W,ie),C.side=ki):Ko(C,W,ie)}this.xr=Vt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let C=ve.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=ve.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(C){C!==void 0&&(xe=C,this.setSize(me,ce,!1))},this.getSize=function(C){return C.set(me,ce)},this.setSize=function(C,W,K=!0){Vt.isPresenting?Fe("WebGLRenderer: Can't change size while VR device is presenting."):(me=C,ce=W,t.width=Math.floor(C*xe),t.height=Math.floor(W*xe),K===!0&&(t.style.width=C+"px",t.style.height=W+"px"),L!==null&&L.setSize(t.width,t.height),this.setViewport(0,0,C,W))},this.getDrawingBufferSize=function(C){return C.set(me*xe,ce*xe).floor()},this.setDrawingBufferSize=function(C,W,K){me=C,ce=W,xe=K,t.width=Math.floor(C*K),t.height=Math.floor(W*K),this.setViewport(0,0,C,W)},this.setEffects=function(C){if(v!==bi){if(C){for(let W=0;W<C.length;W++)if(C[W].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}L.setEffects(C||[])}else ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(C){return C.copy(pe)},this.getViewport=function(C){return C.copy($)},this.setViewport=function(C,W,K,ie){C.isVector4?$.set(C.x,C.y,C.z,C.w):$.set(C,W,K,ie),he.viewport(pe.copy($).multiplyScalar(re()).round())},this.getScissor=function(C){return C.copy(se)},this.setScissor=function(C,W,K,ie){C.isVector4?se.set(C.x,C.y,C.z,C.w):se.set(C,W,K,ie),he.scissor(H.copy(se).multiplyScalar(re()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(C){he.setScissorTest(I=C)},this.setOpaqueSort=function(C){ye=C},this.setTransparentSort=function(C){ne=C},this.getClearColor=function(C){return C.copy(st.getClearColor())},this.setClearColor=function(){st.setClearColor(...arguments)},this.getClearAlpha=function(){return st.getClearAlpha()},this.setClearAlpha=function(){st.setClearAlpha(...arguments)},this.clear=function(C=!0,W=!0,K=!0){let ie=0;if(C){let ee=!1;if(V!==null){let ge=V.texture.format;ee=g.has(ge)}if(ee){let ge=V.texture.type,be=m.has(ge),Ee=st.getClearColor(),Re=st.getClearAlpha(),Be=Ee.r,ht=Ee.g,dt=Ee.b;be?(y[0]=Be,y[1]=ht,y[2]=dt,y[3]=Re,G.clearBufferuiv(G.COLOR,0,y)):(_[0]=Be,_[1]=ht,_[2]=dt,_[3]=Re,G.clearBufferiv(G.COLOR,0,_))}else ie|=G.COLOR_BUFFER_BIT}W&&(ie|=G.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),K&&(ie|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ie!==0&&G.clear(ie)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),B=C},this.dispose=function(){t.removeEventListener("webglcontextlost",sd,!1),t.removeEventListener("webglcontextrestored",rd,!1),t.removeEventListener("webglcontextcreationerror",od,!1),st.dispose(),gt.dispose(),Rt.dispose(),Ce.dispose(),we.dispose(),mt.dispose(),Oe.dispose(),Se.dispose(),fn.dispose(),Zi.dispose(),Ke.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",F0),Vt.removeEventListener("sessionend",U0),tr.stop()},this.renderBufferDirect=function(C,W,K,ie,ee,ge){W===null&&(W=oe);let be=ee.isMesh&&ee.matrixWorld.determinantAffine()<0,Ee=(function(ot,wt,hn,Ve,We){wt.isScene!==!0&&(wt=oe),Ce.resetTextureUnits();let di=wt.fog,cd=Ve.isMeshStandardMaterial||Ve.isMeshLambertMaterial||Ve.isMeshPhongMaterial?wt.environment:null,Jo=V===null?A.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:at.workingColorSpace,Qo=Ve.isMeshStandardMaterial||Ve.isMeshLambertMaterial&&!Ve.envMap||Ve.isMeshPhongMaterial&&!Ve.envMap,Ai=mt.get(Ve.envMap||cd,Qo),Dr=Ve.vertexColors===!0&&!!hn.attributes.color&&hn.attributes.color.itemSize===4,Ki=!!hn.attributes.tangent&&(!!Ve.normalMap||Ve.anisotropy>0),hd=!!hn.morphAttributes.position,Or=!!hn.morphAttributes.normal,H1=!!hn.morphAttributes.color,ud=Vi;Ve.toneMapped&&(V!==null&&V.isXRRenderTarget!==!0||(ud=A.toneMapping));let j0=hn.morphAttributes.position||hn.morphAttributes.normal||hn.morphAttributes.color,W1=j0!==void 0?j0.length:0,$e=we.get(Ve),Ji=M.state.lights;if(b===!0&&(N===!0||ot!==Z)){let xt=ot===Z&&Ve.id===J;Pt.setState(Ve,ot,xt)}let pi=!1,dd=!1;Ve.version===$e.__version?$e.needsLights&&$e.lightsStateVersion!==Ji.state.version||We.isBatchedMesh&&$e.batching===!1?pi=!0:We.isBatchedMesh||$e.batching!==!0?We.isBatchedMesh&&$e.batchingColor===!0&&We._colorsTexture===null||We.isBatchedMesh&&$e.batchingColor===!1&&We._colorsTexture!==null||We.isInstancedMesh&&$e.instancing===!1?pi=!0:We.isInstancedMesh||$e.instancing!==!0?We.isSkinnedMesh&&$e.skinning===!1?pi=!0:We.isSkinnedMesh||$e.skinning!==!0?We.isInstancedMesh&&$e.instancingColor===!0&&We.instanceColor===null||We.isInstancedMesh&&$e.instancingColor===!1&&We.instanceColor!==null||We.isInstancedMesh&&$e.instancingMorph===!0&&We.morphTexture===null||We.isInstancedMesh&&$e.instancingMorph===!1&&We.morphTexture!==null||$e.envMap!==Ai||Ve.fog===!0&&$e.fog!==di?pi=!0:$e.numClippingPlanes===void 0||$e.numClippingPlanes===Pt.numPlanes&&$e.numIntersection===Pt.numIntersection?$e.vertexAlphas!==Dr||$e.vertexTangents!==Ki||$e.morphTargets!==hd||$e.morphNormals!==Or||$e.morphColors!==H1||$e.morphTargetsCount!==W1||$e.numLightProbeGrids!==G0(M.state.lightProbeGridArray)?pi=!0:$e.outputColorSpace===Jo&&$e.toneMapping===ud||(dd=!0):pi=!0:pi=!0:pi=!0:pi=!0:(pi=!0,$e.__version=Ve.version);let Ts=$e.currentProgram;pi!==!0&&dd!==!0||(Ts=dd===!0?(function(xt,$n,fi,ta,Y0){let nr=we.get(xt),$0=nr.currentProgram.id+","+ta+","+Y0,na=nr.programVariants.get($0);return na===void 0?(na=Ko(xt,$n,fi),nr.programVariants.set($0,na)):(nr.currentProgram=na,nr.uniformsList=null,nr.outputColorSpace=ta,nr.toneMapping=Y0),na})(Ve,wt,We,Jo,ud):Ko(Ve,wt,We),B&&Ve.isNodeMaterial&&B.onUpdateProgram(Ve,Ts,$e));let X0=!1,ea=!1,pd=!1,Et=Ts.getUniforms(),Xn=$e.uniforms;if(he.useProgram(Ts.program)&&(X0=!0,ea=!0,pd=!0),Ve.id!==J&&(J=Ve.id,ea=!0),X0||Z!==ot){he.buffers.depth.getReversed()&&ot.reversedDepth!==!0&&(ot._reversedDepth=!0,ot.updateProjectionMatrix()),Et.setValue(G,"projectionMatrix",ot.projectionMatrix),Et.setValue(G,"viewMatrix",ot.matrixWorldInverse);let xt=Et.map.cameraPosition;xt!==void 0&&xt.setValue(G,j.setFromMatrixPosition(ot.matrixWorld)),Me.logarithmicDepthBuffer&&Et.setValue(G,"logDepthBufFC",2/(Math.log(ot.far+1)/Math.LN2)),(Ve.isMeshPhongMaterial||Ve.isMeshToonMaterial||Ve.isMeshLambertMaterial||Ve.isMeshBasicMaterial||Ve.isMeshStandardMaterial||Ve.isShaderMaterial)&&Et.setValue(G,"isOrthographic",ot.isOrthographicCamera===!0),Z!==ot&&(Z=ot,ea=!0,pd=!0)}if($e.needsLights&&(Ji.state.sunShadowMap.length>0&&Et.setValue(G,"sunShadowMap",Ji.state.sunShadowMap,Ce),Ji.state.directionalShadowMap.length>0&&Et.setValue(G,"directionalShadowMap",Ji.state.directionalShadowMap,Ce),Ji.state.spotShadowMap.length>0&&Et.setValue(G,"spotShadowMap",Ji.state.spotShadowMap,Ce),Ji.state.pointShadowMap.length>0&&Et.setValue(G,"pointShadowMap",Ji.state.pointShadowMap,Ce)),We.isSkinnedMesh){Et.setOptional(G,We,"bindMatrix"),Et.setOptional(G,We,"bindMatrixInverse");let xt=We.skeleton;xt&&(xt.boneTexture===null&&xt.computeBoneTexture(),Et.setValue(G,"boneTexture",xt.boneTexture,Ce))}We.isBatchedMesh&&(Et.setOptional(G,We,"batchingTexture"),Et.setValue(G,"batchingTexture",We._matricesTexture,Ce),Et.setOptional(G,We,"batchingIdTexture"),Et.setValue(G,"batchingIdTexture",We._indirectTexture,Ce),Et.setOptional(G,We,"batchingColorTexture"),We._colorsTexture!==null&&Et.setValue(G,"batchingColorTexture",We._colorsTexture,Ce));let fd=hn.morphAttributes;if(fd.position===void 0&&fd.normal===void 0&&fd.color===void 0||it.update(We,hn,Ts),(ea||$e.receiveShadow!==We.receiveShadow)&&($e.receiveShadow=We.receiveShadow,Et.setValue(G,"receiveShadow",We.receiveShadow)),(Ve.isMeshStandardMaterial||Ve.isMeshLambertMaterial||Ve.isMeshPhongMaterial)&&Ve.envMap===null&&wt.environment!==null&&(Xn.envMapIntensity.value=wt.environmentIntensity),Xn.dfgLUT!==void 0&&(Xn.dfgLUT.value=RR()),ea){if(Et.setValue(G,"toneMappingExposure",A.toneMappingExposure),$e.needsLights&&(Fn=pd,(Yn=Xn).ambientLightColor.needsUpdate=Fn,Yn.lightProbe.needsUpdate=Fn,Yn.sunLights.needsUpdate=Fn,Yn.sunLightShadows.needsUpdate=Fn,Yn.directionalLights.needsUpdate=Fn,Yn.directionalLightShadows.needsUpdate=Fn,Yn.pointLights.needsUpdate=Fn,Yn.pointLightShadows.needsUpdate=Fn,Yn.spotLights.needsUpdate=Fn,Yn.spotLightShadows.needsUpdate=Fn,Yn.rectAreaLights.needsUpdate=Fn,Yn.hemisphereLights.needsUpdate=Fn),di&&Ve.fog===!0&&Bt.refreshFogUniforms(Xn,di),Bt.refreshMaterialUniforms(Xn,Ve,xe,ce,M.state.transmissionRenderTarget[ot.id]),$e.needsLights&&$e.numLightProbeGrids>0){let xt=x,$n=0;for(let fi of M.state.lightProbeGridArray)fi.texture!==null&&(xt.textures[$n]=fi.texture,xt.min[$n]=fi.boundingBox.min,xt.max[$n]=fi.boundingBox.max,xt.resolution[$n]=fi.resolution,$n++);for(let fi in xt)xt[fi].length=$n;Xn.probesSH.value=xt.textures,Xn.probesMin.value=xt.min,Xn.probesMax.value=xt.max,Xn.probesResolution.value=xt.resolution}Co.upload(G,H0($e),Xn,Ce)}var Yn,Fn;if(Ve.isShaderMaterial&&Ve.uniformsNeedUpdate===!0&&(Co.upload(G,H0($e),Xn,Ce),Ve.uniformsNeedUpdate=!1),Ve.isSpriteMaterial&&Et.setValue(G,"center",We.center),Et.setValue(G,"modelViewMatrix",We.modelViewMatrix),Et.setValue(G,"normalMatrix",We.normalMatrix),Et.setValue(G,"modelMatrix",We.matrixWorld),Ve.uniformsGroups!==void 0){let xt=Ve.uniformsGroups;for(let $n=0,fi=xt.length;$n<fi;$n++){let ta=xt[$n];Zi.update(ta,Ts),Zi.bind(ta,Ts)}}return Ts})(C,W,K,ie,ee);he.setMaterial(ie,be);let Re=K.index,Be=1;if(ie.wireframe===!0){if(Re=Se.getWireframeAttribute(K),Re===void 0)return;Be=2}let ht=K.drawRange,dt=K.attributes.position,Ie=ht.start*Be,rt=(ht.start+ht.count)*Be;ge!==null&&(Ie=Math.max(Ie,ge.start*Be),rt=Math.min(rt,(ge.start+ge.count)*Be)),Re!==null?(Ie=Math.max(Ie,0),rt=Math.min(rt,Re.count)):dt!=null&&(Ie=Math.max(Ie,0),rt=Math.min(rt,dt.count));let rn=rt-Ie;if(rn<0||rn===1/0)return;let It;fn.setup(ee,ie,Ee,K,Re);let Lt=pn;if(Re!==null&&(It=lt.get(Re),Lt=sn,Lt.setIndex(It)),ee.isMesh)ie.wireframe===!0?(he.setLineWidth(ie.wireframeLinewidth*re()),Lt.setMode(G.LINES)):Lt.setMode(G.TRIANGLES);else if(ee.isLine){let ot=ie.linewidth;ot===void 0&&(ot=1),he.setLineWidth(ot*re()),ee.isLineSegments?Lt.setMode(G.LINES):ee.isLineLoop?Lt.setMode(G.LINE_LOOP):Lt.setMode(G.LINE_STRIP)}else ee.isPoints?Lt.setMode(G.POINTS):ee.isSprite&&Lt.setMode(G.TRIANGLES);if(ee.isBatchedMesh)if(ve.get("WEBGL_multi_draw"))Lt.renderMultiDraw(ee._multiDrawStarts,ee._multiDrawCounts,ee._multiDrawCount);else{let ot=ee._multiDrawStarts,wt=ee._multiDrawCounts,hn=ee._multiDrawCount,Ve=Re?lt.get(Re).bytesPerElement:1,We=we.get(ie).currentProgram.getUniforms();for(let di=0;di<hn;di++)We.setValue(G,"_gl_DrawID",di),Lt.render(ot[di]/Ve,wt[di])}else if(ee.isInstancedMesh)Lt.renderInstances(Ie,rn,ee.count);else if(K.isInstancedBufferGeometry){let ot=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,wt=Math.min(K.instanceCount,ot);Lt.renderInstances(Ie,rn,wt)}else Lt.render(Ie,rn)},this.compile=function(C,W,K=null){K===null&&(K=C),B!==null&&B.renderStart(C,W,K),M=Rt.get(K),M.init(W),P.push(M),K.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),C!==K&&C.traverseVisible(function(ee){ee.isLight&&ee.layers.test(W.layers)&&(M.pushLight(ee),ee.castShadow&&M.pushShadow(ee))}),M.setupLights(),B!==null&&B.updateLights(M.state.lightsArray),N=this.localClippingEnabled,b=Pt.init(this.clippingPlanes,N),b===!0&&Pt.setGlobalState(this.clippingPlanes,W),B!==null&&Pe.render(M.state.shadowsArray,K,W);let ie=new Set;return C.traverse(function(ee){if(!(ee.isMesh||ee.isPoints||ee.isLine||ee.isSprite))return;let ge=ee.material;if(ge)if(Array.isArray(ge))for(let be=0;be<ge.length;be++){let Ee=ge[be];B0(Ee,K,W,ee),ie.add(Ee)}else B0(ge,K,W,ee),ie.add(ge)}),M=P.pop(),B!==null&&B.renderEnd(),ie},this.compileAsync=function(C,W,K=null){let ie=this.compile(C,W,K);return new Promise(ee=>{function ge(){ie.forEach(function(be){let Ee=we.get(be).currentProgram;(Ee===void 0||Ee.isReady())&&ie.delete(be)}),ie.size!==0?setTimeout(ge,10):ee(C)}ve.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let ad=null;function F0(){tr.stop()}function U0(){tr.start()}let tr=new ky;function ld(C,W,K,ie){if(C.visible===!1)return;if(C.layers.test(W.layers)){if(C.isGroup)K=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(W);else if(C.isLight)M.pushLight(C),C.castShadow&&M.pushShadow(C);else if(C.isSprite){let ge=W.isArrayCamera?E:te;if(!C.frustumCulled||C.intersectsFrustum(ge)){ie&&Q.setFromMatrixPosition(C.matrixWorld).applyMatrix4(X);let be=Oe.update(C),Ee=C.material;Ee.visible&&S.push(C,be,Ee,K,Q.z,null,W)}}else if(C.isMesh||C.isLine||C.isPoints){let ge=W.isArrayCamera?E:te;if(!C.frustumCulled||C.intersectsFrustum(ge)){let be=Oe.update(C),Ee=C.material;if(ie&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Q.copy(C.boundingSphere.center)):(be.boundingSphere===null&&be.computeBoundingSphere(),Q.copy(be.boundingSphere.center)),Q.applyMatrix4(C.matrixWorld).applyMatrix4(X)),Array.isArray(Ee)){let Re=be.groups;for(let Be=0,ht=Re.length;Be<ht;Be++){let dt=Re[Be],Ie=Ee[dt.materialIndex];Ie&&Ie.visible&&S.push(C,be,Ie,K,Q.z,dt,W)}}else Ee.visible&&S.push(C,be,Ee,K,Q.z,null,W)}}}let ee=C.children;for(let ge=0,be=ee.length;ge<be;ge++)ld(ee[ge],W,K,ie)}function z0(C,W,K,ie){let{opaque:ee,transmissive:ge,transparent:be}=C;M.setupLightsView(K),b===!0&&Pt.setGlobalState(A.clippingPlanes,K),ie&&he.viewport(pe.copy(ie)),ee.length>0&&Ul(ee,W,K),ge.length>0&&Ul(ge,W,K),be.length>0&&Ul(be,W,K),he.buffers.depth.setTest(!0),he.buffers.depth.setMask(!0),he.buffers.color.setMask(!0),he.setPolygonOffset(!1)}function k0(C,W,K,ie){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[ie.id]===void 0){let dt=ve.has("EXT_color_buffer_half_float")||ve.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[ie.id]=new Gn(1,1,{generateMipmaps:!0,type:dt?Gi:bi,minFilter:Ws,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:at.workingColorSpace})}let ee=M.state.transmissionRenderTarget[ie.id],ge=ie.viewport||pe;ee.setSize(ge.z*A.transmissionResolutionScale,ge.w*A.transmissionResolutionScale);let be=A.getRenderTarget(),Ee=A.getActiveCubeFace(),Re=A.getActiveMipmapLevel();A.setRenderTarget(ee),A.getClearColor(fe),ae=A.getClearAlpha(),ae<1&&A.setClearColor(16777215,.5),A.clear(),O&&st.render(K);let Be=A.toneMapping;A.toneMapping=Vi;let ht=ie.viewport;if(ie.viewport!==void 0&&(ie.viewport=void 0),M.setupLightsView(ie),b===!0&&Pt.setGlobalState(A.clippingPlanes,ie),Ul(C,K,ie),Ce.updateMultisampleRenderTarget(ee),Ce.updateRenderTargetMipmap(ee),ve.has("WEBGL_multisampled_render_to_texture")===!1){let dt=!1;for(let Ie=0,rt=W.length;Ie<rt;Ie++){let rn=W[Ie],{object:It,geometry:Lt,material:ot,group:wt}=rn;if(ot.side===ki&&It.layers.test(ie.layers)){let hn=ot.side;ot.side=yn,ot.needsUpdate=!0,V0(It,K,ie,Lt,ot,wt),ot.side=hn,ot.needsUpdate=!0,dt=!0}}dt===!0&&(Ce.updateMultisampleRenderTarget(ee),Ce.updateRenderTargetMipmap(ee))}A.setRenderTarget(be,Ee,Re),A.setClearColor(fe,ae),ht!==void 0&&(ie.viewport=ht),A.toneMapping=Be}function Ul(C,W,K){let ie=W.isScene===!0?W.overrideMaterial:null;for(let ee=0,ge=C.length;ee<ge;ee++){let be=C[ee],{object:Ee,geometry:Re,group:Be}=be,ht=be.material;ht.allowOverride===!0&&ie!==null&&(ht=ie),Ee.layers.test(K.layers)&&V0(Ee,W,K,Re,ht,Be)}}function V0(C,W,K,ie,ee,ge){B!==null&&ee.isNodeMaterial&&B.setObject(C,ee),C.onBeforeRender(A,W,K,ie,ee,ge),C.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),ee.onBeforeRender(A,W,K,ie,C,ge),ee.transparent===!0&&ee.side===ki&&ee.forceSinglePass===!1?(ee.side=yn,ee.needsUpdate=!0,A.renderBufferDirect(K,W,ie,ee,C,ge),ee.side=bo,ee.needsUpdate=!0,A.renderBufferDirect(K,W,ie,ee,C,ge),ee.side=ki):A.renderBufferDirect(K,W,ie,ee,C,ge),C.onAfterRender(A,W,K,ie,ee,ge)}function G0(C){let W=0;for(let K of C)K.texture!==null&&W++;return W}function Ko(C,W,K){W.isScene!==!0&&(W=oe);let ie=we.get(C),ee=M.state.lights,ge=M.state.shadowsArray,be=ee.state.version,Ee=Ke.getParameters(C,ee.state,ge,W,K,M.state.lightProbeGridArray),Re=Ke.getProgramCacheKey(Ee),Be=ie.programs;ie.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?W.environment:null,ie.fog=W.fog;let ht=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ie.envMap=mt.get(C.envMap||ie.environment,ht),ie.envMapRotation=ie.environment!==null&&C.envMap===null?W.environmentRotation:C.envMapRotation,Be===void 0&&(C.addEventListener("dispose",O0),Be=new Map,ie.programs=Be,ie.programVariants=new Map);let dt=Be.get(Re);if(dt!==void 0){if(ie.currentProgram===dt&&ie.lightsStateVersion===be)return W0(C,Ee),dt}else Ee.uniforms=Ke.getUniforms(C),B!==null&&C.isNodeMaterial&&B.build(C,K,Ee),C.onBeforeCompile(Ee,A),dt=Ke.acquireProgram(Ee,Re),Be.set(Re,dt),ie.uniforms=Ee.uniforms;let Ie=ie.uniforms;return(C.isShaderMaterial||C.isRawShaderMaterial)&&C.clipping!==!0||(Ie.clippingPlanes=Pt.uniform),W0(C,Ee),ie.needsLights=(function(rt){return rt.isMeshLambertMaterial||rt.isMeshToonMaterial||rt.isMeshPhongMaterial||rt.isMeshStandardMaterial||rt.isShadowMaterial||rt.isShaderMaterial&&rt.lights===!0})(C),ie.lightsStateVersion=be,ie.needsLights&&(Ie.ambientLightColor.value=ee.state.ambient,Ie.lightProbe.value=ee.state.probe,Ie.sunLights.value=ee.state.sun,Ie.sunLightShadows.value=ee.state.sunShadow,Ie.directionalLights.value=ee.state.directional,Ie.directionalLightShadows.value=ee.state.directionalShadow,Ie.spotLights.value=ee.state.spot,Ie.spotLightShadows.value=ee.state.spotShadow,Ie.rectAreaLights.value=ee.state.rectArea,Ie.ltc_1.value=ee.state.rectAreaLTC1,Ie.ltc_2.value=ee.state.rectAreaLTC2,Ie.pointLights.value=ee.state.point,Ie.pointLightShadows.value=ee.state.pointShadow,Ie.hemisphereLights.value=ee.state.hemi,Ie.sunShadowMatrix.value=ee.state.sunShadowMatrix,Ie.sunShadowCascade.value=ee.state.sunShadowCascade,Ie.directionalShadowMatrix.value=ee.state.directionalShadowMatrix,Ie.spotLightMatrix.value=ee.state.spotLightMatrix,Ie.spotLightMap.value=ee.state.spotLightMap,Ie.pointShadowMatrix.value=ee.state.pointShadowMatrix),ie.numLightProbeGrids=G0(M.state.lightProbeGridArray),ie.currentProgram=dt,ie.uniformsList=null,dt}function H0(C){if(C.uniformsList===null){let W=C.currentProgram.getUniforms();C.uniformsList=Co.seqWithValue(W.seq,C.uniforms)}return C.uniformsList}function W0(C,W){let K=we.get(C);K.outputColorSpace=W.outputColorSpace,K.batching=W.batching,K.batchingColor=W.batchingColor,K.instancing=W.instancing,K.instancingColor=W.instancingColor,K.instancingMorph=W.instancingMorph,K.skinning=W.skinning,K.morphTargets=W.morphTargets,K.morphNormals=W.morphNormals,K.morphColors=W.morphColors,K.morphTargetsCount=W.morphTargetsCount,K.numClippingPlanes=W.numClippingPlanes,K.numIntersection=W.numClipIntersection,K.vertexAlphas=W.vertexAlphas,K.vertexTangents=W.vertexTangents,K.toneMapping=W.toneMapping}function q0(C){let W=we.get(C);return W.__readFormat===C.format&&W.__readType===C.type||(W.__readFormat=C.format,W.__readType=C.type,W.__formatReadable=Me.textureFormatReadable(C.format),W.__typeReadable=Me.textureTypeReadable(C.type)),W}tr.setAnimationLoop(function(C){ad&&ad(C)}),typeof self<"u"&&tr.setContext(self),this.setAnimationLoop=function(C){ad=C,Vt.setAnimationLoop(C),C===null?tr.stop():tr.start()},Vt.addEventListener("sessionstart",F0),Vt.addEventListener("sessionend",U0),this.render=function(C,W){if(W!==void 0&&W.isCamera!==!0)return void ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(q===!0)return;B!==null&&B.renderStart(C,W);let K=Vt.enabled===!0&&Vt.isPresenting===!0,ie=L!==null&&(V===null||K)&&L.begin(A,V);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),Vt.enabled!==!0||Vt.isPresenting!==!0||L!==null&&L.isCompositing()!==!1||(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(W),W=Vt.getCamera()),C.isScene===!0&&C.onBeforeRender(A,C,W,V),M=Rt.get(C,P.length),M.init(W),M.state.textureUnits=Ce.getTextureUnits(),P.push(M),X.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?E.setFromArrayCamera(W):te.setFromProjectionMatrix(X,Tf,W.reversedDepth),N=this.localClippingEnabled,b=Pt.init(this.clippingPlanes,N),S=gt.get(C,T.length),S.init(),T.push(S),this.info.render.frame++,Vt.enabled===!0&&Vt.isPresenting===!0){let ge=A.xr.getDepthSensingMesh();ge!==null&&ld(ge,W,-1/0,A.sortObjects)}ld(C,W,0,A.sortObjects),S.finish(),B!==null&&B.updateLights(M.state.lightsArray),A.sortObjects===!0&&S.sort(ye,ne),O=Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1,O&&st.addToRenderList(S,C),this.info.autoReset===!0&&this.info.reset(),b===!0&&Pt.beginShadows();let ee=M.state.shadowsArray;if(Pe.render(ee,C,W),b===!0&&Pt.endShadows(),(ie&&L.hasRenderPass())===!1){let ge=S.opaque,be=S.transmissive;if(M.setupLights(),W.isArrayCamera){let Ee=W.cameras;if(be.length>0)for(let Re=0,Be=Ee.length;Re<Be;Re++)k0(ge,be,C,Ee[Re]);O&&st.render(C);for(let Re=0,Be=Ee.length;Re<Be;Re++){let ht=Ee[Re];z0(S,C,ht,ht.viewport)}}else be.length>0&&k0(ge,be,C,W),O&&st.render(C),z0(S,C,W)}V!==null&&U===0&&(Ce.updateMultisampleRenderTarget(V),Ce.updateRenderTargetMipmap(V)),ie&&L.end(A),C.isScene===!0&&C.onAfterRender(A,C,W),fn.resetDefaultState(),J=-1,Z=null,P.pop(),P.length>0?(M=P[P.length-1],Ce.setTextureUnits(M.state.textureUnits),b===!0&&Pt.setGlobalState(A.clippingPlanes,M.state.camera)):M=null,T.pop(),S=T.length>0?T[T.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(C,W,K){let ie=we.get(C);ie.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ie.__autoAllocateDepthBuffer===!1&&(ie.__useRenderToTexture=!1),we.get(C.texture).__webglTexture=W,we.get(C.depthTexture).__webglTexture=ie.__autoAllocateDepthBuffer?void 0:K,ie.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,W){let K=we.get(C);K.__webglFramebuffer=W,K.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(C,W=0,K=0){V=C,F=W,U=K;let ie=null,ee=!1,ge=!1;if(C){let be=we.get(C);if(be.__useDefaultFramebuffer!==void 0)return he.bindFramebuffer(G.FRAMEBUFFER,be.__webglFramebuffer),pe.copy(C.viewport),H.copy(C.scissor),ue=C.scissorTest,he.viewport(pe),he.scissor(H),he.setScissorTest(ue),void(J=-1);if(be.__webglFramebuffer===void 0)Ce.setupRenderTarget(C);else if(be.__hasExternalTextures)Ce.rebindTextures(C,we.get(C.texture).__webglTexture,we.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Be=C.depthTexture;if(be.__boundDepthTexture!==Be){if(Be!==null&&we.has(Be)&&(C.width!==Be.image.width||C.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(C)}}let Ee=C.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ge=!0);let Re=we.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(ie=Array.isArray(Re[W])?Re[W][K]:Re[W],ee=!0):ie=C.samples>0&&Ce.useMultisampledRTT(C)===!1?we.get(C).__webglMultisampledFramebuffer:Array.isArray(Re)?Re[K]:Re,pe.copy(C.viewport),H.copy(C.scissor),ue=C.scissorTest}else pe.copy($).multiplyScalar(xe).floor(),H.copy(se).multiplyScalar(xe).floor(),ue=I;if(K!==0&&(ie=D),he.bindFramebuffer(G.FRAMEBUFFER,ie)&&he.drawBuffers(C,ie),he.viewport(pe),he.scissor(H),he.setScissorTest(ue),ee){let be=we.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+W,be.__webglTexture,K)}else if(ge){let be=W;for(let Ee=0;Ee<C.textures.length;Ee++){let Re=we.get(C.textures[Ee]);G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0+Ee,Re.__webglTexture,K,be)}}else if(C!==null&&K!==0){let be=we.get(C.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,be.__webglTexture,K)}J=-1},this.readRenderTargetPixels=function(C,W,K,ie,ee,ge,be,Ee=0){if(!C||!C.isWebGLRenderTarget)return void ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=we.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be],Array.isArray(Re)&&(Re=Re[0])),Re){he.bindFramebuffer(G.FRAMEBUFFER,Re);try{let Be=C.textures[Ee],ht=Be.format,dt=Be.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let Ie=q0(Be);if(Ie.__formatReadable===!1)return void ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)return void ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");W>=0&&W<=C.width-ie&&K>=0&&K<=C.height-ee&&G.readPixels(W,K,ie,ee,Ft.convert(ht),Ft.convert(dt),ge)}finally{let Be=V!==null?we.get(V).__webglFramebuffer:null;he.bindFramebuffer(G.FRAMEBUFFER,Be)}}},this.readRenderTargetPixelsAsync=async function(C,W,K,ie,ee,ge,be,Ee=0){if(!C||!C.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Re=we.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&be!==void 0&&(Re=Re[be],Array.isArray(Re)&&(Re=Re[0])),Re){if(W>=0&&W<=C.width-ie&&K>=0&&K<=C.height-ee){he.bindFramebuffer(G.FRAMEBUFFER,Re);let Be=C.textures[Ee],ht=Be.format,dt=Be.type;C.textures.length>1&&G.readBuffer(G.COLOR_ATTACHMENT0+Ee);let Ie=q0(Be);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let rt=G.createBuffer();G.bindBuffer(G.PIXEL_PACK_BUFFER,rt),G.bufferData(G.PIXEL_PACK_BUFFER,ge.byteLength,G.STREAM_READ),G.readPixels(W,K,ie,ee,Ft.convert(ht),Ft.convert(dt),0),G.bindBuffer(G.PIXEL_PACK_BUFFER,null);let rn=V!==null?we.get(V).__webglFramebuffer:null;he.bindFramebuffer(G.FRAMEBUFFER,rn);let It=G.fenceSync(G.SYNC_GPU_COMMANDS_COMPLETE,0);return G.flush(),await cy(G,It,4),G.bindBuffer(G.PIXEL_PACK_BUFFER,rt),G.getBufferSubData(G.PIXEL_PACK_BUFFER,0,ge),G.bindBuffer(G.PIXEL_PACK_BUFFER,null),G.deleteBuffer(rt),G.deleteSync(It),ge}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,W=null,K=0){let ie=Math.pow(2,-K),ee=Math.floor(C.image.width*ie),ge=Math.floor(C.image.height*ie),be=W!==null?W.x:0,Ee=W!==null?W.y:0;Ce.setTexture2D(C,0),G.copyTexSubImage2D(G.TEXTURE_2D,K,0,0,be,Ee,ee,ge),he.unbindTexture()},this.copyTextureToTexture=function(C,W,K=null,ie=null,ee=0,ge=0){let be,Ee,Re,Be,ht,dt,Ie,rt,rn,It=C.isCompressedTexture?C.mipmaps[ge]:C.image;if(K!==null)be=K.max.x-K.min.x,Ee=K.max.y-K.min.y,Re=K.isBox3?K.max.z-K.min.z:1,Be=K.min.x,ht=K.min.y,dt=K.isBox3?K.min.z:0;else{let Ai=Math.pow(2,-ee);be=Math.floor(It.width*Ai),Ee=Math.floor(It.height*Ai),Re=C.isDataArrayTexture?It.depth:C.isData3DTexture?Math.floor(It.depth*Ai):1,Be=0,ht=0,dt=0}ie!==null?(Ie=ie.x,rt=ie.y,rn=ie.z):(Ie=0,rt=0,rn=0);let Lt=Ft.convert(W.format),ot=Ft.convert(W.type),wt;W.isData3DTexture?(Ce.setTexture3D(W,0),wt=G.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(Ce.setTexture2DArray(W,0),wt=G.TEXTURE_2D_ARRAY):(Ce.setTexture2D(W,0),wt=G.TEXTURE_2D),he.activeTexture(G.TEXTURE0),he.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,W.flipY),he.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),he.pixelStorei(G.UNPACK_ALIGNMENT,W.unpackAlignment);let hn=he.getParameter(G.UNPACK_ROW_LENGTH),Ve=he.getParameter(G.UNPACK_IMAGE_HEIGHT),We=he.getParameter(G.UNPACK_SKIP_PIXELS),di=he.getParameter(G.UNPACK_SKIP_ROWS),cd=he.getParameter(G.UNPACK_SKIP_IMAGES);he.pixelStorei(G.UNPACK_ROW_LENGTH,It.width),he.pixelStorei(G.UNPACK_IMAGE_HEIGHT,It.height),he.pixelStorei(G.UNPACK_SKIP_PIXELS,Be),he.pixelStorei(G.UNPACK_SKIP_ROWS,ht),he.pixelStorei(G.UNPACK_SKIP_IMAGES,dt);let Jo=C.isDataArrayTexture||C.isData3DTexture,Qo=W.isDataArrayTexture||W.isData3DTexture;if(C.isDepthTexture){let Ai=we.get(C),Dr=we.get(W),Ki=we.get(Ai.__renderTarget),hd=we.get(Dr.__renderTarget);he.bindFramebuffer(G.READ_FRAMEBUFFER,Ki.__webglFramebuffer),he.bindFramebuffer(G.DRAW_FRAMEBUFFER,hd.__webglFramebuffer);for(let Or=0;Or<Re;Or++)Jo&&(G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,we.get(C).__webglTexture,ee,dt+Or),G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,we.get(W).__webglTexture,ge,rn+Or)),G.blitFramebuffer(Be,ht,Be+be,ht+Ee,Ie,rt,Ie+be,rt+Ee,G.DEPTH_BUFFER_BIT,G.NEAREST);he.bindFramebuffer(G.READ_FRAMEBUFFER,null),he.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else if(ee!==0||C.isRenderTargetTexture||we.has(C)){let Ai=we.get(C),Dr=we.get(W);he.bindFramebuffer(G.READ_FRAMEBUFFER,z),he.bindFramebuffer(G.DRAW_FRAMEBUFFER,k);for(let Ki=0;Ki<Re;Ki++)Jo?G.framebufferTextureLayer(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ai.__webglTexture,ee,dt+Ki):G.framebufferTexture2D(G.READ_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Ai.__webglTexture,ee),Qo?G.framebufferTextureLayer(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,Dr.__webglTexture,ge,rn+Ki):G.framebufferTexture2D(G.DRAW_FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,Dr.__webglTexture,ge),ee!==0?G.blitFramebuffer(Be,ht,Be+be,ht+Ee,Ie,rt,Ie+be,rt+Ee,G.COLOR_BUFFER_BIT,G.NEAREST):Qo?G.copyTexSubImage3D(wt,ge,Ie,rt,rn+Ki,Be,ht,be,Ee):G.copyTexSubImage2D(wt,ge,Ie,rt,Be,ht,be,Ee);he.bindFramebuffer(G.READ_FRAMEBUFFER,null),he.bindFramebuffer(G.DRAW_FRAMEBUFFER,null)}else Qo?C.isDataTexture||C.isData3DTexture?G.texSubImage3D(wt,ge,Ie,rt,rn,be,Ee,Re,Lt,ot,It.data):W.isCompressedArrayTexture?G.compressedTexSubImage3D(wt,ge,Ie,rt,rn,be,Ee,Re,Lt,It.data):G.texSubImage3D(wt,ge,Ie,rt,rn,be,Ee,Re,Lt,ot,It):C.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,ge,Ie,rt,be,Ee,Lt,ot,It.data):C.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,ge,Ie,rt,It.width,It.height,Lt,It.data):G.texSubImage2D(G.TEXTURE_2D,ge,Ie,rt,be,Ee,Lt,ot,It);he.pixelStorei(G.UNPACK_ROW_LENGTH,hn),he.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ve),he.pixelStorei(G.UNPACK_SKIP_PIXELS,We),he.pixelStorei(G.UNPACK_SKIP_ROWS,di),he.pixelStorei(G.UNPACK_SKIP_IMAGES,cd),ge===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&G.generateMipmap(wt),he.unbindTexture()},this.initRenderTarget=function(C){we.get(C).__webglFramebuffer===void 0&&Ce.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Ce.setTextureCube(C,0):C.isData3DTexture?Ce.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Ce.setTexture2DArray(C,0):Ce.setTexture2D(C,0),he.unbindTexture()},this.resetState=function(){F=0,U=0,V=null,he.reset(),fn.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Tf}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var Qe={id:"trip",name:"\u51FA\u5DEE",caseShell:16758741,caseTrim:16774892,casePaw:16092077,casePocket:13680639,lidStrap:16092077,rug:11069135,rugEdge:16774892,lining:13212275,lidInner:15982528,ground:16242878,bg:16642009,matcap:{key:[1,.95,.84],fill:[.62,.72,.9],ambient:[.64,.61,.58],rim:[1,.96,.9],keyGain:.5},items:{},decals:["ring"],decalColor:"#f58bad"},qh={"shirt.collar":16774892,"shirt.button":16752575,"shirt.pin":16777215,"jeans.bow":16774892,"jeans.heart":16758741,"jeans.stitch":16777215,"book.pages":16774892,"book.spine":16229315,"book.ribbon":13680639,"book.heart":16092077,"book.sticker":16777215,"book.sticker.face":16507840,"book.sticker.ear":13219317,"charger.cable":11069135,"charger.plug":16767144,"charger.plug.tip":16774892,"charger.star":16774079,"charger.eye":9071210,"charger.blush":16361656,"bottle.lid":9427390,"bottle.straw":16758741,"bottle.bow":16774892,"bottle.face":5982824,"bottle.blush":16361656,"ball.stripe":16774892,"ball.mint":11069135,"ball.heart":16752575,"ball.star":16774079,"ball.valve":16774892,"camera.plate":16774892,"camera.side":10868991,"camera.ring":11069135,"camera.ring2":16767144,"camera.glass":5982824,"camera.shutter":16092077,"camera.window":16774079,"camera.bow":16758741,"camera.strap":16774892,"camera.charm":10868991,"socks.cuff":16774892,"socks.bow":16774892,"socks.paw":16774892,"hat.band":16767144,"hat.bow":16758741,"hat.flower":16777215,"hat.flower.core":16774079,"laptop.screen":16774892,"laptop.keys":16774892,"laptop.rainbow1":16758741,"laptop.rainbow2":16774079,"laptop.rainbow3":11069135,"laptop.star1":16767144,"laptop.star2":16758741,"laptop.star3":13680639,"laptop.sticker":16777215,"laptop.sticker.ear":16758741,"laptop.heart":16092077,"kit.zip":16774892,"kit.paw":16774892,"kit.charm":16111024,"toy.muzzle":16767144,"toy.belly":16774892,"toy.earInner":14086651,"toy.nose":9067068,"toy.eye":4861474,"toy.blush":16361656,"toy.bow":16774892},Zf=[{id:"trip",name:"\u51FA\u5DEE",packed:!0},{id:"beach",name:"\u6D77\u6EE9",packed:!0},{id:"holiday",name:"\u8282\u65E5",packed:!1},{id:"winter",name:"\u51AC\u65E5",packed:!1}],xr=Qe,Po=()=>xr,Xs=i=>typeof i=="number"?i:parseInt(String(i).replace("#",""),16);function PR(i){let e={};for(let n of ut)i.items&&i.items[n.id]!=null&&(e[n.id]=Xs(i.items[n.id]));let t={};for(let[n,s]of Object.entries(i.accents||{}))t[n]=Xs(s);return{...Qe,...i,caseShell:Xs(i.caseShell??Qe.caseShell),caseTrim:Xs(i.caseTrim??Qe.caseTrim),lining:Xs(i.lining??Qe.lining),lidInner:Xs(i.lidInner??Qe.lidInner),ground:Xs(i.ground??Qe.ground),bg:Xs(i.bg??Qe.bg),matcap:{...Qe.matcap,...i.matcap||{}},items:e,accents:{...qh,...t},decals:Array.isArray(i.decals)?i.decals:[]}}async function IR(i){let e=new AbortController,t=setTimeout(()=>e.abort(),2500);try{let n=await fetch(new URL("assets/themes/"+i+"/theme.json",document.baseURI).href,{signal:e.signal});if(!n.ok)throw new Error("HTTP "+n.status);return PR(await n.json())}finally{clearTimeout(t)}}async function Zy(i){let e=i;if(!e)try{e=localStorage.getItem("g01.theme")||"trip"}catch{e="trip"}return Kf(e)}async function Kf(i){let e=Zf.find(t=>t.id===i);if(!e||!e.packed||i===Qe.id)xr=Qe;else try{xr=await IR(i)}catch{xr=Qe}try{localStorage.setItem("g01.theme",xr.id)}catch{}return xr}function Jf(i){let e=xr.decals||[];if(!e.length)return null;let t=2166136261;for(let n of i)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return e[t%e.length]}var Ky=i=>{let e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]},Jy=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2];function Qy(i=Qe.matcap){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=n.createImageData(256,256),r=i.key||Qe.matcap.key,o=i.fill||Qe.matcap.fill,a=i.ambient||Qe.matcap.ambient,l=i.rim||Qe.matcap.rim,c=i.keyGain??.78,h=Ky([-.5,.62,.6]),u=Ky([.6,-.35,.5]);for(let p=0;p<256;p++)for(let d=0;d<256;d++){let v=(d+.5)/256*2-1,g=1-(p+.5)/256*2,m=v*v+g*g,y=Math.sqrt(Math.max(0,1-m)),_=[v,g,y],x=Math.max(0,Jy(_,h)),S=Math.max(0,Jy(_,u)),M=x**28*.55,T=(1-y)**3*.28,P=(p*256+d)*4;for(let L=0;L<3;L++){let A=a[L]+r[L]*(c*x**1.5+M)+o[L]*.42*S+l[L]*T;s.data[P+L]=Math.round(Math.min(1,A)*255)}s.data[P+3]=255}n.putImageData(s,0,0);let f=new Ui(t);return f.colorSpace=wi,f}var Qf=(i,e,t)=>Math.max(e,Math.min(t,i));function Le(i,e,t,n=.04,s=2){n=Math.min(n,i/2-1e-4,e/2-1e-4,t/2-1e-4);let r=new ei(i,e,t,s,s,s),o=i/2-n,a=e/2-n,l=t/2-n,c=r.attributes.position,h=r.attributes.normal;for(let u=0;u<c.count;u++){let f=c.getX(u),p=c.getY(u),d=c.getZ(u),v=Qf(f,-o,o),g=Qf(p,-a,a),m=Qf(d,-l,l),y=f-v,_=p-g,x=d-m,S=Math.hypot(y,_,x)||1;y/=S,_/=S,x/=S,c.setXYZ(u,v+y*n,g+_*n,m+x*n),h.setXYZ(u,y,_,x)}return r}function le(i,e=[0,0,0],t=[0,0,0],n=null,s={}){let r=new Ge().compose(new R(e[0],e[1],e[2]),new Tt().setFromEuler(new Hn(t[0],t[1],t[2])),new R(...n||[1,1,1]));return i.applyMatrix4(r),{geo:i,...s}}var jt=(i,e,t,n=18)=>new Cn(i,e,t,n),Ze=(i,e=16,t=12,...n)=>new Vs(i,e,t,...n),Kt=Math.PI/2;function e_(i,e=[0,0,0],t=[0,0,0]){let n=new Ge().compose(new R(e[0],e[1],e[2]),new Tt().setFromEuler(new Hn(t[0],t[1],t[2])),new R(1,1,1));for(let s of i)s.geo.applyMatrix4(n);return i}function $s(i,e,t=[0,0,0],n=[0,0,0]){let s=o=>le(Ze(i*.55,10,8),[o*i*.62,0,0],[0,0,o*.5],[1.3,.5,.8],{accent:e}),r=le(Ze(i*.32,8,6),[0,0,.004],[0,0,0],[1,.75,1],{accent:e});return e_([s(-1),s(1),r],t,n)}function Io(i,e=.02){let t=i,n=new Mi;n.moveTo(0,-t),n.bezierCurveTo(-1.4*t,-.4*t,-1.6*t,.75*t,-.55*t,.85*t),n.bezierCurveTo(-.2*t,.9*t,0,.7*t,0,.45*t),n.bezierCurveTo(0,.7*t,.2*t,.9*t,.55*t,.85*t),n.bezierCurveTo(1.6*t,.75*t,1.4*t,-.4*t,0,-t);let s=new ks(n,{depth:e,bevelEnabled:!0,bevelThickness:e*.3,bevelSize:e*.3,bevelSegments:2,curveSegments:10});return s.translate(0,0,-e/2),s}var jh=(i,e,t,n=.02)=>le(Io(i,n),t,[-Kt,0,0],null,{accent:e});function NR(i,e=.012){let t=new Mi;for(let s=0;s<10;s++){let r=s%2?i*.45:i,o=Math.PI/2+s/10*Math.PI*2;s?t.lineTo(Math.cos(o)*r,Math.sin(o)*r):t.moveTo(Math.cos(o)*r,Math.sin(o)*r)}t.closePath();let n=new ks(t,{depth:e,bevelEnabled:!1,curveSegments:4});return n.translate(0,0,-e/2),n}var Ys=(i,e,t,n=0)=>le(NR(i),t,[-Kt,0,n],[1,1,1],{accent:e});function ll(i,e,t,n=[0,0,0]){let s=[le(Ze(i,10,8),[0,-i*.9,0],[0,0,0],[1.15,1,.4],{accent:e})];for(let[r,o,a]of[[-1.15,.45,.55],[-.42,1.05,.6],[.42,1.05,.6],[1.15,.45,.55]])s.push(le(Ze(i*a,8,6),[r*i,o*i,0],[0,0,0],[1,1,.4],{accent:e}));return e_(s,t,n)}function Xh(i){let e=[],t=[],n=[],s=[];for(let o of i){let a=o.geo.index?o.geo.toNonIndexed():o.geo,l=a.attributes.position,c=a.attributes.normal;for(let h=0;h<l.count;h++){let u=l.getX(h),f=l.getY(h),p=l.getZ(h);e.push(u,f,p),t.push(c.getX(h),c.getY(h),c.getZ(h)),n.push(o.where&&o.where(u,f,p)||o.accent||"base"),s.push(o.shade??1)}}let r=new bt;return r.setAttribute("position",new De(e,3)),r.setAttribute("normal",new De(t,3)),r.setAttribute("color",new De(new Float32Array(e.length),3)),r.userData={role:n,shade:s},r.computeBoundingSphere(),r}function t_(i,e,t){let n=new Xe(e),s=i.attributes.color,{role:r,shade:o}=i.userData,a={};for(let l=0;l<r.length;l++){let c=n;r[l]!=="base"&&(c=a[r[l]]||(a[r[l]]=new Xe(t[r[l]]??16777215))),s.setXYZ(l,c.r*o[l],c.g*o[l],c.b*o[l])}s.needsUpdate=!0}function DR(i,e,t,n,s=.01){let r=new Mi,o=i/2-s,a=e/2-s,l=.05;r.moveTo(-o+l,-a),r.lineTo(o-l,-a),r.quadraticCurveTo(o,-a,o,-a+l),r.lineTo(o,a-l),r.quadraticCurveTo(o,a,o-l,a),r.lineTo(n,a),r.absarc(0,a,n,0,Math.PI,!0),r.lineTo(-o+l,a),r.quadraticCurveTo(-o,a,-o,a-l),r.lineTo(-o,-a+l),r.quadraticCurveTo(-o,-a,-o+l,-a);let c=Math.max(.004,t-2*s),h=new ks(r,{depth:c,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:10});return h.rotateX(Math.PI/2),h.translate(0,c/2,0),h}var OR={shirt:()=>[le(Le(.36,.2,.46,.06),[0,0,.01]),le(Le(.13,.17,.22,.05),[-.225,0,-.09],[0,.22,0]),le(Le(.13,.17,.22,.05),[.225,0,-.09],[0,-.22,0]),le(Le(.37,.08,.08,.035),[0,-.06,.21],[0,0,0],null,{shade:1.05}),le(Le(.17,.05,.07,.02),[0,.1,-.2],[0,0,0],null,{accent:"shirt.collar"}),le(Le(.04,.014,.26,.006),[0,.103,.04],[0,0,0],null,{shade:.9}),jh(.034,"shirt.button",[0,.1,.07],.014),le(Ze(.028,8,6),[-.075,.102,.02],[0,.3,0],[1.4,.3,.7],{accent:"shirt.pin"}),le(Ze(.02,8,6),[.07,.102,.1],[0,-.4,0],[1.3,.3,.6],{accent:"shirt.pin"})],jeans:()=>[le(Le(.5,.26,.18,.06),[0,0,-.18]),le(Le(.17,.26,.38,.055),[-.135,-.01,.08],[0,-.04,0]),le(Le(.17,.26,.38,.055),[.135,-.01,.08],[0,.08,0]),le(Le(.5,.02,.05,.01),[0,.135,-.245],[0,0,0],null,{shade:1.06}),le(Le(.12,.012,.09,.02),[-.15,.134,-.17],[0,0,0],null,{shade:.93}),le(Le(.12,.012,.09,.02),[.15,.134,-.17],[0,0,0],null,{shade:.93}),...$s(.045,"jeans.bow",[0,.142,-.21],[.15,0,0]),jh(.045,"jeans.heart",[.135,.124,.02],.012),...[-.218,-.052,.052,.218].map(i=>le(Le(.012,.012,.34,.004),[i,.124,.09],[0,0,0],null,{accent:"jeans.stitch"}))],book:()=>[le(Le(.46,.32,.34,.025)),le(jt(.045,.045,.46,12),[0,0,-.165],[0,0,Kt],null,{accent:"book.spine"}),le(Le(.42,.27,.025,.01),[0,0,.172],[0,0,0],null,{accent:"book.pages"}),le(Le(.04,.012,.1,.004),[.1,-.1,.225],[0,0,.15],null,{accent:"book.ribbon"}),jh(.075,"book.heart",[0,.163,0],.016),le(jt(.062,.062,.012,16),[.12,.163,-.08],[0,0,0],[1,1,1],{accent:"book.sticker"}),le(jt(.04,.04,.014,14),[.12,.164,-.08],[0,0,0],[1,1,1],{accent:"book.sticker.face"}),le(Ze(.016,8,6),[.095,.166,-.105],[0,0,0],[.8,.4,1.2],{accent:"book.sticker.ear"}),le(Ze(.016,8,6),[.145,.166,-.105],[0,0,0],[.8,.4,1.2],{accent:"book.sticker.ear"})],charger:()=>[le(Le(.2,.2,.16,.045),[-.1,0,0]),le(jt(.018,.018,.07,8),[-.14,.13,0],[0,0,0],[1,1,1],{shade:.96}),le(jt(.018,.018,.07,8),[-.06,.13,0],[0,0,0],[1,1,1],{shade:.96}),le(jt(.009,.009,.012,6),[-.125,.03,.082],[Kt,0,0],[1,1,1],{accent:"charger.eye"}),le(jt(.009,.009,.012,6),[-.075,.03,.082],[Kt,0,0],[1,1,1],{accent:"charger.eye"}),le(Ze(.03,8,6),[-.145,-.01,.08],[0,0,0],[1,.7,.3],{accent:"charger.blush"}),le(Ze(.03,8,6),[-.055,-.01,.08],[0,0,0],[1,.7,.3],{accent:"charger.blush"}),le(new Ln(.13,.03,8,28),[.08,-.07,0],[Kt,0,0],null,{accent:"charger.cable"}),le(new Ln(.1,.028,8,28),[.08,-.072,0],[Kt,0,0],null,{accent:"charger.cable"}),le(jt(.022,.022,.08,10),[.08,-.01,-.15],[Kt,0,0],null,{accent:"charger.plug"}),le(jt(.012,.012,.03,8),[.08,-.01,-.2],[Kt,0,0],null,{accent:"charger.plug.tip"}),Ys(.035,"charger.star",[-.03,-.035,.17],.4)],bottle:()=>[le(jt(.15,.135,.34,20),[0,-.07,0]),le(jt(.155,.155,.03,20),[0,.1,0],[0,0,0],null,{accent:"bottle.lid"}),le(Ze(.15,20,12),[0,.1,0],[0,0,0],[1,.55,1],{accent:"bottle.lid"}),le(Ze(.045,10,8),[-.085,.175,0],[0,0,0],[1,1,.6],{accent:"bottle.lid"}),le(Ze(.045,10,8),[.085,.175,0],[0,0,0],[1,1,.6],{accent:"bottle.lid"}),le(jt(.014,.014,.16,8),[.03,.18,0],[0,0,-.25],null,{accent:"bottle.straw"}),...$s(.03,"bottle.bow",[.02,.195,.02],[0,0,0]),le(Ze(.012,8,6),[-.045,0,.152],[0,0,0],[1,.5,.4],{accent:"bottle.face"}),le(Ze(.012,8,6),[.045,0,.152],[0,0,0],[1,.5,.4],{accent:"bottle.face"}),le(Ze(.009,6,5),[0,-.02,.153],[0,0,0],[1,1,.4],{accent:"bottle.face"}),le(Ze(.022,8,6),[-.078,-.015,.138],[0,0,0],[1,.7,.3],{accent:"bottle.blush"}),le(Ze(.022,8,6),[.078,-.015,.138],[0,0,0],[1,.7,.3],{accent:"bottle.blush"})],ball:()=>[le(Ze(.25,22,14),[0,0,0],[0,0,0],null,{where:(i,e,t)=>{let n=Math.floor((Math.atan2(t,i)+Math.PI)/(Math.PI/3));return n===2?"ball.mint":n%2===0?"ball.stripe":null}}),le(Io(.05,.02),[.02,.03,.242],[0,0,0],null,{accent:"ball.heart"}),Ys(.022,"ball.star",[-.1,-.08,.222],.3),Ys(.018,"ball.star",[-.04,-.14,.196],-.4),Ys(.02,"ball.star",[.05,-.13,.206],.8),le(jt(.025,.025,.015,10),[0,.248,0],[0,0,0],null,{accent:"ball.valve"})],camera:()=>[le(Le(.38,.2,.26,.03),[0,0,-.04]),le(Le(.26,.014,.24,.012),[-.05,.103,-.04],[0,0,0],null,{accent:"camera.plate"}),le(Le(.1,.014,.24,.006),[.13,.103,-.04],[0,0,0],null,{accent:"camera.side"}),le(Le(.012,.16,.22,.006),[.19,0,-.04],[0,0,0],null,{accent:"camera.side"}),le(jt(.115,.12,.17,20),[0,0,.185],[Kt,0,0],null,{shade:1.12}),le(jt(.095,.095,.03,20),[0,0,.262],[Kt,0,0],null,{accent:"camera.ring"}),le(jt(.08,.08,.012,20),[0,0,.279],[Kt,0,0],null,{accent:"camera.ring2"}),le(jt(.065,.065,.012,20),[0,0,.286],[Kt,0,0],null,{accent:"camera.glass"}),le(Le(.12,.05,.1,.02),[0,.115,-.06],[0,0,0],null,{accent:"camera.plate"}),le(Le(.05,.02,.012,.004),[0,.125,-.008],[0,0,0],null,{accent:"camera.ring"}),le(Le(.05,.02,.04,.006),[-.12,.105,-.1],[0,0,0],null,{accent:"camera.shutter"}),le(Le(.05,.014,.04,.004),[.1,.104,-.12],[0,0,0],null,{accent:"camera.window"}),...$s(.045,"camera.bow",[.14,.118,-.02],[0,.3,0]),le(Le(.022,.012,.12,.005),[.17,-.1,.08],[0,0,0],null,{accent:"camera.strap"}),le(new Ln(.07,.011,6,18),[.14,-.112,.16],[Kt,0,0],null,{accent:"camera.strap"}),le(Ze(.02,8,6),[.14,-.09,.235],[0,0,0],[1,1,.8],{accent:"camera.charm"})],socks:()=>[le(Le(.13,.11,.24,.025),[-.035,0,-.03],[0,0,0],null,{where:(i,e,t)=>e>.02&&t<-.09?"socks.cuff":null}),le(Le(.2,.11,.13,.025),[.035,0,.085]),...$s(.03,"socks.bow",[-.035,.058,-.075],[0,0,0]),...ll(.011,"socks.paw",[0,.056,.075],[-Kt,0,0]),...ll(.011,"socks.paw",[.07,.056,.1],[-Kt,.3,0])],hat:()=>[le(jt(.25,.23,.03,26),[0,-.075,0]),le(jt(.125,.145,.16,22),[0,0,0],[0,0,0],null,{where:(i,e)=>e<-.045?"hat.band":null}),...$s(.06,"hat.bow",[.03,-.055,.155],[.1,0,0]),le(Ze(.02,8,6),[-.04,-.045,.15],[0,0,0],[1,1,.5],{accent:"hat.flower"}),le(Ze(.01,6,5),[-.04,-.043,.158],[0,0,0],[1,1,.5],{accent:"hat.flower.core"})],laptop:()=>[le(DR(.5,.36,.05,.05,.012)),le(Le(.5,.03,.045,.012),[0,.012,-.165],[0,0,0],null,{shade:.92}),le(Le(.42,.01,.16,.004),[0,.027,-.08],[0,0,0],null,{accent:"laptop.screen"}),le(new Ln(.07,.004,4,14,Math.PI),[.1,.033,-.05],[-Kt,0,0],null,{accent:"laptop.rainbow1"}),le(new Ln(.06,.004,4,14,Math.PI),[.1,.033,-.05],[-Kt,0,0],null,{accent:"laptop.rainbow2"}),le(new Ln(.05,.004,4,14,Math.PI),[.1,.033,-.05],[-Kt,0,0],null,{accent:"laptop.rainbow3"}),Ys(.014,"laptop.star1",[-.12,.033,-.1],.2),Ys(.014,"laptop.star2",[-.05,.033,-.05],-.3),Ys(.014,"laptop.star3",[.02,.033,-.12],.5),Ys(.014,"laptop.star1",[-.13,.033,-.03],.1),...[0,.035,.07].map((i,e)=>le(Le(.3,.008,.028,.004),[0,.028,i],[0,0,0],null,{accent:"laptop.keys",shade:e%2?.96:1})),le(Le(.08,.006,.04,.004),[0,.029,.105],[0,0,0],null,{accent:"laptop.keys",shade:.97}),le(jt(.03,.03,.008,14),[-.1,.03,.13],[0,0,0],null,{accent:"laptop.sticker"}),le(Ze(.008,6,5),[-.11,.034,.112],[0,0,0],[.6,.3,1.3],{accent:"laptop.sticker.ear"}),le(Ze(.008,6,5),[-.09,.034,.112],[0,0,0],[.6,.3,1.3],{accent:"laptop.sticker.ear"}),jh(.018,"laptop.heart",[-.07,.03,.14],.008)],kit:()=>[le(new Cn(.1,.1,.28,18,1,!1,Math.PI,Math.PI).rotateZ(-Math.PI/2),[0,-.1,0]),le(Le(.28,.03,.2,.012),[0,-.085,0]),le(Le(.28,.014,.02,.005),[0,.004,0],[0,0,0],null,{accent:"kit.zip"}),le(Le(.06,.012,.026,.005),[.165,-.01,0],[0,0,.5],null,{accent:"kit.zip"}),...ll(.016,"kit.paw",[0,-.02,.078],[-.78,0,0]),le(Ze(.018,8,6),[.185,-.035,0],[0,0,0],[1,1,.9],{accent:"kit.charm"})],toy:()=>[le(Ze(.115,16,12),[0,-.04,0],[0,0,0],[1,.85,.75],{where:(i,e,t)=>e<-.04&&t>.055?"toy.belly":null}),le(Ze(.09,16,12),[0,.065,.02]),le(Ze(.042,10,8),[-.078,.145,.01]),le(Ze(.042,10,8),[.078,.145,.01]),le(Ze(.026,8,6),[-.078,.148,.046],[0,0,0],[1,1,.5],{accent:"toy.earInner"}),le(Ze(.026,8,6),[.078,.148,.046],[0,0,0],[1,1,.5],{accent:"toy.earInner"}),le(Ze(.04,10,8),[0,.05,.105],[0,0,0],[1,.8,.6],{accent:"toy.muzzle"}),le(Ze(.012,6,5),[0,.058,.128],[0,0,0],[1,.8,.6],{accent:"toy.nose"}),le(Ze(.014,8,6),[-.035,.085,.1],[0,0,0],[1,1,.5],{accent:"toy.eye"}),le(Ze(.014,8,6),[.035,.085,.1],[0,0,0],[1,1,.5],{accent:"toy.eye"}),le(Ze(.018,8,6),[-.06,.045,.09],[0,0,0],[1,.7,.4],{accent:"toy.blush"}),le(Ze(.018,8,6),[.06,.045,.09],[0,0,0],[1,.7,.4],{accent:"toy.blush"}),le(Ze(.045,10,8),[-.135,-.03,.03]),le(Ze(.045,10,8),[.135,-.03,.03]),le(Ze(.035,8,6),[-.07,-.11,.07]),le(Ze(.035,8,6),[.07,-.11,.07]),...$s(.032,"toy.bow",[.1,.172,.02],[0,0,-.5])]};function n_(i){let e=ut[i],t=Xh((OR[e.id]||(()=>[le(Le(...e.size,.03))]))());return e.id==="socks"&&t.scale(1.3,1.3,1.3),t}function i_(){return Le(1,.026,.07,.008)}function s_(){return Le(.085,.038,.1,.012)}function Yh(i){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");if(i==="ring")n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.arc(64/2,64/2,64/2-6,0,Math.PI*2),n.stroke(),n.filter="blur(2px)",n.drawImage(t,0,0);else{let r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64)}let s=new Ui(t);return s.colorSpace=wi,s}function r_(i,e=Qe.decalColor){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(s.translate(256/2,256/2),s.fillStyle=e,s.strokeStyle=e,s.lineCap="round",s.lineJoin="round",i==="palm"){s.lineWidth=16,s.beginPath(),s.moveTo(-14,96),s.quadraticCurveTo(-6,20,14,-26),s.stroke(),s.lineWidth=12;for(let[o,a]of[[-92,-18],[-70,-62],[-16,-86],[40,-70],[78,-26]])s.beginPath(),s.moveTo(14,-26),s.quadraticCurveTo((14+o)/2,(a-26)/2-40,o,a),s.stroke()}else if(i==="sun"){s.beginPath(),s.arc(0,0,44,0,Math.PI*2),s.fill(),s.lineWidth=12;for(let o=0;o<8;o++){let a=o/8*Math.PI*2;s.beginPath(),s.moveTo(Math.cos(a)*66,Math.sin(a)*66),s.lineTo(Math.cos(a)*92,Math.sin(a)*92),s.stroke()}}else if(i==="shell"){s.beginPath(),s.moveTo(0,84);for(let o=0;o<=8;o++){let a=Math.PI+o/8*Math.PI;s.lineTo(Math.cos(a)*92,Math.sin(a)*92+14)}s.closePath(),s.fill()}else{s.beginPath();for(let o=0;o<10;o++){let a=o%2?40:96,l=-Math.PI/2+o/10*Math.PI*2;s.lineTo(Math.cos(l)*a,Math.sin(l)*a)}s.closePath(),s.fill()}let r=new Ui(n);return r.colorSpace=wi,r}var Ss=document.querySelector("#c"),em=new URLSearchParams(location.search),o_={aa:em.get("aa")!=="0"&&ze.RENDER.antialias,pr:em.has("pr")?on(Number(em.get("pr"))||1,.25,2):Math.min(window.devicePixelRatio,ze.RENDER.maxPixelRatio)},BR=2,ml=ze.CASE,_s=null,Xt=null,Qt=null;var Oo=new R(0,1.6,1).normalize(),a_=new R(0,Oo.z,-Oo.y).normalize(),l_=-.12,nu=Qe,Lo=null,$h=null,br=null,gl=ze.LIMITS.maxItems,vl=ut.map((i,e)=>n_(e)),dm=ut.map(i=>new dn({color:16777215,vertexColors:!0,transparent:(i.alpha??1)<1,opacity:i.alpha??1})),FR=new ln({color:0}),qi=ut.map((i,e)=>{let t=new Si(vl[e],dm[e],gl);return t.instanceMatrix.setUsage(yr),t.frustumCulled=!1,t.userData.type=e,t.count=0,t}),Js=ut.map(()=>[]),ri=new Si(new dr(1,18).rotateX(-Math.PI/2),new ln({map:Yh("blob"),color:7032678,transparent:!0,opacity:.5,depthWrite:!1}),gl);ri.instanceMatrix.setUsage(yr);ri.frustumCulled=!1;ri.count=0;ri.renderOrder=1;var Kh=[],om=0,y_=12,UR=7297678,zR=16758531,c_=.012,__=new dn({color:UR}),x_=new dn({color:zR}),ji=new Si(i_(),__,y_),Ms=new Si(s_(),x_,y_);for(let i of[ji,Ms])i.instanceMatrix.setUsage(yr),i.frustumCulled=!1,i.count=0,i.visible=!1,i.renderOrder=2;var Jh=[],dl=0;function pm(){let i=dl>0&&br!=="silhouette";ji.visible=i,Ms.visible=i}var S_={shirt:{aspect:512/384},jeans:{aspect:443/512},book:{aspect:512/493},charger:{aspect:512/471},bottle:{aspect:361/512,face:"cam"},ball:{aspect:512/461,face:"cam"},camera:{aspect:512/441},socks:{aspect:394/512},hat:{aspect:512/321},laptop:{aspect:512/430},kit:{aspect:512/363},toy:{aspect:451/512,face:"cam"}},xs={},kR=new Ka;for(let[i,e]of Object.entries(S_)){let t="assets/items/"+i+".png",n=kR.load(t,()=>{xs[i].ready=!0,fm(xs[i])},void 0,()=>console.error("[pic] \u8D34\u9762\u56FE\u52A0\u8F7D\u5931\u8D25: "+t));n.colorSpace=wi,n.anisotropy=4;let s=new Si(new ti(1,1),new ln({map:n,transparent:!0,alphaTest:.05}),gl);s.instanceMatrix.setUsage(yr),s.frustumCulled=!1,s.count=0,s.visible=!1,s.renderOrder=2,xs[i]={mesh:s,free:[],count:0,aspect:e.aspect,face:e.face||"top",ready:!1}}var VR=vl.map(i=>{i.computeBoundingBox();let e=i.boundingBox;return{top:e.max.y,w:e.max.x-e.min.x,h:e.max.y-e.min.y,d:e.max.z-e.min.z}}),GR=new Tt().setFromAxisAngle(new R(1,0,0),-Math.PI/2),cl=new Tt,Sr=new R;function fm(i){i.mesh.visible=i.ready&&i.count>0&&br!=="silhouette"}function h_(i){if(i.pic===void 0||i.pic<0)return;let e=i.type,t=xs[ut[e].id];if(!t)return;if(i.fog){Ot.makeScale(0,0,0),t.mesh.setMatrixAt(i.pic,Ot),t.mesh.instanceMatrix.needsUpdate=!0;return}let n=VR[e],s=i.pop||1,r,o;if(t.face==="cam"){r=Math.min(2*i.half.x,n.w)*.92,o=r/t.aspect;let a=Math.min(2*i.half.y,n.h)*.92;o>a&&(o=a,r=o*t.aspect),cl.copy(i.body.quaternion).invert(),Sr.copy(Oo).applyQuaternion(cl);let l=(Math.abs(Sr.x)*i.half.x+Math.abs(Sr.y)*i.half.y+Math.abs(Sr.z)*i.half.z+.004)*s;Sr.copy(Oo).multiplyScalar(l).add(i.body.position),cl.copy(Qt.quaternion)}else{r=Math.min(2*i.half.x,n.w)*.92,o=r/t.aspect;let a=Math.min(2*i.half.z,n.d)*.92;o>a&&(o=a,r=o*t.aspect),cl.copy(i.body.quaternion).multiply(GR),Sr.set(0,(Math.max(i.half.y,n.top)+.004)*s,0).applyQuaternion(i.body.quaternion).add(i.body.position)}li.set(r*s,o*s,1),Ot.compose(Sr,cl,li),t.mesh.setMatrixAt(i.pic,Ot),t.mesh.instanceMatrix.needsUpdate=!0}function HR(i){let e=xs[ut[i.type].id];e&&(i.pic=e.free.length?e.free.pop():e.count++,e.mesh.count=e.count,fm(e))}function WR(i){if(i.pic===void 0||i.pic<0)return;let e=xs[ut[i.type].id];e&&(Ot.makeScale(0,0,0),e.mesh.setMatrixAt(i.pic,Ot),e.mesh.instanceMatrix.needsUpdate=!0,e.free.push(i.pic)),i.pic=-1}var M_=11187910,qR="#1f2a44",jR=.03,b_=Le(1,1,1,.12),w_=new dn({color:M_}),oi=new Si(b_,w_,gl);function XR(){let e=document.createElement("canvas");e.width=e.height=128;let t=e.getContext("2d");t.fillStyle=qR,t.font='bold 104px system-ui, -apple-system, "Segoe UI", "Noto Sans", sans-serif',t.textAlign="center",t.textBaseline="middle",t.fillText("?",128/2,128/2+6);let n=new Ui(e);return n.colorSpace=wi,n}var ai=new Si(new ti(1,1),new ln({map:XR(),transparent:!0,depthWrite:!1}),gl);for(let i of[oi,ai])i.instanceMatrix.setUsage(yr),i.frustumCulled=!1,i.count=0,i.visible=!1;oi.userData.fog=!0;ai.renderOrder=3;var xn=[],E_=!1;function T_(){oi.count=ai.count=xn.length,iu()}function iu(){let i=E_&&br!=="silhouette";oi.visible=i&&oi.count>0,ai.visible=i&&ai.count>0}function A_(i){E_=!!i,iu()}var No=new dn({color:Qe.caseShell}),pl=new dn({color:Qe.lining}),am=new dn({color:Qe.lidInner}),ii=new dn({color:Qe.caseTrim}),Qh=new dn({color:Qe.casePaw}),lm=new dn({color:Qe.casePocket}),eu=new dn({color:Qe.caseTrim}),cm=new dn({color:Qe.lidStrap}),YR=new ln({color:14278115}),mm=new ln({color:Qe.ground}),$R=new ln({color:16777215}),fl=new xi,C_=[],R_=Ao.degToRad(-105),ZR=0,Nn={hinge:null,closed:!1,anim:null},hl=null,ul=null,si=null;function At(i,e,t,n,s,r=fl){let o=new zt(i,e);return o.position.set(t,n,s),o.userData.mat=e,r.add(o),C_.push(o),o}function KR(){let{w:i,d:e,h:t,wall:n}=ml,s=.01;At(Le(i+2*n+2*s,.16,e+2*n+2*s,.05),pl,0,-.08,0);for(let y of[-1,1])At(Le(n,t,e+2*n+2*s,.03),No,y*(i/2+s+n/2),t/2,0),At(new ei(s,t-.03,e),pl,y*(i/2+s/2),(t-.03)/2,0),At(Le(i,t,n,.03),No,0,t/2,y*(e/2+s+n/2)),At(new ei(i,t-.03,s),pl,0,(t-.03)/2,y*(e/2+s/2)),At(Le(n+2*s+.04,.03,e+2*n+2*s+.04,.012),ii,y*(i/2+s+n/2),t+.015,0),At(Le(i,.03,n+2*s+.04,.012),ii,0,t+.015,y*(e/2+s+n/2));let r=i/2+s+n/2,o=e/2+s+n/2,a=e/2+s+n;for(let y of[-1,1])for(let _ of[-1,1])At(Le(.28,.28,.28,.09),ii,y*r,-.02,_*o);At(Le(i*.4,.08,.08,.03),No,0,t*.55,a+.03),At(Xh($s(.12,null,[0,0,0],[Math.PI/2,0,0])),ii,-.16,t*.55,a+.075),At(new Ln(.03,.008,6,12),ii,.28,t*.55-.045,a+.06),At(Io(.11,.03),ii,.28,t*.55-.19,a+.06),At(Io(.065,.014),Qh,.28,t*.55-.19,a+.082);for(let[y,_,x]of[[.78,.26,.2],[1.02,.58,-.35],[-.92,.33,.5]])At(Xh(ll(.055,null,[0,0,0],[0,0,x])),Qh,y,_,a+.004);let l=new xi;l.position.set(0,t,-(e/2+s+n)),l.rotation.x=R_,fl.add(l),At(new Cn(.045,.045,i*.92,10).rotateZ(Math.PI/2),ii,0,t,-(e/2+s+n));let c=e+2*n+2*s;At(Le(i+2*n+2*s,.12,c,.05),No,0,.06,c/2,l),At(Le(i-.1,.04,e-.1,.015),am,0,-.02,c/2,l);for(let y of[-1,1])for(let _ of[.03,c-.03])At(Le(.26,.2,.26,.08),ii,y*(i/2+n+s),.06,_,l);At(Le(i-.4,.012,c*.38,.01),lm,0,-.047,c*.78,l);let h=i-.4,u=c*.38,f=c*.78;for(let y=0;y<5;y++)At(Le(.014,.004,u-.08,.002),eu,-h/2+.1+y*(h-.2)/4,-.0545,f,l);for(let y=0;y<3;y++)At(Le(h-.08,.004,.014,.002),eu,0,-.0545,f-u/2+.1+y*(u-.2)/2,l);At(Le(h+.06,.014,.07,.006),ii,0,-.05,f-u/2,l);let p=.5,d=.2,v=.92,g=Math.hypot(2*p,v-d),m=Math.atan2(v-d,2*p);for(let y of[-1,1]){let _=y*(p+.08),x=(d+v)/2;for(let S of[-1,1])At(Le(g,.01,.07,.005),cm,_,-.047,x,l).rotation.y=S*m;for(let S of[-1,1])for(let M of[-1,1])At(Le(.1,.012,.1,.03),ii,_+S*p,-.05,x+M*(v-d)/2,l)}si=new zt(new ti(.7,.7),new ln({transparent:!0,depthWrite:!1,opacity:.92})),si.rotation.x=Math.PI/2,si.position.set(i*.22,-.045,c*.42),si.visible=!1,l.add(si),Nn.hinge=l}var su=new xi,P_=[],I_=new ln({color:Qe.rug}),L_=new ln({color:Qe.rugEdge}),Jt={w:5.4,d:4.8,x:0,z:.3,r:.42,inset:.24};function tm(i,e,t){let n=new Mi,s=i/2,r=e/2;return n.moveTo(-s+t,-r),n.lineTo(s-t,-r),n.absarc(s-t,-r+t,t,-Math.PI/2,0,!1),n.lineTo(s,r-t),n.absarc(s-t,r-t,t,0,Math.PI/2,!1),n.lineTo(-s+t,r),n.absarc(-s+t,r-t,t,Math.PI/2,Math.PI,!1),n.lineTo(-s,-r+t),n.absarc(-s+t,-r+t,t,Math.PI,Math.PI*1.5,!1),n}function nm(i,e,t,n,s){let r=new yo(i,6);r.rotateX(-Math.PI/2);let o=new zt(r,e);return o.position.set(n,t,s),su.add(o),o}function JR(i){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");n.fillStyle=i,n.beginPath(),n.arc(64/2,64/2,64*.16,0,Math.PI*2),n.fill();let s=new Ui(t);return s.colorSpace=wi,s.wrapS=s.wrapT=Ch,s}function QR(){nm(tm(Jt.w,Jt.d,Jt.r),L_,-.17,Jt.x,Jt.z),nm(tm(Jt.w-2*Jt.inset,Jt.d-2*Jt.inset,Jt.r-.2),I_,-.169,Jt.x,Jt.z);let i=JR("#fff6ec");i.repeat.set(1/.6,1/.6),nm(tm(Jt.w-2*Jt.inset,Jt.d-2*Jt.inset,Jt.r-.2),new ln({map:i,transparent:!0,depthWrite:!1}),-.167,Jt.x,Jt.z);let e=-.17,t=x=>{let S=new dn({color:x});return P_.push(S),S},n=t(11069135),s=t(9427390),r=t(16092077),o=t(16774892),a=t(10868991),l=t(13680639),c=t(15982528),h=(x,S,M,T,P,L)=>{let A=new zt(x,S);return A.position.set(M,T,P),L&&A.rotation.set(L[0],L[1],L[2]),su.add(A),A},u=(x,S,M)=>new Vs(.15,10,8).scale(x,S,M),f=-1.82,p=1.35;h(new Cn(.2,.15,.26,12),r,f,e+.13,p),h(new Cn(.17,.17,.02,12),c,f,e+.26,p),h(u(1.25,.45,.75),n,f-.11,e+.36,p+.03,[0,.4,.5]),h(u(1.25,.45,.75),s,f+.11,e+.36,p-.02,[0,-.6,-.45]),h(u(.5,1.6,.5),n,f,e+.45,p,[.2,0,.1]);let d=1.08,v=1.52;h(Le(.44,.018,.3,.008),o,d,e+.01,v,[0,.18,0]),h(Le(.44,.018,.3,.008),a,d+.02,e+.03,v+.01,[0,-.1,0]),h(Le(.44,.018,.3,.008),l,d-.01,e+.05,v-.01,[0,.05,0]),h(Io(.09,.012),r,d,e+.068,v-.01,[-Math.PI/2,0,.4]);let g=-.78,m=1.74;h(new Cn(.15,.12,.3,14),o,g,e+.15,m),h(new dr(.12,14).rotateX(-Math.PI/2),r,g,e+.302,m),h(new Ln(.085,.022,8,14),o,g+.17,e+.16,m,[0,Math.PI/2,0]);let y=1.92,_=.5;h(new Cn(.075,.075,.62,12).rotateX(Math.PI/2),c,y,e+.075,_),h(new Cn(.08,.08,.09,12).rotateX(Math.PI/2),l,y,e+.075,_)}var hm=[],N_=null,e2=.9,im=new R;function t2(i){let e=0;for(let t of hm)im.copy(t).project(i),e=Math.max(e,Math.abs(im.x),Math.abs(im.y));return e}function D_(){_s=new Gh({canvas:Ss,antialias:o_.aa,powerPreference:"high-performance"}),_s.setPixelRatio(o_.pr),_s.shadowMap.enabled=!1,Xt=new Pa,Xt.background=new Xe(Qe.bg),Qt=new An(48,1,.1,60),hl=new zt(new ti(30,30),mm),hl.rotation.x=-Math.PI/2,hl.position.y=-.17,Xt.add(hl),ul=new zt(new ti(ml.w+2.4,ml.d+2.4),new ln({map:Yh("blob"),color:13209504,transparent:!0,opacity:.6,depthWrite:!1})),ul.rotation.x=-Math.PI/2,ul.position.y=-.165,Xt.add(ul),Xt.add(su),QR(),Xt.add(fl),KR();for(let e of qi)Xt.add(e);Xt.add(ri),Xt.add(ji),Xt.add(Ms),Xt.add(oi),Xt.add(ai);for(let e of Object.values(xs))Xt.add(e.mesh);let i=Yh("ring");for(let e=0;e<4;e++){let t=new Da(new mo({map:i,color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));t.visible=!1,t.renderOrder=10,Xt.add(t),Mr.push(t)}return _t.mesh=new zt(vl[0],new ln({color:16773800,side:yn,transparent:!0,opacity:.9,depthWrite:!1})),_t.mesh.visible=!1,_t.mesh.renderOrder=5,Xt.add(_t.mesh),fl.updateMatrixWorld(!0),fl.traverse(e=>{if(!e.isMesh)return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;for(let n of[t.min.x,t.max.x])for(let s of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])hm.push(e.localToWorld(new R(n,s,r)))}),N_=new In().setFromPoints(hm).getCenter(new R),ru(nu),{renderer:_s,scene:Xt,camera:Qt}}function ru(i){nu=i,$h&&$h.dispose(),$h=Qy(i.matcap||Qe.matcap);for(let e of[...dm,No,pl,am,ii,Qh,lm,eu,cm,__,x_,w_,...P_])e.matcap=$h,e.needsUpdate=!0;ut.forEach((e,t)=>t_(vl[t],(i.items&&i.items[e.id])??e.color,i.accents||qh)),No.color.set(i.caseShell),pl.color.set(i.lining),am.color.set(i.lidInner??i.lining),ii.color.set(i.caseTrim),Qh.color.set(i.casePaw??Qe.casePaw),lm.color.set(i.casePocket??Qe.casePocket),eu.color.set(i.caseTrim),cm.color.set(i.lidStrap??Qe.lidStrap),Xt&&Xt.background.set(br==="silhouette"?16777215:i.bg),mm.color.set(i.ground),I_.color.set(i.rug??Qe.rug),L_.color.set(i.rugEdge??Qe.rugEdge),ou(Lo)}function ou(i){Lo=i||null,si&&(si.visible=!!Lo&&br!=="silhouette",Lo&&(si.material.map&&si.material.map.dispose(),si.material.map=r_(Lo,nu.decalColor||Qe.decalColor),si.material.needsUpdate=!0))}function O_(i){br=i||null;let e=br==="silhouette";qi.forEach((t,n)=>t.material=e?FR:dm[n]);for(let t of C_)t.material=e?YR:t.userData.mat;hl.material=e?$R:mm,Xt.background.set(e?16777215:nu.bg),ri.visible=!e,ul.visible=!e,su.visible=!e,pm();for(let t of Object.values(xs))fm(t);iu();for(let t of Mr)t.visible=!1;_t.item=null,si.visible=!e&&!!Lo}function gm(i,e){let t=i?ZR:R_;if(Nn.anim=null,Nn.closed=i,!e){Nn.hinge.rotation.x=t;return}Nn.anim={t0:performance.now(),from:Nn.hinge.rotation.x,to:t}}function B_(i){if(!Nn.anim)return;let e=on((i-Nn.anim.t0)/ze.LID_MS,0,1),t=1-(1-e)**3;Nn.hinge.rotation.x=Nn.anim.from+(Nn.anim.to-Nn.anim.from)*t,e>=1&&(Nn.anim=null)}function F_(){return Nn.closed}var Ot=new Ge,Ks=new R,tu=new Tt,n2=new R(1,1,1),i2=new Tt,li=new R;function u_(i){if(i.shadow<0)return;let{x:e,y:t,z:n,w:s}=i.body.quaternion,r=1-2*(t*t+n*n),o=2*(e*t-n*s),a=2*(e*n+t*s),l=2*(e*t+n*s),c=1-2*(e*e+n*n),h=2*(t*n-e*s),u=2*(e*n-t*s),f=2*(t*n+e*s),p=1-2*(e*e+t*t),d=i.half.x,v=i.half.y,g=i.half.z,m=Math.abs(r)*d+Math.abs(o)*v+Math.abs(a)*g,y=Math.abs(u)*d+Math.abs(f)*v+Math.abs(p)*g,_=Math.abs(l)*d+Math.abs(c)*v+Math.abs(h)*g;Ks.set(i.body.position.x,i.body.position.y-_+.006,i.body.position.z),li.set(m*1.3,1,y*1.3),Ot.compose(Ks,i2,li),ri.setMatrixAt(i.shadow,Ot),ri.instanceMatrix.needsUpdate=!0}function s2(i){i.shadow=Kh.length?Kh.pop():om++,ri.count=om}function r2(i){i.shadow<0||(Ot.makeScale(0,0,0),ri.setMatrixAt(i.shadow,Ot),ri.instanceMatrix.needsUpdate=!0,Kh.push(i.shadow),i.shadow=-1)}var o2=new Tt().setFromAxisAngle(new R(0,1,0),Math.PI/4),sm=new Tt,Zh=new R;function d_(i){if(i.strap<0)return;let t=ut[i.type].shape==="box"?2*Math.hypot(i.half.x,i.half.z)*.92:2*i.half.x*.8;sm.copy(i.body.quaternion).multiply(o2),Zh.set(0,i.half.y+c_,0).applyQuaternion(i.body.quaternion).add(i.body.position),li.set(t,1,1),Ot.compose(Zh,sm,li),ji.setMatrixAt(i.strap,Ot),Zh.set(0,i.half.y+c_+.034,0).applyQuaternion(i.body.quaternion).add(i.body.position),Ot.compose(Zh,sm,n2),Ms.setMatrixAt(i.strap,Ot),ji.instanceMatrix.needsUpdate=!0,Ms.instanceMatrix.needsUpdate=!0}function a2(i){i.strap=Jh.length?Jh.pop():dl++,ji.count=dl,Ms.count=dl,pm()}function l2(i){i.strap<0||(Ot.makeScale(0,0,0),ji.setMatrixAt(i.strap,Ot),Ms.setMatrixAt(i.strap,Ot),ji.instanceMatrix.needsUpdate=!0,Ms.instanceMatrix.needsUpdate=!0,Jh.push(i.strap),i.strap=-1)}function c2(i){let e=(i.pop||1)*2;Ks.copy(i.body.position),tu.copy(i.body.quaternion),li.set(i.half.x*e,i.half.y*e,i.half.z*e),Ot.compose(Ks,tu,li),oi.setMatrixAt(i.fogSlot,Ot),oi.instanceMatrix.needsUpdate=!0}function wr(i){if(i.fog){c2(i),i.needSync=!1,u_(i),d_(i),h_(i);return}Ks.copy(i.body.position),tu.copy(i.body.quaternion);let e=i.pop||1;li.set(e,e,e),Ot.compose(Ks,tu,li),qi[i.type].setMatrixAt(i.slot,Ot),qi[i.type].instanceMatrix.needsUpdate=!0,i.needSync=!1,u_(i),d_(i),h_(i)}function vm(i){let e=Js[i.type];i.fog=!1,i.fogSlot=-1,i.slot=e.length,e.push(i),qi[i.type].count=e.length,i.shadow>=0||s2(i),i.fixed&&!(i.strap>=0)&&a2(i),S_[ut[i.type].id]&&!(i.pic>=0)&&HR(i),wr(i)}function U_(i){let e=Js[i.type],t=e.length-1;if(i.slot!==t){let n=e[t];e[i.slot]=n,n.slot=i.slot,wr(n)}e.pop(),qi[i.type].count=t,i.slot=-1}function z_(i){let e=xn.length-1;if(i.fogSlot!==e){let t=xn[e];xn[i.fogSlot]=t,t.fogSlot=i.fogSlot,wr(t)}xn.pop(),i.fogSlot=-1,T_()}function Qs(i){i.fog?z_(i):U_(i),r2(i),l2(i),WR(i)}function k_(i){i.fog||i.slot<0||(U_(i),i.fogSlot=xn.length,xn.push(i),i.fog=!0,T_(),wr(i))}function V_(i){if(!i.fog)return;z_(i),i.fog=!1;let e=Js[i.type];i.slot=e.length,e.push(i),qi[i.type].count=e.length,wr(i)}function G_(){for(let i of Js)i.length=0;for(let i of qi)i.count=0;Kh.length=0,om=0,ri.count=0,Jh.length=0,dl=0,ji.count=0,Ms.count=0,pm();for(let i of Object.values(xs))i.free.length=0,i.count=0,i.mesh.count=0,i.mesh.visible=!1;xn.length=0,oi.count=0,ai.count=0,iu()}function H_(){let i=xn.length;for(let e of Js)i+=e.length;return i}function p_(i){return i.body.sleepState!==BR?(wr(i),i.needSync=!0,!0):i.needSync?(wr(i),!0):!1}function au(){let i=!1;for(let e of Js)for(let t of e)p_(t)&&(i=!0);for(let e of xn)p_(e)&&(i=!0);if(i)for(let e of qi)e.count&&(e.instanceMatrix.needsUpdate=!0)}var Do=new Map,Mr=[],h2=0,_t={mesh:null,item:null,t0:0,ms:0},Zs=0,Bo=!1,rm=0,f_=new Hn,m_=new Tt,um=new Tt;function ym(i){Bo=!!i,Bo&&_m()}function _m(){for(let i of Do.keys())i.pop=1;Do.clear();for(let i of Mr)i.visible=!1;_t.item=null,Zs=0}function xm(i){Bo||!i||i.state!=="inCase"||(Do.set(i,performance.now()),i.needSync=!0)}function W_(i){if(Bo||!Mr.length)return;let e=Mr[h2++%Mr.length];e.position.set(i.x,i.y,i.z),e.userData.t0=performance.now(),e.visible=!0,e.material.opacity=.95}function Sm(i,e){Bo||!_t.mesh||(_t.item=i,_t.t0=performance.now(),_t.ms=e)}function yl(i){Bo||(Zs=Math.min(1,Zs+i))}function q_(i){let e=rm?Math.min(.1,(i-rm)/1e3):0;rm=i,Zs>0&&(Zs=Math.max(0,Zs-Te.SHAKE_DECAY*e));for(let[t,n]of Do){if(t.state!=="inCase"){t.pop=1,Do.delete(t);continue}let s=(i-n)/Te.PRESS_MS;s>=1?(t.pop=1,t.needSync=!0,Do.delete(t)):(t.pop=1+(Te.PRESS_POP-1)*(s<.35?s/.35:1-(s-.35)/.65),t.needSync=!0)}for(let t of Mr){if(!t.visible)continue;let n=(i-t.userData.t0)/Te.RING_MS;if(n>=1){t.visible=!1;continue}let s=Te.RING_SIZE*(.25+.75*zl.outCubic(n));t.scale.set(s,s,1),t.material.opacity=.95*(1-n*n)}if(_t.item){let t=_t.item;if((i-_t.t0)/_t.ms>=1||t.state!=="inCase")_t.item=null;else{if(_t.mesh.position.copy(t.body.position),_t.mesh.quaternion.copy(t.body.quaternion),t.fog){_t.mesh.geometry=b_;let s=(t.pop||1)*2*1.1;_t.mesh.scale.set(t.half.x*s,t.half.y*s,t.half.z*s)}else{_t.mesh.geometry=vl[t.type];let s=1.1+.035*Math.sin(i/45);_t.mesh.scale.set(s,s,s)}_t.mesh.material.opacity=.55+.4*Math.sin(i/60)}}_t.mesh.visible=!!_t.item}var lu=new Ja,g_=new de,j_=new Pn(new R(0,1,0),0),u2=new Pn(new R(0,1,0),0),ys=new R;function Mm(i,e){let t=Ss.getBoundingClientRect();g_.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),lu.setFromCamera(g_,Qt)}var v_=[...qi,oi];function bm(i,e){Mm(i,e);for(let s of v_)s.boundingSphere=null;let t=lu.intersectObjects(v_,!1);if(!t.length)return null;let n=(t[0].object.userData.fog?xn:Js[t[0].object.userData.type])[t[0].instanceId];return n&&n.state==="inCase"?{item:n,point:{x:t[0].point.x,y:t[0].point.y,z:t[0].point.z}}:null}function cu(i,e){return Mm(i,e),lu.ray.intersectPlane(u2,ys)&&Math.abs(ys.x)<=ml.w/2&&Math.abs(ys.z)<=ml.d/2?{x:ys.x,z:ys.z}:null}function X_(i){j_.constant=-i}function Y_(i,e){return Mm(i,e),lu.ray.intersectPlane(j_,ys)?{x:ys.x,y:ys.y,z:ys.z}:null}var d2=new R;function wm(i,e,t){let n=d2.set(i,e,t).project(Qt),s=Ss.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}function $_(){let i=Ss.clientWidth,e=Ss.clientHeight;if(!i||!e)return!1;_s.setSize(i,e,!1),Qt.aspect=i/e,Qt.updateProjectionMatrix();let t=N_,n=2,s=40;for(let l=0;l<40;l++){let c=(n+s)/2,h=-l_*c*Math.tan(Ao.degToRad(Qt.fov)/2),u=t.clone().addScaledVector(a_,h);Qt.position.copy(u).addScaledVector(Oo,c),Qt.lookAt(u),t2(Qt)<=e2?s=c:n=c}let r=s,o=-l_*r*Math.tan(Ao.degToRad(Qt.fov)/2),a=t.clone().addScaledVector(a_,o);return Qt.position.copy(a).addScaledVector(Oo,r),Qt.lookAt(a),um.copy(Qt.quaternion),!0}function p2(){for(let i=0;i<xn.length;i++){let e=xn[i],{x:t,y:n,z:s,w:r}=e.body.quaternion,o=Math.abs(2*(t*n-s*r))*e.half.x+Math.abs(1-2*(t*t+s*s))*e.half.y+Math.abs(2*(n*s+t*r))*e.half.z,a=on(Math.min(e.half.x,e.half.z)*2.2,.16,.34);Ks.set(e.body.position.x,e.body.position.y+o+jR+a/2,e.body.position.z),li.set(a,a,a),Ot.compose(Ks,Qt.quaternion,li),ai.setMatrixAt(i,Ot)}xn.length&&(ai.instanceMatrix.needsUpdate=!0)}function Z_(){let i={},e=0;for(let t of Js)for(let n of t)n.strap>=0&&e++,n.state==="inCase"&&(i[n.id]="real");for(let t of xn)t.strap>=0&&e++,i[t.id]="fog";return{fog:oi.count,marks:ai.count,fogVisible:oi.visible,markVisible:ai.visible,color:M_,straps:ji.visible?e:0,flash:_t.item?{id:_t.item.id,fog:!!_t.item.fog}:null,kinds:i}}function K_(){let i=Ao.degToRad(Te.SHAKE_MAX_DEG)*Zs*Zs;if(i>0){let e=performance.now()/1e3;f_.set(Math.sin(e*29.7)*i*.7,Math.sin(e*37.1+1.3)*i,Math.sin(e*43.3+2.1)*i*.6,"YXZ"),m_.setFromEuler(f_),Qt.quaternion.copy(um).multiply(m_)}else Qt.quaternion.copy(um);xn.length&&ai.visible&&p2(),_s.render(Xt,Qt)}function hu(){return{drawCalls:_s.info.render.calls,triangles:_s.info.render.triangles,pixelRatio:_s.getPixelRatio()}}var Xi=ze.CASE;function _l(i){let e=i.cell??.6;return{cell:e,cols:Math.max(1,Math.floor((Xi.w-.1)/e)),rows:Math.max(1,Math.floor((Xi.d-.1)/e))}}function J_(i,e,t=!1){let{cols:n,rows:s,cell:r}=_l(i),o=n*s,a=i.types*i.perType-(t?1:0),l=null,c=null,h=-1;if(t){if(n<2||s<2)throw new Error(`\u5173\u5361\u300C${i.name}\u300D\u683C\u7F51 ${n}\xD7${s} \u653E\u4E0D\u4E0B\u5DE8\u578B\u4EF6\u7684 2\xD72 \u5757\u4F4D`);let x=Math.floor(e()*(n-1)),S=Math.floor(e()*(s-1));h=S*n+x,l=new Set([h,h+1,h+n,h+n+1]),c={x:(x+.5-(n-1)/2)*r,z:(S+.5-(s-1)/2)*r}}let u=Math.floor(a/o),f=new Array(o).fill(u),p=mi(Zn(o),e);for(let x=0;x<a%o;x++)f[p[x]]++;if(i.mound){let x=(n-1)/2,S=(s-1)/2,M=A=>(A%n-x)**2+(Math.floor(A/n)-S)**2,T=Zn(o).sort((A,q)=>M(A)-M(q)),P=Math.max(0,Math.min(Math.floor(i.mound),u-1)),L=Math.floor(o/3);for(let A=0;A<L;A++)f[T[A]]+=P,f[T[o-1-A]]-=P}let d=x=>f[x]+(l&&l.has(x)?1:0),v=Math.max(...Zn(o).map(d)),g=[];for(let x=0;x<v;x++)g.push(mi(Zn(o).filter(S=>l&&l.has(S)?x>=1&&x<f[S]+1:f[S]>x),e));let m=Math.floor(e()*i.types),y=[];l&&y.push({col:h,type:m%i.types,layer:0,giant:!0});let _=y.length;return g.forEach((x,S)=>{for(let M of x)y.push({col:M,type:(_+++m)%i.types,layer:S})}),y.block=l?[...l]:null,y.center=c,y}function Q_(i,e){let t=i[0];if(!t||!t.giant)return!1;let n=i.findIndex((r,o)=>o>0&&r.type===e&&r.layer>0);if(n<0)return!1;let s=t.type;return t.type=e,i[n].type=s,!0}function uu(i,e,t,n,s,r){let{cell:o,cols:a,rows:l}=t,c=s.x+.05,h=s.z+.05,u=on((i.col%a-(a-1)/2)*o+(r()-.5)*e.jitter,-Xi.w/2+c,Xi.w/2-c),f=on((Math.floor(i.col/a)-(l-1)/2)*o+(r()-.5)*e.jitter,-Xi.d/2+h,Xi.d/2-h),p=(n[i.col]??0)+s.y+.02;return{x:u,y:p,z:f,euler:[(r()-.5)*e.tilt,(r()-.5)*2*e.yaw,(r()-.5)*e.tilt]}}var Em=.25;function ex(i,e,t,n){let s=on(i.x+(n()-.5)*e.jitter,-Xi.w/2+t.x+.05,Xi.w/2-t.x-.05),r=on(i.z+(n()-.5)*e.jitter,-Xi.d/2+t.z+.05,Xi.d/2-t.z-.05),o=t.y+.02;return{x:s,y:o,z:r,euler:[(n()-.5)*e.tilt*Em,(n()-.5)*2*e.yaw*Em,(n()-.5)*e.tilt*Em]}}var tx="g01.";function Dn(i,e){try{let t=localStorage.getItem(tx+i);return t==null?e:JSON.parse(t)}catch{return e}}function en(i,e){try{localStorage.setItem(tx+i,JSON.stringify(e))}catch{}}var du=[1,5,10,20,50,100];function nx(i){let e=Dn("fail."+i,0)+1;return en("fail."+i,e),e}function Tm(i){let e=Dn("fail."+i,0),t=0;for(let n of du)e>=n&&(t=n);return{count:e,tier:t,next:du.find(n=>n>e)||null}}function xl(){let i=Dn("streak",0);return Number.isInteger(i)&&i>0?i:0}function ix(i){let e=i?xl()+1:0;return en("streak",e),e}function m2(i){let e=new TextEncoder().encode(JSON.stringify(i)),t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function g2(i){if(!i)return null;try{let e=i.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";let t=atob(e),n=Uint8Array.from(t,s=>s.charCodeAt(0));return JSON.parse(new TextDecoder().decode(n))}catch{return null}}function Sl(){return new Date(Date.now()+480*6e4).toISOString().slice(0,10)}var Fo=i=>"daily."+i;function sx(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return 1e3+e%9e3}function pu(){let i=new URLSearchParams(location.search);return{share:g2(i.get("share")),theme:i.get("theme")||"",artgate:i.get("artgate")||"",dev:i.get("dev")==="1",daily:i.get("daily")==="1",yaw:i.get("yaw")||""}}function rx(i){return location.origin+location.pathname+"?share="+m2(i)}async function ox(i,e,t,n){try{if(window.wx&&typeof window.wx.updateAppMessageShareData=="function")return window.wx.updateAppMessageShareData({title:e,desc:t,link:i,imgUrl:n,success(){},cancel(){}}),"wx"}catch{}try{if(navigator.share)return await navigator.share({title:e,text:t,url:i}),"native"}catch(s){if(s&&s.name==="AbortError")return"abort"}try{return await navigator.clipboard.writeText(i),"copy"}catch{}return"none"}var Ml={PROP:"prop_extra",REVIVE:"revive",SIGN_MAKEUP:"sign_makeup",DAILY_DOUBLE:"daily_double"};var Am={PER_DAY:8,PER_SESSION:3,COOLDOWN_MS:75e3},y2={sign_makeup:!0,daily_double:!0},lx="g01.adbudget.v1",fu={n:0,lastAt:0},cx=()=>{let i=new Date;return`${i.getFullYear()}-${String(i.getMonth()+1).padStart(2,"0")}-${String(i.getDate()).padStart(2,"0")}`};function hx(){try{let i=JSON.parse(localStorage.getItem(lx));if(i&&i.v===1&&typeof i.day=="string"&&Number.isInteger(i.n)&&Number.isFinite(i.lastAt))return i}catch{}return null}function mu(i=Date.now()){let e=hx(),t=cx(),n=!!e&&e.day===t,s=Math.max(n?e.lastAt:0,fu.lastAt);return{day:t,n:n?e.n:0,leftToday:Math.max(0,Am.PER_DAY-(n?e.n:0)),leftSession:Math.max(0,Am.PER_SESSION-fu.n),cooldownLeft:Math.max(0,Am.COOLDOWN_MS-(i-s))}}function _2(i){let e=mu(i);return e.leftToday>0&&e.leftSession>0&&e.cooldownLeft<=0}function x2(i){fu.n++,fu.lastAt=i;let e=hx(),t=cx(),n=e&&e.day===t?e.n:0;try{localStorage.setItem(lx,JSON.stringify({v:1,day:t,n:n+1,lastAt:i}))}catch{}}var S2=()=>!!(window.wx&&typeof window.wx.createRewardedVideoAd=="function");function M2(){return Promise.resolve(!1)}var Cm=null;function ux(i){Cm=typeof i=="function"?i:null}var ax=null;function gu(i){let e=async()=>{if(y2[i]&&!_2(Date.now()))return!1;let n=S2()?await M2(i):Cm?!!await Cm(i):!1;return n&&x2(Date.now()),n},t=(ax||Promise.resolve()).then(e,e);return ax=t.then(()=>!1,()=>!1),t.catch(()=>!1)}var Ct={FREE_USES:1,UNDO_DEPTH:10,STASH_CAP:3,MOVEOUT_MAX:3,REVIVE_MAX_GROUPS:2,REVIVE_BACK:2,REVIVE_PER_LEVEL:1,GIFT_STREAK:3,LIST:[{id:"undo",name:"\u64A4\u56DE",tip:"\u64A4\u9500\u4E0A\u4E00\u6B65"},{id:"shuffle",name:"\u6D17\u724C",tip:"\u7BB1\u5185\u91CD\u65B0\u6563\u5E03"},{id:"moveout",name:"\u79FB\u51FA",tip:"\u6258\u76D8\u6700\u591A 3 \u4EF6\u632A\u5230\u6682\u5B58\u533A"}]},dx=Object.fromEntries(Ct.LIST.map(i=>[i.id,i.name]));function Rm(i,e){return(i>>>0)*7919+(e>>>0)*104729+2654435769>>>0}function Pm(i,e,t,n,s=null){let{cols:r,rows:o}=t,a=r*o,l=Math.floor(i/a),c=new Array(a).fill(l),h=mi(Zn(a),n);for(let d=0;d<i%a;d++)c[h[d]]++;if(e.mound&&l>1){let d=(r-1)/2,v=(o-1)/2,g=x=>(x%r-d)**2+(Math.floor(x/r)-v)**2,m=Zn(a).sort((x,S)=>g(x)-g(S)),y=Math.max(0,Math.min(Math.floor(e.mound),l-1)),_=Math.floor(a/3);for(let x=0;x<_;x++)c[m[x]]+=y,c[m[a-1-x]]-=y}let u=d=>!!s&&s.includes(d),f=Math.max(...Zn(a).map(d=>c[d]+(u(d)?1:0))),p=[];for(let d=0;d<f;d++){let v=mi(Zn(a).filter(g=>u(g)?d>=1&&d<c[g]+1:c[g]>d),n);for(let g of v)p.push(g)}return p}function px(i,e){let t={};for(let n of i)t[n.type]=(t[n.type]||0)+1;return i.map((n,s)=>({s:n,i:s})).sort((n,s)=>t[n.s.type]-t[s.s.type]||s.i-n.i).slice(0,Math.max(0,e)).map(n=>n.s)}function Im(i){let e={};for(let t of i)(t.state==="inCase"||t.state==="rack"||t.state==="stash")&&(e[t.type]=(e[t.type]||0)+1);return Object.values(e).reduce((t,n)=>t+Math.floor(n/3),0)}function fx(i,e){return e<Ct.GIFT_STREAK?null:Ct.LIST[Rm(i,e+1)%Ct.LIST.length].id}function mx(i){let e={undo:0,shuffle:0,moveout:0},t=[],n=!1,s=null,r=0;function o(){e.undo=e.shuffle=e.moveout=Ct.FREE_USES,t.length=0,n=!1,s=null,r=0}function a(g,m){g in e&&(e[g]+=m)}function l(){t.push(i.snapshot()),t.length>Ct.UNDO_DEPTH&&t.shift()}function c(){t.length=0}function h(){return t.pop()||null}function u(g){return r<Ct.REVIVE_PER_LEVEL&&g<=Ct.REVIVE_MAX_GROUPS}function f(){r++}function p(g){s=g,a(g,1)}async function d(g){if(!(g in e)||n||!i.isPlaying())return!1;if(e[g]>0){if(!i.can(g))return!1;e[g]-=1;let y=!!i.apply(g);return y||(e[g]+=1),i.sync(),y}n=!0,i.sync();let m=!1;try{m=await i.watchAd(Ml.PROP)}catch{m=!1}return n=!1,i.sync(),i.isPlaying()?m?(e[g]+=1,i.toast(`${dx[g]} +1 \u6B21\uFF0C\u70B9\u4E00\u4E0B\u7528\u6389`),i.sync(),!0):(i.toast(`\u6CA1\u770B\u5B8C\u5E7F\u544A\uFF0C${dx[g]}\u6CA1\u52A0\u4E0A`),!1):!1}function v(){return{uses:{...e},undoDepth:t.length,busy:n,gift:s,reviveUsed:r,reviveCap:Ct.REVIVE_PER_LEVEL}}return{reset:o,addUses:a,pushUndo:l,popUndo:h,clearUndo:c,setGift:p,use:d,state:v,uses:e,canRevive:u,markRevived:f}}var Ue=i=>document.querySelector(i),wx=i=>"#"+i.toString(16).padStart(6,"0"),Ex=Ue("#app"),zm=Ue("#fly"),b2=Ue("#chips"),Lm=Ue("#slotbar"),Nm=Ue("#slotRow"),El=[...document.querySelectorAll("#slotRow .slot")],vu=Ue("#mutBar"),w2=Ue("#hud1"),E2=Ue("#hud2"),T2=Ue("#slotHint"),Dm=Ue("#toast"),A2=Ue("#flash"),On=Ue("#overlay"),Tl=Ue("#ovTitle"),Al=Ue("#ovSub"),Yi=Ue("#ovBtn"),Er=Ue("#ovBtn2"),bu=Ue("#ovBadge"),wu=Ue("#ovShare"),Tx=Ue("#home"),gx=Ue("#prog"),yu=Ue("#combo"),C2=Ue("#comboN"),vx=Ue("#ad"),R2=Ue("#adTitle"),P2=Ue("#adSub"),yx=Ue("#adDone"),_x=Ue("#adSkip"),Ax={},Sn=new Map,Uo=new Set,km=ut.map(i=>i.color),_u=null,qn=null,I2={play:"\u8FDB\u884C\u4E2D",win:"\u901A\u5173",lose:"\u7206\u7BB1",idle:"\u5F85\u673A"},Cx=i=>km[i];function Vm(i){km=ut.map(t=>(i.items&&i.items[t.id])??t.color),document.documentElement.style.setProperty("--brand",wx(i.caseShell));let e=Te.LAND_BACK-1;document.documentElement.style.setProperty("--pop0",(1+e*.245).toFixed(3)),document.documentElement.style.setProperty("--pop1",(1-e*.067).toFixed(3)),document.documentElement.style.setProperty("--magnet-ms",Te.MAGNET_MS+"ms")}function Gm(i){_u=i}function Rx(i){for(let e of i){let t=Sn.get(e.id);t&&Tr(t,e)}for(let e of Cu){let t=$i.get(e.id);t&&Tr(t,e,Fm-6)}for(let e of Su){let t=Cl.get(e.id);t&&Tr(t,e,Om-6)}}function Px(i){T2.textContent=i}function Hm(i){document.body.classList.toggle("clean",!!i)}function Tr(i,e,t){let n=ut[e.type],s=t||El[0].offsetWidth||44,r=n.id==="bottle"?Math.round(s*.62):s,o=n.id==="laptop"?Math.round(s*.72):n.id==="hat"?Math.round(s*.8):s;i.dataset.type=n.id,i.classList.add("pic"),i.style.setProperty("--col",wx(km[e.type])),i.style.setProperty("--chip",r+"px"),i.style.width=r+"px",i.style.height=o+"px",i.style.backgroundImage='url("'+new URL("assets/items/"+n.id+".png",document.baseURI).href+'")'}function Ar(i){i.forEach((e,t)=>{let n=Sn.get(e.id);n||(n=document.createElement("div"),n.className="chip "+ut[e.type].shape,Tr(n,e),n.classList.add("landing"),b2.appendChild(n),Sn.set(e.id,n));let s=El[t];n.style.setProperty("--x",s.offsetLeft+(s.offsetWidth-n.offsetWidth)/2+"px"),n.style.setProperty("--y",s.offsetTop+(s.offsetHeight-n.offsetHeight)/2+"px")})}function Ix(i,e,t){let n=Sn.get(i.id);if(!n){t();return}let s=Ex.getBoundingClientRect(),r={x:e.x-s.left,y:e.y-s.top},o=document.createElement("div");o.className="fly "+ut[i.type].shape,Tr(o,i),n.classList.add("landing"),zm.appendChild(o);let a=o.offsetWidth/2,l=o.offsetHeight/2,c=n.getBoundingClientRect(),h={x:c.left-s.left+c.width/2,y:c.top-s.top+c.height/2},u=Te.FLY_ARC*Math.hypot(h.x-r.x,h.y-r.y),f=performance.now(),p={done:!1,raf:0,timer:0,item:i,el:o},d=()=>{let v=_u??Math.min(1,(performance.now()-f)/Te.FLY_MS),g=zl.outCubic(v),m=Z0(r,h,g,u),y=Te.FLY_SCALE_FROM+(1-Te.FLY_SCALE_FROM)*g;o.style.transform=`translate(${m.x-a}px, ${m.y-l}px) scale(${y})`,_u===null&&v<1&&(p.raf=requestAnimationFrame(d))};p.land=()=>{p.done||(p.done=!0,cancelAnimationFrame(p.raf),clearTimeout(p.timer),Uo.delete(p),o.remove(),n.classList.remove("landing"),n.classList.add("pop"),L2(i),t())},Uo.add(p),d(),_u===null&&(p.timer=setTimeout(p.land,Te.FLY_MS))}function L2(i){let e=Sn.get(i.id);if(!e)return;let t=r=>parseFloat(r.style.getPropertyValue("--x"))||0,n=t(e),s=[e];for(let[r,o]of Sn){if(o===e||o.dataset.type!==e.dataset.type||o.classList.contains("clearing"))continue;let a=t(o)<n?1:-1;o.style.setProperty("--mx",a*Te.MAGNET_PX+"px"),o.classList.remove("magnet"),o.offsetWidth,o.classList.add("magnet"),s.push(o)}e.style.setProperty("--mx",Te.MAGNET_PX+"px"),setTimeout(()=>{for(let r of s)r.style.removeProperty("--mx")},Te.MAGNET_MS+30)}function Lx(i){for(let e of i){let t=Sn.get(e);t&&(t.classList.remove("hitflash"),t.offsetWidth,t.classList.add("hitflash"))}}function Nx(i,e){for(let t of i)Sn.get(t)?.classList.add("clearing");setTimeout(()=>{for(let t of i)Sn.get(t)?.remove(),Sn.delete(t);e()},260)}function Dx(i,e,t=1){let n=Sn.get(i);if(!n)return;let s=n.getBoundingClientRect(),r=Ex.getBoundingClientRect(),o=s.left-r.left+s.width/2,a=s.top-r.top+s.height/2;for(let l=0;l<Te.BURST_PER_CHIP;l++){let c=document.createElement("i");c.className="pt";let h=5+Math.random()*7;c.style.width=c.style.height=h+"px",l%2&&(c.style.borderRadius="50%"),c.style.background=l%3===0?"#ffffff":e,zm.appendChild(c);let u=l/Te.BURST_PER_CHIP*Math.PI*2+Math.random()*.7,f=Te.BURST_PX*t*(.55+Math.random()*.6);c.animate([{transform:`translate(${o-h/2}px, ${a-h/2}px) scale(1)`,opacity:1},{transform:`translate(${o+Math.cos(u)*f-h/2}px, ${a+Math.sin(u)*f*.7-18+26-h/2}px) scale(.2)`,opacity:0}],{duration:Te.BURST_MS,easing:"cubic-bezier(.1, .7, .3, 1)"}).onfinish=()=>c.remove()}}function Ox(i){A2.animate([{opacity:i},{opacity:0}],{duration:140,easing:"ease-out"})}function Bx(){Lm.classList.remove("pulse"),Lm.offsetWidth,Lm.classList.add("pulse")}function Wm(){for(let i of Uo)i.done=!0,cancelAnimationFrame(i.raf),clearTimeout(i.timer);Uo.clear(),Sn.forEach(i=>i.remove()),Sn.clear(),zm.replaceChildren()}function qm(i){Wm(),Ar(i);for(let e of Sn.values())e.classList.remove("landing")}function Tu(i){for(let t of Uo)t.item&&t.item.id===i&&(t.done=!0,cancelAnimationFrame(t.raf),clearTimeout(t.timer),Uo.delete(t),t.el&&t.el.remove());let e=Sn.get(i);e&&e.remove(),Sn.delete(i)}function Fx(i){for(let e of document.querySelectorAll("#props .prop")){let t=e.dataset.prop,n=Ct.LIST.find(s=>s.id===t);Ax[t]={btn:e,em:e.querySelector("em")},e.title=n?n.tip:"",e.onclick=()=>i.onUse(t)}}var xx="";function Ux(i){let e=JSON.stringify([i.uses,i.can,!!i.busy]);if(e!==xx){xx=e;for(let t of Ct.LIST){let n=Ax[t.id];if(!n)continue;let s=(i.uses&&i.uses[t.id])|0;n.em.textContent=s>0?"\xD7"+s:"\u25B6",n.btn.classList.toggle("ad",s<=0),n.btn.classList.toggle("off",!(i.can&&i.can[t.id])),n.btn.classList.toggle("busy",!!i.busy)}}}var bl=null;function zx(i,e,t=null){if(bl&&bl.left===i&&bl.total===e&&bl.giant===t)return;bl={left:i,total:e,giant:t};let n={hidden:"\u672A\u9732\u51FA",shown:"\u5DF2\u9732\u51FA",taken:"\u5DF2\u6536\u8D70"}[t];gx.textContent=`\u5171 ${e} \u7EC4 \xB7 \u8FD8\u5269 ${i} \u7EC4${n?` \xB7 \u5927\u4EF6 ${n}`:""}`,gx.classList.toggle("near",i>0&&i<=Te.NEAR_DONE_GROUPS)}var Sx=0;function Au(i){i=i|0,i!==Sx&&i>=2&&(C2.textContent="\xD7"+i,yu.classList.remove("pop"),yu.offsetWidth,yu.classList.add("pop")),yu.classList.toggle("show",i>=2),Sx=i}var N2=Ue("#stashRow"),xu=Ue("#stashCells"),Om=40,D2=6,Cl=new Map,Bm=null,Su=[];function kx(i){Bm=i}function zo(i){Su=i||[],N2.classList.toggle("hidden",Su.length===0),Cl.forEach(e=>e.remove()),Cl.clear(),xu.replaceChildren();for(let e=0;e<Ct.STASH_CAP;e++){let t=document.createElement("div");t.className="scell",xu.appendChild(t)}Su.forEach((e,t)=>{let n=document.createElement("div");n.className="chip schip "+ut[e.type].shape,Tr(n,e,Om-6),n.style.setProperty("--x",t*(Om+D2)+3+"px"),n.style.setProperty("--y","3px"),n.addEventListener("pointerdown",s=>{s.preventDefault(),Bm&&Bm.onDown(e,s)}),xu.appendChild(n),Cl.set(e.id,n)})}function Vx(i){let t=(Cl.get(i.id)||xu).getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}var Rl=Ue("#rackRow"),Pl=Ue("#rackCells"),Fm=40,O2=6,$i=new Map,Um=null,Cu=[],Ru=null;function Gx(i){Um=i}var Mx=Ue("#rackLabel");function Hx(i,e,t=!1){Cu=e||[],$i.forEach(s=>s.remove()),$i.clear(),Ru=null,Pl.replaceChildren();let n=!(i>0)&&t;Rl.classList.toggle("hidden",!(i>0)&&!t),Rl.classList.toggle("sealed",n),Mx&&(Mx.textContent=n?"\u6682\u5B58\u67B6 \xB7 \u5C01\u5B58":"\u6682\u5B58\u67B6");for(let s=0;s<i;s++){let r=document.createElement("div");r.className="rcell",Pl.appendChild(r)}}var B2=7,F2=8;function Wx(i){let e=Math.max(0,i|0);for(;El.length<e;){let t=document.createElement("div");t.className="slot",Nm.appendChild(t),El.push(t)}El.forEach((t,n)=>t.classList.toggle("hidden",n>=e)),e>B2?Nm.style.setProperty("--slot",`min(52px, calc((100vw - 24px - ${(e-1)*F2}px) / ${e}))`):Nm.style.removeProperty("--slot")}function qx(i,e=!1){let t=Array.isArray(i)?i:[];if(vu.replaceChildren(),e){let n=document.createElement("span");n.className="mut boss",n.dataset.mut="boss",n.textContent="BOSS",vu.appendChild(n)}for(let n of t){let s=document.createElement("span");s.className="mut",s.dataset.mut=n,s.textContent=md[n]||n,vu.appendChild(s)}vu.classList.toggle("hidden",t.length===0&&!e)}function jm(i){Cu=i;let e=new Set;i.forEach((t,n)=>{e.add(t.id);let s=$i.get(t.id);s||(s=document.createElement("div"),s.className="chip rchip "+ut[t.type].shape,Tr(s,t,Fm-6),s.addEventListener("pointerdown",r=>{r.preventDefault(),Um&&Um.onDown(t,r)}),Pl.appendChild(s),$i.set(t.id,s)),Ru!==t&&(s.classList.remove("drag"),s.style.setProperty("--x",n*(Fm+O2)+3+"px"),s.style.setProperty("--y","3px"))});for(let[t,n]of $i)e.has(t)||(n.remove(),$i.delete(t))}function jx(i){let t=($i.get(i.id)||Pl).getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}function Xx(i){Ru=i;let e=$i.get(i.id);e&&e.classList.add("drag")}function Yx(i,e,t){let n=$i.get(i.id);if(!n)return;let s=Pl.getBoundingClientRect();n.style.setProperty("--x",e-s.left-n.offsetWidth/2+"px"),n.style.setProperty("--y",t-s.top-n.offsetHeight/2+"px")}function Xm(i){Ru=null,jm(Cu.filter(e=>e!==i).concat(i.state==="rack"?[i]:[]))}function $x(){Rl.classList.remove("shake"),Rl.offsetWidth,Rl.classList.add("shake")}function Zx(i,e){On.classList.remove("card"),On.classList.remove("revive"),On.classList.toggle("win",i==="win");let t=e.daily?`\u6BCF\u65E5\u6311\u6218 \xB7 ${e.name}`:e.custom?e.name:`\u7B2C ${e.level+1} \u5173 \xB7 ${e.name}`;bu.replaceChildren(),wu.classList.toggle("hidden",i!=="lose");let n=i==="win"&&!!e.allClear;if(Er.classList.toggle("hidden",!n),i==="win")if(n)Tl.textContent="\u5168\u901A\u5173\uFF01",Al.textContent=`${e.total} \u5173\u5168\u90E8\u88C5\u5B8C \xB7 ${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,Yi.textContent="\u56DE\u4E3B\u9875",Yi.onclick=e.onNext,Er.textContent=`\u518D\u88C5\u4E00\u6B21\u7B2C ${e.level+1} \u5173`,Er.onclick=e.onRetry;else{Tl.textContent="\u51FA\u53D1\uFF01";let s=e.daily&&e.dailyBest!=null?` \xB7 ${e.dailyRecord?"\u65B0\u7EAA\u5F55\uFF01":""}\u6700\u4F73 ${e.dailyBest}s`:"";Al.textContent=`${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4${s}`,Yi.textContent=e.daily?"\u56DE\u4E3B\u9875":"\u4E0B\u4E00\u5173",Yi.onclick=e.onNext}else Tl.textContent="\u7206\u7BB1\u4E86\uFF01",Al.textContent=`${t} \xB7 ${e.slotMax||7} \u4E2A\u69FD\u4F4D\u585E\u6EE1\uFF0C\u6CA1\u51D1\u9F50\u4E09\u4E2A\u540C\u6B3E \xB7 \u7528\u65F6 ${e.secs}s`,Yi.textContent=e.shared?"\u6211\u81EA\u5DF1\u518D\u6765\u4E00\u5C40":"\u518D\u8BD5\u4E00\u6B21",Yi.onclick=e.onRetry,e.fail&&bu.appendChild(U2(e.fail)),wu.onclick=e.onShare;On.classList.remove("hidden")}function U2(i){let e=document.createElement("div");e.className="badge";let t=document.createElement("span");t.className="medals";for(let s of du){let r=document.createElement("span");r.className="medal"+(i.count>=s?" on":""),r.textContent=String(s),t.appendChild(r)}let n=document.createElement("span");return n.className="medalNote",n.textContent=`\u8FD9\u5173\u8D25\u4E86 ${i.count} \u6B21${i.next?` \xB7 \u518D\u8D25 ${i.next-i.count} \u6B21\u89E3\u9501\u4E0B\u4E00\u679A\u5FBD\u7AE0`:" \xB7 \u5FBD\u7AE0\u5DF2\u96C6\u6EE1"}`,e.append(t,n),e}function ko(){On.classList.add("hidden"),On.classList.remove("card"),On.classList.remove("revive")}function Kx(i){On.classList.remove("card"),On.classList.remove("win"),On.classList.add("revive"),bu.replaceChildren(),wu.classList.add("hidden"),Er.classList.remove("hidden"),Tl.textContent="\u7206\u7BB1\u4E86\uFF01",Al.textContent=`\u5C31\u5DEE\u6700\u540E\u4E00\u53E3\u6C14\uFF1A\u770B\u6BB5\u5E7F\u544A\uFF0C\u628A\u6258\u76D8\u91CC ${Ct.REVIVE_BACK} \u4EF6\u884C\u674E\u653E\u56DE\u7BB1\u9876\uFF0C\u63A5\u7740\u88C5`,Yi.textContent="\u770B\u5E7F\u544A \xB7 \u7EED\u73A9",Yi.onclick=()=>i.onAd(),Er.textContent="\u4E0D\u4E86\uFF0C\u5C31\u8FD9\u6837",Er.onclick=()=>i.onDecline(),On.classList.remove("hidden")}var z2={prop_extra:"\u9053\u5177\u52A0\u6B21",revive:"\u5931\u8D25\u590D\u6D3B",sign_makeup:"\u7B7E\u5230\u8865\u7B7E",daily_double:"\u6BCF\u65E5\u5956\u52B1\u53CC\u500D"};function Jx(i){return new Promise(e=>{let t=n=>{yx.onclick=_x.onclick=null,vx.classList.add("hidden"),e(n)};R2.textContent=`\u6FC0\u52B1\u89C6\u9891 \xB7 ${z2[i]||i}`,P2.textContent=`\u8BD5\u73A9\u5360\u4F4D\uFF08\u5E7F\u544A\u4F4D ${i}\uFF09\uFF1A\u8FD9\u91CC\u5C06\u6765\u662F\u5E7F\u544A\u3002\u70B9\u300C\u6A21\u62DF\u89C2\u770B\u5B8C\u6210\u300D= \u770B\u5B8C\u624D\u53D1\u5956\u52B1\uFF1B\u70B9\u300C\u8DF3\u8FC7\u300D= \u6CA1\u770B\u5B8C\uFF0C\u4E0D\u53D1\u3002`,yx.onclick=()=>t(!0),_x.onclick=()=>t(!1),vx.classList.remove("hidden")})}function Qx(i,e,t){On.classList.add("card"),On.classList.remove("win"),bu.replaceChildren(),wu.classList.add("hidden"),Er.classList.add("hidden"),Tl.textContent=i,Al.textContent=e,Yi.textContent="\u51FA\u53D1",Yi.onclick=()=>{ko(),t&&t()},On.classList.remove("hidden")}function e1(i){qn=i,Ue("#btnHome").onclick=()=>Vo(),Ue("#homeClose").onclick=Mu,Ue("#homeDaily").onclick=()=>{Mu(),i.onDaily()},Ue("#homeTasks").onclick=()=>{Mu(),Go()},Ue("#tglSfx").onchange=e=>i.onToggle("sfx",e.target.checked),Ue("#tglMusic").onchange=e=>i.onToggle("music",e.target.checked),Ue("#tglVib").onchange=e=>i.onToggle("vib",e.target.checked)}function Vo(i){if(!qn)return;ko();let e=Ue("#homeLevels");e.replaceChildren();let t=qn.streak(),n=Ue("#homeStreak");n.textContent=t.n>0?`\u5F53\u524D\u8FDE\u80DC \xD7${t.n} \xB7 ${t.n>=t.giftAt?"\u4E0B\u4E00\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177":`\u8FDE\u8D62 ${t.giftAt} \u5173\u8D77\uFF0C\u6BCF\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177`}`:`\u8FDE\u80DC \xD70 \xB7 \u8FDE\u8D62 ${t.giftAt} \u5173\u8D77\uFF0C\u6BCF\u5173\u5F00\u5C40\u8D60 1 \u4EF6\u9053\u5177`,n.classList.toggle("on",t.n>0);let s=i||qn.levels();for(let g=0;g*As<s.length;g++){let m=s.slice(g*As,(g+1)*As),y=document.createElement("div");y.className="chap";let _=document.createElement("div");_.className="chapHead";let x=document.createElement("b");x.textContent=`\u7B2C ${g+1} \u7AE0${ir[g]?" \xB7 "+ir[g].name:""}`;let S=m.filter(A=>A.won).length,M=document.createElement("div");M.className="cbar";let T=document.createElement("i");T.style.width=Math.round(S/m.length*100)+"%",M.appendChild(T);let P=document.createElement("span");P.textContent=`${S} / ${m.length}`,_.append(x,M,P);let L=document.createElement("div");L.className="row",m.forEach((A,q)=>{let B=g*As+q,D=document.createElement("button");D.className="lv";let z=document.createElement("b");z.textContent=`\u7B2C ${B+1} \u5173`;let k=document.createElement("span");k.textContent=A.name,D.append(z,k);let F=document.createElement("em");if(A.fail.count?F.textContent=`\u8D25 ${A.fail.count} \u6B21${A.fail.tier?` \xB7 \u5FBD\u7AE0 ${A.fail.tier}`:""}${A.won?" \xB7 \u5DF2\u901A":""}`:A.won?F.textContent="\u5DF2\u901A\u5173":F.textContent="\u8FD8\u6CA1\u73A9",D.appendChild(F),A.giant){let U=document.createElement("i");U.className="mut boss",U.dataset.mut="boss",U.textContent="BOSS",D.appendChild(U)}for(let U of A.mut||[]){let V=document.createElement("i");V.className="mut",V.dataset.mut=U,V.textContent=md[U]||U,D.appendChild(V)}D.onclick=()=>{Mu(),qn.onLevel(B)},L.appendChild(D)}),y.append(_,L),e.appendChild(y)}let r=qn.dailySummary(),o=Ue("#homeDaily");o.replaceChildren();let a=document.createElement("b");a.textContent=`\u4ECA\u65E5\u6311\u6218 \xB7 \u7B2C ${r.spec.level+1} \u5173 ${r.name}`;let l=document.createElement("span"),c=r.saved&&Array.isArray(r.saved.gone)?r.saved.gone.length:0,h=r.rec.best!=null?`\u6700\u4F73 ${r.rec.best}s`:"\u8FD8\u6CA1\u901A\u5173";l.textContent=r.rec.done?`${r.day} \xB7 \u5DF2\u901A\u5173 \xB7 ${h} \xB7 \u4ECA\u5929 ${r.rec.tries} \u6B21`:r.saved&&r.saved.done!=="win"?`${r.day} \xB7 \u5DF2\u88C5 ${c} / ${r.total} \u4EF6 \xB7 \u63A5\u7740\u4E0A\u6B21\u7EE7\u7EED`:`${r.day} \xB7 ${r.rec.tries?`\u5DF2\u8BD5 ${r.rec.tries} \u6B21 \xB7 `:""}\u4ECA\u65E5\u8FD8\u6CA1\u5F00\u7BB1`,o.append(a,l);let u=Ue("#homeTasks");u.replaceChildren();let f=document.createElement("b");f.textContent="\u7B7E\u5230 \xB7 \u6BCF\u65E5\u4EFB\u52A1";let p=document.createElement("span");p.textContent=`${r.sign.signedToday?"\u4ECA\u65E5\u5DF2\u7B7E\u5230":"\u4ECA\u65E5\u672A\u7B7E\u5230"} \xB7 \u7D2F\u8BA1 ${r.sign.total} \u5929 \xB7 \u4EFB\u52A1 ${r.tasks.pts} / ${r.tasks.fullAt} \u5206${r.tasks.claimable?` \xB7 ${r.tasks.claimable} \u6863\u53EF\u9886`:""}`,u.append(f,p),u.classList.toggle("dot",!!r.badge);let d=Ue("#homeThemes");d.replaceChildren();for(let g of qn.themes){let m=document.createElement("button");m.className="theme"+(g.id===qn.theme()?" on":""),m.disabled=!g.packed,m.textContent=g.name+(g.packed?"":" \xB7 \u89C4\u5212\u4E2D"),m.onclick=()=>qn.onTheme(g.id),d.appendChild(m)}let v=qn.settings();Ue("#tglSfx").checked=v.sfx,Ue("#tglMusic").checked=v.music,Ue("#tglVib").checked=v.vib,Tx.classList.remove("hidden")}function Mu(){Tx.classList.add("hidden")}var wl=null,Eu=Ue("#daily"),tt=(i,e,t)=>{let n=document.createElement(i);return e&&(n.className=e),t!=null&&(n.textContent=t),n};function t1(i){wl=i,Eu.addEventListener("click",e=>{e.target&&e.target.id==="dailyClose"&&(k2(),i.onClose&&i.onClose())})}function Go(){if(!qn||!qn.dailyPanel)return;let i=qn.dailyPanel(),e=Eu.querySelector(".panel");e.replaceChildren(),e.append(tt("h1","","\u6BCF\u65E5"),tt("p","sub",`${i.day} \xB7 \u8BBE\u5907\u672C\u5730\u65E5\u5386 \xB7 \u6210\u7EE9\u53EA\u5B58\u672C\u673A\uFF0C\u4E0D\u56DE\u5199\u6218\u5F79\u8FDB\u5EA6`));let t=i.challenge,n=tt("div","dsec");n.append(tt("b","",`\u4ECA\u65E5\u6311\u6218 \xB7 \u7B2C ${t.levelNo} \u5173 ${t.name}`),tt("span","",t.status));let s=tt("button","act",t.done?"\u518D\u73A9\u4E00\u6B21\u4ECA\u65E5\u6311\u6218":"\u5F00\u59CB\u4ECA\u65E5\u6311\u6218");s.disabled=!!i.busy,s.onclick=()=>wl.onStart(),n.append(s),n.append(tt("b","mini","\u672C\u5730\u699C\uFF08\u5360\u4F4D\uFF09"));let r=tt("div","board");for(let m of i.board){let y=tt("div","brow"),_=tt("span","",m.day===i.day?"\u4ECA\u5929":m.day.slice(5).replace("-","/")),x=tt("span",m.done?"ok":"",m.done?`\u2713 \u6700\u4F73 ${m.best}s${m.tries>1?` \xB7 ${m.tries} \u6B21`:""}`:m.tries?`\u2717 \u8BD5\u4E86 ${m.tries} \u6B21`:"\u2014 \u6CA1\u73A9");y.append(_,x),r.append(y)}n.append(r,tt("span","note",i.rank.available?"":"\u597D\u53CB\u699C\uFF1A\u8054\u7F51\u9636\u6BB5\u5F00\u653E\uFF08\u5F00\u653E\u6570\u636E\u57DF\u63A5\u53E3\u5DF2\u9884\u7559\uFF09")),e.append(n);let o=i.sign,a=tt("div","dsec");a.append(tt("b","",`\u7B7E\u5230 \xB7 \u7D2F\u8BA1 ${o.total} \u5929 \xB7 \u7B2C ${o.round} \u8F6E`),tt("span","",`\u65AD\u7B7E\u4E0D\u6E05\u96F6\uFF0C\u6309\u7D2F\u8BA1\u6B21\u6570\u63A8\u8FDB\u683C\u4F4D \xB7 \u8865\u7B7E\u6BCF\u6708 ${o.makeupMax} \u6B21\uFF08\u770B\u5E7F\u544A\uFF09`));let l=tt("div","cells");o.table.forEach((m,y)=>{let _=tt("div","cell"+(y<o.slot?" done":y===o.slot?" cur":"")+(o.signedToday&&y===o.slot?" got":""));_.append(tt("i","",`\u7B2C ${y+1} \u5929`),tt("em","",m.short)),_.title=m.text,l.append(_)}),a.append(l);let c=tt("div","row"),h=tt("button","act",o.signedToday?"\u4ECA\u65E5\u5DF2\u7B7E\u5230 \u2713":`\u7B7E\u5230 \xB7 ${o.next}`);h.disabled=o.signedToday||!!i.busy,h.onclick=()=>wl.onSign();let u=tt("button","",o.makeupLeft?`\u8865\u7B7E\uFF08\u672C\u6708\u5269 ${o.makeupLeft} \u6B21\uFF09\xB7 \u770B\u5E7F\u544A`:"\u8865\u7B7E \xB7 \u672C\u6708\u6B21\u6570\u7528\u5B8C");u.disabled=!o.canMakeup||o.makeupLeft===0||!!i.busy,u.onclick=()=>wl.onMakeup(),u.title=i.budgetOk?"":"\u4ECA\u65E5\u5E7F\u544A\u6B21\u6570\u6216\u51B7\u5374\u65F6\u95F4\u5DF2\u8FBE\u4E0A\u9650\uFF0C\u7A0D\u540E\u518D\u6765",c.append(h,u),a.append(c),!i.budgetOk&&o.canMakeup&&a.append(tt("span","note",i.budgetNote)),e.append(a);let f=i.tasks,p=tt("div","dsec");p.append(tt("b","",`\u6BCF\u65E5\u4EFB\u52A1 \xB7 \u4ECA\u65E5 ${f.pts} / ${f.fullAt} \u5206${f.full?" \xB7 \u5DF2\u6EE1\u5956":""}`),tt("span","",`\u81EA\u9009\u5B8C\u6210\u54EA\u51E0\u6761 \xB7 \u603B\u5206 ${f.total} \xB7 \u8DE8\u65E5\u6E05\u96F6\u3001\u8FC7\u671F\u4E0D\u8865`));let d=tt("ul","tasks");for(let m of f.list){if(!m.available)continue;let y=tt("li",m.done?"done":"");y.append(tt("span","nm",m.name),tt("span","pg",`${Math.min(m.cur,m.target)} / ${m.target}`),tt("span","pt",`+${m.pts}`)),d.append(y)}p.append(d);let v=tt("div","tiers");for(let m of f.tiers){let y=tt("div","tier"+(m.reached?" reach":"")+(m.claimed?" got":""));y.append(tt("i","",`${m.at} \u5206`),tt("em","",m.text));let _=tt("button","act",m.claimed?"\u5DF2\u9886 \u2713":m.reached?"\u9886\u53D6":"\u672A\u8FBE\u6210");_.disabled=m.claimed||!m.reached||!!i.busy,_.onclick=()=>wl.onClaim(m.at),y.append(_),v.append(y)}p.append(v),i.coins!=null&&p.append(tt("span","note",`\u65C5\u884C\u91D1\u5E01 ${i.coins}\uFF08PET \u7A3F \xA74.3 \u53E3\u5F84\uFF1A\u53EA\u8BB8\u82B1\u5728\u5BA0\u7269 / \u88C5\u626E / \u76AE\u80A4\uFF0C\u4E09\u671F\u5F00\u653E\uFF09`)),f.full&&f.allClaimed&&p.append(tt("div","alldone","\u4ECA\u65E5\u4EFB\u52A1\u5DF2\u5168\u90E8\u5B8C\u6210 \u2713 \u660E\u5929\u518D\u6765"));let g=tt("button","","\u56DE\u5230\u4E3B\u9875");g.id="dailyClose",e.append(p,g),Eu.classList.remove("hidden")}function k2(){Eu.classList.add("hidden")}var bx=0;function pt(i){Dm.textContent=i,Dm.classList.add("show"),clearTimeout(bx),bx=setTimeout(()=>Dm.classList.remove("show"),1100)}function n1(i){let e=i.custom?i.name:`\u7B2C${i.level+1}\u5173 ${i.name}`,t=i.rackMax>0?`\u3000\u67B6 ${i.rack}/${i.rackMax}`:i.rackSealed?"\u3000\u67B6 \u5C01\u5B58":"";w2.textContent=`${e}${i.shared?" \xB7 \u6C42\u52A9\u5C40":""}\u3000\u5269 ${i.inCase}${t}\u3000\u69FD ${i.slots}/${i.slotMax}\u3000\u6D88 ${i.triples}\u7EC4\u3000${i.secs}s`,E2.textContent=`fps ${i.fps<30?i.fps.toFixed(1):Math.round(i.fps)} \xB7 draw ${i.drawCalls} \xB7 \u7269\u4F53 ${i.inCase}(\u9192${i.awake}) \xB7 \u70B9/\u62D6/\u538B ${i.stats.taps}/${i.stats.drags}/${i.stats.buried} \xB7 seed ${i.seed} \xB7 ${I2[i.phase]||i.phase}${i.errors?" \xB7 ERR "+i.errors:""}`}function i1(i){Ue("#btnRestart").onclick=i.onRestart,Ue("#btnNext").onclick=i.onNext;let e=!1;Ue("#btnAuto").onclick=async()=>{if(e)return;e=!0;let t=await i.onAuto();e=!1,console.log("[autoplay]",JSON.stringify(t)),pt(`\u81EA\u52A8\u8BD5\u73A9\uFF1A${t.result} ${t.timeSec}s \u70B9${t.picks} \u7FFB${t.digs}`)}}function s1(i){let e={cfg:i.cfg,errors:i.errors,state:()=>{let t=i.getSlots(),n={};t.forEach(o=>n[o.type]=(n[o.type]||0)+1);let s=i.renderInfo(),r=i.getRack();return{level:i.state.level,name:i.state.name,seed:i.state.seed,dig:!!i.state.dig,fixed:i.items.filter(o=>o.state==="inCase"&&o.fixed).length,phase:i.state.phase,pendingEnd:i.state.pendingEnd,endResult:i.state.endResult,remaining:i.items.filter(o=>o.state==="inCase").length,flying:i.items.filter(o=>o.state==="flying").length,rack:r.length,rackCap:i.state.rackCap,sceneItems:i.sceneItems(),lidClosed:i.lidClosed(),slots:t.map(o=>o.id),slotTypes:t.map(o=>i.typeId(o.type)),slotCounts:n,remainingByType:i.remainingByType(),stats:{...i.stats},timeSec:+(((i.state.t1&&i.state.pendingEnd?i.state.t1:performance.now())-i.state.t0)/1e3).toFixed(1),fps:i.fps(),drawCalls:s.drawCalls,triangles:s.triangles,awake:i.awakeCount(),bodies:i.bodyCount(),physSteps:i.steps(),lockstep:i.getLockstep(),errors:[...i.errors]}},item:t=>{let n=i.items.find(s=>s.id===t);return n?{id:n.id,type:n.type,typeId:i.typeId(n.type),typeName:i.typeName(n.type),state:n.state,fixed:!!n.fixed,giant:!!n.giant,buried:i.isBuried(n),asleep:n.state==="inCase"?i.isAsleep(n.body):!1,pos:[n.body.position.x,n.body.position.y,n.body.position.z].map(s=>+s.toFixed(3)),half:[n.half.x,n.half.y,n.half.z].map(s=>+s.toFixed(3))}:null},items:()=>i.items.map(t=>e.item(t.id)),accessibleItems:()=>i.items.filter(t=>t.state==="inCase"&&!i.isBuried(t)).map(t=>t.id),rack:()=>i.getRack().map(t=>e.item(t.id)),rackCap:()=>i.state.rackCap,slotCount:()=>i.state.slotCount,shakeup:()=>i.shakeupInfo(),fog:()=>i.fogInfo(),fogActive:()=>i.fogActive(),returnToCase:(t,n,s)=>i.returnToCase(t,n,s),props:()=>i.propsState(),useProp:t=>i.useProp(t),logicSnapshot:()=>i.logicSnapshot(),stash:()=>i.getStash().map(t=>e.item(t.id)),recall:t=>{let n=i.items.find(s=>s.id===t);return n?i.recall(n):!1},progress:()=>i.progress(),comboN:()=>i.comboN(),wakeAll:()=>i.wakeAll(),floaters:()=>i.items.filter(t=>{if(t.state!=="inCase"||!i.isAsleep(t.body))return!1;let n=i.supportGap(t.body);return!n.wall&&n.gap>i.cfg.FLOAT_GAP}).map(t=>t.id),isBuried:t=>i.isBuried(i.items.find(n=>n.id===t)),blockersOf:t=>i.blockersOf(i.items.find(n=>n.id===t)),overlapsOf:t=>i.overlapsOf(t),trySelectById:t=>{let n=i.items.find(s=>s.id===t);return n?i.trySelect(n,"api"):!1},dragItem:t=>{let n=i.items.find(r=>r.id===t);if(!n||n.state!=="inCase"||i.dragInfo()||i.state.phase!=="play"||i.state.pendingEnd)return!1;let s=n.body;return i.beginDrag(n,s.position.x,s.position.y+n.half.y,s.position.z)},dragTarget:(t,n)=>i.moveDragTarget(t,n),drop:()=>i.endDrag(),dragState:()=>i.dragInfo(),lockstep:t=>i.setLockstep(t),advance:(t,n)=>new Promise(s=>{e.lockstep(!0);let r=Math.max(0,Math.round(t));if(n&&n.fast){for(;r-- >0;)i.stepPhysics();i.syncMeshes(),i.updateHud(),s();return}let o,a=l=>{let c=o===void 0?i.cfg.PHYS.step:Math.max(0,Math.min(.25,(l-o)/1e3));o=l;let h=Math.min(r,Math.max(1,Math.round(c/i.cfg.PHYS.step)));for(let u=0;u<h;u++)i.stepPhysics();r-=h,i.syncMeshes(),i.updateHud(),r>0?requestAnimationFrame(a):s()};r>0?requestAnimationFrame(a):s()}),screenPos:t=>{let n=i.items.find(s=>s.id===t);if(!n||n.state!=="inCase")return null;for(let[s,r]of i.coverOffsets){let o=i.worldToScreen(n.body.position.x+s*n.half.x,n.body.position.y+n.half.y,n.body.position.z+r*n.half.z);if(e.pickAt(o.x,o.y)===t)return o}return null},pickAt:(t,n)=>{let s=i.pickItem(t,n);return s?s.item.id:null},awakeBodies:i.awakeCount,perfReset:i.perfReset,perf:i.perfSnapshot,restart:()=>i.loadLevel(i.state.level),nextLevel:()=>i.loadLevel(i.state.level+1),loadLevel:i.loadLevel};return e}var Pu=i=>440*2**((i-69)/12),Ym={hat:{noise:["highpass",7e3,.7],dur:.035,attack:.001,gain:.05},rim:{wave:"square",f0:1500,f1:900,dur:.03,attack:.001,gain:.06},shaker:{noise:["bandpass",5500,1.2],dur:.07,attack:.012,gain:.045},wood:{wave:"square",f0:1150,f1:880,dur:.035,attack:.001,gain:.07},luo:{wave:"triangle",f0:2093,f1:1900,dur:.16,attack:.002,gain:.07},gong:{wave:"sawtooth",f0:98,f1:92,dur:1.1,attack:.01,gain:.09,filter:["lowpass",420,.8]}},Cr=[{id:"trip",name:"\u8F7B\u88C5\u4E0A\u8DEF",bpm:100,beats:4,div:2,bars:8,lp:3600,gain:1,scale:[72,74,76,79,81,84,86,88],chords:{C:[48,55],Am:[45,52],F:[53,48],G:[43,50]},prog:["C","Am","F","G","C","Am","F","G"],bassPat:"R.F.R.F.",bass:{wave:"triangle",len:.9,gain:.26,attack:.006,hold:.5},compPat:"..X...X.",comp:{C:[64,67],Am:[60,64],F:[57,60],G:[62,67]},compGain:.1,lead:{wave:"triangle",gain:.3,attack:.012,hold:.55,gate:.92},melody:[[[0,2,2],[2,3,1],[3,4,1],[4,5,4]],[[0,4,2],[2,3,2],[4,2,4]],[[0,1,1],[1,2,1],[2,3,2],[4,4,4]],[[0,4,2],[2,3,2],[4,2,2],[6,1,2]],[[0,2,1],[1,3,1],[2,4,2],[4,5,4]],[[0,5,2],[2,4,2],[4,3,4]],[[0,3,2],[2,2,2],[4,1,2],[6,2,2]],[[0,1,2],[2,2,2],[4,3,2],[6,4,2]]],perc:[["x.x.x.x.","hat"],["..X...X.","rim"]]},{id:"camp",name:"\u8425\u706B",bpm:68,beats:2,div:3,bars:8,lp:1700,gain:.85,scale:[69,72,74,76,79,81,84,86,88],chords:{Am:[45,52],F:[41,48],C:[48,55],G:[43,50]},arp:{Am:[57,64,60,69,64],F:[57,60,65,69,65],C:[55,60,64,67,64],G:[55,59,62,67,62]},prog:["Am","F","C","G","Am","F","G","Am"],bassPat:"R.....",bass:{wave:"sine",len:5,gain:.3,attack:.02,hold:.7},arpPat:".xxxxx",arpGain:.11,arpLen:.9,lead:{wave:"triangle",gain:.28,attack:.06,hold:.8,gate:1},melody:[[[0,3,3],[3,2,2],[5,1,1]],[[0,2,4],[4,3,2]],[[0,4,3],[3,3,3]],[[0,2,6]],[[0,5,3],[3,4,2],[5,3,1]],[[0,4,4],[4,2,2]],[[0,3,3],[3,1,3]],[[0,0,6]]],perc:[["XxxXxx","shaker"]]},{id:"reunion",name:"\u56DE\u5BB6",bpm:112,beats:4,div:4,bars:8,lp:2800,gain:1.25,scale:[74,76,78,81,83,86,88,90,93],chords:{D:[50,57],G:[43,50],A:[45,52]},prog:["D","D","G","A","D","G","A","D"],bassPat:"R..FR..FR..FR..F",bass:{wave:"triangle",len:.8,gain:.28,attack:.004,hold:.4},lead:{wave:"square",gain:.17,attack:.004,hold:.35,gate:.8},melody:[[[0,0,2],[2,1,2],[4,2,2],[6,3,2],[8,5,4],[12,4,2],[14,3,2]],[[0,5,2],[2,6,2],[4,7,2],[6,5,2],[8,3,4],[12,2,4]],[[0,4,2],[2,3,2],[4,4,2],[6,5,2],[8,6,6],[14,5,2]],[[0,4,2],[2,5,2],[4,7,2],[6,6,2],[8,5,4],[12,4,2],[14,3,2]],[[0,3,1],[1,4,1],[2,5,2],[4,5,2],[6,6,2],[8,7,4],[12,6,2],[14,5,2]],[[0,8,4],[4,7,2],[6,6,2],[8,5,4],[12,4,4]],[[0,3,2],[2,4,2],[4,5,2],[6,7,2],[8,6,4],[12,4,2],[14,3,2]],[[0,5,6],[6,4,2],[8,3,4],[12,5,4]]],perc:[["..x...Xx..x...Xx","wood"],["....x.......x...","luo"]],gong:!0}];for(let i of Cr)i.spb=i.beats*i.div,i.loopSteps=i.spb*i.bars,i.stepSec=60/i.bpm/i.div,i.loopSec=+(i.loopSteps*i.stepSec).toFixed(1);function Iu(i,e,t,n,s,r,o,a,l){let c=i.createOscillator(),h=i.createGain(),u=Math.min(o,s*.5);c.type=t,c.frequency.value=n,h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(r,l+u),h.gain.setValueAtTime(r,l+Math.max(u,s*a)),h.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(h).connect(e),c.start(l),c.stop(l+s+.03)}function r1(i,e,t,n,s,r){let o=i.createGain();if(o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(t.gain*n,s+t.attack),o.gain.exponentialRampToValueAtTime(1e-4,s+t.dur),t.noise){let a=i.createBufferSource();a.buffer=r,a.loop=!0,a.connect(o).connect(e.perc),a.start(s,Math.random()*.9),a.stop(s+t.dur+.02)}else{let a=i.createOscillator();if(a.type=t.wave,a.frequency.setValueAtTime(t.f0,s),t.f1!==t.f0&&a.frequency.exponentialRampToValueAtTime(t.f1,s+t.dur),t.filter){let l=i.createBiquadFilter();l.type=t.filter[0],l.frequency.value=t.filter[1],l.Q.value=t.filter[2],a.connect(l).connect(o)}else a.connect(o);o.connect(e.bus),a.start(s),a.stop(s+t.dur+.02)}}function G2(i,e,t,n,s,r){let o=n%t.loopSteps,a=o/t.spb|0,l=o%t.spb,c=t.stepSec,h=t.lead;for(let p of t.melody[a])p[0]===l&&Iu(i,e.lead,h.wave,Pu(t.scale[p[1]]),p[2]*c*h.gate,h.gain,h.attack,h.hold,s);let u=t.chords[t.prog[a]],f=t.bassPat[l];if(f!=="."&&Iu(i,e.bus,t.bass.wave,Pu(f==="R"?u[0]:u[1]),t.bass.len*c,t.bass.gain,t.bass.attack,t.bass.hold,s),t.arp&&t.arpPat[l]!=="."){let p=t.arp[t.prog[a]][l-t.arpPat.indexOf("x")];Iu(i,e.lead,"triangle",Pu(p),t.arpLen*c,t.arpGain,.01,.4,s)}if(t.comp&&t.compPat[l]!==".")for(let p of t.comp[t.prog[a]])Iu(i,e.lead,"triangle",Pu(p),.5*c,t.compGain,.004,.4,s);for(let[p,d]of t.perc)p[l]!=="."&&r1(i,e,Ym[d],p[l]==="X"?1:.6,s,r);t.gong&&o%(t.spb*4)===0&&r1(i,e,Ym.gong,1,s,r)}function H2(i,e,t){let n=i.createGain();n.gain.value=0,n.connect(t);let s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=e.lp,s.connect(n);let r=null,o=e.perc.map(([,a])=>Ym[a]).find(a=>a.noise);return o&&(r=i.createBiquadFilter(),r.type=o.noise[0],r.frequency.value=o.noise[1],r.Q.value=o.noise[2],r.connect(n)),{bus:n,lead:s,perc:r}}function W2(i){let e=i.createBuffer(1,i.sampleRate,i.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return e}function o1(i){let a=null,l=!0,c=!1,h=null,u=0,f=0,p=null,d=0;function v(x){if(h!==x)return;let S=i.context();if(!S)return;S.state==="suspended"&&S.resume().catch(()=>{}),(!p||d!==S.sampleRate)&&(p=W2(S),d=S.sampleRate);let M=Cr[x.theme],T=S.currentTime+.6;for(let P=0;x.next<T&&P++<64;)G2(S,x,M,x.step,x.next,p),x.next+=M.stepSec,x.step++,f++}function g(x,S){let M=i.context();if(clearInterval(x.timer),M){let T=M.currentTime,P=Math.min(1,(T-x.startAt)/x.fade)*x.level;x.bus.gain.cancelScheduledValues(T),x.bus.gain.setValueAtTime(P,T),x.bus.gain.linearRampToValueAtTime(0,T+S)}u++,setTimeout(()=>{try{x.bus.disconnect()}catch{}},S*1e3+150)}function m(x,S){let M=i.context();if(!M)return;h&&(g(h,.8),h=null);let T=Cr[x],P=Object.assign(H2(M,T,M.destination),{theme:x,step:0,next:0,timer:0,startAt:0,fade:S,level:.12*T.gain});P.startAt=M.currentTime,P.next=P.startAt+.08,P.bus.gain.setValueAtTime(0,P.startAt),P.bus.gain.linearRampToValueAtTime(P.level,P.startAt+S),h=P,v(P),P.timer=setInterval(()=>v(P),150)}function y(x){h&&(g(h,x),h=null)}function _(x){a!=null&&l&&!c&&i.context()&&m(a,x)}return i.onUnlock(()=>_(1.2)),{playLevel(x){let S=(x%Cr.length+Cr.length)%Cr.length;a===S&&h||(a=S,_(1.2))},stop(){a=null,y(.9)},setEnabled(x){l=!!x,l?_(.8):y(.3)},setPaused(x){c=!!x,c?y(.25):_(.6)},state(){let x=i.context(),S=h;return{ctx:i.contextState(),theme:a,themeId:a==null?null:Cr[a].id,enabled:l,paused:c,scheduled:f,retired:u,voice:S&&x?{theme:S.theme,step:S.step,gain:+Math.min(1,(x.currentTime-S.startAt)/S.fade).toFixed(2)*S.level,fade:S.fade}:null}}}}var f0={};j1(f0,{DOUBLE:()=>Uu,KEYS:()=>j2,PROP_NAME:()=>l1,SIGN_MAKEUP_PER_MONTH:()=>Pr,SIGN_TABLE:()=>bs,TASK_FULL_AT:()=>Km,TASK_METRICS:()=>q2,TASK_POOL:()=>h0,TASK_TIERS:()=>Nu,TASK_TOTAL_PTS:()=>f1,addCoins:()=>p1,addDays:()=>c1,addPropCredit:()=>Fu,claimTier:()=>p0,coins:()=>c0,dailyRec:()=>e0,dailySeed:()=>Zm,dateStr:()=>Jm,doMakeup:()=>r0,doSign:()=>s0,event:()=>d0,friendRank:()=>i0,homeSummary:()=>zu,init:()=>Qm,monthOf:()=>Lu,pickLevel:()=>u1,propCredit:()=>a0,recentDaily:()=>n0,recordDailyEnd:()=>t0,rewardText:()=>ws,signView:()=>Rr,spec:()=>Ou,takeHint:()=>o0,takePropCredit:()=>l0,tasksView:()=>er,today:()=>Bn});var cn={rec:"dailyrec.v1",sign:"sign.v1",tasks:"tasks.v1",credit:"propcredit.v1",coins:"coins.v1"},Ho=["undo","shuffle","moveout"],l1={undo:"\u64A4\u56DE",shuffle:"\u6D17\u724C",moveout:"\u79FB\u51FA"},a1=i=>String(i).padStart(2,"0");function Jm(i){return`${i.getFullYear()}-${a1(i.getMonth()+1)}-${a1(i.getDate())}`}var $m=null;function Qm(i={}){let e=i.search||"",t=/[?&]day=(\d{4}-\d{2}-\d{2})/.exec(e);return $m=(i.day&&/^\d{4}-\d{2}-\d{2}$/.test(i.day)?i.day:null)||(t?t[1]:null),$m}function Bn(i=Date.now()){return $m||Jm(new Date(i))}var Lu=i=>i.slice(0,7);function c1(i,e){let[t,n,s]=i.split("-").map(Number),r=new Date(t,n-1,s);return r.setDate(r.getDate()+e),Jm(r)}function h1(i){let e=2166136261;for(let t=0;t<i.length;t++)e=Math.imul(e^i.charCodeAt(t),16777619)>>>0;return e}var Zm=i=>h1("seed#"+i),u1=(i,e)=>h1("level#"+i)%e;function Ou(i,e){let t=u1(i,e);return{day:i,level:t,seed:Zm(i),overrides:{seed:Zm(i)}}}function Ir(i,e,t){let n=Dn(i,null);return n&&typeof n=="object"&&t(n)?n:e()}var ci=i=>Number.isInteger(i)&&i>=0;function d1(i){return{undo:i,shuffle:i,moveout:i}}function ws(i){return Object.keys(i||{}).filter(e=>Ho.includes(e)&&i[e]>0).map(e=>`${l1[e]} +${i[e]}`).join(" \xB7 ")}function e0(i=Bn()){let t=Ir(cn.rec,()=>({v:1,days:{}}),n=>n.v===1&&n.days&&typeof n.days=="object").days[i];return t&&typeof t=="object"?{best:t.best==null?null:t.best,tries:ci(t.tries)?t.tries:0,done:!!t.done,at:t.at||null}:{best:null,tries:0,done:!1,at:null}}function t0(i,e,t=Bn()){let n=Ir(cn.rec,()=>({v:1,days:{}}),l=>l.v===1&&l.days&&typeof l.days=="object"),s=n.days[t]&&typeof n.days[t]=="object"?n.days[t]:{best:null,tries:0,done:!1,at:null};s.tries=(ci(s.tries)?s.tries:0)+1;let r=!1;if(i==="win"){let l=Math.max(0,Math.round(Number(e)*10)/10);(s.best==null||l<s.best)&&(s.best=l,r=!0),s.done=!0,s.at=Date.now()}n.days[t]=s;let o=Object.keys(n.days).sort();for(;o.length>90;)delete n.days[o.shift()];en(cn.rec,n);let a=i==="win"&&s.tries===1;return{best:s.best,tries:s.tries,done:!!s.done,record:r,first:a}}function n0(i=7,e=Bn()){let t=[];for(let n=0;n<i;n++){let s=c1(e,-n);t.push(Object.assign({day:s},e0(s)))}return t}var i0={available:()=>!1,fetch:async()=>[]},bs=[{undo:1},{shuffle:1},{moveout:1},{undo:1,shuffle:1},{moveout:1,undo:1},{shuffle:1,moveout:1},{undo:1,shuffle:1,moveout:1}],Pr=2;function Bu(){return Ir(cn.sign,()=>({v:1,total:0,last:null,days:[],makeup:{},hint:!1}),i=>i.v===1&&ci(i.total))}function Rr(i=Bn()){let e=Bu(),t=ci(e.makeup[Lu(i)])?e.makeup[Lu(i)]:0,n=e.total%bs.length;return{day:i,total:e.total,last:e.last,slot:n,round:Math.floor(e.total/bs.length)+1,signedToday:e.last===i,table:bs,next:bs[n],makeupUsed:t,makeupLeft:Math.max(0,Pr-t),canMakeup:e.last===i&&t<Pr,hint:!!e.hint}}function s0(i=Bn()){let e=Bu();if(e.last===i)return{ok:!1,reason:"already",view:Rr(i)};let t=e.total%bs.length,n=Object.assign({},bs[t]);for(e.total+=1,e.last=i,e.days.push(i);e.days.length>60;)e.days.shift();return en(cn.sign,e),Fu(n),{ok:!0,slot:t,reward:n,total:e.total,view:Rr(i)}}function r0(i=Bn()){let e=Bu(),t=Lu(i),n=ci(e.makeup[t])?e.makeup[t]:0;if(e.last!==i)return{ok:!1,reason:"not_signed_today",view:Rr(i)};if(n>=Pr)return{ok:!1,reason:"makeup_used_up",view:Rr(i)};let s=e.total%bs.length,r=Object.assign({},bs[s]);e.total+=1,e.makeup=Object.assign({},e.makeup,{[t]:n+1});for(let o of Object.keys(e.makeup))o!==t&&o<t&&delete e.makeup[o];for(e.days.push(i+"*");e.days.length>60;)e.days.shift();return en(cn.sign,e),Fu(r),{ok:!0,slot:s,reward:r,total:e.total,makeupLeft:Pr-n-1,view:Rr(i)}}function o0(){let i=Bu();return i.hint?!1:(i.hint=!0,en(cn.sign,i),!0)}function a0(){let i=Ir(cn.credit,()=>Object.assign({v:1},d1(0)),e=>e.v===1&&Ho.every(t=>ci(e[t])||e[t]===void 0));return Object.fromEntries(Ho.map(e=>[e,ci(i[e])?i[e]:0]))}function Fu(i){let e=a0();for(let t of Ho)i&&ci(i[t])&&i[t]>0&&(e[t]+=i[t]);return en(cn.credit,Object.assign({v:1},e)),e}function l0(){let i=a0();return Ho.some(t=>i[t]>0)?(en(cn.credit,Object.assign({v:1},d1(0))),i):null}function c0(){let i=Ir(cn.coins,()=>({v:1,total:0,log:[]}),e=>e.v===1&&ci(e.total));return{total:i.total,log:Array.isArray(i.log)?i.log.slice(-20):[]}}function p1(i,e,t=Bn()){let n=Ir(cn.coins,()=>({v:1,total:0,log:[]}),r=>r.v===1&&ci(r.total)),s=Math.max(0,Math.floor(Number(i)||0));return n.total+=s,n.log=(Array.isArray(n.log)?n.log:[]).concat([{at:Date.now(),day:t,n:s,reason:String(e||"")}]).slice(-20),en(cn.coins,n),n.total}var h0=[{id:"win1",name:"\u4E3B\u7EBF\u901A\u5173 1 \u6B21",metric:"win",target:1,pts:15},{id:"play3",name:"\u6E38\u73A9 3 \u5C40\uFF08\u80DC\u8D1F\u90FD\u7B97\uFF09",metric:"play",target:3,pts:15},{id:"tri15",name:"\u6D88\u9664 15 \u7EC4",metric:"triples",target:15,pts:20},{id:"prop2",name:"\u4F7F\u7528 2 \u6B21\u9053\u5177",metric:"props",target:2,pts:20},{id:"win3",name:"\u4E3B\u7EBF\u901A\u5173 3 \u6B21",metric:"win",target:3,pts:30},{id:"tri40",name:"\u6D88\u9664 40 \u7EC4",metric:"triples",target:40,pts:20},{id:"daily",name:"\u5B8C\u6210\u4ECA\u65E5\u6BCF\u65E5\u6311\u6218",metric:"daily",target:1,pts:20},{id:"den",name:"\u63A2\u671B\u5C0F\u7A9D",metric:"den",target:1,pts:null,available:!1}],q2=["win","play","triples","props","daily"],f1=h0.filter(i=>i.available!==!1).reduce((i,e)=>i+e.pts,0),Km=100,Nu=[{at:40,props:{undo:1},coins:0},{at:70,props:{shuffle:1},coins:3},{at:100,props:{moveout:1,undo:1},coins:7}],Uu={enabled:!1,placement:"daily_double"},Du=()=>({win:0,play:0,triples:0,props:0,daily:0});function u0(i){let e=Ir(cn.tasks,()=>({v:1,day:i,prog:Du(),claimed:[]}),t=>t.v===1&&typeof t.day=="string"&&t.prog&&typeof t.prog=="object");return e.day!==i&&(e={v:1,day:i,prog:Du(),claimed:[]},en(cn.tasks,e)),e}function er(i=Bn()){let e=u0(i),t=Object.assign(Du(),e.prog),n=h0.map(a=>{let l=Math.min(a.target,ci(t[a.metric])?t[a.metric]:0);return{id:a.id,name:a.name,target:a.target,pts:a.pts,cur:l,done:a.available!==!1&&l>=a.target,available:a.available!==!1}}),s=n.reduce((a,l)=>a+(l.done?l.pts:0),0),r=Array.isArray(e.claimed)?e.claimed.filter(a=>Nu.some(l=>l.at===a)):[],o=Nu.map(a=>Object.assign({},a,{reached:s>=a.at,claimed:r.includes(a.at)}));return{day:i,pts:s,total:f1,fullAt:Km,full:s>=Km,list:n,tiers:o,claimable:o.filter(a=>a.reached&&!a.claimed).length,allClaimed:o.every(a=>!a.reached||a.claimed),prog:t}}function d0(i,e=1,t=Bn()){let n=u0(t),s=Math.max(0,Math.floor(Number(e)||0));return n.prog=Object.assign(Du(),n.prog),n.prog[i]=(ci(n.prog[i])?n.prog[i]:0)+s,en(cn.tasks,n),er(t)}function p0(i,e={},t=Bn()){if(e&&e.double&&!Uu.enabled)return{ok:!1,reason:"double_disabled",view:er(t)};if(e&&e.double&&!e.adWatched)return{ok:!1,reason:"ad_required",view:er(t)};let n=Nu.find(h=>h.at===i);if(!n)return{ok:!1,reason:"bad_tier",view:er(t)};let s=er(t);if(s.pts<n.at)return{ok:!1,reason:"not_reached",view:s};if(s.tiers.find(h=>h.at===i).claimed)return{ok:!1,reason:"claimed",view:s};let o=u0(t);o.claimed=(Array.isArray(o.claimed)?o.claimed:[]).concat([i]),en(cn.tasks,o);let a=e&&e.double?2:1,l={};for(let h of Ho)n.props[h]&&(l[h]=n.props[h]*a);Fu(l);let c=(n.coins||0)*a;return c>0&&p1(c,e&&e.double?"task_double_"+i:"task_"+i,t),{ok:!0,at:i,props:l,coins:c,double:a===2,view:er(t)}}function zu(i,e=Bn()){let t=Ou(e,i),n=Rr(e),s=er(e);return{day:e,spec:t,rec:e0(e),sign:n,tasks:s,badge:!n.signedToday||s.claimable>0}}var j2=cn;var Yu=[],X2=0;function x1(i){if(i instanceof Error)return i.message;if(typeof i=="string")return i;try{return JSON.stringify(i)}catch{return String(i)}}function E0(i){Yu.push(String(i)),X2++}window.addEventListener("error",i=>E0(i.message||i.error||i));window.addEventListener("unhandledrejection",i=>E0("rejection: "+x1(i.reason)));var Y2=console.error.bind(console);console.error=(...i)=>{E0("console.error: "+i.map(x1).join(" ")),Y2(...i)};var{renderer:S1,scene:$2,camera:Z2}=D_(),Ol=K0(),hi=o1(Ol),Wu=Dn("sfx",!0),v0=Dn("music",!0);hi.setEnabled(v0);var y0=Dn("vib",!0),qu=0,Xo=0,Gu=0,m1=0,g1=0,v1=0,_0=0,Yo=null,qo=new Map;for(let i of["pointerdown","keydown"])window.addEventListener(i,()=>Ol.unlock(),{once:!0,capture:!0});function Ut(i,e){Wu&&Ol.play(i,e)}function K2(i=1){if(!y0)return;let e=Math.max(1,i|0);try{window.wx&&typeof window.wx.vibrateShort=="function"?window.wx.vibrateShort({type:e>=Te.COMBO_VIB_HEAVY?"heavy":e>=Te.COMBO_VIB_MEDIUM?"medium":"light"}):navigator.vibrate&&navigator.vibrate(Te.VIBRATE_MS*ia(e,Te.COMBO_VIB_GAIN_MS/Te.VIBRATE_MS))}catch{}}function $u(i){if(ct)return;let e=performance.now();for(let t of i)t&&t.state==="inCase"&&qo.set(t,{until:e+2500,falling:!1})}function J2(i){if(qo.size)for(let[e,t]of qo){if(e.state!=="inCase"||hc(e.body)||i>t.until){qo.delete(e);continue}e.body.velocity.y<-Te.IMPACT_MIN_VY?t.falling=!0:t.falling&&(qo.delete(e),i-v1>=Te.IMPACT_GAP_MS&&_0<Te.IMPACT_MAX&&(v1=i,_0++,Ut("impact",ut[e.type].mat)))}}var Ne=[],Q2=1,Il=Br(1);function y1(i,e=!1){let{body:t,half:n}=Eg(i,e),s={id:Q2++,type:i,body:t,half:n,state:"inCase",slot:-1,needSync:!1,selectedAt:0,pickPos:[0,0,0],fixed:!1,giant:!!e,blockCols:null,col:0,layer:0,rackIdx:-1,revealed:!1};return t.userData=s,s}function eP(i,e,t,n){if(i<=0||!e.length)return[];let s=c=>Math.max(0,(t[c.col]||1)-1-c.layer),r=new Map;for(let c of e)c.giant||(r.has(c.type)||r.set(c.type,[]),r.get(c.type).push(c));let o=new Map;for(let c of r.keys()){let h=Ne.filter(d=>d.type===c&&d.layer>0),u=h.length>0&&!h.some(d=>d.layer===0)?0:1,f=Math.min(...h.map(s)),p=Math.max(...h.map(s));o.set(c,[u,f<1?1:0,p])}let a=mi([...r.values()],n);a.sort((c,h)=>{let u=o.get(c[0].type),f=o.get(h[0].type);for(let p=0;p<u.length;p++)if(u[p]!==f[p])return u[p]-f[p];return 0});for(let c of a)c.sort((h,u)=>s(h)-s(u)||h.id-u.id);let l=[];for(let c=0;l.length<i;c++){let h=!1;for(let u of a)u[c]&&l.length<i&&(l.push(u[c]),h=!0);if(!h)break}for(let c of l)c.fixed=!0;return l}var Y={level:0,phase:"idle",pendingEnd:!1,endResult:null,t0:0,t1:0,seed:0,name:"",dig:!1,fixed:0,rackCap:0,mut:[],slotCount:ze.SLOT_COUNT,overrides:null,daily:null,shared:!1},ct=!1;function M1(){Ag()}function T0(){let i=0;for(let e of Ne)e.state==="inCase"&&!hc(e.body)&&i++;return i}function Zo(i){for(let e of Ne)e.state==="inCase"&&e!==i&&e.body.wakeUp()}var Mn={taps:0,drags:0,buried:0,triples:0},b1=0,x0=94691760,ju=0,Zu=0,$o=!1,Ll=!1,nt=[],jo=0,Es=0,A0="",S0=null,C0=!1,nn=[],_1=new Set,kt=[],Lr=null,w1=0,jn={n:0,at:0,timer:0},Wo=null,ku=null;function Nl(i,e=1){try{d0(i,e)}catch{}}function Ei(i,e=null){try{return i()}catch{return e}}var R0=0;function tP(){clearTimeout(jo),clearTimeout(Xo),clearTimeout(R0),clearTimeout(Gu),clearTimeout(jn.timer),qo.clear(),Yo=null,pa();for(let i of Ne)i.state==="inCase"&&os(i.body);Ne.length=0,nn=[],kt=[],w1=0,ui.reset(),jn.n=0,jn.at=0,Wo=null,G_(),_m(),nt=[],Wm(),ko(),zo([]),Au(0),gm(!1,!1)}function Ti(i,e){tP(),C0=!1,Gm(null),Pg(),Yu.length=0,ct=!!(e&&e.lockstep),ym(ct),Es=0,qu=0;let t=Object.assign({},Ht[(i%Ht.length+Ht.length)%Ht.length],e&&e.overrides||{});Lr=t;let n=t.types*t.perType;if(t.perType%3!==0)throw new Error(`\u5173\u5361\u300C${t.name}\u300DperType=${t.perType} \u4E0D\u662F 3 \u7684\u500D\u6570\uFF0C\u4F1A\u6709\u540C\u6B3E\u6D88\u4E0D\u5E72\u51C0`);if(n>ze.LIMITS.maxItems)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u7269\u54C1\u6570 ${n} \u8D85\u8FC7\u5355\u5173\u4E0A\u9650 ${ze.LIMITS.maxItems}\uFF08\u7269\u7406\u9884\u7B97\uFF0C\u89C1 levels.js\uFF09`);Il=Br(t.seed),Y.level=i,Y.name=t.name,Y.seed=t.seed,Y.dig=!!t.dig,Y.overrides=e&&e.overrides||null,Y.daily=e&&e.daily||null,Y.shared=!!(e&&e.shared),Y.phase="play",Y.pendingEnd=!1,Y.endResult=null,A0="",S0=null,Object.assign(Mn,{taps:0,drags:0,buried:0,triples:0}),b1=0,Px(t.hint);let s=_l(t),r={},o=[],a={},l=t.giant?ut.findIndex(m=>m.id===t.giant):-1;if(t.giant&&l<0)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u5DE8\u578B\u4EF6\u6B3E ${t.giant} \u4E0D\u5B58\u5728`);let c=J_(t,Il,l>=0);if(l>=0&&!Q_(c,l))throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u5DE8\u578B\u4EF6\u6B3E ${t.giant} \u5728\u5757\u5916\u8FD8\u6709\u5E95\u5C42\u4EF6\uFF0C\u6362\u4E0D\u4E86\u6B3E`);let h=null;if(l>=0){h=y1(l,!0),h.col=c[0].col,h.layer=0,h.blockCols=c.block;let m=ex(c.center,t,h.half,Il);h.body.position.set(m.x,m.y,m.z),h.body.quaternion.setFromEuler(m.euler[0],m.euler[1],m.euler[2]),cc(h.body),Ne.push(h),o.push(h);for(let y of c.block)a[y]=1,r[y]=m.y+h.half.y}if(c.forEach((m,y)=>{if(y===0&&m.giant)return;let _=y1(m.type);_.col=m.col,_.layer=r[m.col]===void 0?0:a[m.col];let x=uu(m,t,s,r,_.half,Il);r[m.col]===void 0&&o.push(_),a[m.col]=(a[m.col]||0)+1,r[m.col]=x.y+_.half.y,_.body.position.set(x.x,x.y,x.z),_.body.quaternion.setFromEuler(x.euler[0],x.euler[1],x.euler[2]),cc(_.body),Ne.push(_)}),Y.giant=!!h,Y.fixed=eP(on(Math.floor(t.fixed||0),0,12),o,a,Il).length,Y.mut=Array.isArray(t.mut)?t.mut.slice():[],Y.rackCap=Math.max(0,on(Math.floor(t.rack??3),0,8)-(Y.mut.includes("racklock")?1:0)),nn=[],Hx(Y.rackCap,nn,Y.rackCap<=0),Y.slotCount=ze.SLOT_COUNT-(Y.mut.includes("smalltray")?2:0),Wx(Y.slotCount),qx(Y.mut,Y.giant),ju=Y.mut.includes("shakeup")?Math.ceil(Ne.length/3/2):0,Zu=0,$o=!1,Ll=Y.mut.includes("fog"),A_(Ll),!Ll)for(let m of Ne)m.revealed=!0;for(let m=0;m<ze.PRESETTLE_STEPS;m++)da();Ne.forEach(m=>m.body.wakeUp());for(let m=0;m<ze.PRESETTLE_WAKE_STEPS;m++)da();for(let m of Ne)vm(m);Ju(),Rg(),Y.t0=performance.now(),w0(),Ar(nt),bn(!0),hi.playLevel(Y.level);let u=Y.daily||Y.shared||Y.overrides||ct?null:fx(Y.seed,xl());u&&(ui.setGift(u),Wo=`\u8FDE\u80DC \xD7${xl()}\uFF0C\u8D60\u9001\u9053\u5177\uFF1A${Ct.LIST.find(m=>m.id===u).name} +1`,bn(!0));let f=ct||Y.shared?null:l0();if(f){for(let m in f)f[m]>0&&ui.addUses(m,f[m]);ku=`\u7B7E\u5230 / \u4EFB\u52A1\u5956\u52B1\u5165\u8D26\uFF1A${ws(f)}\uFF08\u672C\u5173\u53EF\u7528\uFF09`,bn(!0)}let p=Y.giant&&!ct&&!Y.daily&&!Y.shared&&!Y.overrides?t.bossHint:null,d=()=>{Wo&&pt(Wo),ku&&setTimeout(()=>pt(ku),Wo?2600:0),p&&setTimeout(()=>pt(p),(Wo?2600:0)+(ku?1300:0))},v=Math.min(ir.length-1,Math.floor((i%Ht.length+Ht.length)%Ht.length/As));(i%Ht.length+Ht.length)%Ht.length%As===0&&!ct&&!Y.daily&&!Y.shared&&!Y.overrides&&!_1.has(v)?(_1.add(v),Qx(ir[v].card,`\u7B2C ${v+1} \u7AE0 \xB7 ${ir[v].name}`,()=>{Y.t0=performance.now(),w0(),d()})):ct||d()}function Ku(i){if(!i||i.state!=="inCase")return[];i.body.updateAABB();let e=i.body.aabb,t=[];for(let n of Ne){if(n===i||n.state!=="inCase")continue;n.body.updateAABB();let s=n.body.aabb;e.lowerBound.x<s.upperBound.x-.005&&e.upperBound.x>s.lowerBound.x+.005&&e.lowerBound.z<s.upperBound.z-.005&&e.upperBound.z>s.lowerBound.z+.005&&s.lowerBound.y>e.lowerBound.y+(e.upperBound.y-e.lowerBound.y)*.25&&t.push(n)}return t.sort((n,s)=>s.body.position.y-n.body.position.y)}function Nr(i){if(!i||i.state!=="inCase")return!1;if(i.giant)return zd(i).some(Boolean);if(i.fixed)return Ku(i).length>0;let e=Ud(i);return!!e[0]||e.slice(1).filter(Boolean).length>=ze.BURIED_EDGE_MIN}function E1(i){if(!i||i.state!=="inCase")return[];if(i.giant){let t=new Set;return zd(i).filter(Boolean).sort((n,s)=>s.y-n.y).map(n=>n.item.id).filter(n=>!t.has(n)&&t.add(n))}if(i.fixed)return Ku(i).map(t=>t.id);let e=new Set;return Ud(i).filter(Boolean).sort((t,n)=>n.y-t.y).map(t=>t.item.id).filter(t=>!e.has(t)&&e.add(t))}function Ju(){if(Ll)for(let i of Ne)i.state!=="inCase"||i.revealed||((i.giant?!Nr(i):Ku(i).length===0)?Qu(i):i.fog||k_(i))}function Qu(i){i.revealed||(i.revealed=!0,V_(i))}function T1(){return nn.length>=Y.rackCap}function ed(){nn.forEach((i,e)=>i.rackIdx=e),jm(nn)}function P0(i){let e=i.body;i.pickPos=[e.position.x,e.position.y+i.half.y,e.position.z],os(e),Qu(i),Qs(i),i.state="rack",nn.push(i),ed(),Zo()}var nP="\u672C\u5173\u6682\u5B58\u67B6\u5C01\u5B58";function iP(){Ut("deny"),$x(),pt(Y.rackCap<=0?nP:"\u6682\u5B58\u67B6\u6EE1\u4E86\uFF0C\u5148\u6536\u8D70\u6216\u653E\u56DE\u4E00\u4EF6")}function I0(i,e,t){let n=ze.CASE;e=on(e,-n.w/2+i.half.x+.03,n.w/2-i.half.x-.03),t=on(t,-n.d/2+i.half.z+.03,n.d/2-i.half.z-.03);let s=i.half.y;for(let o of Ne)o.state==="inCase"&&(s=Math.max(s,o.body.position.y+o.half.y));let r=i.body;r.position.set(e,s+i.half.y+.12,t),r.velocity.set(0,0,0),r.angularVelocity.set(0,0,0),r.wakeUp(),i.state="inCase",cc(r),vm(i),Zo(),!ct&&Y.phase==="play"&&$u([i])}function A1(i,e,t){td(),nn.splice(nn.indexOf(i),1),i.rackIdx=-1,ed(),I0(i,e,t),bn()}function C1(i,e){return Gr()===i||i.fixed||i.giant||i.state!=="inCase"?!1:T1()?(iP(),!1):(Zo(i),X_(Og(i,e)),Mn.drags++,ct||(Yo=Ne.map(t=>t.state==="inCase"&&t!==i&&Nr(t))),!0)}function sP(i){let e=i.body;e.wakeUp(),e.velocity.y+=Te.DENY_KICK,Ut("deny"),pt("\u8FD9\u4EF6\u884C\u674E\u88AB\u7ED1\u4F4F\u4E86\uFF0C\u62D6\u4E0D\u52A8")}var rP="\u592A\u6C89\u4E86\uFF0C\u6E05\u5F00\u4E0A\u9762\u70B9\u8D70\u5B83";function oP(i){let e=i.body;e.wakeUp(),e.velocity.y+=Te.DENY_KICK*.5,Ut("deny"),pt(rP)}function L0(){let i=Gr();if(!pa())return!1;let e=Yo;return Yo=null,i&&i.state==="inCase"&&(td(),P0(i),!ct&&Y.phase==="play"&&P1(e)),!0}function R1(){if(ct||Y.phase!=="play"||Y.pendingEnd)return;let i=performance.now();if(i-m1<Te.TOSS_COOLDOWN_MS)return;m1=i;let e=Ne.map(n=>n.state==="inCase"&&n!==Gr()&&Nr(n)),t=[];for(let n of Ne){if(n.state!=="inCase"||n===Gr()||n.fixed||n.giant)continue;let s=n.body;s.wakeUp(),s.velocity.y+=Te.TOSS_VY*(.8+Math.random()*.4),s.velocity.x+=(Math.random()-.5)*2*Te.TOSS_VXZ,s.velocity.z+=(Math.random()-.5)*2*Te.TOSS_VXZ,s.angularVelocity.x+=(Math.random()-.5)*Te.TOSS_SPIN,s.angularVelocity.z+=(Math.random()-.5)*Te.TOSS_SPIN,t.push(n)}_0=0,b1++,yl(.18),Ut("toss"),$u(t),P1(e)}function P1(i){clearTimeout(Gu),!(!i||ct)&&(Gu=setTimeout(()=>{if(Gu=0,Y.phase!=="play"||Y.pendingEnd)return;let e=new Map;for(let s of nt)e.set(s.type,(e.get(s.type)||0)+1);let t=null,n=0;Ne.forEach((s,r)=>{if(s.state!=="inCase"||!i[r]||Nr(s)||!s.revealed||!e.has(s.type))return;let o=e.get(s.type);o>n&&(t=s,n=o)}),t&&Te.MAX_FOUND_PER_TURN>0&&(Sm(t,Te.FOUND_FLASH_MS),Ut("found"))},Te.FOUND_DELAY_MS))}window.addEventListener("devicemotion",i=>{let e=i.accelerationIncludingGravity;if(!e||e.x==null||ct||Y.phase!=="play"||Math.hypot(e.x,e.y,e.z)<Te.SHAKE_G)return;let t=performance.now();t-g1<1e3&&R1(),g1=t});var Ye=null;Ss.addEventListener("pointerdown",i=>{if(Y.phase!=="play"||Y.pendingEnd)return;let e=bm(i.clientX,i.clientY);if(!e){Ye=cu(i.clientX,i.clientY)?{empty:!0,x:i.clientX,y:i.clientY,t:performance.now(),tossed:!1}:null;return}Ye={item:e.item,point:e.point,x:i.clientX,y:i.clientY,t:performance.now(),dragged:!1},xm(e.item)});Gx({onDown:(i,e)=>{Y.phase!=="play"||Y.pendingEnd||i.state!=="rack"||(Ye={rack:i,x:e.clientX,y:e.clientY,t:performance.now(),dragged:!1},xm(i))}});Fx({onUse:z1});kx({onDown:i=>U1(i)});ux(Jx);window.addEventListener("pointermove",i=>{if(!Ye)return;if(Ye.empty){if(Ye.tossed)return;let t=Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y);t>=Te.TOSS_MIN_PX&&t/Math.max(1,performance.now()-Ye.t)>=Te.TOSS_SPEED&&(Ye.tossed=!0,R1());return}if(Ye.rack){if(!Ye.dragged){if(Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)<ze.DRAG_PX)return;if(Ye.rack.state!=="rack"){Ye=null;return}Ye.dragged=!0,Xx(Ye.rack)}Yx(Ye.rack,i.clientX,i.clientY);let t=cu(i.clientX,i.clientY);!!t!==Ye.over&&(Ye.over=!!t,t&&Ut("tick"));return}if(!Ye.dragged){if(Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)<ze.DRAG_PX)return;if(Ye.item.state!=="inCase"){Ye=null;return}if(!C1(Ye.item,Ye.point)){Ye.item.fixed?sP(Ye.item):Ye.item.giant&&oP(Ye.item),Ye=null;return}Ye.dragged=!0}let e=Y_(i.clientX,i.clientY);e&&kd(e.x,e.z)});window.addEventListener("pointerup",i=>{if(!Ye)return;let e=Ye;if(Ye=null,!e.empty){if(e.rack){if(e.dragged){let t=cu(i.clientX,i.clientY);Xm(e.rack),t&&e.rack.state==="rack"&&(A1(e.rack,t.x,t.z),Ut("drop"))}else performance.now()-e.t<ze.TAP_MS&&M0(e.rack,"tap");return}e.dragged?L0():performance.now()-e.t<ze.TAP_MS&&M0(e.item,"tap")}});window.addEventListener("pointercancel",()=>{Ye?.dragged&&Ye.rack?Xm(Ye.rack):Ye?.dragged&&L0(),Ye=null});function aP(i){let e=E1(i)[0];return e===void 0?null:Ne.find(t=>t.id===e)||null}function M0(i,e){if(Y.phase!=="play"||Y.pendingEnd)return!1;let t=i.state==="rack";if(!t&&i.state!=="inCase")return!1;if(!t&&Nr(i)){Mn.buried++;let n=aP(i),s=i.body;return s.wakeUp(),!i.fixed&&!i.giant&&(s.velocity.y+=1.2),Ut("deny"),n?(Sm(n,Te.BURIED_FLASH_MS),pt(n.revealed?`\u88AB${ut[n.type].name}\u538B\u4F4F\u4E86\uFF0C\u5148\u628A\u5B83\u62D6\u5F00`:"\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6")):pt("\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6"),bn(!0),!1}return Dl(i,e,t),!0}function Dl(i,e,t){Gr()===i&&(pa(),Yo=null),e!=="restore"&&td();let n=i.body;t&&i.state==="rack"?(i.rackXY=jx(i),nn.splice(nn.indexOf(i),1),i.rackIdx=-1,ed()):(i.pickPos=[n.position.x,n.position.y+i.half.y,n.position.z],Zo(i),os(n),Qu(i),Qs(i)),i.state="flying",i.selectedAt=performance.now(),Mn.taps++,(e==="tap"||e==="api")&&(t||W_({x:i.pickPos[0],y:i.pickPos[1],z:i.pickPos[2]}),Ut("tap"),Ut("fly")),I1(i,!!t),bn(!0),N0()}function I1(i,e,t){let n=nt.length;if(ze.GROUP_SAME_TYPE){for(let r=nt.length-1;r>=0;r--)if(nt[r].type===i.type){n=r+1;break}}nt.splice(n,0,i),Ar(nt);let s=t||(e?i.rackXY:wm(i.pickPos[0],i.pickPos[1],i.pickPos[2]));Ix(i,s,()=>{i.state==="flying"&&(i.state="slot"),nt.filter(r=>r.type===i.type&&r.state!=="cleared").length>=2&&!ct&&Ut("snap")}),!C0&&(lP(),nt.length>=Y.slotCount&&Xu("lose",ze.FLY_MS+250))}function lP(){let i=new Map;for(let e of nt)i.set(e.type,(i.get(e.type)||0)+1);for(let[e,t]of i){if(t<3)continue;let n=nt.filter(r=>r.type===e).slice(0,3);n.forEach(r=>{r.state="cleared",nt.splice(nt.indexOf(r),1)}),Mn.triples++,ct||Nl("triples",1);let s=n.map(r=>r.id);clearTimeout(Xo),ct||(Xo=setTimeout(()=>{Xo=0;let r=gP();qu=Te.HIT_STOP_FRAMES+(r>=Te.COMBO_VIB_HEAVY?Te.COMBO_HIT_STOP_EXTRA:0),yl(Te.SHAKE_TRAUMA*ia(r,Te.COMBO_TRAUMA_GAIN)),Lx(s),Ox(Te.SCREEN_FLASH*ia(r,Te.COMBO_FLASH_GAIN)),Bx();for(let o of s)Dx(o,Cx(e),ia(r,Te.COMBO_BURST_GAIN));Ut("triple",r),K2(r),N0()},ze.FLY_MS)),R0=setTimeout(()=>Nx(s,()=>Ar(nt)),ze.FLY_MS+60),cP(),ju&&!Zu&&!$o&&!Y.pendingEnd&&Mn.triples>=ju&&(ct?B1():$o=!0);break}}function cP(){Ne.filter(e=>e.state==="inCase"||e.state==="flying"||e.state==="rack").length===0&&nt.length===0&&kt.length===0&&Xu("win",ze.FLY_MS+ze.LID_MS+200)}function Xu(i,e){if(i==="lose"&&!ct&&ui.canRevive(Im(Ne))){ui.markRevived(),Y.pendingEnd=!0,Y.endResult=i,Y.t1=performance.now(),clearTimeout(jo),hi.stop(),jo=setTimeout(()=>{Y.phase="lose",vP()},e);return}if(Y.pendingEnd=!0,Y.endResult=i,Y.t1=performance.now(),clearTimeout(jo),hi.stop(),i==="win")gm(!0,!0),Y.daily||en("won."+Y.level,!0),!ct&&!Y.daily&&!Y.overrides&&Nl("win",1),Ut("win");else{Ut("lose");let s=Y.daily?"daily":Y.level;nx(s),S0=Tm(s);let r=L1();r.slots=r.slots.slice(0,Y.slotCount-1),A0=rx(r)}!ct&&!Y.daily&&!Y.shared&&!Y.overrides&&ix(i==="win");let t=null;ct||(Y.daily&&(t=Ei(()=>t0(i,(Y.t1-Y.t0)/1e3))),Nl("play",1),Y.daily&&i==="win"&&Nl("daily",1),i==="win"&&!Y.daily&&!Y.overrides&&Ei(()=>o0())&&setTimeout(()=>pt("\u65B0\uFF1A\u6BCF\u65E5\u6311\u6218 \xB7 \u7B7E\u5230 \xB7 \u6BCF\u65E5\u4EFB\u52A1\uFF0C\u5728\u300C\u2261 \u4E3B\u9875\u300D\u91CC"),2600)),N0();let n=i==="win"&&!Y.daily&&Y.level===Ht.length-1;jo=setTimeout(()=>{Y.phase=i,Zx(i,{level:Y.level,name:Y.name,secs:((Y.t1-Y.t0)/1e3).toFixed(1),triples:Mn.triples,custom:!!Y.overrides,daily:!!Y.daily,shared:Y.shared,allClear:n,total:Ht.length,fail:S0,dailyBest:t?t.best:null,dailyRecord:!!(t&&t.record),slotMax:Y.slotCount,onNext:n?()=>Vo():()=>Y.daily?Vo():Ti(Y.level+1),onRetry:()=>Y.daily?Bl():Ti(Y.level,{overrides:Y.overrides&&!Y.shared?Y.overrides:null}),onShare:hP})},e)}async function hP(){let i=A0;if(!i)return;let e=Ne.filter(s=>s.state==="inCase").length,t=`${Y.name}\u8FD8\u5269 ${e} \u4EF6\u6CA1\u88C5\u5B8C\uFF0C\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765`,n=await ox(i,"\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765",t,new URL("assets/cover/cover.jpg",document.baseURI).href);if(n==="copy")pt("\u6C42\u52A9\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427");else if(n==="none"){try{history.replaceState(null,"",i)}catch{}pt("\u590D\u5236\u5931\u8D25\uFF1A\u6C42\u52A9\u94FE\u63A5\u5DF2\u6362\u5230\u5730\u5740\u680F")}else n==="abort"&&pt("\u5DF2\u53D6\u6D88\u5206\u4EAB")}function L1(){return{v:3,level:Y.level,overrides:Y.overrides,slots:nt.map(i=>Ne.indexOf(i)),gone:Ne.filter(i=>i.state==="cleared").map(i=>Ne.indexOf(i)),rack:nn.map(i=>Ne.indexOf(i)),stash:kt.map(i=>Ne.indexOf(i)),elapsed:Math.round((Y.t1&&Y.pendingEnd?Y.t1:performance.now())-Y.t0)}}function N1(i){if(!i||i.v!==1&&i.v!==2&&i.v!==3||!Array.isArray(i.slots)||!Array.isArray(i.gone))return!1;let e=Array.isArray(i.rack)?i.rack:[],t=i.v>=3&&Array.isArray(i.stash)?i.stash:[],n=[...i.slots,...i.gone,...e,...t];if(n.some(s=>!Number.isInteger(s)||s<0||s>=Ne.length)||new Set(n).size!==n.length)return!1;for(let s of e){let r=Ne[s];if(r.state!=="inCase"||r.fixed||r.giant||T1())return!1;P0(r)}for(let s of t){let r=Ne[s];if(r.state!=="inCase"||r.fixed||r.giant||kt.length>=Ct.STASH_CAP)return!1;F1(r)}zo(kt);for(let s of i.gone){let r=Ne[s];if(r.state!=="inCase")return!1;os(r.body),Qs(r),r.state="cleared"}for(let s of i.slots){let r=Ne[s];if(r.state!=="inCase")return!1;Dl(r,"restore")}return i.elapsed>0&&(Y.t0-=Math.min(i.elapsed,36e5)),bn(!0),!0}function N0(){Y.daily&&en(Fo(Y.daily),Object.assign(L1(),{done:Y.pendingEnd?Y.endResult:null}))}function Bl(i){i=i||Ei(()=>Bn(),Sl());let e=Ei(()=>Ou(i,Ht.length),{level:2,overrides:{seed:sx(i)}});Ti(e.level,{overrides:e.overrides,daily:i}),ou(Jf(i));let t=Dn(Fo(i),null),n=!!t&&t.level===e.level&&t.overrides&&t.overrides.seed===e.overrides.seed;t&&t.done!=="win"&&n&&N1(t)?pt("\u63A5\u7740\u4E0A\u6B21\u7684\u8FDB\u5EA6\u88C5"):t&&t.done==="win"&&n&&pt("\u4ECA\u65E5\u5DF2\u901A\u5173 \xB7 \u518D\u73A9\u4E00\u6B21\u4E0D\u8BA1\u8FDB\u5EA6")}function D1(){let i=Ei(()=>zu(Ht.length));if(!i)return null;let e=Ht[i.spec.level],t=Dn(Fo(i.day),null),n=mu(),s={undo:"\u64A4",shuffle:"\u6D17",moveout:"\u79FB"},r=l=>Object.keys(l).filter(c=>l[c]>0).map(c=>`${s[c]}+${l[c]}`).join(" "),o=l=>`${ws(l.props)}${l.coins?` \xB7 \u91D1\u5E01 +${l.coins}`:""}`,a=!!t&&t.done!=="win";return{day:i.day,challenge:{levelNo:i.spec.level+1,name:e.name,done:i.rec.done,status:i.rec.done?`\u5DF2\u901A\u5173 \xB7 \u6700\u4F73 ${i.rec.best}s \xB7 \u4ECA\u5929 ${i.rec.tries} \u6B21`:a?`\u8FDB\u884C\u4E2D \xB7 \u5DF2\u88C5 ${Array.isArray(t.gone)?t.gone.length:0} / ${e.types*e.perType} \u4EF6 \xB7 \u63A5\u7740\u4E0A\u6B21\u7EE7\u7EED`:`${i.rec.tries?`\u5DF2\u8BD5 ${i.rec.tries} \u6B21 \xB7 `:""}\u4ECA\u65E5\u8FD8\u6CA1\u5F00\u7BB1 \xB7 ${e.types*e.perType} \u4EF6 \xB7 \u8FDB\u5EA6\u53EF\u7EED\u6253`},board:n0(7,i.day),rank:{available:i0.available()},sign:Object.assign(i.sign,{table:i.sign.table.map(l=>({short:r(l),text:ws(l)})),next:ws(i.sign.next),makeupMax:Pr}),tasks:Object.assign(i.tasks,{tiers:i.tasks.tiers.map(l=>Object.assign({},l,{text:o(l)}))}),coins:c0().total,budgetOk:n.leftToday>0&&n.leftSession>0&&n.cooldownLeft<=0,budgetNote:`\u4ECA\u65E5\u5E7F\u544A\u6B21\u6570\u4E0A\u9650 / \u51B7\u5374\u4E2D\uFF08\u8FD8\u5269 ${n.leftToday} \u6B21${n.cooldownLeft>0?`\uFF0C\u51B7\u5374 ${Math.ceil(n.cooldownLeft/1e3)} \u79D2`:""}\uFF09`,doubleEnabled:Uu.enabled}}function uP(i){let e=Number.isInteger(i.level)?i.level:0;Ti(e,{overrides:i.overrides||{seed:i.seed},shared:!0}),N1(i)||pt("\u8FD9\u4E2A\u6C42\u52A9\u94FE\u63A5\u5BF9\u4E0D\u4E0A\uFF0C\u7ED9\u4F60\u5F00\u4E86\u4E00\u5C40\u65B0\u7684")}function O1(){return{states:Ne.map(i=>i.state),slots:nt.map(i=>Ne.indexOf(i)),rack:nn.map(i=>Ne.indexOf(i)),stash:kt.map(i=>Ne.indexOf(i)),triples:Mn.triples}}function td(){ct||Y.phase!=="play"||Y.pendingEnd||ui.pushUndo()}function dP(i){clearTimeout(Xo),clearTimeout(R0),Xo=0,pa(),Yo=null,Ne.forEach((e,t)=>{if(e.state===i.states[t])return;if(i.states[t]==="cleared"){e.state==="inCase"&&(os(e.body),Qs(e),e.state="cleared");return}if(e.state==="inCase")return;e.state==="rack"&&(nn.splice(nn.indexOf(e),1),e.rackIdx=-1),e.state==="stash"&&kt.splice(kt.indexOf(e),1),(e.state==="flying"||e.state==="slot")&&nt.splice(nt.indexOf(e),1);let n=e.pickPos;I0(e,n[0],n[2])}),nn=[];for(let e of i.rack){let t=Ne[e];t.state==="inCase"?P0(t):nn.push(t)}kt=[];for(let e of i.stash){let t=Ne[e];t.state==="inCase"?F1(t):kt.push(t)}nt=[];for(let e of i.slots){let t=Ne[e];t.state==="inCase"&&(os(t.body),Qs(t)),t.state="slot",nt.push(t)}Mn.triples=i.triples,ed(),zo(kt),qm(nt),bn(!0)}function pP(){let i=ui.popUndo();if(!i)return!1;dP(i),Ut("tap");let e=ui.state().undoDepth;return e>0&&pt(`\u5DF2\u64A4\u56DE\u4E00\u6B65\uFF08\u8FD8\u80FD\u8FDE\u64A4 ${e} \u6B65\uFF09`),!0}function fP(){let i=Ne.filter(a=>a.state==="inCase"&&!a.fixed&&!a.giant);if(i.length<2)return!1;let e=_l(Lr),t=Br(Rm(Y.seed,w1++)),n=Ne.find(a=>a.giant&&a.state==="inCase"),s=Pm(i.length,Lr,e,t,n?n.blockCols:null),r=mi(Zn(i.length),t),o={};if(n)for(let a of n.blockCols)o[a]=n.body.position.y+n.half.y;return r.forEach((a,l)=>{let c=i[a],h=uu({col:s[l]},Lr,e,o,c.half,t),u=c.body;u.position.set(h.x,h.y,h.z),u.quaternion.setFromEuler(h.euler[0],h.euler[1],h.euler[2]),u.velocity.set(0,0,0),u.angularVelocity.set(0,0,0),u.wakeUp(),o[s[l]]=h.y+c.half.y}),Zo(),yl(.22),Ut("toss"),ct||$u(i),pt("\u6D17\u724C\uFF1A\u7BB1\u5185\u91CD\u65B0\u6563\u5E03"),bn(!0),!0}function B1(){$o=!1,Zu++;let i=Ne.find(t=>t.giant&&t.state==="inCase"),e=Ne.filter(t=>t.state==="inCase"&&!t.giant);if(e.length){let t=_l(Lr),n=Br(Math.imul(Y.seed>>>0,1597334677)+x0>>>0),s=Pm(e.length,Lr,t,n,i?i.blockCols:null),r=e.map((c,h)=>c.fixed?h:-1).filter(c=>c>=0),o=e.map((c,h)=>c.fixed?-1:h).filter(c=>c>=0),a=mi(r,n).concat(mi(o,n)),l={};if(i)for(let c of i.blockCols)l[c]=i.body.position.y+i.half.y;a.forEach((c,h)=>{let u=e[c],f=uu({col:s[h]},Lr,t,l,u.half,n),p=u.body;p.position.set(f.x,f.y,f.z),p.quaternion.setFromEuler(f.euler[0],f.euler[1],f.euler[2]),p.velocity.set(0,0,0),p.angularVelocity.set(0,0,0),p.wakeUp(),l[s[h]]=f.y+u.half.y});for(let c=0;c<ze.PRESETTLE_STEPS;c++)da();Ne.forEach(c=>c.body.wakeUp());for(let c=0;c<ze.PRESETTLE_WAKE_STEPS;c++)da();for(let c of e)c.needSync=!0;ct||$u(e)}ct||(yl(.22),Ut("toss"),pt("\u98A0\u7C38\uFF1A\u7BB1\u5185\u91CD\u65B0\u6563\u5E03")),Ju(),bn(!0)}function F1(i){os(i.body),Qu(i),Qs(i),i.state="stash",kt.push(i),Tu(i.id)}function mP(){let i=px(nt,Math.min(Ct.MOVEOUT_MAX,Ct.STASH_CAP-kt.length));if(!i.length)return!1;for(let e of i)nt.splice(nt.indexOf(e),1),e.state="stash",kt.push(e),Tu(e.id);return Ar(nt),zo(kt),Ut("drop"),bn(!0),!0}function U1(i){if(!i||i.state!=="stash"||Y.phase!=="play"||Y.pendingEnd)return!1;let e=Vx(i);return td(),kt.splice(kt.indexOf(i),1),zo(kt),i.state="flying",i.selectedAt=performance.now(),Mn.taps++,Ut("tap"),Ut("fly"),I1(i,!1,e),!0}function z1(i){return ct||Y.phase!=="play"||Y.pendingEnd?Promise.resolve(!1):ui.use(i).then(e=>(e&&Nl("props",1),e))}function gP(){let i=performance.now();return jn.n=i-jn.at<=Te.COMBO_WINDOW_MS?jn.n+1:1,jn.at=i,clearTimeout(jn.timer),jn.timer=setTimeout(()=>{jn.n=0,Au(0)},Te.COMBO_WINDOW_MS),Au(jn.n),jn.n}function vP(){Kx({onAd:async()=>{ko(),await gu(Ml.REVIVE)&&Y.pendingEnd&&Y.endResult==="lose"?yP():Xu("lose",0)},onDecline:()=>{ko(),Xu("lose",0)}})}function yP(){clearTimeout(jo);for(let i=0;i<Ct.REVIVE_BACK&&nt.length;i++){let e=nt[nt.length-1];nt.pop(),Tu(e.id);let t=e.pickPos;I0(e,t[0]*.6,t[2]*.6)}Y.pendingEnd=!1,Y.endResult=null,Y.phase="play",qm(nt),hi.playLevel(Y.level),Ut("drop"),pt(`\u590D\u6D3B\uFF1A${Ct.REVIVE_BACK} \u4EF6\u884C\u674E\u653E\u56DE\u7BB1\u9876\uFF0C\u63A5\u7740\u88C5`),bn(!0)}function k1(){let i=Math.round(Ne.length/3),e=Ne.find(t=>t.giant);return{total:i,left:i-Mn.triples,outside:Im(Ne),giant:e?e.state!=="inCase"?"taken":Nr(e)?"hidden":"shown":null}}var ui=mx({isPlaying:()=>Y.phase==="play"&&!Y.pendingEnd&&!ct,can:i=>{if(i==="undo"){if(ui.state().undoDepth<=0)return pt("\u6CA1\u6709\u53EF\u64A4\u56DE\u7684\u64CD\u4F5C"),!1}else if(i==="shuffle"){if(Ne.filter(e=>e.state==="inCase"&&!e.fixed&&!e.giant).length<2)return pt("\u7BB1\u91CC\u6CA1\u5269\u51E0\u4EF6\uFF0C\u4E0D\u7528\u6D17"),!1}else if(i==="moveout"){if(!nt.length)return pt("\u6258\u76D8\u662F\u7A7A\u7684\uFF0C\u6CA1\u5F97\u79FB\u51FA"),!1;if(kt.length>=Ct.STASH_CAP)return pt("\u6682\u5B58\u533A\u6EE1\u4E86\uFF0C\u5148\u6536\u56DE\u4E00\u4EF6"),!1}return!0},apply:i=>i==="undo"?pP():i==="shuffle"?fP():i==="moveout"?mP():!1,watchAd:async i=>{hi.setPaused(!0);try{return await gu(i)}finally{hi.setPaused(!1)}},toast:i=>pt(i),snapshot:O1,sync:()=>bn(!0)});function V1(i,e=12,t=.6,n=0){Ti(2,{overrides:{types:e,perType:3,jitter:0,yaw:0,tilt:0,cell:.5,dig:!1,mound:0,fixed:n}});let s=new Set,r=Math.ceil(e/4);for(let o of Ne.slice().sort((a,l)=>(l.fixed?1:0)-(a.fixed?1:0))){if(s.has(o.type)){os(o.body),Qs(o),o.state="cleared";continue}s.add(o.type);let a=o.type%4,l=Math.floor(o.type/4);o.body.position.set((a-1.5)*.62,o.half.y+.002,(l-(r-1)/2)*t),o.body.quaternion.setFromEuler(0,i,0),o.body.velocity.set(0,0,0),o.body.angularVelocity.set(0,0,0),o.body.sleep(),o.needSync=!0}au(),bn(!0)}window.__pickCheck=()=>V1(.3,8,.9,2);window.__homeCheck=i=>Vo(i);window.__cover=()=>new Promise(i=>{Hm(!0),Ti(2,{overrides:{types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.55,dig:!0,mound:1}});let e=Ne.filter(t=>t.type===0);Dl(e[0],"cover"),setTimeout(()=>Dl(e[1],"cover"),60),setTimeout(()=>{C0=!0,Gm(.5),Dl(e[2],"cover"),i({slots:nt.length})},ze.FLY_MS+80)});function _P(i){i&&(Hm(!0),i==="gray"&&(Ss.style.filter="grayscale(1)"),i==="silhouette"&&O_("silhouette"),(i==="lineup"||i==="silhouette"||i==="gray")&&V1(pu().yaw?Number(pu().yaw):.35))}var D0=0,Vu=0,m0=0,g0=0,tn={frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0},b0=!1;function w0(){Object.assign(tn,{frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0}),b0=!1}function xP(){let i=Math.max(1,tn.frames),e=hu();return{frames:tn.frames,fps:+(tn.frames*1e3/Math.max(1e-6,tn.msSum)).toFixed(2),avgMs:+(tn.msSum/i).toFixed(1),maxMs:+tn.msMax.toFixed(1),physMsPerFrame:+(tn.physMs/i).toFixed(2),physSteps:tn.physSteps,physMsPerStep:+(tn.physMs/Math.max(1,tn.physSteps)).toFixed(2),renderMs:+(tn.renderMs/i).toFixed(2),drawCalls:e.drawCalls,triangles:e.triangles,pixelRatio:e.pixelRatio}}function SP(){let i={};for(let e of Ne)e.state!=="cleared"&&(i[e.type]=(i[e.type]||0)+1);return i}function bn(){let i=Ne.filter(s=>s.state==="inCase").length,e=hu();n1({level:Y.level,name:Y.name,inCase:i,rack:nn.length,rackMax:Y.rackCap,rackSealed:Y.rackCap<=0,slots:nt.length,slotMax:Y.slotCount,triples:Mn.triples,secs:(((Y.t1&&Y.pendingEnd?Y.t1:performance.now())-Y.t0)/1e3).toFixed(1),fps:D0,drawCalls:e.drawCalls,awake:T0(),stats:{taps:Mn.taps,drags:Mn.drags,buried:Mn.buried},seed:Y.seed,phase:Y.phase,errors:Yu.length,custom:!!Y.overrides,shared:Y.shared});let t=ui.state();Ux({uses:t.uses,can:{undo:t.undoDepth>0,shuffle:Ne.some(s=>s.state==="inCase"&&!s.fixed&&!s.giant),moveout:nt.length>0&&kt.length<Ct.STASH_CAP},busy:t.busy});let n=k1();zx(n.left,n.total,n.giant)}var nd=s1({cfg:ze,errors:Yu,state:Y,stats:Mn,items:Ne,getSlots:()=>nt,getLockstep:()=>ct,typeId:i=>ut[i].id,typeName:i=>ut[i].name,sceneItems:H_,lidClosed:F_,remainingByType:SP,fps:()=>D0,awakeCount:T0,bodyCount:Ig,steps:Cg,renderInfo:hu,isBuried:Nr,isAsleep:hc,supportGap:Dg,blockersOf:E1,overlapsOf:i=>Ku(Ne.find(e=>e.id===i)).map(e=>e.id),getRack:()=>nn,rackCap:()=>Y.rackCap,slotCount:()=>Y.slotCount,returnToCase:(i,e,t)=>{let n=Ne.find(s=>s.id===i);return!n||n.state!=="rack"?!1:(A1(n,e,t),!0)},dragInfo:Bg,coverOffsets:ua,wakeAll:()=>Zo(),trySelect:M0,beginDrag:(i,e,t,n)=>C1(i,{x:e,y:t,z:n}),moveDragTarget:kd,endDrag:L0,setLockstep:i=>{let e=ct;return ct=!!i,Es=0,ym(ct),e},stepPhysics:M1,syncMeshes:()=>{au(),Ju()},updateHud:bn,perfReset:w0,perfSnapshot:xP,worldToScreen:wm,pickItem:bm,loadLevel:Ti,propsState:()=>ui.state(),useProp:z1,logicSnapshot:O1,shakeupInfo:()=>({at:ju,count:Zu,pending:$o,salt:x0,seed:Math.imul(Y.seed>>>0,1597334677)+x0>>>0}),fogInfo:()=>Object.assign(Z_(),{revealed:Ne.filter(i=>i.revealed).length}),fogActive:()=>Ll,getStash:()=>kt,recall:U1,progress:k1,comboN:()=>jn.n});window.__game=nd;window.__bgm=()=>hi.state();window.__autoplay=i=>gd(nd,i);Object.assign(window,{renderer:S1,scene:$2,camera:Z2});i1({onRestart:()=>Ti(Y.level,{overrides:Y.overrides&&!Y.shared?Y.overrides:null}),onNext:()=>Ti(Y.level+1),onAuto:()=>gd(nd)});e1({levels:()=>Ht.map((i,e)=>({name:i.name,fail:Tm(e),won:!!Dn("won."+e,!1),mut:i.mut||[],giant:!!i.giant})),daily:()=>({day:Sl(),saved:Dn(Fo(Sl()),null)}),dailySummary:()=>{let i=Ei(()=>zu(Ht.length),{day:Sl(),spec:{level:0},rec:{best:null,tries:0,done:!1},sign:{signedToday:!1,total:0},tasks:{pts:0,fullAt:100,claimable:0},badge:!1}),e=Ht[i.spec.level]||Ht[0];return Object.assign(i,{name:e.name,total:e.types*e.perType,saved:Dn(Fo(i.day),null)})},dailyPanel:D1,themes:Zf,theme:()=>Po().id,settings:()=>({sfx:Wu,music:v0,vib:y0}),streak:()=>({n:xl(),giftAt:Ct.GIFT_STREAK}),onLevel:i=>Ti(i),onDaily:()=>Bl(),onTheme:async i=>{await Kf(i),ru(Po()),Vm(Po()),ou(Y.daily?Jf(Y.daily):null),Rx(nt)},onToggle:(i,e)=>{i==="sfx"?(Wu=e,Ol.setEnabled(e),en("sfx",e)):i==="music"?(v0=e,hi.setEnabled(e),en("music",e)):(y0=e,en("vib",e))}});t1({onStart:()=>Bl(),onSign:()=>{let i=Ei(()=>s0(),{ok:!1});i.ok&&pt(`\u7B7E\u5230\u6210\u529F \xB7 ${ws(i.reward)}\uFF0C\u4E0B\u4E00\u5173\u5F00\u5C40\u5165\u8D26`),Go()},onMakeup:async()=>{let i=Ei(()=>mu(),null);if(!i||i.leftToday<=0||i.leftSession<=0||i.cooldownLeft>0){pt(i&&i.cooldownLeft>0?`\u5E7F\u544A\u51B7\u5374\u4E2D\uFF08\u7EA6 ${Math.ceil(i.cooldownLeft/1e3)} \u79D2\u540E\u518D\u6765\uFF09\uFF0C\u6CA1\u6709\u8865\u7B7E`:"\u4ECA\u65E5\u5E7F\u544A\u6B21\u6570\u5DF2\u8FBE\u4E0A\u9650\uFF0C\u6CA1\u6709\u8865\u7B7E"),Go();return}hi.setPaused(!0);let e=!1;try{e=await gu(Ml.SIGN_MAKEUP)}finally{hi.setPaused(!1)}if(e){let t=Ei(()=>r0(),{ok:!1});pt(t.ok?`\u8865\u7B7E\u6210\u529F \xB7 ${ws(t.reward)}\uFF0C\u4E0B\u4E00\u5173\u5F00\u5C40\u5165\u8D26`:"\u8865\u7B7E\u6CA1\u6210\uFF1A\u4ECA\u5929\u8FD8\u6CA1\u7B7E\u5230")}else pt("\u6CA1\u770B\u5B8C\u5E7F\u544A\uFF0C\u6CA1\u6709\u8865\u7B7E");Go()},onClaim:i=>{let e=Ei(()=>p0(i),{ok:!1});e.ok&&pt(`\u9886\u53D6\u6210\u529F \xB7 ${ws(e.props)}${e.coins?` \xB7 \u91D1\u5E01 +${e.coins}`:""}`),Go()},onClose:()=>Vo()});window.__daily=Object.assign({},f0,{open:i=>Bl(i),panel:D1});function G1(){$_()&&Ar(nt)}new ResizeObserver(G1).observe(Ss);var Hu=performance.now();document.addEventListener("visibilitychange",()=>{Hu=performance.now(),hi.setPaused(document.hidden)});S1.setAnimationLoop(()=>{let i=Math.max(0,(performance.now()-Hu)/1e3);Hu=performance.now();let e=Hu;if(b0){let o=i*1e3;tn.frames++,tn.msSum+=o,o>tn.msMax&&(tn.msMax=o)}else b0=!0;Vu+=i,m0++,Vu>=.5&&(D0=m0/Vu,Vu=0,m0=0),$o&&!ct&&!Y.pendingEnd&&!Vd()&&!Ne.some(o=>o.state==="flying")&&B1();let t=Math.min(i,ze.PHYS.maxFrameDt),n=performance.now(),s=0;if(ct)Es=0;else if(qu>0)qu--,Es=0;else if(Vd()||T0()>0){for(Es+=t;Es>=ze.PHYS.step&&s<ze.PHYS.maxSteps;)M1(),Es-=ze.PHYS.step,s++;s===ze.PHYS.maxSteps&&(Es=0)}else Es=0;tn.physMs+=performance.now()-n,tn.physSteps+=s,s>0&&Ju(),ct||J2(e),q_(e),au(),B_(e),g0+=i,g0>=.1&&(g0=0,bn());let r=performance.now();K_(),tn.renderMs+=performance.now()-r});async function MP(){Ei(()=>Qm({search:location.search}));let i=pu();i.dev&&document.body.classList.add("dev"),Ol.setEnabled(Wu),await Zy(i.theme),ru(Po()),Vm(Po()),G1(),i.artgate?_P(i.artgate):i.share?uP(i.share):i.daily?Bl():Ti(0),console.log("[G01] ready",JSON.stringify(nd.state()))}MP();
