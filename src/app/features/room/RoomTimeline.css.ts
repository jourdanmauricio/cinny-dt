import { RecipeVariants, recipe } from '@vanilla-extract/recipes';
import { DefaultReset, config } from 'folds';
import { COMPOSER_HEIGHT, HEADER_HEIGHT } from './RoomView.css';

export const TimelineFloat = recipe({
  base: [
    DefaultReset,
    {
      position: 'absolute',
      left: '50%',
      transform: 'translateX(-50%)',
      zIndex: 1,
      minWidth: 'max-content',
    },
  ],
  variants: {
    position: {
      Top: {
        top: `calc(${config.space.S400} + ${HEADER_HEIGHT})`,
      },
      Bottom: {
        bottom: `calc(${config.space.S400} + ${COMPOSER_HEIGHT})`,
      },
    },
  },
  defaultVariants: {
    position: 'Top',
  },
});

export type TimelineFloatVariants = RecipeVariants<typeof TimelineFloat>;
