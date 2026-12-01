/* ============ DATI DA COMPLETARE ============
   Inserisci qui i contatti: se un campo resta vuoto non viene mostrato. */
const CONTATTI = {
  struttura: "Palazzo Enselmi",
  indirizzo: "Via Santa Cesarea 3, 75100 Matera",
  telefono: "",       // es. "+39 333 1234567"
  whatsapp: "",       // es. "+39 333 1234567"
  email: "",          // es. "info@palazzoenselmi.it"
  instagram: "",      // es. "https://www.instagram.com/palazzoenselmi/"
  airbnb10: "https://www.airbnb.it/rooms/38972632",
  airbnb11: "https://www.airbnb.it/rooms/38971730"
};

/* ============ STRUTTURA DEL MENU (come il modello) ============ */
const MENU_INFO = [
  ["territorio","Territorio"],["come-arrivare","Come arrivare"],["parcheggi","Parcheggi"],["mobilita","Mobilità"]
];
const MENU_VEDERE = [
  ["Da vedere"],
  ["musei","Musei"],["monumenti","Monumenti"],["chiese","Chiese"],["sassi","Sasso Barisano e Sasso Caveoso"],
  ["chiese-rupestri","Chiese rupestri e Cripta"],["murgia","Parco della Murgia"],["punti-panoramici","Punti panoramici"],["biblioteca","Biblioteca"],
  ["Vivere la città"],
  ["eventi","Eventi"],["servizi","Servizi"],["guide","Guide turistiche e ambientali"],["noleggio","Noleggio bici ed e-bike"],
  ["dormire","Dormire"],["mangiare","Mangiare"],["bar-e-caffe","Bar e caffè"],["cantine","Cantine e aziende agricole"],
  ["alimentari","Alimentari e supermercati"],["shopping","Shopping"],["sport","Sport e outdoor"],["esperienze","Esperienze"]
];

