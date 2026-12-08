import React, { JSX, useEffect } from 'react';
import ProviderNoFound from '@components/providers/noFound';
import ComponentHead from '@components/head';
import ComponentThemeSubscribe from '@components/theme/subscribe';
import { ComponentKey } from '@constants/componentKeys';
import ComponentThemeFooter from '@components/theme/footer';
import ComponentThemeNavbar from '@components/theme/navbar';
import ComponentThemeHeader from '@components/theme/header';
import { useAppSelector } from '@redux/hooks';
import { ViewService } from '@services/view.service';
import { ArrayLibrary } from '@library/variable/array';

type IComponentProps = {
  children: React.ReactNode;
  pageTitle?: string;
  headerBgImage?: string;
  headerContent?: string;
  headerButtons?: JSX.Element;
};

export default function ComponentAppLayout({
  children,
  pageTitle,
  headerBgImage,
  headerContent,
  headerButtons,
}: IComponentProps) {
  const pageState = useAppSelector((state) => state.pageState);

  useEffect(() => {
    const ws = ViewService.webSocketVisitorCount();
    return () => ws.close();
  }, []);

  const subscribeComponent = pageState.publicComponents && ArrayLibrary.findSingle(pageState.publicComponents,
    'key',
    ComponentKey.Subscribe
  );
  const footerComponent = pageState.publicComponents && ArrayLibrary.findSingle(pageState.publicComponents,
    'key',
    ComponentKey.Footer
  );
  const navbarComponent = pageState.publicComponents && ArrayLibrary.findSingle(pageState.publicComponents,
    'key',
    ComponentKey.Navbar
  );
  const videoHeaderComponent = pageState.publicComponents && ArrayLibrary.findSingle(pageState.publicComponents,
    'key',
    ComponentKey.Header
  );

  return (
    <div>
      <ComponentHead key={'componentHead'} title={pageTitle} />
      {navbarComponent ? (
        <ComponentThemeNavbar component={navbarComponent} />
      ) : null}
      <div className="container-fluid main-section" id="main-section">
        <div className="page-content">
          {videoHeaderComponent ? (
            <ComponentThemeHeader
              component={videoHeaderComponent}
              title={pageTitle}
              backgroundImage={headerBgImage}
              content={headerContent}
              buttons={headerButtons}
            />
          ) : null}
          <ProviderNoFound>{children}</ProviderNoFound>
        </div>
        {subscribeComponent ? (
          <ComponentThemeSubscribe component={subscribeComponent} />
        ) : null}
        {footerComponent ? (
          <ComponentThemeFooter component={footerComponent} />
        ) : null}
      </div>
    </div>
  );
}
