import { ArrayLibrary } from '@library/variable/array';
import React from 'react';
import { Html, Head, Main, NextScript } from 'next/document';
import { LanguageUtil } from '@utils/language.util';
import { IRootState } from '@redux/store';

export default function HTMLDocument({ ...props }: any) {
  let langCode = 'en_US';
  const initialState = props.__NEXT_DATA__.props.initialState as IRootState;

  if (initialState) {
    const appState = initialState.appState;
    const language = ArrayLibrary.findSingle(appState.languages, 
      '_id',
      appState.selectedLangId
    );
    if (language) {
      langCode = LanguageUtil.getCode(language, '_', true);
    }
  }

  return (
    <Html lang={langCode}>
      <Head />
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
