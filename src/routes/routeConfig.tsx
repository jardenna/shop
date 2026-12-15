import { createBrowserRouter } from 'react-router';
import AdminLayout from '../adminLayout/AdminLayout';
import AccountLayout from '../layout/AccountLayout';
import Layout from '../layout/Layout';
import { AdminPath, ShopPath } from '../layout/nav/navConstants';
import AboutUsPage from '../pages/AboutUsPage';
import AddressPage from '../pages/AddressPage';
import AdminOrderDetailsPage from '../pages/adminOrderPage/AdminOrderDetailsPage';
import AdminOrderPage from '../pages/adminOrderPage/AdminOrderPage';
import AdminProductPage from '../pages/adminProductPages/AdminProductPage';
import CreateProductPage from '../pages/adminProductPages/CreateProductPage';
import UpdateProductPage from '../pages/adminProductPages/UpdateProductPage';
import ViewProductPage from '../pages/adminProductPages/ViewProductPage';
import AdminReviewPage from '../pages/AdminReviewPage';
import CategoryPage from '../pages/category/CategoryPage';
import CreateCategoryPage from '../pages/category/CreateCategoryPage';
import UpdateCategoryPage from '../pages/category/UpdateCategoryPage';
import CheckoutPage from '../pages/CheckoutPage';
import DashboardPage from '../pages/DashboardPage';
import ErrorPage from '../pages/ErrorPage';
import FavoritePage from '../pages/FavoritePage';
import AccessibilityPage from '../pages/footerPages/AccessibilityPage';
import CookiesPage from '../pages/footerPages/CookiesPage';
import CustomerServicePage from '../pages/footerPages/CustomerServicePage';
import FaqPage from '../pages/footerPages/FaqPage';
import PrivacyPage from '../pages/footerPages/Privacypage';
import ShippingAndReturnsPage from '../pages/footerPages/ShippingAndReturnsPage';
import SizeGuidePage from '../pages/footerPages/SizeGuidePage';
import TermsAndConditionsPage from '../pages/footerPages/TermsAndConditionsPage';
import GoalsPage from '../pages/GoalsPage';
import HomePage from '../pages/HomePage';
import LoginPage from '../pages/LoginPage';
import MyAccountPage from '../pages/MyAccountPage';
import MyOrderDetailsPage from '../pages/MyOrderDetailsPage';
import MyOrdersPage from '../pages/MyOrdersPage';
import CreatePromoCodePage from '../pages/promoCode/CreatePromoCodePage';
import PromoCodePage from '../pages/promoCode/PromoCodePage';
import UpdatePromoCodePage from '../pages/promoCode/UpdatePromoCodePage';
import ProtectedRoute from '../pages/ProtectedRoute';
import RegisterUserPage from '../pages/RegisterUserPage';
import ShoppingCartPage from '../pages/ShoppingCartPage';
import CollectionPage from '../pages/shopProductPages/CollectionPage';
import MainCollectionsPage from '../pages/shopProductPages/MainCollectionsPage';
import Salespage from '../pages/shopProductPages/SalesPage';
import SingleProductPage from '../pages/shopProductPages/SingleProductPage';
import CreateSubCategoryPage from '../pages/subCategory/CreateSubCategoryPage';
import SubCategoryPage from '../pages/subCategory/SubCategoryPage';
import UpdateSubCategoryPage from '../pages/subCategory/UpdateSubCategoryPage';
import ViewSubCategoryPage from '../pages/subCategory/ViewSubCategoryPage';
import CreateUserPage from '../pages/users/CreateUserPage';
import UserPage from '../pages/users/UserPage';

