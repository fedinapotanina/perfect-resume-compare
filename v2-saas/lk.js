/* Shared Interactive Logic for Perfect Resume Dashboard (app.html across v1/v2/v3) */

(() => {
  // Sidebar navigation between 4 app sections
  const navBtns = document.querySelectorAll('[data-nav-view]');
  const views = document.querySelectorAll('[data-view]');
  const mobToggle = document.querySelector('[data-lk-mob-btn]');
  const sidebar = document.querySelector('[data-lk-sidebar]');

  if (mobToggle && sidebar) {
    mobToggle.addEventListener('click', () => {
      const open = sidebar.classList.toggle('is-open');
      mobToggle.setAttribute('aria-expanded', String(open));
    });
  }

  navBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.navView;
      navBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.navView === target));
      views.forEach((v) => v.classList.toggle('is-active', v.dataset.view === target));
      if (sidebar) sidebar.classList.remove('is-open');
    });
  });

  // Jump button inside content to MCP section
  document.querySelectorAll('[data-jump-view]').forEach((el) => {
    el.addEventListener('click', () => {
      const target = el.dataset.jumpView;
      const btn = document.querySelector(`[data-nav-view="${target}"]`);
      if (btn) btn.click();
    });
  });

  // Application Job Switcher (Northwind / Kestrel / Vektor)
  const jobs = {
    northwind: {
      title: 'Operations Lead - Northwind',
      file: 'Alex Moreno CV - Operations Lead at Northwind.pdf',
      match: 'Good match',
      must: '5 of 6 covered',
      nice: '2 of 4 covered',
      missing: ['Pricing', 'Budget ownership'],
      bullets: [
        { text: 'Led the move of 40 suppliers to one ordering system, cutting order errors by 35%.', why: 'Covers must-have: Supplier management at scale' },
        { text: 'Built the demand forecast used by purchasing across 3 regional hubs.', why: 'Promoted line 08 → 02 · Covers must-have: Forecasting' },
        { text: 'Rebuilt monthly reporting templates, so Finance now closes two days earlier.', why: 'Covers must-have: Monthly financial reporting' }
      ],
      skills: 'Supplier management, Forecasting, Monthly reporting, Excel, SQL',
      letter: 'Your Operations Lead role centers on consolidating supplier workflows and sharpening monthly close cadence. At Harbor Logistics, I migrated 40 suppliers onto one ordering system and rebuilt monthly reporting so Finance closed two days earlier.'
    },
    kestrel: {
      title: 'Supply Chain Analyst - Kestrel',
      file: 'Alex Moreno CV - Supply Chain Analyst at Kestrel.pdf',
      match: 'Good match',
      must: '4 of 5 covered',
      nice: '3 of 4 covered',
      missing: ['Python automation'],
      bullets: [
        { text: 'Built the demand forecast used by purchasing across 3 regional hubs.', why: 'Placed #1 · Core match for Demand & inventory modeling' },
        { text: 'Created automated Power BI inventory dashboards tracking 1,200+ SKUs.', why: 'Pulled from career vault · Covers BI & SQL analytics' },
        { text: 'Rebuilt monthly reporting templates, so Finance now closes two days earlier.', why: 'Proves cross-functional data accuracy with Finance' }
      ],
      skills: 'Demand forecasting, Power BI, SQL, Excel, Inventory modeling',
      letter: 'Kestrel is scaling inventory visibility across multiple regions. At Harbor Logistics, I built the purchasing demand forecast and Power BI tracking dashboards that cut stockout surprises and accelerated Finance close by two days.'
    },
    vektor: {
      title: 'VP Operations - Vektor',
      file: 'Alex Moreno CV - VP Operations at Vektor.pdf',
      match: 'Fair match',
      must: '3 of 6 covered',
      nice: '2 of 5 covered',
      missing: ['P&L ownership ($20M+)', 'Board reporting', 'M&A integration'],
      bullets: [
        { text: 'Led the move of 40 suppliers to one ordering system, cutting order errors by 35%.', why: 'Demonstrates multi-vendor operational transformation' },
        { text: 'Ran the 2019 warehouse relocation across 120 staff with zero shipping downtime.', why: 'Pulled from career vault · Shows large-scale execution' }
      ],
      skills: 'Operations leadership, Supplier management, Process redesign, Forecasting',
      letter: 'While my background focuses on regional operations and supplier transformation rather than full $20M+ P&L ownership, my track record migrating 40 suppliers and relocating a 120-person warehouse aligns directly with Vektor’s scaling phase.'
    }
  };

  const jobBtns = document.querySelectorAll('[data-job-id]');
  const renderJob = (id) => {
    const j = jobs[id];
    if (!j) return;
    jobBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.jobId === id));
    const set = (sel, val) => { const el = document.querySelector(sel); if (el) el.textContent = val; };
    set('[data-j-title]', j.title);
    set('[data-j-file]', j.file);
    set('[data-j-match]', j.match);
    set('[data-j-must]', j.must);
    set('[data-j-nice]', j.nice);
    set('[data-j-skills]', j.skills);
    set('[data-j-letter]', j.letter);

    const listEl = document.querySelector('[data-j-bullets]');
    if (listEl) {
      listEl.innerHTML = j.bullets.map((b, i) => `
        <div class="lk-bullet">
          <div class="lk-bullet__main">
            <span class="lk-ln">0${i + 1}</span>
            <div>
              <div class="lk-bullet__txt">${b.text}</div>
              <div class="lk-bullet__why">${b.why}</div>
            </div>
          </div>
          <span class="lk-badge lk-badge--ok">Selected</span>
        </div>
      `).join('');
    }

    const pdfBullets = document.querySelector('[data-pdf-bullets]');
    if (pdfBullets) {
      pdfBullets.innerHTML = j.bullets.map((b) => `<li>${b.text}</li>`).join('');
    }

    const missEl = document.querySelector('[data-j-missing]');
    if (missEl) {
      missEl.innerHTML = j.missing.map((s) => `
        <button type="button" class="lk-miss-btn" data-add-gap>+ ${s}</button>
      `).join('');
      missEl.querySelectorAll('[data-add-gap]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const on = btn.classList.toggle('is-added');
          const raw = btn.textContent.replace(/^[+✓]\s*/, '');
          btn.textContent = on ? `✓ ${raw} (saved)` : `+ ${raw}`;
        });
      });
    }
  };

  jobBtns.forEach((b) => b.addEventListener('click', () => renderJob(b.dataset.jobId)));
  if (jobBtns.length) renderJob('northwind');

  // Application sub-tabs (Tailored / PDF Preview / Cover Letter / Interview Prep)
  const subBtns = document.querySelectorAll('[data-subtab]');
  const subPanes = document.querySelectorAll('[data-subpane]');
  subBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.subtab;
      subBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.subtab === id));
      subPanes.forEach((p) => p.classList.toggle('is-active', p.dataset.subpane === id));
    });
  });

  // Include omitted bullet button
  document.querySelectorAll('[data-include-bullet]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const added = btn.classList.toggle('is-added');
      btn.textContent = added ? 'Included ✓' : '+ Include';
    });
  });

  // Scrum / Agile wording toggle
  const wBtns = document.querySelectorAll('[data-lk-word]');
  const wTarget = document.querySelector('[data-lk-word-target]');
  wBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      wBtns.forEach((b) => b.classList.remove('is-selected'));
      btn.classList.add('is-selected');
      if (wTarget) wTarget.textContent = btn.dataset.lkWord;
    });
  });

  // Master Profile AI Bullet Coach apply button
  const applyCoach = document.querySelector('[data-apply-coach]');
  if (applyCoach) {
    applyCoach.addEventListener('click', () => {
      const done = applyCoach.classList.toggle('is-added');
      applyCoach.textContent = done ? 'Saved to Master Profile ✓' : 'Save improved bullet';
      const badge = document.querySelector('[data-coach-badge]');
      if (badge) {
        badge.textContent = done ? 'Ready' : 'Add a result';
        badge.className = done ? 'lk-badge lk-badge--ok' : 'lk-badge lk-badge--warn';
      }
    });
  }

  // Copy MCP Endpoint button
  const copyMcp = document.querySelector('[data-copy-mcp]');
  if (copyMcp) {
    copyMcp.addEventListener('click', () => {
      const orig = copyMcp.textContent;
      copyMcp.textContent = 'Copied ✓';
      setTimeout(() => { copyMcp.textContent = orig; }, 1600);
    });
  }

  // Copy Cover Letter button
  const copyLetter = document.querySelector('[data-copy-letter]');
  if (copyLetter) {
    copyLetter.addEventListener('click', () => {
      const orig = copyLetter.textContent;
      copyLetter.textContent = 'Copied ✓';
      setTimeout(() => { copyLetter.textContent = orig; }, 1600);
    });
  }

  // Localhost autoreload
  if (location.protocol === 'http:' && (location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
    let seen = null;
    setInterval(async () => {
      try {
        const r = await fetch(location.href, { method: 'HEAD', cache: 'no-store' });
        const m = r.headers.get('last-modified');
        if (seen && m && m !== seen) location.reload();
        seen = m;
      } catch (e) {}
    }, 1500);
  }
})();
