export interface Policy {
  id: string;
  name: string;
  category: string;
  description: string;
  details: string;
  coverage: string[];
}

export type LoadState<T> =
  | { status: 'loading' }
  | { status: 'success'; data: T }
  | { status: 'error' };
