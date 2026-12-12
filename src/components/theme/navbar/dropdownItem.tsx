import React from "react";
import { INavigationGetResultService } from "types/services/navigation.service";
import { NavDropdown } from "react-bootstrap";
import { UrlUtil } from "@utils/url.util";
import { useAppSelector } from "@redux/hooks";
import { ContentUtils } from "@utils/content.util";

type IComponentProps = {
  item: INavigationGetResultService;
  index: number;
};

const ComponentThemeNavbarDropdownItem = React.memo((props: IComponentProps) => {
  const appState = useAppSelector((state) => state.appState);
  const content = ContentUtils.getWithFallBack(props.item.contents);

  return (
    <NavDropdown.Item
      href={UrlUtil.createHref({
        url: appState.url,
        targetPath: content?.url,
      })}
    >
      {content?.title}
    </NavDropdown.Item>
  );
});

export default ComponentThemeNavbarDropdownItem;