/* ============ CONTENUTI ============ */
const L = (u,t)=>`<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
const FOTO = {"sassi": {"file": "sassi.jpg", "titolo": "View of Sassi di Matera, Matera, Italy (PPL2-Enhanced) julesvernex2", "autore": "Jules Verne Times Two", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:View_of_Sassi_di_Matera,_Matera,_Italy_(PPL2-Enhanced)_julesvernex2.jpg"}, "barisano": {"file": "barisano.jpg", "titolo": "Sasso Barisano (Matera) 04", "autore": "Bernard Gagnon", "licenza": "CC BY 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Sasso_Barisano_(Matera)_04.jpg"}, "cattedrale": {"file": "cattedrale.jpg", "titolo": "Cathedral (Matera) 01", "autore": "Bernard Gagnon", "licenza": "CC BY 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Cathedral_(Matera)_01.jpg"}, "palombaro": {"file": "palombaro.jpg", "titolo": "Piazza Vittorio Veneto (Matera)", "autore": "Bernard Gagnon", "licenza": "CC BY 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Piazza_Vittorio_Veneto_(Matera).jpg"}, "murgia": {"file": "murgia.jpg", "titolo": "Matera - View from Belvedere Murgia Timone - 06", "autore": "Benjamin Smith", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Matera_-_View_from_Belvedere_Murgia_Timone_-_06.jpg"}, "sanpietro": {"file": "sanpietro.jpg", "titolo": "Matera - San Pietro Caveoso - 05", "autore": "Benjamin Smith", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Matera_-_San_Pietro_Caveoso_-_05.jpg"}, "idris": {"file": "idris.jpg", "titolo": "Santa Maria di Idris (Matera) 03", "autore": "Bernard Gagnon", "licenza": "CC BY 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Santa_Maria_di_Idris_(Matera)_03.jpg"}, "casagrotta": {"file": "casagrotta.jpg", "titolo": "Casa Grotta di Vico Solitario 03", "autore": "Superchilum", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Casa_Grotta_di_Vico_Solitario_03.jpg"}, "musma": {"file": "musma.jpg", "titolo": "Matera musma", "autore": "Velvet", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Matera_musma.JPG"}, "tramontano": {"file": "tramontano.jpg", "titolo": "Castello Tramontano - Matera 02", "autore": "Diego Baglieri", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Castello_Tramontano_-_Matera_02.jpg"}, "rupestre": {"file": "rupestre.jpg", "titolo": "Matera - Via Madonna delle Virtù - 2", "autore": "Benjamin Smith", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Matera_-_Via_Madonna_delle_Virt%C3%B9_-_2.jpg"}, "vittorioveneto": {"file": "vittorioveneto.jpg", "titolo": "Piazza Vittorio Veneto (Matera)", "autore": "Bernard Gagnon", "licenza": "CC BY 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Piazza_Vittorio_Veneto_(Matera).jpg"}, "belvedere": {"file": "belvedere.jpg", "titolo": "Matera from Piazzetta Pascoli-2930", "autore": "Isiwal", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Matera_from_Piazzetta_Pascoli-2930.jpg"}, "notte": {"file": "notte.jpg", "titolo": "I sassi di matera di notte", "autore": "Il cama", "licenza": "CC BY 2.0", "pagina": "https://commons.wikimedia.org/wiki/File:I_sassi_di_matera_di_notte.jpg"}, "pane": {"file": "pane.jpg", "titolo": "Pane di Matera (cropped)", "autore": "Kars Alfrink", "licenza": "CC BY 2.0", "pagina": "https://commons.wikimedia.org/wiki/File:Pane_di_Matera_(cropped).jpg"}, "orecchiette": {"file": "orecchiette.jpg", "titolo": "Orecchiette Pasta", "autore": "Liveon001 © Travis K. Witt", "licenza": "CC BY-SA 3.0", "pagina": "https://commons.wikimedia.org/wiki/File:Orecchiette_Pasta.JPG"}, "cruschi": {"file": "cruschi.jpg", "titolo": "Pasta peperoni cruschi", "autore": "Generale Lee", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Pasta_peperoni_cruschi.jpg"}, "bruna": {"file": "bruna.jpg", "titolo": "Festa della Bruna matera", "autore": "Matteomarchitelli", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Festa_della_Bruna_matera.jpg"}, "concerto": {"file": "concerto.jpg", "titolo": "Max M Fisher Music Center", "autore": "Andrew Jameson", "licenza": "CC BY-SA 3.0", "pagina": "https://commons.wikimedia.org/wiki/File:Max_M_Fisher_Music_Center.jpg"}, "mostra": {"file": "mostra.jpg", "titolo": "Paolo Monti - Servizio fotografico (Milano, 1962) - BEIC 6346535", "autore": "Paolo Monti", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Paolo_Monti_-_Servizio_fotografico_(Milano,_1962)_-_BEIC_6346535.jpg"}, "mercatino": {"file": "mercatino.jpg", "titolo": "Meraner Weihnacht-Mercatino di Natale Merano", "autore": "Kurverwaltung Meran", "licenza": "CC BY-SA 2.0", "pagina": "https://commons.wikimedia.org/wiki/File:Meraner_Weihnacht-Mercatino_di_Natale_Merano.jpg"}, "teatro": {"file": "teatro.jpg", "titolo": "Sabbioneta - Teatro all'Antica (Interno - Palco)", "autore": "Viaggiamocela", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Sabbioneta_-_Teatro_all%27Antica_(Interno_-_Palco).jpg"}, "craco": {"file": "craco.jpg", "titolo": "Craco il paese fantasma", "autore": "Maurizio Moro5153", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Craco_il_paese_fantasma.jpg"}, "montescaglioso": {"file": "montescaglioso.jpg", "titolo": "Montescaglioso innevata", "autore": "Anna Nicoletta Menzella", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Montescaglioso_innevata.jpg"}, "miglionico": {"file": "miglionico.jpg", "titolo": "Castello del Malconsiglio (Miglionico) 01", "autore": "DinaBenedettoFerrandina", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Castello_del_Malconsiglio_(Miglionico)_01.jpg"}, "trekking": {"file": "trekking.jpg", "titolo": "Veduta di Matera dalla Gravina", "autore": "Giorgio Bonvicini", "licenza": "CC BY-SA 3.0", "pagina": "https://commons.wikimedia.org/wiki/File:Veduta_di_Matera_dalla_Gravina.jpg"}, "apecalessino": {"file": "apecalessino.jpg", "titolo": "Piaggio Ape Calessino BW 2025-04-29 09-47-08", "autore": "Berthold Werner", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Piaggio_Ape_Calessino_BW_2025-04-29_09-47-08.jpg"}, "sangiovanni": {"file": "sangiovanni.jpg", "titolo": "Matera san giovanni", "autore": "Velvet", "licenza": "CC BY-SA 4.0", "pagina": "https://commons.wikimedia.org/wiki/File:Matera_san_giovanni.JPG"}};

const FOTO_DIR="img/foto/";
const PAGE_PHOTO={territorio:"sassi","come-arrivare":"vittorioveneto",parcheggi:"vittorioveneto",mobilita:"apecalessino",musei:"musma",monumenti:"palombaro",chiese:"cattedrale",sassi:"barisano","chiese-rupestri":"cripta",murgia:"murgia","punti-panoramici":"belvedere",biblioteca:"vittorioveneto",eventi:"notte",servizi:"vittorioveneto",guide:"barisano",noleggio:"trekking",dormire:"notte",mangiare:"pane","bar-e-caffe":"belvedere",cantine:"belvedere",alimentari:"pane",shopping:"cuccu",sport:"trekking",esperienze:"apecalessino","matera-in-24-ore":"notte","matera-in-un-weekend":"sassi","matera-in-una-settimana":"murgia","crediti-foto":"sassi"};
const CARD_PHOTO={"MUSMA":"musma","Casa Grotta di Vico Solitario":"casagrotta","Palombaro Lungo":"palombaro","Piazza Vittorio Veneto":"vittorioveneto","Castello Tramontano":"tramontano","Cattedrale e Piazza Duomo":"cattedrale","Cattedrale della Madonna della Bruna e di Sant'Eustachio":"cattedrale","San Pietro Caveoso":"sanpietro","Santa Maria de Idris":"idris","Cripta del Peccato Originale":"cripta","Madonna delle Virtù e San Nicola dei Greci":"rupestre","Belvedere Luigi Guerricchio":"belvedere","Belvedere di Murgia Timone":"murgia","Piazza Duomo":"cattedrale","Tour in Ape calessino":"apecalessino","Ape calessino":"apecalessino","Tramonto a Murgia Timone":"murgia","Visita al Palombaro Lungo":"palombaro","Presepe Vivente":"notte","Gita a Craco o Altamura":"craco","Corso di cucina":"orecchiette","Trekking nella Gravina":"trekking","Il cuccù":"cuccu","San Giovanni Battista":"sangiovanni","Festa della Madonna della Bruna":"bruna","Forni":"pane","Visita classica dei Sassi":"barisano","Tour serali":"notte","Aperitivo con vista":"belvedere","E-bike per la Murgia":"trekking"};
const CAT_ALIAS={presepe:"notte",sagra:"pane",festa:"bruna",natale:"notte",visita:"sassi",escursione:"murgia",cibo:"orecchiette"};
function fsrc(file){return FOTO_DIR+file}
function falt(file){return (window.FOTO_EMBEDDED&&window.FOTO_EMBEDDED[file])||""}
/* se una foto non è ancora nel sito, la prende dal server di riserva */
document.addEventListener("error",function(e){const i=e.target;if(!i||i.tagName!=="IMG"||i.dataset.tried)return;const m=(i.getAttribute("src")||"").match(/^img\/foto\/(.+)$/);const a=m&&falt(m[1]);if(a){i.dataset.tried="1";e.stopPropagation();i.src=a}},true);
function hasFoto(k){return k&&FOTO[k]}
function fotoCredit(k){const f=FOTO[k];return `Foto: <a href="${f.pagina}" target="_blank" rel="noopener">${esc(f.autore)}</a> · ${esc(f.licenza)} · Wikimedia Commons`}
function fig(k,cls){if(!hasFoto(k))return "";const f=FOTO[k];return `<figure class="${cls||"ph"}"><img src="${fsrc(f.file)}" alt="${esc(f.titolo)}" loading="lazy" onerror="this.closest('figure').hidden=true"><figcaption>${fotoCredit(k)}</figcaption></figure>`}
function creditsPage(){
  const items=Object.values(FOTO).map(f=>`<li><b>${esc(f.titolo)}</b><br>${esc(f.autore)} · ${esc(f.licenza)} · <a href="${f.pagina}" target="_blank" rel="noopener">Wikimedia Commons</a></li>`).join("");
  return `<div class="prose"><p>Le foto della guida provengono da Wikimedia Commons e sono usate secondo le rispettive licenze Creative Commons, citando autore e fonte. La foto di apertura è di Palazzo Enselmi. Le immagini degli eventi sono tratte dalle pagine indicate in ciascun evento, di cui è riportata la fonte.</p></div><ul class="credits-list" style="padding:0;margin-top:18px">${items}</ul>`;
}

let WEEK = {"aggiornato":"","settimana":"","eventi":[],"prossimi":[]};
function esc(t){return String(t||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
function weekRow(e){
  const parts=String(e.data||"").split(" ");const big=parts[0]||"";const small=parts.slice(1).join(" ")||"";
  const link=/^https?:/.test(e.link||"")?`<a class="src" href="${esc(e.link)}" target="_blank" rel="noopener">Dettagli</a>`:"";
  let ph="";
  if(e.foto){ph=`<figure><img src="${esc(e.foto)}" alt="${esc(e.titolo)}" loading="lazy" onerror="this.closest('figure').hidden=true"><figcaption>Foto: <a href="${esc(e.foto_link||e.link||"#")}" target="_blank" rel="noopener">${esc(e.foto_fonte||"fonte")}</a></figcaption></figure>`}
  else if((function(){const ck=String(e.comune||"").toLowerCase().split(/[ ,]/)[0];return ck&&ck!=="matera"&&hasFoto(ck)&&(e._k=ck)})()||hasFoto(CAT_ALIAS[e.categoria]||e.categoria)){const f=FOTO[e._k||CAT_ALIAS[e.categoria]||e.categoria];ph=`<figure><img src="${fsrc(f.file)}" alt="" loading="lazy" onerror="this.closest('figure').hidden=true"><figcaption>Foto di repertorio: <a href="${f.pagina}" target="_blank" rel="noopener">${esc(f.autore)}</a> · ${esc(f.licenza)}</figcaption></figure>`}
  return `<article class="event${ph?" with-ph":""}">${ph}<div class="date"><b>${esc(big)}</b><span>${esc(small)}${e.giorno?" · "+esc(e.giorno):""}</span></div><div><h3>${esc(e.titolo)}</h3><div class="where">${esc(e.comune)}${e.luogo?" · "+esc(e.luogo):""}</div><p>${esc(e.descrizione)}</p>${link}</div></article>`;
}
function weekRows(n){return WEEK.eventi.length?WEEK.eventi.slice(0,n).map(weekRow).join(""):`<p class="week-meta">Caricamento degli eventi della settimana…</p>`}
function nextRows(){return (WEEK.prossimi||[]).map(e=>weekRow(e)).join("")}
function weekMeta(){return WEEK.settimana?`Settimana ${esc(WEEK.settimana)} · aggiornato il ${esc(WEEK.aggiornato.split("-").reverse().join("/"))}`:""}
function fillWeek(){
  const set=(id,html)=>{const el=document.getElementById(id);if(el)el.innerHTML=html};
  set("week-home",weekRows(4));set("week-page",weekRows(99));set("next-page",nextRows());
  set("week-meta-home",weekMeta());set("week-meta-page",weekMeta());
}
(window.EVENTI_EMBEDDED?Promise.resolve({ok:true,json:()=>window.EVENTI_EMBEDDED}):fetch("eventi.json",{cache:"no-store"})).then(r=>r.ok?r.json():Promise.reject()).then(j=>{WEEK=j;fillWeek()}).catch(()=>{
  const el=document.getElementById("week-home")||document.getElementById("week-page");
  if(el) el.innerHTML=`<p class="week-meta">Eventi della settimana non disponibili al momento.</p>`;
});

const EVENTS = [
  {d:"5–6",m:"dic",t:"Presepe Vivente nei Sassi",p:"XVI edizione. Weekend di dicembre e 2–3 gennaio 2027: 5–6, 12–13, 19–20, 26–27 dicembre. Percorso di circa 1,5 km nel Sasso Caveoso. Biglietti su presepematera.it."},
  {d:"12–13",m:"dic",t:"Presepe Vivente nei Sassi",p:"Secondo weekend del presepe. Biglietterie anche in Piazza San Francesco e Piazza San Pietro Caveoso."},
  {d:"19–20",m:"dic",t:"Presepe Vivente nei Sassi",p:"Terzo weekend. Prenota in anticipo: è l'evento più richiesto dell'inverno."},
  {d:"2–3",m:"gen",t:"Presepe Vivente nei Sassi",p:"Ultime date dell'edizione 2026/2027."},
  {d:"2",m:"lug",t:"Festa della Madonna della Bruna",p:"La festa patronale: processione dei pastori all'alba, il carro trionfale in cartapesta e, a sera, lo \"strazzo\" del carro in Piazza Vittorio Veneto, seguito dai fuochi."}
];

