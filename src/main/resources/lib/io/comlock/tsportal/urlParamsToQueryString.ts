import { entries } from './object/entries';

/**
 * Builds a query string from an object, following Enonic XP portal.pageUrl params behavior.
 *
 * - Arrays → repeated keys: `tag=news&tag=events`
 * - `true`          → bare key: `?debug`
 * - `false` / `"false"` / numbers / strings → `key=value`
 * - `null`, `undefined`, empty array → skipped
 * - Empty string → `key=` (rare, but preserved)
 *
 * @param params - Record of query parameters (like the `params` option in portal.pageUrl)
 * @returns Query string starting with `?` (or empty string if no params)
 *
 * @example
 * urlParamsToQueryString({ debug: true, category: ['news', 'blog'], page: 3 })
 * // "?debug&category=news&category=blog&page=3"
 */
export function urlParamsToQueryString(
  params: object | null | undefined
): string {
  if (!params || Object.keys(params).length === 0) {
    return '';
  }

  const parts: string[] = [];

  for (const [key, rawValue] of entries(params)) {
    // Skip null / undefined
    if (rawValue === null || rawValue === undefined) {
      continue;
    }

    // Handle arrays (multi-value)
    if (Array.isArray(rawValue)) {
      if (rawValue.length === 0) continue;

      for (const item of rawValue) {
        if (item === null || item === undefined) continue;

        const valueStr = item === true ? '' :
                         item === false ? 'false' :
                         String(item);

        parts.push(
          valueStr === ''
            ? encodeURIComponent(key)
            : `${encodeURIComponent(key)}=${encodeURIComponent(valueStr)}`
        );
      }
      continue;
    }

    // Scalar values
    let valueStr: string;

    if (rawValue === true) {
      valueStr = ''; // → bare key (Enonic XP style for flags)
    } else if (rawValue === false) {
      valueStr = 'false';
    } else {
      valueStr = String(rawValue); // covers numbers, strings, etc.
    }

    parts.push(
      valueStr === ''
        ? encodeURIComponent(key)
        : `${encodeURIComponent(key)}=${encodeURIComponent(valueStr)}`
    );
  }

  if (parts.length === 0) {
    return '';
  }

  return '?' + parts.join('&');
}
