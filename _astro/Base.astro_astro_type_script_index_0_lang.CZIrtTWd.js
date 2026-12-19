import{t as e}from"./isletme.B2qz-xL0.js";import{a as t,i as n,l as r,o as i,s as a}from"./sepet.C2bigLQi.js";var o=document.querySelector(`[data-durum]`),s=()=>{let t=n(e.saatler);o&&(o.textContent=t.metin,o.classList.toggle(`acik`,t.acik))};s(),setInterval(s,6e4);var c=document.querySelector(`[data-cekmece]`),l=document.querySelector(`[data-sepet-liste]`),u=document.querySelector(`[data-alt-sepet]`);function d(){let e=a.al();document.querySelectorAll(`[data-sepet-sayi]`).forEach(e=>e.textContent=String(a.sayi())),document.querySelectorAll(`[data-sepet-toplam]`).forEach(e=>e.textContent=r(a.toplam())),document.querySelectorAll(`[data-mod-yazi]`).forEach(e=>e.textContent=i.al()===`gelal`?`Gel-al (dükkândan teslim)`:`Paket servis`),u?.classList.toggle(`goster`,e.length>0&&!document.body.hasAttribute(`data-alt-gizle`));let n=document.querySelector(`[data-sepet-alt]`);n&&(n.style.display=e.length?``:`none`),l&&(l.innerHTML=e.length?e.map(e=>`
          <div class="satir">
            <div class="satir-yazi">
              <b>${t(e.ad)}</b>
              ${e.secimler.length?`<small>${e.secimler.map(e=>t(e.ad)).join(` · `)}</small>`:``}
              ${e.not?`<small>Not: ${t(e.not)}</small>`:``}
            </div>
            <div class="satir-sag">
              <span class="fiyat">${r(e.birim*e.adet)}</span>
              <span class="adet kucuk">
                <button type="button" data-azalt="${e.anahtar}" aria-label="Azalt">−</button>
                <output>${e.adet}</output>
                <button type="button" data-arttir="${e.anahtar}" aria-label="Arttır">+</button>
              </span>
            </div>
          </div>`).join(``):`<div class="sepet-bos"><svg viewBox="0 0 100 112" aria-hidden="true"><path d="M50 4 94 29.5v53L50 108 6 82.5v-53z" fill="none" stroke="currentColor" stroke-width="6"/></svg><b>Sepetiniz boş</b><p>Menüden bir şey seçin, burada görünsün.</p></div>`)}document.addEventListener(`click`,e=>{let t=e.target;t.closest(`[data-sepet-ac]`)&&(d(),c?.showModal()),t.closest(`[data-cekmece-kapat]`)&&c?.close();let n=t.closest(`[data-azalt]`);n&&a.adet(n.dataset.azalt,-1);let r=t.closest(`[data-arttir]`);r&&a.adet(r.dataset.arttir,1),t.closest(`[data-mod-degis]`)&&i.yaz(i.al()===`gelal`?`paket`:`gelal`)}),c?.addEventListener(`click`,e=>{e.target===c&&c.close()}),window.addEventListener(`sepet`,d),window.addEventListener(`mod`,d),window.addEventListener(`storage`,d),d();var f=document.querySelector(`[data-cerez]`);!localStorage.getItem(`bee-cerez`)&&!location.search.includes(`ekran`)&&f?.classList.add(`goster`),document.querySelector(`[data-cerez-tamam]`)?.addEventListener(`click`,()=>{localStorage.setItem(`bee-cerez`,`1`),f?.classList.remove(`goster`)});