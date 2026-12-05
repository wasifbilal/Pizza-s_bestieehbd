const gift=document.getElementById("gift");
const reveal=document.getElementById("reveal");
const caption=document.getElementById("giftCaption");
let opened=false;
function burst(count=34){
  const symbols=["♡","✦","✧","🎀","✨","🌸"];
  for(let i=0;i<count;i++){
    const el=document.createElement("span");
    el.className="confetti";
    el.textContent=symbols[Math.floor(Math.random()*symbols.length)];
    el.style.left=Math.random()*100+"vw";
    el.style.top=(58+Math.random()*35)+"vh";
    el.style.animationDelay=(Math.random()*.7)+"s";
    el.style.color=["#ff9ed6","#e4b6ff","#ffe0a8","#ffc2eb"][i%4];
    document.body.appendChild(el);
    setTimeout(()=>el.remove(),3300);
  }
}
gift.addEventListener("click",()=>{
  if(opened){burst(18);return;}
  opened=true;
  gift.classList.add("opened");
  reveal.classList.add("show");
  caption.textContent="A little happiness, wrapped just for you ♡";
  burst(48);
});
const toast=document.getElementById("toast");
document.getElementById("wishButton").addEventListener("click",()=>{
  burst(55);
  toast.classList.add("show");
  setTimeout(()=>toast.classList.remove("show"),3200);
});
