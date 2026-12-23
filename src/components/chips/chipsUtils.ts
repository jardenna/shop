export type StatusVariant =
  'success' | 'info' | 'warning' | 'danger' | 'neutral' | 'upcoming';

export type ChipStatus = keyof typeof chipVariants;

export const chipVariants = {
  active: 'success',
  cancelled: 'danger',
  created: 'info',
  current: 'success',
  delivered: 'success',
  expired: 'danger',
  inactive: 'neutral',
  lowStock: 'warning',
  outOfStock: 'danger',
  processing: 'warning',
  published: 'success',
  read: 'success',
  scheduled: 'upcoming',
  shipped: 'info',
  unread: 'danger',
} satisfies Record<string, StatusVariant>;
