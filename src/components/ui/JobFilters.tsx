import { Search, X } from 'lucide-react';
import { ALL, type JobFacets, type JobFilterState } from '../../hooks/useJobFilters';

interface JobFiltersProps {
  filters: JobFilterState;
  facets: JobFacets;
  activeFilterCount: number;
  onQueryChange: (value: string) => void;
  onFacetChange: (facet: 'department' | 'location' | 'type', value: string) => void;
  onClear: () => void;
}

export function JobFilters({
  filters,
  facets,
  activeFilterCount,
  onQueryChange,
  onFacetChange,
  onClear,
}: JobFiltersProps) {
  return (
    <div className="bg-white border-4 border-black brutal-shadow p-6 md:p-8 mb-12">
      <div className="flex flex-col lg:flex-row lg:items-end gap-6 mb-8">
        <div className="flex-1">
          <label
            htmlFor="job-search"
            className="block text-sm font-black uppercase text-black mb-2 tracking-widest"
          >
            Search jobs
          </label>
          <div className="relative">
            <Search
              aria-hidden="true"
              className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-black pointer-events-none"
            />
            <input
              id="job-search"
              type="search"
              value={filters.query}
              onChange={(event) => onQueryChange(event.target.value)}
              placeholder="Role, company, skill or city"
              className="w-full bg-white border-4 border-black py-3 pl-12 pr-4 text-black font-bold focus:bg-accent-yellow/10 transition-colors"
            />
          </div>
        </div>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={onClear}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 border-4 border-black bg-accent-pink text-black text-sm font-black uppercase tracking-widest brutal-shadow-sm brutal-hover-sm cursor-pointer shrink-0"
          >
            <X aria-hidden="true" className="w-4 h-4" />
            Clear filters
            <span className="sr-only">
              , {activeFilterCount} currently active
            </span>
          </button>
        )}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <FacetGroup
          legend="Department"
          value={filters.department}
          options={facets.departments}
          onChange={(value) => onFacetChange('department', value)}
        />
        <FacetGroup
          legend="Location"
          value={filters.location}
          options={facets.locations}
          onChange={(value) => onFacetChange('location', value)}
        />
        <FacetGroup
          legend="Job type"
          value={filters.type}
          options={facets.types}
          onChange={(value) => onFacetChange('type', value)}
        />
      </div>
    </div>
  );
}

interface FacetGroupProps {
  legend: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}

/**
 * Rendered as a fieldset of toggle buttons rather than a <select>: the option
 * counts are small, every choice stays visible, and `aria-pressed` communicates
 * the active state without needing a custom listbox implementation.
 */
function FacetGroup({ legend, value, options, onChange }: FacetGroupProps) {
  return (
    <fieldset className="border-4 border-black p-4">
      <legend className="label-mono px-2">{legend}</legend>
      <div className="flex flex-wrap gap-2 pt-1">
        {[ALL, ...options].map((option) => {
          const isActive = value === option;
          return (
            <button
              key={option}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(option)}
              className={`px-3 py-1.5 border-2 border-black text-xs font-black uppercase tracking-wide transition-colors cursor-pointer ${
                isActive ? 'bg-black text-white' : 'bg-white text-black hover:bg-accent-cyan'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
