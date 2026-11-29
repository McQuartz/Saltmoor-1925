// Bildschirme über der Szene (aus oberflaeche.js geteilt, Auftrag 3 M2): Titel, Figurwahl, Biomwahl, Weg, Belohnung, Ereignis, Krämer, Werkstatt, Rast, Wandbild, Strand und Ende.
// ---------- Bildschirme (Panel über der Szene) ----------
function panelHtml(ph){switch(ph){
 case'titel':return titelHtml();case'biomwahl':return biomwahlHtml();case'figur':return figurHtml();case'uebergang':return uebergangHtml();case'weg':return wegHtml();case'knoten':return'';
 case'fight':return'';case'reward':return rewardHtml();case'event':case'event_folge':return eventHtml();case'streichen':return streichenHtml('Welche Karte streichst du?','skipstrike');
 case'kraemer':return kraemerHtml();case'kraemer_streichen':return streichenHtml(`Für ${BAL.shop.streichen_preis} Gold streicht ${esc(biom().kraemer.n)} eine Karte aus deinem Deck. Das Item bleibt angelegt.`,'kstrike0');
 case'werkstatt':return werkstattHtml();case'wahl':return wahlHtml();case'event_hg':case'kraemer_hg':return ritzenHtml('Wohin ritzt du den Handgriff?');case'rast':return rastHtml();case'wandbild':return wandbildHtml();case'fund':return fundHtml();
 case'erbe':return erbeHtml();case'brief':return briefHtml();case'strand':return strandHtml();case'ankunft':return ankunftHtml();case'ende':return endeHtml();}return'';}
// Auftrag 4, Phase 4: Rast, Beute, Werkstatt, Fundstelle und Krämer sind Szenen statt Kasten (css/szenen.css)
const SZENEN_PH=new Set(['rast','reward','werkstatt','fund','kraemer']);
const box=(cls,inner)=>`<div class="box ${cls}${SZENEN_PH.has(S.phase)&&String(cls).split(' ')[0]===({reward:'reward'}[S.phase]||S.phase)?' szene':''}"><div class="innen">${inner}</div></div>`;
function titelHtml(){const M=Meta.get();return `<div class="titel"><h1>SALTMOOR</h1><div class="jahr">NEUENGLAND · 1925</div>
 <div class="menue">${hasSave()?'<button class="deco" data-act="fortsetzen">FORTSETZEN</button>':''}<button class="deco" data-act="neu">${hasSave()?'NEUER ABSTIEG':'HINAB'}</button>
 <button class="deco klein" data-act="tagebuch">TAGEBUCH</button><button class="deco klein" data-act="einst">EINSTELLUNGEN</button></div>
 ${typeof Metaebene!=='undefined'&&Metaebene.pauseText?`<p class="pause">${esc(Metaebene.pauseText)}</p>`:''}<div class="fuss">${M.runs?`${M.runs} Abstiege · ${M.fragmente.length} von ${FRAGS.length} Fragmenten`:'Etwas unter der Stadt ruft.'}</div></div>`;}
function figurHtml(){const M=Meta.get();const st=M.maxStufe;
 return box('figur',`<h2>WER STEIGT HINAB?</h2>${typeof Metaebene!=='undefined'&&Metaebene.ankunftZeile()?`<p class="lead ankunftzeile">${esc(Metaebene.ankunftZeile())}</p>`:`<p class="lead">Du wachst am Strand von Saltmoor auf. Salz in der Lunge. Unter dir ruft etwas.</p>`}
 <div class="figuren">${JOBS.map(j=>{const frei=Meta.figurFrei(j)||(typeof Dev!=='undefined'&&Dev.an);const items=[...j.w,...j.k,...j.t];const deck=deckGroesse(items,j);const set=ROLES.find(r=>r.n===j.set);
  return `<div class="fig ${frei?'':'zu'}" ${frei?`data-job="${j.id}"`:''}><div class="fn">${esc(j.n).toUpperCase()}</div>
   ${frei?`<div class="aus">„${esc(ausredeVon(j))}“</div><div class="its">${items.map(id=>`<img src="${itemBild(id)}" title="${esc(ITEMS[id].n)}">`).join('')}</div>
   <div class="fd">${esc(j.d)}</div>${j.faehigkeit_t?`<div class="set">Fähigkeit: <span class="hat">${esc(j.faehigkeit_t)}</span></div>`:''}<div class="set">${set?'Set: ':''}${set?set.i.map(id=>`<span class="${items.includes(id)?'hat':''}">${esc(ITEMS[id].n)}</span>`).join(', '):''}<br><span class="hint">${set?esc(set.t):''}</span></div><div class="deck">${deck} Karten · zieht ${BIOMES[j.vorliebe].kurz} vor</div>`
   :`<div class="aus zu">Gesperrt</div><div class="fd">Lies ${j.frei_ab} Wandbild-Fragmente (${M.fragmente.length}/${j.frei_ab}).</div>`}</div>`;}).join('')}</div>
 ${M.start.length?`<div class="stufen">Startvariante: <button class="${!S.wahlStart?'an':''}" data-start="">keine</button>${RUN.startvarianten.filter(v=>M.start.includes(v.id)).map(v=>`<button class="${S.wahlStart===v.id?'an':''}" data-start="${v.id}" title="${esc(v.t)}">${esc(v.n)}</button>`).join('')}</div>`:''}
 ${st?`<div class="stufen">Schwierigkeit: ${[...Array(st+1).keys()].map(i=>`<button class="${(S.wahlStufe||0)===i?'an':''}" data-stufe="${i}">${romanN(i+1)}</button>`).join('')}</div>`:''}`);}
function biomwahlHtml(){const a=RUN.akte[S.akt];const an=S.angebote[S.akt]||[];
 return box('weg',`<div class="ueber">${a.n.toUpperCase()} · ${esc(a.titel).toUpperCase()}</div><h2>WELCHER WEG FÜHRT HINAB?</h2>
 <div class="wege">${an.map((b,i)=>{const B=BIOMES[b];return `<div class="kbiom" data-biom="${i}">${karteMiniHtml(b)}<div class="wn">${esc(B.n).toUpperCase()}</div><div class="hinw">${esc(B.zeit||'')}</div><div class="ank">${esc(B.anreise||(B.weg_hinweise&&B.weg_hinweise.kampf&&B.weg_hinweise.kampf[0])||'')}</div>${karteBiegungHtml(b)}</div>`;}).join('')}</div>`);}
