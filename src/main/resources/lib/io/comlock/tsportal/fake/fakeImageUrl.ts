import { get as getContext } from '/lib/xp/context';
import type { ImageUrlParams } from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from '../types';
import { urlParamsToQueryString } from '../urlParamsToQueryString';

export type FakeImageUrlFunction = (imageUrlParams: ImageUrlParams) => string;

// This function is used in ../getImageUrl when running in fake context,
// and should probably never be used for anything else.
export function fakeImageUrl(imageUrlParams: ImageUrlParams): string {
  const { attributes } = getContext() as ContextWithFakeAttributes;
  const baseUri = attributes.baseUri as string;
  const {
    background,
    filter,
    format,
    id,
    params,
    path,
    quality,
    scale,
    server,
    type,
  } = imageUrlParams;
  // TODO a lot
  return `${type === 'absolute' ? baseUri : ''}/_/image/${background}/${filter}/${format}/${id}/${path}/${quality}/${scale}/${server}/${urlParamsToQueryString(params)}`;
}
