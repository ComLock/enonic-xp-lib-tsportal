import { get as getContext } from '/lib/xp/context';
import {
  type Component,
  getComponent,
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';


export function getComponentOrThrow<COMPONENT extends Component = Component>({
  context = getContext()
}: {
  context?: ContextWithFakeAttributes;
} = {}): COMPONENT {
  const component = context.attributes.component
    && (JSON.parse(context.attributes.component) as COMPONENT)
    || getComponent<Component>();

  // TODO Use caller?
  if (!component) throw new Error('component not in context.attributes and getComponent returned null!');

  return component as COMPONENT;
}
