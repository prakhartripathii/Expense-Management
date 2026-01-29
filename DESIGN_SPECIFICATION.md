# Expense Management UI - Figma Design Specification

## Design System

### Colors
- **Primary Purple**: `#7c3aed` (Main brand color)
- **Primary Dark**: `#6d28d9`
- **Primary Light**: `#8b5cf6`
- **Sidebar**: `#4c1d95` to `#5b21b6` (Gradient)
- **Background**: `#f3f4f6` (Gray-100)
- **White**: `#ffffff`
- **Text Dark**: `#111827` (Gray-900)
- **Text Medium**: `#6b7280` (Gray-600)
- **Text Light**: `#9ca3af` (Gray-400)

### Typography
- **Font Family**: System fonts (-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, etc.)
- **Headings**: Bold, various sizes (text-3xl, text-2xl, text-xl)
- **Body**: Regular weight
- **Small Text**: text-sm, text-xs

### Spacing
- Standard spacing units: 4px, 6px, 8px, 12px, 16px, 24px
- Card padding: 24px (p-6)
- Section spacing: 24px (space-y-6)

### Components

#### Sidebar
- Width: 256px (w-64)
- Background: Gradient from purple-900 to purple-800
- Text: White
- Active item: Purple-600 background
- Hover: Purple-700 background

#### Header
- Height: Auto
- Background: White with shadow
- Border bottom: 1px gray-200

#### Cards
- Background: White
- Border radius: 8px (rounded-lg)
- Shadow: shadow-md
- Padding: 24px (p-6)

#### Buttons
- Primary: Purple-600 background, white text
- Hover: Purple-700
- Border radius: 8px
- Padding: 12px 24px

---

## Screen Specifications

### 1. Login/Welcome Screen (Optional)
- Not implemented in current UI

### 2. Admin Dashboard
**Layout:**
- Sidebar (left): 256px, dark purple
- Header (top): Full width, white
- Main content: Remaining space, gray background

**Content:**
- Title: "Admin Dashboard"
- Subtitle: "Configure your expense management system"
- Two sections:
  1. Quick Setup & Configuration (3 cards)
     - General Setup
     - Local Conveyance
     - Communication Conveyance
  2. Complete System Setup (6 cards)
     - Organization & Master Data
     - Expense Categories
     - Policy & Compliance
     - Approval Workflow
     - Budget & Advance
     - Corporate Cards

**Card Design:**
- White background
- Icon (colored background circle, 48x48px)
- Title (text-xl, bold)
- Description (text-sm, gray)
- Hover: Shadow increase

### 3. Setup Page
**Header:**
- Purple gradient banner: "Setup"
- Large white text

**Form:**
- White card
- Fields:
  - Employee Department (Dropdown)
  - L1 Approval (Radio: Yes/No)
  - L2 Approval (Radio: Yes/No)
  - Finance Approval (Radio: Yes/No)
  - Payment (Radio: Yes/No)
- Submit button: Purple "Add"

### 4. Local Conveyance Setup
**Header:**
- Purple gradient banner: "Local conveyance Setup"

**Form Section:**
- Title: "New Setup"
- Horizontal form layout:
  - Mode (Dropdown)
  - Option (Dropdown)
  - Bands (Button showing "X selected" with arrow)
  - Rate (Number input)
  - Invoice Required (Toggle switch)
  - Duration (Dropdown)
  - Amount (Number input)
  - Submit button (Purple)

**Modal:**
- Band selection modal
- Overlay: Black with opacity
- White card, centered
- Checkbox list for bands (A, B, C, D, E)
- Done button

### 5. Communication Conveyance Setup
**Similar to Local Conveyance but with:**
- Payment Type instead of Option
- Same structure otherwise

### 6. Organization Setup
**Form Fields:**
- Company Name (Text)
- Currency (Dropdown: INR, USD, EUR)
- Financial Year (Text)
- Timezone (Dropdown)
- Legal Entities (Text, comma-separated)
- Departments (Textarea)
- Cost Centers (Textarea)
- Locations (Textarea)
- Employee Bands (Textarea)

**Layout:** 2-column grid for most fields

### 7. Expense Categories Setup
**Add New Category Section:**
- Category Name input
- Sub-categories input
- Checkboxes: Receipt Mandatory, Tax Applicable
- Status dropdown (Allowed/Blocked)
- "Add Category" button

**Existing Categories List:**
- Card for each category
- Category name
- Sub-categories listed
- Status badge (green/red)
- Receipt Required badge (blue)
- Tax Applicable badge (purple)
- Delete button (red)

### 8. Policy Setup
**Sections:**
1. General Limits
   - Daily Limit input
   - Monthly Limit input
2. Category-wise Caps
   - Add button
   - List of category/limit pairs
3. Employee-level Limits
   - Band and limit inputs
4. Per-Diem Rules
   - Enable checkbox
   - Domestic/International inputs
