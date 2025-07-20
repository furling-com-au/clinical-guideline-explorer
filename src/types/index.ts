
export interface PageProps {
  params?: Record<string, string>;
  searchParams?: Record<string, string | string[] | undefined>;
}

export interface ComponentWithChildren<T = Record<string, unknown>> extends React.FC<T> {
  children?: React.ReactNode;
}

// Common UI types
export type Size = 'sm' | 'md' | 'lg' | 'xl';
export type Color = 'primary' | 'secondary' | 'success' | 'warning' | 'danger' | 'info';

// MDX types
export interface MDXContent {
  source: string;
  frontmatter: Record<string, unknown>;
}

// Error types
export interface AppError {
  message: string;
  code?: string;
  details?: Record<string, unknown>;
}

// Loading states
export type LoadingState = 'idle' | 'pending' | 'succeeded' | 'failed';

// Utility types
export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;
export type Maybe<T> = T | null | undefined;

// API types
export interface APIResponse<T> {
  data: T;
  error?: AppError;
  success: boolean;
}