function uebergangHtml(){const a=RUN.akte[S.akt];const b=biom();let satz=S.akt===0?ausredeVon(JOBS.find(j=>j.id===S.job)):BIOMES[S.route[S.akt-1]].uebergang;
 const fz=typeof Metaebene!=='undefined'&&Metaebene.übergangSatz();if(fz)satz=fz; // M10: Fehlzeit, das Stück davor ist schon gegangen
 return `<div class="zwischentitel klick" data-act="weiter"><div class="akt">${a.n.toUpperCase()}</div><h2 aria-label="${esc(b.n).toUpperCase()}">${[...esc(b.n).toUpperCase()].map((c,i)=>c===' '?' ':`<span class="bu" style="animation-delay:${(.6+((i*7)%11)*.07).toFixed(2)}s">${c}</span>`).join('')}</h2><div class="zeit">${esc(b.zeit)}</div><p>„${esc(satz)}“</p>${zeitungHtml()}<div class="hint spaet">Klicken oder Taste drücken</div></div>`;}
// Auftrag 3 M3: die Phase 'weg' zeigt die Peilkarte (js/ui/karte.js); die alte „1 aus 3“-Wegwahl ist entfernt
function wegHtml(){return kartenHtml('haupt');}
// Spieltest 2026-11-11 (Variante F): Items stehen in einer Vitrine (Glas, Holzsockel mit Namensschild), Handgriffe sind violette Karten mit Hand.
// So sieht man ohne Lesen, ob es ein Ding für den Rucksack oder ein Handgriff für eine Kerbe ist.
function itemPick(id,attr,extra=''){const d=ITEMS[id];const k=(d.cards||[])[0];
 return `<div class="pick vit ${rarOf(d)!=='gewoehnlich'?'selten':''} ${rarOf(d)==='reliquie'?'reliquie':''}" ${attr}><div class="vglas"><img src="${itemBild(id)}" alt=""></div><div class="vsockel"><div class="pn">${esc(d.n)} <span class="pst">${d.st.map(k=>gi(k,KZ())).join('')}</span></div>${k?`<div class="ps">${esc(k.n)} (${k.x?'X':k.c||0}): ${esc(cardText(k))}</div>`:`<div class="ps">${AREA_N[d.a]}</div>`}${extra}</div></div>`;} // Leben und Eigenschaft stehen im Hover (hoverVorschau)
const HG_HAND='<svg class="wzh" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 9V3.5a1 1 0 0 1 2 0V8M7 7.5V2.5a1 1 0 0 1 2 0V8M9 7.5V3a1 1 0 0 1 2 0v5M11 8V5a1 1 0 0 1 2 0v4.5c0 3-2 5-5 5S4 13 3 11L1.8 8.6a1 1 0 0 1 1.7-1L5 9.5" fill="currentColor"/></svg>';
const IC_HAND='<svg class="bic" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 9V3.5a1 1 0 0 1 2 0V8M7 7.5V2.5a1 1 0 0 1 2 0V8M9 7.5V3a1 1 0 0 1 2 0v5M11 8V5a1 1 0 0 1 2 0v4.5c0 3-2 5-5 5S4 13 3 11L1.8 8.6a1 1 0 0 1 1.7-1L5 9.5" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>';
const IC_SACK='<svg class="bic" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 5V4a3 3 0 0 1 6 0v1M3 5.5h10l-.8 9H3.8z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M6 8.5h4" stroke="currentColor" stroke-width="1.2"/></svg>';
// Kurztext für Effektlisten (Ballaststein, Korkweste: was ein Wurf über Bord bewirkt)
function fxKurz(fx){return(fx||[]).map(f=>f.op==='damage'?`${f.v} Schaden${f.to==='all'?' an allen':''}`:f.op==='block'?`${f.v} Block`:f.op==='ward'?`Schutz ${f.v}`:f.op==='heal'?`+${f.v} Leben`:f.op==='status'?`${({burn:'Brand',poison:'Gift',vuln:'Verwundbar',weak:'Geschwächt'})[f.status]||f.status} ${f.v}${f.to==='all'?' an allen':''}`:f.op==='ballast'?`${f.n||1} Ballast`:f.op).join(', ');}
// Eigenschaft eines Items in einem Satz: eigener Text (eigen.t) oder aus dem Typ
function eigenText(e){if(!e)return'';if(e.t)return e.t;return{brand_haelt:'Brand verfällt am Zugende nur um 1',brand_springt:'Stirbt ein Gegner mit Brand, springt der Brand auf alle anderen',gift_doppelt:'Gift wirkt am Zugende zweimal',block_haelt_halb:'Block verfällt nur zur Hälfte',reaktion_block:`Jede Reaktion gibt ${e.v||1} Block`,reaktion_heil:`Jede Reaktion heilt ${e.v||1}`,reaktion_schaden:`Jede Reaktion macht ${e.v||2} Schaden an einem Gegner`,hoch_zweimal:'Hochreaktionen zweimal pro Zug',opfer_staerke:'Jedes gezahlte Leben gibt 1 Stärke',mehrfach_plus1:'Mehrfachangriffe treffen einmal mehr',start_staerke:`Stärke ${e.v} zu Kampfbeginn`,start_block:`${e.v} Block zu Kampfbeginn`,verwundbar_start:`Alle Gegner verwundbar ${e.v} zu Kampfbeginn`,energie_bleibt:`${e.v||1} ungenutzte Energie bleibt`,energie_plus:`+${e.v||1} Energie je Zug${e.preis==='hand'?', eine Karte weniger auf der Hand':e.preis==='heil'?', keine Heilung nach dem Sieg':''}`,kette_start:`Kette zählt jeden Zug ab ${e.v||1}`,behalten_eine:'Eine Handkarte bleibt am Zugende liegen',hand_plus:`+${e.v||1} Karte auf der Hand`,kampfstart_fx:`Zu Kampfbeginn: ${fxKurz(e.fx)}`,gold_bonus:`+${e.v} Gold nach jedem Sieg`,heil_nach_sieg:`+${e.v} Leben nach jedem Sieg`,blick:'Zu Kampfbeginn: hinsehen oder nicht'}[e.typ]||e.typ;}
function passivText(p){return{gold_bonus:`+${p.v} Gold nach jedem Sieg`,start_block:`${p.v} Block zu Kampfbeginn`,heil_nach_sieg:`+${p.v} Leben nach jedem Sieg`,erste_karte_billiger:'Die erste Karte im Kampf kostet 0',glueck:'Ein Fund mehr zur Auswahl'}[p.typ]||p.typ;}
function hgKarteHtml(id,attr,extra='',Hz){const H=Hz||HANDGRIFFE[id];if(!H)return'';const kost=H.c>0||!H.opfer?`<span class="hgc"><span>${H.x?'X':H.c}</span></span>`:'';
 return `<div class="pick hgpick wz ${H.rar==='selten'?'selten':''}${Hz?' vertiefen':''}" ${attr}>${HG_HAND}${kost}<div class="hgk"><b>${esc(H.n)}</b></div><div class="hgbogen">${hgBild(id)?`<img class="hgimg" src="${hgBild(id)}" alt="">`:''}</div><div class="ps">${esc(cardText(H))}</div><div class="hgb">${esc(BUILD_N[H.build]||'')}</div>${extra}</div>`;}
