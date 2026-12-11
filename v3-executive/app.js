/* Perfect Resume v3 - Interactive Controls + Localhost Autoreload */

(() => {
  // Mobile menu
  const mobBtn = document.querySelector('[data-mob-btn]');
  const mobMenu = document.querySelector('[data-mob-menu]');
  if (mobBtn && mobMenu) {
    mobBtn.addEventListener('click', () => {
      const open = mobMenu.classList.toggle('is-open');
      mobBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Hero Diff Inspector Role Switcher
  const roles = {
    northwind: {
      roleLabel: 'Operations Lead at Northwind',
      reqs: ['Supplier management', 'Monthly reporting', 'Forecasting'],
      buriedIdx: [2, 5, 7],
      beforeNote: 'Flag: Forecasting sits on line 08, below the recruiter skim line.',
      afterBadge: 'Good match · 5/6 must-haves',
      afterBullets: [
        'Led the move of 40 suppliers to one ordering system.',
        'Built the demand forecast used by purchasing.',
        'Rebuilt the monthly reporting, so Finance closes two days earlier.'
      ],
      afterSkills: 'Supplier management, Forecasting, Excel, SQL',
      afterNote: 'Same career. What Northwind asks for, promoted to lines 01–03.'
    },
    kestrel: {
      roleLabel: 'Workplace & IT Ops Manager at Kestrel',
      reqs: ['Office operations', 'Vendor selection', 'Internal documentation'],
      buriedIdx: [1, 3, 4],
      beforeNote: 'Flag: Relocation & vendor demos are diluted by unrelated supply lines.',
      afterBadge: 'Good match · 4/5 must-haves',
      afterBullets: [
        'Ran the office relocation project across 120 staff with zero downtime.',
        'Organised vendor demos and contract reviews for the IT team.',
        'Maintained the team wiki, onboarding docs, and quarterly all-hands logistics.'
      ],
      afterSkills: 'Office operations, Vendor selection, Onboarding, IT coordination',
      afterNote: 'Same career. Reassembled for workplace & IT operations.'
    }
  };

  const roleBtns = document.querySelectorAll('[data-diff-role]');
  if (roleBtns.length) {
    const labelEl = document.querySelector('[data-role-label]');
    const reqsEl = document.querySelector('[data-role-reqs]');
    const beforeItems = document.querySelectorAll('[data-before-list] li');
    const beforeNote = document.querySelector('[data-before-note]');
    const afterBadge = document.querySelector('[data-after-badge]');
    const afterList = document.querySelector('[data-after-list]');
    const afterSkills = document.querySelector('[data-after-skills]');
    const afterNote = document.querySelector('[data-after-note]');

    roleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.diffRole;
        const d = roles[key];
        if (!d) return;
        roleBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.diffRole === key));
        if (labelEl) labelEl.textContent = d.roleLabel;
        if (reqsEl) reqsEl.innerHTML = d.reqs.map((r) => `<span class="badge badge--neutral">${r}</span>`).join('');
        beforeItems.forEach((li, idx) => {
          li.classList.remove('is-buried', 'is-faded');
          if (d.buriedIdx.includes(idx)) li.classList.add('is-buried');
          else if (idx >= 5) li.classList.add('is-faded');
        });
        if (beforeNote) beforeNote.textContent = d.beforeNote;
        if (afterBadge) afterBadge.textContent = d.afterBadge;
        if (afterList) {
          afterList.innerHTML = d.afterBullets
            .map((b, i) => `<li class="is-promoted"><span class="ln">0${i + 1}</span><span>${b}</span></li>`)
            .join('');
        }
        if (afterSkills) afterSkills.textContent = d.afterSkills;
        if (afterNote) afterNote.textContent = d.afterNote;
      });
    });
  }

  // Architecture Flow Switcher
  const archBtns = document.querySelectorAll('[data-arch]');
  if (archBtns.length) {
    const outA = document.querySelector('[data-out="a"]');
    const outB = document.querySelector('[data-out="b"]');
    const tags = document.querySelectorAll('[data-tags]');

    const apply = (mode) => {
      archBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.arch === mode));
      if (outA && outB) {
        outA.classList.remove('is-a', 'is-dim');
        outB.classList.remove('is-b', 'is-dim');
        if (mode === 'a') { outA.classList.add('is-a'); outB.classList.add('is-dim'); }
        else if (mode === 'b') { outB.classList.add('is-b'); outA.classList.add('is-dim'); }
        else { outA.classList.add('is-a'); outB.classList.add('is-b'); }
      }
      tags.forEach((t) => {
        const list = (t.dataset.tags || '').split(',');
        t.classList.remove('is-a', 'is-b');
        if (mode === 'a' && list.includes('a')) t.classList.add('is-a');
        if (mode === 'b' && list.includes('b')) t.classList.add('is-b');
        if (mode === 'all') {
          if (list.includes('a')) t.classList.add('is-a');
          else if (list.includes('b')) t.classList.add('is-b');
        }
      });
    };

    archBtns.forEach((b) => b.addEventListener('click', () => apply(b.dataset.arch)));
    apply('a');
  }

  // Scrum / Agile Wording Selector
  const wBtns = document.querySelectorAll('[data-w]');
  const wTarget = document.querySelector('[data-w-target]');
  if (wBtns.length && wTarget) {
    wBtns.forEach((b) => {
      b.addEventListener('click', () => {
        wBtns.forEach((x) => x.classList.remove('is-selected'));
        b.classList.add('is-selected');
        wTarget.textContent = b.dataset.w;
      });
    });
  }

  // How It Works: Add Skill to Profile
  const addBtns = document.querySelectorAll('[data-add]');
  const addNote = document.querySelector('[data-add-note]');
  if (addBtns.length) {
    addBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const on = btn.classList.toggle('is-added');
        btn.textContent = on ? 'Saved ✓' : '+ Add once';
        const n = document.querySelectorAll('[data-add].is-added').length;
        if (addNote) {
          addNote.textContent = n > 0
            ? `${n} skill${n > 1 ? 's' : ''} saved to master profile - reused automatically on future roles.`
            : 'Click any skill you already have to add it to your profile once.';
        }
      });
    });
  }

  // How It Works: 3-Tab Glass-Box Inspector
  const pBtns = document.querySelectorAll('[data-ptab]');
  const panes = document.querySelectorAll('[data-ppane]');
  if (pBtns.length && panes.length) {
    pBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.ptab;
        pBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.ptab === id));
        panes.forEach((p) => p.classList.toggle('is-active', p.dataset.ppane === id));
      });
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
