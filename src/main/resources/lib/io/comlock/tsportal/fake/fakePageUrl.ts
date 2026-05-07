import { VirtualHost } from '@enonic-types/lib-vhost';
import { toStr } from '@enonic/js-utils/value/toStr';

import { get as getContentByKey } from '/lib/xp/content';
import { get as getContext } from '/lib/xp/context';
import type { PageUrlParams } from '/lib/xp/portal';

import { ContentNotFoundException } from '../exceptions/ContentNotFoundException';
import { contentPathToUrlPathViaVhost } from '../vhost/contentPathToUrlPathViaVhost';

import type { ContextWithFakeAttributes } from '../types';
import { urlParamsToQueryString } from '../urlParamsToQueryString';

export type FakePageUrlFunction = (pageUrlParams: PageUrlParams) => string;

const TRACE = false;

// This function is used in ../getPageUrl when running in fake context,
// and should probably never be used for anything else.
export function fakePageUrl(pageUrlParams: PageUrlParams): string {
  const {
    id: contentId,
    path: contentPath,
    params,
    type
  } = pageUrlParams;
  const key = contentId || contentPath;
  if (!key) {
    throw new Error(`fakePageUrl: Both id:${contentId} and path:${contentPath} are Falsy!`);
  }

  const { attributes } = getContext() as ContextWithFakeAttributes;
  const baseUri = attributes.baseUri as string;
  const currentContentUrl = attributes.url as string;

  const pageUrlContent = getContentByKey({ key });
  if (!pageUrlContent) {
    throw new ContentNotFoundException({
      key,
      message: `${currentContentUrl} fakePageUrl: Unable to get content with key:${key}!`,
      url: currentContentUrl
    });
  }
  const { _path: pageUrlContentPath } = pageUrlContent;
  const urlPath = contentPathToUrlPathViaVhost({
    contentPath: pageUrlContentPath,
    vhost: JSON.parse(attributes.vhost as string) as VirtualHost,
  });
  const pageUrl = `${type === 'absolute' ? baseUri : ''}${urlPath}${urlParamsToQueryString(params)}`;
  if (TRACE) {
    log.info(
      'fakePageUrl: pageUrlParams:%s pageUrl:%s',
      toStr(pageUrlParams),
      pageUrl
    );
  }
  return pageUrl;
}
