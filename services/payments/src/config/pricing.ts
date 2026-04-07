export const SUBSCRIPTION_PRICING = {
  BASIC: {
    monthly: 9900,
    annual: 79900,
    name: 'Basic',
    features: {
      aiDoubtLimit: -1,
      videoLessonsLimit: -1,
      liveSessionsLimit: 0,
      mockTestsLimit: 0,
      recordedReplaysLimit: 2,
    },
  },
  STANDARD: {
    monthly: 29900,
    annual: 249900,
    name: 'Standard',
    features: {
      aiDoubtLimit: -1,
      videoLessonsLimit: -1,
      liveSessionsLimit: 0,
      mockTestsLimit: 5,
      recordedReplaysLimit: -1,
    },
  },
  PREMIUM: {
    monthly: 59900,
    annual: 499900,
    name: 'Premium',
    features: {
      aiDoubtLimit: -1,
      videoLessonsLimit: -1,
      liveSessionsLimit: 2,
      mockTestsLimit: -1,
      recordedReplaysLimit: -1,
    },
  },
  COMPETITIVE: {
    monthly: 89900,
    annual: 749900,
    name: 'Competitive',
    features: {
      aiDoubtLimit: -1,
      videoLessonsLimit: -1,
      liveSessionsLimit: -1,
      mockTestsLimit: -1,
      recordedReplaysLimit: -1,
    },
  },
} as const;

export type SubscriptionPlanKey = keyof typeof SUBSCRIPTION_PRICING;
export type BillingCycle = 'MONTHLY' | 'ANNUAL';

export function getPlanPrice(plan: SubscriptionPlanKey, billingCycle: BillingCycle): number {
  return SUBSCRIPTION_PRICING[plan][billingCycle];
}

export function getPlanFeatures(plan: SubscriptionPlanKey) {
  return SUBSCRIPTION_PRICING[plan].features;
}

export const GST_PERCENT = 18;

export function calculateGST(amount: number): { baseAmount: number; gstAmount: number; total: number } {
  const baseAmount = Math.round((amount * 100) / (100 + GST_PERCENT));
  const gstAmount = amount - baseAmount;
  return { baseAmount, gstAmount, total: amount };
}

export const PLATFORM_COMMISSION = 15;

export function calculateTutorShare(amount: number): { tutorShare: number; platformFee: number } {
  const tutorShare = Math.round((amount * (100 - PLATFORM_COMMISSION)) / 100);
  const platformFee = amount - tutorShare;
  return { tutorShare, platformFee };
}
