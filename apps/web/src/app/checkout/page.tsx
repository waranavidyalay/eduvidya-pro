'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { 
  CreditCard, Smartphone, Building2, Check, Lock, 
  GraduationCap, ArrowLeft, ArrowRight, Shield
} from 'lucide-react';

interface CheckoutProps {
  params: Promise<{ id: string }>;
}

interface Plan {
  id: string;
  name: string;
  price: number;
  originalPrice: number;
  features: string[];
}

const PLANS: Plan[] = [
  { id: 'basic', name: 'Basic', price: 99, originalPrice: 199, features: ['Unlimited AI doubts', 'Full video library', '5 recorded sessions'] },
  { id: 'standard', name: 'Standard', price: 299, originalPrice: 599, features: ['All Basic features', 'Parent dashboard', 'Mock tests (5/month)', 'WhatsApp reports'] },
  { id: 'premium', name: 'Premium', price: 599, originalPrice: 1199, features: ['All Standard', '2 live sessions/month', 'Photo-to-solution', 'Priority support', 'Certificate courses'] },
  { id: 'competitive', name: 'Competitive', price: 899, originalPrice: 1799, features: ['All Premium', 'Unlimited live sessions', 'Full test series', '1:1 AI mock interview'] },
];

const PAYMENT_METHODS = [
  { id: 'upi', name: 'UPI', icon: Smartphone, desc: 'Google Pay, PhonePe, Paytm' },
  { id: 'card', name: 'Debit/Credit Card', icon: CreditCard, desc: 'Visa, Mastercard, RuPay' },
  { id: 'netbanking', name: 'Net Banking', icon: Building2, desc: 'All major banks' },
  { id: 'wallet', name: 'Wallet', icon: Smartphone, desc: 'Paytm, Amazon Pay' },
];

