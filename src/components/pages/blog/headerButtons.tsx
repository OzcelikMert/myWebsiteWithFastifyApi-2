import React from 'react';

type IComponentProps = {
  views: number;
  onClickShare: () => void;
};

const ComponentPageBlogHeaderButtons = React.memo((props: IComponentProps) => {
  return (
    <div className="align-center fs-5">
      <span className="text-light mt-1 mx-4">
        {props.views || 1} <i className="text-primary mdi mdi-eye fs-4"></i>
      </span>
      <span
        className="text-light mt-1 mx-4"
        role="button"
        onClick={() => props.onClickShare()}
      >
        <i className="text-warning mdi mdi-share-variant fs-4"></i>
      </span>
    </div>
  );
});

export default ComponentPageBlogHeaderButtons;
