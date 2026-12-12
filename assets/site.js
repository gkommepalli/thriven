(function(){
  var btn=document.getElementById("shMenu"),links=document.getElementById("shLinks");
  if(btn&&links){
    btn.addEventListener("click",function(){var o=links.classList.toggle("open");btn.setAttribute("aria-expanded",String(o));btn.textContent=o?"\u00d7":"\u2630";});
    links.querySelectorAll("a").forEach(function(a){a.addEventListener("click",function(){links.classList.remove("open");btn.setAttribute("aria-expanded","false");btn.textContent="\u2630";});});
  }
  document.querySelectorAll("[data-year]").forEach(function(e){e.textContent=new Date().getFullYear();});
})();
