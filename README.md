# NGO FOUNDATION MANAGEMENT SYSTEM
## Interactive Client Demonstration Prototype (Next.js)

### Overview
This project is a **complete, interactive client demonstration prototype** for the proposed **NGO Foundation Management System Admin Panel**. It allows stakeholders and clients to inspect every single sidebar module, open every page, test multi-step forms, add sample records, simulate member contributions, record direct beneficiary bank disbursements, and generate downloadable & printable official PDF bonds and payment receipts.

---

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v18+ or v20+)
- npm / pnpm / yarn

### Installation & Run
```bash
# 1. Install dependencies
npm install

# 2. Run the interactive development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to experience the admin panel.

---

## 🛡️ Access Model & Security Covenant
- **One Admin Panel Only**: All operations are managed from a unified super-admin dashboard.
- **No External Portal for Members/Agents**: In accordance with the non-profit specification, field agents physically visit members on the ground to collect photographs, physical documents, and fees. The Admin registers their activities and calculates their commissions.
- **Client Demo State**: All figures, transactions, and documents are marked with **`CLIENT DEMO PROTOTYPE`** watermarks. No live banking or database credentials are required.

---

## 📋 Client Test Scenario Walkthrough

Follow these 10 steps to test the entire system end-to-end:

| Step | Action | How to Test | Expected Result |
|---|---|---|---|
| **1** | **Admin Login & Dashboard** | Open `/login` and click **"Login to Admin Panel"** (or open `/`) | Accesses the rich executive dashboard with 6 stat cards, Recharts analytics, and Quick Actions. |
| **2** | **Member Registration Wizard** | Click **"Register Member"** from top banner or Quick Actions | Launches the 7-step wizard (Personal, Address, Family, Agent, Membership, Documents, Payment). |
| **3** | **Issue Bond & Receipt** | Submit the registration form | Generates new Member ID (`FM0123xx`), Membership Bond, and Payment Receipt with live download buttons. |
| **4** | **Explore Welfare Schemes** | Click any of the **10 Welfare Schemes** in the sidebar | Each scheme has its dedicated overview, application table, status updater, and PDF generation. |
| **5** | **Create Assistance Request** | Click **"Add Assistance Request"** from Quick Actions | Create an urgent welfare assistance request on behalf of a registered needy member. |
| **6** | **Add Contributions (Add Fund)** | Open request `REQ-0142` and click **"+ Add Fund"** | Record contribution from a member or an externally recorded NGO drive; updates collection in real-time. |
| **7** | **Track Collection & Balance** | Inspect the Progress Bar and Target vs Remaining balance | Dynamically updates collected and remaining amounts. |
| **8** | **Record Bank Disbursement** | Click **"Disburse Fund to Beneficiary"** | Record direct bank transfer (Account No, IFSC, UTR). Over-disbursement is prevented. |
| **9** | **Generate Audit Documents** | Click **"Download Disbursement Voucher"** or **"View Receipt"** | Client-side jsPDF generates official documents with watermarks, seals, and signatures. |
| **10** | **Explore Finance & Reports** | Inspect Cashbook, Bank Reconciliation, Bulk EMI, and Reports | Every page opens a dedicated, interactive functional table. |

---

## 🗂️ Complete Navigation Structure (All Pages Fully Implemented)

### A. Main
- `Dashboard` (`/`)

### B. Member Management
- `All Members` (`/members`)
- `Register New Member` (`/members/register`)
- `Member Details (13 Tabs)` (`/members/[id]`)
- `Membership Subscription` (`/members/subscriptions`)
- `Membership Bond` (`/members/bonds`)
- `Member Payment History` (`/members/payments`)
- `Member Documents` (`/members/documents`)

### C. Welfare Schemes (All 10 Working Pages)
1. `General Marriage Application` (`/schemes/general-marriage`)
2. `Marriage Congratulations Payment` (`/schemes/marriage-congratulations`)
3. `Marriage Sewing Machine Distribution` (`/schemes/marriage-sewing-machine`)
4. `Mayra General Application` (`/schemes/mayra-general`)
5. `Mayra Congratulations Payment` (`/schemes/mayra-congratulations`)
6. `Insurance Bima Application` (`/schemes/insurance-bima-app`)
7. `Insurance Bima Payment` (`/schemes/insurance-bima-pay`)
8. `Disability Cycle Distribution` (`/schemes/disability-cycle`)
9. `Balika Loan Application` (`/schemes/balika-loan`)
10. `Financial Application Payment` (`/schemes/financial-app-payment`)

### D. Financial Assistance (Core Module)
- `All Assistance Requests` (`/assistance`)
- `Add Assistance Request` (`/assistance/new`)
- `Request Details & Disbursal` (`/assistance/[id]`)
- `Member Contributions` (`/assistance/contributions`)
- `Fund Collection Overview` (`/assistance/collection`)
- `Fund Allocation` (`/assistance/allocation`)
- `Beneficiary Disbursement Console` (`/assistance/disbursement`)
- `Disbursement History & Vouchers` (`/assistance/disbursement-history`)
- `Assistance Receipts` (`/assistance/receipts`)

### E. Insurance Management
- `Insurance Plans` (`/insurance/plans`)
- `Insurance Applications` (`/insurance/applications`)
- `Insurance Members` (`/insurance/members`)
- `Premium Collection` (`/insurance/premiums`)
- `Policy Details` (`/insurance/policies`)
- `Insurance Claims` (`/insurance/claims`)
- `Policy Renewal` (`/insurance/renewals`)

### F. Agents & Staff
- `Agent Registration` (`/agents/register`)
- `Agent Directory` (`/agents`)
- `Agent Details` (`/agents/[id]`)
- `Agent Permissions (Record Policy)` (`/agents/permissions`)
- `Agent Commission Payment` (`/agents/commissions`)
- `Agent Commission Report` (`/agents/commission-reports`)
- `Agent Wise Report` (`/agents/agent-reports`)

### G. Bulk EMI Collection
- `Bulk Marriage EMI` (`/bulk-emi/marriage`)
- `Bulk Suraksha Bima EMI` (`/bulk-emi/bima`)
- `Bulk Mayra EMI` (`/bulk-emi/mayra`)

### H. Finance & Accounts
- `Payment Management Ledger` (`/finance/payments`)
- `All Collections` (`/finance/collections`)
- `Fund Management` (`/finance/funds`)
- `Beneficiary Payments` (`/finance/beneficiary-payments`)
- `Agent Commission Payments` (`/finance/agent-commissions`)
- `Operational Expenses` (`/finance/expenses`)
- `Income Report` (`/finance/income`)
- `Daily Cashbook` (`/finance/cashbook`)
- `Bank Transactions` (`/finance/bank-transactions`)
- `Financial Summary Statement` (`/finance/summary`)

### I. Documents & Reports
- `Membership Bonds` (`/documents/bonds`)
- `Scheme Bonds` (`/documents/scheme-bonds`)
- `Payment Receipts` (`/documents/payment-receipts`)
- `Contribution Receipts` (`/documents/contribution-receipts`)
- `Disbursement Vouchers` (`/documents/disbursement-vouchers`)
- `Application Documents` (`/documents/application-docs`)
- `Member Reports` (`/reports/members`)
- `Scheme Reports` (`/reports/schemes`)
- `Financial Reports` (`/reports/finance`)
- `Agent Reports` (`/reports/agents`)
- `EMI Reports` (`/reports/emi`)

### J. Settings
- `Organization Profile` (`/settings/organization`)
- `NGO Logo & Branding` (`/settings/branding`)
- `Membership Settings` (`/settings/membership`)
- `Scheme Settings` (`/settings/schemes`)
- `Subscription Settings` (`/settings/subscriptions`)
- `Commission Settings` (`/settings/commissions`)
- `Receipt Template Settings` (`/settings/receipt-templates`)
- `Bond Template Settings` (`/settings/bond-templates`)
- `Demo Data Reset` (`/settings/reset`)

---

## 🖨️ PDF Generation Capabilities
Using client-side `jsPDF`, users can generate and download:
1. **Membership & Scheme Bonds**: With official crest, unique Bond No., member photo & QR code, validity dates, authorized signatory signature line, and official seal.
2. **Official Payment Receipts**: A4 and compact format, amount in figures & Indian numbering system in words (`Rupees Only`), mode, reference, and date.
3. **Beneficiary Bank Disbursement Vouchers**: Bank name, beneficiary account holder, account number, IFSC code, and bank UTR reference.
4. **Contribution Receipts & Commission Vouchers**.

---

## 🔄 Demo Data Reset
At any time, click **"Reset Demo Data"** from the Admin avatar dropdown in the top header or navigate to `/settings/reset` to restore the original baseline demo state (30 members, 8 agents, 10 schemes, 8 assistance requests).
