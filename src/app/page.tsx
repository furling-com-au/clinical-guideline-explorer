export default function Home() {
  // Placeholder guideline data - will be replaced with actual data fetching later
  const guidelines = [
    {
      slug: 'febrile-child',
      title: 'Febrile Child',
      summary: 'Assessment and management of fever in pediatric patients',
      tags: ['Pediatrics', 'Emergency'],
      category: 'Pediatrics' as const,
    },
    // Placeholder for future guidelines
    {
      slug: 'coming-soon',
      title: 'More Guidelines Coming Soon',
      summary: 'Additional clinical guidelines will be added to the system',
      tags: ['General'],
      category: 'General' as const,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Header Section */}
      <div className="text-center">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
          Clinical Guidelines Explorer
        </h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Interactive clinical guidelines for healthcare professionals. 
          Access SA Health PPGs with calculators, decision trees, and mobile-optimized interfaces.
        </p>
      </div>

      {/* Guidelines Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {guidelines.map((guideline) => (
          <div
            key={guideline.slug}
            className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200 p-6 border border-gray-200"
          >
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-semibold text-gray-900 mb-2">
                  {guideline.title}
                </h2>
                <p className="text-gray-600 text-sm">
                  {guideline.summary}
                </p>
              </div>
              
              <div className="flex flex-wrap gap-2">
                {guideline.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-2">
                {guideline.slug === 'febrile-child' ? (
                  <button className="w-full bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition-colors font-medium">
                    View Guideline
                  </button>
                ) : (
                  <button 
                    disabled 
                    className="w-full bg-gray-300 text-gray-500 px-4 py-2 rounded-md cursor-not-allowed font-medium"
                  >
                    Coming Soon
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Info Section */}
      <div className="bg-blue-50 rounded-lg p-6 mt-12">
        <h3 className="text-lg font-semibold text-blue-900 mb-2">
          About This Application
        </h3>
        <p className="text-blue-800 text-sm">
          This application transforms static clinical guidelines into interactive, 
          mobile-friendly experiences. Features include risk calculators, decision trees, 
          and collapsible content sections designed for healthcare professionals.
        </p>
      </div>
    </div>
  );
}
