/* Foto di apertura della pagina principale: l'arco nei Sassi. */
(function(){
  var IMG="https://iili.io/onAsWPV.jpg", DEP="https://iili.io/onAseAg.png";
  var w=function(u){return "https://wsrv.nl/?url="+u.replace("https://","")};
  window.HERO={nome:"arco",ox:.52,oy:.5,img:[w(IMG),IMG],dep:[w(DEP),DEP]};
  document.documentElement.style.setProperty("--hero-bg",'url("'+w(IMG)+'"),url("'+IMG+'")');
  /* testo sotto il titolo adatto a questa foto */
  var VECCHIO=", di giorno, al tramonto o di notte, secondo l'ora in cui la apri.";
  function fix(){var p=document.querySelector(".hero.window .side p");if(p&&p.textContent.indexOf(VECCHIO)>=0)p.textContent=p.textContent.replace(VECCHIO,".")}
  new MutationObserver(fix).observe(document.documentElement,{childList:true,subtree:true});
})();
