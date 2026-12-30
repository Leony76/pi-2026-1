import Lock from './lock.svg';
import Mail from './mail.svg';
import MedRoomBrand from './check_in_med_logo_and_motto.webp';
import MedRoomBrandFromLoadingScreen from './check_in_med_logo_and_motto_loading.webp';
import OpenedEye from './opened_eye.svg';
import PaperRoll from './paper_roll.svg';
import Register from './register.svg';
import SignIn from './signin.svg';
import Suitcase from './suitcase.svg';
import Tag from './tag.svg';
import ClosedEye from './closed_eye.svg';
import Send from './send.svg';
import Check from './check.svg';
import UnfilledCheck from './unfilled_check.svg';
import LockReset from './lock_reset.svg';
import People from './people.svg';
import Schedule from './schedule.svg';
import Person from './person.svg';
import Home from './home.svg';
import KeyCard from './key_card.svg';
import Money from './money.svg';
import CreditCard from './credit_card.svg';
import Pix from './pix.svg';
import NewPerson from './new_person.svg'
import Cash from './cash.svg';
import Phone from './phone.svg';
import Lupe from './lupe.svg';
import Bell from './bell.svg';
import Logout from './logout.svg';
import Edit from './edit.svg';
import Customers from './customers.svg';
import Dashboard from './dashboard.svg';
import Room from './room.svg';
import Values from './values.svg';
import New from './new.svg';
import Stairs from './stairs.svg';
import AirConditioning from './air_conditioning.svg';
import Bed from './bed.svg';
import ChairWithWheels from './chair_with_wheels.svg';
import Couch from './couch.svg';
import Description from './description.svg';
import Gabinet from './gabinet.svg';
import Illumination from './illumination.svg';
import MedicalEquipament from './medical_equipament.svg';
import Mirror from './mirror.svg';
import Monitor from './monitor.svg';
import PlantsVsZombies from './plants_vs_zombies.svg';
import PlantsVsZombiesBlue from './plants_vs_zombies_blue.svg';
import RightArrow from './right_arrow.svg';
import Rule from './rule.svg';
import Sink from './sink.svg';
import TV from './tv.svg';
import XCircle from './x_circle.svg';
import Misc from './misc.svg';

import { FC } from "react";
import { SvgProps } from "react-native-svg";
import { ImageSourcePropType } from 'react-native';

export const Icons = {
  lock           : Lock,
  mail           : Mail,
  medRoom_logo   : MedRoomBrand,
  medRoom_logo_from_loading_screen : MedRoomBrandFromLoadingScreen,
  opened_eye     : OpenedEye,
  paper_roll     : PaperRoll,
  register       : Register,
  signin         : SignIn,
  suitcase       : Suitcase,
  tag            : Tag,
  closed_eye     : ClosedEye,
  send           : Send,
  check          : Check, 
  unfilled_check : UnfilledCheck,
  lock_reset     : LockReset,
  people         : People,
  home           : Home,
  schedule       : Schedule,
  person         : Person,
  key_card       : KeyCard,
  pix            : Pix,
  credit_card    : CreditCard,
  money          : Money,  
  cash           : Cash,
  new_person     : NewPerson,
  phone          : Phone,
  lupe           : Lupe,
  bell           : Bell,
  logout         : Logout,
  edit           : Edit,
  customers      : Customers,
  dashboard      : Dashboard,
  room           : Room,
  values         : Values,
  new            : New,
  stairs         : Stairs,
  air_conditioning  : AirConditioning,
  bed            : Bed,
  chair_with_wheels : ChairWithWheels,
  couch          : Couch,
  description    : Description,
  gabinet        : Gabinet,
  illumination   : Illumination,
  medical_equipment : MedicalEquipament,
  mirror         : Mirror,
  monitor        : Monitor,
  plants_vs_zombies      : PlantsVsZombies,
  plants_vs_zombies_blue : PlantsVsZombiesBlue,
  right_arrow    : RightArrow,
  rule           : Rule,
  sink           : Sink,
  tv             : TV, 
  x_circle       : XCircle,
  misc           : Misc,
} satisfies Record<string, FC<SvgProps> | ImageSourcePropType>;

export type IconName = keyof typeof Icons;