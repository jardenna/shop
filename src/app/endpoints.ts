const baseAuthEndpoint = 'auth';
const baseCartEndpoint = 'cart';
const baseOrderEndpoint = 'orders';
const baseUserEndpoint = 'users';
const baseDashboardEndpoint = 'dashboard';
const basePromoCodeEndpoint = 'promo-code';

export const authEndpoints = {
  register: `${baseAuthEndpoint}/register`,
  create: `${baseAuthEndpoint}/admin/create-user`,
  login: `${baseAuthEndpoint}/login`,
  logout: `${baseAuthEndpoint}/logout`,
  checkAuth: `${baseAuthEndpoint}/check-auth`,
};

export const userUrl = baseUserEndpoint;
export const profileUrl = `${baseUserEndpoint}/profile`;
export const addressUrl = `${baseUserEndpoint}/profile/addresses`;
export const categoryUrl = 'categories';
export const subCategoryUrl = 'subcategories';
export const favoritesUrl = 'favorites';
export const subCategoryMenuUrl = 'subcategories/menu/?parentCategoryName=';
export const productUrl = 'products';
export const uploadUrl = 'upload';
export const cartUrl = baseCartEndpoint;
export const guestCartUrl = `${baseCartEndpoint}/guest`;
export const qtyCartUrl = `${baseCartEndpoint}/qty`;
export const promoCodeurl = `${baseCartEndpoint}/promo-code`;
export const currentPromoCodeurl = `${basePromoCodeEndpoint}/current`;
export const promoCodeYearurl = `${basePromoCodeEndpoint}/years`;
export const ordersUrl = baseOrderEndpoint;
export const userOrdersUrl = `${baseOrderEndpoint}/me`;
export const checkoutUrl = 'checkout';
export const adminOrdersUrl = `admin/${baseOrderEndpoint}`;
export const adminPromoCodeUrl = 'admin/promo-codes';
export const adminGoalsUrl = `${baseDashboardEndpoint}/goals`;
export const adminTotalsKpiUrl = `${baseDashboardEndpoint}/total-kpi`;
export const adminPeriodKpiUrl = `${baseDashboardEndpoint}/period-kpi`;
export const adminSalesStatsUrl = `${baseDashboardEndpoint}/sales-stats`;
export const adminProductAlertUrl = `${baseDashboardEndpoint}/product-alert`;
export const adminTopSellingUrl = `${baseDashboardEndpoint}/top-selling`;
export const adminNewProductsUrl = `${baseDashboardEndpoint}/new-products`;
export const adminNewOrdersUrl = `${baseDashboardEndpoint}/new-orders`;
export const adminOrdersActionUrl = `${baseDashboardEndpoint}/actions-orders`;
export const adminCancelledOrdersUrl = `${baseDashboardEndpoint}/cancelled-orders`;
export const adminReviewsUrl = 'reviews';
