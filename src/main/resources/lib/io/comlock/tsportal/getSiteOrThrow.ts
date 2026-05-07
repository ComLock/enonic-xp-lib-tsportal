import { get as getContext } from '/lib/xp/context';
import type { Site } from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';
import { getSiteOrNull } from './getSiteOrNull';


export function getSiteOrThrow<SITE_CONFIG>({
  context = getContext()
}: {
  context?: ContextWithFakeAttributes;
} = {}): Site<SITE_CONFIG> {
  const site = getSiteOrNull<SITE_CONFIG>({ context });

  // TODO Use caller?
  if (!site) throw new Error('site not in context.attributes and getSite returned null!');

  return site;
}
