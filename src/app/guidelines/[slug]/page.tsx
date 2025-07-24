import { notFound } from 'next/navigation';
import { MDXRemote } from 'next-mdx-remote/rsc';
import { getGuidelineBySlug, getAllGuidelines } from '@/lib/guidelines';
import { GuidelineLayout } from '@/components/layout/GuidelineLayout';
import { Calculator, Checklist, DecisionTree, MermaidDiagram, MermaidDiagramInline, MermaidInitializer, SimpleMermaidTest } from '@/components/interactive';
import { CollapsibleSection } from '@/components/ui/CollapsibleSection';
import { ErrorBoundary } from '@/components/ui/ErrorBoundary';
import { Skeleton } from '@/components/ui/Skeleton';
import { Table } from '@/components/ui/Table';

// MDX components that can be used in guidelines
const mdxComponents = {
  Calculator,
  Checklist,
  DecisionTree,
  CollapsibleSection,
  MermaidDiagram,
  MermaidDiagramInline,
  SimpleMermaidTest,
  Table,
  // Add custom styling for standard markdown elements
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h1: ({ children, ...props }: any) => (
    <h1 className="text-[1.875rem] font-[700] text-gray-900 mb-6 border-b border-gray-200 pb-4" {...props}>
      {children}
    </h1>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h2: ({ children, ...props }: any) => (
    <h2 className="text-[1.5rem] font-[600] text-gray-900 mb-4 mt-8" {...props}>
      {children}
    </h2>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h3: ({ children, ...props }: any) => (
    <h3 className="text-[1.25rem] font-[600] text-gray-900 mb-3 mt-6" {...props}>
      {children}
    </h3>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  h4: ({ children, ...props }: any) => (
    <h4 className="text-[1.125rem] font-[600] text-gray-900 mb-2 mt-4" {...props}>
      {children}
    </h4>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  p: ({ children, ...props }: any) => (
    <p className="text-gray-700 mb-4 leading-relaxed" {...props}>
      {children}
    </p>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ul: ({ children, ...props }: any) => (
    <ul className="list-disc list-inside mb-4 space-y-2 text-gray-700" {...props}>
      {children}
    </ul>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  ol: ({ children, ...props }: any) => (
    <ol className="list-decimal list-inside mb-4 space-y-2 text-gray-700" {...props}>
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
    <blockquote className="border-l-4 border-blue-500 pl-4 py-2 mb-4 bg-blue-50 text-gray-700 italic" {...props}>
      {children}
    </blockquote>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  code: ({ children, ...props }: any) => (
    <code className="bg-gray-100 px-2 py-1 rounded text-sm font-mono text-gray-800" {...props}>
      {children}
    </code>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  pre: ({ children, ...props }: any) => (
    <pre className="bg-gray-100 p-4 rounded-lg mb-4 overflow-x-auto" {...props}>
      {children}
    </pre>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  table: ({ children, ...props }: any) => (
    <div className="overflow-x-auto mb-4">
      <table className="min-w-full divide-y divide-gray-200" {...props}>
        {children}
      </table>
    </div>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  th: ({ children, ...props }: any) => (
    <th className="px-6 py-3 bg-gray-50 text-left text-xs font-medium text-gray-500 uppercase tracking-wider" {...props}>
      {children}
    </th>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  td: ({ children, ...props }: any) => (
    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900" {...props}>
      {children}
    </td>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  strong: ({ children, ...props }: any) => (
    <strong className="font-[600] text-gray-900" {...props}>
      {children}
    </strong>
  ),
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  em: ({ children, ...props }: any) => (
    <em className="italic text-gray-700" {...props}>
      {children}
    </em>
  ),
};

interface GuidelinePageProps {
  params: Promise<{
    slug: string;
  }>;
}

// Wrap MDX content with error boundary
function GuidelineContent({ content }: { content: string }) {
  return (
    <ErrorBoundary
      fallback={
        <div className="p-6 bg-red-50 border border-red-200 rounded-lg">
          <h3 className="text-lg font-medium text-red-800 mb-2">Error Rendering Guideline</h3>
          <p className="text-red-700">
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

// Loading state component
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

// Generate static params for all guidelines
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

// Generate metadata for each guideline page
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