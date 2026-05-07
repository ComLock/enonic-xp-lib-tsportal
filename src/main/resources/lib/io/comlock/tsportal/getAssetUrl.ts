import { get as getContext } from '/lib/xp/context';
import {
  type AssetUrlParams,
  assetUrl as portalAssetUrl
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';
import { fakeAssetUrl } from './fake/fakeAssetUrl';


export function getAssetUrl(assetUrlParams: AssetUrlParams): string {
  const context = getContext() as ContextWithFakeAttributes;
  const assetUrl = context.attributes.useFakeAssetUrl
    ? fakeAssetUrl
    : portalAssetUrl;
  return assetUrl(assetUrlParams);
}
