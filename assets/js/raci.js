(() => {
  const VALUES = ['', 'R', 'A', 'C', 'I'];
  const TABLE = document.querySelector('.js-raci-table');
  const RESET = document.querySelector('.js-raci-reset');

  const DEFAULTS = [
    ['A', 'A', 'C', 'C', 'C', 'C', 'C'],
    ['C', 'C', 'C', 'I', 'I', 'I', 'C'],
    ['I', 'C', 'A', 'C', 'I', 'I', 'I'],
    ['I', 'C', 'C', 'A', 'R', 'C', 'R'],
    ['I', 'I', 'I', 'C', 'A', 'C', 'C'],
    ['I', 'I', 'I', 'C', 'C', 'A', 'A'],
  ];

  function labelFor(role, phase, value) {
    if (!value) return `No assignment for ${role} in ${phase}`;
    return `${role} is ${value} in ${phase}`;
  }

  function updateButton(btn, value, role, phase) {
    btn.textContent = value || '·';
    btn.setAttribute('data-value', value);
    btn.setAttribute('aria-label', labelFor(role, phase, value));
    btn.className = 'raci__btn';
    if (value) {
      btn.classList.add(`raci__btn--${value.toLowerCase()}`);
    }
  }

  function resetMatrix() {
    const rows = TABLE.querySelectorAll('tbody tr');
    const phases = TABLE.querySelectorAll('thead th');
    rows.forEach((row, r) => {
      const cells = row.cells;
      for (let c = 1; c < cells.length; c++) {
        const btn = cells[c].querySelector('button');
        const phase = phases[c].textContent.trim();
        const role = cells[0].textContent.trim();
        updateButton(btn, DEFAULTS[r][c - 1] || '', role, phase);
      }
    });
  }

  if (TABLE) {
    TABLE.addEventListener('click', (e) => {
      const btn = e.target.closest('button.raci__btn');
      if (!btn) return;

      const cell = btn.closest('td');
      const row = cell.closest('tr');
      const role = row.cells[0].textContent.trim();
      const phase = TABLE.querySelectorAll('thead th')[cell.cellIndex].textContent.trim();
      const current = btn.getAttribute('data-value') || '';
      const nextIndex = (VALUES.indexOf(current) + 1) % VALUES.length;
      const next = VALUES[nextIndex];

      updateButton(btn, next, role, phase);
    });

    if (RESET) {
      RESET.addEventListener('click', resetMatrix);
    }

    resetMatrix();
  }
})();