const PAGES = {
territorio:{title:"Territorio",eyebrow:"Info",intro:"Matera sorge sul bordo della Gravina, un profondo canyon scavato nel calcare della Murgia. I suoi Sassi, abitati da millenni, sono Patrimonio UNESCO dal 1993.",
 body:`<div class="cols"><div class="prose">
 <p>La città ha circa 60.000 abitanti ed è capoluogo di provincia in Basilicata, al confine con la Puglia. Il centro storico è diviso in due grandi anfiteatri naturali, il <b>Sasso Barisano</b> e il <b>Sasso Caveoso</b>, separati dallo sperone della <b>Civita</b> su cui si trova la Cattedrale. Sopra i Sassi c'è il <b>Piano</b>, la città sei-ottocentesca con piazze, palazzi e chiese barocche.</p>
 <h3>Dalla vergogna alla rinascita</h3>
 <p>Negli anni Cinquanta le condizioni di vita nei Sassi divennero un caso nazionale e gli abitanti furono trasferiti in nuovi quartieri. Dagli anni Ottanta è iniziato il recupero: oggi le antiche case scavate ospitano abitazioni, botteghe, ristoranti e strutture ricettive. Nel 1993 i Sassi e il Parco delle Chiese Rupestri sono entrati nella lista UNESCO, e nel 2019 Matera è stata Capitale Europea della Cultura.</p>
 <h3>Il paesaggio intorno</h3>
 <p>Di fronte ai Sassi, oltre la Gravina, si estende l'altopiano della <b>Murgia Materana</b>: un parco con decine di chiese rupestri, villaggi neolitici e sentieri panoramici. La città è stata anche il set di molti film, da <i>Il Vangelo secondo Matteo</i> di Pasolini a <i>La Passione di Cristo</i> e <i>No Time To Die</i>.</p>
 </div><aside class="side"><div class="note"><p><b>In breve</b><br>Altitudine circa 400 m · UNESCO dal 1993 · Capitale Europea della Cultura 2019 · Clima: estati calde e secche, inverni freschi.</p></div>
 <div class="note"><p><b>Consiglio</b><br>Nei Sassi si cammina su scale e basoli di pietra: scarpe comode sempre, e una torcia del telefono la sera.</p></div></aside></div>`},

"come-arrivare":{title:"Come arrivare",eyebrow:"Info",intro:"L'aeroporto più vicino è Bari, a circa 60 km. Matera non è sulla rete Trenitalia: si arriva con il treno delle Ferrovie Appulo Lucane, in bus o in auto.",
 body:`<div class="table-wrap"><table><thead><tr><th>Mezzo</th><th>Da dove</th><th>Durata indicativa</th><th>Note</th></tr></thead><tbody>
 <tr><td><b>Aereo + navetta</b></td><td>Aeroporto di Bari</td><td>circa 1 h 15'</td><td>Navette dirette aeroporto–Matera (es. Pugliairbus), biglietti online o in aeroporto. Taxi o transfer privato: circa 90–120 € a tratta.</td></tr>
 <tr><td><b>Treno FAL</b></td><td>Bari Centrale</td><td>circa 1 h 30'</td><td>Treni regionali circa ogni ora fino a Matera Centrale, in pieno centro. Orari su ${L("https://ferrovieappulolucane.it","ferrovieappulolucane.it")}.</td></tr>
 <tr><td><b>Bus</b></td><td>Bari, Napoli, Roma</td><td>Bari 1 h 15' · Napoli 4 h · Roma 5 h</td><td>Marinobus, Flixbus, Miccolis e altre linee. Arrivo al Terminal Bus di via Don Luigi Sturzo o a Matera Centrale.</td></tr>
 <tr><td><b>Auto</b></td><td>Bari</td><td>circa 1 h (65 km)</td><td>SS96 verso Altamura, poi SS99 per Matera. Il centro storico è ZTL: vedi ${'<a href="#parcheggi">Parcheggi</a>'}.</td></tr>
 </tbody></table></div>
 <div class="note" style="margin-top:18px"><p>Aeroporti alternativi: Brindisi (circa 150 km), Napoli (circa 250 km). Fonte dati di viaggio: ${L("https://materainvacanza.net/blog/come-arrivare-a-matera-da-bari-guida-pratica-per-il-2026","Matera in Vacanza")}. Verifica orari e prezzi prima di partire.</p></div>`},

parcheggi:{title:"Parcheggi",eyebrow:"Info",intro:"I Sassi sono zona a traffico limitato (ZTL): lascia l'auto in un parcheggio del centro e scendi a piedi. Gli accessi non autorizzati in ZTL vengono multati.",
 body:`<div class="grid">
 ${card("Parcheggio Via Saragat","Parcheggio in zona centrale, comodo per raggiungere a piedi il Piano e poi i Sassi.","Centro")}
 ${card("Piazza Matteotti","Area centrale vicino al corso, a pochi minuti da Piazza Vittorio Veneto.","Centro")}
 ${card("Zona Via Aldo Moro","Parcheggi su strada e in struttura nell'area tra la stazione e il centro.","Centro")}
 ${card("Arrivo a Palazzo Enselmi","Scrivici l'orario di arrivo: ti indichiamo il parcheggio più vicino e il percorso a piedi fino all'ingresso.","Ospiti")}
 </div>
 <div class="note" style="margin-top:18px"><p>Tariffe e orari cambiano con la stagione: controlla i cartelli all'ingresso. Le strisce blu sono a pagamento, quelle bianche libere, quelle gialle riservate.</p></div>`},

mobilita:{title:"Mobilità",eyebrow:"Info",intro:"Il modo migliore per vivere i Sassi è a piedi. Per le distanze più lunghe ci sono taxi, bus urbani e i tour in Ape calessino.",
 body:`<div class="grid">
 ${card("A piedi","Dal Piano (Piazza Vittorio Veneto) si scende nei Sassi in pochi minuti. Le strade sono scalinate e in pendenza: prevedi tempo e scarpe comode.","Consigliato")}
 ${card("Taxi e NCC","Servizio attivo tutto il giorno. Utile per la stazione, il Belvedere di Murgia Timone e la Cripta del Peccato Originale.","Su chiamata")}
 ${card("Ape calessino","Tour guidati a bordo dei tipici tre ruote, che arrivano dove le auto non passano. Prenotabili presso operatori locali.","Tour")}
 ${card("Bus urbani","Collegano stazione, quartieri e periferia. Il Terminal Bus extraurbano è in via Don Luigi Sturzo.","Città")}
 </div>`},

musei:{title:"Musei",eyebrow:"Cosa vedere",intro:"Dalla preistoria all'arte contemporanea, i musei di Matera raccontano la città nella città. Orari e biglietti cambiano spesso: verifica sui siti dei musei.",
 body:`<div class="grid three">
 ${card("Palazzo Lanfranchi","Seminario seicentesco in Piazzetta Pascoli, oggi sede del Museo Nazionale di Matera: arte medievale e moderna e il grande telero <i>Lucania '61</i> di Carlo Levi.","Museo Nazionale",[["Sito ufficiale","https://www.museonazionaledimatera.it"]])}
 ${card("Museo Archeologico Domenico Ridola","In via Ridola, nell'ex convento di Santa Chiara: reperti dalla preistoria all'età greca del territorio materano.","Museo Nazionale",[["Sito ufficiale","https://www.museonazionaledimatera.it"]])}
 ${card("MUSMA","Museo della Scultura Contemporanea, in parte scavato nella roccia di Palazzo Pomarici, nel Sasso Caveoso. Uno degli spazi espositivi più suggestivi della città.","Arte contemporanea",[["Sito ufficiale","https://www.musma.it"]])}
 ${card("Casa Grotta di Vico Solitario","Una casa-grotta arredata come negli anni Cinquanta: letto, telaio, mangiatoia e cisterna mostrano come si viveva nei Sassi.","Sasso Caveoso")}
 ${card("Casa Noha","Bene del FAI nel cuore della Civita: un racconto multimediale sulla storia della città, ideale come prima visita.","FAI",[["Fondo Ambiente Italiano","https://fondoambiente.it"]])}
 ${card("MUST e Museo della Civiltà Contadina","Ambienti sotterranei, vicinati e attrezzi della vita contadina: musei privati che completano la visita delle case-grotta.","Vita nei Sassi")}
 </div>`},

monumenti:{title:"Monumenti",eyebrow:"Cosa vedere",intro:"Piazze, palazzi e opere d'ingegno idraulico: la Matera del Piano e della Civita.",
 body:`<div class="grid three">
 ${card("Palombaro Lungo","Sotto Piazza Vittorio Veneto, un'enorme cisterna scavata a mano per raccogliere l'acqua piovana. Si visita in gruppi con guida.","Sotterraneo")}
 ${card("Piazza Vittorio Veneto","Il salotto della città e il punto di partenza ideale: da qui si affacciano il Belvedere sul Sasso Barisano e l'ingresso al Palombaro.","Piazza")}
 ${card("Castello Tramontano","Castello aragonese iniziato nel 1501 e rimasto incompiuto, su un'altura vicino al centro. Si dice che il conte Tramontano fu ucciso prima di finirlo.","XVI secolo")}
 ${card("Cattedrale e Piazza Duomo","Sulla Civita, il punto più alto dei Sassi: la Cattedrale romanica del XIII secolo e la piazza con vista su entrambi i Sassi.","Civita")}
 ${card("Palazzo Lanfranchi e Piazzetta Pascoli","Il palazzo del Museo Nazionale e, accanto, uno dei belvedere più fotografati sul Sasso Caveoso.","Piano")}
 ${card("Fontana Ferdinandea","Fontana ottocentesca in Piazza Vittorio Veneto, dedicata a Ferdinando II di Borbone.","XIX secolo")}
 </div>`},

chiese:{title:"Chiese",eyebrow:"Cosa vedere",intro:"Matera ha chiese barocche sul Piano e chiese scavate nella roccia nei Sassi. Queste sono le principali della città.",
 body:`<div class="grid three">
 ${card("Cattedrale della Madonna della Bruna e di Sant'Eustachio","Romanico pugliese del XIII secolo, con rosone e interni decorati. Domina la Civita.","Duomo")}
 ${card("San Pietro Caveoso","Affacciata sulla Gravina, nel cuore del Sasso Caveoso: è la chiesa simbolo delle foto di Matera.","Sasso Caveoso")}
 ${card("Santa Maria de Idris","Scavata nella rupe del Monterrone, collegata alla cripta di San Giovanni in Monterrone con affreschi medievali.","Rupestre")}
 ${card("San Francesco d'Assisi","Facciata barocca sull'omonima piazza, costruita su un'antica chiesa ipogea.","Barocco")}
 ${card("San Giovanni Battista","Romanico del Duecento, sulla piazza omonima: una delle chiese più eleganti del Piano.","XIII secolo")}
 ${card("Chiesa del Purgatorio","In via Ridola, con il portale decorato da teschi e scheletri: un memento mori in pietra.","XVIII secolo")}
 </div>`},

sassi:{title:"Sasso Barisano e Sasso Caveoso",eyebrow:"Cosa vedere",intro:"I due rioni dei Sassi hanno caratteri diversi: il Barisano più costruito e vivace, il Caveoso più scavato e aperto sulla Gravina.",
 body:`<div class="cols"><div class="prose">
 <h3>Sasso Barisano</h3><p>Rivolto a nord-ovest verso Bari, da cui prende il nome. Le facciate scolpite nascondono ambienti scavati: oggi è il rione con più botteghe, ristoranti e strutture ricettive. Da vedere: la chiesa rupestre di San Pietro Barisano e le vie che scendono da Piazza Vittorio Veneto.</p>
 <h3>Sasso Caveoso</h3><p>Rivolto a sud, verso Montescaglioso. Qui le case sono più scavate nella roccia e il paesaggio è quello delle cartoline: San Pietro Caveoso, Santa Maria de Idris, la Casa Grotta di Vico Solitario e il MUSMA.</p>
 <h3>La Civita</h3><p>Lo sperone che separa i due Sassi è il nucleo più antico, con la Cattedrale e i palazzi nobiliari.</p>
 <h3>I vicinati</h3><p>Le case si aprivano su piccoli cortili comuni, i vicinati, attorno a una cisterna. Era il cuore della vita sociale dei Sassi.</p>
 </div><aside class="side"><div class="note"><p><b>Percorso consigliato</b><br>Piazza Vittorio Veneto → Sasso Barisano → Piazza Duomo → Sasso Caveoso → San Pietro Caveoso → Santa Maria de Idris → Piazzetta Pascoli. Circa 3 ore con le soste.</p></div></aside></div>`},

"chiese-rupestri":{title:"Chiese rupestri e Cripta del Peccato Originale",eyebrow:"Cosa vedere",intro:"Nel territorio di Matera ci sono oltre 150 chiese scavate nella roccia, molte con affreschi medievali.",
 body:`<div class="grid three">
 ${card("Cripta del Peccato Originale","A circa 14 km dalla città, è chiamata la \"Cappella Sistina della pittura rupestre\" per il ciclo di affreschi dell'VIII–IX secolo. Visite solo su prenotazione.","Fuori città",[["Come visitarla","https://materainvacanza.net/blog/come-visitare-la-cripta-del-peccato-originale-vicino-matera"]])}
 ${card("Madonna delle Virtù e San Nicola dei Greci","Complesso rupestre su due livelli nel Sasso Caveoso, spesso sede di mostre.","Nei Sassi")}
 ${card("Santa Lucia alle Malve","Uno dei primi insediamenti monastici femminili, con affreschi tra cui una Madonna del latte.","Nei Sassi")}
 ${card("San Pietro Barisano","La più grande chiesa rupestre dei Sassi, con ambienti sotterranei usati per la scolatura dei defunti.","Sasso Barisano")}
 ${card("Chiese della Murgia","Sull'altopiano di fronte ai Sassi: Madonna delle Tre Porte, San Falcione, Madonna della Croce e molte altre, lungo i sentieri del Parco.","Parco della Murgia",[["Parco della Murgia","https://www.parcomurgia.it"]])}
 </div>`},

murgia:{title:"Parco della Murgia Materana",eyebrow:"Cosa vedere",intro:"L'altopiano di fronte ai Sassi è un parco archeologico e naturale: chiese rupestri, villaggi neolitici, falchi grillai e la vista più bella sulla città.",
 body:`<div class="cols"><div class="prose">
 <p>Dal Sasso Caveoso un sentiero scende al torrente Gravina e risale sull'altro versante, attraverso il ponte tibetano. In alternativa si arriva in auto o taxi al <b>Belvedere di Murgia Timone</b>, da dove partono i percorsi più semplici.</p>
 <h3>Cosa trovi</h3>
 <ul><li>Il Belvedere di Murgia Timone con la vista frontale sui Sassi</li><li>Le chiese rupestri di Madonna delle Tre Porte e San Falcione</li><li>I villaggi trincerati neolitici</li><li>Il Centro visite di Jazzo Gattini</li></ul>
 <h3>Prima di partire</h3>
 <p>Porta acqua, cappello e scarpe da trekking: d'estate fa molto caldo e l'ombra è poca. Il ponte tibetano e il sentiero sul torrente possono essere chiusi dopo forti piogge.</p>
 </div><aside class="side"><div class="note"><p><b>Ente Parco</b><br>Informazioni su sentieri, aperture e visite guidate: ${L("https://www.parcomurgia.it","parcomurgia.it")}</p></div>
 <div class="note"><p><b>Al tramonto</b><br>Da Murgia Timone si vede accendersi la città: è il momento più bello, ma porta una torcia per il ritorno.</p></div></aside></div>`},

"punti-panoramici":{title:"Punti panoramici",eyebrow:"Cosa vedere",intro:"Le viste più belle sui Sassi, di giorno e quando si accendono le luci.",
 body:`<div class="grid">
 ${card("Belvedere Luigi Guerricchio","In Piazzetta Pascoli, accanto a Palazzo Lanfranchi: vista ampia sul Sasso Caveoso e sulla Murgia.","Al tramonto")}
 ${card("Belvedere di Piazza Vittorio Veneto","Affaccio sul Sasso Barisano a due passi dal centro.","Sempre")}
 ${card("Piazza Duomo","Dalla Civita si vedono entrambi i Sassi. Bellissimo la sera.","Sera")}
 ${card("Belvedere di Murgia Timone","Dall'altra parte della Gravina: la vista frontale della città, quella delle cartoline.","Tramonto")}
 ${card("Santa Maria de Idris","Dal sagrato della chiesa sul Monterrone, il Sasso Caveoso si apre sotto di te.","Mattina")}
 </div>`},

biblioteca:{title:"Biblioteca",eyebrow:"Cosa vedere",intro:"La Biblioteca Provinciale Tommaso Stigliani, in Piazza Vittorio Veneto, conserva fondi storici sulla città e sulla Basilicata.",
 body:`<div class="prose"><p>È aperta al pubblico per consultazione e studio e ospita spesso presentazioni e mostre. Per orari e servizi consulta il sito della Provincia di Matera o chiedi all'ingresso.</p>
 <div class="note"><p>Per leggere Matera prima di visitarla: <i>Cristo si è fermato a Eboli</i> di Carlo Levi, che fece conoscere al mondo la vita nei Sassi.</p></div></div>`},

eventi:{title:"Eventi a Matera e provincia",eyebrow:"Calendario",intro:"Gli appuntamenti della settimana a Matera e nei comuni della provincia, aggiornati ogni lunedì, più le date fisse dell'anno.",
 body:`<div class="head" style="margin-bottom:14px"><div><h2>Questa settimana</h2><p class="week-meta" id="week-meta-page"></p></div></div>
 <div class="events" id="week-page">${weekRows(99)}</div>
 <div class="head" style="margin:36px 0 14px"><div><h2>Prossimamente</h2></div></div>
 <div class="events" id="next-page">${nextRows()}</div>
 <div class="head" style="margin:36px 0 14px"><div><h2>Ogni anno</h2></div></div>
 <div class="events">${EVENTS.slice(4).map(evRow).join("")}</div>
 <div class="note" style="margin-top:18px"><p>Date e orari possono cambiare: verifica sempre sul sito dell'organizzatore prima di andare.</p></div>`},

servizi:{title:"Servizi",eyebrow:"Vivere la città",intro:"Numeri e indirizzi utili durante il soggiorno.",
 body:`<div class="grid">
 ${card("Emergenze","Numero unico europeo: 112 (carabinieri, polizia, soccorso sanitario, vigili del fuoco).","24 ore su 24")}
 ${card("Ospedale Madonna delle Grazie","Ospedale cittadino con pronto soccorso, in contrada Cattedra Ambulante.","Sanità")}
 ${card("Farmacie","Ce ne sono diverse nel centro, sul Piano. La farmacia di turno è indicata sulla porta di ogni farmacia.","Sanità")}
 ${card("Bancomat","Sportelli bancari lungo Via del Corso, Via Ridola e intorno a Piazza Vittorio Veneto. Nei Sassi gli sportelli sono pochi.","Denaro")}
 ${card("Uffici turistici","Punti informazioni nel centro per mappe, eventi e visite. Il sito di riferimento regionale è l'APT Basilicata.","Info",[["APT Basilicata","https://www.aptbasilicata.it"]])}
 ${card("Assistenza Palazzo Enselmi","Per qualsiasi necessità durante il soggiorno scrivici: trovi i contatti in fondo alla pagina.","Ospiti")}
 </div>`},

guide:{title:"Guide turistiche e ambientali",eyebrow:"Vivere la città",intro:"Una visita guidata cambia il modo di vedere i Sassi: le guide autorizzate conoscono storie, case e chiese che da soli si perdono.",
 body:`<div class="grid">
 ${card("Visita classica dei Sassi","Circa 2 ore a piedi tra Sasso Barisano, Civita e Sasso Caveoso, con ingresso a una casa-grotta o a una chiesa rupestre.","2 ore")}
 ${card("Guide ambientali escursionistiche","Per i sentieri del Parco della Murgia, il torrente Gravina e le chiese rupestri dell'altopiano.","Natura")}
 ${card("Tour serali","Itinerari al tramonto e con le luci della sera, tra belvedere e vicinati.","Sera")}
 </div>
 <div class="note" style="margin-top:18px"><p>Chiedi sempre se la guida è abilitata dalla Regione Basilicata. Prezzi e consigli: ${L("https://materainvacanza.net/blog/tour-guidato-nei-sassi-di-matera-prezzi-e-consigli-per-il-2026","Matera in Vacanza")}. Se vuoi, ti mettiamo in contatto con le guide di cui ci fidiamo.</p></div>`},

noleggio:{title:"Noleggio bici ed e-bike",eyebrow:"Vivere la città",intro:"Nei Sassi la bici è poco pratica, ma per la Murgia e le campagne intorno una e-bike è il mezzo ideale.",
 body:`<div class="grid">
 ${card("E-bike per la Murgia","Gli itinerari verso Murgia Timone e le masserie sono in salita: con la pedalata assistita diventano accessibili a tutti.","Consigliato")}
 ${card("Tour guidati in bici","Alcuni operatori propongono uscite di mezza giornata con guida e noleggio inclusi.","Mezza giornata")}
 ${card("Chiedi a noi","Ti indichiamo il noleggio più vicino e ti aiutiamo a prenotare.","Ospiti")}
 </div>`},

dormire:{title:"Dormire a Matera",eyebrow:"Vivere la città",intro:"Dormire nei Sassi è parte dell'esperienza: stanze scavate nella roccia, volte in tufo e il silenzio della sera.",
 body:`<div class="cols"><div class="prose">
 <h3>Palazzo Enselmi</h3>
 <p>Un palazzo storico in Via Santa Cesarea 3, con alloggi ricavati negli ambienti originali. Ogni unità ha il proprio ingresso, e la posizione permette di raggiungere a piedi i Sassi e il centro.</p>
 <div class="grid" style="margin-top:14px">
 ${card("Casa 10","Per 2 ospiti. Ideale per coppie.","2 posti",[["Vedi su Airbnb",CONTATTI.airbnb10]])}
 ${card("Casa 11","Per 4 ospiti. Ideale per famiglie e piccoli gruppi.","4 posti",[["Vedi su Airbnb",CONTATTI.airbnb11]])}
 </div>
 </div><aside class="side"><div class="note"><p><b>Torna a trovarci</b><br>Se hai già soggiornato da noi, scrivici direttamente per il tuo prossimo viaggio.</p></div>
 <div class="note"><p><b>Tassa di soggiorno</b><br>Il Comune di Matera applica l'imposta di soggiorno per notte e per persona: l'importo ti viene indicato al momento della prenotazione.</p></div></aside></div>`},

mangiare:{title:"Mangiare",eyebrow:"Vivere la città",intro:"Cucina contadina, pane di grano duro e ingredienti poveri trasformati in piatti memorabili.",
 body:`<div class="cols"><div class="prose">
 <h3>Cosa assaggiare</h3>
 <ul>
 <li><b>Pane di Matera IGP</b>: grano duro, lievito madre, crosta spessa e forma a cornetto.</li>
 <li><b>Peperoni cruschi</b>: peperoni secchi fritti un attimo, croccanti, sbriciolati su paste e baccalà.</li>
 <li><b>Crapiata</b>: zuppa di legumi e grano, piatto della tradizione di inizio agosto.</li>
 <li><b>Cialledda</b>: pane raffermo con pomodoro, cipolla e olio d'estate, con verdure e uova d'inverno.</li>
 <li><b>Orecchiette e cavatelli</b> con cime di rapa, sugo di carne o mollica e peperoni cruschi.</li>
 <li><b>Fave e cicorie</b>: purea di fave secche con cicoria selvatica.</li>
 </ul>
 <h3>Alta cucina</h3>
 <p>Il ristorante <b>Vitantonio Lombardo</b>, in un ipogeo nei Sassi, ha una stella nella ${L("https://guide.michelin.com/it/it/basilicata/matera/restaurant/vitantonio-lombardo","Guida Michelin")}: cucina d'autore che parte dalla tradizione contadina. Prenotazione necessaria.</p>
 </div><aside class="side"><div class="note"><p><b>I nostri indirizzi</b><br>Chiedici dove mangiamo noi: ti consigliamo trattorie e pizzerie di fiducia vicino a Palazzo Enselmi, e ti aiutiamo a prenotare nei weekend.</p></div>
 <div class="note"><p><b>Orari</b><br>Pranzo di solito 12:30–15, cena dalle 19:30. Nei weekend e nei ponti conviene prenotare.</p></div></aside></div>`},

"bar-e-caffe":{title:"Bar e caffè",eyebrow:"Vivere la città",intro:"Colazione al bancone, aperitivo al tramonto su una terrazza dei Sassi.",
 body:`<div class="grid">
 ${card("Colazione","Cornetto e cappuccino nei bar del Piano, tra Via del Corso e Piazza Vittorio Veneto. Prova le <i>strazzate</i>, biscotti di mandorle e caffè.","Mattina")}
 ${card("Aperitivo con vista","Nei Sassi molti locali hanno terrazze affacciate sul Barisano o sul Caveoso: arriva prima del tramonto per trovare posto.","Sera")}
 ${card("Dopocena","Un Amaro Lucano, nato nella vicina Pisticci, è il modo locale di chiudere la serata.","Notte")}
 </div>`},

cantine:{title:"Cantine e aziende agricole",eyebrow:"Vivere la città",intro:"Il vino della città ha una sua denominazione: Matera DOC. Intorno, masserie e frantoi producono olio, legumi e formaggi.",
 body:`<div class="grid">
 ${card("Matera DOC","Rossi da Primitivo e dal Moro, bianchi dal Greco. Chiedi una degustazione nelle enoteche del centro.","Vino")}
 ${card("Olio extravergine","Gli oliveti della Murgia e della collina materana danno oli intensi. Molti frantoi vendono direttamente.","Olio")}
 ${card("Masserie","Nelle campagne intorno a Matera alcune masserie offrono visite, pranzi e vendita di formaggi, legumi e salumi.","Fuori città")}
 ${card("Aglianico del Vulture","Il grande rosso della Basilicata, dal nord della regione: lo trovi in quasi tutte le carte dei vini.","Regione")}
 </div>`},

alimentari:{title:"Alimentari e supermercati",eyebrow:"Vivere la città",intro:"I supermercati sono sul Piano e nei quartieri; nei Sassi ci sono soprattutto piccole botteghe e forni.",
 body:`<div class="grid">
 ${card("Forni","Compra il pane di Matera direttamente al forno, la mattina presto: si conserva per giorni.","Pane")}
 ${card("Botteghe di prodotti tipici","Peperoni cruschi, legumi secchi, olio, taralli e liquori: perfetti anche da portare a casa.","Specialità")}
 ${card("Supermercati","Nei quartieri intorno al centro trovi le principali catene, con orario continuato. La domenica alcuni chiudono a pranzo.","Spesa")}
 </div>`},

shopping:{title:"Shopping",eyebrow:"Vivere la città",intro:"L'artigianato di Matera è fatto di terracotta, cartapesta, pietra e legno.",
 body:`<div class="grid">
 ${card("Il cuccù","Fischietto in terracotta a forma di gallo, dipinto a mano: il portafortuna della città.","Simbolo")}
 ${card("Timbri del pane","Timbri in legno intagliato con le iniziali di famiglia, usati per riconoscere il pane nel forno comune.","Tradizione")}
 ${card("Cartapesta","L'arte del carro della Festa della Bruna: statuine e decorazioni nelle botteghe dei Sassi.","Artigianato")}
 ${card("Dove","Via Ridola, Via del Corso e le vie del Sasso Barisano sono piene di botteghe artigiane.","Zone")}
 </div>`},

sport:{title:"Sport e outdoor",eyebrow:"Vivere la città",intro:"Trekking, bici e arrampicata: la Murgia è una palestra a cielo aperto.",
 body:`<div class="grid">
 ${card("Trekking nella Gravina","Il sentiero dal Sasso Caveoso al torrente e alla Murgia: circa 2–3 ore andata e ritorno, con dislivello.","Medio")}
 ${card("Corsa sul Piano","La mattina presto le strade dei Sassi sono vuote: un giro tra le scalinate è un allenamento serio.","Mattina")}
 ${card("Cicloturismo","Strade secondarie tra masserie e campi di grano verso Montescaglioso e Altamura.","E-bike")}
 </div>`},

esperienze:{title:"Esperienze",eyebrow:"Da vivere",intro:"Idee per vivere Matera oltre la visita: dal pane fatto in casa all'alba sulla Murgia.",
 body:`<div class="grid three">
 ${card("Tour in Ape calessino","Un'ora tra i belvedere dei Sassi a bordo del tipico tre ruote, con autista-guida.","1 ora")}
 ${card("Corso di cucina","Impara a fare orecchiette, cavatelli e pane con le mani esperte di una cuoca locale.","Mezza giornata")}
 ${card("Tramonto a Murgia Timone","Guarda la città accendersi dall'altro lato della Gravina.","Sera")}
 ${card("Visita al Palombaro Lungo","Scendi nella cisterna sotto Piazza Vittorio Veneto per scoprire come Matera raccoglieva l'acqua.","45 minuti")}
 ${card("Presepe Vivente","A dicembre i Sassi diventano la Betlemme di un grande presepe vivente.","Dicembre",[["Vai agli eventi","#eventi"]])}
 ${card("Gita a Craco o Altamura","Craco, il paese fantasma a circa un'ora; Altamura, patria del pane DOP e dell'Uomo di Altamura, a mezz'ora.","Giornata")}
 </div>`},

"crediti-foto":{title:"Crediti fotografici",eyebrow:"Informazioni",intro:"Autori, licenze e fonti delle foto usate nella guida.",body:""},
privacy:{title:"Privacy",eyebrow:"Informazioni",intro:"Questa guida non usa cookie di profilazione e non raccoglie dati personali.",
 body:`<div class="prose"><p>Il sito è una guida informativa per gli ospiti di Palazzo Enselmi. Non contiene moduli di raccolta dati né strumenti di tracciamento pubblicitario. I link esterni portano a siti di terzi con le loro informative.</p><p>Per qualsiasi domanda puoi contattare Palazzo Enselmi ai recapiti indicati in fondo alla pagina.</p></div>`},

/* Articoli "Lasciati ispirare" */
"matera-in-24-ore":{title:"Matera in 24 ore",eyebrow:"Lasciati ispirare",intro:"Hai una notte sola? Ecco come vedere il meglio della città senza correre.",
 body:`<ol class="steps">
 ${step("15:00","Arrivo e Piazza Vittorio Veneto","Lascia i bagagli e parti dal centro: Belvedere sul Sasso Barisano e, se c'è posto, visita al Palombaro Lungo.")}
 ${step("16:30","Sasso Barisano e Civita","Scendi tra le botteghe del Barisano e sali alla Cattedrale in Piazza Duomo.")}
 ${step("18:30","Tramonto in Piazzetta Pascoli","Dal Belvedere Luigi Guerricchio il Sasso Caveoso si colora d'arancio.")}
 ${step("20:00","Cena nei Sassi","Pane di Matera, peperoni cruschi e una bottiglia di Matera DOC. Prenota.")}
 ${step("22:00","Passeggiata notturna","Piazza Duomo e San Pietro Caveoso illuminati: il momento più magico.")}
 ${step("08:30","Sasso Caveoso al mattino","San Pietro Caveoso, Santa Maria de Idris e la Casa Grotta di Vico Solitario, prima della folla.")}
 ${step("11:00","Un museo e partenza","MUSMA o Palazzo Lanfranchi, poi pane fresco dal forno da portare a casa.")}
 </ol>`},
"matera-in-un-weekend":{title:"Matera in un weekend",eyebrow:"Lasciati ispirare",intro:"Due giorni per i Sassi, i musei e la Murgia.",
 body:`<div class="prose"><h3>Sabato: i Sassi</h3><p>Mattina con una guida autorizzata tra Barisano, Civita e Caveoso. Pranzo leggero, pomeriggio al MUSMA e alla Casa Grotta. Tramonto in Piazzetta Pascoli e cena prenotata.</p>
 <h3>Domenica: la Murgia</h3><p>Dal Sasso Caveoso scendi alla Gravina e attraversa il ponte tibetano verso Murgia Timone, oppure arrivaci in taxi. Chiese rupestri e la vista frontale sulla città. Nel pomeriggio, Palazzo Lanfranchi e <i>Lucania '61</i> di Carlo Levi.</p>
 <div class="note"><p>Se è dicembre, prenota il Presepe Vivente nei Sassi per il sabato sera.</p></div></div>`},
"matera-in-una-settimana":{title:"Matera in una settimana",eyebrow:"Lasciati ispirare",intro:"Una settimana per conoscere la città e i dintorni: Basilicata e Puglia a portata d'auto.",
 body:`<div class="table-wrap"><table><thead><tr><th>Giorno</th><th>Programma</th></tr></thead><tbody>
 <tr><td>1</td><td>Arrivo, Piazza Vittorio Veneto, Palombaro Lungo, tramonto sui Sassi</td></tr>
 <tr><td>2</td><td>Visita guidata dei Sassi, Casa Grotta, MUSMA</td></tr>
 <tr><td>3</td><td>Parco della Murgia: Gravina, ponte tibetano, chiese rupestri, Murgia Timone</td></tr>
 <tr><td>4</td><td>Cripta del Peccato Originale (su prenotazione) e pomeriggio in masseria</td></tr>
 <tr><td>5</td><td>Gita: Craco, il paese fantasma, e i calanchi</td></tr>
 <tr><td>6</td><td>Gita in Puglia: Altamura, oppure Alberobello e la Valle d'Itria</td></tr>
 <tr><td>7</td><td>Musei Nazionali (Ridola e Lanfranchi), shopping artigiano, partenza</td></tr>
 </tbody></table></div>`}
};

