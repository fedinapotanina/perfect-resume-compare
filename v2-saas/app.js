/* Perfect Resume v2 - Interactive Controls + Localhost Autoreload */

(() => {
  // Mobile menu
  const burger = document.querySelector('[data-burger]');
  const mobNav = document.querySelector('[data-mob-nav]');
  if (burger && mobNav) {
    burger.addEventListener('click', () => {
      const open = mobNav.classList.toggle('is-open');
      burger.setAttribute('aria-expanded', String(open));
    });
  }

  // Hero Role Switcher
  const roles = {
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

    roleBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const key = btn.dataset.heroRole;
        const d = roles[key];
        if (!d) return;
        roleBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.heroRole === key));
        if (labelEl) labelEl.textContent = d.roleLabel;
        if (reqsEl) reqsEl.innerHTML = d.reqs.map((r) => `<span class="req-pill">${r}</span>`).join('');
        genericList.forEach((li, idx) => {
          li.classList.remove('is-buried', 'is-faded');
          if (d.buriedIdx.includes(idx)) li.classList.add('is-buried');
          else if (idx >= 5) li.classList.add('is-faded');
        });
        if (genericFoot) genericFoot.textContent = d.genericFoot;
        if (tailoredMatch) tailoredMatch.textContent = d.tailoredMatch;
        if (tailoredList) {
          tailoredList.innerHTML = d.tailoredBullets
            .map((b, i) => `<li class="is-hit"><span class="n">0${i + 1}</span><span>${b}</span></li>`)
            .join('');
        }
        if (tailoredSkills) tailoredSkills.textContent = d.tailoredSkills;
        if (tailoredFoot) tailoredFoot.textContent = d.tailoredFoot;
      });
    });
  }

  // Homepage 5-Step Interactive Feature Tabs
  const stepTabs = document.querySelectorAll('[data-step-tab]');
  const stepStages = document.querySelectorAll('[data-step-stage]');
  if (stepTabs.length && stepStages.length) {
    stepTabs.forEach((tab) => {
      tab.addEventListener('click', () => {
        const idx = tab.dataset.stepTab;
        stepTabs.forEach((t) => t.classList.toggle('is-active', t.dataset.stepTab === idx));
        stepStages.forEach((s) => s.classList.toggle('is-active', s.dataset.stepStage === idx));
      });
    });
  }

  // Architecture Flow Highlighter
  const flowBtns = document.querySelectorAll('[data-flow-focus]');
  if (flowBtns.length) {
    const outA = document.querySelector('[data-flow-out="a"]');
    const outB = document.querySelector('[data-flow-out="b"]');
    const tags = document.querySelectorAll('[data-flow-tags]');

    const setFlow = (mode) => {
      flowBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.flowFocus === mode));
      if (outA && outB) {
        outA.classList.remove('is-a', 'is-dim');
        outB.classList.remove('is-b', 'is-dim');
        if (mode === 'a') { outA.classList.add('is-a'); outB.classList.add('is-dim'); }
        else if (mode === 'b') { outB.classList.add('is-b'); outA.classList.add('is-dim'); }
        else { outA.classList.add('is-a'); outB.classList.add('is-b'); }
      }
      tags.forEach((t) => {
        const list = (t.dataset.flowTags || '').split(',');
        t.classList.remove('is-lit-a', 'is-lit-b');
        if (mode === 'a' && list.includes('a')) t.classList.add('is-lit-a');
        if (mode === 'b' && list.includes('b')) t.classList.add('is-lit-b');
        if (mode === 'all') {
          if (list.includes('a')) t.classList.add('is-lit-a');
          else if (list.includes('b')) t.classList.add('is-lit-b');
        }
      });
    };

    flowBtns.forEach((b) => b.addEventListener('click', () => setFlow(b.dataset.flowFocus)));
    setFlow('a');
  }

  // Scrum / Agile Wording Toggle
  const wordBtns = document.querySelectorAll('[data-word-val]');
  const wordTarget = document.querySelector('[data-word-target]');
  if (wordBtns.length && wordTarget) {
    wordBtns.forEach((b) => {
      b.addEventListener('click', () => {
        wordBtns.forEach((x) => x.classList.remove('is-selected'));
        b.classList.add('is-selected');
        wordTarget.textContent = b.dataset.wordVal;
      });
    });
  }

  // How It Works: Interactive Add Skill
  const skillBtns = document.querySelectorAll('[data-add-skill]');
  const skillNotice = document.querySelector('[data-skill-notice]');
  if (skillBtns.length) {
    skillBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const on = btn.classList.toggle('is-added');
        btn.textContent = on ? 'Saved in profile ✓' : '+ Add to profile';
        const n = document.querySelectorAll('[data-add-skill].is-added').length;
        if (skillNotice) {
          skillNotice.textContent = n > 0
            ? `${n} skill${n > 1 ? 's' : ''} saved once - future resumes reuse ${n > 1 ? 'them' : 'it'} automatically.`
            : 'Click any skill you already have to save it once.';
        }
      });
    });
  }

  // How It Works: Glass-box 3-tab switcher
  const tabBtns = document.querySelectorAll('[data-pane-tab]');
  const panes = document.querySelectorAll('[data-pane]');
  if (tabBtns.length && panes.length) {
    tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.paneTab;
        tabBtns.forEach((b) => b.classList.toggle('is-active', b.dataset.paneTab === id));
        panes.forEach((p) => p.classList.toggle('is-active', p.dataset.pane === id));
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
