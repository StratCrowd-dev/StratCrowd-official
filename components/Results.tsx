export default function Results() {
  const caseStudies = [
    {
      category: 'E-Commerce',
      client: 'Fashion Brand',
      metrics: [
        { label: 'ROAS Increase', value: '300%', from: '2X', to: '8X' },
        { label: 'Revenue Growth', value: '₹2.5Cr', from: '₹40L', to: '₹2.9Cr' },
        { label: 'Time to Results', value: '60 days', from: '0', to: '60' }
      ]
    },
    {
      category: 'D2C',
      client: 'Health & Wellness',
      metrics: [
        { label: 'Lead Cost Reduction', value: '65%', from: '₹250', to: '₹87' },
        { label: 'Conversion Rate', value: '4.2%', from: '1.8%', to: '4.2%' },
        { label: 'Monthly Revenue', value: '₹15L', from: '₹4L', to: '₹19L' }
      ]
    },
    {
      category: 'SaaS',
      client: 'Tech Startup',
      metrics: [
        { label: 'CAC Reduction', value: '55%', from: '₹2200', to: '₹990' },
        { label: 'MRR Growth', value: '300%', from: '₹25K', to: '₹1L' },
        { label: 'Time to $100K ARR', value: '8 months', from: '0', to: '8' }
      ]
    },
    {
      category: 'Local Business',
      client: 'Home Services',
      metrics: [
        { label: 'Lead Quality', value: '85%', from: '40%', to: '85%' },
        { label: 'Lead Volume', value: '200%', from: '100', to: '300' },
        { label: 'Booking Rate', value: '70%', from: '25%', to: '70%' }
      ]
    }
  ]

  return (
    <section id="results" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
            Real Results
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            We Deliver Measurable Impact
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Real numbers from real clients. See what's possible when you partner with StratCrowd.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {caseStudies.map((study, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900 rounded-2xl p-8 border border-gray-200 dark:border-gray-700"
            >
              <div className="flex items-center justify-between mb-6">
                <span className="px-4 py-1 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-medium rounded-full">
                  {study.category}
                </span>
                <span className="text-gray-500 dark:text-gray-400 text-sm">
                  {study.client}
                </span>
              </div>

              <div className="space-y-4">
                {study.metrics.map((metric, i) => (
                  <div key={i}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-300">
                        {metric.label}
                      </span>
                      <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                        {metric.value}
                      </span>
                    </div>
                    <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-blue-600 to-purple-600 rounded-full transition-all duration-500"
                        style={{ width: `${Math.random() * 40 + 60}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-blue-50 dark:bg-gray-800 rounded-2xl">
            <div className="text-4xl md:text-5xl font-bold text-blue-600 dark:text-blue-400 mb-2">
              ₹50M+
            </div>
            <div className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
              Ad Spend Managed
            </div>
          </div>
          <div className="text-center p-6 bg-purple-50 dark:bg-gray-800 rounded-2xl">
            <div className="text-4xl md:text-5xl font-bold text-purple-600 dark:text-purple-400 mb-2">
              5X
            </div>
            <div className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
              Average ROAS
            </div>
          </div>
          <div className="text-center p-6 bg-pink-50 dark:bg-gray-800 rounded-2xl">
            <div className="text-4xl md:text-5xl font-bold text-pink-600 dark:text-pink-400 mb-2">
              200+
            </div>
            <div className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
              Happy Clients
            </div>
          </div>
          <div className="text-center p-6 bg-green-50 dark:bg-gray-800 rounded-2xl">
            <div className="text-4xl md:text-5xl font-bold text-green-600 dark:text-green-400 mb-2">
              98%
            </div>
            <div className="text-gray-600 dark:text-gray-300 text-sm md:text-base">
              Satisfaction Rate
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
