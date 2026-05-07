import { get as getContext } from '/lib/xp/context';
import {
  type ImageUrlParams,
  imageUrl as portalImageUrl
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';
import { fakeImageUrl } from './fake/fakeImageUrl';


export function getImageUrl(imageUrlParams: ImageUrlParams): string {
  const context = getContext() as ContextWithFakeAttributes;
  const imageUrl = context.attributes.useFakeImageUrl
    ? fakeImageUrl
    : portalImageUrl;
  return imageUrl(imageUrlParams);
}
