import React, { CSSProperties, ReactNode } from 'react';
import { Box, Badge, toRem, Text } from 'folds';
import { millify } from '../../plugins/millify';

type UnreadBadgeProps = {
  highlight?: boolean;
  count: number;
};
const styles: CSSProperties = {
  minWidth: toRem(16),
};

// DT (Dic-26): el mismo rosa que los contadores de la barra de abajo (NavBar.css.ts), en vez del
// dorado del tema. Si el mensaje la menciona (antes verde), bordó: sigue distinguiéndose.
const DT_BADGE: CSSProperties = { backgroundColor: '#E84A86', color: '#fff' };
const DT_BADGE_HIGHLIGHT: CSSProperties = { backgroundColor: '#6B1F45', color: '#fff' };
export function UnreadBadgeCenter({ children }: { children: ReactNode }) {
  return (
    <Box as="span" style={styles} shrink="No" alignItems="Center" justifyContent="Center">
      {children}
    </Box>
  );
}

export function UnreadBadge({ highlight, count }: UnreadBadgeProps) {
  return (
    <Badge
      variant={highlight ? 'Success' : 'Secondary'}
      size={count > 0 ? '400' : '200'}
      fill="Solid"
      radii="Pill"
      outlined={false}
      style={highlight ? DT_BADGE_HIGHLIGHT : DT_BADGE}
    >
      {count > 0 && (
        <Text as="span" size="L400">
          {millify(count)}
        </Text>
      )}
    </Badge>
  );
}
