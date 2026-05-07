import { toStr } from '@enonic/js-utils/value/toStr';

import { get as getContext } from '/lib/xp/context';
import {
  type PageUrlParams,
  pageUrl as portalPageUrl
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';
import { fakePageUrl } from './fake/fakePageUrl';

const TRACE = false;

export function getPageUrl(pageUrlParams: PageUrlParams): string {
  const context = getContext() as ContextWithFakeAttributes;
  const pageUrl = context.attributes.useFakePageUrl
    ? fakePageUrl
    : portalPageUrl;
  if (TRACE) {
    log.info(
      'pageUrlParams:%s pageUrl:%s',
      toStr(pageUrlParams),
      pageUrl(pageUrlParams)
    );
  }
  return pageUrl(pageUrlParams);
}
