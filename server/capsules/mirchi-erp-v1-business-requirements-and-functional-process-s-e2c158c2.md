# Mirchi ERP V1 - Business Requirements and Functional Process Specification

> **Capsule ID:** `e2c158c2`
> **Extracted:** 2026-07-08T16:21:19.378Z
> **Source:** PDF Document
> **Words:** 5,062 | **Characters:** 38,366

## Source Metadata

| Field | Value |
|-------|-------|
| title | Mirchi ERP V1 - Business Requirements and Functional Process Specification |
| author | OpenAI - Prepared from owner-supplied blueprint |
| pages | 16 |
| format | pdf |
| source | C:\Users\deven\Desktop\Capsule\server\uploads\14b6a4bc-aa0.pdf |
| originalName | Mirchi_ERP_V1_Business_Requirements_Specification_BA_Review.pdf |
| fileSize | 450910 |

**Tags:** `pdf`

## Extracted Content



MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 1
MIRCHI ERP V1
Business Requirements and Functional Process Specification
Commission Agent ERP for Chilli / Mirchi Market Operations
Prepared for Senior Business Analyst Review and Requirement Validation
Document Status: Draft for Review | Version: 0.1
Prepared from the owner-supplied Mirchi ERP V1 End-to-End Module Build Blueprint V1.1
CONFIDENTIAL

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 2
Document Control
ItemDetails
Document title
Mirchi ERP V1 - Business Requirements and Functional Process 
Specification
Document statusDraft for Senior Business Analyst Review
Version0.1
Business domainMirchi / chilli commission-agent market-yard operations
Primary purpose
Translate the owner workflow into a reviewable, build-ready set 
of business requirements and control rules.
Primary audience
Senior Business Analyst, Product Owner, Owner, 
Accountant/Munim, Technical Architect, Development and QA 
teams
Reference input
Mirchi ERP V1 End-to-End Module Build Blueprint V1.1 (owner-
supplied)
Approval required from
Business Owner, Senior BA, Accountant/Munim, Technical 
Architect
Revision History
VersionDateAuthor / SourceDescription
0.1Draft
Business Owner Inputs + 
Mirchi ERP V1 Blueprint
Initial BA review document 
covering process flow, 
functional requirements, 
business rules, controls, 
reports, and open decisions.
How to Use This Document
This document is intended for structured BA validation before detailed UX design, data modelling, API design, and 
development. It defines the business objective, operating workflow, required outcomes, posting impacts, rules, control 
points, acceptance criteria, and decisions that need owner/CA confirmation.
BA Review Principle
Treat each requirement as complete only when the relevant transaction, stock impact, ledger impact, cash/bank impact, 
report impact, audit trail, permission rule, and exception handling are explicitly confirmed.
Contents
1. Executive Summary
2. Business Objectives and Success Criteria
3. Scope, Assumptions and Exclusions
4. Stakeholders, Users and Responsibilities
5. Business Glossary
6. End-to-End Process Overview
7. Functional Requirements by ERP Domain
8. Business Rules and Controls
9. Data and Posting Requirements
10. Reports, Registers and Dashboard
11. Non-Functional Requirements
12. UAT Acceptance Scenarios
13. Delivery Sequence and Release Gates
14. BA Open Decisions and Validation Questions
Appendix A. Core Data Capture Requirements
Appendix B. Requirement Traceability Summary

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 3
1. Executive Summary
Mirchi ERP V1 is a transaction-controlled ERP for a mirchi/chilli commission-agent business. The business receives 
stock from farmers, manages arrival and weighment lot-wise, sells eligible stock through auction or direct beram to 
buyers, settles farmers after deductions and recoveries, and collects sale proceeds from buyers under configured credit 
terms.
The system must manage an operational timing difference: a farmer may be paid immediately or partially after 
settlement, while the buyer commonly pays on credit. The baseline buyer credit period is 14 days. After the due date, the 
ERP must identify overdue amounts and calculate buyer interest in accordance with configured terms.
Core Business Outcome
At any point in time, the owner should be able to see exact farmer stock, sold stock, farmer payable, buyer principal 
receivable, buyer interest receivable, cash/bank movement, pending cheques, and day-level exceptions without manual 
reconciliation.
2. Business Objectives and Success Criteria
ObjectiveMeasurable Success Criterion
Operational stock control
Every arrival, lot, weighment, sale, adjustment, cold-storage 
transfer, and reversal updates the stock ledger. Negative stock is 
blocked.
Accurate farmer settlement
Farmer bills calculate gross value, configured deductions, 
advance recovery, borrow interest, and net payable from sold 
stock.
Buyer credit discipline
Bill sales create buyer principal receivables with due dates, 
overdue visibility, interest accrual, and interest-first payment 
allocation.
Controlled financial books
Farmer payments, buyer collections, expenses, cheques, 
RTGS/NEFT, cash, bank, and day book entries are automatically 
posted and reconcilable.
Auditability and safety
No hard delete for financial/stock transactions. Reversal, 
approval, maker-checker, role permissions, and audit logs are 
enforced.
Operational adoption
Registers and reports are presented in a familiar 
market-yard/manual-register style and can be exported to 
PDF/Excel.
3. Scope, Assumptions and Exclusions
3.1 In Scope for V1
Foundation controls: login, users, roles, permissions, settings, number series, audit base, backup base, and day-close 
framework.
Master data: farmer, buyer, area, village, grade, charge master, cold storage, and credit/interest terms.
Farmer finance: stock-related advance, personal borrow, Chitta Vaddi interest, farmer ledger, and recoveries.
Arrival and stock: arrival register, lorry/lot, Red/Talu, weighment, stock ledger, and controlled adjustment.
Auction and sale: Bill/Zero sale, cutting, Shop+, Gumasta+, Buyer+, sale reversal, and stock selection controls.
Farmer settlement: farmer bill, deductions, recoveries, partial bill approval, and farmer payments.
Buyer credit and collection: due dates, overdue calculation, interest, payment allocation, cheque lifecycle, RTGS/NEFT, 
and waivers.
Books, reports, approvals, day close/reopen, cold storage, PDF/Excel output, UAT, and role-wise training support.
3.2 Explicitly Out of Scope for V1 Unless Approved
Separate farmer portal and buyer portal.
Advanced analytics, AI forecasting, or high-complexity MIS beyond the required operational dashboard and registers.
Offline/native mobile app.
GST/e-invoice automation and heavy bank reconciliation, unless a business/CA validation requires them for go-live.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 4
Any feature that bypasses posting, approval, audit, or day-close controls.
3.3 Baseline Assumptions
IDAssumption
A-01
The business acts as a commission agent: farmer stock is 
received and sold to buyers; farmer settlement and buyer 
collection are maintained separately.
A-02
Buyer bill sales use a default credit period of 14 days, with buyer-
wise override under authorization.
A-03
Farmer advance and farmer personal borrow are separate 
concepts; only borrow attracts Chitta Vaddi unless the business 
explicitly changes the rule.
A-04
All stock and money transactions use decimal precision for 
money, kg, rates, percentages, deductions, and interest.
A-05
Business charges and interest settings are configurable; they 
must not be silently hardcoded in screens or services.
4. Stakeholders, Users and Responsibilities
RolePrimary ResponsibilitiesKey System Access
Owner / Admin
Business control, settings, approvals, 
exception review, day reopen, reports, 
backups, user administration.
Full access subject to audit logging.
Accountant / Munim
Farmer bills, deductions, advances/borrows, 
ledgers, payments, cash/bank/day book, 
reports.
Financial transaction and report access 
within permissions.
Arrival Clerk
Farmer arrival, lorry, lot, Red/Talu and 
weighment entry.
Arrival and stock capture only.
Sales Clerk
Auction/beram entry, buyer selection, stock 
availability review, sale requests.
Auction and stock view only.
Cashier
Buyer receipts, farmer payments, cash 
operations, cheque handling.
Cash/bank and collection/payment functions.
Cold Storage Person
Transfer, release, storage stock and 
configured storage charges.
Cold-storage functions only.
Auditor
Read-only examination of audit trail, ledgers, 
exceptions, day close and reports.
Read-only reports and controls.
Senior Business Analyst
Validate process, define requirements, 
resolve decisions, prepare user stories and 
acceptance criteria.
Review and documentation responsibility.
5. Business Glossary
TermBusiness Meaning
FarmerSupplier of chilli stock to the commission-agent market operation.
Buyer
Party that purchases sold stock; may pay immediately or on agreed 
credit.
Arrival
Initial record when farmer stock reaches the yard, usually linked to 
date, farmer, lorry, mark, bags and lot details.
Lot
Traceable stock unit associated with farmer, lorry/arrival, Red/Talu, 
grade, bags, kg, and sale history.
Red / Talu
Business-specific stock categories captured separately; total bags 
must reconcile to Red + Talu.
Beram / AuctionSale process where available stock is offered/sold to a buyer.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 5
TermBusiness Meaning
Bill Sale
Credit-based sale that creates a buyer principal receivable and due 
date.
Zero Sale
Cash-side sale behavior; buyer credit receivable is not created in the 
normal Bill Sale manner.
Cutting
Approved sale adjustment field. As per baseline rule, it is permitted 
only for Bill Sale.
Shop+ / Gumasta+ / Buyer+
Separate sale adjustment components that must be recorded and 
reported under configurable accounting heads.
Farmer Advance
Stock-related advance given to a farmer; baseline rule is no interest 
and recovery through farmer bill.
Farmer Borrow
Personal borrowing by farmer. Outstanding principal may attract 
Chitta Vaddi interest.
Chitta VaddiConfigurable interest calculation on farmer borrow outstanding.
Buyer Due Date
Sale date plus buyer-specific due days; default is 14 days unless 
overridden.
Buyer Overdue Interest
Interest accrued on pending buyer principal after the due date, 
subject to configured rate and basis.
6. End-to-End Process Overview
The required operating model is shown below. It is intentionally written as a transaction chain rather than as isolated 
screens. Each completed business event must produce its downstream postings, records, controls, and report impact.
SetupArrivalLot / WeighAuctionBuyer SaleFarmer BillFarmer PayBuyer CollectDay Close
Step
Business Trigger / 
Activity
Primary UserCore Output
Mandatory Posting / 
Control
1
Opening setup and 
master configuration
Owner / Admin / Munim
Valid masters, number 
series, credit terms, 
charges, user access
Settings and master audit; 
no hardcoded business 
rules.
2
Farmer brings stock to the 
yard
Arrival Clerk
Arrival and 
farmer/lorry/mark record
Arrival is saved inside a 
transaction; initial stock 
process begins.
3
Lot, Red/Talu, bags and 
kg are captured
Arrival ClerkTraceable lot stock
Stock ledger increases; 
total bag and weight 
validations apply.
4
Available stock is 
offered/sold in 
auction/beram
Sales Clerk
Auction/sale record with 
buyer and adjustments
Stock decreases only 
from available lot stock; 
Bill/Zero behavior is 
selected.
5
Bill Sale creates buyer 
credit; Zero Sale follows 
cash-side rule
Sales Clerk / Munim
Buyer principal or cash-
side sale result
Buyer due date/receivable 
for Bill Sale; controlled 
handling for Zero Sale.
6
Sold stock is settled 
farmer-wise
Munim
Farmer bill and net 
payable
Farmer payable created 
after deductions, advance 
recovery, and borrow 
interest.
7
Farmer is paid in full or 
part
Cashier / MunimFarmer payment
Farmer payable falls; 
cash/bank out, day book, 
audit and ledger update.
8
Buyer pays by cash, 
cheque, RTGS/NEFT or 
other approved mode
Cashier / Munim
Buyer collection and 
allocation
Interest first, then oldest 
principal; cheque must 
follow lifecycle.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 6
Step
Business Trigger / 
Activity
Primary UserCore Output
Mandatory Posting / 
Control
9
End-of-day verification 
and lock
Owner / MunimClosed operational day
Cash, stock, bank, 
cheques, approvals and 
exceptions verified before 
lock.
Non-Negotiable Completion Rule
A transaction is incomplete if the screen record is saved but a required stock, ledger, cash/bank, day book, audit, or report 
posting has not occurred. All related postings must succeed or the transaction must roll back.
7. Functional Requirements by ERP Domain
7.1 Foundation, Security and Configuration
Req IDRequirementBusiness Rationale / Acceptance
FR-001
Secure login, logout, current-user session, 
and unauthorized-attempt logging.
Only authenticated users can access the 
system; failed access is auditable.
FR-002
Role-based menus and server-side 
permission checks.
Hiding a screen alone is insufficient; 
unauthorized APIs/actions must be blocked.
FR-003
Business settings for area, village, grade, 
sale type, due days, interest, charges and 
configurable rules.
Core rules can be changed safely without 
code changes.
FR-004
Safe document number series for farmer, 
buyer, arrival, auction, bill, payment, receipt 
and cheque records.
No duplicate document number may be 
issued.
FR-005
Opening balance setup for stock, 
farmer/buyer balances, advances, borrows, 
cheques, cash, bank and cold stock.
Go-live starts from reconciled operational 
balances.
FR-006
Audit, backup, restore-log, and UAT support 
baseline.
Operational records remain traceable and 
recoverable.
7.2 Master Data
Req IDRequirementMinimum Capability
FR-010Farmer Master
Farmer code, name, father/spouse, mobile, 
area, village, mark, commission setting, 
borrow interest linkage, status, duplicate 
warning.
FR-011Buyer Master
Company/name, alias, mobile, address, 
credit allowed, default due days, interest 
applicability/rate/type, credit warning limit, 
risk status.
FR-012Charge Master
Commission, hamali, machu, nettu, lorry, 
sample, tolakam, AC rent and other 
configured deduction/expense heads.
FR-013Cold Storage Master
Storage location, capacity/identification, 
rent/charge rules and storage-wise stock 
view.
FR-014Area, Village and Grade Masters
Controlled dropdown data for arrivals, farmer 
details, lot identification and reporting.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 7
7.3 Farmer Finance
Req IDRequirementMandatory Outcome
FR-020Farmer Advance Register
Record stock-related advance, payment 
mode, date, balance and automated recovery 
in farmer bill. Baseline: no interest.
FR-021Farmer Borrow Register
Record personal borrow principal, payments 
and outstanding balance.
FR-022Chitta Vaddi Interest Engine
Calculate configurable period-wise interest 
on outstanding farmer borrow; preserve rate, 
basis, rounding and posting history.
FR-023Farmer Ledger
Automatically show advance, borrow, 
interest, bill, recovery, payment and running 
balance.
7.4 Arrival, Weighment and Stock
Req IDRequirementMandatory Outcome
FR-030Arrival Register
Capture date, area, lorry number, farmer, 
village, mark, Red/Talu and total bags.
FR-031Red/Talu Lot Entry
Create separate Red and Talu stock 
categories; total bags must reconcile to Red 
+ Talu.
FR-032Weighment Entry
Capture bags, gross/tare/net kg where 
applicable, variable bag weight and validated 
net quantity.
FR-033Stock Ledger/Register
Track stock by farmer + arrival/lorry + lot + 
Red/Talu + grade + bags + kg; block 
negative stock.
FR-034Stock Adjustment
Allow shortage, damage, moisture or 
correction only with reason, approval and 
audit trail.
7.5 Auction and Sale
Req IDRequirementMandatory Outcome
FR-040Auction Register
Capture buyer, sale type, farmer, mark, lot, 
weight, farmer rate, Shop+, Gumasta+, 
Buyer+, buyer price and cutting.
FR-041Bill/Zero Sale Handling
Bill Sale creates buyer credit; Zero Sale 
follows configured cash-side behavior. Both 
reduce selected available stock.
FR-042Cutting Rule
Cutting is accepted only for Bill Sale; block it 
for Zero Sale.
FR-043Adjustment Management
Shop+, Gumasta+ and Buyer+ are separate 
fields, separately reported and posted to 
configured heads.
FR-044Sale Reversal
No delete. Reverse sale with reason; 
restore/reverse postings according to 
business rule and approval policy.
7.6 Farmer Billing and Settlement
Req IDRequirementMandatory Outcome
FR-050Farmer Bill Generation
Generate lot-wise farmer bill only from sold 
stock; create farmer payable.
FR-051Deductions and Recoveries
Apply commission, hamali, machu, nettu, 
lorry, sample, tolakam, advance recovery and 
borrow interest using configurable logic.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 8
Req IDRequirementMandatory Outcome
FR-052Partial Bill Approval
Bill only sold quantity when approved by 
owner/accountant; retain approval trail.
FR-053Farmer Payment
Support full/partial payment; reduce farmer 
payable and post cash/bank out, farmer 
ledger, day book and audit.
7.7 Buyer Credit, Overdue, Interest and Collections
Req IDRequirementMandatory Outcome
FR-060Buyer Credit Terms
Maintain buyer-wise credit allowed, due days 
(default 14), interest applicability, rate/type, 
credit warning limit and risk status.
FR-061Due Date and Overdue Calculation
Due date = sale date + buyer due days. 
Overdue days = max(0, as-of date - due 
date). Interest starts the next day after due 
date.
FR-062Buyer Interest Accrual
Calculate and post interest separately on 
pending principal using configured simple-
interest method and basis.
FR-063Buyer Payment Allocation
Apply payment to overdue interest first, then 
oldest unpaid principal, then newer principal. 
Store allocation detail.
FR-064Cheque Register
Track received, deposited, cleared, bounced 
and cancelled states; a bounce reopens 
outstanding and creates exception/audit 
entry.
FR-065RTGS/NEFT Register
Capture bank reference and confirmation; 
post bank movement only when confirmed.
FR-066Interest Waiver
Allow waiver only through owner/accountant 
approval with reason, amount, approver and 
timestamp.
7.8 Books, Expenses, Cold Storage and Operational Controls
Req IDRequirementMandatory Outcome
FR-070Cash Book, Bank Book and Day Book
Auto-generated chronological books from 
approved postings; cash and bank movement 
must reconcile.
FR-071Expense Register
Capture shop/office/labour/transport 
expenses with cash/bank impact and 
approval/audit as configured.
FR-072Cold Storage Transfer and Release
Transfer stock between shop and storage 
without losing farmer/lot traceability; update 
stock location balances.
FR-073Cold Storage Charges
Capture manual/configured AC rent, 
digumati, sample/tolakam or related storage 
charges per V1 rule.
FR-074Day Close and Reopen
Verify cash/stock/bank/cheques/pending 
approvals then lock day; reopen only with 
controlled approval and reason.
FR-075Approval, Audit and Exceptions
Provide maker-checker approval dashboard, 
audit log and exception report for sensitive 
events.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 9
8. Business Rules and Controls
Rule IDRuleExpected System Behavior
BR-001No negative stock
Block any auction/sale or stock movement 
that exceeds available lot-wise stock.
BR-002Arrival-to-lot reconciliation
Validate that total bags equal Red + Talu 
where the business uses those categories.
BR-003Bill vs Zero distinction
Bill Sale creates buyer principal receivable; 
Zero Sale does not create ordinary buyer 
credit and must follow configured cash-side 
handling.
BR-004Cutting restrictionBlock Cutting entry for Zero Sale.
BR-005Buyer due default
Set buyer bill due date to sale date + buyer 
due days; default due days are 14 unless 
authorized override applies.
BR-006Overdue interest start
Begin interest from the day after due date on 
pending principal only.
BR-007Payment allocation
Allocate buyer payment in this sequence: 
overdue interest, oldest principal outstanding, 
then newer principal outstanding.
BR-008Cheque control
Cheque receipt is not bank settlement. Bank 
posting occurs only when cleared; bounce 
reopens outstanding.
BR-009Farmer bill eligibility
Generate farmer bill only from sold quantity. 
Partial billing requires designated approval.
BR-010Farmer payment safety
Block farmer payment without an approved 
farmer bill, except where an explicitly 
configured advance/borrow workflow applies.
BR-011No hard delete
Use 
Draft/Posted/Approved/Cancelled/Reversed/
Closed statuses and reversal logic with 
reason.
BR-012Atomic posting
All related records for a financial/stock 
transaction must save in a single database 
transaction; partial saves roll back.
BR-013Configurable business rules
Shop+, Gumasta+, Buyer+, Cutting, Chitta 
Vaddi and buyer interest must use 
configurable rules, not hidden code 
constants.
BR-014Sensitive approval
Rate change after auction save, stock 
adjustment, interest waiver, partial bill, 
reversal and day reopen require configured 
approval.
BR-015Closed-day protection
Block edits to a closed day unless an 
approved reopen action exists.
BR-016Auditability
Record user, time, old value, new value and 
reason for sensitive changes, reversals, 
waivers and controlled overrides.
8.1 Farmer Settlement Formula
Settlement Calculation
Net Farmer Payable = Gross Sale Amount - Commission - Hamali - Machu - Nettu - Lorry Charges - Sample Charges - 
Tolakam Charges - Advance Recovery - Borrow Interest - Other Approved Deductions.
The BA must validate the exact calculation base, rounding policy, rate unit (kg/quintal/bag), deduction order, tax 
treatment, and whether each charge is farmer-level, lot-level, bill-level, or sale-line-level.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 10
8.2 Buyer Overdue Interest Rule
Baseline Credit Rule
Due Date = Sale Date + Buyer Due Days. Overdue Days = max(0, As-of Date - Due Date). Interest is calculated on pending 
principal using the configured rate, method and time basis. V1 baseline is simple interest.
For senior BA confirmation, the exact interest denominator/basis must be specified: for example daily rate, monthly rate, 
annual rate divided by 365/366, or a business-defined period method. The ERP must retain the rate and calculation 
basis used for each accrual.
9. Data and Posting Requirements
9.1 Minimum Business Entities
DomainKey Business Entities / Records
Security and Setup
Users, roles, permissions, settings, number series, charges, areas, 
villages, grades.
MastersFarmers, buyers, cold storages, credit terms, charge configurations.
Farmer Finance
Farmer advances, farmer borrows, borrow interest, farmer ledger 
entries.
Arrival and Stock
Arrivals, arrival lots, weighments, stock lots, stock ledger, stock 
adjustments.
Auction and SaleAuctions, auction lines, sale adjustments, sale reversals.
Farmer BillingFarmer bills, bill lines, deductions, recoveries, farmer payments.
Buyer Credit
Buyer sale/credit record, interest accruals, buyer payments, payment 
allocations, buyer ledger entries, waivers.
Books and Payments
Cash book, bank book, day book, cheques, bank transactions, 
expenses, ledger postings.
Cold StorageCold storage lots, movements, charges.
Controls
Approvals, audit logs, day close, reopen requests, exception events, 
backup/restore logs.
9.2 Posting Impact Matrix
Business EventStockFarmer LedgerBuyer LedgerCash / Bank
Other Mandatory 
Output
Farmer advance givenNo stock change
Advance balance 
increases
No buyer impactCash/bank outDay book + audit
Farmer borrow givenNo stock change
Borrow principal 
increases
No buyer impactCash/bank out
Chitta Vaddi lifecycle 
starts
Arrival savedStock increases
Farmer pending / 
reference update as 
designed
No buyer impactNo cash/bankDay book + audit
Auction Bill Sale
Selected stock 
decreases
Sold quantity available 
for settlement
Principal outstanding 
increases
No cash/bankAudit + due date
Auction Zero Sale
Selected stock 
decreases
Sold/cash-side impact 
as designed
No standard credit 
receivable
Cash-side impact as 
configured
Audit
Farmer bill postedNo stock changeFarmer payable createdNo buyer impactNo cash/bank
Deductions and 
recoveries detail
Buyer interest accruedNo stock changeNo impact
Interest outstanding 
increases
No cash/bankAudit + overdue report
Buyer payment receivedNo stock changeNo impact
Interest/principal 
decreases by allocation
Cash/bank/cheque inAllocation detail
Cheque bouncedNo stock changeNo impactOutstanding reopens
Reverse pending 
cheque/bank status
Exception + audit
Farmer paymentNo stock change
Farmer payable 
decreases
No impactCash/bank outDay book + audit

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 11
Business EventStockFarmer LedgerBuyer LedgerCash / Bank
Other Mandatory 
Output
Cold transfer/releaseLocation stock movesNo impactNo impact
No cash/bank except 
charge rule
Audit and stock register
Day closeStock lockedLedger period lockedLedger period lockedBooks locked
Summary and exception 
check
10. Reports, Registers and Dashboard
10.1 Mandatory Registers and Reports
Report / RegisterRequired Contents
Arrival Register
Date, area, lorry, farmer, village, mark, Red, Talu, bags, kg and 
totals.
Auction Register
Date, buyer, sale type, farmer, lot, weight, farmer rate, Shop+, 
Gumasta+, Buyer+, buyer price and cutting.
Farmer Bill Register
Lot lines, gross, deductions, advances, borrow interest, net payable 
and payment status.
Farmer Ledger
Advance, borrow, interest, bill, recoveries, payment and running 
balance.
Buyer Ledger
Sale principal, overdue interest, payments, waivers, cheques and 
running balance.
Buyer Overdue and Interest
Due date, overdue days, principal, interest, total outstanding and last 
payment.
Cash BookOpening cash, cash in, cash out, expenses and closing cash.
Bank BookBank receipts/payments, cheque clearing, RTGS/NEFT and balance.
Day Book
Chronological list of all posted transactions by time, user, reference 
and amount.
Borrow / Advance RegistersBorrow/interest/payment/balance and advance/recovery/balance.
Cheque Register
Buyer, cheque number, amount, 
received/deposited/cleared/bounced/cancelled status.
Stock and Cold Storage
Farmer, lot, Red/Talu, grade, bags, kg, transfers, releases and 
storage charges.
Commission IncomeFarmer bill gross, commission rate and commission amount.
Day Close / Audit / Exception
Daily summary, sensitive actions, exception reasons, risk alerts and 
approval status.
10.2 Dashboard Cards and Alerts
AreaDashboard Information
Daily Operations
Today's arrivals, today's auctions, Bill amount, Zero amount, Shop+, 
Gumasta+, Buyer+.
Farmer Position
Pending farmers, total farmer payable, recent farmer payments, 
pending partial bill approvals.
Buyer Position
Pending buyers, overdue buyers, buyer interest pending, buyer 
interest collected, credit warnings.
Cash and Bank
Cash balance, bank balance, cash mismatch alert, pending cheques 
and bounced cheques.
Stock
Shop stock balance, cold-storage stock, lots with 
pending/low/exception status.
Control
Day-close status, pending approvals, recent reversals, interest 
waivers, stock adjustments and exception count.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 12
11. Non-Functional Requirements
NFR IDRequirement
NFR-001
Transactional integrity: all multi-record stock/financial workflows 
execute atomically; no partial posting.
NFR-002
Decimal precision: money, weights, rates, percentages, deductions 
and interest must use decimal values, not binary floating point.
NFR-003
Performance: list/register screens must support search, filter, date 
range, pagination and export for expected operational volumes.
NFR-004
Security: sensitive personal/bank fields must be masked where 
appropriate; API access must enforce role authorization.
NFR-005
Audit: sensitive actions capture actor, timestamp, old/new values and 
business reason.
NFR-006
Backup and recovery: daily backup, restore log, retention policy and 
periodic restore verification are required.
NFR-007
Usability: screens should mirror familiar manual register flow; data-
entry sequence should minimize typing and errors.
NFR-008
Reporting: PDF/Excel export must be permission-controlled and 
match approved operational totals.
NFR-009
Data retention: transaction history must remain accessible after 
cancellation/reversal; records cannot be physically removed by 
normal users.
12. UAT Acceptance Scenarios
UAT IDScenarioExpected Result
UAT-01
Create farmer and buyer masters with 
valid/invalid data.
Required fields, duplicate warning, credit 
terms, status controls and permissions work.
UAT-02Record arrival with Red/Talu and weighment.
Stock increases lot-wise; bags and kg 
validations pass; stock register shows 
balance.
UAT-03Attempt sale above available stock.
System blocks transaction and shows 
available quantity.
UAT-04Post Bill Sale.
Stock falls; buyer principal receivable and 
due date are created; auction register 
updates.
UAT-05Post Zero Sale with Cutting.
System blocks Cutting because Zero Sale 
does not permit it.
UAT-06Generate farmer bill from sold stock.
Gross, deductions, advance/borrow recovery 
and net payable calculate according to 
approved configuration.
UAT-07Make partial farmer payment.
Farmer payable reduces; cash/bank book, 
day book, ledger and audit update.
UAT-08Move Buyer Bill past 14-day due period.
Overdue days and interest accrue as 
configured; buyer overdue report displays 
correct values.
UAT-09
Collect buyer payment smaller than interest 
plus principal.
Payment pays interest first, then oldest 
principal; allocation history is stored.
UAT-10Record cheque then bounce it.
Cheque status lifecycle works; cleared/not-
cleared impact is correct; bounce reopens 
outstanding and logs exception.
UAT-11Try to edit a closed day.
System blocks edit until approved day reopen 
occurs.
UAT-12Reverse approved sale.
No delete; reversal restores/reverses stock 
and financial postings as per approved rule 
with audit trace.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 13
UAT IDScenarioExpected Result
UAT-13
Run cash/bank/day book and ledgers after 
transactions.
Totals match transaction postings and 
reports can be exported.
UAT-14Complete day close.
System checks cash, stock, cheques, 
approvals and exceptions before locking the 
day.
13. Delivery Sequence and Release Gates
SprintThemeBuild ScopeExit Gate
Sprint 0Foundation
Auth, roles, settings, number 
series, audit base, backup base, 
database foundation.
Login, permissions and 
document numbering work.
Sprint 1Masters and Opening
Farmer, buyer, charges, storage 
master and opening templates.
Masters and opening data are 
approved/reconciled.
Sprint 2Arrival and Stock
Arrival, Red/Talu, weighment, 
stock ledger/register.
Stock is accurate and negative 
stock is blocked.
Sprint 3Auction and Sale
Auction, Bill/Zero, Cutting, 
Shop+/Gumasta+/Buyer+, sale 
reversal.
Stock and buyer impact are 
correct.
Sprint 4Farmer Billing
Farmer bill, deductions, 
advance/borrow/Chitta Vaddi 
recovery, farmer payment.
Net farmer payable is correct.
Sprint 5Buyer Credit and Payment
Overdue interest, buyer payment, 
cheque, RTGS/NEFT and 
allocation.
Interest and collection logic are 
correct.
Sprint 6Books and Controls
Cash, bank, day book, expenses, 
approvals, day close/reopen.
Daily close reconciles.
Sprint 7Reports and Dashboard
Reports, PDF/Excel, dashboard, 
audit, exception report.
Owner/Munim approve report 
totals.
Sprint 8Cold Storage and UAT
Cold storage flow, UAT fixes, 
training and sign-off.
Go-live acceptance is signed.
Build Governance Rule
A module is not complete because its screen is visible. It is complete only when its validation, posting, ledger/book/report 
impact, permissions, audit trail, exceptions, and UAT evidence are complete.
14. BA Open Decisions and Validation Questions
The following items should be confirmed by the business owner and accountant/CA before the BA freezes detailed user 
stories, calculations, and acceptance criteria.
IDDecision / QuestionWhy Confirmation Is NeededOwner
OD-01
What is the exact buyer interest 
rate unit and calculation basis: 
daily, monthly, annual/365, 
annual/366, or a custom period?
Prevents wrong interest accrual 
and reporting.
Owner + Accountant/CA
OD-02
What is the rounding rule for 
interest, rates, kg, deductions and 
settlement totals?
Avoids ledger mismatch and bill 
disputes.
Accountant/CA
OD-03
What precisely is the price/rate unit: 
per kg, per quintal, per bag, or 
buyer-specific unit?
Required for auction and farmer bill 
formulas.
Owner + Sales Clerk
OD-04
What is the exact accounting and 
cash treatment for Zero Sale?
Clarifies whether it is cash received 
immediately, external settlement, or 
another local convention.
Owner + Accountant/CA

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 14
IDDecision / QuestionWhy Confirmation Is NeededOwner
OD-05
How are Shop+, Gumasta+, Buyer+ 
calculated and who bears each 
amount?
Required for correct 
deduction/receivable/income 
posting.
Owner + Accountant/CA
OD-06
Which deductions apply per farmer, 
lot, bill, sale line, bag, kg, or fixed 
amount?
Needed for configurable charge 
engine design.
Owner + Munim
OD-07
Can one lot be sold to multiple 
buyers and can one farmer bill 
cover multiple lots/dates?
Defines stock allocation and 
settlement grouping.
Owner + Munim
OD-08
What is the intended partial farmer 
bill approval policy and threshold?
Defines maker-checker workflow.Owner
OD-09
What is the credit limit behavior: 
warn, block, or require approval for 
buyers over limit?
Defines buyer risk control.Owner + Accountant/CA
OD-10
Which payment modes are 
mandatory and which bank 
fields/references are required?
Defines cashier and bank-book 
requirements.
Cashier + Accountant/CA
OD-11
How should cheque deposit, 
clearing, bounce charges and re-
presentation be handled?
Completes cheque lifecycle and 
exception logic.
Cashier + Accountant/CA
OD-12
What is the rate change policy after 
auction save and who can approve 
it?
Protects sale value and 
farmer/buyer ledgers.
Owner
OD-13
Are GST, TDS, invoice taxes, e-
way/e-invoice or statutory forms 
required at go-live?
Controls V1 scope and compliance 
design.
Accountant/CA
OD-14
What opening balances and 
historical data need migration, and 
what reconciliation approval is 
required?
Defines cutover plan and data 
migration scope.
Owner + Accountant/CA
OD-15
What reports must exactly 
reproduce existing physical 
registers?
Ensures user adoption and audit 
acceptance.
Owner + Munim
Appendix A. Core Data Capture Requirements
A.1 Farmer Master
Field GroupFields
Identity
Farmer code, farmer name, father/spouse name, mobile, alternate 
mobile, email, profile/mark if used.
LocationHouse/street, village, mandal, district, state, pincode, area mapping.
Business
Farmer mark, commission setting, farmer type/status, notes, 
active/blocked state.
Finance
Advance/borrow linkage, borrow interest rule, bank/payment details if 
payment workflow needs them.
Control
Created/updated audit fields; duplicate warning by mobile and/or 
name + village.
A.2 Buyer Master
Field GroupFields
Identity
Buyer code, company/name, alias, contact person, mobile, email, 
address.
Credit
Credit allowed, default due days, interest applicable, interest 
rate/type/basis, credit warning limit, risk status.
Commercial
GST/statutory details if approved for V1, preferred payment modes, 
bank/cheque details if required.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 15
Field GroupFields
Control
Active/blocked status, credit override approval, created/updated audit 
fields.
A.3 Arrival / Lot / Weighment
RecordFields
Arrival Header
Date, arrival number, farmer, area, village, lorry number, farmer 
mark, source/remarks, status.
Lot
Lot number, Red/Talu, grade, bag counts, location, farmer/arrival link, 
available/sold balance.
Weighment
Bag count, gross weight, tare/variable bag weight, net weight, 
weighment time/user, status and correction reason.
Stock Adjustment
Adjustment type, affected lot, quantity/weight, reason, 
requested/approved by, reversal/referral links.
A.4 Auction / Farmer Bill / Buyer Payment
RecordFields
Auction / Sale
Date, buyer, farmer, lot, sale type, sold bags/kg, farmer rate, buyer 
price, Shop+, Gumasta+, Buyer+, Cutting, due date, status.
Farmer Bill
Bill number/date, farmer, lot/sale lines, gross, deductions, 
advance/borrow recoveries, net payable, approval status.
Farmer Payment
Payment date, farmer/bill, amount, mode, cash/bank reference, 
allocation, approval/audit.
Buyer Payment
Receipt number/date, buyer, amount, mode, cash/bank/cheque 
reference, interest/principal allocation, status.
Buyer Interest
Buyer, sale/bill, due date, overdue days, pending principal, 
rate/basis, interest amount, accrual/waiver status.
Appendix B. Requirement Traceability Summary
Business AreaPrimary RequirementsPrimary Verification
StockFR-030 to FR-034; BR-001, BR-002, BR-012.UAT-02, UAT-03, UAT-12.
Auction / SaleFR-040 to FR-044; BR-003, BR-004, BR-014.UAT-04, UAT-05, UAT-12.
Farmer SettlementFR-050 to FR-053; BR-009, BR-010.UAT-06, UAT-07.
Buyer CreditFR-060 to FR-066; BR-005 to BR-008.UAT-08, UAT-09, UAT-10.
Books and ControlsFR-070 to FR-075; BR-011, BR-015, BR-016.UAT-11, UAT-13, UAT-14.
FoundationFR-001 to FR-006; NFR-001 to NFR-009.
Permissions, audit, rollback, backup and 
reports tested in each sprint.

MIRCHI ERP V1  |  BUSINESS REQUIREMENTS SPECIFICATION
Confidential - Draft for Senior Business Analyst Review  |  Page 16
Business Sign-Off
This document is ready for BA validation. Detailed user stories, UX wireframes, data model, API contracts and test cases 
should be finalized only after the open decisions in Section 14 are resolved and the owner/accountant confirm calculation 
and control rules.
RoleNameSignature / ApprovalDate
Business Owner
Senior Business Analyst
Accountant / Munim / CA
Technical Architect
QA / UAT Lead

---
*Generated by CapsuleForge on 2026-07-08T16:21:19.378Z*