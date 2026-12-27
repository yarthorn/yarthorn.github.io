(function(){
  var d=document,u=navigator.userAgent,lang=d.documentElement.lang;
  // язык: с главной уводим один раз, дальше как выбрал человек
  try{
    var saved=localStorage.getItem("lang");
    if(d.body.dataset.root!==undefined&&!saved){
      var w=(navigator.languages||[navigator.language||""]).map(function(x){return x.slice(0,2)}).find(function(x){return x=="en"||x=="ru"||x=="uk"});
      if(w&&w!="en"){localStorage.setItem("lang",w);location.replace(w+"/"+location.hash);return}
    }
    d.querySelectorAll(".lg a").forEach(function(a){a.addEventListener("click",function(){localStorage.setItem("lang",a.lang)})});
  }catch(e){}
  // система: нужная кнопка первой
  var android=/Android/.test(u),win=/Windows/.test(u),apple=/iPhone|iPad|Macintosh/.test(u),linux=!android&&/Linux|X11/.test(u);
  if(win){d.querySelectorAll(".get").forEach(function(g){var a=g.children[0],b=g.children[1];g.insertBefore(b,a);a.className="btn alt";b.className="btn main"})}
  var n=d.querySelector(".note");if(apple)n.textContent=n.dataset.apple;else if(linux)n.textContent=n.dataset.linux;
  // адрес: серверы меняются один круг и останавливаются
  var dom=d.querySelector(".dom"),list=dom.dataset.list.split(" "),i=0;
  if(!matchMedia("(prefers-reduced-motion:reduce)").matches){
    var t=setInterval(function(){
      if(d.hidden)return;
      i++;var a=dom.lastElementChild,b=d.createElement("span");dom.querySelectorAll(".out").forEach(function(x){x.remove()});
      a.className="out";b.className="new";b.textContent=list[i];dom.appendChild(b);
      if(i==list.length-1)clearInterval(t);
    },2300);
  }
  // тема и цвет
  var look=d.querySelector(".look"),img=look.querySelector("img"),base=img.src.replace(/chat-.*$/,"");
  look.addEventListener("change",function(){
    var th=look.querySelector("[name=th]:checked").value,c=look.querySelector("[name=co]:checked").value;
    look.classList.toggle("dk",th=="dark");look.style.setProperty("--c","#"+c);img.src=base+"chat-"+th+"-"+c+".webp";
  });
  look.addEventListener("pointerenter",function(){["light","dark"].forEach(function(t){look.querySelectorAll("[name=co]").forEach(function(c){new Image().src=base+"chat-"+t+"-"+c.value+".webp"})})},{once:true});
})();
