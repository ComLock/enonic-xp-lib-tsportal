import {
  type ErrorOptions,
  ES2022Error
} from './ES2022Error';

export interface ContentNotFoundExceptionParams {
  key: string;
  message?: string;
  type?: string; // 'portal:fragment'
  url: string;
}

export const CONTENT_NOT_FOUND_EXCEPTION = 'ContentNotFoundException';

export class ContentNotFoundException extends ES2022Error {
  public readonly key: string;
  public readonly type?: string;
  public readonly url: string;

  constructor({
    key,
    type,
    url,
    message = `${url} Unable to get ${type} content with key:${key}`
  }: ContentNotFoundExceptionParams, options?: ErrorOptions) {
    super(message, options);
    this.name = CONTENT_NOT_FOUND_EXCEPTION;
    this.key = key;
    this.type = type;
    this.url = url;
  }
}
