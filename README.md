# Expense Management Tool UI

A comprehensive Expense Management System UI built with React, TypeScript, and Tailwind CSS, following the ideal industry-level expense management workflow.

## Features

### Admin Side (PHASE-1: Admin Setup - Foundation Phase)

1. **Organization & Master Data Setup**
   - Company details (currency, financial year, timezone)
   - Legal entities, departments, cost centers
   - Locations & branches
   - Employee grades/bands

2. **Expense Category Configuration**
   - Define expense heads (Travel, Food, Hotel, Mobile, Fuel, etc.)
   - Sub-categories management
   - Receipt mandatory rules
   - Tax applicability (GST/VAT)

3. **Policy & Compliance Engine**
   - Amount limits (daily/monthly)
   - Category-wise caps
   - Employee-level limits
   - Per-diem rules
   - Mileage rates
   - Duplicate detection rules

4. **Approval Workflow Builder**
   - Multi-level approvals
   - Role-based routing
   - Amount-based escalation
   - Department/region-based workflows

5. **Budget & Advance Setup**
   - Department budgets
   - Project budgets
   - Advance eligibility & limits
   - Settlement timelines
   - Auto-block rules

6. **Corporate Card Setup** (Optional)
   - Card assignment to employees
   - Card limits
   - Allowed categories

7. **Conveyance Setup**
   - Local Conveyance configuration
   - Communication Conveyance configuration

### Employee Side (PHASE-2: Employee Expense Creation)

1. **Expense Creation**
   - Select expense type
   - Enter amount, date, description
   - Attach receipt
   - Apply to project/cost-center
   - Real-time policy validation

2. **Claims Management**
   - View all claims
   - Track claim status
   - Filter and search claims
   - Download receipts

3. **Conveyance Claims**
   - Local conveyance claims
   - Communication claims

### Approval & Review (PHASE-3)

- Manager approval queue
- Finance review
- SLA tracking
- Approve/Reject/Send back options
- Comments and feedback

### Accounts & Payment (PHASE-4)

- Process reimbursements
- Confirm bank details
- Payment processing
- Advance settlement
- Budget updates
- Audit trail creation

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

1. Clone the repository or navigate to the project directory

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production build will be in the `dist` folder.

## Usage

### Switching User Roles

The application uses localStorage to determine user role. To switch between admin and employee views:

1. Open browser console (F12)
2. Run one of the following:
   - For Admin: `localStorage.setItem('userRole', 'admin')`
   - For Employee: `localStorage.setItem('userRole', 'employee')`
3. Refresh the page

### Default Routes

- `/admin` - Admin dashboard
- `/employee` - Employee dashboard
- `/approval` - Approval queue (for managers/finance)
- `/accounts` - Accounts processing

## Project Structure

```
src/
├── components/          # Shared components
│   ├── Layout.tsx      # Main layout with sidebar
│   ├── Sidebar.tsx     # Navigation sidebar
│   └── Header.tsx      # Top header with user info
├── pages/
│   ├── admin/          # Admin pages
│   │   ├── AdminDashboard.tsx
│   │   ├── SetupPage.tsx
│   │   ├── OrganizationSetup.tsx
│   │   ├── ExpenseCategoriesSetup.tsx
│   │   ├── PolicySetup.tsx
│   │   ├── ApprovalWorkflowSetup.tsx
│   │   ├── BudgetSetup.tsx
│   │   ├── CorporateCardSetup.tsx
│   │   ├── LocalConveyanceSetup.tsx
│   │   └── CommunicationConveyanceSetup.tsx
│   ├── employee/       # Employee pages
│   │   ├── EmployeeDashboard.tsx
│   │   ├── ExpenseCreation.tsx
│   │   ├── ClaimsList.tsx
│   │   ├── EmployeeConveyance.tsx
│   │   └── EmployeeCommunicationClaims.tsx
│   ├── approval/       # Approval pages
│   │   └── ApprovalQueue.tsx
│   └── accounts/       # Accounts pages
│       └── AccountsProcessing.tsx
├── App.tsx             # Main app component with routing
├── main.tsx            # Entry point
└── index.css           # Global styles
```

## Workflow

The application follows the ideal industry-level expense management workflow:

1. **PHASE-1: Admin Setup** - Foundation configuration
2. **PHASE-2: Employee Expense Creation** - Employees create and submit claims
3. **PHASE-3: Approval & Review** - Managers and finance review claims
4. **PHASE-4: Accounts & Payment** - Processing and reimbursement
5. **PHASE-5: Post-Payment & Audit** - Audit trail and reporting

## Technology Stack

- **React 18** - UI library
- **TypeScript** - Type safety
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Vite** - Build tool
- **Lucide React** - Icons

## Customization

### Styling

The application uses Tailwind CSS. You can customize the color scheme in `tailwind.config.js`:

```javascript
colors: {
  primary: {
    DEFAULT: '#7c3aed',  // Purple
    dark: '#6d28d9',
    light: '#8b5cf6',
  },
}
```

### User Information

User information is stored in localStorage. You can modify it in the browser console:

```javascript
localStorage.setItem('userName', 'Your Name')
localStorage.setItem('companyName', 'Your Company')
```

## Notes

- This is a UI-only implementation. Backend API integration would be needed for full functionality.
- Data is currently stored in component state. For production, integrate with a backend API.
- Form validations are basic. Enhance based on your business requirements.

## License

This project is part of the Work Web Expense Management Module.