5. Mileage Rates
   - Enable checkbox
   - Car/Bike rate inputs
6. Duplicate Detection
   - Enable checkbox
   - Days window input

### 9. Approval Workflow Setup
**Add New Workflow:**
- Condition Type dropdown (Amount/Department/Category)
- Value input
- Approval chain checkboxes
- Shows selected order
- "Add Workflow Rule" button

**Existing Workflows:**
- Card for each workflow
- Condition description
- Approval chain displayed
- Delete button

### 10. Budget Setup
**Budget Configuration:**
- Type dropdown (Department/Project)
- Name input
- Amount input
- Period dropdown
- "Add Budget" button

**Advance Policy:**
- Enable checkbox
- Eligibility Bands input
- Max Amount input
- Settlement Timeline input
- Auto-block checkbox

### 11. Corporate Card Setup
**Add Card Form:**
- Employee Name
- Employee ID
- Card Number
- Card Limit
- Allowed Categories (checkboxes)
- "Add Corporate Card" button

**Assigned Cards List:**
- Card details in list format
- Employee info
- Card number (masked)
- Limit amount
- Allowed categories
- Delete button

### 12. Employee Dashboard
**Stats Cards (4 cards in grid):**
- Pending Claims (Yellow)
- Approved (Green)
- Rejected (Red)
- Total This Month (Purple)

**Recent Claims Section:**
- Table/list view
- Category, Amount, Date, Status
- "View All" link

**Action Button:**
- "Create Expense" (top right, purple)

### 13. Create Expense Page
**Form Fields:**
- Expense Type (Dropdown)
- Amount (Number)
- Date (Date picker)
- Project/Cost Center (Text)
- Description (Textarea)
- Receipt Upload (Drag & drop area with upload icon)
- System validation info box (blue)

**Buttons:**
- Submit Claim (Purple)
- Cancel (Gray)

### 14. Claims List Page
**Filters:**
- Search bar (left)
- Status filter dropdown (right)

**Table:**
- Columns: ID, Category, Description, Amount, Date, Status, Actions
- Status badges (colored)
- Action icons: View, Download

### 15. Employee Conveyance Page
**Form (when "New Claim" clicked):**
- Mode dropdown
- Date picker
- Distance input
- Amount input
- Invoice Required checkbox
- Submit/Cancel buttons

**Claims List:**
- List of submitted claims
- Mode, Date, Amount, Status

### 16. Communication Claims Page
**Similar to Employee Conveyance but:**
- Payment Type dropdown instead of Distance
- Same structure

### 17. Approval Queue Page
**Layout:**
- List view (left): Cards for pending approvals
- Detail panel (right): Selected claim details

**Claim Card:**
- Claim ID
- Employee name/ID
- Amount (large)
- SLA status badge
- Category, Date, Current Level
- Description

**Detail Panel:**
- Full claim information
- View Receipt button
- Download button
- Comments textarea
- Action buttons: Approve (green), Send Back (yellow), Reject (red)

### 18. Accounts Processing Page
**Header Stats:**
- Total Pending amount card

**Filters:**
- Search bar
- Status filter

**Table:**
- ID, Employee, Amount, Approved Date, Bank Details, Status, Actions
- Process button (pending items)
- Confirm button (processing items)

**Info Cards:**
- After Payment Confirmation actions
- Audit Trail info
- Reporting info

---

## Component Library

### Icons (Lucide React)
- Home
- Wallet
- Settings
- User
- Receipt
- Shield
- Workflow
- DollarSign
- CreditCard
- Car
- Phone
- CheckCircle
- XCircle
- Clock
- TrendingUp
- ChevronDown
- ChevronRight
- Plus
- Save
- Upload
- Eye
- Download
- Filter
- Search

### Form Components
- Input: White background, border, focus ring
- Select/Dropdown: Same as input
- Textarea: Same as input, multiple rows
- Radio: Custom styled
- Checkbox: Custom styled
- Toggle Switch: Custom purple toggle
- File Upload: Dashed border box with icon

### Buttons
- Primary: Purple background, white text
- Secondary: Gray background, dark text
- Success: Green background
- Danger: Red background
- Warning: Yellow background

### Badges
- Status badges: Colored background, rounded
- Info badges: Colored background, small text

### Modals
- Overlay: Black with 50% opacity
- Modal: White, rounded, centered
- Shadow: Large

---

## Layout Grid
- Container max-width: None (full width)
- Grid columns: 12-column responsive grid
- Breakpoints:
  - Mobile: < 768px (1 column)
  - Tablet: 768px - 1024px (2 columns)
  - Desktop: > 1024px (3-4 columns)

---

## Interactive States
- Hover: Slight color change, shadow increase
- Active: Darker shade, selected state
- Focus: Purple ring around element
- Disabled: Grayed out, reduced opacity

---

This specification can be used to recreate the entire UI in Figma. Each screen is detailed with dimensions, colors, typography, and component specifications.
