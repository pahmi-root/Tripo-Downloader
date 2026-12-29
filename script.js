// ==UserScript==
// @name         Tripo 3D Downloader
// @namespace    http://tampermonkey.net/
// @version      1.0
// @description  Cari model Tripo, unduh format yang benar-benar terdeteksi
// @author       pahmi-root
// @match        https://studio.tripo3d.ai/*
// @grant        GM_xmlhttpRequest
// @connect      *
// ==/UserScript==

(function () {
    'use strict';

    const STYLE_ID = 'tripo-extractor-style';
    if (!document.getElementById(STYLE_ID)) {
        const s = document.createElement('style');
        s.id = STYLE_ID;
        s.textContent = `
#tripo-extractor-ui{position:fixed;bottom:24px;right:24px;z-index:10001;display:flex;flex-direction:column;align-items:flex-end;gap:12px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color-scheme:dark}
#tripo-extractor-ui *{box-sizing:border-box}
.tx-btn{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:11px 18px;border:1px solid rgba(255,255,255,.1);border-radius:999px;background:linear-gradient(180deg,rgba(255,255,255,.06),transparent 55%),rgba(17,24,39,.72);backdrop-filter:blur(16px) saturate(170%);color:#e5e7eb;font-size:13px;font-weight:550;cursor:pointer;transition:.18s;box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 10px 30px rgba(0,0,0,.38);outline:none;white-space:nowrap;user-select:none}
.tx-btn:hover{transform:translateY(-1px);border-color:rgba(255,255,255,.2);color:#fff}
.tx-btn:active{transform:scale(.985)}
.tx-btn:focus-visible{border-color:rgba(124,58,237,.95);box-shadow:0 0 0 3px rgba(124,58,237,.38)}
.tx-btn--primary{background:linear-gradient(180deg,rgba(255,255,255,.18),transparent 55%),linear-gradient(135deg,#8b5cf6,#6d28d9 55%,#4c1d95);border-color:rgba(196,181,253,.45);color:#fff}
.tx-btn--danger{background:linear-gradient(135deg,#f87171,#dc2626 60%,#991b1b);border-color:rgba(252,165,165,.45);color:#fff}
.tx-btn--ghost{background:rgba(255,255,255,.04);color:#cbd5e1}
.tx-btn--ghost:hover{background:rgba(255,255,255,.09);color:#fff}
.tx-btn svg{width:15px;height:15px;flex:0 0 auto}
.tx-btn:disabled{opacity:.5;cursor:not-allowed;transform:none}
.tx-panel{display:none;width:288px;padding:14px;border-radius:18px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(180deg,rgba(255,255,255,.04),transparent 40%),rgba(17,24,39,.78);backdrop-filter:blur(16px) saturate(170%);box-shadow:0 18px 44px rgba(0,0,0,.5);color:#e5e7eb}
.tx-panel.is-open{display:block}
.tx-panel__head{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.tx-panel__label{margin:0;font-size:11px;text-transform:uppercase;letter-spacing:.09em;color:#a78bfa;font-weight:600}
.tx-panel__badge{font-size:10px;padding:2px 7px;border-radius:999px;background:rgba(124,58,237,.22);border:1px solid rgba(167,139,250,.35);color:#ddd6fe}
.tx-panel__name{margin:0 0 10px;font-size:12px;color:#d1d5db;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.tx-field{display:flex;flex-direction:column;gap:6px;margin-bottom:10px;position:relative}
.tx-field__label{font-size:10px;text-transform:uppercase;letter-spacing:.08em;color:#9ca3af}
.tx-cands{display:flex;flex-direction:column;gap:4px;margin-bottom:10px;max-height:132px;overflow-y:auto;padding:4px;border-radius:12px;background:rgba(0,0,0,.2);border:1px solid rgba(255,255,255,.06)}
.tx-cand{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:7px 9px;border-radius:8px;font-size:11px;color:#cbd5e1;cursor:pointer;border:1px solid transparent;user-select:none}
.tx-cand:hover{background:rgba(255,255,255,.06);color:#fff}
.tx-cand.is-selected{background:rgba(124,58,237,.2);border-color:rgba(167,139,250,.4);color:#fff}
.tx-cand__name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap;flex:1;min-width:0}
.tx-cand__tag{flex:0 0 auto;font-size:9px;padding:1px 6px;border-radius:999px;background:rgba(255,255,255,.06);color:#9ca3af;text-transform:uppercase}
.tx-dd{position:relative}
.tx-dd__trigger{width:100%;display:flex;align-items:center;justify-content:space-between;gap:8px;padding:9px 10px;font-size:12px;color:#e5e7eb;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.1);border-radius:10px;cursor:pointer;user-select:none}
.tx-dd__trigger:hover{background:rgba(255,255,255,.08)}
.tx-dd.is-open .tx-dd__trigger{border-color:rgba(124,58,237,.95);box-shadow:0 0 0 3px rgba(124,58,237,.3)}
.tx-dd__chev{width:14px;height:14px;color:#9ca3af;transition:.16s}
.tx-dd.is-open .tx-dd__chev{transform:rotate(180deg)}
.tx-dd__menu{position:fixed;z-index:2147483647;padding:4px;border-radius:12px;border:1px solid rgba(255,255,255,.1);background:rgba(17,24,39,.97);backdrop-filter:blur(18px);box-shadow:0 20px 48px rgba(0,0,0,.6);opacity:0;transform:translateY(-4px);pointer-events:none;transition:.14s;max-height:240px;overflow-y:auto;color-scheme:dark}
.tx-dd__menu.is-open{opacity:1;transform:none;pointer-events:auto}
.tx-dd__opt{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:8px 10px;border-radius:8px;font-size:12px;color:#cbd5e1;cursor:pointer}
.tx-dd__opt:hover{background:rgba(255,255,255,.08);color:#fff}
.tx-dd__opt.is-selected{background:rgba(124,58,237,.22);color:#fff}
.tx-dd__check{width:14px;height:14px;color:#a78bfa;opacity:0}
.tx-dd__opt.is-selected .tx-dd__check{opacity:1}
.tx-panel__actions{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.tx-panel__actions .tx-btn--wide{grid-column:1/-1}
.tx-panel .tx-btn{width:100%;padding:9px 12px;font-size:12px;border-radius:12px;box-shadow:none}
.tx-spinner{width:13px;height:13px;border:2px solid rgba(255,255,255,.25);border-top-color:#fff;border-radius:50%;animation:tx-spin .7s linear infinite}
@keyframes tx-spin{to{transform:rotate(360deg)}}
.tx-toast{position:fixed;bottom:90px;right:24px;z-index:2147483646;padding:9px 14px;border-radius:10px;font-size:12px;color:#e5e7eb;background:rgba(17,24,39,.9);border:1px solid rgba(255,255,255,.1);opacity:0;transform:translateY(8px);transition:.18s;pointer-events:none}
.tx-toast.is-visible{opacity:1;transform:none}
`;
        document.head.appendChild(s);
    }

    const ICON = {
        search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
        refresh: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-2.64-6.36"/><path d="M21 3v6h-6"/></svg>',
        download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 3v12"/><path d="m7 11 5 5 5-5"/><path d="M5 21h14"/></svg>',
        close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12"/><path d="M18 6 6 18"/></svg>',
        layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="m3 13 9 5 9-5"/></svg>',
        chev: '<svg class="tx-dd__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6"/></svg>',
        check: '<svg class="tx-dd__check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="m5 12 5 5 9-9"/></svg>'
    };

    const FORMATS = ['glb', 'gltf', 'obj', 'fbx', 'stl', 'usdz', 'ply'];
    const EXTS = new Set(FORMATS);
    const PLACEHOLDER_RE = /(loading[-_]?model|preset|placeholder|spinner|skeleton|dummy|sample|default[-_]?model)/i;

    function el(tag, cls, html) {
        const n = document.createElement(tag);
        if (cls) n.className = cls;
        if (html !== undefined) n.innerHTML = html;
        return n;
    }

    const ui = el('div');
    ui.id = 'tripo-extractor-ui';
    const panel = el('div', 'tx-panel');
    panel.setAttribute('role', 'dialog');
    const mainBtn = el('button', 'tx-btn tx-btn--primary', `${ICON.search}<span>Cari Model 3D</span>`);
    mainBtn.type = 'button';

    let currentModel = null;
    let panelOpen = false;

    let toastEl = null, toastTimer = null;
    function toast(msg) {
        if (!toastEl) { toastEl = el('div', 'tx-toast'); document.body.appendChild(toastEl); }
        toastEl.textContent = msg;
        toastEl.classList.add('is-visible');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(() => toastEl.classList.remove('is-visible'), 1800);
    }

    function setMainBtn(icon, label, variant) {
        mainBtn.className = 'tx-btn ' + (variant || 'tx-btn--primary');
        mainBtn.innerHTML = `${icon}<span>${label}</span>`;
    }

    function closePanel() {
        panelOpen = false;
        panel.classList.remove('is-open');
        panel.innerHTML = '';
    }

    function extOf(url) {
        try {
            const m = new URL(url, location.href).pathname.match(/\.([a-z0-9]+)$/i);
            return m ? m[1].toLowerCase() : '';
        } catch (_) { return ''; }
    }

    function fileNameFromUrl(url, fb) {
        try {
            const base = new URL(url, location.href).pathname.split('/').pop() || '';
            if (base) return base;
        } catch (_) {}
        return `modelo_tripo.${fb || 'glb'}`;
    }

    function isPlaceholder(url) {
        const name = fileNameFromUrl(url, '');
        if (PLACEHOLDER_RE.test(name)) return true;
        try {
            const u = new URL(url, location.href);
            if (PLACEHOLDER_RE.test(u.pathname)) return true;
        } catch (_) {}
        return PLACEHOLDER_RE.test(url);
    }

    function scoreUrl(url) {
        const name = fileNameFromUrl(url, '');
        let s = 0;
        if (url.includes('tripo-data')) s += 60;
        if (/tripo[-_]?texture/i.test(name)) s += 40;
        if (/\.glb(\?|$)/i.test(url)) s += 10;
        if (isPlaceholder(url)) s -= 200;
        if (/[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}/i.test(name)) s += 25;
        if (/[a-f0-9]{24,}/i.test(name)) s += 15;
        if (/thumb|preview|sprite|texture[-_]?\d/i.test(name)) s -= 30;
        return s;
    }

    function collect() {
        const all = performance.getEntriesByType('resource')
            .map(r => r.name)
            .filter(n => { const e = extOf(n); return e && EXTS.has(e); });
        const scored = all
            .map(url => ({ url, score: scoreUrl(url), placeholder: isPlaceholder(url) }))
            .sort((a, b) => b.score - a.score);
        const real = scored.filter(x => !x.placeholder);
        const tripo = all.filter(n => n.includes('tripo-data') && !isPlaceholder(n));
        return { all, tripo, scored, real };
    }

    function pickModel() {
        const { real, tripo } = collect();
        const pool = real.length ? real : tripo;
        if (!pool.length) return null;
        const top = pool[0];
        return { url: top.url, ext: extOf(top.url) || 'glb' };
    }

    function candidatesForPanel() {
        const { real } = collect();
        const seen = new Set();
        const out = [];
        for (const it of real) {
            if (seen.has(it.url)) continue;
            seen.add(it.url);
            out.push(it);
        }
        return out.slice(0, 12);
    }

    // Hanya resource nyata yang sudah dimuat; tidak ada tebak/derive.
    function detectedFormats() {
        const { real } = collect();
        const set = new Set();
        real.forEach(it => { const e = extOf(it.url); if (e) set.add(e); });
        return FORMATS.filter(f => set.has(f));
    }

    function urlsForFormat(model, ext) {
        const { all } = collect();
        const found = all.filter(n => extOf(n) === ext && !isPlaceholder(n));
        return Array.from(new Set(found));
    }

    function saveBlob(blob, filename) {
        const u = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = u; a.download = filename;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(() => URL.revokeObjectURL(u), 5000);
    }

    function anchorDownload(url, filename) {
        const a = document.createElement('a');
        a.href = url;
        if (filename) a.download = filename;
        a.rel = 'noopener';
        a.style.display = 'none';
        document.body.appendChild(a); a.click(); a.remove();
    }

    function gmBlob(url) {
        return new Promise((res, rej) => {
            if (typeof GM_xmlhttpRequest !== 'function') return rej(new Error('no GM'));
            GM_xmlhttpRequest({
                method: 'GET', url, responseType: 'blob',
                headers: { Referer: location.href },
                onload: r => (r.status >= 200 && r.status < 300 && r.response) ? res(r.response) : rej(new Error('GM ' + r.status)),
                onerror: () => rej(new Error('GM net')),
                ontimeout: () => rej(new Error('GM timeout')),
                timeout: 60000
            });
        });
    }

    async function fetchBlob(url) {
        try {
            const r = await fetch(url, { credentials: 'include' });
            if (r.ok) return await r.blob();
        } catch (_) {}
        try { return await gmBlob(url); } catch (_) {}
        return null;
    }

    async function downloadOne(url, btn) {
        const orig = btn.innerHTML;
        const name = fileNameFromUrl(url);
        btn.disabled = true;
        btn.innerHTML = `<span class="tx-spinner"></span><span>Mengunduh…</span>`;
        try {
            const blob = await fetchBlob(url);
            if (blob) { saveBlob(blob, name); toast(`Tersimpan: ${name}`); }
            else { anchorDownload(url, name); toast(`Dipicu: ${name}`); }
            btn.innerHTML = `${ICON.download}<span>Selesai</span>`;
        } catch (err) {
            anchorDownload(url, name);
            toast('Dipicu lewat browser');
            btn.innerHTML = `${ICON.download}<span>Dikirim</span>`;
        }
        setTimeout(() => { btn.innerHTML = orig; btn.disabled = false; }, 1400);
    }

    async function downloadMany(urls, btn) {
        if (!urls.length) { toast('Tidak ada URL'); return; }
        const orig = btn.innerHTML;
        btn.disabled = true;
        let ok = 0, fail = 0;
        for (let i = 0; i < urls.length; i++) {
            btn.innerHTML = `<span class="tx-spinner"></span><span>${i + 1}/${urls.length}…</span>`;
            try {
                const blob = await fetchBlob(urls[i]);
                if (blob) saveBlob(blob, fileNameFromUrl(urls[i]));
                else anchorDownload(urls[i], fileNameFromUrl(urls[i]));
                ok++;
            } catch (_) { fail++; }
            await new Promise(r => setTimeout(r, 250));
        }
        btn.innerHTML = `${ICON.layers}<span>${ok} dipicu${fail ? `, ${fail} gagal` : ''}</span>`;
        toast(`Selesai: ${ok} dipicu${fail ? `, ${fail} gagal` : ''}`);
        setTimeout(() => { btn.innerHTML = orig; btn.disabled = false; }, 1800);
    }

    function buildDropdown(options, initial, onChange) {
        const wrap = el('div', 'tx-dd');
        const trigger = el('button', 'tx-dd__trigger');
        trigger.type = 'button';
        trigger.setAttribute('aria-haspopup', 'listbox');
        trigger.setAttribute('aria-expanded', 'false');

        const valEl = el('span', 'tx-dd__value');
        const chev = el('span', '', ICON.chev);
        trigger.append(valEl, chev);

        const menu = el('div', 'tx-dd__menu');
        menu.setAttribute('role', 'listbox');
        document.body.appendChild(menu);

        let selected = initial;
        let active = Math.max(0, options.indexOf(initial));

        const optEls = options.map((opt, i) => {
            const o = el('div', 'tx-dd__opt');
            o.setAttribute('role', 'option');
            o.dataset.value = opt;
            o.innerHTML = `<span>${opt.toUpperCase()}</span>${ICON.check}`;
            o.onclick = (e) => { e.stopPropagation(); select(opt, true); };
            o.onmouseenter = () => { active = i; paintActive(); };
            menu.appendChild(o);
            return o;
        });

        function paintActive() { optEls.forEach((o, i) => o.classList.toggle('is-active', i === active)); }
        function paintSelected() {
            valEl.textContent = selected.toUpperCase();
            optEls.forEach(o => {
                const s = o.dataset.value === selected;
                o.classList.toggle('is-selected', s);
                o.setAttribute('aria-selected', s ? 'true' : 'false');
            });
        }
        function position() {
            const r = trigger.getBoundingClientRect();
            const gap = 6, vh = innerHeight, vw = innerWidth;
            menu.style.minWidth = r.width + 'px';
            menu.style.maxWidth = Math.min(320, vw - 16) + 'px';
            const mh = menu.scrollHeight + 8;
            const below = vh - r.bottom - gap;
            const above = r.top - gap;
            const flip = below < mh && above > below;
            const top = flip ? Math.max(8, r.top - gap - mh) : Math.min(vh - mh - 8, r.bottom + gap);
            const left = Math.min(Math.max(8, r.left), vw - Math.max(r.width, 160) - 8);
            menu.style.top = top + 'px';
            menu.style.left = left + 'px';
        }
        function open() {
            wrap.classList.add('is-open');
            trigger.setAttribute('aria-expanded', 'true');
            menu.classList.add('is-open');
            active = Math.max(0, options.indexOf(selected));
            paintActive();
            position();
        }
        function close() {
            wrap.classList.remove('is-open');
            trigger.setAttribute('aria-expanded', 'false');
            menu.classList.remove('is-open');
        }
        function select(v, notify) {
            selected = v;
            paintSelected();
            close();
            if (notify && onChange) onChange(v);
        }

        trigger.onclick = (e) => {
            e.stopPropagation();
            wrap.classList.contains('is-open') ? close() : open();
        };
        trigger.onkeydown = (e) => {
            const isOpen = wrap.classList.contains('is-open');
            if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (!isOpen) { open(); return; }
                active = (active + (e.key === 'ArrowDown' ? 1 : -1) + options.length) % options.length;
                paintActive();
            } else if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                if (isOpen) select(options[active], true); else open();
            } else if (e.key === 'Escape') close();
        };

        const onDocClick = (e) => { if (!wrap.contains(e.target) && !menu.contains(e.target)) close(); };
        const onScroll = () => { if (wrap.classList.contains('is-open')) position(); };
        document.addEventListener('click', onDocClick, true);
        window.addEventListener('scroll', onScroll, true);
        window.addEventListener('resize', onScroll);

        const obs = new MutationObserver(() => {
            if (!document.body.contains(wrap)) {
                document.removeEventListener('click', onDocClick, true);
                window.removeEventListener('scroll', onScroll, true);
                window.removeEventListener('resize', onScroll);
                menu.remove();
                obs.disconnect();
            }
        });
        obs.observe(panel, { childList: true, subtree: true });

        paintSelected();
        wrap.appendChild(trigger);
        return { wrap, getValue: () => selected, close };
    }

    function openPanel(model) {
        currentModel = model;
        panelOpen = true;
        const cands = candidatesForPanel();
        let selectedUrl = model.url;

        panel.innerHTML = '';

        const head = el('div', 'tx-panel__head');
        const badge = el('span', 'tx-panel__badge', (extOf(selectedUrl) || 'glb').toUpperCase());
        head.append(el('p', 'tx-panel__label', 'Model siap'), badge);

        const nameEl = el('p', 'tx-panel__name', fileNameFromUrl(selectedUrl));
        nameEl.title = selectedUrl;

        panel.append(head, nameEl);

        if (cands.length > 1) {
            const candsWrap = el('div', 'tx-cands');
            candsWrap.setAttribute('role', 'listbox');
            const candEls = cands.map((item) => {
                const row = el('div', 'tx-cand' + (item.url === selectedUrl ? ' is-selected' : ''));
                row.setAttribute('role', 'option');
                const nm = el('span', 'tx-cand__name', fileNameFromUrl(item.url));
                nm.title = item.url;
                const tag = el('span', 'tx-cand__tag', (extOf(item.url) || 'glb').toUpperCase());
                row.append(nm, tag);
                row.onclick = () => {
                    selectedUrl = item.url;
                    candEls.forEach(x => x.classList.toggle('is-selected', x === row));
                    nameEl.textContent = fileNameFromUrl(selectedUrl);
                    nameEl.title = selectedUrl;
                    badge.textContent = (extOf(selectedUrl) || 'glb').toUpperCase();
                };
                candsWrap.appendChild(row);
                return row;
            });
            const candField = el('div', 'tx-field');
            candField.append(el('span', 'tx-field__label', 'Kandidat model'), candsWrap);
            panel.appendChild(candField);
        }

        const formats = detectedFormats();
        const currentExt = extOf(selectedUrl) || 'glb';
        const initial = formats.includes(currentExt) ? currentExt : (formats[0] || currentExt);

        const field = el('div', 'tx-field');
        field.append(el('span', 'tx-field__label', formats.length > 1 ? 'Format terdeteksi' : 'Format terdeteksi (1)'));
        const dd = buildDropdown(formats.length ? formats : [currentExt], initial, v => { badge.textContent = v.toUpperCase(); });
        field.appendChild(dd.wrap);
        panel.appendChild(field);

        const actions = el('div', 'tx-panel__actions');

        const dlBtn = el('button', 'tx-btn tx-btn--primary', `${ICON.download}<span>Unduh</span>`);
        dlBtn.type = 'button';
        dlBtn.onclick = () => {
            const targetExt = dd.getValue();
            const list = urlsForFormat({ url: selectedUrl }, targetExt);
            const url = list[list.length - 1];
            if (!url) { toast(`Format .${targetExt} tidak terdeteksi`); return; }
            downloadOne(url, dlBtn);
        };

        const dlAllBtn = el('button', 'tx-btn tx-btn--ghost', `${ICON.layers}<span>Semua</span>`);
        dlAllBtn.type = 'button';
        dlAllBtn.onclick = () => {
            const { real } = collect();
            const urls = Array.from(new Set(real.map(x => x.url)));
            downloadMany(urls, dlAllBtn);
        };

        const closeBtn = el('button', 'tx-btn tx-btn--ghost tx-btn--wide', `${ICON.close}<span>Tutup</span>`);
        closeBtn.type = 'button';
        closeBtn.onclick = () => { dd.close(); closePanel(); setMainBtn(ICON.search, 'Cari Model 3D', 'tx-btn--primary'); };

        actions.append(dlBtn, dlAllBtn, closeBtn);
        panel.appendChild(actions);
        panel.classList.add('is-open');
    }

    mainBtn.onclick = () => {
        if (panelOpen && currentModel) {
            closePanel();
            setMainBtn(ICON.search, 'Cari Model 3D', 'tx-btn--primary');
            return;
        }
        const model = pickModel();
        if (model) {
            openPanel(model);
            setMainBtn(ICON.refresh, 'Perbarui Tangkapan', 'tx-btn--primary');
            return;
        }
        setMainBtn(ICON.search, 'Tidak ada model user', 'tx-btn--danger');
        mainBtn.disabled = true;
        setTimeout(() => {
            mainBtn.disabled = false;
            setMainBtn(ICON.search, 'Cari Model 3D', 'tx-btn--primary');
        }, 2000);
    };

    ui.append(panel, mainBtn);
    document.body.appendChild(ui);
})();