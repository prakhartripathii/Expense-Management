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
import ApprovalQueue from './pages/approval/ApprovalQueue'
import AccountsProcessing from './pages/accounts/AccountsProcessing'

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
          
          {/* Employee Routes */}
          <Route path="/employee" element={<EmployeeDashboard />} />
          <Route path="/employee/claims" element={<ClaimsList />} />
          <Route path="/employee/create-expense" element={<ExpenseCreation />} />
          <Route path="/employee/conveyance" element={<EmployeeConveyance />} />
          <Route path="/employee/communication-claims" element={<EmployeeCommunicationClaims />} />
          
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
