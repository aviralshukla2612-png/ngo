import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function MarriageCongratulationsPage() {
  return (
    <SchemePageTemplate
      slug="marriage-congratulations"
      schemeName="Marriage Congratulations Payment"
      category="Marriage"
      shortDesc="Aashirwad gift assistance token transferred prior to wedding ceremony"
      maxBenefit="₹21,000 cash gift"
      eligibility="Daughter wedding of verified member with valid invitation card"
      documents={['Wedding Invitation', 'Bank Account Proof', 'Membership Passbook']}
    />
  );
}
