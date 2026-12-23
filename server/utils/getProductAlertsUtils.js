import { LOW_IN_STOCK } from '../config/constants.js';

export const getProductAlertsUtils = (products) => {
  const productAlerts = products.reduce(
    (acc, { productStatus, countInStock }) => {
      if (productStatus === 'Published') {
        acc.published += 1;
      }

      if (productStatus === 'Inactive') {
        acc.inactive += 1;
      }

      if (productStatus === 'Scheduled') {
        acc.scheduled += 1;
      }

      if (countInStock === 0) {
        acc.outOfStock += 1;
      }

      if (LOW_IN_STOCK(countInStock)) {
        acc.lowStock += 1;
      }

      return acc;
    },
    {
      published: 0,
      inactive: 0,
      scheduled: 0,
      lowStock: 0,
      outOfStock: 0,
    },
  );

  return productAlerts;
};
