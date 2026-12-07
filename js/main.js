const PRODUCTS = [
  { cat: 'etp', tag: 'Effluent Treatment', name: 'Dairy Effluent Treatment Plant (ETP)', desc: 'Biological & physicochemical skid tailored for dairy fat, whey, and high-BOD effluent compliance.', price: 'Custom BOQ' },
  { cat: 'etp', tag: 'Effluent Treatment', name: 'Textile Industry Effluent Treatment Plant', desc: 'Color removal, chemical coagulation, and polishing system engineered for dyeing & textile wash water.', price: 'Custom BOQ' },
  { cat: 'etp', tag: 'Effluent Treatment', name: 'Hydro Treat & Containerised ETP', desc: 'Plug-and-play containerized industrial ETP modular unit requiring minimal civil work on site.', price: 'Custom BOQ' },
  { cat: 'stp', tag: 'Sewage Treatment', name: 'MBBR Based Sewage Treatment Plant', desc: 'Moving Bed Biofilm Reactor STP offering compact footprint, low sludge, and consistent reuse water quality.', price: 'Custom BOQ' },
  { cat: 'stp', tag: 'Sewage Treatment', name: 'SBR Sewage Treatment Plant (10 KLD+)', desc: 'Sequential Batch Reactor STP ideal for hospitals, commercial towers, and institutional campuses.', price: 'Custom BOQ' },
  { cat: 'stp', tag: 'Sewage Treatment', name: 'Institutional & Compact STP', desc: 'Automated domestic & institutional STP for flushing, cooling tower makeup, and landscape reuse.', price: 'Custom BOQ' },
  { cat: 'ro', tag: 'Commercial RO', name: '100 Litre Commercial RO System', desc: 'Compact stainless/MS commercial reverse osmosis purifier built for offices, clinics, and kitchens.', price: '₹ 45,000 / Piece' },
  { cat: 'ro', tag: 'Commercial RO', name: 'RO Water Plant (Commercial Skid)', desc: 'High-recovery automatic commercial RO plant with dual media filtration and auto-flush panel.', price: '₹ 95,000 / Piece' },
  { cat: 'ro', tag: 'Industrial RO', name: 'Industrial RO System (1,000–15,000 LPH)', desc: 'Heavy-duty industrial reverse osmosis system with high-pressure pump and low-fouling TFC membranes.', price: '₹ 1,00,000 / Piece+' },
  { cat: 'ro', tag: 'Bottling Plant', name: 'Mineral Water Plant (Turnkey)', desc: 'Complete mineral water processing skid with UV, ozonation, micron filtration, and SS storage integration.', price: '₹ 1,55,000 / Piece' },
  { cat: 'softener', tag: 'Ultrafiltration', name: 'Ultrafiltration (UF) System + UV (100 LPH+)', desc: 'Hollow-fiber UF purification system with inline UV disinfection for bacteria & suspended solid removal.', price: 'Custom BOQ' },
  { cat: 'softener', tag: 'Water Softener', name: 'Residential & Bathroom Water Softener', desc: 'Ion-exchange hardness removal system preventing scale in pipelines, geysers, and fixtures.', price: '₹ 55,000 / Piece' },
  { cat: 'softener', tag: 'Water Softener', name: 'Industrial & Automatic Water Softener', desc: 'Multi-port resin softening unit (incl. 1000 LPH+) protecting boilers, chillers, and RO membranes.', price: '₹ 10,000 / Piece+' },
  { cat: 'spares', tag: 'Vessels & Filters', name: 'FRP RO Plant Vessel & Jumbo Housing', desc: 'Corrosion-resistant FRP pressure vessels, jumbo cartridge housings, and automatic disc filters.', price: '₹ 25,000 / Piece' },
  { cat: 'spares', tag: 'Membranes & Traps', name: 'Amfor / Burton UF & RO Membranes', desc: 'OEM replacement UF/RO membranes plus industrial Oil & Grease Traps and solar pond fountains.', price: 'Custom Quote' },
  { cat: 'spares', tag: 'Operations & AMC', name: 'ETP, STP & RO Operation & Maintenance', desc: 'Dedicated on-site operators, preventive chemical dosing, CIP cleaning, and 24/7 plant uptime SLA.', price: 'Monthly AMC' }
];

let activeCat = 'all';