/* ============ HOME ============ */
function home(){
  return `
  <section class="hero window" id="finestra" aria-label="Benvenuti a Matera">
    <div class="scene" id="scene" role="img" aria-label="I Sassi di Matera visti da Palazzo Enselmi"></div>
    <canvas class="win3d" id="win3d" aria-hidden="true"></canvas>
    <div class="shade"></div>
    <span class="tag-top">Palazzo Enselmi</span>
    <button type="button" class="gyro-btn" id="gyro-btn" hidden>Tocca per muovere la foto inclinando il telefono</button>
    <div class="hero-in">
      <h1 class="big">MATERA</h1>
      <div class="side">
        <p>La città scavata nella pietra, raccontata da chi ci vive. Muovi il mouse o inclina il telefono: lo schermo diventa una finestra sui Sassi, di giorno, al tramonto o di notte, secondo l'ora in cui la apri. Qui sotto trovi cosa vedere, dove mangiare e gli eventi della settimana.</p>
        <div class="links"><button type="button" class="u" data-scroll>Scopri la guida ↓</button><a class="u" href="#eventi">Eventi della settimana →</a></div>
      </div>
    </div>
    <span class="credit">Foto: Palazzo Enselmi</span>
  </section>

  <section class="block"><div class="wrap">
    <div class="head"><div><span class="eyebrow">Introduzione</span><h2>Matera, una città da camminare</h2>
    <p>I Sassi di Matera sono uno dei più antichi insediamenti abitati senza interruzione al mondo: case, chiese e cisterne scavate nella calcarenite lungo il canyon della Gravina. Patrimonio UNESCO dal 1993 e Capitale Europea della Cultura 2019.</p></div>
    <a class="btn line" href="#territorio">Il territorio</a></div>
  </div></section>

  <section class="block"><div class="wrap">
    <div class="head"><div><span class="eyebrow">Lasciati ispirare</span><h2>Quanto tempo hai?</h2></div></div>
    <div class="inspire">
      ${insp("matera-in-24-ore","Matera in 24 ore","Una notte, il meglio dei Sassi senza correre.",0)}
      ${insp("matera-in-un-weekend","Matera in un weekend","Due giorni tra Sassi, musei e Murgia.",1)}
      ${insp("matera-in-una-settimana","Matera in una settimana","La città e le gite tra Basilicata e Puglia.",2)}
    </div>
  </div></section>

  <section class="block"><div class="wrap">
    <div class="head"><div><span class="eyebrow">Questa settimana</span><h2>Cosa succede a Matera e in provincia</h2><p class="week-meta" id="week-meta-home"></p></div><a class="btn line" href="#eventi">Tutti gli eventi</a></div>
    <div class="events" id="week-home">${weekRows(4)}</div>
  </div></section>

  <section class="block"><div class="wrap">
    <div class="head"><div><span class="eyebrow">Novità</span><h2>Da sapere questa stagione</h2></div></div>
    <div class="grid three">
      ${card("Presepe Vivente 2026","Dal 4 dicembre al 3 gennaio, nei weekend, i Sassi diventano un grande presepe. I biglietti online finiscono presto.","Dicembre",[["Dettagli","#eventi"]])}
      ${card("Inverno nei Sassi","Meno folla, luce bassa e radente sulla pietra: il periodo migliore per fotografare. Porta una giacca per la sera.","Stagione")}
      ${card("Palazzo Enselmi cresce","Stiamo preparando nuove camere e una sala colazioni per i nostri ospiti.","Palazzo Enselmi",[["Dormire","#dormire"]])}
    </div>
  </div></section>

  <section class="block"><div class="wrap">
    <div class="head"><div><span class="eyebrow">In evidenza</span><h2>Tutto quello che serve</h2></div></div>
    <div class="quick">
      ${quick("servizi","Servizi","Numeri utili e sanità")}
      ${quick("guide","Guide","Visite guidate e trekking")}
      ${quick("noleggio","Noleggio e-bike","Per la Murgia")}
      ${quick("dormire","Dormire","Palazzo Enselmi")}
      ${quick("mangiare","Mangiare","Piatti tipici")}
      ${quick("bar-e-caffe","Bar e caffè","Colazione e aperitivo")}
      ${quick("cantine","Cantine","Matera DOC e olio")}
      ${quick("alimentari","Alimentari","Forni e botteghe")}
      ${quick("shopping","Shopping","Artigianato")}
      ${quick("sport","Sport","Trekking e outdoor")}
    </div>
  </div></section>

  <section class="block"><div class="wrap">
    <div class="band">
      <div><span class="eyebrow">Esperienze</span><h2 style="margin:6px 0 10px">Vivi Matera, non solo visitarla</h2><p>Ape calessino tra i belvedere, un corso di orecchiette, il tramonto dalla Murgia: le esperienze che consigliamo ai nostri ospiti.</p></div>
      <div style="display:flex;justify-content:flex-start"><a class="btn primary" href="#esperienze">Scopri le esperienze</a></div>
    </div>
  </div></section>`;
}