// Spieltest 2026-11-10: Angebotskachel mit Vertiefen (zeigt die nächste Stufe) oder Preis (riskant)
function hgVertiefenZiel(id){let n=null;besitz().forEach(({it})=>{if(hgVon(it).includes(id)){const s=hgStufe(it,id);if(n==null||s<n)n=s;}});return n;}
function hgAngebotHtml(id){const m=(S.rewardHgMeta||{})[id];const at=`data-hg="${id}"`;
 if(m&&m.art==='vertiefen'){const s=hgVertiefenZiel(id)||0;return hgKarteHtml(id,at,`<div class="hgmark tief">VERTIEFEN · keine neue Karte</div>`,hgVertieft(HANDGRIFFE[id],s+1));}
 if(m&&m.art==='riskant'&&m.preis){const p=m.preis;return hgKarteHtml(id,at,`<div class="hgmark preis">PREIS: ${p.art==='gold'?p.v+' Gold':'−'+p.v+' max. Leben'}</div>`);}
 return hgKarteHtml(id,at);}
const BUILD_N={glutnest:'Glutnest',brackwasser:'Brackwasser',bollwerk:'Bollwerk',aderlass:'Aderlass',kettenwerk:'Kettenwerk',hagel:'Hagel',ballast:'Ballast',kollekte:'Kollekte',neutral:''};
// Momentum Stufe 1 (Auftrag 4): eigener Moment nach dem Wächter, Knöpfe im Stil A (deco in der Szene)
function slotWahlHtml(){const M=BAL.max_slots;return box('reward slotwahl',`<h2>EIN PLATZ MEHR</h2><p class="lead">Der Wächter liegt still. Wo trägst du künftig mehr?</p>
 <div class="swahl">${AREAS.map(a=>{const n=S.slots[a],voll=n>=M;return `<button class="deco" data-slotwahl="${a}" ${voll?'disabled':''}><b>${esc(AREA_N[a])}</b><span class="swpl">${[...Array(M)].map((_,i)=>`<i class="${i<n?'an':i===n&&!voll?'neu':''}"></i>`).join('')}</span><span class="swz">${voll?'voll':`${n} › ${n+1}`}</span></button>`;}).join('')}</div>`);}
function rewardHtml(){if(S.slotWahl)return slotWahlHtml();if(S.hgPending&&!S.hgPicked)return ritzenHtml('Wohin ritzt du ihn?');
 const wa=S.kampfArt==='waechter';
 const hgTeil=S.hgPicked?'':`<div class="bspalte hg"><div class="band">${IC_HAND} ${S.rewardHg.length>1?'EIN HANDGRIFF ZUR WAHL':'EIN HANDGRIFF'}</div><div class="picks${S.rewardHg.length===1?' einzeln':''}">${S.rewardHg.map(id=>hgAngebotHtml(id)).join('')}</div><button class="deco klein" data-act="hgSkip">LIEGEN LASSEN (+${(BAL.belohnung&&BAL.belohnung.ueberspringen_gold)||10} GOLD)</button></div>`;
 const fundTeil=S.reward.length&&!S.picked?`<div class="bspalte fund"><div class="band">${IC_SACK} ${wa?'EINE RELIQUIE':'EIN FUND'}</div><div class="picks">${S.reward.map(id=>itemPick(id,`data-take="${id}"`)).join('')}</div><button class="deco klein" data-take="">NICHTS NEHMEN</button></div>`:'';
 return box('reward',`<h2>${wa?'DER WÄCHTER FÄLLT':'STILLE'}</h2><p class="lead">${S.goldGain?`+${S.goldGain} Gold. `:''}${esc(S.beuteSatz||'Unter dem, was übrig ist, liegt etwas.')}</p>
 ${hgTeil||fundTeil?`<div class="beute">${hgTeil}${hgTeil&&fundTeil?'<div class="btrenn"></div>':''}${fundTeil}</div>`:''}
 <button class="deco" data-act="weiterReward">WEITER ›</button>`);}
// Ritzen: Handgriff in ein Item. Spieltest 2026-11-10: alle Items als Kacheln (kein Scrollen), jede Karte im selben Look.
// Fest (Karte des Items, fest_hg) liegt auf dunklem Holz mit Schild FEST, überritzbare Handgriffe im Messingrahmen, freie Kerben gestrichelt.
// Oben steht der Vergleich alt gegen neu für die Kerbe unter der Maus (ritzVglHtml, gesetzt in eingabe.js).
function ritzReih(st){const deckSt=new Set(allActive().flatMap(it=>def(it).st));const o=[];REACT.forEach(r=>{const[a,b]=[...r.k];if((st.includes(a)&&deckSt.has(b))||(st.includes(b)&&deckSt.has(a)))o.push(r.n);});return[...new Set(o)];}
function rzKarte(cls,bild,c,n,t,tag='',attr=''){const kost=c==null||c===''?'<span class="rzkost leer"></span>':`<span class="rzkost"><span>${c}</span></span>`;
 const tagN=attr?'button':'div';return `<${tagN} class="rzk ${cls}" ${attr}>${kost}${bild?`<img src="${bild}" alt="">`:''}<span class="rzx"><b>${esc(n)}</b><i>${esc(t)}</i></span>${tag}</${tagN}>`;}
