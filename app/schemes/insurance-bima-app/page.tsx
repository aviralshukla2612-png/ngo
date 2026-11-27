import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function InsuranceBimaAppPage() {
  return (
    <SchemePageTemplate
      slug="insurance-bima-app"
      schemeName="Insurance Bima Application"
      category="Insurance"
      shortDesc="Group community accident & health protective cover for head of family"
      maxBenefit="₹2,00,000 coverage"
      eligibility="Aged 18 to 65 years, active membership subscription"
      documents={['Age Proof', 'Nominee Aadhaar', 'Health Self-Declaration']}
    />
  );
}