export default function CheckoutPage({ params }: CheckoutProps) {
  const [selectedPlan, setSelectedPlan] = useState(PLANS[2]); // Premium default
  const [paymentMethod, setPaymentMethod] = useState('upi');
  const [isProcessing, setIsProcessing] = useState(false);
  const router = useRouter();

  const handlePayment = async () => {
    setIsProcessing(true);
    // Simulate payment processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    router.push('/payment/success');
  };

  return (
    <div className="min-h-screen bg-surface">
      {/* Header */}
      <header className="bg-white border-b border-[#C4C6D0]/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <GraduationCap className="w-8 h-8 text-[#1B3A6B]" />
              <span className="text-xl font-bold text-[#1B3A6B]">EduVidya Pro</span>
            </Link>
            <div className="flex items-center gap-2 text-sm text-[#44474F]">
              <Lock className="w-4 h-4 text-[#10B981]" />
              Secure Checkout
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/courses" className="inline-flex items-center gap-2 text-[#44474F] hover:text-[#1B3A6B] mb-6">
          <ArrowLeft className="w-4 h-4" />
          Back to Plans
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Plan Selection */}
          <div className="lg:col-span-2 space-y-6">
            {/* Select Plan */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">Select Plan</h2>
              <div className="space-y-3">
                {PLANS.map((plan) => (
                  <label
                    key={plan.id}
                    className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      selectedPlan.id === plan.id
                        ? 'border-[#904D00] bg-[#FFF4E6]'
                        : 'border-[#C4C6D0]/20 hover:border-[#1B3A6B]/30'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="plan"
                        checked={selectedPlan.id === plan.id}
                        onChange={() => setSelectedPlan(plan)}
                        className="w-4 h-4 text-[#904D00]"
                      />
                      <div>
                        <p className="font-semibold text-[#1B3A6B]">{plan.name}</p>
                        <p className="text-sm text-[#44474F]">{plan.features[0]}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xl font-bold text-[#1B3A6B]">₹{plan.price}</p>
                      <p className="text-sm text-[#44474F] line-through">₹{plan.originalPrice}</p>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">Payment Method</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {PAYMENT_METHODS.map((method) => (
                  <label
                    key={method.id}
                    className={`flex flex-col items-center p-4 rounded-lg border-2 cursor-pointer transition-colors ${
                      paymentMethod === method.id
                        ? 'border-[#904D00] bg-[#FFF4E6]'
                        : 'border-[#C4C6D0]/20 hover:border-[#1B3A6B]/30'
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      value={method.id}
                      checked={paymentMethod === method.id}
                      onChange={() => setPaymentMethod(method.id)}
                      className="sr-only"
                    />
                    <method.icon className={`w-8 h-8 mb-2 ${paymentMethod === method.id ? 'text-[#904D00]' : 'text-[#44474F]'}`} />
                    <span className="text-sm font-medium text-[#191c1d]">{method.name}</span>
                    <span className="text-xs text-[#44474F] text-center mt-1">{method.desc}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Payment Details */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">Payment Details</h2>
              
              {paymentMethod === 'upi' && (
                <div>
                  <label className="block text-sm font-medium text-[#44474F] mb-2">UPI ID</label>
                  <input
                    type="text"
                    placeholder="yourname@upi"
                    className="w-full px-4 py-3 rounded-lg border border-[#C4C6D0]/20 bg-surface-container-low focus:border-[#1B3A6B] outline-none"
                  />
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-[#44474F] mb-2">Card Number</label>
                    <input
                      type="text"
                      placeholder="1234 5678 9012 3456"
                      className="w-full px-4 py-3 rounded-lg border border-[#C4C6D0]/20 bg-surface-container-low focus:border-[#1B3A6B] outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-[#44474F] mb-2">Expiry</label>
                      <input
                        type="text"
                        placeholder="MM/YY"
                        className="w-full px-4 py-3 rounded-lg border border-[#C4C6D0]/20 bg-surface-container-low focus:border-[#1B3A6B] outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#44474F] mb-2">CVV</label>
                      <input
                        type="text"
                        placeholder="123"
                        className="w-full px-4 py-3 rounded-lg border border-[#C4C6D0]/20 bg-surface-container-low focus:border-[#1B3A6B] outline-none"
                      />
                    </div>
                  </div>
                </div>
              )}

              <div className="mt-4 flex items-center gap-2 text-sm text-[#44474F]">
                <Shield className="w-4 h-4 text-[#10B981]" />
                Your payment is secured with 256-bit SSL encryption
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="space-y-6">
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6 sticky top-24">
              <h2 className="text-lg font-semibold text-[#1B3A6B] mb-4">Order Summary</h2>
              
              <div className="space-y-3 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-[#44474F]">Plan</span>
                  <span className="font-medium text-[#191c1d]">{selectedPlan.name}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#44474F]">Duration</span>
                  <span className="font-medium text-[#191c1d]">Monthly</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-[#44474F]">GST (18%)</span>
                  <span className="font-medium text-[#191c1d]">₹{Math.round(selectedPlan.price * 0.18)}</span>
                </div>
              </div>

              <div className="border-t border-[#C4C6D0]/20 pt-4 mb-4">
                <div className="flex justify-between">
                  <span className="font-semibold text-[#1B3A6B]">Total</span>
                  <span className="text-2xl font-bold text-[#1B3A6B]">₹{selectedPlan.price + Math.round(selectedPlan.price * 0.18)}</span>
                </div>
              </div>

              <button
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full py-3 bg-[#904D00] hover:bg-[#6e3900] text-white font-semibold rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isProcessing ? (
                  <>Processing...</>
                ) : (
                  <>
                    Pay ₹{selectedPlan.price + Math.round(selectedPlan.price * 0.18)} <ArrowRight className="w-5 h-5" />
                  </>
                )}
              </button>

              <p className="text-xs text-[#44474F] text-center mt-4">
                By completing this purchase you agree to our Terms of Service
              </p>
            </div>

            {/* Plan Features */}
            <div className="bg-white rounded-xl border border-[#C4C6D0]/20 p-6">
              <h3 className="font-semibold text-[#1B3A6B] mb-3">Plan Features</h3>
              <ul className="space-y-2">
                {selectedPlan.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2 text-sm text-[#44474F]">
                    <Check className="w-4 h-4 text-[#10B981]" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}