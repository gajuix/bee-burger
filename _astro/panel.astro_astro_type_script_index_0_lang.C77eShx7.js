import{t as e}from"./isletme.B2qz-xL0.js";import{a as t,c as n,l as r,n as i,r as a,t as o}from"./sepet.C2bigLQi.js";var s=document.body.dataset.base||`/`,c={no:`ÖRNEK-1`,ornek:!0,zaman:Date.now()-36e4,kanal:`Web sitesi`,mod:`paket`,musteri:{ad:`Örnek Müşteri`,tel:`05xx xxx xx xx`},adres:{mahalle:`Emek`,sokak:`8. Cadde`,bina:`12`,daire:`Kat 3 D:7`,tarif:`Eczanenin üstü`},konum:null,odeme:{yontem:`online`,odendi:!0,islemNo:`DEMO-ORNEK`},urunler:[{ad:`Eko Burger Menü`,adet:1,birim:729,secimler:[{ad:`Cheeseburger`},{ad:`Pepsi (33 cl)`}],not:`Soğansız`},{ad:`Tüm Ekmek Kasap Sucuklu Sanayi Tostu`,adet:2,birim:659,secimler:[],not:``},{ad:`Soğan Halkası (8 adet)`,adet:1,birim:179,secimler:[],not:``}],toplam:2226,not:`Zili çalmayın`,durum:`alindi`,gecmis:[]},l=new URLSearchParams(location.search).get(`no`),u=()=>{let e=n.hepsi();return e.length?e:[c]},d=e=>new Date(e).toLocaleTimeString(`tr-TR`,{hour:`2-digit`,minute:`2-digit`}),f=e=>e.mod===`gelal`?i:o,p=e=>f(e).find(t=>t.id===e.durum)?.ad||e.durum,m=e=>e.odeme.odendi?`<span class="rozet-k r-odendi">ONLINE ÖDENDİ</span>`:`<span class="rozet-k r-kapida">${e.mod===`gelal`?`DÜKKÂNDA`:`KAPIDA`} ÖDEME</span>`;function h(n){let i=e=>r(e).replace(` TL`,``),o=n.odeme.odendi?`ONLINE ÖDENDİ (KART)<br>İşlem: ${t(n.odeme.islemNo)}`:`${a[n.odeme.yontem].toLocaleUpperCase(`tr`)}${n.odeme.yemekKarti?`<br>`+t(n.odeme.yemekKarti):``}${n.odeme.paraUstu?`<br>Para üstü: `+t(n.odeme.paraUstu)+` TL`:``}`.replace(`KAPIDA`,n.mod===`gelal`?`DÜKKÂNDA`:`KAPIDA`);return`
        <div class="o buyuk">${t(e.ad.toLocaleUpperCase(`tr`))}</div>
        <div class="o">${t(e.adres)}<br>${t(e.telefon)}</div>
        <hr>
        <div class="o b">KANAL: WEB SİTESİ</div>
        <div class="o b" style="font-size:16px">${n.mod===`gelal`?`GEL-AL`:`PAKET SERVİS`}</div>
        <div class="s"><span>Sipariş</span><span class="b">${t(n.no)}</span></div>
        <div class="s"><span>Tarih</span><span>${new Date(n.zaman).toLocaleDateString(`tr-TR`)} ${d(n.zaman)}</span></div>
        <hr>
        ${n.urunler.map(e=>`
          <div class="s b"><span>${e.adet} x ${t(e.ad)}</span><span>${i(e.birim*e.adet)}</span></div>
          ${e.secimler.map(e=>`<div class="g">+ ${t(e.ad)}</div>`).join(``)}
          ${e.not?`<div class="g">! NOT: ${t(e.not)}</div>`:``}`).join(``)}
        <hr>
        <div class="s buyuk"><span>TOPLAM</span><span>${i(n.toplam)} TL</span></div>
        <div class="kutu-f">${o}</div>
        <hr>
        <div class="b">${t(n.musteri.ad)}</div>
        <div>${t(n.musteri.tel)}</div>
        ${n.adres?`<div>${t(n.adres.mahalle)} Mah. ${t(n.adres.sokak)} No:${t(n.adres.bina)} ${t(n.adres.daire)}</div>${n.adres.tarif?`<div>Tarif: ${t(n.adres.tarif)}</div>`:``}`:``}
        ${n.konum?`<div>Konum: ${n.konum.enlem}, ${n.konum.boylam}</div>`:``}
        ${n.not?`<hr><div class="b">SİPARİŞ NOTU: ${t(n.not)}</div>`:``}
        <hr>
        <div class="o">Durum: ${t(p(n))}</div>
        ${n.ornek?`<div class="o b" style="margin-top:6px">*** ÖRNEK SİPARİŞ ***</div>`:``}`}function g(){let e=u();l&&e.find(e=>e.no===l)||(l=e[0].no);let n=e.find(e=>e.no===l);document.querySelector(`[data-liste]`).innerHTML=e.map(e=>`
        <button type="button" class="pos-kart" data-sec="${t(e.no)}" aria-current="${e.no===l}">
          <span class="ust-satir"><span>${t(e.no)}</span><span>${r(e.toplam)}</span></span>
          <small>${d(e.zaman)} · ${t(e.musteri.ad)} · ${e.mod===`gelal`?`Gel-al`:`Paket`}</small>
          <span><span class="rozet-k r-web">WEB</span>${m(e)}<span class="rozet-k r-durum">${t(p(e).toLocaleUpperCase(`tr`))}</span></span>
        </button>`).join(``),document.querySelector(`[data-fis]`).innerHTML=h(n);let i=f(n),a=i.findIndex(e=>e.id===n.durum),o=document.querySelector(`[data-ilerlet]`),c=i[a+1];o.disabled=!c||!!n.ornek,o.textContent=c?a===0?`Siparişi onayla · ${c.ad}`:`Durumu güncelle · ${c.ad}`:`Sipariş tamamlandı`,document.querySelector(`[data-pos-not]`).textContent=n.ornek?`Bu bir örnek sipariştir. Sitede bir demo sipariş verdiğinizde kendi siparişiniz burada görünür.`:`Durumu güncellediğinizde müşterinin takip sayfası da değişir. Canlı sürümde bu düğmeler SepetTakip ekranınızda olur.`,document.querySelector(`[data-musteri-link]`).style.display=n.ornek?`none`:``,document.querySelector(`[data-musteri-link]`).href=`${s}siparis/?no=${encodeURIComponent(n.no)}`}document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-sec]`);t&&(l=t.dataset.sec,g())}),document.querySelector(`[data-ilerlet]`).addEventListener(`click`,()=>{let e=n.bul(l);if(!e)return;let t=f(e),r=t.findIndex(t=>t.id===e.durum);t[r+1]&&n.durum(e.no,t[r+1].id),g()}),window.addEventListener(`storage`,g),g();