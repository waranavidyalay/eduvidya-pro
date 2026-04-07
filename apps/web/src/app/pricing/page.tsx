'use client';

import { useState } from 'react';
import Link from 'next/link';
import { 
  GraduationCap, Check, X, Zap, Crown, Star, Users, 
  Video, MessageSquare, BookOpen, Shield
} from 'lucide-react';

const PLANS = [
  {
    id: 'free',
    name: 'Free',
    price: 0,
    period: 'forever',
    description: 'Perfect for trying out the platform',
    features: [
      { name: '5 AI doubts/day', included: true },
      { name: '20 questions/day', included: true },
      { name: 'Access to free courses', included: true },
      { name: 'Community access', included: true },
      { name: 'Live sessions', included: false },
      { name: 'Video library', included: false },
      { name: 'Test series', included: false },
      { name: 'Priority support', included: false },
    ],
    popular: false,
  },
  {
    id: 'basic',
    name: 'Basic',
    price: 99,
    period: 'month',
    description: 'Great for regular learners',
    features: [
      { name: 'Unlimited AI doubts', included: true },
      { name: 'Full video library access', included: true },
      { name: '5 recorded sessions', included: true },
      { name: 'Community access', included: true },
      { name: 'Live sessions', included: false },
      { name: 'Test series', included: false },
      { name: 'Priority support', included: false },
    ],
    popular: false,
  },
  {
    id: 'standard',
    name: 'Standard',
    price: 299,
    period: 'month',
    description: 'Most popular choice',
    features: [
      { name: 'Everything in Basic', included: true },
      { name: 'Mock tests access', included: true },
      { name: 'Parent dashboard', included: true },
      { name: 'Live sessions (2/month)', included: true },
      { name: 'Progress analytics', included: true },
      { name: 'Email support', included: true },
    ],
    popular: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    price: 599,
    period: 'month',
    description: 'Best for serious students',
    features: [
      { name: 'Everything in Standard', included: true },
      { name: 'Unlimited live sessions', included: true },
      { name: 'Photo-to-solution', included: true },
      { name: 'Certificate courses', included: true },
      { name: 'Priority support', included: true },
      { name: '1:1 mentorship', included: true },
    ],
    popular: false,
  },
];

const FAQS = [
  {
    q: 'Can I switch plans later?',
    a: 'Yes, you can upgrade or downgrade your plan at any time. The price difference will be adjusted prorated.'
  },
  {
    q: 'What payment methods are accepted?',
    a: 'We accept UPI, Credit/Debit cards, Net Banking, Wallets (Paytm, PhonePe, Google Pay), and EMI options.'
  },
  {
    q: 'Is there a refund policy?',
    a: 'Yes, we offer a 7-day money-back guarantee for all paid plans. No questions asked.'
  },
  {
    q: 'Do sessions expire?',
    a: 'Unused live sessions from your plan roll over to the next month. Recorded sessions are available for 30 days.'
  },
];

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="min-h-screen bg-surface">
      <header className="bg-white border-b border-[#C4C6D0]/20 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-[#1B3A6B]" />
              <span className="text-xl font-bold text-[#1B3A6B]">EduVidya Pro</span>
            </Link>
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/courses" className="text-[#44474F] hover:text-[#1B3A6B]">Courses</Link>
              <Link href="/tutors" className="text-[#44474F] hover:text-[#1B3A6B]">Tutors</Link>
              <Link href="/pricing" className="text-[#1B3A6B] font-medium">Pricing</Link>
            </nav>
            <Link href="/auth/login" className="px-4 py-2 bg-[#904D00] text-white rounded-lg hover:bg-[#6e3900] transition-colors">
              Get Started
            </Link>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-[#1B3A6B] mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-xl text-[#44474F] max-w-2xl mx-auto">
            Choose the plan that fits your learning needs. All plans include access to our community.
          </p>
          
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-lg transition-colors ${
                billingCycle === 'monthly' 
                  ? 'bg-[#1B3A6B] text-white' 
                  : 'bg-surface-container-low text-[#44474F]'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-lg transition-colors flex items-center gap-2 ${
                billingCycle === 'yearly' 
                  ? 'bg-[#1B3A6B] text-white' 
                  : 'bg-surface-container-low text-[#44474F]'
              }`}
            >
              Yearly
              <span className="text-xs bg-[#10B981] text-white px-2 py-0.5 rounded-full">Save 20%</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {PLANS.map((plan) => (
            <div
              key={plan.id}
              className={`relative rounded-2xl p-6 border-2 transition-all ${
                plan.popular 
                  ? 'border-[#904D00] bg-white shadow-xl' 
                  : 'border-[#E5E7EB] bg-white'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#904D00] text-white px-3 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}
              
              <div className="text-center mb-6">
                <h3 className="text-xl font-semibold text-[#191c1d] mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-[#1B3A6B]">₹{plan.price}</span>
                  <span className="text-[#44474F]">/{plan.period}</span>
                </div>
                <p className="text-sm text-[#44474F] mt-2">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    {feature.included ? (
                      <Check className="text-[#10B981] flex-shrink-0" size={18} />
                    ) : (
                      <X className="text-[#C4C6D0] flex-shrink-0" size={18} />
                    )}
                    <span className={feature.included ? 'text-[#191c1d]' : 'text-[#C4C6D0]'}>
                      {feature.name}
                    </span>
                  </li>
                ))}
              </ul>

              <Link
                href="/auth/register"
                className={`block w-full py-3 rounded-xl text-center font-medium transition-colors ${
                  plan.popular
                    ? 'bg-[#904D00] text-white hover:bg-[#6e3900]'
                    : 'bg-[#1B3A6B]/10 text-[#1B3A6B] hover:bg-[#1B3A6B]/20'
                }`}
              >
                {plan.price === 0 ? 'Get Started' : 'Subscribe Now'}
              </Link>
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl p-8 mb-16">
          <h2 className="text-2xl font-bold text-center text-[#1B3A6B] mb-8">
            Frequently Asked Questions
          </h2>
          <div className="max-w-3xl mx-auto space-y-4">
            {FAQS.map((faq, index) => (
              <div key={index} className="border border-[#E5E7EB] rounded-xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between p-4 text-left bg-surface-container-low"
                >
                  <span className="font-medium text-[#191c1d]">{faq.q}</span>
                  <span className={`transform transition-transform ${openFaq === index ? 'rotate-180' : ''}`}>
                    ▼
                  </span>
                </button>
                {openFaq === index && (
                  <div className="p-4 bg-white">
                    <p className="text-[#44474F]">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-xl font-semibold text-[#191c1d] mb-4">
            Need a custom plan for your school or coaching?
          </h3>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B3A6B] text-white rounded-xl hover:bg-[#002452] transition-colors"
          >
            Contact Sales
            <span>→</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
