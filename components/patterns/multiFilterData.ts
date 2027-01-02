type Role = 'Designer' | 'Engineer' | 'Product manager' | 'Researcher';
type Status = 'Online' | 'Offline';

export type MockUser = {
  id: string;
  name: string;
  role: Role;
  status: Status;
};

export const users: readonly MockUser[] = [
  { id: '1', name: 'Avery Chen', role: 'Designer', status: 'Online' },
  { id: '2', name: 'Jordan Ellis', role: 'Engineer', status: 'Offline' },
  { id: '3', name: 'Morgan Patel', role: 'Product manager', status: 'Online' },
  { id: '4', name: 'Riley Park', role: 'Researcher', status: 'Offline' },
  { id: '5', name: 'Casey Rivera', role: 'Engineer', status: 'Online' },
  { id: '6', name: 'Taylor Brooks', role: 'Designer', status: 'Offline' },
  { id: '7', name: 'Cameron Reed', role: 'Product manager', status: 'Offline' },
  { id: '8', name: 'Quinn Bell', role: 'Researcher', status: 'Online' },
];

export const options = [
  { id: 'role-designer', group: 'Role', value: 'Designer' },
  { id: 'role-engineer', group: 'Role', value: 'Engineer' },
  { id: 'role-product-manager', group: 'Role', value: 'Product manager' },
  { id: 'role-researcher', group: 'Role', value: 'Researcher' },
  { id: 'status-online', group: 'Status', value: 'Online' },
  { id: 'status-offline', group: 'Status', value: 'Offline' },
] as const;

export type Filter = (typeof options)[number];
export type FilterId = Filter['id'];

export type SortColumn = 'name' | 'role' | 'status';
export type Sort = {
  column: SortColumn;
  direction: 'ascending' | 'descending';
} | null;

export function sortUsers(records: readonly MockUser[], sort: Sort): readonly MockUser[] {
  if (!sort) return records;
  const order = sort.direction === 'ascending' ? 1 : -1;
  return [...records].sort(
    (first, second) => order * first[sort.column].localeCompare(second[sort.column]),
  );
}

export function filterUsers(
  records: readonly MockUser[],
  query: string,
  selected: readonly FilterId[],
): readonly MockUser[] {
  const roles = options.filter(
    (option) => option.group === 'Role' && selected.includes(option.id),
  );
  const statuses = options.filter(
    (option) => option.group === 'Status' && selected.includes(option.id),
  );
  const normalizedQuery = query.trim().toLowerCase();

  return records.filter(
    (user) =>
      user.name.toLowerCase().includes(normalizedQuery) &&
      (roles.length === 0 || roles.some((role) => role.value === user.role)) &&
      (statuses.length === 0 ||
        statuses.some((status) => status.value === user.status)),
  );
}