/* ============ COMPONENTI ============ */
function card(title,text,tag,links){
  const ls=(links||[]).map(([t,u])=>{
    const ext=/^https?:/.test(u);
    return `<a class="more" href="${u}"${ext?' target="_blank" rel="noopener"':''}>${t}</a>`;
  }).join("");
  const ph=(typeof CARD_PHOTO!=="undefined")?fig(CARD_PHOTO[title]):"";
  return `<article class="card">${ph}${tag?`<span class="tag">${tag}</span>`:""}<h3>${title}</h3><p>${text}</p>${ls}</article>`;
}
function step(time,title,text){return `<li data-time="${time}"><div><h3>${title}</h3><p>${text}</p></div></li>`}
function evRow(e){return `<article class="event"><div class="date"><b>${e.d}</b><span>${e.m}</span></div><div><h3>${e.t}</h3><p>${e.p}</p></div></article>`}
function quick(id,t,s){return `<a href="#${id}"><b>${t}</b><small>${s}</small></a>`}
function insp(id,t,s,i){const k=["notte","sassi","murgia"][i];const im=hasFoto(k)?`<img src="${fsrc(FOTO[k].file)}" alt="" loading="lazy" onerror="this.remove()">`:"";return `<a href="#${id}"><div class="art">${im}</div><div class="txt"><span class="eyebrow">Itinerario</span><h3>${t}</h3><p>${s}</p></div></a>`}

