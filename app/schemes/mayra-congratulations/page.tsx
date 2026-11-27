import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function MayraCongratulationsPage() {
  return (
    <SchemePageTemplate
      slug="mayra-congratulations"
      schemeName="Mayra Congratulations Payment"
      category="Support"
      shortDesc="Direct celebration shagun transfer for traditional maternal gifts"
      maxBenefit="₹11,000 shagun"
      eligibility="Member in good standing with timely EMI/subscription"
      documents={['Ceremony Invite', 'Family ID Proof']}
    />
  );
}
