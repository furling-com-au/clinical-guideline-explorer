import { Navigation } from './Navigation';

interface AppLayoutProps {
  children: React.ReactNode;
}

export function AppLayout({ children }: AppLayoutProps): React.ReactElement {
  return (
    <div className="min-h-screen flex flex-col bg-surface-50">
      <Navigation />
      <main className="flex-grow max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6 md:py-8">
        {children}
      </main>
      <footer className="bg-white border-t border-surface-200 mt-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center justify-center gap-2 text-sm text-surface-500">
            <span>&copy; {new Date().getFullYear()} Clinical Guidelines Explorer</span>
            <span className="text-surface-300">·</span>
            <span>For educational use only</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
