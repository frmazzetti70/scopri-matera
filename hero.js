/* Foto di apertura: cambia con l'ora (giorno, tramonto, notte). Per provarne una: aggiungi ?foto=giorno, ?foto=tramonto o ?foto=notte all'indirizzo. */
(function(){
  var P={
    giorno:["https://iili.io/oCQMozv.jpg","https://iili.io/oCQM77n.png"],
    tramonto:["https://iili.io/oCQMAgt.jpg","https://iili.io/oCQM0X4.png"],
    notte:["https://iili.io/oCQMzsp.jpg","https://iili.io/oCQMamG.png"]
  };
  function pick(){
    var q=(location.search.match(/foto=(giorno|tramonto|notte)/)||[])[1];if(q)return q;
    var d=new Date(),doy=(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/864e5;
    var tram=18.55-1.95*Math.cos(2*Math.PI*(doy+10)/365);   /* ora del tramonto a Matera, circa */
    var alba=7.2-0.47*(tram-16.6);
    var h=d.getHours()+d.getMinutes()/60;
    if(h>=tram+0.6||h<alba)return "notte";
    if(h>=tram-1||h<alba+0.7)return "tramonto";
    return "giorno";
  }
  var n=pick(),w=function(u){return "https://wsrv.nl/?url="+u.replace("https://","")};
  var OX={giorno:.38,tramonto:.5,notte:.47},OY={giorno:.6,tramonto:.5,notte:.6};   /* centro dell'inquadratura sul telefono */
  window.HERO={nome:n,ox:OX[n],oy:OY[n],img:[w(P[n][0]),P[n][0]],dep:[w(P[n][1]),P[n][1]]};
  document.documentElement.style.setProperty("--hero-bg",'url("'+w(P[n][0])+'"),url("'+P[n][0]+'")');
})();
