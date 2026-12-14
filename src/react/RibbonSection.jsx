import React from 'react';

/**
 * <RibbonSection> groups related <RibbonButton> items with a bottom label and separator.
 */
export function RibbonSection({ title, visible = true, children }) {
  if (!visible) {
    return null;
  }

  return (
    <>
      <div className="ribbon-section">
        {children}
        {title ? <span className="section-title">{title}</span> : null}
      </div>
      <div className="ribbon-section-sep" />
    </>
  );
}
