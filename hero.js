/* Foto di apertura della pagina principale: Via Santa Cesarea. */
(function(){
  var IMG="https://iili.io/onO4s0x.jpg", DEP="https://iili.io/onO4ZJV.png";
  var w=function(u){return "https://wsrv.nl/?url="+u.replace("https://","")};
  window.HERO={nome:"cesarea",ox:.52,oy:.52,img:[w(IMG),IMG],dep:[w(DEP),DEP]};
  document.documentElement.style.setProperty("--hero-bg",'url("'+w(IMG)+'"),url("'+IMG+'")');
  /* testo sotto il titolo adatto a questa foto */
  var VECCHIO=", di giorno, al tramonto o di notte, secondo l'ora in cui la apri.";
  function fix(){var p=document.querySelector(".hero.window .side p");if(p&&p.textContent.indexOf(VECCHIO)>=0)p.textContent=p.textContent.replace(VECCHIO,".")}
  new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true});
})();