/* ============ MENU ============ */
function buildMenus(){
  document.getElementById("drop-info").innerHTML=MENU_INFO.map(([id,t])=>`<a href="#${id}">${t}</a>`).join("");
  document.getElementById("drop-vedere").innerHTML=MENU_VEDERE.map(x=>x.length===1?`<span class="grp">${x[0]}</span>`:`<a href="#${x[0]}">${x[1]}</a>`).join("");
  const mob=`<h4>Info</h4>${MENU_INFO.map(([id,t])=>`<a href="#${id}">${t}</a>`).join("")}`+
    MENU_VEDERE.map(x=>x.length===1?`<h4>${x[0]}</h4>`:`<a href="#${x[0]}">${x[1]}</a>`).join("");
  document.getElementById("mobile-inner").innerHTML=`<a href="#home">Home</a>`+mob;
  document.getElementById("foot-menu").innerHTML=[["home","Home"],...MENU_INFO,["sassi","I Sassi"],["musei","Musei"],["eventi","Eventi"],["mangiare","Mangiare"],["esperienze","Esperienze"]]
    .map(([id,t])=>`<li><a href="#${id}">${t}</a></li>`).join("");
  const c=[];
  c.push(`<li><b>${CONTATTI.struttura}</b></li>`,`<li>${CONTATTI.indirizzo}</li>`);
  if(CONTATTI.telefono) c.push(`<li>Tel. <span class="sel">${CONTATTI.telefono}</span><button class="copybtn" data-copy="${CONTATTI.telefono}">Copia</button></li>`);
  if(CONTATTI.whatsapp) c.push(`<li>WhatsApp <span class="sel">${CONTATTI.whatsapp}</span><button class="copybtn" data-copy="${CONTATTI.whatsapp}">Copia</button></li>`);
  if(CONTATTI.email) c.push(`<li><span class="sel">${CONTATTI.email}</span><button class="copybtn" data-copy="${CONTATTI.email}">Copia</button></li>`);
  if(CONTATTI.instagram) c.push(`<li><a href="${CONTATTI.instagram}" target="_blank" rel="noopener">Instagram</a></li>`);
  if(!CONTATTI.telefono && !CONTATTI.email) c.push(`<li>Scrivici dalla piattaforma con cui hai prenotato.</li>`);
  document.getElementById("foot-contact").innerHTML=c.join("");
}
function closeMenus(){
  document.querySelectorAll(".menu").forEach(m=>{m.querySelector(".drop").hidden=true;m.querySelector("button").setAttribute("aria-expanded","false")});
}
document.addEventListener("click",e=>{
  const btn=e.target.closest(".menu>button");
  if(btn){const d=btn.nextElementSibling;const open=d.hidden;closeMenus();d.hidden=!open;btn.setAttribute("aria-expanded",String(open));return}
  if(!e.target.closest(".drop")) closeMenus();
  const cp=e.target.closest(".copybtn");
  if(cp){const v=cp.dataset.copy;try{navigator.clipboard.writeText(v).then(()=>{cp.textContent="Copiato"},()=>{cp.textContent=v})}catch(_){cp.textContent=v}}
});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeMenus();document.getElementById("search-panel").hidden=true}});
document.getElementById("btn-burger").addEventListener("click",e=>{
  const n=document.getElementById("mobile-nav");n.hidden=!n.hidden;e.currentTarget.setAttribute("aria-expanded",String(!n.hidden));
});
document.getElementById("btn-search").addEventListener("click",()=>{
  const p=document.getElementById("search-panel");p.hidden=!p.hidden;if(!p.hidden)document.getElementById("q").focus();
});

