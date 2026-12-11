import { ArrayLibrary } from '@library/variable/array';
import { SocialMediaKey } from '@constants/socialMediaKeys';
import { IComponentElementContentModel } from 'types/models/component.model';
import { IComponentGetResultService } from 'types/services/component.service';
import { ISettingGetResultService } from 'types/services/setting.service';

const getComponentElementContents = (component: IComponentGetResultService) => {
  return (key: string): IComponentElementContentModel | undefined =>
    component &&
    ArrayLibrary.findSingle(component.elements, 'key', key)?.contents[0];
};

const getSocialMediaURL = (
  socialMedia: ISettingGetResultService['socialMedia']
) => {
  return (key: SocialMediaKey): string | undefined =>
    socialMedia && ArrayLibrary.findSingle(socialMedia, 'key', key)?.url;
};

export const HelperUtil = {
  getComponentElementContents: getComponentElementContents,
  getSocialMediaURL: getSocialMediaURL,
};
