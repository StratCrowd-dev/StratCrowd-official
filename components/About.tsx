export default function About() {
  return (
    <section id="about" className="py-24 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
            About Us
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            We're StratCrowd
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Pune's fastest-growing digital marketing agency, transforming brands and driving measurable results
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">
              Our Mission
            </h3>
            <p className="text-gray-600 dark:text-gray-300 text-lg mb-6 leading-relaxed">
              To empower businesses of all sizes with data-driven digital marketing strategies that deliver real, measurable results. We believe in transparency, innovation, and building long-term partnerships with our clients.
            </p>
            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400 mb-2">200+</div>
                <div className="text-gray-600 dark:text-gray-300">Projects Delivered</div>
              </div>
              <div className="bg-gray-50 dark:bg-gray-800 p-6 rounded-2xl">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400 mb-2">98%</div>
                <div className="text-gray-600 dark:text-gray-300">Client Satisfaction</div>
              </div>
            </div>
          </div>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold">
                01
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Data-Driven Approach</h4>
                <p className="text-gray-600 dark:text-gray-300">Every decision is backed by data, analytics, and insights to maximize your ROI.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center text-white font-bold">
                02
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Transparent Reporting</h4>
                <p className="text-gray-600 dark:text-gray-300">Complete visibility into your campaigns with real-time dashboards and detailed reports.</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="flex-shrink-0 w-12 h-12 bg-gradient-to-br from-pink-600 to-red-600 rounded-xl flex items-center justify-center text-white font-bold">
                03
              </div>
              <div>
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Dedicated Support</h4>
                <p className="text-gray-600 dark:text-gray-300">A dedicated account manager who understands your business and goals inside out.</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-white">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-5xl font-bold mb-2">5X</div>
              <div className="text-white/80">Average ROAS</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">50+</div>
              <div className="text-white/80">Industries Served</div>
            </div>
            <div>
              <div className="text-5xl font-bold mb-2">₹50M+</div>
              <div className="text-white/80">Ad Spend Managed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
