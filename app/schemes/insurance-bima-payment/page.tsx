import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function InsuranceBimaPaymentPage() {
  return (
    <SchemePageTemplate
      slug="insurance-bima-payment"
      schemeName="Insurance Bima Payment"
      category="Insurance"
      shortDesc="Collection and official receipt generation for policy premium renewals"
      maxBenefit="Official premium acknowledgment"
      eligibility="Enrolled under Group Suraksha Bima Scheme"
      documents={['Previous Premium Receipt', 'Policy Card']}
    />
  );
}
