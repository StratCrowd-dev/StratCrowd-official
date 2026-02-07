export default function Services() {
  const services = [
    {
      icon: '🎯',
      title: 'Performance Marketing',
      description: 'Meta & Google Ads that convert. We optimize every campaign for maximum ROAS and deliver results that matter.',
      color: 'from-blue-600 to-blue-700'
    },
    {
      icon: '📱',
      title: 'Social Media Marketing',
      description: 'Engage your audience with compelling content and strategic campaigns across all major social platforms.',
      color: 'from-purple-600 to-purple-700'
    },
    {
      icon: '🔍',
      title: 'SEO (Local & Organic)',
      description: 'Dominate search rankings and get discovered by customers looking for exactly what you offer.',
      color: 'from-green-600 to-green-700'
    },
    {
      icon: '💻',
      title: 'Website Design & Development',
      description: 'Beautiful, fast, and conversion-focused websites that represent your brand and drive results.',
      color: 'from-pink-600 to-pink-700'
    },
    {
      icon: '🎨',
      title: 'Landing Pages & Funnels',
      description: 'High-converting landing pages and sales funnels that turn visitors into paying customers.',
      color: 'from-orange-600 to-orange-700'
    },
    {
      icon: '✨',
      title: 'Branding & Identity',
      description: 'Build a memorable brand that stands out. From logos to complete brand systems.',
      color: 'from-indigo-600 to-indigo-700'
    },
    {
      icon: '🎬',
      title: 'Content Creation',
      description: 'Reels, creatives, copy, and more. Engaging content that tells your brand story.',
      color: 'from-red-600 to-red-700'
    },
    {
      icon: '📊',
      title: 'Analytics & Tracking',
      description: 'Pixel setup, GA4 configuration, and conversion tracking for complete campaign visibility.',
      color: 'from-teal-600 to-teal-700'
    },
    {
      icon: '🤖',
      title: 'WhatsApp & CRM Automation',
      description: 'Automate lead nurturing and customer communication with smart integrations.',
      color: 'from-cyan-600 to-cyan-700'
    }
  ]

  return (
    <section id="services" className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
            Our Services
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Everything You Need to Grow
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            A complete suite of digital marketing services designed to scale your business
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-gray-100 dark:border-gray-700"
            >
              <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center text-3xl mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
          >
            Get a Custom Proposal
          </a>
        </div>
      </div>
    </section>
  )
}
