import { createTooltipController } from '../core/tooltip.js';

/**
 * <office-ribbon> Web Component (Light DOM)
 *
 * Attributes:
 *  - title: Window/application title shown above the tab strip
 *  - theme: "blue" (default) | "red"
 *  - static: Present to use relative positioning instead of fixed top bar
 *
 * Properties:
 *  - config: Optional { title, theme, tabs } object to render declaratively via JS
 *
 * Methods:
 *  - selectTab(idOrIndex)
 *  - openBackstage()
 *  - closeBackstage()
 *  - enableButton(id)
 *  - disableButton(id)
 *  - isButtonEnabled(id)
 *
 * Events:
 *  - ribbon:tab-change ({ detail: { id, index, isFile } })
 *  - ribbon:backstage-change ({ detail: { open } })
 *  - ribbon:button-click ({ detail: { id, element } })
 */
export class OfficeRibbonElement extends HTMLElement {
  static get observedAttributes() {
    return ['title', 'theme'];
  }

  constructor() {
    super();
    this._initialized = false;
    this._selectedTabIndex = -1;
    this._tabs = [];
    this._headers = [];
    this._config = null;
    this._tooltip = createTooltipController();
    this._cleanups = [];
  }

  get config() {
    return this._config;
  }

  set config(value) {
    this._config = value;
    if (this.isConnected) {
      this._renderFromConfig();
      this._setup();
    }
  }

  connectedCallback() {
    if (this._config) {
      this._renderFromConfig();
    }
    this._setup();
  }

  disconnectedCallback() {
    this._teardown();
    this._tooltip.destroy();
  }

  attributeChangedCallback(name, oldValue, newValue) {
    if (oldValue === newValue || !this._initialized) return;
    if (name === 'theme') {
      this.dataset.theme = newValue || 'blue';
    } else if (name === 'title') {
      const titleEl = this.querySelector('.ribbon-window-title');
      if (titleEl) titleEl.textContent = newValue || '';
    }
  }

  _teardown() {
    for (const fn of this._cleanups) fn();
    this._cleanups = [];
    this._tabs = [];
    this._headers = [];
    this._initialized = false;
  }

  _renderFromConfig() {
    const cfg = this._config;
    if (!cfg) return;
    if (cfg.theme) this.setAttribute('theme', cfg.theme);
    if (cfg.title) this.setAttribute('title', cfg.title);

    this.innerHTML = '';
    const titleSpan = document.createElement('span');
    titleSpan.className = 'ribbon-window-title';
    titleSpan.textContent = cfg.title || '';
    this.appendChild(titleSpan);

    for (const tab of cfg.tabs || []) {
      const tabEl = document.createElement('div');
      tabEl.className = `ribbon-tab${tab.isFile ? ' file' : ''}`;
      if (tab.id) tabEl.id = tab.id;

      const tabTitle = document.createElement('span');
      tabTitle.className = 'ribbon-title';
      tabTitle.innerHTML = tab.title || '';
      tabEl.appendChild(tabTitle);

      if (tab.isFile && tab.backstageHtml) {
        const bs = document.createElement('div');
        bs.className = 'ribbon-backstage';
        bs.innerHTML = tab.backstageHtml;
        tabEl.appendChild(bs);
      }

      for (const sec of tab.sections || []) {
        const secEl = document.createElement('div');
        secEl.className = 'ribbon-section';

        if (sec.title) {
          const secTitle = document.createElement('span');
          secTitle.className = 'section-title';
          secTitle.innerHTML = sec.title;
          secEl.appendChild(secTitle);
        }

        for (const btn of sec.buttons || []) {
          const btnEl = document.createElement('div');
          const sizeClass = btn.size === 'small' ? 'ribbon-button-small' : 'ribbon-button-large';
          btnEl.className = `ribbon-button ${sizeClass}${btn.disabled ? ' disabled' : ''}`;
          if (btn.id) btnEl.id = btn.id;

          const btnTitle = document.createElement('span');
          btnTitle.className = 'button-title';
          btnTitle.innerHTML = btn.title || '';
          btnEl.appendChild(btnTitle);

          if (btn.screenTip) {
            const help = document.createElement('span');
            help.className = 'button-help';
            help.innerHTML = btn.screenTip;
            btnEl.appendChild(help);
          }

          if (btn.icon) {
            const img = document.createElement('img');
            img.className = 'ribbon-icon ribbon-normal';
            img.src = btn.icon;
            img.alt = '';
            btnEl.appendChild(img);
          }
          if (btn.hotIcon) {
            const img = document.createElement('img');
            img.className = 'ribbon-icon ribbon-hot';
            img.src = btn.hotIcon;
            img.alt = '';
            btnEl.appendChild(img);
          }
          if (btn.disabledIcon) {
            const img = document.createElement('img');
            img.className = 'ribbon-icon ribbon-disabled';
            img.src = btn.disabledIcon;
            img.alt = '';
            btnEl.appendChild(img);
          }

          secEl.appendChild(btnEl);
        }

        tabEl.appendChild(secEl);
      }

      this.appendChild(tabEl);
    }
  }