const RZ_FEST='<span class="rzfest"><i></i>FEST</span>';
function rzHgKosten(H){return H.unspielbar?'':H.x?'X':(H.c||0);}
function rzHgText(H){return H.unspielbar?'unspielbar':cardText(H).replace(/\.$/,'');}
function ritzKachel(it,an,v){const D=def(it);const hg=hgVon(it),cap=kerbenVon(it),fest=D.fest_hg||[];const u=S.ueberschreiben;let vor=!u&&v&&v.uid===it.uid;
 const karten=D.cards.map(c=>rzKarte('fest',itemBild(it.id),c.x?'X':(c.c||0),c.n,cardText(c).replace(/\.$/,''),RZ_FEST)).join('');
 const kerben=[...Array(Math.max(cap,hg.length))].map((_,k)=>{const id=hg[k];
  if(!id&&vor){vor=false;const H=HANDGRIFFE[S.hgPending];return `<button class="rzk frei vorschlag" data-ritz="${it.uid}" title="${esc(v.grund)}"><span class="rzplus">›</span><span class="rzx"><b>${esc(H.n)}</b><i>Vorschlag: hier ritzen</i></span></button>`;} // Momentum Stufe 1: der Handgriff liegt schon hier
  if(!id)return `<button class="rzk frei" data-ritz="${it.uid}"><span class="rzplus">+</span><span class="rzx"><b>Freie Kerbe</b><i>hier ritzen</i></span></button>`;
  const H=HANDGRIFFE[id];if(!H)return'';const Hs=hgVertieft(H,hgStufe(it,id));
  if(fest.includes(id))return rzKarte('fest'+(H.unspielbar?' fluch':''),hgBild(id),rzHgKosten(Hs),Hs.n,rzHgText(Hs),RZ_FEST);
  const raus=u&&u.uid===it.uid&&u.k===k;
  return rzKarte('kerbe'+(raus?' raus':''),hgBild(id),rzHgKosten(Hs),Hs.n,rzHgText(Hs),'',`data-ritz="${it.uid}" data-k="${k}"`);}).join('');
 return `<div class="rzz${an?'':' lose'}${u&&u.uid===it.uid?' sel':''}${!u&&v&&v.uid===it.uid?' vor':''}" data-rzz="${it.uid}"><div class="rzzk"><img src="${itemBild(it.id)}" alt=""><span class="rzzn">${esc(D.n)}</span>${D.st.map(k=>gi(k,KZ())).join('')}${an?'':'<span class="rzrs">Rucksack</span>'}</div>${karten}${kerben||'<span class="rzkeine">keine Kerbe</span>'}</div>`;}
// Vergleich für eine Kerbe (uid, k = belegte Kerbe oder null = frei). Ohne Ziel: kurzer Hinweis.
function ritzVglHtml(uid,k){const H=HANDGRIFFE[S.hgPending];
 if(uid==null&&H&&!S.ueberschreiben){const v=ritzVorschlag();if(v)return ritzVglHtml(v.uid,null)+`<p class="rzvor"><b>VORSCHLAG</b> ${esc(v.grund)}. <button class="deco klein" data-ritz="${v.uid}">HIER RITZEN</button></p>`;} // Momentum Stufe 1
 const it=uid!=null&&itemByUid(uid);
 if(!H||!it)return `<div class="rzvk">IN WELCHES ITEM?</div><p class="rzvh">Fahr über eine Kerbe, dann steht hier, was rausfliegt und was reinkommt.</p>`;
 const D=def(it);const alt=k!=null?hgVon(it)[k]:null;const A=alt&&HANDGRIFFE[alt];const As=A&&hgVertieft(A,hgStufe(it,alt));const rx=ritzReih(D.st);const an=besitz().some(b=>b.it===it&&b.an);
 const stoff=D.st.length?D.st.map(s=>ST[s].n).join(' und '):'';
 const links=As?rzKarte('kerbe raus',hgBild(alt),rzHgKosten(As),As.n,rzHgText(As)):`<div class="rzk frei"><span class="rzplus">+</span><span class="rzx"><b>Freie Kerbe</b><i>nichts fliegt raus</i></span></div>`;
 const rechts=rzKarte('neu',hgBild(S.hgPending),rzHgKosten(H),H.n,stoff?`wird ${stoff}`:'bleibt stofflos');
 const u=S.ueberschreiben;const frage=u&&u.uid===it.uid&&u.k===k;
 return `<div class="rzvk">IN ${esc(D.n).toUpperCase()} ${D.st.map(s=>gi(s,KZ())).join('')}</div><div class="rzvz">${links}<span class="rzpf">›</span>${rechts}</div>
 <p class="rzvh">${D.cards.map(c=>esc(c.n)).join(', ')} bleibt. ${rx.length?'Reagiert mit: '+esc(rx.join(', ')):'Keine Reaktion mit deinem Deck.'}${an?'':' Im Rucksack wirkt er erst, wenn du das Item anlegst.'}</p>
 ${frage?`<p class="rzja">„${esc(A.n)}“ wirklich überschreiben? <button class="deco klein" data-act="ueberJa">JA</button> <button class="deco klein" data-act="ueberNein">NEIN</button></p>`:''}`;}
function ritzenHtml(frage){const id=S.hgPending;const H=HANDGRIFFE[id];if(!H)return'';const u=S.ueberschreiben;const b=besitz();const v=ritzVorschlag();
 return `<div class="rz${b.length>15?' sehrviele':b.length>8?' viele':''}"><div class="rzkopf">
 <div class="rzneu"${H.t?` title="${esc(H.t)}"`:''}${momentum('ritz_vorschlag')?' draggable="true"':''}><div class="rzvk eld">NEUER HANDGRIFF</div><div class="rzneun">${hgBild(id)?`<img src="${hgBild(id)}" alt="">`:''}<b>${esc(H.n).toUpperCase()}</b>${H.unspielbar?'':`<span class="rzkost inl"><span>${rzHgKosten(H)}</span></span>`}</div><div class="rznt">${esc(cardText(H))}</div></div>
 <div class="rzvgl" id="rzVgl">${u?ritzVglHtml(u.uid,u.k):ritzVglHtml(null,null)}</div></div>
 <div class="rzfrage"><span>${frage} Er nimmt den Stoff des Items an.</span><span class="rzleg"><span><i class="lf"></i>fest, bleibt</span><span><i class="lk"></i>Handgriff, überritzbar</span><span><i class="lr"></i>freie Kerbe</span></span><button class="deco klein" data-act="hgVerwerfen">VERWERFEN</button></div>
 <div class="rzgrid">${b.map(({it,an})=>ritzKachel(it,an,v)).join('')}</div></div>`;}
// Wahl: Schleifen, Kerbe dazu, Umritzen
// Kachel eines Items mit seinen Kerben (frei = Rahmen, belegt = Name des Handgriffs). o.waehlbar: Handgriffe sind anklickbar (Umritzen), o.plus: neue Kerbe angedeutet
function kerbKachel(it,an,o={}){const D=def(it),hg=hgVon(it),cap=kerbenVon(it),fest=D.fest_hg||[];
 const kerben=[...Array(cap)].map((_,k)=>{const id=hg[k];if(!id)return `<span class="kk frei"></span>`;const H=HANDGRIFFE[id];const n=esc(H?H.n:id);
  return o.waehlbar&&!fest.includes(id)?`<button class="kk voll" data-umquelle="${it.uid}" data-k="${k}">${n}</button>`:`<span class="kk voll${o.quelle===k?' quelle':''}${fest.includes(id)?' fest':''}">${n}</span>`;}).join('')+(o.plus?'<span class="kk neu">+</span>':'');
 return `<div class="kachel${o.aus?' aus':''}${an?'':' rucksack'}" ${o.attr||''}><img src="${itemBild(it.id)}" alt=""><b>${esc(D.n)}</b><span class="kst">${D.st.map(k=>gi(k,KZ())).join('')}</span><span class="kkerben">${kerben}</span><small>${an?'':'Im Rucksack · '}${cap} ${cap===1?'Kerbe':'Kerben'}</small></div>`;}
