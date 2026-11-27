import { SchemePageTemplate } from '@/components/shared/SchemePageTemplate';

export default function DisabilityCyclePage() {
  return (
    <SchemePageTemplate
      slug="disability-cycle"
      schemeName="Disability Cycle Distribution"
      category="Empowerment"
      shortDesc="Hand-cranked or motorized tricycle distribution for mobility impaired individuals"
      maxBenefit="Tricycle Unit (Worth ₹18,500)"
      eligibility="Government 40%+ locomotor disability certificate holder"
      documents={['Divyangjan Certificate', 'Doctor Medical Assessment', 'UDID Card']}
    />
  );
}
