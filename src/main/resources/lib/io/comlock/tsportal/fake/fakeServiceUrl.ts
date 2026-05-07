import type { ServiceUrlParams } from '/lib/xp/portal';
import { get as getContext } from '/lib/xp/context';

import type { ContextWithFakeAttributes } from '../types';
import { urlParamsToQueryString } from '../urlParamsToQueryString';

export type FakeServiceUrlFunction = (serviceUrlParams: ServiceUrlParams) => string;

// This function is used in ../getServiceUrl when running in fake context,
// and should probably never be used for anything else.
export function fakeServiceUrl(serviceUrlParams: ServiceUrlParams): string {
  const { attributes } = getContext() as ContextWithFakeAttributes;
  const baseUri = attributes.baseUri as string;
  const {
    application,
    service,
    params,
    type
  } = serviceUrlParams;
  return `${type === 'absolute' ? baseUri : ''}/_/service/${application}/${service}${urlParamsToQueryString(params)}`;
}