const routeList = [
  {
    index: true,
    element: <HomePage />,
  },
  {
    path: ShopPath.Collection,
    element: <MainCollectionsPage />,
  },
  {
    path: ShopPath.CollectionCategory,
    element: <CollectionPage />,
  },
  {
    path: ShopPath.CollectionCategoryId,
    element: <CollectionPage />,
  },
  {
    path: ShopPath.CollectionSingleProduct,
    element: <SingleProductPage />,
  },
  {
    path: ShopPath.Sale,
    element: <Salespage />,
  },
  {
    path: ShopPath.SaleCategory,
    element: <Salespage />,
  },
  {
    path: ShopPath.AboutUs,
    element: <AboutUsPage />,
  },
  {
    path: ShopPath.Faq,
    element: <FaqPage />,
  },
  {
    path: ShopPath.AccessibilityStatement,
    element: <AccessibilityPage />,
  },
  {
    path: ShopPath.SizeGuide,
    element: <SizeGuidePage />,
  },
  {
    path: ShopPath.CustomerService,
    element: <CustomerServicePage />,
  },
  {
    path: ShopPath.ShippingAndReturns,
    element: <ShippingAndReturnsPage />,
  },
  {
    path: ShopPath.TermsAndConditions,
    element: <TermsAndConditionsPage />,
  },
  {
    path: ShopPath.Cookies,
    element: <CookiesPage />,
  },
  {
    path: ShopPath.Privacy,
    element: <PrivacyPage />,
  },
  {
    path: ShopPath.Login,
    element: <LoginPage />,
  },
  {
    path: ShopPath.CreateAccount,
    element: <RegisterUserPage />,
  },
  {
    path: ShopPath.ShoppingCart,
    element: <ShoppingCartPage />,
  },
];

const adminRouteList = [
  {
    index: true,
    element: <DashboardPage />,
  },
  {
    path: AdminPath.Users,
    element: <UserPage />,
  },
  {
    path: AdminPath.AdminUserCreate,
    element: <CreateUserPage />,
  },
  {
    path: AdminPath.AdminReviews,
    element: <AdminReviewPage />,
  },
  {
    path: AdminPath.AdminCategoryCreate,
    element: <CreateCategoryPage />,
  },
  {
    path: AdminPath.AdminSubCategoryCreate,
    element: <CreateSubCategoryPage />,
  },
  {
    path: `${AdminPath.AdminCategoryUpdate}/:id`,
    element: <UpdateCategoryPage />,
  },
  {
    path: `${AdminPath.AdminSubCategoryUpdate}/:id`,
    element: <UpdateSubCategoryPage />,
  },
  {
    path: AdminPath.AdminSubCategories,
    element: <SubCategoryPage />,
  },
  {
    path: `${AdminPath.AdminSubCategoryView}/:id`,
    element: <ViewSubCategoryPage />,
  },
  {
    path: `${AdminPath.AdminPromoCodeUpdate}/:id`,
    element: <UpdatePromoCodePage />,
  },
  {
    path: AdminPath.AdminPromoCodeCreate,
    element: <CreatePromoCodePage />,
  },
  {
    path: AdminPath.AdminProducts,
    element: <AdminProductPage />,
  },
  {
    path: `${AdminPath.AdminProductView}/:id`,
    element: <ViewProductPage />,
  },
  {
    path: AdminPath.AdminProductCreate,
    element: <CreateProductPage />,
  },
  {
    path: `${AdminPath.AdminProductUpdate}/:id`,
    element: <UpdateProductPage />,
  },
  {
    path: AdminPath.AdminCategories,
    element: <CategoryPage />,
  },
  {
    path: AdminPath.AdminOrders,
    element: <AdminOrderPage />,
  },
  {
    path: `${AdminPath.AdminOrders}/:id`,
    element: <AdminOrderDetailsPage />,
  },
  {
    path: AdminPath.Goals,
    element: <GoalsPage />,
  },
  {
    path: AdminPath.AdminDiscountCodes,
    element: <PromoCodePage />,
  },
];

const routeConfig = createBrowserRouter([
  {
    path: ShopPath.Root,
    errorElement: <ErrorPage />,
    element: <Layout />,
    children: routeList,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        element: <Layout />,
        children: [
          {
            path: ShopPath.Favorites,
            element: <FavoritePage />,
          },
          { path: ShopPath.Checkout, element: <CheckoutPage /> },
          {
            path: `${ShopPath.MyOrders}/:id`,
            element: <MyOrderDetailsPage />,
          },
          {
            path: ShopPath.MyOrders,
            element: <MyOrdersPage />,
          },
          {
            path: ShopPath.MyAccount,
            element: <AccountLayout />,
            children: [
              {
                path: '',
                element: <MyAccountPage />,
              },

              {
                path: ShopPath.MyAddresses,
                element: <AddressPage />,
              },
            ],
          },
        ],
      },
      {
        path: AdminPath.Admin,
        element: <AdminLayout />,
        children: adminRouteList,
      },
    ],
  },
]);

export default routeConfig;