function renderCatalog() {
  const grid = document.getElementById('catalog-grid');
  if (!grid) return;
  const query = (document.getElementById('catalog-search')?.value || '').trim().toLowerCase();

  const items = PRODUCTS.filter(p => {
    const matchesCat = activeCat === 'all' || p.cat === activeCat;
    const matchesQuery = !query ||
      p.name.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query) ||
      p.tag.toLowerCase().includes(query);
    return matchesCat && matchesQuery;
  });

  if (!items.length) {
    grid.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; color: #475569; padding: 24px 0;">No matching products found. Clear filters or contact us for custom engineering.</p>';
    return;
  }

  grid.innerHTML = items.map(p => `
    <article class="product-card">
      <div>
        <div class="prod-cat">${p.tag}</div>
        <h3>${p.name}</h3>
        <p>${p.desc}</p>
      </div>
      <div class="prod-bottom">
        <span class="prod-price">${p.price}</span>
        <button type="button" class="btn-quote-mini" data-product="${p.name.replace(/"/g, '&quot;')}">Request Quote →</button>
      </div>
    </article>
  `).join('');

  grid.querySelectorAll('.btn-quote-mini').forEach(btn => {
    btn.addEventListener('click', () => {
      const sel = document.getElementById('q-product');
      const notes = document.getElementById('q-notes');
      const chosen = btn.dataset.product;
      if (sel) {
        const opt = Array.from(sel.options).find(o => o.value === chosen);
        if (!opt) {
          const newOpt = document.createElement('option');
          newOpt.value = chosen;
          newOpt.textContent = chosen;
          sel.appendChild(newOpt);
        }
        sel.value = chosen;
      }
      if (notes && !notes.value.trim()) {
        notes.value = `Interested in ${chosen}. Please share technical specification & quotation.`;
      }
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  renderCatalog();

  document.querySelectorAll('#catalog-filters .filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      activeCat = btn.dataset.cat || 'all';
      document.querySelectorAll('#catalog-filters .filter-btn').forEach(b => b.classList.toggle('active', b === btn));
      renderCatalog();
    });
  });

  document.getElementById('catalog-search')?.addEventListener('input', renderCatalog);

  document.getElementById('nav-toggle')?.addEventListener('click', () => {
    document.getElementById('nav-links')?.classList.toggle('open');
  });

  document.querySelectorAll('#nav-links a').forEach(a => {
    a.addEventListener('click', () => document.getElementById('nav-links')?.classList.remove('open'));
  });

  const ENQUIRY_ENDPOINT = 'https://attendance.stitchwaste.in/api/public/enquiry';

  const getFormValues = () => ({
    name: (document.getElementById('q-name')?.value || '').trim(),
    phone: (document.getElementById('q-phone')?.value || '').trim(),
    product: document.getElementById('q-product')?.value || 'Water Treatment Plant',
    capacity: (document.getElementById('q-capacity')?.value || '').trim(),
    notes: (document.getElementById('q-notes')?.value || '').trim(),
    website: (document.getElementById('q-website')?.value || '').trim()
  });

  const buildSummary = () => {
    const v = getFormValues();
    return `Enquiry for Stitch Waste (stitchwaste.in)\nName: ${v.name}\nPhone: ${v.phone}\nSystem: ${v.product}\nTarget Capacity: ${v.capacity || 'TBD'}\nDetails: ${v.notes}`;
  };

  document.getElementById('quote-form')?.addEventListener('submit', async ev => {
    ev.preventDefault();
    const payload = getFormValues();
    const submitBtn = document.getElementById('btn-submit-quote');
    const fb = document.getElementById('quote-feedback');
    const originalLabel = submitBtn ? submitBtn.innerText : '';

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerText = 'Sending Enquiry...';
    }
    if (fb) {
      fb.style.display = 'block';
      fb.innerText = '⏳ Submitting your requirement to Stitch Waste engineering desk...';
    }

    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 8000);
      const res = await fetch(ENQUIRY_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal
      });
      clearTimeout(timeoutId);
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.success) {
        throw new Error(data.error || `HTTP ${res.status}`);
      }
      if (fb) {
        fb.innerText = '✅ Enquiry sent directly to our Stitch Waste WhatsApp engineering desk! We will reach back shortly (Urgent: 08047692488).';
      }
      document.getElementById('quote-form')?.reset();
    } catch (err) {
      const mailUrl = `mailto:info@stitchwaste.in?subject=${encodeURIComponent(`Quote Request: ${payload.product}`)}&body=${encodeURIComponent(buildSummary())}`;
      if (fb) {
        fb.innerText = `⚠️ Direct gateway busy (${err.message || 'offline'}). Opening your email app to info@stitchwaste.in (or call 08047692488).`;
      }
      window.location.href = mailUrl;
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerText = originalLabel || '📩 Send Quote Enquiry';
      }
    }
  });

  document.getElementById('btn-copy-quote')?.addEventListener('click', async () => {
    const txt = buildSummary();
    try {
      await navigator.clipboard.writeText(txt);
      const fb = document.getElementById('quote-feedback');
      if (fb) {
        fb.style.display = 'block';
        fb.innerText = '📋 Enquiry summary copied! Paste into WhatsApp or email to info@stitchwaste.in.';
      }
    } catch {}
  });
});
