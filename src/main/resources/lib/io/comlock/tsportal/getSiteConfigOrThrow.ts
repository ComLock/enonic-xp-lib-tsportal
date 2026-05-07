import { get as getContext } from '/lib/xp/context';

import type { ContextWithFakeAttributes } from './types';
import { getSiteConfigOrNull } from './getSiteConfigOrNull';

export function getSiteConfigOrThrow<SITE_CONFIG>({
  context = getContext()
}: {
  context?: ContextWithFakeAttributes;
} = {}): NonNullable<SITE_CONFIG> {
  const siteConfig = getSiteConfigOrNull<SITE_CONFIG>({ context });

  // TODO Use caller?
  if (!siteConfig) {
    throw new Error('siteConfig not in context.attributes and getSiteConfig returned null!');
  }

  return siteConfig;
}
