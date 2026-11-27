import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function GeneralMarriagePage() {
  return (
    <SchemePageTemplate
      slug="general-marriage"
      schemeName="General Marriage Application"
      category="Marriage"
      shortDesc="Financial grant for daughter wedding of registered needy members"
      maxBenefit="₹1,00,000 grant"
      eligibility="Minimum 6 months active membership, Annual family income under ₹2.5 Lakhs"
      documents={['Marriage Card', 'Age Proof of Bride/Groom', 'Income Certificate', 'Aadhaar Card']}
    />
  );
}
