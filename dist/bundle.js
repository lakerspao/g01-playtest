var Ne={FLY_MS:300,FLY_ARC:.24,FLY_SCALE_FROM:1.28,LAND_BACK:1.9,PRESS_POP:1.1,PRESS_MS:150,RING_MS:180,RING_SIZE:.8,MAGNET_MS:170,MAGNET_PX:3,HIT_STOP_FRAMES:3,HIT_FLASH_MS:90,SHAKE_TRAUMA:.32,SHAKE_DECAY:1.7,SHAKE_MAX_DEG:.9,SCREEN_FLASH:.14,VIBRATE_MS:15,COMBO_WINDOW_MS:4500,LADDER_HZ:[523.25,587.33,659.25,783.99,880],CHORD_HZ:[523.25,659.25,783.99,1046.5],BASS_HZ:130.81,BURST_PER_CHIP:7,BURST_PX:64,BURST_MS:540,TOSS_SPEED:1.3,TOSS_MIN_PX:46,TOSS_COOLDOWN_MS:900,DENY_KICK:1.4,TOSS_VY:3,TOSS_VXZ:.7,TOSS_SPIN:6,SHAKE_G:18,FOUND_DELAY_MS:1100,FOUND_FLASH_MS:900,BURIED_FLASH_MS:2e3,MAX_FOUND_PER_TURN:1,IMPACT_MIN_VY:.9,IMPACT_GAP_MS:45,IMPACT_MAX:6},xo={outCubic:i=>1-(1-i)**3,outBack:(i,e=Ne.LAND_BACK)=>1+(e+1)*(i-1)**3+e*(i-1)**2};function Lf(i,e,t,n){let s=(i.x+e.x)/2,r=(i.y+e.y)/2-n,a=1-t;return{x:a*a*i.x+2*a*t*s+t*t*e.x,y:a*a*i.y+2*a*t*r+t*t*e.y}}function Nf(){let i=null,e=null,t=null,n=!0,s=0,r=0,a=0;function o(){if(i||!(window.AudioContext||window.webkitAudioContext))return i;try{i=new(window.AudioContext||window.webkitAudioContext),e=i.createGain(),e.gain.value=.55,e.connect(i.destination),t=i.createBuffer(1,i.sampleRate,i.sampleRate);let m=t.getChannelData(0);for(let g=0;g<m.length;g++)m[g]=Math.random()*2-1}catch{i=null}return i}let l=!1,c=[];function h(){let m=o();if(m&&m.state==="suspended"&&m.resume().catch(()=>{}),m&&!l){l=!0;for(let g of c)try{g(m)}catch{}}}function u(m){let g=m.f0??440,_=m.f1??g,y=m.dur??.12,M=m.vol??.2,x=i.currentTime+(m.delay??0),S=i.createOscillator(),E=i.createGain();S.type=m.type||"sine",S.frequency.setValueAtTime(g,x),_!==g&&S.frequency.exponentialRampToValueAtTime(Math.max(20,_),x+y),E.gain.setValueAtTime(1e-4,x),E.gain.exponentialRampToValueAtTime(M,x+(m.attack??.004)),E.gain.exponentialRampToValueAtTime(1e-4,x+y),S.connect(E).connect(e),S.start(x),S.stop(x+y+.03)}function d(m){let g=m.dur??.1,_=m.vol??.2,y=m.lp??2e3,M=i.currentTime+(m.delay??0),x=i.createBufferSource();x.buffer=t,x.loop=!0,x.playbackRate.value=.8+Math.random()*.4;let S=i.createBiquadFilter();S.type="lowpass",S.frequency.setValueAtTime(y,M),m.lp1&&m.lp1!==y&&S.frequency.exponentialRampToValueAtTime(Math.max(30,m.lp1),M+g);let E=i.createGain();E.gain.setValueAtTime(1e-4,M),E.gain.exponentialRampToValueAtTime(_,M+(m.attack??.003)),E.gain.exponentialRampToValueAtTime(1e-4,M+g);let R=x.connect(S);if(m.hp){let N=i.createBiquadFilter();N.type="highpass",N.frequency.value=m.hp,R=R.connect(N)}R.connect(E).connect(e),x.start(M,Math.random()*.5),x.stop(M+g+.03)}let f={tap:()=>u({f0:880,f1:1320,dur:.07,type:"triangle",vol:.2}),fly:()=>d({dur:.16,vol:.08,lp:700,lp1:2600,hp:400}),snap:()=>{u({f0:1760,dur:.05,vol:.14}),d({dur:.02,vol:.07,lp:5e3,hp:2e3})},deny:()=>u({f0:150,f1:110,dur:.13,type:"sawtooth",vol:.1}),toss:()=>d({dur:.26,vol:.13,lp:500,lp1:3200,hp:200}),found:()=>[1318.5,1568,1975.5].forEach((m,g)=>u({f0:m,dur:.09,type:"triangle",vol:.12,delay:g*.06})),soft:()=>{d({dur:.09,vol:.22,lp:420,lp1:160}),u({f0:120,f1:55,dur:.09,vol:.18})},hard:()=>{u({f0:1500,f1:900,dur:.03,type:"square",vol:.09}),d({dur:.03,vol:.16,lp:6e3,hp:1500})},hollow:()=>{u({f0:520,f1:260,dur:.12,type:"triangle",vol:.2}),d({dur:.02,vol:.08,lp:4e3,hp:1e3})},win:()=>Ne.CHORD_HZ.forEach((m,g)=>u({f0:m,dur:.5,type:"triangle",vol:.13,delay:g*.09})),lose:()=>{u({f0:330,f1:220,dur:.25,type:"triangle",vol:.15}),u({f0:247,f1:165,dur:.35,type:"triangle",vol:.15,delay:.18})}};function p(){let m=performance.now();r=m-a<=Ne.COMBO_WINDOW_MS?r+1:1,a=m;let g=Ne.LADDER_HZ;if(r>g.length)return Ne.CHORD_HZ.forEach(y=>u({f0:y,dur:.55,type:"triangle",vol:.11})),u({f0:Ne.BASS_HZ,dur:.7,vol:.2}),d({dur:.3,vol:.04,lp:6e3,hp:2500}),r=0,0;let _=g[r-1];return u({f0:_,f1:_*1.02,dur:.16,type:"triangle",vol:.18}),u({f0:_*2,dur:.1,vol:.06}),r}function v(m,g){if(!(!n||!i||i.state==="closed"))try{i.state==="suspended"&&i.resume().catch(()=>{});let _=performance.now();if(_-s<25&&m!=="triple")return;if(s=_,m==="triple")return p();if(m==="impact")return f[g==="hollow"?"hollow":g==="hard"?"hard":"soft"]();f[m]&&f[m]()}catch{}}return{unlock:h,play:v,setEnabled:m=>n=!!m,enabled:()=>n,contextState:()=>i?i.state:"none",context:()=>i,onUnlock:m=>c.push(m),combo:()=>r}}var Be={PHYS:{gravity:-22,step:1/60,maxFrameDt:.1,maxSteps:3,solverIterations:10,friction:.45,restitution:.02},ITEM:{linearDamping:.15,angularDamping:.45,sleepSpeedLimit:.35,sleepTimeLimit:.4},RENDER:{maxPixelRatio:1.5,shadowMapSize:1024,antialias:!0},LIMITS:{maxItems:36},CASE:{w:2.6,d:1.9,h:.9,wall:.12},SLOT_COUNT:7,GROUP_SAME_TYPE:!0,BURIED_EDGE_MIN:2,TAP_MS:300,DRAG_PX:12,DRAG_LIFT:.45,DRAG_MAX_Y:1.9,DRAG_FORCE:80,FLY_MS:Ne.FLY_MS,LID_MS:650,PRESETTLE_STEPS:240,PRESETTLE_WAKE_STEPS:60,FLOAT_GAP:.05},ft=[{id:"shirt",name:"\u886C\u886B",color:16765503,shape:"box",size:[.58,.26,.48],mat:"soft"},{id:"jeans",name:"\u725B\u4ED4\u88E4",color:5211851,shape:"box",size:[.54,.3,.54],mat:"soft"},{id:"book",name:"\u4E66",color:15087942,shape:"box",size:[.46,.34,.38],mat:"hard"},{id:"charger",name:"\u5145\u7535\u5668",color:16054008,shape:"box",size:[.42,.26,.24],mat:"hard"},{id:"bottle",name:"\u6C34\u676F",color:1685670,shape:"cyl",size:[.17,.5],mat:"hollow",alpha:.86},{id:"ball",name:"\u7403",color:16219904,shape:"sphere",size:[.25],mat:"hollow"},{id:"camera",name:"\u76F8\u673A",color:2830134,shape:"box",size:[.38,.24,.38],mat:"hard"},{id:"socks",name:"\u889C\u5B50",color:9396200,shape:"box",size:[.3,.18,.3],mat:"soft"},{id:"hat",name:"\u5E3D\u5B50",color:13215339,shape:"box",size:[.5,.2,.5],mat:"soft"},{id:"laptop",name:"\u7B14\u8BB0\u672C",color:9608363,shape:"box",size:[.5,.08,.36],mat:"hard"},{id:"kit",name:"\u6D17\u6F31\u5305",color:2984543,shape:"box",size:[.3,.2,.2],mat:"soft"},{id:"toy",name:"\u73A9\u5076",color:6013163,shape:"box",size:[.36,.3,.22],mat:"soft"}],bo=[{name:"\u5468\u8FB9\u77ED\u9014",card:"\u5B66\u4F1A\u7FFB\u627E"},{name:"\u56FD\u5185\u957F\u7EBF",card:"\u9501\u6263\u4EF6\uFF1A\u62D6\u4E0D\u52A8\u3001\u538B\u7740\u70B9\u4E0D\u6389\uFF1B\u6682\u5B58\u67B6\u7F29\u5230 1 \u683C"},{name:"\u51FA\u5883\u521D\u4F53\u9A8C",card:"\u5806\u66F4\u6324\u4E86\uFF1A12 \u5217\u585E\u6EE1\u7BB1\u5E95\uFF0C\u5148\u6E05\u4E24\u7FFC\u518D\u7FFB\u5806\u5FC3"},{name:"\u73AF\u7403\u65C5\u884C",card:"\u59FF\u6001\u62C9\u6EE1\uFF1A\u6B6A\u659C\u4E71\u5806\uFF0C\u770B\u6E05\u518D\u7FFB"}],Ch=5,So={jitter:.04,yaw:.4,tilt:.08},$n={jitter:.05,yaw:.5,tilt:.1},Mo={jitter:.06,yaw:.6,tilt:.12},x_={jitter:.08,yaw:.7,tilt:.14},Lt=(i,e,t,n,s,r,a,o,l,c)=>({name:i,types:e,perType:3,seed:t,...n,cell:s,dig:r,mound:a,fixed:o,rack:l,hint:c}),on=[Lt("\u65E5\u5E38\u51FA\u5DEE",3,101,{jitter:0,yaw:0,tilt:0},.6,!1,0,0,3,"\u70B9\u4E00\u4E0B\u7269\u54C1\u653E\u8FDB\u69FD\u4F4D\uFF0C\u51D1 3 \u4E2A\u540C\u6B3E\u5C31\u80FD\u6D88\u9664"),Lt("\u5468\u672B\u9732\u8425",5,1,So,.5,!1,0,0,3,"\u770B\u51C6\u518D\u70B9\uFF1A5 \u6B3E\u6DF7\u653E\uFF0C7 \u4E2A\u69FD\u4F4D\u7ECF\u4E0D\u8D77\u4E71\u585E"),Lt("\u8FC7\u5E74\u56DE\u5BB6",8,15,So,.6,!0,0,0,3,"\u62D6\u5F00\u538B\u7740\u7684\u884C\u674E\u653E\u5230\u6682\u5B58\u67B6\uFF0C\u518D\u6309\u987A\u5E8F\u6536\u8FDB\u6258\u76D8"),Lt("\u6D77\u8FB9\u5EA6\u5047",8,13,So,.6,!0,1,0,3,"\u6E05\u6389\u4E24\u7FFC\u518D\u653B\u5806\u5FC3\uFF1A\u4E2D\u95F4\u90A3\u51E0\u4EF6\u57CB\u5F97\u6700\u6DF1"),Lt("\u5C71\u95F4\u5F92\u6B65",10,14,So,.6,!0,1,0,3,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u6709 3 \u683C\uFF0C\u6EE1\u4E86\u5148\u6536\u518D\u7FFB"),Lt("\u53E4\u9547\u5C0F\u4F4F",12,13,$n,.66,!0,0,2,1,"\u8BA4\u51C6\u675F\u5E26\uFF1A\u7ED1\u4F4F\u7684\u884C\u674E\u62D6\u4E0D\u52A8\uFF0C\u6E05\u5F00\u4E0A\u9762\u518D\u70B9\u8D70"),Lt("\u9AD8\u539F\u671D\u5723",12,7,$n,.66,!0,1,2,1,"\u6570\u6E05\u67B6\u4F4D\uFF1A\u6682\u5B58\u67B6\u53EA\u5269 1 \u683C\uFF0C\u62BD\u4E4B\u524D\u5148\u60F3\u597D\u653E\u54EA"),Lt("\u6C99\u6F20\u63A2\u9669",12,9,$n,.62,!0,2,3,1,"\u7ED5\u5F00\u675F\u5E26\u4EF6\uFF1A\u56FA\u5B9A\u4EF6\u8D8A\u591A\uFF0C\u8D8A\u8981\u5148\u70B9\u8D70\u5B83\u4EEC"),Lt("\u8349\u539F\u81EA\u9A7E",12,24,$n,.62,!0,0,3,1,"\u770B\u6E05\u671D\u5411\uFF1A\u5806\u66F4\u4E71\u4E86\uFF0C\u88AB\u538B\u4F4F\u7684\u5148\u62D6\u5F00\u538B\u4EF6"),Lt("\u6C5F\u5357\u6C34\u4E61",12,16,$n,.6,!0,0,4,1,"\u6311\u597D\u7FFB\u7684\u7FFB\uFF1A\u57CB\u5F97\u6D45\u7684\u5148\u6316\u51FA\u6765\uFF0C\u7701\u69FD\u4F4D"),Lt("\u6E2F\u6FB3\u8D2D\u7269",12,4,$n,.6,!0,1,4,1,"\u7FFB\u5806\u5148\u6E05\u4E24\u7FFC\uFF1A\u4E2D\u95F4\u90A3\u51E0\u5217\u57CB\u5F97\u6700\u6DF1\uFF0C\u5148\u70B9\u8D70\u80FD\u70B9\u7684"),Lt("\u6D77\u5C9B\u6D6E\u6F5C",12,11,$n,.58,!0,1,5,1,"\u7559\u795E\u69FD\u4F4D\uFF1A\u7FFB\u627E\u66F4\u8D39\u6B65\uFF0C\u5F00\u65B0\u6B3E\u524D\u5148\u60F3\u597D\u9000\u8DEF"),Lt("\u96EA\u56FD\u6E29\u6CC9",12,17,$n,.56,!0,1,5,1,"\u6E05\u51FA\u7A7A\u4F4D\u518D\u7FFB\uFF1A\u56FA\u5B9A\u4EF6\u6321\u8DEF\u65F6\uFF0C\u5148\u6E05\u5B83\u4E0A\u9762"),Lt("\u80CC\u5305\u7A77\u6E38",12,21,$n,.58,!0,2,5,1,"\u70B9\u8D70\u675F\u5E26\u4EF6\uFF1A\u538B\u7740\u522B\u4EBA\u7684\u5B83\u62D6\u4E0D\u52A8\uFF0C\u53EA\u80FD\u70B9\u8D70"),Lt("\u6FB3\u6D32\u81EA\u9A7E",12,8,$n,.62,!0,2,6,1,"\u8BB0\u4F4F\u6BCF\u4EF6\u675F\u5E26\u7684\u4F4D\u7F6E\uFF0C\u7FFB\u627E\u65F6\u7ED5\u7740\u8D70"),Lt("\u6B27\u6D32\u591A\u56FD",12,4,Mo,.6,!0,0,6,1,"\u9002\u5E94\u4E71\u5806\uFF1A\u59FF\u6001\u62C9\u6EE1\uFF0C\u659C\u9760\u7684\u5148\u62D6\u5F00\u518D\u70B9"),Lt("\u7F8E\u897F\u81EA\u9A7E",12,2,Mo,.6,!0,1,6,1,"\u7FFB\u5F97\u52E4\u4E00\u70B9\uFF1A\u6B6A\u659C\u7684\u5806\u66F4\u96BE\u770B\u6E05\uFF0C\u591A\u7FFB\u5C11\u731C"),Lt("\u975E\u6D32\u8349\u539F",12,4,Mo,.58,!0,0,6,1,"\u7A33\u4F4F\u69FD\u4F4D\uFF1A\u6700\u540E\u4E00\u7A0B\u4E71\u5230\u9876\uFF0C\u522B\u540C\u65F6\u5F00\u4E09\u6B3E"),Lt("\u5357\u7F8E\u9057\u8FF9",12,12,Mo,.56,!0,1,6,1,"\u6570\u6E05\u5C42\u6B21\uFF1A\u5E73\u9876\u5806\u53EA\u6709\u4E09\u5C42\uFF0C\u7FFB\u5230\u5E95\u518D\u5F00\u65B0\u6B3E"),Lt("\u73AF\u7403\u65C5\u884C",12,24,x_,.6,!0,0,6,1,"\u653E\u5F00\u624B\u7FFB\uFF1A\u73AF\u7403\u65C5\u884C\u7684\u6700\u540E\u4E00\u7BB1\uFF0C\u7FFB\u5B8C\u5C31\u901A\u5173")];var S_=i=>new Promise(e=>setTimeout(e,i));async function Rh(i,e={}){let t=e.mode==="tap"?"tap":e.mode==="random"||e.mode==="novice"?"random":"dig",n=e.stepMs??160,s=Math.max(360,e.digMs??500),r=e.maxMs??9e4,a=e.maxDigsPerTarget??6,o=e.dragDist??.85,l=i.cfg.PHYS.step,c=$=>Math.max(1,Math.round($/1e3/l)),h=c(n),u=c(80),d=c(180),f=c(s-260),p=c(r),v=0,m=0,g=0,_=0,y=0,M=0,x=!1,S=new Set,E=[],R=(e.seed??1)>>>0||1,N=()=>{R=R+1831565813|0;let $=R;return $=Math.imul($^$>>>15,$|1),$^=$+Math.imul($^$>>>7,$|61),(($^$>>>14)>>>0)/4294967296},C=async $=>{await i.advance($,{fast:e.fast}),v+=$},X=()=>{e.onTurn&&e.onTurn(i)},B=()=>i.rackCap()||0,F=($,ue,G)=>{if(!$.length||!G.length)return $[0]||null;let ce=i.cfg.SLOT_COUNT,de=ue.slots.length<=ce-2,ae={},fe={};for(let ve of G)ve.buried||(ae[ve.type]=(ae[ve.type]||0)+1);for(let ve of $)fe[ve.type]=(fe[ve.type]||0)+1;let oe=null,ye=-1;for(let ve of $){let te=ve.type,Y=ue.slotCounts[te]||0;if(Y>0||fe[te]>=2&&de||$.length>=B()&&de&&ae[te])return ve;let ie=Y+(fe[te]||0)+(ae[te]||0);ie>ye&&(ye=ie,oe=ve)}return $.length>=B()&&de?oe:null},z=async()=>{let $=i.rack();if(!$.length)return!1;let ue=i.state(),G=i.items().filter(te=>te.state==="inCase"),ce={},de={};for(let te of G)te.buried||(ce[te.type]=(ce[te.type]||0)+1);for(let te of $)de[te.type]=(de[te.type]||0)+1;let ae=null,fe=1/0;for(let te of $){let Y=(ue.slotCounts[te.type]||0)+(de[te.type]||0)+(ce[te.type]||0);Y<fe&&(fe=Y,ae=te)}let oe=i.cfg.CASE,ye=null,ve=1/0;for(let te=-1.5;te<=1.5;te++)for(let Y=-1.5;Y<=1.5;Y++){let ie=te*(oe.w/2-ae.half[0]-.04)/1.5,I=Y*(oe.d/2-ae.half[2]-.04)/1.5,ee=0;for(let T of G)Math.abs(T.pos[0]-ie)<T.half[0]+ae.half[0]&&Math.abs(T.pos[2]-I)<T.half[2]+ae.half[2]&&(ee=Math.max(ee,T.pos[1]+T.half[1]));ee<ve&&(ve=ee,ye={x:ie,z:I})}return i.returnToCase(ae.id,ye.x,ye.z)?(M++,await C(f),X(),!0):!1},k=async($,ue=0)=>{for(let ce=0;ce<a;ce++){let de=i.state();if(de.phase!=="play"||de.pendingEnd)return!1;let ae=i.item($);if(!ae||ae.state!=="inCase")return!1;if(!ae.buried)return!0;let fe=i.blockersOf($);if(!fe.length)return!0;let oe=null;for(let Y of fe){let ie=i.item(Y);if(ie&&ie.state==="inCase"&&!ie.fixed){oe=ie;break}}if(!oe){if(ue>=1)return!1;let Y=i.item(fe[0]);if(!Y||Y.state!=="inCase"||Y.buried&&!await k(Y.id,ue+1))return!1;let ie=i.state();if(ie.slots.length>=i.cfg.SLOT_COUNT-1&&!(ie.slotCounts[Y.type]>0))return!1;if(g++,!i.trySelectById(Y.id))return _++,!1;await C(h),X();continue}let ye=oe.pos[0]-ae.pos[0],ve=oe.pos[2]-ae.pos[2],te=Math.hypot(ye,ve);if(te<.12){let Y=i.cfg.CASE.w/2-Math.abs(ae.pos[0]),ie=i.cfg.CASE.d/2-Math.abs(ae.pos[2]);Y<ie?ye=Math.sign(ae.pos[0])||1:ve=Math.sign(ae.pos[2])||1}else ye/=te,ve/=te;if(i.rack().length>=B()||!i.dragItem(oe.id))return!1;m++,await C(u),i.dragTarget(oe.pos[0]+ye*o,oe.pos[2]+ve*o),await C(d),i.drop(),await C(f),X()}let G=i.item($);return!!(G&&G.state==="inCase"&&!G.buried)},U=i.lockstep(!0),O=0;try{for(;v<p;){let $=i.state();if($.phase!=="play"||$.pendingEnd)break;$.stats.triples!==O&&(O=$.stats.triples,S.clear());let ue=i.items().filter(te=>te.state==="inCase"),G=t==="dig"?i.rack():[];if(!ue.length&&!G.length)break;if(G.length){let te=F(G,$,ue);if(te){g++,y++,i.trySelectById(te.id)||_++,await C(h),X();continue}}if(!ue.length){x=!0;break}if(t==="random"){let te=i.accessibleItems();if(!te.length){x=!0;break}g++,i.trySelectById(te[Math.floor(N()*te.length)])||_++,await C(h),X();continue}let ce=[...new Set(ue.map(te=>te.type))].sort((te,Y)=>te-Y).map(te=>{let Y=ue.filter(I=>I.type===te),ie=Y.filter(I=>!I.buried);return{t:te,inSlot:$.slotCounts[te]||0,acc:ie,buried:Y.filter(I=>I.buried)}}).filter(te=>te.acc.length||te.buried.some(Y=>!S.has(Y.id)));if(!ce.length){x=!0;break}let de=ce.some(te=>te.inSlot>0),ae=$.slots.length>=i.cfg.SLOT_COUNT-1&&de?ce.filter(te=>te.inSlot>0):ce,fe=te=>te.inSlot*1e3+Math.min(te.acc.length,3-te.inSlot)*100+(te.acc.length+te.buried.length),oe=null;for(let te of ae)(!oe||fe(te)>fe(oe))&&(oe=te);if(oe.acc.length){e.trace&&E.push({slot:$.slots.length,type:oe.t,inSlot:oe.inSlot,acc:oe.acc.length,buried:oe.buried.length}),g++,i.trySelectById(oe.acc.map(te=>te.id).sort((te,Y)=>te-Y)[0])||_++,await C(h),X();continue}if(t==="tap"){let te=ae.filter(ie=>ie.acc.length);if(!te.length){x=!0;break}let Y=null;for(let ie of te)(!Y||fe(ie)>fe(Y))&&(Y=ie);g++,i.trySelectById(Y.acc.map(ie=>ie.id).sort((ie,I)=>ie-I)[0])||_++,await C(h),X();continue}if(G.length>=B()){if(!await z()){x=!0;break}continue}let ye=oe.buried.filter(te=>!S.has(te.id));if(!ye.length){x=!0;break}let ve=ye.reduce((te,Y)=>Y.pos[1]>te.pos[1]?Y:te);g++,i.trySelectById(ve.id)||_++,await C(h),X(),await k(ve.id)?S.clear():S.add(ve.id)}}finally{i.drop(),i.lockstep(U)}for(let $=0;$<50;$++){let ue=i.state();if(ue.phase==="win"||ue.phase==="lose")break;await S_(100)}let W=i.state(),J=$=>$.phase==="win"||$.phase==="lose"?$.phase:$.endResult||"stuck";return{level:W.level,seed:W.seed,mode:t,result:J(W),timeSec:+(v*l).toFixed(1),simSteps:v,picks:g,digs:m,rejected:_,rackPicks:y,returns:M,triples:W.stats.triples,buriedRejects:W.stats.buried,slotsLeft:W.slots.length,remaining:W.remaining,stuck:x,...e.trace?{trace:E}:{}}}function Ph(i){let e=i>>>0;return function(){e=e+1831565813|0;let t=Math.imul(e^e>>>15,1|e);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function $r(i,e){for(let t=i.length-1;t>0;t--){let n=Math.floor(e()*(t+1));[i[t],i[n]]=[i[n],i[t]]}return i}var wo=i=>Array.from({length:i},(e,t)=>t),en=(i,e,t)=>Math.max(e,Math.min(t,i));var Xi=class i{constructor(e){e===void 0&&(e=[0,0,0,0,0,0,0,0,0]),this.elements=e}identity(){let e=this.elements;e[0]=1,e[1]=0,e[2]=0,e[3]=0,e[4]=1,e[5]=0,e[6]=0,e[7]=0,e[8]=1}setZero(){let e=this.elements;e[0]=0,e[1]=0,e[2]=0,e[3]=0,e[4]=0,e[5]=0,e[6]=0,e[7]=0,e[8]=0}setTrace(e){let t=this.elements;t[0]=e.x,t[4]=e.y,t[8]=e.z}getTrace(e){e===void 0&&(e=new w);let t=this.elements;return e.x=t[0],e.y=t[4],e.z=t[8],e}vmult(e,t){t===void 0&&(t=new w);let n=this.elements,s=e.x,r=e.y,a=e.z;return t.x=n[0]*s+n[1]*r+n[2]*a,t.y=n[3]*s+n[4]*r+n[5]*a,t.z=n[6]*s+n[7]*r+n[8]*a,t}smult(e){for(let t=0;t<this.elements.length;t++)this.elements[t]*=e}mmult(e,t){t===void 0&&(t=new i);let n=this.elements,s=e.elements,r=t.elements,a=n[0],o=n[1],l=n[2],c=n[3],h=n[4],u=n[5],d=n[6],f=n[7],p=n[8],v=s[0],m=s[1],g=s[2],_=s[3],y=s[4],M=s[5],x=s[6],S=s[7],E=s[8];return r[0]=a*v+o*_+l*x,r[1]=a*m+o*y+l*S,r[2]=a*g+o*M+l*E,r[3]=c*v+h*_+u*x,r[4]=c*m+h*y+u*S,r[5]=c*g+h*M+u*E,r[6]=d*v+f*_+p*x,r[7]=d*m+f*y+p*S,r[8]=d*g+f*M+p*E,t}scale(e,t){t===void 0&&(t=new i);let n=this.elements,s=t.elements;for(let r=0;r!==3;r++)s[3*r+0]=e.x*n[3*r+0],s[3*r+1]=e.y*n[3*r+1],s[3*r+2]=e.z*n[3*r+2];return t}solve(e,t){t===void 0&&(t=new w);let n=3,s=4,r=[],a,o;for(a=0;a<n*s;a++)r.push(0);for(a=0;a<3;a++)for(o=0;o<3;o++)r[a+s*o]=this.elements[a+3*o];r[3]=e.x,r[7]=e.y,r[11]=e.z;let l=3,c=l,h,u=4,d;do{if(a=c-l,r[a+s*a]===0){for(o=a+1;o<c;o++)if(r[a+s*o]!==0){h=u;do d=u-h,r[d+s*a]+=r[d+s*o];while(--h);break}}if(r[a+s*a]!==0)for(o=a+1;o<c;o++){let f=r[a+s*o]/r[a+s*a];h=u;do d=u-h,r[d+s*o]=d<=a?0:r[d+s*o]-r[d+s*a]*f;while(--h)}}while(--l);if(t.z=r[2*s+3]/r[2*s+2],t.y=(r[1*s+3]-r[1*s+2]*t.z)/r[1*s+1],t.x=(r[0*s+3]-r[0*s+2]*t.z-r[0*s+1]*t.y)/r[0*s+0],isNaN(t.x)||isNaN(t.y)||isNaN(t.z)||t.x===1/0||t.y===1/0||t.z===1/0)throw`Could not solve equation! Got x=[${t.toString()}], b=[${e.toString()}], A=[${this.toString()}]`;return t}e(e,t,n){if(n===void 0)return this.elements[t+3*e];this.elements[t+3*e]=n}copy(e){for(let t=0;t<e.elements.length;t++)this.elements[t]=e.elements[t];return this}toString(){let e="";for(let n=0;n<9;n++)e+=this.elements[n]+",";return e}reverse(e){e===void 0&&(e=new i);let t=3,n=6,s=M_,r,a;for(r=0;r<3;r++)for(a=0;a<3;a++)s[r+n*a]=this.elements[r+3*a];s[3]=1,s[9]=0,s[15]=0,s[4]=0,s[10]=1,s[16]=0,s[5]=0,s[11]=0,s[17]=1;let o=3,l=o,c,h=n,u;do{if(r=l-o,s[r+n*r]===0){for(a=r+1;a<l;a++)if(s[r+n*a]!==0){c=h;do u=h-c,s[u+n*r]+=s[u+n*a];while(--c);break}}if(s[r+n*r]!==0)for(a=r+1;a<l;a++){let d=s[r+n*a]/s[r+n*r];c=h;do u=h-c,s[u+n*a]=u<=r?0:s[u+n*a]-s[u+n*r]*d;while(--c)}}while(--o);r=2;do{a=r-1;do{let d=s[r+n*a]/s[r+n*r];c=n;do u=n-c,s[u+n*a]=s[u+n*a]-s[u+n*r]*d;while(--c)}while(a--)}while(--r);r=2;do{let d=1/s[r+n*r];c=n;do u=n-c,s[u+n*r]=s[u+n*r]*d;while(--c)}while(r--);r=2;do{a=2;do{if(u=s[t+a+n*r],isNaN(u)||u===1/0)throw`Could not reverse! A=[${this.toString()}]`;e.e(r,a,u)}while(a--)}while(r--);return e}setRotationFromQuaternion(e){let t=e.x,n=e.y,s=e.z,r=e.w,a=t+t,o=n+n,l=s+s,c=t*a,h=t*o,u=t*l,d=n*o,f=n*l,p=s*l,v=r*a,m=r*o,g=r*l,_=this.elements;return _[0]=1-(d+p),_[1]=h-g,_[2]=u+m,_[3]=h+g,_[4]=1-(c+p),_[5]=f-v,_[6]=u-m,_[7]=f+v,_[8]=1-(c+d),this}transpose(e){e===void 0&&(e=new i);let t=this.elements,n=e.elements,s;return n[0]=t[0],n[4]=t[4],n[8]=t[8],s=t[1],n[1]=t[3],n[3]=s,s=t[2],n[2]=t[6],n[6]=s,s=t[5],n[5]=t[7],n[7]=s,e}},M_=[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],w=class i{constructor(e,t,n){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),this.x=e,this.y=t,this.z=n}cross(e,t){t===void 0&&(t=new i);let n=e.x,s=e.y,r=e.z,a=this.x,o=this.y,l=this.z;return t.x=o*r-l*s,t.y=l*n-a*r,t.z=a*s-o*n,t}set(e,t,n){return this.x=e,this.y=t,this.z=n,this}setZero(){this.x=this.y=this.z=0}vadd(e,t){if(t)t.x=e.x+this.x,t.y=e.y+this.y,t.z=e.z+this.z;else return new i(this.x+e.x,this.y+e.y,this.z+e.z)}vsub(e,t){if(t)t.x=this.x-e.x,t.y=this.y-e.y,t.z=this.z-e.z;else return new i(this.x-e.x,this.y-e.y,this.z-e.z)}crossmat(){return new Xi([0,-this.z,this.y,this.z,0,-this.x,-this.y,this.x,0])}normalize(){let e=this.x,t=this.y,n=this.z,s=Math.sqrt(e*e+t*t+n*n);if(s>0){let r=1/s;this.x*=r,this.y*=r,this.z*=r}else this.x=0,this.y=0,this.z=0;return s}unit(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=Math.sqrt(t*t+n*n+s*s);return r>0?(r=1/r,e.x=t*r,e.y=n*r,e.z=s*r):(e.x=1,e.y=0,e.z=0),e}length(){let e=this.x,t=this.y,n=this.z;return Math.sqrt(e*e+t*t+n*n)}lengthSquared(){return this.dot(this)}distanceTo(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z;return Math.sqrt((r-t)*(r-t)+(a-n)*(a-n)+(o-s)*(o-s))}distanceSquared(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z;return(r-t)*(r-t)+(a-n)*(a-n)+(o-s)*(o-s)}scale(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z;return t.x=e*n,t.y=e*s,t.z=e*r,t}vmul(e,t){return t===void 0&&(t=new i),t.x=e.x*this.x,t.y=e.y*this.y,t.z=e.z*this.z,t}addScaledVector(e,t,n){return n===void 0&&(n=new i),n.x=this.x+e*t.x,n.y=this.y+e*t.y,n.z=this.z+e*t.z,n}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}isZero(){return this.x===0&&this.y===0&&this.z===0}negate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e}tangents(e,t){let n=this.length();if(n>0){let s=b_,r=1/n;s.set(this.x*r,this.y*r,this.z*r);let a=w_;Math.abs(s.x)<.9?(a.set(1,0,0),s.cross(a,e)):(a.set(0,1,0),s.cross(a,e)),s.cross(e,t)}else e.set(1,0,0),t.set(0,1,0)}toString(){return`${this.x},${this.y},${this.z}`}toArray(){return[this.x,this.y,this.z]}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}lerp(e,t,n){let s=this.x,r=this.y,a=this.z;n.x=s+(e.x-s)*t,n.y=r+(e.y-r)*t,n.z=a+(e.z-a)*t}almostEquals(e,t){return t===void 0&&(t=1e-6),!(Math.abs(this.x-e.x)>t||Math.abs(this.y-e.y)>t||Math.abs(this.z-e.z)>t)}almostZero(e){return e===void 0&&(e=1e-6),!(Math.abs(this.x)>e||Math.abs(this.y)>e||Math.abs(this.z)>e)}isAntiparallelTo(e,t){return this.negate(Df),Df.almostEquals(e,t)}clone(){return new i(this.x,this.y,this.z)}};w.ZERO=new w(0,0,0);w.UNIT_X=new w(1,0,0);w.UNIT_Y=new w(0,1,0);w.UNIT_Z=new w(0,0,1);var b_=new w,w_=new w,Df=new w,nn=class i{constructor(e){e===void 0&&(e={}),this.lowerBound=new w,this.upperBound=new w,e.lowerBound&&this.lowerBound.copy(e.lowerBound),e.upperBound&&this.upperBound.copy(e.upperBound)}setFromPoints(e,t,n,s){let r=this.lowerBound,a=this.upperBound,o=n;r.copy(e[0]),o&&o.vmult(r,r),a.copy(r);for(let l=1;l<e.length;l++){let c=e[l];o&&(o.vmult(c,Ff),c=Ff),c.x>a.x&&(a.x=c.x),c.x<r.x&&(r.x=c.x),c.y>a.y&&(a.y=c.y),c.y<r.y&&(r.y=c.y),c.z>a.z&&(a.z=c.z),c.z<r.z&&(r.z=c.z)}return t&&(t.vadd(r,r),t.vadd(a,a)),s&&(r.x-=s,r.y-=s,r.z-=s,a.x+=s,a.y+=s,a.z+=s),this}copy(e){return this.lowerBound.copy(e.lowerBound),this.upperBound.copy(e.upperBound),this}clone(){return new i().copy(this)}extend(e){this.lowerBound.x=Math.min(this.lowerBound.x,e.lowerBound.x),this.upperBound.x=Math.max(this.upperBound.x,e.upperBound.x),this.lowerBound.y=Math.min(this.lowerBound.y,e.lowerBound.y),this.upperBound.y=Math.max(this.upperBound.y,e.upperBound.y),this.lowerBound.z=Math.min(this.lowerBound.z,e.lowerBound.z),this.upperBound.z=Math.max(this.upperBound.z,e.upperBound.z)}overlaps(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound,a=s.x<=n.x&&n.x<=r.x||t.x<=r.x&&r.x<=n.x,o=s.y<=n.y&&n.y<=r.y||t.y<=r.y&&r.y<=n.y,l=s.z<=n.z&&n.z<=r.z||t.z<=r.z&&r.z<=n.z;return a&&o&&l}volume(){let e=this.lowerBound,t=this.upperBound;return(t.x-e.x)*(t.y-e.y)*(t.z-e.z)}contains(e){let t=this.lowerBound,n=this.upperBound,s=e.lowerBound,r=e.upperBound;return t.x<=s.x&&n.x>=r.x&&t.y<=s.y&&n.y>=r.y&&t.z<=s.z&&n.z>=r.z}getCorners(e,t,n,s,r,a,o,l){let c=this.lowerBound,h=this.upperBound;e.copy(c),t.set(h.x,c.y,c.z),n.set(h.x,h.y,c.z),s.set(c.x,h.y,h.z),r.set(h.x,c.y,h.z),a.set(c.x,h.y,c.z),o.set(c.x,c.y,h.z),l.copy(h)}toLocalFrame(e,t){let n=Bf,s=n[0],r=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,a,o,l,c,h,u);for(let d=0;d!==8;d++){let f=n[d];e.pointToLocal(f,f)}return t.setFromPoints(n)}toWorldFrame(e,t){let n=Bf,s=n[0],r=n[1],a=n[2],o=n[3],l=n[4],c=n[5],h=n[6],u=n[7];this.getCorners(s,r,a,o,l,c,h,u);for(let d=0;d!==8;d++){let f=n[d];e.pointToWorld(f,f)}return t.setFromPoints(n)}overlapsRay(e){let{direction:t,from:n}=e,s=1/t.x,r=1/t.y,a=1/t.z,o=(this.lowerBound.x-n.x)*s,l=(this.upperBound.x-n.x)*s,c=(this.lowerBound.y-n.y)*r,h=(this.upperBound.y-n.y)*r,u=(this.lowerBound.z-n.z)*a,d=(this.upperBound.z-n.z)*a,f=Math.max(Math.max(Math.min(o,l),Math.min(c,h)),Math.min(u,d)),p=Math.min(Math.min(Math.max(o,l),Math.max(c,h)),Math.max(u,d));return!(p<0||f>p)}},Ff=new w,Bf=[new w,new w,new w,new w,new w,new w,new w,new w],Po=class{constructor(){this.matrix=[]}get(e,t){let{index:n}=e,{index:s}=t;if(s>n){let r=s;s=n,n=r}return this.matrix[(n*(n+1)>>1)+s-1]}set(e,t,n){let{index:s}=e,{index:r}=t;if(r>s){let a=r;r=s,s=a}this.matrix[(s*(s+1)>>1)+r-1]=n?1:0}reset(){for(let e=0,t=this.matrix.length;e!==t;e++)this.matrix[e]=0}setNumObjects(e){this.matrix.length=e*(e-1)>>1}},Io=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;return n[e]===void 0&&(n[e]=[]),n[e].includes(t)||n[e].push(t),this}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return!!(n[e]!==void 0&&n[e].includes(t))}hasAnyEventListener(e){return this._listeners===void 0?!1:this._listeners[e]!==void 0}removeEventListener(e,t){if(this._listeners===void 0)return this;let n=this._listeners;if(n[e]===void 0)return this;let s=n[e].indexOf(t);return s!==-1&&n[e].splice(s,1),this}dispatchEvent(e){if(this._listeners===void 0)return this;let n=this._listeners[e.type];if(n!==void 0){e.target=this;for(let s=0,r=n.length;s<r;s++)n[s].call(this,e)}return this}},tn=class i{constructor(e,t,n,s){e===void 0&&(e=0),t===void 0&&(t=0),n===void 0&&(n=0),s===void 0&&(s=1),this.x=e,this.y=t,this.z=n,this.w=s}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}toString(){return`${this.x},${this.y},${this.z},${this.w}`}toArray(){return[this.x,this.y,this.z,this.w]}setFromAxisAngle(e,t){let n=Math.sin(t*.5);return this.x=e.x*n,this.y=e.y*n,this.z=e.z*n,this.w=Math.cos(t*.5),this}toAxisAngle(e){e===void 0&&(e=new w),this.normalize();let t=2*Math.acos(this.w),n=Math.sqrt(1-this.w*this.w);return n<.001?(e.x=this.x,e.y=this.y,e.z=this.z):(e.x=this.x/n,e.y=this.y/n,e.z=this.z/n),[e,t]}setFromVectors(e,t){if(e.isAntiparallelTo(t)){let n=T_,s=E_;e.tangents(n,s),this.setFromAxisAngle(n,Math.PI)}else{let n=e.cross(t);this.x=n.x,this.y=n.y,this.z=n.z,this.w=Math.sqrt(e.length()**2*t.length()**2)+e.dot(t),this.normalize()}return this}mult(e,t){t===void 0&&(t=new i);let n=this.x,s=this.y,r=this.z,a=this.w,o=e.x,l=e.y,c=e.z,h=e.w;return t.x=n*h+a*o+s*c-r*l,t.y=s*h+a*l+r*o-n*c,t.z=r*h+a*c+n*l-s*o,t.w=a*h-n*o-s*l-r*c,t}inverse(e){e===void 0&&(e=new i);let t=this.x,n=this.y,s=this.z,r=this.w;this.conjugate(e);let a=1/(t*t+n*n+s*s+r*r);return e.x*=a,e.y*=a,e.z*=a,e.w*=a,e}conjugate(e){return e===void 0&&(e=new i),e.x=-this.x,e.y=-this.y,e.z=-this.z,e.w=this.w,e}normalize(){let e=Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w);return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(e=1/e,this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}normalizeFast(){let e=(3-(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w))/2;return e===0?(this.x=0,this.y=0,this.z=0,this.w=0):(this.x*=e,this.y*=e,this.z*=e,this.w*=e),this}vmult(e,t){t===void 0&&(t=new w);let n=e.x,s=e.y,r=e.z,a=this.x,o=this.y,l=this.z,c=this.w,h=c*n+o*r-l*s,u=c*s+l*n-a*r,d=c*r+a*s-o*n,f=-a*n-o*s-l*r;return t.x=h*c+f*-a+u*-l-d*-o,t.y=u*c+f*-o+d*-a-h*-l,t.z=d*c+f*-l+h*-o-u*-a,t}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w,this}toEuler(e,t){t===void 0&&(t="YZX");let n,s,r,a=this.x,o=this.y,l=this.z,c=this.w;switch(t){case"YZX":let h=a*o+l*c;if(h>.499&&(n=2*Math.atan2(a,c),s=Math.PI/2,r=0),h<-.499&&(n=-2*Math.atan2(a,c),s=-Math.PI/2,r=0),n===void 0){let u=a*a,d=o*o,f=l*l;n=Math.atan2(2*o*c-2*a*l,1-2*d-2*f),s=Math.asin(2*h),r=Math.atan2(2*a*c-2*o*l,1-2*u-2*f)}break;default:throw new Error(`Euler order ${t} not supported yet.`)}e.y=n,e.z=s,e.x=r}setFromEuler(e,t,n,s){s===void 0&&(s="XYZ");let r=Math.cos(e/2),a=Math.cos(t/2),o=Math.cos(n/2),l=Math.sin(e/2),c=Math.sin(t/2),h=Math.sin(n/2);return s==="XYZ"?(this.x=l*a*o+r*c*h,this.y=r*c*o-l*a*h,this.z=r*a*h+l*c*o,this.w=r*a*o-l*c*h):s==="YXZ"?(this.x=l*a*o+r*c*h,this.y=r*c*o-l*a*h,this.z=r*a*h-l*c*o,this.w=r*a*o+l*c*h):s==="ZXY"?(this.x=l*a*o-r*c*h,this.y=r*c*o+l*a*h,this.z=r*a*h+l*c*o,this.w=r*a*o-l*c*h):s==="ZYX"?(this.x=l*a*o-r*c*h,this.y=r*c*o+l*a*h,this.z=r*a*h-l*c*o,this.w=r*a*o+l*c*h):s==="YZX"?(this.x=l*a*o+r*c*h,this.y=r*c*o+l*a*h,this.z=r*a*h-l*c*o,this.w=r*a*o-l*c*h):s==="XZY"&&(this.x=l*a*o-r*c*h,this.y=r*c*o-l*a*h,this.z=r*a*h+l*c*o,this.w=r*a*o+l*c*h),this}clone(){return new i(this.x,this.y,this.z,this.w)}slerp(e,t,n){n===void 0&&(n=new i);let s=this.x,r=this.y,a=this.z,o=this.w,l=e.x,c=e.y,h=e.z,u=e.w,d,f,p,v,m;return f=s*l+r*c+a*h+o*u,f<0&&(f=-f,l=-l,c=-c,h=-h,u=-u),1-f>1e-6?(d=Math.acos(f),p=Math.sin(d),v=Math.sin((1-t)*d)/p,m=Math.sin(t*d)/p):(v=1-t,m=t),n.x=v*s+m*l,n.y=v*r+m*c,n.z=v*a+m*h,n.w=v*o+m*u,n}integrate(e,t,n,s){s===void 0&&(s=new i);let r=e.x*n.x,a=e.y*n.y,o=e.z*n.z,l=this.x,c=this.y,h=this.z,u=this.w,d=t*.5;return s.x+=d*(r*u+a*h-o*c),s.y+=d*(a*u+o*l-r*h),s.z+=d*(o*u+r*c-a*l),s.w+=d*(-r*l-a*c-o*h),s}},T_=new w,E_=new w,A_={SPHERE:1,PLANE:2,BOX:4,COMPOUND:8,CONVEXPOLYHEDRON:16,HEIGHTFIELD:32,PARTICLE:64,CYLINDER:128,TRIMESH:256},Te=class i{constructor(e){e===void 0&&(e={}),this.id=i.idCounter++,this.type=e.type||0,this.boundingSphereRadius=0,this.collisionResponse=e.collisionResponse?e.collisionResponse:!0,this.collisionFilterGroup=e.collisionFilterGroup!==void 0?e.collisionFilterGroup:1,this.collisionFilterMask=e.collisionFilterMask!==void 0?e.collisionFilterMask:-1,this.material=e.material?e.material:null,this.body=null}updateBoundingSphereRadius(){throw`computeBoundingSphereRadius() not implemented for shape type ${this.type}`}volume(){throw`volume() not implemented for shape type ${this.type}`}calculateLocalInertia(e,t){throw`calculateLocalInertia() not implemented for shape type ${this.type}`}calculateWorldAABB(e,t,n,s){throw`calculateWorldAABB() not implemented for shape type ${this.type}`}};Te.idCounter=0;Te.types=A_;var ot=class i{constructor(e){e===void 0&&(e={}),this.position=new w,this.quaternion=new tn,e.position&&this.position.copy(e.position),e.quaternion&&this.quaternion.copy(e.quaternion)}pointToLocal(e,t){return i.pointToLocalFrame(this.position,this.quaternion,e,t)}pointToWorld(e,t){return i.pointToWorldFrame(this.position,this.quaternion,e,t)}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}static pointToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),n.vsub(e,s),t.conjugate(Uf),Uf.vmult(s,s),s}static pointToWorldFrame(e,t,n,s){return s===void 0&&(s=new w),t.vmult(n,s),s.vadd(e,s),s}static vectorToWorldFrame(e,t,n){return n===void 0&&(n=new w),e.vmult(t,n),n}static vectorToLocalFrame(e,t,n,s){return s===void 0&&(s=new w),t.w*=-1,t.vmult(n,s),t.w*=-1,s}},Uf=new tn,Lo=class i extends Te{constructor(e){e===void 0&&(e={});let{vertices:t=[],faces:n=[],normals:s=[],axes:r,boundingSphereRadius:a}=e;super({type:Te.types.CONVEXPOLYHEDRON}),this.vertices=t,this.faces=n,this.faceNormals=s,this.faceNormals.length===0&&this.computeNormals(),a?this.boundingSphereRadius=a:this.updateBoundingSphereRadius(),this.worldVertices=[],this.worldVerticesNeedsUpdate=!0,this.worldFaceNormals=[],this.worldFaceNormalsNeedsUpdate=!0,this.uniqueAxes=r?r.slice():null,this.uniqueEdges=[],this.computeEdges()}computeEdges(){let e=this.faces,t=this.vertices,n=this.uniqueEdges;n.length=0;let s=new w;for(let r=0;r!==e.length;r++){let a=e[r],o=a.length;for(let l=0;l!==o;l++){let c=(l+1)%o;t[a[l]].vsub(t[a[c]],s),s.normalize();let h=!1;for(let u=0;u!==n.length;u++)if(n[u].almostEquals(s)||n[u].almostEquals(s)){h=!0;break}h||n.push(s.clone())}}}computeNormals(){this.faceNormals.length=this.faces.length;for(let e=0;e<this.faces.length;e++){for(let s=0;s<this.faces[e].length;s++)if(!this.vertices[this.faces[e][s]])throw new Error(`Vertex ${this.faces[e][s]} not found!`);let t=this.faceNormals[e]||new w;this.getFaceNormal(e,t),t.negate(t),this.faceNormals[e]=t;let n=this.vertices[this.faces[e][0]];if(t.dot(n)<0){console.error(`.faceNormals[${e}] = Vec3(${t.toString()}) looks like it points into the shape? The vertices follow. Make sure they are ordered CCW around the normal, using the right hand rule.`);for(let s=0;s<this.faces[e].length;s++)console.warn(`.vertices[${this.faces[e][s]}] = Vec3(${this.vertices[this.faces[e][s]].toString()})`)}}}getFaceNormal(e,t){let n=this.faces[e],s=this.vertices[n[0]],r=this.vertices[n[1]],a=this.vertices[n[2]];i.computeNormal(s,r,a,t)}static computeNormal(e,t,n,s){let r=new w,a=new w;t.vsub(e,a),n.vsub(t,r),r.cross(a,s),s.isZero()||s.normalize()}clipAgainstHull(e,t,n,s,r,a,o,l,c){let h=new w,u=-1,d=-Number.MAX_VALUE;for(let p=0;p<n.faces.length;p++){h.copy(n.faceNormals[p]),r.vmult(h,h);let v=h.dot(a);v>d&&(d=v,u=p)}let f=[];for(let p=0;p<n.faces[u].length;p++){let v=n.vertices[n.faces[u][p]],m=new w;m.copy(v),r.vmult(m,m),s.vadd(m,m),f.push(m)}u>=0&&this.clipFaceAgainstHull(a,e,t,f,o,l,c)}findSeparatingAxis(e,t,n,s,r,a,o,l){let c=new w,h=new w,u=new w,d=new w,f=new w,p=new w,v=Number.MAX_VALUE,m=this;if(m.uniqueAxes)for(let g=0;g!==m.uniqueAxes.length;g++){n.vmult(m.uniqueAxes[g],c);let _=m.testSepAxis(c,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,a.copy(c))}else{let g=o?o.length:m.faces.length;for(let _=0;_<g;_++){let y=o?o[_]:_;c.copy(m.faceNormals[y]),n.vmult(c,c);let M=m.testSepAxis(c,e,t,n,s,r);if(M===!1)return!1;M<v&&(v=M,a.copy(c))}}if(e.uniqueAxes)for(let g=0;g!==e.uniqueAxes.length;g++){r.vmult(e.uniqueAxes[g],h);let _=m.testSepAxis(h,e,t,n,s,r);if(_===!1)return!1;_<v&&(v=_,a.copy(h))}else{let g=l?l.length:e.faces.length;for(let _=0;_<g;_++){let y=l?l[_]:_;h.copy(e.faceNormals[y]),r.vmult(h,h);let M=m.testSepAxis(h,e,t,n,s,r);if(M===!1)return!1;M<v&&(v=M,a.copy(h))}}for(let g=0;g!==m.uniqueEdges.length;g++){n.vmult(m.uniqueEdges[g],d);for(let _=0;_!==e.uniqueEdges.length;_++)if(r.vmult(e.uniqueEdges[_],f),d.cross(f,p),!p.almostZero()){p.normalize();let y=m.testSepAxis(p,e,t,n,s,r);if(y===!1)return!1;y<v&&(v=y,a.copy(p))}}return s.vsub(t,u),u.dot(a)>0&&a.negate(a),!0}testSepAxis(e,t,n,s,r,a){let o=this;i.project(o,e,n,s,Ih),i.project(t,e,r,a,Lh);let l=Ih[0],c=Ih[1],h=Lh[0],u=Lh[1];if(l<u||h<c)return!1;let d=l-u,f=h-c;return d<f?d:f}calculateLocalInertia(e,t){let n=new w,s=new w;this.computeLocalAABB(s,n);let r=n.x-s.x,a=n.y-s.y,o=n.z-s.z;t.x=1/12*e*(2*a*2*a+2*o*2*o),t.y=1/12*e*(2*r*2*r+2*o*2*o),t.z=1/12*e*(2*a*2*a+2*r*2*r)}getPlaneConstantOfFace(e){let t=this.faces[e],n=this.faceNormals[e],s=this.vertices[t[0]];return-n.dot(s)}clipFaceAgainstHull(e,t,n,s,r,a,o){let l=new w,c=new w,h=new w,u=new w,d=new w,f=new w,p=new w,v=new w,m=this,g=[],_=s,y=g,M=-1,x=Number.MAX_VALUE;for(let C=0;C<m.faces.length;C++){l.copy(m.faceNormals[C]),n.vmult(l,l);let X=l.dot(e);X<x&&(x=X,M=C)}if(M<0)return;let S=m.faces[M];S.connectedFaces=[];for(let C=0;C<m.faces.length;C++)for(let X=0;X<m.faces[C].length;X++)S.indexOf(m.faces[C][X])!==-1&&C!==M&&S.connectedFaces.indexOf(C)===-1&&S.connectedFaces.push(C);let E=S.length;for(let C=0;C<E;C++){let X=m.vertices[S[C]],B=m.vertices[S[(C+1)%E]];X.vsub(B,c),h.copy(c),n.vmult(h,h),t.vadd(h,h),u.copy(this.faceNormals[M]),n.vmult(u,u),t.vadd(u,u),h.cross(u,d),d.negate(d),f.copy(X),n.vmult(f,f),t.vadd(f,f);let F=S.connectedFaces[C];p.copy(this.faceNormals[F]);let z=this.getPlaneConstantOfFace(F);v.copy(p),n.vmult(v,v);let k=z-v.dot(t);for(this.clipFaceAgainstPlane(_,y,v,k);_.length;)_.shift();for(;y.length;)_.push(y.shift())}p.copy(this.faceNormals[M]);let R=this.getPlaneConstantOfFace(M);v.copy(p),n.vmult(v,v);let N=R-v.dot(t);for(let C=0;C<_.length;C++){let X=v.dot(_[C])+N;if(X<=r&&(console.log(`clamped: depth=${X} to minDist=${r}`),X=r),X<=a){let B=_[C];if(X<=1e-6){let F={point:B,normal:v,depth:X};o.push(F)}}}}clipFaceAgainstPlane(e,t,n,s){let r,a,o=e.length;if(o<2)return t;let l=e[e.length-1],c=e[0];r=n.dot(l)+s;for(let h=0;h<o;h++){if(c=e[h],a=n.dot(c)+s,r<0)if(a<0){let u=new w;u.copy(c),t.push(u)}else{let u=new w;l.lerp(c,r/(r-a),u),t.push(u)}else if(a<0){let u=new w;l.lerp(c,r/(r-a),u),t.push(u),t.push(c)}l=c,r=a}return t}computeWorldVertices(e,t){for(;this.worldVertices.length<this.vertices.length;)this.worldVertices.push(new w);let n=this.vertices,s=this.worldVertices;for(let r=0;r!==this.vertices.length;r++)t.vmult(n[r],s[r]),e.vadd(s[r],s[r]);this.worldVerticesNeedsUpdate=!1}computeLocalAABB(e,t){let n=this.vertices;e.set(Number.MAX_VALUE,Number.MAX_VALUE,Number.MAX_VALUE),t.set(-Number.MAX_VALUE,-Number.MAX_VALUE,-Number.MAX_VALUE);for(let s=0;s<this.vertices.length;s++){let r=n[s];r.x<e.x?e.x=r.x:r.x>t.x&&(t.x=r.x),r.y<e.y?e.y=r.y:r.y>t.y&&(t.y=r.y),r.z<e.z?e.z=r.z:r.z>t.z&&(t.z=r.z)}}computeWorldFaceNormals(e){let t=this.faceNormals.length;for(;this.worldFaceNormals.length<t;)this.worldFaceNormals.push(new w);let n=this.faceNormals,s=this.worldFaceNormals;for(let r=0;r!==t;r++)e.vmult(n[r],s[r]);this.worldFaceNormalsNeedsUpdate=!1}updateBoundingSphereRadius(){let e=0,t=this.vertices;for(let n=0;n!==t.length;n++){let s=t[n].lengthSquared();s>e&&(e=s)}this.boundingSphereRadius=Math.sqrt(e)}calculateWorldAABB(e,t,n,s){let r=this.vertices,a,o,l,c,h,u,d=new w;for(let f=0;f<r.length;f++){d.copy(r[f]),t.vmult(d,d),e.vadd(d,d);let p=d;(a===void 0||p.x<a)&&(a=p.x),(c===void 0||p.x>c)&&(c=p.x),(o===void 0||p.y<o)&&(o=p.y),(h===void 0||p.y>h)&&(h=p.y),(l===void 0||p.z<l)&&(l=p.z),(u===void 0||p.z>u)&&(u=p.z)}n.set(a,o,l),s.set(c,h,u)}volume(){return 4*Math.PI*this.boundingSphereRadius/3}getAveragePointLocal(e){e===void 0&&(e=new w);let t=this.vertices;for(let n=0;n<t.length;n++)e.vadd(t[n],e);return e.scale(1/t.length,e),e}transformAllPoints(e,t){let n=this.vertices.length,s=this.vertices;if(t){for(let r=0;r<n;r++){let a=s[r];t.vmult(a,a)}for(let r=0;r<this.faceNormals.length;r++){let a=this.faceNormals[r];t.vmult(a,a)}}if(e)for(let r=0;r<n;r++){let a=s[r];a.vadd(e,a)}}pointIsInside(e){let t=this.vertices,n=this.faces,s=this.faceNormals,r=null,a=new w;this.getAveragePointLocal(a);for(let o=0;o<this.faces.length;o++){let l=s[o],c=t[n[o][0]],h=new w;e.vsub(c,h);let u=l.dot(h),d=new w;a.vsub(c,d);let f=l.dot(d);if(u<0&&f>0||u>0&&f<0)return!1}return r?1:-1}static project(e,t,n,s,r){let a=e.vertices.length,o=R_,l=0,c=0,h=P_,u=e.vertices;h.setZero(),ot.vectorToLocalFrame(n,s,t,o),ot.pointToLocalFrame(n,s,h,h);let d=h.dot(o);c=l=u[0].dot(o);for(let f=1;f<a;f++){let p=u[f].dot(o);p>l&&(l=p),p<c&&(c=p)}if(c-=d,l-=d,c>l){let f=c;c=l,l=f}r[0]=l,r[1]=c}},Ih=[],Lh=[],C_=new w,R_=new w,P_=new w,Hs=class i extends Te{constructor(e){super({type:Te.types.BOX}),this.halfExtents=e,this.convexPolyhedronRepresentation=null,this.updateConvexPolyhedronRepresentation(),this.updateBoundingSphereRadius()}updateConvexPolyhedronRepresentation(){let e=this.halfExtents.x,t=this.halfExtents.y,n=this.halfExtents.z,s=w,r=[new s(-e,-t,-n),new s(e,-t,-n),new s(e,t,-n),new s(-e,t,-n),new s(-e,-t,n),new s(e,-t,n),new s(e,t,n),new s(-e,t,n)],a=[[3,2,1,0],[4,5,6,7],[5,4,0,1],[2,3,7,6],[0,4,7,3],[1,2,6,5]],o=[new s(0,0,1),new s(0,1,0),new s(1,0,0)],l=new Lo({vertices:r,faces:a,axes:o});this.convexPolyhedronRepresentation=l,l.material=this.material}calculateLocalInertia(e,t){return t===void 0&&(t=new w),i.calculateInertia(this.halfExtents,e,t),t}static calculateInertia(e,t,n){let s=e;n.x=1/12*t*(2*s.y*2*s.y+2*s.z*2*s.z),n.y=1/12*t*(2*s.x*2*s.x+2*s.z*2*s.z),n.z=1/12*t*(2*s.y*2*s.y+2*s.x*2*s.x)}getSideNormals(e,t){let n=e,s=this.halfExtents;if(n[0].set(s.x,0,0),n[1].set(0,s.y,0),n[2].set(0,0,s.z),n[3].set(-s.x,0,0),n[4].set(0,-s.y,0),n[5].set(0,0,-s.z),t!==void 0)for(let r=0;r!==n.length;r++)t.vmult(n[r],n[r]);return n}volume(){return 8*this.halfExtents.x*this.halfExtents.y*this.halfExtents.z}updateBoundingSphereRadius(){this.boundingSphereRadius=this.halfExtents.length()}forEachWorldCorner(e,t,n){let s=this.halfExtents,r=[[s.x,s.y,s.z],[-s.x,s.y,s.z],[-s.x,-s.y,s.z],[-s.x,-s.y,-s.z],[s.x,-s.y,-s.z],[s.x,s.y,-s.z],[-s.x,s.y,-s.z],[s.x,-s.y,s.z]];for(let a=0;a<r.length;a++)qi.set(r[a][0],r[a][1],r[a][2]),t.vmult(qi,qi),e.vadd(qi,qi),n(qi.x,qi.y,qi.z)}calculateWorldAABB(e,t,n,s){let r=this.halfExtents;Zn[0].set(r.x,r.y,r.z),Zn[1].set(-r.x,r.y,r.z),Zn[2].set(-r.x,-r.y,r.z),Zn[3].set(-r.x,-r.y,-r.z),Zn[4].set(r.x,-r.y,-r.z),Zn[5].set(r.x,r.y,-r.z),Zn[6].set(-r.x,r.y,-r.z),Zn[7].set(r.x,-r.y,r.z);let a=Zn[0];t.vmult(a,a),e.vadd(a,a),s.copy(a),n.copy(a);for(let o=1;o<8;o++){let l=Zn[o];t.vmult(l,l),e.vadd(l,l);let c=l.x,h=l.y,u=l.z;c>s.x&&(s.x=c),h>s.y&&(s.y=h),u>s.z&&(s.z=u),c<n.x&&(n.x=c),h<n.y&&(n.y=h),u<n.z&&(n.z=u)}}},qi=new w,Zn=[new w,new w,new w,new w,new w,new w,new w,new w],Wh={DYNAMIC:1,STATIC:2,KINEMATIC:4},qh={AWAKE:0,SLEEPY:1,SLEEPING:2},He=class i extends Io{constructor(e){e===void 0&&(e={}),super(),this.id=i.idCounter++,this.index=-1,this.world=null,this.vlambda=new w,this.collisionFilterGroup=typeof e.collisionFilterGroup=="number"?e.collisionFilterGroup:1,this.collisionFilterMask=typeof e.collisionFilterMask=="number"?e.collisionFilterMask:-1,this.collisionResponse=typeof e.collisionResponse=="boolean"?e.collisionResponse:!0,this.position=new w,this.previousPosition=new w,this.interpolatedPosition=new w,this.initPosition=new w,e.position&&(this.position.copy(e.position),this.previousPosition.copy(e.position),this.interpolatedPosition.copy(e.position),this.initPosition.copy(e.position)),this.velocity=new w,e.velocity&&this.velocity.copy(e.velocity),this.initVelocity=new w,this.force=new w;let t=typeof e.mass=="number"?e.mass:0;this.mass=t,this.invMass=t>0?1/t:0,this.material=e.material||null,this.linearDamping=typeof e.linearDamping=="number"?e.linearDamping:.01,this.type=t<=0?i.STATIC:i.DYNAMIC,typeof e.type==typeof i.STATIC&&(this.type=e.type),this.allowSleep=typeof e.allowSleep<"u"?e.allowSleep:!0,this.sleepState=i.AWAKE,this.sleepSpeedLimit=typeof e.sleepSpeedLimit<"u"?e.sleepSpeedLimit:.1,this.sleepTimeLimit=typeof e.sleepTimeLimit<"u"?e.sleepTimeLimit:1,this.timeLastSleepy=0,this.wakeUpAfterNarrowphase=!1,this.torque=new w,this.quaternion=new tn,this.initQuaternion=new tn,this.previousQuaternion=new tn,this.interpolatedQuaternion=new tn,e.quaternion&&(this.quaternion.copy(e.quaternion),this.initQuaternion.copy(e.quaternion),this.previousQuaternion.copy(e.quaternion),this.interpolatedQuaternion.copy(e.quaternion)),this.angularVelocity=new w,e.angularVelocity&&this.angularVelocity.copy(e.angularVelocity),this.initAngularVelocity=new w,this.shapes=[],this.shapeOffsets=[],this.shapeOrientations=[],this.inertia=new w,this.invInertia=new w,this.invInertiaWorld=new Xi,this.invMassSolve=0,this.invInertiaSolve=new w,this.invInertiaWorldSolve=new Xi,this.fixedRotation=typeof e.fixedRotation<"u"?e.fixedRotation:!1,this.angularDamping=typeof e.angularDamping<"u"?e.angularDamping:.01,this.linearFactor=new w(1,1,1),e.linearFactor&&this.linearFactor.copy(e.linearFactor),this.angularFactor=new w(1,1,1),e.angularFactor&&this.angularFactor.copy(e.angularFactor),this.aabb=new nn,this.aabbNeedsUpdate=!0,this.boundingRadius=0,this.wlambda=new w,this.isTrigger=!!e.isTrigger,e.shape&&this.addShape(e.shape),this.updateMassProperties()}wakeUp(){let e=this.sleepState;this.sleepState=i.AWAKE,this.wakeUpAfterNarrowphase=!1,e===i.SLEEPING&&this.dispatchEvent(i.wakeupEvent)}sleep(){this.sleepState=i.SLEEPING,this.velocity.set(0,0,0),this.angularVelocity.set(0,0,0),this.wakeUpAfterNarrowphase=!1}sleepTick(e){if(this.allowSleep){let t=this.sleepState,n=this.velocity.lengthSquared()+this.angularVelocity.lengthSquared(),s=this.sleepSpeedLimit**2;t===i.AWAKE&&n<s?(this.sleepState=i.SLEEPY,this.timeLastSleepy=e,this.dispatchEvent(i.sleepyEvent)):t===i.SLEEPY&&n>s?this.wakeUp():t===i.SLEEPY&&e-this.timeLastSleepy>this.sleepTimeLimit&&(this.sleep(),this.dispatchEvent(i.sleepEvent))}}updateSolveMassProperties(){this.sleepState===i.SLEEPING||this.type===i.KINEMATIC?(this.invMassSolve=0,this.invInertiaSolve.setZero(),this.invInertiaWorldSolve.setZero()):(this.invMassSolve=this.invMass,this.invInertiaSolve.copy(this.invInertia),this.invInertiaWorldSolve.copy(this.invInertiaWorld))}pointToLocalFrame(e,t){return t===void 0&&(t=new w),e.vsub(this.position,t),this.quaternion.conjugate().vmult(t,t),t}vectorToLocalFrame(e,t){return t===void 0&&(t=new w),this.quaternion.conjugate().vmult(e,t),t}pointToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t.vadd(this.position,t),t}vectorToWorldFrame(e,t){return t===void 0&&(t=new w),this.quaternion.vmult(e,t),t}addShape(e,t,n){let s=new w,r=new tn;return t&&s.copy(t),n&&r.copy(n),this.shapes.push(e),this.shapeOffsets.push(s),this.shapeOrientations.push(r),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=this,this}removeShape(e){let t=this.shapes.indexOf(e);return t===-1?(console.warn("Shape does not belong to the body"),this):(this.shapes.splice(t,1),this.shapeOffsets.splice(t,1),this.shapeOrientations.splice(t,1),this.updateMassProperties(),this.updateBoundingRadius(),this.aabbNeedsUpdate=!0,e.body=null,this)}updateBoundingRadius(){let e=this.shapes,t=this.shapeOffsets,n=e.length,s=0;for(let r=0;r!==n;r++){let a=e[r];a.updateBoundingSphereRadius();let o=t[r].length(),l=a.boundingSphereRadius;o+l>s&&(s=o+l)}this.boundingRadius=s}updateAABB(){let e=this.shapes,t=this.shapeOffsets,n=this.shapeOrientations,s=e.length,r=I_,a=L_,o=this.quaternion,l=this.aabb,c=N_;for(let h=0;h!==s;h++){let u=e[h];o.vmult(t[h],r),r.vadd(this.position,r),o.mult(n[h],a),u.calculateWorldAABB(r,a,c.lowerBound,c.upperBound),h===0?l.copy(c):l.extend(c)}this.aabbNeedsUpdate=!1}updateInertiaWorld(e){let t=this.invInertia;if(!(t.x===t.y&&t.y===t.z&&!e)){let n=D_,s=F_;n.setRotationFromQuaternion(this.quaternion),n.transpose(s),n.scale(t,n),n.mmult(s,this.invInertiaWorld)}}applyForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=U_;t.cross(e,n),this.force.vadd(e,this.force),this.torque.vadd(n,this.torque)}applyLocalForce(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=O_,s=z_;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyForce(n,s)}applyTorque(e){this.type===i.DYNAMIC&&(this.sleepState===i.SLEEPING&&this.wakeUp(),this.torque.vadd(e,this.torque))}applyImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;this.sleepState===i.SLEEPING&&this.wakeUp();let n=t,s=k_;s.copy(e),s.scale(this.invMass,s),this.velocity.vadd(s,this.velocity);let r=V_;n.cross(e,r),this.invInertiaWorld.vmult(r,r),this.angularVelocity.vadd(r,this.angularVelocity)}applyLocalImpulse(e,t){if(t===void 0&&(t=new w),this.type!==i.DYNAMIC)return;let n=G_,s=H_;this.vectorToWorldFrame(e,n),this.vectorToWorldFrame(t,s),this.applyImpulse(n,s)}updateMassProperties(){let e=W_;this.invMass=this.mass>0?1/this.mass:0;let t=this.inertia,n=this.fixedRotation;this.updateAABB(),e.set((this.aabb.upperBound.x-this.aabb.lowerBound.x)/2,(this.aabb.upperBound.y-this.aabb.lowerBound.y)/2,(this.aabb.upperBound.z-this.aabb.lowerBound.z)/2),Hs.calculateInertia(e,this.mass,t),this.invInertia.set(t.x>0&&!n?1/t.x:0,t.y>0&&!n?1/t.y:0,t.z>0&&!n?1/t.z:0),this.updateInertiaWorld(!0)}getVelocityAtWorldPoint(e,t){let n=new w;return e.vsub(this.position,n),this.angularVelocity.cross(n,t),this.velocity.vadd(t,t),t}integrate(e,t,n){if(this.previousPosition.copy(this.position),this.previousQuaternion.copy(this.quaternion),!(this.type===i.DYNAMIC||this.type===i.KINEMATIC)||this.sleepState===i.SLEEPING)return;let s=this.velocity,r=this.angularVelocity,a=this.position,o=this.force,l=this.torque,c=this.quaternion,h=this.invMass,u=this.invInertiaWorld,d=this.linearFactor,f=h*e;s.x+=o.x*f*d.x,s.y+=o.y*f*d.y,s.z+=o.z*f*d.z;let p=u.elements,v=this.angularFactor,m=l.x*v.x,g=l.y*v.y,_=l.z*v.z;r.x+=e*(p[0]*m+p[1]*g+p[2]*_),r.y+=e*(p[3]*m+p[4]*g+p[5]*_),r.z+=e*(p[6]*m+p[7]*g+p[8]*_),a.x+=s.x*e,a.y+=s.y*e,a.z+=s.z*e,c.integrate(this.angularVelocity,e,this.angularFactor,c),t&&(n?c.normalizeFast():c.normalize()),this.aabbNeedsUpdate=!0,this.updateInertiaWorld()}};He.idCounter=0;He.COLLIDE_EVENT_NAME="collide";He.DYNAMIC=Wh.DYNAMIC;He.STATIC=Wh.STATIC;He.KINEMATIC=Wh.KINEMATIC;He.AWAKE=qh.AWAKE;He.SLEEPY=qh.SLEEPY;He.SLEEPING=qh.SLEEPING;He.wakeupEvent={type:"wakeup"};He.sleepyEvent={type:"sleepy"};He.sleepEvent={type:"sleep"};var I_=new w,L_=new tn,N_=new nn,D_=new Xi,F_=new Xi,B_=new Xi,U_=new w,O_=new w,z_=new w,k_=new w,V_=new w,G_=new w,H_=new w,W_=new w,No=class{constructor(){this.world=null,this.useBoundingBoxes=!1,this.dirty=!0}collisionPairs(e,t,n){throw new Error("collisionPairs not implemented for this BroadPhase class!")}needBroadphaseCollision(e,t){return!((e.collisionFilterGroup&t.collisionFilterMask)===0||(t.collisionFilterGroup&e.collisionFilterMask)===0||((e.type&He.STATIC)!==0||e.sleepState===He.SLEEPING)&&((t.type&He.STATIC)!==0||t.sleepState===He.SLEEPING))}intersectionTest(e,t,n,s){this.useBoundingBoxes?this.doBoundingBoxBroadphase(e,t,n,s):this.doBoundingSphereBroadphase(e,t,n,s)}doBoundingSphereBroadphase(e,t,n,s){let r=q_;t.position.vsub(e.position,r);let a=(e.boundingRadius+t.boundingRadius)**2;r.lengthSquared()<a&&(n.push(e),s.push(t))}doBoundingBoxBroadphase(e,t,n,s){e.aabbNeedsUpdate&&e.updateAABB(),t.aabbNeedsUpdate&&t.updateAABB(),e.aabb.overlaps(t.aabb)&&(n.push(e),s.push(t))}makePairsUnique(e,t){let n=X_,s=j_,r=Y_,a=e.length;for(let o=0;o!==a;o++)s[o]=e[o],r[o]=t[o];e.length=0,t.length=0;for(let o=0;o!==a;o++){let l=s[o].id,c=r[o].id,h=l<c?`${l},${c}`:`${c},${l}`;n[h]=o,n.keys.push(h)}for(let o=0;o!==n.keys.length;o++){let l=n.keys.pop(),c=n[l];e.push(s[c]),t.push(r[c]),delete n[l]}}setWorld(e){}static boundingSphereCheck(e,t){let n=new w;e.position.vsub(t.position,n);let s=e.shapes[0],r=t.shapes[0];return Math.pow(s.boundingSphereRadius+r.boundingSphereRadius,2)>n.lengthSquared()}aabbQuery(e,t,n){return console.warn(".aabbQuery is not implemented in this Broadphase subclass."),[]}},q_=new w;new w;new tn;new w;var X_={keys:[]},j_=[],Y_=[];new w;var SA=new w;new w;var Uh=class extends No{constructor(){super()}collisionPairs(e,t,n){let s=e.bodies,r=s.length,a,o;for(let l=0;l!==r;l++)for(let c=0;c!==l;c++)a=s[l],o=s[c],this.needBroadphaseCollision(a,o)&&this.intersectionTest(a,o,t,n)}aabbQuery(e,t,n){n===void 0&&(n=[]);for(let s=0;s<e.bodies.length;s++){let r=e.bodies[s];r.aabbNeedsUpdate&&r.updateAABB(),r.aabb.overlaps(t)&&n.push(r)}return n}},Mi=class{constructor(){this.rayFromWorld=new w,this.rayToWorld=new w,this.hitNormalWorld=new w,this.hitPointWorld=new w,this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}reset(){this.rayFromWorld.setZero(),this.rayToWorld.setZero(),this.hitNormalWorld.setZero(),this.hitPointWorld.setZero(),this.hasHit=!1,this.shape=null,this.body=null,this.hitFaceIndex=-1,this.distance=-1,this.shouldStop=!1}abort(){this.shouldStop=!0}set(e,t,n,s,r,a,o){this.rayFromWorld.copy(e),this.rayToWorld.copy(t),this.hitNormalWorld.copy(n),this.hitPointWorld.copy(s),this.shape=r,this.body=a,this.distance=o}},$f,Zf,Jf,Kf,Qf,em,tm,Xh={CLOSEST:1,ANY:2,ALL:4};$f=Te.types.SPHERE;Zf=Te.types.PLANE;Jf=Te.types.BOX;Kf=Te.types.CYLINDER;Qf=Te.types.CONVEXPOLYHEDRON;em=Te.types.HEIGHTFIELD;tm=Te.types.TRIMESH;var Yt=class i{get[$f](){return this._intersectSphere}get[Zf](){return this._intersectPlane}get[Jf](){return this._intersectBox}get[Kf](){return this._intersectConvex}get[Qf](){return this._intersectConvex}get[em](){return this._intersectHeightfield}get[tm](){return this._intersectTrimesh}constructor(e,t){e===void 0&&(e=new w),t===void 0&&(t=new w),this.from=e.clone(),this.to=t.clone(),this.direction=new w,this.precision=1e-4,this.checkCollisionResponse=!0,this.skipBackfaces=!1,this.collisionFilterMask=-1,this.collisionFilterGroup=-1,this.mode=i.ANY,this.result=new Mi,this.hasHit=!1,this.callback=n=>{}}intersectWorld(e,t){return this.mode=t.mode||i.ANY,this.result=t.result||new Mi,this.skipBackfaces=!!t.skipBackfaces,this.collisionFilterMask=typeof t.collisionFilterMask<"u"?t.collisionFilterMask:-1,this.collisionFilterGroup=typeof t.collisionFilterGroup<"u"?t.collisionFilterGroup:-1,this.checkCollisionResponse=typeof t.checkCollisionResponse<"u"?t.checkCollisionResponse:!0,t.from&&this.from.copy(t.from),t.to&&this.to.copy(t.to),this.callback=t.callback||(()=>{}),this.hasHit=!1,this.result.reset(),this.updateDirection(),this.getAABB(Of),Nh.length=0,e.broadphase.aabbQuery(e,Of,Nh),this.intersectBodies(Nh),this.hasHit}intersectBody(e,t){t&&(this.result=t,this.updateDirection());let n=this.checkCollisionResponse;if(n&&!e.collisionResponse||(this.collisionFilterGroup&e.collisionFilterMask)===0||(e.collisionFilterGroup&this.collisionFilterMask)===0)return;let s=$_,r=Z_;for(let a=0,o=e.shapes.length;a<o;a++){let l=e.shapes[a];if(!(n&&!l.collisionResponse)&&(e.quaternion.mult(e.shapeOrientations[a],r),e.quaternion.vmult(e.shapeOffsets[a],s),s.vadd(e.position,s),this.intersectShape(l,r,s,e),this.result.shouldStop))break}}intersectBodies(e,t){t&&(this.result=t,this.updateDirection());for(let n=0,s=e.length;!this.result.shouldStop&&n<s;n++)this.intersectBody(e[n])}updateDirection(){this.to.vsub(this.from,this.direction),this.direction.normalize()}intersectShape(e,t,n,s){let r=this.from;if(dy(r,this.direction,n)>e.boundingSphereRadius)return;let o=this[e.type];o&&o.call(this,e,t,n,s,e)}_intersectBox(e,t,n,s,r){return this._intersectConvex(e.convexPolyhedronRepresentation,t,n,s,r)}_intersectPlane(e,t,n,s,r){let a=this.from,o=this.to,l=this.direction,c=new w(0,0,1);t.vmult(c,c);let h=new w;a.vsub(n,h);let u=h.dot(c);o.vsub(n,h);let d=h.dot(c);if(u*d>0||a.distanceTo(o)<u)return;let f=c.dot(l);if(Math.abs(f)<this.precision)return;let p=new w,v=new w,m=new w;a.vsub(n,p);let g=-c.dot(p)/f;l.scale(g,v),a.vadd(v,m),this.reportIntersection(c,m,r,s,-1)}getAABB(e){let{lowerBound:t,upperBound:n}=e,s=this.to,r=this.from;t.x=Math.min(s.x,r.x),t.y=Math.min(s.y,r.y),t.z=Math.min(s.z,r.z),n.x=Math.max(s.x,r.x),n.y=Math.max(s.y,r.y),n.z=Math.max(s.z,r.z)}_intersectHeightfield(e,t,n,s,r){e.data,e.elementSize;let a=J_;a.from.copy(this.from),a.to.copy(this.to),ot.pointToLocalFrame(n,t,a.from,a.from),ot.pointToLocalFrame(n,t,a.to,a.to),a.updateDirection();let o=K_,l,c,h,u;l=c=0,h=u=e.data.length-1;let d=new nn;a.getAABB(d),e.getIndexOfPosition(d.lowerBound.x,d.lowerBound.y,o,!0),l=Math.max(l,o[0]),c=Math.max(c,o[1]),e.getIndexOfPosition(d.upperBound.x,d.upperBound.y,o,!0),h=Math.min(h,o[0]+1),u=Math.min(u,o[1]+1);for(let f=l;f<h;f++)for(let p=c;p<u;p++){if(this.result.shouldStop)return;if(e.getAabbAtIndex(f,p,d),!!d.overlapsRay(a)){if(e.getConvexTrianglePillar(f,p,!1),ot.pointToWorldFrame(n,t,e.pillarOffset,To),this._intersectConvex(e.pillarConvex,t,To,s,r,zf),this.result.shouldStop)return;e.getConvexTrianglePillar(f,p,!0),ot.pointToWorldFrame(n,t,e.pillarOffset,To),this._intersectConvex(e.pillarConvex,t,To,s,r,zf)}}}_intersectSphere(e,t,n,s,r){let a=this.from,o=this.to,l=e.radius,c=(o.x-a.x)**2+(o.y-a.y)**2+(o.z-a.z)**2,h=2*((o.x-a.x)*(a.x-n.x)+(o.y-a.y)*(a.y-n.y)+(o.z-a.z)*(a.z-n.z)),u=(a.x-n.x)**2+(a.y-n.y)**2+(a.z-n.z)**2-l**2,d=h**2-4*c*u,f=Q_,p=ey;if(!(d<0))if(d===0)a.lerp(o,d,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,s,-1);else{let v=(-h-Math.sqrt(d))/(2*c),m=(-h+Math.sqrt(d))/(2*c);if(v>=0&&v<=1&&(a.lerp(o,v,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,s,-1)),this.result.shouldStop)return;m>=0&&m<=1&&(a.lerp(o,m,f),f.vsub(n,p),p.normalize(),this.reportIntersection(p,f,r,s,-1))}}_intersectConvex(e,t,n,s,r,a){let o=ty,l=kf,c=a&&a.faceList||null,h=e.faces,u=e.vertices,d=e.faceNormals,f=this.direction,p=this.from,v=this.to,m=p.distanceTo(v),g=c?c.length:h.length,_=this.result;for(let y=0;!_.shouldStop&&y<g;y++){let M=c?c[y]:y,x=h[M],S=d[M],E=t,R=n;l.copy(u[x[0]]),E.vmult(l,l),l.vadd(R,l),l.vsub(p,l),E.vmult(S,o);let N=f.dot(o);if(Math.abs(N)<this.precision)continue;let C=o.dot(l)/N;if(!(C<0)){f.scale(C,ln),ln.vadd(p,ln),zn.copy(u[x[0]]),E.vmult(zn,zn),R.vadd(zn,zn);for(let X=1;!_.shouldStop&&X<x.length-1;X++){Jn.copy(u[x[X]]),Kn.copy(u[x[X+1]]),E.vmult(Jn,Jn),E.vmult(Kn,Kn),R.vadd(Jn,Jn),R.vadd(Kn,Kn);let B=ln.distanceTo(p);!(i.pointInTriangle(ln,zn,Jn,Kn)||i.pointInTriangle(ln,Jn,zn,Kn))||B>m||this.reportIntersection(o,ln,r,s,M)}}}}_intersectTrimesh(e,t,n,s,r,a){let o=sy,l=hy,c=uy,h=kf,u=ry,d=ay,f=oy,p=cy,v=ly,m=e.indices;e.vertices;let g=this.from,_=this.to,y=this.direction;c.position.copy(n),c.quaternion.copy(t),ot.vectorToLocalFrame(n,t,y,u),ot.pointToLocalFrame(n,t,g,d),ot.pointToLocalFrame(n,t,_,f),f.x*=e.scale.x,f.y*=e.scale.y,f.z*=e.scale.z,d.x*=e.scale.x,d.y*=e.scale.y,d.z*=e.scale.z,f.vsub(d,u),u.normalize();let M=d.distanceSquared(f);e.tree.rayQuery(this,c,l);for(let x=0,S=l.length;!this.result.shouldStop&&x!==S;x++){let E=l[x];e.getNormal(E,o),e.getVertex(m[E*3],zn),zn.vsub(d,h);let R=u.dot(o),N=o.dot(h)/R;if(N<0)continue;u.scale(N,ln),ln.vadd(d,ln),e.getVertex(m[E*3+1],Jn),e.getVertex(m[E*3+2],Kn);let C=ln.distanceSquared(d);!(i.pointInTriangle(ln,Jn,zn,Kn)||i.pointInTriangle(ln,zn,Jn,Kn))||C>M||(ot.vectorToWorldFrame(t,o,v),ot.pointToWorldFrame(n,t,ln,p),this.reportIntersection(v,p,r,s,E))}l.length=0}reportIntersection(e,t,n,s,r){let a=this.from,o=this.to,l=a.distanceTo(t),c=this.result;if(!(this.skipBackfaces&&e.dot(this.direction)>0))switch(c.hitFaceIndex=typeof r<"u"?r:-1,this.mode){case i.ALL:this.hasHit=!0,c.set(a,o,e,t,n,s,l),c.hasHit=!0,this.callback(c);break;case i.CLOSEST:(l<c.distance||!c.hasHit)&&(this.hasHit=!0,c.hasHit=!0,c.set(a,o,e,t,n,s,l));break;case i.ANY:this.hasHit=!0,c.hasHit=!0,c.set(a,o,e,t,n,s,l),c.shouldStop=!0;break}}static pointInTriangle(e,t,n,s){s.vsub(t,_s),n.vsub(t,Zr),e.vsub(t,Dh);let r=_s.dot(_s),a=_s.dot(Zr),o=_s.dot(Dh),l=Zr.dot(Zr),c=Zr.dot(Dh),h,u;return(h=l*o-a*c)>=0&&(u=r*c-a*o)>=0&&h+u<r*l-a*a}};Yt.CLOSEST=Xh.CLOSEST;Yt.ANY=Xh.ANY;Yt.ALL=Xh.ALL;var Of=new nn,Nh=[],Zr=new w,Dh=new w,$_=new w,Z_=new tn,ln=new w,zn=new w,Jn=new w,Kn=new w;new w;new Mi;var zf={faceList:[0]},To=new w,J_=new Yt,K_=[],Q_=new w,ey=new w,ty=new w,ny=new w,iy=new w,kf=new w,sy=new w,ry=new w,ay=new w,oy=new w,ly=new w,cy=new w;new nn;var hy=[],uy=new ot,_s=new w,Eo=new w;function dy(i,e,t){t.vsub(i,_s);let n=_s.dot(e);return e.scale(n,Eo),Eo.vadd(i,Eo),t.distanceTo(Eo)}var Do=class i extends No{static checkBounds(e,t,n){let s,r;n===0?(s=e.position.x,r=t.position.x):n===1?(s=e.position.y,r=t.position.y):n===2&&(s=e.position.z,r=t.position.z);let a=e.boundingRadius,o=t.boundingRadius,l=s+a;return r-o<l}static insertionSortX(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.x<=s.aabb.lowerBound.x);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortY(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.y<=s.aabb.lowerBound.y);r--)e[r+1]=e[r];e[r+1]=s}return e}static insertionSortZ(e){for(let t=1,n=e.length;t<n;t++){let s=e[t],r;for(r=t-1;r>=0&&!(e[r].aabb.lowerBound.z<=s.aabb.lowerBound.z);r--)e[r+1]=e[r];e[r+1]=s}return e}constructor(e){super(),this.axisList=[],this.world=null,this.axisIndex=0;let t=this.axisList;this._addBodyHandler=n=>{t.push(n.body)},this._removeBodyHandler=n=>{let s=t.indexOf(n.body);s!==-1&&t.splice(s,1)},e&&this.setWorld(e)}setWorld(e){this.axisList.length=0;for(let t=0;t<e.bodies.length;t++)this.axisList.push(e.bodies[t]);e.removeEventListener("addBody",this._addBodyHandler),e.removeEventListener("removeBody",this._removeBodyHandler),e.addEventListener("addBody",this._addBodyHandler),e.addEventListener("removeBody",this._removeBodyHandler),this.world=e,this.dirty=!0}collisionPairs(e,t,n){let s=this.axisList,r=s.length,a=this.axisIndex,o,l;for(this.dirty&&(this.sortList(),this.dirty=!1),o=0;o!==r;o++){let c=s[o];for(l=o+1;l<r;l++){let h=s[l];if(this.needBroadphaseCollision(c,h)){if(!i.checkBounds(c,h,a))break;this.intersectionTest(c,h,t,n)}}}}sortList(){let e=this.axisList,t=this.axisIndex,n=e.length;for(let s=0;s!==n;s++){let r=e[s];r.aabbNeedsUpdate&&r.updateAABB()}t===0?i.insertionSortX(e):t===1?i.insertionSortY(e):t===2&&i.insertionSortZ(e)}autoDetectAxis(){let e=0,t=0,n=0,s=0,r=0,a=0,o=this.axisList,l=o.length,c=1/l;for(let f=0;f!==l;f++){let p=o[f],v=p.position.x;e+=v,t+=v*v;let m=p.position.y;n+=m,s+=m*m;let g=p.position.z;r+=g,a+=g*g}let h=t-e*e*c,u=s-n*n*c,d=a-r*r*c;h>u?h>d?this.axisIndex=0:this.axisIndex=2:u>d?this.axisIndex=1:this.axisIndex=2}aabbQuery(e,t,n){n===void 0&&(n=[]),this.dirty&&(this.sortList(),this.dirty=!1);let s=this.axisIndex,r="x";s===1&&(r="y"),s===2&&(r="z");let a=this.axisList;t.lowerBound[r],t.upperBound[r];for(let o=0;o<a.length;o++){let l=a[o];l.aabbNeedsUpdate&&l.updateAABB(),l.aabb.overlaps(t)&&n.push(l)}return n}},Fo=class{static defaults(e,t){e===void 0&&(e={});for(let n in t)n in e||(e[n]=t[n]);return e}},Bo=class i{constructor(e,t,n){n===void 0&&(n={}),n=Fo.defaults(n,{collideConnected:!0,wakeUpBodies:!0}),this.equations=[],this.bodyA=e,this.bodyB=t,this.id=i.idCounter++,this.collideConnected=n.collideConnected,n.wakeUpBodies&&(e&&e.wakeUp(),t&&t.wakeUp())}update(){throw new Error("method update() not implmemented in this Constraint subclass!")}enable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!0}disable(){let e=this.equations;for(let t=0;t<e.length;t++)e[t].enabled=!1}};Bo.idCounter=0;var Uo=class{constructor(){this.spatial=new w,this.rotational=new w}multiplyElement(e){return e.spatial.dot(this.spatial)+e.rotational.dot(this.rotational)}multiplyVectors(e,t){return e.dot(this.spatial)+t.dot(this.rotational)}},ea=class i{constructor(e,t,n,s){n===void 0&&(n=-1e6),s===void 0&&(s=1e6),this.id=i.idCounter++,this.minForce=n,this.maxForce=s,this.bi=e,this.bj=t,this.a=0,this.b=0,this.eps=0,this.jacobianElementA=new Uo,this.jacobianElementB=new Uo,this.enabled=!0,this.multiplier=0,this.setSpookParams(1e7,4,1/60)}setSpookParams(e,t,n){let s=t,r=e,a=n;this.a=4/(a*(1+4*s)),this.b=4*s/(1+4*s),this.eps=4/(a*a*r*(1+4*s))}computeB(e,t,n){let s=this.computeGW(),r=this.computeGq(),a=this.computeGiMf();return-r*e-s*t-a*n}computeGq(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.position,a=s.position;return e.spatial.dot(r)+t.spatial.dot(a)}computeGW(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.velocity,a=s.velocity,o=n.angularVelocity,l=s.angularVelocity;return e.multiplyVectors(r,o)+t.multiplyVectors(a,l)}computeGWlambda(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.vlambda,a=s.vlambda,o=n.wlambda,l=s.wlambda;return e.multiplyVectors(r,o)+t.multiplyVectors(a,l)}computeGiMf(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.force,a=n.torque,o=s.force,l=s.torque,c=n.invMassSolve,h=s.invMassSolve;return r.scale(c,Vf),o.scale(h,Gf),n.invInertiaWorldSolve.vmult(a,Hf),s.invInertiaWorldSolve.vmult(l,Wf),e.multiplyVectors(Vf,Hf)+t.multiplyVectors(Gf,Wf)}computeGiMGt(){let e=this.jacobianElementA,t=this.jacobianElementB,n=this.bi,s=this.bj,r=n.invMassSolve,a=s.invMassSolve,o=n.invInertiaWorldSolve,l=s.invInertiaWorldSolve,c=r+a;return o.vmult(e.rotational,Ao),c+=Ao.dot(e.rotational),l.vmult(t.rotational,Ao),c+=Ao.dot(t.rotational),c}addToWlambda(e){let t=this.jacobianElementA,n=this.jacobianElementB,s=this.bi,r=this.bj,a=py;s.vlambda.addScaledVector(s.invMassSolve*e,t.spatial,s.vlambda),r.vlambda.addScaledVector(r.invMassSolve*e,n.spatial,r.vlambda),s.invInertiaWorldSolve.vmult(t.rotational,a),s.wlambda.addScaledVector(e,a,s.wlambda),r.invInertiaWorldSolve.vmult(n.rotational,a),r.wlambda.addScaledVector(e,a,r.wlambda)}computeC(){return this.computeGiMGt()+this.eps}};ea.idCounter=0;var Vf=new w,Gf=new w,Hf=new w,Wf=new w,Ao=new w,py=new w,Gs=class extends ea{constructor(e,t,n){n===void 0&&(n=1e6),super(e,t,0,n),this.restitution=0,this.ri=new w,this.rj=new w,this.ni=new w}computeB(e){let t=this.a,n=this.b,s=this.bi,r=this.bj,a=this.ri,o=this.rj,l=fy,c=my,h=s.velocity,u=s.angularVelocity;s.force,s.torque;let d=r.velocity,f=r.angularVelocity;r.force,r.torque;let p=gy,v=this.jacobianElementA,m=this.jacobianElementB,g=this.ni;a.cross(g,l),o.cross(g,c),g.negate(v.spatial),l.negate(v.rotational),m.spatial.copy(g),m.rotational.copy(c),p.copy(r.position),p.vadd(o,p),p.vsub(s.position,p),p.vsub(a,p);let _=g.dot(p),y=this.restitution+1,M=y*d.dot(g)-y*h.dot(g)+f.dot(c)-u.dot(l),x=this.computeGiMf();return-_*t-M*n-e*x}getImpactVelocityAlongNormal(){let e=vy,t=_y,n=yy,s=xy,r=Sy;return this.bi.position.vadd(this.ri,n),this.bj.position.vadd(this.rj,s),this.bi.getVelocityAtWorldPoint(n,e),this.bj.getVelocityAtWorldPoint(s,t),e.vsub(t,r),this.ni.dot(r)}},fy=new w,my=new w,gy=new w,vy=new w,_y=new w,yy=new w,xy=new w,Sy=new w,Oo=class extends Bo{constructor(e,t,n,s,r){t===void 0&&(t=new w),s===void 0&&(s=new w),r===void 0&&(r=1e6),super(e,n),this.pivotA=t.clone(),this.pivotB=s.clone();let a=this.equationX=new Gs(e,n),o=this.equationY=new Gs(e,n),l=this.equationZ=new Gs(e,n);this.equations.push(a,o,l),a.minForce=o.minForce=l.minForce=-r,a.maxForce=o.maxForce=l.maxForce=r,a.ni.set(1,0,0),o.ni.set(0,1,0),l.ni.set(0,0,1)}update(){let e=this.bodyA,t=this.bodyB,n=this.equationX,s=this.equationY,r=this.equationZ;e.quaternion.vmult(this.pivotA,n.ri),t.quaternion.vmult(this.pivotB,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),r.ri.copy(n.ri),r.rj.copy(n.rj)}};var MA=new w,bA=new w;var wA=new w,TA=new w;new w;new w;var EA=new w,AA=new w;var CA=new w,RA=new w,zo=class extends ea{constructor(e,t,n){super(e,t,-n,n),this.ri=new w,this.rj=new w,this.t=new w}computeB(e){this.a;let t=this.b;this.bi,this.bj;let n=this.ri,s=this.rj,r=My,a=by,o=this.t;n.cross(o,r),s.cross(o,a);let l=this.jacobianElementA,c=this.jacobianElementB;o.negate(l.spatial),r.negate(l.rotational),c.spatial.copy(o),c.rotational.copy(a);let h=this.computeGW(),u=this.computeGiMf();return-h*t-e*u}},My=new w,by=new w,ys=class i{constructor(e,t,n){n=Fo.defaults(n,{friction:.3,restitution:.3,contactEquationStiffness:1e7,contactEquationRelaxation:3,frictionEquationStiffness:1e7,frictionEquationRelaxation:3}),this.id=i.idCounter++,this.materials=[e,t],this.friction=n.friction,this.restitution=n.restitution,this.contactEquationStiffness=n.contactEquationStiffness,this.contactEquationRelaxation=n.contactEquationRelaxation,this.frictionEquationStiffness=n.frictionEquationStiffness,this.frictionEquationRelaxation=n.frictionEquationRelaxation}};ys.idCounter=0;var xs=class i{constructor(e){e===void 0&&(e={});let t="";typeof e=="string"&&(t=e,e={}),this.name=t,this.id=i.idCounter++,this.friction=typeof e.friction<"u"?e.friction:-1,this.restitution=typeof e.restitution<"u"?e.restitution:-1}};xs.idCounter=0;var PA=new w,IA=new w,LA=new w,NA=new w,DA=new w,FA=new w,BA=new w,UA=new w,OA=new w,zA=new w,kA=new w;var VA=new w,GA=new w;new w;new w;new w;var HA=new w,WA=new w,qA=new w;new Yt;new w;var XA=new w,jA=new w,YA=[new w(1,0,0),new w(0,1,0),new w(0,0,1)],$A=new w;var ZA=new w,JA=new w,KA=new w;var QA=new w,eC=new w,tC=new w,nC=new w;var iC=new w,sC=new w,rC=new w;var ta=class extends Te{constructor(e){if(super({type:Te.types.SPHERE}),this.radius=e!==void 0?e:1,this.radius<0)throw new Error("The sphere radius cannot be negative.");this.updateBoundingSphereRadius()}calculateLocalInertia(e,t){t===void 0&&(t=new w);let n=2*e*this.radius*this.radius/5;return t.x=n,t.y=n,t.z=n,t}volume(){return 4*Math.PI*Math.pow(this.radius,3)/3}updateBoundingSphereRadius(){this.boundingSphereRadius=this.radius}calculateWorldAABB(e,t,n,s){let r=this.radius,a=["x","y","z"];for(let o=0;o<a.length;o++){let l=a[o];n[l]=e[l]-r,s[l]=e[l]+r}}};var aC=new w,oC=new w;var lC=new w,cC=new w,hC=new w,uC=new w,dC=new w,pC=new w,fC=new w,ko=class extends Lo{constructor(e,t,n,s){if(e===void 0&&(e=1),t===void 0&&(t=1),n===void 0&&(n=1),s===void 0&&(s=8),e<0)throw new Error("The cylinder radiusTop cannot be negative.");if(t<0)throw new Error("The cylinder radiusBottom cannot be negative.");let r=s,a=[],o=[],l=[],c=[],h=[],u=Math.cos,d=Math.sin;a.push(new w(-t*d(0),-n*.5,t*u(0))),c.push(0),a.push(new w(-e*d(0),n*.5,e*u(0))),h.push(1);for(let p=0;p<r;p++){let v=2*Math.PI/r*(p+1),m=2*Math.PI/r*(p+.5);p<r-1?(a.push(new w(-t*d(v),-n*.5,t*u(v))),c.push(2*p+2),a.push(new w(-e*d(v),n*.5,e*u(v))),h.push(2*p+3),l.push([2*p,2*p+1,2*p+3,2*p+2])):l.push([2*p,2*p+1,1,0]),(r%2===1||p<r/2)&&o.push(new w(-d(m),0,u(m)))}l.push(c),o.push(new w(0,1,0));let f=[];for(let p=0;p<h.length;p++)f.push(h[h.length-p-1]);l.push(f),super({vertices:a,faces:l,axes:o}),this.type=Te.types.CYLINDER,this.radiusTop=e,this.radiusBottom=t,this.height=n,this.numSegments=s}};var mC=new w;var gC=new w,vC=new w,_C=new w,yC=new w,xC=new w,SC=new w,MC=new w,bC=new w,wC=new w;var TC=new w,EC=new nn;var AC=new w,CC=new nn,RC=new w,PC=new w,IC=new w,LC=new w,NC=new w,DC=new w,FC=new w,BC=new nn,UC=new w,OC=new ot,zC=new nn,Oh=class{constructor(){this.equations=[]}solve(e,t){return 0}addEquation(e){e.enabled&&!e.bi.isTrigger&&!e.bj.isTrigger&&this.equations.push(e)}removeEquation(e){let t=this.equations,n=t.indexOf(e);n!==-1&&t.splice(n,1)}removeAllEquations(){this.equations.length=0}},zh=class extends Oh{constructor(){super(),this.iterations=10,this.tolerance=1e-7}solve(e,t){let n=0,s=this.iterations,r=this.tolerance*this.tolerance,a=this.equations,o=a.length,l=t.bodies,c=l.length,h=e,u,d,f,p,v,m;if(o!==0)for(let M=0;M!==c;M++)l[M].updateSolveMassProperties();let g=Ty,_=Ey,y=wy;g.length=o,_.length=o,y.length=o;for(let M=0;M!==o;M++){let x=a[M];y[M]=0,_[M]=x.computeB(h),g[M]=1/x.computeC()}if(o!==0){for(let S=0;S!==c;S++){let E=l[S],R=E.vlambda,N=E.wlambda;R.set(0,0,0),N.set(0,0,0)}for(n=0;n!==s;n++){p=0;for(let S=0;S!==o;S++){let E=a[S];u=_[S],d=g[S],m=y[S],v=E.computeGWlambda(),f=d*(u-v-E.eps*m),m+f<E.minForce?f=E.minForce-m:m+f>E.maxForce&&(f=E.maxForce-m),y[S]+=f,p+=f>0?f:-f,E.addToWlambda(f)}if(p*p<r)break}for(let S=0;S!==c;S++){let E=l[S],R=E.velocity,N=E.angularVelocity;E.vlambda.vmul(E.linearFactor,E.vlambda),R.vadd(E.vlambda,R),E.wlambda.vmul(E.angularFactor,E.wlambda),N.vadd(E.wlambda,N)}let M=a.length,x=1/h;for(;M--;)a[M].multiplier=y[M]*x}return n}},wy=[],Ty=[],Ey=[];var kC=He.STATIC;var kh=class{constructor(){this.objects=[],this.type=Object}release(){let e=arguments.length;for(let t=0;t!==e;t++)this.objects.push(t<0||arguments.length<=t?void 0:arguments[t]);return this}get(){return this.objects.length===0?this.constructObject():this.objects.pop()}constructObject(){throw new Error("constructObject() not implemented in this Pool subclass yet!")}resize(e){let t=this.objects;for(;t.length>e;)t.pop();for(;t.length<e;)t.push(this.constructObject());return this}},Vh=class extends kh{constructor(){super(...arguments),this.type=w}constructObject(){return new w}},mt={sphereSphere:Te.types.SPHERE,spherePlane:Te.types.SPHERE|Te.types.PLANE,boxBox:Te.types.BOX|Te.types.BOX,sphereBox:Te.types.SPHERE|Te.types.BOX,planeBox:Te.types.PLANE|Te.types.BOX,convexConvex:Te.types.CONVEXPOLYHEDRON,sphereConvex:Te.types.SPHERE|Te.types.CONVEXPOLYHEDRON,planeConvex:Te.types.PLANE|Te.types.CONVEXPOLYHEDRON,boxConvex:Te.types.BOX|Te.types.CONVEXPOLYHEDRON,sphereHeightfield:Te.types.SPHERE|Te.types.HEIGHTFIELD,boxHeightfield:Te.types.BOX|Te.types.HEIGHTFIELD,convexHeightfield:Te.types.CONVEXPOLYHEDRON|Te.types.HEIGHTFIELD,sphereParticle:Te.types.PARTICLE|Te.types.SPHERE,planeParticle:Te.types.PLANE|Te.types.PARTICLE,boxParticle:Te.types.BOX|Te.types.PARTICLE,convexParticle:Te.types.PARTICLE|Te.types.CONVEXPOLYHEDRON,cylinderCylinder:Te.types.CYLINDER,sphereCylinder:Te.types.SPHERE|Te.types.CYLINDER,planeCylinder:Te.types.PLANE|Te.types.CYLINDER,boxCylinder:Te.types.BOX|Te.types.CYLINDER,convexCylinder:Te.types.CONVEXPOLYHEDRON|Te.types.CYLINDER,heightfieldCylinder:Te.types.HEIGHTFIELD|Te.types.CYLINDER,particleCylinder:Te.types.PARTICLE|Te.types.CYLINDER,sphereTrimesh:Te.types.SPHERE|Te.types.TRIMESH,planeTrimesh:Te.types.PLANE|Te.types.TRIMESH},Gh=class{get[mt.sphereSphere](){return this.sphereSphere}get[mt.spherePlane](){return this.spherePlane}get[mt.boxBox](){return this.boxBox}get[mt.sphereBox](){return this.sphereBox}get[mt.planeBox](){return this.planeBox}get[mt.convexConvex](){return this.convexConvex}get[mt.sphereConvex](){return this.sphereConvex}get[mt.planeConvex](){return this.planeConvex}get[mt.boxConvex](){return this.boxConvex}get[mt.sphereHeightfield](){return this.sphereHeightfield}get[mt.boxHeightfield](){return this.boxHeightfield}get[mt.convexHeightfield](){return this.convexHeightfield}get[mt.sphereParticle](){return this.sphereParticle}get[mt.planeParticle](){return this.planeParticle}get[mt.boxParticle](){return this.boxParticle}get[mt.convexParticle](){return this.convexParticle}get[mt.cylinderCylinder](){return this.convexConvex}get[mt.sphereCylinder](){return this.sphereConvex}get[mt.planeCylinder](){return this.planeConvex}get[mt.boxCylinder](){return this.boxConvex}get[mt.convexCylinder](){return this.convexConvex}get[mt.heightfieldCylinder](){return this.heightfieldCylinder}get[mt.particleCylinder](){return this.particleCylinder}get[mt.sphereTrimesh](){return this.sphereTrimesh}get[mt.planeTrimesh](){return this.planeTrimesh}constructor(e){this.contactPointPool=[],this.frictionEquationPool=[],this.result=[],this.frictionResult=[],this.v3pool=new Vh,this.world=e,this.currentContactMaterial=e.defaultContactMaterial,this.enableFrictionReduction=!1}createContactEquation(e,t,n,s,r,a){let o;this.contactPointPool.length?(o=this.contactPointPool.pop(),o.bi=e,o.bj=t):o=new Gs(e,t),o.enabled=e.collisionResponse&&t.collisionResponse&&n.collisionResponse&&s.collisionResponse;let l=this.currentContactMaterial;o.restitution=l.restitution,o.setSpookParams(l.contactEquationStiffness,l.contactEquationRelaxation,this.world.dt);let c=n.material||e.material,h=s.material||t.material;return c&&h&&c.restitution>=0&&h.restitution>=0&&(o.restitution=c.restitution*h.restitution),o.si=r||n,o.sj=a||s,o}createFrictionEquationsFromContact(e,t){let n=e.bi,s=e.bj,r=e.si,a=e.sj,o=this.world,l=this.currentContactMaterial,c=l.friction,h=r.material||n.material,u=a.material||s.material;if(h&&u&&h.friction>=0&&u.friction>=0&&(c=h.friction*u.friction),c>0){let d=c*(o.frictionGravity||o.gravity).length(),f=n.invMass+s.invMass;f>0&&(f=1/f);let p=this.frictionEquationPool,v=p.length?p.pop():new zo(n,s,d*f),m=p.length?p.pop():new zo(n,s,d*f);return v.bi=m.bi=n,v.bj=m.bj=s,v.minForce=m.minForce=-d*f,v.maxForce=m.maxForce=d*f,v.ri.copy(e.ri),v.rj.copy(e.rj),m.ri.copy(e.ri),m.rj.copy(e.rj),e.ni.tangents(v.t,m.t),v.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),m.setSpookParams(l.frictionEquationStiffness,l.frictionEquationRelaxation,o.dt),v.enabled=m.enabled=e.enabled,t.push(v,m),!0}return!1}createFrictionFromAverage(e){let t=this.result[this.result.length-1];if(!this.createFrictionEquationsFromContact(t,this.frictionResult)||e===1)return;let n=this.frictionResult[this.frictionResult.length-2],s=this.frictionResult[this.frictionResult.length-1];vs.setZero(),ks.setZero(),Vs.setZero();let r=t.bi;t.bj;for(let o=0;o!==e;o++)t=this.result[this.result.length-1-o],t.bi!==r?(vs.vadd(t.ni,vs),ks.vadd(t.ri,ks),Vs.vadd(t.rj,Vs)):(vs.vsub(t.ni,vs),ks.vadd(t.rj,ks),Vs.vadd(t.ri,Vs));let a=1/e;ks.scale(a,n.ri),Vs.scale(a,n.rj),s.ri.copy(n.ri),s.rj.copy(n.rj),vs.normalize(),vs.tangents(n.t,s.t)}getContacts(e,t,n,s,r,a,o){this.contactPointPool=r,this.frictionEquationPool=o,this.result=s,this.frictionResult=a;let l=Ry,c=Py,h=Ay,u=Cy;for(let d=0,f=e.length;d!==f;d++){let p=e[d],v=t[d],m=null;p.material&&v.material&&(m=n.getContactMaterial(p.material,v.material)||null);let g=p.type&He.KINEMATIC&&v.type&He.STATIC||p.type&He.STATIC&&v.type&He.KINEMATIC||p.type&He.KINEMATIC&&v.type&He.KINEMATIC;for(let _=0;_<p.shapes.length;_++){p.quaternion.mult(p.shapeOrientations[_],l),p.quaternion.vmult(p.shapeOffsets[_],h),h.vadd(p.position,h);let y=p.shapes[_];for(let M=0;M<v.shapes.length;M++){v.quaternion.mult(v.shapeOrientations[M],c),v.quaternion.vmult(v.shapeOffsets[M],u),u.vadd(v.position,u);let x=v.shapes[M];if(!(y.collisionFilterMask&x.collisionFilterGroup&&x.collisionFilterMask&y.collisionFilterGroup)||h.distanceTo(u)>y.boundingSphereRadius+x.boundingSphereRadius)continue;let S=null;y.material&&x.material&&(S=n.getContactMaterial(y.material,x.material)||null),this.currentContactMaterial=S||m||n.defaultContactMaterial;let E=y.type|x.type,R=this[E];if(R){let N=!1;y.type<x.type?N=R.call(this,y,x,h,u,l,c,p,v,y,x,g):N=R.call(this,x,y,u,h,c,l,v,p,y,x,g),N&&g&&(n.shapeOverlapKeeper.set(y.id,x.id),n.bodyOverlapKeeper.set(p.id,v.id))}}}}}sphereSphere(e,t,n,s,r,a,o,l,c,h,u){if(u)return n.distanceSquared(s)<(e.radius+t.radius)**2;let d=this.createContactEquation(o,l,e,t,c,h);s.vsub(n,d.ni),d.ni.normalize(),d.ri.copy(d.ni),d.rj.copy(d.ni),d.ri.scale(e.radius,d.ri),d.rj.scale(-t.radius,d.rj),d.ri.vadd(n,d.ri),d.ri.vsub(o.position,d.ri),d.rj.vadd(s,d.rj),d.rj.vsub(l.position,d.rj),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}spherePlane(e,t,n,s,r,a,o,l,c,h,u){let d=this.createContactEquation(o,l,e,t,c,h);if(d.ni.set(0,0,1),a.vmult(d.ni,d.ni),d.ni.negate(d.ni),d.ni.normalize(),d.ni.scale(e.radius,d.ri),n.vsub(s,Co),d.ni.scale(d.ni.dot(Co),qf),Co.vsub(qf,d.rj),-Co.dot(d.ni)<=e.radius){if(u)return!0;let f=d.ri,p=d.rj;f.vadd(n,f),f.vsub(o.position,f),p.vadd(s,p),p.vsub(l.position,p),this.result.push(d),this.createFrictionEquationsFromContact(d,this.frictionResult)}}boxBox(e,t,n,s,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,t.convexPolyhedronRepresentation.material=t.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t.convexPolyhedronRepresentation,n,s,r,a,o,l,e,t,u)}sphereBox(e,t,n,s,r,a,o,l,c,h,u){let d=this.v3pool,f=nx;n.vsub(s,Ro),t.getSideNormals(f,a);let p=e.radius,v=!1,m=sx,g=rx,_=ax,y=null,M=0,x=0,S=0,E=null;for(let U=0,O=f.length;U!==O&&v===!1;U++){let W=Qy;W.copy(f[U]);let J=W.length();W.normalize();let $=Ro.dot(W);if($<J+p&&$>0){let ue=ex,G=tx;ue.copy(f[(U+1)%3]),G.copy(f[(U+2)%3]);let ce=ue.length(),de=G.length();ue.normalize(),G.normalize();let ae=Ro.dot(ue),fe=Ro.dot(G);if(ae<ce&&ae>-ce&&fe<de&&fe>-de){let oe=Math.abs($-J-p);if((E===null||oe<E)&&(E=oe,x=ae,S=fe,y=J,m.copy(W),g.copy(ue),_.copy(G),M++,u))return!0}}}if(M){v=!0;let U=this.createContactEquation(o,l,e,t,c,h);m.scale(-p,U.ri),U.ni.copy(m),U.ni.negate(U.ni),m.scale(y,m),g.scale(x,g),m.vadd(g,m),_.scale(S,_),m.vadd(_,U.rj),U.ri.vadd(n,U.ri),U.ri.vsub(o.position,U.ri),U.rj.vadd(s,U.rj),U.rj.vsub(l.position,U.rj),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}let R=d.get(),N=ix;for(let U=0;U!==2&&!v;U++)for(let O=0;O!==2&&!v;O++)for(let W=0;W!==2&&!v;W++)if(R.set(0,0,0),U?R.vadd(f[0],R):R.vsub(f[0],R),O?R.vadd(f[1],R):R.vsub(f[1],R),W?R.vadd(f[2],R):R.vsub(f[2],R),s.vadd(R,N),N.vsub(n,N),N.lengthSquared()<p*p){if(u)return!0;v=!0;let J=this.createContactEquation(o,l,e,t,c,h);J.ri.copy(N),J.ri.normalize(),J.ni.copy(J.ri),J.ri.scale(p,J.ri),J.rj.copy(R),J.ri.vadd(n,J.ri),J.ri.vsub(o.position,J.ri),J.rj.vadd(s,J.rj),J.rj.vsub(l.position,J.rj),this.result.push(J),this.createFrictionEquationsFromContact(J,this.frictionResult)}d.release(R),R=null;let C=d.get(),X=d.get(),B=d.get(),F=d.get(),z=d.get(),k=f.length;for(let U=0;U!==k&&!v;U++)for(let O=0;O!==k&&!v;O++)if(U%3!==O%3){f[O].cross(f[U],C),C.normalize(),f[U].vadd(f[O],X),B.copy(n),B.vsub(X,B),B.vsub(s,B);let W=B.dot(C);C.scale(W,F);let J=0;for(;J===U%3||J===O%3;)J++;z.copy(n),z.vsub(F,z),z.vsub(X,z),z.vsub(s,z);let $=Math.abs(W),ue=z.length();if($<f[J].length()&&ue<p){if(u)return!0;v=!0;let G=this.createContactEquation(o,l,e,t,c,h);X.vadd(F,G.rj),G.rj.copy(G.rj),z.negate(G.ni),G.ni.normalize(),G.ri.copy(G.rj),G.ri.vadd(s,G.ri),G.ri.vsub(n,G.ri),G.ri.normalize(),G.ri.scale(p,G.ri),G.ri.vadd(n,G.ri),G.ri.vsub(o.position,G.ri),G.rj.vadd(s,G.rj),G.rj.vsub(l.position,G.rj),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult)}}d.release(C,X,B,F,z)}planeBox(e,t,n,s,r,a,o,l,c,h,u){return t.convexPolyhedronRepresentation.material=t.material,t.convexPolyhedronRepresentation.collisionResponse=t.collisionResponse,t.convexPolyhedronRepresentation.id=t.id,this.planeConvex(e,t.convexPolyhedronRepresentation,n,s,r,a,o,l,e,t,u)}convexConvex(e,t,n,s,r,a,o,l,c,h,u,d,f){let p=Sx;if(!(n.distanceTo(s)>e.boundingSphereRadius+t.boundingSphereRadius)&&e.findSeparatingAxis(t,n,r,s,a,p,d,f)){let v=[],m=Mx;e.clipAgainstHull(n,r,t,s,a,p,-100,100,v);let g=0;for(let _=0;_!==v.length;_++){if(u)return!0;let y=this.createContactEquation(o,l,e,t,c,h),M=y.ri,x=y.rj;p.negate(y.ni),v[_].normal.negate(m),m.scale(v[_].depth,m),v[_].point.vadd(m,M),x.copy(v[_].point),M.vsub(n,M),x.vsub(s,x),M.vadd(n,M),M.vsub(o.position,M),x.vadd(s,x),x.vsub(l.position,x),this.result.push(y),g++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(y,this.frictionResult)}this.enableFrictionReduction&&g&&this.createFrictionFromAverage(g)}}sphereConvex(e,t,n,s,r,a,o,l,c,h,u){let d=this.v3pool;n.vsub(s,ox);let f=t.faceNormals,p=t.faces,v=t.vertices,m=e.radius,g=!1;for(let _=0;_!==v.length;_++){let y=v[_],M=ux;a.vmult(y,M),s.vadd(M,M);let x=hx;if(M.vsub(n,x),x.lengthSquared()<m*m){if(u)return!0;g=!0;let S=this.createContactEquation(o,l,e,t,c,h);S.ri.copy(x),S.ri.normalize(),S.ni.copy(S.ri),S.ri.scale(m,S.ri),M.vsub(s,S.rj),S.ri.vadd(n,S.ri),S.ri.vsub(o.position,S.ri),S.rj.vadd(s,S.rj),S.rj.vsub(l.position,S.rj),this.result.push(S),this.createFrictionEquationsFromContact(S,this.frictionResult);return}}for(let _=0,y=p.length;_!==y&&g===!1;_++){let M=f[_],x=p[_],S=dx;a.vmult(M,S);let E=px;a.vmult(v[x[0]],E),E.vadd(s,E);let R=fx;S.scale(-m,R),n.vadd(R,R);let N=mx;R.vsub(E,N);let C=N.dot(S),X=gx;if(n.vsub(E,X),C<0&&X.dot(S)>0){let B=[];for(let F=0,z=x.length;F!==z;F++){let k=d.get();a.vmult(v[x[F]],k),s.vadd(k,k),B.push(k)}if(Ky(B,S,n)){if(u)return!0;g=!0;let F=this.createContactEquation(o,l,e,t,c,h);S.scale(-m,F.ri),S.negate(F.ni);let z=d.get();S.scale(-C,z);let k=d.get();S.scale(-m,k),n.vsub(s,F.rj),F.rj.vadd(k,F.rj),F.rj.vadd(z,F.rj),F.rj.vadd(s,F.rj),F.rj.vsub(l.position,F.rj),F.ri.vadd(n,F.ri),F.ri.vsub(o.position,F.ri),d.release(z),d.release(k),this.result.push(F),this.createFrictionEquationsFromContact(F,this.frictionResult);for(let U=0,O=B.length;U!==O;U++)d.release(B[U]);return}else for(let F=0;F!==x.length;F++){let z=d.get(),k=d.get();a.vmult(v[x[(F+1)%x.length]],z),a.vmult(v[x[(F+2)%x.length]],k),s.vadd(z,z),s.vadd(k,k);let U=lx;k.vsub(z,U);let O=cx;U.unit(O);let W=d.get(),J=d.get();n.vsub(z,J);let $=J.dot(O);O.scale($,W),W.vadd(z,W);let ue=d.get();if(W.vsub(n,ue),$>0&&$*$<U.lengthSquared()&&ue.lengthSquared()<m*m){if(u)return!0;let G=this.createContactEquation(o,l,e,t,c,h);W.vsub(s,G.rj),W.vsub(n,G.ni),G.ni.normalize(),G.ni.scale(m,G.ri),G.rj.vadd(s,G.rj),G.rj.vsub(l.position,G.rj),G.ri.vadd(n,G.ri),G.ri.vsub(o.position,G.ri),this.result.push(G),this.createFrictionEquationsFromContact(G,this.frictionResult);for(let ce=0,de=B.length;ce!==de;ce++)d.release(B[ce]);d.release(z),d.release(k),d.release(W),d.release(ue),d.release(J);return}d.release(z),d.release(k),d.release(W),d.release(ue),d.release(J)}for(let F=0,z=B.length;F!==z;F++)d.release(B[F])}}}planeConvex(e,t,n,s,r,a,o,l,c,h,u){let d=vx,f=_x;f.set(0,0,1),r.vmult(f,f);let p=0,v=yx;for(let m=0;m!==t.vertices.length;m++)if(d.copy(t.vertices[m]),a.vmult(d,d),s.vadd(d,d),d.vsub(n,v),f.dot(v)<=0){if(u)return!0;let _=this.createContactEquation(o,l,e,t,c,h),y=xx;f.scale(f.dot(v),y),d.vsub(y,y),y.vsub(n,_.ri),_.ni.copy(f),d.vsub(s,_.rj),_.ri.vadd(n,_.ri),_.ri.vsub(o.position,_.ri),_.rj.vadd(s,_.rj),_.rj.vsub(l.position,_.rj),this.result.push(_),p++,this.enableFrictionReduction||this.createFrictionEquationsFromContact(_,this.frictionResult)}this.enableFrictionReduction&&p&&this.createFrictionFromAverage(p)}boxConvex(e,t,n,s,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexConvex(e.convexPolyhedronRepresentation,t,n,s,r,a,o,l,e,t,u)}sphereHeightfield(e,t,n,s,r,a,o,l,c,h,u){let d=t.data,f=e.radius,p=t.elementSize,v=Dx,m=Nx;ot.pointToLocalFrame(s,a,n,m);let g=Math.floor((m.x-f)/p)-1,_=Math.ceil((m.x+f)/p)+1,y=Math.floor((m.y-f)/p)-1,M=Math.ceil((m.y+f)/p)+1;if(_<0||M<0||g>d.length||y>d[0].length)return;g<0&&(g=0),_<0&&(_=0),y<0&&(y=0),M<0&&(M=0),g>=d.length&&(g=d.length-1),_>=d.length&&(_=d.length-1),M>=d[0].length&&(M=d[0].length-1),y>=d[0].length&&(y=d[0].length-1);let x=[];t.getRectMinMax(g,y,_,M,x);let S=x[0],E=x[1];if(m.z-f>E||m.z+f<S)return;let R=this.result;for(let N=g;N<_;N++)for(let C=y;C<M;C++){let X=R.length,B=!1;if(t.getConvexTrianglePillar(N,C,!1),ot.pointToWorldFrame(s,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,a,o,l,e,t,u)),u&&B||(t.getConvexTrianglePillar(N,C,!0),ot.pointToWorldFrame(s,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(B=this.sphereConvex(e,t.pillarConvex,n,v,r,a,o,l,e,t,u)),u&&B))return!0;if(R.length-X>2)return}}boxHeightfield(e,t,n,s,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexHeightfield(e.convexPolyhedronRepresentation,t,n,s,r,a,o,l,e,t,u)}convexHeightfield(e,t,n,s,r,a,o,l,c,h,u){let d=t.data,f=t.elementSize,p=e.boundingSphereRadius,v=Ix,m=Lx,g=Px;ot.pointToLocalFrame(s,a,n,g);let _=Math.floor((g.x-p)/f)-1,y=Math.ceil((g.x+p)/f)+1,M=Math.floor((g.y-p)/f)-1,x=Math.ceil((g.y+p)/f)+1;if(y<0||x<0||_>d.length||M>d[0].length)return;_<0&&(_=0),y<0&&(y=0),M<0&&(M=0),x<0&&(x=0),_>=d.length&&(_=d.length-1),y>=d.length&&(y=d.length-1),x>=d[0].length&&(x=d[0].length-1),M>=d[0].length&&(M=d[0].length-1);let S=[];t.getRectMinMax(_,M,y,x,S);let E=S[0],R=S[1];if(!(g.z-p>R||g.z+p<E))for(let N=_;N<y;N++)for(let C=M;C<x;C++){let X=!1;if(t.getConvexTrianglePillar(N,C,!1),ot.pointToWorldFrame(s,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(X=this.convexConvex(e,t.pillarConvex,n,v,r,a,o,l,null,null,u,m,null)),u&&X||(t.getConvexTrianglePillar(N,C,!0),ot.pointToWorldFrame(s,a,t.pillarOffset,v),n.distanceTo(v)<t.pillarConvex.boundingSphereRadius+e.boundingSphereRadius&&(X=this.convexConvex(e,t.pillarConvex,n,v,r,a,o,l,null,null,u,m,null)),u&&X))return!0}}sphereParticle(e,t,n,s,r,a,o,l,c,h,u){let d=Ex;if(d.set(0,0,1),s.vsub(n,d),d.lengthSquared()<=e.radius*e.radius){if(u)return!0;let p=this.createContactEquation(l,o,t,e,c,h);d.normalize(),p.rj.copy(d),p.rj.scale(e.radius,p.rj),p.ni.copy(d),p.ni.negate(p.ni),p.ri.set(0,0,0),this.result.push(p),this.createFrictionEquationsFromContact(p,this.frictionResult)}}planeParticle(e,t,n,s,r,a,o,l,c,h,u){let d=bx;d.set(0,0,1),o.quaternion.vmult(d,d);let f=wx;if(s.vsub(o.position,f),d.dot(f)<=0){if(u)return!0;let v=this.createContactEquation(l,o,t,e,c,h);v.ni.copy(d),v.ni.negate(v.ni),v.ri.set(0,0,0);let m=Tx;d.scale(d.dot(s),m),s.vsub(m,m),v.rj.copy(m),this.result.push(v),this.createFrictionEquationsFromContact(v,this.frictionResult)}}boxParticle(e,t,n,s,r,a,o,l,c,h,u){return e.convexPolyhedronRepresentation.material=e.material,e.convexPolyhedronRepresentation.collisionResponse=e.collisionResponse,this.convexParticle(e.convexPolyhedronRepresentation,t,n,s,r,a,o,l,e,t,u)}convexParticle(e,t,n,s,r,a,o,l,c,h,u){let d=-1,f=Cx,p=Rx,v=null,m=Ax;if(m.copy(s),m.vsub(n,m),r.conjugate(Xf),Xf.vmult(m,m),e.pointIsInside(m)){e.worldVerticesNeedsUpdate&&e.computeWorldVertices(n,r),e.worldFaceNormalsNeedsUpdate&&e.computeWorldFaceNormals(r);for(let g=0,_=e.faces.length;g!==_;g++){let y=[e.worldVertices[e.faces[g][0]]],M=e.worldFaceNormals[g];s.vsub(y[0],jf);let x=-M.dot(jf);if(v===null||Math.abs(x)<Math.abs(v)){if(u)return!0;v=x,d=g,f.copy(M)}}if(d!==-1){let g=this.createContactEquation(l,o,t,e,c,h);f.scale(v,p),p.vadd(s,p),p.vsub(n,p),g.rj.copy(p),f.negate(g.ni),g.ri.set(0,0,0);let _=g.ri,y=g.rj;_.vadd(s,_),_.vsub(l.position,_),y.vadd(n,y),y.vsub(o.position,y),this.result.push(g),this.createFrictionEquationsFromContact(g,this.frictionResult)}else console.warn("Point found inside convex, but did not find penetrating face!")}}heightfieldCylinder(e,t,n,s,r,a,o,l,c,h,u){return this.convexHeightfield(t,e,s,n,a,r,l,o,c,h,u)}particleCylinder(e,t,n,s,r,a,o,l,c,h,u){return this.convexParticle(t,e,s,n,a,r,l,o,c,h,u)}sphereTrimesh(e,t,n,s,r,a,o,l,c,h,u){let d=Oy,f=zy,p=ky,v=Vy,m=Gy,g=Hy,_=jy,y=Uy,M=Fy,x=Yy;ot.pointToLocalFrame(s,a,n,m);let S=e.radius;_.lowerBound.set(m.x-S,m.y-S,m.z-S),_.upperBound.set(m.x+S,m.y+S,m.z+S),t.getTrianglesInAABB(_,x);let E=By,R=e.radius*e.radius;for(let F=0;F<x.length;F++)for(let z=0;z<3;z++)if(t.getVertex(t.indices[x[F]*3+z],E),E.vsub(m,M),M.lengthSquared()<=R){if(y.copy(E),ot.pointToWorldFrame(s,a,y,E),E.vsub(n,M),u)return!0;let k=this.createContactEquation(o,l,e,t,c,h);k.ni.copy(M),k.ni.normalize(),k.ri.copy(k.ni),k.ri.scale(e.radius,k.ri),k.ri.vadd(n,k.ri),k.ri.vsub(o.position,k.ri),k.rj.copy(E),k.rj.vsub(l.position,k.rj),this.result.push(k),this.createFrictionEquationsFromContact(k,this.frictionResult)}for(let F=0;F<x.length;F++)for(let z=0;z<3;z++){t.getVertex(t.indices[x[F]*3+z],d),t.getVertex(t.indices[x[F]*3+(z+1)%3],f),f.vsub(d,p),m.vsub(f,g);let k=g.dot(p);m.vsub(d,g);let U=g.dot(p);if(U>0&&k<0&&(m.vsub(d,g),v.copy(p),v.normalize(),U=g.dot(v),v.scale(U,g),g.vadd(d,g),g.distanceTo(m)<e.radius)){if(u)return!0;let W=this.createContactEquation(o,l,e,t,c,h);g.vsub(m,W.ni),W.ni.normalize(),W.ni.scale(e.radius,W.ri),W.ri.vadd(n,W.ri),W.ri.vsub(o.position,W.ri),ot.pointToWorldFrame(s,a,g,g),g.vsub(l.position,W.rj),ot.vectorToWorldFrame(a,W.ni,W.ni),ot.vectorToWorldFrame(a,W.ri,W.ri),this.result.push(W),this.createFrictionEquationsFromContact(W,this.frictionResult)}}let N=Wy,C=qy,X=Xy,B=Dy;for(let F=0,z=x.length;F!==z;F++){t.getTriangleVertices(x[F],N,C,X),t.getNormal(x[F],B),m.vsub(N,g);let k=g.dot(B);if(B.scale(k,g),m.vsub(g,g),k=g.distanceTo(m),Yt.pointInTriangle(g,N,C,X)&&k<e.radius){if(u)return!0;let U=this.createContactEquation(o,l,e,t,c,h);g.vsub(m,U.ni),U.ni.normalize(),U.ni.scale(e.radius,U.ri),U.ri.vadd(n,U.ri),U.ri.vsub(o.position,U.ri),ot.pointToWorldFrame(s,a,g,g),g.vsub(l.position,U.rj),ot.vectorToWorldFrame(a,U.ni,U.ni),ot.vectorToWorldFrame(a,U.ri,U.ri),this.result.push(U),this.createFrictionEquationsFromContact(U,this.frictionResult)}}x.length=0}planeTrimesh(e,t,n,s,r,a,o,l,c,h,u){let d=new w,f=Iy;f.set(0,0,1),r.vmult(f,f);for(let p=0;p<t.vertices.length/3;p++){t.getVertex(p,d);let v=new w;v.copy(d),ot.pointToWorldFrame(s,a,v,d);let m=Ly;if(d.vsub(n,m),f.dot(m)<=0){if(u)return!0;let _=this.createContactEquation(o,l,e,t,c,h);_.ni.copy(f);let y=Ny;f.scale(m.dot(f),y),d.vsub(y,y),_.ri.copy(y),_.ri.vsub(o.position,_.ri),_.rj.copy(d),_.rj.vsub(l.position,_.rj),this.result.push(_),this.createFrictionEquationsFromContact(_,this.frictionResult)}}}},vs=new w,ks=new w,Vs=new w,Ay=new w,Cy=new w,Ry=new tn,Py=new tn,Iy=new w,Ly=new w,Ny=new w,Dy=new w,Fy=new w;new w;var By=new w,Uy=new w,Oy=new w,zy=new w,ky=new w,Vy=new w,Gy=new w,Hy=new w,Wy=new w,qy=new w,Xy=new w,jy=new nn,Yy=[],Co=new w,qf=new w,$y=new w,Zy=new w,Jy=new w;function Ky(i,e,t){let n=null,s=i.length;for(let r=0;r!==s;r++){let a=i[r],o=$y;i[(r+1)%s].vsub(a,o);let l=Zy;o.cross(e,l);let c=Jy;t.vsub(a,c);let h=l.dot(c);if(n===null||h>0&&n===!0||h<=0&&n===!1){n===null&&(n=h>0);continue}else return!1}return!0}var Ro=new w,Qy=new w,ex=new w,tx=new w,nx=[new w,new w,new w,new w,new w,new w],ix=new w,sx=new w,rx=new w,ax=new w,ox=new w,lx=new w,cx=new w,hx=new w,ux=new w,dx=new w,px=new w,fx=new w,mx=new w,gx=new w;new w;new w;var vx=new w,_x=new w,yx=new w,xx=new w,Sx=new w,Mx=new w,bx=new w,wx=new w,Tx=new w,Ex=new w,Xf=new tn,Ax=new w;new w;var Cx=new w,jf=new w,Rx=new w,Px=new w,Ix=new w,Lx=[0],Nx=new w,Dx=new w,Vo=class{constructor(){this.current=[],this.previous=[]}getKey(e,t){if(t<e){let n=t;t=e,e=n}return e<<16|t}set(e,t){let n=this.getKey(e,t),s=this.current,r=0;for(;n>s[r];)r++;if(n!==s[r]){for(let a=s.length-1;a>=r;a--)s[a+1]=s[a];s[r]=n}}tick(){let e=this.current;this.current=this.previous,this.previous=e,this.current.length=0}getDiff(e,t){let n=this.current,s=this.previous,r=n.length,a=s.length,o=0;for(let l=0;l<r;l++){let c=!1,h=n[l];for(;h>s[o];)o++;c=h===s[o],c||Yf(e,h)}o=0;for(let l=0;l<a;l++){let c=!1,h=s[l];for(;h>n[o];)o++;c=n[o]===h,c||Yf(t,h)}}};function Yf(i,e){i.push((e&4294901760)>>16,e&65535)}var Fh=(i,e)=>i<e?`${i}-${e}`:`${e}-${i}`,Hh=class{constructor(){this.data={keys:[]}}get(e,t){let n=Fh(e,t);return this.data[n]}set(e,t,n){let s=Fh(e,t);this.get(e,t)||this.data.keys.push(s),this.data[s]=n}delete(e,t){let n=Fh(e,t),s=this.data.keys.indexOf(n);s!==-1&&this.data.keys.splice(s,1),delete this.data[n]}reset(){let e=this.data,t=e.keys;for(;t.length>0;){let n=t.pop();delete e[n]}}},Go=class extends Io{constructor(e){e===void 0&&(e={}),super(),this.dt=-1,this.allowSleep=!!e.allowSleep,this.contacts=[],this.frictionEquations=[],this.quatNormalizeSkip=e.quatNormalizeSkip!==void 0?e.quatNormalizeSkip:0,this.quatNormalizeFast=e.quatNormalizeFast!==void 0?e.quatNormalizeFast:!1,this.time=0,this.stepnumber=0,this.default_dt=1/60,this.nextId=0,this.gravity=new w,e.gravity&&this.gravity.copy(e.gravity),e.frictionGravity&&(this.frictionGravity=new w,this.frictionGravity.copy(e.frictionGravity)),this.broadphase=e.broadphase!==void 0?e.broadphase:new Uh,this.bodies=[],this.hasActiveBodies=!1,this.solver=e.solver!==void 0?e.solver:new zh,this.constraints=[],this.narrowphase=new Gh(this),this.collisionMatrix=new Po,this.collisionMatrixPrevious=new Po,this.bodyOverlapKeeper=new Vo,this.shapeOverlapKeeper=new Vo,this.contactmaterials=[],this.contactMaterialTable=new Hh,this.defaultMaterial=new xs("default"),this.defaultContactMaterial=new ys(this.defaultMaterial,this.defaultMaterial,{friction:.3,restitution:0}),this.doProfiling=!1,this.profile={solve:0,makeContactConstraints:0,broadphase:0,integrate:0,narrowphase:0},this.accumulator=0,this.subsystems=[],this.addBodyEvent={type:"addBody",body:null},this.removeBodyEvent={type:"removeBody",body:null},this.idToBodyMap={},this.broadphase.setWorld(this)}getContactMaterial(e,t){return this.contactMaterialTable.get(e.id,t.id)}collisionMatrixTick(){let e=this.collisionMatrixPrevious;this.collisionMatrixPrevious=this.collisionMatrix,this.collisionMatrix=e,this.collisionMatrix.reset(),this.bodyOverlapKeeper.tick(),this.shapeOverlapKeeper.tick()}addConstraint(e){this.constraints.push(e)}removeConstraint(e){let t=this.constraints.indexOf(e);t!==-1&&this.constraints.splice(t,1)}rayTest(e,t,n){n instanceof Mi?this.raycastClosest(e,t,{skipBackfaces:!0},n):this.raycastAll(e,t,{skipBackfaces:!0},n)}raycastAll(e,t,n,s){return n===void 0&&(n={}),n.mode=Yt.ALL,n.from=e,n.to=t,n.callback=s,Bh.intersectWorld(this,n)}raycastAny(e,t,n,s){return n===void 0&&(n={}),n.mode=Yt.ANY,n.from=e,n.to=t,n.result=s,Bh.intersectWorld(this,n)}raycastClosest(e,t,n,s){return n===void 0&&(n={}),n.mode=Yt.CLOSEST,n.from=e,n.to=t,n.result=s,Bh.intersectWorld(this,n)}addBody(e){this.bodies.includes(e)||(e.index=this.bodies.length,this.bodies.push(e),e.world=this,e.initPosition.copy(e.position),e.initVelocity.copy(e.velocity),e.timeLastSleepy=this.time,e instanceof He&&(e.initAngularVelocity.copy(e.angularVelocity),e.initQuaternion.copy(e.quaternion)),this.collisionMatrix.setNumObjects(this.bodies.length),this.addBodyEvent.body=e,this.idToBodyMap[e.id]=e,this.dispatchEvent(this.addBodyEvent))}removeBody(e){e.world=null;let t=this.bodies.length-1,n=this.bodies,s=n.indexOf(e);if(s!==-1){n.splice(s,1);for(let r=0;r!==n.length;r++)n[r].index=r;this.collisionMatrix.setNumObjects(t),this.removeBodyEvent.body=e,delete this.idToBodyMap[e.id],this.dispatchEvent(this.removeBodyEvent)}}getBodyById(e){return this.idToBodyMap[e]}getShapeById(e){let t=this.bodies;for(let n=0;n<t.length;n++){let s=t[n].shapes;for(let r=0;r<s.length;r++){let a=s[r];if(a.id===e)return a}}return null}addContactMaterial(e){this.contactmaterials.push(e),this.contactMaterialTable.set(e.materials[0].id,e.materials[1].id,e)}removeContactMaterial(e){let t=this.contactmaterials.indexOf(e);t!==-1&&(this.contactmaterials.splice(t,1),this.contactMaterialTable.delete(e.materials[0].id,e.materials[1].id))}fixedStep(e,t){e===void 0&&(e=1/60),t===void 0&&(t=10);let n=Ft.now()/1e3;if(!this.lastCallTime)this.step(e,void 0,t);else{let s=n-this.lastCallTime;this.step(e,s,t)}this.lastCallTime=n}step(e,t,n){if(n===void 0&&(n=10),t===void 0)this.internalStep(e),this.time+=e;else{this.accumulator+=t;let s=Ft.now(),r=0;for(;this.accumulator>=e&&r<n&&(this.internalStep(e),this.accumulator-=e,r++,!(Ft.now()-s>e*1e3)););this.accumulator=this.accumulator%e;let a=this.accumulator/e;for(let o=0;o!==this.bodies.length;o++){let l=this.bodies[o];l.previousPosition.lerp(l.position,a,l.interpolatedPosition),l.previousQuaternion.slerp(l.quaternion,a,l.interpolatedQuaternion),l.previousQuaternion.normalize()}this.time+=t}}internalStep(e){this.dt=e;let t=this.contacts,n=zx,s=kx,r=this.bodies.length,a=this.bodies,o=this.solver,l=this.gravity,c=this.doProfiling,h=this.profile,u=He.DYNAMIC,d=-1/0,f=this.constraints,p=Ox;l.length();let v=l.x,m=l.y,g=l.z,_=0;for(c&&(d=Ft.now()),_=0;_!==r;_++){let F=a[_];if(F.type===u){let z=F.force,k=F.mass;z.x+=k*v,z.y+=k*m,z.z+=k*g}}for(let F=0,z=this.subsystems.length;F!==z;F++)this.subsystems[F].update();c&&(d=Ft.now()),n.length=0,s.length=0,this.broadphase.collisionPairs(this,n,s),c&&(h.broadphase=Ft.now()-d);let y=f.length;for(_=0;_!==y;_++){let F=f[_];if(!F.collideConnected)for(let z=n.length-1;z>=0;z-=1)(F.bodyA===n[z]&&F.bodyB===s[z]||F.bodyB===n[z]&&F.bodyA===s[z])&&(n.splice(z,1),s.splice(z,1))}this.collisionMatrixTick(),c&&(d=Ft.now());let M=Ux,x=t.length;for(_=0;_!==x;_++)M.push(t[_]);t.length=0;let S=this.frictionEquations.length;for(_=0;_!==S;_++)p.push(this.frictionEquations[_]);for(this.frictionEquations.length=0,this.narrowphase.getContacts(n,s,this,t,M,this.frictionEquations,p),c&&(h.narrowphase=Ft.now()-d),c&&(d=Ft.now()),_=0;_<this.frictionEquations.length;_++)o.addEquation(this.frictionEquations[_]);let E=t.length;for(let F=0;F!==E;F++){let z=t[F],k=z.bi,U=z.bj,O=z.si,W=z.sj,J;if(k.material&&U.material?J=this.getContactMaterial(k.material,U.material)||this.defaultContactMaterial:J=this.defaultContactMaterial,J.friction,k.material&&U.material&&(k.material.friction>=0&&U.material.friction>=0&&k.material.friction*U.material.friction,k.material.restitution>=0&&U.material.restitution>=0&&(z.restitution=k.material.restitution*U.material.restitution)),o.addEquation(z),k.allowSleep&&k.type===He.DYNAMIC&&k.sleepState===He.SLEEPING&&U.sleepState===He.AWAKE&&U.type!==He.STATIC){let $=U.velocity.lengthSquared()+U.angularVelocity.lengthSquared(),ue=U.sleepSpeedLimit**2;$>=ue*2&&(k.wakeUpAfterNarrowphase=!0)}if(U.allowSleep&&U.type===He.DYNAMIC&&U.sleepState===He.SLEEPING&&k.sleepState===He.AWAKE&&k.type!==He.STATIC){let $=k.velocity.lengthSquared()+k.angularVelocity.lengthSquared(),ue=k.sleepSpeedLimit**2;$>=ue*2&&(U.wakeUpAfterNarrowphase=!0)}this.collisionMatrix.set(k,U,!0),this.collisionMatrixPrevious.get(k,U)||(Jr.body=U,Jr.contact=z,k.dispatchEvent(Jr),Jr.body=k,U.dispatchEvent(Jr)),this.bodyOverlapKeeper.set(k.id,U.id),this.shapeOverlapKeeper.set(O.id,W.id)}for(this.emitContactEvents(),c&&(h.makeContactConstraints=Ft.now()-d,d=Ft.now()),_=0;_!==r;_++){let F=a[_];F.wakeUpAfterNarrowphase&&(F.wakeUp(),F.wakeUpAfterNarrowphase=!1)}for(y=f.length,_=0;_!==y;_++){let F=f[_];F.update();for(let z=0,k=F.equations.length;z!==k;z++){let U=F.equations[z];o.addEquation(U)}}o.solve(e,this),c&&(h.solve=Ft.now()-d),o.removeAllEquations();let R=Math.pow;for(_=0;_!==r;_++){let F=a[_];if(F.type&u){let z=R(1-F.linearDamping,e),k=F.velocity;k.scale(z,k);let U=F.angularVelocity;if(U){let O=R(1-F.angularDamping,e);U.scale(O,U)}}}this.dispatchEvent(Bx),c&&(d=Ft.now());let C=this.stepnumber%(this.quatNormalizeSkip+1)===0,X=this.quatNormalizeFast;for(_=0;_!==r;_++)a[_].integrate(e,C,X);this.clearForces(),this.broadphase.dirty=!0,c&&(h.integrate=Ft.now()-d),this.stepnumber+=1,this.dispatchEvent(Fx);let B=!0;if(this.allowSleep)for(B=!1,_=0;_!==r;_++){let F=a[_];F.sleepTick(this.time),F.sleepState!==He.SLEEPING&&(B=!0)}this.hasActiveBodies=B}emitContactEvents(){let e=this.hasAnyEventListener("beginContact"),t=this.hasAnyEventListener("endContact");if((e||t)&&this.bodyOverlapKeeper.getDiff(_i,yi),e){for(let r=0,a=_i.length;r<a;r+=2)Kr.bodyA=this.getBodyById(_i[r]),Kr.bodyB=this.getBodyById(_i[r+1]),this.dispatchEvent(Kr);Kr.bodyA=Kr.bodyB=null}if(t){for(let r=0,a=yi.length;r<a;r+=2)Qr.bodyA=this.getBodyById(yi[r]),Qr.bodyB=this.getBodyById(yi[r+1]),this.dispatchEvent(Qr);Qr.bodyA=Qr.bodyB=null}_i.length=yi.length=0;let n=this.hasAnyEventListener("beginShapeContact"),s=this.hasAnyEventListener("endShapeContact");if((n||s)&&this.shapeOverlapKeeper.getDiff(_i,yi),n){for(let r=0,a=_i.length;r<a;r+=2){let o=this.getShapeById(_i[r]),l=this.getShapeById(_i[r+1]);xi.shapeA=o,xi.shapeB=l,o&&(xi.bodyA=o.body),l&&(xi.bodyB=l.body),this.dispatchEvent(xi)}xi.bodyA=xi.bodyB=xi.shapeA=xi.shapeB=null}if(s){for(let r=0,a=yi.length;r<a;r+=2){let o=this.getShapeById(yi[r]),l=this.getShapeById(yi[r+1]);Si.shapeA=o,Si.shapeB=l,o&&(Si.bodyA=o.body),l&&(Si.bodyB=l.body),this.dispatchEvent(Si)}Si.bodyA=Si.bodyB=Si.shapeA=Si.shapeB=null}}clearForces(){let e=this.bodies,t=e.length;for(let n=0;n!==t;n++){let s=e[n];s.force,s.torque,s.force.set(0,0,0),s.torque.set(0,0,0)}}};new nn;var Bh=new Yt,Ft=globalThis.performance||{};if(!Ft.now){let i=Date.now();Ft.timing&&Ft.timing.navigationStart&&(i=Ft.timing.navigationStart),Ft.now=()=>Date.now()-i}new w;var Fx={type:"postStep"},Bx={type:"preStep"},Jr={type:He.COLLIDE_EVENT_NAME,body:null,contact:null},Ux=[],Ox=[],zx=[],kx=[],_i=[],yi=[],Kr={type:"beginContact",bodyA:null,bodyB:null},Qr={type:"endContact",bodyA:null,bodyB:null},xi={type:"beginShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null},Si={type:"endShapeContact",bodyA:null,bodyB:null,shapeA:null,shapeB:null};var bi=Be.CASE,wt=new Go({gravity:new w(0,Be.PHYS.gravity,0)});wt.broadphase=new Do(wt);wt.allowSleep=!0;var Gx=.001,jh=new WeakMap;function Hx(i){if(!jh.has(i)){let e=null;if(i.halfExtents)e=[i.halfExtents.x,i.halfExtents.y,i.halfExtents.z];else if(i.vertices){let t=0,n=0,s=0;for(let r of i.vertices)t=Math.max(t,Math.abs(r.x)),n=Math.max(n,Math.abs(r.y)),s=Math.max(s,Math.abs(r.z));e=[t,n,s]}else i.radius!=null&&(e=[i.radius,i.radius,i.radius]);jh.set(i,e)}return jh.get(i)}function nm(i,e){if(i.shapes.length!==1)return!1;let t=Hx(i.shapes[0]);if(!t)return!1;let n=e.position.x-i.position.x,s=e.position.y-i.position.y,r=e.position.z-i.position.z,a=i.quaternion,o=-a.x,l=-a.y,c=-a.z,h=2*(l*r-c*s),u=2*(c*n-o*r),d=2*(o*s-l*n),f=Math.max(0,Math.abs(n+a.w*h+(l*d-c*u))-t[0]),p=Math.max(0,Math.abs(s+a.w*u+(c*h-o*d))-t[1]),v=Math.max(0,Math.abs(r+a.w*d+(o*u-l*h))-t[2]),m=e.boundingRadius+Gx;return f*f+p*p+v*v>m*m}var Wx=wt.broadphase.needBroadphaseCollision;wt.broadphase.needBroadphaseCollision=function(i,e){return Wx.call(this,i,e)&&!nm(i,e)&&!nm(e,i)};wt.solver.iterations=Be.PHYS.solverIterations;wt.defaultContactMaterial.friction=Be.PHYS.friction;wt.defaultContactMaterial.restitution=Be.PHYS.restitution;var qo=new xs("item"),am=new xs("case");wt.addContactMaterial(new ys(qo,qo,{friction:.5,restitution:.02}));wt.addContactMaterial(new ys(qo,am,{friction:.6,restitution:0}));if(He.SLEEPING!==2)throw new Error("cannon-es Body.SLEEPING \u4E0D\u662F 2\uFF1Arender.js \u7684 BODY_SLEEPING \u8981\u8DDF\u7740\u6539");function na(i,e,t,n,s,r){let a=new He({mass:0,material:am,shape:new Hs(new w(i,e,t))});return a.position.set(n,s,r),wt.addBody(a),a.updateAABB(),a}function qx(){let{w:i,d:e,wall:t}=bi,n=.08;na(i/2+t,n,e/2+t,0,-n,0);let s=3;na(t/2,s/2,e/2+t,-(i/2+t/2),s/2-.01,0),na(t/2,s/2,e/2+t,i/2+t/2,s/2-.01,0),na(i/2+t,s/2,t/2,0,s/2-.01,-(e/2+t/2)),na(i/2+t,s/2,t/2,0,s/2-.01,e/2+t/2)}qx();function om(i){let e=ft[i],t,n,s;if(e.shape==="box"){let[a,o,l]=e.size;t=new Hs(new w(a/2,o/2,l/2)),n={x:a/2,y:o/2,z:l/2},s=a*o*l}else if(e.shape==="sphere"){let a=e.size[0];t=new ta(a),n={x:a,y:a,z:a},s=4/3*Math.PI*a**3}else{let[a,o]=e.size;t=new ko(a,a,o,10),n={x:a,y:o/2,z:a},s=Math.PI*a*a*o}return{body:new He({mass:s,material:qo,shape:t,linearDamping:Be.ITEM.linearDamping,angularDamping:Be.ITEM.angularDamping,allowSleep:!0,sleepSpeedLimit:Be.ITEM.sleepSpeedLimit,sleepTimeLimit:Be.ITEM.sleepTimeLimit}),half:n}}var Zh=0;function lm(){wt.broadphase.dirty=!0,wt.step(Be.PHYS.step)}function cm(){lm(),Zh++}function Jh(){lm()}function hm(){return Zh}function um(){Zh=0}function dm(){wt.time=0,wt.stepnumber=0}function Kh(i){wt.addBody(i)}function qs(i){wt.removeBody(i)}function pm(){return wt.bodies.length}function Xo(i){return i.sleepState===He.SLEEPING}var Xx=new Yt,Yh=new nn,$h=[],Ws=.01;function fm(i,e,t,n){let s=Xx;s.mode=t.mode,s.result=n||t.result||new Mi,s.skipBackfaces=!!t.skipBackfaces,s.collisionFilterMask=-1,s.collisionFilterGroup=-1,s.checkCollisionResponse=!0,s.from.copy(i),s.to.copy(e),s.callback=t.callback||(()=>{}),s.hasHit=!1,s.result.reset(),s.updateDirection(),s.getAABB(Yh);let r=Yh.lowerBound,a=Yh.upperBound;$h.length=0;for(let o of wt.bodies){o.aabbNeedsUpdate&&o.updateAABB();let l=o.aabb;l.lowerBound.x<=a.x+Ws&&l.upperBound.x>=r.x-Ws&&l.lowerBound.y<=a.y+Ws&&l.upperBound.y>=r.y-Ws&&l.lowerBound.z<=a.z+Ws&&l.upperBound.z>=r.z-Ws&&$h.push(o)}return s.intersectBodies($h),s.hasHit}var Ho=new w,im=new w,ia=new Mi,jx=4,sa=[[0,0],[-.35,0],[.35,0],[0,-.35],[0,.35]];function Qh(i){let e=sa.map(()=>null);if(i.state!=="inCase")return e;let t=i.body;t.updateAABB();let n=t.aabb.lowerBound,s=t.aabb.upperBound,r=(n.x+s.x)/2,a=(n.z+s.z)/2,o=(s.x-n.x)/2,l=(s.z-n.z)/2;return sa.forEach(([c,h],u)=>{Ho.set(r+c*o,jx,a+h*l),im.set(Ho.x,t.position.y,Ho.z),fm(Ho,im,{mode:Yt.CLOSEST,skipBackfaces:!1},ia),e[u]=ia.hasHit&&ia.body!==t?{item:ia.body.userData,y:ia.hitPointWorld.y}:null}),e}var sm=new w,rm=new w,Wo=.02;function Yx(i){let e=[];for(let t of i.shapes)if(t.halfExtents){let n=t.halfExtents;for(let s of[-1,1])for(let r of[-1,1])for(let a of[-1,1])e.push([s*n.x,r*n.y,a*n.z])}else if(t.radius)e.push([0,-t.radius,0]);else if(t.height)for(let[n,s]of[[1,0],[-1,0],[0,1],[0,-1]])e.push([n*t.radiusBottom,-t.height/2,s*t.radiusBottom]);return e.map(([t,n,s])=>i.pointToWorldFrame(new w(t,n,s))).map(t=>[t.x,t.y,t.z]).sort((t,n)=>t[1]-n[1]).slice(0,4)}function mm(i){i.updateAABB();let e=i.aabb.lowerBound,t=i.aabb.upperBound,n=(e.x+t.x)/2,s=(e.z+t.z)/2,r=(t.x-e.x)/2,a=(t.z-e.z)/2,o=1/0,l=sa.map(([h,u])=>[n+h*r,e.y-.001,s+u*a]);for(let h of Yx(i))l.push([h[0],h[1]-.001,h[2]]);for(let[h,u,d]of l){let f=wt.bodies.some(v=>{if(v===i||v.collisionFilterGroup===0)return!1;v.aabbNeedsUpdate&&v.updateAABB();let m=v.aabb;return m.lowerBound.x<=h&&m.upperBound.x>=h&&m.lowerBound.y<=u&&m.upperBound.y>=u&&m.lowerBound.z<=d&&m.upperBound.z>=d}),p;if(f)p=0;else{let v=-1/0;sm.set(h,u,d),rm.set(h,-.5,d),fm(sm,rm,{mode:Yt.ALL,skipBackfaces:!1,callback:m=>{m.body!==i&&m.hitPointWorld.y>v&&(v=m.hitPointWorld.y)}}),p=v===-1/0?0:e.y-v}p<o&&(o=p)}let c=e.x<=-bi.w/2+Wo||t.x>=bi.w/2-Wo||e.z<=-bi.d/2+Wo||t.z>=bi.d/2-Wo;return{gap:+o.toFixed(3),wall:c}}var Qn=new He({mass:0,type:He.STATIC,shape:new ta(.05),collisionFilterGroup:0,collisionFilterMask:0});wt.addBody(Qn);var Nt={active:!1,item:null,constraint:null,planeY:0};function gm(i,e){let t=i.body;t.wakeUp(),t.allowSleep=!1;let n=t.pointToLocalFrame(new w(e.x,e.y,e.z));return Qn.position.set(e.x,e.y,e.z),Nt.constraint=new Oo(t,n,Qn,new w(0,0,0),t.mass*Be.DRAG_FORCE),wt.addConstraint(Nt.constraint),Nt.planeY=en(e.y+Be.DRAG_LIFT,.45,Be.DRAG_MAX_Y),Nt.active=!0,Nt.item=i,Nt.planeY}function eu(i,e){if(!Nt.active)return null;let t=Nt.item,n=Math.min(t.half.x,t.half.z)*.6;return Qn.position.set(en(i,-bi.w/2+n,bi.w/2-n),Nt.planeY,en(e,-bi.d/2+n,bi.d/2-n)),[Qn.position.x,Qn.position.y,Qn.position.z].map(s=>+s.toFixed(3))}function jo(){if(!Nt.active)return!1;wt.removeConstraint(Nt.constraint);let i=Nt.item.body;return i.allowSleep=!0,i.velocity.scale(.3,i.velocity),Nt.active=!1,Nt.item=null,Nt.constraint=null,!0}function vm(){return Nt.active}function Xs(){return Nt.item}function _m(){return Nt.active?{itemId:Nt.item.id,planeY:+Nt.planeY.toFixed(3),target:[Qn.position.x,Qn.position.y,Qn.position.z].map(i=>+i.toFixed(3))}:null}var tg=0,Lu=1,ng=2;var Wa=1,ig=2,Tr=3,Er=0,Jt=1,li=2,Cs=0,qa=1,Nu=2,Du=3,Fu=4,sg=5;var Ar=100,rg=101,ag=102,og=103,lg=104,cg=200,hg=201,ug=202,dg=203,pg=204,fg=205,mg=206,gg=207,vg=208,_g=209,yg=210,xg=211,Sg=212,Mg=213,bg=214,Bu=0,Uu=1,Ou=2,lc=3,zu=4,ku=5,Vu=6,Gu=7,wg=0,Tg=1,Eg=2,ci=0,Hu=1,Wu=2,qu=3,Xu=4,ju=5,Yu=6,$u=7;var Xa=301,Cr=302,cc=303,hc=304,Ag=1e3,uc=1001,Cg=1002,rs=1003,Rg=1004;var ja=1005;var Ln=1006,dc=1007;var as=1008;var Wn=1009,Pg=1010,Ig=1011,Ya=1012,Zu=1013,os=1014,Li=1015,hi=1016,Ju=1017,Ku=1018,Rs=1020,Lg=35902,Ng=35899,Dg=1021,Fg=1022,Ni=1023,Rr=1026,ls=1027,Bg=1028,Qu=1029,Ps=1030,ed=1031;var td=1033,pc=33776,fc=33777,mc=33778,gc=33779,nd=35840,id=35841,sd=35842,rd=35843,ad=36196,od=37492,ld=37496,cd=37488,hd=37489,vc=37490,ud=37491,dd=37808,pd=37809,fd=37810,md=37811,gd=37812,vd=37813,_d=37814,yd=37815,xd=37816,Sd=37817,Md=37818,bd=37819,wd=37820,Td=37821,Ed=36492,Ad=36494,Cd=36495,Rd=36283,Pd=36284,_c=36285,Id=36286;var Ld=0,Ug=1,Is="",Ls="srgb",yc="srgb-linear",Nd="linear",dt="srgb";var Og=512,zg=513,kg=514,Dd=515,Vg=516,Gg=517,Fd=518,Bd=519;var $a=35048;var Ud="300 es",Od=2e3;function Zx(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function Jx(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ya(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hg(){let i=ya("canvas");return i.style.display="block",i}var ym={},ur=null;function xa(...i){let e="THREE."+i.shift();ur?ur("log",e,...i):console.log(e,...i)}function Wg(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function De(...i){let e="THREE."+(i=Wg(i)).shift();if(ur)ur("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Fe(...i){let e="THREE."+(i=Wg(i)).shift();if(ur)ur("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ma(...i){let e=i.join(" ");e in ym||(ym[e]=!0,De(...i))}function qg(i,e,t){return new Promise(function(n,s){setTimeout(function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}},t)})}var Xg={[Bu]:0,[Ou]:6,[zu]:4,[lc]:5,[Uu]:1,[Vu]:2,[Gu]:7,[ku]:3},si=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},$t=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xm=1234567,cr=Math.PI/180,dr=180/Math.PI;function Di(){let i=4294967295*Math.random()|0,e=4294967295*Math.random()|0,t=4294967295*Math.random()|0,n=4294967295*Math.random()|0;return($t[255&i]+$t[i>>8&255]+$t[i>>16&255]+$t[i>>24&255]+"-"+$t[255&e]+$t[e>>8&255]+"-"+$t[e>>16&15|64]+$t[e>>24&255]+"-"+$t[63&t|128]+$t[t>>8&255]+"-"+$t[t>>16&255]+$t[t>>24&255]+$t[255&n]+$t[n>>8&255]+$t[n>>16&255]+$t[n>>24&255]).toLowerCase()}function $e(i,e,t){return Math.max(e,Math.min(t,i))}function zd(i,e){return(i%e+e)%e}function Kx(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function Qx(i,e,t){return i!==e?(t-i)/(e-i):0}function ga(i,e,t){return(1-t)*i+t*e}function e1(i,e,t,n){return ga(i,e,1-Math.exp(-t*n))}function t1(i,e=1){return e-Math.abs(zd(i,2*e)-e)}function n1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*(3-2*i)}function i1(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e))*i*i*(i*(6*i-15)+10)}function s1(i,e){return i+Math.floor(Math.random()*(e-i+1))}function r1(i,e){return i+Math.random()*(e-i)}function a1(i){return i*(.5-Math.random())}function o1(i){i!==void 0&&(xm=i);let e=xm+=1831565813;return e=Math.imul(e^e>>>15,1|e),e^=e+Math.imul(e^e>>>7,61|e),((e^e>>>14)>>>0)/4294967296}function l1(i){return i*cr}function c1(i){return i*dr}function h1(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function u1(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function kd(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function d1(i,e,t,n,s){let r=Math.cos,a=Math.sin,o=r(t/2),l=a(t/2),c=r((e+n)/2),h=a((e+n)/2),u=r((e-n)/2),d=a((e-n)/2),f=r((n-e)/2),p=a((n-e)/2);switch(s){case"XYX":i.set(o*h,l*u,l*d,o*c);break;case"YZY":i.set(l*d,o*h,l*u,o*c);break;case"ZXZ":i.set(l*u,l*d,o*h,o*c);break;case"XZX":i.set(o*h,l*p,l*f,o*c);break;case"YXY":i.set(l*f,o*h,l*p,o*c);break;case"ZYZ":i.set(l*p,l*f,o*h,o*c);break;default:De("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Vd(i,e){if(e.constructor===Float32Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Gd(i,e){if(e.constructor===Float32Array)return i;let t=xc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Pr={DEG2RAD:cr,RAD2DEG:dr,generateUUID:Di,clamp:$e,euclideanModulo:zd,mapLinear:Kx,inverseLerp:Qx,lerp:ga,damp:e1,pingpong:t1,smoothstep:n1,smootherstep:i1,randInt:s1,randFloat:r1,randFloatSpread:a1,seededRandom:o1,degToRad:l1,radToDeg:c1,isPowerOfTwo:h1,ceilPowerOfTwo:u1,floorPowerOfTwo:kd,setQuaternionFromProperEuler:d1,normalize:Gd,denormalize:Vd},jd=class jd{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jd.prototype.isVector2=!0;var he=jd,Pt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(u!==v||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*v;m<0&&(d=-d,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),y=Math.sin(_);g=Math.sin(g*_)/y,l=l*g+d*(o=Math.sin(o*_)/y),c=c*g+f*o,h=h*g+p*o,u=u*g+v*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+v*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*u+l*f-c*d,e[t+1]=l*p+h*d+c*u-o*f,e[t+2]=c*p+h*f+o*d-l*u,e[t+3]=h*p-o*u-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],u=t[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs($e(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Yd=class Yd{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sm.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sm.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),u=2*(r*n-a*t);return this.x=t+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return tu.copy(this).projectOnVector(e),this.sub(tu)}reflect(e){return this.sub(tu.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos($e(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,4*t)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,3*t)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=2*Math.random()-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Yd.prototype.isVector3=!0;var P=Yd,tu=new P,Sm=new Pt,$d=class $d{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],p=n[8],v=s[0],m=s[3],g=s[6],_=s[1],y=s[4],M=s[7],x=s[2],S=s[5],E=s[8];return r[0]=a*v+o*_+l*x,r[3]=a*m+o*y+l*S,r[6]=a*g+o*M+l*E,r[1]=c*v+h*_+u*x,r[4]=c*m+h*y+u*S,r[7]=c*g+h*M+u*E,r[2]=d*v+f*_+p*x,r[5]=d*m+f*y+p*S,r[8]=d*g+f*M+p*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=t*u+n*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/p;return e[0]=u*v,e[1]=(s*c-h*n)*v,e[2]=(o*n-s*a)*v,e[3]=d*v,e[4]=(h*t-s*l)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(a*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ma("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(nu.makeScale(e,t)),this}rotate(e){return ma("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(nu.makeRotation(-e)),this}translate(e,t){return ma("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(nu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};$d.prototype.isMatrix3=!0;var Oe=$d,nu=new Oe,Mm=new Oe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bm=new Oe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function p1(){let i={enabled:!0,workingColorSpace:"srgb-linear",spaces:{},convert:function(s,r,a){return this.enabled!==!1&&r!==a&&r&&a&&(this.spaces[r].transfer==="srgb"&&(s.r=Ri(s.r),s.g=Ri(s.g),s.b=Ri(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer==="srgb"&&(s.r=hr(s.r),s.g=hr(s.g),s.b=hr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===""?"linear":this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[yc]:{primaries:e,whitePoint:n,transfer:"linear",toXYZ:Mm,fromXYZ:bm,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:"srgb"},outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}},[Ls]:{primaries:e,whitePoint:n,transfer:"srgb",toXYZ:Mm,fromXYZ:bm,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:"srgb"}}}),i}var tt=p1();function Ri(i){return i<.04045?.0773993808*i:Math.pow(.9478672986*i+.0521327014,2.4)}function hr(i){return i<.0031308?12.92*i:1.055*Math.pow(i,.41666)-.055}var js,bl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{js===void 0&&(js=ya("canvas")),js.width=e.width,js.height=e.height;let s=js.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=js}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ya("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=255*Ri(r[a]/255);return n.putImageData(s,0,0),t}if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(255*Ri(t[n]/255)):t[n]=Ri(t[n]);return{data:t,width:e.width,height:e.height}}return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},f1=0,pr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=Di(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(iu(s[a].image)):r.push(iu(s[a]))}else r=iu(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function iu(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?bl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}var m1=0,su=new P,an=class i extends si{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=1001,s=1001,r=1006,a=1008,o=1023,l=1009,c=i.DEFAULT_ANISOTROPY,h=""){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:m1++}),this.uuid=Di(),this.name="",this.source=new pr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new he(0,0),this.repeat=new he(1,1),this.center=new he(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Oe,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(su).x}get height(){return this.source.getSize(su).y}get depth(){return this.source.getSize(su).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n:De(`Texture.setValues(): property '${t}' does not exist.`)}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null,an.DEFAULT_MAPPING=300,an.DEFAULT_ANISOTROPY=1;var Zd=class Zd{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],v=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(c+1)/2,M=(f+1)/2,x=(g+1)/2,S=(h+d)/4,E=(u+v)/4,R=(p+m)/4;return y>M&&y>x?y<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(y),s=S/n,r=E/n):M>x?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=R/s):x<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(x),n=E/r,s=R/r),this.set(n,s,r,t),this}let _=Math.sqrt((m-p)*(m-p)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-v)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=$e(this.x,e.x,t.x),this.y=$e(this.y,e.y,t.y),this.z=$e(this.z,e.z,t.z),this.w=$e(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=$e(this.x,e,t),this.y=$e(this.y,e,t),this.z=$e(this.z,e,t),this.w=$e(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar($e(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Zd.prototype.isVector4=!0;var ut=Zd,wl=class extends si{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new an({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:1006,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new pr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},yn=class extends wl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Sa=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Tl=class extends an{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var oc=class oc{constructor(e,t,n,s,r,a,o,l,c,h,u,d,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,v,m)}set(e,t,n,s,r,a,o,l,c,h,u,d,f,p,v,m){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oc().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Ys.setFromMatrixColumn(e,0).length(),r=1/Ys.setFromMatrixColumn(e,1).length(),a=1/Ys.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(e.order==="XYZ"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=-l*u,t[8]=c,t[1]=f+p*c,t[5]=d-v*c,t[9]=-o*l,t[2]=v-d*c,t[6]=p+f*c,t[10]=a*l}else if(e.order==="YXZ"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d+v*o,t[4]=p*o-f,t[8]=a*c,t[1]=a*u,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){let d=l*h,f=l*u,p=c*h,v=c*u;t[0]=d-v*o,t[4]=-a*u,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-d*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let d=a*h,f=a*u,p=o*h,v=o*u;t[0]=l*h,t[4]=p*c-f,t[8]=d*c+v,t[1]=l*u,t[5]=v*c+d,t[9]=f*c-p,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=v-d*u,t[8]=p*u+f,t[1]=u,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*u+p,t[10]=d-v*u}else if(e.order==="XZY"){let d=a*l,f=a*c,p=o*l,v=o*c;t[0]=l*h,t[4]=-u,t[8]=c*h,t[1]=d*u+v,t[5]=a*h,t[9]=f*u-p,t[2]=p*u-f,t[6]=o*h,t[10]=v*u+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(g1,e,v1)}lookAt(e,t,n){let s=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),ji.crossVectors(n,mn),ji.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),ji.crossVectors(n,mn)),ji.normalize(),Yo.crossVectors(mn,ji),s[0]=ji.x,s[4]=Yo.x,s[8]=mn.x,s[1]=ji.y,s[5]=Yo.y,s[9]=mn.y,s[2]=ji.z,s[6]=Yo.z,s[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],p=n[2],v=n[6],m=n[10],g=n[14],_=n[3],y=n[7],M=n[11],x=n[15],S=s[0],E=s[4],R=s[8],N=s[12],C=s[1],X=s[5],B=s[9],F=s[13],z=s[2],k=s[6],U=s[10],O=s[14],W=s[3],J=s[7],$=s[11],ue=s[15];return r[0]=a*S+o*C+l*z+c*W,r[4]=a*E+o*X+l*k+c*J,r[8]=a*R+o*B+l*U+c*$,r[12]=a*N+o*F+l*O+c*ue,r[1]=h*S+u*C+d*z+f*W,r[5]=h*E+u*X+d*k+f*J,r[9]=h*R+u*B+d*U+f*$,r[13]=h*N+u*F+d*O+f*ue,r[2]=p*S+v*C+m*z+g*W,r[6]=p*E+v*X+m*k+g*J,r[10]=p*R+v*B+m*U+g*$,r[14]=p*N+v*F+m*O+g*ue,r[3]=_*S+y*C+M*z+x*W,r[7]=_*E+y*X+M*k+x*J,r[11]=_*R+y*B+M*U+x*$,r[15]=_*N+y*F+M*O+x*ue,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],u=e[6],d=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],_=l*f-c*d,y=o*f-c*u,M=o*d-l*u,x=a*f-c*h,S=a*d-l*h,E=a*u-o*h;return t*(v*_-m*y+g*M)-n*(p*_-m*x+g*S)+s*(p*y-v*x+g*E)-r*(p*M-v*S+m*E)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],u=e[9],d=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],_=t*o-n*a,y=t*l-s*a,M=t*c-r*a,x=n*l-s*o,S=n*c-r*o,E=s*c-r*l,R=h*v-u*p,N=h*m-d*p,C=h*g-f*p,X=u*m-d*v,B=u*g-f*v,F=d*g-f*m,z=_*F-y*B+M*X+x*C-S*N+E*R;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let k=1/z;return e[0]=(o*F-l*B+c*X)*k,e[1]=(s*B-n*F-r*X)*k,e[2]=(v*E-m*S+g*x)*k,e[3]=(d*S-u*E-f*x)*k,e[4]=(l*C-a*F-c*N)*k,e[5]=(t*F-s*C+r*N)*k,e[6]=(m*M-p*E-g*y)*k,e[7]=(h*E-d*M+f*y)*k,e[8]=(a*B-o*C+c*R)*k,e[9]=(n*C-t*B-r*R)*k,e[10]=(p*S-v*M+g*_)*k,e[11]=(u*M-h*S-f*_)*k,e[12]=(o*N-a*X-l*R)*k,e[13]=(t*X-n*N+s*R)*k,e[14]=(v*y-p*x-m*_)*k,e[15]=(h*x-u*y+d*_)*k,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,v=a*h,m=a*u,g=o*u,_=l*c,y=l*h,M=l*u,x=n.x,S=n.y,E=n.z;return s[0]=(1-(v+g))*x,s[1]=(f+M)*x,s[2]=(p-y)*x,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(d+g))*S,s[6]=(m+_)*S,s[7]=0,s[8]=(p+y)*E,s[9]=(m-_)*E,s[10]=(1-(d+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Ys.set(s[0],s[1],s[2]).length(),o=Ys.set(s[4],s[5],s[6]).length(),l=Ys.set(s[8],s[9],s[10]).length();r<0&&(a=-a),kn.copy(this);let c=1/a,h=1/o,u=1/l;return kn.elements[0]*=c,kn.elements[1]*=c,kn.elements[2]*=c,kn.elements[4]*=h,kn.elements[5]*=h,kn.elements[6]*=h,kn.elements[8]*=u,kn.elements[9]*=u,kn.elements[10]*=u,t.setFromRotationMatrix(kn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=2e3,l=!1){let c=this.elements,h=2*r/(t-e),u=2*r/(n-s),d=(t+e)/(t-e),f=(n+s)/(n-s),p,v;if(l)p=r/(a-r),v=a*r/(a-r);else if(o===2e3)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else{if(o!==2001)throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);p=-a/(a-r),v=-a*r/(a-r)}return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=2e3,l=!1){let c=this.elements,h=2/(t-e),u=2/(n-s),d=-(t+e)/(t-e),f=-(n+s)/(n-s),p,v;if(l)p=1/(a-r),v=a/(a-r);else if(o===2e3)p=-2/(a-r),v=-(a+r)/(a-r);else{if(o!==2001)throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);p=-1/(a-r),v=-r/(a-r)}return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};oc.prototype.isMatrix4=!0;var ke=oc,Ys=new P,kn=new ke,g1=new P(0,0,0),v1=new P(1,1,1),ji=new P,Yo=new P,mn=new P,wm=new ke,Tm=new Pt,Rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wm.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wm,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tm.setFromEuler(this),this.setFromQuaternion(Tm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Rn.DEFAULT_ORDER="XYZ";var fr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},_1=0,Em=new P,$s=new Pt,wi=new ke,$o=new P,ra=new P,y1=new P,x1=new Pt,Am=new P(1,0,0),Cm=new P(0,1,0),Rm=new P(0,0,1),Pm={type:"added"},S1={type:"removed"},Zs={type:"childadded",child:null},ru={type:"childremoved",child:null},_n=class i extends si{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Di(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new P,t=new Rn,n=new Pt,s=new P(1,1,1);t._onChange(function(){n.setFromEuler(t,!1)}),n._onChange(function(){t.setFromQuaternion(n,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new Oe}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new fr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.multiply($s),this}rotateOnWorldAxis(e,t){return $s.setFromAxisAngle(e,t),this.quaternion.premultiply($s),this}rotateX(e){return this.rotateOnAxis(Am,e)}rotateY(e){return this.rotateOnAxis(Cm,e)}rotateZ(e){return this.rotateOnAxis(Rm,e)}translateOnAxis(e,t){return Em.copy(e).applyQuaternion(this.quaternion),this.position.add(Em.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Am,e)}translateY(e){return this.translateOnAxis(Cm,e)}translateZ(e){return this.translateOnAxis(Rm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?$o.copy(e):$o.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(ra,$o,this.up):wi.lookAt($o,ra,this.up),this.quaternion.setFromRotationMatrix(wi),s&&(wi.extractRotation(s.matrixWorld),$s.setFromRotationMatrix(wi),this.quaternion.premultiply($s.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Fe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pm),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null):Fe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(S1),ru.child=e,this.dispatchEvent(ru),ru.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pm),Zs.child=e,this.dispatchEvent(Zs),Zs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,y1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,x1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON())),this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(e.shapes,u)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),u=a(e.shapes),d=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};_n.DEFAULT_UP=new P(0,1,0),_n.DEFAULT_MATRIX_AUTO_UPDATE=!0,_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=class extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}},M1={type:"move"},mr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),g=this._getHandJoint(c,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(M1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},jg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},Zo={h:0,s:0,l:0};function au(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+6*(e-i)*t:t<.5?e:t<2/3?i+6*(e-i)*(2/3-t):i}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t="srgb"){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(255&e)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=tt.workingColorSpace){return this.r=e,this.g=t,this.b=n,tt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=tt.workingColorSpace){if(e=zd(e,1),t=$e(t,0,1),n=$e(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=au(a,r,e+1/3),this.g=au(a,r,e),this.b=au(a,r,e-1/3)}return tt.colorSpaceToWorking(this,s),this}setStyle(e,t="srgb"){function n(r){r!==void 0&&parseFloat(r)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t="srgb"){let n=jg[e.toLowerCase()];return n!==void 0?this.setHex(n,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}copyLinearToSRGB(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e="srgb"){return tt.workingToColorSpace(Zt.copy(this),e),65536*Math.round($e(255*Zt.r,0,255))+256*Math.round($e(255*Zt.g,0,255))+Math.round($e(255*Zt.b,0,255))}getHexString(e="srgb"){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Zt.copy(this),t);let n=Zt.r,s=Zt.g,r=Zt.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Zt.copy(this),t),e.r=Zt.r,e.g=Zt.g,e.b=Zt.b,e}getStyle(e="srgb"){tt.workingToColorSpace(Zt.copy(this),e);let t=Zt.r,n=Zt.g,s=Zt.b;return e!=="srgb"?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(255*t)},${Math.round(255*n)},${Math.round(255*s)})`}offsetHSL(e,t,n){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(Zo);let n=ga(Yi.h,Zo.h,t),s=ga(Yi.s,Zo.s,t),r=ga(Yi.l,Zo.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Zt=new We;We.NAMES=jg;var Ma=class extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Rn,this.environmentIntensity=1,this.environmentRotation=new Rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Vn=new P,Ti=new P,ou=new P,Ei=new P,Js=new P,Ks=new P,Im=new P,lu=new P,cu=new P,hu=new P,uu=new ut,du=new ut,pu=new ut,ti=class i{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Vn.subVectors(e,t),s.cross(Vn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Vn.subVectors(s,t),Ti.subVectors(n,t),ou.subVectors(e,t);let a=Vn.dot(Vn),o=Vn.dot(Ti),l=Vn.dot(ou),c=Ti.dot(Ti),h=Ti.dot(ou),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Ei)!==null&&Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return uu.setScalar(0),du.setScalar(0),pu.setScalar(0),uu.fromBufferAttribute(e,t),du.fromBufferAttribute(e,n),pu.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(uu,r.x),a.addScaledVector(du,r.y),a.addScaledVector(pu,r.z),a}static isFrontFacing(e,t,n,s){return Vn.subVectors(n,t),Ti.subVectors(e,t),Vn.cross(Ti).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Vn.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),.5*Vn.cross(Ti).length()}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Js.subVectors(s,n),Ks.subVectors(r,n),lu.subVectors(e,n);let l=Js.dot(lu),c=Ks.dot(lu);if(l<=0&&c<=0)return t.copy(n);cu.subVectors(e,s);let h=Js.dot(cu),u=Ks.dot(cu);if(h>=0&&u<=h)return t.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Js,a);hu.subVectors(e,r);let f=Js.dot(hu),p=Ks.dot(hu);if(p>=0&&f<=p)return t.copy(r);let v=f*c-l*p;if(v<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Ks,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return Im.subVectors(r,s),o=(u-h)/(u-h+(f-p)),t.copy(s).addScaledVector(Im,o);let g=1/(m+v+d);return a=v*g,o=d*g,t.copy(n).addScaledVector(Js,a).addScaledVector(Ks,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},hn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Gn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Gn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Gn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Gn):Gn.fromBufferAttribute(r,a),Gn.applyMatrix4(e.matrixWorld),this.expandByPoint(Gn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Jo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Jo.copy(n.boundingBox)),Jo.applyMatrix4(e.matrixWorld),this.union(Jo)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Gn),Gn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(aa),Ko.subVectors(this.max,aa),Qs.subVectors(e.a,aa),er.subVectors(e.b,aa),tr.subVectors(e.c,aa),$i.subVectors(er,Qs),Zi.subVectors(tr,er),Ss.subVectors(Qs,tr);let t=[0,-$i.z,$i.y,0,-Zi.z,Zi.y,0,-Ss.z,Ss.y,$i.z,0,-$i.x,Zi.z,0,-Zi.x,Ss.z,0,-Ss.x,-$i.y,$i.x,0,-Zi.y,Zi.x,0,-Ss.y,Ss.x,0];return!!fu(t,Qs,er,tr,Ko)&&(t=[1,0,0,0,1,0,0,0,1],!!fu(t,Qs,er,tr,Ko)&&(Qo.crossVectors($i,Zi),t=[Qo.x,Qo.y,Qo.z],fu(t,Qs,er,tr,Ko)))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Gn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=.5*this.getSize(Gn).length()),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ai)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ai=[new P,new P,new P,new P,new P,new P,new P,new P],Gn=new P,Jo=new hn,Qs=new P,er=new P,tr=new P,$i=new P,Zi=new P,Ss=new P,aa=new P,Ko=new P,Qo=new P,Ms=new P;function fu(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ms.fromArray(i,r);let o=s.x*Math.abs(Ms.x)+s.y*Math.abs(Ms.y)+s.z*Math.abs(Ms.z),l=e.dot(Ms),c=t.dot(Ms),h=n.dot(Ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var HC=b1();function b1(){let i=new ArrayBuffer(4),e=new Float32Array(i),t=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let l=0;l<256;++l){let c=l-127;c<-27?(n[l]=0,n[256|l]=32768,s[l]=24,s[256|l]=24):c<-14?(n[l]=1024>>-c-14,n[256|l]=1024>>-c-14|32768,s[l]=-c-1,s[256|l]=-c-1):c<=15?(n[l]=c+15<<10,n[256|l]=c+15<<10|32768,s[l]=13,s[256|l]=13):c<128?(n[l]=31744,n[256|l]=64512,s[l]=24,s[256|l]=24):(n[l]=31744,n[256|l]=64512,s[l]=13,s[256|l]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),o=new Uint32Array(64);for(let l=1;l<1024;++l){let c=l<<13,h=0;for(;!(8388608&c);)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[l]=c|h}for(let l=1024;l<2048;++l)r[l]=939524096+(l-1024<<13);for(let l=1;l<31;++l)a[l]=l<<23;a[31]=1199570944,a[32]=2147483648;for(let l=33;l<63;++l)a[l]=2147483648+(l-32<<23);a[63]=3347054592;for(let l=1;l<64;++l)l!==32&&(o[l]=1024);return{floatView:e,uint32View:t,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:o}}var Dt=new P,el=new he,w1=0,Cn=class extends si{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:w1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0,this._normalizationScale=e!==void 0?xc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)el.fromBufferAttribute(this,t),el.applyMatrix3(e),this.setXY(t,el.x,el.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.array)}};var ba=class extends Cn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var wa=class extends Cn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Pe=class extends Cn{constructor(e,t,n){super(new Float32Array(e),t,n)}},T1=new hn,oa=new P,mu=new P,Pn=class{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):T1.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;oa.subVectors(e,this.center);let t=oa.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=.5*(n-this.radius);this.center.addScaledVector(oa,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(oa.copy(e.center).add(mu)),this.expandByPoint(oa.copy(e.center).sub(mu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},E1=0,An=new ke,gu=new _n,nr=new P,gn=new hn,la=new hn,Gt=new P,vt=class i extends si{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:E1++}),this.uuid=Di(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Zx(e)?wa:ba)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Oe().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return An.makeRotationFromQuaternion(e),this.applyMatrix4(An),this}rotateX(e){return An.makeRotationX(e),this.applyMatrix4(An),this}rotateY(e){return An.makeRotationY(e),this.applyMatrix4(An),this}rotateZ(e){return An.makeRotationZ(e),this.applyMatrix4(An),this}translate(e,t,n){return An.makeTranslation(e,t,n),this.applyMatrix4(An),this}scale(e,t,n){return An.makeScale(e,t,n),this.applyMatrix4(An),this}lookAt(e){return gu.lookAt(e),gu.updateMatrix(),this.applyMatrix4(gu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(nr).negate(),this.translate(nr.x,nr.y,nr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Fe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),void this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Gt.addVectors(this.boundingBox.min,gn.min),this.boundingBox.expandByPoint(Gt),Gt.addVectors(this.boundingBox.max,gn.max),this.boundingBox.expandByPoint(Gt)):(this.boundingBox.expandByPoint(gn.min),this.boundingBox.expandByPoint(gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Fe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)return Fe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),void this.boundingSphere.set(new P,1/0);if(e){let n=this.boundingSphere.center;if(gn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];la.setFromBufferAttribute(o),this.morphTargetsRelative?(Gt.addVectors(gn.min,la.min),gn.expandByPoint(Gt),Gt.addVectors(gn.max,la.max),gn.expandByPoint(Gt)):(gn.expandByPoint(la.min),gn.expandByPoint(la.max))}gn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)Gt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Gt));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Gt.fromBufferAttribute(o,c),l&&(nr.fromBufferAttribute(e,c),Gt.add(nr)),s=Math.max(s,n.distanceToSquared(Gt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Fe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0)return void Fe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");a!==void 0&&a.count===n.count||(a=new Cn(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let N=0;N<n.count;N++)o[N]=new P,l[N]=new P;let h=new P,u=new P,d=new P,f=new he,p=new he,v=new he,m=new P,g=new P;function _(N,C,X){c[N]=c[C]=c[X]=1,h.fromBufferAttribute(n,N),u.fromBufferAttribute(n,C),d.fromBufferAttribute(n,X),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,C),v.fromBufferAttribute(r,X),u.sub(h),d.sub(h),p.sub(f),v.sub(f);let B=1/(p.x*v.y-v.x*p.y);isFinite(B)&&(m.copy(u).multiplyScalar(v.y).addScaledVector(d,-p.y).multiplyScalar(B),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-v.x).multiplyScalar(B),o[N].add(m),o[C].add(m),o[X].add(m),l[N].add(g),l[C].add(g),l[X].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let N=0,C=y.length;N<C;++N){let X=y[N],B=X.start;for(let F=B,z=B+X.count;F<z;F+=3)_(e.getX(F+0),e.getX(F+1),e.getX(F+2))}let M=new P,x=new P,S=new P,E=new P;function R(N){S.fromBufferAttribute(s,N),E.copy(S);let C=o[N];M.copy(C),M.sub(S.multiplyScalar(S.dot(C))).normalize(),x.crossVectors(E,C);let X=x.dot(l[N])<0?-1:1;a.setXYZW(N,M.x,M.y,M.z,X)}for(let N=0,C=n.count;N<C;++N)c[N]&&R(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Cn(new Float32Array(3*t.count),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(e)for(let d=0,f=e.count;d<f;d+=3){let p=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)s.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Gt.fromBufferAttribute(e,t),Gt.normalize(),e.setXYZ(t,Gt.x,Gt.y,Gt.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let v=0,m=l.length;v<m;v++){f=o.isInterleavedBufferAttribute?l[v]*o.data.stride+o.offset:l[v]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Cn(d,h,u)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=e(s[o],n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=e(c[h],n);l.push(d)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},El=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=35044,this.updateRanges=[],this.version=0,this.uuid=Di()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Lm(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Lm(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Di()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var sn=new P,Ta=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?xc(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyMatrix4(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.applyNormalMatrix(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)sn.fromBufferAttribute(this,t),sn.transformDirection(e),this.setXYZ(t,sn.x,sn.y,sn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){xa("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Cn(new this.array.constructor(t),this.itemSize,this.normalized)}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){xa("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Vd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Gd(e,this.data.array)}},vu=new P,A1=new P,C1=new Oe,cn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=vu.subVectors(n,t).cross(A1.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(vu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||C1.getNormalMatrix(e),s=this.coplanarPoint(vu).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},ir,R1=0,Pi=class extends si{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:R1++}),this.uuid=Di(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];s!==void 0?s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n:De(`Material: '${t}' is not a property of THREE.${this.type}.`)}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData),t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new cn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new he().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new he().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},gr=class extends Pi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ca=new P,sr=new P,rr=new P,ar=new he,ha=new he,Yg=new ke,tl=new P,ua=new P,nl=new P,Nm=new he,_u=new he,Dm=new he,Ea=class extends _n{constructor(e=new gr){if(super(),this.isSprite=!0,this.type="Sprite",ir===void 0){ir=new vt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new El(t,5);ir.setIndex([0,1,2,0,2,3]),ir.setAttribute("position",new Ta(n,3,0,!1)),ir.setAttribute("uv",new Ta(n,2,3,!1))}this.geometry=ir,this.material=e,this.center=new he(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Fe('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),sr.setFromMatrixScale(this.matrixWorld),Yg.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),rr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&sr.multiplyScalar(-rr.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;il(tl.set(-.5,-.5,0),rr,a,sr,s,r),il(ua.set(.5,-.5,0),rr,a,sr,s,r),il(nl.set(.5,.5,0),rr,a,sr,s,r),Nm.set(0,0),_u.set(1,0),Dm.set(1,1);let o=e.ray.intersectTriangle(tl,ua,nl,!1,ca);if(o===null&&(il(ua.set(-.5,.5,0),rr,a,sr,s,r),_u.set(0,1),o=e.ray.intersectTriangle(tl,nl,ua,!1,ca),o===null))return;let l=e.ray.origin.distanceTo(ca);l<e.near||l>e.far||t.push({distance:l,point:ca.clone(),uv:ti.getInterpolation(ca,tl,ua,nl,Nm,_u,Dm,new he),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function il(i,e,t,n,s,r){ar.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(ha.x=r*ar.x-s*ar.y,ha.y=s*ar.x+r*ar.y):ha.copy(ar),i.copy(e),i.x+=ha.x,i.y+=ha.y,i.applyMatrix4(Yg)}var WC=new P,qC=new P;var Ci=new P,yu=new P,sl=new P,rl=new P,es=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){yu.copy(e).add(t).multiplyScalar(.5),sl.copy(t).sub(e).normalize(),rl.copy(this.origin).sub(yu);let r=.5*e.distanceTo(t),a=-this.direction.dot(sl),o=rl.dot(this.direction),l=-rl.dot(sl),c=rl.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let v=1/h;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(yu).addScaledVector(sl,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);let n=Ci.dot(this.direction),s=Ci.dot(Ci)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return!(e.radius<0)&&this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0?!0:e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,s=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,s=(e.min.x-d.x)*c),h>=0?(r=(e.min.y-d.y)*h,a=(e.max.y-d.y)*h):(r=(e.max.y-d.y)*h,a=(e.min.y-d.y)*h),n>a||r>s?null:((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(e.min.z-d.z)*u,l=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,l=(e.min.z-d.z)*u),n>l||o>s?null:((o>n||n!=n)&&(n=o),(l<s||s!=s)&&(s=l),s<0?null:this.at(n>=0?n:s,t)))}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=n.x-a.x,_=n.y-a.y,y=n.z-a.z,M=Math.abs(l),x=Math.abs(c),S=Math.abs(h),E,R,N,C,X,B,F,z,k,U,O,W;if(M>=x&&M>=S?(N=l,B=u,k=p,W=g,l>=0?(E=c,R=h,C=d,X=f,F=v,z=m,U=_,O=y):(E=h,R=c,C=f,X=d,F=m,z=v,U=y,O=_)):x>=S?(N=c,B=d,k=v,W=_,c>=0?(E=h,R=l,C=f,X=u,F=m,z=p,U=y,O=g):(E=l,R=h,C=u,X=f,F=p,z=m,U=g,O=y)):(N=h,B=f,k=m,W=y,h>=0?(E=l,R=c,C=u,X=d,F=p,z=v,U=g,O=_):(E=c,R=l,C=d,X=u,F=v,z=p,U=_,O=g)),N===0)return null;let J=E/N,$=R/N,ue=C-J*B,G=X-$*B,ce=F-J*k,de=z-$*k,ae=U-J*W,fe=O-$*W,oe=ae*de-fe*ce,ye=ue*fe-G*ae,ve=ce*G-de*ue;if(s){if(oe<0||ye<0||ve<0)return null}else if((oe<0||ye<0||ve<0)&&(oe>0||ye>0||ve>0))return null;let te=oe+ye+ve;if(te===0)return null;let Y=1/N*(oe*B+ye*k+ve*W);return(te>0?Y<0:Y>0)?null:this.at(Y/te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},xn=class extends Pi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Rn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Fm=new ke,bs=new es,al=new Pn,Bm=new P,ol=new P,ll=new P,cl=new P,xu=new P,hl=new P,Um=new P,ul=new P,Bt=class extends _n{constructor(e=new vt,t=new xn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,r=n.length;s<r;s++){let a=n[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let o=this.morphTargetInfluences;if(r&&o){hl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(xu.fromBufferAttribute(u,e),a?hl.addScaledVector(xu,h):hl.addScaledVector(xu.sub(t),h))}t.add(hl)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;if(s!==void 0){if(n.boundingSphere===null&&n.computeBoundingSphere(),al.copy(n.boundingSphere),al.applyMatrix4(r),bs.copy(e.ray).recast(e.near),al.containsPoint(bs.origin)===!1&&(bs.intersectSphere(al,Bm)===null||bs.origin.distanceToSquared(Bm)>(e.far-e.near)**2))return;Fm.copy(r).invert(),bs.copy(e.ray).applyMatrix4(Fm),n.boundingBox!==null&&bs.intersectsBox(n.boundingBox)===!1||this._computeIntersections(e,t,bs)}}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex];for(let _=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));_<y;_+=3)s=dl(this,g,e,n,c,h,u,o.getX(_),o.getX(_+1),o.getX(_+2)),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);p<v;p+=3)s=dl(this,a,e,n,c,h,u,o.getX(p),o.getX(p+1),o.getX(p+2)),s&&(s.faceIndex=Math.floor(p/3),t.push(s));else if(l!==void 0)if(Array.isArray(a))for(let p=0,v=d.length;p<v;p++){let m=d[p],g=a[m.materialIndex];for(let _=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));_<y;_+=3)s=dl(this,g,e,n,c,h,u,_,_+1,_+2),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,t.push(s))}else for(let p=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);p<v;p+=3)s=dl(this,a,e,n,c,h,u,p,p+1,p+2),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}};function P1(i,e,t,n,s,r,a,o){let l;if(l=e.side===1?n.intersectTriangle(a,r,s,!0,o):n.intersectTriangle(s,r,a,e.side===0,o),l===null)return null;ul.copy(o),ul.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(ul);return c<t.near||c>t.far?null:{distance:c,point:ul.clone(),object:i}}function dl(i,e,t,n,s,r,a,o,l,c){i.getVertexPosition(o,ol),i.getVertexPosition(l,ll),i.getVertexPosition(c,cl);let h=P1(i,e,t,n,ol,ll,cl,Um);if(h){let u=new P;ti.getBarycoord(Um,ol,ll,cl,u),s&&(h.uv=ti.getInterpolatedAttribute(s,o,l,c,u,new he)),r&&(h.uv1=ti.getInterpolatedAttribute(r,o,l,c,u,new he)),a&&(h.normal=ti.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};ti.getNormal(ol,ll,cl,d.normal),h.face=d,h.barycoord=u}return h}var XC=new ut,jC=new ut,YC=new ut,$C=new ut,ZC=new ke,JC=new P,KC=new Pn,QC=new ke,eR=new es;var Aa=class extends an{constructor(e=null,t=1,n=1,s,r,a,o,l,c=1003,h=1003,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},tR=new ke,nR=new ke;var Ca=class extends Cn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},or=new ke,Om=new ke,pl=[],zm=new hn,I1=new ke,da=new Bt,pa=new Pn,ts=class extends Bt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ca(new Float32Array(16*n),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,I1)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new hn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),zm.copy(e.boundingBox).applyMatrix4(or),this.boundingBox.union(zm)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,or),pa.copy(e.boundingSphere).applyMatrix4(or),this.boundingSphere.union(pa)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,3*e)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,16*e)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=e*(n.length+1)+1;for(let a=0;a<n.length;a++)n[a]=s[r+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(da.geometry=this.geometry,da.material=this.material,da.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pa.copy(this.boundingSphere),pa.applyMatrix4(n),e.ray.intersectsSphere(pa)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,or),Om.multiplyMatrices(n,or),da.matrixWorld=Om,da.raycast(e,pl);for(let a=0,o=pl.length;a<o;a++){let l=pl[a];l.instanceId=r,l.object=this,t.push(l)}pl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Ca(new Float32Array(3*this.instanceMatrix.count).fill(1),3)),t.toArray(this.instanceColor.array,3*e),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,16*e),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Aa(new Float32Array(s*this.count),s,this.count,1028,1015));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*e;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},ws=new Pn,L1=new he(.5,.5),fl=new P,ns=class{constructor(e=new cn,t=new cn,n=new cn,s=new cn,r=new cn,a=new cn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=2e3,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],_=r[12],y=r[13],M=r[14],x=r[15];if(s[0].setComponents(c-a,f-h,g-p,x-_).normalize(),s[1].setComponents(c+a,f+h,g+p,x+_).normalize(),s[2].setComponents(c+o,f+u,g+v,x+y).normalize(),s[3].setComponents(c-o,f-u,g-v,x-y).normalize(),n)s[4].setComponents(l,d,m,M).normalize(),s[5].setComponents(c-l,f-d,g-m,x-M).normalize();else if(s[4].setComponents(c-l,f-d,g-m,x-M).normalize(),t===2e3)s[5].setComponents(c+l,f+d,g+m,x+M).normalize();else{if(t!==2001)throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);s[5].setComponents(l,d,m,M).normalize()}return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ws.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ws.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ws)}intersectsSprite(e){ws.center.set(0,0,0);let t=L1.distanceTo(e.center);return ws.radius=.7071067811865476+t,ws.applyMatrix4(e.matrixWorld),this.intersectsSphere(ws)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(fl.x=s.normal.x>0?e.max.x:e.min.x,fl.y=s.normal.y>0?e.max.y:e.min.y,fl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},km=new ke,Ra=class i{constructor(){this.coordinateSystem=2e3,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];km.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new ns),n[s].setFromProjectionMatrix(km,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new ns),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Tu=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,n,s){let r=this.pool,a=this.list;this.index>=r.length&&r.push({start:-1,count:-1,z:-1,index:-1});let o=r[this.index];a.push(o),this.index++,o.start=e,o.count=t,o.z=n,o.index=s}reset(){this.list.length=0,this.index=0}},iR=new ke,sR=new We(1,1,1),rR=new ns,aR=new Ra,oR=new hn,lR=new Pn,cR=new P,hR=new P,uR=new P,dR=new P,pR=new Tu,fR=new Bt;var mR=new P,gR=new P,vR=new ke,_R=new es,yR=new Pn,xR=new P,SR=new P;var MR=new P,bR=new P;var wR=new ke,TR=new es,ER=new Pn,AR=new P;var Pa=class extends an{constructor(e=[],t=301,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ts=class extends an{constructor(e,t,n,s,r,a,o,l,c){super(e,t,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Ii=class extends an{constructor(e,t,n=1014,s,r,a,o=1003,l=1003,c,h=1026,u=1){if(h!==1026&&h!==1027)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super({width:e,height:t,depth:u},s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new pr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ia=class extends Ii{constructor(e,t=1014,n=301,s,r,a=1003,o=1003,l,c=1026){let h={width:e,height:e,depth:1},u=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},La=class extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},In=class i extends vt{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;function p(v,m,g,_,y,M,x,S,E,R,N){let C=M/E,X=x/R,B=M/2,F=x/2,z=S/2,k=E+1,U=R+1,O=0,W=0,J=new P;for(let $=0;$<U;$++){let ue=$*X-F;for(let G=0;G<k;G++){let ce=G*C-B;J[v]=ce*_,J[m]=ue*y,J[g]=z,c.push(J.x,J.y,J.z),J[v]=0,J[m]=0,J[g]=S>0?1:-1,h.push(J.x,J.y,J.z),u.push(G/E),u.push(1-$/R),O+=1}}for(let $=0;$<R;$++)for(let ue=0;ue<E;ue++){let G=d+ue+k*$,ce=d+ue+k*($+1),de=d+(ue+1)+k*($+1),ae=d+(ue+1)+k*$;l.push(G,ce,ae),l.push(ce,de,ae),W+=6}o.addGroup(f,W,N),f+=W,d+=O}p("z","y","x",-1,-1,n,t,e,a,r,0),p("z","y","x",1,-1,n,t,-e,a,r,1),p("x","z","y",1,1,e,n,t,s,a,2),p("x","z","y",1,-1,e,n,-t,s,a,3),p("x","y","z",1,-1,e,t,n,s,r,4),p("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}},Al=class i extends vt{constructor(e=1,t=1,n=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:e,height:t,capSegments:n,radialSegments:s,heightSegments:r},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],o=[],l=[],c=[],h=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=2*n+r,v=s+1,m=new P,g=new P;for(let _=0;_<=p;_++){let y=0,M=0,x=0,S=0;if(_<=n){let N=_/n,C=N*Math.PI/2;M=-h-e*Math.cos(C),x=e*Math.sin(C),S=-e*Math.cos(C),y=N*u}else if(_<=n+r){let N=(_-n)/r;M=N*t-h,x=e,S=0,y=u+N*d}else{let N=(_-n-r)/n,C=N*Math.PI/2;M=h+e*Math.sin(C),x=e*Math.cos(C),S=e*Math.sin(C),y=u+d+N*u}let E=Math.max(0,Math.min(1,y/f)),R=0;_===0?R=.5/s:_===p&&(R=-.5/s);for(let N=0;N<=s;N++){let C=N/s,X=C*Math.PI*2,B=Math.sin(X),F=Math.cos(X);g.x=-x*F,g.y=M,g.z=x*B,o.push(g.x,g.y,g.z),m.set(-x*F,S,x*B),m.normalize(),l.push(m.x,m.y,m.z),c.push(C+R,E)}if(_>0){let N=(_-1)*v;for(let C=0;C<s;C++){let X=N+C,B=N+C+1,F=_*v+C,z=_*v+C+1;a.push(X,B,F),a.push(B,z,F)}}}this.setIndex(a),this.setAttribute("position",new Pe(o,3)),this.setAttribute("normal",new Pe(l,3)),this.setAttribute("uv",new Pe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.height,e.capSegments,e.radialSegments,e.heightSegments)}},vr=class i extends vt{constructor(e=1,t=32,n=0,s=2*Math.PI){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],a=[],o=[],l=[],c=new P,h=new he;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=t;u++,d+=3){let f=n+u/t*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/e+1)/2,h.y=(a[d+1]/e+1)/2,l.push(h.x,h.y)}for(let u=1;u<=t;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("normal",new Pe(o,3)),this.setAttribute("uv",new Pe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ri=class i extends vt{constructor(e=1,t=1,n=1,s=32,r=1,a=!1,o=0,l=2*Math.PI){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,v=[],m=n/2,g=0;function _(y){let M=p,x=new he,S=new P,E=0,R=y===!0?e:t,N=y===!0?1:-1;for(let X=1;X<=s;X++)u.push(0,m*N,0),d.push(0,N,0),f.push(.5,.5),p++;let C=p;for(let X=0;X<=s;X++){let B=X/s*l+o,F=Math.cos(B),z=Math.sin(B);S.x=R*z,S.y=m*N,S.z=R*F,u.push(S.x,S.y,S.z),d.push(0,N,0),x.x=.5*F+.5,x.y=.5*z*N+.5,f.push(x.x,x.y),p++}for(let X=0;X<s;X++){let B=M+X,F=C+X;y===!0?h.push(F,F+1,B):h.push(F+1,F,B),E+=3}c.addGroup(g,E,y===!0?1:2),g+=E}(function(){let y=new P,M=new P,x=0,S=(t-e)/n;for(let E=0;E<=r;E++){let R=[],N=E/r,C=N*(t-e)+e;for(let X=0;X<=s;X++){let B=X/s,F=B*l+o,z=Math.sin(F),k=Math.cos(F);M.x=C*z,M.y=-N*n+m,M.z=C*k,u.push(M.x,M.y,M.z),y.set(z,S,k).normalize(),d.push(y.x,y.y,y.z),f.push(B,1-N),R.push(p++)}v.push(R)}for(let E=0;E<s;E++)for(let R=0;R<r;R++){let N=v[R][E],C=v[R+1][E],X=v[R+1][E+1],B=v[R][E+1];(e>0||R!==0)&&(h.push(N,C,B),x+=3),(t>0||R!==r-1)&&(h.push(C,X,B),x+=3)}c.addGroup(g,x,0),g+=x})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Cl=class i extends ri{constructor(e=1,t=1,n=32,s=1,r=!1,a=0,o=2*Math.PI){super(0,e,t,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},is=class i extends vt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};let r=[],a=[];function o(f,p,v,m){let g=m+1,_=[];for(let y=0;y<=g;y++){_[y]=[];let M=f.clone().lerp(v,y/g),x=p.clone().lerp(v,y/g),S=g-y;for(let E=0;E<=S;E++)_[y][E]=E===0&&y===g?M:M.clone().lerp(x,E/S)}for(let y=0;y<g;y++)for(let M=0;M<2*(g-y)-1;M++){let x=Math.floor(M/2);M%2==0?(l(_[y][x+1]),l(_[y+1][x]),l(_[y][x])):(l(_[y][x+1]),l(_[y+1][x+1]),l(_[y+1][x]))}}function l(f){r.push(f.x,f.y,f.z)}function c(f,p){let v=3*f;p.x=e[v+0],p.y=e[v+1],p.z=e[v+2]}function h(f,p,v,m){m<0&&f.x===1&&(a[p]=f.x-1),v.x===0&&v.z===0&&(a[p]=m/2/Math.PI+.5)}function u(f){return Math.atan2(f.z,-f.x)}function d(f){return Math.atan2(-f.y,Math.sqrt(f.x*f.x+f.z*f.z))}(function(f){let p=new P,v=new P,m=new P;for(let g=0;g<t.length;g+=3)c(t[g+0],p),c(t[g+1],v),c(t[g+2],m),o(p,v,m,f)})(s),(function(f){let p=new P;for(let v=0;v<r.length;v+=3)p.x=r[v+0],p.y=r[v+1],p.z=r[v+2],p.normalize().multiplyScalar(f),r[v+0]=p.x,r[v+1]=p.y,r[v+2]=p.z})(n),(function(){let f=new P;for(let p=0;p<r.length;p+=3){f.x=r[p+0],f.y=r[p+1],f.z=r[p+2];let v=u(f)/2/Math.PI+.5,m=d(f)/Math.PI+.5;a.push(v,1-m)}(function(){let p=new P,v=new P,m=new P,g=new P,_=new he,y=new he,M=new he;for(let x=0,S=0;x<r.length;x+=9,S+=6){p.set(r[x+0],r[x+1],r[x+2]),v.set(r[x+3],r[x+4],r[x+5]),m.set(r[x+6],r[x+7],r[x+8]),_.set(a[S+0],a[S+1]),y.set(a[S+2],a[S+3]),M.set(a[S+4],a[S+5]),g.copy(p).add(v).add(m).divideScalar(3);let E=u(g);h(_,S+0,p,E),h(y,S+2,v,E),h(M,S+4,m,E)}})(),(function(){for(let p=0;p<a.length;p+=6){let v=a[p+0],m=a[p+2],g=a[p+4],_=Math.max(v,m,g),y=Math.min(v,m,g);_>.9&&y<.1&&(v<.2&&(a[p+0]+=1),m<.2&&(a[p+2]+=1),g<.2&&(a[p+4]+=1))}})()})(),this.setAttribute("position",new Pe(r,3)),this.setAttribute("normal",new Pe(r.slice(),3)),this.setAttribute("uv",new Pe(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.vertices,e.indices,e.radius,e.detail)}},Rl=class i extends is{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,s=1/n;super([-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9],e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ml=new P,gl=new P,Su=new P,vl=new ti,Pl=class extends vt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let s=Math.pow(10,4),r=Math.cos(cr*t),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),d=new Map,f=[];for(let p=0;p<l;p+=3){a?(c[0]=a.getX(p),c[1]=a.getX(p+1),c[2]=a.getX(p+2)):(c[0]=p,c[1]=p+1,c[2]=p+2);let{a:v,b:m,c:g}=vl;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),g.fromBufferAttribute(o,c[2]),vl.getNormal(Su),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,u[0]!==u[1]&&u[1]!==u[2]&&u[2]!==u[0])for(let _=0;_<3;_++){let y=(_+1)%3,M=u[_],x=u[y],S=vl[h[_]],E=vl[h[y]],R=`${M}_${x}`,N=`${x}_${M}`,C=d.get(N);C?(Su.dot(C.normal)<=r&&(f.push(S.x,S.y,S.z),f.push(E.x,E.y,E.z)),d.set(N,null)):d.has(R)||d.set(R,{index0:c[_],index1:c[y],normal:Su.clone()})}}for(let p of d.values())if(p){let{index0:v,index1:m}=p;ml.fromBufferAttribute(o,v),gl.fromBufferAttribute(o,m),f.push(ml.x,ml.y,ml.z),f.push(gl.x,gl.y,gl.z)}this.setAttribute("position",new Pe(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}},Sn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){De("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,a;a=t||e*n[r-1];let o,l=0,c=r-1;for(;l<=c;)if(s=Math.floor(l+(c-l)/2),o=n[s]-a,o<0)l=s+1;else{if(!(o>0)){c=s;break}c=s-1}if(s=c,n[s]===a)return s/(r-1);let h=n[s];return(s+(a-h)/(n[s+1]-h))/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=t||(a.isVector2?new he:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new P,s=[],r=[],a=[],o=new P,l=new ke;for(let f=0;f<=e;f++){let p=f/e;s[f]=this.getTangentAt(p,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos($e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos($e(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},_r=class extends Sn{constructor(e=0,t=0,n=1,s=1,r=0,a=2*Math.PI,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(e,t=new he){let n=t,s=2*Math.PI,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(r=a?0:s),this.aClockwise!==!0||a||(r===s?r=-s:r-=s);let o=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Il=class extends _r{constructor(e,t,n,s,r,a){super(e,t,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Hd(){let i=0,e=0,t=0,n=0;function s(r,a,o,l){i=r,e=o,t=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r;return i+e*r+t*a+n*(a*r)}}}var Vm=new P,Gm=new P,Mu=new Hd,bu=new Hd,wu=new Hd,Ll=class extends Sn{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new P){let n=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e,o,l,c=Math.floor(a),h=a-c;this.closed?c+=c>0?0:(Math.floor(Math.abs(c)/r)+1)*r:h===0&&c===r-1&&(c=r-2,h=1),this.closed||c>0?o=s[(c-1)%r]:(Gm.subVectors(s[0],s[1]).add(s[0]),o=Gm);let u=s[c%r],d=s[(c+1)%r];if(this.closed||c+2<r?l=s[(c+2)%r]:(Vm.subVectors(s[r-1],s[r-2]).add(s[r-1]),l=Vm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(o.distanceToSquared(u),f),v=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(l),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),Mu.initNonuniformCatmullRom(o.x,u.x,d.x,l.x,p,v,m),bu.initNonuniformCatmullRom(o.y,u.y,d.y,l.y,p,v,m),wu.initNonuniformCatmullRom(o.z,u.z,d.z,l.z,p,v,m)}else this.curveType==="catmullrom"&&(Mu.initCatmullRom(o.x,u.x,d.x,l.x,this.tension),bu.initCatmullRom(o.y,u.y,d.y,l.y,this.tension),wu.initCatmullRom(o.z,u.z,d.z,l.z,this.tension));return n.set(Mu.calc(h),bu.calc(h),wu.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new P().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Hm(i,e,t,n,s){let r=.5*(n-e),a=.5*(s-t),o=i*i;return(2*t-2*n+r+a)*(i*o)+(-3*t+3*n-2*r-a)*o+r*i+t}function N1(i,e){let t=1-i;return t*t*e}function D1(i,e){return 2*(1-i)*i*e}function F1(i,e){return i*i*e}function va(i,e,t,n){return N1(i,e)+D1(i,t)+F1(i,n)}function B1(i,e){let t=1-i;return t*t*t*e}function U1(i,e){let t=1-i;return 3*t*t*i*e}function O1(i,e){return 3*(1-i)*i*i*e}function z1(i,e){return i*i*i*e}function _a(i,e,t,n,s){return B1(i,e)+U1(i,t)+O1(i,n)+z1(i,s)}var Na=class extends Sn{constructor(e=new he,t=new he,n=new he,s=new he){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,s.x,r.x,a.x,o.x),_a(e,s.y,r.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Nl=class extends Sn{constructor(e=new P,t=new P,n=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(_a(e,s.x,r.x,a.x,o.x),_a(e,s.y,r.y,a.y,o.y),_a(e,s.z,r.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends Sn{constructor(e=new he,t=new he){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new he){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new he){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Dl=class extends Sn{constructor(e=new P,t=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new P){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new P){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Fa=class extends Sn{constructor(e=new he,t=new he,n=new he){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new he){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ba=class extends Sn{constructor(e=new P,t=new P,n=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new P){let n=t,s=this.v0,r=this.v1,a=this.v2;return n.set(va(e,s.x,r.x,a.x),va(e,s.y,r.y,a.y),va(e,s.z,r.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ua=class extends Sn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new he){let n=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Hm(o,l.x,c.x,h.x,u.x),Hm(o,l.y,c.y,h.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new he().fromArray(s))}return this}},Fl=Object.freeze({__proto__:null,ArcCurve:Il,CatmullRomCurve3:Ll,CubicBezierCurve:Na,CubicBezierCurve3:Nl,EllipseCurve:_r,LineCurve:Da,LineCurve3:Dl,QuadraticBezierCurve:Fa,QuadraticBezierCurve3:Ba,SplineCurve:Ua}),Bl=class extends Sn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Fl[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?2*e:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(t.push(h),n=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Fl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Oa=class extends Bl{constructor(e){super(),this.type="Path",this.currentPoint=new he,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Da(this.currentPoint.clone(),new he(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Fa(this.currentPoint.clone(),new he(e,t),new he(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,a){let o=new Na(this.currentPoint.clone(),new he(e,t),new he(n,s),new he(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ua(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+o,t+l,n,s,r,a),this}absarc(e,t,n,s,r,a){return this.absellipse(e,t,n,n,s,r,a),this}ellipse(e,t,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+c,t+h,n,s,r,a,o,l),this}absellipse(e,t,n,s,r,a,o,l){let c=new _r(e,t,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Es=class extends Oa{constructor(e){super(e),this.uuid=Di(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Oa().fromJSON(s))}return this}};function k1(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=$g(i,0,s,t,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=q1(i,e,r,t)),i.length>80*t){o=i[0],l=i[1];let h=o,u=l;for(let d=t;d<s;d+=t){let f=i[d],p=i[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return za(r,a,t,o,l,c,0),a}function $g(i,e,t,n,s){let r;if(s===nS(i,e,t,n)>0)for(let a=e;a<t;a+=n)r=Wm(a/n|0,i[a],i[a+1],r);else for(let a=t-n;a>=e;a-=n)r=Wm(a/n|0,i[a],i[a+1],r);return r&&yr(r,r.next)&&(Va(r),r=r.next),r}function As(i,e){if(!i)return i;e||(e=i);let t,n=i;do if(t=!1,n.steiner||!yr(n,n.next)&&Tt(n.prev,n,n.next)!==0)n=n.next;else{if(Va(n),n=e=n.prev,n===n.next)break;t=!0}while(t||n!==e);return e}function za(i,e,t,n,s,r,a){if(!i)return;!a&&r&&Z1(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?G1(i,n,s,r):V1(i))e.push(l.i,i.i,c.i),Va(i),i=c.next,o=c.next;else if((i=c)===o){a?a===1?za(i=H1(As(i),e),e,t,n,s,r,2):a===2&&W1(i,e,t,n,s,r):za(As(i),e,t,n,s,r,1);break}}}function V1(i){let e=i.prev,t=i,n=i.next;if(Tt(e,t,n)>=0)return!1;let s=e.x,r=t.x,a=n.x,o=e.y,l=t.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=n.next;for(;p!==e;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&fa(s,o,r,l,a,c,p.x,p.y)&&Tt(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function G1(i,e,t,n){let s=i.prev,r=i,a=i.next;if(Tt(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),v=Math.max(o,l,c),m=Math.max(h,u,d),g=Eu(f,p,e,t,n),_=Eu(v,m,e,t,n),y=i.prevZ,M=i.nextZ;for(;y&&y.z>=g&&M&&M.z<=_;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&fa(o,h,l,u,c,d,y.x,y.y)&&Tt(y.prev,y,y.next)>=0||(y=y.prevZ,M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&fa(o,h,l,u,c,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;y&&y.z>=g;){if(y.x>=f&&y.x<=v&&y.y>=p&&y.y<=m&&y!==s&&y!==a&&fa(o,h,l,u,c,d,y.x,y.y)&&Tt(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;M&&M.z<=_;){if(M.x>=f&&M.x<=v&&M.y>=p&&M.y<=m&&M!==s&&M!==a&&fa(o,h,l,u,c,d,M.x,M.y)&&Tt(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function H1(i,e){let t=i;do{let n=t.prev,s=t.next.next;!yr(n,s)&&Jg(n,t,t.next,s)&&ka(n,s)&&ka(s,n)&&(e.push(n.i,t.i,s.i),Va(t),Va(t.next),t=i=s),t=t.next}while(t!==i);return As(t)}function W1(i,e,t,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Q1(a,o)){let l=Kg(a,o);return a=As(a,a.next),l=As(l,l.next),za(a,e,t,n,s,r,0),void za(l,e,t,n,s,r,0)}o=o.next}a=a.next}while(a!==i)}function q1(i,e,t,n){let s=[];for(let r=0,a=e.length;r<a;r++){let o=$g(i,e[r]*n,r<a-1?e[r+1]*n:i.length,n,!1);o===o.next&&(o.steiner=!0),s.push(K1(o))}s.sort(X1);for(let r=0;r<s.length;r++)t=j1(s[r],t);return t}function X1(i,e){let t=i.x-e.x;return t===0&&(t=i.y-e.y,t===0)&&(t=(i.next.y-i.y)/(i.next.x-i.x)-(e.next.y-e.y)/(e.next.x-e.x)),t}function j1(i,e){let t=Y1(i,e);if(!t)return e;let n=Kg(t,i);return As(n,n.next),As(t,t.next)}function Y1(i,e){let t=e,n=i.x,s=i.y,r,a=-1/0;if(yr(i,t))return t;do{if(yr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let u=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(u<=n&&u>a&&(a=u,r=t.x<t.next.x?t:t.next,u===n))return r}t=t.next}while(t!==e);if(!r)return null;let o=r,l=r.x,c=r.y,h=1/0;t=r;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Zg(s<c?n:a,s,l,c,s<c?a:n,s,t.x,t.y)){let u=Math.abs(s-t.y)/(n-t.x);ka(t,i)&&(u<h||u===h&&(t.x>r.x||t.x===r.x&&$1(r,t)))&&(r=t,h=u)}t=t.next}while(t!==o);return r}function $1(i,e){return Tt(i.prev,i,e.prev)<0&&Tt(e.next,i,i.next)<0}function Z1(i,e,t,n){let s=i;do s.z===0&&(s.z=Eu(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,J1(s)}function J1(i){let e,t=1;do{let n,s=i;i=null;let r=null;for(e=0;s;){e++;let a=s,o=0;for(let c=0;c<t&&(o++,a=a.nextZ,a);c++);let l=t;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||s.z<=a.z)?(n=s,s=s.nextZ,o--):(n=a,a=a.nextZ,l--),r?r.nextZ=n:i=n,n.prevZ=r,r=n;s=a}r.nextZ=null,t*=2}while(e>1);return i}function Eu(i,e,t,n,s){return(i=1431655765&((i=858993459&((i=252645135&((i=16711935&((i=(i-t)*s|0)|i<<8))|i<<4))|i<<2))|i<<1))|(e=1431655765&((e=858993459&((e=252645135&((e=16711935&((e=(e-n)*s|0)|e<<8))|e<<4))|e<<2))|e<<1))<<1}function K1(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Zg(i,e,t,n,s,r,a,o){return(s-a)*(e-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(n-o)}function fa(i,e,t,n,s,r,a,o){return!(i===a&&e===o)&&Zg(i,e,t,n,s,r,a,o)}function Q1(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!eS(i,e)&&(ka(i,e)&&ka(e,i)&&tS(i,e)&&(Tt(i.prev,i,e.prev)||Tt(i,e.prev,e))||yr(i,e)&&Tt(i.prev,i,i.next)>0&&Tt(e.prev,e,e.next)>0)}function Tt(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function yr(i,e){return i.x===e.x&&i.y===e.y}function Jg(i,e,t,n){let s=yl(Tt(i,e,t)),r=yl(Tt(i,e,n)),a=yl(Tt(t,n,i)),o=yl(Tt(t,n,e));return s!==r&&a!==o||!(s!==0||!_l(i,t,e))||!(r!==0||!_l(i,n,e))||!(a!==0||!_l(t,i,n))||!(o!==0||!_l(t,e,n))}function _l(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function yl(i){return i>0?1:i<0?-1:0}function eS(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Jg(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function ka(i,e){return Tt(i.prev,i,i.next)<0?Tt(i,e,i.next)>=0&&Tt(i,i.prev,e)>=0:Tt(i,e,i.prev)<0||Tt(i,i.next,e)<0}function tS(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Kg(i,e){let t=Au(i.i,i.x,i.y),n=Au(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Wm(i,e,t,n){let s=Au(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Va(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Au(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function nS(i,e,t,n){let s=0;for(let r=e,a=t-n;r<t;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var Cu=class{static triangulate(e,t,n=2){return k1(e,t,n)}},ii=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return .5*n}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];qm(e),Xm(n,e);let a=e.length;t.forEach(qm);for(let l=0;l<t.length;l++)s.push(a),a+=t[l].length,Xm(n,t[l]);let o=Cu.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function qm(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Xm(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var xr=class i extends vt{constructor(e=new Es([new he(.5,.5),new he(-.5,.5),new he(-.5,-.5),new he(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let o=0,l=e.length;o<l;o++)a(e[o]);function a(o){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,u=t.depth!==void 0?t.depth:1,d=t.bevelEnabled===void 0||t.bevelEnabled,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,g=t.extrudePath,_=t.UVGenerator!==void 0?t.UVGenerator:iS,y,M,x,S,E,R=!1;if(g){y=g.getSpacedPoints(h),R=!0,d=!1;let Y=!!g.isCatmullRomCurve3&&g.closed;M=g.computeFrenetFrames(h,Y),x=new P,S=new P,E=new P}d||(m=0,f=0,p=0,v=0);let N=o.extractPoints(c),C=N.shape,X=N.holes;if(!ii.isClockWise(C)){C=C.reverse();for(let Y=0,ie=X.length;Y<ie;Y++){let I=X[Y];ii.isClockWise(I)&&(X[Y]=I.reverse())}}function B(Y){let ie=10000000000000001e-36,I=Y[0];for(let ee=1;ee<=Y.length;ee++){let T=ee%Y.length,b=Y[T],L=b.x-I.x,j=b.y-I.y,q=L*L+j*j,K=Math.max(Math.abs(b.x),Math.abs(b.y),Math.abs(I.x),Math.abs(I.y));q<=ie*K*K?(Y.splice(T,1),ee--):I=b}}B(C),X.forEach(B);let F=X.length,z=C;for(let Y=0;Y<F;Y++){let ie=X[Y];C=C.concat(ie)}function k(Y,ie,I){return ie||Fe("ExtrudeGeometry: vec does not exist"),Y.clone().addScaledVector(ie,I)}let U=C.length;function O(Y,ie,I){let ee,T,b,L=Y.x-ie.x,j=Y.y-ie.y,q=I.x-Y.x,K=I.y-Y.y,re=L*L+j*j,D=L*K-j*q;if(Math.abs(D)>Number.EPSILON){let se=Math.sqrt(re),ge=Math.sqrt(q*q+K*K),Se=ie.x-j/se,le=ie.y+L/se,Ge=((I.x-K/ge-Se)*K-(I.y+q/ge-le)*q)/(L*K-j*q);ee=Se+L*Ge-Y.x,T=le+j*Ge-Y.y;let be=ee*ee+T*T;if(be<=2)return new he(ee,T);b=Math.sqrt(be/2)}else{let se=!1;L>Number.EPSILON?q>Number.EPSILON&&(se=!0):L<-Number.EPSILON?q<-Number.EPSILON&&(se=!0):Math.sign(j)===Math.sign(K)&&(se=!0),se?(ee=-j,T=L,b=Math.sqrt(re)):(ee=L,T=j,b=Math.sqrt(re/2))}return new he(ee/b,T/b)}let W=[];for(let Y=0,ie=z.length,I=ie-1,ee=Y+1;Y<ie;Y++,I++,ee++)I===ie&&(I=0),ee===ie&&(ee=0),W[Y]=O(z[Y],z[I],z[ee]);let J=[],$,ue,G=W.concat();for(let Y=0,ie=F;Y<ie;Y++){let I=X[Y];$=[];for(let ee=0,T=I.length,b=T-1,L=ee+1;ee<T;ee++,b++,L++)b===T&&(b=0),L===T&&(L=0),$[ee]=O(I[ee],I[b],I[L]);J.push($),G=G.concat($)}if(m===0)ue=ii.triangulateShape(z,X);else{let Y=[],ie=[];for(let I=0;I<m;I++){let ee=I/m,T=f*Math.cos(ee*Math.PI/2),b=p*Math.sin(ee*Math.PI/2)+v;for(let L=0,j=z.length;L<j;L++){let q=k(z[L],W[L],b);fe(q.x,q.y,-T),ee===0&&Y.push(q)}for(let L=0,j=F;L<j;L++){let q=X[L];$=J[L];let K=[];for(let re=0,D=q.length;re<D;re++){let se=k(q[re],$[re],b);fe(se.x,se.y,-T),ee===0&&K.push(se)}ee===0&&ie.push(K)}}ue=ii.triangulateShape(Y,ie)}let ce=ue.length,de=p+v;for(let Y=0;Y<U;Y++){let ie=d?k(C[Y],G[Y],de):C[Y];R?(S.copy(M.normals[0]).multiplyScalar(ie.x),x.copy(M.binormals[0]).multiplyScalar(ie.y),E.copy(y[0]).add(S).add(x),fe(E.x,E.y,E.z)):fe(ie.x,ie.y,0)}for(let Y=1;Y<=h;Y++)for(let ie=0;ie<U;ie++){let I=d?k(C[ie],G[ie],de):C[ie];R?(S.copy(M.normals[Y]).multiplyScalar(I.x),x.copy(M.binormals[Y]).multiplyScalar(I.y),E.copy(y[Y]).add(S).add(x),fe(E.x,E.y,E.z)):fe(I.x,I.y,u/h*Y)}for(let Y=m-1;Y>=0;Y--){let ie=Y/m,I=f*Math.cos(ie*Math.PI/2),ee=p*Math.sin(ie*Math.PI/2)+v;for(let T=0,b=z.length;T<b;T++){let L=k(z[T],W[T],ee);fe(L.x,L.y,u+I)}for(let T=0,b=X.length;T<b;T++){let L=X[T];$=J[T];for(let j=0,q=L.length;j<q;j++){let K=k(L[j],$[j],ee);R?fe(K.x,K.y+y[h-1].y,y[h-1].x+I):fe(K.x,K.y,u+I)}}}function ae(Y,ie){let I=Y.length;for(;--I>=0;){let ee=I,T=I-1;T<0&&(T=Y.length-1);for(let b=0,L=h+2*m;b<L;b++){let j=U*b,q=U*(b+1);ye(ie+ee+j,ie+T+j,ie+T+q,ie+ee+q)}}}function fe(Y,ie,I){l.push(Y),l.push(ie),l.push(I)}function oe(Y,ie,I){ve(Y),ve(ie),ve(I);let ee=s.length/3,T=_.generateTopUV(n,s,ee-3,ee-2,ee-1);te(T[0]),te(T[1]),te(T[2])}function ye(Y,ie,I,ee){ve(Y),ve(ie),ve(ee),ve(ie),ve(I),ve(ee);let T=s.length/3,b=_.generateSideWallUV(n,s,T-6,T-3,T-2,T-1);te(b[0]),te(b[1]),te(b[3]),te(b[1]),te(b[2]),te(b[3])}function ve(Y){s.push(l[3*Y+0]),s.push(l[3*Y+1]),s.push(l[3*Y+2])}function te(Y){r.push(Y.x),r.push(Y.y)}(function(){let Y=s.length/3;if(d){let ie=0,I=U*ie;for(let ee=0;ee<ce;ee++){let T=ue[ee];oe(T[2]+I,T[1]+I,T[0]+I)}ie=h+2*m,I=U*ie;for(let ee=0;ee<ce;ee++){let T=ue[ee];oe(T[0]+I,T[1]+I,T[2]+I)}}else{for(let ie=0;ie<ce;ie++){let I=ue[ie];oe(I[2],I[1],I[0])}for(let ie=0;ie<ce;ie++){let I=ue[ie];oe(I[0]+U*h,I[1]+U*h,I[2]+U*h)}}n.addGroup(Y,s.length/3-Y,0)})(),(function(){let Y=s.length/3,ie=0;ae(z,ie),ie+=z.length;for(let I=0,ee=X.length;I<ee;I++){let T=X[I];ae(T,ie),ie+=T.length}n.addGroup(Y,s.length/3-Y,1)})()}this.setAttribute("position",new Pe(s,3)),this.setAttribute("uv",new Pe(r,2)),this.computeVertexNormals()}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return sS(this.parameters.shapes,this.parameters.options,e)}static fromJSON(e,t){let n=[];for(let r=0,a=e.shapes.length;r<a;r++){let o=t[e.shapes[r]];n.push(o)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Fl[s.type]().fromJSON(s)),new i(n,e.options)}},iS={generateTopUV:function(i,e,t,n,s){let r=e[3*t],a=e[3*t+1],o=e[3*n],l=e[3*n+1],c=e[3*s],h=e[3*s+1];return[new he(r,a),new he(o,l),new he(c,h)]},generateSideWallUV:function(i,e,t,n,s,r){let a=e[3*t],o=e[3*t+1],l=e[3*t+2],c=e[3*n],h=e[3*n+1],u=e[3*n+2],d=e[3*s],f=e[3*s+1],p=e[3*s+2],v=e[3*r],m=e[3*r+1],g=e[3*r+2];return Math.abs(o-h)<Math.abs(a-c)?[new he(a,1-l),new he(c,1-u),new he(d,1-p),new he(v,1-g)]:[new he(o,1-l),new he(h,1-u),new he(f,1-p),new he(m,1-g)]}};function sS(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Ul=class i extends is{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2;super([-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Ol=class i extends vt{constructor(e=[new he(0,-.5),new he(.5,0),new he(0,.5)],t=12,n=0,s=2*Math.PI){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=$e(s,0,2*Math.PI);let r=[],a=[],o=[],l=[],c=[],h=1/t,u=new P,d=new he,f=new P,p=new P,v=new P,m=0,g=0;for(let _=0;_<=e.length-1;_++)switch(_){case 0:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=1*g,f.y=-m,f.z=0*g,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:m=e[_+1].x-e[_].x,g=e[_+1].y-e[_].y,f.x=1*g,f.y=-m,f.z=0*g,p.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(p)}for(let _=0;_<=t;_++){let y=n+_*h*s,M=Math.sin(y),x=Math.cos(y);for(let S=0;S<=e.length-1;S++){u.x=e[S].x*M,u.y=e[S].y,u.z=e[S].x*x,a.push(u.x,u.y,u.z),d.x=_/t,d.y=S/(e.length-1),o.push(d.x,d.y);let E=l[3*S+0]*M,R=l[3*S+1],N=l[3*S+0]*x;c.push(E,R,N)}}for(let _=0;_<t;_++)for(let y=0;y<e.length-1;y++){let M=y+_*e.length,x=M,S=M+e.length,E=M+e.length+1,R=M+1;r.push(x,S,R),r.push(E,R,S)}this.setIndex(r),this.setAttribute("position",new Pe(a,3)),this.setAttribute("uv",new Pe(o,2)),this.setAttribute("normal",new Pe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}},zl=class i extends is{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},ai=class i extends vt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=e/o,d=t/l,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let y=0;y<c;y++){let M=y*u-r;p.push(M,-_,0),v.push(0,0,1),m.push(y/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let y=_+c*g,M=_+c*(g+1),x=_+1+c*(g+1),S=_+1+c*g;f.push(y,M,S),f.push(M,x,S)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},kl=class i extends vt{constructor(e=.5,t=1,n=32,s=1,r=0,a=2*Math.PI){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n);let o=[],l=[],c=[],h=[],u=e,d=(t-e)/(s=Math.max(1,s)),f=new P,p=new he;for(let v=0;v<=s;v++){for(let m=0;m<=n;m++){let g=r+m/n*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,h.push(p.x,p.y)}u+=d}for(let v=0;v<s;v++){let m=v*(n+1);for(let g=0;g<n;g++){let _=g+m,y=_,M=_+n+1,x=_+n+2,S=_+1;o.push(y,M,S),o.push(M,x,S)}}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}},Vl=class i extends vt{constructor(e=new Es([new he(0,.5),new he(-.5,-.5),new he(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],a=[],o=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let h=0;h<e.length;h++)c(e[h]),this.addGroup(o,l,h),o+=l,l=0;function c(h){let u=s.length/3,d=h.extractPoints(t),f=d.shape,p=d.holes;ii.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,g=p.length;m<g;m++){let _=p[m];ii.isClockWise(_)===!0&&(p[m]=_.reverse())}let v=ii.triangulateShape(f,p);for(let m=0,g=p.length;m<g;m++){let _=p[m];f=f.concat(_)}for(let m=0,g=f.length;m<g;m++){let _=f[m];s.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let m=0,g=v.length;m<g;m++){let _=v[m],y=_[0]+u,M=_[1]+u,x=_[2]+u;n.push(y,M,x),l+=3}}this.setIndex(n),this.setAttribute("position",new Pe(s,3)),this.setAttribute("normal",new Pe(r,3)),this.setAttribute("uv",new Pe(a,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return rS(this.parameters.shapes,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let a=t[e.shapes[s]];n.push(a)}return new i(n,e.curveSegments)}};function rS(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Sr=class i extends vt{constructor(e=1,t=32,n=16,s=0,r=2*Math.PI,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,f=[],p=[],v=[],m=[];for(let g=0;g<=n;g++){let _=[],y=g/n,M=a+y*o,x=e*Math.cos(M),S=Math.sqrt(e*e-x*x),E=0;g===0&&a===0?E=.5/t:g===n&&l===Math.PI&&(E=-.5/t);for(let R=0;R<=t;R++){let N=R/t,C=s+N*r;u.x=-S*Math.cos(C),u.y=x,u.z=S*Math.sin(C),p.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(N+E,1-y),_.push(c++)}h.push(_)}for(let g=0;g<n;g++)for(let _=0;_<t;_++){let y=h[g][_+1],M=h[g][_],x=h[g+1][_],S=h[g+1][_+1];(g!==0||a>0)&&f.push(y,M,S),(g!==n-1||l<Math.PI)&&f.push(M,x,S)}this.setIndex(f),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(v,3)),this.setAttribute("uv",new Pe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},Gl=class i extends is{constructor(e=1,t=0){super([1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],[2,1,0,0,3,2,1,3,0,2,3,1],e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new i(e.radius,e.detail)}},Mr=class i extends vt{constructor(e=1,t=.4,n=12,s=48,r=2*Math.PI,a=0,o=2*Math.PI){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},n=Math.floor(n),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new P,f=new P,p=new P;for(let v=0;v<=n;v++){let m=a+v/n*o;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(_),f.y=(e+t*Math.cos(m))*Math.sin(_),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(v/n)}}for(let v=1;v<=n;v++)for(let m=1;m<=s;m++){let g=(s+1)*v+m-1,_=(s+1)*(v-1)+m-1,y=(s+1)*(v-1)+m,M=(s+1)*v+m;l.push(g,_,M),l.push(_,y,M)}this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}},Hl=class i extends vt{constructor(e=1,t=.4,n=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:e,tube:t,tubularSegments:n,radialSegments:s,p:r,q:a},n=Math.floor(n),s=Math.floor(s);let o=[],l=[],c=[],h=[],u=new P,d=new P,f=new P,p=new P,v=new P,m=new P,g=new P;for(let y=0;y<=n;++y){let M=y/n*r*Math.PI*2;_(M,r,a,e,f),_(M+.01,r,a,e,p),m.subVectors(p,f),g.addVectors(p,f),v.crossVectors(m,g),g.crossVectors(v,m),v.normalize(),g.normalize();for(let x=0;x<=s;++x){let S=x/s*Math.PI*2,E=-t*Math.cos(S),R=t*Math.sin(S);u.x=f.x+(E*g.x+R*v.x),u.y=f.y+(E*g.y+R*v.y),u.z=f.z+(E*g.z+R*v.z),l.push(u.x,u.y,u.z),d.subVectors(u,f).normalize(),c.push(d.x,d.y,d.z),h.push(y/n),h.push(x/s)}}for(let y=1;y<=n;y++)for(let M=1;M<=s;M++){let x=(s+1)*(y-1)+(M-1),S=(s+1)*y+(M-1),E=(s+1)*y+M,R=(s+1)*(y-1)+M;o.push(x,S,R),o.push(S,E,R)}function _(y,M,x,S,E){let R=Math.cos(y),N=Math.sin(y),C=x/M*y,X=Math.cos(C);E.x=S*(2+X)*.5*R,E.y=S*(2+X)*N*.5,E.z=S*Math.sin(C)*.5}this.setIndex(o),this.setAttribute("position",new Pe(l,3)),this.setAttribute("normal",new Pe(c,3)),this.setAttribute("uv",new Pe(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.tubularSegments,e.radialSegments,e.p,e.q)}},Wl=class i extends vt{constructor(e=new Ba(new P(-1,-1,0),new P(-1,1,0),new P(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let a=e.computeFrenetFrames(t,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new P,l=new P,c=new he,h=new P,u=[],d=[],f=[],p=[];function v(m){h=e.getPointAt(m/t,h);let g=a.normals[m],_=a.binormals[m];for(let y=0;y<=s;y++){let M=y/s*Math.PI*2,x=Math.sin(M),S=-Math.cos(M);l.x=S*g.x+x*_.x,l.y=S*g.y+x*_.y,l.z=S*g.z+x*_.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}(function(){for(let m=0;m<t;m++)v(m);v(r===!1?t:0),(function(){for(let m=0;m<=t;m++)for(let g=0;g<=s;g++)c.x=m/t,c.y=g/s,f.push(c.x,c.y)})(),(function(){for(let m=1;m<=t;m++)for(let g=1;g<=s;g++){let _=(s+1)*(m-1)+(g-1),y=(s+1)*m+(g-1),M=(s+1)*m+g,x=(s+1)*(m-1)+g;p.push(_,y,x),p.push(y,M,x)}})()})(),this.setIndex(p),this.setAttribute("position",new Pe(u,3)),this.setAttribute("normal",new Pe(d,3)),this.setAttribute("uv",new Pe(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Fl[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}},ql=class extends vt{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,s=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,l=e.groups;l.length===0&&(l=[{start:0,count:o.count,materialIndex:0}]);for(let c=0,h=l.length;c<h;++c){let u=l[c],d=u.start;for(let f=d,p=d+u.count;f<p;f+=3)for(let v=0;v<3;v++){let m=o.getX(f+v),g=o.getX(f+(v+1)%3);s.fromBufferAttribute(a,m),r.fromBufferAttribute(a,g),jm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,l=a.count/3;o<l;o++)for(let c=0;c<3;c++){let h=3*o+c,u=3*o+(c+1)%3;s.fromBufferAttribute(a,h),r.fromBufferAttribute(a,u),jm(s,r,n)===!0&&(t.push(s.x,s.y,s.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new Pe(t,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function jm(i,e,t){let n=`${i.x},${i.y},${i.z}-${e.x},${e.y},${e.z}`,s=`${e.x},${e.y},${e.z}-${i.x},${i.y},${i.z}`;return t.has(n)!==!0&&t.has(s)!==!0&&(t.add(n),t.add(s),!0)}var CR=Object.freeze({__proto__:null,BoxGeometry:In,CapsuleGeometry:Al,CircleGeometry:vr,ConeGeometry:Cl,CylinderGeometry:ri,DodecahedronGeometry:Rl,EdgesGeometry:Pl,ExtrudeGeometry:xr,IcosahedronGeometry:Ul,LatheGeometry:Ol,OctahedronGeometry:zl,PlaneGeometry:ai,PolyhedronGeometry:is,RingGeometry:kl,ShapeGeometry:Vl,SphereGeometry:Sr,TetrahedronGeometry:Gl,TorusGeometry:Mr,TorusKnotGeometry:Hl,TubeGeometry:Wl,WireframeGeometry:ql});function Ns(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Ym(s))s.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Ym(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Kt(i){let e={};for(let t=0;t<i.length;t++){let n=Ns(i[t]);for(let s in n)e[s]=n[s]}return e}function Ym(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function aS(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Wd(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var Qg={clone:Ns,merge:Kt},oS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oi=class extends Pi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oS,this.fragmentShader=lS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ns(e.uniforms),this.uniformsGroups=aS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new We().setHex(s.value);break;case"v2":this.uniforms[n].value=new he().fromArray(s.value);break;case"v3":this.uniforms[n].value=new P().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Oe().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ke().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Xl=class extends oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var jl=class extends Pi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Yl=class extends Pi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Hn=class extends Pi{constructor(e){super(),this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new We(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new he(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={MATCAP:""},this.color.copy(e.color),this.matcap=e.matcap,this.map=e.map,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.alphaMap=e.alphaMap,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this.fog=e.fog,this}};function lr(i,e){return i&&i.constructor!==e?typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i):i}function xl(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ss=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$l=class extends ss{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case 2401:r=e,o=2*t-n;break;case 2402:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case 2401:a=e,l=2*n-t;break;case 2402:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=.5*(n-t),h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(s-t),v=p*p,m=v*p,g=-d*m+2*d*v-d*p,_=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*p+1,y=(-1-f)*m+(1.5+f)*v+.5*p,M=f*m-f*v;for(let x=0;x!==o;++x)r[x]=g*a[h+x]+_*a[c+x]+y*a[l+x]+M*a[u+x];return r}},Zl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Jl=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Kl=class extends ss{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(n-t)/(s-t),v=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*v+a[l+m]*p;return r}let d=2*o,f=e-1;for(let p=0;p!==o;++p){let v=a[c+p],m=a[l+p],g=f*d+2*p,_=u[g],y=u[g+1],M=e*d+2*p,x=h[M],S=h[M+1],E=hS(n,t,_,x,s);r[p]=e0(E,v,y,S,m)}return r}};function e0(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function cS(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function hS(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=e0(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=cS(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var vn=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=lr(t,this.TimeBufferType),this.values=lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:lr(e.times,Array),values:lr(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),xl(e.settings)&&(n.settings={inTangents:lr(e.settings.inTangents,Array),outTangents:lr(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Jl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Zl(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new $l(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Kl(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case 2300:t=this.InterpolantFactoryMethodDiscrete;break;case 2301:t=this.InterpolantFactoryMethodLinear;break;case 2302:t=this.InterpolantFactoryMethodSmooth;break;case 2303:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0){if(e===this.DefaultInterpolation)throw new Error(n);this.setInterpolation(this.DefaultInterpolation)}return De("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302;case this.InterpolantFactoryMethodBezier:return 2303}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;xl(this.settings)&&($m(this.settings.inTangents,e),$m(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;xl(this.settings)&&(Zm(this.settings.inTangents,e),Zm(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Fe("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Fe("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Fe("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){Fe("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&Jx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Fe("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===2302,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o];if(c!==e[o+1]&&(o!==1||c!==e[0]))if(s)l=!0;else{let h=o*n,u=h-n,d=h+n;for(let f=0;f!==n;++f){let p=t[h+f];if(p!==t[u+f]||p!==t[d+f]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let h=o*n,u=a*n;for(let d=0;d!==n;++d)t[u+d]=t[h+d]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,xl(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function $m(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zm(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}vn.prototype.ValueTypeName="",vn.prototype.TimeBufferType=Float32Array,vn.prototype.ValueBufferType=Float32Array,vn.prototype.DefaultInterpolation=2301;var Ki=class extends vn{constructor(e,t,n){super(e,t,n)}};Ki.prototype.ValueTypeName="bool",Ki.prototype.ValueBufferType=Array,Ki.prototype.DefaultInterpolation=2300,Ki.prototype.InterpolantFactoryMethodLinear=void 0,Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Ql=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};Ql.prototype.ValueTypeName="color";var ec=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};ec.prototype.ValueTypeName="number";var tc=class extends ss{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)Pt.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ga=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new tc(this.times,this.values,this.getValueSize(),e)}};Ga.prototype.ValueTypeName="quaternion",Ga.prototype.InterpolantFactoryMethodSmooth=void 0;var Qi=class extends vn{constructor(e,t,n){super(e,t,n)}};Qi.prototype.ValueTypeName="string",Qi.prototype.ValueBufferType=Array,Qi.prototype.DefaultInterpolation=2300,Qi.prototype.InterpolantFactoryMethodLinear=void 0,Qi.prototype.InterpolantFactoryMethodSmooth=void 0;var nc=class extends vn{constructor(e,t,n,s){super(e,t,n,s)}};nc.prototype.ValueTypeName="vector";var ic=class{constructor(e,t,n){let s=this,r,a=!1,o=0,l=0,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){l++,a===!1&&s.onStart!==void 0&&s.onStart(h,o,l),a=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),r?r(h):h},this.setURLModifier=function(h){return r=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},t0=new ic,sc=class{constructor(e){this.manager=e!==void 0?e:t0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};sc.DEFAULT_MATERIAL_NAME="__DEFAULT";var RR=new ke,PR=new P,IR=new P;var Sl=new P,Ml=new Pt,ei=new P,br=class extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=2e3,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Sl,Ml,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Sl,Ml,ei),ei.x===1&&ei.y===1&&ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Sl,Ml,ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new P,Jm=new he,Km=new he,rn=class extends br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=2*dr*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(.5*cr*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return 2*dr*Math.atan(Math.tan(.5*cr*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-e/Ji.z)}getViewSize(e,t){return this.getViewBounds(e,Jm,Km),t.subVectors(Km,Jm)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(.5*cr*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var rc=class extends br{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var LR=new ke,NR=new ke,DR=new ke;var wr=class extends _n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new rn(-90,1,e,t);s.layers=this.layers,this.add(s);let r=new rn(-90,1,e,t);r.layers=this.layers,this.add(r);let a=new rn(-90,1,e,t);a.layers=this.layers,this.add(a);let o=new rn(-90,1,e,t);o.layers=this.layers,this.add(o);let l=new rn(-90,1,e,t);l.layers=this.layers,this.add(l);let c=new rn(-90,1,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else{if(e!==2001)throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1)}for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;m=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=v,e.setRenderTarget(n,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ac=class extends rn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var FR=new P,BR=new Pt,UR=new P,OR=new P,zR=new P;var kR=new P,VR=new Pt,GR=new P,HR=new P;var uS=new RegExp("[\\[\\]\\.:\\/]","g"),qd="[^\\[\\]\\.:\\/]",dS="[^"+"\\[\\]\\.:\\/".replace("\\.","")+"]",pS=/((?:WC+[\/:])*)/.source.replace("WC",qd),fS=/(WCOD+)?/.source.replace("WCOD",dS),mS=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qd),gS=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qd),vS=new RegExp("^"+pS+fS+mS+gS+"$"),_S=["material","materials","bones","map"],Ru=class{constructor(e,t,n){let s=n||gt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(uS,"")}static parseTrackName(e){let t=vS.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);_S.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e)return void De("PropertyBinding: No target node found for track: "+this.path+".");if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material)return void Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.materials)return void Fe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);e=e.material.materials;break;case"bones":if(!e.skeleton)return void Fe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material)return void Fe("PropertyBinding: Can not bind to material as node does not have a material.",this);if(!e.material.map)return void Fe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);e=e.material.map;break;default:if(e[n]===void 0)return void Fe("PropertyBinding: Can not bind to objectName of node undefined.",this);e=e[n]}if(c!==void 0){if(e[c]===void 0)return void Fe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);e=e[c]}}let a=e[s];if(a===void 0)return void Fe("PropertyBinding: Trying to update property for track: "+t.nodeName+"."+s+" but it wasn't found.",e);let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry)return void Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);if(!e.geometry.morphAttributes)return void Fe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gt.Composite=Ru,gt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gt.prototype.GetterByBindingType=[gt.prototype._getValue_direct,gt.prototype._getValue_array,gt.prototype._getValue_arrayElement,gt.prototype._getValue_toArray],gt.prototype.SetterByBindingTypeAndVersioning=[[gt.prototype._setValue_direct,gt.prototype._setValue_direct_setNeedsUpdate,gt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_array,gt.prototype._setValue_array_setNeedsUpdate,gt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_arrayElement,gt.prototype._setValue_arrayElement_setNeedsUpdate,gt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gt.prototype._setValue_fromArray,gt.prototype._setValue_fromArray_setNeedsUpdate,gt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var WR=new Float32Array(1);var Qm=new ke,Ha=class{constructor(e,t,n=0,s=1/0){this.ray=new es(e,t),this.near=n,this.far=s,this.camera=null,this.layers=new fr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):Fe("Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Qm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qm),this}intersectObject(e,t=!0,n=[]){return Pu(e,this,n,t),n.sort(eg),n}intersectObjects(e,t=!0,n=[]){for(let s=0,r=e.length;s<r;s++)Pu(e[s],this,n,t);return n.sort(eg),n}};function eg(i,e){return i.distance-e.distance}function Pu(i,e,t,n){let s=!0;if(i.layers.test(e.layers)&&i.raycast(e,t)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Pu(r[a],e,t,!0)}}var Jd=class Jd{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};Jd.prototype.isMatrix2=!0;var Iu=Jd,qR=new he;var XR=new P,jR=new P,YR=new P,$R=new P,ZR=new P,JR=new P,KR=new P;var QR=new P;var e2=new P,t2=new ke,n2=new ke;var i2=new P,s2=new We,r2=new We;var a2=new P,o2=new P,l2=new P;var c2=new P,h2=new br;var u2=new hn;var d2=new P;function Xd(i,e,t,n){let s=yS(n);switch(t){case 1021:return i*e;case 1028:case 1029:return i*e/s.components*s.byteLength;case 1030:case 1031:return i*e*2/s.components*s.byteLength;case 1022:return i*e*3/s.components*s.byteLength;case 1023:case 1033:return i*e*4/s.components*s.byteLength;case 33776:case 33777:case 36196:case 37492:case 37488:case 37489:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:case 37496:case 37490:case 37491:case 37808:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(i,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(i,8)*Math.max(e,8)/2;case 37809:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:case 36285:case 36286:return Math.ceil(i/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(i/4)*Math.ceil(e/4)*8}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function yS(i){switch(i){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:case 35899:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}})),typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function M0(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function SS(i){let e=new WeakMap;return{get:function(t){return t.isInterleavedBufferAttribute&&(t=t.data),e.get(t)},remove:function(t){t.isInterleavedBufferAttribute&&(t=t.data);let n=e.get(t);n&&(i.deleteBuffer(n.buffer),e.delete(t))},update:function(t,n){if(t.isInterleavedBufferAttribute&&(t=t.data),t.isGLBufferAttribute){let r=e.get(t);return void((!r||r.version<t.version)&&e.set(t,{buffer:t.buffer,type:t.type,bytesPerElement:t.elementSize,version:t.version}))}let s=e.get(t);if(s===void 0)e.set(t,(function(r,a){let o=r.array,l=r.usage,c=o.byteLength,h=i.createBuffer(),u;if(i.bindBuffer(a,h),i.bufferData(a,o,l),r.onUploadCallback(),o instanceof Float32Array)u=i.FLOAT;else if(typeof Float16Array<"u"&&o instanceof Float16Array)u=i.HALF_FLOAT;else if(o instanceof Uint16Array)u=r.isFloat16BufferAttribute?i.HALF_FLOAT:i.UNSIGNED_SHORT;else if(o instanceof Int16Array)u=i.SHORT;else if(o instanceof Uint32Array)u=i.UNSIGNED_INT;else if(o instanceof Int32Array)u=i.INT;else if(o instanceof Int8Array)u=i.BYTE;else if(o instanceof Uint8Array)u=i.UNSIGNED_BYTE;else{if(!(o instanceof Uint8ClampedArray))throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+o);u=i.UNSIGNED_BYTE}return{buffer:h,type:u,bytesPerElement:o.BYTES_PER_ELEMENT,version:r.version,size:c}})(t,n));else if(s.version<t.version){if(s.size!==t.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");(function(r,a,o){let l=a.array,c=a.updateRanges;if(i.bindBuffer(o,r),c.length===0)i.bufferSubData(o,0,l);else{c.sort((u,d)=>u.start-d.start);let h=0;for(let u=1;u<c.length;u++){let d=c[h],f=c[u];f.start<=d.start+d.count+1?d.count=Math.max(d.count,f.start+f.count-d.start):(++h,c[h]=f)}c.length=h+1;for(let u=0,d=c.length;u<d;u++){let f=c[u];i.bufferSubData(o,f.start*l.BYTES_PER_ELEMENT,l,f.start,f.count)}a.clearUpdateRanges()}a.onUploadCallback()})(s.buffer,t,n),s.version=t.version}}}}var MS=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,bS=`#ifdef USE_ALPHAHASH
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
#endif`,wS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,TS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ES=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,AS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,CS=`#ifdef USE_AOMAP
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
#endif`,RS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,PS=`#ifdef USE_BATCHING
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
#endif`,IS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,LS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,NS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,DS=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,FS=`#ifdef USE_IRIDESCENCE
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
#endif`,BS=`#ifdef USE_BUMPMAP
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
#endif`,US=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,OS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,kS=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,VS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,GS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,HS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,WS=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,qS=`#define PI 3.141592653589793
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
} // validated`,XS=`vec3 transformedNormal = objectNormal;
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
#endif`,jS=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,YS=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$S=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ZS=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,JS="gl_FragColor = linearToOutputTexel( gl_FragColor );",KS=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,QS=`#ifdef USE_ENVMAP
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
#endif`,eM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tM=`#ifdef USE_ENVMAP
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
#endif`,nM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,iM=`#ifdef USE_ENVMAP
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
#endif`,sM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,rM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,oM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lM=`#ifdef USE_GRADIENTMAP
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
}`,cM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,hM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,uM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dM=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,pM=`#ifdef USE_ENVMAP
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
#endif`,fM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,mM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,gM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,_M=`PhysicalMaterial material;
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
#endif`,yM=`uniform sampler2D dfgLUT;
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
}`,xM=`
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
#endif`,SM=`#if defined( RE_IndirectDiffuse )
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
#endif`,MM=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bM=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,wM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,TM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,EM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,AM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,CM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,PM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,IM=`#if defined( USE_POINTS_UV )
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
#endif`,LM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,NM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,DM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,FM=`#if defined( USE_MORPHCOLORS )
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
#endif`,BM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,UM=`#ifdef USE_MORPHTARGETS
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
#endif`,OM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,VM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,WM=`#ifdef USE_NORMALMAP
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
#endif`,qM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,jM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,YM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$M=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ZM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,JM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,eb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,nb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ib=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ab=`float getShadowMask() {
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
}`,ob=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,lb=`#ifdef USE_SKINNING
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
#endif`,cb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,hb=`#ifdef USE_SKINNING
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
#endif`,ub=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,db=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,fb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mb=`#ifdef USE_TRANSMISSION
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
#endif`,gb=`#ifdef USE_TRANSMISSION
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
#endif`,vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_b=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mb=`uniform sampler2D t2D;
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,wb=`uniform float backgroundBlurriness;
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
}`,Tb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Eb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ab=`#include <common>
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
}`,Cb=`#if DEPTH_PACKING == 3200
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
}`,Rb=`#define DISTANCE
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
}`,Pb=`#define DISTANCE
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
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Lb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Nb=`uniform float scale;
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
}`,Db=`uniform vec3 diffuse;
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
}`,Fb=`#include <common>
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
}`,Bb=`uniform vec3 diffuse;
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
}`,Ub=`#define LAMBERT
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
}`,Ob=`#define LAMBERT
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
}`,zb=`#define MATCAP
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
}`,kb=`#define MATCAP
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
}`,Vb=`#define NORMAL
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
}`,Gb=`#define NORMAL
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
}`,Hb=`#define PHONG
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
}`,Wb=`#define PHONG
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
}`,qb=`#define STANDARD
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
}`,Xb=`#define STANDARD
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
}`,jb=`#define TOON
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
}`,Yb=`#define TOON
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
}`,$b=`uniform float size;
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
}`,Zb=`uniform vec3 diffuse;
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
}`,Jb=`#include <common>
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
}`,Kb=`uniform vec3 color;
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
}`,Qb=`uniform float rotation;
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
}`,ew=`uniform vec3 diffuse;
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
}`,je={alphahash_fragment:MS,alphahash_pars_fragment:bS,alphamap_fragment:wS,alphamap_pars_fragment:TS,alphatest_fragment:ES,alphatest_pars_fragment:AS,aomap_fragment:CS,aomap_pars_fragment:RS,batching_pars_vertex:PS,batching_vertex:IS,begin_vertex:LS,beginnormal_vertex:NS,bsdfs:DS,iridescence_fragment:FS,bumpmap_pars_fragment:BS,clipping_planes_fragment:US,clipping_planes_pars_fragment:OS,clipping_planes_pars_vertex:zS,clipping_planes_vertex:kS,color_fragment:VS,color_pars_fragment:GS,color_pars_vertex:HS,color_vertex:WS,common:qS,defaultnormal_vertex:XS,displacementmap_pars_vertex:jS,displacementmap_vertex:YS,emissivemap_fragment:$S,emissivemap_pars_fragment:ZS,colorspace_fragment:JS,colorspace_pars_fragment:KS,envmap_fragment:QS,envmap_common_pars_fragment:eM,envmap_pars_fragment:tM,envmap_pars_vertex:nM,envmap_physical_pars_fragment:pM,envmap_vertex:iM,fog_vertex:sM,fog_pars_vertex:rM,fog_fragment:aM,fog_pars_fragment:oM,gradientmap_pars_fragment:lM,lightmap_pars_fragment:cM,lights_lambert_fragment:hM,lights_lambert_pars_fragment:uM,lights_pars_begin:dM,lights_toon_fragment:fM,lights_toon_pars_fragment:mM,lights_phong_fragment:gM,lights_phong_pars_fragment:vM,lights_physical_fragment:_M,lights_physical_pars_fragment:yM,lights_fragment_begin:xM,lights_fragment_maps:SM,lights_fragment_end:MM,lightprobes_pars_fragment:bM,logdepthbuf_fragment:wM,logdepthbuf_pars_fragment:TM,logdepthbuf_pars_vertex:EM,logdepthbuf_vertex:AM,map_fragment:CM,map_pars_fragment:RM,map_particle_fragment:PM,map_particle_pars_fragment:IM,metalnessmap_fragment:LM,metalnessmap_pars_fragment:NM,morphinstance_vertex:DM,morphcolor_vertex:FM,morphnormal_vertex:BM,morphtarget_pars_vertex:UM,morphtarget_vertex:OM,normal_fragment_begin:zM,normal_fragment_maps:kM,normal_pars_fragment:VM,normal_pars_vertex:GM,normal_vertex:HM,normalmap_pars_fragment:WM,clearcoat_normal_fragment_begin:qM,clearcoat_normal_fragment_maps:XM,clearcoat_pars_fragment:jM,iridescence_pars_fragment:YM,opaque_fragment:$M,packing:ZM,premultiplied_alpha_fragment:JM,project_vertex:KM,dithering_fragment:QM,dithering_pars_fragment:eb,roughnessmap_fragment:tb,roughnessmap_pars_fragment:nb,shadowmap_pars_fragment:ib,shadowmap_pars_vertex:sb,shadowmap_vertex:rb,shadowmask_pars_fragment:ab,skinbase_vertex:ob,skinning_pars_vertex:lb,skinning_vertex:cb,skinnormal_vertex:hb,specularmap_fragment:ub,specularmap_pars_fragment:db,tonemapping_fragment:pb,tonemapping_pars_fragment:fb,transmission_fragment:mb,transmission_pars_fragment:gb,uv_pars_fragment:vb,uv_pars_vertex:_b,uv_vertex:yb,worldpos_vertex:xb,background_vert:Sb,background_frag:Mb,backgroundCube_vert:bb,backgroundCube_frag:wb,cube_vert:Tb,cube_frag:Eb,depth_vert:Ab,depth_frag:Cb,distance_vert:Rb,distance_frag:Pb,equirect_vert:Ib,equirect_frag:Lb,linedashed_vert:Nb,linedashed_frag:Db,meshbasic_vert:Fb,meshbasic_frag:Bb,meshlambert_vert:Ub,meshlambert_frag:Ob,meshmatcap_vert:zb,meshmatcap_frag:kb,meshnormal_vert:Vb,meshnormal_frag:Gb,meshphong_vert:Hb,meshphong_frag:Wb,meshphysical_vert:qb,meshphysical_frag:Xb,meshtoon_vert:jb,meshtoon_frag:Yb,points_vert:$b,points_frag:Zb,shadow_vert:Jb,shadow_frag:Kb,sprite_vert:Qb,sprite_frag:ew},_e={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Oe}},envmap:{envMap:{value:null},envMapRotation:{value:new Oe},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Oe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Oe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Oe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Oe},normalScale:{value:new he(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Oe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Oe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Oe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Oe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0},uvTransform:{value:new Oe}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new he(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Oe},alphaMap:{value:null},alphaMapTransform:{value:new Oe},alphaTest:{value:0}}},di={basic:{uniforms:Kt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.fog]),vertexShader:je.meshbasic_vert,fragmentShader:je.meshbasic_frag},lambert:{uniforms:Kt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:je.meshlambert_vert,fragmentShader:je.meshlambert_frag},phong:{uniforms:Kt([_e.common,_e.specularmap,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,_e.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:je.meshphong_vert,fragmentShader:je.meshphong_frag},standard:{uniforms:Kt([_e.common,_e.envmap,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.roughnessmap,_e.metalnessmap,_e.fog,_e.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag},toon:{uniforms:Kt([_e.common,_e.aomap,_e.lightmap,_e.emissivemap,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.gradientmap,_e.fog,_e.lights,{emissive:{value:new We(0)}}]),vertexShader:je.meshtoon_vert,fragmentShader:je.meshtoon_frag},matcap:{uniforms:Kt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,_e.fog,{matcap:{value:null}}]),vertexShader:je.meshmatcap_vert,fragmentShader:je.meshmatcap_frag},points:{uniforms:Kt([_e.points,_e.fog]),vertexShader:je.points_vert,fragmentShader:je.points_frag},dashed:{uniforms:Kt([_e.common,_e.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:je.linedashed_vert,fragmentShader:je.linedashed_frag},depth:{uniforms:Kt([_e.common,_e.displacementmap]),vertexShader:je.depth_vert,fragmentShader:je.depth_frag},normal:{uniforms:Kt([_e.common,_e.bumpmap,_e.normalmap,_e.displacementmap,{opacity:{value:1}}]),vertexShader:je.meshnormal_vert,fragmentShader:je.meshnormal_frag},sprite:{uniforms:Kt([_e.sprite,_e.fog]),vertexShader:je.sprite_vert,fragmentShader:je.sprite_frag},background:{uniforms:{uvTransform:{value:new Oe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:je.background_vert,fragmentShader:je.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Oe}},vertexShader:je.backgroundCube_vert,fragmentShader:je.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:je.cube_vert,fragmentShader:je.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:je.equirect_vert,fragmentShader:je.equirect_frag},distance:{uniforms:Kt([_e.common,_e.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:je.distance_vert,fragmentShader:je.distance_frag},shadow:{uniforms:Kt([_e.lights,_e.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:je.shadow_vert,fragmentShader:je.shadow_frag}};di.physical={uniforms:Kt([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Oe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Oe},clearcoatNormalScale:{value:new he(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Oe},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Oe},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Oe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Oe},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Oe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Oe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Oe},transmissionSamplerSize:{value:new he},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Oe},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Oe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Oe},anisotropyVector:{value:new he},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Oe}}]),vertexShader:je.meshphysical_vert,fragmentShader:je.meshphysical_frag};var Sc={r:0,b:0,g:0},tw=new ke,b0=new Oe;function nw(i,e,t,n,s,r){let a=new We(0),o,l,c=s===!0?0:1,h=null,u=0,d=null;function f(v){let m=v.isScene===!0?v.background:null;if(m&&m.isTexture){let g=v.backgroundBlurriness>0;m=e.get(m,g)}return m}function p(v,m){v.getRGB(Sc,Wd(i)),t.buffers.color.setClear(Sc.r,Sc.g,Sc.b,m,r)}return{getClearColor:function(){return a},setClearColor:function(v,m=1){a.set(v),c=m,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,p(a,c)},render:function(v){let m=!1,g=f(v);g===null?p(a,c):g&&g.isColor&&(p(g,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,r):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||m)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))},addToRenderList:function(v,m){let g=f(m);g&&g.isCubeTexture?(l===void 0&&(l=new Bt(new In(1,1,1),new oi({name:"BackgroundCubeMaterial",uniforms:Ns(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(_,y,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=g,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(tw.makeRotationFromEuler(m.backgroundRotation)).transpose(),g.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(b0),l.material.toneMapped=tt.getTransfer(g.colorSpace)!==dt,h===g&&u===g.version&&d===i.toneMapping||(l.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):g&&g.isTexture&&(o===void 0&&(o=new Bt(new ai(2,2),new oi({name:"BackgroundMaterial",uniforms:Ns(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(o)),o.material.uniforms.t2D.value=g,o.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,o.material.toneMapped=tt.getTransfer(g.colorSpace)!==dt,g.matrixAutoUpdate===!0&&g.updateMatrix(),o.material.uniforms.uvTransform.value.copy(g.matrix),h===g&&u===g.version&&d===i.toneMapping||(o.material.needsUpdate=!0,h=g,u=g.version,d=i.toneMapping),o.layers.enableAll(),v.unshift(o,o.geometry,o.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0)}}}function iw(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,a=!1;function o(g){return i.bindVertexArray(g)}function l(g){return i.deleteVertexArray(g)}function c(g){let _=[],y=[],M=[];for(let x=0;x<t;x++)_[x]=0,y[x]=0,M[x]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:_,enabledAttributes:y,attributeDivisors:M,object:g,attributes:{},index:null}}function h(){let g=r.newAttributes;for(let _=0,y=g.length;_<y;_++)g[_]=0}function u(g){d(g,0)}function d(g,_){let y=r.newAttributes,M=r.enabledAttributes,x=r.attributeDivisors;y[g]=1,M[g]===0&&(i.enableVertexAttribArray(g),M[g]=1),x[g]!==_&&(i.vertexAttribDivisor(g,_),x[g]=_)}function f(){let g=r.newAttributes,_=r.enabledAttributes;for(let y=0,M=_.length;y<M;y++)_[y]!==g[y]&&(i.disableVertexAttribArray(y),_[y]=0)}function p(g,_,y,M,x,S,E){E===!0?i.vertexAttribIPointer(g,_,y,x,S):i.vertexAttribPointer(g,_,y,M,x,S)}function v(){m(),a=!0,r!==s&&(r=s,o(r.object))}function m(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:function(g,_,y,M,x){let S=!1,E=(function(R,N,C,X){let B=X.wireframe===!0,F=n[N.id];F===void 0&&(F={},n[N.id]=F);let z=R.isInstancedMesh===!0?R.id:0,k=F[z];k===void 0&&(k={},F[z]=k);let U=k[C.id];U===void 0&&(U={},k[C.id]=U);let O=U[B];return O===void 0&&(O=c(i.createVertexArray()),U[B]=O),O})(g,M,y,_);r!==E&&(r=E,o(r.object)),S=(function(R,N,C,X){let B=r.attributes,F=N.attributes,z=0,k=C.getAttributes();for(let U in k)if(k[U].location>=0){let O=B[U],W=F[U];if(W===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(W=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(W=R.instanceColor)),O===void 0||O.attribute!==W||W&&O.data!==W.data)return!0;z++}return r.attributesNum!==z||r.index!==X})(g,M,y,x),S&&(function(R,N,C,X){let B={},F=N.attributes,z=0,k=C.getAttributes();for(let U in k)if(k[U].location>=0){let O=F[U];O===void 0&&(U==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),U==="instanceColor"&&R.instanceColor&&(O=R.instanceColor));let W={};W.attribute=O,O&&O.data&&(W.data=O.data),B[U]=W,z++}r.attributes=B,r.attributesNum=z,r.index=X})(g,M,y,x),x!==null&&e.update(x,i.ELEMENT_ARRAY_BUFFER),(S||a)&&(a=!1,(function(R,N,C,X){h();let B=X.attributes,F=C.getAttributes(),z=N.defaultAttributeValues;for(let k in F){let U=F[k];if(U.location>=0){let O=B[k];if(O===void 0&&(k==="instanceMatrix"&&R.instanceMatrix&&(O=R.instanceMatrix),k==="instanceColor"&&R.instanceColor&&(O=R.instanceColor)),O!==void 0){let W=O.normalized,J=O.itemSize,$=e.get(O);if($===void 0)continue;let ue=$.buffer,G=$.type,ce=$.bytesPerElement,de=G===i.INT||G===i.UNSIGNED_INT||O.gpuType===Zu;if(O.isInterleavedBufferAttribute){let ae=O.data,fe=ae.isInterleavedBuffer===!0?ae.stride:ae.itemSize,oe=O.offset;if(ae.isInstancedInterleavedBuffer||ae.isInstancedBufferAttribute){for(let ye=0;ye<U.locationSize;ye++)d(U.location+ye,ae.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ye=0;ye<U.locationSize;ye++)u(U.location+ye);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ye=0;ye<U.locationSize;ye++)p(U.location+ye,J/U.locationSize,G,W,fe*ce,(oe+J/U.locationSize*ye)*ce,de)}else{if(O.isInstancedBufferAttribute){for(let ae=0;ae<U.locationSize;ae++)d(U.location+ae,O.meshPerAttribute);R.isInstancedMesh!==!0&&X._maxInstanceCount===void 0&&(X._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let ae=0;ae<U.locationSize;ae++)u(U.location+ae);i.bindBuffer(i.ARRAY_BUFFER,ue);for(let ae=0;ae<U.locationSize;ae++)p(U.location+ae,J/U.locationSize,G,W,J*ce,J/U.locationSize*ae*ce,de)}}else if(z!==void 0){let W=z[k];if(W!==void 0)switch(W.length){case 2:i.vertexAttrib2fv(U.location,W);break;case 3:i.vertexAttrib3fv(U.location,W);break;case 4:i.vertexAttrib4fv(U.location,W);break;default:i.vertexAttrib1fv(U.location,W)}}}}f()})(g,_,y,M),x!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(x).buffer))},reset:v,resetDefaultState:m,dispose:function(){v();for(let g in n){let _=n[g];for(let y in _){let M=_[y];for(let x in M){let S=M[x];for(let E in S)l(S[E].object),delete S[E];delete M[x]}}delete n[g]}},releaseStatesOfGeometry:function(g){if(n[g.id]===void 0)return;let _=n[g.id];for(let y in _){let M=_[y];for(let x in M){let S=M[x];for(let E in S)l(S[E].object),delete S[E];delete M[x]}}delete n[g.id]},releaseStatesOfObject:function(g){for(let _ in n){let y=n[_],M=g.isInstancedMesh===!0?g.id:0,x=y[M];if(x!==void 0){for(let S in x){let E=x[S];for(let R in E)l(E[R].object),delete E[R];delete x[S]}delete y[M],Object.keys(y).length===0&&delete n[_]}}},releaseStatesOfProgram:function(g){for(let _ in n){let y=n[_];for(let M in y){let x=y[M];if(x[g.id]===void 0)continue;let S=x[g.id];for(let E in S)l(S[E].object),delete S[E];delete x[g.id]}}},initAttributes:h,enableAttribute:u,disableUnusedAttributes:f}}function sw(i,e,t){let n;this.setMode=function(s){n=s},this.render=function(s,r){i.drawArrays(n,s,r),t.update(r,n,1)},this.renderInstances=function(s,r,a){a!==0&&(i.drawArraysInstanced(n,s,r,a),t.update(r,n,a))},this.renderMultiDraw=function(s,r,a){if(a===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,s,0,r,0,a);let o=0;for(let l=0;l<a;l++)o+=r[l];t.update(o,n,1)}}function rw(i,e,t,n){let s;function r(h){if(h==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";h="mediump"}return h==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=t.precision!==void 0?t.precision:"highp",o=r(a);o!==a&&(De("WebGLRenderer:",a,"not supported, using",o,"instead."),a=o);let l=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&l===!1;return t.reversedDepthBuffer===!0&&l===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&l===!0&&De("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled."),{isWebGL2:!0,getMaxAnisotropy:function(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let h=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(h.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s},getMaxPrecision:r,textureFormatReadable:function(h){return h===Ni||n.convert(h)===i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(h){let u=h===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(h!==Wn&&h!==Li&&!u&&n.convert(h)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))},precision:a,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),maxVertexTextures:i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),maxTextureSize:i.getParameter(i.MAX_TEXTURE_SIZE),maxCubemapSize:i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),maxAttributes:i.getParameter(i.MAX_VERTEX_ATTRIBS),maxVertexUniforms:i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),maxVaryings:i.getParameter(i.MAX_VARYING_VECTORS),maxFragmentUniforms:i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),maxSamples:i.getParameter(i.MAX_SAMPLES),samples:i.getParameter(i.SAMPLES)}}function aw(i){let e=this,t=null,n=0,s=!1,r=!1,a=new cn,o=new Oe,l={value:null,needsUpdate:!1};function c(h,u,d,f){let p=h!==null?h.length:0,v=null;if(p!==0){if(v=l.value,f!==!0||v===null){let m=d+4*p,g=u.matrixWorldInverse;o.getNormalMatrix(g),(v===null||v.length<m)&&(v=new Float32Array(m));for(let _=0,y=d;_!==p;++_,y+=4)a.copy(h[_]).applyMatrix4(g,o),a.normal.toArray(v,y),v[y+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=p,e.numIntersection=0,v}this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||n!==0||s;return s=u,n=h.length,d},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){t=c(h,u,0)},this.setState=function(h,u,d){let f=h.clippingPlanes,p=h.clipIntersection,v=h.clipShadows,m=i.get(h);if(!s||f===null||f.length===0||r&&!v)r?c(null):(function(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0})();else{let g=r?0:n,_=4*g,y=m.clippingState||null;l.value=y,y=c(f,u,_,d);for(let M=0;M!==_;++M)y[M]=t[M];m.clippingState=y,this.numIntersection=p?this.numPlanes:0,this.numPlanes+=g}}}b0.set(-1,0,0,0,1,0,0,0,1);var Ka=class extends yn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Pa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new oi({name:"CubemapFromEquirect",uniforms:Ns(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:Cs});r.uniforms.tEquirect.value=t;let a=new Bt(s,r),o=t.minFilter;return t.minFilter===as&&(t.minFilter=Ln),new wr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}};var ow=new P,lw=new We,bc=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new wr(1,10,null),this._boxMesh=new Bt(new In(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=ow}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,v=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(e.background=l.getClearColor(lw));let m=new wr(n,s,h);return m.position.copy(o),m.update(l,e),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=s0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=i0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(256,kd(e))}_fromTexture(e,t){e.mapping===Xa||e.mapping===Cr?this._setSize(e.image.length===0?256:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=n0(e,!1,!1),n=Math.log2(e)-3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=n0(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===Xa||e.mapping===Cr?(this._cubemapMaterial===null&&(this._cubemapMaterial=s0()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=i0()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=cw(),this._integrationMaterial=hw());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/16);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-3)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(256*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=uw());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,n),s.envMap.value=e.texture,this._renderCube(r,0,n)}};function n0(i,e,t){return new Ka(i,{minFilter:as,generateMipmaps:e,type:hi,colorSpace:yc,depthBuffer:t})}function Qa(i,e,t){return new oi({name:i,uniforms:e,vertexShader:je.cube_vert,fragmentShader:t,side:Jt,blending:Cs,depthTest:!1,depthWrite:!1})}function cw(){return Qa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function hw(){return Qa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:16}},`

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
	`)}function uw(){return Qa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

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
	`)}function i0(){return Qa("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function s0(){return Qa("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function dw(i){let e=new WeakMap,t=new WeakMap,n=null;function s(o,l){return l===cc?o.mapping=Xa:l===hc&&(o.mapping=Cr),o}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(o){let l=o.target;l.removeEventListener("dispose",a);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}return{get:function(o,l=!1){return o==null?null:l?(function(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let h=c.mapping,u=h===cc||h===hc,d=h===Xa||h===Cr;if(u||d){let f=t.get(c),p=f!==void 0?f.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==p)return n===null&&(n=new bc(i)),f=u?n.fromEquirectangular(c,f):n.fromCubemap(c,f),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),f.texture;if(f!==void 0)return f.texture;{let v=c.image;return u&&v&&v.height>0||d&&v&&(function(m){let g=0,_=6;for(let y=0;y<_;y++)m[y]!==void 0&&g++;return g===_})(v)?(n===null&&(n=new bc(i)),f=u?n.fromEquirectangular(c):n.fromCubemap(c),f.texture.pmremVersion=c.pmremVersion,t.set(c,f),c.addEventListener("dispose",a),f.texture):null}}}return c})(o):(function(c){if(c&&c.isTexture){let h=c.mapping;if(h===cc||h===hc){if(e.has(c))return s(e.get(c).texture,c.mapping);{let u=c.image;if(u&&u.height>0){let d=new Ka(u.height);return d.fromEquirectangularTexture(i,c),e.set(c,d),c.addEventListener("dispose",r),s(d.texture,c.mapping)}return null}}}return c})(o)},dispose:function(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}}}function pw(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ma("WebGLRenderer: "+n+" extension not supported."),s}}}function fw(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(h=>delete s[h]);function o(h){l(h.target)}function l(h){h.index!==null&&e.remove(h.index);for(let d in h.attributes)e.remove(h.attributes[d]);h.removeEventListener("dispose",o),delete s[h.id],a.unregister(h);let u=r.get(h);u&&(e.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function c(h){let u=h.index,d=h.attributes.position,f=0;if(d===void 0)return;let p=u!==null?u.array.length:d.array.length/3-1,v=new(d.count>=65535?wa:ba)(6*Math.ceil(p/3),1),m=v.array;if(u!==null){let _=u.array;f=u.version;for(let y=0,M=0;y<p;y+=3){let x=_[y+0],S=_[y+1],E=_[y+2];m[M++]=x,m[M++]=S,m[M++]=S,m[M++]=E,m[M++]=E,m[M++]=x}}else{f=d.version;for(let _=0,y=0;_<p;_+=3){let M=_+0,x=_+1,S=_+2;m[y++]=M,m[y++]=x,m[y++]=x,m[y++]=S,m[y++]=S,m[y++]=M}}v.version=f;let g=r.get(h);g&&e.remove(g),r.set(h,v)}return{get:function(h,u){return s[u.id]!==void 0||(u.addEventListener("dispose",o),s[u.id]=new WeakRef(u),a.register(u,u.id,u),t.memory.geometries++),u},update:function(h){let u=h.attributes;for(let d in u)e.update(u[d],i.ARRAY_BUFFER)},getWireframeAttribute:function(h){let u=r.get(h);if(u){let d=h.index;d!==null&&u.version<d.version&&c(h)}else c(h);return r.get(h)},dispose:function(){for(let h in s){let u=s[h].deref();u!==void 0&&l(u)}}}}function mw(i,e,t){let n,s,r;this.setMode=function(a){n=a},this.setIndex=function(a){s=a.type,r=a.bytesPerElement},this.render=function(a,o){i.drawElements(n,o,s,a*r),t.update(o,n,1)},this.renderInstances=function(a,o,l){l!==0&&(i.drawElementsInstanced(n,o,s,a*r,l),t.update(o,n,l))},this.renderMultiDraw=function(a,o,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,o,0,s,a,0,l);let c=0;for(let h=0;h<l;h++)c+=o[h];t.update(c,n,1)}}function gw(i){let e={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:{geometries:0,textures:0},render:e,programs:null,autoReset:!0,reset:function(){e.calls=0,e.triangles=0,e.points=0,e.lines=0},update:function(t,n,s){switch(e.calls++,n){case i.TRIANGLES:e.triangles+=s*(t/3);break;case i.LINES:e.lines+=s*(t/2);break;case i.LINE_STRIP:e.lines+=s*(t-1);break;case i.LINE_LOOP:e.lines+=s*t;break;case i.POINTS:e.points+=s*t;break;default:Fe("WebGLInfo: Unknown draw mode:",n)}}}}function vw(i,e,t){let n=new WeakMap,s=new ut;return{update:function(r,a,o){let l=r.morphTargetInfluences,c=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=c!==void 0?c.length:0,u=n.get(a);if(u===void 0||u.count!==h){u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,p=a.morphAttributes.color!==void 0,v=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],g=a.morphAttributes.color||[],_=0;d===!0&&(_=1),f===!0&&(_=2),p===!0&&(_=3);let y=a.attributes.position.count*_,M=1;y>e.maxTextureSize&&(M=Math.ceil(y/e.maxTextureSize),y=e.maxTextureSize);let x=new Float32Array(y*M*4*h),S=new Sa(x,y,M,h);S.type=Li,S.needsUpdate=!0;let E=4*_;for(let R=0;R<h;R++){let N=v[R],C=m[R],X=g[R],B=y*M*4*R;for(let F=0;F<N.count;F++){let z=F*E;d===!0&&(s.fromBufferAttribute(N,F),x[B+z+0]=s.x,x[B+z+1]=s.y,x[B+z+2]=s.z,x[B+z+3]=0),f===!0&&(s.fromBufferAttribute(C,F),x[B+z+4]=s.x,x[B+z+5]=s.y,x[B+z+6]=s.z,x[B+z+7]=0),p===!0&&(s.fromBufferAttribute(X,F),x[B+z+8]=s.x,x[B+z+9]=s.y,x[B+z+10]=s.z,x[B+z+11]=X.itemSize===4?s.w:1)}}u={count:h,texture:S,size:new he(y,M)},n.set(a,u),a.addEventListener("dispose",function R(){S.dispose(),n.delete(a),a.removeEventListener("dispose",R)})}if(r.isInstancedMesh===!0&&r.morphTexture!==null)o.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let d=0;for(let p=0;p<l.length;p++)d+=l[p];let f=a.morphTargetsRelative?1:1-d;o.getUniforms().setValue(i,"morphTargetBaseInfluence",f),o.getUniforms().setValue(i,"morphTargetInfluences",l)}o.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),o.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}}}function _w(i,e,t,n,s){let r=new WeakMap;function a(o){let l=o.target;l.removeEventListener("dispose",a),n.releaseStatesOfObject(l),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:function(o){let l=s.render.frame,c=o.geometry,h=e.get(o,c);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),o.isInstancedMesh&&(o.hasEventListener("dispose",a)===!1&&o.addEventListener("dispose",a),r.get(o)!==l&&(t.update(o.instanceMatrix,i.ARRAY_BUFFER),o.instanceColor!==null&&t.update(o.instanceColor,i.ARRAY_BUFFER),r.set(o,l))),o.isSkinnedMesh){let u=o.skeleton;r.get(u)!==l&&(u.update(),r.set(u,l))}return h},dispose:function(){r=new WeakMap}}}var yw={[Hu]:"LINEAR_TONE_MAPPING",[Wu]:"REINHARD_TONE_MAPPING",[qu]:"CINEON_TONE_MAPPING",[Xu]:"ACES_FILMIC_TONE_MAPPING",[Yu]:"AGX_TONE_MAPPING",[$u]:"NEUTRAL_TONE_MAPPING",[ju]:"CUSTOM_TONE_MAPPING"};function xw(i,e,t,n,s,r){let a=new yn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new vt;h.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let u=new Xl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Bt(h,u),f=new rc(-1,1,1,-1,0,1),p,v=null,m=null,g=!1,_=null,y=[],M=!1;this.setSize=function(x,S){a.setSize(x,S),o!==null&&o.setSize(x,S),l!==null&&l.setSize(x,S);for(let E=0;E<y.length;E++){let R=y[E];R.setSize&&R.setSize(x,S)}},this.setEffects=function(x){y=x,M=y.length>0&&y[0].isRenderPass===!0;let S=a.width,E=a.height;y.length>0&&o===null&&(o=new yn(S,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new yn(S,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&y.some(N=>N.needsDepthTexture===!0);R!==(a.depthTexture!==null)&&(R===!0&&c===null&&(c=new Ii(S,E),r===!0&&(c.format=ls,c.type=Rs)),a.dispose(),a.depthTexture=R?c:null,a.resolveDepthBuffer=R,a.storeMultisampledDepthBuffer=R);for(let N=0;N<y.length;N++){let C=y[N];C.setSize&&C.setSize(S,E),R&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(x,S){if(g||x.toneMapping===ci&&y.length===0)return!1;if(_=S,S!==null){let E=S.width,R=S.height;a.width===E&&a.height===R||this.setSize(E,R)}return M===!1&&x.setRenderTarget(a),p=x.toneMapping,x.toneMapping=ci,!0},this.hasRenderPass=function(){return M},this.end=function(x,S){x.toneMapping=p,g=!0;let E=a,R=o;for(let N=0;N<y.length;N++){let C=y[N];C.enabled!==!1&&(C.render(x,R,E,S),C.needsSwap!==!1&&(E=R,R=R===o?l:o))}if(v!==x.outputColorSpace||m!==x.toneMapping){v=x.outputColorSpace,m=x.toneMapping,u.defines={},tt.getTransfer(v)===dt&&(u.defines.SRGB_TRANSFER="");let N=yw[m];N&&(u.defines[N]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(_),x.render(d,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var w0=new an,T0=new Ii(1,1),E0=new Ia(1),A0=new Sa,C0=new Tl,R0=new Pa,r0=[],a0=[],o0=new Float32Array(16),l0=new Float32Array(9),c0=new Float32Array(4);function Lr(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=r0[s];if(r===void 0&&(r=new Float32Array(s),r0[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function Ut(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Ot(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Tc(i,e){let t=a0[e];t===void 0&&(t=new Int32Array(e),a0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Sw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Mw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2fv(this.addr,e),Ot(t,e)}}function bw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)t[0]===e.r&&t[1]===e.g&&t[2]===e.b||(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;i.uniform3fv(this.addr,e),Ot(t,e)}}function ww(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4fv(this.addr,e),Ot(t,e)}}function Tw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;c0.set(n),i.uniformMatrix2fv(this.addr,!1,c0),Ot(t,n)}}function Ew(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;l0.set(n),i.uniformMatrix3fv(this.addr,!1,l0),Ot(t,n)}}function Aw(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ut(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Ot(t,e)}else{if(Ut(t,n))return;o0.set(n),i.uniformMatrix4fv(this.addr,!1,o0),Ot(t,n)}}function Cw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Rw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2iv(this.addr,e),Ot(t,e)}}function Pw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3iv(this.addr,e),Ot(t,e)}}function Iw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4iv(this.addr,e),Ot(t,e)}}function Lw(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function Nw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y||(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;i.uniform2uiv(this.addr,e),Ot(t,e)}}function Dw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z||(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;i.uniform3uiv(this.addr,e),Ot(t,e)}}function Fw(i,e){let t=this.cache;if(e.x!==void 0)t[0]===e.x&&t[1]===e.y&&t[2]===e.z&&t[3]===e.w||(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;i.uniform4uiv(this.addr,e),Ot(t,e)}}function Ec(i){return i.version===0&&(i.compareFunction=Bd,i.needsUpdate=!0),i}function Bw(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_2D_SHADOW?Ec(T0):w0,t.setTexture2D(e||r,s)}function Uw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||C0,s)}function Ow(i,e,t){let n=this.cache,s=t.allocateTextureUnit(),r;n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),r=this.type===i.SAMPLER_CUBE_SHADOW?Ec(E0):R0,t.setTextureCube(e||r,s)}function zw(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||A0,s)}function kw(i){switch(i){case 5126:return Sw;case 35664:return Mw;case 35665:return bw;case 35666:return ww;case 35674:return Tw;case 35675:return Ew;case 35676:return Aw;case 5124:case 35670:return Cw;case 35667:case 35671:return Rw;case 35668:case 35672:return Pw;case 35669:case 35673:return Iw;case 5125:return Lw;case 36294:return Nw;case 36295:return Dw;case 36296:return Fw;case 35678:case 36198:case 36298:case 36306:case 35682:return Bw;case 35679:case 36299:case 36307:return Uw;case 35680:case 36300:case 36308:case 36293:return Ow;case 36289:case 36303:case 36311:case 36292:return zw}}function Vw(i,e){i.uniform1fv(this.addr,e)}function Gw(i,e){let t=Lr(e,this.size,2);i.uniform2fv(this.addr,t)}function Hw(i,e){let t=Lr(e,this.size,3);i.uniform3fv(this.addr,t)}function Ww(i,e){let t=Lr(e,this.size,4);i.uniform4fv(this.addr,t)}function qw(i,e){let t=Lr(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Xw(i,e){let t=Lr(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function jw(i,e){let t=Lr(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Yw(i,e){i.uniform1iv(this.addr,e)}function $w(i,e){i.uniform2iv(this.addr,e)}function Zw(i,e){i.uniform3iv(this.addr,e)}function Jw(i,e){i.uniform4iv(this.addr,e)}function Kw(i,e){i.uniform1uiv(this.addr,e)}function Qw(i,e){i.uniform2uiv(this.addr,e)}function eT(i,e){i.uniform3uiv(this.addr,e)}function tT(i,e){i.uniform4uiv(this.addr,e)}function nT(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s),a;Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r)),a=this.type===i.SAMPLER_2D_SHADOW?Ec(T0):w0;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function iT(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||C0,r[a])}function sT(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s),a;Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r)),a=this.type===i.SAMPLER_CUBE_SHADOW?Ec(E0):R0;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function rT(i,e,t){let n=this.cache,s=e.length,r=Tc(t,s);Ut(n,r)||(i.uniform1iv(this.addr,r),Ot(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||A0,r[a])}function aT(i){switch(i){case 5126:return Vw;case 35664:return Gw;case 35665:return Hw;case 35666:return Ww;case 35674:return qw;case 35675:return Xw;case 35676:return jw;case 5124:case 35670:return Yw;case 35667:case 35671:return $w;case 35668:case 35672:return Zw;case 35669:case 35673:return Jw;case 5125:return Kw;case 36294:return Qw;case 36295:return eT;case 36296:return tT;case 35678:case 36198:case 36298:case 36306:case 35682:return nT;case 35679:case 36299:case 36307:return iT;case 35680:case 36300:case 36308:case 36293:return sT;case 36289:case 36303:case 36311:case 36292:return rT}}var ep=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=kw(t.type)}},tp=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=aT(t.type)}},np=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},Kd=/(\w+)(\])?(\[|\.)?/g;function h0(i,e){i.seq.push(e),i.map[e.id]=e}function oT(i,e,t){let n=i.name,s=n.length;for(Kd.lastIndex=0;;){let r=Kd.exec(n),a=Kd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o|=0),c===void 0||c==="["&&a+2===s){h0(t,c===void 0?new ep(o,i,e):new tp(o,i,e));break}{let h=t.map[o];h===void 0&&(h=new np(o),h0(t,h)),t=h}}}var Ir=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a);oT(o,e.getUniformLocation(t,o.name),this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function u0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var lT=0;function cT(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var d0=new Oe;function hT(i){tt._getMatrix(d0,tt.workingColorSpace,i);let e=`mat3( ${d0.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(i)){case Nd:return[e,"LinearTransferOETF"];case dt:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function p0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+cT(i.getShaderSource(e),a)}return s}function uT(i,e){let t=hT(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var dT={[Hu]:"Linear",[Wu]:"Reinhard",[qu]:"Cineon",[Xu]:"ACESFilmic",[Yu]:"AgX",[$u]:"Neutral",[ju]:"Custom"};function pT(i,e){let t=dT[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Mc=new P;function fT(){return tt.getLuminanceCoefficients(Mc),["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${Mc.x.toFixed(4)}, ${Mc.y.toFixed(4)}, ${Mc.z.toFixed(4)} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mT(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ja).join(`
`)}function gT(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function vT(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function Ja(i){return i!==""}function f0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function m0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var _T=/^[ \t]*#include +<([\w\d./]+)>/gm;function ip(i){return i.replace(_T,yT)}function yT(i,e){let t=je[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ip(t)}var xT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function g0(i){return i.replace(xT,ST)}function ST(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function v0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var MT={[Wa]:"SHADOWMAP_TYPE_PCF",[Tr]:"SHADOWMAP_TYPE_VSM"};function bT(i){return MT[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var wT={[Cr]:"ENVMAP_MODE_REFRACTION"};function TT(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":wT[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var ET={[wg]:"ENVMAP_BLENDING_MULTIPLY",[Tg]:"ENVMAP_BLENDING_MIX",[Eg]:"ENVMAP_BLENDING_ADD"};function AT(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":ET[i.combine]||"ENVMAP_BLENDING_NONE"}function CT(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=bT(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=TT(t),u=AT(t),d=mT(t),f=gT(r),p=s.createProgram(),v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ja).join(`
`),m.length>0&&(m+=`
`)):(v=[v0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ja).join(`
`),m=[v0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ci?"#define TONE_MAPPING":"",t.toneMapping!==ci?je.tonemapping_pars_fragment:"",t.toneMapping!==ci?pT("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",je.colorspace_pars_fragment,uT("linearToOutputTexel",t.outputColorSpace),fT(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ja).join(`
`)),a=ip(a),a=f0(a,t),a=m0(a,t),o=ip(o),o=f0(o,t),o=m0(o,t),a=g0(a),o=g0(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ud?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ud?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+v+a,y=g+m+o,M=u0(s,s.VERTEX_SHADER,_),x=u0(s,s.FRAGMENT_SHADER,y);function S(C){if(i.debug.checkShaderErrors){let X=s.getProgramInfoLog(p)||"",B=s.getShaderInfoLog(M)||"",F=s.getShaderInfoLog(x)||"",z=X.trim(),k=B.trim(),U=F.trim(),O=!0,W=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(O=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,M,x);else{let J=p0(s,M,"vertex"),$=p0(s,x,"fragment");Fe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+z+`
`+J+`
`+$)}else z!==""?De("WebGLProgram: Program Info Log:",z):k!==""&&U!==""||(W=!1);W&&(C.diagnostics={runnable:O,programLog:z,vertexShader:{log:k,prefix:v},fragmentShader:{log:U,prefix:m}})}s.deleteShader(M),s.deleteShader(x),E=new Ir(s,p),R=vT(s,p)}let E,R;s.attachShader(p,M),s.attachShader(p,x),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p),this.getUniforms=function(){return E===void 0&&S(this),E},this.getAttributes=function(){return R===void 0&&S(this),R};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(p,37297)),N},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lT++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=M,this.fragmentShader=x,this}var RT=0,sp=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rp(e),t.set(e,n)),n}},rp=class{constructor(e){this.id=RT++,this.code=e,this.usedTimes=0}};function PT(i){return i===Ps||i===vc||i===_c}function IT(i,e,t,n,s,r){let a=new fr,o=new sp,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(p){return l.add(p),p===0?"uv":`uv${p}`}return{getParameters:function(p,v,m,g,_,y){let M=g.fog,x=_.geometry,S=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?g.environment:null,E=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,R=e.get(p.envMap||S,E),N=d[p.type],C=n.precision;p.precision!==null&&(C=n.getMaxPrecision(p.precision),C!==p.precision&&De("WebGLProgram.getParameters:",p.precision,"not supported, using",C,"instead."));let X=x.morphAttributes.position||x.morphAttributes.normal||x.morphAttributes.color,B=X!==void 0?X.length:0,F,z,k,U,O=0;if(x.morphAttributes.position!==void 0&&(O=1),x.morphAttributes.normal!==void 0&&(O=2),x.morphAttributes.color!==void 0&&(O=3),N){let At=di[N];F=At.vertexShader,z=At.fragmentShader}else{F=p.vertexShader,z=p.fragmentShader;let At=o.getVertexShaderStage(p),jt=o.getFragmentShaderStage(p);o.update(p,At,jt),k=At.id,U=jt.id}let W=i.getRenderTarget(),J=i.state.buffers.depth.getReversed(),$=_.isInstancedMesh===!0,ue=_.isBatchedMesh===!0,G=!!p.map,ce=!!p.matcap,de=!!R,ae=de&&R.isPMREMTexture===!0,fe=!!p.aoMap,oe=!!p.lightMap,ye=!!p.bumpMap&&p.wireframe===!1,ve=!!p.normalMap,te=!!p.displacementMap,Y=!!p.emissiveMap,ie=!!p.metalnessMap,I=!!p.roughnessMap,ee=p.anisotropy>0,T=p.clearcoat>0,b=p.diffuseRoughness>0,L=p.dispersion>0,j=p.retroreflectivity>0,q=p.iridescence>0,K=p.sheen>0,re=p.transmission>0,D=ee&&!!p.anisotropyMap,se=T&&!!p.clearcoatMap,ge=T&&!!p.clearcoatNormalMap,Se=T&&!!p.clearcoatRoughnessMap,le=b&&!!p.diffuseRoughnessMap,Ge=q&&!!p.iridescenceMap,be=q&&!!p.iridescenceThicknessMap,Ee=K&&!!p.sheenColorMap,ct=K&&!!p.sheenRoughnessMap,nt=!!p.specularMap,xe=!!p.specularColorMap,Ie=!!p.specularIntensityMap,Xe=re&&!!p.transmissionMap,Et=re&&!!p.thicknessMap,ht=!!p.gradientMap,xt=!!p.alphaMap,St=p.alphaTest>0,Ce=!!p.alphaHash,Je=!!p.extensions,Ze=ci;p.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(Ze=i.toneMapping));let Xt=ae?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,kt={shaderID:N,shaderType:p.type,shaderName:p.name,vertexShader:F,fragmentShader:z,defines:p.defines,customVertexShaderID:k,customFragmentShaderID:U,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:C,batching:ue,batchingColor:ue&&_._colorsTexture!==null,instancing:$,instancingColor:$&&_.instanceColor!==null,instancingMorph:$&&_.morphTexture!==null,outputColorSpace:W===null?i.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:tt.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:G,matcap:ce,envMap:de,envMapMode:de&&R.mapping,envMapPMREM:ae,envMapMaxLod:ae?Xt.length-1:null,envMapSize:ae?Xt[0].width:null,aoMap:fe,lightMap:oe,bumpMap:ye,normalMap:ve,displacementMap:te,emissiveMap:Y,normalMapObjectSpace:ve&&p.normalMapType===Ug,normalMapTangentSpace:ve&&p.normalMapType===Ld,packedNormalMap:ve&&p.normalMapType===Ld&&PT(p.normalMap.format),metalnessMap:ie,roughnessMap:I,anisotropy:ee,anisotropyMap:D,clearcoat:T,clearcoatMap:se,clearcoatNormalMap:ge,clearcoatRoughnessMap:Se,diffuseRoughness:b,diffuseRoughnessMap:le,dispersion:L,retroreflection:j,iridescence:q,iridescenceMap:Ge,iridescenceThicknessMap:be,sheen:K,sheenColorMap:Ee,sheenRoughnessMap:ct,specularMap:nt,specularColorMap:xe,specularIntensityMap:Ie,transmission:re,transmissionMap:Xe,thicknessMap:Et,gradientMap:ht,opaque:p.transparent===!1&&p.blending===qa&&p.alphaToCoverage===!1,alphaMap:xt,alphaTest:St,alphaHash:Ce,combine:p.combine,mapUv:G&&f(p.map.channel),aoMapUv:fe&&f(p.aoMap.channel),lightMapUv:oe&&f(p.lightMap.channel),bumpMapUv:ye&&f(p.bumpMap.channel),normalMapUv:ve&&f(p.normalMap.channel),displacementMapUv:te&&f(p.displacementMap.channel),emissiveMapUv:Y&&f(p.emissiveMap.channel),metalnessMapUv:ie&&f(p.metalnessMap.channel),roughnessMapUv:I&&f(p.roughnessMap.channel),anisotropyMapUv:D&&f(p.anisotropyMap.channel),clearcoatMapUv:se&&f(p.clearcoatMap.channel),clearcoatNormalMapUv:ge&&f(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&f(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:le&&f(p.diffuseRoughnessMap.channel),iridescenceMapUv:Ge&&f(p.iridescenceMap.channel),iridescenceThicknessMapUv:be&&f(p.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&f(p.sheenColorMap.channel),sheenRoughnessMapUv:ct&&f(p.sheenRoughnessMap.channel),specularMapUv:nt&&f(p.specularMap.channel),specularColorMapUv:xe&&f(p.specularColorMap.channel),specularIntensityMapUv:Ie&&f(p.specularIntensityMap.channel),transmissionMapUv:Xe&&f(p.transmissionMap.channel),thicknessMapUv:Et&&f(p.thicknessMap.channel),alphaMapUv:xt&&f(p.alphaMap.channel),vertexTangents:!!x.attributes.tangent&&(ve||ee),vertexNormals:!!x.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!x.attributes.color&&x.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!x.attributes.uv&&(G||xt),fog:!!M,useFog:p.fog===!0,fogExp2:!!M&&M.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||x.attributes.normal===void 0&&ve===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:J,skinning:_.isSkinnedMesh===!0,hasPositionAttribute:x.attributes.position!==void 0,morphTargets:x.morphAttributes.position!==void 0,morphNormals:x.morphAttributes.normal!==void 0,morphColors:x.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:O,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numLightProbeGrids:y.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:i.shadowMap.enabled&&m.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:G&&p.map.isVideoTexture===!0&&tt.getTransfer(p.map.colorSpace)===dt,decodeVideoTextureEmissive:Y&&p.emissiveMap.isVideoTexture===!0&&tt.getTransfer(p.emissiveMap.colorSpace)===dt,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===li,flipSided:p.side===Jt,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:Je&&p.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Je&&p.extensions.multiDraw===!0||ue)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return kt.vertexUv1s=l.has(1),kt.vertexUv2s=l.has(2),kt.vertexUv3s=l.has(3),l.clear(),kt},getProgramCacheKey:function(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let m in p.defines)v.push(m),v.push(p.defines[m]);return p.isRawShaderMaterial===!1&&((function(m,g){m.push(g.precision),m.push(g.outputColorSpace),m.push(g.envMapMode),m.push(g.envMapPMREM),m.push(g.envMapMaxLod),m.push(g.envMapSize),m.push(g.mapUv),m.push(g.alphaMapUv),m.push(g.lightMapUv),m.push(g.aoMapUv),m.push(g.bumpMapUv),m.push(g.normalMapUv),m.push(g.displacementMapUv),m.push(g.emissiveMapUv),m.push(g.metalnessMapUv),m.push(g.roughnessMapUv),m.push(g.anisotropyMapUv),m.push(g.clearcoatMapUv),m.push(g.clearcoatNormalMapUv),m.push(g.clearcoatRoughnessMapUv),m.push(g.diffuseRoughnessMapUv),m.push(g.iridescenceMapUv),m.push(g.iridescenceThicknessMapUv),m.push(g.sheenColorMapUv),m.push(g.sheenRoughnessMapUv),m.push(g.specularMapUv),m.push(g.specularColorMapUv),m.push(g.specularIntensityMapUv),m.push(g.transmissionMapUv),m.push(g.thicknessMapUv),m.push(g.combine),m.push(g.fogExp2),m.push(g.sizeAttenuation),m.push(g.morphTargetsCount),m.push(g.numSunLights),m.push(g.numDirLights),m.push(g.numPointLights),m.push(g.numSpotLights),m.push(g.numSpotLightMaps),m.push(g.numHemiLights),m.push(g.numRectAreaLights),m.push(g.numSunLightShadows),m.push(g.numDirLightShadows),m.push(g.numPointLightShadows),m.push(g.numSpotLightShadows),m.push(g.numSpotLightShadowsWithMaps),m.push(g.numLightProbes),m.push(g.numLightProbeGrids),m.push(g.shadowMapType),m.push(g.toneMapping),m.push(g.numClippingPlanes),m.push(g.numClipIntersection),m.push(g.depthPacking)})(v,p),(function(m,g){a.disableAll(),g.instancing&&a.enable(0),g.instancingColor&&a.enable(1),g.instancingMorph&&a.enable(2),g.matcap&&a.enable(3),g.envMap&&a.enable(4),g.normalMapObjectSpace&&a.enable(5),g.normalMapTangentSpace&&a.enable(6),g.clearcoat&&a.enable(7),g.iridescence&&a.enable(8),g.alphaTest&&a.enable(9),g.vertexColors&&a.enable(10),g.vertexAlphas&&a.enable(11),g.vertexUv1s&&a.enable(12),g.vertexUv2s&&a.enable(13),g.vertexUv3s&&a.enable(14),g.vertexTangents&&a.enable(15),g.anisotropy&&a.enable(16),g.alphaHash&&a.enable(17),g.batching&&a.enable(18),g.dispersion&&a.enable(19),g.retroreflection&&a.enable(24),g.diffuseRoughness&&a.enable(25),g.batchingColor&&a.enable(20),g.gradientMap&&a.enable(21),g.packedNormalMap&&a.enable(22),g.vertexNormals&&a.enable(23),m.push(a.mask),a.disableAll(),g.fog&&a.enable(0),g.useFog&&a.enable(1),g.flatShading&&a.enable(2),g.logarithmicDepthBuffer&&a.enable(3),g.reversedDepthBuffer&&a.enable(4),g.skinning&&a.enable(5),g.morphTargets&&a.enable(6),g.morphNormals&&a.enable(7),g.morphColors&&a.enable(8),g.premultipliedAlpha&&a.enable(9),g.shadowMapEnabled&&a.enable(10),g.doubleSided&&a.enable(11),g.flipSided&&a.enable(12),g.useDepthPacking&&a.enable(13),g.dithering&&a.enable(14),g.transmission&&a.enable(15),g.sheen&&a.enable(16),g.opaque&&a.enable(17),g.pointsUvs&&a.enable(18),g.decodeVideoTexture&&a.enable(19),g.decodeVideoTextureEmissive&&a.enable(20),g.alphaToCoverage&&a.enable(21),g.numLightProbeGrids>0&&a.enable(22),g.hasPositionAttribute&&a.enable(23),m.push(a.mask)})(v,p),v.push(i.outputColorSpace)),v.push(p.customProgramCacheKey),v.join()},getUniforms:function(p){let v=d[p.type],m;if(v){let g=di[v];m=Qg.clone(g.uniforms)}else m=p.uniforms;return m},acquireProgram:function(p,v){let m=h.get(v);return m!==void 0?++m.usedTimes:(m=new CT(i,v,p,s),c.push(m),h.set(v,m)),m},releaseProgram:function(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}},releaseShaderCache:function(p){o.remove(p)},programs:c,dispose:function(){o.dispose()}}}function LT(){let i=new WeakMap;return{has:function(e){return i.has(e)},get:function(e){let t=i.get(e);return t===void 0&&(t={},i.set(e,t)),t},remove:function(e){i.delete(e)},update:function(e,t,n){i.get(e)[t]=n},dispose:function(){i=new WeakMap}}}function NT(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function _0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function y0(){let i=[],e=0,t=[],n=[],s=[];function r(o){let l=0;return o.isInstancedMesh&&(l+=2),o.isSkinnedMesh&&(l+=1),l}function a(o,l,c,h,u,d){let f=i[e];return f===void 0?(f={id:o.id,object:o,geometry:l,material:c,materialVariant:r(o),groupOrder:h,renderOrder:o.renderOrder,z:u,group:d},i[e]=f):(f.id=o.id,f.object=o,f.geometry=l,f.material=c,f.materialVariant=r(o),f.groupOrder=h,f.renderOrder=o.renderOrder,f.z=u,f.group=d),e++,f}return{opaque:t,transmissive:n,transparent:s,init:function(){e=0,t.length=0,n.length=0,s.length=0},push:function(o,l,c,h,u,d,f){f.reversedDepth===!0&&(u=-u);let p=a(o,l,c,h,u,d);c.transmission>0?n.push(p):c.transparent===!0?s.push(p):t.push(p)},unshift:function(o,l,c,h,u,d){let f=a(o,l,c,h,u,d);c.transmission>0?n.unshift(f):c.transparent===!0?s.unshift(f):t.unshift(f)},finish:function(){for(let o=e,l=i.length;o<l;o++){let c=i[o];if(c.id===null)break;c.id=null,c.object=null,c.geometry=null,c.material=null,c.group=null}},sort:function(o,l){t.length>1&&t.sort(o||NT),n.length>1&&n.sort(l||_0),s.length>1&&s.sort(l||_0)}}}function DT(){let i=new WeakMap;return{get:function(e,t){let n=i.get(e),s;return n===void 0?(s=new y0,i.set(e,[s])):t>=n.length?(s=new y0,n.push(s)):s=n[t],s},dispose:function(){i=new WeakMap}}}function FT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new P,color:new We};break;case"SpotLight":t={position:new P,direction:new P,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new P,halfWidth:new P,halfHeight:new P}}return i[e.id]=t,t}}}function BT(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new he,shadowCameraNear:1,shadowCameraFar:1e3}}return i[e.id]=t,t}}}var UT=0;function OT(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function zT(i){let e=new FT,t=BT(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let o=0;o<9;o++)n.probe.push(new P);let s=new P,r=new ke,a=new ke;return{setup:function(o){let l=0,c=0,h=0;for(let C=0;C<9;C++)n.probe[C].set(0,0,0);let u=0,d=0,f=0,p=0,v=0,m=0,g=0,_=0,y=0,M=0,x=0,S=0,E=0,R=0;o.sort(OT);for(let C=0,X=o.length;C<X;C++){let B=o[C],F=B.color,z=B.intensity,k=B.distance,U=null;if(B.shadow&&B.shadow.map&&(U=B.shadow.map.texture.format===Ps?B.shadow.map.texture:B.shadow.map.depthTexture||B.shadow.map.texture),B.isAmbientLight)l+=F.r*z,c+=F.g*z,h+=F.b*z;else if(B.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(B.sh.coefficients[O],z);R++}else if(B.isSunLight){let O=e.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let W=B.shadow,J=t.get(B);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[d]=J,n.sunShadowMap[d]=U;let $=W.getViewportCount();for(let ue=0;ue<$;ue++)n.sunShadowMatrix[f+ue]=W.getMatrix(ue),n.sunShadowCascade[f+ue]=W._cascadeData[ue];f+=$,d++}n.sun[u]=O,u++}else if(B.isDirectionalLight){let O=e.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){let W=B.shadow,J=t.get(B);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.directionalShadow[p]=J,n.directionalShadowMap[p]=U,n.directionalShadowMatrix[p]=B.shadow.matrix,y++}n.directional[p]=O,p++}else if(B.isSpotLight){let O=e.get(B);O.position.setFromMatrixPosition(B.matrixWorld),O.color.copy(F).multiplyScalar(z),O.distance=k,O.coneCos=Math.cos(B.angle),O.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),O.decay=B.decay,n.spot[m]=O;let W=B.shadow;if(B.map&&(n.spotLightMap[S]=B.map,S++,W.updateMatrices(B),B.castShadow&&E++),n.spotLightMatrix[m]=W.matrix,B.castShadow){let J=t.get(B);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,n.spotShadow[m]=J,n.spotShadowMap[m]=U,x++}m++}else if(B.isRectAreaLight){let O=e.get(B);O.color.copy(F).multiplyScalar(z),O.halfWidth.set(.5*B.width,0,0),O.halfHeight.set(0,.5*B.height,0),n.rectArea[g]=O,g++}else if(B.isPointLight){let O=e.get(B);if(O.color.copy(B.color).multiplyScalar(B.intensity),O.distance=B.distance,O.decay=B.decay,B.castShadow){let W=B.shadow,J=t.get(B);J.shadowIntensity=W.intensity,J.shadowBias=W.bias,J.shadowNormalBias=W.normalBias,J.shadowRadius=W.radius,J.shadowMapSize=W.mapSize,J.shadowCameraNear=W.camera.near,J.shadowCameraFar=W.camera.far,n.pointShadow[v]=J,n.pointShadowMap[v]=U,n.pointShadowMatrix[v]=B.shadow.matrix,M++}n.point[v]=O,v++}else if(B.isHemisphereLight){let O=e.get(B);O.skyColor.copy(B.color).multiplyScalar(z),O.groundColor.copy(B.groundColor).multiplyScalar(z),n.hemi[_]=O,_++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=_e.LTC_FLOAT_1,n.rectAreaLTC2=_e.LTC_FLOAT_2):(n.rectAreaLTC1=_e.LTC_HALF_1,n.rectAreaLTC2=_e.LTC_HALF_2)),n.ambient[0]=l,n.ambient[1]=c,n.ambient[2]=h;let N=n.hash;N.sunLength===u&&N.directionalLength===p&&N.pointLength===v&&N.spotLength===m&&N.rectAreaLength===g&&N.hemiLength===_&&N.numSunShadows===d&&N.numDirectionalShadows===y&&N.numPointShadows===M&&N.numSpotShadows===x&&N.numSpotMaps===S&&N.numLightProbes===R||(n.sun.length=u,n.directional.length=p,n.spot.length=m,n.rectArea.length=g,n.point.length=v,n.hemi.length=_,n.sunShadow.length=d,n.sunShadowMap.length=d,n.sunShadowMatrix.length=f,n.sunShadowCascade.length=f,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.directionalShadowMatrix.length=y,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-E,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=R,N.sunLength=u,N.directionalLength=p,N.pointLength=v,N.spotLength=m,N.rectAreaLength=g,N.hemiLength=_,N.numSunShadows=d,N.numDirectionalShadows=y,N.numPointShadows=M,N.numSpotShadows=x,N.numSpotMaps=S,N.numLightProbes=R,n.version=UT++)},setupView:function(o,l){let c=0,h=0,u=0,d=0,f=0,p=0,v=l.matrixWorldInverse;for(let m=0,g=o.length;m<g;m++){let _=o[m];if(_.isSunLight){let y=n.sun[c];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),c++}else if(_.isDirectionalLight){let y=n.directional[h];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),h++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(v),d++}else if(_.isRectAreaLight){let y=n.rectArea[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),a.identity(),r.copy(_.matrixWorld),r.premultiply(v),a.extractRotation(r),y.halfWidth.set(.5*_.width,0,0),y.halfHeight.set(0,.5*_.height,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),f++}else if(_.isPointLight){let y=n.point[u];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),u++}else if(_.isHemisphereLight){let y=n.hemi[p];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),p++}}},state:n}}function x0(i){let e=new zT(i),t=[],n=[],s=[],r={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:function(a){r.camera=a,t.length=0,n.length=0,s.length=0},state:r,setupLights:function(){e.setup(t),s.sort((a,o)=>a.priority-o.priority||a.id-o.id)},setupLightsView:function(a){e.setupView(t,a)},pushLight:function(a){a.isLightProbeGrid?s.push(a):t.push(a)},pushShadow:function(a){n.push(a)}}}function kT(i){let e=new WeakMap;return{get:function(t,n=0){let s=e.get(t),r;return s===void 0?(r=new x0(i),e.set(t,[r])):n>=s.length?(r=new x0(i),s.push(r)):r=s[n],r},dispose:function(){e=new WeakMap}}}var VT=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,GT=`uniform sampler2D shadow_pass;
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
}`,HT=[new P(1,0,0),new P(-1,0,0),new P(0,1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1)],WT=[new P(0,-1,0),new P(0,-1,0),new P(0,0,1),new P(0,0,-1),new P(0,-1,0),new P(0,-1,0)],S0=new ke,Za=new P,Qd=new P;function qT(i,e,t){let n=new ns,s=new he,r=new he,a=new ut,o=new jl,l=new Yl,c={},h=t.maxTextureSize,u={[Er]:Jt,[Jt]:Er,[li]:li},d=new oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new he},radius:{value:4}},vertexShader:VT,fragmentShader:GT}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new vt;p.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Bt(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Wa;let g=this.type;function _(S,E){let R=e.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new yn(s.x,s.y,{format:Ps,type:hi}):S.mapPass.width===S.map.width&&S.mapPass.height===S.map.height||S.mapPass.setSize(S.map.width,S.map.height),d.uniforms.shadow_pass.value=S.map.depthTexture,d.uniforms.resolution.value.set(S.map.width,S.map.height),d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,R,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,R,f,v,null)}function y(S,E,R,N){let C=null,X=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(X!==void 0)C=X;else if(C=R.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let B=C.uuid,F=E.uuid,z=c[B];z===void 0&&(z={},c[B]=z);let k=z[F];k===void 0&&(k=C.clone(),z[F]=k,E.addEventListener("dispose",x)),C=k}return C.visible=E.visible,C.wireframe=E.wireframe,C.side=N===Tr?E.shadowSide!==null?E.shadowSide:E.side:E.shadowSide!==null?E.shadowSide:u[E.side],C.alphaMap=E.alphaMap,C.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,C.map=E.map,C.clipShadows=E.clipShadows,C.clippingPlanes=E.clippingPlanes,C.clipIntersection=E.clipIntersection,C.displacementMap=E.displacementMap,C.displacementScale=E.displacementScale,C.displacementBias=E.displacementBias,C.wireframeLinewidth=E.wireframeLinewidth,C.linewidth=E.linewidth,R.isPointLight===!0&&C.isMeshDistanceMaterial===!0&&(i.properties.get(C).light=R),C}function M(S,E,R,N,C,X){if(S.visible===!1)return;if(S.layers.test(C)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&X===Tr)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let F=e.update(S),z=S.material;if(Array.isArray(z)){let k=F.groups;for(let U=0,O=k.length;U<O;U++){let W=k[U],J=z[W.materialIndex];if(J&&J.visible){let $=y(S,J,N,X);S.onBeforeShadow(i,S,E,R,F,$,W),i.renderBufferDirect(R,null,F,$,S,W),S.onAfterShadow(i,S,E,R,F,$,W)}}}else if(z.visible){let k=y(S,z,N,X);S.onBeforeShadow(i,S,E,R,F,k,null),i.renderBufferDirect(R,null,F,k,S,null),S.onAfterShadow(i,S,E,R,F,k,null)}}let B=S.children;for(let F=0,z=B.length;F<z;F++)M(B[F],E,R,N,C,X)}function x(S){S.target.removeEventListener("dispose",x);for(let E in c){let R=c[E],N=S.target.uuid;N in R&&(R[N].dispose(),delete R[N])}}this.render=function(S,E,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;this.type===ig&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Wa);let N=i.getRenderTarget(),C=i.getActiveCubeFace(),X=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Cs),B.buffers.depth.getReversed()===!0?B.buffers.color.setClear(0,0,0,0):B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);let F=g!==this.type;F&&E.traverse(function(z){z.material&&(Array.isArray(z.material)?z.material.forEach(k=>k.needsUpdate=!0):z.material.needsUpdate=!0)});for(let z=0,k=S.length;z<k;z++){let U=S[z],O=U.shadow;if(O===void 0){De("WebGLShadowMap:",U,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();s.multiply(W),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,O.mapSize.y=r.y));let J=i.state.buffers.depth.getReversed();if(O.camera._reversedDepth=J,O.map===null||F===!0){if(O.map!==null&&(O.map.depthTexture!==null&&(O.map.depthTexture.dispose(),O.map.depthTexture=null),O.map.dispose()),this.type===Tr){if(U.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}O.map=new yn(s.x,s.y,{format:Ps,type:hi,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),O.map.texture.name=U.name+".shadowMap",O.map.depthTexture=new Ii(s.x,s.y,Li),O.map.depthTexture.name=U.name+".shadowMapDepth",O.map.depthTexture.format=Rr,O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rs,O.map.depthTexture.magFilter=rs}else U.isPointLight?(O.map=new Ka(s.x),O.map.depthTexture=new Ia(s.x,os)):(O.map=new yn(s.x,s.y),O.map.depthTexture=new Ii(s.x,s.y,os)),O.map.depthTexture.name=U.name+".shadowMap",O.map.depthTexture.format=Rr,this.type===Wa?(O.map.depthTexture.compareFunction=J?Fd:Dd,O.map.depthTexture.minFilter=Ln,O.map.depthTexture.magFilter=Ln):(O.map.depthTexture.compareFunction=null,O.map.depthTexture.minFilter=rs,O.map.depthTexture.magFilter=rs);O.camera.updateProjectionMatrix()}O.map.isWebGLCubeRenderTarget===!0||O.map.width===s.x&&O.map.height===s.y||O.map.setSize(s.x,s.y);let $=O.map.isWebGLCubeRenderTarget?6:O.getViewportCount();U.isPointLight!==!0&&O.updateMatrices(U,R);let ue=4294967294&O.camera.layers.mask?O.camera.layers:R.layers;for(let G=0;G<$;G++){let ce=O.getCamera(G);if(U.isPointLight){let de=O.camera,ae=O.matrix,fe=U.distance||de.far;fe!==de.far&&(de.far=fe,de.updateProjectionMatrix()),Za.setFromMatrixPosition(U.matrixWorld),de.position.copy(Za),Qd.copy(de.position),Qd.add(HT[G]),de.up.copy(WT[G]),de.lookAt(Qd),de.updateMatrixWorld(),ae.makeTranslation(-Za.x,-Za.y,-Za.z),S0.multiplyMatrices(de.projectionMatrix,de.matrixWorldInverse),O._frustum.setFromProjectionMatrix(S0,de.coordinateSystem,de.reversedDepth)}if(O.map.isWebGLCubeRenderTarget)i.setRenderTarget(O.map,G),i.clear();else{G===0&&(i.setRenderTarget(O.map),i.clear());let de=O.getViewport(G);a.set(r.x*de.x,r.y*de.y,r.x*de.z,r.y*de.w),B.viewport(a)}n=O.getFrustum(G),M(E,R,ce,U,ue,this.type)}O.isPointLightShadow!==!0&&this.type===Tr&&_(O,R),O.needsUpdate=!1}g=this.type,m.needsUpdate=!1,i.setRenderTarget(N,C,X)}}function XT(i,e){let t=new function(){let I=!1,ee=new ut,T=null,b=new ut(0,0,0,0);return{setMask:function(L){T===L||I||(i.colorMask(L,L,L,L),T=L)},setLocked:function(L){I=L},setClear:function(L,j,q,K,re){re===!0&&(L*=K,j*=K,q*=K),ee.set(L,j,q,K),b.equals(ee)===!1&&(i.clearColor(L,j,q,K),b.copy(ee))},reset:function(){I=!1,T=null,b.set(-1,0,0,0)}}},n=new function(){let I=!1,ee=!1,T=null,b=null,L=null;return{setReversed:function(j){if(ee!==j){let q=e.get("EXT_clip_control");j?q.clipControlEXT(q.LOWER_LEFT_EXT,q.ZERO_TO_ONE_EXT):q.clipControlEXT(q.LOWER_LEFT_EXT,q.NEGATIVE_ONE_TO_ONE_EXT),ee=j;let K=L;L=null,this.setClear(K)}},getReversed:function(){return ee},setTest:function(j){j?ae(i.DEPTH_TEST):fe(i.DEPTH_TEST)},setMask:function(j){T===j||I||(i.depthMask(j),T=j)},setFunc:function(j){if(ee&&(j=Xg[j]),b!==j){switch(j){case Bu:i.depthFunc(i.NEVER);break;case Uu:i.depthFunc(i.ALWAYS);break;case Ou:i.depthFunc(i.LESS);break;case lc:i.depthFunc(i.LEQUAL);break;case zu:i.depthFunc(i.EQUAL);break;case ku:i.depthFunc(i.GEQUAL);break;case Vu:i.depthFunc(i.GREATER);break;case Gu:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}b=j}},setLocked:function(j){I=j},setClear:function(j){L!==j&&(L=j,ee&&(j=1-j),i.clearDepth(j))},reset:function(){I=!1,T=null,b=null,L=null,ee=!1}}},s=new function(){let I=!1,ee=null,T=null,b=null,L=null,j=null,q=null,K=null,re=null;return{setTest:function(D){I||(D?ae(i.STENCIL_TEST):fe(i.STENCIL_TEST))},setMask:function(D){ee===D||I||(i.stencilMask(D),ee=D)},setFunc:function(D,se,ge){T===D&&b===se&&L===ge||(i.stencilFunc(D,se,ge),T=D,b=se,L=ge)},setOp:function(D,se,ge){j===D&&q===se&&K===ge||(i.stencilOp(D,se,ge),j=D,q=se,K=ge)},setLocked:function(D){I=D},setClear:function(D){re!==D&&(i.clearStencil(D),re=D)},reset:function(){I=!1,ee=null,T=null,b=null,L=null,j=null,q=null,K=null,re=null}}},r={},a=new WeakMap,o={},l={},c={},h=new WeakMap,u=[],d=null,f=!1,p=null,v=null,m=null,g=null,_=null,y=null,M=null,x=new We(0,0,0),S=0,E=!1,R=null,N=null,C=null,X=null,B=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,k=0,U=i.getParameter(i.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),z=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),z=k>=2);let O=null,W={},J=i.getParameter(i.SCISSOR_BOX),$=i.getParameter(i.VIEWPORT),ue=new ut().fromArray(J),G=new ut().fromArray($);function ce(I,ee,T,b){let L=new Uint8Array(4),j=i.createTexture();i.bindTexture(I,j),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let q=0;q<T;q++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(ee,0,i.RGBA,1,1,b,0,i.RGBA,i.UNSIGNED_BYTE,L):i.texImage2D(ee+q,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,L);return j}let de={};function ae(I){o[I]!==!0&&(i.enable(I),o[I]=!0)}function fe(I){o[I]!==!1&&(i.disable(I),o[I]=!1)}de[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),de[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),de[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),de[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),t.setClear(0,0,0,1),n.setClear(1),s.setClear(0),ae(i.DEPTH_TEST),n.setFunc(lc),te(!1),Y(Lu),ae(i.CULL_FACE),ve(Cs);let oe={[Ar]:i.FUNC_ADD,[rg]:i.FUNC_SUBTRACT,[ag]:i.FUNC_REVERSE_SUBTRACT};oe[og]=i.MIN,oe[lg]=i.MAX;let ye={[cg]:i.ZERO,[hg]:i.ONE,[ug]:i.SRC_COLOR,[pg]:i.SRC_ALPHA,[yg]:i.SRC_ALPHA_SATURATE,[vg]:i.DST_COLOR,[mg]:i.DST_ALPHA,[dg]:i.ONE_MINUS_SRC_COLOR,[fg]:i.ONE_MINUS_SRC_ALPHA,[_g]:i.ONE_MINUS_DST_COLOR,[gg]:i.ONE_MINUS_DST_ALPHA,[xg]:i.CONSTANT_COLOR,[Sg]:i.ONE_MINUS_CONSTANT_COLOR,[Mg]:i.CONSTANT_ALPHA,[bg]:i.ONE_MINUS_CONSTANT_ALPHA};function ve(I,ee,T,b,L,j,q,K,re,D){if(I!==Cs){if(f===!1&&(ae(i.BLEND),f=!0),I===sg)L=L||ee,j=j||T,q=q||b,ee===v&&L===_||(i.blendEquationSeparate(oe[ee],oe[L]),v=ee,_=L),T===m&&b===g&&j===y&&q===M||(i.blendFuncSeparate(ye[T],ye[b],ye[j],ye[q]),m=T,g=b,y=j,M=q),K.equals(x)!==!1&&re===S||(i.blendColor(K.r,K.g,K.b,re),x.copy(K),S=re),p=I,E=!1;else if(I!==p||D!==E){if(v===Ar&&_===Ar||(i.blendEquation(i.FUNC_ADD),v=Ar,_=Ar),D)switch(I){case qa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nu:i.blendFunc(i.ONE,i.ONE);break;case Du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Fu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Fe("WebGLState: Invalid blending: ",I)}else switch(I){case qa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Nu:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Du:Fe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fu:Fe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Fe("WebGLState: Invalid blending: ",I)}m=null,g=null,y=null,M=null,x.set(0,0,0),S=0,p=I,E=D}}else f===!0&&(fe(i.BLEND),f=!1)}function te(I){R!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),R=I)}function Y(I){I!==tg?(ae(i.CULL_FACE),I!==N&&(I===Lu?i.cullFace(i.BACK):I===ng?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):fe(i.CULL_FACE),N=I}function ie(I,ee,T){I?(ae(i.POLYGON_OFFSET_FILL),X===ee&&B===T||(X=ee,B=T,n.getReversed()&&(ee=-ee,T=-T),i.polygonOffset(ee,T))):fe(i.POLYGON_OFFSET_FILL)}return{buffers:{color:t,depth:n,stencil:s},enable:ae,disable:fe,bindFramebuffer:function(I,ee){return c[I]!==ee&&(i.bindFramebuffer(I,ee),c[I]=ee,I===i.DRAW_FRAMEBUFFER&&(c[i.FRAMEBUFFER]=ee),I===i.FRAMEBUFFER&&(c[i.DRAW_FRAMEBUFFER]=ee),!0)},drawBuffers:function(I,ee){let T=u,b=!1;if(I){T=h.get(ee),T===void 0&&(T=[],h.set(ee,T));let L=I.textures;if(T.length!==L.length||T[0]!==i.COLOR_ATTACHMENT0){for(let j=0,q=L.length;j<q;j++)T[j]=i.COLOR_ATTACHMENT0+j;T.length=L.length,b=!0}}else T[0]!==i.BACK&&(T[0]=i.BACK,b=!0);b&&i.drawBuffers(T)},useProgram:function(I){return d!==I&&(i.useProgram(I),d=I,!0)},setBlending:ve,setMaterial:function(I,ee){I.side===li?fe(i.CULL_FACE):ae(i.CULL_FACE);let T=I.side===Jt;ee&&(T=!T),te(T),I.blending===qa&&I.transparent===!1?ve(Cs):ve(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),n.setFunc(I.depthFunc),n.setTest(I.depthTest),n.setMask(I.depthWrite),t.setMask(I.colorWrite);let b=I.stencilWrite;s.setTest(b),b&&(s.setMask(I.stencilWriteMask),s.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),s.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),ie(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ae(i.SAMPLE_ALPHA_TO_COVERAGE):fe(i.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:te,setCullFace:Y,setLineWidth:function(I){I!==C&&(z&&i.lineWidth(I),C=I)},setPolygonOffset:ie,setScissorTest:function(I){I?ae(i.SCISSOR_TEST):fe(i.SCISSOR_TEST)},activeTexture:function(I){I===void 0&&(I=i.TEXTURE0+F-1),O!==I&&(i.activeTexture(I),O=I)},bindTexture:function(I,ee,T){T===void 0&&(T=O===null?i.TEXTURE0+F-1:O);let b=W[T];b===void 0&&(b={type:void 0,texture:void 0},W[T]=b),b.type===I&&b.texture===ee||(O!==T&&(i.activeTexture(T),O=T),i.bindTexture(I,ee||de[I]),b.type=I,b.texture=ee)},unbindTexture:function(){let I=W[O];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)},compressedTexImage2D:function(){try{i.compressedTexImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}},compressedTexImage3D:function(){try{i.compressedTexImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}},texImage2D:function(){try{i.texImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}},texImage3D:function(){try{i.texImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}},pixelStorei:function(I,ee){l[I]!==ee&&(i.pixelStorei(I,ee),l[I]=ee)},getParameter:function(I){return l[I]!==void 0?l[I]:i.getParameter(I)},updateUBOMapping:function(I,ee){let T=a.get(ee);T===void 0&&(T=new WeakMap,a.set(ee,T));let b=T.get(I);b===void 0&&(b=i.getUniformBlockIndex(ee,I.name),i.uniformBlockBinding(ee,b,b),T.set(I,b))},uniformBlockBinding:function(I,ee,T){let b=a.get(ee).get(I);r[b]!==T&&(i.bindBufferBase(i.UNIFORM_BUFFER,b,T),r[b]=T)},texStorage2D:function(){try{i.texStorage2D(...arguments)}catch(I){Fe("WebGLState:",I)}},texStorage3D:function(){try{i.texStorage3D(...arguments)}catch(I){Fe("WebGLState:",I)}},texSubImage2D:function(){try{i.texSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}},texSubImage3D:function(){try{i.texSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}},compressedTexSubImage2D:function(){try{i.compressedTexSubImage2D(...arguments)}catch(I){Fe("WebGLState:",I)}},compressedTexSubImage3D:function(){try{i.compressedTexSubImage3D(...arguments)}catch(I){Fe("WebGLState:",I)}},scissor:function(I){ue.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),ue.copy(I))},viewport:function(I){G.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),G.copy(I))},reset:function(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),n.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),o={},l={},O=null,W={},c={},r={},h=new WeakMap,u=[],d=null,f=!1,p=null,v=null,m=null,g=null,_=null,y=null,M=null,x=new We(0,0,0),S=0,E=!1,R=null,N=null,C=null,X=null,B=null,ue.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),t.reset(),n.reset(),s.reset()}}}function jT(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator<"u"&&/OculusBrowser/g.test(navigator.userAgent),c=new he,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,v=new FinalizationRegistry(T=>p.delete(T)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,b){return m?new OffscreenCanvas(T,b):ya("canvas")}function _(T,b,L){let j=1,q=ee(T);if((q.width>L||q.height>L)&&(j=L/Math.max(q.width,q.height)),j<1){if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let K=Math.floor(j*q.width),re=Math.floor(j*q.height);d===void 0&&(d=g(K,re));let D=b?g(K,re):d;return D.width=K,D.height=re,D.getContext("2d").drawImage(T,0,0,K,re),De("WebGLRenderer: Texture has been resized from ("+q.width+"x"+q.height+") to ("+K+"x"+re+")."),D}return"data"in T&&De("WebGLRenderer: Image in DataTexture is too big ("+q.width+"x"+q.height+")."),T}return T}function y(T){return T.generateMipmaps}function M(T){i.generateMipmap(T)}function x(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(T,b,L,j,q,K=!1){if(T!==null){if(i[T]!==void 0)return i[T];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let re;j&&(re=e.get("EXT_texture_norm16"),re||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let D=b;if(b===i.RED&&(L===i.FLOAT&&(D=i.R32F),L===i.HALF_FLOAT&&(D=i.R16F),L===i.UNSIGNED_BYTE&&(D=i.R8),L===i.UNSIGNED_SHORT&&re&&(D=re.R16_EXT),L===i.SHORT&&re&&(D=re.R16_SNORM_EXT)),b===i.RED_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.R8UI),L===i.UNSIGNED_SHORT&&(D=i.R16UI),L===i.UNSIGNED_INT&&(D=i.R32UI),L===i.BYTE&&(D=i.R8I),L===i.SHORT&&(D=i.R16I),L===i.INT&&(D=i.R32I)),b===i.RG&&(L===i.FLOAT&&(D=i.RG32F),L===i.HALF_FLOAT&&(D=i.RG16F),L===i.UNSIGNED_BYTE&&(D=i.RG8),L===i.UNSIGNED_SHORT&&re&&(D=re.RG16_EXT),L===i.SHORT&&re&&(D=re.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.RG8UI),L===i.UNSIGNED_SHORT&&(D=i.RG16UI),L===i.UNSIGNED_INT&&(D=i.RG32UI),L===i.BYTE&&(D=i.RG8I),L===i.SHORT&&(D=i.RG16I),L===i.INT&&(D=i.RG32I)),b===i.RGB_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.RGB8UI),L===i.UNSIGNED_SHORT&&(D=i.RGB16UI),L===i.UNSIGNED_INT&&(D=i.RGB32UI),L===i.BYTE&&(D=i.RGB8I),L===i.SHORT&&(D=i.RGB16I),L===i.INT&&(D=i.RGB32I)),b===i.RGBA_INTEGER&&(L===i.UNSIGNED_BYTE&&(D=i.RGBA8UI),L===i.UNSIGNED_SHORT&&(D=i.RGBA16UI),L===i.UNSIGNED_INT&&(D=i.RGBA32UI),L===i.BYTE&&(D=i.RGBA8I),L===i.SHORT&&(D=i.RGBA16I),L===i.INT&&(D=i.RGBA32I)),b===i.RGB&&(L===i.UNSIGNED_SHORT&&re&&(D=re.RGB16_EXT),L===i.SHORT&&re&&(D=re.RGB16_SNORM_EXT),L===i.UNSIGNED_INT_5_9_9_9_REV&&(D=i.RGB9_E5),L===i.UNSIGNED_INT_10F_11F_11F_REV&&(D=i.R11F_G11F_B10F)),b===i.RGBA){let se=K?Nd:tt.getTransfer(q);L===i.FLOAT&&(D=i.RGBA32F),L===i.HALF_FLOAT&&(D=i.RGBA16F),L===i.UNSIGNED_BYTE&&(D=se===dt?i.SRGB8_ALPHA8:i.RGBA8),L===i.UNSIGNED_SHORT&&re&&(D=re.RGBA16_EXT),L===i.SHORT&&re&&(D=re.RGBA16_SNORM_EXT),L===i.UNSIGNED_SHORT_4_4_4_4&&(D=i.RGBA4),L===i.UNSIGNED_SHORT_5_5_5_1&&(D=i.RGB5_A1)}return D!==i.R16F&&D!==i.R32F&&D!==i.RG16F&&D!==i.RG32F&&D!==i.RGBA16F&&D!==i.RGBA32F||e.get("EXT_color_buffer_float"),D}function E(T,b){let L;return T?b===null||b===os||b===Rs?L=i.DEPTH24_STENCIL8:b===Li?L=i.DEPTH32F_STENCIL8:b===Ya&&(L=i.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===os||b===Rs?L=i.DEPTH_COMPONENT24:b===Li?L=i.DEPTH_COMPONENT32F:b===Ya&&(L=i.DEPTH_COMPONENT16),L}function R(T,b){return y(T)===!0||T.isFramebufferTexture&&T.minFilter!==rs&&T.minFilter!==Ln?Math.log2(Math.max(b.width,b.height))+1:T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?b.mipmaps.length:1}function N(T){let b=new WeakRef(T);n.get(T).__ref=b,p.add(b),v.register(T,b,b)}function C(T){let b=n.get(T).__ref;b!==void 0&&(p.delete(b),v.unregister(b))}function X(T){F(T.target)}function B(T){z(T.target)}function F(T){T.removeEventListener("dispose",X),C(T),(function(b){let L=n.get(b);if(L.__webglInit===void 0)return;let j=b.source,q=f.get(j);if(q){let K=q[L.__cacheKey];K.usedTimes--,K.usedTimes===0&&k(b),Object.keys(q).length===0&&f.delete(j)}n.remove(b)})(T),T.isVideoTexture&&h.delete(T),T.isHTMLTexture&&u.delete(T)}function z(T){T.removeEventListener("dispose",B),C(T),(function(b){let L=n.get(b);L.__depthDisposeCallback&&L.__depthDisposeCallback();let j=b.depthTexture;if(j&&j.renderTarget===b&&F(j),b.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(L.__webglFramebuffer[K]))for(let re=0;re<L.__webglFramebuffer[K].length;re++)i.deleteFramebuffer(L.__webglFramebuffer[K][re]);else i.deleteFramebuffer(L.__webglFramebuffer[K]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[K])}else{if(Array.isArray(L.__webglFramebuffer))for(let K=0;K<L.__webglFramebuffer.length;K++)i.deleteFramebuffer(L.__webglFramebuffer[K]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let K=0;K<L.__webglColorRenderbuffer.length;K++)L.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[K]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let q=b.textures;for(let K=0,re=q.length;K<re;K++){let D=n.get(q[K]);D.__webglTexture&&(i.deleteTexture(D.__webglTexture),a.memory.textures--),n.remove(q[K])}n.remove(b)})(T)}function k(T){let b=n.get(T);i.deleteTexture(b.__webglTexture);let L=T.source;delete f.get(L)[b.__cacheKey],a.memory.textures--}let U=0;function O(T,b){let L=n.get(T);if(T.isVideoTexture&&(function(j){let q=a.render.frame;h.get(j)!==q&&(h.set(j,q),j.update())})(T),T.isRenderTargetTexture===!1&&T.isExternalTexture!==!0&&T.version>0&&L.__version!==T.version){let j=T.image;if(j===null)De("WebGLRenderer: Texture marked for update but no image data found.");else{if(j.complete!==!1)return void ae(L,T,b);De("WebGLRenderer: Texture marked for update but image is incomplete")}}else T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,L.__webglTexture,i.TEXTURE0+b)}function W(T,b){let L=n.get(T);T.version>0&&L.__version!==T.version?(function(j,q,K){if(q.image.length!==6)return;let re=ce(j,q),D=q.source;t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture,i.TEXTURE0+K);let se=n.get(D);if(D.version!==se.__version||re===!0){t.activeTexture(i.TEXTURE0+K);let ge=tt.getPrimaries(tt.workingColorSpace),Se=q.colorSpace===Is?null:tt.getPrimaries(q.colorSpace),le=q.colorSpace===Is||ge===Se?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,q.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,q.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,le);let Ge=q.isCompressedTexture||q.image[0].isCompressedTexture,be=q.image[0]&&q.image[0].isDataTexture,Ee=[];for(let Ce=0;Ce<6;Ce++)Ee[Ce]=Ge||be?be?q.image[Ce].image:q.image[Ce]:_(q.image[Ce],!0,s.maxCubemapSize),Ee[Ce]=I(q,Ee[Ce]);let ct=Ee[0],nt=r.convert(q.format,q.colorSpace),xe=r.convert(q.type),Ie=S(q.internalFormat,nt,xe,q.normalized,q.colorSpace),Xe=q.isVideoTexture!==!0,Et=se.__version===void 0||re===!0,ht=D.dataReady,xt,St=R(q,ct);if(G(i.TEXTURE_CUBE_MAP,q),q.isDepthTexture){if(Ie=E(q.format===ls,q.type),Et)if(Xe)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,Ie,ct.width,ct.height);else for(let Ce=0;Ce<6;Ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ie,ct.width,ct.height,0,nt,xe,null)}else if(Ge){Xe&&Et&&t.texStorage2D(i.TEXTURE_CUBE_MAP,St,Ie,ct.width,ct.height);for(let Ce=0;Ce<6;Ce++){xt=Ee[Ce].mipmaps;for(let Je=0;Je<xt.length;Je++){let Ze=xt[Je];q.format!==Ni?nt!==null?Xe?ht&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Je,0,0,Ze.width,Ze.height,nt,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Je,Ie,Ze.width,Ze.height,0,Ze.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Xe?ht&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Je,0,0,Ze.width,Ze.height,nt,xe,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Je,Ie,Ze.width,Ze.height,0,nt,xe,Ze.data)}}}else{if(xt=q.mipmaps,Xe&&Et){xt.length>0&&St++;let Ce=ee(Ee[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,St,Ie,Ce.width,Ce.height)}for(let Ce=0;Ce<6;Ce++)if(be){Xe?ht&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,Ee[Ce].width,Ee[Ce].height,nt,xe,Ee[Ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ie,Ee[Ce].width,Ee[Ce].height,0,nt,xe,Ee[Ce].data);for(let Je=0;Je<xt.length;Je++){let Ze=xt[Je].image[Ce].image;Xe?ht&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Je+1,0,0,Ze.width,Ze.height,nt,xe,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Je+1,Ie,Ze.width,Ze.height,0,nt,xe,Ze.data)}}else{Xe?ht&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,0,0,nt,xe,Ee[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,0,Ie,nt,xe,Ee[Ce]);for(let Je=0;Je<xt.length;Je++){let Ze=xt[Je];Xe?ht&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Je+1,0,0,nt,xe,Ze.image[Ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ce,Je+1,Ie,nt,xe,Ze.image[Ce])}}}y(q)&&q.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),se.__version=D.version,q.onUpdate&&q.onUpdate(q)}j.__version=q.version})(L,T,b):t.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+b)}let J={[Ag]:i.REPEAT,[uc]:i.CLAMP_TO_EDGE,[Cg]:i.MIRRORED_REPEAT},$={[rs]:i.NEAREST,[Rg]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[Ln]:i.LINEAR,[dc]:i.LINEAR_MIPMAP_NEAREST,[as]:i.LINEAR_MIPMAP_LINEAR},ue={[Og]:i.NEVER,[Bd]:i.ALWAYS,[zg]:i.LESS,[Dd]:i.LEQUAL,[kg]:i.EQUAL,[Fd]:i.GEQUAL,[Vg]:i.GREATER,[Gg]:i.NOTEQUAL};function G(T,b){if(b.type!==Li||e.has("OES_texture_float_linear")!==!1||b.magFilter!==Ln&&b.magFilter!==dc&&b.magFilter!==ja&&b.magFilter!==as&&b.minFilter!==Ln&&b.minFilter!==dc&&b.minFilter!==ja&&b.minFilter!==as||De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,J[b.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,J[b.wrapT]),T!==i.TEXTURE_3D&&T!==i.TEXTURE_2D_ARRAY||i.texParameteri(T,i.TEXTURE_WRAP_R,J[b.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,$[b.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,$[b.minFilter]),b.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ue[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===rs||b.minFilter!==ja&&b.minFilter!==as||b.type===Li&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let L=e.get("EXT_texture_filter_anisotropic");i.texParameterf(T,L.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function ce(T,b){let L=!1;T.__webglInit===void 0&&(T.__webglInit=!0,b.addEventListener("dispose",X),N(b));let j=b.source,q=f.get(j);q===void 0&&(q={},f.set(j,q));let K=(function(re){let D=[];return D.push(re.wrapS),D.push(re.wrapT),D.push(re.wrapR||0),D.push(re.magFilter),D.push(re.minFilter),D.push(re.anisotropy),D.push(re.internalFormat),D.push(re.format),D.push(re.type),D.push(re.generateMipmaps),D.push(re.mipmapsAutoUpdate),D.push(re.premultiplyAlpha),D.push(re.flipY),D.push(re.unpackAlignment),D.push(re.colorSpace),D.join()})(b);if(K!==T.__cacheKey){q[K]===void 0&&(q[K]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,L=!0),q[K].usedTimes++;let re=q[T.__cacheKey];re!==void 0&&(q[T.__cacheKey].usedTimes--,re.usedTimes===0&&k(b)),T.__cacheKey=K,T.__webglTexture=q[K].texture}return L}function de(T,b,L){return Math.floor(Math.floor(T/L)/b)}function ae(T,b,L){let j=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(j=i.TEXTURE_3D);let q=ce(T,b),K=b.source;t.bindTexture(j,T.__webglTexture,i.TEXTURE0+L);let re=n.get(K);if(K.version!==re.__version||q===!0){if(t.activeTexture(i.TEXTURE0+L),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){let xe=tt.getPrimaries(tt.workingColorSpace),Ie=b.colorSpace===Is?null:tt.getPrimaries(b.colorSpace),Xe=b.colorSpace===Is||xe===Ie?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let D=_(b.image,!1,s.maxTextureSize);D=I(b,D);let se=r.convert(b.format,b.colorSpace),ge=r.convert(b.type),Se,le=S(b.internalFormat,se,ge,b.normalized,b.colorSpace,b.isVideoTexture);G(j,b);let Ge=b.mipmaps,be=b.isVideoTexture!==!0,Ee=re.__version===void 0||q===!0,ct=K.dataReady,nt=R(b,D);if(b.isDepthTexture)le=E(b.format===ls,b.type),Ee&&(be?t.texStorage2D(i.TEXTURE_2D,1,le,D.width,D.height):t.texImage2D(i.TEXTURE_2D,0,le,D.width,D.height,0,se,ge,null));else if(b.isDataTexture)if(Ge.length>0){be&&Ee&&t.texStorage2D(i.TEXTURE_2D,nt,le,Ge[0].width,Ge[0].height);for(let xe=0,Ie=Ge.length;xe<Ie;xe++)Se=Ge[xe],be?ct&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,se,ge,Se.data):t.texImage2D(i.TEXTURE_2D,xe,le,Se.width,Se.height,0,se,ge,Se.data);b.generateMipmaps=!1}else be?(Ee&&t.texStorage2D(i.TEXTURE_2D,nt,le,D.width,D.height),ct&&(function(xe,Ie,Xe,Et){let ht=xe.updateRanges;if(ht.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,Ie.width,Ie.height,Xe,Et,Ie.data);else{ht.sort((Ze,Xt)=>Ze.start-Xt.start);let xt=0;for(let Ze=1;Ze<ht.length;Ze++){let Xt=ht[xt],kt=ht[Ze],At=Xt.start+Xt.count,jt=de(kt.start,Ie.width,4),mi=de(Xt.start,Ie.width,4);kt.start<=At+1&&jt===mi&&de(kt.start+kt.count-1,Ie.width,4)===jt?Xt.count=Math.max(Xt.count,kt.start+kt.count-Xt.start):(++xt,ht[xt]=kt)}ht.length=xt+1;let St=t.getParameter(i.UNPACK_ROW_LENGTH),Ce=t.getParameter(i.UNPACK_SKIP_PIXELS),Je=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,Ie.width);for(let Ze=0,Xt=ht.length;Ze<Xt;Ze++){let kt=ht[Ze],At=Math.floor(kt.start/4),jt=Math.ceil(kt.count/4),mi=At%Ie.width,V=Math.floor(At/Ie.width),_o=jt;t.pixelStorei(i.UNPACK_SKIP_PIXELS,mi),t.pixelStorei(i.UNPACK_SKIP_ROWS,V),t.texSubImage2D(i.TEXTURE_2D,0,mi,V,_o,1,Xe,Et,Ie.data)}xe.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,St),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Ce),t.pixelStorei(i.UNPACK_SKIP_ROWS,Je)}})(b,D,se,ge)):t.texImage2D(i.TEXTURE_2D,0,le,D.width,D.height,0,se,ge,D.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){be&&Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,le,Ge[0].width,Ge[0].height,D.depth);for(let xe=0,Ie=Ge.length;xe<Ie;xe++)if(Se=Ge[xe],b.format!==Ni)if(se!==null)if(be){if(ct)if(b.layerUpdates.size>0){let Xe=Xd(Se.width,Se.height,b.format,b.type);for(let Et of b.layerUpdates){let ht=Se.data.subarray(Et*Xe/Se.data.BYTES_PER_ELEMENT,(Et+1)*Xe/Se.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,Et,Se.width,Se.height,1,se,ht)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Se.width,Se.height,D.depth,se,Se.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xe,le,Se.width,Se.height,D.depth,0,Se.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else be?ct&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,xe,0,0,0,Se.width,Se.height,D.depth,se,ge,Se.data):t.texImage3D(i.TEXTURE_2D_ARRAY,xe,le,Se.width,Se.height,D.depth,0,se,ge,Se.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{be&&Ee&&t.texStorage2D(i.TEXTURE_2D,nt,le,Ge[0].width,Ge[0].height);for(let xe=0,Ie=Ge.length;xe<Ie;xe++)Se=Ge[xe],b.format!==Ni?se!==null?be?ct&&t.compressedTexSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,se,Se.data):t.compressedTexImage2D(i.TEXTURE_2D,xe,le,Se.width,Se.height,0,Se.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):be?ct&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,Se.width,Se.height,se,ge,Se.data):t.texImage2D(i.TEXTURE_2D,xe,le,Se.width,Se.height,0,se,ge,Se.data)}else if(b.isDataArrayTexture)if(be){if(Ee&&t.texStorage3D(i.TEXTURE_2D_ARRAY,nt,le,D.width,D.height,D.depth),ct)if(b.layerUpdates.size>0){let xe=Xd(D.width,D.height,b.format,b.type);for(let Ie of b.layerUpdates){let Xe=D.data.subarray(Ie*xe/D.data.BYTES_PER_ELEMENT,(Ie+1)*xe/D.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ie,D.width,D.height,1,se,ge,Xe)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,D.width,D.height,D.depth,se,ge,D.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,le,D.width,D.height,D.depth,0,se,ge,D.data);else if(b.isData3DTexture)be?(Ee&&t.texStorage3D(i.TEXTURE_3D,nt,le,D.width,D.height,D.depth),ct&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,D.width,D.height,D.depth,se,ge,D.data)):t.texImage3D(i.TEXTURE_3D,0,le,D.width,D.height,D.depth,0,se,ge,D.data);else if(b.isFramebufferTexture){if(Ee)if(be)t.texStorage2D(i.TEXTURE_2D,nt,le,D.width,D.height);else{let xe=D.width,Ie=D.height;for(let Xe=0;Xe<nt;Xe++)t.texImage2D(i.TEXTURE_2D,Xe,le,xe,Ie,0,se,ge,null),xe>>=1,Ie>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in i){let xe=i.canvas;if(xe.hasAttribute("layoutsubtree")||xe.setAttribute("layoutsubtree","true"),D.parentNode!==xe)return xe.appendChild(D),u.add(b),xe.onpaint=Ie=>{let Xe=Ie.changedElements;for(let Et of u)Xe.includes(Et.image)&&(Et.needsUpdate=!0)},void xe.requestPaint();if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,D);else{let Xe=i.RGBA,Et=i.RGBA,ht=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,Xe,Et,ht,D)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Ge.length>0){if(be&&Ee){let xe=ee(Ge[0]);t.texStorage2D(i.TEXTURE_2D,nt,le,xe.width,xe.height)}for(let xe=0,Ie=Ge.length;xe<Ie;xe++)Se=Ge[xe],be?ct&&t.texSubImage2D(i.TEXTURE_2D,xe,0,0,se,ge,Se):t.texImage2D(i.TEXTURE_2D,xe,le,se,ge,Se);b.generateMipmaps=!1}else if(be){if(Ee){let xe=ee(D);t.texStorage2D(i.TEXTURE_2D,nt,le,xe.width,xe.height)}ct&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,se,ge,D)}else t.texImage2D(i.TEXTURE_2D,0,le,se,ge,D);y(b)&&b.mipmapsAutoUpdate===!0&&M(j),re.__version=K.version,b.onUpdate&&b.onUpdate(b)}T.__version=b.version}function fe(T,b,L,j,q,K){let re=r.convert(L.format,L.colorSpace),D=r.convert(L.type),se=S(L.internalFormat,re,D,L.normalized,L.colorSpace),ge=n.get(b),Se=n.get(L);if(Se.__renderTarget=b,!ge.__hasExternalTextures){let le=Math.max(1,b.width>>K),Ge=Math.max(1,b.height>>K);q===i.TEXTURE_3D||q===i.TEXTURE_2D_ARRAY?t.texImage3D(q,K,se,le,Ge,b.depth,0,re,D,null):t.texImage2D(q,K,se,le,Ge,0,re,D,null)}t.bindFramebuffer(i.FRAMEBUFFER,T),ie(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,q,Se.__webglTexture,0,Y(b)):(q===i.TEXTURE_2D||q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,q,Se.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oe(T,b,L){if(i.bindRenderbuffer(i.RENDERBUFFER,T),b.depthBuffer){let j=b.depthTexture,q=j&&j.isDepthTexture?j.type:null,K=E(b.stencilBuffer,q),re=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ie(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(b),K,b.width,b.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(b),K,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,K,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,T)}else{let j=b.textures;for(let q=0;q<j.length;q++){let K=j[q],re=r.convert(K.format,K.colorSpace),D=r.convert(K.type),se=S(K.internalFormat,re,D,K.normalized,K.colorSpace);ie(b)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y(b),se,b.width,b.height):L?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y(b),se,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,se,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ye(T,b,L){let j=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,T),!b.depthTexture||!b.depthTexture.isDepthTexture)throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let q=n.get(b.depthTexture);q.__renderTarget=b;let K=j?b.depthTexture.image[0]:b.depthTexture.image;q.__webglTexture&&K.width===b.width&&K.height===b.height||(K.width=b.width,K.height=b.height,b.depthTexture.needsUpdate=!0),j?W(b.depthTexture,0):O(b.depthTexture,0);let re=q.__webglTexture,D=Y(b),se=j?i.TEXTURE_CUBE_MAP_POSITIVE_X+L:i.TEXTURE_2D,ge=b.depthTexture.format===ls?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Rr)ie(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,se,re,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,ge,se,re,0);else{if(b.depthTexture.format!==ls)throw new Error("THREE.WebGLTextures: Unknown depthTexture format.");ie(b)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ge,se,re,0,D):i.framebufferTexture2D(i.FRAMEBUFFER,ge,se,re,0)}}function ve(T){let b=n.get(T),L=T.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==T.depthTexture){let j=T.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),j){let q=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,j.removeEventListener("dispose",q)};j.addEventListener("dispose",q),b.__depthDisposeCallback=q}b.__boundDepthTexture=j}if(T.depthTexture&&!b.__autoAllocateDepthBuffer)if(L)for(let j=0;j<6;j++)ye(b.__webglFramebuffer[j],T,j);else T.texture.mipmaps.length>0?ye(b.__webglFramebuffer[0],T,0):ye(b.__webglFramebuffer,T,0);else if(L){b.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[j]),b.__webglDepthbuffer[j]===void 0)b.__webglDepthbuffer[j]=i.createRenderbuffer(),oe(b.__webglDepthbuffer[j],T,!1);else{let q=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=b.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,K)}}else if(T.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),oe(b.__webglDepthbuffer,T,!1);else{let j=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}t.bindFramebuffer(i.FRAMEBUFFER,null)}let te=[];function Y(T){return Math.min(s.maxSamples,T.samples)}function ie(T){let b=n.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function I(T,b){let L=T.colorSpace,j=T.format,q=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||L!==yc&&L!==Is&&(tt.getTransfer(L)===dt?j===Ni&&q===Wn||De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Fe("WebGLTextures: Unsupported texture color space:",L)),b}function ee(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=function(){let T=U;return T>=s.maxTextures&&De("WebGLTextures: Trying to use "+(T+1)+" texture units while this GPU supports only "+s.maxTextures),U+=1,T},this.resetTextureUnits=function(){U=0},this.getTextureUnits=function(){return U},this.setTextureUnits=function(T){U=T},this.setTexture2D=O,this.setTexture2DArray=function(T,b){let L=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version?ae(L,T,b):(T.isExternalTexture&&(L.__webglTexture=T.sourceTexture?T.sourceTexture:null),t.bindTexture(i.TEXTURE_2D_ARRAY,L.__webglTexture,i.TEXTURE0+b))},this.setTexture3D=function(T,b){let L=n.get(T);T.isRenderTargetTexture===!1&&T.version>0&&L.__version!==T.version?ae(L,T,b):t.bindTexture(i.TEXTURE_3D,L.__webglTexture,i.TEXTURE0+b)},this.setTextureCube=W,this.rebindTextures=function(T,b,L){let j=n.get(T);b!==void 0&&fe(j.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),L!==void 0&&ve(T)},this.setupRenderTarget=function(T){let b=T.texture,L=n.get(T),j=n.get(b);T.addEventListener("dispose",B),N(T);let q=T.textures,K=T.isWebGLCubeRenderTarget===!0,re=q.length>1;if(re||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=b.version,a.memory.textures++),K){L.__webglFramebuffer=[];for(let D=0;D<6;D++)if(b.mipmaps.length>0){L.__webglFramebuffer[D]=[];for(let se=0;se<b.mipmaps.length;se++)L.__webglFramebuffer[D][se]=i.createFramebuffer()}else L.__webglFramebuffer[D]=i.createFramebuffer()}else{if(b.mipmaps.length>0){L.__webglFramebuffer=[];for(let D=0;D<b.mipmaps.length;D++)L.__webglFramebuffer[D]=i.createFramebuffer()}else L.__webglFramebuffer=i.createFramebuffer();if(re)for(let D=0,se=q.length;D<se;D++){let ge=n.get(q[D]);ge.__webglTexture===void 0&&(ge.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&ie(T)===!1){L.__webglMultisampledFramebuffer=i.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let D=0;D<q.length;D++){let se=q[D];L.__webglColorRenderbuffer[D]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,L.__webglColorRenderbuffer[D]);let ge=r.convert(se.format,se.colorSpace),Se=r.convert(se.type),le=S(se.internalFormat,ge,Se,se.normalized,se.colorSpace,T.isXRRenderTarget===!0),Ge=Y(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ge,le,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+D,i.RENDERBUFFER,L.__webglColorRenderbuffer[D])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(L.__webglDepthRenderbuffer=i.createRenderbuffer(),oe(L.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),G(i.TEXTURE_CUBE_MAP,b);for(let D=0;D<6;D++)if(b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)fe(L.__webglFramebuffer[D][se],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,se);else fe(L.__webglFramebuffer[D],T,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+D,0);y(b)?M(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(re){for(let D=0,se=q.length;D<se;D++){let ge=q[D],Se=n.get(ge),le=i.TEXTURE_2D;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(le=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(le,Se.__webglTexture),G(le,ge),fe(L.__webglFramebuffer,T,ge,i.COLOR_ATTACHMENT0+D,le,0),y(ge)&&M(le)}t.unbindTexture()}else{let D=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(D=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(D,j.__webglTexture),G(D,b),b.mipmaps.length>0)for(let se=0;se<b.mipmaps.length;se++)fe(L.__webglFramebuffer[se],T,b,i.COLOR_ATTACHMENT0,D,se);else fe(L.__webglFramebuffer,T,b,i.COLOR_ATTACHMENT0,D,0);y(b)?M(D):b.mipmaps.length>0&&i.texParameteri(D,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}T.depthBuffer&&ve(T)},this.updateRenderTargetMipmap=function(T){let b=T.textures;for(let L=0,j=b.length;L<j;L++){let q=b[L];if(y(q)&&q.mipmapsAutoUpdate===!0){let K=x(T),re=n.get(q).__webglTexture;t.bindTexture(K,re),M(K),t.unbindTexture()}}},this.updateMultisampleRenderTarget=function(T){if(T.samples>0){if(ie(T)===!1){let b=T.textures,L=T.width,j=T.height,q=i.COLOR_BUFFER_BIT,K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(T),D=b.length>1;if(D)for(let se=0;se<b.length;se++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),T.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let se=0;se<b.length;se++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(q|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(q|=i.STENCIL_BUFFER_BIT)),D){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[se]);let ge=n.get(b[se]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ge,0)}i.blitFramebuffer(0,0,L,j,0,0,L,j,q,i.NEAREST),l===!0&&(te.length=0,te.push(i.COLOR_ATTACHMENT0+se),T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&te.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,te))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),D)for(let se=0;se<b.length;se++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.RENDERBUFFER,re.__webglColorRenderbuffer[se]);let ge=n.get(b[se]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+se,i.TEXTURE_2D,ge,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.storeMultisampledDepthBuffer===!1&&l){let b=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}},this.setupDepthRenderbuffer=ve,this.setupFrameBufferTexture=fe,this.useMultisampledRTT=ie,this.dispose=function(){for(let T of p){let b=T.deref();b!==void 0&&(b.isRenderTarget===!0?z(b):F(b))}p.clear(),u.clear()}}function YT(i,e){return{convert:function(t,n=Is){let s,r=tt.getTransfer(n);if(t===Wn)return i.UNSIGNED_BYTE;if(t===Ju)return i.UNSIGNED_SHORT_4_4_4_4;if(t===Ku)return i.UNSIGNED_SHORT_5_5_5_1;if(t===Lg)return i.UNSIGNED_INT_5_9_9_9_REV;if(t===Ng)return i.UNSIGNED_INT_10F_11F_11F_REV;if(t===Pg)return i.BYTE;if(t===Ig)return i.SHORT;if(t===Ya)return i.UNSIGNED_SHORT;if(t===Zu)return i.INT;if(t===os)return i.UNSIGNED_INT;if(t===Li)return i.FLOAT;if(t===hi)return i.HALF_FLOAT;if(t===Dg)return i.ALPHA;if(t===Fg)return i.RGB;if(t===Ni)return i.RGBA;if(t===Rr)return i.DEPTH_COMPONENT;if(t===ls)return i.DEPTH_STENCIL;if(t===Bg)return i.RED;if(t===Qu)return i.RED_INTEGER;if(t===Ps)return i.RG;if(t===ed)return i.RG_INTEGER;if(t===td)return i.RGBA_INTEGER;if(t===pc||t===fc||t===mc||t===gc)if(r===dt){if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s===null)return null;if(t===pc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(t===fc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(t===mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(t===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else{if(s=e.get("WEBGL_compressed_texture_s3tc"),s===null)return null;if(t===pc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(t===fc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(t===mc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(t===gc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}if(t===nd||t===id||t===sd||t===rd){if(s=e.get("WEBGL_compressed_texture_pvrtc"),s===null)return null;if(t===nd)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(t===id)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(t===sd)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(t===rd)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}if(t===ad||t===od||t===ld||t===cd||t===hd||t===vc||t===ud){if(s=e.get("WEBGL_compressed_texture_etc"),s===null)return null;if(t===ad||t===od)return r===dt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(t===ld)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(t===cd)return s.COMPRESSED_R11_EAC;if(t===hd)return s.COMPRESSED_SIGNED_R11_EAC;if(t===vc)return s.COMPRESSED_RG11_EAC;if(t===ud)return s.COMPRESSED_SIGNED_RG11_EAC}if(t===dd||t===pd||t===fd||t===md||t===gd||t===vd||t===_d||t===yd||t===xd||t===Sd||t===Md||t===bd||t===wd||t===Td){if(s=e.get("WEBGL_compressed_texture_astc"),s===null)return null;if(t===dd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(t===pd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(t===fd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(t===md)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(t===gd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(t===vd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(t===_d)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(t===yd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(t===xd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(t===Sd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(t===Md)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(t===bd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(t===wd)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(t===Td)return r===dt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}if(t===Ed||t===Ad||t===Cd){if(s=e.get("EXT_texture_compression_bptc"),s===null)return null;if(t===Ed)return r===dt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(t===Ad)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(t===Cd)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}if(t===Rd||t===Pd||t===_c||t===Id){if(s=e.get("EXT_texture_compression_rgtc"),s===null)return null;if(t===Rd)return s.COMPRESSED_RED_RGTC1_EXT;if(t===Pd)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(t===_c)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(t===Id)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}return t===Rs?i.UNSIGNED_INT_24_8:i[t]!==void 0?i[t]:null}}}var $T=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ZT=`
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

}`,ap=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new La(e.texture);e.depthNear===t.depthNear&&e.depthFar===t.depthFar||(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new oi({vertexShader:$T,fragmentShader:ZT,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Bt(new ai(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},op=class extends si{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,v=typeof XRWebGLBinding<"u",m=new ap,g={},_=t.getContextAttributes(),y=null,M=null,x=[],S=[],E=new he,R=null,N=null,C=new rn;C.viewport=new ut;let X=new rn;X.viewport=new ut;let B=[C,X],F=new ac,z=null,k=null;function U(G){let ce=S.indexOf(G.inputSource);if(ce===-1)return;let de=x[ce];de!==void 0&&(de.update(G.inputSource,G.frame,c||a),de.dispatchEvent({type:G.type,data:G.inputSource}))}function O(){s.removeEventListener("select",U),s.removeEventListener("selectstart",U),s.removeEventListener("selectend",U),s.removeEventListener("squeeze",U),s.removeEventListener("squeezestart",U),s.removeEventListener("squeezeend",U),s.removeEventListener("end",O),s.removeEventListener("inputsourceschange",W);for(let G=0;G<x.length;G++){let ce=S[G];ce!==null&&(S[G]=null,x[G].disconnect(ce))}z=null,k=null,m.reset();for(let G in g)delete g[G];if(e.setRenderTarget(y),f=null,d=null,u=null,s=null,M=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(R),e.setSize(E.width,E.height,!1),N!==null){let G=N.camera;G.fov=N.fov,G.zoom=N.zoom,G.updateProjectionMatrix(),N=null}n.dispatchEvent({type:"sessionend"})}function W(G){for(let ce=0;ce<G.removed.length;ce++){let de=G.removed[ce],ae=S.indexOf(de);ae>=0&&(S[ae]=null,x[ae].disconnect(de))}for(let ce=0;ce<G.added.length;ce++){let de=G.added[ce],ae=S.indexOf(de);if(ae===-1){for(let oe=0;oe<x.length;oe++){if(oe>=S.length){S.push(de),ae=oe;break}if(S[oe]===null){S[oe]=de,ae=oe;break}}if(ae===-1)break}let fe=x[ae];fe&&fe.connect(de)}}function J(G,ce){ce===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(ce.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let ce=x[G];return ce===void 0&&(ce=new mr,x[G]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(G){let ce=x[G];return ce===void 0&&(ce=new mr,x[G]=ce),ce.getGripSpace()},this.getHand=function(G){let ce=x[G];return ce===void 0&&(ce=new mr,x[G]=ce),ce.getHandSpace()},this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){o=G,n.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(G){c=G},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(s,t)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(y=e.getRenderTarget(),s.addEventListener("select",U),s.addEventListener("selectstart",U),s.addEventListener("selectend",U),s.addEventListener("squeeze",U),s.addEventListener("squeezestart",U),s.addEventListener("squeezeend",U),s.addEventListener("end",O),s.addEventListener("inputsourceschange",W),_.xrCompatible!==!0&&await t.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(E),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,de=null,ae=null;_.depth&&(ae=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=_.stencil?ls:Rr,de=_.stencil?Rs:os);let fe={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(fe),s.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),M=new yn(d.textureWidth,d.textureHeight,{format:Ni,type:Wn,depthTexture:new Ii(d.textureWidth,d.textureHeight,de,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let ce={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,ce),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new yn(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:Wn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()},this.updateCamera=function(G){if(s===null)return;let ce=G.near,de=G.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(de=m.depthFar)),F.near=X.near=C.near=ce,F.far=X.far=C.far=de,z===F.near&&k===F.far||(s.updateRenderState({depthNear:F.near,depthFar:F.far}),z=F.near,k=F.far),F.layers.mask=6|G.layers.mask,C.layers.mask=-5&F.layers.mask,X.layers.mask=-3&F.layers.mask;let ae=G.parent,fe=F.cameras;J(F,ae);for(let oe=0;oe<fe.length;oe++)J(fe[oe],ae);F.projectionMatrix.copy(C.projectionMatrix),F.projectionMatrixInverse.copy(C.projectionMatrixInverse),N===null&&G.isPerspectiveCamera&&(N={camera:G,fov:G.fov,zoom:G.zoom}),(function(oe,ye,ve){ve===null?oe.matrix.copy(ye.matrixWorld):(oe.matrix.copy(ve.matrixWorld),oe.matrix.invert(),oe.matrix.multiply(ye.matrixWorld)),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.updateMatrixWorld(!0),oe.projectionMatrix.copy(ye.projectionMatrix),oe.projectionMatrixInverse.copy(ye.projectionMatrixInverse),oe.isPerspectiveCamera&&(oe.fov=2*dr*Math.atan(1/oe.projectionMatrix.elements[5]),oe.zoom=1)})(G,F,ae)},this.getCamera=function(){return F},this.getFoveation=function(){if(d!==null||f!==null)return l},this.setFoveation=function(G){l=G,d!==null&&(d.fixedFoveation=G),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=G)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(F)},this.getCameraTexture=function(G){return g[G]};let $=null,ue=new M0;ue.setAnimationLoop(function(G,ce){if(h=ce.getViewerPose(c||a),p=ce,h!==null){let de=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ae=!1;de.length!==F.cameras.length&&(F.cameras.length=0,ae=!0);for(let oe=0;oe<de.length;oe++){let ye=de[oe],ve=null;if(f!==null)ve=f.getViewport(ye);else{let Y=u.getViewSubImage(d,ye);ve=Y.viewport,oe===0&&(e.setRenderTargetTextures(M,Y.colorTexture,Y.depthStencilTexture),e.setRenderTarget(M))}let te=B[oe];te===void 0&&(te=new rn,te.layers.enable(oe),te.viewport=new ut,B[oe]=te),te.matrix.fromArray(ye.transform.matrix),te.matrix.decompose(te.position,te.quaternion,te.scale),te.projectionMatrix.fromArray(ye.projectionMatrix),te.projectionMatrixInverse.copy(te.projectionMatrix).invert(),te.viewport.set(ve.x,ve.y,ve.width,ve.height),oe===0&&(F.matrix.copy(te.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),ae===!0&&F.cameras.push(te)}let fe=s.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){u=n.getBinding();let oe=u.getDepthInformation(de[0]);oe&&oe.isValid&&oe.texture&&m.init(oe,s.renderState)}if(fe&&fe.includes("camera-access")&&v){e.state.unbindTexture(),u=n.getBinding();for(let oe=0;oe<de.length;oe++){let ye=de[oe].camera;if(ye){let ve=g[ye];ve||(ve=new La,g[ye]=ve);let te=u.getCameraImage(ye);ve.sourceTexture=te}}}}for(let de=0;de<x.length;de++){let ae=S[de],fe=x[de];ae!==null&&fe!==void 0&&fe.update(ae,ce,c||a)}$&&$(G,ce),ce.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ce}),p=null}),this.setAnimationLoop=function(G){$=G},this.dispose=function(){}}},JT=new ke,P0=new Oe;function KT(i,e){function t(s,r){s.matrixAutoUpdate===!0&&s.updateMatrix(),r.value.copy(s.matrix)}function n(s,r){s.opacity.value=r.opacity,r.color&&s.diffuse.value.copy(r.color),r.emissive&&s.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(s.map.value=r.map,t(r.map,s.mapTransform)),r.alphaMap&&(s.alphaMap.value=r.alphaMap,t(r.alphaMap,s.alphaMapTransform)),r.bumpMap&&(s.bumpMap.value=r.bumpMap,t(r.bumpMap,s.bumpMapTransform),s.bumpScale.value=r.bumpScale,r.side===Jt&&(s.bumpScale.value*=-1)),r.normalMap&&(s.normalMap.value=r.normalMap,t(r.normalMap,s.normalMapTransform),s.normalScale.value.copy(r.normalScale),r.side===Jt&&s.normalScale.value.negate()),r.displacementMap&&(s.displacementMap.value=r.displacementMap,t(r.displacementMap,s.displacementMapTransform),s.displacementScale.value=r.displacementScale,s.displacementBias.value=r.displacementBias),r.emissiveMap&&(s.emissiveMap.value=r.emissiveMap,t(r.emissiveMap,s.emissiveMapTransform)),r.specularMap&&(s.specularMap.value=r.specularMap,t(r.specularMap,s.specularMapTransform)),r.alphaTest>0&&(s.alphaTest.value=r.alphaTest);let a=e.get(r),o=a.envMap,l=a.envMapRotation;o&&(s.envMap.value=o,s.envMapRotation.value.setFromMatrix4(JT.makeRotationFromEuler(l)).transpose(),o.isCubeTexture&&o.isRenderTargetTexture===!1&&s.envMapRotation.value.premultiply(P0),s.reflectivity.value=r.reflectivity,s.ior.value=r.ior,s.refractionRatio.value=r.refractionRatio),r.lightMap&&(s.lightMap.value=r.lightMap,s.lightMapIntensity.value=r.lightMapIntensity,t(r.lightMap,s.lightMapTransform)),r.aoMap&&(s.aoMap.value=r.aoMap,s.aoMapIntensity.value=r.aoMapIntensity,t(r.aoMap,s.aoMapTransform))}return{refreshFogUniforms:function(s,r){r.color.getRGB(s.fogColor.value,Wd(i)),r.isFog?(s.fogNear.value=r.near,s.fogFar.value=r.far):r.isFogExp2&&(s.fogDensity.value=r.density)},refreshMaterialUniforms:function(s,r,a,o,l){r.isNodeMaterial?r.uniformsNeedUpdate=!1:r.isMeshBasicMaterial?n(s,r):r.isMeshLambertMaterial?(n(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshToonMaterial?(n(s,r),(function(c,h){h.gradientMap&&(c.gradientMap.value=h.gradientMap)})(s,r)):r.isMeshPhongMaterial?(n(s,r),(function(c,h){c.specular.value.copy(h.specular),c.shininess.value=Math.max(h.shininess,1e-4)})(s,r),r.envMap&&(s.envMapIntensity.value=r.envMapIntensity)):r.isMeshStandardMaterial?(n(s,r),(function(c,h){c.metalness.value=h.metalness,h.metalnessMap&&(c.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,c.metalnessMapTransform)),c.roughness.value=h.roughness,h.roughnessMap&&(c.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,c.roughnessMapTransform)),h.envMap&&(c.envMapIntensity.value=h.envMapIntensity)})(s,r),r.isMeshPhysicalMaterial&&(function(c,h,u){c.ior.value=h.ior,h.diffuseRoughness>0&&(c.diffuseRoughness.value=h.diffuseRoughness,h.diffuseRoughnessMap&&(c.diffuseRoughnessMap.value=h.diffuseRoughnessMap,t(h.diffuseRoughnessMap,c.diffuseRoughnessMapTransform))),h.sheen>0&&(c.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),c.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(c.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,c.sheenColorMapTransform)),h.sheenRoughnessMap&&(c.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,c.sheenRoughnessMapTransform))),h.clearcoat>0&&(c.clearcoat.value=h.clearcoat,c.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(c.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,c.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(c.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,c.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(c.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,c.clearcoatNormalMapTransform),c.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===Jt&&c.clearcoatNormalScale.value.negate())),h.dispersion>0&&(c.dispersion.value=h.dispersion),h.retroreflectivity>0&&(c.retroreflectivity.value=h.retroreflectivity),h.iridescence>0&&(c.iridescence.value=h.iridescence,c.iridescenceIOR.value=h.iridescenceIOR,c.iridescenceThicknessMinimum.value=h.iridescenceThicknessMinimum,c.iridescenceThicknessMaximum.value=h.iridescenceThicknessMaximum,h.iridescenceMap&&(c.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,c.iridescenceMapTransform)),h.iridescenceThicknessMap&&(c.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,c.iridescenceThicknessMapTransform))),h.transmission>0&&(c.transmission.value=h.transmission,c.transmissionSamplerMap.value=u.texture,c.transmissionSamplerSize.value.set(u.width,u.height),h.transmissionMap&&(c.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,c.transmissionMapTransform)),c.thickness.value=h.thickness,h.thicknessMap&&(c.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,c.thicknessMapTransform)),c.attenuationDistance.value=h.attenuationDistance,c.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(c.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(c.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,c.anisotropyMapTransform))),c.specularIntensity.value=h.specularIntensity,c.specularColor.value.copy(h.specularColor),h.specularColorMap&&(c.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,c.specularColorMapTransform)),h.specularIntensityMap&&(c.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,c.specularIntensityMapTransform))})(s,r,l)):r.isMeshMatcapMaterial?(n(s,r),(function(c,h){h.matcap&&(c.matcap.value=h.matcap)})(s,r)):r.isMeshDepthMaterial?n(s,r):r.isMeshDistanceMaterial?(n(s,r),(function(c,h){let u=e.get(h).light;c.referencePosition.value.setFromMatrixPosition(u.matrixWorld),c.nearDistance.value=u.shadow.camera.near,c.farDistance.value=u.shadow.camera.far})(s,r)):r.isMeshNormalMaterial?n(s,r):r.isLineBasicMaterial?((function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform))})(s,r),r.isLineDashedMaterial&&(function(c,h){c.dashSize.value=h.dashSize,c.totalSize.value=h.dashSize+h.gapSize,c.scale.value=h.scale})(s,r)):r.isPointsMaterial?(function(c,h,u,d){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.size.value=h.size*u,c.scale.value=.5*d,h.map&&(c.map.value=h.map,t(h.map,c.uvTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r,a,o):r.isSpriteMaterial?(function(c,h){c.diffuse.value.copy(h.color),c.opacity.value=h.opacity,c.rotation.value=h.rotation,h.map&&(c.map.value=h.map,t(h.map,c.mapTransform)),h.alphaMap&&(c.alphaMap.value=h.alphaMap,t(h.alphaMap,c.alphaMapTransform)),h.alphaTest>0&&(c.alphaTest.value=h.alphaTest)})(s,r):r.isShadowMaterial?(s.color.value.copy(r.color),s.opacity.value=r.opacity):r.isShaderMaterial&&(r.uniformsNeedUpdate=!1)}}}function QT(i,e,t,n){let s={},r={};function a(u,d,f,p){if((function(v,m,g,_){let y=v.value,M=m+"_"+g;if(Array.isArray(y)){_[M]===void 0&&(_[M]=[]);let x=_[M],S=!1;for(let E=0;E<y.length;E++)l(y[E],x,E)===!0&&(S=!0);return S}return l(y,_,M)})(u,d,f,p)===!0){let v=u.__offset,m=u.value;if(Array.isArray(m)){let g=0;for(let _=0;_<m.length;_++){let y=m[_],M=c(y,!0);o(y,u.__data,g),g+=M.storage/Float32Array.BYTES_PER_ELEMENT}}else o(m,u.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,u.__data)}}function o(u,d,f){typeof u=="number"||typeof u=="boolean"?d[f]=u:u.isMatrix3?(d[f]=u.elements[0],d[f+1]=u.elements[1],d[f+2]=u.elements[2],d[f+3]=0,d[f+4]=u.elements[3],d[f+5]=u.elements[4],d[f+6]=u.elements[5],d[f+7]=0,d[f+8]=u.elements[6],d[f+9]=u.elements[7],d[f+10]=u.elements[8],d[f+11]=0):ArrayBuffer.isView(u)?d.set(u.subarray(0,d.length-f),f):u.toArray(d,f)}function l(u,d,f){if(d[f]===void 0)return typeof u=="number"||typeof u=="boolean"?d[f]=u:ArrayBuffer.isView(u)?d[f]=u.slice():d[f]=u.clone(),!0;{let p=d[f];if(typeof u=="number"||typeof u=="boolean"){if(p!==u)return d[f]=u,!0}else{if(ArrayBuffer.isView(u))return!0;if(p.equals(u)===!1)return p.copy(u),!0}}return!1}function c(u,d){let f={boundary:0,storage:0};return typeof u=="number"||typeof u=="boolean"?(f.boundary=4,f.storage=4):u.isVector2?(f.boundary=8,f.storage=8):u.isVector3||u.isColor?(f.boundary=16,f.storage=12):u.isVector4?(f.boundary=16,f.storage=16):u.isMatrix3?(f.boundary=16,f.storage=48):u.isMatrix4?(f.boundary=16,f.storage=64):u.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(u)?(f.boundary=16,f.storage=u.byteLength):De("WebGLRenderer: Unsupported uniform value type.",u),d===!0&&(f.boundary=16,f.storage=16*Math.ceil(f.storage/16)),f}function h(u){let d=u.target;d.removeEventListener("dispose",h),i.deleteBuffer(s[d.id]),delete s[d.id],delete r[d.id]}return{bind:function(u,d){let f=d.program;n.uniformBlockBinding(u,f,s[u.id])},update:function(u,d){let f=s[u.id];f===void 0&&((function(m){let g=m.uniforms,_=0,y=16;for(let x=0,S=g.length;x<S;x++){let E=Array.isArray(g[x])?g[x]:[g[x]];for(let R=0,N=E.length;R<N;R++){let C=E[R],X=Array.isArray(C.value)?C.value:[C.value],B=Array.isArray(g[x])||Array.isArray(C.value),F=_;for(let k=0,U=X.length;k<U;k++){let O=c(X[k],B),W=_%y,J=W%O.boundary,$=W+J;_+=J,$!==0&&y-$<O.storage&&(_+=y-$),k===0&&(F=_),_+=O.storage}let z=C.type==="int"?Int32Array:C.type==="uint"?Uint32Array:Float32Array;C.__data=new z((_-F)/Float32Array.BYTES_PER_ELEMENT),C.__offset=F}}let M=_%y;M>0&&(_+=y-M),m.__size=_,m.__cache={}})(u),f=(function(m){let g=i.createBuffer(),_=m.__size,y=m.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,_,y),i.bindBuffer(i.UNIFORM_BUFFER,null),g})(u),s[u.id]=f,u.addEventListener("dispose",h));let p=d.program;n.updateUBOMapping(u,p);let v=e.render.frame;r[u.id]!==v&&((function(m){let g=s[m.id],_=m.uniforms,y=m.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let M=0,x=_.length;M<x;M++){let S=_[M];if(Array.isArray(S))for(let E=0,R=S.length;E<R;E++)a(S[E],M,E,y);else a(S,M,0,y)}i.bindBuffer(i.UNIFORM_BUFFER,null)})(u),r[u.id]=v)},dispose:function(){for(let u in s)i.deleteBuffer(s[u]);s={},r={}}}}P0.set(-1,0,0,0,1,0,0,0,1);var eE=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ui=null;function tE(){return ui===null&&(ui=new Aa(eE,16,16,Ps,hi),ui.name="DFG_LUT",ui.minFilter=Ln,ui.magFilter=Ln,ui.wrapS=uc,ui.wrapT=uc,ui.generateMipmaps=!1,ui.needsUpdate=!0),ui}var wc=class{constructor(e={}){let{canvas:t=Hg(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Wn}=e,p;if(this.isWebGLRenderer=!0,n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let v=f,m=new Set([td,ed,Qu]),g=new Set([Wn,os,Ya,Rs,Ju,Ku]),_=new Uint32Array(4),y=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},x=null,S=null,E=[],R=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ci,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,X=!1,B=null,F=null,z=null,k=null;this._outputColorSpace=Ls;let U=0,O=0,W=null,J=-1,$=null,ue=new ut,G=new ut,ce=null,de=new We(0),ae=0,fe=t.width,oe=t.height,ye=1,ve=null,te=null,Y=new ut(0,0,fe,oe),ie=new ut(0,0,fe,oe),I=!1,ee=new ns,T=new Ra,b=!1,L=!1,j=new ke,q=new P,K=new ut,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},D=!1;function se(){return W===null?ye:1}let ge,Se,le,Ge,be,Ee,ct,nt,xe,Ie,Xe,Et,ht,xt,St,Ce,Je,Ze,Xt,kt,At,jt,mi,V=n;function _o(A,H){return t.getContext(A,H)}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"187"}`),t.addEventListener("webglcontextlost",vh,!1),t.addEventListener("webglcontextrestored",_h,!1),t.addEventListener("webglcontextcreationerror",yh,!1),V===null){let H="webgl2";if(V=_o(H,A),V===null)throw _o(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}gh()}catch(A){throw t.removeEventListener("webglcontextlost",vh,!1),t.removeEventListener("webglcontextrestored",_h,!1),t.removeEventListener("webglcontextcreationerror",yh,!1),Fe("WebGLRenderer: "+A.message),A}function gh(){ge=new pw(V),ge.init(),At=new YT(V,ge),Se=new rw(V,ge,e,At),le=new XT(V,ge),Se.reversedDepthBuffer&&d&&le.buffers.depth.setReversed(!0),F=V.createFramebuffer(),z=V.createFramebuffer(),k=V.createFramebuffer(),Ge=new gw(V),be=new LT,Ee=new jT(V,ge,le,be,Se,At,Ge),ct=new dw(C),nt=new SS(V),jt=new iw(V,nt),xe=new fw(V,nt,Ge,jt),Ie=new _w(V,xe,nt,jt,Ge),Ze=new vw(V,Se,Ee),St=new aw(be),Xe=new IT(C,ct,ge,Se,jt,St),Et=new KT(C,be),ht=new DT,xt=new kT(ge),Je=new nw(C,ct,le,Ie,p,l),Ce=new qT(C,Ie,Se),mi=new QT(V,Ge,Se,le),Xt=new sw(V,ge,Ge),kt=new mw(V,ge,Ge),Ge.programs=Xe.programs,C.capabilities=Se,C.extensions=ge,C.properties=be,C.renderLists=ht,C.shadowMap=Ce,C.state=le,C.info=Ge}v!==Wn&&(N=new xw(v,t.width,t.height,o,s,r));let It=new op(C,V);function vh(A){A.preventDefault(),xa("WebGLRenderer: Context Lost."),X=!0}function _h(){xa("WebGLRenderer: Context Restored."),X=!1;let A=Ge.autoReset,H=Ce.enabled,Z=Ce.autoUpdate,ne=Ce.needsUpdate,Q=Ce.type;gh(),Ge.autoReset=A,Ce.enabled=H,Ce.autoUpdate=Z,Ce.needsUpdate=ne,Ce.type=Q}function yh(A){Fe("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function vf(A){let H=A.target;H.removeEventListener("dispose",vf),(function(Z){(function(ne){let Q=be.get(ne).programs;Q!==void 0&&(Q.forEach(function(me){Xe.releaseProgram(me)}),ne.isShaderMaterial&&Xe.releaseShaderCache(ne))})(Z),be.remove(Z)})(H)}function _f(A,H,Z,ne){B!==null&&A.isNodeMaterial&&B.setObject(ne,A),b===!0&&St.setState(A,Z,!1),A.transparent===!0&&A.side===li&&A.forceSinglePass===!1?(A.side=Jt,A.needsUpdate=!0,Hr(A,H,ne),A.side=Er,A.needsUpdate=!0,Hr(A,H,ne),A.side=li):Hr(A,H,ne)}this.xr=It,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=ge.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=ge.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(A){A!==void 0&&(ye=A,this.setSize(fe,oe,!1))},this.getSize=function(A){return A.set(fe,oe)},this.setSize=function(A,H,Z=!0){It.isPresenting?De("WebGLRenderer: Can't change size while VR device is presenting."):(fe=A,oe=H,t.width=Math.floor(A*ye),t.height=Math.floor(H*ye),Z===!0&&(t.style.width=A+"px",t.style.height=H+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,A,H))},this.getDrawingBufferSize=function(A){return A.set(fe*ye,oe*ye).floor()},this.setDrawingBufferSize=function(A,H,Z){fe=A,oe=H,ye=Z,t.width=Math.floor(A*Z),t.height=Math.floor(H*Z),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(v!==Wn){if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])}else Fe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.")},this.getCurrentViewport=function(A){return A.copy(ue)},this.getViewport=function(A){return A.copy(Y)},this.setViewport=function(A,H,Z,ne){A.isVector4?Y.set(A.x,A.y,A.z,A.w):Y.set(A,H,Z,ne),le.viewport(ue.copy(Y).multiplyScalar(se()).round())},this.getScissor=function(A){return A.copy(ie)},this.setScissor=function(A,H,Z,ne){A.isVector4?ie.set(A.x,A.y,A.z,A.w):ie.set(A,H,Z,ne),le.scissor(G.copy(ie).multiplyScalar(se()).round())},this.getScissorTest=function(){return I},this.setScissorTest=function(A){le.setScissorTest(I=A)},this.setOpaqueSort=function(A){ve=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,Z=!0){let ne=0;if(A){let Q=!1;if(W!==null){let me=W.texture.format;Q=m.has(me)}if(Q){let me=W.texture.type,Me=g.has(me),we=Je.getClearColor(),Ae=Je.getClearAlpha(),Le=we.r,it=we.g,at=we.b;Me?(_[0]=Le,_[1]=it,_[2]=at,_[3]=Ae,V.clearBufferuiv(V.COLOR,0,_)):(y[0]=Le,y[1]=it,y[2]=at,y[3]=Ae,V.clearBufferiv(V.COLOR,0,y))}else ne|=V.COLOR_BUFFER_BIT}H&&(ne|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(ne|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&V.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),B=A},this.dispose=function(){t.removeEventListener("webglcontextlost",vh,!1),t.removeEventListener("webglcontextrestored",_h,!1),t.removeEventListener("webglcontextcreationerror",yh,!1),Je.dispose(),ht.dispose(),xt.dispose(),Ee.dispose(),be.dispose(),ct.dispose(),Ie.dispose(),xe.dispose(),jt.dispose(),mi.dispose(),Xe.dispose(),It.dispose(),It.removeEventListener("sessionstart",yf),It.removeEventListener("sessionend",xf),ms.stop()},this.renderBufferDirect=function(A,H,Z,ne,Q,me){H===null&&(H=re);let Me=Q.isMesh&&Q.matrixWorld.determinantAffine()<0,we=(function(et,_t,Wt,Ue,Ve){_t.isScene!==!0&&(_t=re),Ee.resetTextureUnits();let Bn=_t.fog,Mh=Ue.isMeshStandardMaterial||Ue.isMeshLambertMaterial||Ue.isMeshPhongMaterial?_t.environment:null,Wr=W===null?C.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:tt.workingColorSpace,qr=Ue.isMeshStandardMaterial||Ue.isMeshLambertMaterial&&!Ue.envMap||Ue.isMeshPhongMaterial&&!Ue.envMap,Yn=ct.get(Ue.envMap||Mh,qr),Os=Ue.vertexColors===!0&&!!Wt.attributes.color&&Wt.attributes.color.itemSize===4,gi=!!Wt.attributes.tangent&&(!!Ue.normalMap||Ue.anisotropy>0),bh=!!Wt.morphAttributes.position,zs=!!Wt.morphAttributes.normal,__=!!Wt.morphAttributes.color,wh=ci;Ue.toneMapped&&(W!==null&&W.isXRRenderTarget!==!0||(wh=C.toneMapping));let Cf=Wt.morphAttributes.position||Wt.morphAttributes.normal||Wt.morphAttributes.color,y_=Cf!==void 0?Cf.length:0,qe=be.get(Ue),vi=S.state.lights;if(b===!0&&(L===!0||et!==$)){let pt=et===$&&Ue.id===J;St.setState(Ue,et,pt)}let Un=!1,Th=!1;Ue.version===qe.__version?qe.needsLights&&qe.lightsStateVersion!==vi.state.version||Ve.isBatchedMesh&&qe.batching===!1?Un=!0:Ve.isBatchedMesh||qe.batching!==!0?Ve.isBatchedMesh&&qe.batchingColor===!0&&Ve._colorsTexture===null||Ve.isBatchedMesh&&qe.batchingColor===!1&&Ve._colorsTexture!==null||Ve.isInstancedMesh&&qe.instancing===!1?Un=!0:Ve.isInstancedMesh||qe.instancing!==!0?Ve.isSkinnedMesh&&qe.skinning===!1?Un=!0:Ve.isSkinnedMesh||qe.skinning!==!0?Ve.isInstancedMesh&&qe.instancingColor===!0&&Ve.instanceColor===null||Ve.isInstancedMesh&&qe.instancingColor===!1&&Ve.instanceColor!==null||Ve.isInstancedMesh&&qe.instancingMorph===!0&&Ve.morphTexture===null||Ve.isInstancedMesh&&qe.instancingMorph===!1&&Ve.morphTexture!==null||qe.envMap!==Yn||Ue.fog===!0&&qe.fog!==Bn?Un=!0:qe.numClippingPlanes===void 0||qe.numClippingPlanes===St.numPlanes&&qe.numIntersection===St.numIntersection?qe.vertexAlphas!==Os||qe.vertexTangents!==gi||qe.morphTargets!==bh||qe.morphNormals!==zs||qe.morphColors!==__||qe.morphTargetsCount!==y_||qe.numLightProbeGrids!==wf(S.state.lightProbeGridArray)?Un=!0:qe.outputColorSpace===Wr&&qe.toneMapping===wh||(Th=!0):Un=!0:Un=!0:Un=!0:Un=!0:(Un=!0,qe.__version=Ue.version);let Wi=qe.currentProgram;Un!==!0&&Th!==!0||(Wi=Th===!0?(function(pt,En,On,jr,Pf){let gs=be.get(pt),If=gs.currentProgram.id+","+jr+","+Pf,Yr=gs.programVariants.get(If);return Yr===void 0?(Yr=Hr(pt,En,On),gs.programVariants.set(If,Yr)):(gs.currentProgram=Yr,gs.uniformsList=null,gs.outputColorSpace=jr,gs.toneMapping=Pf),Yr})(Ue,_t,Ve,Wr,wh):Hr(Ue,_t,Ve),B&&Ue.isNodeMaterial&&B.onUpdateProgram(Ue,Wi,qe));let Rf=!1,Xr=!1,Eh=!1,yt=Wi.getUniforms(),wn=qe.uniforms;if(le.useProgram(Wi.program)&&(Rf=!0,Xr=!0,Eh=!0),Ue.id!==J&&(J=Ue.id,Xr=!0),Rf||$!==et){le.buffers.depth.getReversed()&&et.reversedDepth!==!0&&(et._reversedDepth=!0,et.updateProjectionMatrix()),yt.setValue(V,"projectionMatrix",et.projectionMatrix),yt.setValue(V,"viewMatrix",et.matrixWorldInverse);let pt=yt.map.cameraPosition;pt!==void 0&&pt.setValue(V,q.setFromMatrixPosition(et.matrixWorld)),Se.logarithmicDepthBuffer&&yt.setValue(V,"logDepthBufFC",2/(Math.log(et.far+1)/Math.LN2)),(Ue.isMeshPhongMaterial||Ue.isMeshToonMaterial||Ue.isMeshLambertMaterial||Ue.isMeshBasicMaterial||Ue.isMeshStandardMaterial||Ue.isShaderMaterial)&&yt.setValue(V,"isOrthographic",et.isOrthographicCamera===!0),$!==et&&($=et,Xr=!0,Eh=!0)}if(qe.needsLights&&(vi.state.sunShadowMap.length>0&&yt.setValue(V,"sunShadowMap",vi.state.sunShadowMap,Ee),vi.state.directionalShadowMap.length>0&&yt.setValue(V,"directionalShadowMap",vi.state.directionalShadowMap,Ee),vi.state.spotShadowMap.length>0&&yt.setValue(V,"spotShadowMap",vi.state.spotShadowMap,Ee),vi.state.pointShadowMap.length>0&&yt.setValue(V,"pointShadowMap",vi.state.pointShadowMap,Ee)),Ve.isSkinnedMesh){yt.setOptional(V,Ve,"bindMatrix"),yt.setOptional(V,Ve,"bindMatrixInverse");let pt=Ve.skeleton;pt&&(pt.boneTexture===null&&pt.computeBoneTexture(),yt.setValue(V,"boneTexture",pt.boneTexture,Ee))}Ve.isBatchedMesh&&(yt.setOptional(V,Ve,"batchingTexture"),yt.setValue(V,"batchingTexture",Ve._matricesTexture,Ee),yt.setOptional(V,Ve,"batchingIdTexture"),yt.setValue(V,"batchingIdTexture",Ve._indirectTexture,Ee),yt.setOptional(V,Ve,"batchingColorTexture"),Ve._colorsTexture!==null&&yt.setValue(V,"batchingColorTexture",Ve._colorsTexture,Ee));let Ah=Wt.morphAttributes;if(Ah.position===void 0&&Ah.normal===void 0&&Ah.color===void 0||Ze.update(Ve,Wt,Wi),(Xr||qe.receiveShadow!==Ve.receiveShadow)&&(qe.receiveShadow=Ve.receiveShadow,yt.setValue(V,"receiveShadow",Ve.receiveShadow)),(Ue.isMeshStandardMaterial||Ue.isMeshLambertMaterial||Ue.isMeshPhongMaterial)&&Ue.envMap===null&&_t.environment!==null&&(wn.envMapIntensity.value=_t.environmentIntensity),wn.dfgLUT!==void 0&&(wn.dfgLUT.value=tE()),Xr){if(yt.setValue(V,"toneMappingExposure",C.toneMappingExposure),qe.needsLights&&(fn=Eh,(Tn=wn).ambientLightColor.needsUpdate=fn,Tn.lightProbe.needsUpdate=fn,Tn.sunLights.needsUpdate=fn,Tn.sunLightShadows.needsUpdate=fn,Tn.directionalLights.needsUpdate=fn,Tn.directionalLightShadows.needsUpdate=fn,Tn.pointLights.needsUpdate=fn,Tn.pointLightShadows.needsUpdate=fn,Tn.spotLights.needsUpdate=fn,Tn.spotLightShadows.needsUpdate=fn,Tn.rectAreaLights.needsUpdate=fn,Tn.hemisphereLights.needsUpdate=fn),Bn&&Ue.fog===!0&&Et.refreshFogUniforms(wn,Bn),Et.refreshMaterialUniforms(wn,Ue,ye,oe,S.state.transmissionRenderTarget[et.id]),qe.needsLights&&qe.numLightProbeGrids>0){let pt=M,En=0;for(let On of S.state.lightProbeGridArray)On.texture!==null&&(pt.textures[En]=On.texture,pt.min[En]=On.boundingBox.min,pt.max[En]=On.boundingBox.max,pt.resolution[En]=On.resolution,En++);for(let On in pt)pt[On].length=En;wn.probesSH.value=pt.textures,wn.probesMin.value=pt.min,wn.probesMax.value=pt.max,wn.probesResolution.value=pt.resolution}Ir.upload(V,Tf(qe),wn,Ee)}var Tn,fn;if(Ue.isShaderMaterial&&Ue.uniformsNeedUpdate===!0&&(Ir.upload(V,Tf(qe),wn,Ee),Ue.uniformsNeedUpdate=!1),Ue.isSpriteMaterial&&yt.setValue(V,"center",Ve.center),yt.setValue(V,"modelViewMatrix",Ve.modelViewMatrix),yt.setValue(V,"normalMatrix",Ve.normalMatrix),yt.setValue(V,"modelMatrix",Ve.matrixWorld),Ue.uniformsGroups!==void 0){let pt=Ue.uniformsGroups;for(let En=0,On=pt.length;En<On;En++){let jr=pt[En];mi.update(jr,Wi),mi.bind(jr,Wi)}}return Wi})(A,H,Z,ne,Q);le.setMaterial(ne,Me);let Ae=Z.index,Le=1;if(ne.wireframe===!0){if(Ae=xe.getWireframeAttribute(Z),Ae===void 0)return;Le=2}let it=Z.drawRange,at=Z.attributes.position,Re=it.start*Le,Qe=(it.start+it.count)*Le;me!==null&&(Re=Math.max(Re,me.start*Le),Qe=Math.min(Qe,(me.start+me.count)*Le)),Ae!==null?(Re=Math.max(Re,0),Qe=Math.min(Qe,Ae.count)):at!=null&&(Re=Math.max(Re,0),Qe=Math.min(Qe,at.count));let Vt=Qe-Re;if(Vt<0||Vt===1/0)return;let Mt;jt.setup(Q,ne,we,Z,Ae);let bt=Xt;if(Ae!==null&&(Mt=nt.get(Ae),bt=kt,bt.setIndex(Mt)),Q.isMesh)ne.wireframe===!0?(le.setLineWidth(ne.wireframeLinewidth*se()),bt.setMode(V.LINES)):bt.setMode(V.TRIANGLES);else if(Q.isLine){let et=ne.linewidth;et===void 0&&(et=1),le.setLineWidth(et*se()),Q.isLineSegments?bt.setMode(V.LINES):Q.isLineLoop?bt.setMode(V.LINE_LOOP):bt.setMode(V.LINE_STRIP)}else Q.isPoints?bt.setMode(V.POINTS):Q.isSprite&&bt.setMode(V.TRIANGLES);if(Q.isBatchedMesh)if(ge.get("WEBGL_multi_draw"))bt.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let et=Q._multiDrawStarts,_t=Q._multiDrawCounts,Wt=Q._multiDrawCount,Ue=Ae?nt.get(Ae).bytesPerElement:1,Ve=be.get(ne).currentProgram.getUniforms();for(let Bn=0;Bn<Wt;Bn++)Ve.setValue(V,"_gl_DrawID",Bn),bt.render(et[Bn]/Ue,_t[Bn])}else if(Q.isInstancedMesh)bt.renderInstances(Re,Vt,Q.count);else if(Z.isInstancedBufferGeometry){let et=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,_t=Math.min(Z.instanceCount,et);bt.renderInstances(Re,Vt,_t)}else bt.render(Re,Vt)},this.compile=function(A,H,Z=null){Z===null&&(Z=A),B!==null&&B.renderStart(A,H,Z),S=xt.get(Z),S.init(H),R.push(S),Z.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),A!==Z&&A.traverseVisible(function(Q){Q.isLight&&Q.layers.test(H.layers)&&(S.pushLight(Q),Q.castShadow&&S.pushShadow(Q))}),S.setupLights(),B!==null&&B.updateLights(S.state.lightsArray),L=this.localClippingEnabled,b=St.init(this.clippingPlanes,L),b===!0&&St.setGlobalState(this.clippingPlanes,H),B!==null&&Ce.render(S.state.shadowsArray,Z,H);let ne=new Set;return A.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let me=Q.material;if(me)if(Array.isArray(me))for(let Me=0;Me<me.length;Me++){let we=me[Me];_f(we,Z,H,Q),ne.add(we)}else _f(me,Z,H,Q),ne.add(me)}),S=R.pop(),B!==null&&B.renderEnd(),ne},this.compileAsync=function(A,H,Z=null){let ne=this.compile(A,H,Z);return new Promise(Q=>{function me(){ne.forEach(function(Me){let we=be.get(Me).currentProgram;(we===void 0||we.isReady())&&ne.delete(Me)}),ne.size!==0?setTimeout(me,10):Q(A)}ge.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let xh=null;function yf(){ms.stop()}function xf(){ms.start()}let ms=new M0;function Sh(A,H,Z,ne){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){let me=H.isArrayCamera?T:ee;if(!A.frustumCulled||A.intersectsFrustum(me)){ne&&K.setFromMatrixPosition(A.matrixWorld).applyMatrix4(j);let Me=Ie.update(A),we=A.material;we.visible&&x.push(A,Me,we,Z,K.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let me=H.isArrayCamera?T:ee;if(!A.frustumCulled||A.intersectsFrustum(me)){let Me=Ie.update(A),we=A.material;if(ne&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),K.copy(A.boundingSphere.center)):(Me.boundingSphere===null&&Me.computeBoundingSphere(),K.copy(Me.boundingSphere.center)),K.applyMatrix4(A.matrixWorld).applyMatrix4(j)),Array.isArray(we)){let Ae=Me.groups;for(let Le=0,it=Ae.length;Le<it;Le++){let at=Ae[Le],Re=we[at.materialIndex];Re&&Re.visible&&x.push(A,Me,Re,Z,K.z,at,H)}}else we.visible&&x.push(A,Me,we,Z,K.z,null,H)}}}let Q=A.children;for(let me=0,Me=Q.length;me<Me;me++)Sh(Q[me],H,Z,ne)}function Sf(A,H,Z,ne){let{opaque:Q,transmissive:me,transparent:Me}=A;S.setupLightsView(Z),b===!0&&St.setGlobalState(C.clippingPlanes,Z),ne&&le.viewport(ue.copy(ne)),Q.length>0&&yo(Q,H,Z),me.length>0&&yo(me,H,Z),Me.length>0&&yo(Me,H,Z),le.buffers.depth.setTest(!0),le.buffers.depth.setMask(!0),le.buffers.color.setMask(!0),le.setPolygonOffset(!1)}function Mf(A,H,Z,ne){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[ne.id]===void 0){let at=ge.has("EXT_color_buffer_half_float")||ge.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[ne.id]=new yn(1,1,{generateMipmaps:!0,type:at?hi:Wn,minFilter:as,samples:Math.max(4,Se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:tt.workingColorSpace})}let Q=S.state.transmissionRenderTarget[ne.id],me=ne.viewport||ue;Q.setSize(me.z*C.transmissionResolutionScale,me.w*C.transmissionResolutionScale);let Me=C.getRenderTarget(),we=C.getActiveCubeFace(),Ae=C.getActiveMipmapLevel();C.setRenderTarget(Q),C.getClearColor(de),ae=C.getClearAlpha(),ae<1&&C.setClearColor(16777215,.5),C.clear(),D&&Je.render(Z);let Le=C.toneMapping;C.toneMapping=ci;let it=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),S.setupLightsView(ne),b===!0&&St.setGlobalState(C.clippingPlanes,ne),yo(A,Z,ne),Ee.updateMultisampleRenderTarget(Q),Ee.updateRenderTargetMipmap(Q),ge.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Re=0,Qe=H.length;Re<Qe;Re++){let Vt=H[Re],{object:Mt,geometry:bt,material:et,group:_t}=Vt;if(et.side===li&&Mt.layers.test(ne.layers)){let Wt=et.side;et.side=Jt,et.needsUpdate=!0,bf(Mt,Z,ne,bt,et,_t),et.side=Wt,et.needsUpdate=!0,at=!0}}at===!0&&(Ee.updateMultisampleRenderTarget(Q),Ee.updateRenderTargetMipmap(Q))}C.setRenderTarget(Me,we,Ae),C.setClearColor(de,ae),it!==void 0&&(ne.viewport=it),C.toneMapping=Le}function yo(A,H,Z){let ne=H.isScene===!0?H.overrideMaterial:null;for(let Q=0,me=A.length;Q<me;Q++){let Me=A[Q],{object:we,geometry:Ae,group:Le}=Me,it=Me.material;it.allowOverride===!0&&ne!==null&&(it=ne),we.layers.test(Z.layers)&&bf(we,H,Z,Ae,it,Le)}}function bf(A,H,Z,ne,Q,me){B!==null&&Q.isNodeMaterial&&B.setObject(A,Q),A.onBeforeRender(C,H,Z,ne,Q,me),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Q.onBeforeRender(C,H,Z,ne,A,me),Q.transparent===!0&&Q.side===li&&Q.forceSinglePass===!1?(Q.side=Jt,Q.needsUpdate=!0,C.renderBufferDirect(Z,H,ne,Q,A,me),Q.side=Er,Q.needsUpdate=!0,C.renderBufferDirect(Z,H,ne,Q,A,me),Q.side=li):C.renderBufferDirect(Z,H,ne,Q,A,me),A.onAfterRender(C,H,Z,ne,Q,me)}function wf(A){let H=0;for(let Z of A)Z.texture!==null&&H++;return H}function Hr(A,H,Z){H.isScene!==!0&&(H=re);let ne=be.get(A),Q=S.state.lights,me=S.state.shadowsArray,Me=Q.state.version,we=Xe.getParameters(A,Q.state,me,H,Z,S.state.lightProbeGridArray),Ae=Xe.getProgramCacheKey(we),Le=ne.programs;ne.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,ne.fog=H.fog;let it=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;ne.envMap=ct.get(A.envMap||ne.environment,it),ne.envMapRotation=ne.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Le===void 0&&(A.addEventListener("dispose",vf),Le=new Map,ne.programs=Le,ne.programVariants=new Map);let at=Le.get(Ae);if(at!==void 0){if(ne.currentProgram===at&&ne.lightsStateVersion===Me)return Ef(A,we),at}else we.uniforms=Xe.getUniforms(A),B!==null&&A.isNodeMaterial&&B.build(A,Z,we),A.onBeforeCompile(we,C),at=Xe.acquireProgram(we,Ae),Le.set(Ae,at),ne.uniforms=we.uniforms;let Re=ne.uniforms;return(A.isShaderMaterial||A.isRawShaderMaterial)&&A.clipping!==!0||(Re.clippingPlanes=St.uniform),Ef(A,we),ne.needsLights=(function(Qe){return Qe.isMeshLambertMaterial||Qe.isMeshToonMaterial||Qe.isMeshPhongMaterial||Qe.isMeshStandardMaterial||Qe.isShadowMaterial||Qe.isShaderMaterial&&Qe.lights===!0})(A),ne.lightsStateVersion=Me,ne.needsLights&&(Re.ambientLightColor.value=Q.state.ambient,Re.lightProbe.value=Q.state.probe,Re.sunLights.value=Q.state.sun,Re.sunLightShadows.value=Q.state.sunShadow,Re.directionalLights.value=Q.state.directional,Re.directionalLightShadows.value=Q.state.directionalShadow,Re.spotLights.value=Q.state.spot,Re.spotLightShadows.value=Q.state.spotShadow,Re.rectAreaLights.value=Q.state.rectArea,Re.ltc_1.value=Q.state.rectAreaLTC1,Re.ltc_2.value=Q.state.rectAreaLTC2,Re.pointLights.value=Q.state.point,Re.pointLightShadows.value=Q.state.pointShadow,Re.hemisphereLights.value=Q.state.hemi,Re.sunShadowMatrix.value=Q.state.sunShadowMatrix,Re.sunShadowCascade.value=Q.state.sunShadowCascade,Re.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,Re.spotLightMatrix.value=Q.state.spotLightMatrix,Re.spotLightMap.value=Q.state.spotLightMap,Re.pointShadowMatrix.value=Q.state.pointShadowMatrix),ne.numLightProbeGrids=wf(S.state.lightProbeGridArray),ne.currentProgram=at,ne.uniformsList=null,at}function Tf(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Ir.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function Ef(A,H){let Z=be.get(A);Z.outputColorSpace=H.outputColorSpace,Z.batching=H.batching,Z.batchingColor=H.batchingColor,Z.instancing=H.instancing,Z.instancingColor=H.instancingColor,Z.instancingMorph=H.instancingMorph,Z.skinning=H.skinning,Z.morphTargets=H.morphTargets,Z.morphNormals=H.morphNormals,Z.morphColors=H.morphColors,Z.morphTargetsCount=H.morphTargetsCount,Z.numClippingPlanes=H.numClippingPlanes,Z.numIntersection=H.numClipIntersection,Z.vertexAlphas=H.vertexAlphas,Z.vertexTangents=H.vertexTangents,Z.toneMapping=H.toneMapping}function Af(A){let H=be.get(A);return H.__readFormat===A.format&&H.__readType===A.type||(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Se.textureFormatReadable(A.format),H.__typeReadable=Se.textureTypeReadable(A.type)),H}ms.setAnimationLoop(function(A){xh&&xh(A)}),typeof self<"u"&&ms.setContext(self),this.setAnimationLoop=function(A){xh=A,It.setAnimationLoop(A),A===null?ms.stop():ms.start()},It.addEventListener("sessionstart",yf),It.addEventListener("sessionend",xf),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0)return void Fe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");if(X===!0)return;B!==null&&B.renderStart(A,H);let Z=It.enabled===!0&&It.isPresenting===!0,ne=N!==null&&(W===null||Z)&&N.begin(C,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),It.enabled!==!0||It.isPresenting!==!0||N!==null&&N.isCompositing()!==!1||(It.cameraAutoUpdate===!0&&It.updateCamera(H),H=It.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,H,W),S=xt.get(A,R.length),S.init(H),S.state.textureUnits=Ee.getTextureUnits(),R.push(S),j.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?T.setFromArrayCamera(H):ee.setFromProjectionMatrix(j,Od,H.reversedDepth),L=this.localClippingEnabled,b=St.init(this.clippingPlanes,L),x=ht.get(A,E.length),x.init(),E.push(x),this.info.render.frame++,It.enabled===!0&&It.isPresenting===!0){let me=C.xr.getDepthSensingMesh();me!==null&&Sh(me,H,-1/0,C.sortObjects)}Sh(A,H,0,C.sortObjects),x.finish(),B!==null&&B.updateLights(S.state.lightsArray),C.sortObjects===!0&&x.sort(ve,te),D=It.enabled===!1||It.isPresenting===!1||It.hasDepthSensing()===!1,D&&Je.addToRenderList(x,A),this.info.autoReset===!0&&this.info.reset(),b===!0&&St.beginShadows();let Q=S.state.shadowsArray;if(Ce.render(Q,A,H),b===!0&&St.endShadows(),(ne&&N.hasRenderPass())===!1){let me=x.opaque,Me=x.transmissive;if(S.setupLights(),H.isArrayCamera){let we=H.cameras;if(Me.length>0)for(let Ae=0,Le=we.length;Ae<Le;Ae++)Mf(me,Me,A,we[Ae]);D&&Je.render(A);for(let Ae=0,Le=we.length;Ae<Le;Ae++){let it=we[Ae];Sf(x,A,it,it.viewport)}}else Me.length>0&&Mf(me,Me,A,H),D&&Je.render(A),Sf(x,A,H)}W!==null&&O===0&&(Ee.updateMultisampleRenderTarget(W),Ee.updateRenderTargetMipmap(W)),ne&&N.end(C),A.isScene===!0&&A.onAfterRender(C,A,H),jt.resetDefaultState(),J=-1,$=null,R.pop(),R.length>0?(S=R[R.length-1],Ee.setTextureUnits(S.state.textureUnits),b===!0&&St.setGlobalState(C.clippingPlanes,S.state.camera)):S=null,E.pop(),x=E.length>0?E[E.length-1]:null,B!==null&&B.renderEnd()},this.getActiveCubeFace=function(){return U},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,H,Z){let ne=be.get(A);ne.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),be.get(A.texture).__webglTexture=H,be.get(A.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:Z,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let Z=be.get(A);Z.__webglFramebuffer=H,Z.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,Z=0){W=A,U=H,O=Z;let ne=null,Q=!1,me=!1;if(A){let Me=be.get(A);if(Me.__useDefaultFramebuffer!==void 0)return le.bindFramebuffer(V.FRAMEBUFFER,Me.__webglFramebuffer),ue.copy(A.viewport),G.copy(A.scissor),ce=A.scissorTest,le.viewport(ue),le.scissor(G),le.setScissorTest(ce),void(J=-1);if(Me.__webglFramebuffer===void 0)Ee.setupRenderTarget(A);else if(Me.__hasExternalTextures)Ee.rebindTextures(A,be.get(A.texture).__webglTexture,be.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Le=A.depthTexture;if(Me.__boundDepthTexture!==Le){if(Le!==null&&be.has(Le)&&(A.width!==Le.image.width||A.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ee.setupDepthRenderbuffer(A)}}let we=A.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(me=!0);let Ae=be.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(ne=Array.isArray(Ae[H])?Ae[H][Z]:Ae[H],Q=!0):ne=A.samples>0&&Ee.useMultisampledRTT(A)===!1?be.get(A).__webglMultisampledFramebuffer:Array.isArray(Ae)?Ae[Z]:Ae,ue.copy(A.viewport),G.copy(A.scissor),ce=A.scissorTest}else ue.copy(Y).multiplyScalar(ye).floor(),G.copy(ie).multiplyScalar(ye).floor(),ce=I;if(Z!==0&&(ne=F),le.bindFramebuffer(V.FRAMEBUFFER,ne)&&le.drawBuffers(A,ne),le.viewport(ue),le.scissor(G),le.setScissorTest(ce),Q){let Me=be.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Me.__webglTexture,Z)}else if(me){let Me=H;for(let we=0;we<A.textures.length;we++){let Ae=be.get(A.textures[we]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+we,Ae.__webglTexture,Z,Me)}}else if(A!==null&&Z!==0){let Me=be.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Me.__webglTexture,Z)}J=-1},this.readRenderTargetPixels=function(A,H,Z,ne,Q,me,Me,we=0){if(!A||!A.isWebGLRenderTarget)return void Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){le.bindFramebuffer(V.FRAMEBUFFER,Ae);try{let Le=A.textures[we],it=Le.format,at=Le.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+we);let Re=Af(Le);if(Re.__formatReadable===!1)return void Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)return void Fe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");H>=0&&H<=A.width-ne&&Z>=0&&Z<=A.height-Q&&V.readPixels(H,Z,ne,Q,At.convert(it),At.convert(at),me)}finally{let Le=W!==null?be.get(W).__webglFramebuffer:null;le.bindFramebuffer(V.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(A,H,Z,ne,Q,me,Me,we=0){if(!A||!A.isWebGLRenderTarget)throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=be.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Me!==void 0&&(Ae=Ae[Me],Array.isArray(Ae)&&(Ae=Ae[0])),Ae){if(H>=0&&H<=A.width-ne&&Z>=0&&Z<=A.height-Q){le.bindFramebuffer(V.FRAMEBUFFER,Ae);let Le=A.textures[we],it=Le.format,at=Le.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+we);let Re=Af(Le);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Qe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.bufferData(V.PIXEL_PACK_BUFFER,me.byteLength,V.STREAM_READ),V.readPixels(H,Z,ne,Q,At.convert(it),At.convert(at),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Vt=W!==null?be.get(W).__webglFramebuffer:null;le.bindFramebuffer(V.FRAMEBUFFER,Vt);let Mt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await qg(V,Mt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Qe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,me),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Qe),V.deleteSync(Mt),me}throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,H=null,Z=0){let ne=Math.pow(2,-Z),Q=Math.floor(A.image.width*ne),me=Math.floor(A.image.height*ne),Me=H!==null?H.x:0,we=H!==null?H.y:0;Ee.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,Z,0,0,Me,we,Q,me),le.unbindTexture()},this.copyTextureToTexture=function(A,H,Z=null,ne=null,Q=0,me=0){let Me,we,Ae,Le,it,at,Re,Qe,Vt,Mt=A.isCompressedTexture?A.mipmaps[me]:A.image;if(Z!==null)Me=Z.max.x-Z.min.x,we=Z.max.y-Z.min.y,Ae=Z.isBox3?Z.max.z-Z.min.z:1,Le=Z.min.x,it=Z.min.y,at=Z.isBox3?Z.min.z:0;else{let Yn=Math.pow(2,-Q);Me=Math.floor(Mt.width*Yn),we=Math.floor(Mt.height*Yn),Ae=A.isDataArrayTexture?Mt.depth:A.isData3DTexture?Math.floor(Mt.depth*Yn):1,Le=0,it=0,at=0}ne!==null?(Re=ne.x,Qe=ne.y,Vt=ne.z):(Re=0,Qe=0,Vt=0);let bt=At.convert(H.format),et=At.convert(H.type),_t;H.isData3DTexture?(Ee.setTexture3D(H,0),_t=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Ee.setTexture2DArray(H,0),_t=V.TEXTURE_2D_ARRAY):(Ee.setTexture2D(H,0),_t=V.TEXTURE_2D),le.activeTexture(V.TEXTURE0),le.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),le.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),le.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let Wt=le.getParameter(V.UNPACK_ROW_LENGTH),Ue=le.getParameter(V.UNPACK_IMAGE_HEIGHT),Ve=le.getParameter(V.UNPACK_SKIP_PIXELS),Bn=le.getParameter(V.UNPACK_SKIP_ROWS),Mh=le.getParameter(V.UNPACK_SKIP_IMAGES);le.pixelStorei(V.UNPACK_ROW_LENGTH,Mt.width),le.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Mt.height),le.pixelStorei(V.UNPACK_SKIP_PIXELS,Le),le.pixelStorei(V.UNPACK_SKIP_ROWS,it),le.pixelStorei(V.UNPACK_SKIP_IMAGES,at);let Wr=A.isDataArrayTexture||A.isData3DTexture,qr=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let Yn=be.get(A),Os=be.get(H),gi=be.get(Yn.__renderTarget),bh=be.get(Os.__renderTarget);le.bindFramebuffer(V.READ_FRAMEBUFFER,gi.__webglFramebuffer),le.bindFramebuffer(V.DRAW_FRAMEBUFFER,bh.__webglFramebuffer);for(let zs=0;zs<Ae;zs++)Wr&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.get(A).__webglTexture,Q,at+zs),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,be.get(H).__webglTexture,me,Vt+zs)),V.blitFramebuffer(Le,it,Le+Me,it+we,Re,Qe,Re+Me,Qe+we,V.DEPTH_BUFFER_BIT,V.NEAREST);le.bindFramebuffer(V.READ_FRAMEBUFFER,null),le.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Q!==0||A.isRenderTargetTexture||be.has(A)){let Yn=be.get(A),Os=be.get(H);le.bindFramebuffer(V.READ_FRAMEBUFFER,z),le.bindFramebuffer(V.DRAW_FRAMEBUFFER,k);for(let gi=0;gi<Ae;gi++)Wr?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Yn.__webglTexture,Q,at+gi):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Yn.__webglTexture,Q),qr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Os.__webglTexture,me,Vt+gi):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Os.__webglTexture,me),Q!==0?V.blitFramebuffer(Le,it,Le+Me,it+we,Re,Qe,Re+Me,Qe+we,V.COLOR_BUFFER_BIT,V.NEAREST):qr?V.copyTexSubImage3D(_t,me,Re,Qe,Vt+gi,Le,it,Me,we):V.copyTexSubImage2D(_t,me,Re,Qe,Le,it,Me,we);le.bindFramebuffer(V.READ_FRAMEBUFFER,null),le.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else qr?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(_t,me,Re,Qe,Vt,Me,we,Ae,bt,et,Mt.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(_t,me,Re,Qe,Vt,Me,we,Ae,bt,Mt.data):V.texSubImage3D(_t,me,Re,Qe,Vt,Me,we,Ae,bt,et,Mt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,me,Re,Qe,Me,we,bt,et,Mt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,me,Re,Qe,Mt.width,Mt.height,bt,Mt.data):V.texSubImage2D(V.TEXTURE_2D,me,Re,Qe,Me,we,bt,et,Mt);le.pixelStorei(V.UNPACK_ROW_LENGTH,Wt),le.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ue),le.pixelStorei(V.UNPACK_SKIP_PIXELS,Ve),le.pixelStorei(V.UNPACK_SKIP_ROWS,Bn),le.pixelStorei(V.UNPACK_SKIP_IMAGES,Mh),me===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(_t),le.unbindTexture()},this.initRenderTarget=function(A){be.get(A).__webglFramebuffer===void 0&&Ee.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Ee.setTextureCube(A,0):A.isData3DTexture?Ee.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Ee.setTexture2DArray(A,0):Ee.setTexture2D(A,0),le.unbindTexture()},this.resetState=function(){U=0,O=0,W=null,le.reset(),jt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Od}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var lt={id:"trip",name:"\u51FA\u5DEE",caseShell:8034876,caseTrim:2370872,lining:5464178,lidInner:4674399,ground:1317410,bg:1185567,matcap:{key:[1,.95,.84],fill:[.42,.58,.86],ambient:[.46,.5,.58],rim:[.85,.95,1]},items:{},decals:["ring"],decalColor:"#fff6e0"},Ac={"book.pages":16773583,"charger.plug":16752412,"bottle.label":16052194,"bottle.cap":883310,"ball.stripe":16774888,"camera.lens":13496319,"camera.shutter":16735581,"camera.plate":12831442,"book.label":16183782,"socks.cuff":14272767,"hat.band":5913890,"laptop.screen":11125990,"kit.zip":15331820,"toy.muzzle":16773590,"toy.belly":14086651},lp=[{id:"trip",name:"\u51FA\u5DEE",packed:!0},{id:"beach",name:"\u6D77\u6EE9",packed:!0},{id:"holiday",name:"\u8282\u65E5",packed:!1},{id:"winter",name:"\u51AC\u65E5",packed:!1}],Ds=lt,Nr=()=>Ds,cs=i=>typeof i=="number"?i:parseInt(String(i).replace("#",""),16);function nE(i){let e={};for(let n of ft)i.items&&i.items[n.id]!=null&&(e[n.id]=cs(i.items[n.id]));let t={};for(let[n,s]of Object.entries(i.accents||{}))t[n]=cs(s);return{...lt,...i,caseShell:cs(i.caseShell??lt.caseShell),caseTrim:cs(i.caseTrim??lt.caseTrim),lining:cs(i.lining??lt.lining),lidInner:cs(i.lidInner??lt.lidInner),ground:cs(i.ground??lt.ground),bg:cs(i.bg??lt.bg),matcap:{...lt.matcap,...i.matcap||{}},items:e,accents:{...Ac,...t},decals:Array.isArray(i.decals)?i.decals:[]}}async function iE(i){let e=new AbortController,t=setTimeout(()=>e.abort(),2500);try{let n=await fetch(new URL("assets/themes/"+i+"/theme.json",document.baseURI).href,{signal:e.signal});if(!n.ok)throw new Error("HTTP "+n.status);return nE(await n.json())}finally{clearTimeout(t)}}async function L0(i){let e=i;if(!e)try{e=localStorage.getItem("g01.theme")||"trip"}catch{e="trip"}return cp(e)}async function cp(i){let e=lp.find(t=>t.id===i);if(!e||!e.packed||i===lt.id)Ds=lt;else try{Ds=await iE(i)}catch{Ds=lt}try{localStorage.setItem("g01.theme",Ds.id)}catch{}return Ds}function hp(i){let e=Ds.decals||[];if(!e.length)return null;let t=2166136261;for(let n of i)t=Math.imul(t^n.charCodeAt(0),16777619)>>>0;return e[t%e.length]}var N0=i=>{let e=Math.hypot(i[0],i[1],i[2]);return[i[0]/e,i[1]/e,i[2]/e]},D0=(i,e)=>i[0]*e[0]+i[1]*e[1]+i[2]*e[2];function F0(i=lt.matcap){let t=document.createElement("canvas");t.width=t.height=256;let n=t.getContext("2d"),s=n.createImageData(256,256),r=i.key||lt.matcap.key,a=i.fill||lt.matcap.fill,o=i.ambient||lt.matcap.ambient,l=i.rim||lt.matcap.rim,c=N0([-.5,.62,.6]),h=N0([.6,-.35,.5]);for(let d=0;d<256;d++)for(let f=0;f<256;f++){let p=(f+.5)/256*2-1,v=1-(d+.5)/256*2,m=p*p+v*v,g=Math.sqrt(Math.max(0,1-m)),_=[p,v,g],y=Math.max(0,D0(_,c)),M=Math.max(0,D0(_,h)),x=y**28*.55,S=(1-g)**3*.28,E=(d*256+f)*4;for(let R=0;R<3;R++){let N=o[R]+r[R]*(.78*y**1.5+x)+a[R]*.42*M+l[R]*S;s.data[E+R]=Math.round(Math.min(1,N)*255)}s.data[E+3]=255}n.putImageData(s,0,0);let u=new Ts(t);return u.colorSpace=Ls,u}var up=(i,e,t)=>Math.max(e,Math.min(t,i));function Ke(i,e,t,n=.04,s=2){n=Math.min(n,i/2-1e-4,e/2-1e-4,t/2-1e-4);let r=new In(i,e,t,s,s,s),a=i/2-n,o=e/2-n,l=t/2-n,c=r.attributes.position,h=r.attributes.normal;for(let u=0;u<c.count;u++){let d=c.getX(u),f=c.getY(u),p=c.getZ(u),v=up(d,-a,a),m=up(f,-o,o),g=up(p,-l,l),_=d-v,y=f-m,M=p-g,x=Math.hypot(_,y,M)||1;_/=x,y/=x,M/=x,c.setXYZ(u,v+_*n,m+y*n,g+M*n),h.setXYZ(u,_,y,M)}return r}function ze(i,e=[0,0,0],t=[0,0,0],n=null,s={}){let r=new ke().compose(new P(e[0],e[1],e[2]),new Pt().setFromEuler(new Rn(t[0],t[1],t[2])),new P(...n||[1,1,1]));return i.applyMatrix4(r),{geo:i,...s}}var Fi=(i,e,t,n=18)=>new ri(i,e,t,n),hs=(i,e=16,t=12,...n)=>new Sr(i,e,t,...n),Cc=Math.PI/2;function rE(i){let e=[],t=[],n=[],s=[];for(let a of i){let o=a.geo.index?a.geo.toNonIndexed():a.geo,l=o.attributes.position,c=o.attributes.normal;for(let h=0;h<l.count;h++){let u=l.getX(h),d=l.getY(h),f=l.getZ(h);e.push(u,d,f),t.push(c.getX(h),c.getY(h),c.getZ(h)),n.push(a.where&&a.where(u,d,f)||a.accent||"base"),s.push(a.shade??1)}}let r=new vt;return r.setAttribute("position",new Pe(e,3)),r.setAttribute("normal",new Pe(t,3)),r.setAttribute("color",new Pe(new Float32Array(e.length),3)),r.userData={role:n,shade:s},r.computeBoundingSphere(),r}function B0(i,e,t){let n=new We(e),s=i.attributes.color,{role:r,shade:a}=i.userData,o={};for(let l=0;l<r.length;l++){let c=n;r[l]!=="base"&&(c=o[r[l]]||(o[r[l]]=new We(t[r[l]]??16777215))),s.setXYZ(l,c.r*a[l],c.g*a[l],c.b*a[l])}s.needsUpdate=!0}function aE(i,e,t,n,s=.01){let r=new Es,a=i/2-s,o=e/2-s,l=.05;r.moveTo(-a+l,-o),r.lineTo(a-l,-o),r.quadraticCurveTo(a,-o,a,-o+l),r.lineTo(a,o-l),r.quadraticCurveTo(a,o,a-l,o),r.lineTo(n,o),r.absarc(0,o,n,0,Math.PI,!0),r.lineTo(-a+l,o),r.quadraticCurveTo(-a,o,-a,o-l),r.lineTo(-a,-o+l),r.quadraticCurveTo(-a,-o,-a+l,-o);let c=Math.max(.004,t-2*s),h=new xr(r,{depth:c,bevelEnabled:!0,bevelThickness:s,bevelSize:s,bevelSegments:2,curveSegments:10});return h.rotateX(Math.PI/2),h.translate(0,c/2,0),h}var oE={shirt:()=>[ze(Ke(.36,.2,.46,.06),[0,0,.01]),ze(Ke(.13,.17,.22,.05),[-.225,0,-.09],[0,.22,0]),ze(Ke(.13,.17,.22,.05),[.225,0,-.09],[0,-.22,0]),ze(Ke(.17,.05,.07,.02),[0,.1,-.2],[0,0,0],null,{shade:.78}),ze(Ke(.04,.014,.3,.006),[0,.103,.05],[0,0,0],null,{shade:.86})],jeans:()=>[ze(Ke(.5,.26,.18,.06),[0,0,-.18]),ze(Ke(.17,.26,.38,.055),[-.135,-.01,.08],[0,-.04,0]),ze(Ke(.17,.26,.38,.055),[.135,-.01,.08],[0,.08,0])],book:()=>[ze(Ke(.46,.32,.34,.025)),ze(Ke(.24,.008,.16,.012),[0,.163,0],[0,0,0],null,{accent:"book.label"}),ze(Fi(.045,.045,.46,12),[0,0,-.165],[0,0,Cc],null,{shade:.82}),ze(Ke(.42,.27,.025,.01),[0,0,.172],[0,0,0],null,{accent:"book.pages"}),ze(Ke(.04,.012,.1,.004),[.1,-.1,.225],[0,.15,0],null,{accent:"book.ribbon"})],charger:()=>[ze(Ke(.2,.2,.16,.045),[-.1,0,0]),ze(Ke(.07,.04,.06,.012),[-.1,.115,0],[0,0,0],null,{accent:"charger.plug"}),ze(new Mr(.13,.03,8,28),[.08,-.07,0],[Cc,0,0],null,{shade:.88})],bottle:()=>[ze(Fi(.135,.15,.3),[0,-.09,0],[0,0,0],null,{where:(i,e)=>Math.abs(e+.09)<.05?"bottle.label":null}),ze(Fi(.055,.135,.07),[0,.095,0]),ze(Fi(.05,.055,.09),[0,.17,0]),ze(Fi(.062,.062,.05,14),[0,.235,0],[0,0,0],null,{accent:"bottle.cap"})],ball:()=>[ze(hs(.25,22,14),[0,0,0],[0,0,0],null,{where:(i,e,t)=>Math.floor((Math.atan2(t,i)+Math.PI)/(Math.PI/3))%2===0?"ball.stripe":null})],camera:()=>[ze(Ke(.38,.2,.26,.03),[0,0,-.04]),ze(Ke(.36,.014,.24,.012),[0,.103,-.04],[0,0,0],null,{accent:"camera.plate"}),ze(Fi(.115,.12,.17,20),[0,0,.185],[Cc,0,0],null,{shade:1.2}),ze(Fi(.088,.088,.012,20),[0,0,.277],[Cc,0,0],null,{accent:"camera.lens"}),ze(Ke(.12,.05,.1,.02),[0,.115,-.06],[0,0,0],null,{accent:"camera.plate"}),ze(Ke(.05,.02,.04,.006),[.12,.105,-.1],[0,0,0],null,{accent:"camera.shutter"})],socks:()=>[ze(Ke(.13,.11,.24,.025),[-.035,0,-.03],[0,0,0],null,{where:(i,e,t)=>e>.02&&t<-.09?"socks.cuff":null}),ze(Ke(.2,.11,.13,.025),[.035,0,.085])],hat:()=>[ze(Fi(.25,.25,.025,26),[0,-.075,0]),ze(Fi(.125,.145,.16,22),[0,0,0],[0,0,0],null,{where:(i,e)=>e<-.045?"hat.band":null})],laptop:()=>[ze(aE(.5,.36,.05,.05,.012)),ze(Ke(.5,.03,.045,.012),[0,.012,-.165]),ze(Ke(.42,.01,.25,.004),[0,.027,-.01],[0,0,0],null,{accent:"laptop.screen"})],kit:()=>[ze(new ri(.1,.1,.28,18,1,!1,Math.PI,Math.PI).rotateZ(-Math.PI/2),[0,-.1,0]),ze(Ke(.28,.03,.2,.012),[0,-.085,0]),ze(Ke(.28,.012,.022,.005),[0,.1,0],[0,0,0],null,{accent:"kit.zip"}),ze(Ke(.06,.012,.026,.005),[.165,.05,0],[0,0,.5],null,{accent:"kit.zip"})],toy:()=>[ze(hs(.115,16,12),[0,-.04,0],[0,0,0],[1,.85,.75],{where:(i,e,t)=>e<-.04&&t>.055?"toy.belly":null}),ze(hs(.09,16,12),[0,.065,.02]),ze(hs(.042,10,8),[-.078,.145,.01]),ze(hs(.042,10,8),[.078,.145,.01]),ze(hs(.04,10,8),[0,.05,.105],[0,0,0],[1,.8,.6],{accent:"toy.muzzle"}),ze(hs(.045,10,8),[-.135,-.03,.03]),ze(hs(.045,10,8),[.135,-.03,.03])]};function U0(i){let e=ft[i],t=rE((oE[e.id]||(()=>[ze(Ke(...e.size,.03))]))());return e.id==="socks"&&t.scale(1.3,1.3,1.3),t}function O0(){return Ke(1,.026,.07,.008)}function z0(){return Ke(.085,.038,.1,.012)}function Rc(i){let t=document.createElement("canvas");t.width=t.height=64;let n=t.getContext("2d");if(i==="ring")n.strokeStyle="#fff",n.lineWidth=6,n.beginPath(),n.arc(64/2,64/2,64/2-6,0,Math.PI*2),n.stroke(),n.filter="blur(2px)",n.drawImage(t,0,0);else{let r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,"rgba(255,255,255,1)"),r.addColorStop(.55,"rgba(255,255,255,0.75)"),r.addColorStop(1,"rgba(255,255,255,0)"),n.fillStyle=r,n.fillRect(0,0,64,64)}let s=new Ts(t);return s.colorSpace=Ls,s}function k0(i,e=lt.decalColor){let n=document.createElement("canvas");n.width=n.height=256;let s=n.getContext("2d");if(s.translate(256/2,256/2),s.fillStyle=e,s.strokeStyle=e,s.lineCap="round",s.lineJoin="round",i==="palm"){s.lineWidth=16,s.beginPath(),s.moveTo(-14,96),s.quadraticCurveTo(-6,20,14,-26),s.stroke(),s.lineWidth=12;for(let[a,o]of[[-92,-18],[-70,-62],[-16,-86],[40,-70],[78,-26]])s.beginPath(),s.moveTo(14,-26),s.quadraticCurveTo((14+a)/2,(o-26)/2-40,a,o),s.stroke()}else if(i==="sun"){s.beginPath(),s.arc(0,0,44,0,Math.PI*2),s.fill(),s.lineWidth=12;for(let a=0;a<8;a++){let o=a/8*Math.PI*2;s.beginPath(),s.moveTo(Math.cos(o)*66,Math.sin(o)*66),s.lineTo(Math.cos(o)*92,Math.sin(o)*92),s.stroke()}}else if(i==="shell"){s.beginPath(),s.moveTo(0,84);for(let a=0;a<=8;a++){let o=Math.PI+a/8*Math.PI;s.lineTo(Math.cos(o)*92,Math.sin(o)*92+14)}s.closePath(),s.fill()}else{s.beginPath();for(let a=0;a<10;a++){let o=a%2?40:96,l=-Math.PI/2+a/10*Math.PI*2;s.lineTo(Math.cos(l)*o,Math.sin(l)*o)}s.closePath(),s.fill()}let r=new Ts(n);return r.colorSpace=Ls,r}var Oi=document.querySelector("#c"),dp=new URLSearchParams(location.search),V0={aa:dp.get("aa")!=="0"&&Be.RENDER.antialias,pr:dp.has("pr")?en(Number(dp.get("pr"))||1,.25,2):Math.min(window.devicePixelRatio,Be.RENDER.maxPixelRatio)},lE=2,ao=Be.CASE,Ui=null,Qt=null,qt=null;var Lc=new P(0,1.6,1).normalize(),G0=new P(0,Lc.z,-Lc.y).normalize(),H0=-.12,Uc=lt,Dr=null,Pc=null,oo=null,$0=Be.LIMITS.maxItems,Oc=ft.map((i,e)=>U0(e)),xp=ft.map(i=>new Hn({color:16777215,vertexColors:!0,transparent:(i.alpha??1)<1,opacity:i.alpha??1})),cE=new xn({color:0}),pi=ft.map((i,e)=>{let t=new ts(Oc[e],xp[e],$0);return t.instanceMatrix.setUsage($a),t.frustumCulled=!1,t.userData.type=e,t.count=0,t}),zr=ft.map(()=>[]),Dn=new ts(new vr(1,18).rotateX(-Math.PI/2),new xn({map:Rc("blob"),color:726048,transparent:!0,opacity:.78,depthWrite:!1}),$0);Dn.instanceMatrix.setUsage($a);Dn.frustumCulled=!1;Dn.count=0;Dn.renderOrder=1;var Nc=[],gp=0,Z0=12,hE=2040627,uE=16758531,W0=.012,J0=new Hn({color:hE}),K0=new Hn({color:uE}),zi=new ts(O0(),J0,Z0),ki=new ts(z0(),K0,Z0);for(let i of[zi,ki])i.instanceMatrix.setUsage($a),i.frustumCulled=!1,i.count=0,i.visible=!1,i.renderOrder=2;var Dc=[],no=0;function Sp(){let i=no>0&&oo!=="silhouette";zi.visible=i,ki.visible=i}var io=new Hn({color:lt.caseShell}),so=new Hn({color:lt.lining}),vp=new Hn({color:lt.lidInner}),Fr=new Hn({color:lt.caseTrim}),dE=new xn({color:14278115}),Mp=new xn({color:lt.ground}),pE=new xn({color:16777215}),ro=new ni,Q0=[],ev=Pr.degToRad(-105),fE=0,un={hinge:null,closed:!1,anim:null},eo=null,to=null,Nn=null;function qn(i,e,t,n,s,r=ro){let a=new Bt(i,e);return a.position.set(t,n,s),a.userData.mat=e,r.add(a),Q0.push(a),a}function mE(){let{w:i,d:e,h:t,wall:n}=ao,s=.01;qn(Ke(i+2*n+2*s,.16,e+2*n+2*s,.05),so,0,-.08,0);for(let o of[-1,1])qn(Ke(n,t,e+2*n+2*s,.03),io,o*(i/2+s+n/2),t/2,0),qn(new In(s,t-.03,e),so,o*(i/2+s/2),(t-.03)/2,0),qn(Ke(i,t,n,.03),io,0,t/2,o*(e/2+s+n/2)),qn(new In(i,t-.03,s),so,0,(t-.03)/2,o*(e/2+s/2)),qn(Ke(n+2*s+.04,.03,e+2*n+2*s+.04,.012),Fr,o*(i/2+s+n/2),t+.015,0),qn(Ke(i,.03,n+2*s+.04,.012),Fr,0,t+.015,o*(e/2+s+n/2));qn(Ke(i*.4,.08,.08,.03),Fr,0,t*.55,e/2+s+n+.03);let r=new ni;r.position.set(0,t,-(e/2+s+n)),r.rotation.x=ev,ro.add(r),qn(new ri(.045,.045,i*.92,10).rotateZ(Math.PI/2),Fr,0,t,-(e/2+s+n));let a=e+2*n+2*s;qn(Ke(i+2*n+2*s,.12,a,.05),io,0,.06,a/2,r),qn(Ke(i-.1,.04,e-.1,.015),vp,0,-.02,a/2,r),Nn=new Bt(new ai(.7,.7),new xn({transparent:!0,depthWrite:!1,opacity:.92})),Nn.rotation.x=Math.PI/2,Nn.position.set(i*.22,-.045,a/2),Nn.visible=!1,r.add(Nn),un.hinge=r}var _p=[],tv=null,gE=.9,pp=new P;function vE(i){let e=0;for(let t of _p)pp.copy(t).project(i),e=Math.max(e,Math.abs(pp.x),Math.abs(pp.y));return e}function nv(){Ui=new wc({canvas:Oi,antialias:V0.aa,powerPreference:"high-performance"}),Ui.setPixelRatio(V0.pr),Ui.shadowMap.enabled=!1,Qt=new Ma,Qt.background=new We(lt.bg),qt=new rn(48,1,.1,60),eo=new Bt(new ai(30,30),Mp),eo.rotation.x=-Math.PI/2,eo.position.y=-.17,Qt.add(eo),to=new Bt(new ai(ao.w+2.4,ao.d+2.4),new xn({map:Rc("blob"),color:924202,transparent:!0,opacity:.75,depthWrite:!1})),to.rotation.x=-Math.PI/2,to.position.y=-.165,Qt.add(to),Qt.add(ro),mE();for(let e of pi)Qt.add(e);Qt.add(Dn),Qt.add(zi),Qt.add(ki);let i=Rc("ring");for(let e=0;e<4;e++){let t=new Ea(new gr({map:i,color:16777215,transparent:!0,depthTest:!1,depthWrite:!1,opacity:0}));t.visible=!1,t.renderOrder=10,Qt.add(t),Fs.push(t)}return Ct.mesh=new Bt(Oc[0],new xn({color:16773800,side:Jt,transparent:!0,opacity:.9,depthWrite:!1})),Ct.mesh.visible=!1,Ct.mesh.renderOrder=5,Qt.add(Ct.mesh),ro.updateMatrixWorld(!0),ro.traverse(e=>{if(!e.isMesh)return;e.geometry.computeBoundingBox();let t=e.geometry.boundingBox;for(let n of[t.min.x,t.max.x])for(let s of[t.min.y,t.max.y])for(let r of[t.min.z,t.max.z])_p.push(e.localToWorld(new P(n,s,r)))}),tv=new hn().setFromPoints(_p).getCenter(new P),zc(Uc),{renderer:Ui,scene:Qt,camera:qt}}function zc(i){Uc=i,Pc&&Pc.dispose(),Pc=F0(i.matcap||lt.matcap);for(let e of[...xp,io,so,vp,Fr,J0,K0])e.matcap=Pc,e.needsUpdate=!0;ft.forEach((e,t)=>B0(Oc[t],(i.items&&i.items[e.id])??e.color,i.accents||Ac)),io.color.set(i.caseShell),so.color.set(i.lining),vp.color.set(i.lidInner??i.lining),Fr.color.set(i.caseTrim),Qt&&Qt.background.set(oo==="silhouette"?16777215:i.bg),Mp.color.set(i.ground),kc(Dr)}function kc(i){Dr=i||null,Nn&&(Nn.visible=!!Dr&&oo!=="silhouette",Dr&&(Nn.material.map&&Nn.material.map.dispose(),Nn.material.map=k0(Dr,Uc.decalColor||lt.decalColor),Nn.material.needsUpdate=!0))}function iv(i){oo=i||null;let e=oo==="silhouette";pi.forEach((t,n)=>t.material=e?cE:xp[n]);for(let t of Q0)t.material=e?dE:t.userData.mat;eo.material=e?pE:Mp,Qt.background.set(e?16777215:Uc.bg),Dn.visible=!e,to.visible=!e,Sp();for(let t of Fs)t.visible=!1;Ct.item=null,Nn.visible=!e&&!!Dr}function bp(i,e){let t=i?fE:ev;if(un.anim=null,un.closed=i,!e){un.hinge.rotation.x=t;return}un.anim={t0:performance.now(),from:un.hinge.rotation.x,to:t}}function sv(i){if(!un.anim)return;let e=en((i-un.anim.t0)/Be.LID_MS,0,1),t=1-(1-e)**3;un.hinge.rotation.x=un.anim.from+(un.anim.to-un.anim.from)*t,e>=1&&(un.anim=null)}function rv(){return un.closed}var Mn=new ke,Fc=new P,q0=new Pt,_E=new P(1,1,1),yE=new Pt,Ur=new P;function xE(i){if(i.shadow<0)return;let{x:e,y:t,z:n,w:s}=i.body.quaternion,r=1-2*(t*t+n*n),a=2*(e*t-n*s),o=2*(e*n+t*s),l=2*(e*t+n*s),c=1-2*(e*e+n*n),h=2*(t*n-e*s),u=2*(e*n-t*s),d=2*(t*n+e*s),f=1-2*(e*e+t*t),p=i.half.x,v=i.half.y,m=i.half.z,g=Math.abs(r)*p+Math.abs(a)*v+Math.abs(o)*m,_=Math.abs(u)*p+Math.abs(d)*v+Math.abs(f)*m,y=Math.abs(l)*p+Math.abs(c)*v+Math.abs(h)*m;Fc.set(i.body.position.x,i.body.position.y-y+.006,i.body.position.z),Ur.set(g*1.3,1,_*1.3),Mn.compose(Fc,yE,Ur),Dn.setMatrixAt(i.shadow,Mn),Dn.instanceMatrix.needsUpdate=!0}function SE(i){i.shadow=Nc.length?Nc.pop():gp++,Dn.count=gp}function ME(i){i.shadow<0||(Mn.makeScale(0,0,0),Dn.setMatrixAt(i.shadow,Mn),Dn.instanceMatrix.needsUpdate=!0,Nc.push(i.shadow),i.shadow=-1)}var bE=new Pt().setFromAxisAngle(new P(0,1,0),Math.PI/4),fp=new Pt,Ic=new P;function wE(i){if(i.strap<0)return;let t=ft[i.type].shape==="box"?2*Math.hypot(i.half.x,i.half.z)*.92:2*i.half.x*.8;fp.copy(i.body.quaternion).multiply(bE),Ic.set(0,i.half.y+W0,0).applyQuaternion(i.body.quaternion).add(i.body.position),Ur.set(t,1,1),Mn.compose(Ic,fp,Ur),zi.setMatrixAt(i.strap,Mn),Ic.set(0,i.half.y+W0+.034,0).applyQuaternion(i.body.quaternion).add(i.body.position),Mn.compose(Ic,fp,_E),ki.setMatrixAt(i.strap,Mn),zi.instanceMatrix.needsUpdate=!0,ki.instanceMatrix.needsUpdate=!0}function TE(i){i.strap=Dc.length?Dc.pop():no++,zi.count=no,ki.count=no,Sp()}function EE(i){i.strap<0||(Mn.makeScale(0,0,0),zi.setMatrixAt(i.strap,Mn),ki.setMatrixAt(i.strap,Mn),zi.instanceMatrix.needsUpdate=!0,ki.instanceMatrix.needsUpdate=!0,Dc.push(i.strap),i.strap=-1)}function Bc(i){Fc.copy(i.body.position),q0.copy(i.body.quaternion);let e=i.pop||1;Ur.set(e,e,e),Mn.compose(Fc,q0,Ur),pi[i.type].setMatrixAt(i.slot,Mn),pi[i.type].instanceMatrix.needsUpdate=!0,i.needSync=!1,xE(i),wE(i)}function wp(i){let e=zr[i.type];i.slot=e.length,e.push(i),pi[i.type].count=e.length,i.shadow>=0||SE(i),i.fixed&&!(i.strap>=0)&&TE(i),Bc(i)}function lo(i){let e=zr[i.type],t=e.length-1;if(i.slot!==t){let n=e[t];e[i.slot]=n,n.slot=i.slot,Bc(n)}e.pop(),pi[i.type].count=t,i.slot=-1,ME(i),EE(i)}function av(){for(let i of zr)i.length=0;for(let i of pi)i.count=0;Nc.length=0,gp=0,Dn.count=0,Dc.length=0,no=0,zi.count=0,ki.count=0,Sp()}function ov(){let i=0;for(let e of zr)i+=e.length;return i}function Vc(){let i=!1;for(let e of zr)for(let t of e)t.body.sleepState!==lE?(Bc(t),t.needSync=!0,i=!0):t.needSync&&(Bc(t),i=!0);if(i)for(let e of pi)e.count&&(e.instanceMatrix.needsUpdate=!0)}var Br=new Map,Fs=[],AE=0,Ct={mesh:null,item:null,t0:0,ms:0},us=0,Or=!1,mp=0,X0=new Rn,j0=new Pt,yp=new Pt;function Tp(i){Or=!!i,Or&&Ep()}function Ep(){for(let i of Br.keys())i.pop=1;Br.clear();for(let i of Fs)i.visible=!1;Ct.item=null,us=0}function Ap(i){Or||!i||i.state!=="inCase"||(Br.set(i,performance.now()),i.needSync=!0)}function lv(i){if(Or||!Fs.length)return;let e=Fs[AE++%Fs.length];e.position.set(i.x,i.y,i.z),e.userData.t0=performance.now(),e.visible=!0,e.material.opacity=.95}function Cp(i,e){Or||!Ct.mesh||(Ct.item=i,Ct.t0=performance.now(),Ct.ms=e,Ct.mesh.geometry=Oc[i.type])}function Rp(i){Or||(us=Math.min(1,us+i))}function cv(i){let e=mp?Math.min(.1,(i-mp)/1e3):0;mp=i,us>0&&(us=Math.max(0,us-Ne.SHAKE_DECAY*e));for(let[t,n]of Br){if(t.state!=="inCase"){t.pop=1,Br.delete(t);continue}let s=(i-n)/Ne.PRESS_MS;s>=1?(t.pop=1,t.needSync=!0,Br.delete(t)):(t.pop=1+(Ne.PRESS_POP-1)*(s<.35?s/.35:1-(s-.35)/.65),t.needSync=!0)}for(let t of Fs){if(!t.visible)continue;let n=(i-t.userData.t0)/Ne.RING_MS;if(n>=1){t.visible=!1;continue}let s=Ne.RING_SIZE*(.25+.75*xo.outCubic(n));t.scale.set(s,s,1),t.material.opacity=.95*(1-n*n)}if(Ct.item){let t=Ct.item;if((i-Ct.t0)/Ct.ms>=1||t.state!=="inCase")Ct.item=null;else{Ct.mesh.position.copy(t.body.position),Ct.mesh.quaternion.copy(t.body.quaternion);let s=1.1+.035*Math.sin(i/45);Ct.mesh.scale.set(s,s,s),Ct.mesh.material.opacity=.55+.4*Math.sin(i/60)}}Ct.mesh.visible=!!Ct.item}var Gc=new Ha,Y0=new he,hv=new cn(new P(0,1,0),0),CE=new cn(new P(0,1,0),0),Bi=new P;function Pp(i,e){let t=Oi.getBoundingClientRect();Y0.set((i-t.left)/t.width*2-1,-((e-t.top)/t.height)*2+1),Gc.setFromCamera(Y0,qt)}function Ip(i,e){Pp(i,e);for(let s of pi)s.boundingSphere=null;let t=Gc.intersectObjects(pi,!1);if(!t.length)return null;let n=zr[t[0].object.userData.type][t[0].instanceId];return n&&n.state==="inCase"?{item:n,point:{x:t[0].point.x,y:t[0].point.y,z:t[0].point.z}}:null}function Hc(i,e){return Pp(i,e),Gc.ray.intersectPlane(CE,Bi)&&Math.abs(Bi.x)<=ao.w/2&&Math.abs(Bi.z)<=ao.d/2?{x:Bi.x,z:Bi.z}:null}function uv(i){hv.constant=-i}function dv(i,e){return Pp(i,e),Gc.ray.intersectPlane(hv,Bi)?{x:Bi.x,y:Bi.y,z:Bi.z}:null}var RE=new P;function Lp(i,e,t){let n=RE.set(i,e,t).project(qt),s=Oi.getBoundingClientRect();return{x:s.left+(n.x+1)/2*s.width,y:s.top+(1-n.y)/2*s.height}}function pv(){let i=Oi.clientWidth,e=Oi.clientHeight;if(!i||!e)return!1;Ui.setSize(i,e,!1),qt.aspect=i/e,qt.updateProjectionMatrix();let t=tv,n=2,s=40;for(let l=0;l<40;l++){let c=(n+s)/2,h=-H0*c*Math.tan(Pr.degToRad(qt.fov)/2),u=t.clone().addScaledVector(G0,h);qt.position.copy(u).addScaledVector(Lc,c),qt.lookAt(u),vE(qt)<=gE?s=c:n=c}let r=s,a=-H0*r*Math.tan(Pr.degToRad(qt.fov)/2),o=t.clone().addScaledVector(G0,a);return qt.position.copy(o).addScaledVector(Lc,r),qt.lookAt(o),yp.copy(qt.quaternion),!0}function fv(){let i=Pr.degToRad(Ne.SHAKE_MAX_DEG)*us*us;if(i>0){let e=performance.now()/1e3;X0.set(Math.sin(e*29.7)*i*.7,Math.sin(e*37.1+1.3)*i,Math.sin(e*43.3+2.1)*i*.6,"YXZ"),j0.setFromEuler(X0),qt.quaternion.copy(yp).multiply(j0)}else qt.quaternion.copy(yp);Ui.render(Qt,qt)}function Wc(){return{drawCalls:Ui.info.render.calls,triangles:Ui.info.render.triangles,pixelRatio:Ui.getPixelRatio()}}var kr=Be.CASE;function Np(i){let e=i.cell??.6;return{cell:e,cols:Math.max(1,Math.floor((kr.w-.1)/e)),rows:Math.max(1,Math.floor((kr.d-.1)/e))}}function mv(i,e){let{cols:t,rows:n}=Np(i),s=t*n,r=i.types*i.perType,a=Math.floor(r/s),o=new Array(s).fill(a),l=$r(wo(s),e);for(let d=0;d<r%s;d++)o[l[d]]++;if(i.mound){let d=(t-1)/2,f=(n-1)/2,p=_=>(_%t-d)**2+(Math.floor(_/t)-f)**2,v=wo(s).sort((_,y)=>p(_)-p(y)),m=Math.max(0,Math.min(Math.floor(i.mound),a-1)),g=Math.floor(s/3);for(let _=0;_<g;_++)o[v[_]]+=m,o[v[s-1-_]]-=m}let c=Math.max(...o),h=[];for(let d=0;d<c;d++){let f=$r(wo(s).filter(p=>o[p]>d),e);for(let p of f)h.push(p)}let u=Math.floor(e()*i.types);return h.map((d,f)=>({col:d,type:(f+u)%i.types}))}function gv(i,e,t,n,s,r){let{cell:a,cols:o,rows:l}=t,c=s.x+.05,h=s.z+.05,u=en((i.col%o-(o-1)/2)*a+(r()-.5)*e.jitter,-kr.w/2+c,kr.w/2-c),d=en((Math.floor(i.col/o)-(l-1)/2)*a+(r()-.5)*e.jitter,-kr.d/2+h,kr.d/2-h),f=(n[i.col]??0)+s.y+.02;return{x:u,y:f,z:d,euler:[(r()-.5)*e.tilt,(r()-.5)*2*e.yaw,(r()-.5)*e.tilt]}}var vv="g01.";function Vi(i,e){try{let t=localStorage.getItem(vv+i);return t==null?e:JSON.parse(t)}catch{return e}}function Bs(i,e){try{localStorage.setItem(vv+i,JSON.stringify(e))}catch{}}var qc=[1,5,10,20,50,100];function _v(i){let e=Vi("fail."+i,0)+1;return Bs("fail."+i,e),e}function Dp(i){let e=Vi("fail."+i,0),t=0;for(let n of qc)e>=n&&(t=n);return{count:e,tier:t,next:qc.find(n=>n>e)||null}}function IE(i){let e=new TextEncoder().encode(JSON.stringify(i)),t="";for(let n of e)t+=String.fromCharCode(n);return btoa(t).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function LE(i){if(!i)return null;try{let e=i.replace(/-/g,"+").replace(/_/g,"/");for(;e.length%4;)e+="=";let t=atob(e),n=Uint8Array.from(t,s=>s.charCodeAt(0));return JSON.parse(new TextDecoder().decode(n))}catch{return null}}function Xc(){return new Date(Date.now()+480*6e4).toISOString().slice(0,10)}var jc=i=>"daily."+i;function NE(i){let e=2166136261;for(let t of i)e=Math.imul(e^t.charCodeAt(0),16777619)>>>0;return 1e3+e%9e3}function yv(i){return{name:"\u6BCF\u65E5\u884C\u674E\u7BB1",types:8,perType:3,seed:NE(i),jitter:.04,yaw:.4,tilt:.08,cell:.6,dig:!0,mound:1,hint:`\u6BCF\u65E5\u9650\u5B9A \xB7 ${Number(i.slice(5,7))} \u6708 ${Number(i.slice(8,10))} \u65E5 \xB7 \u8FDB\u5EA6\u81EA\u52A8\u4FDD\u5B58\uFF0C\u968F\u65F6\u56DE\u6765\u63A5\u7740\u88C5`}}function Yc(){let i=new URLSearchParams(location.search);return{share:LE(i.get("share")),theme:i.get("theme")||"",artgate:i.get("artgate")||"",dev:i.get("dev")==="1",daily:i.get("daily")==="1",yaw:i.get("yaw")||""}}function xv(i){return location.origin+location.pathname+"?share="+IE(i)}async function Sv(i,e,t,n){try{if(window.wx&&typeof window.wx.updateAppMessageShareData=="function")return window.wx.updateAppMessageShareData({title:e,desc:t,link:i,imgUrl:n,success(){},cancel(){}}),"wx"}catch{}try{if(navigator.share)return await navigator.share({title:e,text:t,url:i}),"native"}catch(s){if(s&&s.name==="AbortError")return"abort"}try{return await navigator.clipboard.writeText(i),"copy"}catch{}return"none"}var st=i=>document.querySelector(i),bv=i=>"#"+i.toString(16).padStart(6,"0"),wv=st("#app"),Gp=st("#fly"),FE=st("#chips"),Fp=st("#slotbar"),Tv=[...document.querySelectorAll("#slotRow .slot")],BE=st("#hud1"),UE=st("#hud2"),OE=st("#slotHint"),Bp=st("#toast"),zE=st("#flash"),ps=st("#overlay"),$c=st("#ovTitle"),Zc=st("#ovSub"),ds=st("#ovBtn"),Jc=st("#ovBtn2"),Up=st("#ovBadge"),Op=st("#ovShare"),Ev=st("#home"),bn=new Map,eh=new Set,Hp=ft.map(i=>i.color),Kc=null,Gi=null,kE={play:"\u8FDB\u884C\u4E2D",win:"\u901A\u5173",lose:"\u7206\u7BB1",idle:"\u5F85\u673A"},Av=i=>Hp[i];function Wp(i){Hp=ft.map(t=>(i.items&&i.items[t.id])??t.color),document.documentElement.style.setProperty("--brand",bv(i.caseShell));let e=Ne.LAND_BACK-1;document.documentElement.style.setProperty("--pop0",(1+e*.245).toFixed(3)),document.documentElement.style.setProperty("--pop1",(1-e*.067).toFixed(3)),document.documentElement.style.setProperty("--magnet-ms",Ne.MAGNET_MS+"ms")}function qp(i){Kc=i}function Cv(i){for(let e of i){let t=bn.get(e.id);t&&co(t,e)}for(let e of th){let t=fi.get(e.id);t&&co(t,e,zp-6)}}function Rv(i){OE.textContent=i}function Xp(i){document.body.classList.toggle("clean",!!i)}function co(i,e,t){let n=ft[e.type],s=t||Tv[0].offsetWidth||44,r=n.id==="bottle"?Math.round(s*.62):s,a=n.id==="laptop"?Math.round(s*.72):n.id==="hat"?Math.round(s*.8):s;i.dataset.type=n.id,i.style.setProperty("--col",bv(Hp[e.type])),i.style.setProperty("--chip",r+"px"),i.style.width=r+"px",i.style.height=a+"px"}function uo(i){i.forEach((e,t)=>{let n=bn.get(e.id);n||(n=document.createElement("div"),n.className="chip "+ft[e.type].shape,co(n,e),n.classList.add("landing"),FE.appendChild(n),bn.set(e.id,n));let s=Tv[t];n.style.setProperty("--x",s.offsetLeft+(s.offsetWidth-n.offsetWidth)/2+"px"),n.style.setProperty("--y",s.offsetTop+(s.offsetHeight-n.offsetHeight)/2+"px")})}function Pv(i,e,t){let n=bn.get(i.id);if(!n){t();return}let s=wv.getBoundingClientRect(),r={x:e.x-s.left,y:e.y-s.top},a=document.createElement("div");a.className="fly "+ft[i.type].shape,co(a,i),n.classList.add("landing"),Gp.appendChild(a);let o=a.offsetWidth/2,l=a.offsetHeight/2,c=n.getBoundingClientRect(),h={x:c.left-s.left+c.width/2,y:c.top-s.top+c.height/2},u=Ne.FLY_ARC*Math.hypot(h.x-r.x,h.y-r.y),d=performance.now(),f={done:!1,raf:0,timer:0},p=()=>{let v=Kc??Math.min(1,(performance.now()-d)/Ne.FLY_MS),m=xo.outCubic(v),g=Lf(r,h,m,u),_=Ne.FLY_SCALE_FROM+(1-Ne.FLY_SCALE_FROM)*m;a.style.transform=`translate(${g.x-o}px, ${g.y-l}px) scale(${_})`,Kc===null&&v<1&&(f.raf=requestAnimationFrame(p))};f.land=()=>{f.done||(f.done=!0,cancelAnimationFrame(f.raf),clearTimeout(f.timer),eh.delete(f),a.remove(),n.classList.remove("landing"),n.classList.add("pop"),VE(i),t())},eh.add(f),p(),Kc===null&&(f.timer=setTimeout(f.land,Ne.FLY_MS))}function VE(i){let e=bn.get(i.id);if(!e)return;let t=r=>parseFloat(r.style.getPropertyValue("--x"))||0,n=t(e),s=[e];for(let[r,a]of bn){if(a===e||a.dataset.type!==e.dataset.type||a.classList.contains("clearing"))continue;let o=t(a)<n?1:-1;a.style.setProperty("--mx",o*Ne.MAGNET_PX+"px"),a.classList.remove("magnet"),a.offsetWidth,a.classList.add("magnet"),s.push(a)}e.style.setProperty("--mx",Ne.MAGNET_PX+"px"),setTimeout(()=>{for(let r of s)r.style.removeProperty("--mx")},Ne.MAGNET_MS+30)}function Iv(i){for(let e of i){let t=bn.get(e);t&&(t.classList.remove("hitflash"),t.offsetWidth,t.classList.add("hitflash"))}}function Lv(i,e){for(let t of i)bn.get(t)?.classList.add("clearing");setTimeout(()=>{for(let t of i)bn.get(t)?.remove(),bn.delete(t);e()},260)}function Nv(i,e){let t=bn.get(i);if(!t)return;let n=t.getBoundingClientRect(),s=wv.getBoundingClientRect(),r=n.left-s.left+n.width/2,a=n.top-s.top+n.height/2;for(let o=0;o<Ne.BURST_PER_CHIP;o++){let l=document.createElement("i");l.className="pt";let c=5+Math.random()*7;l.style.width=l.style.height=c+"px",o%2&&(l.style.borderRadius="50%"),l.style.background=o%3===0?"#ffffff":e,Gp.appendChild(l);let h=o/Ne.BURST_PER_CHIP*Math.PI*2+Math.random()*.7,u=Ne.BURST_PX*(.55+Math.random()*.6);l.animate([{transform:`translate(${r-c/2}px, ${a-c/2}px) scale(1)`,opacity:1},{transform:`translate(${r+Math.cos(h)*u-c/2}px, ${a+Math.sin(h)*u*.7-18+26-c/2}px) scale(.2)`,opacity:0}],{duration:Ne.BURST_MS,easing:"cubic-bezier(.1, .7, .3, 1)"}).onfinish=()=>l.remove()}}function Dv(i){zE.animate([{opacity:i},{opacity:0}],{duration:140,easing:"ease-out"})}function Fv(){Fp.classList.remove("pulse"),Fp.offsetWidth,Fp.classList.add("pulse")}function Bv(){for(let i of eh)i.done=!0,cancelAnimationFrame(i.raf),clearTimeout(i.timer);eh.clear(),bn.forEach(i=>i.remove()),bn.clear(),Gp.replaceChildren()}var Qc=st("#rackRow"),ho=st("#rackCells"),zp=40,GE=6,fi=new Map,kp=null,th=[],nh=null;function Uv(i){kp=i}function Ov(i,e){th=e||[],fi.forEach(t=>t.remove()),fi.clear(),nh=null,ho.replaceChildren(),Qc.classList.toggle("hidden",!(i>0));for(let t=0;t<i;t++){let n=document.createElement("div");n.className="rcell",ho.appendChild(n)}}function jp(i){th=i;let e=new Set;i.forEach((t,n)=>{e.add(t.id);let s=fi.get(t.id);s||(s=document.createElement("div"),s.className="chip rchip "+ft[t.type].shape,co(s,t,zp-6),s.addEventListener("pointerdown",r=>{r.preventDefault(),kp&&kp.onDown(t,r)}),ho.appendChild(s),fi.set(t.id,s)),nh!==t&&(s.classList.remove("drag"),s.style.setProperty("--x",n*(zp+GE)+3+"px"),s.style.setProperty("--y","3px"))});for(let[t,n]of fi)e.has(t)||(n.remove(),fi.delete(t))}function zv(i){let t=(fi.get(i.id)||ho).getBoundingClientRect();return{x:t.left+t.width/2,y:t.top+t.height/2}}function kv(i){nh=i;let e=fi.get(i.id);e&&e.classList.add("drag")}function Vv(i,e,t){let n=fi.get(i.id);if(!n)return;let s=ho.getBoundingClientRect();n.style.setProperty("--x",e-s.left-n.offsetWidth/2+"px"),n.style.setProperty("--y",t-s.top-n.offsetHeight/2+"px")}function Yp(i){nh=null,jp(th.filter(e=>e!==i).concat(i.state==="rack"?[i]:[]))}function Gv(){Qc.classList.remove("shake"),Qc.offsetWidth,Qc.classList.add("shake")}function Hv(i,e){ps.classList.remove("card"),ps.classList.toggle("win",i==="win");let t=e.custom?e.name:`\u7B2C ${e.level+1} \u5173 \xB7 ${e.name}`;Up.replaceChildren(),Op.classList.toggle("hidden",i!=="lose");let n=i==="win"&&!!e.allClear;Jc.classList.toggle("hidden",!n),i==="win"?n?($c.textContent="\u5168\u901A\u5173\uFF01",Zc.textContent=`${e.total} \u5173\u5168\u90E8\u88C5\u5B8C \xB7 ${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,ds.textContent="\u56DE\u4E3B\u9875",ds.onclick=e.onNext,Jc.textContent=`\u518D\u88C5\u4E00\u6B21\u7B2C ${e.level+1} \u5173`,Jc.onclick=e.onRetry):($c.textContent="\u51FA\u53D1\uFF01",Zc.textContent=`${t} \xB7 \u7528\u65F6 ${e.secs}s \xB7 \u6D88\u9664 ${e.triples} \u7EC4`,ds.textContent=e.daily?"\u56DE\u4E3B\u9875":"\u4E0B\u4E00\u5173",ds.onclick=e.onNext):($c.textContent="\u7206\u7BB1\u4E86\uFF01",Zc.textContent=`${t} \xB7 7 \u4E2A\u69FD\u4F4D\u585E\u6EE1\uFF0C\u6CA1\u51D1\u9F50\u4E09\u4E2A\u540C\u6B3E \xB7 \u7528\u65F6 ${e.secs}s`,ds.textContent=e.shared?"\u6211\u81EA\u5DF1\u518D\u6765\u4E00\u5C40":"\u518D\u8BD5\u4E00\u6B21",ds.onclick=e.onRetry,e.fail&&Up.appendChild(HE(e.fail)),Op.onclick=e.onShare),ps.classList.remove("hidden")}function HE(i){let e=document.createElement("div");e.className="badge";let t=document.createElement("span");t.className="medals";for(let s of qc){let r=document.createElement("span");r.className="medal"+(i.count>=s?" on":""),r.textContent=String(s),t.appendChild(r)}let n=document.createElement("span");return n.className="medalNote",n.textContent=`\u8FD9\u5173\u8D25\u4E86 ${i.count} \u6B21${i.next?` \xB7 \u518D\u8D25 ${i.next-i.count} \u6B21\u89E3\u9501\u4E0B\u4E00\u679A\u5FBD\u7AE0`:" \xB7 \u5FBD\u7AE0\u5DF2\u96C6\u6EE1"}`,e.append(t,n),e}function ih(){ps.classList.add("hidden"),ps.classList.remove("card")}function Wv(i,e,t){ps.classList.add("card"),ps.classList.remove("win"),Up.replaceChildren(),Op.classList.add("hidden"),Jc.classList.add("hidden"),$c.textContent=i,Zc.textContent=e,ds.textContent="\u51FA\u53D1",ds.onclick=()=>{ih(),t&&t()},ps.classList.remove("hidden")}function qv(i){Gi=i,st("#btnHome").onclick=sh,st("#homeClose").onclick=Vp,st("#homeDaily").onclick=()=>{Vp(),i.onDaily()},st("#tglSfx").onchange=e=>i.onToggle("sfx",e.target.checked),st("#tglMusic").onchange=e=>i.onToggle("music",e.target.checked),st("#tglVib").onchange=e=>i.onToggle("vib",e.target.checked)}function sh(){if(!Gi)return;ih();let i=st("#homeLevels");i.replaceChildren(),Gi.levels().forEach((l,c)=>{let h=document.createElement("button");h.className="lv";let u=document.createElement("b");u.textContent=`\u7B2C ${c+1} \u5173`;let d=document.createElement("span");d.textContent=l.name,h.append(u,d);let f=document.createElement("em");l.fail.count?f.textContent=`\u8D25 ${l.fail.count} \u6B21${l.fail.tier?` \xB7 \u5FBD\u7AE0 ${l.fail.tier}`:""}${l.won?" \xB7 \u5DF2\u901A":""}`:l.won?f.textContent="\u5DF2\u901A\u5173":f.textContent="\u8FD8\u6CA1\u73A9",h.appendChild(f),h.onclick=()=>{Vp(),Gi.onLevel(c)},i.appendChild(h)});let e=Gi.daily(),t=st("#homeDaily");t.replaceChildren();let n=document.createElement("b");n.textContent="\u6BCF\u65E5\u884C\u674E\u7BB1";let s=document.createElement("span"),r=e.saved&&Array.isArray(e.saved.gone)?e.saved.gone.length:0;s.textContent=e.saved?e.saved.done==="win"?`${e.day} \xB7 \u5DF2\u901A\u5173`:`${e.day} \xB7 \u5DF2\u88C5 ${r} / 24 \u4EF6 \xB7 \u63A5\u7740\u4E0A\u6B21\u7EE7\u7EED`:`${e.day} \xB7 \u4ECA\u65E5\u8FD8\u6CA1\u5F00\u7BB1 \xB7 \u8FDB\u5EA6\u53EF\u7EED\u6253`,t.append(n,s);let a=st("#homeThemes");a.replaceChildren();for(let l of Gi.themes){let c=document.createElement("button");c.className="theme"+(l.id===Gi.theme()?" on":""),c.disabled=!l.packed,c.textContent=l.name+(l.packed?"":" \xB7 \u89C4\u5212\u4E2D"),c.onclick=()=>Gi.onTheme(l.id),a.appendChild(c)}let o=Gi.settings();st("#tglSfx").checked=o.sfx,st("#tglMusic").checked=o.music,st("#tglVib").checked=o.vib,Ev.classList.remove("hidden")}function Vp(){Ev.classList.add("hidden")}var Mv=0;function Fn(i){Bp.textContent=i,Bp.classList.add("show"),clearTimeout(Mv),Mv=setTimeout(()=>Bp.classList.remove("show"),1100)}function Xv(i){let e=i.custom?i.name:`\u7B2C${i.level+1}\u5173 ${i.name}`,t=i.rackMax>0?`\u3000\u67B6 ${i.rack}/${i.rackMax}`:"";BE.textContent=`${e}${i.shared?" \xB7 \u6C42\u52A9\u5C40":""}\u3000\u5269 ${i.inCase}${t}\u3000\u69FD ${i.slots}/${i.slotMax}\u3000\u6D88 ${i.triples}\u7EC4\u3000${i.secs}s`,UE.textContent=`fps ${i.fps<30?i.fps.toFixed(1):Math.round(i.fps)} \xB7 draw ${i.drawCalls} \xB7 \u7269\u4F53 ${i.inCase}(\u9192${i.awake}) \xB7 \u70B9/\u62D6/\u538B ${i.stats.taps}/${i.stats.drags}/${i.stats.buried} \xB7 seed ${i.seed} \xB7 ${kE[i.phase]||i.phase}${i.errors?" \xB7 ERR "+i.errors:""}`}function jv(i){st("#btnRestart").onclick=i.onRestart,st("#btnNext").onclick=i.onNext;let e=!1;st("#btnAuto").onclick=async()=>{if(e)return;e=!0;let t=await i.onAuto();e=!1,console.log("[autoplay]",JSON.stringify(t)),Fn(`\u81EA\u52A8\u8BD5\u73A9\uFF1A${t.result} ${t.timeSec}s \u70B9${t.picks} \u7FFB${t.digs}`)}}function Yv(i){let e={cfg:i.cfg,errors:i.errors,state:()=>{let t=i.getSlots(),n={};t.forEach(a=>n[a.type]=(n[a.type]||0)+1);let s=i.renderInfo(),r=i.getRack();return{level:i.state.level,name:i.state.name,seed:i.state.seed,dig:!!i.state.dig,fixed:i.items.filter(a=>a.state==="inCase"&&a.fixed).length,phase:i.state.phase,pendingEnd:i.state.pendingEnd,endResult:i.state.endResult,remaining:i.items.filter(a=>a.state==="inCase").length,flying:i.items.filter(a=>a.state==="flying").length,rack:r.length,rackCap:i.state.rackCap,sceneItems:i.sceneItems(),lidClosed:i.lidClosed(),slots:t.map(a=>a.id),slotTypes:t.map(a=>i.typeId(a.type)),slotCounts:n,remainingByType:i.remainingByType(),stats:{...i.stats},timeSec:+(((i.state.t1&&i.state.pendingEnd?i.state.t1:performance.now())-i.state.t0)/1e3).toFixed(1),fps:i.fps(),drawCalls:s.drawCalls,triangles:s.triangles,awake:i.awakeCount(),bodies:i.bodyCount(),physSteps:i.steps(),lockstep:i.getLockstep(),errors:[...i.errors]}},item:t=>{let n=i.items.find(s=>s.id===t);return n?{id:n.id,type:n.type,typeId:i.typeId(n.type),typeName:i.typeName(n.type),state:n.state,fixed:!!n.fixed,buried:i.isBuried(n),asleep:n.state==="inCase"?i.isAsleep(n.body):!1,pos:[n.body.position.x,n.body.position.y,n.body.position.z].map(s=>+s.toFixed(3)),half:[n.half.x,n.half.y,n.half.z].map(s=>+s.toFixed(3))}:null},items:()=>i.items.map(t=>e.item(t.id)),accessibleItems:()=>i.items.filter(t=>t.state==="inCase"&&!i.isBuried(t)).map(t=>t.id),rack:()=>i.getRack().map(t=>e.item(t.id)),rackCap:()=>i.state.rackCap,returnToCase:(t,n,s)=>i.returnToCase(t,n,s),wakeAll:()=>i.wakeAll(),floaters:()=>i.items.filter(t=>{if(t.state!=="inCase"||!i.isAsleep(t.body))return!1;let n=i.supportGap(t.body);return!n.wall&&n.gap>i.cfg.FLOAT_GAP}).map(t=>t.id),isBuried:t=>i.isBuried(i.items.find(n=>n.id===t)),blockersOf:t=>i.blockersOf(i.items.find(n=>n.id===t)),overlapsOf:t=>i.overlapsOf(t),trySelectById:t=>{let n=i.items.find(s=>s.id===t);return n?i.trySelect(n,"api"):!1},dragItem:t=>{let n=i.items.find(r=>r.id===t);if(!n||n.state!=="inCase"||i.dragInfo()||i.state.phase!=="play"||i.state.pendingEnd)return!1;let s=n.body;return i.beginDrag(n,s.position.x,s.position.y+n.half.y,s.position.z)},dragTarget:(t,n)=>i.moveDragTarget(t,n),drop:()=>i.endDrag(),dragState:()=>i.dragInfo(),lockstep:t=>i.setLockstep(t),advance:(t,n)=>new Promise(s=>{e.lockstep(!0);let r=Math.max(0,Math.round(t));if(n&&n.fast){for(;r-- >0;)i.stepPhysics();i.syncMeshes(),i.updateHud(),s();return}let a,o=l=>{let c=a===void 0?i.cfg.PHYS.step:Math.max(0,Math.min(.25,(l-a)/1e3));a=l;let h=Math.min(r,Math.max(1,Math.round(c/i.cfg.PHYS.step)));for(let u=0;u<h;u++)i.stepPhysics();r-=h,i.syncMeshes(),i.updateHud(),r>0?requestAnimationFrame(o):s()};r>0?requestAnimationFrame(o):s()}),screenPos:t=>{let n=i.items.find(s=>s.id===t);if(!n||n.state!=="inCase")return null;for(let[s,r]of i.coverOffsets){let a=i.worldToScreen(n.body.position.x+s*n.half.x,n.body.position.y+n.half.y,n.body.position.z+r*n.half.z);if(e.pickAt(a.x,a.y)===t)return a}return null},pickAt:(t,n)=>{let s=i.pickItem(t,n);return s?s.item.id:null},awakeBodies:i.awakeCount,perfReset:i.perfReset,perf:i.perfSnapshot,restart:()=>i.loadLevel(i.state.level),nextLevel:()=>i.loadLevel(i.state.level+1),loadLevel:i.loadLevel};return e}var rh=i=>440*2**((i-69)/12),$p={hat:{noise:["highpass",7e3,.7],dur:.035,attack:.001,gain:.05},rim:{wave:"square",f0:1500,f1:900,dur:.03,attack:.001,gain:.06},shaker:{noise:["bandpass",5500,1.2],dur:.07,attack:.012,gain:.045},wood:{wave:"square",f0:1150,f1:880,dur:.035,attack:.001,gain:.07},luo:{wave:"triangle",f0:2093,f1:1900,dur:.16,attack:.002,gain:.07},gong:{wave:"sawtooth",f0:98,f1:92,dur:1.1,attack:.01,gain:.09,filter:["lowpass",420,.8]}},Us=[{id:"trip",name:"\u8F7B\u88C5\u4E0A\u8DEF",bpm:100,beats:4,div:2,bars:8,lp:3600,gain:1,scale:[72,74,76,79,81,84,86,88],chords:{C:[48,55],Am:[45,52],F:[53,48],G:[43,50]},prog:["C","Am","F","G","C","Am","F","G"],bassPat:"R.F.R.F.",bass:{wave:"triangle",len:.9,gain:.26,attack:.006,hold:.5},compPat:"..X...X.",comp:{C:[64,67],Am:[60,64],F:[57,60],G:[62,67]},compGain:.1,lead:{wave:"triangle",gain:.3,attack:.012,hold:.55,gate:.92},melody:[[[0,2,2],[2,3,1],[3,4,1],[4,5,4]],[[0,4,2],[2,3,2],[4,2,4]],[[0,1,1],[1,2,1],[2,3,2],[4,4,4]],[[0,4,2],[2,3,2],[4,2,2],[6,1,2]],[[0,2,1],[1,3,1],[2,4,2],[4,5,4]],[[0,5,2],[2,4,2],[4,3,4]],[[0,3,2],[2,2,2],[4,1,2],[6,2,2]],[[0,1,2],[2,2,2],[4,3,2],[6,4,2]]],perc:[["x.x.x.x.","hat"],["..X...X.","rim"]]},{id:"camp",name:"\u8425\u706B",bpm:68,beats:2,div:3,bars:8,lp:1700,gain:.85,scale:[69,72,74,76,79,81,84,86,88],chords:{Am:[45,52],F:[41,48],C:[48,55],G:[43,50]},arp:{Am:[57,64,60,69,64],F:[57,60,65,69,65],C:[55,60,64,67,64],G:[55,59,62,67,62]},prog:["Am","F","C","G","Am","F","G","Am"],bassPat:"R.....",bass:{wave:"sine",len:5,gain:.3,attack:.02,hold:.7},arpPat:".xxxxx",arpGain:.11,arpLen:.9,lead:{wave:"triangle",gain:.28,attack:.06,hold:.8,gate:1},melody:[[[0,3,3],[3,2,2],[5,1,1]],[[0,2,4],[4,3,2]],[[0,4,3],[3,3,3]],[[0,2,6]],[[0,5,3],[3,4,2],[5,3,1]],[[0,4,4],[4,2,2]],[[0,3,3],[3,1,3]],[[0,0,6]]],perc:[["XxxXxx","shaker"]]},{id:"reunion",name:"\u56DE\u5BB6",bpm:112,beats:4,div:4,bars:8,lp:2800,gain:1.25,scale:[74,76,78,81,83,86,88,90,93],chords:{D:[50,57],G:[43,50],A:[45,52]},prog:["D","D","G","A","D","G","A","D"],bassPat:"R..FR..FR..FR..F",bass:{wave:"triangle",len:.8,gain:.28,attack:.004,hold:.4},lead:{wave:"square",gain:.17,attack:.004,hold:.35,gate:.8},melody:[[[0,0,2],[2,1,2],[4,2,2],[6,3,2],[8,5,4],[12,4,2],[14,3,2]],[[0,5,2],[2,6,2],[4,7,2],[6,5,2],[8,3,4],[12,2,4]],[[0,4,2],[2,3,2],[4,4,2],[6,5,2],[8,6,6],[14,5,2]],[[0,4,2],[2,5,2],[4,7,2],[6,6,2],[8,5,4],[12,4,2],[14,3,2]],[[0,3,1],[1,4,1],[2,5,2],[4,5,2],[6,6,2],[8,7,4],[12,6,2],[14,5,2]],[[0,8,4],[4,7,2],[6,6,2],[8,5,4],[12,4,4]],[[0,3,2],[2,4,2],[4,5,2],[6,7,2],[8,6,4],[12,4,2],[14,3,2]],[[0,5,6],[6,4,2],[8,3,4],[12,5,4]]],perc:[["..x...Xx..x...Xx","wood"],["....x.......x...","luo"]],gong:!0}];for(let i of Us)i.spb=i.beats*i.div,i.loopSteps=i.spb*i.bars,i.stepSec=60/i.bpm/i.div,i.loopSec=+(i.loopSteps*i.stepSec).toFixed(1);function ah(i,e,t,n,s,r,a,o,l){let c=i.createOscillator(),h=i.createGain(),u=Math.min(a,s*.5);c.type=t,c.frequency.value=n,h.gain.setValueAtTime(0,l),h.gain.linearRampToValueAtTime(r,l+u),h.gain.setValueAtTime(r,l+Math.max(u,s*o)),h.gain.exponentialRampToValueAtTime(1e-4,l+s),c.connect(h).connect(e),c.start(l),c.stop(l+s+.03)}function $v(i,e,t,n,s,r){let a=i.createGain();if(a.gain.setValueAtTime(0,s),a.gain.linearRampToValueAtTime(t.gain*n,s+t.attack),a.gain.exponentialRampToValueAtTime(1e-4,s+t.dur),t.noise){let o=i.createBufferSource();o.buffer=r,o.loop=!0,o.connect(a).connect(e.perc),o.start(s,Math.random()*.9),o.stop(s+t.dur+.02)}else{let o=i.createOscillator();if(o.type=t.wave,o.frequency.setValueAtTime(t.f0,s),t.f1!==t.f0&&o.frequency.exponentialRampToValueAtTime(t.f1,s+t.dur),t.filter){let l=i.createBiquadFilter();l.type=t.filter[0],l.frequency.value=t.filter[1],l.Q.value=t.filter[2],o.connect(l).connect(a)}else o.connect(a);a.connect(e.bus),o.start(s),o.stop(s+t.dur+.02)}}function qE(i,e,t,n,s,r){let a=n%t.loopSteps,o=a/t.spb|0,l=a%t.spb,c=t.stepSec,h=t.lead;for(let f of t.melody[o])f[0]===l&&ah(i,e.lead,h.wave,rh(t.scale[f[1]]),f[2]*c*h.gate,h.gain,h.attack,h.hold,s);let u=t.chords[t.prog[o]],d=t.bassPat[l];if(d!=="."&&ah(i,e.bus,t.bass.wave,rh(d==="R"?u[0]:u[1]),t.bass.len*c,t.bass.gain,t.bass.attack,t.bass.hold,s),t.arp&&t.arpPat[l]!=="."){let f=t.arp[t.prog[o]][l-t.arpPat.indexOf("x")];ah(i,e.lead,"triangle",rh(f),t.arpLen*c,t.arpGain,.01,.4,s)}if(t.comp&&t.compPat[l]!==".")for(let f of t.comp[t.prog[o]])ah(i,e.lead,"triangle",rh(f),.5*c,t.compGain,.004,.4,s);for(let[f,p]of t.perc)f[l]!=="."&&$v(i,e,$p[p],f[l]==="X"?1:.6,s,r);t.gong&&a%(t.spb*4)===0&&$v(i,e,$p.gong,1,s,r)}function XE(i,e,t){let n=i.createGain();n.gain.value=0,n.connect(t);let s=i.createBiquadFilter();s.type="lowpass",s.frequency.value=e.lp,s.connect(n);let r=null,a=e.perc.map(([,o])=>$p[o]).find(o=>o.noise);return a&&(r=i.createBiquadFilter(),r.type=a.noise[0],r.frequency.value=a.noise[1],r.Q.value=a.noise[2],r.connect(n)),{bus:n,lead:s,perc:r}}function jE(i){let e=i.createBuffer(1,i.sampleRate,i.sampleRate),t=e.getChannelData(0);for(let n=0;n<t.length;n++)t[n]=Math.random()*2-1;return e}function Zv(i){let o=null,l=!0,c=!1,h=null,u=0,d=0,f=null,p=0;function v(M){if(h!==M)return;let x=i.context();if(!x)return;x.state==="suspended"&&x.resume().catch(()=>{}),(!f||p!==x.sampleRate)&&(f=jE(x),p=x.sampleRate);let S=Us[M.theme],E=x.currentTime+.6;for(let R=0;M.next<E&&R++<64;)qE(x,M,S,M.step,M.next,f),M.next+=S.stepSec,M.step++,d++}function m(M,x){let S=i.context();if(clearInterval(M.timer),S){let E=S.currentTime,R=Math.min(1,(E-M.startAt)/M.fade)*M.level;M.bus.gain.cancelScheduledValues(E),M.bus.gain.setValueAtTime(R,E),M.bus.gain.linearRampToValueAtTime(0,E+x)}u++,setTimeout(()=>{try{M.bus.disconnect()}catch{}},x*1e3+150)}function g(M,x){let S=i.context();if(!S)return;h&&(m(h,.8),h=null);let E=Us[M],R=Object.assign(XE(S,E,S.destination),{theme:M,step:0,next:0,timer:0,startAt:0,fade:x,level:.12*E.gain});R.startAt=S.currentTime,R.next=R.startAt+.08,R.bus.gain.setValueAtTime(0,R.startAt),R.bus.gain.linearRampToValueAtTime(R.level,R.startAt+x),h=R,v(R),R.timer=setInterval(()=>v(R),150)}function _(M){h&&(m(h,M),h=null)}function y(M){o!=null&&l&&!c&&i.context()&&g(o,M)}return i.onUnlock(()=>y(1.2)),{playLevel(M){let x=(M%Us.length+Us.length)%Us.length;o===x&&h||(o=x,y(1.2))},stop(){o=null,_(.9)},setEnabled(M){l=!!M,l?y(.8):_(.3)},setPaused(M){c=!!M,c?_(.25):y(.6)},state(){let M=i.context(),x=h;return{ctx:i.contextState(),theme:o,themeId:o==null?null:Us[o].id,enabled:l,paused:c,scheduled:d,retired:u,voice:x&&M?{theme:x.theme,step:x.step,gain:+Math.min(1,(M.currentTime-x.startAt)/x.fade).toFixed(2)*x.level,fade:x.fade}:null}}}}var fh=[],YE=0;function t_(i){if(i instanceof Error)return i.message;if(typeof i=="string")return i;try{return JSON.stringify(i)}catch{return String(i)}}function of(i){fh.push(String(i)),YE++}window.addEventListener("error",i=>of(i.message||i.error||i));window.addEventListener("unhandledrejection",i=>of("rejection: "+t_(i.reason)));var $E=console.error.bind(console);console.error=(...i)=>{of("console.error: "+i.map(t_).join(" ")),$E(...i)};var{renderer:n_,scene:ZE,camera:JE}=nv(),mo=Nf(),Gr=Zv(mo),dh=Vi("sfx",!0),Kp=Vi("music",!0);Gr.setEnabled(Kp);var Qp=Vi("vib",!0),ph=0,ch=0,hh=0,Jv=0,Kv=0,Qv=0,ef=0,fo=null,Vr=new Map;for(let i of["pointerdown","keydown"])window.addEventListener(i,()=>mo.unlock(),{once:!0,capture:!0});function dn(i,e){dh&&mo.play(i,e)}function KE(){if(Qp)try{window.wx&&typeof window.wx.vibrateShort=="function"?window.wx.vibrateShort({type:"light"}):navigator.vibrate&&navigator.vibrate(Ne.VIBRATE_MS)}catch{}}function i_(i){if(Ht)return;let e=performance.now();for(let t of i)t&&t.state==="inCase"&&Vr.set(t,{until:e+2500,falling:!1})}function QE(i){if(Vr.size)for(let[e,t]of Vr){if(e.state!=="inCase"||Xo(e.body)||i>t.until){Vr.delete(e);continue}e.body.velocity.y<-Ne.IMPACT_MIN_VY?t.falling=!0:t.falling&&(Vr.delete(e),i-Qv>=Ne.IMPACT_GAP_MS&&ef<Ne.IMPACT_MAX&&(Qv=i,ef++,dn("impact",ft[e.type].mat)))}}var rt=[],eA=1,oh=Ph(1);function tA(i){let{body:e,half:t}=om(i),n={id:eA++,type:i,body:e,half:t,state:"inCase",slot:-1,needSync:!1,selectedAt:0,pickPos:[0,0,0],fixed:!1,col:0,layer:0,rackIdx:-1};return e.userData=n,n}function nA(i,e,t,n){if(i<=0||!e.length)return[];let s=c=>Math.max(0,(t[c.col]||1)-1-c.layer),r=new Map;for(let c of e)r.has(c.type)||r.set(c.type,[]),r.get(c.type).push(c);let a=new Map;for(let c of r.keys()){let h=rt.filter(p=>p.type===c&&p.layer>0),u=h.length>0&&!h.some(p=>p.layer===0)?0:1,d=Math.min(...h.map(s)),f=Math.max(...h.map(s));a.set(c,[u,d<1?1:0,f])}let o=$r([...r.values()],n);o.sort((c,h)=>{let u=a.get(c[0].type),d=a.get(h[0].type);for(let f=0;f<u.length;f++)if(u[f]!==d[f])return u[f]-d[f];return 0});for(let c of o)c.sort((h,u)=>s(h)-s(u)||h.id-u.id);let l=[];for(let c=0;l.length<i;c++){let h=!1;for(let u of o)u[c]&&l.length<i&&(l.push(u[c]),h=!0);if(!h)break}for(let c of l)c.fixed=!0;return l}var pe={level:0,phase:"idle",pendingEnd:!1,endResult:null,t0:0,t1:0,seed:0,name:"",dig:!1,fixed:0,rackCap:0,overrides:null,daily:null,shared:!1},Ht=!1;function s_(){cm()}function lf(){let i=0;for(let e of rt)e.state==="inCase"&&!Xo(e.body)&&i++;return i}function go(i){for(let e of rt)e.state==="inCase"&&e!==i&&e.body.wakeUp()}var Xn={taps:0,drags:0,buried:0,triples:0},r_=0,Rt=[],tf=0,Hi=0,cf="",nf=null,hf=!1,pn=[],e_=new Set;function iA(){clearTimeout(tf),clearTimeout(ch),clearTimeout(hh),Vr.clear(),fo=null,jo();for(let i of rt)i.state==="inCase"&&qs(i.body);rt.length=0,pn=[],av(),Ep(),Rt=[],Bv(),ih(),bp(!1,!1)}function jn(i,e){iA(),hf=!1,qp(null),dm(),fh.length=0,Ht=!!(e&&e.lockstep),Tp(Ht),Hi=0,ph=0;let t=Object.assign({},on[(i%on.length+on.length)%on.length],e&&e.overrides||{}),n=t.types*t.perType;if(t.perType%3!==0)throw new Error(`\u5173\u5361\u300C${t.name}\u300DperType=${t.perType} \u4E0D\u662F 3 \u7684\u500D\u6570\uFF0C\u4F1A\u6709\u540C\u6B3E\u6D88\u4E0D\u5E72\u51C0`);if(n>Be.LIMITS.maxItems)throw new Error(`\u5173\u5361\u300C${t.name}\u300D\u7269\u54C1\u6570 ${n} \u8D85\u8FC7\u5355\u5173\u4E0A\u9650 ${Be.LIMITS.maxItems}\uFF08\u7269\u7406\u9884\u7B97\uFF0C\u89C1 levels.js\uFF09`);oh=Ph(t.seed),pe.level=i,pe.name=t.name,pe.seed=t.seed,pe.dig=!!t.dig,pe.overrides=e&&e.overrides||null,pe.daily=e&&e.daily||null,pe.shared=!!(e&&e.shared),pe.phase="play",pe.pendingEnd=!1,pe.endResult=null,cf="",nf=null,Object.assign(Xn,{taps:0,drags:0,buried:0,triples:0}),r_=0,Rv(t.hint);let s=Np(t),r={},a=[],o={};mv(t,oh).forEach(h=>{let u=tA(h.type);u.col=h.col,u.layer=r[h.col]===void 0?0:o[h.col];let d=gv(h,t,s,r,u.half,oh);r[h.col]===void 0&&a.push(u),o[h.col]=(o[h.col]||0)+1,r[h.col]=d.y+u.half.y,u.body.position.set(d.x,d.y,d.z),u.body.quaternion.setFromEuler(d.euler[0],d.euler[1],d.euler[2]),Kh(u.body),rt.push(u)}),pe.fixed=nA(en(Math.floor(t.fixed||0),0,12),a,o,oh).length,pe.rackCap=en(Math.floor(t.rack??3),0,8),pn=[],Ov(pe.rackCap,pn);for(let h=0;h<Be.PRESETTLE_STEPS;h++)Jh();rt.forEach(h=>h.body.wakeUp());for(let h=0;h<Be.PRESETTLE_WAKE_STEPS;h++)Jh();for(let h of rt)wp(h);um(),pe.t0=performance.now(),af(),uo(Rt),fs(!0),Gr.playLevel(pe.level);let l=Math.min(bo.length-1,Math.floor((i%on.length+on.length)%on.length/Ch));(i%on.length+on.length)%on.length%Ch===0&&!Ht&&!pe.daily&&!pe.shared&&!pe.overrides&&!e_.has(l)&&(e_.add(l),Wv(bo[l].card,`\u7B2C ${l+1} \u7AE0 \xB7 ${bo[l].name}`,()=>{pe.t0=performance.now(),af()}))}function uf(i){if(!i||i.state!=="inCase")return[];i.body.updateAABB();let e=i.body.aabb,t=[];for(let n of rt){if(n===i||n.state!=="inCase")continue;n.body.updateAABB();let s=n.body.aabb;e.lowerBound.x<s.upperBound.x-.005&&e.upperBound.x>s.lowerBound.x+.005&&e.lowerBound.z<s.upperBound.z-.005&&e.upperBound.z>s.lowerBound.z+.005&&s.lowerBound.y>e.lowerBound.y+(e.upperBound.y-e.lowerBound.y)*.25&&t.push(n)}return t.sort((n,s)=>s.body.position.y-n.body.position.y)}function vo(i){if(!i||i.state!=="inCase")return!1;if(i.fixed)return uf(i).length>0;let e=Qh(i);return!!e[0]||e.slice(1).filter(Boolean).length>=Be.BURIED_EDGE_MIN}function a_(i){if(!i||i.state!=="inCase")return[];if(i.fixed)return uf(i).map(t=>t.id);let e=new Set;return Qh(i).filter(Boolean).sort((t,n)=>n.y-t.y).map(t=>t.item.id).filter(t=>!e.has(t)&&e.add(t))}function o_(){return pn.length>=pe.rackCap}function df(){pn.forEach((i,e)=>i.rackIdx=e),jp(pn)}function l_(i){let e=i.body;i.pickPos=[e.position.x,e.position.y+i.half.y,e.position.z],qs(e),lo(i),i.state="rack",pn.push(i),df(),go()}function sA(){dn("deny"),Gv(),Fn("\u6682\u5B58\u67B6\u6EE1\u4E86\uFF0C\u5148\u6536\u8D70\u6216\u653E\u56DE\u4E00\u4EF6")}function c_(i,e,t){let n=Be.CASE;e=en(e,-n.w/2+i.half.x+.03,n.w/2-i.half.x-.03),t=en(t,-n.d/2+i.half.z+.03,n.d/2-i.half.z-.03);let s=i.half.y;for(let a of rt)a.state==="inCase"&&(s=Math.max(s,a.body.position.y+a.half.y));let r=i.body;r.position.set(e,s+i.half.y+.12,t),r.velocity.set(0,0,0),r.angularVelocity.set(0,0,0),r.wakeUp(),pn.splice(pn.indexOf(i),1),i.rackIdx=-1,i.state="inCase",df(),Kh(r),wp(i),go(),!Ht&&pe.phase==="play"&&i_([i]),fs()}function h_(i,e){return Xs()===i||i.fixed||i.state!=="inCase"?!1:o_()?(sA(),!1):(go(i),uv(gm(i,e)),Xn.drags++,Ht||(fo=rt.map(t=>t.state==="inCase"&&t!==i&&vo(t))),!0)}function rA(i){let e=i.body;e.wakeUp(),e.velocity.y+=Ne.DENY_KICK,dn("deny"),Fn("\u8FD9\u4EF6\u884C\u674E\u88AB\u7ED1\u4F4F\u4E86\uFF0C\u62D6\u4E0D\u52A8")}function pf(){let i=Xs();if(!jo())return!1;let e=fo;return fo=null,i&&i.state==="inCase"&&(l_(i),!Ht&&pe.phase==="play"&&d_(e)),!0}function u_(){if(Ht||pe.phase!=="play"||pe.pendingEnd)return;let i=performance.now();if(i-Jv<Ne.TOSS_COOLDOWN_MS)return;Jv=i;let e=rt.map(n=>n.state==="inCase"&&n!==Xs()&&vo(n)),t=[];for(let n of rt){if(n.state!=="inCase"||n===Xs()||n.fixed)continue;let s=n.body;s.wakeUp(),s.velocity.y+=Ne.TOSS_VY*(.8+Math.random()*.4),s.velocity.x+=(Math.random()-.5)*2*Ne.TOSS_VXZ,s.velocity.z+=(Math.random()-.5)*2*Ne.TOSS_VXZ,s.angularVelocity.x+=(Math.random()-.5)*Ne.TOSS_SPIN,s.angularVelocity.z+=(Math.random()-.5)*Ne.TOSS_SPIN,t.push(n)}ef=0,r_++,Rp(.18),dn("toss"),i_(t),d_(e)}function d_(i){clearTimeout(hh),!(!i||Ht)&&(hh=setTimeout(()=>{if(hh=0,pe.phase!=="play"||pe.pendingEnd)return;let e=new Map;for(let s of Rt)e.set(s.type,(e.get(s.type)||0)+1);let t=null,n=0;rt.forEach((s,r)=>{if(s.state!=="inCase"||!i[r]||vo(s)||!e.has(s.type))return;let a=e.get(s.type);a>n&&(t=s,n=a)}),t&&Ne.MAX_FOUND_PER_TURN>0&&(Cp(t,Ne.FOUND_FLASH_MS),dn("found"))},Ne.FOUND_DELAY_MS))}window.addEventListener("devicemotion",i=>{let e=i.accelerationIncludingGravity;if(!e||e.x==null||Ht||pe.phase!=="play"||Math.hypot(e.x,e.y,e.z)<Ne.SHAKE_G)return;let t=performance.now();t-Kv<1e3&&u_(),Kv=t});var Ye=null;Oi.addEventListener("pointerdown",i=>{if(pe.phase!=="play"||pe.pendingEnd)return;let e=Ip(i.clientX,i.clientY);if(!e){Ye=Hc(i.clientX,i.clientY)?{empty:!0,x:i.clientX,y:i.clientY,t:performance.now(),tossed:!1}:null;return}Ye={item:e.item,point:e.point,x:i.clientX,y:i.clientY,t:performance.now(),dragged:!1},Ap(e.item)});Uv({onDown:(i,e)=>{pe.phase!=="play"||pe.pendingEnd||i.state!=="rack"||(Ye={rack:i,x:e.clientX,y:e.clientY,t:performance.now(),dragged:!1},Ap(i))}});window.addEventListener("pointermove",i=>{if(!Ye)return;if(Ye.empty){if(Ye.tossed)return;let t=Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y);t>=Ne.TOSS_MIN_PX&&t/Math.max(1,performance.now()-Ye.t)>=Ne.TOSS_SPEED&&(Ye.tossed=!0,u_());return}if(Ye.rack){if(!Ye.dragged){if(Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)<Be.DRAG_PX)return;if(Ye.rack.state!=="rack"){Ye=null;return}Ye.dragged=!0,kv(Ye.rack)}Vv(Ye.rack,i.clientX,i.clientY);let t=Hc(i.clientX,i.clientY);!!t!==Ye.over&&(Ye.over=!!t,t&&dn("tick"));return}if(!Ye.dragged){if(Math.hypot(i.clientX-Ye.x,i.clientY-Ye.y)<Be.DRAG_PX)return;if(Ye.item.state!=="inCase"){Ye=null;return}if(!h_(Ye.item,Ye.point)){Ye.item.fixed&&rA(Ye.item),Ye=null;return}Ye.dragged=!0}let e=dv(i.clientX,i.clientY);e&&eu(e.x,e.z)});window.addEventListener("pointerup",i=>{if(!Ye)return;let e=Ye;if(Ye=null,!e.empty){if(e.rack){if(e.dragged){let t=Hc(i.clientX,i.clientY);Yp(e.rack),t&&e.rack.state==="rack"&&(c_(e.rack,t.x,t.z),dn("drop"))}else performance.now()-e.t<Be.TAP_MS&&sf(e.rack,"tap");return}e.dragged?pf():performance.now()-e.t<Be.TAP_MS&&sf(e.item,"tap")}});window.addEventListener("pointercancel",()=>{Ye?.dragged&&Ye.rack?Yp(Ye.rack):Ye?.dragged&&pf(),Ye=null});function aA(i){let e=a_(i)[0];return e===void 0?null:rt.find(t=>t.id===e)||null}function sf(i,e){if(pe.phase!=="play"||pe.pendingEnd)return!1;let t=i.state==="rack";if(!t&&i.state!=="inCase")return!1;if(!t&&vo(i)){Xn.buried++;let n=aA(i),s=i.body;return s.wakeUp(),i.fixed||(s.velocity.y+=1.2),dn("deny"),n?(Cp(n,Ne.BURIED_FLASH_MS),Fn(`\u88AB${ft[n.type].name}\u538B\u4F4F\u4E86\uFF0C\u5148\u628A\u5B83\u62D6\u5F00`)):Fn("\u88AB\u538B\u4F4F\u4E86\uFF1A\u5148\u62D6\u5F00\u538B\u5728\u4E0A\u9762\u7684\u90A3\u4EF6"),fs(!0),!1}return po(i,e,t),!0}function po(i,e,t){Xs()===i&&(jo(),fo=null);let n=i.body;t&&i.state==="rack"?(i.rackXY=zv(i),pn.splice(pn.indexOf(i),1),i.rackIdx=-1,df()):(i.pickPos=[n.position.x,n.position.y+i.half.y,n.position.z],go(i),qs(n),lo(i)),i.state="flying",i.selectedAt=performance.now(),Xn.taps++,(e==="tap"||e==="api")&&(t||lv({x:i.pickPos[0],y:i.pickPos[1],z:i.pickPos[2]}),dn("tap"),dn("fly")),oA(i,!!t),fs(!0),ff()}function oA(i,e){let t=Rt.length;if(Be.GROUP_SAME_TYPE){for(let s=Rt.length-1;s>=0;s--)if(Rt[s].type===i.type){t=s+1;break}}Rt.splice(t,0,i),uo(Rt);let n=e?i.rackXY:Lp(i.pickPos[0],i.pickPos[1],i.pickPos[2]);Pv(i,n,()=>{i.state==="flying"&&(i.state="slot"),Rt.filter(s=>s.type===i.type&&s.state!=="cleared").length>=2&&!Ht&&dn("snap")}),!hf&&(lA(),Rt.length>=Be.SLOT_COUNT&&p_("lose",Be.FLY_MS+250))}function lA(){let i=new Map;for(let e of Rt)i.set(e.type,(i.get(e.type)||0)+1);for(let[e,t]of i){if(t<3)continue;let n=Rt.filter(r=>r.type===e).slice(0,3);n.forEach(r=>{r.state="cleared",Rt.splice(Rt.indexOf(r),1)}),Xn.triples++;let s=n.map(r=>r.id);clearTimeout(ch),Ht||(ch=setTimeout(()=>{ch=0,ph=Ne.HIT_STOP_FRAMES,Rp(Ne.SHAKE_TRAUMA),Iv(s),Dv(Ne.SCREEN_FLASH),Fv();for(let r of s)Nv(r,Av(e));dn("triple"),KE(),ff()},Be.FLY_MS)),setTimeout(()=>Lv(s,()=>uo(Rt)),Be.FLY_MS+60),cA();break}}function cA(){rt.filter(e=>e.state==="inCase"||e.state==="flying"||e.state==="rack").length===0&&Rt.length===0&&p_("win",Be.FLY_MS+Be.LID_MS+200)}function p_(i,e){if(pe.pendingEnd=!0,pe.endResult=i,pe.t1=performance.now(),clearTimeout(tf),Gr.stop(),i==="win")bp(!0,!0),pe.daily||Bs("won."+pe.level,!0),dn("win");else{dn("lose");let n=pe.daily?"daily":pe.level;_v(n),nf=Dp(n);let s=f_();s.slots=s.slots.slice(0,Be.SLOT_COUNT-1),cf=xv(s)}ff();let t=i==="win"&&!pe.daily&&pe.level===on.length-1;tf=setTimeout(()=>{pe.phase=i,Hv(i,{level:pe.level,name:pe.name,secs:((pe.t1-pe.t0)/1e3).toFixed(1),triples:Xn.triples,custom:!!pe.overrides,daily:!!pe.daily,shared:pe.shared,allClear:t,total:on.length,fail:nf,onNext:t?()=>sh():()=>pe.daily?sh():jn(pe.level+1),onRetry:()=>pe.daily?mf():jn(pe.level,{overrides:pe.overrides&&!pe.shared?pe.overrides:null}),onShare:hA})},e)}async function hA(){let i=cf;if(!i)return;let e=rt.filter(s=>s.state==="inCase").length,t=`${pe.name}\u8FD8\u5269 ${e} \u4EF6\u6CA1\u88C5\u5B8C\uFF0C\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765`,n=await Sv(i,"\u8FD9\u5C40\u6211\u8FC7\u4E0D\u53BB\uFF0C\u4F60\u884C\u4F60\u6765",t,new URL("assets/cover/cover.jpg",document.baseURI).href);if(n==="copy")Fn("\u6C42\u52A9\u94FE\u63A5\u5DF2\u590D\u5236\uFF0C\u53D1\u7ED9\u670B\u53CB\u5427");else if(n==="none"){try{history.replaceState(null,"",i)}catch{}Fn("\u590D\u5236\u5931\u8D25\uFF1A\u6C42\u52A9\u94FE\u63A5\u5DF2\u6362\u5230\u5730\u5740\u680F")}else n==="abort"&&Fn("\u5DF2\u53D6\u6D88\u5206\u4EAB")}function f_(){return{v:2,level:pe.level,overrides:pe.overrides,slots:Rt.map(i=>rt.indexOf(i)),gone:rt.filter(i=>i.state==="cleared").map(i=>rt.indexOf(i)),rack:pn.map(i=>rt.indexOf(i)),elapsed:Math.round((pe.t1&&pe.pendingEnd?pe.t1:performance.now())-pe.t0)}}function m_(i){if(!i||i.v!==1&&i.v!==2||!Array.isArray(i.slots)||!Array.isArray(i.gone))return!1;let e=Array.isArray(i.rack)?i.rack:[],t=[...i.slots,...i.gone,...e];if(t.some(n=>!Number.isInteger(n)||n<0||n>=rt.length)||new Set(t).size!==t.length)return!1;for(let n of e){let s=rt[n];if(s.state!=="inCase"||s.fixed||o_())return!1;l_(s)}for(let n of i.gone){let s=rt[n];if(s.state!=="inCase")return!1;qs(s.body),lo(s),s.state="cleared"}for(let n of i.slots){let s=rt[n];if(s.state!=="inCase")return!1;po(s,"restore")}return i.elapsed>0&&(pe.t0-=Math.min(i.elapsed,36e5)),fs(!0),!0}function ff(){pe.daily&&Bs(jc(pe.daily),Object.assign(f_(),{done:pe.pendingEnd?pe.endResult:null}))}function mf(){let i=Xc(),e=yv(i);jn(2,{overrides:e,daily:i}),kc(hp(i));let t=Vi(jc(i),null);t&&t.done!=="win"&&m_(t)?Fn("\u63A5\u7740\u4E0A\u6B21\u7684\u8FDB\u5EA6\u88C5"):t&&t.done==="win"&&Fn("\u4ECA\u65E5\u5DF2\u901A\u5173 \xB7 \u518D\u73A9\u4E00\u6B21\u4E0D\u8BA1\u8FDB\u5EA6")}function uA(i){let e=Number.isInteger(i.level)?i.level:0;jn(e,{overrides:i.overrides||{seed:i.seed},shared:!0}),m_(i)||Fn("\u8FD9\u4E2A\u6C42\u52A9\u94FE\u63A5\u5BF9\u4E0D\u4E0A\uFF0C\u7ED9\u4F60\u5F00\u4E86\u4E00\u5C40\u65B0\u7684")}function g_(i,e=12,t=.6,n=0){jn(2,{overrides:{types:e,perType:3,jitter:0,yaw:0,tilt:0,cell:.5,dig:!1,mound:0,fixed:n}});let s=new Set,r=Math.ceil(e/4);for(let a of rt.slice().sort((o,l)=>(l.fixed?1:0)-(o.fixed?1:0))){if(s.has(a.type)){qs(a.body),lo(a),a.state="cleared";continue}s.add(a.type);let o=a.type%4,l=Math.floor(a.type/4);a.body.position.set((o-1.5)*.62,a.half.y+.002,(l-(r-1)/2)*t),a.body.quaternion.setFromEuler(0,i,0),a.body.velocity.set(0,0,0),a.body.angularVelocity.set(0,0,0),a.body.sleep(),a.needSync=!0}Vc(),fs(!0)}window.__pickCheck=()=>g_(.3,8,.9,2);window.__cover=()=>new Promise(i=>{Xp(!0),jn(2,{overrides:{types:12,perType:3,seed:7,jitter:.04,yaw:.4,tilt:.08,cell:.55,dig:!0,mound:1}});let e=rt.filter(t=>t.type===0);po(e[0],"cover"),setTimeout(()=>po(e[1],"cover"),60),setTimeout(()=>{hf=!0,qp(.5),po(e[2],"cover"),i({slots:Rt.length})},Be.FLY_MS+80)});function dA(i){i&&(Xp(!0),i==="gray"&&(Oi.style.filter="grayscale(1)"),i==="silhouette"&&iv("silhouette"),(i==="lineup"||i==="silhouette"||i==="gray")&&g_(Yc().yaw?Number(Yc().yaw):.35))}var gf=0,lh=0,Zp=0,Jp=0,zt={frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0},rf=!1;function af(){Object.assign(zt,{frames:0,msSum:0,msMax:0,physMs:0,physSteps:0,renderMs:0}),rf=!1}function pA(){let i=Math.max(1,zt.frames),e=Wc();return{frames:zt.frames,fps:+(zt.frames*1e3/Math.max(1e-6,zt.msSum)).toFixed(2),avgMs:+(zt.msSum/i).toFixed(1),maxMs:+zt.msMax.toFixed(1),physMsPerFrame:+(zt.physMs/i).toFixed(2),physSteps:zt.physSteps,physMsPerStep:+(zt.physMs/Math.max(1,zt.physSteps)).toFixed(2),renderMs:+(zt.renderMs/i).toFixed(2),drawCalls:e.drawCalls,triangles:e.triangles,pixelRatio:e.pixelRatio}}function fA(){let i={};for(let e of rt)e.state!=="cleared"&&(i[e.type]=(i[e.type]||0)+1);return i}function fs(){let i=rt.filter(t=>t.state==="inCase").length,e=Wc();Xv({level:pe.level,name:pe.name,inCase:i,rack:pn.length,rackMax:pe.rackCap,slots:Rt.length,slotMax:Be.SLOT_COUNT,triples:Xn.triples,secs:(((pe.t1&&pe.pendingEnd?pe.t1:performance.now())-pe.t0)/1e3).toFixed(1),fps:gf,drawCalls:e.drawCalls,awake:lf(),stats:{taps:Xn.taps,drags:Xn.drags,buried:Xn.buried},seed:pe.seed,phase:pe.phase,errors:fh.length,custom:!!pe.overrides,shared:pe.shared})}var mh=Yv({cfg:Be,errors:fh,state:pe,stats:Xn,items:rt,getSlots:()=>Rt,getLockstep:()=>Ht,typeId:i=>ft[i].id,typeName:i=>ft[i].name,sceneItems:ov,lidClosed:rv,remainingByType:fA,fps:()=>gf,awakeCount:lf,bodyCount:pm,steps:hm,renderInfo:Wc,isBuried:vo,isAsleep:Xo,supportGap:mm,blockersOf:a_,overlapsOf:i=>uf(rt.find(e=>e.id===i)).map(e=>e.id),getRack:()=>pn,rackCap:()=>pe.rackCap,returnToCase:(i,e,t)=>{let n=rt.find(s=>s.id===i);return!n||n.state!=="rack"?!1:(c_(n,e,t),!0)},dragInfo:_m,coverOffsets:sa,wakeAll:()=>go(),trySelect:sf,beginDrag:(i,e,t,n)=>h_(i,{x:e,y:t,z:n}),moveDragTarget:eu,endDrag:pf,setLockstep:i=>{let e=Ht;return Ht=!!i,Hi=0,Tp(Ht),e},stepPhysics:s_,syncMeshes:Vc,updateHud:fs,perfReset:af,perfSnapshot:pA,worldToScreen:Lp,pickItem:Ip,loadLevel:jn});window.__game=mh;window.__bgm=()=>Gr.state();window.__autoplay=i=>Rh(mh,i);Object.assign(window,{renderer:n_,scene:ZE,camera:JE});jv({onRestart:()=>jn(pe.level,{overrides:pe.overrides&&!pe.shared?pe.overrides:null}),onNext:()=>jn(pe.level+1),onAuto:()=>Rh(mh)});qv({levels:()=>on.map((i,e)=>({name:i.name,fail:Dp(e),won:!!Vi("won."+e,!1)})),daily:()=>({day:Xc(),saved:Vi(jc(Xc()),null)}),themes:lp,theme:()=>Nr().id,settings:()=>({sfx:dh,music:Kp,vib:Qp}),onLevel:i=>jn(i),onDaily:mf,onTheme:async i=>{await cp(i),zc(Nr()),Wp(Nr()),kc(pe.daily?hp(pe.daily):null),Cv(Rt)},onToggle:(i,e)=>{i==="sfx"?(dh=e,mo.setEnabled(e),Bs("sfx",e)):i==="music"?(Kp=e,Gr.setEnabled(e),Bs("music",e)):(Qp=e,Bs("vib",e))}});function v_(){pv()&&uo(Rt)}new ResizeObserver(v_).observe(Oi);var uh=performance.now();document.addEventListener("visibilitychange",()=>{uh=performance.now(),Gr.setPaused(document.hidden)});n_.setAnimationLoop(()=>{let i=Math.max(0,(performance.now()-uh)/1e3);uh=performance.now();let e=uh;if(rf){let a=i*1e3;zt.frames++,zt.msSum+=a,a>zt.msMax&&(zt.msMax=a)}else rf=!0;lh+=i,Zp++,lh>=.5&&(gf=Zp/lh,lh=0,Zp=0);let t=Math.min(i,Be.PHYS.maxFrameDt),n=performance.now(),s=0;if(Ht)Hi=0;else if(ph>0)ph--,Hi=0;else if(vm()||lf()>0){for(Hi+=t;Hi>=Be.PHYS.step&&s<Be.PHYS.maxSteps;)s_(),Hi-=Be.PHYS.step,s++;s===Be.PHYS.maxSteps&&(Hi=0)}else Hi=0;zt.physMs+=performance.now()-n,zt.physSteps+=s,Ht||QE(e),cv(e),Vc(),sv(e),Jp+=i,Jp>=.1&&(Jp=0,fs());let r=performance.now();fv(),zt.renderMs+=performance.now()-r});async function mA(){let i=Yc();i.dev&&document.body.classList.add("dev"),mo.setEnabled(dh),await L0(i.theme),zc(Nr()),Wp(Nr()),v_(),i.artgate?dA(i.artgate):i.share?uA(i.share):i.daily?mf():jn(0),console.log("[G01] ready",JSON.stringify(mh.state()))}mA();
