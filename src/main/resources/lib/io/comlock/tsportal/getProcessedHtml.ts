import { get as getContext } from '/lib/xp/context';
import {
  type ProcessHtmlParams,
  processHtml as portalProcessHtml
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';
import { fakeProcessHtml } from './fake/fakeProcessHtml';

export function getProcessedHtml(processHtmlParams: ProcessHtmlParams): string {
  const context = getContext() as ContextWithFakeAttributes;
  const processHtml = context.attributes.useFakeProcessHtml
    ? fakeProcessHtml
    : portalProcessHtml;
  return processHtml(processHtmlParams);
}
