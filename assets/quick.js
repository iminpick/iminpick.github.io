
function quickTest(T){
  const P=PICK,$=P.$;P.init({id:T.id});
  let i=0,ans=[],t0=0,lock=false,qs=[],res=null;
  const first=T.questions[0], canInvite=!T.feedback;
  const plain=html=>{const t=document.createElement("div");t.innerHTML=html.replace(/<br\s*\/?>/gi," ");return t.textContent.trim()};
  const prompt=plain(first.q);
  const version=Array.from(JSON.stringify([T.id,prompt,...first.o.map(o=>o[0])])).reduce((h,c)=>Math.imul(h^c.codePointAt(0),16777619)>>>0,2166136261).toString(36);
  const incoming=location.hash.match(/^#pick=([a-z0-9]{1,7})-([0-9])$/);
  const fr=!incoming&&T.friend&&T.friend();if(fr){$("pre").textContent="친구 결과 도착";$("hook").replaceChildren(document.createTextNode(fr[0]),document.createElement("br"),document.createTextNode(fr[1]));$("go").textContent="나도 해보기"}
  if(canInvite&&incoming){
    P.setUrl("");
    const target=Number(incoming[2]);
    if(incoming[1]===version&&first.o[target]){
      $("pre").textContent="친구가 보낸 한 문제";
      $("hook").textContent="친구라면 뭘 골랐을까요?";
      document.querySelector(".cover .scene")?.remove();$("intro").hidden=true;$("guess").hidden=false;
      $("guessQ").textContent=prompt;
      $("go").textContent="건너뛰고 내 테스트 하기";
      for(const o of P.shuffle(first.o)){
        const b=document.createElement("button");
        b.className="ch";b.textContent=o[0];
        b.onclick=()=>{
          const correct=first.o[target]===o;
          for(const el of $("optsGuess").children){
            el.disabled=true;
            el.classList.add(el.textContent===first.o[target][0]?"pick":el===b?"attempt":"fade");
          }
          $("revealGuess").textContent=correct?"맞혔어요! 친구 말투로 읽으셨죠?":"친구는 ‘"+first.o[target][0]+"’ 쪽이래요";
          $("go").textContent="이번엔 내가 골라 보기";
          $("go").scrollIntoView({block:"nearest"});
        };
        $("optsGuess").append(b);
      }
    }else $("intro").textContent="친구가 보낸 뒤 문제가 바뀌었어요 ㆍ 새 문제로 해 보세요";
  }
  function compare(){
    const box=$("compare");box.hidden=true;
    if(!fr||!res.compareText)return;
    const head=document.createElement("strong");head.textContent=fr[0];
    const body=document.createElement("p");body.textContent=res.compareText;
    box.replaceChildren(head,body);box.hidden=false;
  }
  function start(){P.track("start");i=0;ans=[];qs=T.questions.map(q=>({...q,o:T.shuffle?P.shuffle(q.o):q.o}));P.show("s-quiz");ask()}
  function ask(){
    lock=false;$("steps").style.width=((i+1)/qs.length*100)+"%";const it=qs[i];P.track("q"+(i+1));
    $("count").textContent=(i+1)+"/"+qs.length;$("q").innerHTML=it.q;$("ctx").textContent=typeof it.ctx==="function"?it.ctx(ans):(it.ctx||"");
    $("choices").innerHTML="";
    it.o.forEach((o,k)=>{const b=document.createElement("button");b.className="ch";b.textContent=o[0];b.onclick=()=>pick(k,b);$("choices").appendChild(b)});
    t0=performance.now();
  }
  function rec(k,missed){const it=qs[i];ans.push({q:it.q.replace(/<[^>]+>/g,""),pick:k<0?null:it.o[k][0],data:k<0?null:it.o[k][1],others:it.o.filter((_,j)=>j!==k).map(o=>o[1]),otherText:it.o.filter((_,j)=>j!==k).map(o=>o[0]),ms:performance.now()-t0,miss:missed})}
  function pick(k,b){
    if(lock)return;lock=true;rec(k,false);if(i===0)ans[0].index=first.o.indexOf(qs[0].o[k]);P.buzz(10);
    const kids=[...$("choices").children];
    if(T.feedback){const okk=qs[i].o.findIndex(o=>o[1]&&o[1].ok);kids.forEach((c,j)=>{if(j===okk)c.classList.add("ok");else if(c===b)c.classList.add("no");else c.classList.add("fade")});setTimeout(next,700)}
    else{kids.forEach(c=>c.classList.add(c===b?"pick":"fade"));setTimeout(next,180)}
  }
  function next(){i++;i<qs.length?ask():finish()}
  function finish(){
    P.show("s-wait");
    res=T.compute(ans);if(res.q)P.setUrl(res.q);
    setTimeout(()=>{P.buzz([15,60,15]);
      $("hit").innerHTML=res.hit;$("tname").textContent=res.name||"";$("list").innerHTML=(res.lines||[]).map(x=>"<p>"+x+"</p>").join("");$("extra").innerHTML=res.html||"";
      compare();
      if(canInvite&&ans[0].index>=0){
        $("hintQ").textContent=prompt;$("hintA").textContent="내 답  ·  "+ans[0].pick;
        $("challenge").hidden=false;
        $("invite").onclick=()=>P.share("나 이거 뭐 골랐게? ㅋㅋ "+prompt,"#pick="+version+"-"+ans[0].index);
      }
      document.title=(res.name?res.name+" | ":"")+document.title.split(" | ").pop();
      P.show("s-result");P.track("finish");P.renderNext($("next"));
      [...$("s-result").children].forEach((e,k)=>{e.classList.remove("show");setTimeout(()=>e.classList.add("show"),k*75)});
    },350);
  }
  $("go").onclick=start;
  $("again").onclick=()=>{P.track("retry");P.setUrl("");start()};
  $("share").onclick=()=>P.share(res.share,res.q||"");
  $("copy").onclick=()=>P.copyLink(res.q||"");
  $("save").onclick=()=>P.saveImage(res.img,T.id,res.imgBg);
}
