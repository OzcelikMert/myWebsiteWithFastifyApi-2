import React from "react";
import Image from "next/image";
import { ImageSourceUtil } from "@utils/imageSource.util";
import { useAppSelector } from "@redux/hooks";
import { UrlUtil } from "@utils/url.util";
import { EndPoints } from "@constants/endPoints";
import { DateMask } from "@library/variable/date";
import { DateLibrary } from "@library/variable/date";
import { IPostGetPrevNextResultService } from "types/services/post.service";
import { ContentUtils } from "@utils/content.util";

type IComponentProps = {
  item: IPostGetPrevNextResultService;
};

const ComponentPageBlogNextBlog = React.memo((props: IComponentProps) => {
  const appState = useAppSelector((state) => state.appState);
  const content = ContentUtils.getWithFallBack(props.item.contents);

  const blogUrl = UrlUtil.createHref({
    url: appState.url,
    targetPath: EndPoints.BLOG_WITH.URL(content?.url),
  });
  const date = new Date(props.item.updatedAt ?? "");

  return (
    <article className="next-blog" title={content?.title}>
      <div className="card">
        <div className="card-body d-flex flex-row justify-content-end">
          <div className="align-content-center me-3">
            <a href={blogUrl} className="fw-bold fs-4">
              <span>{content?.title}</span>
            </a>
            <div className="date">
              <time dateTime={DateLibrary.getStringWithMask(date, DateMask.DATE)}>
                <span>{date.toDateString()}</span>
              </time>
            </div>
          </div>
          <div className="image hover-top">
            <a href={blogUrl} className="img-link">
              <Image
                src={ImageSourceUtil.getUploadedImageSrc(content?.image)}
                alt={content?.title ?? ""}
                className="img-fluid rounded-4"
                width={150}
                height={150}
              />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
});

export default ComponentPageBlogNextBlog;
