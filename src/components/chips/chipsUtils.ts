export type StatusVariant =
  'success' | 'info' | 'warning' | 'danger' | 'neutral';

export type ChipVariant = StatusVariant;

type ChipVariantMap = Record<string, ChipVariant>;

export const chipVariants: ChipVariantMap = {
  delivered: 'success',
  active: 'success',
  read: 'success',
  current: 'success',
  published: 'success',
  cancelled: 'danger',
  unread: 'danger',
  created: 'info',
  shipped: 'info',
  processing: 'warning',
  scheduled: 'info',
  expired: 'danger',
  inactive: 'neutral',
};

export type ChipStatus = keyof typeof chipVariants;
