import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getGuidelineBySlug, getAllGuidelines } from '@/lib/guidelines';
import { GuidelineLayout } from '@/components/layout/GuidelineLayout';
import { Calculator, Checklist, DecisionTree, MermaidDiagram, MermaidDiagramInline, MermaidInitializer, SimpleMermaidTest } from '@/components/interactive';
import { CollapsibleSection } from '@/components/ui/CollapsibleSection';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { Skeleton } from '@/components/ui/Skeleton';
import { Table } from '@/components/ui/Table';

const mdxComponents = {
  Calculator,
  Checklist,
  DecisionTree,
  CollapsibleSection,
  MermaidDiagram,
  MermaidDiagramInline,
  SimpleMermaidTest,
  Table,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h1: ({ children, ...props }: any) => (
    <h1 className="text-[1.875rem] font-bold text-surface-900 mb-6 border-b border-surface-200 pb-4 tracking-heading" {...props}>
      {children}
    </h1>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h2: ({ children, ...props }: any) => (
    <h2 className="text-[1.5rem] font-semibold text-surface-900 mb-4 mt-8 pl-3 border-l-4 border-primary-400 tracking-heading" {...props}>
      {children}
    </h2>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h3: ({ children, ...props }: any) => (
    <h3 className="text-[1.25rem] font-semibold text-surface-900 mb-3 mt-6" {...props}>
      {children}
    </h3>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h4: ({ children, ...props }: any) => (
    <h4 className="text-[1.125rem] font-semibold text-surface-800 mb-2 mt-4" {...props}>
      {children}
    </h4>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  p: ({ children, ...props }: any) => (
    <p className="text-surface-700 mb-4 leading-relaxed" {...props}>
      {children}
    </p>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ul: ({ children, ...props }: any) => (
    <ul className="list-disc list-inside mb-4 space-y-2 text-surface-700" {...props}>
      {children}
    </ul>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ol: ({ children, ...props }: any) => (
    <ol className="list-decimal list-inside mb-4 space-y-2 text-surface-700" {...props}>
      {children}
    </ol>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  li: ({ children, ...props }: any) => (
    <li className="mb-1" {...props}>
      {children}
    </li>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  blockquote: ({ children, ...props }: any) => (
    <blockquote className="border-l-4 border-primary-400 pl-4 py-2 mb-4 bg-primary-50/40 text-surface-700 italic rounded-r-md" {...props}>
      {children}
    </blockquote>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  code: ({ children, ...props }: any) => (
    <code className="bg-surface-100 px-2 py-1 rounded text-sm font-mono text-surface-800" {...props}>
      {children}
    </code>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pre: ({ children, ...props }: any) => (
    <pre className="bg-surface-100 p-4 rounded-lg mb-4 overflow-x-auto" {...props}>
      {children}
    </pre>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  table: ({ children, ...props }: any) => (
    <div className="overflow-x-auto mb-4 rounded-lg border border-surface-200">
      <table className="min-w-full divide-y divide-surface-200" {...props}>
        {children}
      </table>
    </div>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  th: ({ children, ...props }: any) => (
    <th className="px-6 py-3 bg-primary-50 text-left text-xs font-medium text-primary-800 uppercase tracking-wider" {...props}>
      {children}
    </th>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  td: ({ children, ...props }: any) => (
    <td className="px-6 py-4 whitespace-nowrap text-sm text-surface-800" {...props}>
      {children}
    </td>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  strong: ({ children, ...props }: any) => (
    <strong className="font-semibold text-surface-900" {...props}>
      {children}
    </strong>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  em: ({ children, ...props }: any) => (
    <em className="italic text-surface-700" {...props}>
      {children}
    </em>
  ),
};

interface GuidelinePageProps {
  params: Promise<{
    slug: string;
  }>;
}

function GuidelineContent({ content }: { content: string }) {
  return (
    <ErrorBoundary
      fallback={
        <div className="p-6 bg-rose-50 border border-rose-200 rounded-lg">
          <h3 className="text-lg font-medium text-rose-800 mb-2">Error Rendering Guideline</h3>
          <p className="text-rose-700">
            There was an error rendering this guideline content. Please try refreshing the page or contact support if the issue persists.
          </p>
        </div>
      }
    >
      <MermaidInitializer />
      <div className="prose prose-lg max-w-none">
        <MDXRemote
          source={content}
          components={mdxComponents}
        />
      </div>
    </ErrorBoundary>
  );
}

function GuidelineLoading() {
  return (
    <div className="animate-pulse space-y-6">
      <Skeleton variant="guideline" />
    </div>
  );
}

// eslint-disable-next-line import/no-default-export
export default async function GuidelinePage({ params }: GuidelinePageProps) {
  const { slug } = await params;

  try {
    const guideline = await getGuidelineBySlug(slug);

    if (!guideline) {
      notFound();
    }

    return (
      <GuidelineLayout guideline={guideline}>
        <GuidelineContent content={guideline.content} />
      </GuidelineLayout>
    );
  } catch (error) {
    console.error('Error loading guideline:', error);
    notFound();
  }
}

export async function generateStaticParams() {
  try {
    const guidelines = await getAllGuidelines();
    return guidelines.map((guideline) => ({
      slug: guideline.slug,
    }));
  } catch (error) {
    console.error('Error generating static params:', error);
    return [];
  }
}

export async function generateMetadata({ params }: GuidelinePageProps) {
  const { slug } = await params;

  try {
    const guideline = await getGuidelineBySlug(slug);

    if (!guideline) {
      return {
        title: 'Guideline Not Found',
        description: 'The requested clinical guideline could not be found.',
      };
    }

    return {
      title: `${guideline.frontmatter.title} | Clinical Guidelines`,
      description: guideline.frontmatter.summary,
      keywords: guideline.frontmatter.tags.join(', '),
      openGraph: {
        title: guideline.frontmatter.title,
        description: guideline.frontmatter.summary,
        type: 'article',
        publishedTime: guideline.frontmatter.lastUpdated,
        tags: guideline.frontmatter.tags,
      },
    };
  } catch (error) {
    console.error('Error generating metadata:', error);
    return {
      title: 'Clinical Guidelines',
      description: 'Interactive clinical guidelines for healthcare professionals.',
    };
  }
}
