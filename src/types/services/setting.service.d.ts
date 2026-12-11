import {
  ISettingModel,
  ISettingSeoContentModel,
} from '../models/setting.model';
import { SettingProjectionKeys } from '@constants/settingProjections';

export type ISettingGetResultService = {
  seoContentAlternates?: ISettingSeoContentAlternateService[];
} & ISettingModel;

export type ISettingGetParamService = {
  langId?: string;
  projection?: SettingProjectionKeys;
};
