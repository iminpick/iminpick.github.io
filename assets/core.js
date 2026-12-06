(function(){
const trend = {};
const CATALOG=[
 {id:"travel",t:"막차까지 두 시간, 어디로 갈까요?",s:"바닷마을에서 완성하는 내 여행 코스",cat:"hobby"},
 {id:"gaming",t:"게임 한 판, 나는 무슨 담당일까요?",s:"친구들과 마지막 열차를 잡아 보세요",cat:"hobby"},
 {id:"sports",t:"비가 와도 운동하러 가는 이유는?",s:"운동 가방을 챙기게 만드는 한 가지",cat:"hobby"},
 {id:"photo",t:"사진첩에 딱 한 장만 남긴다면?",s:"같은 축제, 여섯 번의 다른 선택",cat:"hobby"},
 {id:"cooking",t:"냉장고를 열면 뭐가 나올까요?",s:"남은 밥 한 공기로 여는 심야 식당",cat:"hobby"},
 {id:"groupchat",t:"우리 단톡방에서 제 역할은 뭘까요?",s:"약속이 틀어졌을 때 먼저 쓰는 한마디",cat:"self"},
 {id:"spell",t:"맞춤법 10문제, 몇 개 맞힐까요?",s:"헷갈린 표현은 마지막에 다시 보세요",cat:"quiz"},
 {id:"love",t:"연애할 때 나는 어떤 쪽일까요?",s:"답장을 쓰다가 가장 오래 멈춘 순간",cat:"love"},
 {id:"work",t:"회사에서 나는 어떤 캐릭터일까요?",s:"회의에서 내 이름이 불렸을 때",cat:"work"},
 {id:"receipt",t:"2026 연애 정산서",s:"올해 마음 쓴 일을 가상 영수증 한 장으로",cat:"love"},
 {id:"unpicked",t:"고르지 않은 답에 뭐가 남았을까요?",s:"매번 슬쩍 피한 선택지만 모아 봐요",cat:"self"},
 {id:"quit",t:"요즘 내 퇴사 지수는 몇 %일까요?",s:"일요일 저녁부터 출근길까지, 재미로 보는 점수",cat:"work"},
 {id:"money",t:"나는 돈을 어떻게 쓸까요?",s:"장바구니에서 결제까지 가는 길",cat:"self"},
 {id:"family",t:"우리 집에서 나는 어떤 자식일까요?",s:"가족끼리 같은 질문에 답해 보세요",cat:"self"},
 {id:"campus",t:"대학에서 나는 어떤 유형일까요?",s:"강의실 자리부터 시험 기간까지",cat:"work"},
 {id:"food",t:"나랑 닮은 야식은?",s:"오늘 밤 내 취향에 이름을 붙여 봐요",cat:"self"},
 {id:"battery",t:"나는 뭘로 충전될까요?",s:"약속이 취소돼서 하루가 통째로 비었어요",cat:"self"},
 {id:"proverb",t:"속담 10문제, 몇 개 아세요?",s:"한 문제씩 풀고 바로 답을 확인하세요",cat:"quiz"},
 {id:"kakao",t:"카톡에서 누가 먼저 말을 걸까요?",s:"이 기기에서만 분석해요 · 예시 대화 제공",cat:"love",manual:true},
 {id:"some7",t:"썸 7일, 사귈 수 있을까요?",s:"대화로 이어지는 7일과 여덟 가지 결말",cat:"love",manual:true}
];
let PAGE="",source="direct";
const key="pick_tab_v1", state={done:[],vote:{},counts:[0,0,0,0]};
const known=id=>CATALOG.some(c=>c.id===id);
try{
 const a=JSON.parse(sessionStorage.getItem(key));
 if(a){
  state.done=CATALOG.filter(c=>a.done?.includes(c.id)).map(c=>c.id);
  for(const c of CATALOG)if([1,-1].includes(a.vote?.[c.id]))state.vote[c.id]=a.vote[c.id];
  state.counts=state.counts.map((_,i)=>Number.isInteger(a.counts?.[i])?Math.max(0,Math.min(99,a.counts[i])):0);
 }
}catch{}
function persist(){try{sessionStorage.setItem(key,JSON.stringify(state))}catch{}}
function track(e){
 const i=e==="finish"?0:e.startsWith("next:")?1:e==="retry"?2:e==="share"||e==="copy"?3:-1;
 if(i<0||!known(PAGE))return;
 state.counts[i]=Math.min(99,state.counts[i]+1);
 if(i===0&&!state.done.includes(PAGE))state.done.push(PAGE);
 persist();
 if(i===3)document.querySelector(".opinion details")?.ontoggle?.();
}
function shuffle(arr){
 const a=arr.slice();
 for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
 return a;
}
const $=id=>document.getElementById(id);
function show(id){document.querySelectorAll(".screen").forEach(s=>s.classList.remove("on"));$(id).classList.add("on");window.scrollTo(0,0)}
let tt;function toast(m){let t=$("toast");if(!t){t=document.createElement("div");t.id="toast";t.className="toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("on");clearTimeout(tt);tt=setTimeout(()=>t.classList.remove("on"),1900)}
function buzz(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
function param(k){try{return new URLSearchParams(location.search).get(k)}catch(e){return null}}
function setUrl(q){try{history.replaceState(null,"",location.pathname)}catch(e){}}
function pageUrl(q){try{if(location.protocol.startsWith("http"))return location.origin+location.pathname.replace(/index\.html$/,"")+(q||"")}catch(e){}return ""}
function copyText(t){try{navigator.clipboard.writeText(t).then(()=>toast("복사됐어요, 카톡에 붙여넣어 주세요"),()=>toast("여기서는 복사가 막혀 있어요"))}catch(e){toast("여기서는 복사가 막혀 있어요")}}
function share(text,q){
  track("share");const url=pageUrl(q);
  if(!url)return toast("공유는 사이트에서 열었을 때 돼요");
  try{if(navigator.share)navigator.share({text,url}).catch(()=>{});else copyText(text+" "+url)}catch(e){copyText(text+" "+url)}
}
function copyLink(q){track("copy");const url=pageUrl(q);if(!url)return toast("링크는 사이트에서 열었을 때 돼요");copyText(url)}
function saveImage(lines,file,bg){
  track("save");
  try{const W=1080,H=1920,c=document.createElement("canvas");c.width=W;c.height=H;const x=c.getContext("2d");
    x.fillStyle=bg||"#000";x.fillRect(0,0,W,H);let y=300;
    lines.forEach(l=>{x.fillStyle=l.color||"#fff";x.font=(l.weight||800)+" "+(l.size||64)+"px sans-serif";y+=(l.gap||0);y=wrap(x,l.t,90,y,900,(l.size||64)*1.35)+(l.size||64)*1.35});
    x.fillStyle="#666";x.font="700 38px sans-serif";x.fillText(location.hostname,90,1800);
    const a=document.createElement("a");a.download=(file||"pick")+".png";a.href=c.toDataURL("image/png");a.click();toast("이미지 저장을 요청했어요");
  }catch(e){toast("여기서는 저장이 막혀 있어요")}
}
function wrap(x,t,lx,y,max,lh){let line="";for(const w of String(t)){if(w==="\n"){x.fillText(line,lx,y);line="";y+=lh;continue}const s=line+w;if(x.measureText(s).width>max){x.fillText(line,lx,y);line=w;y+=lh}else line=s}x.fillText(line,lx,y);return y}
function renderNext(el){
 if(!el)return;
 const retry=$("again");
 if(retry)(el.closest(".next")||el).before(retry);
 const me=CATALOG.find(c=>c.id===PAGE);
 el.innerHTML='<section class="opinion"><strong>해 보니 어떠셨어요?</strong><div><button type="button" data-v="1">재밌어요</button><button type="button" data-v="-1">아쉬워요</button></div><p role="status"></p><details hidden><summary>운영자에게 의견 보내기 · 선택</summary><label>다른 날에도 아임인픽에 오셨나요? <select><option value="">건너뛰기</option><option value="first">오늘 처음이에요</option><option value="back">전에 왔어요</option></select></label><p></p><a target="_blank" rel="noopener noreferrer">Google 설문지에서 확인하고 제출하기 ↗</a></details></section><strong>이어서 해 보세요</strong><div class="picks"></div><a class="picklink" href="../">전체 목록으로 돌아가기 →</a>';
 const picks=el.querySelector(".picks"),form=el.querySelector("details");
 function update(){
  const vote=state.vote[PAGE]||0;
  for(const b of el.querySelectorAll("[data-v]"))b.setAttribute("aria-pressed",Number(b.dataset.v)===vote);
  el.querySelector("[role=status]").textContent=vote?"이 탭의 추천에 반영했어요":"선택은 이 탭에서만 추천에 쓰여요";
  form.hidden=!vote||!!me.manual;
  if(!form.hidden){
   const repeat=form.querySelector("select");
   const refresh=()=>{
   const code=[PAGE,vote===1?"vote:up":"vote:down","manual",source,"counts:"+state.counts.join(",")].join("|")+(repeat.value?"|visit:"+repeat.value:"");
   form.querySelector("p").textContent="만 14세 이상만 이용해 주세요 ㆍ 링크를 열면 Google에 테스트 이름, 평가, 유입 구분, 선택한 재방문 답과 이 탭의 활동 횟수가 전달돼요 ㆍ 운영자는 제출한 응답만 확인해요 ㆍ 개인정보는 쓰지 마세요 ㆍ 완료 "+state.counts[0]+"회, 다음 선택 "+state.counts[1]+"회, 재도전 "+state.counts[2]+"회, 공유 시도 "+state.counts[3]+"회";
   form.querySelector("a").href="https://docs.google.com/forms/d/e/1FAIpQLSf04nq87oC420sNEfEuP0wFoM3ye-Hga7sYIeD989DrfIBKuA/viewform?usp=pp_url&entry.1016624779="+encodeURIComponent(code);
   };
   repeat.onchange=refresh;form.ontoggle=refresh;refresh();
  }
  const candidates=CATALOG.filter(c=>c!==me&&!c.manual);
  const scored=candidates.map(c=>{
   const affinity=CATALOG.filter(x=>x.cat===c.cat).reduce((s,x)=>s+(state.vote[x.id]||0),0);
   return {c,score:(state.done.includes(c.id)?-12:0)+(c.cat===me.cat?(vote<0?-4:1.5):0)+Math.max(-1,Math.min(1,affinity))+(trend[c.id]||0)+Math.random()};
  }).sort((a,b)=>b.score-a.score).map(x=>x.c);
  const chosen=scored.slice(0,2);
  chosen.push(scored.slice(2).find(x=>!state.done.includes(x.id)&&x.cat!==me.cat&&!chosen.some(y=>y.cat===x.cat))||scored[2]);
  picks.replaceChildren(...chosen.map(c=>{
   const a=document.createElement("a"),sub=document.createElement("small");
   a.className="picklink";a.href="../"+c.id+"/?from="+PAGE;
   a.textContent=c.t;sub.textContent=c.s;a.append(sub);
   a.onclick=()=>track("next:"+c.id);return a;
  }));
 }
 el.querySelectorAll("[data-v]").forEach(b=>b.onclick=()=>{
  const v=Number(b.dataset.v);state.vote[PAGE]=state.vote[PAGE]===v?0:v;
  form.open=false;persist();update();
 });
 update();
}
function init(o){
 PAGE=o.id;
 const f=param("from");
 if(f==="hub"||CATALOG.some(c=>c.id===f&&!c.manual)||/^(ig|pilot)-(friends|family|group|game|campus|receipt|spell|quiz|travel|sports|gaming|cooking|photo)-w[1-9][0-9]{0,2}$/.test(f))source="from:"+f;
 else if(param("r")||param("s")||param("e"))source="friend";
 const start=document.querySelector(".wrap .hd")?.parentNode||$("s-start");
 if(start){
  const nav=document.createElement("nav");nav.className="picknav";
  nav.innerHTML='<a href="../">← 아임인픽</a><a href="../privacy/">개인정보 처리방침</a>';
  start.prepend(nav);
 }
}
window.PICK={init,track,shuffle,show,toast,buzz,param,setUrl,share,copyLink,saveImage,renderNext,$,CATALOG};
})();
