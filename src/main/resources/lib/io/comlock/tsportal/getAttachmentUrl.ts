import { get as getContext } from '/lib/xp/context';
import {
  type AttachmentUrlParams,
  attachmentUrl as portalAttachmentUrl
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';
import { fakeAttachmentUrl } from './fake/fakeAttachmentUrl';
import { toStr } from '@enonic/js-utils/value/toStr';

const TRACE = false;

export function getAttachmentUrl(attachmentUrlParams: AttachmentUrlParams): string {
  const context = getContext() as ContextWithFakeAttributes;
  const attachmentUrl = context.attributes.useFakeAttachmentUrl
    ? fakeAttachmentUrl
    : portalAttachmentUrl;
  if (TRACE) {
    log.info(
      'attachmentUrlParams:%s attachmentUrl:%s',
      toStr(attachmentUrlParams),
      attachmentUrl(attachmentUrlParams)
    );
  }
  return attachmentUrl(attachmentUrlParams);
}
