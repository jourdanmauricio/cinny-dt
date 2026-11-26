import React, { ComponentPropsWithoutRef, forwardRef } from 'react';
import classNames from 'classnames';
import { Icon, IconButton, Icons } from 'folds';
import { usePressEffect } from '../dt-button';
import * as css from './GlassHeader.css';

// DT (Req 4): botón redondo de vidrio del encabezado, con el efecto al tocar (crece 22 %)
export const GlassHeaderButton = forwardRef<
  HTMLButtonElement,
  ComponentPropsWithoutRef<typeof IconButton>
>(({ className, disabled, ...props }, ref) => {
  const pressProps = usePressEffect(disabled);
  return (
    <IconButton
      fill="None"
      className={classNames(css.HeaderGlassButton, className)}
      disabled={disabled}
      {...pressProps}
      {...props}
      ref={ref}
    />
  );
});

// Volver: círculo de vidrio de 44 px con chevron. Se usa en todas las pantallas con volver.
export function GlassBackButton({ onClick }: { onClick: () => void }) {
  return (
    <GlassHeaderButton className={css.HeaderBackButton} onClick={onClick} aria-label="Volver">
      <Icon src={Icons.ChevronLeft} />
    </GlassHeaderButton>
  );
}
