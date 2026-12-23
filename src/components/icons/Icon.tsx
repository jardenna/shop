import type { IconNameValue } from '../../shared/types';
import AccountIcon from './AccountIcon';
import AddIcon from './AddIcon';
import AnimatedDeleteIcon from './animatedDeleteIcon/AnimatedDeleteIcon';
import ArrowDownIcon from './ArrowDownIcon';
import ArrowUpIcon from './ArrowUpIcon';
import AuthIcon from './AuthIcon';
import BasketIcon from './BasketIcon';
import CalendarIcon from './CalendarIcon';
import CategoriesIcon from './CategoriesIcon';
import CheckIcon from './CheckIcon';
import ChevronDownIcon from './ChevronDownIcon';
import ChevronLeftIcon from './ChevronLeftIcon';
import ChevronRightIcon from './ChevronRightIcon';
import ChevronsLeftIcon from './ChevronsLeftIcon';
import ChevronsRightIcon from './ChevronsRightIcon';
import CircleChevronRightIcon from './CircleChevronRightIcon';
import CirclePauseIcon from './CirclePauseIcon';
import ClearFilterIcon from './ClearFilterIcon';
import ClockDownIcon from './ClockDownIcon';
import ClockUpIcon from './ClockUpIcon';
import CloseIcon from './CloseIcon';
import KidIcon from './colors/KidIcon';
import ManIcon from './colors/ManIcon';
import WomanIcon from './colors/WomanIcon';
import DashboardIcon from './DashboardIcon';
import DeliverIcon from './DeliverIcon';
import DiscountIcon from './DiscountIcon';
import DublicateIcon from './DublicateIcon';
import ErrorIcon from './ErrorIcon';
import EyeIcon from './EyeIcon';
import EyeOffIcon from './EyeOffIcon';
import FilterIcon from './FilterIcon';
import GridIcon from './GridIcon';
import GridLargeIcon from './GridLargeIcon';
import GridSmallIcon from './GridSmallIcon';
import HalfStarIcon from './HalfStarIcon';
import HeartIcon from './HeartIcon';
import HomeIcon from './HomeIcon';
import ImageIcon from './ImageIcon';
import InfoIcon from './InfoIcon';
import LanguageIcon from './LanguageIcon';
import LayoutGridIcon from './LayoutGridIcon';
import LayoutListIcon from './LayoutListIcon';
import LockIcon from './LockIcon';
import LoginIcon from './LoginIcon';
import LogoIcon from './LogoIcon';
import LogoutIcon from './LogoutIcon';
import MoreIcon from './MoreIcon';
import NewOrdersIcon from './NewOrdersIcon';
import OrdersIcon from './OrdersIcon';
import OutOfStockIcon from './OutOfStockIcon';
import PackageOpenIcon from './PackageOpenIcon';
import MastercardIcon from './payments/MastercardIcon';
import MobilePayIcon from './payments/MobilePayIcon';
import PayPalIcon from './payments/PayPalIcon';
import VisaIcon from './payments/VisaIcon';
import PencilIcon from './PencilIcon';
import ProductsIcon from './ProductsIcon';
import PublishIcon from './PublishIcon';
import RefreshIcon from './RefreshIcon';
import RevenueIcon from './RevenueIcon';
import SearchIcon from './SearchIcon';
import SettingIcon from './SettingIcon';
import ShoppingBagIcon from './ShoppingBagIcon';
import FacebookIcon from './socials/FacebookIcon';
import InstagramIcon from './socials/InstagramIcon';
import TiktokIcon from './socials/TiktokIcon';
import StarIcon from './StarIcon';
import SubCategoriesIcon from './SubCategoriesIcon';
import SubtractIcon from './SubtractIcon';
import SuccessIcon from './SuccessIcon';
import ThreeDotsHorizontalIcon from './ThreeDotsHorizontalIcon';
import TrashIcon from './TrashIcon';
import UndoIcon from './UndoIcon';
import UploadIcon from './UploadIcon';
import UserIcon from './UserIcon';
import UsersIcon from './UsersIcon';
import WalletIcon from './WalletIcon';
import WarningIcon from './WarningIcon';

