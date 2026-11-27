import { jsPDF } from 'jspdf';
import { OrgSettings, Member, PaymentRecord, Contribution, Disbursement } from './types';
import { formatDate, numberToWordsINR } from './utils';

// Helper to draw watermark
function drawDemoWatermark(doc: jsPDF, pageWidth: number, pageHeight: number) {
  doc.saveGraphicsState();
  doc.setTextColor(220, 220, 225);
  doc.setFontSize(44);
  doc.setFont('helvetica', 'bold');
  // Rotate and write across page
  doc.text('CLIENT DEMO PROTOTYPE', pageWidth / 2, pageHeight / 2, {
    align: 'center',
    angle: 45,
  });
  doc.restoreGraphicsState();
}

// 1. Membership Bond PDF
export function generateMembershipBondPDF(member: Member, settings: OrgSettings) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  drawDemoWatermark(doc, pageWidth, pageHeight);

  // Outer Decorative Borders
  doc.setDrawColor(198, 151, 63); // Gold #C6973F
  doc.setLineWidth(1.5);
  doc.rect(8, 8, pageWidth - 16, pageHeight - 16);

  doc.setDrawColor(23, 36, 59); // Navy #17243B
  doc.setLineWidth(0.5);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

  // Top Crest / Header
  doc.setFillColor(23, 36, 59);
  doc.rect(12, 12, pageWidth - 24, 30, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.text(settings.orgName.toUpperCase(), pageWidth / 2, 22, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(198, 151, 63); // Gold
  doc.text(settings.tagline, pageWidth / 2, 28, { align: 'center' });

  doc.setFontSize(8);
  doc.setTextColor(220, 225, 235);
  doc.text(`Reg. No: ${settings.regNumber} | PAN: ${settings.panNumber} | Contact: ${settings.contactNumber}`, pageWidth / 2, 34, { align: 'center' });

  // Certificate Title Ribbon
  doc.setFillColor(198, 151, 63);
  doc.rect(35, 46, pageWidth - 70, 9, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('MEMBERSHIP & WELFARE SCHEME BOND', pageWidth / 2, 52, { align: 'center' });

  // Certificate Reference Row
  doc.setTextColor(32, 41, 56);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  const bondNo = member.bonds?.[0]?.bondNo || `BOND-2024-${member.id}`;
  doc.text(`Bond No: ${bondNo}`, 16, 62);
  doc.text(`Date of Issue: ${formatDate(member.enrollmentDate || new Date().toISOString())}`, pageWidth - 16, 62, { align: 'right' });

  // Member ID Badge
  doc.setFillColor(232, 245, 238); // light green bg
  doc.roundedRect(16, 67, 70, 8, 2, 2, 'F');
  doc.setTextColor(22, 132, 91); // success green
  doc.setFontSize(9);
  doc.text(`MEMBER ID: ${member.id}`, 20, 72.5);

  doc.setTextColor(113, 128, 150);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.text(`Enrollment Area: ${member.enrollmentArea}`, pageWidth - 16, 72.5, { align: 'right' });

  // Member Particulars Table Box
  let y = 80;
  doc.setFillColor(246, 247, 250);
  doc.rect(16, y, pageWidth - 32, 70, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.rect(16, y, pageWidth - 32, 70, 'S');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(23, 36, 59);

  // Row 1
  doc.text('Member Full Name:', 20, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.text(member.name, 60, y + 8);

  doc.setFont('helvetica', 'bold');
  doc.text('Gender / DOB:', 120, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.text(`${member.gender} / ${formatDate(member.dob)}`, 150, y + 8);

  // Row 2
  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.text("Father's Name:", 20, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.text(member.fatherName || 'N/A', 60, y + 8);

  doc.setFont('helvetica', 'bold');
  doc.text('Mobile Number:', 120, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.text(member.mobile, 150, y + 8);

  // Row 3
  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.text('Spouse / Head Name:', 20, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.text(member.husbandName || member.family?.headName || 'Self', 60, y + 8);

  doc.setFont('helvetica', 'bold');
  doc.text('Occupation:', 120, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.text(member.occupation, 150, y + 8);

  // Row 4
  y += 10;
  doc.setFont('helvetica', 'bold');
  doc.text('Residential Address:', 20, y + 8);
  doc.setFont('helvetica', 'normal');
  const splitAddr = doc.splitTextToSize(member.address?.fullAddress || '', 130);
  doc.text(splitAddr, 60, y + 8);

  // Row 5
  y += 14;
  doc.setFont('helvetica', 'bold');
  doc.text('Assigned Agent:', 20, y + 8);
  doc.setFont('helvetica', 'normal');
  doc.text(`${member.agentName} (${member.agentId})`, 60, y + 8);

  doc.setFont('helvetica', 'bold');
  doc.text('Membership Tier:', 120, y + 8);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(198, 151, 63);
  doc.text(`${member.membership.type} Plan (${member.membership.planPeriod})`, 150, y + 8);

  // Scheme Enrolled Section
  y = 158;
  doc.setTextColor(23, 36, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('ENROLLED WELFARE SCHEMES & BENEFIT ENTITLEMENTS', 16, y);

  y += 4;
  doc.setFillColor(255, 255, 255);
  doc.setDrawColor(226, 232, 240);
  doc.rect(16, y, pageWidth - 32, 40, 'FD');

  const schemes = member.membership.selectedSchemes || ['General Marriage Application', 'Insurance Bima Application'];
  schemes.forEach((sch, idx) => {
    doc.setFillColor(198, 151, 63);
    doc.circle(22, y + 8 + idx * 8, 1.5, 'F');
    doc.setTextColor(32, 41, 56);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.text(sch, 27, y + 9 + idx * 8);
    doc.setTextColor(22, 132, 91);
    doc.setFont('helvetica', 'bold');
    doc.text('COVERED', 160, y + 9 + idx * 8);
  });

  // Terms and Declaration
  y = 208;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(23, 36, 59);
  doc.text('TERMS OF BENEFIT & COMMUNITY COVENANT:', 16, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(113, 128, 150);
  const termsText =
    '1. This bond certifies official non-profit beneficiary membership in the Foundation Welfare Support System.\n' +
    '2. Benefits are disbursed pursuant to verified socio-economic eligibility criteria and community corpus availability.\n' +
    '3. Regular payment of monthly/yearly contribution ensures uninterrupted active status and emergency assistance coverage.\n' +
    '4. DEMO NOTICE: This document is generated for demonstration and evaluation purposes and does not represent an external statutory financial product.';
  doc.text(termsText, 16, y + 5);

  // Seals and Signatures
  y = 245;

  // Digital Seal Stamp
  doc.setDrawColor(198, 151, 63);
  doc.setLineWidth(1);
  doc.circle(38, y + 10, 14);
  doc.setFontSize(6.5);
  doc.setTextColor(198, 151, 63);
  doc.setFont('helvetica', 'bold');
  doc.text('FOUNDATION', 38, y + 6, { align: 'center' });
  doc.text('MANAGEMENT', 38, y + 10, { align: 'center' });
  doc.text('OFFICIAL SEAL', 38, y + 14, { align: 'center' });
  doc.text('* DEMO *', 38, y + 18, { align: 'center' });

  // Member Signature Box
  doc.setDrawColor(200, 200, 200);
  doc.setLineWidth(0.5);
  doc.line(75, y + 20, 115, y + 20);
  doc.setTextColor(113, 128, 150);
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.text('Signature of Member', 95, y + 24, { align: 'center' });

  // Authorized Signatory
  doc.line(145, y + 20, pageWidth - 16, y + 20);
  doc.setTextColor(23, 36, 59);
  doc.setFontSize(8.5);
  doc.setFont('helvetica', 'bold');
  doc.text(settings.authorizedSignatory, 168, y + 16, { align: 'center' });
  doc.setTextColor(113, 128, 150);
  doc.setFontSize(7.5);
  doc.setFont('helvetica', 'normal');
  doc.text(settings.signatoryDesignation, 168, y + 24, { align: 'center' });

  // Footer Note
  doc.setFontSize(7);
  doc.setTextColor(160, 174, 192);
  doc.text('Generated electronically via NGO Foundation Management Portal — Demo Prototype', pageWidth / 2, pageHeight - 12, { align: 'center' });

  return doc;
}

// 2. Official Payment Receipt PDF
export function generatePaymentReceiptPDF(receipt: {
  receiptNo: string;
  date: string;
  memberId?: string;
  memberName: string;
  mobile?: string;
  scheme?: string;
  purpose: string;
  amount: number;
  paymentMode: string;
  refNo: string;
  collectedBy: string;
}, settings: OrgSettings) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  drawDemoWatermark(doc, pageWidth, pageHeight);

  // Border
  doc.setDrawColor(198, 151, 63);
  doc.setLineWidth(1);
  doc.rect(10, 10, pageWidth - 20, 160);

  // Header Box
  doc.setFillColor(23, 36, 59);
  doc.rect(12, 12, pageWidth - 24, 25, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(settings.orgName.toUpperCase(), pageWidth / 2, 21, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(198, 151, 63);
  doc.text(settings.tagline, pageWidth / 2, 26, { align: 'center' });

  doc.setTextColor(220, 225, 235);
  doc.setFontSize(7.5);
  doc.text(`${settings.address} | Contact: ${settings.contactNumber}`, pageWidth / 2, 31, { align: 'center' });

  // Badge
  doc.setFillColor(198, 151, 63);
  doc.rect(30, 40, pageWidth - 60, 7, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.text('OFFICIAL PAYMENT RECEIPT / ACKNOWLEDGEMENT', pageWidth / 2, 45, { align: 'center' });

  // Receipt Metas
  let y = 54;
  doc.setTextColor(32, 41, 56);
  doc.setFontSize(9);
  doc.text(`Receipt No: ${receipt.receiptNo}`, 16, y);
  doc.text(`Receipt Date: ${formatDate(receipt.date)}`, pageWidth - 16, y, { align: 'right' });

  y += 7;
  doc.setFillColor(246, 247, 250);
  doc.rect(14, y, pageWidth - 28, 55, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.rect(14, y, pageWidth - 28, 55, 'S');

  // Fields inside table
  const startY = y + 7;
  doc.setFont('helvetica', 'bold');
  doc.text('Member ID:', 18, startY);
  doc.setFont('helvetica', 'normal');
  doc.text(receipt.memberId || 'EXTERNAL / DONOR', 55, startY);

  doc.setFont('helvetica', 'bold');
  doc.text('Member / Payer:', 18, startY + 8);
  doc.setFont('helvetica', 'normal');
  doc.text(receipt.memberName, 55, startY + 8);

  doc.setFont('helvetica', 'bold');
  doc.text('Scheme / Account:', 18, startY + 16);
  doc.setFont('helvetica', 'normal');
  doc.text(receipt.scheme || 'Foundation Welfare Corpus', 55, startY + 16);

  doc.setFont('helvetica', 'bold');
  doc.text('Payment Purpose:', 18, startY + 24);
  doc.setFont('helvetica', 'normal');
  doc.text(receipt.purpose, 55, startY + 24);

  doc.setFont('helvetica', 'bold');
  doc.text('Payment Mode & Ref:', 18, startY + 32);
  doc.setFont('helvetica', 'normal');
  doc.text(`${receipt.paymentMode} (Ref: ${receipt.refNo || 'N/A'})`, 55, startY + 32);

  doc.setFont('helvetica', 'bold');
  doc.text('Collected By:', 18, startY + 40);
  doc.setFont('helvetica', 'normal');
  doc.text(receipt.collectedBy || 'Admin Desk', 55, startY + 40);

  // Highlighted Amount Box
  y = 125;
  doc.setFillColor(232, 245, 238);
  doc.roundedRect(14, y, pageWidth - 28, 16, 2, 2, 'F');
  doc.setDrawColor(22, 132, 91);
  doc.roundedRect(14, y, pageWidth - 28, 16, 2, 2, 'S');

  doc.setTextColor(22, 132, 91);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(`Amount Received: INR ${receipt.amount.toLocaleString('en-IN')}/-`, 18, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(32, 41, 56);
  doc.text(`In Words: ${numberToWordsINR(receipt.amount)}`, 18, y + 13);

  // Signature Block
  y = 148;
  doc.setFontSize(7.5);
  doc.setTextColor(113, 128, 150);
  doc.text('* This is a computer generated demo transaction receipt.', 16, y + 14);

  doc.setDrawColor(180, 180, 180);
  doc.line(pageWidth - 65, y + 10, pageWidth - 16, y + 10);
  doc.setTextColor(23, 36, 59);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.text('Authorized Signatory', pageWidth - 40, y + 14, { align: 'center' });

  return doc;
}

// 3. Beneficiary Disbursement Voucher PDF
export function generateDisbursementVoucherPDF(disbursement: Disbursement, settings: OrgSettings) {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();

  drawDemoWatermark(doc, pageWidth, pageHeight);

  // Border
  doc.setDrawColor(23, 36, 59);
  doc.setLineWidth(1);
  doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

  // Header Box
  doc.setFillColor(23, 36, 59);
  doc.rect(12, 12, pageWidth - 24, 25, 'F');

  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(settings.orgName.toUpperCase(), pageWidth / 2, 21, { align: 'center' });

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(198, 151, 63);
  doc.text(settings.tagline, pageWidth / 2, 27, { align: 'center' });

  // Voucher Ribbon
  doc.setFillColor(22, 132, 91); // green
  doc.rect(30, 42, pageWidth - 60, 8, 'F');
  doc.setTextColor(255, 255, 255);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.text('DIRECT BENEFICIARY BANK DISBURSEMENT VOUCHER', pageWidth / 2, 47.5, { align: 'center' });

  let y = 57;
  doc.setTextColor(32, 41, 56);
  doc.setFontSize(9);
  doc.text(`Voucher No: ${disbursement.voucherNo}`, 16, y);
  doc.text(`Transfer Date: ${formatDate(disbursement.date)}`, pageWidth - 16, y, { align: 'right' });

  y += 7;
  doc.text(`Request Reference: ${disbursement.requestId}`, 16, y);
  doc.text(`Beneficiary Member ID: ${disbursement.memberId}`, pageWidth - 16, y, { align: 'right' });

  // Bank Transfer Summary Card
  y += 6;
  doc.setFillColor(246, 247, 250);
  doc.rect(14, y, pageWidth - 28, 75, 'F');
  doc.setDrawColor(226, 232, 240);
  doc.rect(14, y, pageWidth - 28, 75, 'S');

  let sy = y + 8;
  doc.setFont('helvetica', 'bold');
  doc.text('Beneficiary Account Name:', 18, sy);
  doc.setFont('helvetica', 'normal');
  doc.text(disbursement.accountHolder, 70, sy);

  sy += 9;
  doc.setFont('helvetica', 'bold');
  doc.text('Bank Name & Branch:', 18, sy);
  doc.setFont('helvetica', 'normal');
  doc.text(disbursement.bankName, 70, sy);

  sy += 9;
  doc.setFont('helvetica', 'bold');
  doc.text('Bank Account Number:', 18, sy);
  doc.setFont('helvetica', 'normal');
  doc.text(disbursement.accountNumber, 70, sy);

  sy += 9;
  doc.setFont('helvetica', 'bold');
  doc.text('IFSC Code:', 18, sy);
  doc.setFont('helvetica', 'normal');
  doc.text(disbursement.ifsc, 70, sy);

  sy += 9;
  doc.setFont('helvetica', 'bold');
  doc.text('Payment Method:', 18, sy);
  doc.setFont('helvetica', 'normal');
  doc.text(disbursement.method, 70, sy);

  sy += 9;
  doc.setFont('helvetica', 'bold');
  doc.text('Bank UTR / Transaction No:', 18, sy);
  doc.setFont('helvetica', 'normal');
  doc.text(disbursement.utr, 70, sy);

  sy += 9;
  doc.setFont('helvetica', 'bold');
  doc.text('Purpose / Remarks:', 18, sy);
  doc.setFont('helvetica', 'normal');
  doc.text(disbursement.remarks || 'Financial Assistance Transfer', 70, sy);

  // Amount Highlight
  y += 82;
  doc.setFillColor(232, 245, 238);
  doc.roundedRect(14, y, pageWidth - 28, 18, 2, 2, 'F');
  doc.setDrawColor(22, 132, 91);
  doc.roundedRect(14, y, pageWidth - 28, 18, 2, 2, 'S');

  doc.setTextColor(22, 132, 91);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text(`Disbursed Amount: INR ${disbursement.amount.toLocaleString('en-IN')}/-`, 18, y + 8);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(32, 41, 56);
  doc.text(`Amount in Words: ${numberToWordsINR(disbursement.amount)}`, 18, y + 14);

  // Declaration
  y += 26;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(23, 36, 59);
  doc.text('DISBURSEMENT VERIFICATION & AUDIT ATTESTATION:', 16, y);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(113, 128, 150);
  doc.text(
    'I hereby attest that the aforementioned financial grant has been reviewed, approved by the Foundation Trust Board, ' +
    'and electronically remitted directly into the validated bank account of the registered needy member/beneficiary.',
    16,
    y + 5,
    { maxWidth: pageWidth - 32 }
  );

  // Signatures
  y += 24;
  doc.setDrawColor(180, 180, 180);
  doc.line(20, y + 15, 65, y + 15);
  doc.text('Prepared By (Accounts)', 42.5, y + 19, { align: 'center' });

  doc.line(pageWidth - 75, y + 15, pageWidth - 20, y + 15);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(23, 36, 59);
  doc.text(settings.authorizedSignatory, pageWidth - 47.5, y + 11, { align: 'center' });
  doc.setFont('helvetica', 'normal');
  doc.text('Managing Trustee / Secretary', pageWidth - 47.5, y + 19, { align: 'center' });

  return doc;
}

// Download Helper
export function downloadPdf(doc: jsPDF, filename: string) {
  doc.save(filename);
}
