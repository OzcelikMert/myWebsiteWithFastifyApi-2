import React from "react";
import { useAppSelector } from "@redux/hooks";
import { UrlUtil } from "@utils/url.util";
import { EndPoints } from "@constants/endPoints";
import { IPostTermPopulateService } from "types/services/postTerm.service";
import { ContentUtils } from "@utils/content.util";

type IComponentProps = {
  item: IPostTermPopulateService;
  index: number;
};

const ComponentPageBlogCategory = React.memo((props: IComponentProps) => {
  const appState = useAppSelector((state) => state.appState);
  const content = ContentUtils.getWithFallBack(props.item.contents);

  const categoryURL = UrlUtil.createHref({
    url: appState.url,
    targetPath: EndPoints.BLOGS_WITH.CATEGORY(content?.url),
  });

  return (
    <a href={categoryURL} className="btn btn-light">
      {" "}
      <span>{content?.title}</span>
    </a>
  );
});

export default ComponentPageBlogCategory;
