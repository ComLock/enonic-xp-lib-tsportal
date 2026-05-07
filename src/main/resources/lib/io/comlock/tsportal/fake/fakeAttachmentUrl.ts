import { get as getContext } from '/lib/xp/context';
import type { AttachmentUrlParams } from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from '../types';
import { urlParamsToQueryString } from '../urlParamsToQueryString';

export interface FakeAttachmentUrlParams extends AttachmentUrlParams {
  isInline?: boolean;
}

export type FakeAttachmentUrlFunction = (attachmentUrlParams: FakeAttachmentUrlParams) => string;

// This function is used in ../getAttachmentUrl when running in fake context,
// and should probably never be used for anything else.
export function fakeAttachmentUrl(attachmentUrlParams: FakeAttachmentUrlParams): string {
  const { attributes } = getContext() as ContextWithFakeAttributes;
  const baseUri = attributes.baseUri as string;
  const {
    // download, // TODO
    id: contentId,
    isInline,
    // label, // TODO
    name: attachmentName,
    params,
    path: contentPath,
    type,
  } = attachmentUrlParams;
  // TODO Fingerprint
  return `${type === 'absolute' ? baseUri : ''}${contentPath}/_/attachment${isInline ? '/inline' : ''}/${contentId}/${attachmentName}${urlParamsToQueryString(params)}`;
}
