import { get as getContext } from '/lib/xp/context';
import {
  type Component,
  getComponent as xpPortalGetComponent,
} from '/lib/xp/portal';

import type { ContextWithFakeAttributes } from './types';


export function getComponentOrNull<COMPONENT extends Component = Component>({
  context = getContext()
}: {
  context?: ContextWithFakeAttributes;
} = {}): COMPONENT | null {
  return context.attributes.component
    && (JSON.parse(context.attributes.component) as COMPONENT)
    || xpPortalGetComponent<Component>() as COMPONENT | null;
}
