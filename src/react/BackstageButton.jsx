import React from 'react';

/**
 * <BackstageButton> renders an action item inside <RibbonBackstage>.
 */
export function BackstageButton({
  title,
  description,
  icon,
  visible = true,
  disabled = false,
  onClick,
}) {
  if (!visible) {
    return null;
  }

  const classes = [
    'ribbon-backstage-btn',
    disabled ? 'disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      type="button"
      className={classes}
      disabled={disabled}
      onClick={disabled ? undefined : onClick}
    >
      {icon ? <img className="ribbon-backstage-btn-icon" src={icon} alt="" /> : null}
      <span className="ribbon-backstage-btn-label">{title}</span>
      {description ? (
        <span className="ribbon-backstage-btn-desc">{description}</span>
      ) : null}
    </button>
  );
}
