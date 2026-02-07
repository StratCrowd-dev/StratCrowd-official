'use client'

import { useState } from 'react'

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  const faqs = [
    {
      question: 'What services does StratCrowd offer?',
      answer: 'We offer a complete suite of digital marketing services including Performance Marketing (Meta & Google Ads), Social Media Marketing, SEO (Local & Organic), Website Design & Development, Landing Pages & Funnels, Branding, Content Creation, Analytics & Tracking, and WhatsApp/CRM Automation.'
    },
    {
      question: 'How much does it cost to work with StratCrowd?',
      answer: 'Our pricing is customized based on your business goals, industry, and scope of work. We offer flexible packages starting from basic setups to comprehensive retainer models. Get in touch for a free consultation and custom quote.'
    },
    {
      question: 'What results can I expect?',
      answer: 'While results vary by industry and campaign, our clients typically see ROAS between 3X-8X, lead cost reductions of 40-70%, and significant revenue growth within the first 3 months. We set realistic expectations and work towards measurable goals.'
    },
    {
      question: 'How long does it take to see results?',
      answer: 'SEO typically takes 3-6 months to show significant results. Performance marketing can generate leads within 7-14 days. Website development projects are usually completed in 2-4 weeks depending on complexity. We provide clear timelines for every project.'
    },
    {
      question: 'Do you work with small businesses?',
      answer: 'Absolutely! We work with businesses of all sizes from startups to enterprises. Many of our most successful clients started small and scaled rapidly with our help. We offer packages suited for various budgets.'
    },
    {
      question: 'What industries do you specialize in?',
      answer: 'We have experience across 50+ industries including E-commerce, D2C brands, SaaS, Healthcare, Real Estate, Education, Hospitality, and Local Service Businesses. Our strategies are customized for each industry\'s unique needs.'
    },
    {
      question: 'Will I own the accounts and assets?',
      answer: 'Yes, absolutely! You retain full ownership of all accounts, domains, creative assets, and data. We use our expertise to manage them effectively, but everything belongs to you. We believe in transparency and long-term partnerships.'
    },
    {
      question: 'How do you report on performance?',
      answer: 'We provide comprehensive weekly and monthly reports with all key metrics. You\'ll also have access to real-time dashboards. We schedule regular review calls to discuss progress and optimize strategies.'
    },
    {
      question: 'Do you offer free consultations?',
      answer: 'Yes, we offer a free initial consultation to understand your business, goals, and challenges. This helps us provide accurate recommendations and proposals. No commitment required.'
    },
    {
      question: 'How do I get started?',
      answer: 'Simply fill out our contact form or book a call. We\'ll schedule a consultation to discuss your needs, followed by a custom proposal. Once you\'re ready, we handle all the setup and get your campaigns live quickly.'
    }
  ]

  return (
    <section id="faq" className="py-24 bg-gray-50 dark:bg-gray-800">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-blue-600 dark:text-blue-400 font-semibold text-sm tracking-wider uppercase">
            FAQ
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Got questions? We've got answers.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-900 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700"
            >
              <button
                className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="text-lg font-semibold text-gray-900 dark:text-white pr-4">
                  {faq.question}
                </span>
                <svg
                  className={`flex-shrink-0 w-6 h-6 text-gray-500 transform transition-transform duration-200 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {openIndex === index && (
                <div className="px-6 pb-5 text-gray-600 dark:text-gray-300 leading-relaxed border-t border-gray-100 dark:border-gray-700 pt-5">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Still have questions? We're here to help.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white rounded-full font-bold text-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105"
          >
            Contact Us
          </a>
        </div>
      </div>
    </section>
  )
}
