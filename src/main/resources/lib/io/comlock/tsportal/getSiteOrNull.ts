import { get as getContext } from '/lib/xp/context';
import {
  type Site,
  getSite,
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';


export function getSiteOrNull<SITE_CONFIG>({
  context = getContext()
}: {
  context?: ContextWithFakeAttributes;
} = {}): Site<SITE_CONFIG> | null {
  const site = context.attributes.site
    && (JSON.parse(context.attributes.site) as Site<SITE_CONFIG>)
    || getSite<SITE_CONFIG>();

  return site;
}