function wahlHtml(){const w=S.wahl;if(!w)return'';
 // M8: Spur der Farbe tilgen (Werkstatt): je Item der letzte Tausch
 if(w.art==='tilgen')return box('ritzen',`<h2>SPUR TILGEN</h2><p class="lead">Welches Item bekommt seinen Stoff zurück?</p><div class="ritzliste">${Farbe.mitSpur().map(it=>{const D=def(it);const s=it.spuren[it.spuren.length-1];return `<div class="ritz"><img src="${itemBild(it.id)}"><div class="rn"><b>${esc(D.n)}</b> ${D.st.map(k=>gi(k,KZ())).join('')}</div><div class="kerben"><button class="kerbe voll" data-tilgen="${it.uid}">${esc(ST[s.neu].n)} → ${esc(ST[s.alt].n)}</button></div></div>`;}).join('')}</div><button class="deco klein" data-act="wahlAbbruch">LIEBER NICHT</button>`);
 if(w.art==='masken'){const T=(WUERZE.texte||{}).masken||{};const K=T.kassieren||{};return box('ritzen zettel',`<h2>${esc((K.titel||'').toUpperCase())}</h2><p class="lead">${esc(K.t||'')}</p><p class="hint">${esc(K.wahl||'')}</p><div class="picks">${Wuerze.maskenHandgriffe().map(x=>hgKarteHtml(x.hg,`data-masken="${x.it.uid}:${x.k}"`,`<div class="hint">${esc(def(x.it).n)}</div>`)).join('')}</div>`);} // Zugabe: Krämer mit tausend Masken
 if(w.art==='trennung'){const Z=((WUERZE.texte||{}).trennung||{}).zusammenhang||{};return box('ritzen zettel',`<h2>${esc((Z.titel||'').toUpperCase())}</h2><p class="lead">${esc(Z.t||'')}</p><p class="hint">${esc(Z.wahl||'')}</p><div class="picks">${Wuerze.handgriffe().map(x=>hgKarteHtml(x.hg,`data-trennen="${x.it.uid}:${x.k}"`,`<div class="hint">${esc(def(x.it).n)}</div>`)).join('')}</div>`);} // M11: Barmherzige Trennung
 // Spieltest Auftrag 4 (C6): Kerbe, Schleifen und Umritzen als Kacheln statt Liste (css/kacheln.css)
 if(w.art==='kerbe')return box('ritzen kachelwahl',`<h2>EINE KERBE MEHR</h2><p class="lead">Welches Item bekommt eine weitere Kerbe? Höchstens 3.</p><div class="kacheln">${besitz().map(({it,an})=>kerbKachel(it,an,{attr:kerbenVon(it)>=3?'':`data-kerbe="${it.uid}"`,aus:kerbenVon(it)>=3,plus:kerbenVon(it)<3})).join('')}</div><button class="deco klein" data-act="wahlAbbruch">LIEBER NICHT</button>`);
 if(w.art==='schleifen')return box('ritzen kachelwahl',`<h2>SCHLEIFEN</h2><p class="lead">Eine Karte kostet dauerhaft 1 weniger. Jede Karte nur einmal.</p><div class="kacheln karten">${besitz().filter(b=>b.an).map(({it})=>{const D=def(it);
  const ks=[...D.cards.map((c,ci)=>({key:'s'+ci,c:{...c,st:D.st,img:itemBild(it.id)}})),...hgVon(it).map((id,k)=>({key:'h'+k,c:HANDGRIFFE[id]&&{...HANDGRIFFE[id],st:D.st,img:hgBild(id)||'',hg:id}}))].filter(x=>x.c);
  if(!ks.length)return'';return `<div class="kgruppe"><div class="kgkopf"><img src="${itemBild(it.id)}" alt=""><b>${esc(D.n)}</b></div><div class="kgkarten">${ks.map(x=>{const g=it.schliff&&it.schliff[x.key];const k0=x.c.c||0;const geht=!g&&k0>=1;
   return `<div class="skachel${g?' geschliffen':''}${geht?'':' aus'}" ${geht?`data-schleif="${it.uid}" data-key="${x.key}"`:''} title="${g?'Schon geschliffen':k0<1?'Kostet schon nichts':`Kosten ${k0} → ${k0-1}`}">${karteHtml(x.c,{cls:`mini ${x.c.hg?'handgriff':''}`,kost:g?Math.max(0,k0-1):k0})}<span class="sk-nach">${g?'◇ GESCHLIFFEN':geht?`${k0} → ${k0-1}`:'–'}</span></div>`;}).join('')}</div></div>`;}).join('')}</div><button class="deco klein" data-act="wahlAbbruch">LIEBER NICHT</button>`);
 if(w.art==='umritzen'){const q=S.umritzQuelle;return box('ritzen kachelwahl',`<h2>UMRITZEN</h2><p class="lead">${q?'Wohin damit? Ein Item mit freier Kerbe.':'Welchen Handgriff willst du in ein anderes Item ritzen?'}</p><div class="kacheln">${besitz().map(({it,an})=>{const hg=hgVon(it);const ziel=q&&q.uid!==it.uid&&hg.length<kerbenVon(it);
  return kerbKachel(it,an,{attr:ziel?`data-umziel="${it.uid}"`:'',aus:q?!ziel:!hg.length,quelle:q&&q.uid===it.uid?q.k:null,waehlbar:!q});}).join('')}</div><button class="deco klein" data-act="wahlAbbruch">${q?'ABBRECHEN':'LIEBER NICHT'}</button>`);}
 return'';}
// Ereignisbilder (Zugabe 3): assets/ereignisse/index.json listet die vorhandenen Bilder 160×90 (gebaut mit tools/ereignisse/bauen.js).
// Ein Ereignis ohne Eintrag zeigt den Zettel wie bisher, ohne Bild und ohne Anfrage nach einer fehlenden Datei.
let EV_BILDER=new Set();
(async()=>{try{const r=await fetch('assets/ereignisse/index.json',{cache:'no-store'});if(!r.ok)return;const j=await r.json();EV_BILDER=new Set(j.ereignisse||[]);
 if(typeof S!=='undefined'&&S&&(S.phase==='event'||S.phase==='event_folge'))render();}catch(e){}})();
