import { type FunctionComponent, type SVGProps } from "react";

import AddSvg from "./add.svg?react";
import AppleSvg from "./Apple.svg?react";
import ArrowLeftSvg from "./arrow-left.svg?react";
import ArrowSquareLeftSvg from "./arrow-square-left.svg?react";
import ArrowSquareRightSvg from "./arrow-square-right.svg?react";
import BookSvg from "./book.svg?react";
import BriefcaseSvg from "./briefcase.svg?react";
import CalendarSvg from "./calendar.svg?react";
import CheckboxDoneSvg from "./checkbox-done.svg?react";
import CheckboxEmptySvg from "./checkbox-empty.svg?react";
import CheckboxRemoveSvg from "./checkbox-remove.svg?react";
import ChevronDownSvg from "./chevron-down.svg?react";
import ChevronRightSvg from "./chevron-right.svg?react";
import ChevronUpSvg from "./chevron-up.svg?react";
import ClockSvg from "./clock.svg?react";
import CountSvg from "./count.svg?react";
import CrossSvg from "./cross.svg?react";
import DoneSvg from "./Done.svg?react";
import EditSvg from "./edit.svg?react";
import EyeSlashSvg from "./eye-slash.svg?react";
import EyeSvg from "./eye.svg?react";
import FilterSquareSvg from "./filter-square.svg?react";
import GalleryAddSvg from "./gallery-add.svg?react";
import GalleryEditSvg from "./gallery-edit.svg?react";
import GithubSvg from "./github.svg?react";
import GlobalSvg from "./global.svg?react";
import GoogleSvg from "./google.svg?react";
import HomeSvg from "./home.svg?react";
import IdeaSvg from "./idea.svg?react";
import LifestyleSvg from "./lifestyle.svg?react";
import LikeActiveSvg from "./Like-active.svg?react";
import LikeSvg from "./like.svg?react";
import LogoutSvg from "./logout.svg?react";
import MessageTextSvg from "./message-text.svg?react";
import MoonSvg from "./moon.svg?react";
import MoreSquareSvg from "./more-square.svg?react";
import NotificationSvg from "./notification.svg?react";
import PaletteSvg from "./palette.svg?react";
import PlusCircleSvg from "./plus-circle.svg?react";
import RadiobuttonActiveSvg from "./radiobutton-active.svg?react";
import RadiobuttonEmptySvg from "./radiobutton-empty.svg?react";
import RequestSvg from "./request.svg?react";
import Scroll2Svg from "./scroll-2.svg?react";
import ScrollSvg from "./scroll.svg?react";
import SearchSvg from "./search.svg?react";
import ShareSvg from "./share.svg?react";
import SortSvg from "./sort.svg?react";
import SunSvg from "./sun.svg?react";
import UserCircleSvg from "./user-circle.svg?react";
import UserSvg from "./user.svg?react";

export type SvgComponent = FunctionComponent<SVGProps<SVGSVGElement>>;

export const iconMap = {
  add: AddSvg,
  apple: AppleSvg,
  "arrow-left": ArrowLeftSvg,
  "arrow-square-left": ArrowSquareLeftSvg,
  "arrow-square-right": ArrowSquareRightSvg,
  book: BookSvg,
  briefcase: BriefcaseSvg,
  calendar: CalendarSvg,
  "checkbox-done": CheckboxDoneSvg,
  "checkbox-empty": CheckboxEmptySvg,
  "checkbox-remove": CheckboxRemoveSvg,
  "chevron-down": ChevronDownSvg,
  "chevron-right": ChevronRightSvg,
  "chevron-up": ChevronUpSvg,
  clock: ClockSvg,
  count: CountSvg,
  cross: CrossSvg,
  done: DoneSvg,
  edit: EditSvg,
  "eye-slash": EyeSlashSvg,
  eye: EyeSvg,
  "filter-square": FilterSquareSvg,
  "gallery-add": GalleryAddSvg,
  "gallery-edit": GalleryEditSvg,
  github: GithubSvg,
  global: GlobalSvg,
  google: GoogleSvg,
  home: HomeSvg,
  idea: IdeaSvg,
  "like-active": LikeActiveSvg,
  lifestyle: LifestyleSvg,
  like: LikeSvg,
  logout: LogoutSvg,
  "message-text": MessageTextSvg,
  moon: MoonSvg,
  "more-square": MoreSquareSvg,
  notification: NotificationSvg,
  palette: PaletteSvg,
  "plus-circle": PlusCircleSvg,
  "radiobutton-active": RadiobuttonActiveSvg,
  "radiobutton-empty": RadiobuttonEmptySvg,
  request: RequestSvg,
  "scroll-2": Scroll2Svg,
  scroll: ScrollSvg,
  search: SearchSvg,
  share: ShareSvg,
  sort: SortSvg,
  sun: SunSvg,
  "user-circle": UserCircleSvg,
  user: UserSvg,
} as const satisfies Record<string, SvgComponent>;

export type IconName = keyof typeof iconMap;
