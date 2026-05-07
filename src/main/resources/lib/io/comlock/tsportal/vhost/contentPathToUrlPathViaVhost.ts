import { VirtualHost } from "@enonic-types/lib-vhost";

export function contentPathToUrlPathViaVhost({
  contentPath,
  vhost,
}: {
  contentPath: string;
  vhost: VirtualHost;
}) {
  const {
    source,
    target,
  } = vhost;
  const siteContentPath = `/${target.split('/').slice(4).join('/')}`;
  const relativeToSite = contentPath.replace(siteContentPath, '');
  return `${source}${relativeToSite}`.replace('//', '/');
}
