import classNames from 'classnames';
import { as, Avatar, Text, Tooltip, TooltipProvider, toRem } from 'folds';
import React, { ComponentProps, ReactNode, RefCallback } from 'react';
import * as css from './Sidebar.css';
import * as barCss from './NavBar.css';
import { isGlassNav, useNavLayout } from './navLayout';
import { usePressEffect } from '../dt-button';

// DT (Req 13): en la barra de vidrio, círculo con la marca de activa y el efecto al tocar
export const SidebarItem = as<'div', css.SidebarItemVariants>(
  ({ as: AsSidebarAvatarBox = 'div', className, active, ...props }, ref) => {
    const layout = useNavLayout();
    const pressProps = usePressEffect();
    if (isGlassNav(layout)) {
      return (
        <AsSidebarAvatarBox
          className={classNames(css.SidebarItem({ active }), barCss.NavBarItem, className)}
          data-active={!!active}
          {...pressProps}
          {...props}
          ref={ref}
        />
      );
    }
    return (
      <AsSidebarAvatarBox
        className={classNames(css.SidebarItem({ active }), className)}
        {...props}
        ref={ref}
      />
    );
  }
);

export const SidebarItemBadge = as<'div', css.SidebarItemBadgeVariants>(
  ({ as: AsSidebarBadgeBox = 'div', className, hasCount, ...props }, ref) => {
    const layout = useNavLayout();
    return (
      <AsSidebarBadgeBox
        className={classNames(
          css.SidebarItemBadge({ hasCount }),
          isGlassNav(layout) && barCss.NavBarBadge,
          className
        )}
        {...props}
        ref={ref}
      />
    );
  }
);

export function SidebarItemTooltip({
  tooltip,
  children,
}: {
  tooltip?: ReactNode | string;
  children: (triggerRef: RefCallback<HTMLElement | SVGElement>) => ReactNode;
}) {
  const layout = useNavLayout();
  // En la barra de abajo (celular) no hay tooltips; en la cápsula de arriba, hacia abajo
  if (!tooltip || layout === 'bottom') {
    return children(() => undefined);
  }

  return (
    <TooltipProvider
      delay={400}
      position={layout === 'top' ? 'Bottom' : 'Right'}
      tooltip={
        <Tooltip style={{ maxWidth: toRem(280) }}>
          <Text size="H5">{tooltip}</Text>
        </Tooltip>
      }
    >
      {children}
    </TooltipProvider>
  );
}

export const SidebarAvatar = as<'div', css.SidebarAvatarVariants & ComponentProps<typeof Avatar>>(
  ({ className, size, outlined, radii, ...props }, ref) => {
    const layout = useNavLayout();
    if (isGlassNav(layout)) {
      // Los íconos van con borde en la barra lateral; la foto del perfil, sin borde
      return (
        <Avatar
          className={classNames(
            css.SidebarAvatar({ size }),
            outlined ? barCss.NavBarIcon : barCss.NavBarPhoto,
            className
          )}
          radii="Pill"
          {...props}
          ref={ref}
        />
      );
    }
    return (
      <Avatar
        className={classNames(css.SidebarAvatar({ size, outlined }), className)}
        radii={radii}
        {...props}
        ref={ref}
      />
    );
  }
);

export const SidebarFolder = as<'div', css.SidebarFolderVariants>(
  ({ as: AsSidebarFolder = 'div', className, state, ...props }, ref) => (
    <AsSidebarFolder
      className={classNames(css.SidebarFolder({ state }), className)}
      {...props}
      ref={ref}
    />
  )
);

export const SidebarFolderDropTarget = as<'div', css.SidebarFolderDropTargetVariants>(
  ({ as: AsSidebarFolderDropTarget = 'div', className, position, ...props }, ref) => (
    <AsSidebarFolderDropTarget
      className={classNames(css.SidebarFolderDropTarget({ position }), className)}
      {...props}
      ref={ref}
    />
  )
);
