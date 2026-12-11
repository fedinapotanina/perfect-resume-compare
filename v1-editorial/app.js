/* Perfect Resume - Lightweight Interactive Demos & Localhost Autoreload */

(() => {
  // Mobile menu drawer
  const menuBtn = document.querySelector('[data-menu-btn]');
  const drawer = document.querySelector('[data-mobile-drawer]');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Homepage Hero: Interactive Target Role Switcher (same career, different role focus)
  const heroRoles = {
    northwind: {
      roleLabel: 'Operations Lead at Northwind',
      reqs: ['Supplier management', 'Monthly reporting', 'Forecasting'],
      genericFoot: 'Forecasting is on line 8, below where a quick read stops.',
      buriedIdx: [2, 5, 7],
      tailoredMatch: 'Good match · 5/6 must-haves',
      tailoredBullets: [
        'Led the move of 40 suppliers to one ordering system.',
        'Built the demand forecast used by purchasing.',
        'Rebuilt the monthly reporting, so Finance closes two days earlier.'
      ],
      tailoredSkills: 'Supplier management, Forecasting, Excel, SQL',
      tailoredFoot: 'Same career. What this job asks for, now on top.'
    },
    kestrel: {
      roleLabel: 'Workplace & IT Ops Manager at Kestrel',
      reqs: ['Office operations', 'Vendor selection', 'Internal documentation'],
      genericFoot: 'Vendor demos and office relocation sit mixed between supply lines.',
      buriedIdx: [1, 3, 4],
      tailoredMatch: 'Good match · 4/5 must-haves',
      tailoredBullets: [
        'Ran the office relocation project across 120 staff with zero downtime.',
        'Organised vendor demos and contract reviews for the IT team.',
        'Maintained the team wiki, onboarding docs, and quarterly all-hands logistics.'
      ],
      tailoredSkills: 'Office operations, Vendor management, Onboarding, IT coordination',
      tailoredFoot: 'Same career. Reordered for workplace & IT leadership.'
    }
  };

  const roleBtns = document.querySelectorAll('[data-hero-role]');
  if (roleBtns.length) {
    const labelEl = document.querySelector('[data-demo-role-label]');
    const reqsEl = document.querySelector('[data-demo-reqs]');
    const genericList = document.querySelectorAll('[data-generic-list] li');
    const genericFoot = document.querySelector('[data-generic-foot]');
    const tailoredMatch = document.querySelector('[data-tailored-match]');
    const tailoredList = document.querySelector('[data-tailored-list]');
    const tailoredSkills = document.querySelector('[data-tailored-skills]');
    const tailoredFoot = document.querySelector('[data-tailored-foot]');

    const renderRole = (key) => {
      const d = heroRoles[key];
      if (!d) return;
      roleBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.heroRole === key));
      if (labelEl) labelEl.textContent = d.roleLabel;
      if (reqsEl) {
        reqsEl.innerHTML = d.reqs.map((r) => `<span class="req-chip">${r}</span>`).join('');
      }
      genericList.forEach((li, idx) => {
        li.classList.remove('is-buried', 'is-faded');
        if (d.buriedIdx.includes(idx)) {
          li.classList.add('is-buried');
        } else if (idx >= 5) {
          li.classList.add('is-faded');
        }
      });
      if (genericFoot) genericFoot.textContent = d.genericFoot;
      if (tailoredMatch) tailoredMatch.textContent = d.tailoredMatch;
      if (tailoredList) {
        tailoredList.innerHTML = d.tailoredBullets
          .map((b, i) => `<li class="is-hit"><span class="ln">0${i + 1}</span><span>${b}</span></li>`)
          .join('');
      }
      if (tailoredSkills) tailoredSkills.textContent = d.tailoredSkills;
      if (tailoredFoot) tailoredFoot.textContent = d.tailoredFoot;
    };

    roleBtns.forEach((btn) => {
      btn.addEventListener('click', () => renderRole(btn.dataset.heroRole));
    });
  }

  // Homepage Section 4: Interactive Architecture Branch Highlight
  const archBtns = document.querySelectorAll('[data-arch-focus]');
  if (archBtns.length) {
    const branchA = document.querySelector('[data-arch-branch="a"]');
    const branchB = document.querySelector('[data-arch-branch="b"]');
    const pills = document.querySelectorAll('[data-arch-tags]');

    const applyArch = (mode) => {
      archBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.archFocus === mode));
      if (branchA && branchB) {
        branchA.classList.remove('is-active-a', 'is-dim');
        branchB.classList.remove('is-active-b', 'is-dim');
        if (mode === 'a') {
          branchA.classList.add('is-active-a');
          branchB.classList.add('is-dim');
        } else if (mode === 'b') {
          branchB.classList.add('is-active-b');
          branchA.classList.add('is-dim');
        } else {
          branchA.classList.add('is-active-a');
          branchB.classList.add('is-active-b');
        }
      }
      pills.forEach((p) => {
        const tags = (p.dataset.archTags || '').split(',');
        p.classList.remove('is-lit-a', 'is-lit-b');
        if (mode === 'a' && tags.includes('a')) p.classList.add('is-lit-a');
        if (mode === 'b' && tags.includes('b')) p.classList.add('is-lit-b');
        if (mode === 'all') {
          if (tags.includes('a')) p.classList.add('is-lit-a');
          else if (tags.includes('b')) p.classList.add('is-lit-b');
        }
      });
    };

    archBtns.forEach((btn) => btn.addEventListener('click', () => applyArch(btn.dataset.archFocus)));
    applyArch('a');
  }

  // Homepage Bento: Scrum / Agile Wording Choice
  const wordingBtns = document.querySelectorAll('[data-wording-val]');
  const wordingTarget = document.querySelector('[data-wording-target]');
  if (wordingBtns.length && wordingTarget) {
    wordingBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        wordingBtns.forEach((b) => b.classList.remove('is-selected'));
        btn.classList.add('is-selected');
        wordingTarget.textContent = btn.dataset.wordingVal;
      });
    });
  }

  // How It Works Stage 2: Interactive "+ Add to profile" Skill Buttons
  const skillBtns = document.querySelectorAll('[data-add-skill]');
  const skillNotice = document.querySelector('[data-skill-notice]');
  if (skillBtns.length) {
    skillBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const added = btn.classList.toggle('is-added');
        btn.textContent = added ? 'Saved in profile ✓' : '+ Add to profile';
        const total = document.querySelectorAll('[data-add-skill].is-added').length;
        if (skillNotice) {
          skillNotice.textContent = total > 0
            ? `${total} skill${total > 1 ? 's' : ''} added once - future resumes will reuse ${total > 1 ? 'them' : 'it'} automatically.`
            : 'Click any skill you already have to save it to your profile once.';
        }
      });
    });
  }

  // How It Works Stage 3: Interactive Output Panel Tabs (Rationale / Cover Letter / Interview Prep)
  const tabBtns = document.querySelectorAll('[data-panel-tab]');
  const tabPanes = document.querySelectorAll('[data-panel-pane]');
  if (tabBtns.length && tabPanes.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.panelTab;
        tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.panelTab === id));
        tabPanes.forEach((p) => p.classList.toggle('is-active', p.dataset.panelPane === id));
      });
    });
  }

  // Localhost autoreload (for mockup preview on localhost:8932)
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
