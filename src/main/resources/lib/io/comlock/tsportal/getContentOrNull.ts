import { get as getContext } from '/lib/xp/context';
import {
  type Content,
  getContent as xpPortalGetContent,
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';


export function getContentOrNull<CONTENT extends Content = Content>({
  context = getContext()
}: {
  context?: ContextWithFakeAttributes;
} = {}): CONTENT | null {
  return context.attributes.content
    && (JSON.parse(context.attributes.content) as CONTENT)
    || xpPortalGetContent<Content>() as CONTENT | null;
}
