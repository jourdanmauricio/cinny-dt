import React, { ButtonHTMLAttributes, ReactNode, forwardRef, useEffect, useRef, useState } from 'react';
import classNames from 'classnames';
import * as css from './DtButton.css';

// La maqueta deja el estado presionado un mínimo de 180 ms, para que se vea con un toque rápido
const MIN_PRESSED_MS = 180;

/** Estado "presionado" con un mínimo visible. Lo reusan otros botones de vidrio (Req 4). */
export function usePressEffect(disabled?: boolean) {
  const [pressed, setPressed] = useState(false);
  const pressedAt = useRef(0);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const press = () => {
    if (disabled) return;
    window.clearTimeout(timer.current);
    pressedAt.current = Date.now();
    setPressed(true);
  };
  const release = () => {
    const wait = Math.max(0, MIN_PRESSED_MS - (Date.now() - pressedAt.current));
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setPressed(false), wait);
  };

  return {
    'data-pressed': pressed || undefined,
    onPointerDown: press,
    onPointerUp: release,
    onPointerCancel: release,
    onPointerLeave: release,
  };
}

type DtButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  css.DtButtonVariants & {
    before?: ReactNode;
    after?: ReactNode;
  };

export const DtButton = forwardRef<HTMLButtonElement, DtButtonProps>(
  ({ variant, size, before, after, className, children, type = 'button', disabled, ...props }, ref) => {
    const pressProps = usePressEffect(disabled);
    return (
      <button
        // eslint-disable-next-line react/button-has-type
        type={type}
        className={classNames(css.DtButton({ variant, size }), className)}
        disabled={disabled}
        {...pressProps}
        {...props}
        ref={ref}
      >
        {before}
        {children !== undefined && <span className={css.DtButtonLabel()}>{children}</span>}
        {after}
      </button>
    );
  }
);