  _setup() {
    this._teardown();

    const theme = this.getAttribute('theme') || 'blue';
    this.dataset.theme = theme;
    this.classList.add('office-ribbon');

    // Ensure window title exists if provided via attribute
    let windowTitle = this.querySelector('.ribbon-window-title');
    if (!windowTitle && this.hasAttribute('title')) {
      windowTitle = document.createElement('span');
      windowTitle.className = 'ribbon-window-title';
      windowTitle.textContent = this.getAttribute('title');
      this.prepend(windowTitle);
    }

    // Create or reuse tab header strip
    let headerStrip = this.querySelector('.ribbon-tab-header-strip');
    if (!headerStrip) {
      headerStrip = document.createElement('div');
      headerStrip.className = 'ribbon-tab-header-strip';
      headerStrip.setAttribute('role', 'tablist');
      if (windowTitle) {
        windowTitle.after(headerStrip);
      } else {
        this.prepend(headerStrip);
      }
    } else {
      headerStrip.innerHTML = '';
    }

    const tabs = Array.from(this.querySelectorAll('.ribbon-tab'));
    this._tabs = tabs;
    this._headers = [];
    this._selectedTabIndex = -1;

    tabs.forEach((tabEl, index) => {
      if (!tabEl.id) tabEl.id = `ribbon-tab-${index}`;
      tabEl.setAttribute('role', 'tabpanel');

      const isBackstage = tabEl.classList.contains('file');
      const titleSource = tabEl.querySelector('.ribbon-title');

      const headerBtn = document.createElement('button');
      headerBtn.type = 'button';
      headerBtn.className = `ribbon-tab-header${isBackstage ? ' file' : ''}`;
      headerBtn.setAttribute('role', 'tab');
      headerBtn.setAttribute('aria-controls', tabEl.id);
      if (titleSource) {
        headerBtn.innerHTML = titleSource.innerHTML;
        titleSource.style.display = 'none';
      } else {
        headerBtn.textContent = tabEl.getAttribute('data-title') || tabEl.id;
      }

      if (!isBackstage && this._selectedTabIndex === -1) {
        this._selectedTabIndex = index;
      }

      const onHeaderClick = () => {
        this.selectTab(index);
      };
      const onHeaderKeyDown = (e) => {
        if (e.key === 'ArrowRight') {
          e.preventDefault();
          const next = (index + 1) % tabs.length;
          this._headers[next]?.focus();
          this.selectTab(next);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          const prev = (index - 1 + tabs.length) % tabs.length;
          this._headers[prev]?.focus();
          this.selectTab(prev);
        }
      };

      headerBtn.addEventListener('click', onHeaderClick);
      headerBtn.addEventListener('keydown', onHeaderKeyDown);
      this._cleanups.push(() => {
        headerBtn.removeEventListener('click', onHeaderClick);
        headerBtn.removeEventListener('keydown', onHeaderKeyDown);
      });

      headerStrip.appendChild(headerBtn);
      this._headers.push(headerBtn);
    });

    // Setup buttons
    const buttons = Array.from(this.querySelectorAll('.ribbon-button'));
    buttons.forEach((btnEl) => {
      if (!btnEl.hasAttribute('tabindex')) btnEl.setAttribute('tabindex', '0');
      btnEl.setAttribute('role', 'button');
      btnEl.setAttribute('aria-disabled', btnEl.classList.contains('disabled') ? 'true' : 'false');

      // Move .button-title to end so icon renders above/before title consistently
      const btnTitle = btnEl.querySelector('.button-title');
      if (btnTitle) btnEl.appendChild(btnTitle);

      const normalIcon = btnEl.querySelector('.ribbon-normal');
      if (normalIcon) {
        if (!btnEl.querySelector('.ribbon-hot')) {
          normalIcon.classList.add('ribbon-hot');
        }
        if (!btnEl.querySelector('.ribbon-disabled')) {
          normalIcon.classList.add('ribbon-disabled', 'ribbon-implicit-disabled');
        }
      }

      const showTip = () => {
        if (btnEl.classList.contains('disabled')) {
          this._tooltip.hide();
          return;
        }
        const helpEl = btnEl.querySelector('.button-help');
        if (helpEl) {
          this._tooltip.show(btnEl, helpEl.innerHTML);
        }
      };
      const hideTip = () => this._tooltip.hide();

      const onClick = () => {
        if (btnEl.classList.contains('disabled')) return;
        this.dispatchEvent(
          new CustomEvent('ribbon:button-click', {
            bubbles: true,
            detail: { id: btnEl.id || null, element: btnEl },
          })
        );
      };

      const onKeyDown = (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onClick();
        }
      };

      btnEl.addEventListener('mouseenter', showTip);
      btnEl.addEventListener('mouseleave', hideTip);
      btnEl.addEventListener('focus', showTip);
      btnEl.addEventListener('blur', hideTip);
      btnEl.addEventListener('click', onClick);
      btnEl.addEventListener('keydown', onKeyDown);

      this._cleanups.push(() => {
        btnEl.removeEventListener('mouseenter', showTip);
        btnEl.removeEventListener('mouseleave', hideTip);
        btnEl.removeEventListener('focus', showTip);
        btnEl.removeEventListener('blur', hideTip);
        btnEl.removeEventListener('click', onClick);
        btnEl.removeEventListener('keydown', onKeyDown);
      });
    });