function evBildHtml(ev){return EV_BILDER.has(ev.id)?`<div class="evbild"><img src="assets/ereignisse/${encodeURIComponent(ev.id)}.png" alt="${esc(ev.bild||ev.t)}" draggable="false"></div>`:'';}
function eventHtml(){const ev=curEvent();if(!ev)return'';const done=S.phase==='event_folge';
 return box('ereignis zettel',`${evBildHtml(ev)}<h2>${esc(ev.t).toUpperCase()}</h2><p class="evd">${esc(ev.d)}</p>${ev.o.map((o,i)=>`<button class="opt ${S.eventChoice===i&&done?'gew':''}" data-ev="${i}" ${condOk(o.if)&&!done?'':'disabled'}>› ${esc(o.l)}</button>`).join('')}`);}
function streichenHtml(t,skip){const list=strikeTargets();return box('streichen',`<h2>KARTE STREICHEN</h2><p class="lead">${t}</p><div class="picks">${list.map(it=>{const d=def(it);return `<div class="pick" data-strike="${it.uid}"><img src="${itemBild(it.id)}"><div class="pn">${esc(d.n)}</div><div class="ps">${d.cards.map(c=>esc(c.n)+': '+esc(cardText(c))).join('<br>')}</div></div>`;}).join('')}${(S.lose||[]).map(id=>{const c=typeof Tiefe!=='undefined'&&Tiefe.karte(id);return c?`<div class="pick" data-strike="lose:${id}">${c.img?`<img src="${c.img}">`:''}<div class="pn">${esc(c.n)}</div><div class="ps">${esc(c.sonder.t)}</div></div>`:'';}).join('')}${(S.loseHg||[]).map((x,i)=>{const H=HANDGRIFFE[x.hg];return H?`<div class="pick" data-strike="losehg:${i}">${hgBild(x.hg)?`<img src="${hgBild(x.hg)}">`:''}<div class="pn">${esc(H.n)}</div><div class="ps">${esc(cardText(H))}</div></div>`:'';}).join('')}</div><button class="deco klein" data-act="${skip}">LIEBER NICHT</button>`);}
function kraemerHtml(){const b=biom();const k=b.kraemer;const H=BAL.shop.heal;const sh=S.shop;
 if(sh.zu)return box('kraemer',`<h2>${esc(k.n).toUpperCase()}</h2><p class="lead">${esc(k.ort)}. ${esc(RUN.begegnungen.kraemer_zu.t)}</p><button class="deco" data-act="leave">WEITER ›</button>`); // M9: der Krämer verweigert dich
 // Spieltest Auftrag 4 (C4): alles auf einem Bildschirm. Links „Am Körper“ (gewähltes Item verkaufen, Handgriffe entfernen), rechts das Angebot.
 const selIt=S.sel&&getAt(S.sel);const selD=selIt&&def(selIt);const entfP=(BAL.shop.hg_entfernen||25);
 const selHg=selIt?hgVon(selIt).map((id,k)=>(selD.fest_hg||[]).includes(id)?'':`<button class="deco klein" data-entf="${selIt.uid}" data-k="${k}">✕ ${esc(HANDGRIFFE[id]?HANDGRIFFE[id].n:id)} · ${entfP}</button>`).join(''):'';
 const hinweis=sh.art==='tausch'?`Hier zahlt man nicht mit Gold. Wähl links ein Item, das du hergibst${selD?` (gewählt: <b>${esc(selD.n)}</b>)`:''}, dann rechts, was du dafür nimmst.`:sh.art==='leihe'?'Alles hier ist geliehen. Am Anfang des nächsten Akts kommt es zurück.':sh.art==='spiegel'?'Dieselben Dinge wie beim letzten Krämer. Nur andersherum.':'';
 return box('kraemer',`<h2>${esc(k.n).toUpperCase()}</h2><p class="lead">${esc(k.ort)}. ${esc(k.zeile)}</p><p class="gold">${gi('gold',KZ())} ${S.gold} Gold</p>
 <div class="kr2"><div class="kr-links"><h3>AM KÖRPER</h3><div class="kverk">${besitz().map(({it,loc})=>`<div class="slot ${S.sel===loc?'sel':''} ${rarOf(def(it))!=='gewoehnlich'?'selten':''}" data-ksel="${loc}" title="${esc(def(it).n)}"><img src="${itemBild(it.id)}" alt="" draggable="false"></div>`).join('')}</div>
  <div class="kr-sel">${selD?`<b>${esc(selD.n)}</b>${sh.art==='tausch'?'':`<button class="deco klein" data-act="verkaufen">VERKAUFEN · ${Math.floor(preisVon(selD)*.4)} GOLD</button>`}${selHg}`:`<span class="hint">Item anklicken: verkaufen${sh.art==='tausch'?' oder tauschen':''} oder Handgriff entfernen.</span>`}</div></div>
 <div class="kr-rechts">${hinweis?`<p class="hint">${hinweis}</p>`:''}<div class="picks">${sh.items.map((o,i)=>itemPick(o.id,`data-buy="${i}"`,`<div class="preis">${o.sold?(o.kredit?esc((((WUERZE.texte||{}).masken||{}).preis||{}).t||''):o.tausch?'GETAUSCHT':o.leihe?'VERLIEHEN':'VERKAUFT'):o.tausch?'TAUSCH':o.leihe?o.price+' GOLD · LEIHE':o.price+' GOLD'}</div>`).replace('class="pick ',`class="pick ${o.sold?'weg ':''}`)).join('')}
  <div class="pick laud ${sh.heal?'weg':''}" data-buy="heal"><div class="pn">Laudanum</div><div class="ps">+${H.v} Leben</div><div class="preis">${sh.heal?'VERKAUFT':healPreis(sh)+' GOLD'}</div></div></div>
  ${(sh.hg||[]).length?`<div class="picks hgs">${sh.hg.map((o,i)=>hgKarteHtml(o.id,`data-buyhg="${i}"`,`<div class="preis">${o.sold?'VERKAUFT':o.price+' GOLD'}</div>`).replace('class="pick ',`class="pick ${o.sold?'weg ':''}`)).join('')}</div>`:''}
  ${sh.masken?maskenHtml(sh):''}</div></div>
 <button class="deco kr-weiter" data-act="leave">WEITER ›</button>`);}
// Zugabe, Probe: Der Krämer mit tausend Masken
function maskenHtml(sh){const T=(WUERZE.texte||{}).masken||{};const M=S.masken||{};
 return `<div class="masken"><p class="lead">${esc((T.angebot||{}).t||'')}</p><p class="hint">${esc((T.regel||{}).t||'')}</p>${M.schuld?`<p class="hint">${esc((T.angeschrieben||{}).t||'')} <b>${esc(ITEMS[M.schuld.id].n)}</b></p>`:`<div class="mknoepfe">${sh.items.map((o,i)=>o.sold||o.tausch?'':`<button class="deco klein" data-anschreiben="${i}">${esc(ITEMS[o.id].n).toUpperCase()} ${esc((T.knopf||{}).t||'')}</button>`).join(' ')}</div>`}</div>`;}
// Spieltest Auftrag 4 (C5): erst die Wahl als Kacheln, die Werkbank mit den zwei Feldern erst nach „Verschmelzen“
function werkstattHtml(){const p=forgePreview();const F=BAL.forge;const bank=S.forged||S.wsModus==='schmieden'||(S.bench||[]).some(Boolean);
 if(!bank)return box('werkstatt',`<h2>WERKSTATT</h2><p class="lead">Eine Werkbank, die noch funktioniert. Eins davon, dann geht es weiter.</p>
 <div class="wswahl">${[['wsKerbe','kerbe','KERBE SCHLAGEN','Ein Item bekommt eine Kerbe mehr'],['wsSchleifen','schleifen','SCHLEIFEN','Eine Karte kostet 1 weniger'],['wsSchmieden','werkstatt','VERSCHMELZEN','Zwei Items werden eins'],...(typeof Farbe!=='undefined'&&Farbe.mitSpur().length?[['wsTilgen','tilgen','SPUR TILGEN','Ein Item bekommt seinen Stoff zurück']]:[])]
  .map(([act,z,t,u])=>`<button class="wskachel" data-act="${act}">${gi(z,KZ()*2,'#e7dcc2')}<b>${t}</b><small>${u}</small></button>`).join('')}</div>
 <button class="deco" data-act="leave">WEITER ›</button>`);
 return box('werkstatt',`<h2>WERKSTATT</h2><p class="lead">Verschmelzen: gleicher Stoff gibt eine Stufe, zwei Stoffe, die reagieren, ein Doppel-Item.</p>
 <div class="bench">${slotHtml('bench:0')}<span class="plus">+</span>${slotHtml('bench:1')}<div class="preview">${S.forged?'<b>Fertig.</b> Zieh das neue Item in deine Ausrüstung.':p?(p.err?`<span class="err">${esc(p.err)}</span>`:`<b>${esc(p.n)}</b> ${p.st.map(k=>gi(k,KZ())).join('')}<br>${p.same?`Stufe: ${p.cards.length} Karten, je +${F.bump}`:`Doppel-Item: ${p.cards.length} Karten, je +${F.bump}, jede kostet ${F.double_cost_extra} mehr`}${p.rx.length?'<br>In sich: '+p.rx.map(r=>S.disc.has(r.n)?r.n:'???').join(', '):''}<br><span class="err">Handgriffe, Kerben und Eigenschaften gehen verloren.</span>`):'<span class="hint">Zieh zwei Items aus der Ausrüstung oder dem Rucksack auf die Werkbank.</span>'}</div>
 <button class="deco klein" data-act="rucksack">AM KÖRPER (R)</button> <button class="deco klein" data-act="forge" ${!p||p.err||S.forged?'disabled':''}>VERSCHMELZEN</button></div>
 <p>${S.forged||(S.bench||[]).some(Boolean)?'':'<button class="deco klein" data-act="wsZurueck">‹ ZURÜCK</button> '}<button class="deco" data-act="leave">WEITER ›</button></p>`);}
function rastHtml(){const v=Math.round(maxHp()*RUN.rast.heil_anteil);
 return box('rast',`<h2>RAST</h2><p class="lead">${esc((biom().weg_hinweise.rast||[''])[0])} Für einen Moment ruft nichts.</p>
 ${S.notizen&&S.notizen.length?`<div class="notizen zettel"><p class="hint">${esc((META.ui||{}).notizen_rast||'')}</p>${S.notizen.map(x=>`<p class="hand">${esc(x.t)}</p>`).join('')}</div>`:''}
 ${S.rastDone?'<p class="hint">Du hast gerastet.</p>':`<div class="wahl"><button class="deco" data-act="rastHeil">SCHLAFEN<br><small>+${v} Leben</small></button><button class="deco" data-act="rastSchleifen">SCHLEIFEN<br><small>eine Karte −1 Kosten</small></button><button class="deco" data-act="rastUmritzen">UMRITZEN<br><small>Handgriff verlegen</small></button></div>`}
 <button class="deco" data-act="leave">WEITER ›</button>`);}
function wandbildHtml(){const fr=FRAGS.find(f=>f.id===S.frag);const neu=S.fragNeu||[];
 return `<div class="wandbild"><canvas id="relief" width="160" height="100"></canvas><div class="zettel"><h3>${fr?esc(fr.titel):'Eine leere Wand'}</h3><p>${fr?esc(fr.text):'Jemand hat hier etwas weggekratzt.'}</p>
 ${neu.length?`<div class="neu">${neu.map(x=>`Neu: ${esc(x.n)}`).join('<br>')}</div>`:''}</div><button class="deco" data-act="leave">WEITER ›</button></div>`;}
function fundHtml(){const f=S.fund;return box('fund',`<h2>FUNDSTELLE</h2><p class="lead">${esc((biom().weg_hinweise.fundstelle||[''])[0])}</p>
 ${f.taken?`<p>${f.item?'Eingesteckt: '+esc(ITEMS[f.item].n):''}${f.gold?`+${f.gold} Gold`:''}${f.haken?` · Es hatte einen Haken: −${RUN.fundstelle.haken_schaden} Leben.`:''}</p>`:`<div class="picks">${f.item?itemPick(f.item,'data-act="fund"'):`<div class="pick" data-act="fund"><div class="pn">${f.gold} Gold</div></div>`}</div><p class="hint">Vielleicht hat es einen Haken.</p>`}${f.teil?`<p class="teilfund">${esc(((WUERZE.texte||{}).trennung||{}).fund?.t||'')}</p>`:''}
 <button class="deco" data-act="leave">${f.taken?'WEITER ›':'LIEGEN LASSEN ›'}</button>`);}
// Endbildschirm (nach Strand, Bleiben und Umkehren): Statistik, Weg, Deck, Build, neue Freischaltungen
function dauerText(ms){const m=Math.max(0,Math.round(ms/60000));return m<60?`${m} min`:`${Math.floor(m/60)} h ${m%60} min`;}
function endschirmHtml(titel,satz){const r=S.ergebnis||{};const st=S.stats||{};const neu=S.neu||[];const b=buildArchetyp();const j=JOBS.find(x=>x.id===S.job)||{};
 const deck=allActive().filter(it=>!it.x).map(it=>{const D=def(it);return `<div class="dk"><img src="${itemBild(it.id)}"><b>${esc(D.n)}</b> ${D.st.map(k=>gi(k,KZ())).join('')}<br><span class="hint">${D.cards.map(c=>esc(c.n)).join(', ')}${(it.hg||[]).map(id=>HANDGRIFFE[id]?', '+esc(HANDGRIFFE[id].n):'').join('')}</span></div>`;}).join('');
 const zeile=(k,v)=>`<div><span class="hint">${k}</span> ${v}</div>`;
 return box('endschirm',`<h2>${titel}</h2><p class="lead">${satz}</p>
 <div class="wegbilder">${S.route.filter(Boolean).map((bi,i)=>`<div><canvas class="wegbild" data-wbiom="${bi}" width="96" height="54"></canvas><span>${esc(BIOMES[bi].kurz)}</span></div>`).join('<span class="pfeil">→</span>')}</div>
 <div class="stats">${zeile('Figur',esc(j.n||S.jobN))}${zeile('Seed',S.seed)}${zeile('Dauer',dauerText((st.endeT||Date.now())-S.startT))}${zeile('Tiefe',romanN(Math.max(1,r.tiefe||S.depth)))}
 ${zeile('Kämpfe',st.kaempfe||0)}${zeile('Gold',`${st.gold||0} verdient, ${st.goldAus||0} ausgegeben`)}${zeile('Schaden',`${st.schadenRaus||0} ausgeteilt, ${st.schadenRein||0} genommen`)}
 ${zeile('Höchster Treffer',st.maxTreffer||0)}${zeile('Längste Kette',`${st.maxKette||0} Reaktionen in einem Zug`)}${zeile('Reaktionen entdeckt',`${S.disc.size} von ${allRx().length}`)}
 ${zeile('Build',b.n)}${r.sieg?'':zeile('Todesursache',esc(st.todesursache||'die Tiefe'))}</div>
 <h3>DAS DECK AM ENDE</h3><div class="deckende">${deck}</div>
 ${neu.length?`<div class="neu">${neu.map(x=>'Neu: '+esc(x.n)).join('<br>')}</div>`:''}
 ${fehlzeitHtml()}<div class="knoepfe"><button class="deco" data-act="neu">NEUER ABSTIEG</button><button class="deco klein" data-act="gleicherSeed">GLEICHER SEED</button><button class="deco klein" data-act="bildSpeichern">BILD SPEICHERN</button><button class="deco klein" data-act="titel">ZUM TITEL</button></div>`);}
function strandHtml(){return endschirmHtml(esc(RUN.strand.titel).toUpperCase(),esc(RUN.strand.text));}
function ankunftHtml(){const A=RUN.ankunft;const j=JOBS.find(x=>x.id===S.job);
 return `<div class="ankunft"><p class="bild">${esc(biom().ankunft_bild||A.bild)}</p><p class="wahr">„${esc(j.wahrheit)}“</p><div class="zwei"><button class="deco" data-ende="bleiben">${A.bleiben.knopf.toUpperCase()}</button><button class="deco" data-ende="umkehren">${A.umkehren.knopf.toUpperCase()}</button></div></div>`;}
function endeHtml(){const A=RUN.ankunft;const r=S.ergebnis;return endschirmHtml(esc(A[r.ende].text).toUpperCase(),`„${esc(JOBS.find(x=>x.id===S.job).wahrheit)}“`);}
// kleine Bilder des Wegs (Kampfszene je Biom, ganzzahlig 1:5 verkleinert)
function wegbilderMalen(){document.querySelectorAll('canvas.wegbild').forEach(c=>{if(c.dataset.ok)return;c.dataset.ok=1;try{const sz=typeof World!=='undefined'?World.build(c.dataset.wbiom,{art:'kampf',variante:0,seed:3,fremdheit:.3}):ersatzSzene({biom:c.dataset.wbiom});
 const t=document.createElement('canvas');t.width=SW;t.height=SH;const g=t.getContext('2d');sz.ebenen.forEach(L=>g.drawImage(L.canvas,L.x||0,L.y||0));const x=c.getContext('2d');x.imageSmoothingEnabled=false;
 for(let y=0;y<54;y++)for(let i=0;i<96;i++){x.drawImage(t,i*5+2,y*5+2,1,1,i,y,1,1);}}catch(e){}});}

// Auftrag 3 M10: Ausrede nach Stufe, Erbe-Angebot, Fehlzeit-Angebot (Texte aus data/meta.json)
function ausredeVon(j){return typeof Metaebene!=='undefined'?Metaebene.ausrede(j):j.ausrede;}
function erbeHtml(){const e=S.erbeAngebot;const T=(META.erbe||{});const U=META.ui||{};if(!e)return'';const c={...HANDGRIFFE[e.hg],st:[...e.st],src:e.src,hg:e.hg,erbe:true};
 return box('erbe',`<h2>${esc(U.erbe_titel||'')}</h2><p class="lead">${esc(T.t||'')}</p><div class="picks">${hgKarteHtml(e.hg,'data-erbe="1"',`<div class="pst">${e.st.map(k=>gi(k,KZ())).join('')}</div><div class="hint">${esc(e.src||'')}</div>`)}</div>
 <div class="zwei"><button class="deco" data-act="erbeNehmen">${esc(T.nehmen||'')}</button><button class="deco klein" data-act="erbeLassen">${esc(T.lassen||'')}</button></div>`);}
function fehlzeitHtml(){if(typeof Metaebene==='undefined'||!Metaebene.an()||!a3('fehlzeit')||S.dev)return'';const M=Meta.get();if(!M.fehlzeitAngebot)return'';const F=META.fehlzeit||{};
 return `<div class="fehlzeit"><p>${esc(F.t||'')}</p><div class="zwei"><button class="deco klein" data-act="fehlzeitJa">${esc(F.ja||'')}</button><button class="deco klein" data-act="fehlzeitNein">${esc(F.nein||'')}</button></div></div>`;}
// Auftrag 3 M11: Zeitungsausschnitt im Übergang, Knoten des falschen Briefs
function zeitungHtml(){const z=typeof Wuerze!=='undefined'&&Wuerze.zeitungJetzt();if(!z)return'';return `<div class="zeitung ${z.vermisst?'vermisst':''}"><div class="zk">${esc(z.kopf||'')}</div><p>${esc(z.t)}</p></div>`;}
function briefHtml(){const a=S.briefAngebot;const K=(((WUERZE.texte||{}).brief)||{}).knoten||{};const T=(((WUERZE.texte||{}).brief)||{}).ereignis||{};
 return box('ereignis zettel brief',`<h2>${esc((T.t||'').toUpperCase())}</h2>${a&&a.item?`<p class="evd">${esc(K.mit||'')}</p><div class="picks">${itemPick(a.item,'data-act="briefNehmen"')}</div>
 <div class="zwei"><button class="deco" data-act="briefNehmen">${esc(K.nehmen||'')}</button><button class="deco klein" data-act="briefLassen">${esc(K.lassen||'')}</button></div>`:`<p class="evd">${esc(K.leer||'')}</p><button class="deco" data-act="briefLassen">WEITER ›</button>`}`);}
