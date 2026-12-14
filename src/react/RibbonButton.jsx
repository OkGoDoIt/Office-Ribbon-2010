import React, { useRef } from 'react';
import { useRibbonContext } from './Ribbon.jsx';

/**
 * <RibbonButton> renders a large or small Office 2010 ribbon button with optional
 * hot/disabled icon states and a ScreenTip tooltip.
 */
export function RibbonButton({
  id,
  title,
  size = 'large',
  icon,
  hotIcon,
  disabledIcon,
  visible = true,
  disabled = false,
  selected = false,
  screenTip,
  onClick,
}) {
  const btnRef = useRef(null);
  const { showTooltip, hideTooltip } = useRibbonContext();

  if (!visible) {
    return null;
  }

  const sizeClass = size === 'small' ? 'ribbon-button-small' : 'ribbon-button-large';
  const classes = [
    'ribbon-button',
    sizeClass,
    disabled ? 'disabled' : '',
    selected ? 'sel' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const normalClasses = [
    'ribbon-icon',
    'ribbon-normal',
    !hotIcon ? 'ribbon-hot' : '',
    !disabledIcon ? 'ribbon-disabled ribbon-implicit-disabled' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const handleClick = (e) => {
    if (disabled) return;
    onClick?.(e);
  };

  const handleKeyDown = (e) => {
    if (disabled) return;
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick?.(e);
    }
  };

  const handleShowTip = () => {
    if (disabled || !screenTip || !btnRef.current) {
      hideTooltip();
      return;
    }
    showTooltip(btnRef.current, screenTip);
  };

  return (
    <div
      ref={btnRef}
      id={id}
      role="button"
      tabIndex={0}
      aria-disabled={disabled}
      className={classes}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={handleShowTip}
      onMouseLeave={hideTooltip}
      onFocus={handleShowTip}
      onBlur={hideTooltip}
    >
      {icon ? <img className={normalClasses} src={icon} alt="" /> : null}
      {hotIcon ? <img className="ribbon-icon ribbon-hot" src={hotIcon} alt="" /> : null}
      {disabledIcon ? (
        <img className="ribbon-icon ribbon-disabled" src={disabledIcon} alt="" />
      ) : null}
      <span className="button-title">{title}</span>
    </div>
  );
}
