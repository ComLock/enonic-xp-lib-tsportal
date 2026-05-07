import { get as getContext } from '/lib/xp/context';
import {
  type Content,
  getContent,
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';


export function getContentOrThrow<CONTENT extends Content = Content>({
  context = getContext()
}: {
  context?: ContextWithFakeAttributes;
} = {}): CONTENT {
  const content = context.attributes.content
    && (JSON.parse(context.attributes.content) as CONTENT)
    || getContent<Content>();

  // TODO Use caller?
  if (!content) throw new Error('content not in context.attributes and getContent returned null!');

  return content as CONTENT;
}