/* ============ RICERCA ============ */
const strip=h=>h.replace(/<[^>]+>/g," ").replace(/\s+/g," ");
document.getElementById("q").addEventListener("input",e=>{
  const q=e.target.value.trim().toLowerCase(), out=document.getElementById("results");
  if(q.length<2){out.innerHTML="";return}
  const hits=Object.entries(PAGES).filter(([id,p])=>(p.title+" "+p.intro+" "+strip(p.body)).toLowerCase().includes(q)).slice(0,8);
  out.innerHTML=hits.length?hits.map(([id,p])=>`<a href="#${id}">${p.title}<small>${p.intro.slice(0,90)}…</small></a>`).join(""):`<p style="margin:0;color:var(--muted)">Nessun risultato per “${q.replace(/</g,"&lt;")}”.</p>`;
});

/* ============ FINESTRA ============ */
const HERO_IMG=(window.HERO&&window.HERO.img)||["img/via-santa-cesarea.jpg","https://iili.io/oCs11zN.jpg","https://wsrv.nl/?url=iili.io/oCs11zN.jpg"], HERO_DEPTH=(window.HERO&&window.HERO.dep)||["img/via-santa-cesarea-depth.png","https://iili.io/oCs1rru.png","https://wsrv.nl/?url=iili.io/oCs1rru.png"];
let winRAF=0, gyroOn=false, gyro={x:0,y:0,t:-1e9,b0:null,g0:null};
function onGyro(e){
  if(e.gamma==null||e.beta==null)return;
  const ang=(screen.orientation&&screen.orientation.angle)||window.orientation||0;
  let gx=e.gamma, gy=e.beta;
  if(ang===90){gx=e.beta;gy=-e.gamma}else if(ang===-90||ang===270){gx=-e.beta;gy=e.gamma}else if(ang===180){gx=-e.gamma;gy=-e.beta}
  if(gyro.g0===null){gyro.g0=gx;gyro.b0=gy}
  gyro.g0+=(gx-gyro.g0)*.003; gyro.b0+=(gy-gyro.b0)*.003; /* ricentra lentamente sulla posizione in cui tieni il telefono */
  gyro.x=Math.max(-1,Math.min(1,(gx-gyro.g0)/12));
  gyro.y=Math.max(-1,Math.min(1,(gy-gyro.b0)/12));
  gyro.t=performance.now();
}
function startGyro(){if(gyroOn)return;gyroOn=true;try{window.addEventListener("deviceorientation",onGyro)}catch(_){}}
function initWindow(){
  const h=document.getElementById("finestra"),sc=document.getElementById("scene"),cv=document.getElementById("win3d");if(!h||!sc)return;
  cancelAnimationFrame(winRAF);
  const reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
  const touchDev=window.matchMedia&&matchMedia("(pointer: coarse)").matches;
  let tx=0,ty=0,x=0,y=0,z=0,last=-1e9;
  /* computer: la foto segue il mouse */
  h.addEventListener("pointermove",e=>{
    if(e.pointerType!=="mouse")return;
    const r=h.getBoundingClientRect();
    tx=((e.clientX-r.left)/r.width-.5)*2;ty=((e.clientY-r.top)/r.height-.5)*2;last=performance.now();
  });
  h.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")last=performance.now()-2500});
  /* telefono: giroscopio. Android parte da solo, iPhone chiede il permesso con un tocco */
  const gbtn=document.getElementById("gyro-btn");
  if(touchDev&&"DeviceOrientationEvent" in window){
    const DOE=window.DeviceOrientationEvent;
    startGyro();
    if(typeof DOE.requestPermission==="function"&&gbtn){
      setTimeout(()=>{ if(performance.now()-gyro.t>1500 && document.body.contains(gbtn)) gbtn.hidden=false; },1200);
      gbtn.onclick=()=>{try{DOE.requestPermission().then(r=>{if(r==="granted"){gbtn.hidden=true}else{gbtn.textContent="Movimento non consentito"}}).catch(()=>{gbtn.textContent="Movimento non disponibile"})}catch(_){}};
    }
  }
  const gl=cv&&(cv.getContext("webgl",{antialias:false,premultipliedAlpha:false})||cv.getContext("experimental-webgl"));
  let draw=null;
  if(gl){
    const vs="attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;v.y=1.-v.y;gl_Position=vec4(p,0.,1.);}";
    const fs=`precision mediump float;varying vec2 v;uniform sampler2D im,dp;uniform vec2 m,cs,is;uniform float k,z,ox,oy;
      void main(){
        float ca=cs.x/cs.y, ia=is.x/is.y; vec2 sc=vec2(1.);
        if(ca>ia){sc.y=ia/ca;}else{sc.x=ca/ia;}
        sc*=.8; vec2 c=vec2(.5,.47);
        vec2 uv=(v-.5)*sc+vec2(ox,oy);
        uv=c+(uv-c)*(1.-z*.16);
        vec2 q=uv;
        for(int i=0;i<8;i++){float d=texture2D(dp,q).r;q=uv+m*(d-.4)*k-(uv-c)*d*z*.2;}
        q=clamp(q,.002,.998);
        gl_FragColor=vec4(texture2D(im,q).rgb,1.);
      }`;
    const sh=(t,src)=>{const o=gl.createShader(t);gl.shaderSource(o,src);gl.compileShader(o);return gl.getShaderParameter(o,gl.COMPILE_STATUS)?o:null};
    const v1=sh(gl.VERTEX_SHADER,vs),f1=sh(gl.FRAGMENT_SHADER,fs);
    if(v1&&f1){
      const pr=gl.createProgram();gl.attachShader(pr,v1);gl.attachShader(pr,f1);gl.linkProgram(pr);gl.useProgram(pr);
      const bf=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,bf);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);
      const loc=gl.getAttribLocation(pr,"p");gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
      const U=n=>gl.getUniformLocation(pr,n);
      const tex=(img,unit)=>{const t=gl.createTexture();gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);
        gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);
        gl.texImage2D(gl.TEXTURE_2D,0,gl.RGB,gl.RGB,gl.UNSIGNED_BYTE,img);};
      const one=src=>new Promise((ok,ko)=>{const i=new Image(),t=setTimeout(()=>{i.src="";ko()},7000);if(/^https?:/.test(src))i.crossOrigin="anonymous";i.onload=()=>{clearTimeout(t);ok(i)};i.onerror=()=>{clearTimeout(t);ko()};i.src=src});
      const load=l=>l.slice(1).reduce((p,u)=>p.catch(()=>one(u)),one(l[0]));
      Promise.all([load(HERO_IMG),load(HERO_DEPTH)]).then(([im,dp])=>{
        if(!document.body.contains(h))return;
        tex(im,0);tex(dp,1);gl.uniform1i(U("im"),0);gl.uniform1i(U("dp"),1);gl.uniform2f(U("is"),im.naturalWidth,im.naturalHeight);
        gl.uniform1f(U("k"),touchDev?.13:.1);gl.uniform1f(U("oy"),(window.HERO&&window.HERO.oy)||.52);gl.uniform1f(U("ox"),(window.HERO&&window.HERO.ox)||.5);
        draw=(mx,my,mz)=>{const dpr=Math.min(window.devicePixelRatio||1,touchDev?1.5:2);const w=Math.round(cv.clientWidth*dpr),hh=Math.round(cv.clientHeight*dpr);
          if(cv.width!==w||cv.height!==hh){cv.width=w;cv.height=hh;gl.viewport(0,0,w,hh)}
          gl.uniform2f(U("cs"),w,hh);gl.uniform2f(U("m"),mx,my);gl.uniform1f(U("z"),mz);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)};
        draw(0,0,0);h.classList.add("gl");
      }).catch(()=>{});
    }
  }
  const loop=t=>{
    if(!document.body.contains(h))return;
    const now=performance.now();
    let tz;
    const sy=Math.max(0,Math.min(1,window.scrollY/(h.offsetHeight||1)));
    if(touchDev){
      /* telefono: solo giroscopio */
      if(gyroOn&&now-gyro.t<1500){tx=gyro.x;ty=gyro.y}else{tx=0;ty=0}
      tz=Math.min(1,sy*1.3);
    }else{
      if(now-last>1500){tx=Math.sin(t/1700);ty=Math.sin(t/2400)*.5;}
      const idleZ=(now-last>1500)?(.14+.14*Math.sin(t/2300)):0;
      tz=Math.min(1,sy*1.3+idleZ);
    }
    const ease=touchDev?.12:.15; x+=(tx-x)*ease;y+=(ty-y)*ease;z+=(tz-z)*.15;
    if(draw){draw(x,y,z)}
    else{sc.style.transform=`translate3d(${(-x*3).toFixed(3)}%,${(-y*2).toFixed(3)}%,0) scale(${(1.12+z*.12).toFixed(3)})`}
    winRAF=requestAnimationFrame(loop);
  };
  if(reduce){const once=()=>{if(draw)draw(0,0,0);else requestAnimationFrame(once)};requestAnimationFrame(once);return}
  winRAF=requestAnimationFrame(loop);
}
document.addEventListener("click",e=>{if(e.target.closest("[data-scroll]")){const h=document.getElementById("finestra");if(h)window.scrollTo({top:h.offsetTop+h.offsetHeight-64,behavior:"smooth"})}});

