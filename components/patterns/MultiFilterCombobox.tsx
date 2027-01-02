'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react';
import {
  filterUsers,
  options,
  sortUsers,
  users,
  type Filter,
  type FilterId,
  type Sort,
  type SortColumn,
} from './multiFilterData';
import styles from './MultiFilterCombobox.module.css';

const columns: readonly { key: SortColumn; label: string; width: string }[] = [
  { key: 'name', label: 'Name', width: 'w-[38%]' },
  { key: 'role', label: 'Role', width: 'w-[34%]' },
  { key: 'status', label: 'Status', width: 'w-[28%]' },
];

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
  const [sort, setSort] = useState<Sort>(null);
  const tableBodyRef = useRef<HTMLTableSectionElement>(null);
  const previousRowTops = useRef(new Map<string, number>());

  const listboxId = `${id}-options`;
  const visibleOptions = options.filter((option) =>
    `${option.group} ${option.value}`.toLowerCase().includes(filterQuery.trim().toLowerCase()),
  );
  const visibleUsers = filterUsers(users, nameQuery, selected);
  const visibleUserIds = new Set(visibleUsers.map((user) => user.id));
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

  // Slide rows from where they were before the sort to their new positions.
  useLayoutEffect(() => {
    const rows = tableBodyRef.current?.querySelectorAll<HTMLTableRowElement>('tr[data-user-id]');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    rows?.forEach((row) => {
      const previousTop = previousRowTops.current.get(row.dataset.userId ?? '');
      if (previousTop === undefined || reduceMotion) return;

      // Moving a row in the DOM can restart its fade-in, so settle that first.
      row.getAnimations().forEach((animation) => animation.finish());
      const offset = previousTop - row.getBoundingClientRect().top;
      if (offset !== 0) {
        row.animate(
          [{ transform: `translateY(${offset}px)` }, { transform: 'translateY(0)' }],
          { duration: 250, easing: 'cubic-bezier(0.2, 0, 0, 1)' },
        );
      }
    });
    previousRowTops.current.clear();
  }, [sort]);

  function toggleSort(column: SortColumn) {
    tableBodyRef.current
      ?.querySelectorAll<HTMLTableRowElement>('tr[data-user-id]:not([hidden])')
      .forEach((row) => {
        previousRowTops.current.set(row.dataset.userId ?? '', row.getBoundingClientRect().top);
      });
    setSort((current) => {
      if (current?.column !== column) return { column, direction: 'ascending' };
      return current.direction === 'ascending' ? { column, direction: 'descending' } : null;
    });
  }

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
          <div className={`relative flex ${styles.searchField}`}>
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" className={styles.searchIcon}>
              <circle cx="10.5" cy="10.5" r="6.5" />
              <path d="m15.5 15.5 4 4" strokeLinecap="round" />
            </svg>
            <input
              ref={searchRef}
              id={`${id}-search`}
              type="search"
              value={nameQuery}
              onChange={(event) => setNameQuery(event.target.value)}
              placeholder="Search by name"
              className="min-h-11 min-w-0 w-full rounded-md border border-foreground bg-background py-0 pl-10 pr-3 text-foreground"
            />
          </div>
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
                    className={`min-h-11 rounded-full border border-foreground px-3 text-left ${styles.filterPill}`}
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
          <div className="relative flex">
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
              className="min-h-11 min-w-0 w-full rounded-md border border-foreground bg-background pl-3 pr-10 text-foreground"
            />
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" data-open={open} className={styles.chevron}>
              <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <p id={`${id}-instructions`} className="text-label text-ink-muted">
            Use arrow keys and Enter to select filters. Space types a space.
          </p>
          <span className="sr-only" aria-live="polite">
            {open && (visibleOptions.length === 0
              ? 'No matching filters.'
              : `${visibleOptions.length} filter options available.`)}
          </span>
          <div
            aria-hidden={!open}
            inert={!open}
            data-open={open}
            className={`absolute inset-x-0 top-full z-10 rounded-md border border-foreground bg-popover p-1 text-popover-foreground shadow-lg ${styles.dropdown}`}
          >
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
                  data-active={index === activeIndex}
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
                  <span className={styles.optionText}>{option.value} <span className="text-label">({option.group})</span></span>
                  <span aria-hidden="true" className={styles.checkmark}>✓</span>
                </li>
              ))}
              {visibleOptions.length === 0 && (
                <li role="option" aria-disabled="true" aria-selected="false" className="px-3 py-2">
                  No matching filters.
                </li>
              )}
            </ul>
          </div>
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
        {sort && ` · sorted by ${sort.column}, ${sort.direction}`}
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
              {columns.map(({ key, label, width }) => {
                const direction = sort?.column === key ? sort.direction : undefined;
                return (
                  <th key={key} scope="col" aria-sort={direction} className={`${width} px-1`}>
                    <button
                      type="button"
                      onClick={() => toggleSort(key)}
                      className={`flex min-h-11 w-full items-center gap-1 text-left ${styles.sortButton}`}
                    >
                      {label}
                      <span aria-hidden="true" data-direction={direction} className={styles.sortArrow}>↑</span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody ref={tableBodyRef}>
            {sortUsers(users, sort).map((user) => (
              <tr
                key={user.id}
                data-user-id={user.id}
                hidden={!visibleUserIds.has(user.id)}
                inert={!visibleUserIds.has(user.id)}
                aria-hidden={!visibleUserIds.has(user.id)}
                className={`border-b border-border ${styles.userRow}`}
              >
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
