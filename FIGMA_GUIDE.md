# Figma Design File Creation Guide

## Quick Start for Figma

### Step 1: Create New Figma File
1. Open Figma (desktop app or web)
2. Create a new design file
3. Name it: "Expense Management UI"

### Step 2: Set Up Design System

#### Create Color Styles
- **Primary Purple**: `#7c3aed`
- **Primary Dark**: `#6d28d9`
- **Primary Light**: `#8b5cf6`
- **Sidebar Start**: `#4c1d95`
- **Sidebar End**: `#5b21b6`
- **Background**: `#f3f4f6`
- **White**: `#ffffff`
- **Text Primary**: `#111827`
- **Text Secondary**: `#6b7280`
- **Text Tertiary**: `#9ca3af`
- **Success**: `#10b981` (Green)
- **Warning**: `#f59e0b` (Yellow)
- **Error**: `#ef4444` (Red)

#### Create Text Styles
- **Heading 1**: 30px, Bold, #111827
- **Heading 2**: 24px, Bold, #111827
- **Heading 3**: 20px, Semibold, #111827
- **Body**: 16px, Regular, #111827
- **Body Small**: 14px, Regular, #6b7280
- **Caption**: 12px, Regular, #6b7280

#### Create Effect Styles
- **Card Shadow**: Drop shadow, 0px 4px 6px rgba(0,0,0,0.1)
- **Hover Shadow**: Drop shadow, 0px 8px 12px rgba(0,0,0,0.15)
- **Modal Overlay**: 0px 0px 0px 1000px rgba(0,0,0,0.5)

### Step 3: Create Components Library

#### Sidebar Component
- Width: 256px
- Height: Full viewport
- Background: Gradient (use Linear gradient)
  - Start: #4c1d95
  - End: #5b21b6
- Text color: White

#### Button Components
1. **Primary Button**
   - Background: Purple-600
   - Text: White
   - Padding: 12px 24px
   - Border radius: 8px
   - Hover: Purple-700

2. **Secondary Button**
   - Background: Gray-200
   - Text: Gray-700
   - Same padding/radius

3. **Icon Button**
   - Circular or square
   - Icon only
   - Hover state

#### Input Components
1. **Text Input**
   - Border: 1px solid #d1d5db
   - Padding: 12px 16px
   - Border radius: 8px
   - Focus: 2px ring, purple-500

2. **Select/Dropdown**
   - Same as text input
   - Dropdown arrow icon

3. **Textarea**
   - Same as text input
   - Multiple rows

4. **Radio Button**
   - Custom styled circle
   - Selected: Purple fill

5. **Checkbox**
   - Custom styled square
   - Checkmark icon

6. **Toggle Switch**
   - Width: 48px
   - Height: 24px
   - Background: Gray-300 (off) / Purple-600 (on)
   - Slider circle

#### Card Component
- Background: White
- Border radius: 8px
- Shadow: Card shadow style
- Padding: 24px

#### Badge Component
- Small rounded rectangle
- Colored background
- White or dark text
- Padding: 4px 8px

### Step 4: Create Screens

Create separate frames for each screen:

1. **Admin Dashboard** (1920x1080)
2. **Setup Page** (1920x1080)
3. **Local Conveyance Setup** (1920x1080)
4. **Communication Conveyance Setup** (1920x1080)
5. **Organization Setup** (1920x1080)
6. **Expense Categories Setup** (1920x1080)
7. **Policy Setup** (1920x1080)
8. **Approval Workflow Setup** (1920x1080)
9. **Budget Setup** (1920x1080)
10. **Corporate Card Setup** (1920x1080)
11. **Employee Dashboard** (1920x1080)
12. **Create Expense** (1920x1080)
13. **Claims List** (1920x1080)
14. **Employee Conveyance** (1920x1080)
15. **Communication Claims** (1920x1080)
16. **Approval Queue** (1920x1080)
17. **Accounts Processing** (1920x1080)

### Step 5: Reference Files

1. **DESIGN_SPECIFICATION.md** - Detailed specifications for each screen
2. **figma-reference.html** - Visual reference (open in browser)
3. Run the actual application - http://localhost:5173 (take screenshots for reference)

### Step 6: Import Assets

1. Icons: Use Lucide icons library
   - Download from: https://lucide.dev/icons
   - Or use Figma plugin: "Lucide Icons"

2. Screenshots: Take screenshots from running app for pixel-perfect reference

### Step 7: Create Prototypes

Link screens together:
- Sidebar navigation → Dashboard pages
- Button clicks → Form modals
- Form submissions → Success states
- Role switcher → Different views

### Step 8: Organization

Organize frames in pages:
- **Page 1: Design System** (Colors, Typography, Components)
- **Page 2: Admin Screens** (All admin-related screens)
- **Page 3: Employee Screens** (All employee-related screens)
- **Page 4: Approval & Accounts** (Workflow screens)

## Tips

1. **Use Auto Layout**: For responsive components
2. **Create Variants**: For button states, input states
3. **Use Constraints**: For responsive layouts
4. **Component Instances**: Reuse sidebar, header, cards
5. **Frames**: Use frames for different screen sizes (Desktop, Tablet, Mobile)

## Export Settings

- Export format: PNG or PDF
- Resolution: 2x or 3x for high-quality
- Naming: "ScreenName-State-Resolution" (e.g., "AdminDashboard-Default-2x.png")

## Figma Plugins to Install

1. **Lucide Icons** - For icon library
2. **Content Reel** - For placeholder content
3. **Autoflow** - For flow diagrams
4. **Figma to Code** - To export CSS

---

## Quick Reference: Screen Dimensions

- **Sidebar**: 256px width
- **Header**: Full width, ~64px height
- **Content Padding**: 24px
- **Card Gap**: 24px
- **Button Height**: 40px
- **Input Height**: 40px

Use this guide along with the DESIGN_SPECIFICATION.md and figma-reference.html files to create a complete Figma design file.
