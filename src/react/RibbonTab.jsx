import React from 'react';
import { useRibbonContext } from './Ribbon.jsx';

/**
 * <RibbonTab> represents a single tab (or Backstage File tab when `isFile` is true).
 * When `isFile` and `sidebar` are provided, renders a 2-column Backstage layout.
 */
export function RibbonTab({
  id,
  isFile = false,
  visible = true,
  sidebar,
  children,
}) {
  const { activeTabId } = useRibbonContext();
  const isActive = activeTabId === id;

  if (!visible || !isActive) {
    return null;
  }

  const classes = [
    'ribbon-tab',
    isFile ? 'file' : '',
    'active',
  ]
    .filter(Boolean)
    .join(' ');

  const backstageClass = sidebar
    ? 'ribbon-backstage ribbon-backstage-split'
    : 'ribbon-backstage';

  return (
    <div id={id} role="tabpanel" className={classes}>
      {isFile ? (
        <div className={backstageClass}>
          {sidebar ? (
            <>
              <div className="ribbon-backstage-sidebar">{sidebar}</div>
              <div className="ribbon-backstage-content">{children}</div>
            </>
          ) : (
            children
          )}
        </div>
      ) : (
        children
      )}
    </div>
  );
}
