const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cassette-Dwv2ufmM.js","./three-C1pi0xPX.js"])))=>i.map(i=>d[i]);
(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))o(r);new MutationObserver(r=>{for(const i of r)if(i.type==="childList")for(const d of i.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&o(d)}).observe(document,{childList:!0,subtree:!0});function a(r){const i={};return r.integrity&&(i.integrity=r.integrity),r.referrerPolicy&&(i.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?i.credentials="include":r.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function o(r){if(r.ep)return;r.ep=!0;const i=a(r);fetch(r.href,i)}})();const Se="modulepreload",Ve=function(t,e){return new URL(t,e).href},ce={},ze=function(e,a,o){let r=Promise.resolve();if(a&&a.length>0){let s=function(l){return Promise.all(l.map(c=>Promise.resolve(c).then(y=>({status:"fulfilled",value:y}),y=>({status:"rejected",reason:y}))))};const d=document.getElementsByTagName("link"),g=document.querySelector("meta[property=csp-nonce]"),m=g?.nonce||g?.getAttribute("nonce");r=s(a.map(l=>{if(l=Ve(l,o),l in ce)return;ce[l]=!0;const c=l.endsWith(".css"),y=c?'[rel="stylesheet"]':"";if(o)for(let L=d.length-1;L>=0;L--){const H=d[L];if(H.href===l&&(!c||H.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${l}"]${y}`))return;const v=document.createElement("link");if(v.rel=c?"stylesheet":Se,c||(v.as="script"),v.crossOrigin="",v.href=l,m&&v.setAttribute("nonce",m),document.head.appendChild(v),c)return new Promise((L,H)=>{v.addEventListener("load",L),v.addEventListener("error",()=>H(new Error(`Unable to preload CSS for ${l}`)))})}))}function i(d){const g=new Event("vite:preloadError",{cancelable:!0});if(g.payload=d,window.dispatchEvent(g),!g.defaultPrevented)throw d}return r.then(d=>{for(const g of d||[])g.status==="rejected"&&i(g.reason);return e().catch(i)})},ue=[["M4 3 10.5 4.5 35 29 40 24 44 28 38 34 45 41 41 45 34 38 28 44 24 40 30 34 5.5 9.5Z","M44 3 42.5 9.5 31 21 26 16 37.5 4.5ZM17 25 22 30 18 34 23 39 19 43 14 38 7 45 3 41 10 34 4 28 8 24 13 29Z","M24 1 26 6 31 8 26 10 24 15 22 10 17 8 22 6Z"],["M4 45V27Q4 12 24 1Q44 12 44 27V45H38V27Q38 15 24 8Q10 15 10 27V45Z","M13 45V27Q13 17 24 11Q35 17 35 27V45H31V36Q31 32 28 30Q26 32 26 36V45H22V36Q22 32 20 30Q17 32 17 36V45Z M21 19C21 14 27 14 27 19C32 19 32 25 27 25C27 30 21 30 21 25C16 25 16 19 21 19Z"],["M8 36 12 14 24 9 39 24 34 36 12 40 21 31A5 5 0 1 0 17 27Z","M26 6 34 2 46 14 42 22Z","M4 44Q20 46 32 40Q42 35 45 39Q47 44 34 45Q17 48 4 44Z","M4 25Q-2 25 4 15Q10 25 4 25Z"],["M2 15V2H15V6H6V15ZM33 2H46V15H42V6H33ZM46 33V46H33V42H42V33ZM15 46H2V33H6V42H15Z","M8.62 16.75A17 17 0 0 1 19.62 7.57L25.25 16.75Z","M22.59 7.06A17 17 0 0 1 36.04 11.99L30.9 21.46Z","M37.97 14.31A17 17 0 0 1 40.42 28.42L29.65 28.71Z","M39.38 31.25A17 17 0 0 1 28.38 40.43L22.75 31.25Z","M25.41 40.94A17 17 0 0 1 11.96 36.01L17.1 26.54Z","M10.03 33.69A17 17 0 0 1 7.58 19.58L18.35 19.29Z"]];function Jt(t){return ue[t].map(e=>`<path fill="currentColor" stroke="none" fill-rule="evenodd" d="${e}"/>`).join("")}function Ra(t,e,a,o,r,i){t.save(),t.translate(a,o),t.scale(r/48,r/48),t.fillStyle=i;for(const d of ue[e])t.fill(new Path2D(d),"evenodd");t.restore()}const Ce=["#68dab4","#a6b8ff","#ff7754","#ffbf51"];function qe(){return`<g class="startup">
    <rect x="24" y="17" width="248" height="176" fill="#101d1c" />
    <g class="signal">
      <rect x="24" y="17" width="248" height="176" fill="#182a28"/>
      <path fill="#233935" d="M28 25H267V50L26 157Z"/>
      <path d="M45 56V43H58M234 43H247V56M45 152V165H58M234 165H247V152" fill="none" stroke="#96ada3" stroke-width=".85" opacity=".7"/>
      <g class="boot-mark">
        <g transform="translate(117 50) scale(.92)">
          <path fill="#fffbee" d="M0 12 12 0h20L22 10H11v33h10l11 11H12L0 42zM26 14 37 3v18h14V3h11v50H51V32H37v19L26 40z"/>
          <path fill="#ff652c" d="M14 21h8v11h-8z"/>
        </g>
        <text x="147" y="119" text-anchor="middle" fill="#fffdf4" font-family="Plex,monospace" font-size="10.5" letter-spacing="2.35">CHENJIA HE</text>
      </g>
      ${Ce.map((t,e)=>`<g class="boot-badge" transform="translate(${102+25*e} 136) scale(.29)" style="color:${t}">${Jt(e)}</g>`).join("")}
    </g>
    <rect class="beam" x="30" y="103" width="232" height="2" fill="#cdc" rx="1"/>
    <path class="sweep" fill="#d6ffe8" opacity="0" d="M25 20H265V34H25Z"/>
  </g>`}function Ie(t){const e=document.querySelector("#app"),a=e.querySelector(".crt-monitor");if(!a||!a.animate)return;e.querySelector(".portrait")?.getAnimations().forEach(A=>A.finish());const o=a.ownerSVGElement.getScreenCTM(),r=a.transform.baseVal.getItem(0).matrix;if(!o||o.a===0)return;const i=Math.min(innerWidth*.8,innerHeight*.76,680),d=i/(292*o.a),g=(innerWidth*.5-o.e)/o.a-146*d,m=(innerHeight*.49-o.f)/o.d-113*d,s=document.createElement("button");s.id="boot",s.type="button";const l=t==="zh"?"跳过":"Skip";s.setAttribute("aria-label",t==="zh"?"跳过开屏动画":"Skip intro"),s.innerHTML=`<span class="boot-caption"><b></b>CH <i></i> ${t==="zh"?"游戏作品集":"Game Design Portfolio"}</span>
  <span class="skip-intro">${l}<svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M2 2L11 8L2 14ZM12 2H14V14H12Z"/></svg></span>`;const c=document.createElement("div");c.id="boot-grid",c.setAttribute("aria-hidden","true"),c.style.setProperty("--monitor-width",i+"px"),c.innerHTML="<span><i></i><i></i><i></i><i></i></span>",a.querySelector("[data-display]").insertAdjacentHTML("afterend",qe());const v=a.querySelector(".startup"),L=[],H=new AbortController,V={signal:H.signal},M=matchMedia("(prefers-reduced-motion: reduce)");let p=0;function u(){H.signal.aborted||(H.abort(),window.clearTimeout(p),L.forEach(A=>A.cancel()),v.remove(),s.remove(),c.remove(),e.inert=!1,document.documentElement.classList.remove("booting"),e.querySelector(".identity h1")?.focus({preventScroll:!0}))}function $(A,z,I,Q,C="linear"){const j=A.animate(z,{delay:I,duration:Q,easing:C,fill:"both"});return L.push(j),j}const b=[{opacity:0,translate:"0 10px"},{opacity:1,translate:"0 0"}],w=[{opacity:0},{opacity:1}],k="cubic-bezier(.23,.8,.24,1)";document.body.prepend(c),document.body.append(s),document.documentElement.classList.add("booting"),e.inert=!0,s.focus({preventScroll:!0}),s.addEventListener("click",u,V),window.addEventListener("keydown",A=>{A.altKey||A.ctrlKey||A.metaKey||(["Escape","Enter"," ","Tab"].includes(A.key)?(A.stopImmediatePropagation(),A.preventDefault(),u()):(A.key.startsWith("Arrow")||/^[1-4]$/.test(A.key))&&A.stopImmediatePropagation())},{capture:!0,...V}),window.addEventListener("hashchange",u,V),window.addEventListener("pagehide",u,V);const T=innerWidth,E=innerHeight;window.addEventListener("resize",()=>{(innerWidth!==T||innerHeight!==E)&&u()},V),M.addEventListener("change",u,V),p=window.setTimeout(u,2650),$(v.querySelector(".beam"),[{transform:"scaleX(.01)",opacity:0},{transform:"scaleX(.08)",opacity:1,offset:.24},{transform:"scaleX(1)",opacity:1,offset:.68},{transform:"scaleX(1)",opacity:0}],0,350),$(v.querySelector(".signal"),[{transform:"scaleY(0)"},{transform:"scaleY(1)"}],215,260,k),$(v.querySelector(".boot-mark"),b,325,295,k),v.querySelectorAll(".boot-badge").forEach((A,z)=>{$(A,[{opacity:0,scale:".55"},{opacity:1,scale:"1.19",offset:.68},{opacity:1,scale:"1"}],565+z*111,197)}),$(v.querySelector(".sweep"),[{transform:"translateY(0)",opacity:0},{opacity:.12,offset:.15},{transform:"translateY(161px)",opacity:0}],285,705),$(v,[{opacity:1},{opacity:0}],1230,252),$(c,[{opacity:1},{opacity:0}],1240,385),$(s,[{opacity:1},{opacity:0}],1240,310);const q=$(a,[{transform:`matrix(${d},0,0,${d},${g},${m})`},{transform:`matrix(${r.a},${r.b},${r.c},${r.d},${r.e},${r.f})`}],1250,860,"cubic-bezier(.58,0,.12,1)");a.querySelectorAll(".pc-depth").forEach(A=>$(A,w,1510,300)),e.querySelectorAll(".pc-desk").forEach(A=>$(A,w,1580,340)),e.querySelectorAll("#head, .identity, .note-switch, .directory, .about footer").forEach((A,z)=>$(A,b,1610+z*46,330,k)),q.onfinish=u}const h=(t,e)=>({en:t,zh:e});function J(t,e,a,o){return{action:h(t,e),outcome:h(a,o)}}const at=[{slug:"battle-canvas",cover:"crystal-arena",title:"Battle Canvas",short:"Battle Canvas",genre:h("Arena combat","竞技场对战"),engine:"Unity",platform:h("PC","PC"),team:h("3 people","3 人团队"),role:h("Production, programming & class icons","制作、程序与职业图标设计"),intro:h("Every hit sends your rival flying a little farther. Mix skills from twelve classes and decide when to chase a ring-out or retreat.","每次命中都会让对手更容易被击退。从十二个职业里搭配技能，把对手逼到场边。现在该追上去补最后一击，还是先给自己留条退路？"),video:"https://youtu.be/bhAbl2LhAD0",demo:"https://connorhec.itch.io/battle-canvas",concept:h("How far would you chase a rival for one last hit? In Battle Canvas, each blow raises the target’s BURNOUT, so the next hit sends them farther. I wanted the moment when you could knock someone out of the arena to be the moment you feel most exposed.","为了补上最后一击，你愿意追到多远？在《Battle Canvas》里，角色每挨一击都会积累 BURNOUT，数值越高，下次就会被打得越远。我想让玩家在最有机会把对手击出场的那一刻，也最担心自己脚下的位置。"),sections:[{label:h("How to play","核心玩法"),title:h("Four slots, twelve classes","四个技能栏，十二种职业"),paragraphs:[h("The same four skills led to the same opening moves in match after match. I kept the four slots and let players fill them from a pool of 48 abilities across twelve classes. Your starting class determines how you look. You choose four active skills, two passives and an ultimate to decide how you fight.","最初的原型只有四个固定技能，每局打起来都像在重复同一套连招。我保留了四个技能栏，把可选范围扩到十二个职业的 48 个技能。初始职业决定角色外观。你可以跨职业搭配四个主动技能、两个被动技能和一个终极技能。"),h("In the five-round arena, you can spend points between rounds. Think back to the last exchange. Did you miss a chance to finish someone off, or did you land the hit and leave yourself no way back? That last near miss can send you looking for a stronger attack or a way to escape.","竞技场一局打五轮，轮与轮之间可以分配点数。想想刚才那次交锋，你是差一点没能把对手打出去，还是追击得手却没给自己留后路？想清楚这一点，再决定下一轮是加强进攻，还是给自己添个脱身的手段。")]},{label:h("In play","实战抉择"),title:h("A second and a half to decide","藤蔓亮起，你有 1.5 秒"),paragraphs:[h("In Twin Forest Courts, two pieces of cover block your view across the middle. You’ve chased a rival onto the upper path when the ground changes color. The vines shift every ten seconds. After a 1.5-second warning, they slow movement for three seconds.","在森林双庭，两处掩体挡住了中间的视线。你沿上路追赶对手，脚下突然变色。场上的藤蔓每十秒换一次位置，预警 1.5 秒后，踏入藤蔓的人会被减速三秒。")],choices:[J("Press the attack","抢在藤蔓前出手","Rush through while the path is clear. If you miss, the vines can catch you on the way back.","趁道路还畅通，冲过去补上最后一击。要是打空了，回撤时就可能撞上减速区。"),J("Cut them off","绕到出口拦截","Take the lower path. You’ll lose sight of your rival behind cover, but if the vines catch them, you can meet them at the exit and line up a knockback.","走下路绕过掩体。你会暂时看不见对手，但如果藤蔓拖住了他，你就有机会先到出口，找准角度把他往场外打。")],reflection:h("I checked whether players actually had time to change course. On the tidal map, getting off the central bridge took 2.3 seconds in an internal test. The warning lasted only two. I extended it to three seconds.","预警响起后，玩家真的来得及换路吗？在另一张潮汐地图上，一次内部测试中，撤离中央桥用了 2.3 秒，预警却只有 2 秒。我把预警延长到了 3 秒。")},{label:h("The Workshop","规则工坊"),title:h("Teach an enemy when to retreat","让敌人学会撤退"),paragraphs:[h("In the Workshop you switch sides. Now you have to decide when the enemy should retreat. Connect a low-health condition to two actions, raising a shield and moving away. Try fighting that enemy, then read the execution log to check when the rule fired.","换到工坊里，你得替敌人决定什么时候该撤。把「生命值过低」这个条件依次接上「举盾」和「拉开距离」，再亲自和这个敌人打一场。战斗日志会显示规则在什么时候触发。"),h("If the shield came up too late, change the health threshold and try again. A decision you made by instinct in the arena now needs a rule precise enough for someone else to follow.","如果敌人总是来不及举盾，就把触发条件里的血量阈值调高，再试一次。自己玩时凭直觉做出的判断，写给敌人时就得具体到「血量还剩多少才该退」。")]}],credits:[h("Chenjia He · Production, programming and class icon design","何晨嘉 · 制作、程序与职业图标设计"),h("Angelina J · Programming","Angelina J · 程序"),h("Willy Z · Game design","Willy Z · 游戏设计"),h("KayKit · Character models","KayKit · 角色模型")],disclosure:h("I used OpenAI Codex and Anthropic Claude for Unity implementation, Logic Workshop interface drafts, debugging and regression tests. OpenAI ImageGen generated the class emblems and the source art for skill icons, which I integrated as Unity sprites. The original portfolio board included an image labeled Jimeng. The website cover is an in-game capture. Codex also helped translate and edit the English portfolio text.","我使用 OpenAI Codex 和 Anthropic Claude 辅助完成 Unity 开发、逻辑工坊界面初稿、调试及回归测试。OpenAI ImageGen 生成了职业纹章和技能图标原图，我将它们作为精灵素材整合进 Unity。原展板封面含一张标注为即梦的图片，网站封面使用游戏实机截图。Codex 也协助翻译和编辑了作品集英文文案。")},{slug:"cathedral",cover:"west-gallery",title:"Cathedral of the Last Vigil",short:"Cathedral",genre:h("Exploration puzzle","探索解谜"),engine:"Unreal Engine 5",platform:h("Windows","Windows"),team:h("",""),role:h("Level and puzzle design","关卡与谜题设计"),intro:h("You can see the final gate from the entrance. Solve three puzzles across a Gothic cathedral and find your way back by its landmarks.","一进教堂就能看见终点。解开分布在三层空间里的机关，再凭守夜灯和中殿的位置，找到回去打开铁门的路。"),video:"https://youtu.be/f7LnEkL_Fgo",concept:h("The first thing you see through the west entrance is the last door you’ll open. I built this first-person puzzle game around that sightline, with three floors of a Gothic cathedral to explore. My goal was for players to find their way back by recognizing a place they’d seen from above and below.","从西门走进教堂，第一眼看见的铁门，要到最后才能打开。这是一个第一人称解谜游戏。我围绕这条视线设计了三层哥特式教堂。等玩家从回廊俯瞰过中殿、又走过地下墓室，我希望他们能凭记忆找到回去的路。"),sections:[{label:h("Exploration","空间探索"),title:h("Look back at the lamp","回头再看那盏灯"),paragraphs:[h("The low ceiling of the foyer gives way to the full height of the nave. Ahead, a warm lamp hangs where the aisles cross. Take the north stairs, turn onto the upper gallery and look down. The lamp is much closer now, and the floor you crossed lies beneath it.","穿过低矮的前厅，中殿的拱顶一下子在眼前展开。前方十字交叉处悬着一盏暖色的守夜灯。沿北侧楼梯上到回廊，再回头看，刚才需要仰望的灯已经近在眼前，灯下就是你走过的路。"),h("I left the space around the nave open so you can use that second view to work out how far you’ve climbed and which side of the building you’re on. An arch frames the next room, leaving you to choose when to enter it.","我把中殿周围的视线留出来，让玩家用两次看见同一盏灯的角度，判断自己爬了多高、走到了教堂的哪一侧。拱门框出下一个房间的入口，什么时候进去由玩家决定。")]},{label:h("Puzzle design","解谜玩法"),title:h("Three puzzles, one gate","一扇铁门，三处机关"),paragraphs:[h("You can tackle the mechanisms in any order. Each saves its own progress, so if you get stuck on the gallery, you can follow a stairway down and come back later.","三处机关可以按任意顺序解开，进度分别保存。要是在回廊上听不准回声，你可以先沿楼梯下到别处，稍后再回来试。")],choices:[J("Ground floor · Align","地面层 · 对齐","Each ring turns through four positions. Rotate one at a time and compare the marks with the target pattern.","每只圆环都有四个朝向。逐个转动圆环，把眼前的纹路和目标图案对齐。"),J("Gallery · Listen","上层回廊 · 聆听","Listen to the order of the echoes, then play the sequence back at the mechanism.","记住回声响起的先后顺序，在机关上把这段声音依次重现。"),J("Crypt · Balance","地下墓室 · 配平","Adjust the weights and watch the balance shift. Bring the two sides level to release the seal.","调整砝码，观察天平向哪边倾斜，再把两端调到平衡。")]},{label:h("Level design","关卡设计"),title:h("A shortcut you recognize","近路的另一头"),paragraphs:[h("A side door in the crypt opens onto a shortcut to the ground floor. Coming out near the entrance gives you a chance to recognize the original route from the other direction. The iron gate is back in sight.","推开墓室的侧门，沿近路走上地面层，出口就在入口附近。这次你从相反的方向走进熟悉的空间，又看见了开场那扇铁门。"),h("Once you’ve solved all three mechanisms, the task list shrinks from five lines to two. At the gate it drops to one. Aim at the door and press E. A hand reaches for the latch, and the sanctuary opens.","解完三处机关，任务提示从五行缩到两行。站到门前，屏幕上只剩最后一行。对准铁门按下 E，角色伸手握住门闩，通往圣所的路终于打开。")]}],credits:[h("Chenjia He · Level layout, puzzle design and interaction prototyping","何晨嘉 · 关卡布局、谜题设计与交互原型"),h("Unreal Engine · First-person template hands","Unreal Engine · 第一人称模板手部模型")],disclosure:h("I used OpenAI Codex to help implement and test the task interface in Unreal Engine and to translate and edit the English portfolio text.","我使用 OpenAI Codex 辅助实现和测试虚幻引擎中的任务界面，并翻译和编辑作品集英文文案。")},{slug:"painted-world",cover:"palette-block",title:"Painted World",short:"Painted World",genre:h("VR adventure","VR 冒险"),engine:"Unity",platform:h("Windows / Quest","Windows / Quest"),team:h("",""),role:h("Game design & prototyping","游戏设计与原型开发"),intro:h("A painting tears as you try to fix it. Step inside, draw weapons in the air and face the fear of showing unfinished work.","想修好一幅画，却把画纸撕破了。走进画中，在空中画出武器，对抗纸墨凝成的怪物。画上还有裂痕，你愿意把它挂出来吗？"),video:"https://youtu.be/wbF1GVaPjVM",concept:h("I used to keep my portfolio to myself. A flaw in a drawing felt like a flaw in me. I built this single-player VR story around two things you can do with your hands, trying to mend a painting and deciding to put it on the wall.","以前我不太敢把作品集给别人看。画上有一处瑕疵，我就会觉得是自己不够好。我把这段经历做成了一个单人 VR 故事，开头和结尾各留给玩家一个亲手完成的动作。先修补一幅画，最后决定把它挂上墙。"),testing:h("I checked the full sequence and replay on desktop and built development versions for Windows and Quest. Headset and player testing are still pending.","已在桌面端检查完整流程和重玩功能，并生成 Windows 与 Quest 开发版。头显实测与玩家测试尚待完成。"),sections:[{label:h("The premise","故事起点"),title:h("One last touch of paint","只想再补一笔"),paragraphs:[h("After school, you stay behind in the art room. Pick up the brush beside the easel and bring color back to the painting. The paper tears. On the other side of the rip lies Paper Island, where sheets covered in red corrections fold into armor around a dark core.","放学后，你独自留在画室，拿起画架旁的笔，给画面补上颜色。纸却撕裂了。穿过裂口，你来到纸岛。写满红色批注的纸片一层层聚拢，在黑色核心外拼成一副盔甲。"),h("Six strands of ink hold the pieces together. Watch how the paper gathers along each strand. That movement tells you where to strike and what will fall away when you do.","六条墨线把纸片连在一起。沿着纸片聚拢的方向看，就能找到牵住它们的线，也能预判切断一条线后，哪一片盔甲会散开。")]},{label:h("VR interactions","手势与战斗"),title:h("Block the ink or draw a blade?","墨弹飞来时，手里还握着画笔"),paragraphs:[h("You’re halfway through painting a strand when the creature fires. An ink hit can wash away unfinished work. Do you lift the palette to block, or put the brush aside and draw a weapon?","一条墨线刚涂到一半，怪物就发射了墨弹。被击中，没涂完的颜色可能会被洗掉。你要举起调色盘挡下来，还是收起画笔，直接画一把武器？")],choices:[J("Paint and cut","补色，再挥切","Block with the palette, then keep painting until the strand changes color. Release the trigger and slash across it. The ink snaps and the attached paper scatters.","用调色盘挡下墨弹，继续涂到墨线变色。松开扳机，再横着挥切。墨线应声断开，连着它的纸片随之散落。"),J("Draw a blade","画出一把剑","Hold A or X and trace a blade and guard in the air. Release to hold the sword. Three separate swings break a node without painting it. Holding the blade still won’t register another hit.","按住 A 或 X，在空中画出剑身和护手，松手时握住成形的剑。对准节点挥击三次就能击碎它，省去上色。剑刃停在节点上不会连续计数。")]},{label:h("The ending","结尾设计"),title:h("Letting go of the painting","最后一次松手"),paragraphs:[h("An ink hit can undo your preparation, but a cut strand stays cut. I wanted players to be able to make a mistake without losing everything they’d done. After two sets of three cuts, the core opens and the fight ends with it still intact.","墨弹可以洗掉还没完成的上色，已经切断的线却永远不会接回去。我想让玩家知道，一次失误不会抹去先前的努力。两轮各切断三条墨线，核心展开，战斗就结束了。核心依然完好。"),h("Back in the classroom, the tear is still there. Pick up the painting, lift it into the frame and let go. That release is the final input. You get to decide when the painting is ready to be seen.","回到画室，那道裂痕还在。你拿起画，把它举到展示框里，松开手。游戏把这个动作留到最后，让你亲自决定这幅画已经可以给别人看了。")]}],credits:[h("Chenjia He · Game design, VR interactions and Unity prototype","何晨嘉 · 游戏设计、VR 交互与 Unity 原型开发")],disclosure:h("I used OpenAI Codex to help build and test the Unity prototype from my design, including the core gameplay loop, weapon interactions, gesture-based spellcasting and procedural effects. I also used Codex to translate and edit the English portfolio text.","我使用 OpenAI Codex 按照我的设计辅助开发和测试 Unity 原型，涉及核心玩法循环、武器交互、手势施法和程序化特效。Codex 也协助翻译和编辑了作品集英文文案。")},{slug:"clickbait",cover:"city-square",title:"Clickbait",short:"Clickbait",genre:h("News simulation","新闻模拟"),engine:"Unreal Engine 5",platform:h("",""),team:h("4 people","4 人团队"),role:h("Production, gameplay, scenes & UI","制作、玩法、场景与界面设计"),intro:h("Three cameras capture the same moment. Choose one photo and a headline, then see how the story changes public opinion and your revenue.","三个机位，同一瞬间。挑一张照片，配上标题，再看看报道带来的收益和读者的反应。你会把哪些事实留在画外？"),video:"https://youtu.be/i8v9l4vi0dY",concept:h("Every person in the photograph was really there. How can the story still mislead you? In Clickbait, we give the player a camera, a choice of headlines and a financial reason to pick the most dramatic version of an event.","照片里的每个人都真的在场，一篇报道怎么还会误导读者？在《Clickbait》里，我们把相机和选标题的权力交给玩家，也给了他们一个选择最耸动版本的理由。那样的报道往往更赚钱。"),sections:[{label:h("How to play","采编流程"),title:h("Who pulled down the statue?","谁推倒了雕像？"),paragraphs:[h("Choose an assignment on the city map. In the square, a statue is tipping over. From a low angle, you see raised fists beneath it. The officers and vehicles are just outside the frame. Switch to the side camera and the officers fill the shot.","在城市地图上选一条采访线索。赶到广场时，一座雕像正向下倾倒。仰拍，雕像下全是举起的拳头，警员和车辆都在画外。切到侧面机位，警员却占据了画面中心。"),h("We held the moment and every character’s position constant across all three cameras. Take one photograph, choose a preset headline and publish. Readers see just that headline and the shot you picked. Only you saw what the other two cameras caught.","三个机位记录的是同一瞬间，所有人的站位也完全相同。按下快门，从预设标题里选一句，配上照片发布。读者只看得见你选的这一组图文，只有你见过另外两个机位拍到了什么。")]},{label:h("Camera angles","机位选择"),title:h("How crowded is the beach?","沙滩上到底有多挤？"),paragraphs:[h("At the beach, the same people stand in exactly the same places across all three shots. Before you pick a headline about overcrowding, compare what each camera lets you claim.","到了沙滩，游客的位置始终没变，换个镜头却能让人群看起来更密集。在给报道配上一个强调拥挤的标题前，先看看三个机位分别能证明什么。")],choices:[J("Telephoto","长焦","Rows of people overlap. A handful of bathers can look like a wall of bodies.","远处的人影和前排叠在一起，零散的游客看起来挤成了一堵人墙。"),J("Wide shot from the side","侧面广角","Strips of empty sand appear between groups. The photographer now has a picture that suggests people are keeping their distance.","侧面能看到人群之间一条条空着的沙地。这张照片很容易让人相信，游客都留出了距离。"),J("Overhead","高处俯拍","You can see the whole beach and where people have gathered. Would you still run the telephoto shot with the same headline?","整片沙滩和人群的分布都显露出来。看过全貌之后，你还会给那张长焦照片配上原来的标题吗？")]},{label:h("Feedback","发布之后"),title:h("The price of a click","一次点击的代价"),paragraphs:[h("After publication, read the comments and compare traffic, accuracy and public unrest. The game evaluates the photograph together with its headline. In beta tests, players saw that sensational stories could bring in more revenue while raising chaos and lowering stability.","发布后，读一读评论，再看流量、真实性和社会混乱度如何变化。系统会把照片和标题放在一起评估。测试玩家发现，耸动的报道能增加收益，也会推高混乱度、降低社会稳定性。"),h("Players could explain that trade-off, yet some hesitated after pressing the shutter. They needed a clearer cue to move from the camera to the publishing screen. That’s where we’d focus the next interface revision.","玩家能说清这样做的代价，却容易在按下快门后停住。他们找不到从相机切到发布页的入口。下一轮界面修改，我们会先解决这一步的引导。")]}],credits:[h("Chenjia He, Shen Yadan, Li Zhilin and Gu Hao · Production and gameplay design","何晨嘉、Shen Yadan、Li Zhilin、Gu Hao · 共同制作与玩法设计"),h("Chenjia He and Li Zhilin · Scene design","何晨嘉、Li Zhilin · 场景设计"),h("Chenjia He and Gu Hao · Interface design","何晨嘉、Gu Hao · 界面设计"),h("Shen Yadan · Programming","Shen Yadan · 程序"),h("Li Zhilin · Art design","Li Zhilin · 美术设计")],disclosure:h("The original portfolio board used a city square image labeled Jimeng. The cover background and the image on this page both come from the Unreal Engine level.","原展板中的广场图标注为即梦。网站封面背景和本页配图均来自虚幻引擎中的关卡截图。")}],zt=[{color:"#18836b",focus:{en:"Combat systems",zh:"战斗系统"},tag:{en:"Combat",zh:"对战"}},{color:"#5865ad",focus:{en:"Level design",zh:"关卡设计"},tag:{en:"Puzzles",zh:"解谜"}},{color:"#d95333",focus:{en:"VR interaction",zh:"VR 交互"},tag:{en:"Painting",zh:"绘画"}},{color:"#c48413",focus:{en:"Media simulation",zh:"媒体模拟"},tag:{en:"Framing",zh:"取景"}}],Pe=780,Qe={arrow:'<path d="M3 12h17m-7-7 7 7-7 7"/>',back:'<path d="M21 12H4m7-7-7 7 7 7"/>',external:'<path d="M5 19 19 5M6 5h13v13"/>',plus:'<path d="M4 12h16M12 4v16"/>',expand:'<path d="M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6"/>',close:'<path d="m5 5 14 14M5 19 19 5"/>',play:'<circle cx="12" cy="12" r="10"/><path fill="currentColor" stroke="none" d="M10 7.8v8.4l6-4.2z"/>',spin:'<path d="M5 16c-2-1-3-2.3-3-4 0-3 4.4-5 10-5s10 2 10 5-4.4 5-10 5H8m3-3-3 3 3 3"/>',pc:'<rect x="2" y="4" width="20" height="13" rx="1"/><path d="M8 21h8m-4-4v4"/>',vr:'<path d="M6 6h12q3 0 3.3 3l.7 6q0 3-3 3h-3l-3-3h-2l-3 3H5q-3 0-3-3l.7-6Q3 6 6 6Z"/><circle cx="7" cy="12" r="1.4"/><circle cx="17" cy="12" r="1.4"/>',unity:'<path d="M11 1 2 6v11l9 5v-5l-5-3V9l5 3v4l2 1v-5l5-3v5l-5 3v5l9-5V6l-9-5v5l3 1.6-4 2.5-4-2.5L11 6z" stroke="none" fill="currentColor"/>',ue:'<circle cx="12" cy="12" r="10"/><path d="M10 6 6 11l2-.5v5l4 2 2.5-2 2.5 1 2-3-2 .5V7l-3 2v5l-2 1-1-.5V6Z" fill="currentColor" stroke="none"/>',team:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20q0-6 7-6t7 6M15 5q6 3 0 6m2 3q5 1 5 6"/>',game:'<path d="M8 6h8q4 0 5 5l1 6q-.6 4-4 2l-4-4h-4l-4 4q-3.5 2-4-2l1-6q1-5 5-5zM5 11h5M7.5 8.5v5M15 12h1m1-2h1"/>',grid:'<path d="M3 3h7v7H3zm11 0h7v7h-7zM3 14h7v7H3zm11 0h7v7h-7z"/>',itch:'<path d="m2 7 2-4h16l2 4v2q-2 3-5 0-3 3-5 0-3 3-5 0-3 3-5 0zM4 12v9h16v-9M8 18l.6-3q.4-2 2-1h3q1.5-1 2 1l.7 3M11 16h2"/>',sound:'<path d="M3 10v5m4-9v12m5-16v20m5-15v10m4-7v4"/>'};function P(t,e=18){return`<svg aria-hidden="true" focusable="false" width="${e}" height="${e}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${Qe[t]}</svg>`}const f=(t,e)=>`<path fill="#${t}" d="${e}"/>`,n=(t,e,a,o)=>`M${t} ${e}h${a}v${o}h-${a}Z`,W=(t,e)=>Array.from({length:t},(a,o)=>e(o)).join(""),Y=(t,e,a)=>W(a*2,o=>{const r=Math.round(Math.sqrt(a*a-(o+.5-a)**2));return n(t-r,e+o-a,2*r,1)}),wt=t=>t+`<g transform="translate(160 0) scale(-1 1)">${t}</g>`,Yt=(...t)=>t.map((e,a)=>f(e,n(0,Math.floor(a*112/t.length),160,Math.ceil(112/t.length)+1))).join(""),$t=(t,e)=>n(t-1,e-4,2,8)+n(t-3,e-1,6,2),Ot=t=>`<g class="ch-px-glow">${f("fffbd6",t)}</g>`,ge="M0 0h5v-3h6v-3h11v2h4v3h6v3H0zM35 1h6v1h-6Z";function me(){const t=a=>{const o=["....##......#..","...#oo#....#o#.","...#ooo####oo#.","...#oiiiwwwo#..","..#iwwwwwwwwi#.","..#iwwwiiiiii#.","..#iiwi#######.","..#iiii#gg#gg#.","...#sssi######.","....#ggggg#....",".###rrrgggr##..","#ggrr#ssii#wi#.",".#rr#i#sii#ii#.","#rrr#i#####o#..","###..#ss#ii#...","....#si#.#ii#..","....####.####.."];return[..."#oiwsgr"].map((r,i)=>f(a[i],W(o.length,d=>[...o[d].matchAll(new RegExp(r+"+","g"))].map(g=>n(g.index,d,g[0].length,1)).join("")))).join("")},e=(a,o,r,i)=>f(i,W(5,d=>n(a-1-d*2,o+d*Math.floor(r/6),d*4+3,Math.ceil(r/3))));return Yt("38abc8","52c4cf","89e0d8","b2efcc","e6f8c5","68cdb7","38b0a7","218a8b")+f("e7f7c4",Y(90,29,19))+f("fff9c7",Y(90,29,14))+f("fffde0","M50 14h8v-2h7v4H50zM55 31h12v-2h13v3H55zM94 18h9v-2h14v2h6v2H94z")+`<g fill="#fcffdf" transform="translate(24 23)"><path d="${ge}"/></g>`+f("6ac6b5","M0 56V35h30v-8h7v5h4v3h6v5h5v4h7v3h6v-5h5v-4h5v-4h4v3h5v5h4v-4h5v-6h5v-4h5v6h4v4h5v5h7V30h41v42H0z")+f("308d8b","M0 73V38h20V26h6v4h6v6h7v6h5v5h8v5h6v3h9v4h11v-4h8v-3h11v-5h7v-5h7v-5h6v-4h6v-4h12v12h25v32z")+f("a5eec2",n(54,59,51,2)+n(63,64,24,1)+n(82,67,19,1)+n(71,70,14,1))+wt(W(8,a=>e(a*7,18+a*5+a*7%11,61-3*a,a%2?"166b69":"1b8072"))+f("124d50","M0 0h30v5h-4v5h-6v6h-5v14H9v27H0zM0 45h12v11h8v11h9v9h14v12H0z")+e(14,24,48,"0f514d")+e(2,6,58,"103440")+f("112d3a","M0 79h9v3h7v9h10v7h9v14H0Z"))+f("1d353f","M13 82h134v6h-6v10h-8v8h-6v6H32v-6h-8v-9h-6v-8h-5Z")+f("396364",W(9,a=>n(18+a*14,90+a%3,12,7+a*3%5)))+f("248559","M10 81H150v5h-6v6h-11v5h-4v-9H93v6h-4v-5H56v4h-9v-5h-9v14h-4v-9H20v-5H10Z")+f("9bd549",n(12,79,136,6)+W(26,a=>n(15+a*5,a%3+76,2,5+a*3%7)))+f("eff877",n(16,79,128,2)+n(26,83,14,1)+n(32,76,3,2)+n(29,59,1,3)+n(77,83,26,1))+f("195d42",n(34,80,28,3)+n(98,80,28,3))+`<g transform="translate(34 47) scale(2)">${t(["0a2537","f49a25","85dcdf","fffce2","3883aa","fff675","1383aa"])}</g>
 <g transform="translate(126 47) scale(-2 2)">${t(["281929","f9b343","de4937","ff9652","83354a","fff07e","b33848"])}</g>`+f("ff8634","M58 69h5v-4h5v-4h6v-5h4V42h2v5h3v8h6v-4h6v-4h7v5h-6v6h-7v4h6v4h7v4H92v-2h-8v6h-4v-9h-8v4h-7v3h-7Z")+f("ffdf42","M60 70h5v-4h6v-4h5v-4h4v-6h2v6h5v-3h5v4h-5v3h5v3h-9v4h-3v-5h-8v3h-7v4h-5Z")+Ot($t(81,60)+$t(68,49)+n(93,71,3,3)+n(27,65,2,2)+$t(125,34)+n(110,22,2,2))+wt(f("091f2b","M0 91h5v5h4v-9h2v12h5v4h4v-4h3v8h7v5H0Z"))}function je(){const t="M0 0h56v6h-6v4h-5v4h-4v4h-3v5h-3v9h-2v48H0Z",e=f("ff9132",n(17,72,3,7)+n(26,75,3,7)+n(48,67,3,5))+Ot(n(18,73,1,5)+n(27,76,1,5)+n(49,68,1,3));return Yt("10152f","1e2953","2c4376","446296","587eb1","223663","131631")+f("689ed1",Y(80,39,21)+n(62,47,36,20))+f("b7f3ff",Y(80,39,17)+n(64,51,32,16))+f("304883",Y(80,39,14)+W(5,a=>n(66+a*6,48,4,20)))+f("71daf9",W(4,a=>Y(a===0?73:a===1?87:80,a===2?32:a===3?46:39,5)))+wt(f("182647",t+n(40,24,5,47)+n(51,32,5,39)+n(30,68,50,6))+f("354e79","M50 0h11v3h-5v4h-6v4h-5v4h-5v5h-3v7h-2v53h-3V26h2v-8h3v-6h5V7h4V4h4Z"+n(39,30,2,40)+n(49,39,3,32))+f("090f24","M0 0h38v4h-5v5h-4v5h-4v7h-3v63H0Z"+n(24,61,32,3)+W(7,a=>n(26+4*a,62,2,8)))+f("c77a47",n(20,21,2,59)+n(24,60,26,1)+n(23,15,2,6)+n(34,62,1,9))+f("302043",n(8,31,8,51)+n(5,79,32,5))+f("253358","M0 19h5v-7h9V7h7V3h10V0h7v4h-8v5h-7v6h-5v13h-4v49h-3V26h-3v-6H0z"+n(6,29,13,3)+n(8,73,10,3))+f("65435b",n(14,32,2,43)+n(32,36,1,28)))+f("5a75a0",W(6,a=>n(52-a*4,69+a*3,56+a*8,1)))+f("702745","M66 70h28v6h6v7h6v6h7v7h6v6h8v10H33v-10h8v-6h6v-7h7v-6h6v-7h6Z")+f("d85239",W(8,a=>n(69-a*4,70+a*a*.75,22+a*8,1+a)))+wt(f("080e23","M0 84h41v5h-5v4h-5v6h-6v6h-7v7H0z")+e)+f("2b263b",n(36,10,3,5)+n(121,10,3,5))+f("15132a",n(78,0,4,28)+n(71,26,18,4)+n(67,31,26,16)+n(71,47,18,5)+n(77,52,6,5))+f("ec7627",n(69,33,22,11)+n(72,29,16,2)+n(72,46,16,3))+f("ffdc5e",n(71,34,18,8)+n(73,31,14,2))+f("79352a",n(73,32,2,13)+n(85,32,2,13))+Ot(n(77,33,6,10)+$t(79,56)+n(57,23,2,3)+n(111,57,2,2))}function Ue(){return Yt("d2c9ad","ede1ba","f8e8c2","f6d9ae","eecd97","7daf99","f7eac8","e8d4ae")+f("f49847",Y(112,30,17))+f("fff7d4",n(104,28,40,2)+n(120,33,18,2)+n(15,22,31,2))+f("589f8c","M0 54l15-17 22 33 7-9 13 11h40l32-35 14 19 17-25v39H0z")+f("286464","M0 70l31-22 14 24h72l12-35v24l18 9 13-8v12H0z")+f("b6ad92",n(55,90,46,3)+n(65,87,25,4))+wt(f("1b2d33","M80 20h-6l-9-11 2 17-12 6-16-1-13 25 19-9 11 12 9 9-10 18 18-11 7 6z")+f("294448","M55 36l16-11-9 20 13 23-24-18z")+f("cec0a0","M36 39l13-13 26 8-10 17-15 4zM44 62l16-9 5 10-11 12-16-7z")+f("fff5cd","M36 39l13-13 19 9-19 14zM44 62l16-9-6 16z")+f("d14f39","M39 32l18 7-2 2-18-7zM54 30l-6 14-3-1 7-14zM46 59l15 4-1 2-15-4z")+f("142832","M43 45l-13 19-1 13-4-11 7-7zM27 27l8-9-3 12z"))+f("18252c",Y(80,52,15))+f("f39331",Y(80,52,9))+f("ffe886",Y(80,52,6))+f("a63424","M91 65l57 47h-21L87 69z")+f("fa6535","M92 65l57 47h-8L90 68zM29 68l10 9 14 3 30-8 10-12-4 11-11 6-28 6-12-3z")+f("232631","M79 56l16 4 4 6-7 7-6-4zM111 80l5 4-7 7-5-5z")+f("ffd664","M98 65l6 4-8 8-5-5z")+Ot($t(80,52)+$t(102,63)+$t(32,45)+n(73,32,2,2))}function Ge(){const t=(o,r,i)=>f(i,n(o,r,22,75)+n(o+3,r-3,12,4))+f("ffbd66",n(o,r,21,2)+W(14,d=>n(o+3+d%3*6,r+5+Math.floor(d/3)*8,3,5))),e=(o,r)=>f("17384b",n(o-2,r,4,18)+Y(o,r,10))+f("268275",Y(o+2,r-3,8))+f("9db553",Y(o+4,r-5,5));return Yt("448bab","80bfc0","ffcf77","ffb264","ea8651","986567","ffd79c","d8a27c")+f("ffec98",Y(105,32,18))+`<g fill="#ffe6b4" transform="translate(67 31)"><path d="${ge}"/></g>`+f("ce7561",W(17,o=>n(10*o,35+7*o%17,10,30)))+t(60,48,"995968")+t(82,52,"714d67")+t(103,44,"9a5453")+t(123,27,"77485b")+t(144,38,"59435e")+f("f7bd76","M0 65h160v47H0z")+f("ae7463","M0 82l61-17h12L0 92zM0 112l100-46h8l-77 46zM128 66l32 19v15L120 66z")+t(-5,31,"493654")+f("1c2a43",n(25,36,34,76)+n(21,25,42,24)+n(28,18,28,9)+n(35,12,14,8)+n(41,4,2,10)+n(15,58,16,54))+f("9a554e",n(56,28,5,19)+n(51,51,7,61)+n(25,24,34,2)+n(30,17,21,2)+n(21,46,42,3))+f("f9a74f",Y(40,36,9)+W(9,o=>n(29+o%3*7,54+Math.floor(o/3)*14,3,9)))+f("ffebad",Y(40,35,7))+f("512944",n(39,29,2,8)+n(41,35,4,2))+f("74495b",n(64,83,50,7)+n(70,80,38,14))+f("93a447",n(70,82,38,9)+n(75,80,28,13))+f("34324a",n(79,81,20,6)+n(83,75,12,8)+n(85,62,7,14)+n(82,60,12,5)+n(86,54,5,6)+n(80,55,3,8))+e(7,79)+e(120,69)+e(139,64)+e(151,77)+f("2e354b","M0 89h24v-7h10v6h13v8h19v16H0zM110 102h10v-7h12v-5h19v-4h9v26h-50z")+wt(f("fffde7","M9 9h20v2H11v16H9zM9 103V85h2v16h18v2Z"))+`<g transform="translate(8 -1)">${wt(f("fffde7","M68 61v-7h7v1h-6v6zM68 71h1v6h6v1h-7z"))}</g><g class="ch-px-glow">${f("fb442c",Y(140,20,4))}</g>`}const Oe=[me,je,Ue,Ge];function ve(t){return`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 112" width="160" height="112" shape-rendering="crispEdges" aria-hidden="true">
 <style>@media(prefers-reduced-motion:no-preference){.ch-px-glow{animation:ch-px-flicker 1.45s steps(4) infinite alternate}}@keyframes ch-px-flicker{from{opacity:.45}to{opacity:1}}</style>
 ${(Oe[t]??me)()}</svg>`}const ct=(t,e)=>Array.from({length:t},(a,o)=>e(o)).join("");function Re(){return`<defs>
    <linearGradient id="pc-shell" x2="0.22" y2="1"><stop stop-color="#fffcf0"/><stop offset=".72" stop-color="#ede9db"/><stop offset="1" stop-color="#d9d3c3"/></linearGradient>
    <linearGradient id="pc-side" x2=".82" y2=".3"><stop stop-color="#8e8c83"/><stop offset=".2" stop-color="#b3b1a5"/><stop offset=".84" stop-color="#9d9a90"/><stop offset="1" stop-color="#85857e"/></linearGradient>
    <linearGradient id="pc-top" x2="1" y2=".3"><stop stop-color="#fffdf4"/><stop offset="1" stop-color="#e5e0cd"/></linearGradient>
    <linearGradient id="pc-inset" x2=".3" y2=".9"><stop stop-color="#595a53"/><stop offset=".45" stop-color="#99988e"/><stop offset="1" stop-color="#fcfbef"/></linearGradient>
    <linearGradient id="pc-glass" x2=".7" y2="1"><stop stop-color="#fff" stop-opacity=".21"/><stop offset=".46" stop-color="#fff" stop-opacity=".04"/><stop offset=".48" stop-color="#fff" stop-opacity="0"/><stop offset=".94" stop-color="#152725" stop-opacity=".1"/><stop offset="1" stop-color="#063433" stop-opacity=".26"/></linearGradient>
    <linearGradient id="pc-cup"><stop stop-color="#ffc161"/><stop offset=".23" stop-color="#ff802f"/><stop offset=".67" stop-color="#fa5e1e"/><stop offset=".99" stop-color="#ba320f"/></linearGradient>
    <linearGradient id="pc-vase"><stop stop-color="#f6f4e6"/><stop offset=".6" stop-color="#d6d2c1"/><stop offset="1" stop-color="#989885"/></linearGradient>
    <linearGradient id="pc-mouse" x1=".1" y1=".2" x2=".88" y2="1"><stop stop-color="#fffefa"/><stop offset=".6" stop-color="#e9e4d5"/><stop offset=".91" stop-color="#c1bdab"/><stop offset="1" stop-color="#767871"/></linearGradient>
    <radialGradient id="pc-ground"><stop stop-color="#777062" stop-opacity=".45"/><stop offset="1" stop-color="#59523e" stop-opacity="0"/></radialGradient>
    <pattern id="pc-scan" width="2" height="3.6" patternUnits="userSpaceOnUse"><path d="M0 3H2" stroke="#002520" stroke-opacity=".24"/></pattern>
    <pattern id="pc-grid" patternUnits="userSpaceOnUse" width="50" height="50" patternTransform="matrix(1 .235 .9 -.45 0 0)">
      <path fill="none" stroke="#b2b1a4" stroke-width="1.25" d="M0 50V0H50"/>
    </pattern>
    <radialGradient id="pc-fade"><stop offset=".48" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient>
    <mask id="pc-edge"><ellipse cx="372" cy="393" rx="425" ry="226" fill="url(#pc-fade)"/></mask>
    <clipPath id="pc-window"><path d="M46 28Q146 21 246 28Q258 29 259 42Q264 105 259 166Q258 179 246 180Q145 187 46 180Q34 179 33 166Q28 103 33 42Q34 29 46 28Z"/></clipPath>
  </defs>`}function ye(t,e,a,o){const r=.735*a;return`<g class="pc-depth"><path fill="url(#pc-side)" stroke="#827f72" stroke-width="1.25" d="M0 ${o}Q0 5 8 1L${a} ${1-r}Q${a+5} ${-r} ${a+o} ${-r}H${a+t-o}Q${a+t} ${-r} ${a+t} ${o-r}V${e-o-r}Q${a+t} ${e-r-5} ${a+t-8} ${e-r+1}L${t-4} ${e-1}H${o}Q0 ${e-1} 0 ${e-o}Z"/>
 <path fill="url(#pc-top)" d="M4 5L${a+1} ${1-r}Q${a+4} ${.5-r} ${a+o} ${.5-r}H${a+t-o}Q${a+t-3} ${.5-r} ${a+t-2} ${o-r}L${t-2} ${o}Z"/>
 </g><rect x="-.5" y="1.3" width="${t+.5}" height="${e}" rx="${o}" fill="#948f80"/>
 <rect width="${t}" height="${e-.8}" rx="${o}" stroke="#bcb7a6" stroke-width=".95" fill="url(#pc-shell)"/>
 <path d="M2 ${o}Q2 2 ${o} 2H${t-o}Q${t-3} 2 ${t-2} ${o}" fill="none" stroke="#fff" stroke-width="2"/>`}function Be(t){return`<g class="crt-monitor" transform="matrix(1 .235 0 1 183 114)">
 ${ye(292,226,142,17)}
 <g class="pc-depth" transform="matrix(1 -.735 0 1 292 0)">
   <path d="M12 15V219M104 14V221" fill="none" stroke="#66665d" stroke-width="1.8"/>
   <path d="M14 15V219M106 14V221" fill="none" stroke="#f4f0dc" stroke-width="1" opacity=".72"/>
   ${ct(14,e=>`<rect x="${26+e*4.9}" y="42" width="2.9" height="66" rx="1.4" fill="#595950" stroke="#d3cfc0" stroke-width=".4"/>`)}
   ${ct(9,e=>`<rect x="${88+e*5}" y="166" width="2.8" height="24" rx="1" fill="#67675e"/>`)}
   <path d="M24 124H88V151H24Z" fill="#b8b5a9" stroke="#969289"/>
   ${ct(23,e=>`<path d="M${29+e*2.44} 130v13" stroke="#696a61" stroke-width="${e%3?1:2}"/>`)}
 </g>
 <g class="pc-depth" transform="matrix(1 0 1 -.735 0 0)">
   <path d="M16 18H279" stroke="#bbb9af" stroke-width="2"/>
   ${ct(11,e=>`<path d="M47 ${70+e*4.5}h84m11 0h35m11 0h59" stroke="#949182" stroke-width="2.35" stroke-linecap="round"/>`)}
 </g>
 <rect x="14" y="11" width="264" height="187" rx="18" fill="url(#pc-inset)" stroke="#c0beae" stroke-width="1.2"/>
 <rect x="21" y="17" width="250" height="175" rx="19" fill="#353b36" stroke="#1d2421" stroke-width="1.6"/>
 <rect x="25" y="21" width="242" height="167" rx="19" fill="#111d1c"/>
 <g clip-path="url(#pc-window)">
  <g transform="translate(29 22) scale(1.463)" data-display>${ve(t)}</g>
  <path d="M26 22H265V188H26Z" fill="url(#pc-scan)"/>
  <path d="M26 22H265V188H26Z" fill="url(#pc-glass)"/>
  <rect class="crt-flick" x="25" y="18" width="248" height="175" fill="#fff" opacity="0"/>
 </g>
 <g transform="translate(19 204) scale(.247)"><path fill="#242724" d="M0 12 12 0h20L22 10H11v33h10l11 11H12L0 42zM26 14 37 3v18h14V3h11v50H51V32H37v19L26 40z"/><path fill="#fc581f" d="M14 21h8v11h-8z"/></g>
 <text x="40" y="214" font-family="Plex, monospace" font-size="8.5" fill="#45483d" letter-spacing="1">STUDIO</text>
 <rect x="208" y="208" width="13" height="4.7" rx="1.5" fill="#343834"/>
 <rect x="210" y="209" width="9" height="2.4" fill="#8bff6b"/>
 ${ct(3,e=>`<circle cx="${238+e*15}" cy="211" r="5" fill="#74756b"/><circle cx="${237+e*15}" cy="210" r="4.1" fill="#f7f4e7"/><path d="M${237+e*15} 210v-3" stroke="#64675d"/>`)}
 </g>`}function Ye(){return`<g transform="matrix(1 .235 0 1 166 355)">
  <rect x="23" y="45" width="43" height="15" rx="4" fill="#343732"/>
  <rect x="263" y="45" width="43" height="15" rx="4" fill="#343732"/>
  ${ye(321,52,174,8)}
  <g transform="matrix(1 -.735 0 1 321 0)">
    ${ct(23,t=>`<path d="M${38+t*4.9} 14v25" stroke="#5a5c52" stroke-width="3" stroke-linecap="round"/>`)}
  </g>
  <rect x="14" y="12" width="31" height="26" rx="3" fill="#454840"/>
  <rect x="16" y="14" width="26" height="22" rx="2" fill="#f9591c"/>
  <path d="M20 15v20M34 24h4" stroke="#fcaa73" stroke-width="1.8"/>
  ${ct(15,t=>`<rect x="${60+t*4.7}" y="16" width="2.5" height="21" rx="1" fill="#898a7f"/>`)}
  <rect x="177" y="10" width="129" height="31" rx="3" stroke="#a4a398" fill="#c4c2b7"/>
  <path d="M183 18H300V25H183Z" fill="#30332e"/>
  <rect x="187" y="31" width="13" height="3" fill="#4d4f44"/>
  <rect x="278" y="31" width="20" height="5" rx="1" fill="#f6f3e4" stroke="#92907b"/>
  <path d="M40 -9V-20L160 -109H389V-93L277 -9Z" fill="#716e60"/>
  <path d="M40 -9V-20H277V-9Z" fill="#ccc6b5"/>
 </g>`}function De(){return`<g transform="matrix(1 .235 -1 .58 162 398)">
  <rect width="315" height="103" x="12" y="16" rx="8" fill="#34352b" opacity=".16"/>
  <rect width="315" height="99" x="7" y="11" rx="6" fill="#858579"/>
  <rect width="315" height="99" x="4" y="6" rx="6" stroke="#939080" fill="#b9b5a9"/>
  <rect width="315" height="99" rx="6" stroke="#d2cebd" fill="#f3f0df"/>
  <rect x="10" y="8" width="295" height="82" rx="2" fill="#686a61"/>
  ${[[1,1,1,1,1,1,1,1,1,1,1,1,1,1,2],[1.6,1,1,1,1,1,1,1,1,1,1,1,1,2.4],[1.9,1,1,1,1,1,1,1,1,1,1,1,3.1],[2.3,1,1,1,1,1,1,1,1,1,1,3.7],[1.5,1.5,1.5,7,1.5,1.5,1.5]].slice().reverse().map((e,a)=>{const o=71-a*16;let r=8;return e.map((i,d)=>{const g=i*18.2-1.8,m=d===e.length-1&&a===2||!d&&a===4,s=a!==0&&i>1,l=`<g transform="translate(${r} ${o})">
     <rect width="${g}" height="15" rx="2" x="3" y="2" fill="${m?"#b43110":s?"#615f53":"#b0ac9e"}"/>
     <rect width="${g-1}" height="13" rx="2" fill="${m?"#ff682a":s?"#929387":"#fcf9ee"}"/>
     <path d="M4 4h${d%2?4:3}" stroke="${s||m?"#faede1":"#9a9c8e"}" stroke-width="1.4"/>
    </g>`;return r+=g+1.8,l}).join("")}).join("")}
 </g>`}function We(){return`<g transform="translate(111 278)">
   <ellipse cy="83" cx="8" rx="70" ry="25" fill="url(#pc-ground)"/>
   <path d="M-40 13C-86 -7-81 53-38 55" stroke="#cf4919" stroke-width="12" fill="none"/>
   <path d="M-40 10C-86 -10-81 50-38 52" stroke="#ff8230" stroke-width="8" fill="none"/>
   <path d="M-43 0L-38 63C-37 90 37 90 38 63L43 0" fill="url(#pc-cup)" stroke="#c74110"/>
   <ellipse rx="43" ry="21" fill="#ffab65"/>
   <ellipse rx="38" ry="17" fill="#a84014"/>
   <ellipse cy="4" rx="36" ry="12" fill="#432719"/>
   <path d="M-28 1Q-14 -6 -3 -3" fill="none" stroke="#a87a57" stroke-width="2"/>
   <path d="M-15 36h8v-6h12v6h7v12H5v6H-7v-6h-8Z" fill="#fff3d9" transform="rotate(11)"/>
   <g fill="none" stroke-linecap="round" stroke-width="4" stroke="#a7a08d">
     <path class="brew" d="M-11 -24Q-24 -35 -12 -48T-14 -78"/><path class="brew" d="M10 -29Q1 -39 11 -49T10 -67"/>
   </g>
 </g>`}function Ne(){return`<g transform="translate(669 350)">
  <ellipse cx="3" cy="71" rx="81" ry="31" fill="url(#pc-ground)"/>
  <path d="M-48 1L-38 57C-36 82 37 82 39 57L48 1" stroke="#8d8a79" fill="url(#pc-vase)"/>
  ${ct(13,t=>`<path d="M${(t-6)*7} ${26-(t-6)**2*.23}l${6-t} 39" stroke="#736f62" opacity=".22" stroke-width="2"/>`)}
  <ellipse rx="49" ry="23" fill="#f4efda"/><ellipse rx="43" ry="18" fill="#533c2b"/>
  ${[[-54,-76],[-8,-121],[49,-98],[75,-54],[-66,-24],[13,-77],[44,-32],[-24,-36]].map(([t,e],a)=>`<g transform="rotate(${Math.atan2(t,-e)*180/Math.PI}) scale(1 ${Math.hypot(t,e)/100})">
  <path d="M0 7Q-32 -25 -12 -69Q-3 -86 0 -100Q34 -39 0 7" fill="${["#255d51","#347a55","#488d61","#337453"][a%4]}"/>
  <path d="M0 7Q-32 -25 -12 -69Q-3 -86 0 -100L3 -40Z" fill="${["#528955","#92b65b","#70a05c","#5a9867"][a%4]}"/>
  </g>`).join("")}
 </g>`}function Fe(t){return`<svg class="studio-art" aria-hidden="true" viewBox="0 0 740 575">
 ${Re()}
 <g class="pc-desk">
 <path d="M0 145H740V575H0Z" fill="url(#pc-grid)" mask="url(#pc-edge)"/>
 <ellipse cx="392" cy="393" rx="349" ry="130" fill="url(#pc-ground)"/>
 <path fill="#544e3b" opacity=".15" d="M166 410L491 490L691 391L357 311Z"/>
 <g fill="none" stroke="#363935" stroke-linecap="round" stroke-width="5">
  <path d="M232 438C189 402 288 370 236 354"/>
  <path d="M597 345C688 406 547 451 560 485C572 518 646 453 593 440C553 429 508 464 504 486"/>
 </g>
 ${Ye()}</g>${Be(t)}<g class="pc-desk">${Ne()}${We()}${De()}
 <g transform="matrix(.96 .32 -.65 .73 506 486)">
   <ellipse cy="43" cx="7" rx="37" ry="50" fill="url(#pc-ground)"/>
   <rect width="55" height="84" x="-22" y="1" rx="22" fill="#8d8d82"/>
   <rect width="55" height="80" x="-27" y="-6" rx="22" fill="url(#pc-mouse)" stroke="#9a998d"/>
   <path d="M0 -5V23M-26 22Q0 24 27 22" stroke="#858679" stroke-width="1.6" fill="none"/>
   <rect x="-3" y="3" width="6" height="14" rx="3" fill="#f5581c"/>
 </g></g>
 </svg>`}const Xe=[{en:"Players needed 2.3 seconds to clear the bridge in a playtest. I extended the warning from two seconds to three to give them time to pick a route.",zh:"一次测试里，从桥上撤离要 2.3 秒，我给的预警却只有 2 秒。我把预警延长到 3 秒，留出一点时间让玩家选路。"},{en:"I wanted players to feel how far they’d climbed. A lamp that hangs high above you in the nave is at eye level when you reach the gallery.",zh:"怎样让玩家感觉到自己爬了多高？我让同一盏灯出现在两处视野里。在地面得仰头才能看见的守夜灯，走上回廊就到了眼前。"},{en:"A brushstroke can be undone. Cutting a strand of ink is permanent. I wanted a missed block to cost you a move without wiping out the work you’d already done.",zh:"没挡住墨弹，刚涂的颜色会被洗掉，已经切断的墨线却不会接回去。我想让失误有代价，又让玩家知道之前的努力还在。"},{en:"We froze a crowd in place and moved the camera. One framing makes the beach look packed. Another leaves most of the people outside the picture.",zh:"我们把沙滩上的人固定在原地，只换相机的位置。一个角度看过去人挤人，换个机位，大部分人就被留在了画面外。"}];let X=0;const Ke=t=>String(t+1).padStart(2,"0");function be(t){const e=at[X];return`<a href="#project/${e.slug}" lang="en"><span>${e.title}</span>${P("arrow",21)}</a>
 <p>${Xe[X][t]}</p>`}function _e(t,e,a){return`<div class="bio">
  <div class="portrait">
   <button type="button" class="machine" data-next-screen aria-label="${e("Switch to the next game and design note","切换到下一个游戏和设计笔记")}" title="${e("Next game","下一个游戏")}">
     ${Fe(X)}
   </button>
  </div>
  <div class="identity">
    <div class="kicker"><i></i>${e("About me","关于我")} <span class="dash"></span><span class="other-name" lang="${e("zh","en")}">${e("何晨嘉","Chenjia He")}</span></div>
    <h1 tabindex="-1">${e("Chenjia He","何晨嘉")}</h1>
    <h2>${e("Game designer & developer","游戏设计与开发")}</h2>
    <div class="school"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linejoin="round" aria-hidden="true"><path d="m1 9 11-5 11 5-11 5zM5 11v6q7 5 14 0v-6M22 10v7"/></svg><span>UC Irvine <b>·</b> ${e("Game Design & Interactive Media","游戏设计与交互媒体")}</span></div>
    <div class="actions"><a class="primary" href="#projects">${e("Explore projects","浏览作品")}${P("arrow",20)}</a>${a}</div>
  </div>
  <section class="note-switch" aria-label="${e("Design notes","设计笔记")}">
    <div class="note-label">
     <div class="kicker"><i></i>${e("Design notes","设计笔记")}</div>
     <small class="keys-hint">${e("Keys 1–4","按 1–4 切换")}</small><small class="touch-hint">${e("Select a game","点按切换")}</small>
    </div>
    <div class="key-row" role="group" aria-label="${e("Select a game","选择游戏")}">
     ${at.map((o,r)=>`<button type="button" data-screen="${r}" aria-pressed="${X===r}" title="${o.title}" aria-label="${o.title}" aria-keyshortcuts="${r+1}" aria-controls="design-story" style="--tone:${zt[r].color}"><span><svg viewBox="0 0 48 48" aria-hidden="true">${Jt(r)}</svg><small>${Ke(r)}</small></span></button>`).join("")}
    </div>
  </section>
  <div class="directory" id="design-story" aria-live="polite" aria-atomic="true">${be(t)}</div>
 </div>`}function Je(t,e){const a=t.querySelector(".bio"),o=[...a.querySelectorAll("[data-screen]")],r=a.querySelector("[data-display]"),i=a.querySelector(".directory"),d=a.querySelector(".crt-flick");function g(s){const l=(s+o.length)%o.length;if(l!==X){X=l;for(const[c,y]of o.entries())y.setAttribute("aria-pressed",String(c===X));r.innerHTML=ve(X),i.innerHTML=be(e),matchMedia("(prefers-reduced-motion: reduce)").matches||(d.animate([{opacity:.72},{opacity:0}],{duration:235,easing:"ease-out"}),i.animate([{opacity:.2,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:230,easing:"ease-out"}))}}o.forEach((s,l)=>s.addEventListener("click",()=>g(l))),a.querySelector("[data-next-screen]").addEventListener("click",()=>g(X+1));function m(s){s.altKey||s.ctrlKey||s.metaKey||s.isComposing||(s.key==="ArrowRight"||s.key==="ArrowLeft"?(s.preventDefault(),g(X+(s.key==="ArrowRight"?1:-1)),o.includes(document.activeElement)&&o[X].focus({preventScroll:!0})):/^[1-4]$/.test(s.key)&&g(Number(s.key)-1))}return document.addEventListener("keydown",m),()=>document.removeEventListener("keydown",m)}const ta="M320 104A165 92 0 1 0 320 250A165 92 0 1 0 320 104Z",Nt="#fc5519",xt="#232722",ea=[[88,148,.86],[115,127,1.22],[146,119,.68],[211,96,.93],[237,96,.64],[382,110,.94],[486,106,1.12],[515,119,.94],[542,144,1.31],[562,163,.56],[110,238,.73],[138,250,1.05],[161,255,.66],[255,258,.72],[388,264,.66],[474,258,1.04],[503,249,1.21],[523,237,.71]];function he(t,e,a){return`<g data-piece="${t}">
    <rect x="-40" y="-72" width="80" height="86" fill="transparent"/>
    <ellipse data-shadow rx="29" ry="9" fill="#1a2e2d" fill-opacity=".2"/>
    <g data-body>
      <g transform="scale(${t==="me"?1:-1} 1)" stroke="${xt}" stroke-width="2.2" stroke-linejoin="round">
        <path d="M-6-15l-7 13h10l5-10 7 11h10L8-19Z" fill="${xt}"/>
        <path d="m-10-34-13 28 15-4 6 3 8-4 12 2-6-23Z" fill="${e}"/>
        <path d="M-8-33 -16-13 -6-16 0-12 8-17 14-12 11-30Z" stroke="none" fill="${a}"/>
        <path d="M-11-32q-19 1-29-11l6 11-4 5q15 7 26 3" fill="${e}"/>
        <path d="M-20-38Q-18-60 0-60Q18-60 19-37L13-28H-10Z" fill="${e}"/>
        <path d="M-15-43Q-14-54 0-56" fill="none" stroke="#fff" stroke-opacity=".55" stroke-linecap="round" stroke-width="3"/>
        <path d="M-4-45 21-44 19-35-3-35Z" fill="${t==="me"?xt:"#faf7eb"}"/>
        <path d="M10-43v5" stroke="${t==="me"?"#fff":xt}" stroke-width="3"/>
        <path d="M12-21 44-37 40-28 14-16Z" fill="#fffef5"/>
        <path d="M12-26l7 15" stroke-width="4"/>
        <circle cx="11" cy="-19" r="5" fill="${e}"/>
      </g>
    </g>
  </g>`}function aa(){return`<defs>
    <path id="court-shape" d="${ta}"/>
    <pattern id="court-grid" width="44" height="24" patternUnits="userSpaceOnUse">
      <path d="M0 12 22 0 44 12 22 24Z" fill="none" stroke="#6c816b" stroke-width="1" opacity=".22"/>
    </pattern>
    <g id="fir">
      <ellipse cx="-6" cy="-2" rx="15" ry="4" fill="#233d30" opacity=".16"/>
      <path d="M0 0V-19" stroke="#515647" stroke-width="5"/>
      <path d="M0-44-14-14 0-9 14-14Z" fill="#617b66" stroke="#445c51" stroke-width="1.25"/>
      <path d="M0-44 0-9 14-14Z" fill="#344e41"/>
      <path d="M0-44-14-14-4-19Z" fill="#94aa79"/>
      <path d="M0-45-10-24 0-20 10-24Z" fill="#8b9f75"/>
      <path d="M0-45V-20L10-24Z" fill="#516c5a"/>
    </g>
    <g id="pillar" stroke="#51574d" stroke-width="1.3" stroke-linejoin="round">
      <path d="M-34 0-11 9 15 6-6-9Z" fill="#253b2b" opacity=".14" stroke="none"/>
      <path d="M-18-26 2-20 21-27 21-1 2 6-18 0Z" fill="#8e9485"/>
      <path d="M2-20 21-27V-1L2 6Z" fill="#626c61"/>
      <path d="M-18-26 2-34 21-27 2-20Z" fill="#e5e6d5"/>
      <path d="M-12-16 2-11 15-16 13-42 3-47-10-43Z" fill="#a3a99a"/>
      <path d="M-10-43 3-38 13-42 3-47Z" fill="#ecebdd"/>
      <path d="M2-11 3-38 13-42 15-16Z" fill="#747e72"/>
    </g>
  </defs>
  <g stroke-linejoin="round">
    <use href="#court-shape" transform="translate(-5 28)" fill="#565944" opacity=".085"/>
    <use href="#court-shape" transform="translate(0 15)" fill="#62755e" stroke="#394d3c" stroke-width="2"/>
    <use href="#court-shape" transform="translate(0 6)" fill="#99a88a" stroke="#465845" stroke-width="1.2"/>
    <use href="#court-shape" fill="#d2ddbd" stroke="#344e41" stroke-width="2"/>
    <use href="#court-shape" fill="url(#court-grid)"/>
    <use href="#court-shape" fill="none" stroke="#fafdf1" stroke-width="2.5" transform="translate(9.6 7.08) scale(.97 .96)"/>
    <path d="M326 111c86 60 69 100 0 134M314 111c-86 60-69 100 0 134" stroke="#657f64" stroke-width="1.5" opacity=".5" stroke-dasharray="5 5" fill="none"/>
    <path d="M110 184H558" stroke="#f2f0df" stroke-width="23" stroke-dasharray="26 2" opacity=".74"/>
    <path d="M96 184H558" stroke="#778673" fill="none" stroke-width="1.4" stroke-dasharray="4 7"/>
    ${ea.map(([t,e,a])=>`<use href="#fir" transform="translate(${t} ${e}) scale(${a})"/>`).join("")}
    <use href="#pillar" x="186" y="124"/><use href="#pillar" x="457" y="239"/>
  </g>`}function oa({art:t,controls:e,t:a,say:o,signal:r,reduced:i}){t.innerHTML=`<svg viewBox="0 0 640 324" xmlns="http://www.w3.org/2000/svg">
   ${aa()}
   <g font-family="var(--mono)" font-weight="500" fill="${xt}" font-size="22">
     <text x="22" y="39">BURNOUT</text>
     ${[0,1,2].map(z=>`<path data-meter stroke="${xt}" stroke-width="1.75" d="M${132+z*29} 38l5-17h22l-5 17Z"/>`).join("")}
     <text data-status x="616" y="39" text-anchor="end"></text>
   </g>
   <path data-path fill="none" stroke="#ba4318" stroke-linecap="round" stroke-width="3" stroke-dasharray="5 7"/>
   <path data-tip stroke="#b84214" stroke-width="3" fill="none" d="M-14 -6 0 0-9 11"/>
   ${he("me",Nt,"#c6430d")}${he("rival","#414843","#222721")}
   <g data-burst stroke-width="5" stroke-linecap="round" stroke="${Nt}">
     <path d="M0-17v-17M-10-12-25-29M13-9l20-10M14 6l18 12M-13 1l-12 3"/>
   </g>
  </svg>`;const d=z=>t.querySelector(`[data-${z}]`),g=d("piece=me"),m=d("piece=rival"),s=d("burst"),l=Array.from(t.querySelectorAll("[data-meter]")),c=d("status"),y=d("path"),v=d("tip");e.innerHTML=`<button type="button" data-act="hit" data-primary>${a("Strike","出手")}</button>
    <button type="button" data-act="counter">${a("If I miss?","打空会怎样？")}</button>
    <button type="button" data-act="retreat">${a("Retreat","回撤")}</button>`;const[L,H,V]=Array.from(e.querySelectorAll("button")),M=[258,339,451,595];let p=0,u=164,$=!1,b=0,w;const k=(z,I,Q=0,C=0,j=0,it=!1)=>{z.setAttribute("transform",`translate(${I} 184) scale(${it?-1:1} 1)`),z.querySelector("[data-body]").setAttribute("transform",`translate(0 ${j*75-Q}) rotate(${C} 0 -25)`),z.querySelector("[data-shadow]").setAttribute("opacity",String((1-j)*(1-Q/100)))};function T(){cancelAnimationFrame(b),w?.(),w=void 0}const E=z=>{l.forEach((C,j)=>C.setAttribute("fill",j<p?Nt:"none"));const I=M[p+1],Q=!$&&!!I;if(y.style.visibility=v.style.visibility=Q?"visible":"hidden",Q){const C=M[p]+23,j=I-4;y.setAttribute("d",`M${C} 146Q${(C+j)/2} ${90-p*10} ${j} 169`),v.setAttribute("transform",`translate(${j} 169) rotate(70)`)}L.textContent=$?a("Try again","再试一次"):p===0?a("Strike","出手"):a("Chase & hit","追击"),H.disabled=$,V.disabled=$||u===164,m.style.cursor=$?"auto":"pointer",o(z)};function q(){T(),u=164,p=0,$=!1,k(g,u),k(m,M[p]),s.setAttribute("opacity","0"),c.textContent=a("IN PLAY","场内"),E(a("You’re in orange. Tap your rival to strike. How far will the next hit send them?","你控制橙色角色。点对手出手，接着追击。下一击能把对手打出多远？"))}function A(z){if(T(),$){q();return}const I=u,Q=M[p],C=z==="counter",j=z==="retreat",it=C?Q:Q-65,ot=C&&p===2;!C&&!j&&p++,$=C||p===3;const R=144;u=j?164:C?Q+R:it;const B=C?Q-60:M[p],U=p===3,G=()=>{k(g,u,0,ot?-58:0,+ot,C),k(m,B,0,U?58:0,+U,C),s.setAttribute("opacity","0"),c.textContent=ot?a("YOU’RE OUT","自己出界"):U?a("RING-OUT","对手出界"):j?a("SAFE","安全撤回"):C?a("COUNTER","遭到反击"):a("HIT ","命中 × ")+p,E(j?a("You kept your distance. Your rival’s BURNOUT stays high, but closing the gap takes another rush.","你给自己留出了退路。对手的 BURNOUT 没有降低，但想再出手就得重新贴近。"):ot?a("They slipped behind you. This close to the edge, one counter sent you out instead.","对手绕到了你的身后。追得太靠边，一次反击就让你自己出了场。"):C?a("They slipped past your swing. You survived the counter. Try missing after two hits near the rim.","对手闪到身后反击，你离边界还远。试试连中两次再打空，结果会一样吗？"):U?a("The third hit cleared the rim. Now try two hits and a miss to see the cost of chasing.","第三击把对手送出了场。再试一次，连中两次后打空，看看追击要冒多大风险。"):p===2?a("One more hit could finish it. If they dodge past you, the rim is close behind.","再中一击就能让对手出界。要是对手闪到身后反击，你离边界也不远了。"):a("BURNOUT rose. The dashed arc shows the next hit. Chase to try it or back off to keep your distance.","对手的 BURNOUT 上升了。虚线预示下一击的距离，试试追击或回撤。"))};if(i.matches){G();return}w=G;const ut=performance.now();y.style.visibility=v.style.visibility="hidden";function gt(mt){const Tt=Math.max(0,Math.min(1,(mt-ut)/(j?450:835)));if(Tt===1){T();return}const _=1-(1-Math.min(1,Tt/(j?1:.37)))**2,F=Math.max(0,(Tt-.37)/.63),lt=1-(1-F)**2,Lt=Math.sin(F*Math.PI)*(C?63:41+9*p),It=I+(it-I)*_,Ee=Math.sin(Math.min(F*3,1)*Math.PI),Pt=Math.max(0,(F-.64)/.36)**2,le=C&&_>.77;j?k(g,I+(u-I)*_,Math.sin(_*Math.PI)*13):(k(g,It+(C?lt*R:0),C?Lt:0,C?-Pt*(ot?58:0)-Lt*.55:_*(1-lt)*16,ot?Pt:0,le),k(m,C?Q-60*_:Q+lt*(B-Q),C?Math.sin(_*Math.PI)*34:Lt,C?14*_*(1-lt):Math.sin(F*Math.PI)*50+(U?58*Pt:0),U?Pt:0,le),s.setAttribute("opacity",String(Ee)),s.setAttribute("transform",`translate(${Q-23} 156) scale(${.4+F*3})`)),b=requestAnimationFrame(gt)}b=requestAnimationFrame(gt)}return m.addEventListener("click",()=>{$||A("hit")},{signal:r}),L.addEventListener("click",()=>A("hit"),{signal:r}),H.addEventListener("click",()=>A("counter"),{signal:r}),V.addEventListener("click",()=>A("retreat"),{signal:r}),r.addEventListener("abort",()=>cancelAnimationFrame(b),{once:!0}),i.addEventListener("change",T,{signal:r}),q(),q}const bt="#232722",ft="#fc5519",nt="#f3f2eb",Rt=(t,e)=>Array.from({length:t},(a,o)=>e(o)).join("");function ht(t,e){return`M${-t} 260V${e+t*1.12} Q${-t} ${e+t*.44} 0 ${e} Q${t} ${e+t*.44} ${t} ${e+t*1.12}V260`}function Ft(t,e,a){return`<g transform="translate(${t})">
    <path d="${ht(e,a)}" fill="#deded3" stroke-width="2"/>
    <path d="${ht(e-5,a+6)}" stroke="#929589"/>
    <path d="${ht(e-10,a+12)}" fill="${nt}" stroke-width="2"/>
    <path d="${ht(e-15,a+18)}" stroke="#b7b7ac"/>
    ${[-1,1].map(o=>`<g transform="scale(${o} 1) translate(${e-5})">
      <path d="M-8 258v-15h3v-91h-4v-8H9v8H5v91h3v15" fill="#e1e0d6"/>
      <path d="M0 155v85M-8 248H8M-9 148H9" stroke="#909286"/>
    </g>`).join("")}
  </g>`}function ra(){return`<g transform="translate(129 178)">
    <circle r="55" fill="#e3e3d9" stroke-width="2"/>
    <circle r="50" fill="${nt}"/>
    ${Rt(24,t=>`<path d="M0 -50v${t%6?4:10}" stroke-width="${t%6?1:3}" transform="rotate(${t*15})"/>`)}
    <path d="M-9 -63H9L0 -50Z" fill="${ft}" stroke="none"/>
    <g data-wheel style="transform:rotate(-90deg)">
      <circle r="40" stroke-width="5"/>
      <circle r="34" stroke="#999b91"/>
      ${Rt(4,t=>`<path d="M0 0Q-26 -13 0 -33Q26 -13 0 0Z" transform="rotate(${t*90})" fill="${t===0?ft:"#dadbd0"}"/>`)}
      <path d="M0 0V-29M-8 -41H8" stroke="${ft}" stroke-width="6"/>
      <circle r="8" fill="${bt}"/><circle r="3" fill="${nt}"/>
    </g>
  </g>`}function na(){return`<g transform="translate(511 158)">
    <path d="M-25 68h50v6h-50zM-16 68Q-2 62 -3 48V-3h6v51Q2 62 16 68Z M0 -28L6 -15L0 -5L-6 -15Z" fill="${bt}"/>
    <path d="M-32 78h64M-54 1h108" stroke="#96998f" stroke-dasharray="4 4"/>
    <g data-beam style="transform:rotate(-14deg)">
      <path d="M-43 2V-3L-9 -6L0 -12L9 -6L43 -3V2L0 1Z" fill="${bt}"/>
      ${[-1,1].map(t=>`<g transform="translate(${t*40})">
        <g data-pan style="transform:rotate(14deg)">
          <path d="M-21 41L0 0L21 41Z" stroke-width="2"/>
          <path d="M-22 41h44q-5 12-22 12T-22 41" fill="${bt}"/>
          <circle r="3.5" fill="${nt}" stroke-width="2"/>
          <path ${t===1?'data-weight opacity="0"':""} d="M-9 40L-6 28H6L9 40Z" fill="${ft}" stroke="none"/>
        </g>
      </g>`).join("")}
      <circle r="7" fill="${nt}" stroke-width="3"/><circle r="3" fill="${bt}"/>
    </g>
  </g>`}function sa(){return`<g transform="translate(320)">
    <clipPath id="vigil-door"><path d="${ht(84,36)}Z"/></clipPath>
    <g clip-path="url(#vigil-door)">
      <path d="M-84 30H84V260H-84Z" fill="url(#vigil-light)" stroke="none"/>
      ${[67,48,31].map((t,e)=>`<path d="${ht(t,72+e*22)}" stroke="#ac8757" opacity=".6"/>`).join("")}
      <path d="M-85 260L0 188L85 260M-38 260L0 188L38 260M-40 217H40M-64 236H64" stroke="#b7894c" opacity=".55"/>
      ${[-1,1].map(t=>`<g transform="scale(${t} 1)">
        <g data-leaf>
          <path d="M0 23H88V261H0Z" fill="#e5e4db" stroke="none"/>
          ${Rt(6,e=>`<path d="M${e*15+1} 25V260" stroke-width="4"/>`)}
          <path d="M0 251 Q81 197 81 114 M0 205 Q70 166 70 79 M0 106L76 174L0 242" stroke-width="2"/>
          <path d="M0 248H88M0 256H88M0 108H88" stroke-width="5"/>
          <path d="M0 227H88M0 233H88M0 114H88" stroke-width="2"/>
        </g>
      </g>`).join("")}
    </g>
    <path d="M0 31V67" stroke-width="3"/>
    <path d="M-13 74L0 59L13 74L8 92L0 100L-8 92Z" fill="${ft}" stroke-width="3"/>
    <path d="M-16 73H16M-10 92H10" stroke-width="4"/>
    <path d="M0 77V88" stroke="#fff3cf" stroke-width="4"/>
    <g transform="translate(0 168)">
      <g data-echo>
        <circle r="46" fill="${nt}" stroke-width="2"/>
        <circle r="41" fill="${bt}"/>
        ${[15,31,47,25,11].map((t,e)=>`<path data-tone d="M0 ${-t/2}v${t}" transform="translate(${(e-2)*11})" stroke="${nt}" stroke-linecap="round" stroke-width="6"/>`).join("")}
        <circle data-ripple r="43" stroke="${ft}" stroke-width="3" opacity="0"/>
      </g>
    </g>
  </g>`}const ia=`<svg viewBox="0 0 640 324" aria-hidden="true" fill="none" stroke="${bt}" stroke-width="1.4">
  <defs>
    <radialGradient id="vigil-light" cx=".5" cy=".66" r=".62">
      <stop stop-color="#fffbcb"/><stop offset="1" stop-color="#fba450"/>
    </radialGradient>
  </defs>
  <g stroke="#a5a69b" stroke-width="1">
    <path d="M16 144H624M16 252H624M129 35V262M511 35V262M320 7V303" stroke-dasharray="6 5"/>
    ${[129,511].map(t=>`<path d="${ht(97,42)}" transform="translate(${t})"/>`).join("")}
    <path d="${ht(108,9)}" transform="translate(320)"/>
  </g>
  ${Ft(129,86,56)}${Ft(511,86,56)}${Ft(320,100,17)}
  ${[129,511].map(t=>`<g transform="translate(${t} 93)">
    <circle r="14" stroke="#96998f"/>
    ${Rt(4,e=>`<ellipse cx="0" cy="-6" rx="4" ry="6" transform="rotate(${e*90})"/>`)}
  </g>`).join("")}
  ${ra()}${sa()}${na()}
  <path d="M25 260H615" stroke-width="3"/>
  <path d="M36 266H604M129 267V290H511V267M320 260V290" stroke="#999b91"/>
  ${[129,320,511].map(t=>`<g transform="translate(${t} 290)">
    <circle r="15" fill="${nt}" stroke-width="2"/>
    <path d="M0 -8L8 0L0 8L-8 0Z" fill="#d1d2c9" stroke="none"/>
    <g data-seal opacity="0"><circle r="15" stroke="none" fill="${ft}"/><path d="M-7 0L-2 5L8 -6" stroke="#fff" stroke-width="4"/></g>
  </g>`).join("")}
</svg>`;function la({art:t,controls:e,say:a,t:o,signal:r,reduced:i}){const d=[["align",o("Align","对齐"),o("The ring locks in place. Its seal stays lit while you explore another floor.","圆环已对齐。离开地面层去探索时，这道封印会保留进度。")],["echo",o("Echo","回声"),o("The gallery echoes back the sequence. That seal holds even after you leave the gallery.","回廊传来相同顺序的回声。剩下的机关可以留到下次再解。")],["balance",o("Balance","配平"),o("The scales settle. The crypt keeps your progress when you take the shortcut upstairs.","天平回到水平。沿近路上楼后，墓室的解谜进度依然保留。")]];e.innerHTML=d.map(([M,p])=>`<button type="button" data-act="${M}">${p}</button>`).join("");const g=[...e.querySelectorAll("button")],m=new Set,s=M=>t.querySelector(`[data-${M}]`),l=M=>t.querySelectorAll(`[data-${M}]`);function c(M,p,u=670,$=0){M.getAnimations().forEach(b=>b.cancel()),i.matches||M.animate(p,{duration:u,delay:$,easing:"cubic-bezier(.19,.74,.3,1)",fill:"backwards"})}function y(M,p){M.style.transform="rotate(0deg)",c(M,[{transform:`rotate(${p}deg)`},{transform:"rotate(0deg)"}])}function v(M){if(m.has(M))return;m.add(M),g[M].setAttribute("aria-pressed","true"),M===0&&y(s("wheel"),-90),M===1&&(l("tone").forEach((u,$)=>{u.setAttribute("stroke","#ff7945"),c(u,[{stroke:nt},{stroke:ft,strokeWidth:10},{stroke:"#ff7945"}],300,$*92)}),c(s("ripple"),[{opacity:1,transform:"scale(.82)"},{opacity:0,transform:"scale(1.62)"}],700)),M===2&&(s("weight").setAttribute("opacity","1"),c(s("weight"),[{opacity:0,transform:"translateY(-32px)"},{opacity:1,transform:"translateY(0)"}],260),y(s("beam"),-14),l("pan").forEach(u=>y(u,14)));const p=l("seal")[M];if(p.setAttribute("opacity","1"),c(p,[{opacity:0,transform:"scale(.3)"},{opacity:1,transform:"scale(1)"}],360,260),m.size<3){a(`${m.size} / 3 · ${d[M][2]}`);return}s("echo").setAttribute("opacity","0"),c(s("echo"),[{opacity:1},{opacity:0}],260,680),l("leaf").forEach(u=>{u.style.transform="translateX(90px)",c(u,[{transform:"translateX(0)"},{transform:"translateX(90px)"}],990,780)}),a(o("3 / 3 · The gate opens. Each seal stays lit, so you can explore the floors in any order.","3 / 3 · 铁门开启。三处机关各自保存进度，探索楼层的顺序由你决定。"))}function L(M){const p=t.getBoundingClientRect();return Math.min(2,Math.max(0,Math.floor(3*(M-p.left)/p.width)))}t.addEventListener("pointermove",M=>{t.style.cursor=m.has(L(M.clientX))?"auto":"pointer"},{signal:r}),t.addEventListener("click",M=>{v(L(M.clientX)),t.style.cursor="auto"},{signal:r});const H=()=>t.getAnimations({subtree:!0}).forEach(M=>M.cancel());i.addEventListener("change",H,{signal:r});function V(){H(),m.clear(),t.innerHTML=ia,g.forEach(M=>M.setAttribute("aria-pressed","false")),a(o("Tap the three mechanisms in any order. Each one lights a seal beneath the gate.","点击三处机关，顺序由你决定。点亮下方三道封印，就能打开铁门。"))}return g.forEach((M,p)=>M.addEventListener("click",()=>v(p),{signal:r})),r.addEventListener("abort",H,{once:!0}),V(),V}const Vt=[[-146,180,-14],[0,212,13],[146,180,12],[-34,180,18],[180,212,-7],[34,180,-18]],tt="#232722",dt="#fc5519";function ca(t){const[e,a,o]=Vt[t],r=a-11,i=t%2?-1:1,d=t%3===0?"M-29 3Q-8 -6 24 -4M-23 -4Q-33 -24 -5 -21T15 -9Q16 0 -9 -1T-24 -13":t%3===1?"M-28 -20L0 -3M-6 -25L-25 0M3 -7L12 0L29 -22":"M-20 -13L-8 2L23 -22M-21 9Q-3 13 19 5",g=`M0 0 Q76 46 ${r} 0`;return`<g data-link="${t}" transform="rotate(${e})">
    <g transform="scale(1 ${i})">
      <g data-thread fill="none" stroke="${tt}">
        <path d="M0 -7 Q76 47 ${r} -3 L${r} 3 Q82 54 0 7" fill="${tt}"/>
        <path d="M7 -11 Q92 57 ${r} 7M7 16 Q80 41 ${r} -7" stroke-width="1.6"/>
        <path d="M57 26 Q92 36 ${r-19} 16" stroke-dasharray="15 3 4 6"/>
        <path data-colour d="${g}" pathLength="1" stroke="${dt}" stroke-width="10" stroke-dasharray="1" stroke-dashoffset="1"/>
        <g data-sight transform="translate(${a/2+4} 23)" stroke="${dt}" stroke-width="3">
          <circle r="18" stroke-dasharray="27 6 20 8 27 5 15 5"/>
          <path d="M-1 -33L-7 -43H5Z" fill="${dt}"/>
        </g>
      </g>
      <g transform="translate(${a/2+4} 23)">
        <path data-slash opacity="0" d="M-37 77Q-11 4 5 -12L44 -65L15 -9L-30 68L-7 8Z" fill="${dt}"/>
        <path data-spill opacity="0" fill="${tt}" d="M-34 6Q-8 0 -21 -32L-3 -17L1 -38Q3 -6 36 -21L19 -2L36 12Q12 9 12 36L-2 17L-15 29L-13 10ZM-39 -19a5 5 0 1 1 0 1ZM31 30a4 4 0 1 1 0 1ZM25 -37a3 3 0 1 1 0 1Z"/>
      </g>
    </g>
    <g transform="translate(${a} 0)">
      <g data-piece>
        <path d="M-52 -3L6 -48L69 -13L34 -5L19 41Z" fill="${tt}"/>
        <path d="M6 -48L69 -13L29 -16L-52 -3Z" fill="url(#pw-shade)"/>
        <path d="M68 0L87 -9L78 6ZM41 16L65 8L51 24Z" stroke="${tt}" fill="#fbfaf3"/>
      </g>
      <g transform="rotate(${o-e})">
        <g data-piece stroke="${tt}" stroke-width="1.8" stroke-linejoin="round">
          <path d="M-59 -20L29 -34L57 15L-36 42L-40 26L-48 24Z" fill="#b6b6a9"/>
          <path d="M-47 -31L19 -32L44 -9L37 22L24 19L22 24L16 21L8 27L-14 24L-19 28L-34 28Z" fill="#fffdf3"/>
          <path d="M-36 -20H9M-34 -14H12M-32 -8H-4M-29 -2H30M-28 5H22" stroke-width="2.3" stroke="#b3b4a9"/>
          <path d="M19 -32L44 -9L17 -11Z" fill="#cacbc0"/>
          <path d="${d}" stroke="#d44818" stroke-width="3.1" fill="none"/>
        </g>
        <g data-piece stroke="${tt}" stroke-linejoin="round" stroke-width="1.6">
          <path d="M-60 10L-17 20L53 6L12 42L-32 29Z" fill="#f8f7ef"/>
          <path d="M-17 20L53 6L12 42Z" fill="url(#pw-shade)"/>
          <path d="M-30 22L6 35L44 11" fill="none"/>
        </g>
      </g>
    </g>
  </g>`}const Xt=(t,e)=>Array.from({length:t},(a,o)=>e(o)).join(""),ha=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 324" aria-hidden="true">
  <defs><pattern id="pw-shade" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
    <rect width="5" height="5" fill="#dadad0"/><path d="M0 0V5" stroke="#7f8178" stroke-width="2"/>
  </pattern></defs>
  <g transform="translate(320 162) scale(.946)">
    <g fill="none" stroke="#b7b7aa">
      <circle r="132" stroke-dasharray="81 5 5 8"/>
      <circle r="139" stroke-dasharray="1 5" stroke-width="3"/>
      <path d="M-297 0H297M0 -122V122" stroke-dasharray="10 6"/>
    </g>
    ${Vt.map((t,e)=>ca(e)).join("")}
    <g data-bloom opacity="0">
      ${Xt(12,t=>`<g transform="rotate(${t*30})" stroke="${tt}" stroke-width="1.5">
        <path d="M30 0L68 -25L${t%2?132:114} 0L90 14L60 20Z" fill="#fffdf4"/>
        <path d="M30 0L${t%2?132:114} 0L90 14L60 20Z" fill="url(#pw-shade)"/>
        <path d="M32 0L98 -6L66 -16Z" stroke="none" fill="${dt}"/>
      </g>`)}
    </g>
    <g data-core fill="${tt}">
      <path d="M-49 -24Q-35 -54 -15 -50L-18 -56Q17 -50 34 -38L31 -43Q59 -20 51 3L56 0Q50 43 20 48L24 50Q-5 62 -28 46L-28 51Q-57 32 -51 5L-56 7Q-56 -9 -49 -24Z"/>
      <path d="M-41 -17Q-24 -56 23 -36Q-22 -51 -41 -17M22 36Q52 15 39 -22Q56 22 22 36" fill="#909286"/>
      <circle r="26" stroke="${dt}" stroke-width="4" stroke-dasharray="94 5 49 4"/>
      <path data-seed d="M0 -16L8 0L0 16L-8 0Z" fill="${dt}"/>
      ${Xt(17,t=>`<circle transform="rotate(${t*137})" cx="${57+t%5*4}" cy="1" r="${1.5+t%4}"/>`)}
    </g>
    ${Xt(6,t=>`<path data-tally transform="translate(${(t-2.5)*21+(t>2?6:-6)} 143)" d="M-7 0L0 -7L7 0L0 7Z" stroke="${tt}" stroke-width="1.6"/>`)}
  </g>
</svg>`;function da({art:t,controls:e,say:a,t:o,signal:r,reduced:i}){e.innerHTML=`<button data-act="paint">${o("Paint","上色")}</button>
    <button data-act="cut">${o("Cut","挥切")}</button>
    <button data-act="ink">${o("Ink hit","遭遇墨弹")}</button>`;const[d,g,m]=e.querySelectorAll("button");let s=0,l=!1;const c=(p,u,$=440)=>{i.matches||p.animate(u,{duration:$,easing:"cubic-bezier(.2,.7,.3,1)"})},y=()=>t.querySelector(`[data-link="${s}"]`);function v(){const p=s===Vt.length;d.toggleAttribute("data-primary",!p&&!l),g.toggleAttribute("data-primary",l),t.style.cursor=p?"auto":"crosshair",d.disabled=p||l,g.disabled=!l,m.disabled=p,t.querySelectorAll("[data-link]").forEach((u,$)=>{u.setAttribute("opacity",$>=3&&s<3?"0.57":"1"),u.querySelector("[data-sight]").setAttribute("opacity",$===s?"1":"0")}),t.querySelectorAll("[data-tally]").forEach((u,$)=>{u.setAttribute("fill",$<s?dt:"#f1f0e9")})}function L(){s=0,l=!1,t.innerHTML=ha,v(),a(o("Tap the marked strand to paint it. Swipe across it to cut the thread and release the paper.","点橙色圈内的墨线上色，再横划切断它，看看哪片纸甲会脱落。"))}function H(p){const u=y(),$=u.querySelector("[data-colour]");if(p==="paint")l=!0,$.setAttribute("stroke-dashoffset","0"),c($,[{strokeDashoffset:"1"},{strokeDashoffset:"0"}]),a(o("Swipe across the orange strand, or try an ink hit first. Which part of your work survives?","现在可以横划切断墨线。也可以先挨一发墨弹，看看哪些进度能留下。"));else if(p==="ink")c(u.querySelector("[data-spill]"),[{opacity:1,transform:"scale(.15)"},{opacity:1,offset:.28},{opacity:0,transform:"scale(1.8)"}],680),$.getAnimations().forEach(b=>b.cancel()),$.setAttribute("stroke-dashoffset","1"),l&&c($,[{strokeDashoffset:"0"},{strokeDashoffset:"1"}]),a(l?o("The ink washed off your paint. Every cut still holds. Paint the strand again.","墨弹洗掉了刚涂的颜色，切断的线却不会接回去。重新给这条线上色。"):o("No wet paint to lose. A hit can only undo the stroke you’re working on.","这次没有颜色被洗掉。墨弹只能抹去你还没完成的那一笔。")),l=!1;else{c(u.querySelector("[data-slash]"),[{opacity:1,transform:"translate(-22px,40px)"},{opacity:1,offset:.35},{opacity:0,transform:"translate(20px,-50px)"}]);const b=u.querySelector("[data-thread]");if(b.setAttribute("opacity","0"),c(b,[{opacity:1},{opacity:0,transform:"scale(.18,1.2)"}],260),u.querySelectorAll("[data-piece]").forEach((w,k)=>{w.setAttribute("opacity","0"),c(w,[{opacity:1},{opacity:.92,offset:.46},{opacity:0,transform:`translate(${[85,64,-65][k]}px,${[-58,84,69][k]}px) rotate(${k%2?57:-70}deg)`}],650)}),l=!1,s++,s===6){const w=t.querySelector("[data-bloom]");w.setAttribute("opacity","1"),c(w,[{opacity:0,transform:"scale(.2) rotate(-61deg)"},{opacity:1,transform:"scale(1) rotate(0deg)"}],1e3),a(o("All six strands are gone. The core unfolds, still intact. That’s where I chose to end the fight.","六条墨线都断了。核心舒展开来，依然完好。我把战斗的终点定在了这一刻。"))}else a(s===2?o("Two cuts. Follow the ink from the core to see which piece of armour will fall next.","已切断两条。从核心沿墨线往外看，猜猜下一片脱落的纸甲是哪一片。"):s===3?o("The first layer falls away. Three more strands to cut. An ink hit can’t bring the armour back.","第一层纸甲已经散落，墨弹也无法让它复原。接下来还有三条线。"):s===5?o("One strand left. Watch the core as you make the last cut.","只剩一条线了。挥出最后一刀时，留意核心的变化。"):o(`${s} of 6 cut. This paper stays off, even if the next stroke washes away. Paint the next strand.`,`已切断 ${s} / 6 条。即使下一笔被洗掉，这片纸甲也不会回来。给下一条线上色。`))}v()}for(const p of[d,g,m])p.addEventListener("click",()=>{if(p.disabled)return;const u=document.activeElement===p&&p.matches(":focus-visible");H(p.dataset.act),u&&p.disabled&&s<6&&(l?g:d).focus({preventScroll:!0})},{signal:r});let V;t.style.touchAction="pan-y pinch-zoom",t.addEventListener("pointerdown",p=>{s===Vt.length||p.button!==0||!p.isPrimary||(t.setPointerCapture(p.pointerId),V={id:p.pointerId,x:p.clientX,y:p.clientY,target:y(),wet:l})},{signal:r}),t.addEventListener("lostpointercapture",()=>{V=void 0},{signal:r}),t.addEventListener("pointerup",p=>{if(!V||V.id!==p.pointerId||s===Vt.length||V.target!==y()||V.wet!==l)return;const{x:u,y:$}=V;V=void 0;const b=y().querySelector("[data-sight] circle").getBoundingClientRect(),w=p.clientX-u,k=p.clientY-$,T=b.left+b.width/2-u,E=b.top+b.height/2-$,q=Math.max(0,Math.min(1,(T*w+E*k)/(w*w+k*k||1)));Math.hypot(T-q*w,E-q*k)<Math.max(24,b.width*1.05)&&H(l?"cut":"paint")},{signal:r});const M=()=>t.getAnimations({subtree:!0}).forEach(p=>p.cancel());return i.addEventListener("change",M,{signal:r}),r.addEventListener("abort",M,{once:!0}),L(),L}const Qt=[[-3.8,-11.3],[-2,-12.2],[-.8,-10.8],[.44,-11.3],[2.8,-12.5],[3.98,-11.1],[-3.3,-4.7],[-2.52,-3.6],[-.28,-5.2],[.94,-3.7],[1.99,-5.1],[3.58,-3.6],[-4,3.3],[-1.65,4.5],[-.5,3.4],[1.32,4.1],[2.41,3.1],[3.22,5.4],[-3,11.2],[-1.95,10.4],[-1.04,12.5],[.24,11.7],[1.76,10.9],[4.15,12.4]],fa=[[-3.69,6.5],[4.14,.25]],D="#232722",yt="#fc5519",$e="#427975",vt="#fff9e8";function pa(t){const e=[yt,$e,vt,D,"#d3a24c","#829c94",vt,yt,D][t%9],a=["#dfa175","#bb7851","#efbb8e","#986244","#e3ac80"][t%5],o=t%4===1||t%4===0;return`<g data-front transform="scale(${t%3===0?-1:1} 1)" stroke="${D}" stroke-width="1.2" stroke-linejoin="round">
    <path d="M-11 -40L-9 -4H-17M10 -40L14 -4H8" fill="none" stroke-linecap="round" stroke-width="7"/>
    <path d="M-15 -58L-25 -31M15 -58${t%5===2?"l14 -9 -5 -18":"l9 25"}" stroke="${a}" stroke-width="7" stroke-linecap="round" fill="none"/>
    <path d="M-16 -45H16L20 -29H4L0 -36L-3 -29H-18Z" fill="${e===D?vt:D}"/>
    <path d="M-9 -75L-18 -70L-25 -55L-17 -52L-16 -42H17L16 -55L24 -56L19 -68L9 -75Z" fill="${e}"/>
    ${t%3===2?'<path d="M-16 -63h32M-16 -55H16" stroke="#f7f6ed" stroke-width="4"/>':""}
    <path d="M-7 -82V-73Q0 -66 6 -73L5 -82" fill="${a}" stroke="none"/>
    <circle cy="-86" r="12" fill="${a}"/>
    <path d="M-12 -86q-4 -13 11 -14Q17 -99 11 -82L6 -85L3 -92Z" fill="${D}"/>
    ${o?`<path d="M-17 -92L-10 -96Q-8 -107 3 -105Q12 -104 13 -92L17 -89L-17 -90Z" fill="${t%4===1?vt:yt}"/>`:'<path d="M-12 -86H1" stroke-width="4"/>'}
    </g>
    <g data-top opacity="0" stroke="${D}" stroke-width="2">
      <g transform="rotate(${t*41%165-82})">
        <path d="M-10 4v17m20 -17v15" stroke-width="8" stroke-linecap="round"/>
        <path d="M-21 0l-4 11m46 -11 4 13" stroke="${a}" stroke-width="7" stroke-linecap="round"/>
        <ellipse rx="26" ry="15" fill="${e}"/>
        <circle r="12" fill="${a}"/>
        <circle cy="-4" r="12" fill="${o?t%4?vt:yt:D}"/>
        ${o?`<path d="M-11 2q11 5 22 0v8q-10 7 -22 0Z" fill="${t%4?vt:yt}"/>`:""}
      </g>
    </g>`}function ua(t){return`<path d="M0 0V-103" stroke="${D}" stroke-width="3"/>
    <g transform="translate(0 -103)">
      <g data-canopy stroke="${D}" stroke-width="1.2">
        ${Array.from({length:10},(e,a)=>`<path transform="rotate(${36*a})" d="M0 0L-22 -67Q0 -57 22 -67Z" fill="${a%2?vt:t}"/>`).join("")}
        <circle r="4" fill="${D}"/>
      </g>
    </g>`}const jt=[[0,.068,59,135,224],[Math.PI/2,.445,19.8,39,189],[Math.PI/2,1.31,20.4,110,179]];function ga({art:t,controls:e,t:a,say:o,reduced:r,signal:i}){const d=[["telephoto",a("Telephoto","长焦"),a("The rows overlap. Swipe left or switch cameras to see what the headline leaves out.","前后几排游客叠在了一起。向左滑动或切换机位，看看标题隐去了什么。")],["side",a("Side view","侧面广角"),a("From the side, empty sand separates each group. Would you still run that headline?","侧面露出了人群之间的空地。你还会用这条标题吗？")],["overhead",a("Overhead","俯拍"),a("All 24 people are in the same places. Your readers see only the angle you publish.","24 位游客的位置始终没变。读者只能看见你决定发布的那个角度。")]];e.innerHTML=d.map(([b,w])=>`<button type="button" data-act="${b}">${w}</button>`).join("");const g=Array.from(e.querySelectorAll("button")),m=a("“No room on the beach”","「海滩已挤得水泄不通」");t.removeAttribute("aria-hidden"),t.innerHTML=`<svg viewBox="0 0 640 324" aria-label="${m}" role="img" overflow="hidden">
    <defs>
      <pattern id="shore-grain" patternUnits="userSpaceOnUse" width="43" height="36">
        <path d="M3 8h2m22 8h4m-17 8h2m23 8h1" stroke="#b99a67" stroke-width="1.5" opacity=".47"/>
      </pattern>
    </defs>
    <path fill="#ede0c2" d="M0 0h640v324H0z"/>
    <path fill="url(#shore-grain)" d="M0 0h640v324H0z"/>
    <g data-water>
      <path fill="#e1c99f"/>
      <path fill="#aecbc4" stroke="#fff9e8" stroke-width="4"/>
      <path fill="#8db9b8"/>
      <path fill="none" stroke="#e2efe3" stroke-dasharray="26 10 8 22" stroke-width="2.5"/>
      <path fill="none" stroke="#e2efe3" stroke-dasharray="34 40 12 41" stroke-width="2"/>
    </g>
    <g data-sky><path fill="#dddeda" d="M0 0H640V78H0Z"/>
      <path d="M0 78H640" stroke="#acae9e"/>
      <path d="M72 48q6 -3 12 2q4 -9 13 -7M105 57q5 -4 10 -1q4 -6 10 -4M516 46q6 -2 11 3q7 -9 16 -7" fill="none" stroke="${D}" stroke-width="2"/></g>
    <g data-shade fill="#524833" opacity=".23"></g>
    <g data-actors></g>
    <path d="M17 44V17H44M596 17H623V44M623 280V307H596M44 307H17V280" fill="none" stroke="${D}" stroke-width="3"/>
    <rect x="135" y="12" width="370" height="46" fill="#faf8ef" />
    <path d="M135 12V58" stroke="${yt}" stroke-width="6"/>
    <text x="320" y="45" text-anchor="middle" font-family="Georgia,Microsoft YaHei,serif" font-weight="bold" font-size="28" fill="${D}">${m}</text>
  </svg>`;const s=t.querySelector("[data-actors]"),l=t.querySelector("[data-shade]"),c=Array.from(t.querySelectorAll("[data-water] path")),y=t.querySelector("[data-sky]"),v=[...Qt,...fa].map(([b,w],k)=>{const T=k>=Qt.length,E=document.createElementNS("http://www.w3.org/2000/svg","g");E.innerHTML=T?ua(k===Qt.length?yt:$e):pa(k),s.append(E);const q=document.createElementNS(E.namespaceURI,"ellipse");return q.setAttribute("rx",T?"64":"48"),q.setAttribute("ry",T?"50":"12"),l.append(q),{x:b,y:w,el:E,shadow:q,canopy:E.querySelector("[data-canopy]"),front:E.querySelector("[data-front]"),top:E.querySelector("[data-top]"),height:T?1:[1,.88,.96,1.04,.91,.76,1][k%7]}});let L=jt[0],H=0,V=0;function M([b,w,k,T,E]){const q=Math.cos(b),A=Math.sin(b),z=Math.cos(w),I=Math.sin(w);for(const[R,B]of Qt){const U=q*B-A*R,G=1+U*z/T;k=Math.min(k,299*G/Math.abs(q*R+A*B),(E-63)*G/Math.max(.01,U*I+2*z),(303-E)*G/Math.max(.01,-U*I))}function Q(R,B){const U=q*B-A*R,G=k/(1+U*z/T);return{u:320+(q*R+A*B)*G,v:E-U*I*G,size:G,depth:U}}y.setAttribute("opacity",String(Math.max(0,1-b*3)));const C=[.4,0,-.68,-1.65,-3.3];c.forEach((R,B)=>{const U=[];for(let G=-24;G<=60;G+=.5){const ut=-5+C[B]+.24*Math.sin(G*.92+B*.5)+.11*Math.cos(G*2.21),{u:gt,v:mt}=Q(ut,G);U.push(gt.toFixed(1)+","+mt.toFixed(1))}R.setAttribute("d","M"+U.join(" ")+(B<3?" L-1000 -1000 -1000 1000Z":""))});const j=v.map(R=>({...R,...Q(R.x,R.y)})).sort((R,B)=>B.depth-R.depth);let it=s.firstElementChild;const ot=Math.max(0,Math.min(1,(w-.92)/.27));for(const{u:R,v:B,size:U,el:G,canopy:ut,front:gt,top:mt,height:Tt,shadow:_}of j){const F=U*Tt/54,lt=ut?z:Math.max(.42,z);G.setAttribute("transform",`translate(${R} ${B}) scale(${F} ${F*lt})`),ut&&ut.setAttribute("transform",`scale(1 ${Math.max(.31,I)/lt})`),mt&&gt&&(gt.setAttribute("opacity",String(1-ot)),mt.setAttribute("opacity",String(ot)),mt.setAttribute("transform",`scale(1 ${1/lt}) translate(0 ${-z*70})`));const Lt=.72*q-.6*A,It=(.72*A+.6*q)*Math.max(.28,I);_.setAttribute("transform",`translate(${R+Lt*U} ${B+It*U}) rotate(${Math.atan2(It,Lt)*180/Math.PI}) scale(${F} ${F*Math.max(.45,I)})`),G!==it&&s.insertBefore(G,it),it=G.nextElementSibling}}function p(b,w=!0){cancelAnimationFrame(H);const k=L,T=jt[b],E=performance.now();V=b,g.forEach((A,z)=>A.setAttribute("aria-pressed",String(b===z))),t.querySelector("svg").setAttribute("aria-label",d[b][1]+" · "+m),o(d[b][2]);function q(A){const z=w&&!r.matches?Math.max(0,Math.min(1,(A-E)/820)):1;if(z===1){L=T,M(L);return}const I=z*z*(3-2*z);L=T.map((Q,C)=>k[C]+(Q-k[C])*I),L[2]=1/((1-I)/k[2]+I/T[2]),M(L),H=requestAnimationFrame(q)}q(E)}g.forEach((b,w)=>{const k=()=>{V!==w&&p(w)};b.addEventListener("pointerup",T=>{if(T.pointerType!=="touch"||!T.isPrimary)return;const E=b.getBoundingClientRect();T.clientX>=E.left&&T.clientX<=E.right&&T.clientY>=E.top&&T.clientY<=E.bottom&&k()},{signal:i}),b.addEventListener("click",k,{signal:i})}),i.addEventListener("abort",()=>cancelAnimationFrame(H),{once:!0});let u;t.style.touchAction="pan-y pinch-zoom",t.style.cursor="grab",t.addEventListener("pointerdown",b=>{!b.isPrimary||b.button!==0||(u={id:b.pointerId,x:b.clientX,y:b.clientY},t.setPointerCapture(b.pointerId),t.style.cursor="grabbing")},{signal:i}),t.addEventListener("lostpointercapture",()=>{u=void 0,t.style.cursor="grab"},{signal:i}),t.addEventListener("pointerup",b=>{if(!u||b.pointerId!==u.id)return;const w=u.x-b.clientX,k=u.y-b.clientY;Math.abs(w)>Math.max(26,Math.abs(k)*1.3)&&p((V+Math.sign(w)+jt.length)%jt.length)},{signal:i});const $=()=>p(0,!1);return $(),$}const ma={"battle-canvas":oa,cathedral:la,"painted-world":da,clickbait:ga},va={"battle-canvas":["Knockback","击退与站位"],cathedral:["Three seals","三重封印"],"painted-world":["Ink strands","墨线与进度"],clickbait:["Camera angles","镜头与取景"]};function ya(t,e){return`<section class="experiment" data-scene="${t}" aria-labelledby="mechanic">
    <div class="exp-head">
      <h2 id="mechanic"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.65" aria-hidden="true"><path d="M2 9V3h6m8 0h6v6M2 15v6h6m8 0h6v-6"/><path d="M9 7v10l8-5z" stroke="none" fill="currentColor"/></svg>
      ${e("Interactive","交互演示")}<span>/</span>${e(...va[t])}</h2>
      <button data-reset type="button" aria-label="${e("Reset demonstration","重置演示")}">
        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M3 8a7 7 0 1 1 .8 6M3 2v6h6"/></svg>${e("Reset","重置")}
      </button>
    </div>
    <div class="exp-art" aria-hidden="true"></div>
    <div class="exp-controls" role="group" aria-labelledby="mechanic"></div>
    <p class="exp-message" role="status" aria-atomic="true"></p>
  </section>`}function ba(t,e,a){const o=t.querySelector(".experiment"),r=o.querySelector(".exp-art"),i=o.querySelector(".exp-controls"),d=o.querySelector(".exp-message"),g=new AbortController,m=g.signal,s=matchMedia("(prefers-reduced-motion: reduce)"),l=y=>{d.textContent=y},c=ma[e]({art:r,controls:i,say:l,t:a,signal:m,reduced:s});return o.querySelector("[data-reset]").addEventListener("click",c,{signal:m}),()=>g.abort()}const te=t=>window.portfolioFiles?.[t]??"./"+t,Ut=(t,e,a)=>({file:t,caption:{en:e,zh:a}}),Me={"battle-canvas":Ut("court","Twin Forest Courts · Two routes around cover","森林双庭 · 绕过掩体的两条路线"),cathedral:Ut("choir","The nave seen from the upper gallery","从上层回廊回望中殿"),"painted-world":Ut("ink","Paper Island · Ink holds the armour together","纸岛 · 墨线把纸片连成盔甲"),clickbait:Ut("city-square","City square from above · Unreal Engine 5 capture","城市广场俯视图 · 虚幻引擎 5 实机画面")},Dt=(t,e=!1)=>te("art/"+t+(e?"-sm":"")+".webp"),At=Math.PI*2,Ct="#f7f6f2",ee="#625f55",N=(t,e=0,a=1)=>{const o=Math.min(1,Math.max(0,(t-e)/(a-e)));return o*o*(3-2*o)};function $a(t,e,a){const o=Math.max(.85,Math.min(1.6,740/e));function r(m,s,l,c,y=1){t.save(),t.translate(m,s),t.rotate(l),t.scale(y,y),c(),t.restore()}function i(m,s=.46,l=1,c=ee,y=[]){t.save(),t.globalAlpha*=s,t.lineWidth=o*l,t.setLineDash(y),t.strokeStyle=c,t.stroke(typeof m=="string"?new Path2D(m):m),t.restore()}function d(m,s,l=a){t.save(),t.globalAlpha*=s,t.fillStyle=l,t.fill(typeof m=="string"?new Path2D(m):m),t.restore()}function g(m,s=0,l=At,c=0,y=0){const v=new Path2D;return v.arc(c,y,m,s,l),v}return{place:r,line:i,wash:d,arc:g,accent:a}}function Ma({place:t,line:e,wash:a,arc:o,accent:r},i,d){const g=N(i,.08,.79);for(const c of[-1,1])t(400+c*92,297-c*18,c*d*(1-g)*.34,()=>{a(o(250),.036),e(o(250),.46,1),e(o(244),.35,.84,r),e(o(211),.33,.9,r,[4,6]);const y=new Path2D;for(let L=0;L<120;L++){const H=At*L/120,V=Math.cos(H),M=Math.sin(H),p=L%5?255:264;y.moveTo(V*250,M*250),y.lineTo(V*p,M*p)}e(y,.55,.92);const v=c===1?-.33:2.91;g>0&&e(o(250,v,v+.54*g),.8,3,r);for(const L of[v,v+.54*g])a(o(3.5,0,At,250*Math.cos(L),250*Math.sin(L)),.95)});for(const[c,y,v,L]of[[165,71,-.2,1],[192,63,.81,.62],[651,467,1.36,1],[643,490,2.1,.64]])t(c,y,v+d*.8*(1-g),()=>{const H="M-7 24 -15 2 14-25 12 3Z";a(H,.13),a("M-7 24 12 3 14-25 0 1Z",.32),e(H,.75,.9,r),e("M-13 31 0 1 14-25M-14 2 0 1 12 3",.7,.95,r)},L);const m=N(i,.19,.87);function s(c,y,v,L,H,V){const M=c+(v-c)*m,p=y+(L-y)*m,u=v+(H-v)*m,$=L+(V-L)*m,b=M+(u-M)*m,w=p+($-p)*m,k=new Path2D;k.moveTo(c,y),k.quadraticCurveTo(M,p,b,w),e(k,.94,1.85,r,[7,6]),t(b,w,Math.atan2($-p,u-M),()=>{a("M1 0 -20-9 -14 0 -20 9Z",1)})}s(539,326,600,148,707,107),s(248,471,66,500,85,345);const l=N(i,.69,.9)+.25*Math.sin(Math.PI*N(i,.81,1));l>0&&t(722,93,0,()=>{e("M-11-9l-23-11m28 5-2-19M5-14l13-20M13-3l22-5M12 8l23 15M-1 13l-2 13",.92,1.85,r),a(o(4),.9),e(o(9),.85,1,r)},l)}function ka({place:t,line:e,wash:a,arc:o,accent:r},i,d){const g=N(i,0,.71),m=N(i,.16,.95);t(400,66*(1-g),0,()=>{for(const[s,l,c]of[[0,219,10],[-255,85,51],[255,85,51]])t(s,0,0,()=>{for(const y of[0,7,15]){const v=l-y,L=c+y*1.45,H=new Path2D;H.moveTo(-v,506),H.lineTo(-v,L+v*1.5),H.quadraticCurveTo(-v,L+v*.59,0,L),H.quadraticCurveTo(v,L+v*.59,v,L+v*1.5),H.lineTo(v,506),e(H,y===7?.59:.37,y===7?1.6:.87,y===7?r:ee)}e(`M0 ${c-18}v44M-6 ${c-8}h12`,.54,1,r)});e("M32 506H-340V362H-290V499H-340 M340 499H280V364H340M280 506H353 M-355 506H-307",.42),e("M-366 514H-192M366 514H75M-302 527H-150M322 527H135",.56,1,r)});for(const[s,l,c]of[[688,165,55],[107,422,50],[379,100,70]])t(s,l,d*(m-1)*.92,()=>{a(o(50),.93,Ct),e(o(53),.54),e(o(49),.85,1.6,r),e(o(45),.47),e(o(14),.87,1,r);for(let y=0;y<12;y++)t(0,0,At*y/12,()=>{const v="M0-15Q-15-33 0-44Q15-33 0-15Z";a(v,y%2?.07:.19),e(v,.67,1.2,r),e("M0-20V-38",.38),a(o(2,0,At,0,-33),.71)});a("M0-11 5 0 0 11 -5 0Z",.8)},c/53);for(const[s,l]of[[84,197],[694,357]]){const c=Math.sin(Math.PI*N(i,.39,1));t(s,l,0,()=>{e("M0-80V-19 M-29 0H29M0 28V39",.47,1,r),a("M0-22 13-9 8 8 0 22 -8 8 -13-9Z",.99,Ct),e("M0-22 13-9 8 8 0 22 -8 8 -13-9Z M-13-9H13M-8 8H8",.94,1.6,r),a("M0-6 5 3 0 8 -5 3Z",.98,"#e79028"),e("M-18-13l-7-6M18-13l7-6M-18 13l-7 6M18 13l7 6",.68,1.4,"#d29c43"),c>0&&e(o(14+32*c),.49*c,1.5,"#edb041")})}}function wa({line:t,place:e,arc:a,wash:o,accent:r},i,d){const g=N(i,.04,.75);e(397,300,d*(g-1)*.56,()=>{e(-397,-300,0,()=>{o("M70 510Q-65 182 552 23Q61 194 70 510Z",.23),o("M79 455C-7 173 649-144 725 153C613-85 10 241 79 455Z",.16),o("M48 313Q76 163 292 96Q97 174 48 313Z",.54),o("M134 522C407 652 806 355 719 149C862 371 357 661 134 522Z",.26),o("M216 554Q690 561 730 226Q741 554 216 554Z",.37),o("M506 520Q687 458 725 293Q706 453 506 520Z",.66);for(const s of["M59 459C-82 166 646-127 735 147","M129 519C417 663 838 310 697 156","M460 547Q721 462 750 287","M56 336Q50 191 281 99"])t(s,.68,1.1,r);t("M68 473Q-29 181 421 51M134 536C378 657 858 358 722 138",.46)})});for(const[s,l,c]of[[66,429,5],[83,463,8],[73,478,3],[93,498,3],[747,187,5],[718,137,3],[705,117,6],[742,209,2],[112,157,4],[152,112,4],[174,100,2],[587,503,5],[602,501,3],[644,484,6]]){const y=N(i,.37+c*.026,.74+c*.03);y&&o(a(c*y,0,At,s,l),.77)}const m=1-N(i,.09,1);for(const[s,l,c,y]of[[153,80,-.28,.88],[84,304,.47,.73],[681,121,.46,.83],[679,437,-.45,.95],[598,507,.33,.52]])e(s+38*d*m,l-64*m,c+d*m*1.3,()=>{const v="M-30-20H12L29-3V20H-30Z";o(v,1,Ct),t(v,.64,1.2),o("M12-20V-3H29Z",.2,ee),t("M12-20V-3H29 M-22-12H3M-22-6H7M-22 0H4M-22 6H21M-22 12H9",.5,.93),t("M-13 1 -4 10 13-8",.84,2.45,r)},y)}function La({place:t,line:e,wash:a,arc:o,accent:r},i,d){const g=N(i,.1,.73),m=(1-g)*d;e("M88 93H712V489H88Z M88 225H712 M88 357H712 M296 93V489 M504 93V489",.38,1);for(const l of[-1,1])for(const c of[-1,1])t(400+l*(333+35*(1-g)),291+c*(216+32*(1-g)),0,()=>{e(`M${-l*84} 0H0V${-c*69}`,.98,3.2,r),e(`M${-l*48} ${-c*7}H${-l*7}V${-c*45}`,.51,1.1)});const s=new Path2D;for(let l=0;l<=34;l++){const c=224+l*12,y=529+Math.round(Math.abs(l-17)/10);s.moveTo(c,y),s.lineTo(c,y+(l%4?7:14))}e(s,.63,1.22),t(498+m*140,526,0,()=>a("M0 0 -6-11H6Z",.96));for(const[l,c]of[[92,352],[703,262]])t(l+m*27,c,0,()=>{e("M-27-12V-24H-15M15-24H27V-12M27 12V24H15M-15 24H-27V12",.98,2,r),e("M-12 0H12M0-12V12",.74,1.3),a(o(3.2),.99)});t(689,450,d*(1-N(i,.06,.9))*1.5,()=>{a(o(48),1,Ct),e(o(48),.69,1),e(o(42),.88,1.3,r);for(let l=0;l<6;l++)t(0,0,l*Math.PI/3,()=>{const c="M0-38A38 38 0 0 1 32.91-19L16 9.25Z";a(c,l%2?.25:.45),e(c,.7,1.1,r)});a(o(10+(1-g)*14),.94,r)}),t(160,75,0,()=>{a(o(19),1,Ct),a(o(12),.95),e(o(17),.82,1,r)})}const Gt=[Ma,ka,wa,La];function xa(t){const e=document.createElement("canvas"),a=e.getContext("2d");e.setAttribute("aria-hidden","true"),t.append(e);const o=matchMedia("(prefers-reduced-motion: reduce)");let r=0,i=0,d=0,g=0,m=0,s=[],l=[],c=0,y=-1/0,v=new Path2D,L=new Path2D;function H(){v=new Path2D,L=new Path2D;const u=Math.max(24,Math.round(Math.min(r,i)/16)),$=Math.ceil(r/(2*u)),b=Math.ceil(i/(2*u));for(let w=-$;w<=$;w++){const k=w*u;if(v.moveTo(k,-i),v.lineTo(k,i),!(w%4))for(let T=-b;T<=b;T++){if(T%4)continue;const E=T*u;L.moveTo(k-4,E),L.lineTo(k+4,E),L.moveTo(k,E-4),L.lineTo(k,E+4)}}for(let w=-b;w<=b;w++)v.moveTo(-r,w*u),v.lineTo(r,w*u)}function V({index:u,opacity:$,offset:b,phase:w,dir:k}){if($<=0)return;const T=d,E=Math.min(i,r);a.save(),a.globalAlpha=$,a.translate((r-T)/2,(i-E)/2),a.scale(T/800,E/600),a.translate(b,0),a.lineCap=a.lineJoin="round",Gt[u]($a(a,T,zt[u].color),w,k),a.restore()}function M(u){if(cancelAnimationFrame(c),!r||!i)return;const $=Math.max(0,Math.min(1,(u-y)/(Pe+180))),b=N($,0,.38),w=N($,.12,.57);a.clearRect(0,0,r,i),a.save(),a.translate(Math.round(r/2)+.5,Math.round(i/2)+.5),a.strokeStyle="rgba(103,93,75,.105)",a.stroke(v),a.strokeStyle="rgba(94,85,68,.42)",a.stroke(L),a.restore(),b===1&&(l=[]),s=l.map(k=>({...k,opacity:k.opacity*(1-b),offset:k.offset-m*32*b})).filter(k=>k.opacity>.01),w>0&&s.push({index:g,opacity:w,offset:m*35*(1-w),phase:$,dir:m}),s.forEach(V),$<1&&(c=requestAnimationFrame(M))}function p(){r=t.clientWidth,i=t.clientHeight,d=Math.min(r,i*1.74,window.innerWidth*1.1);const u=Math.min(devicePixelRatio,2);e.width=Math.round(r*u),e.height=Math.round(i*u),a.setTransform(u,0,0,u,0,0),H(),M(performance.now())}return new ResizeObserver(p).observe(t),p(),o.addEventListener("change",()=>{y=-1/0,M(performance.now())}),(u,$,b=performance.now())=>{m=Math.sign(u);const w=$??g+m;l=s;const k=g;g=(w%Gt.length+Gt.length)%Gt.length,y=o.matches||k===g||!m?-1/0:b,M(performance.now())}}const O=t=>document.querySelector(t),Ht=O("#home"),Ha=O("#head"),Zt=O("#page"),St=O("#summary"),Mt=O("#selector"),kt=O("#stage"),rt=O("#viewer"),st=t=>String(t).padStart(2,"0"),ke=at.length,Aa=st(ke),Bt=(t,e=ke)=>(t%e+e)%e,we="https://connorhec.itch.io/",Ta="https://github.com/LBEILC/RhineLabUI";let Z="en";try{localStorage.getItem("ch-language")==="zh"&&(Z="zh")}catch{}const x=(t,e)=>Z==="en"?t:e;let S=0,et=!1,K;const Le=matchMedia("(prefers-reduced-motion: reduce)"),de=t=>`<svg aria-hidden="true" class="emblem" viewBox="0 0 48 48">${Jt(t)}</svg>`;let fe=!1,Kt;const xe=xa(O("#stack")),qt=(t,e,a="external")=>`<a class="${a}" href="${t}" target="_blank" rel="noopener noreferrer">${e}</a>`,He=t=>qt(t.video,P("play",21)+x("Watch video","观看视频"),"watch"),ae=()=>`<span class="counter"><b>${st(S+1)}</b><span>/</span>${Aa}</span>`,oe=t=>"#project/"+at[Bt(t)].slug,re=()=>{et&&(location.hash=oe(S))},Za=()=>`<span class="keys"><kbd>←</kbd><kbd>→</kbd>${x("Browse","切换")}<kbd>↵</kbd>${x("Open","打开")}</span>`,ne=()=>"<span>© 2026 CHENJIA HE</span>";function Ea(t){Ha.innerHTML=`
   <a class="brand" href="#" aria-label="${x("Chenjia He, home","何晨嘉，首页")}">
    <img width="48" height="42" alt="" src="${te("ch.svg")}"/>
    <div><strong>${x("Chenjia He","何晨嘉")}</strong><span>${x("Game Designer & Developer","游戏设计与开发")}</span></div>
   </a>
   <nav aria-label="${x("Main navigation","网站导航")}">
    <a href="#about" ${t?'aria-current="page"':""}>${x("About","关于我")}</a>
    <a href="#projects" ${t?"":'aria-current="page"'}>${x("Projects","我的作品")}</a>
    ${qt(we,"itch.io"+P("external",15),"profile")}
    <div class="language" role="group" aria-label="${x("Language","语言")}">
     <button lang="en" data-lang="en" aria-pressed="${Z==="en"}">EN</button>
     <i>/</i>
     <button lang="zh" data-lang="zh" aria-pressed="${Z==="zh"}">中</button>
    </div>
   </nav>`}function Sa(){O("#foot").innerHTML=`${ne()}${Za()}<span class="clock"><i></i><time></time> <span>${x("Local time","本地时间")}</span></span>`,se()}function se(){const t=O("time");!t||document.hidden||!et||(t.textContent=new Date().toLocaleTimeString("en-GB",{hour12:!1}))}function Va(t){return`<div class="meta">
   <span>${P(t.engine==="Unity"?"unity":"ue",19)}${t.engine}</span>
   ${t.platform.en?`<span>${P(t.slug==="painted-world"?"vr":"pc",18)}${t.platform[Z]}</span>`:""}
   <span>${P("game",20)}${t.genre[Z]}</span>
  </div>`}function za(t){return t.slug==="cathedral"?"Cathedral of<br> the Last Vigil":t.title}function Ae(t=0){const e=at[S],a=zt[S];Ht.dataset.theme=e.slug,Ht.style.setProperty("--project",a.color),Ht.style.setProperty("--index",String(S)),Ht.style.setProperty("--direction",String(t||1));const o=St.querySelector(":focus"),r=o?.classList.contains("watch")?".watch":".primary";document.title=e.title+" — Chenjia He · "+x("Game Design Portfolio","游戏作品集"),St.dataset.project=e.slug,St.innerHTML=`
  <div class="brief${t?" changing":""}">
   <div class="kicker">${de(S)}<span>${x("Project","项目")} ${st(S+1)}</span><span class="dash"></span><span class="kicker-type">${a.focus[Z]}</span></div>
   <h1 lang="en">${za(e)}</h1>
   ${Va(e)}
   <p class="intro">${e.intro[Z]}</p>
   <div class="actions"><a class="primary" href="${oe(S)}">${x("View project","查看项目")}${P("arrow",21)}</a>${He(e)}</div>
  </div>`,O("#fallback").innerHTML=`<img src="${Dt(e.cover)}" alt=""><div>CH—${st(S+1)} <small>${e.title}</small>${de(S)}</div>`,o&&St.querySelector(r)?.focus({preventScroll:!0});const i=Mt.querySelector(".counter");if(i&&(i.outerHTML=ae()),Mt.querySelectorAll(".tab").forEach((d,g)=>{d.setAttribute("aria-pressed",String(g===S))}),kt.setAttribute("aria-label",e.title),t&&!Le.matches&&(Mt.querySelector(".counter b")?.animate([{opacity:.1,transform:`translateY(${t*12}px)`},{opacity:1,transform:"translateY(0)"}],{duration:360,easing:"cubic-bezier(.19,1,.22,1)"}),!kt.classList.contains("ready"))){const d=O("#fallback");d.getAnimations().forEach(g=>g.cancel()),d.animate([{opacity:.2,translate:`${t*23}% 4%`,rotate:`${t*9}deg`,scale:".84"},{opacity:1,translate:"0 0",scale:"1",rotate:"0deg"}],{duration:490,easing:"cubic-bezier(.2,.75,.22,1)"})}}function pt(t,e){if(!et||S===Bt(t))return;const a=e??Math.sign(t-S);S=Bt(t),Ae(a),Wt(!1),xe(a,S),K?.select(S,a)}function Ca(){Mt.setAttribute("aria-label",x("Select a project","选择项目")),Mt.innerHTML=`<div class="flip">
  ${ae()}
  <div class="buttons">
   <button data-step="-1" aria-label="${x("Previous project","上一个项目")}">${P("back",22)}</button>
   <button data-step="1" aria-label="${x("Next project","下一个项目")}">${P("arrow",22)}</button>
  </div>
 </div>
 <div class="tabs"><span class="tab-rail" aria-hidden="true"></span>${at.map((t,e)=>`<button class="tab" style="--spot:${zt[e].color}" data-id="${e}" aria-pressed="${S===e}" aria-label="${st(e+1)} ${t.title}">
  <img src="${Dt(t.cover,!0)}" alt=""/>
  <span class="tab-copy"><small>${st(e+1)} <i></i> ${zt[e].tag[Z]}</small><strong lang="en">${t.short}</strong></span>
 </button>`).join("")}</div>`}function Wt(t){const e=O("[data-flip]");e&&(O("#inspect").classList.toggle("back-facing",t),e.setAttribute("aria-pressed",String(t)),e.innerHTML=P("spin",18)+(t?x("Front","正面"):x("Flip","翻面")))}function qa(){O("#inspect").innerHTML=`<span class="rotate-help">${x("Drag to rotate","拖动旋转")}</span><span class="swipe-help">${x("Swipe to switch","横滑切换")}</span><span class="pad-help">${x("← → Browse　▶ Open","← → 切换　▶ 进入")}</span><button type="button" data-flip aria-label="${x("Flip cartridge","翻转卡带")}"></button>`,Wt(!1)}function Ia(){if(K||fe)return;fe=!0;const t=()=>{kt.classList.remove("ready"),kt.classList.add("static")};ze(async()=>{const{mountCassette:e}=await import("./cassette-Dwv2ufmM.js");return{mountCassette:e}},__vite__mapDeps([0,1]),import.meta.url).then(({mountCassette:e})=>e(kt,S,re,t,a=>pt(S+a,a),()=>{Wt(!1),K?.flip(!1)})).then(e=>{K=e,K.select(S,0)}).catch(t)}function Pa(t){const e=Me[t.slug];return`<button class="shot" data-photo aria-label="${x("Enlarge","放大")} ${e.caption[Z]}">
    <span class="photo" data-file="${e.file}"><img src="${Dt(e.file)}" alt="${e.caption[Z]}"/><i>${P("expand",19)}</i></span>
    <span class="caption"><b>FIG. ${st(S+1)}</b>${e.caption[Z]}</span>
   </button>`}const Qa=()=>`<a href="#projects" class="back">${P("back",19)} ${x("All projects","全部作品")}</a>`;function ja(){return`<footer>${ne()}<a href="#projects">${x("All projects","全部作品")}${P("arrow",17)}</a></footer>`}function Ua(t){const e=at[Bt(S+1)],a=t.slug==="battle-canvas"||t.slug==="painted-world"?1:0,o=t.slug==="clickbait";return`<article class="case">
  <div class="inner-nav">${Qa()}${ae()}</div>
  <div class="case-lead">
    <div>
     <div class="kicker"><i></i>${x("Project","项目")} ${st(S+1)} <span class="dash"></span> ${t.genre[Z]}</div>
     <h1 lang="en" tabindex="-1">${t.title}</h1>
     <p class="intro">${t.concept[Z]}</p>
     <div class="actions">
     ${t.demo?qt(t.demo,x("Play on itch.io","前往 itch.io 试玩")+P("external",19),"primary"):""}
     ${He(t)}</div>
     ${o?`<small class="alt-name">${x("Video title","视频标题")} · TruthFeed</small>`:""}
    </div>
    ${ya(t.slug,x)}
  </div>
  <dl class="details">
   <div><dt>${x("My role","我的职责")}</dt><dd>${t.role[Z]}</dd></div>
   <div><dt>${x("Engine","开发引擎")}</dt><dd>${t.engine}</dd></div>
   ${t.team.en?`<div><dt>${x("Team","团队")}</dt><dd>${t.team[Z]}</dd></div>`:""}
   ${t.platform.en?`<div><dt>${x("Platform","平台")}</dt><dd>${t.platform[Z]}</dd></div>`:""}
  </dl>
  <div class="notes">${t.sections.map((r,i)=>`<section class="note">
    <div class="heading">
      <div class="kicker"><i></i>${st(i+1)}<span class="dash"></span>${r.label[Z]}</div>
      <h2>${r.title[Z]}</h2>
      ${i===a?Pa(t):""}
    </div>
    <div class="narrative">
      ${r.paragraphs.map(d=>`<p>${d[Z]}</p>`).join("")}
      ${r.choices?`<dl class="choices">${r.choices.map(d=>`<div>
        <dt>${d.action[Z]}</dt>
        <dd>${d.outcome[Z]}</dd>
      </div>`).join("")}</dl>`:""}
      ${r.reflection?`<aside class="reflection"><b>${x("Playtest","实测调整")}</b>${r.reflection[Z]}</aside>`:""}
    </div>
   </section>`).join("")}</div>
  <section class="ack">
   <div><h3>${x("Credits","制作名单")}</h3>${t.credits.map(r=>`<p>${r[Z]}</p>`).join("")}${t.testing?`<h3>${x("Prototype status","原型测试进度")}</h3><p>${t.testing[Z]}</p>`:""}</div>
   ${t.disclosure?`<div><h3>${x("AI disclosure","AI 使用说明")}</h3><p>${t.disclosure[Z]}</p></div>`:""}
  </section>
  <a class="next" href="${oe(S+1)}"><span>${x("Next project","下一个项目")}</span><strong lang="en">${e.title}</strong>${P("arrow",42)}</a>
  ${ja()}
 </article>`}function Ga(){return`<article class="about">
  ${_e(Z,x,qt(we,P("itch",21)+"itch.io"+P("external",15),"watch"))}
  <footer>${ne()}<span class="attribution">${x("Interface inspiration","界面灵感来自")} ${qt(Ta,"LBEILC / RhineLabUI "+P("external",13))} · <a href="${te("RhineLabUI-LICENSE.txt")}" target="_blank" rel="noopener">MIT</a></span></footer>
 </article>`}function Oa(){const t=Me[at[S].slug];rt.innerHTML=`<div class="toolbar">
   <strong>${t.caption[Z]}</strong>
   <button data-close aria-label="${x("Close image","关闭图片")}">${P("close",25)}</button></div>
   <div class="zoom-area"><img src="${Dt(t.file)}" alt="${t.caption[Z]}"></div>
   <div class="viewer-nav">
    <button data-zoom>${x("Zoom in","放大")} ${P("plus",18)}</button>
   </div>`,rt.classList.remove("zoomed"),rt.setAttribute("aria-label",t.caption[Z]),rt.showModal()}function ie(t=!0){Kt?.(),Kt=void 0;const e=location.hash,a=at.findIndex(i=>e==="#project/"+i.slug),o=e===""||e==="#about",r=et;if(rt.open&&rt.close(),et=!o&&a===-1,document.documentElement.lang=Z==="zh"?"zh-CN":"en",Ea(o),Ht.hidden=!et,Zt.hidden=et,et)Zt.replaceChildren(),Ca(),Ae(),Sa(),qa(),K?.flip(!1),r||(xe(0,S),K?.select(S,0)),Ia();else{a!==-1&&(S=a);const i=at[S];Zt.innerHTML=o?Ga():Ua(i),Kt=o?Je(Zt,Z):ba(Zt,i.slug,x),document.title=o?"Chenjia He — "+x("Game Design Portfolio","游戏作品集"):i.title+" — Chenjia He"}t&&(window.scrollTo(0,0),et?r||O(".primary").focus({preventScroll:!0}):O("h1[tabindex]").focus({preventScroll:!0}))}document.addEventListener("click",t=>{const e=t.target,a=e.closest("button");if(a){const o=a.dataset;if(o.lang){Z=o.lang==="en"?"en":"zh";try{localStorage.setItem("ch-language",Z)}catch{}ie(!1),O(`[data-lang="${Z}"]`).focus({preventScroll:!0})}if(o.flip!==void 0&&K){const r=a.getAttribute("aria-pressed")!=="true";Wt(r),K.flip(r)}o.id!==void 0&&pt(+o.id),o.step&&pt(S+ +o.step,+o.step),o.photo!==void 0&&Oa(),o.close!==void 0&&rt.close()}if(e.closest(".zoom-area img, [data-zoom]")){const o=rt.classList.toggle("zoomed");if(O("[data-zoom]").innerHTML=o?x("Fit image","适应窗口"):x("Zoom in","放大")+P("plus"),o){const r=O(".zoom-area");r.scrollTo((r.scrollWidth-r.clientWidth)/2,(r.scrollHeight-r.clientHeight)/2)}}e.closest("#stage.static")&&re()});document.addEventListener("keydown",t=>{if(t.altKey||t.ctrlKey||t.metaKey)return;const e=t.key==="ArrowLeft"||t.key==="ArrowUp"?-1:t.key==="ArrowRight"||t.key==="ArrowDown"?1:0;if(!rt.open){if(!et){t.key==="Escape"&&(location.hash="#projects");return}e&&(t.preventDefault(),pt(S+e,e),document.activeElement?.classList.contains("tab")&&O('.tab[aria-pressed="true"]').focus()),t.key==="Enter"&&!t.repeat&&(!document.activeElement?.closest("a,button")||document.activeElement?.matches(".tab[aria-pressed=true]"))&&(t.preventDefault(),re()),/^[1-4]$/.test(t.key)&&pt(Number(t.key)-1)}});let _t=-1/0;Ht.addEventListener("wheel",t=>{if(t.ctrlKey||t.metaKey||document.documentElement.scrollHeight>innerHeight+2)return;const e=Math.abs(t.deltaX)>Math.abs(t.deltaY)?t.deltaX:t.deltaY;if(Math.abs(e)<6&&t.deltaMode===0)return;const a=_t;_t=t.timeStamp,!(_t-a<220)&&pt(S+Math.sign(e),Math.sign(e))},{passive:!0});let Et=0,pe=0;function Te(t,e){t.addEventListener("touchstart",a=>{if(a.touches.length!==1){Et=-1;return}Et=a.touches[0].clientX,pe=a.touches[0].clientY},{passive:!0}),t.addEventListener("touchend",a=>{const o=Et-a.changedTouches[0].clientX;Et>=0&&Math.abs(o)>50&&Math.abs(o)>1.6*Math.abs(a.changedTouches[0].clientY-pe)&&e(Math.sign(o)),Et=-1},{passive:!0})}Te(St,t=>pt(S+t,t));Te(kt,t=>{kt.classList.contains("static")&&pt(S+t,t)});const Ze=t=>{const e=t.target.closest(".tab");e&&K&&K.prepare(Number(e.dataset.id))};Mt.addEventListener("pointerover",Ze);Mt.addEventListener("focusin",Ze);window.addEventListener("hashchange",()=>ie());document.addEventListener("visibilitychange",se);setInterval(se,1e3);ie();!location.hash&&!Le.matches&&Ie(Z);export{Dt as a,Ra as d,Pe as h,at as p,zt as t};
