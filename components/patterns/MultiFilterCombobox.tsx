'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { filterUsers, options, users, type Filter, type FilterId } from './multiFilterData';

export default function MultiFilterCombobox() {
  const id = useId();
  const searchRef = useRef<HTMLInputElement>(null);
  const filterRef = useRef<HTMLInputElement>(null);
  const [nameQuery, setNameQuery] = useState('');
  const [filterQuery, setFilterQuery] = useState('');
  const [selected, setSelected] = useState<FilterId[]>([]);
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const [density, setDensity] = useState<'comfortable' | 'compact'>('comfortable');

  const listboxId = `${id}-options`;
  const visibleOptions = options.filter((option) =>
    `${option.group} ${option.value}`.toLowerCase().includes(filterQuery.trim().toLowerCase()),
  );
  const visibleUsers = filterUsers(users, nameQuery, selected);
  const activeOption = open ? visibleOptions[activeIndex] : undefined;
  const optionId = (option: Filter) => `${id}-${option.id}`;

  useEffect(() => {
    if (activeOption) {
      document.getElementById(`${id}-${activeOption.id}`)?.scrollIntoView({
        block: 'nearest',
        inline: 'nearest',
        behavior: 'instant',
      });
    }
  }, [activeOption, id]);

  function toggleFilter(filterId: FilterId) {
    setSelected((current) =>
      current.includes(filterId)
        ? current.filter((value) => value !== filterId)
        : [...current, filterId],
    );
  }

  function handleFilterKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (
      event.nativeEvent.isComposing ||
      event.altKey || event.ctrlKey || event.metaKey || event.shiftKey
    ) {
      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const direction = event.key === 'ArrowDown' ? 1 : -1;
      setOpen(true);
      setActiveIndex((current) => {
        if (visibleOptions.length === 0) return -1;
        if (!open || current < 0) {
          return direction === 1 ? 0 : visibleOptions.length - 1;
        }
        return Math.max(0, Math.min(visibleOptions.length - 1, current + direction));
      });
    } else if (event.key === 'Enter' && activeOption) {
      event.preventDefault();
      toggleFilter(activeOption.id);
    } else if (event.key === 'Escape' && open) {
      event.preventDefault();
      setOpen(false);
      setActiveIndex(-1);
    }
  }

  function clearAll() {
    setNameQuery('');
    setFilterQuery('');
    setSelected([]);
    setOpen(false);
    setActiveIndex(-1);
    searchRef.current?.focus();
  }

  return (
    <div className="flex min-w-0 flex-col gap-4 text-body">
      <div className="grid gap-3">
        <div className="flex flex-col gap-1">
          <label htmlFor={`${id}-search`} className="font-medium">Search sample users</label>
          <input
            ref={searchRef}
            id={`${id}-search`}
            type="search"
            value={nameQuery}
            onChange={(event) => setNameQuery(event.target.value)}
            placeholder="Search by name"
            className="min-h-11 min-w-0 rounded-md border border-foreground bg-background px-3 text-foreground"
          />
        </div>
        {(selected.length > 0 || nameQuery || filterQuery) && (
          <div className="flex flex-wrap items-center gap-2">
            {selected.length > 0 && (
              <div role="group" aria-label="Selected filters" className="flex flex-wrap gap-2">
                {options.filter((option) => selected.includes(option.id)).map((option) => (
                  <button
                    key={option.id}
                    type="button"
                    aria-label={`Remove ${option.group}: ${option.value}`}
                    onClick={() => {
                      toggleFilter(option.id);
                      filterRef.current?.focus();
                    }}
                    className="min-h-11 rounded-full border border-foreground px-3 text-left"
                  >
                    {option.value} <span aria-hidden="true">×</span>
                  </button>
                ))}
              </div>
            )}
            <button type="button" onClick={clearAll} className="min-h-11 px-2 underline">
              Clear filters
            </button>
          </div>
        )}
        <div className="relative flex flex-col gap-1">
          <label htmlFor={`${id}-filter`} className="font-medium">Filter by role or status</label>
          <input
            ref={filterRef}
            id={`${id}-filter`}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open}
            aria-controls={open ? listboxId : undefined}
            aria-activedescendant={activeOption ? optionId(activeOption) : undefined}
            aria-describedby={`${id}-instructions`}
            value={filterQuery}
            onChange={(event) => {
              setFilterQuery(event.target.value);
              setOpen(true);
              setActiveIndex(-1);
            }}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            onBlur={() => {
              setOpen(false);
              setActiveIndex(-1);
            }}
            onKeyDown={handleFilterKeyDown}
            placeholder="Find filters"
            className="min-h-11 min-w-0 rounded-md border border-foreground bg-background px-3 text-foreground"
          />
          <p id={`${id}-instructions`} className="text-label text-ink-muted">
            Use arrow keys and Enter to select filters. Space types a space.
          </p>
          <span className="sr-only" aria-live="polite">
            {open && (visibleOptions.length === 0
              ? 'No matching filters.'
              : `${visibleOptions.length} filter options available.`)}
          </span>
          {open && (
            <div className="absolute inset-x-0 top-full z-10 rounded-md border border-foreground bg-popover p-1 text-popover-foreground shadow-lg">
              <ul
                id={listboxId}
                role="listbox"
                aria-label="Available role and status filters"
                aria-multiselectable="true"
                className="max-h-80 overflow-y-auto"
              >
                {visibleOptions.map((option, index) => (
                  <li
                    key={option.id}
                    id={optionId(option)}
                    role="option"
                    aria-label={`${option.group}: ${option.value}`}
                    aria-selected={selected.includes(option.id)}
                    onPointerDown={(event) => event.preventDefault()}
                    onClick={() => {
                      setActiveIndex(index);
                      toggleFilter(option.id);
                    }}
                    className={`flex min-h-11 cursor-pointer items-center justify-between gap-3 rounded-sm px-3 ${
                      index === activeIndex
                        ? 'bg-accent text-accent-foreground'
                        : 'hover:bg-muted'
                    }`}
                  >
                    <span>{option.value} <span className="text-label">({option.group})</span></span>
                    <span aria-hidden="true">{selected.includes(option.id) ? '✓' : ''}</span>
                  </li>
                ))}
                {visibleOptions.length === 0 && (
                  <li role="option" aria-disabled="true" aria-selected="false" className="px-3 py-2">
                    No matching filters.
                  </li>
                )}
              </ul>
            </div>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-end justify-between gap-3">
        <fieldset>
          <legend className="font-medium">Row density</legend>
          <div className="flex flex-wrap gap-3">
            {(['comfortable', 'compact'] as const).map((value) => (
              <label key={value} className="flex min-h-11 items-center gap-2 capitalize">
                <input
                  type="radio"
                  name={`${id}-density`}
                  value={value}
                  checked={density === value}
                  onChange={() => setDensity(value)}
                />
                {value}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <p role="status" aria-live="polite">
        {visibleUsers.length} {visibleUsers.length === 1 ? 'user' : 'users'}
        {selected.length > 0 && ` · ${selected.length} ${selected.length === 1 ? 'filter' : 'filters'} selected`}
      </p>
      <div
        role="region"
        aria-label="Users table"
        tabIndex={0}
        className="min-w-0 overflow-x-auto"
      >
        <table className="w-full table-fixed border-collapse break-words text-left">
          <caption className="pb-2 text-left font-medium">Sample users</caption>
          <thead>
            <tr className="border-b border-foreground">
              <th scope="col" className="w-[38%] px-1 py-2">Name</th>
              <th scope="col" className="w-[34%] px-1 py-2">Role</th>
              <th scope="col" className="w-[28%] px-1 py-2">Status</th>
            </tr>
          </thead>
          <tbody>
            {visibleUsers.map((user) => (
              <tr key={user.id} className="border-b border-border">
                <th scope="row" className={`px-1 font-medium ${density === 'compact' ? 'py-1' : 'py-3'}`}>
                  {user.name}
                </th>
                <td className={`px-1 ${density === 'compact' ? 'py-1' : 'py-3'}`}>{user.role}</td>
                <td className={`px-1 ${density === 'compact' ? 'py-1' : 'py-3'}`}>{user.status}</td>
              </tr>
            ))}
            {visibleUsers.length === 0 && (
              <tr>
                <td colSpan={3} className="px-1 py-3">No users match. Change your search or filters.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
