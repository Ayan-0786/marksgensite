(() => {
  'use strict';

  const STORAGE_KEY = 'marksgensite_state_v1';

  const SAMPLE_STATE = {
    template: 'classic',
    institute: {
      name: "St. Xavier's Academy of Science",
      subtitle: 'Affiliated to Central Board of Secondary Education',
      address: '42 Knowledge Park, New Delhi - 110001',
      examTitle: 'Annual Examination 2025-26',
      issueDate: '2026-04-15',
      logoDataUrl: ''
    },
    student: {
      name: 'Aarav Sharma',
      roll: '2026-CS-042',
      regNo: 'REG-889412',
      className: 'Grade XII — Science',
      dob: '2008-08-19',
      guardian: 'Rajesh Sharma'
    },
    subjects: [
      { code: 'ENG-101', name: 'English Core', full: 100, pass: 33, obtained: 92 },
      { code: 'MAT-102', name: 'Mathematics', full: 100, pass: 33, obtained: 96 },
      { code: 'PHY-103', name: 'Physics', full: 100, pass: 33, obtained: 89 },
      { code: 'CHM-104', name: 'Chemistry', full: 100, pass: 33, obtained: 87 },
      { code: 'CSC-105', name: 'Computer Science', full: 100, pass: 33, obtained: 98 }
    ]
  };

  const EMPTY_STATE = {
    template: 'classic',
    institute: {
      name: '',
      subtitle: '',
      address: '',
      examTitle: '',
      issueDate: new Date().toISOString().slice(0, 10),
      logoDataUrl: ''
    },
    student: {
      name: '',
      roll: '',
      regNo: '',
      className: '',
      dob: '',
      guardian: ''
    },
    subjects: [
      { code: 'SUB-101', name: 'Mathematics', full: 100, pass: 33, obtained: 0 }
    ]
  };

  let state = loadState();

  // DOM References
  const els = {
    instName: document.getElementById('instName'),
    instSubtitle: document.getElementById('instSubtitle'),
    instAddress: document.getElementById('instAddress'),
    examTitle: document.getElementById('examTitle'),
    issueDate: document.getElementById('issueDate'),
    logoUpload: document.getElementById('logoUpload'),
    btnClearLogo: document.getElementById('btnClearLogo'),
    stuName: document.getElementById('stuName'),
    stuRoll: document.getElementById('stuRoll'),
    stuReg: document.getElementById('stuReg'),
    stuClass: document.getElementById('stuClass'),
    stuDob: document.getElementById('stuDob'),
    stuGuardian: document.getElementById('stuGuardian'),
    subjectsContainer: document.getElementById('subjectsContainer'),
    btnAddSubject: document.getElementById('btnAddSubject'),
    btnSample: document.getElementById('btnSample'),
    btnReset: document.getElementById('btnReset'),
    btnPrint: document.getElementById('btnPrint'),
    sumTotal: document.getElementById('sumTotal'),
    sumPercent: document.getElementById('sumPercent'),
    sumGrade: document.getElementById('sumGrade'),
    sumResult: document.getElementById('sumResult'),
    sheet: document.getElementById('marksheetSheet'),
    tplButtons: document.querySelectorAll('.tpl-btn')
  };

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.institute && parsed.student && Array.isArray(parsed.subjects)) {
          return parsed;
        }
      }
    } catch (_) {
      // Fallback to sample state
    }
    return clone(SAMPLE_STATE);
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  function escapeHtml(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function formatDate(iso) {
    if (!iso) return '—';
    const d = new Date(iso + 'T00:00:00');
    if (Number.isNaN(d.getTime())) return escapeHtml(iso);
    return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: '2-digit' });
  }

  function getGrade(pct) {
    if (pct >= 90) return 'A+';
    if (pct >= 80) return 'A';
    if (pct >= 70) return 'B+';
    if (pct >= 60) return 'B';
    if (pct >= 50) return 'C';
    if (pct >= 40) return 'D';
    if (pct >= 33) return 'E';
    return 'F';
  }

  function computeMetrics() {
    let totalFull = 0;
    let totalObtained = 0;
    let allPassed = state.subjects.length > 0;

    const rows = state.subjects.map((sub) => {
      const full = Math.max(1, Number(sub.full) || 0);
      const pass = Math.max(0, Number(sub.pass) || 0);
      const obtained = Math.min(full, Math.max(0, Number(sub.obtained) || 0));
      const pct = (obtained / full) * 100;
      const passed = obtained >= pass;
      if (!passed) allPassed = false;

      totalFull += full;
      totalObtained += obtained;

      return {
        code: sub.code || '—',
        name: sub.name || 'Untitled Subject',
        full,
        pass,
        obtained,
        pct,
        grade: getGrade(pct),
        passed
      };
    });

    const percentage = totalFull > 0 ? (totalObtained / totalFull) * 100 : 0;
    const cgpa = Math.min(10, percentage / 9.5).toFixed(2);
    const overallGrade = allPassed ? getGrade(percentage) : 'F';
    const result = state.subjects.length === 0 ? '—' : allPassed ? 'PASS' : 'FAIL';

    return { rows, totalFull, totalObtained, percentage, cgpa, overallGrade, result };
  }

  function syncInputsFromState() {
    els.instName.value = state.institute.name;
    els.instSubtitle.value = state.institute.subtitle;
    els.instAddress.value = state.institute.address;
    els.examTitle.value = state.institute.examTitle;
    els.issueDate.value = state.institute.issueDate;
    els.btnClearLogo.hidden = !state.institute.logoDataUrl;

    els.stuName.value = state.student.name;
    els.stuRoll.value = state.student.roll;
    els.stuReg.value = state.student.regNo;
    els.stuClass.value = state.student.className;
    els.stuDob.value = state.student.dob;
    els.stuGuardian.value = state.student.guardian;

    els.tplButtons.forEach((btn) => {
      const active = btn.dataset.template === state.template;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    renderSubjectInputs();
  }

  function renderSubjectInputs() {
    els.subjectsContainer.innerHTML = '';
    state.subjects.forEach((sub, idx) => {
      const row = document.createElement('div');
      row.className = 'subject-row';
      row.innerHTML = `
        <div class="sub-field">
          <label>Subject</label>
          <input type="text" data-idx="${idx}" data-key="name" value="${escapeHtml(sub.name)}" placeholder="Subject name" />
        </div>
        <div class="sub-field">
          <label>Code</label>
          <input type="text" data-idx="${idx}" data-key="code" value="${escapeHtml(sub.code)}" placeholder="Code" />
        </div>
        <div class="sub-field">
          <label>Full</label>
          <input type="number" min="1" data-idx="${idx}" data-key="full" value="${Number(sub.full)}" />
        </div>
        <div class="sub-field">
          <label>Pass</label>
          <input type="number" min="0" data-idx="${idx}" data-key="pass" value="${Number(sub.pass)}" />
        </div>
        <div class="sub-field">
          <label>Obtained</label>
          <input type="number" min="0" data-idx="${idx}" data-key="obtained" value="${Number(sub.obtained)}" />
        </div>
        <button type="button" class="btn-remove" data-remove="${idx}" title="Remove subject" aria-label="Remove subject">&times;</button>
      `;
      els.subjectsContainer.appendChild(row);
    });
  }

  function renderLogoHtml(centered = false) {
    if (state.institute.logoDataUrl) {
      return `<img class="sheet-logo ${centered ? 'logo-center' : ''}" src="${escapeHtml(state.institute.logoDataUrl)}" alt="Institute Logo" />`;
    }
    return `
      <svg class="sheet-logo ${centered ? 'logo-center' : ''}" viewBox="0 0 64 64" fill="none" aria-hidden="true">
        <rect width="64" height="64" rx="14" fill="#0F172A"/>
        <path d="M32 14L50 23L32 32L14 23L32 14Z" fill="#F8FAFC"/>
        <path d="M20 28V41C20 44.5 25.4 48 32 48C38.6 48 44 44.5 44 41V28L32 34L20 28Z" fill="#CBD5E1"/>
      </svg>
    `;
  }

  function renderStudentGrid() {
    const s = state.student;
    return `
      <div class="student-grid">
        <div class="stu-item"><span>Student Name</span><strong>${escapeHtml(s.name || '—')}</strong></div>
        <div class="stu-item"><span>Roll Number</span><strong>${escapeHtml(s.roll || '—')}</strong></div>
        <div class="stu-item"><span>Class / Program</span><strong>${escapeHtml(s.className || '—')}</strong></div>
        <div class="stu-item"><span>Registration No.</span><strong>${escapeHtml(s.regNo || '—')}</strong></div>
        <div class="stu-item"><span>Guardian Name</span><strong>${escapeHtml(s.guardian || '—')}</strong></div>
        <div class="stu-item"><span>Date of Birth</span><strong>${formatDate(s.dob)}</strong></div>
      </div>
    `;
  }

  function renderMarksTable(metrics) {
    const bodyRows = metrics.rows
      .map(
        (r, i) => `
        <tr>
          <td class="center">${i + 1}</td>
          <td>${escapeHtml(r.code)}</td>
          <td><strong>${escapeHtml(r.name)}</strong></td>
          <td class="num">${r.full}</td>
          <td class="num">${r.pass}</td>
          <td class="num"><strong>${r.obtained}</strong></td>
          <td class="center"><strong>${r.grade}</strong></td>
          <td class="center"><span class="${r.passed ? 'pill-pass' : 'pill-fail'}">${r.passed ? 'PASS' : 'FAIL'}</span></td>
        </tr>
      `
      )
      .join('');

    return `
      <table class="marks-table">
        <thead>
          <tr>
            <th class="center">#</th>
            <th>Code</th>
            <th>Subject</th>
            <th class="num">Full</th>
            <th class="num">Pass</th>
            <th class="num">Obtained</th>
            <th class="center">Grade</th>
            <th class="center">Status</th>
          </tr>
        </thead>
        <tbody>
          ${bodyRows || '<tr><td colspan="8" class="center">No subjects added yet.</td></tr>'}
        </tbody>
        <tfoot>
          <tr>
            <td colspan="3">Grand Total</td>
            <td class="num">${metrics.totalFull}</td>
            <td class="num">—</td>
            <td class="num">${metrics.totalObtained}</td>
            <td class="center">${metrics.overallGrade}</td>
            <td class="center">${metrics.result}</td>
          </tr>
        </tfoot>
      </table>
    `;
  }

  function renderSummaryStrip(metrics) {
    return `
      <div class="sheet-summary">
        <div class="summary-box">
          <span>Total Marks</span>
          <strong>${metrics.totalObtained} / ${metrics.totalFull}</strong>
        </div>
        <div class="summary-box">
          <span>Percentage</span>
          <strong>${metrics.percentage.toFixed(2)}%</strong>
        </div>
        <div class="summary-box">
          <span>CGPA (10-Pt)</span>
          <strong>${metrics.cgpa}</strong>
        </div>
        <div class="summary-box">
          <span>Final Result</span>
          <strong style="color:${metrics.result === 'PASS' ? '#047857' : metrics.result === 'FAIL' ? '#b91c1c' : '#0f172a'}">${metrics.result} (${metrics.overallGrade})</strong>
        </div>
      </div>
    `;
  }

  function renderSheetBottom() {
    return `
      <div class="sheet-bottom">
        <p class="grading-note">
          Grading Scale: A+ (90–100%), A (80–89%), B+ (70–79%), B (60–69%), C (50–59%), D (40–49%), E (33–39%), F (&lt;33%).
          Date of Issue: ${formatDate(state.institute.issueDate)}.
        </p>
        <div class="signatures">
          <div><div class="sig-line">Class Teacher</div></div>
          <div><div class="sig-line">Controller of Examinations</div></div>
          <div><div class="sig-line">Principal / Director</div></div>
        </div>
      </div>
    `;
  }

  function renderPreview() {
    const metrics = computeMetrics();

    // Update Live Summary in Editor
    els.sumTotal.textContent = `${metrics.totalObtained} / ${metrics.totalFull}`;
    els.sumPercent.textContent = `${metrics.percentage.toFixed(2)}%`;
    els.sumGrade.textContent = metrics.overallGrade;
    els.sumResult.textContent = metrics.result;
    els.sumResult.className = `result-badge ${metrics.result === 'PASS' ? 'is-pass' : metrics.result === 'FAIL' ? 'is-fail' : ''}`;

    const inst = state.institute;
    const instName = escapeHtml(inst.name || 'Your Institute Name');
    const instSub = escapeHtml(inst.subtitle || 'Academic Affiliation / Tagline');
    const instAddr = escapeHtml(inst.address || 'City, Country');
    const examTitle = escapeHtml(inst.examTitle || 'Statement of Marks');

    els.sheet.className = `sheet theme-${state.template}`;

    if (state.template === 'classic') {
      els.sheet.innerHTML = `
        <div class="classic-frame">
          <div class="classic-inner">
            <div>
              <header class="sheet-header">
                ${renderLogoHtml(true)}
                <h1 class="inst-title">${instName}</h1>
                <p class="inst-sub">${instSub}</p>
                <p class="inst-addr">${instAddr}</p>
                <div class="doc-ribbon">${examTitle} &bull; Statement of Marks</div>
              </header>
              ${renderStudentGrid()}
              ${renderMarksTable(metrics)}
              ${renderSummaryStrip(metrics)}
            </div>
            ${renderSheetBottom()}
          </div>
        </div>
      `;
    } else if (state.template === 'modern') {
      els.sheet.innerHTML = `
        <div>
          <div class="modern-bar"></div>
          <header class="sheet-header">
            <div style="display:flex;align-items:center;gap:12px;">
              ${renderLogoHtml(false)}
              <div>
                <h1 class="inst-title">${instName}</h1>
                <p class="inst-sub">${instSub}</p>
                <p class="inst-addr">${instAddr}</p>
              </div>
            </div>
            <div class="modern-doc-tag">
              <strong>Academic Transcript</strong>
              <span>${examTitle}</span>
            </div>
          </header>
          ${renderStudentGrid()}
          ${renderMarksTable(metrics)}
          ${renderSummaryStrip(metrics)}
        </div>
        ${renderSheetBottom()}
      `;
    } else {
      els.sheet.innerHTML = `
        <header class="exec-banner">
          <div style="display:flex;align-items:center;gap:14px;">
            ${renderLogoHtml(false)}
            <div>
              <h1 class="inst-title">${instName}</h1>
              <p class="inst-sub">${instSub}</p>
              <p class="inst-addr">${instAddr}</p>
            </div>
          </div>
        </header>
        <div class="exec-body">
          <div>
            <div class="exec-title-row">
              <h3>Official Statement of Marks</h3>
              <span class="exec-badge">${examTitle}</span>
            </div>
            ${renderStudentGrid()}
            ${renderMarksTable(metrics)}
            ${renderSummaryStrip(metrics)}
          </div>
          ${renderSheetBottom()}
        </div>
      `;
    }
  }

  function bindEvents() {
    const bindField = (el, section, key) => {
      el.addEventListener('input', () => {
        state[section][key] = el.value;
        saveState();
        renderPreview();
      });
    };

    bindField(els.instName, 'institute', 'name');
    bindField(els.instSubtitle, 'institute', 'subtitle');
    bindField(els.instAddress, 'institute', 'address');
    bindField(els.examTitle, 'institute', 'examTitle');
    bindField(els.issueDate, 'institute', 'issueDate');

    bindField(els.stuName, 'student', 'name');
    bindField(els.stuRoll, 'student', 'roll');
    bindField(els.stuReg, 'student', 'regNo');
    bindField(els.stuClass, 'student', 'className');
    bindField(els.stuDob, 'student', 'dob');
    bindField(els.stuGuardian, 'student', 'guardian');

    els.tplButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        state.template = btn.dataset.template;
        els.tplButtons.forEach((b) => {
          const active = b === btn;
          b.classList.toggle('is-active', active);
          b.setAttribute('aria-pressed', String(active));
        });
        saveState();
        renderPreview();
      });
    });

    els.subjectsContainer.addEventListener('input', (e) => {
      const target = e.target;
      if (!(target instanceof HTMLInputElement)) return;
      const idx = Number(target.dataset.idx);
      const key = target.dataset.key;
      if (Number.isNaN(idx) || !key || !state.subjects[idx]) return;
      state.subjects[idx][key] =
        target.type === 'number' ? Number(target.value) : target.value;
      saveState();
      renderPreview();
    });

    els.subjectsContainer.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-remove]');
      if (!btn) return;
      const idx = Number(btn.dataset.remove);
      state.subjects.splice(idx, 1);
      saveState();
      renderSubjectInputs();
      renderPreview();
    });

    els.btnAddSubject.addEventListener('click', () => {
      const nextNum = state.subjects.length + 1;
      state.subjects.push({
        code: `SUB-10${nextNum}`,
        name: `Subject ${nextNum}`,
        full: 100,
        pass: 33,
        obtained: 75
      });
      saveState();
      renderSubjectInputs();
      renderPreview();
    });

    els.logoUpload.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          state.institute.logoDataUrl = reader.result;
          els.btnClearLogo.hidden = false;
          saveState();
          renderPreview();
        }
      };
      reader.readAsDataURL(file);
    });

    els.btnClearLogo.addEventListener('click', () => {
      state.institute.logoDataUrl = '';
      els.logoUpload.value = '';
      els.btnClearLogo.hidden = true;
      saveState();
      renderPreview();
    });

    els.btnSample.addEventListener('click', () => {
      state = clone(SAMPLE_STATE);
      saveState();
      syncInputsFromState();
      renderPreview();
    });

    els.btnReset.addEventListener('click', () => {
      state = clone(EMPTY_STATE);
      els.logoUpload.value = '';
      saveState();
      syncInputsFromState();
      renderPreview();
    });

    els.btnPrint.addEventListener('click', () => {
      window.print();
    });
  }

  // Initialize
  syncInputsFromState();
  bindEvents();
  renderPreview();
})();
