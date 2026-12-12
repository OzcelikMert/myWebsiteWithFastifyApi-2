import { ArrayLibrary } from "@library/variable/array";
import { SocialMediaKey } from "@constants/socialMediaKeys";
import { IComponentElementContentModel } from "types/models/component.model";
import { IComponentGetResultService } from "types/services/component.service";
import { ISettingGetResultService } from "types/services/setting.service";
import { ContentUtils } from "@utils/content.util";

const getComponentElementContents = (component: IComponentGetResultService) => {
  return (key: string): IComponentElementContentModel | undefined =>
    component &&
    ContentUtils.getWithFallBack(ArrayLibrary.findSingle(component.elements, "key", key)?.contents);
};

const getSocialMediaURL = (socialMedia: ISettingGetResultService["socialMedia"]) => {
  return (key: SocialMediaKey): string | undefined =>
    socialMedia && ArrayLibrary.findSingle(socialMedia, "key", key)?.url;
};

export const HelperUtil = {
  getComponentElementContents: getComponentElementContents,
  getSocialMediaURL: getSocialMediaURL,
};
