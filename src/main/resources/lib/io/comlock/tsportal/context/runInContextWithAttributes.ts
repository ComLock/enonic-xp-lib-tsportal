import { toStr } from '@enonic/js-utils/value/toStr';
import {
  get as getContext,
  run
} from '/lib/xp/context';
import { getCallerInfo } from './getCallerInfo';
import { ContextAttributesWithoutNesting } from '../types';
const TRACE = false;

export function runInContextWithAttributes<
  ATTRIBUTES extends ContextAttributesWithoutNesting,
  T
>(
  attributes: ATTRIBUTES,
  fn: () => T
): T {
  const caller = getCallerInfo(); // skip logInfo + getCallerInfo

  const prefix = caller
    ? `[${caller.file?.split('/').pop() || '??'}:${caller.line} ${caller.func}]`
    : '[??]';

  const context = getContext();
  if (TRACE) log.info('runInContextWithAttributes context: %s', toStr(context));
  for (const attributeKey in attributes) {
    if (TRACE) log.info('runInContextWithAttributes adding attributeKey:%s', toStr(attributeKey));
    context.attributes[attributeKey] = attributes[attributeKey];
  }
  if (TRACE) log.info('runInContextWithAttributes contextWithAttributes: %s', toStr(context));
  if (TRACE) log.info('runInContextWithAttributes %s attributeKeys: %s', prefix, toStr(Object.keys(context.attributes)));
  return run(context, fn);
}
