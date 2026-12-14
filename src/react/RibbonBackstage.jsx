import React from 'react';
import { useRibbonContext } from './Ribbon.jsx';

/**
 * <RibbonBackstage> represents the File/Backstage view tab.
 * Supports an optional 2-column layout when `sidebar` is provided.
 */
export function RibbonBackstage({
  id = 'file-tab',
  visible = true,
  sidebar,
  children,
}) {
  const { activeTabId } = useRibbonContext();
  const isActive = activeTabId === id;

  if (!visible || !isActive) {
    return null;
  }

  const backstageClass = sidebar
    ? 'ribbon-backstage ribbon-backstage-split'
    : 'ribbon-backstage';

  return (
    <div id={id} role="tabpanel" className="ribbon-tab file active">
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
    </div>
  );
}
