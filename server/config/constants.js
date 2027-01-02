import { DELIVERY_STATUS } from '../config/deliveryConstants.js';

export const ALLOWED_ROLES = ['Employee', 'User'];

export const ROLES = {
  EMPLOYEE: 'Employee',
  USER: 'User',
};

export const ALLOWED_FASHION_PREFERENCES = [
  'mensFashion',
  'womensFashion',
  'kidsFashion',
  'noPreference',
];

export const STATUS = {
  PUBLISHED: 'Published',
  INACTIVE: 'Inactive',
  SCHEDULED: 'Scheduled',
};

const ORDER_PRIORITY_LABELS = {
  OVERDUE: 'overdue',
  APPROACHING: 'deadline',
  NEW: 'new',
};

export const { OVERDUE, APPROACHING, NEW } = ORDER_PRIORITY_LABELS;

export const { PUBLISHED, INACTIVE, SCHEDULED } = STATUS;

export const STANDARD_ADDRESS_TYPES = ['addressDelivery', 'addressBilling'];

export const ORDER_APPROACHING_HOURS_NEW = {
  [DELIVERY_STATUS.CREATED]: 6,
  [DELIVERY_STATUS.PROCESSING]: 8,
};

export const PROMO_CODE_STATUS = {
  INACTIVE: 'inactive',
  SCHEDULED: 'scheduled',
  EXPIRED: 'expired',
  CURRENT: 'current',
};

export const WORKING_HOURS = {
  START: 8,
  END: 16,
  PER_DAY: 8,
};

export const ORDER_APPROACHING_HOURS = {
  CREATED: 6,
  PROCESSING: WORKING_HOURS.PER_DAY,
};

export const oneSize = 'Onesize';
export const SHOE_SIZES = ['36', '37', '38', '39', '40', '41', '42', oneSize];
export const MEN_SHOE_SIZES = [
  '40',
  '41',
  '42',
  '43',
  '44',
  '45',
  '46',
  oneSize,
];

export const KIDS_SHOE_SIZES = [
  '24',
  '25',
  '26',
  '27',
  '28',
  '29',
  '30',
  '31',
  '32',
  '33',
  '34',
  oneSize,
];

export const CLOTHING_SIZES = ['S', 'M', 'L', 'XL'];

export const ALLOWED_SIZES = [
  ...new Set([
    ...SHOE_SIZES,
    ...MEN_SHOE_SIZES,
    ...KIDS_SHOE_SIZES,
    ...CLOTHING_SIZES,
  ]),
];

export const MB = 1024 * 1024;
export const MAX_FILE_SIZE = 1 * MB;
export const MAX_FILES = 5;

export const VAT_RATE = 25;
export const EMPLOYEE_DISCOUNT = 15;
export const VAT_SHARE = VAT_RATE / (100 + VAT_RATE);

export const MAX_ADDRESS_COUNT = 4;

export const SHIPPING_PRICE = 49;
export const DISCOUNT_SHIPPING_PRICE = 3500;

export const GOAL_DAYS = [7, 30, 365];

export const KPI = ['newCustomers', 'orders', 'revenue'];

export const SHOP_NAME = 'Fashion Fusion';

export const DATE_FORMATS = {
  dateYearMonth: 'yyyy-MM',
  date: 'yyyy-MM-dd',
};

export const MIN_INSTOCK = 5;
export const LOW_IN_STOCK = (stock) => stock > 0 && stock <= MIN_INSTOCK;
