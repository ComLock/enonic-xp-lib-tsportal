import { toStr } from '@enonic/js-utils/value/toStr';
import {
  type VirtualHost,
  isEnabled,
  list,
} from '/lib/xp/vhost'

const TRACE = false;

export function getVhostFromProjectAndSitePath({
  _trace = TRACE,
  project,
  sitePath,
}: {
  _trace?: boolean;
  project: string;
  sitePath: string;
}): VirtualHost {
  if (!isEnabled()) {
    throw new Error('getVhostFromProjectAndSitePath vhost it not enabled!');
  }

  const { vhosts } = list();
  if (_trace) log.info('vhosts:%s', toStr(vhosts));

  const targetToMatch = `/site/${project}/master${sitePath}`;
  const matchingVhosts = vhosts
    .filter(({ target }) => target === targetToMatch); // TODO perhaps use startsWith

  if (matchingVhosts.length !== 1) {
    // WARNING: contentPath to url only tested when target is a "root" site.
    throw new Error(`Unable to find uniq vhost with target matching:${targetToMatch}!`);
  }
  const vhost = matchingVhosts[0];
  return vhost;
}

// Dev
// "host": "localhost",
// "source": "/helsedirektoratet",
// "target": "/site/helsedirektoratet/master/helsedirektoratet"

// Test
// host = helsedir-xptest-helsedir.enonic.cloud
// source = /
// target = /site/helsedirektoratet/master/helsedirektoratet
