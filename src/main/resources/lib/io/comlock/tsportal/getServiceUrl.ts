import { get as getContext } from '/lib/xp/context';
import {
  type ServiceUrlParams,
  serviceUrl as portalServiceUrl
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';
import { fakeServiceUrl } from './fake/fakeServiceUrl';
import { toStr } from '@enonic/js-utils/value/toStr';

const TRACE = false;

export function getServiceUrl(serviceUrlParams: ServiceUrlParams): string {
  const context = getContext() as ContextWithFakeAttributes;
  const serviceUrl = context.attributes.useFakeServiceUrl
    ? fakeServiceUrl
    : portalServiceUrl;
  if (TRACE) log.info('getServiceUrl: serviceUrlParams:%s', toStr(serviceUrlParams), serviceUrl(serviceUrlParams));
  return serviceUrl(serviceUrlParams);
}
