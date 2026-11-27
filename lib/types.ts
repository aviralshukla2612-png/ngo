export interface Member {
  id: string; // e.g. FM012345
  name: string;
  fatherName: string;
  husbandName?: string;
  dob: string;
  gender: 'Male' | 'Female' | 'Other';
  mobile: string;
  alternateMobile?: string;
  email?: string;
  occupation: string;
  maritalStatus: 'Single' | 'Married' | 'Widowed' | 'Divorced';
  photoUrl: string;
  address: {
    houseNo: string;
    street: string;
    area: string;
    village?: string;
    city: string;
    district: string;
    state: string;
    pinCode: string;
    fullAddress: string;
  };
  family: {
    headName: string;
    memberCount: number;
    emergencyContact: string;
    relationship: string;
    contactNumber: string;
  };
  agentId: string;
  agentName: string;
  enrollmentDate: string;
  enrollmentArea: string;
  membership: {
    type: 'Standard' | 'Silver' | 'Gold' | 'Platinum' | 'Life';
    planPeriod: 'Monthly' | 'Yearly';
    registrationFee: number;
    subscriptionAmount: number;
    startDate: string;
    validityDate: string;
    selectedSchemes: string[];
    status: 'Active' | 'Inactive' | 'Pending Renewal';
  };
  documents: {
    photo: boolean;
    idProof: boolean;
    addressProof: boolean;
    other: string;
  };
  bonds: Array<{
    bondNo: string;
    date: string;
    type: string;
  }>;
  receipts: Array<{
    receiptNo: string;
    amount: number;
    date: string;
    type: string;
  }>;
  totalPaid: number;
}

export interface Agent {
  id: string; // e.g. AGT-101
  name: string;
  photoUrl: string;
  mobile: string;
  alternateMobile?: string;
  address: string;
  district: string;
  joiningDate: string;
  assignedArea: string;
  commissionType: 'percentage' | 'fixed';
  commissionRate: number; // e.g. 10% or 200 INR per enrollment
  status: 'Active' | 'Inactive';
  totalEnrollments: number;
  activeMembers: number;
  totalCollections: number;
  commissionEarned: number;
  commissionPaid: number;
  outstandingCommission: number;
}

export interface WelfareScheme {
  id: string;
  slug: string;
  name: string;
  category: 'Marriage' | 'Support' | 'Insurance' | 'Empowerment' | 'Financial';
  icon: string;
  shortDesc: string;
  maxBenefit: string;
  eligibilityCriteria: string;
  requiredDocuments: string[];
}

export interface SchemeApplication {
  id: string; // e.g. APP-1042
  schemeId: string;
  schemeSlug: string;
  schemeName: string;
  memberId: string;
  memberName: string;
  applicantName: string;
  mobile: string;
  applicationDate: string;
  requestedAmount: number;
  approvedAmount?: number;
  status: 'Pending' | 'Collecting' | 'Approved' | 'Disbursed' | 'Rejected';
  details: Record<string, any>;
  documents: string[];
  paymentDetails?: {
    amount: number;
    date: string;
    mode: string;
    refNo: string;
    receiptNo: string;
  };
  remarks?: string;
}

export interface AssistanceRequest {
  id: string; // e.g. REQ-0142
  memberId: string;
  memberName: string;
  memberMobile: string;
  memberPhoto: string;
  memberAddress: string;
  category: 'Marriage' | 'Medical' | 'Education' | 'Family Emergency' | 'Financial Difficulty' | 'Other';
  requestedAmount: number;
  collectedAmount: number;
  disbursedAmount: number;
  purpose: string;
  description: string;
  requestDate: string;
  priority: 'Low' | 'Medium' | 'High' | 'Urgent';
  needDate: string;
  status: 'Draft' | 'Published' | 'Collecting' | 'Partially Funded' | 'Fund Complete' | 'Partially Disbursed' | 'Disbursed' | 'Closed' | 'Cancelled';
  contributors: Array<{
    id: string;
    name: string;
    memberId?: string;
    amount: number;
    date: string;
    mode: string;
    refNo: string;
    receiptNo: string;
    isExternal?: boolean;
    sourceName?: string;
  }>;
  disbursements: Array<{
    id: string;
    amount: number;
    date: string;
    bankName: string;
    accountHolder: string;
    accountNumber: string;
    ifsc: string;
    utr: string;
    voucherNo: string;
    remarks?: string;
  }>;
  timeline: Array<{
    id: string;
    date: string;
    action: string;
    note: string;
    author: string;
  }>;
}

export interface Contribution {
  id: string;
  requestId: string;
  beneficiaryName: string;
  contributorName: string;
  contributorMemberId?: string;
  amount: number;
  date: string;
  paymentMode: string;
  reference: string;
  receiptNo: string;
  status: 'Completed' | 'Pending';
  isExternal?: boolean;
  sourceName?: string;
  collectedBy: string;
  remarks?: string;
}

export interface Disbursement {
  id: string;
  requestId: string;
  memberId: string;
  beneficiaryName: string;
  bankName: string;
  accountHolder: string;
  accountNumber: string;
  ifsc: string;
  amount: number;
  date: string;
  method: string;
  utr: string;
  voucherNo: string;
  remarks?: string;
}

export interface InsurancePlan {
  id: string;
  name: string;
  code: string;
  premiumAmount: number;
  premiumFrequency: 'Monthly' | 'Quarterly' | 'Yearly';
  coverageAmount: number;
  eligibility: string;
  provider: string;
  policyPeriodYears: number;
  activeCount: number;
}

export interface InsurancePolicy {
  id: string;
  policyNumber: string;
  memberId: string;
  memberName: string;
  planId: string;
  planName: string;
  nomineeName: string;
  nomineeRelation: string;
  premiumAmount: number;
  coverageAmount: number;
  startDate: string;
  expiryDate: string;
  status: 'Active' | 'Lapsed' | 'Claimed';
  premiumHistory: Array<{
    id: string;
    date: string;
    amount: number;
    mode: string;
    receiptNo: string;
    nextDueDate: string;
  }>;
}

export interface BulkEmiRecord {
  id: string;
  memberId: string;
  memberName: string;
  schemeType: 'Marriage' | 'Suraksha Bima' | 'Mayra';
  emiAmount: number;
  paidAmount: number;
  outstandingAmount: number;
  month: string;
  status: 'Paid' | 'Pending' | 'Partial';
  agentId: string;
  agentName: string;
  paymentMode?: string;
  refNo?: string;
  receiptNo?: string;
  selected?: boolean;
}

export interface PaymentRecord {
  id: string;
  transactionId: string;
  memberId?: string;
  memberName: string;
  type:
    | 'Membership Registration'
    | 'Membership Subscription'
    | 'Marriage Payment'
    | 'Mayra Payment'
    | 'Insurance Premium'
    | 'EMI Collection'
    | 'Member Contribution'
    | 'Agent Commission'
    | 'Beneficiary Disbursement'
    | 'Office Expense'
    | 'Other Collection';
  amount: number;
  mode: 'Cash' | 'UPI' | 'Bank Transfer' | 'Cheque' | 'Demand Draft';
  date: string;
  reference: string;
  status: 'Completed' | 'Pending' | 'Failed';
  receiptNo?: string;
  voucherNo?: string;
  collectedBy?: string;
  remarks?: string;
}

export interface OrgSettings {
  orgName: string;
  tagline: string;
  regNumber: string;
  panNumber: string;
  address: string;
  contactNumber: string;
  email: string;
  website: string;
  authorizedSignatory: string;
  signatoryDesignation: string;
  sealText: string;
}
