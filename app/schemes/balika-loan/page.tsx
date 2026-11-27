import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function BalikaLoanPage() {
  return (
    <SchemePageTemplate
      slug="balika-loan"
      schemeName="Balika Loan Application"
      category="Financial"
      shortDesc="Zero-interest micro loan assistance for girl child higher education or skills"
      maxBenefit="₹75,00,0 zero interest"
      eligibility="Member with daughter pursuing vocational or college graduation"
      documents={['College Fee Receipt', 'Marksheets', 'Guardian Undertaking']}
    />
  );
}
