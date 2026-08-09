import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import type { Job } from '../types';

export const ALL = 'All';

export interface JobFacets {
  departments: string[];
  locations: string[];
  types: string[];
}

export interface JobFilterState {
  query: string;
  department: string;
  location: string;
  type: string;
}

const PARAM = { query: 'q', department: 'dept', location: 'loc', type: 'type' } as const;

/** Locations are authored as "Chennai / Hybrid", so each side is its own facet. */
function locationTokens(location: string): string[] {
  return location.split('/').map((part) => part.trim()).filter(Boolean);
}

function unique(values: string[]): string[] {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

/**
 * Search and filtering for the job list, with the active filters mirrored into
 * the URL query string.
 *
 * Two deliberate choices:
 *
 *  - **URL is the source of truth for filters.** A filtered view is then
 *    linkable, survives reload, and works with the back button — which matters
 *    because the most common thing a student does with a job list is send it to
 *    someone else.
 *  - **Typing updates the list immediately, the URL lazily.** The text input is
 *    local state so keystrokes never wait on a router update, filtering runs
 *    against a deferred copy so a slow render cannot block input, and the URL is
 *    written 300ms after typing stops with `replace` so one search does not bury
 *    the back button under a dozen history entries.
 */
export function useJobFilters(allJobs: Job[]) {
  const [searchParams, setSearchParams] = useSearchParams();

  const urlQuery = searchParams.get(PARAM.query) ?? '';
  const department = searchParams.get(PARAM.department) ?? ALL;
  const location = searchParams.get(PARAM.location) ?? ALL;
  const type = searchParams.get(PARAM.type) ?? ALL;

  const [query, setQuery] = useState(urlQuery);
  const deferredQuery = useDeferredValue(query);

  // Adopt external URL changes (back/forward, a shared link) without clobbering
  // what the user is actively typing.
  useEffect(() => {
    setQuery((current) => (current === urlQuery ? current : urlQuery));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlQuery]);

  useEffect(() => {
    if (query === urlQuery) return;

    const timer = window.setTimeout(() => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          if (query) next.set(PARAM.query, query);
          else next.delete(PARAM.query);
          return next;
        },
        { replace: true },
      );
    }, 300);

    return () => window.clearTimeout(timer);
  }, [query, urlQuery, setSearchParams]);

  const setFacet = useCallback(
    (facet: keyof typeof PARAM, value: string) => {
      setSearchParams(
        (previous) => {
          const next = new URLSearchParams(previous);
          if (value === ALL) next.delete(PARAM[facet]);
          else next.set(PARAM[facet], value);
          return next;
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const clearAll = useCallback(() => {
    setQuery('');
    setSearchParams(new URLSearchParams(), { replace: true });
  }, [setSearchParams]);

  const facets: JobFacets = useMemo(
    () => ({
      departments: unique(allJobs.map((job) => job.department)),
      locations: unique(allJobs.flatMap((job) => locationTokens(job.location))),
      types: unique(allJobs.map((job) => job.type)),
    }),
    [allJobs],
  );

  const results = useMemo(() => {
    const needle = deferredQuery.trim().toLowerCase();

    return allJobs.filter((job) => {
      if (department !== ALL && job.department !== department) return false;
      if (type !== ALL && job.type !== type) return false;
      if (location !== ALL && !locationTokens(job.location).includes(location)) return false;
      if (!needle) return true;

      return [job.title, job.company, job.department, job.description, job.location]
        .join(' ')
        .toLowerCase()
        .includes(needle);
    });
  }, [allJobs, deferredQuery, department, location, type]);

  const filters: JobFilterState = { query, department, location, type };
  const activeFilterCount =
    (query ? 1 : 0) +
    (department !== ALL ? 1 : 0) +
    (location !== ALL ? 1 : 0) +
    (type !== ALL ? 1 : 0);

  return {
    filters,
    facets,
    results,
    activeFilterCount,
    /** True while the list is still catching up with the latest keystroke. */
    isStale: query !== deferredQuery,
    setQuery,
    setFacet,
    clearAll,
  };
}
