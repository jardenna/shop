import type { IconNameValue, PopupRole } from '../../shared/types';
import type { StatusVariant } from '../chips/chipsUtils';

export type ToastTypes = 'success' | 'info' | 'warning' | 'error';

export const toastTypeConfig: Record<
  ToastTypes,
  { iconName: IconNameValue; role: PopupRole; variant: StatusVariant }
> = {
  success: {
    iconName: 'success',
    role: 'status',
    variant: 'success',
  },
  info: {
    iconName: 'info',
    role: 'status',
    variant: 'info',
  },
  warning: {
    iconName: 'warning',
    role: 'alert',
    variant: 'warning',
  },
  error: {
    iconName: 'error',
    role: 'alert',
    variant: 'danger',
  },
};
