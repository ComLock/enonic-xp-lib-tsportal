import type { Request } from '@enonic-types/core';
import type { Context } from '@enonic-types/lib-context';

// Even though the ContextAttributes says it supports Record<string, unknown>
// in reality such objects randomly dissappear from the context.
// To be safe I'm only accepting string | number | boolean.
// Which means if you want to provide objects via context attributes, they must be
// JSON.stringifyed before adding and JSON.parsed when accessing.
export type ContextAttributesWithoutNesting = Record<string, number | string | boolean>

export type ContextWithAttributes<
  ATTRIBUTES extends ContextAttributesWithoutNesting = ContextAttributesWithoutNesting
> = Omit<Context, 'attributes'> & {
  attributes: ATTRIBUTES;
}

// Must be type, not interface, so it's assignable to ContextAttributesWithoutNesting.
export type FakeAttributes = {
  component?: string; // PageComponent | LayoutComponent | PartComponent;
  content?: string; // Content;
  site?: string; // Site<SiteConfig>;
  siteConfig?: string; // SiteConfig;
  vhost?: string; // VirtualHost;

  baseUri?: string;
  url?: string; // Request.url;
  urlPath?: string; // Request.path;

  useFakeAssetUrl?: boolean;
  useFakeAttachmentUrl?: boolean;
  useFakeImageUrl?: boolean;
  useFakePageUrl?: boolean;
  useFakeProcessHtml?: boolean;
  useFakeServiceUrl?: boolean;
};

export type ContextWithFakeAttributes = ContextWithAttributes<FakeAttributes>;

export interface MacroContext<
  MACRO_PARAMS extends Record<string, string> = Record<string, string>
> {
  name: string; // A string containing the macro name.
  body: string; // A string containing the body of the macro instruction.

  // An object with key-value pairs containing the macro parameters.
  // The values are the strings from the macro instruction attributes.
  params: MACRO_PARAMS;

  // A string with the HTML document that contains the current macro.
  // The document contains the raw source HTML,
  // before any macro instructions have been executed,
  // and before image or content URLs have been resolved.
  // The document is only an input parameter to the macro, it cannot be modified.
  document: string;

  request: Request; // The request object.
}