    // Insert section separators if not already present
    const sections = Array.from(this.querySelectorAll('.ribbon-section'));
    sections.forEach((secEl) => {
      const next = secEl.nextElementSibling;
      if (!next || !next.classList.contains('ribbon-section-sep')) {
        const sep = document.createElement('div');
        sep.className = 'ribbon-section-sep';
        secEl.after(sep);
      }
    });

    if (this._selectedTabIndex >= 0) {
      this._applyTabSelection(this._selectedTabIndex, false);
    }

    this._initialized = true;
  }

  _applyTabSelection(index, emit = true) {
    if (index < 0 || index >= this._tabs.length) return;
    this._selectedTabIndex = index;

    const targetTab = this._tabs[index];
    const isFile = targetTab.classList.contains('file');

    this._headers.forEach((hdr, i) => {
      const selected = i === index;
      hdr.classList.toggle('sel', selected);
      hdr.setAttribute('aria-selected', selected ? 'true' : 'false');
    });

    this._tabs.forEach((tab, i) => {
      tab.classList.toggle('active', i === index);
    });

    const wasBackstage = this.classList.contains('backstage');
    this.classList.toggle('backstage', isFile);

    if (emit) {
      this.dispatchEvent(
        new CustomEvent('ribbon:tab-change', {
          bubbles: true,
          detail: { id: targetTab.id, index, isFile },
        })
      );
      if (wasBackstage !== isFile) {
        this.dispatchEvent(
          new CustomEvent('ribbon:backstage-change', {
            bubbles: true,
            detail: { open: isFile },
          })
        );
      }
    }
  }

  selectTab(idOrIndex) {
    const index =
      typeof idOrIndex === 'number'
        ? idOrIndex
        : this._tabs.findIndex((t) => t.id === idOrIndex);
    if (index >= 0) {
      this._applyTabSelection(index, true);
    }
  }

  openBackstage() {
    const fileIdx = this._tabs.findIndex((t) => t.classList.contains('file'));
    if (fileIdx >= 0) this.selectTab(fileIdx);
  }

  closeBackstage() {
    const firstNormal = this._tabs.findIndex((t) => !t.classList.contains('file'));
    if (firstNormal >= 0) this.selectTab(firstNormal);
  }

  enableButton(id) {
    const btn = this.querySelector(`#${CSS.escape(id)}`);
    if (btn && btn.classList.contains('ribbon-button')) {
      btn.classList.remove('disabled');
      btn.setAttribute('aria-disabled', 'false');
    }
  }

  disableButton(id) {
    const btn = this.querySelector(`#${CSS.escape(id)}`);
    if (btn && btn.classList.contains('ribbon-button')) {
      btn.classList.add('disabled');
      btn.setAttribute('aria-disabled', 'true');
    }
  }

  isButtonEnabled(id) {
    const btn = this.querySelector(`#${CSS.escape(id)}`);
    return btn ? !btn.classList.contains('disabled') : false;
  }
}

export function registerOfficeRibbon(tagName = 'office-ribbon') {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, OfficeRibbonElement);
  }
}

registerOfficeRibbon();
