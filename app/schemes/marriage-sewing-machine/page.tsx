import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function MarriageSewingMachinePage() {
  return (
    <SchemePageTemplate
      slug="marriage-sewing-machine"
      schemeName="Marriage Sewing Machine Distribution"
      category="Support"
      shortDesc="Brand new high-speed sewing machine kit gifted for self-reliance"
      maxBenefit="1 Sewing Machine Kit (Worth ₹15,000)"
      eligibility="Bride from economically weaker rural or urban family"
      documents={['Marriage Proof', 'Address Proof', 'Beneficiary Photo']}
    />
  );
}