/* ============ ROUTER ============ */
function render(){
  const id=(location.hash||"#home").slice(1)||"home";
  const app=document.getElementById("app");
  closeMenus();document.getElementById("mobile-nav").hidden=true;document.getElementById("search-panel").hidden=true;
  if(id==="home"||!PAGES[id]){app.innerHTML=home();fillWeek();initWindow();window.scrollTo(0,0);return}
  const p=PAGES[id];
  const pk=PAGE_PHOTO[id];const pf=hasFoto(pk)?FOTO[pk]:null;
  const headCls=pf?"page-head photo":"page-head";const headStyle=pf?` style="background-image:url('${fsrc(pf.file)}'),url('${falt(pf.file)}')"`:"";
  const headCredit=pf?`<span class="ph-credit">${fotoCredit(pk)}</span>`:"";
  if(id==="crediti-foto") p.body=creditsPage();
  app.innerHTML=`<section class="${headCls}"${headStyle}>${headCredit}<div class="wrap"><div class="crumbs"><a href="#home">Home</a> / ${p.eyebrow}</div><h1>${p.title}</h1><p>${p.intro}</p></div></section>
  <section class="block"><div class="wrap">${p.body}</div></section>`;
  fillWeek();window.scrollTo(0,0);
}
window.addEventListener("hashchange",render);

buildMenus();render();
