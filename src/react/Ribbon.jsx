import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { getTooltipPosition } from '../core/tooltip.js';
import { RibbonBackstage } from './RibbonBackstage.jsx';

const RibbonContext = createContext({
  activeTabId: null,
  theme: 'blue',
  showTooltip: () => {},
  hideTooltip: () => {},
});

export function useRibbonContext() {
  return useContext(RibbonContext);
}

/**
 * <Ribbon> container component.
 * Supports both controlled (`activeTab` + `onTabChange`) and uncontrolled (`defaultTab`) modes.
 */
export function Ribbon({
  title,
  theme = 'blue',
  staticPosition = false,
  activeTab,
  defaultTab,
  onTabChange,
  className = '',
  children,
}) {
  const tabs = useMemo(() => {
    return React.Children.toArray(children)
      .filter((child) => React.isValidElement(child) && child.props.visible !== false)
      .map((child, index) => ({
        id: child.props.id ?? (child.type === RibbonBackstage ? 'file-tab' : `ribbon-tab-${index}`),
        title: child.props.title ?? (child.type === RibbonBackstage ? 'File' : `Tab ${index + 1}`),
        isFile: Boolean(child.props.isFile) || child.type === RibbonBackstage,
        disabled: Boolean(child.props.disabled),
      }));
  }, [children]);

  const initialTabId = useMemo(() => {
    if (defaultTab) return defaultTab;
    const firstNormal = tabs.find((t) => !t.isFile);
    return firstNormal ? firstNormal.id : tabs[0]?.id ?? null;
  }, [defaultTab, tabs]);

  const [internalTabId, setInternalTabId] = useState(initialTabId);
  const currentTabId = activeTab !== undefined ? activeTab : internalTabId;

  const currentTabMeta = tabs.find((t) => t.id === currentTabId);
  const isBackstage = Boolean(currentTabMeta?.isFile);

  const [tooltip, setTooltip] = useState(null);

  const showTooltip = useCallback((anchorEl, content) => {
    if (!content) {
      setTooltip(null);
      return;
    }
    const { left, top } = getTooltipPosition(anchorEl);
    setTooltip({ content, left, top });
  }, []);

  const hideTooltip = useCallback(() => {
    setTooltip(null);
  }, []);

  const selectTab = useCallback(
    (tabMeta) => {
      if (activeTab === undefined) {
        setInternalTabId(tabMeta.id);
      }
      onTabChange?.(tabMeta.id, { isFile: tabMeta.isFile });
    },
    [activeTab, onTabChange]
  );

  const handleHeaderKeyDown = (e, index) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = tabs[(index + 1) % tabs.length];
      if (next) selectTab(next);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prev = tabs[(index - 1 + tabs.length) % tabs.length];
      if (prev) selectTab(prev);
    }
  };

  const contextValue = useMemo(
    () => ({ activeTabId: currentTabId, theme, showTooltip, hideTooltip }),
    [currentTabId, theme, showTooltip, hideTooltip]
  );

  const rootClasses = [
    'office-ribbon',
    staticPosition ? 'ribbon-static' : '',
    isBackstage ? 'backstage' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <RibbonContext.Provider value={contextValue}>
      <div className={rootClasses} data-theme={theme}>
        {title ? <span className="ribbon-window-title">{title}</span> : null}

        <div className="ribbon-tab-header-strip" role="tablist">
          {tabs.map((tab, index) => {
            const selected = tab.id === currentTabId;
            const hdrClass = [
              'ribbon-tab-header',
              tab.isFile ? 'file' : '',
              selected ? 'sel' : '',
              tab.disabled ? 'disabled' : '',
            ]
              .filter(Boolean)
              .join(' ');

            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                disabled={tab.disabled}
                aria-selected={selected}
                aria-disabled={tab.disabled}
                aria-controls={tab.id}
                className={hdrClass}
                onClick={() => !tab.disabled && selectTab(tab)}
                onKeyDown={(e) => handleHeaderKeyDown(e, index)}
              >
                {tab.title}
              </button>
            );
          })}
        </div>

        {React.Children.map(children, (child, index) => {
          if (!React.isValidElement(child)) return child;
          const resolvedId =
            child.props.id ?? (child.type === RibbonBackstage ? 'file-tab' : `ribbon-tab-${index}`);
          return React.cloneElement(child, { id: resolvedId });
        })}
      </div>

      {tooltip &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            className="ribbon-tooltip"
            role="tooltip"
            style={{ left: `${tooltip.left}px`, top: `${tooltip.top}px` }}
          >
            {tooltip.content}
          </div>,
          document.body
        )}
    </RibbonContext.Provider>
  );
}
