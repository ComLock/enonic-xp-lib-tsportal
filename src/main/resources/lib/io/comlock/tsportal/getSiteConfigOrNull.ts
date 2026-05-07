import { get as getContext } from '/lib/xp/context';
import { getSiteConfig } from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';


export function getSiteConfigOrNull<SITE_CONFIG>({
  context = getContext()
}: {
  context?: ContextWithFakeAttributes;
} = {}): SITE_CONFIG | null {
  const siteConfig = context.attributes.siteConfig
    && JSON.parse(context.attributes.siteConfig) as SITE_CONFIG | undefined
    || getSiteConfig<SITE_CONFIG>();

  return siteConfig;
}
