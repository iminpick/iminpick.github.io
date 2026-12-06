(function(){
const trend = {};
const CATALOG=[
 {id:"groupchat",t:"단톡방에서 저는 뭐 담당일까요?",s:"안 읽은 톡 300개, 마지막 톡은 “난 찬성”이에요",cat:"self"},
 {id:"gaming",t:"친구랑 게임할 때 내 별명은?",s:"“진짜 막판”을 외친 지 한 시간째예요",cat:"hobby"},
 {id:"work",t:"회사에서 제 별명은 뭘까요?",s:"회의를 끝내려고 한마디 했더니 제 일이 됐어요",cat:"work"},
 {id:"love",t:"이거 데이트 신청 맞죠?",s:"“두 장 생겼어”라는 말에 뭐라고 답하시겠어요?",cat:"love"},
 {id:"photo",t:"친구끼리 사진 찍을 때 내 역할은?",s:"친구 사진은 80장, 제 사진은 발목이 잘렸어요",cat:"hobby"},
 {id:"spell",t:"맞춤법 10문제, 몇 개 맞히실까요?",s:"친구에게 보내는 메시지, 자동 완성 없이 써 보세요",cat:"quiz"},
 {id:"food",t:"저랑 닮은 야식은 뭘까요?",s:"“난 한 입만”이라던 친구가 젓가락을 꺼냈어요",cat:"self"},
 {id:"sports",t:"헬스장에 가면 뭐부터 하세요?",s:"운동 10분, 기구 앞에서 눈치만 20분째예요",cat:"hobby"},
 {id:"money",t:"제 지갑에 붙은 별명은 뭘까요?",s:"무료 배송까지 딱 2천 원, 양말을 담으실 건가요?",cat:"self"},
 {id:"receipt",t:"2026 연애 정산서",s:"답장 기다린 시간도 영수증에 찍힐까요?",cat:"love"},
 {id:"campus",t:"대학 생활에 별명을 붙인다면요?",s:"팀플 첫날의 침묵, 누가 제일 먼저 못 참을까요?",cat:"work"},
 {id:"cooking",t:"야식 한 입만 줘도 될까요?",s:"밥은 한 공기인데 친구가 숟가락을 두 개 꺼냈어요",cat:"hobby"},
 {id:"battery",t:"신발까지 신었는데 약속이 취소됐어요",s:"그대로 나가시나요, 양말부터 벗으시나요?",cat:"self"},
 {id:"family",t:"우리 집에서 제 담당은 뭘까요?",s:"가족사진 한 장 찍을 때도 맡은 일이 따로 있어요",cat:"self"},
 {id:"quit",t:"몸은 출근했는데 마음도 왔을까요?",s:"팀장님이 내년 계획을 물어보셨어요 · 퇴사 지수",cat:"work"},
 {id:"proverb",t:"속담 10문제, 몇 개 맞히실까요?",s:"입으로는 술술 나오는데 빈칸 앞에서 멈칫하셨나요?",cat:"quiz"},
 {id:"unpicked",t:"안 고른 답은 어디로 갔을까요?",s:"두고 온 선택 아홉 개로 별명을 붙여 드려요",cat:"self"},
 {id:"travel",t:"막차까지 두 시간, 어디로 갈까요?",s:"등대 한 바퀴만 더 돌고도 막차를 탈 수 있을까요?",cat:"hobby"},
 {id:"some7",t:"썸 7일, 팝콘은 반반",s:"지우가 영화 표를 두 장 샀어요 · 엔딩 8개",cat:"love",manual:true},
 {id:"kakao",t:"우리 톡방 웃음 담당은?",s:"누가 먼저 말을 걸고 누가 ㅋㅋ를 길게 쓸까요?",cat:"love",manual:true}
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
function buzz(p){try{if(navigator.userActivation?.hasBeenActive)navigator.vibrate?.(p)}catch(e){}}
function param(k){try{return new URLSearchParams(location.search).get(k)}catch(e){return null}}
function setUrl(q){try{history.replaceState(null,"",location.pathname)}catch(e){}}
const shareOrigin="https://iminpick.pages.dev";
function pageUrl(q){try{if(location.protocol.startsWith("http"))return shareOrigin+location.pathname.replace(/index\.html$/,"")+(q||"")}catch(e){}return ""}
function copyText(t){try{navigator.clipboard.writeText(t).then(()=>toast("복사됐어요, 카톡에 붙여넣어 주세요"),()=>toast("여기서는 복사가 막혀 있어요"))}catch(e){toast("여기서는 복사가 막혀 있어요")}}
function share(text,q){
  track("share");const url=pageUrl(q);
  if(!url)return toast("공유는 사이트에서 열었을 때 돼요");
  try{if(navigator.share)navigator.share({text,url}).catch(e=>{if(e.name!=="AbortError")copyText(text+" "+url)});else copyText(text+" "+url)}catch(e){copyText(text+" "+url)}
}
function copyLink(q){track("copy");const url=pageUrl(q);if(!url)return toast("링크는 사이트에서 열었을 때 돼요");copyText(url)}
async function saveImage(lines,file,bg){
  track("save");
  try{
    const c=document.createElement("canvas");c.width=1080;c.height=1920;
    const x=c.getContext("2d"),ink="#152634",paper=bg||"#fffaf0";
    const tone=({hobby:"#80d7c9",self:"#ffad7f",work:"#acbfff",quiz:"#ffdb68",love:"#ffabc1"})[CATALOG.find(k=>k.id===PAGE)?.cat]||"#ffad7f";
    function box(left,top,w,h,r,color){x.fillStyle=color;x.beginPath();x.roundRect(left,top,w,h,r);x.fill()}
    function font(size,w=800){x.font=w+" "+size+'px "Apple SD Gothic Neo","Malgun Gothic",sans-serif'}
    function label(t,a,b,size,w,col){font(size,w);x.fillStyle=col;x.fillText(t,a,b)}
    x.textBaseline="top";x.fillStyle=paper;x.fillRect(0,0,1080,1920);
    const i=photos.indexOf(PAGE==="some7"?"love":PAGE);
    const photo=new Image();
    photo.src="../assets/"+(i<0?"coast.webp":"scenes-"+(Math.floor(i/6)+1)+".webp");
    let photoReady=false;
    try{
      await photo.decode();
      const w=photo.naturalWidth/(i<0?1:2),h=photo.naturalHeight/(i<0?1:3);
      const cropW=Math.min(w,h*2.4)*.96,cropH=cropW/2.4;
      const sx=(i<0?0:i%2)*w+(w-cropW)/2,sy=(i<0?0:Math.floor(i%6/2))*h+(h-cropH)/2;
      x.drawImage(photo,sx,sy,cropW,cropH,0,0,1080,450);
      photoReady=true;
    }catch{}
    const lineY=photoReady?515:195;
    box(91,lineY,58,58,17,ink);x.beginPath();x.strokeStyle=tone;x.lineWidth=8;
    x.lineJoin="round";x.lineCap="round";x.moveTo(105,lineY+30);x.lineTo(117,lineY+40);x.lineTo(137,lineY+17);x.stroke();
    label("아임인픽",168,lineY+5,44,900,ink);
    x.textAlign="right";label("나의 결과",986,lineY+9,36,700,"#42515d");x.textAlign="left";
    const split=(txt,width)=>{
      const out=[];
      for(const part of String(txt).split("\n")){
        let line="";
        for(const word of part.split(/\s+/)){
          const next=line?line+" "+word:word;
          if(x.measureText(next).width<=width){line=next;continue}
          if(line)out.push(line);line="";
          for(const ch of word){if(x.measureText(line+ch).width>width){out.push(line);line=""}line+=ch}
        }
        out.push(line);
      }
      return out;
    };
    let layout,height,scale=1;
    do{
      height=0;
      layout=lines.map((l,i)=>{
        const size=Math.round(Math.min(l.size||54,i===0?45:128)*scale),w=l.weight||800;
        font(size,w);const rows=split(l.t,884),lh=Math.ceil(size*1.39);
        const gap=i?Math.round(Math.max(20,Math.min(68,l.gap||32))*scale):0;
        height+=rows.length*lh+gap;
        return {size,w,rows,lh,gap};
      });
      scale*=.95;
    }while(height>920&&scale>.1);
    let y=lineY+104+(920-height)/2;
    const biggest=Math.max(...layout.map(l=>l.size));
    layout.forEach(({rows,size,w,lh,gap},i)=>{
      y+=gap;
      for(const line of rows){
        font(size,w);
        if(size===biggest)box(88,y+size*.75,x.measureText(line).width+14,size*.32,6,tone);
        label(line,94,y,size,w,i===0?"#465967":ink);y+=lh;
      }
    });
    box(94,1602,892,3,1,"#c2c4bb");
    label("친구라면 어떤 결과가 나올까요?",94,1652,43,800,ink);
    label(new URL(shareOrigin).hostname,94,1731,35,600,"#42515d");
    const a=document.createElement("a");a.download=(file||"pick")+".png";a.href=c.toDataURL("image/png");a.click();toast("이미지 저장을 요청했어요");
  }catch(e){toast("여기서는 저장이 막혀 있어요")}
}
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
const photos=["groupchat","gaming","work","love","photo","spell","food","sports","money","receipt","campus","cooking","battery","family","quit","proverb","unpicked","kakao"];
function scene(id){
  const frame=document.createElement("span");
  frame.className="scene";frame.setAttribute("aria-hidden","true");
  const i=photos.indexOf(id==="some7"?"love":id);
  if(i<0)frame.classList.add("coast");
  else{
    frame.classList.add("sheet"+(1+Math.floor(i/6)));
    frame.style.setProperty("--col",i%2);frame.style.setProperty("--row",Math.floor(i%6/2));
  }
  return frame;
}
function init(o){
 PAGE=o.id;
 const f=param("from");
 if(f==="hub"||CATALOG.some(c=>c.id===f&&!c.manual)||/^(ig|pilot)-(friends|family|group|game|campus|receipt|spell|quiz|travel|sports|gaming|cooking|photo)-w[1-9][0-9]{0,2}$/.test(f))source="from:"+f;
 else if(/^#pick=[a-z0-9]{1,7}-[0-9]$/.test(location.hash)||param("r")||param("s")||param("e"))source="friend";
 const start=document.querySelector(".wrap .hd")?.parentNode||$("s-start");
 if(start){
  const nav=document.createElement("nav");nav.className="picknav";
  nav.innerHTML='<a href="../">← 아임인픽</a><a href="../privacy/">개인정보 처리방침</a>';
  start.prepend(nav);
  if(start.id==="s-start"){
    nav.after(scene(o.id));start.classList.add("cover");
  }
 }
}
window.PICK={shareOrigin,scene,init,track,shuffle,show,toast,buzz,param,setUrl,share,copyLink,saveImage,renderNext,$,CATALOG};
})();
