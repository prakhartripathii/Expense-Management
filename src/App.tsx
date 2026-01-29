import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import AdminDashboard from './pages/admin/AdminDashboard'
import SetupPage from './pages/admin/SetupPage'
import LocalConveyanceSetup from './pages/admin/LocalConveyanceSetup'
import CommunicationConveyanceSetup from './pages/admin/CommunicationConveyanceSetup'
import OrganizationSetup from './pages/admin/OrganizationSetup'
import ExpenseCategoriesSetup from './pages/admin/ExpenseCategoriesSetup'
import PolicySetup from './pages/admin/PolicySetup'
import ApprovalWorkflowSetup from './pages/admin/ApprovalWorkflowSetup'
import BudgetSetup from './pages/admin/BudgetSetup'
import CorporateCardSetup from './pages/admin/CorporateCardSetup'
import EmployeeDashboard from './pages/employee/EmployeeDashboard'
import ExpenseCreation from './pages/employee/ExpenseCreation'
import ClaimsList from './pages/employee/ClaimsList'
import EmployeeConveyance from './pages/employee/EmployeeConveyance'
import EmployeeCommunicationClaims from './pages/employee/EmployeeCommunicationClaims'
import EmployeeBudgetAdvances from './pages/employee/EmployeeBudgetAdvances'
import EmployeeCorporateCard from './pages/employee/EmployeeCorporateCard'
import ApprovalQueue from './pages/approval/ApprovalQueue'
import AccountsProcessing from './pages/accounts/AccountsProcessing'

// Employee Travel - Domestic
import EmployeeDTRRequest from './pages/employee/travel/domestic/DTRRequest'
import EmployeeDTRApproval from './pages/employee/travel/domestic/DTRApproval'
import EmployeeDTRSettlement from './pages/employee/travel/domestic/DTRSettlement'

// Employee Travel - International
import EmployeeITRRequest from './pages/employee/travel/international/ITRRequest'
import EmployeeITRApproval from './pages/employee/travel/international/ITRApproval'
import EmployeeITRSettlement from './pages/employee/travel/international/ITRSettlement'

// Admin Travel - Domestic
import AdminDTRRequest from './pages/admin/travel/domestic/DTRRequest'
import AdminDTRApproval from './pages/admin/travel/domestic/DTRApproval'
import AdminDTRSettlement from './pages/admin/travel/domestic/DTRSettlement'

// Admin Travel - International
import AdminITRRequest from './pages/admin/travel/international/ITRRequest'
import AdminITRApproval from './pages/admin/travel/international/ITRApproval'
import AdminITRSettlement from './pages/admin/travel/international/ITRSettlement'

function App() {
  const userRole = localStorage.getItem('userRole') || 'employee' // 'admin' or 'employee'

  return (
    <Router>
      <Layout userRole={userRole as 'admin' | 'employee'}>
        <Routes>
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/setup" element={<SetupPage />} />
          <Route path="/admin/organization" element={<OrganizationSetup />} />
          <Route path="/admin/expense-categories" element={<ExpenseCategoriesSetup />} />
          <Route path="/admin/policy" element={<PolicySetup />} />
          <Route path="/admin/approval-workflow" element={<ApprovalWorkflowSetup />} />
          <Route path="/admin/budget" element={<BudgetSetup />} />
          <Route path="/admin/corporate-cards" element={<CorporateCardSetup />} />
          <Route path="/admin/local-conveyance" element={<LocalConveyanceSetup />} />
          <Route path="/admin/communication-conveyance" element={<CommunicationConveyanceSetup />} />

          {/* Admin Travel - Domestic */}
          <Route path="/admin/travel/domestic/request" element={<AdminDTRRequest />} />
          <Route path="/admin/travel/domestic/approval" element={<AdminDTRApproval />} />
          <Route path="/admin/travel/domestic/settlement" element={<AdminDTRSettlement />} />

          {/* Admin Travel - International */}
          <Route path="/admin/travel/international/request" element={<AdminITRRequest />} />
          <Route path="/admin/travel/international/approval" element={<AdminITRApproval />} />
          <Route path="/admin/travel/international/settlement" element={<AdminITRSettlement />} />

          {/* Employee Routes */}
          <Route path="/employee" element={<EmployeeDashboard />} />
          <Route path="/employee/claims" element={<ClaimsList />} />
          <Route path="/employee/create-expense" element={<ExpenseCreation />} />
          <Route path="/employee/conveyance" element={<EmployeeConveyance />} />
          <Route path="/employee/communication-claims" element={<EmployeeCommunicationClaims />} />
          <Route path="/employee/budget-advances" element={<EmployeeBudgetAdvances />} />
          <Route path="/employee/corporate-card" element={<EmployeeCorporateCard />} />

          {/* Employee Travel - Domestic */}
          <Route path="/employee/travel/domestic/request" element={<EmployeeDTRRequest />} />
          <Route path="/employee/travel/domestic/approval" element={<EmployeeDTRApproval />} />
          <Route path="/employee/travel/domestic/settlement" element={<EmployeeDTRSettlement />} />

          {/* Employee Travel - International */}
          <Route path="/employee/travel/international/request" element={<EmployeeITRRequest />} />
          <Route path="/employee/travel/international/approval" element={<EmployeeITRApproval />} />
          <Route path="/employee/travel/international/settlement" element={<EmployeeITRSettlement />} />

          {/* Approval Routes */}
          <Route path="/approval" element={<ApprovalQueue />} />

          {/* Accounts Routes */}
          <Route path="/accounts" element={<AccountsProcessing />} />

          {/* Default Route */}
          <Route path="/" element={<Navigate to={userRole === 'admin' ? '/admin' : '/employee'} replace />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
