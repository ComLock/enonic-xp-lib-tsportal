import { get as getContent, Content } from '/lib/xp/content';
import { includes as stringIncludes } from '@enonic/js-utils/string/includes';
import { startsWith } from '@enonic/js-utils/string/startsWith';

import { fakeAttachmentUrl } from './fakeAttachmentUrl';
import { fakeImageUrl } from './fakeImageUrl';
import { fakePageUrl } from './fakePageUrl';

interface ProcessHtmlParams {
  value: string;
  // You can add more options later (type: 'absolute' | 'relative', etc.)
}

interface ProcessHtmlOptions {
  absoluteUrls?: boolean;
}

const TRACE = false;

/**
 * Custom re-implementation of portal.processHtml() using content.get + portal.url helpers
 * This function is used in ../getProcessedHtml when running in fake context,
 * and should probably never be used for anything else.
 */
export function fakeProcessHtml(params: ProcessHtmlParams, opts: ProcessHtmlOptions = {}): string {
  const { value } = params;
  if (!value || typeof value !== 'string') {
    return value;
  }

  const absolute = opts.absoluteUrls ?? false;

  // -------------------------------------------------------------------------
  // 1. Process content links: <a href="content://..." data-content="..." ...>
  // -------------------------------------------------------------------------
  let html = value.replace(
    /(<a[^>]*?)(?:href="content:\/\/([^"]+?)"|data-content="([^"]+?)")([^>]*?>)/gi,
    (match: string, before: string, hrefIdOrPath: string | undefined, dataContent: string | undefined, after: string) => {
      const idOrPath = hrefIdOrPath || dataContent;
      if (!idOrPath) return match;

      try {
        const target = getContent({ key: idOrPath });
        if (!target) return match;

        const url = fakePageUrl({
          id: target._id,
          type: absolute ? 'absolute' : undefined
        });

        return `${before}href="${url}"${after}`;
      } catch (err) {
        log.warning(`Failed to resolve content link: ${idOrPath}`, err);
        return match;
      }
    }
  );

  // -------------------------------------------------------------------------
  // 2. Process inline images: <img src="image://..." data-src="..." ...>
  // -------------------------------------------------------------------------
  html = html.replace(
    /(<img[^>]*?)(?:src="image:\/\/([^"]+?)"|data-src="([^"]+?)"|data-image="([^"]+?)")([^>]*?\/?>)/gi,
    (match: string, before: string, srcRef: string | undefined, dataSrc: string | undefined, dataImage: string | undefined, after: string) => {
      const ref = srcRef || dataSrc || dataImage;
      if (!ref) return match;

      try {
        let imageContent: Content | null = null;

        // Try to resolve as content key (most common case)
        imageContent = getContent({ key: ref });

        // Fallback: maybe it's already media://uuid or media inline ref
        if (!imageContent && startsWith(ref, 'media://')) {
          const mediaKey = ref.replace(/^media:\/\//, '');
          imageContent = getContent({ key: mediaKey });
        }

        if (!imageContent || imageContent.type !== 'media:image') {
          return match; // leave unchanged
        }

        const url = fakeImageUrl({
          id: imageContent._id,
          // You can add scale, format, quality, etc. here
          scale: 'block(800,600)', // ← example – customize per use-case
          type: absolute ? 'absolute' : undefined
        });

        return `${before}src="${url}"${after}`;
      } catch (err) {
        log.warning(`Failed to resolve image: ${ref}`, err);
        return match;
      }
    }
  );

  // -------------------------------------------------------------------------
  // 3. Process attachment links: <a href="attachment://..." ...>
  //    Also handles media:// fallback if needed
  // -------------------------------------------------------------------------
  html = html.replace(
    /(<a[^>]*?)(?:href="attachment:\/\/([^"]+?)"|href="media:\/\/([^"]+?)")([^>]*?>)/gi,
    (
      match: string,
      before: string,
      attachRef: string | undefined,
      mediaRef: string | undefined,
      after: string
    ) => {
      if (TRACE) log.info(
        'match:%s before:%s attachRef:%s mediaRef:%s after:%s',
        match, before, attachRef, mediaRef, after
      );
      const ref = attachRef || mediaRef;
      if (!ref) return match;

      try {
        let isInline: boolean = false;
        let content: Content | null = null;
        let attachmentName: string | undefined;

        // Case 1: attachment://<content-key-or-path>/<filename>
        if (attachRef && stringIncludes(attachRef, '/')) {
          const [keyOrPath, name] = attachRef.split('/', 2);
          attachmentName = name;
          content = getContent({ key: keyOrPath });
        }
        // Case 2: attachment://<content-key-or-path>  (no filename → use first/default attachment)
        else if (attachRef) {
          content = getContent({ key: attachRef });
          // We'll use the first attachment if name not specified
        }
        // Case 3: media://<binary-ref>  (rare, but supported in some cases)
        else if (mediaRef) {
          // media:// usually points directly to binary — try to find owning content
          // This is trickier — in practice often same as attachment://<id>
          if (startsWith(mediaRef, 'inline/')) {
            isInline = true;
          }
          content = getContent({ key: mediaRef.replace(/^inline\//, '') });
        }

        if (!content) {
          log.warning(`Attachment target not found for ref: ${ref}`);
          return match;
        }

        // Ensure it has attachments
        if (!content.attachments || Object.keys(content.attachments).length === 0) {
          return match;
        }

        // Determine which attachment to link
        let targetName = attachmentName;

        // If no specific name given, use first attachment (common default behavior)
        if (!targetName) {
          targetName = Object.keys(content.attachments)[0];
        }

        // Verify the named attachment actually exists
        if (!content.attachments[targetName]) {
          log.warning(`Attachment "${targetName}" not found on content ${content._id}`);
          return match;
        }

        const url = fakeAttachmentUrl({
          id: content._id,
          isInline,
          name: targetName,
          path: content._path,
          // Optional: add download=true if you want force-download instead of inline
          // params: { download: 'true' },
          type: absolute ? 'absolute' : undefined
        });

        return `${before}href="${url}"${after}`;
      } catch (err) {
        log.warning(`Failed to resolve attachment link: ${ref}`, err);
        return match;
      }
    }
  );

  // -------------------------------------------------------------------------
  // 4. Basic macro processing
  // -------------------------------------------------------------------------
  // Most projects still call the real processHtml for macros:

  // Naive macro replacement without 's' flag
  html = html.replace(
    /$$ {3}([a-zA-Z0-9_-]+)([^   $$]*?)\]([\s\S]*?)$$ {3}\/\1 {3}$$/g,
    (_match: string, name: string, _attrs: string, body: string) => {
      if (TRACE) log.info(
        'match:%s name:%s _attrs:%s mediaRef:%s body:%s',
        _match, name, _attrs, body,
      );
      // attrs might need trimming / parsing
      return `<editor-macro data-macro-name="${name}" data-macro-ref="custom">${body}</editor-macro>`;
    }
  );

  return html;
}
