/**
 * Zoya PLP — Main JavaScript
 * Handles: filter/sort panel open/close, intent tab switching,
 *          category nav active state, meaning toggle feedback.
 */

(function () {
  'use strict';

  /* ── PANEL MANAGEMENT ───────────────────────────────────── */

  /**
   * Open an overlay panel by its ID.
   * @param {string} panelId - 'filter' | 'sort'
   */
  function openPanel(panelId) {
    const panel = document.getElementById(panelId + '-panel');
    const triggerBtn = document.querySelector(`[data-action="${panelId}"]`);

    if (!panel) return;

    panel.setAttribute('aria-hidden', 'false');
    panel.style.display = 'block';
    document.body.style.overflow = 'hidden'; // prevent body scroll

    if (triggerBtn) {
      triggerBtn.setAttribute('aria-expanded', 'true');
    }

    // Move focus into the panel for accessibility
    requestAnimationFrame(() => {
      const closeBtn = panel.querySelector('[data-close]');
      if (closeBtn) closeBtn.focus();
    });
  }

  /**
   * Close an overlay panel by its ID.
   * @param {string} panelId - 'filter' | 'sort'
   */
  function closePanel(panelId) {
    const panel = document.getElementById(panelId + '-panel');
    const triggerBtn = document.querySelector(`[data-action="${panelId}"]`);

    if (!panel) return;

    panel.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    if (triggerBtn) {
      triggerBtn.setAttribute('aria-expanded', 'false');
      triggerBtn.focus(); // return focus to trigger
    }

    // Hide after CSS transition completes
    const drawer = panel.querySelector('.filter-panel__drawer, .sort-panel__drawer');
    if (drawer) {
      const onTransitionEnd = () => {
        panel.style.display = 'none';
        drawer.removeEventListener('transitionend', onTransitionEnd);
      };
      drawer.addEventListener('transitionend', onTransitionEnd);
    } else {
      panel.style.display = 'none';
    }
  }

  /* ── FILTER BUTTON ─────────────────────────────────────── */
  const filterBtn = document.querySelector('[data-action="filter"]');
  if (filterBtn) {
    filterBtn.addEventListener('click', () => openPanel('filter'));
  }

  /* ── SORT BUTTON ────────────────────────────────────────── */
  const sortBtn = document.querySelector('[data-action="sort"]');
  if (sortBtn) {
    sortBtn.addEventListener('click', () => openPanel('sort'));
  }

  /* ── CLOSE BUTTONS (inside panels) ─────────────────────── */
  document.querySelectorAll('[data-close]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const panelId = btn.dataset.close;
      closePanel(panelId);
    });
  });

  /* ── ESCAPE KEY ─────────────────────────────────────────── */
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;

    ['filter', 'sort'].forEach((id) => {
      const panel = document.getElementById(id + '-panel');
      if (panel && panel.getAttribute('aria-hidden') === 'false') {
        closePanel(id);
      }
    });
  });

  /* ── INTENT TABS ─────────────────────────────────────────
     Keyboard accessible tab list (roving tabindex)
     ──────────────────────────────────────────────────────── */
  const intentTabs = document.querySelectorAll('.intent-tab');

  function activateTab(tab) {
    intentTabs.forEach((t) => {
      t.classList.remove('intent-tab--active');
      t.setAttribute('aria-selected', 'false');
      t.setAttribute('tabindex', '-1');
    });
    tab.classList.add('intent-tab--active');
    tab.setAttribute('aria-selected', 'true');
    tab.setAttribute('tabindex', '0');
    tab.focus();
  }

  intentTabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activateTab(tab));

    tab.addEventListener('keydown', (e) => {
      let newIndex;
      if (e.key === 'ArrowRight') {
        newIndex = (index + 1) % intentTabs.length;
      } else if (e.key === 'ArrowLeft') {
        newIndex = (index - 1 + intentTabs.length) % intentTabs.length;
      } else if (e.key === 'Home') {
        newIndex = 0;
      } else if (e.key === 'End') {
        newIndex = intentTabs.length - 1;
      }

      if (newIndex !== undefined) {
        e.preventDefault();
        activateTab(intentTabs[newIndex]);
      }
    });
  });

  /* ── CATEGORY NAV ───────────────────────────────────────── */
  const categoryItems = document.querySelectorAll('.category-nav__item');

  categoryItems.forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      categoryItems.forEach((i) => {
        i.classList.remove('category-nav__item--active');
        i.removeAttribute('aria-current');
      });
      item.classList.add('category-nav__item--active');
      item.setAttribute('aria-current', 'page');
    });
  });

  /* ── MEANING TOGGLE ─────────────────────────────────────── */
  const meaningToggleCb = document.getElementById('meaning-toggle-cb');

  if (meaningToggleCb) {
    meaningToggleCb.addEventListener('change', () => {
      const isOn = meaningToggleCb.checked;
      meaningToggleCb.setAttribute('aria-checked', String(isOn));

      // Sync track visual
      const track = meaningToggleCb.parentElement.querySelector('.meaning-toggle__track');
      if (track) {
        track.classList.toggle('meaning-toggle__track--on', isOn);
      }

      // TODO: Filter grid by meaning when API is integrated
      console.log('[Meaning Mode]', isOn ? 'ON' : 'OFF');
    });
  }

  /* ── FILTER CATEGORY SIDEBAR ────────────────────────────── */
  const filterCats = document.querySelectorAll('.filter-cat');

  filterCats.forEach((cat) => {
    cat.addEventListener('click', () => {
      filterCats.forEach((c) => c.classList.remove('filter-cat--active'));
      cat.classList.add('filter-cat--active');
      // TODO: swap option list based on selected category
    });
  });

  /* ── FILTER CLEAR ───────────────────────────────────────── */
  const clearBtn = document.querySelector('.filter-panel__clear');
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      document.querySelectorAll('.filter-option__input').forEach((cb) => {
        cb.checked = false;
      });
    });
  }

  /* ── FILTER APPLY ───────────────────────────────────────── */
  const applyBtn = document.querySelector('.filter-panel__apply');
  if (applyBtn) {
    applyBtn.addEventListener('click', () => {
      // TODO: apply selected filters to grid
      closePanel('filter');
    });
  }

  /* ── SORT RADIO ─────────────────────────────────────────── */
  document.querySelectorAll('.sort-option__input').forEach((radio) => {
    radio.addEventListener('change', () => {
      if (radio.checked) {
        // TODO: re-sort grid based on radio.value
        console.log('[Sort]', radio.value);
        setTimeout(() => closePanel('sort'), 200);
      }
    });
  });

})();
