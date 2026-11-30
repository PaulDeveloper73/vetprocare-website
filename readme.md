<div align="center">

# VetProCare
### Veterinary Clinic, Pharmacy & POS Management System

**One connected workspace for better animal care, smoother clinic operations, and clearer business control.**

[**Open Live Application**](https://pauldeveloper73.github.io/vetprocare-website/) · [Developer Portfolio](https://pauldeveloper73.github.io/Kisakye-Paul-Elite-Portifolio/) · [Email](mailto:kisakyepaul73@gmail.com) · [WhatsApp](https://wa.me/256774185964)

</div>

---

<p align="center">
  <img src="assets/VetProCare%20Veterinary%20Management%20Banner.png" alt="VetProCare Veterinary Management System banner" width="100%" />
</p>

## A better way to run a veterinary practice

Veterinary teams need to care for animals while also managing appointments, clinical histories, medicines, stock, suppliers, sales, payments, and financial records. When these activities are spread across notebooks, spreadsheets, and disconnected tools, information becomes harder to track and daily administration can take time away from patient care.

**VetProCare brings essential veterinary clinical and business workflows together in one management platform.** It is designed to help veterinary clinics and animal-care businesses keep patient information organised, coordinate care, manage pharmacy and inventory, process sales, and monitor day-to-day performance from a connected workspace.

VetProCare combines veterinary practice management, pharmacy FEFO inventory, point-of-sale (POS), purchasing, financial workflows, reporting, administration, and a modular integration-readiness layer for Uganda Revenue Authority (URA) eFRIS.

> **Product positioning:** VetProCare is built around the needs of veterinary operations—not just appointment booking or a basic sales counter. It connects patient care with the inventory and financial workflows that support a clinic.

## Product preview

<p align="center">
  <a href="https://pauldeveloper73.github.io/vetprocare-website/">
    <strong>Visit the VetProCare live application →</strong>
  </a>
</p>

<p align="center">
  <img src="assets/VetProCare Veterinary Practice Platform.png" alt="VetProCare veterinary management Homepage" width="100%" />
</p>
<p align="center">
  <img src="assets/VetProCare%20Veterinary%20Dashboard.png" alt="VetProCare veterinary management dashboard" width="100%" />
</p>

The dashboard brings together patient and appointment summaries, sales visibility, patient distribution, quick actions, recent activity, and inventory status to give clinic teams a useful operational overview.

---

## The challenges VetProCare is designed to address

| Common clinic challenge | VetProCare capability |
|---|---|
| Patient information is spread across paper files or separate tools | Connected animal-owner profiles, clinical histories, consultations, vaccinations, and attachments |
| Appointments and follow-ups are difficult to coordinate | Appointment scheduling, veterinarian conflict detection, reminders, and consultation handoff |
| Medicine stock is difficult to monitor by batch and expiry | Batch-level inventory, FEFO allocation, expiry controls, and stock movement history |
| Sales, invoices, and payments are difficult to reconcile | Transaction-aware POS, payment records, invoice details, reversals, and daily POS close reconciliation |
| Purchasing and supplier balances are hard to follow | Purchase orders, goods receiving, supplier payments, and payables reporting |
| Owners have limited visibility into clinic activity | Dashboard summaries and date-filtered clinical, financial, and inventory reports |

VetProCare is intended to reduce disconnected workflows and make important operational information easier to find, review, and act on. The actual benefit at each clinic will depend on its processes, configuration, staff adoption, and deployment.

## Key capabilities

### 1. Veterinary clinical operations

Support the patient-care workflow from registration through consultation and follow-up.

- **Animal owners and patients:** Maintain owner records and animal profiles, including clinical details, allergies, chronic-condition alerts, and archive support.
- **Appointments:** Schedule visits, detect veterinarian scheduling conflicts, view a day timeline, manage reminders, and hand appointments over to consultations.
- **Consultations:** Record structured SOAP notes and manage completed consultation records with locking and audited amendments.
- **Medical records:** Maintain patient medical histories with traceable clinical information and protected diagnostic attachments.
- **Vaccinations:** Record vaccination activity, block configured duplicate entries, and support optional FEFO stock deduction.
- **Prescriptions and dispensing:** Create prescriptions and dispense medicines using FEFO inventory allocation.
- **Laboratory tests:** Maintain laboratory test workflows as part of the patient-care record.

### 2. Pharmacy and FEFO inventory management

VetProCare includes batch-aware inventory controls designed for medicines, vaccines, and other expiry-sensitive products.

- Batch-level expiry tracking through `inventory_batches`.
- First-Expiry-First-Out (FEFO) stock allocation.
- Expired-batch blocking in applicable dispensing workflows.
- Barcode and expiry filters.
- Concurrency-aware stock allocation and row-locking protection in supported database implementations.
- An inventory movement ledger through `inventory_movements`.
- Traceable stock changes associated with relevant operations.

These controls help staff identify stock that needs attention and support more accountable dispensing and inventory management.

### 3. POS, payments, and financial transaction integrity

The POS is designed to connect sales, invoice lines, inventory movements, and payment records rather than treating checkout as an isolated screen.

- A 12-step transactional checkout workflow.
- Barcode and SKU quick-add.
- Server-side transaction processing and database integrity controls.
- Sale lifecycle states: `Draft`, `Pending Payment`, `Completed`, `Partially Paid`, `Failed`, `Cancelled`, and `Refunded`.
- Idempotency keys to help prevent duplicate submissions.
- External payment callback handling and reconciliation support.
- A transactional outbox for reliable follow-up processing.
- Non-destructive `sale_reversals` with automatic restocking where applicable.
- Printable invoice detail views.
- Daily POS close and reconciliation workflows.

The objective is to keep sale, invoice, payment, and inventory records consistent, with traceable correction and reversal workflows instead of silently deleting completed financial transactions.

### 4. Purchasing, supplier payables, and expenses

- Multi-line purchase orders.
- Partial or full goods receiving with FEFO batch recording.
- Supplier payment records and overpayment blocking.
- Supplier payables reporting.
- Expense submission and approval workflow.
- Expense states including `Pending Approval`, `Approved`, and `Rejected`.
- Locking of approved expense items against ordinary changes.

### 5. Reporting and business visibility

VetProCare includes date-filtered reporting for key operational areas:

- Financial reporting.
- Inventory valuation.
- Clinical volume.
- Supplier payables.
- POS and sales activity.
- Daily reconciliation workflows.

These reports are intended to help clinic managers review business activity and make better-informed operational decisions. Report availability and calculations should be checked against the configured deployment and database driver.

### 6. Administration, access control, and data protection

- `scrypt` password hashing.
- HMAC-hashed in-memory `Authorization: Bearer` sessions.
- Seven-role server-enforced role-based access control (RBAC).
- Password changes with atomic revocation of other sessions.
- Active session inspection and revocation.
- Sanitized database error handling.
- SHA-256-verified JSON backup export and restore.
- Backup history through `backup_history`.
- Unread notification tracking.
- Database-backed Help & Support tickets.
- Filterable audit logs.
- Light and dark themes.

Access to protected records and actions is enforced through the application's backend. Deployment configuration, hosting controls, backup procedures, and operational security must still be reviewed for each production environment.

---

## Built for connected veterinary workflows

VetProCare is designed to connect the activities that commonly happen around a patient visit:

1. Register an animal owner and patient.
2. Schedule an appointment and assign a veterinarian.
3. Record the consultation and clinical findings.
4. Create a prescription or treatment record where required.
5. Dispense medicines using the applicable FEFO inventory workflow.
6. Create the relevant sale, invoice, and payment records.
7. Update stock and inventory movement history.
8. Review the patient's history and relevant business reports.

The exact workflow depends on the clinic's configuration and the features enabled in its deployment.

## Database architecture and portability

VetProCare uses a database adapter approach to separate application operations from database-specific implementation details.

| Database option | Project implementation |
|---|---|
| SQLite | Active runtime database in the currently verified Node.js + Express environment (`DB_DRIVER=sqlite`) |
| MySQL/MariaDB | Adapter and SQL migration support, including a PHP 8+ MySQLi bridge for XAMPP |
| PostgreSQL | Schema and migration readiness for a future PostgreSQL deployment |

The project includes a unified `IDatabaseAdapter` contract and SQL migrations `001`, `002`, and `003` for the supported database paths. The XAMPP PHP bridge is located under `/xampp-php/` and includes Bearer/HMAC session handling and RBAC enforcement through `AuthMiddleware.php`.

### Important runtime verification note

The active runtime verified in the current development container is **Node.js + Express + SQLite (`DB_DRIVER=sqlite`)**. The PHP 8+ MySQLi bridge, MySQL/MariaDB implementation, and PostgreSQL schema/bridge source are included and described as parity-aligned in the project, but they were **not executed in that container** because PHP CLI, MySQL, and PostgreSQL services were not installed or running there.

For that reason, this README does not claim that the XAMPP/MySQLi or PostgreSQL paths have been runtime-verified in that environment. Validate the selected database driver, migrations, transaction behaviour, and deployment configuration in the target environment before using it for live clinic operations.

## Uganda URA eFRIS integration readiness

VetProCare includes an isolated eFRIS readiness layer under `/server/services/efris/`. The purpose is to keep future fiscal integration separate from the core POS workflow so the official adapter can be completed when the required URA technical information is available.

The readiness layer is intended to support the application-side structure for invoice mapping, integration configuration, submission tracking, response handling, logging, and reconciliation.

**This is eFRIS integration readiness—not a claim of an active URA connection, fiscal certification, or successful official invoice submission.** The actual connection depends on the applicable official URA interface specifications, approved endpoints, authentication requirements, credentials, taxpayer/device configuration where required, and required testing or activation procedures.

No unofficial API endpoint, fiscal identifier, response code, QR code, or authentication method should be treated as an official URA specification. See [`EFRIS_INTEGRATION_README.md`](EFRIS_INTEGRATION_README.md) for the project's integration notes and pending requirements.

## Technology overview

| Layer | Technology / implementation |
|---|---|
| Frontend tooling | Vite |
| Application runtime | Node.js + Express |
| Active development database | SQLite |
| Database architecture | `IDatabaseAdapter` and SQL migrations |
| XAMPP database path | MySQL/MariaDB through PHP 8+ MySQLi bridge |
| Future database path | PostgreSQL schema and migration readiness |
| Authentication | `scrypt` password hashing and Bearer/HMAC session approach |
| Authorization | Server-enforced seven-role RBAC |
| Backups | SHA-256-verified JSON export and restore |
| Fiscal integration | Isolated URA eFRIS readiness layer |

## Quick start: Node.js + Express + Vite

### Requirements

- A supported Node.js installation.
- npm.
- Git, if cloning the repository.

### 1. Clone the repository

```bash
git clone <YOUR_REPOSITORY_URL>
cd <REPOSITORY_FOLDER>
```

Replace the placeholders with the Git URL and folder name for your repository.

### 2. Configure environment variables

```bash
cp .env.example .env
```

Review `.env` and configure the values required by your local environment. Keep secrets private and never commit your real `.env` file.

### 3. Install dependencies

```bash
npm install
```

### 4. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

### 5. Initial administrator setup

On first launch, claim the initial clinic Administrator account using the application's first-run setup flow, or configure `ADMIN_PASSCODE` in `.env` as described by the project configuration and deployment documentation. Use a strong, unique secret and do not publish it in source control.

## Documentation

The repository includes additional technical documentation for installation, architecture, deployment, security, and testing:

| Document | Description |
|---|---|
| [`PRODUCTION_DEPLOYMENT.md`](PRODUCTION_DEPLOYMENT.md) | Production environment, migrations `001`–`003`, security hardening, eFRIS onboarding, and backup verification |
| [`XAMPP_SETUP.md`](XAMPP_SETUP.md) | Running VetProCare with XAMPP, MySQL/MariaDB, Apache, and PHP MySQLi |
| [`DATABASE_ARCHITECTURE.md`](DATABASE_ARCHITECTURE.md) | Database adapter contract, schema design, and transaction guarantees |
| [`POSTGRESQL_MIGRATION_GUIDE.md`](POSTGRESQL_MIGRATION_GUIDE.md) | Schema and driver migration considerations for PostgreSQL |
| [`EFRIS_INTEGRATION_README.md`](EFRIS_INTEGRATION_README.md) | URA eFRIS readiness architecture and pending official specifications |
| [`POS_WORKFLOW.md`](POS_WORKFLOW.md) | Checkout pricing, FEFO allocation, void/restock, and payment rules |
| [`SECURITY.md`](SECURITY.md) | Authentication, RBAC matrix, input validation, and backup integrity |
| [`TESTING.md`](TESTING.md) | Automated test coverage and verification instructions |

## Who VetProCare is for

VetProCare is intended for veterinary businesses that want a more connected way to manage clinical and administrative work, including:

- Independent veterinary practices.
- Veterinary clinics and animal hospitals.
- Veterinary pharmacies and medicine dispensaries.
- Veterinary teams managing appointments, consultations, and patient histories.
- Clinics that sell medicines, products, and veterinary services.
- Growing practices that need stronger purchasing, inventory, and financial oversight.

For multi-branch, hosted, or customised deployments, discuss the operational requirements and required integrations before implementation.

## Product enquiries, demonstrations, and custom development

Interested in evaluating VetProCare for a veterinary business, arranging a product walkthrough, discussing deployment, or exploring customisation and integration requirements?

**Contact the developer to discuss your clinic's workflows, required modules, implementation scope, hosting environment, training, and support needs.**

- **Live application:** [Open VetProCare](https://pauldeveloper73.github.io/vetprocare-website/)
- **Developer portfolio:** [Explore development projects](https://pauldeveloper73.github.io/Kisakye-Paul-Elite-Portifolio/)
- **Email:** [kisakyepaul73@gmail.com](mailto:kisakyepaul73@gmail.com)
- **WhatsApp:** [Start a conversation](https://wa.me/256774185964)
- **GitHub:** [Explore more projects](https://github.com/pauldeveloper73)

## Developed by

**Kisakye Paul — Software Developer**

I design, develop, and maintain modern web and mobile applications, custom business systems, and practical digital solutions. My focus is on functional user experiences, maintainable architecture, reliable workflows, and software that addresses real operational needs.

Available for discussions about veterinary and business applications, website development, custom software solutions, web and mobile application development, and project collaboration.

---

<div align="center">

**VetProCare — Smarter Clinic Operations. Better Animal Care.**

**BUILT WITH PURPOSE. DEVELOPED WITH PRECISION. DESIGNED FOR REAL-WORLD VETERINARY OPERATIONS.**

[Live Application](https://pauldeveloper73.github.io/vetprocare-website/) · [Portfolio](https://pauldeveloper73.github.io/Kisakye-Paul-Elite-Portifolio/) · [Email](mailto:kisakyepaul73@gmail.com) · [WhatsApp](https://wa.me/256774185964)

© Kisakye Paul — Software Developer. All rights reserved.

</div>
