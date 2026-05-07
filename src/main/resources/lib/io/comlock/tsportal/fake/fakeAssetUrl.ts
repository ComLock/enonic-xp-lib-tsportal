import { get as getContext } from '/lib/xp/context';
import type { AssetUrlParams } from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from '../types';
import { urlParamsToQueryString } from '../urlParamsToQueryString';

export type FakeAssetUrlFunction = (assetUrlParams: AssetUrlParams) => string;

// This function is used in ../getAssetUrl when running in fake context,
// and should probably never be used for anything else.
export function fakeAssetUrl(assetUrlParams: AssetUrlParams): string {
  const { attributes } = getContext() as ContextWithFakeAttributes;
  const baseUri = attributes.baseUri as string;
  const {
    application,
    path,
    params,
    type,
  } = assetUrlParams;
  // TODO Fingerprint
  return `${type === 'absolute' ? baseUri : ''}/_/asset/${application}/${path}${urlParamsToQueryString(params)}`;
}
