window.__ModuleLoader__.load({
  id: '@local/sidebar-rail-mode',
  factory(require) {
    var React = require('react');
    var h = React.createElement;

    var NS = 'sidebar-rail';
    var ENTRY = 'sidebar-rail-mode';
    var MODE_HIDDEN = 'hidden';
    var MODE_RAIL = 'rail';
    var RAIL_WIDTH = 56;

    var DICT = {
      zh: {
        'sidebarRail.title': '侧边栏收起方式',
        'sidebarRail.description': '选择收起侧边栏时完全隐藏，还是保留一列可点击的图标轨道。',
        'sidebarRail.error': '设置未保存，请重试。',
        'sidebarRail.more': '更多图标',
      },
      en: {
        'sidebarRail.title': 'Collapsed sidebar style',
        'sidebarRail.description': 'Choose whether the collapsed sidebar disappears entirely or keeps a clickable icon rail.',
        'sidebarRail.error': 'Could not save the setting. Please try again.',
        'sidebarRail.more': 'More icons',
      },
    };

    var RAIL_CSS = [
      "html[data-sidebar-rail-mode='rail'] {",
      "  --dsh-rail-top-offset: 52px;",
      "}",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='root'][class*='collapsed'] {",
      "  padding: var(--dsh-rail-top-offset) 10px 6px !important;",
      "}",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='collapsed'] [class*='logoRow'] {",
      "  height: 0 !important;",
      "  margin: 0 !important;",
      "  overflow: hidden !important;",
      "}",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='collapsed'] [class*='panelList'],",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='collapsed'] [class*='regionArea'],",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='collapsed'] [class*='footArea'] {",
      "  display: flex !important;",
      "}",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='collapsed'] [class*='footArea'] {",
      "  align-items: center !important;",
      "}",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='collapsed'] [class*='settingsArea'],",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='collapsed'] [class*='footerActions'] {",
      "  display: flex !important;",
      "}",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='sidebarCol'] [class*='toggle'] {",
      "  position: fixed !important;",
      "  top: calc((var(--dsh-windows-titlebar-height) - 28px) / 2) !important;",
      "  left: 12px !important;",
      "  z-index: 30 !important;",
      "  -webkit-app-region: no-drag !important;",
      "}",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='root'][class*='collapsed'] button[class*='newSession'] {",
      "  position: static !important;",
      "  left: auto !important;",
      "  top: auto !important;",
      "  z-index: auto !important;",
      "  -webkit-app-region: auto !important;",
      "  width: 36px !important;",
      "  height: 36px !important;",
      "}",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='collapsed'] [class*='panelRow'] {",
      "  width: 36px !important;",
      "  height: 36px !important;",
      "  padding: 0 !important;",
      "}",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='collapsed'] [class*='newSessionRow'] {",
      "  margin-bottom: 4px !important;",
      "}",
      "/* Native titlebar keeps rail controls stationary; the shell's rail-in slide",
      "   translates content 49px inside a 56px column and reads as a stutter. */",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='railIn'],",
      "html[data-sidebar-rail-mode='rail'][data-windows-titlebar] [class*='railIn'] * {",
      "  animation: none !important;",
      "}",
    ].join('\n');

    // Rail overflow ("..."): CSS injected only while overflow is actually active,
    // so the normal icon rail is completely untouched when everything fits.
    var OVERFLOW_CSS = [
      ".dsh-rail-more { position: relative; }",
      ".dsh-rail-more__btn {",
      "  display: flex !important; align-items: center !important; justify-content: center !important;",
      "  width: 36px !important; height: 36px !important; padding: 0 !important;",
      "  border: 0; border-radius: 8px; cursor: pointer;",
      "  background: transparent; color: var(--dsw-alias-label-secondary, #8a9099);",
      "  font-size: 20px; line-height: 1; font-weight: 600;",
      "}",
      ".dsh-rail-more__btn:hover { background: var(--dsw-alias-fill-hover, rgba(128,128,128,0.15)); color: var(--dsw-alias-accent-primary, #3370ff); }",
      ".dsh-rail-more__menu {",
      "  position: fixed; z-index: 2147483000; min-width: 190px; max-height: 70vh; overflow-y: auto;",
      "  background: var(--dsw-alias-bg-container, #fff);",
      "  color: var(--dsw-alias-label-primary, #1f2329);",
      "  border: 1px solid var(--dsw-alias-border-l2, rgba(128,128,128,0.25));",
      "  border-radius: 10px; padding: 6px;",
      "  box-shadow: 0 12px 32px rgba(20,28,45,.2);",
      "}",
      ".dsh-rail-more__item { display: flex; align-items: center; gap: 10px; padding: 8px 10px; border-radius: 6px; cursor: pointer; font-size: 13px; }",
      ".dsh-rail-more__item:hover { background: var(--dsw-alias-fill-hover, rgba(128,128,128,0.15)); }",
      ".dsh-rail-more__label { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }",
    ].join('\n');

    function createModeStore(ctx) {
      var listeners = [];
      var snapshot = { status: 'loading', mode: MODE_HIDDEN, writable: false };
      var form = null;
      var unsubscribeForm = null;
      var stopServing = null;

      function publish() {
        if (!form) return;
        var s = form.getSnapshot();
        var next = {
          status: s.status,
          mode: s.value && s.value.mode === MODE_RAIL ? MODE_RAIL : MODE_HIDDEN,
          writable: !!s.writable,
        };
        snapshot = next;
        for (var i = 0; i < listeners.length; i++) listeners[i]();
      }

      function attach() {
        if (!ctx.configForms || typeof ctx.configForms.get !== 'function') return;
        try {
          form = ctx.configForms.get(ENTRY);
          if (typeof form.subscribe === 'function') unsubscribeForm = form.subscribe(publish);
          publish();
        } catch (error) {
          console.warn('[sidebar-rail-mode] configForms unavailable:', error && error.message ? error.message : error);
        }
      }

      try {
        if (ctx.configForms && typeof ctx.configForms.whileServed === 'function') {
          stopServing = ctx.configForms.whileServed([ENTRY], function () {
            attach();
            return function () {
              if (unsubscribeForm) unsubscribeForm();
              unsubscribeForm = null;
              form = null;
            };
          });
        } else {
          attach();
        }
      } catch (error) {
        attach();
      }

      return {
        subscribe: function (listener) {
          listeners.push(listener);
          return function () {
            var index = listeners.indexOf(listener);
            if (index >= 0) listeners.splice(index, 1);
          };
        },
        getSnapshot: function () { return snapshot; },
        setMode: function (mode) {
          if (!form) return Promise.resolve(false);
          try { return form.set('mode', mode); }
          catch (error) { return Promise.resolve(false); }
        },
        dispose: function () {
          if (unsubscribeForm) unsubscribeForm();
          if (stopServing) stopServing();
        },
      };
    }

    function useStore(store) {
      var tick = React.useState(0);
      var force = tick[1];
      React.useEffect(function () {
        return store.subscribe(function () { force(function (n) { return n + 1; }); });
      }, [store]);
      return store.getSnapshot();
    }

    function applyRailApplier(ctx, store) {
      ctx.effect(function () {
        var styleEl = null;
        var observer = null;
        var lastMode = null;
        var root = document.documentElement;

        function setMarker(on) {
          if (!root) return;
          if (on) root.setAttribute('data-sidebar-rail-mode', MODE_RAIL);
          else root.removeAttribute('data-sidebar-rail-mode');
        }

        function ensureStyle() {
          if (styleEl || !document.head) return;
          styleEl = document.createElement('style');
          styleEl.setAttribute('data-sidebar-rail-mode-style', '');
          styleEl.textContent = RAIL_CSS;
          document.head.appendChild(styleEl);
        }

        function removeStyle() {
          if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
          styleEl = null;
        }

        function frames() {
          return document.querySelectorAll('[data-sidebar-collapsed]');
        }

        function applyGrid() {
          var list = frames();
          for (var i = 0; i < list.length; i++) {
            var frame = list[i];
            var inline = frame.style.gridTemplateColumns;
            if (!inline) continue;
            var parts = inline.trim().split(/\s+/);
            if (parts.length < 3) continue;
            if (parts[0] === '0px' || parts[0] === '0') {
              parts[0] = RAIL_WIDTH + 'px';
              frame.style.setProperty('grid-template-columns', parts.join(' '), 'important');
              frame.setAttribute('data-rail-grid-original', inline);
            }
            if (frame.style.getPropertyValue('--dsh-windows-sidebar-width') === '0px') {
              frame.style.setProperty('--dsh-windows-sidebar-width', RAIL_WIDTH + 'px', 'important');
            }
          }
        }

        function restoreGrid() {
          var list = document.querySelectorAll('[data-rail-grid-original]');
          for (var i = 0; i < list.length; i++) {
            var frame = list[i];
            var original = frame.getAttribute('data-rail-grid-original');
            if (original) frame.style.setProperty('grid-template-columns', original);
            frame.removeAttribute('data-rail-grid-original');
            if (frame.style.getPropertyValue('--dsh-windows-sidebar-width') === RAIL_WIDTH + 'px') {
              frame.style.setProperty('--dsh-windows-sidebar-width', '0px');
            }
          }
        }

        function watch() {
          if (observer || typeof MutationObserver === 'undefined') return;
          observer = new MutationObserver(function () {
            if (lastMode === MODE_RAIL) applyGrid();
          });
          observer.observe(document.documentElement, {
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'data-sidebar-collapsed'],
          });
        }

        function sync(mode) {
          if (mode === MODE_RAIL) {
            setMarker(true);
            ensureStyle();
            watch();
            applyGrid();
          } else {
            setMarker(false);
            removeStyle();
            restoreGrid();
          }
        }

        lastMode = store.getSnapshot().mode;
        sync(lastMode);
        var unsubscribe = store.subscribe(function () {
          var next = store.getSnapshot().mode;
          if (next === lastMode) return;
          lastMode = next;
          sync(next);
        });

        return function () {
          unsubscribe();
          if (observer) observer.disconnect();
          removeStyle();
          restoreGrid();
          setMarker(false);
        };
      }, 'sidebar-rail-mode: rail applier');
    }

    // ---- Rail overflow controller -------------------------------------------
    // The collapsed rail is a 56px column made of a scroll viewport
    // ([data-sidebar-scrollport] / .scrollArea) holding the panel list and slot
    // regions, plus a footer area. When there are more icon rows than vertical
    // space, the tail rows are hidden and a "..." button opens a menu that
    // re-triggers the original controls. Everything is fully reversible: once
    // the icons fit again (or the sidebar expands), the original DOM is restored
    // byte-for-byte and no overflow chrome remains.
    var MARK = 'data-rail-overflow-owned';
    var BTN_MARK = 'data-rail-overflow-more';
    var SCROLL_SELECTOR = '[data-sidebar-scrollport], [class*="scrollArea"]';
    // Only the sections INSIDE the scroll viewport belong to the foldable icon
    // stack. newSessionRow / footArea are siblings outside the viewport (fixed
    // top and bottom regions); mixing them into the fit calculation is wrong.
    var SECTION_SELECTOR = '[class*="panelList"], [class*="regionArea"]';
    var ROW_SELECTOR = 'button, [role="button"]';
    var ICON_UNIT = 44; // 36px row + ~8px gap

    function applyOverflow(ctx) {
      ctx.effect(function () {
        if (typeof ResizeObserver === 'undefined') return function () {};

        var styleEl = null;
        var menu = null;
        var ro = null;
        var mo = null;
        var startMo = null;
        var rafId = 0;
        var scheduled = false;
        var active = false;
        var owned = []; // original elements we hid, in DOM order
        var wrappers = [];
        var moreWrap = null;
        var currentFrame = null;
        var currentViewport = null;

        var raf = typeof requestAnimationFrame === 'function'
          ? window.requestAnimationFrame.bind(window)
          : function (fn) { return setTimeout(fn, 0); };
        var caf = typeof cancelAnimationFrame === 'function'
          ? window.cancelAnimationFrame.bind(window)
          : clearTimeout;
        var moreLabel = (ctx.locale && typeof ctx.locale.t === 'function')
          ? ctx.locale.t(NS, 'sidebarRail.more') : '更多图标';

        function isRailOn() {
          return document.documentElement &&
            document.documentElement.getAttribute('data-sidebar-rail-mode') === MODE_RAIL;
        }

        function ensureStyle() {
          if (styleEl || !document.head) return;
          styleEl = document.createElement('style');
          styleEl.setAttribute('data-rail-overflow-style', '');
          styleEl.textContent = OVERFLOW_CSS;
          document.head.appendChild(styleEl);
        }

        function removeStyle() {
          if (styleEl && styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
          styleEl = null;
        }

        function findFrame() {
          // The collapsed sidebar root is [class*='root'][class*='collapsed']
          // (e.g. "wtg9ga_root wtg9ga_collapsed"). There is no
          // data-sidebar-collapsed attribute on it — that selector only exists
          // in a CSS :has() rule on an ancestor, so it cannot identify the rail.
          var frames = document.querySelectorAll("[class*='root'][class*='collapsed']");
          for (var i = 0; i < frames.length; i++) {
            if (frames[i].querySelector(SECTION_SELECTOR)) return frames[i];
          }
          return null;
        }

        function closeMenu() {
          if (menu && menu.parentNode) menu.parentNode.removeChild(menu);
          menu = null;
          var btn = document.querySelector('[' + BTN_MARK + '][aria-expanded="true"]');
          if (btn) btn.setAttribute('aria-expanded', 'false');
        }

        // Undo every DOM mutation we made and detach observers.
        function deactivate() {
          closeMenu();
          if (ro) { ro.disconnect(); ro = null; }
          if (mo) { mo.disconnect(); mo = null; }
          for (var i = 0; i < wrappers.length; i++) {
            var w = wrappers[i];
            if (!w.parentNode) continue;
            while (w.firstChild) w.parentNode.insertBefore(w.firstChild, w);
            w.parentNode.removeChild(w);
          }
          wrappers = [];
          owned = [];
          if (moreWrap && moreWrap.parentNode) moreWrap.parentNode.removeChild(moreWrap);
          moreWrap = null;
          currentViewport = null;
          currentFrame = null;
          removeStyle();
          active = false;
        }

        function labelOf(el) {
          return el.getAttribute('aria-label') || el.getAttribute('title') ||
            (el.textContent || '').trim().slice(0, 24) || moreLabel;
        }

        function showMenu(btn) {
          closeMenu();
          menu = document.createElement('div');
          menu.className = 'dsh-rail-more__menu';
          menu.setAttribute('role', 'menu');
          for (var i = 0; i < owned.length; i++) {
            (function (el) {
              var row = document.createElement('div');
              row.className = 'dsh-rail-more__item';
              row.setAttribute('role', 'menuitem');
              var label = document.createElement('span');
              label.className = 'dsh-rail-more__label';
              label.textContent = labelOf(el);
              row.appendChild(label);
              row.addEventListener('click', function (ev) {
                ev.stopPropagation();
                closeMenu();
                try { el.click(); } catch (e) { /* no-op */ }
              });
              menu.appendChild(row);
            })(owned[i]);
          }
          document.body.appendChild(menu);
          var r = btn.getBoundingClientRect();
          var mh = menu.offsetHeight || owned.length * 34 + 12;
          var mw = menu.offsetWidth || 190;
          menu.style.left = Math.max(6, Math.min(r.right + 6, window.innerWidth - mw - 6)) + 'px';
          menu.style.top = Math.max(6, Math.min(r.top - 6, window.innerHeight - mh - 6)) + 'px';
          btn.setAttribute('aria-expanded', 'true');
        }

        function makeMoreButton() {
          var wrap = document.createElement('div');
          wrap.className = 'dsh-rail-more';
          wrap.setAttribute(BTN_MARK, '');
          wrap.setAttribute(MARK, '');
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'dsh-rail-more__btn';
          btn.setAttribute('aria-label', moreLabel);
          btn.setAttribute('aria-expanded', 'false');
          btn.textContent = '…';
          btn.addEventListener('click', function (ev) {
            ev.stopPropagation();
            if (btn.getAttribute('aria-expanded') === 'true') closeMenu();
            else showMenu(btn);
          });
          wrap.appendChild(btn);
          wrappers.push(wrap);
          return wrap;
        }

        function measure() {
          if (rafId) { caf(rafId); rafId = 0; }
          rafId = raf(function () {
            rafId = 0;
            if (!isRailOn()) { deactivate(); return; }
            var frame = findFrame();
            if (!frame) { deactivate(); return; }

            // The scroll viewport is the height-constrained region.
            var viewport = frame.querySelector(SCROLL_SELECTOR);
            var sections = frame.querySelectorAll(SECTION_SELECTOR);
            if (!viewport || !sections.length) { deactivate(); return; }

            // Collect all icon rows across sections in DOM order.
            var rows = [];
            var seen = [];
            for (var s = 0; s < sections.length; s++) {
              var found = sections[s].querySelectorAll(ROW_SELECTOR);
              for (var r = 0; r < found.length; r++) {
                var el = found[r];
                if (el.closest('[' + BTN_MARK + ']')) continue;
                // A section button may itself contain nested buttons; only
                // count the outermost one to avoid double-wrapping a node.
                var nested = false;
                for (var k = 0; k < seen.length; k++) {
                  if (seen[k] !== el && seen[k].contains(el)) { nested = true; break; }
                }
                if (nested) continue;
                seen.push(el);
                rows.push(el);
              }
            }
            if (!rows.length) { deactivate(); return; }

            var cs = window.getComputedStyle ? window.getComputedStyle(viewport) : null;
            var pad = cs ? (parseFloat(cs.paddingTop) || 0) + (parseFloat(cs.paddingBottom) || 0) : 0;
            var available = viewport.clientHeight - pad - 4;
            var fit = Math.floor(available / ICON_UNIT);
            if (fit < 1) fit = 1;
            var total = rows.length;

            if (fit >= total) {
              if (active) deactivate(); // height recovered -> restore original rail
              return;
            }

            // Reserve one slot for "..." and fold the tail (order preserved).
            var visible = Math.max(0, Math.min(fit - 1, total - 1));
            var overflow = rows.slice(visible);

            if (!active) {
              // First activation: wrap each row so we can hide it reversibly.
              for (var i = 0; i < rows.length; i++) {
                var w = document.createElement('div');
                w.className = 'dsh-rail-more';
                w.setAttribute(MARK, '');
                var parent = rows[i].parentNode;
                parent.insertBefore(w, rows[i]);
                w.appendChild(rows[i]);
                wrappers.push(w);
              }
              moreWrap = makeMoreButton();
              var lastSection = sections[sections.length - 1];
              lastSection.appendChild(moreWrap);
              ensureStyle();
              active = true;
              currentFrame = frame;
              currentViewport = viewport;
              attachObservers(frame, viewport);
            }

            // Toggle visibility following DOM order.
            var wrapIndex = 0;
            for (var w = 0; w < wrappers.length; w++) {
              var wrap = wrappers[w];
              if (wrap === moreWrap) continue;
              var hidden = wrapIndex >= visible;
              wrap.style.display = hidden ? 'none' : '';
              wrapIndex++;
            }
            owned = overflow;
            moreWrap.style.display = '';
          });
        }

        function attachObservers(frame, viewport) {
          if (ro) ro.disconnect();
          ro = new ResizeObserver(schedule);
          ro.observe(viewport);
          if (mo) mo.disconnect();
          mo = new MutationObserver(schedule);
          mo.observe(frame, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
        }

        function schedule() {
          if (scheduled) return;
          scheduled = true;
          setTimeout(function () { scheduled = false; measure(); }, 40);
        }

        function onDocClick(e) {
          if (menu && !menu.contains(e.target) && !e.target.closest('[' + BTN_MARK + ']')) closeMenu();
        }

        document.addEventListener('click', onDocClick, true);
        window.addEventListener('resize', schedule);

        // Start/stop tracking the rail mode marker set synchronously by the applier.
        startMo = new MutationObserver(function () {
          if (isRailOn() && !active && !rafId) measure();
          else if (!isRailOn() && active) deactivate();
        });
        startMo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-sidebar-rail-mode'] });
        if (isRailOn()) measure();

        return function () {
          if (startMo) startMo.disconnect();
          deactivate();
          document.removeEventListener('click', onDocClick, true);
          window.removeEventListener('resize', schedule);
        };
      }, 'sidebar-rail-mode: rail overflow');
    }

    var S = {
      row: { display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 24, padding: '16px 0', borderBottom: '0.5px solid var(--dsw-alias-border-l2)' },
      title: { fontSize: 14, lineHeight: '20px', color: 'var(--dsw-alias-label-primary)' },
      desc: { marginTop: 4, fontSize: 12, lineHeight: '18px', color: 'var(--dsw-alias-label-secondary)' },
      error: { marginTop: 4, fontSize: 12, lineHeight: '18px', color: 'var(--dsw-alias-status-error, #e5484d)' },
      track: { position: 'relative', flex: 'none', width: 40, height: 22, borderRadius: 11, border: 'none', padding: 0, cursor: 'pointer', background: 'var(--dsw-alias-fill-tertiary, rgba(128,128,128,0.35))' },
      trackOn: { background: 'var(--dsw-alias-accent-primary, #3370ff)' },
      thumb: { position: 'absolute', top: 3, left: 3, width: 16, height: 16, borderRadius: 8, background: '#fff' },
      thumbOn: { transform: 'translateX(18px)' },
    };

    function RailModeRow(props) {
      var state = useStore(props.store);
      var checked = state.mode === MODE_RAIL;
      var t = props.t || function (key) { return key; };
      var busy = React.useRef(false);
      var failedState = React.useState(false);
      var failed = failedState[0];
      var setFailed = failedState[1];

      function toggle() {
        if (busy.current) return;
        busy.current = true;
        setFailed(false);
        var next = checked ? MODE_HIDDEN : MODE_RAIL;
        Promise.resolve(props.store.setMode(next))
          .then(function (ok) { if (ok === false) setFailed(true); })
          .catch(function () { setFailed(true); })
          .finally(function () { busy.current = false; });
      }

      var trackStyle = checked ? Object.assign({}, S.track, S.trackOn) : S.track;
      var thumbStyle = checked ? Object.assign({}, S.thumb, S.thumbOn) : S.thumb;

      return h('div', { style: S.row },
        h('div', {},
          h('div', { style: S.title }, t('sidebarRail.title')),
          h('div', { style: S.desc }, t('sidebarRail.description')),
          failed ? h('div', { role: 'alert', style: S.error }, t('sidebarRail.error')) : null
        ),
        h('button', {
          type: 'button',
          role: 'switch',
          'aria-checked': checked,
          'aria-label': t('sidebarRail.title'),
          disabled: !state.writable,
          onClick: toggle,
          style: trackStyle,
        }, h('span', { style: thumbStyle }))
      );
    }

    return {
      inject: ['slots', 'locale', 'configForms'],
      apply(ctx) {
        try {
          if (ctx.locale && typeof ctx.locale.register === 'function') {
            ctx.effect(function () {
              return ctx.locale.register(NS, DICT);
            }, 'sidebar-rail-mode: dictionaries');
          }
        } catch (error) {
          console.warn('[sidebar-rail-mode] locale registration failed:', error);
        }

        var store = createModeStore(ctx);
        applyRailApplier(ctx, store);
        applyOverflow(ctx);

        try {
          ctx.slots.inject('settings.general.item', function () {
            var disposer = ctx.slots.register(
              {
                name: 'settings.general.item',
                id: 'sidebar-rail-mode',
                order: 16,
                locale: NS,
                inject: function () { return { store: store }; },
              },
              RailModeRow
            );
            return typeof disposer === 'function' ? disposer : function () {};
          });
        } catch (error) {
          console.warn('[sidebar-rail-mode] settings row registration failed:', error);
        }
      },
    };
  },
});
