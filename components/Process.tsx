export default function Process() {
  const steps = [
    {
      number: '01',
      title: 'Discovery & Strategy',
      description: 'We analyze your business, competitors, and target audience to create a data-driven marketing strategy tailored to your goals.',
      items: ['Market Research', 'Competitor Analysis', 'Audience Profiling', 'Goal Setting']
    },
    {
      number: '02',
      title: 'Campaign Setup',
      description: 'We set up your campaigns with precision, including pixel tracking, landing pages, and ad creatives optimized for conversions.',
      items: ['Tracking Setup', 'Creative Development', 'Landing Page Optimization', 'Account Structure']
    },
    {
      number: '03',
      title: 'Launch & Optimize',
      description: 'We launch your campaigns and continuously monitor performance, making real-time optimizations to maximize results.',
      items: ['A/B Testing', 'Budget Optimization', 'Audience Refinement', 'Creative Iterations']
    },
    {
      number: '04',
      title: 'Scale & Grow',
      description: 'Once we find winning strategies, we scale up your campaigns while maintaining efficiency and driving exponential growth.',
      items: ['Budget Scaling', 'Channel Expansion', 'Automation Setup', 'Performance Reporting']
    }
  ]

  return (
    <section className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
            Our Process
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            How We Work
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A proven 4-step methodology that delivers consistent, scalable results
          </p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 via-purple-600 to-pink-600"></div>

          <div className="space-y-16">
            {steps.map((step, index) => (
              <div
                key={index}
                className={`relative lg:grid lg:grid-cols-2 lg:gap-12 items-center ${index % 2 === 0 ? '' : 'lg:grid-flow-col-dense'}`}
              >
                <div className={`hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold z-10`}>
                  {step.number}
                </div>

                <div className={`${index % 2 === 0 ? 'lg:text-right' : 'lg:col-start-2'}`}>
                  <div className="lg:hidden flex items-center mb-6">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white font-bold`}>
                      {step.number}
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {step.title}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
                    {step.description}
                  </p>
                  <ul className={`space-y-3 ${index % 2 === 0 ? 'lg:justify-end' : ''} flex flex-col lg:inline-flex lg:flex-wrap lg:gap-3`}>
                    {step.items.map((item, i) => (
                      <li
                        key={i}
                        className="inline-flex items-center text-gray-700 dark:text-gray-300 bg-gray-50 dark:bg-gray-800 px-4 py-2 rounded-full text-sm font-medium"
                      >
                        <span className="w-2 h-2 bg-blue-600 rounded-full mr-2"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
