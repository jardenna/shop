import express from 'express';
import {
  getCancelledOrders,
  getDashboardProductsAlert,
  getDashboardSalesStats,
  getGoals,
  getNewestCustomers,
  getNewestOrders,
  getNewestProducts,
  getOrdersRequiringAction,
  getPeriodKpi,
  getTopSellingProducts,
  getTotalKpi,
  updateGoals,
} from '../controllers/dashboardController.js';
import {
  authenticate,
  authorizeEmployee,
} from '../middleware/authMiddleware.js';
import validatePeriodMiddleware from '../middleware/dashboardPeriodMiddleware.js';
import languageMiddleware from '../middleware/languageMiddleware.js';

const router = express.Router();
router
  .route('/goals')
  .get(languageMiddleware, authenticate, authorizeEmployee, getGoals)
  .patch(languageMiddleware, authenticate, authorizeEmployee, updateGoals);

router.get(
  '/total-kpi',
  languageMiddleware,
  authenticate,
  authorizeEmployee,
  getTotalKpi,
);
router.get(
  '/period-kpi/:id',
  languageMiddleware,
  validatePeriodMiddleware,
  authenticate,
  authorizeEmployee,
  getPeriodKpi,
);

router.get(
  '/new-custormers/:id',
  languageMiddleware,
  validatePeriodMiddleware,
  authenticate,
  authorizeEmployee,
  getNewestCustomers,
);

router.get(
  '/sales-stats/:id',
  languageMiddleware,
  validatePeriodMiddleware,
  authenticate,
  authorizeEmployee,
  getDashboardSalesStats,
);

router.get(
  '/product-alert',
  languageMiddleware,
  authenticate,
  authorizeEmployee,
  getDashboardProductsAlert,
);

router.get(
  '/top-selling',
  languageMiddleware,
  authenticate,
  authorizeEmployee,
  getTopSellingProducts,
);

router.get(
  '/new-products',
  languageMiddleware,
  authenticate,
  authorizeEmployee,
  getNewestProducts,
);

router.get(
  '/new-orders',
  languageMiddleware,
  authenticate,
  authorizeEmployee,
  getNewestOrders,
);

router.get(
  '/cancelled-orders',
  languageMiddleware,
  authenticate,
  authorizeEmployee,
  getCancelledOrders,
);

router.get(
  '/actions-orders',
  languageMiddleware,
  authenticate,
  authorizeEmployee,
  getOrdersRequiringAction,
);

export default router;
