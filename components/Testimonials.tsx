export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rahul Sharma',
      role: 'Founder, E-Commerce Brand',
      content: 'StratCrowd transformed our business. Our Facebook ads went from 2X to 8X ROAS within 2 months. The team is incredibly responsive and data-driven.',
      rating: 5
    },
    {
      name: 'Priya Patel',
      role: 'Marketing Head, D2C Brand',
      content: 'The best digital marketing agency we\'ve worked with. Their strategic approach to SEO helped us rank on the first page for all our target keywords.',
      rating: 5
    },
    {
      name: 'Amit Singh',
      role: 'CEO, Local Service Business',
      content: 'Our lead generation costs dropped by 60% while lead quality improved significantly. StratCrowd truly understands local businesses.',
      rating: 5
    },
    {
      name: 'Neha Gupta',
      role: 'Owner, Fashion Boutique',
      content: 'The website they built for us is stunning. It\'s fast, mobile-responsive, and most importantly, it converts visitors into customers.',
      rating: 5
    },
    {
      name: 'Vikram Joshi',
      role: 'Founder, SaaS Startup',
      content: 'StratCrowd helped us scale from zero to 100K ARR in just 8 months. Their performance marketing expertise is unmatched.',
      rating: 5
    },
    {
      name: 'Sneha Reddy',
      role: 'Marketing Manager, Healthcare',
      content: 'Professional, transparent, and results-oriented. We\'ve been working with them for a year and couldn\'t be happier.',
      rating: 5
    }
  ]

  return (
    <section id="testimonials" className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
            Client Testimonials
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            What Our Clients Say
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what businesses like yours have achieved with StratCrowd.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 dark:border-gray-700"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <svg
                    key={i}
                    className="w-5 h-5 text-yellow-400"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-gray-600 dark:text-gray-300 mb-6 italic">
                "{testimonial.content}"
              </p>
              <div>
                <div className="font-semibold text-gray-900 dark:text-white">
                  {testimonial.name}
                </div>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  {testimonial.role}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-3xl p-8 md:p-12 text-center text-white">
          <h3 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to See Results Like These?
          </h3>
          <p className="text-xl text-white/90 mb-8">
            Join 200+ businesses that have transformed their growth with StratCrowd
          </p>
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-white text-gray-900 rounded-full font-bold text-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105"
          >
            Get Your Free Consultation
          </a>
        </div>
      </div>
    </section>
  )
}
