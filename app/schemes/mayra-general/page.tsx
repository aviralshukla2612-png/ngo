import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function MayraGeneralPage() {
  return (
    <SchemePageTemplate
      slug="mayra-general"
      schemeName="Mayra General Application"
      category="Support"
      shortDesc="Traditional maternal blessing financial aid for sister family ceremonies"
      maxBenefit="₹50,000 aid"
      eligibility="Active member with verified socio-economic hardship"
      documents={['Mayra Invitation Letter', 'Sarpanch/Parshad Recommendation', 'Bank Details']}
    />
  );
}
