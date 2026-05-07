import type { Component, Content } from '@enonic-types/core';

import { getComponentOrThrow } from './getComponentOrThrow';
import { getContentOrThrow } from './getContentOrThrow';
import { getSiteConfigOrThrow } from './getSiteConfigOrThrow';
import { getSiteOrThrow } from './getSiteOrThrow';


export function getPortalDataOrThrow<
  COMPONENT extends Component = Component,
  SITE_CONFIG = Record<string, unknown>,
  CONTENT extends Content = Content,
>() {
  return {
    component: getComponentOrThrow<COMPONENT>(),
    content: getContentOrThrow<CONTENT>(),
    site: getSiteOrThrow<SITE_CONFIG>(),
    siteConfig: getSiteConfigOrThrow<SITE_CONFIG>(),
  };
}
