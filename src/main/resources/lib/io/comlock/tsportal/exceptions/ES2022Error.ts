import { hasOwn } from './hasOwn';

// ErrorOptions found in typescript/lib/lib.es2022.error.d.ts, but not a module with exports...
export interface ErrorOptions {
    cause?: unknown;
}

export interface ES2022ErrorInterface {
    cause?: unknown;
    name: string;
    message: string;
    stack?: string;
}

export interface ES2022ErrorConstructor {
    new (message?: string, options?: ErrorOptions): ES2022ErrorInterface;
    (message?: string, options?: ErrorOptions): ES2022ErrorInterface;
}

export class ES2022Error extends Error implements ES2022ErrorInterface {
  public cause?: unknown;

  constructor(message?: string | undefined, options?: ErrorOptions | undefined) {
    super(message); // only message — safe for < ES2022 runtimes

    // Restore prototype chain (needed when target ≤ es2020-ish)
    if (hasOwn(Object, 'setPrototypeOf')) { // Runtime might not have it
      // Object.setPrototypeOf found in typescript/lib/lib.es2015.core.d.ts
      // tsconfig lib must contain ES2015.Core.
      //  @ts-ignore Object.setPrototypeOf introduced in ES2015.Core. I think Enonic XP Nashorn support it.
      Object.setPrototypeOf(this, new.target.prototype); // restore prototype chain
    }

    // Set name (helps stack traces)
    // @ts-ignore
    this.name = new.target.name || 'ES2022Error';

    // Polyfill .cause (mimics native ES2022 behavior)
    if (options && 'cause' in options) {
      this.cause = options.cause;

      // Optional: improve stack trace readability (non-standard but useful)
      // Some debug tools show cause automatically if present
      if (typeof this.stack === 'string' && this.cause instanceof Error) {
        this.stack += `\nCaused by: ${this.cause.stack}`;
      }
    }
  }

  static call(this: typeof ES2022Error, message?: string, options?: ErrorOptions): ES2022Error {
    return new this(message, options);
  }

  // Optional: static helper to mimic new Error(msg, { cause })
  static wrap(
    message: string,
    cause: unknown,
  ): ES2022Error {
    return new ES2022Error(message, { cause });
  }
}
