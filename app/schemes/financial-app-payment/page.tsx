import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function FinancialAppPaymentPage() {
  return (
    <SchemePageTemplate
      slug="financial-app-payment"
      schemeName="Financial Application Payment"
      category="Financial"
      shortDesc="Urgent emergency grants for medical treatment and sudden hardship"
      maxBenefit="₹50,000 emergency grant"
      eligibility="Immediate verified hospitalisation or acute crisis"
      documents={['Hospital Estimate/Bills', 'Doctor Prescription', 'Ward Slip']}
    />
  );
}