interface IconProps extends IconDefaultProps {
  iconName: IconNameValue;
}

const iconMapping = {
  account: AccountIcon,
  add: AddIcon,
  animatedDeleteIcon: AnimatedDeleteIcon,
  arrowDown: ArrowDownIcon,
  clockDown: ClockDownIcon,
  arrowUp: ArrowUpIcon,
  clockUp: ClockUpIcon,
  auth: AuthIcon,
  basket: BasketIcon,
  calendar: CalendarIcon,
  categories: CategoriesIcon,
  check: CheckIcon,
  chevronDown: ChevronDownIcon,
  chevronLeft: ChevronLeftIcon,
  chevronRight: ChevronRightIcon,
  chevronsLeft: ChevronsLeftIcon,
  chevronsRight: ChevronsRightIcon,
  circleChevronRight: CircleChevronRightIcon,
  circlePause: CirclePauseIcon,
  clearFilter: ClearFilterIcon,
  close: CloseIcon,
  dashboard: DashboardIcon,
  deliver: DeliverIcon,
  discount: DiscountIcon,
  dublicate: DublicateIcon,
  error: ErrorIcon,
  eye: EyeIcon,
  eyeOff: EyeOffIcon,
  facebook: FacebookIcon,
  filter: FilterIcon,
  grid: GridIcon,
  gridLarge: GridLargeIcon,
  gridSmall: GridSmallIcon,
  halfStar: HalfStarIcon,
  heart: HeartIcon,
  home: HomeIcon,
  image: ImageIcon,
  info: InfoIcon,
  instagram: InstagramIcon,
  kid: KidIcon,
  language: LanguageIcon,
  layoutGrid: LayoutGridIcon,
  layoutList: LayoutListIcon,
  lock: LockIcon,
  login: LoginIcon,
  logo: LogoIcon,
  logout: LogoutIcon,
  man: ManIcon,
  mastercard: MastercardIcon,
  menuDotsHorizontal: ThreeDotsHorizontalIcon,
  mobilePay: MobilePayIcon,
  more: MoreIcon,
  newOrders: NewOrdersIcon,
  orders: OrdersIcon,
  outOfStock: OutOfStockIcon,
  packageOpen: PackageOpenIcon,
  payPal: PayPalIcon,
  pencil: PencilIcon,
  products: ProductsIcon,
  publish: PublishIcon,
  refresh: RefreshIcon,
  revenue: RevenueIcon,
  search: SearchIcon,
  settings: SettingIcon,
  shoppingBag: ShoppingBagIcon,
  star: StarIcon,
  subCategories: SubCategoriesIcon,
  subtract: SubtractIcon,
  success: SuccessIcon,
  tiktok: TiktokIcon,
  trash: TrashIcon,
  undo: UndoIcon,
  upload: UploadIcon,
  user: UserIcon,
  visa: VisaIcon,
  wallet: WalletIcon,
  users: UsersIcon,
  warning: WarningIcon,
  woman: WomanIcon,
} satisfies Record<string, React.ComponentType<IconDefaultProps>>;

export interface IconDefaultProps {
  ariaHidden?: boolean;
  className?: string;
  desc?: string;
  fill?: string;
  focusable?: boolean;
  height?: string;
  role?: 'img';
  size?: string;
  title?: string;
  width?: string;
}

const Icon = ({
  iconName,
  size = '1.5em',
  className = '',
  ariaHidden = true,
  title,
  fill,
  role,
  desc,
  width,
  height,
  focusable = false,
}: IconProps) => {
  const IconComponent = iconMapping[iconName];

  return (
    <IconComponent
      size={size}
      className={className}
      focusable={focusable}
      ariaHidden={ariaHidden}
      fill={fill}
      width={width}
      height={height}
      title={title}
      role={role}
      desc={desc}
    />
  );
};

export default Icon;
