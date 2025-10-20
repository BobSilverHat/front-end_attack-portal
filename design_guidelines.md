# Design Guidelines: Salt Security Red Team Threat Simulation Dashboard

## Design Approach

**Reference-Based Approach**: Drawing from military-grade cybersecurity dashboards and technical monitoring interfaces (inspired by Datadog, Grafana, Splunk dark themes), combined with Postman's API testing interface patterns.

**Core Aesthetic**: Military/CIA-style technical dashboard with emphasis on clarity, precision, and operational readiness. Think "mission control" meets "penetration testing lab."

---

## Core Design Elements

### A. Color Palette

**Dark Mode Foundation** (primary theme):
- **Background Base**: 217 25% 8% (deep navy-black)
- **Surface Cards**: 217 20% 12% (elevated dark blue-gray)
- **Surface Elevated**: 217 18% 16% (lighter card sections)
- **Border Subtle**: 217 15% 22% (card/divider borders)

**Accent Colors**:
- **Primary (Cyber Blue)**: 200 90% 55% (electric blue for CTAs, active states)
- **Success/Safe**: 142 70% 50% (matrix green for successful executions)
- **Warning/Suspicious**: 38 92% 60% (amber for cautionary alerts)
- **Danger/Blocked**: 0 85% 60% (red for threats/blocked attacks)
- **Info/Neutral**: 217 60% 65% (soft blue for informational elements)

**Text Hierarchy**:
- Primary text: 0 0% 95% (near-white)
- Secondary text: 217 10% 65% (muted blue-gray)
- Tertiary/disabled: 217 8% 45% (darker gray)

### B. Typography

**Font Families**:
- **Primary Interface**: 'Inter', system-ui, sans-serif (clean, technical)
- **Monospace/Code**: 'JetBrains Mono', 'Fira Code', monospace (for API endpoints, JSON, responses)
- **Metrics/Numbers**: 'Rajdhani', 'Inter', sans-serif (bold numerical displays)

**Type Scale**:
- **Hero/Dashboard Title**: text-4xl font-bold (36px)
- **Section Headers**: text-2xl font-semibold (24px)
- **Card Titles**: text-lg font-medium (18px)
- **Body/UI Text**: text-sm (14px)
- **Code/Technical**: text-xs font-mono (12px)
- **Micro Labels**: text-xs uppercase tracking-wide (11px)

### C. Layout System

**Spacing Primitives**: Use Tailwind units of **2, 3, 4, 6, 8, 12** for consistent rhythm
- Component padding: p-4, p-6, p-8
- Card spacing: gap-4, gap-6
- Section margins: mb-6, mb-8, mb-12
- Grid gaps: gap-3, gap-4

**Container Strategy**:
- Full-width dashboard layout with sidebar
- Main content area: max-w-screen-2xl with px-6
- Sidebar width: w-64 (256px) fixed
- Cards: rounded-lg with border and shadow-lg

### D. Component Library

**Core UI Elements**:

1. **Dashboard Sidebar Navigation**
   - Dark surface (217 25% 10%)
   - Active item: border-l-4 border-cyber-blue with bg-surface-elevated
   - Icons: 20px from Heroicons (outline style)
   - Nav items: px-4 py-3 with hover:bg-surface-elevated transition

2. **Metric Cards/Widgets**
   - Grid layout: grid-cols-1 md:grid-cols-3 lg:grid-cols-4
   - Card structure: bg-surface with border border-subtle, p-6, rounded-lg
   - Large metric number: text-4xl font-bold in accent color
   - Label below: text-sm text-secondary uppercase tracking-wide
   - Mini trend indicator: small icon with +/- percentage

3. **Attack Request Runner (Postman-style)**
   - Method selector: Dropdown with color-coded badges (GET=blue, POST=green, PUT=amber, DELETE=red)
   - URL input: Full-width with monospace font, dark bg-surface-elevated
   - Tabs for Headers/Body/Auth: border-b-2 active state in cyber-blue
   - JSON editor: Code block with syntax highlighting (use simple color coding)
   - Send button: Large primary button (bg-cyber-blue) positioned prominently

4. **Tabbed Interface (Attacks vs Personas)**
   - Tab bar: border-b border-subtle
   - Active tab: border-b-2 border-cyber-blue text-white
   - Inactive tabs: text-secondary hover:text-white transition
   - Tab content: pt-6

5. **Attack Selector List**
   - Accordion-style categories (BOLA, Broken Auth, Rate Limiting, etc.)
   - Each attack item: Clickable card with hover:border-cyber-blue
   - Attack name in medium font, description in small secondary text
   - HTTP method badge on the right

6. **Persona Cards**
   - Grid of 5 persona cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3
   - Card design: border-l-4 with unique color per persona
   - Persona icon/avatar placeholder at top
   - Title, description, attack count badge
   - "Execute Persona" button at bottom

7. **Execution Status Display**
   - Real-time log viewer: Scrollable area with bg-black/50
   - Request/response viewer: Split pane with JSON formatting
   - Status indicators: Colored dots (green=success, red=error, amber=in-progress)
   - Timing metrics: Latency, duration in monospace

8. **Configuration Panel**
   - Settings icon/button in top-right
   - Modal/drawer with form fields for ORCHESTRATOR_BASE_URL
   - Input fields: dark with focus:ring-2 focus:ring-cyber-blue

**Forms**:
- Input fields: bg-surface-elevated border border-subtle px-4 py-2 rounded
- Focus state: ring-2 ring-cyber-blue outline-none
- Labels: text-sm font-medium mb-2
- Dropdowns: Custom styled with chevron icon

**Buttons**:
- Primary: bg-cyber-blue hover:bg-blue-600 text-white px-6 py-2.5 rounded font-medium
- Secondary: bg-surface-elevated border border-subtle hover:bg-surface text-white
- Danger: bg-red-600 hover:bg-red-700
- Icon buttons: p-2 rounded hover:bg-surface-elevated

**Data Displays**:
- Tables: Striped rows with hover:bg-surface-elevated
- Headers: bg-surface-elevated text-xs uppercase font-semibold
- Cells: py-3 px-4 border-b border-subtle
- JSON viewers: Syntax-highlighted with line numbers, collapsible sections

**Overlays**:
- Modals: Centered with backdrop-blur-sm bg-black/80
- Modal content: bg-surface border border-subtle rounded-xl p-8 max-w-2xl
- Toast notifications: Top-right with slide-in animation, color-coded by type

### E. Animations

**Minimal, Purposeful Motion**:
- Transitions: transition-colors duration-200 for hovers
- Loading states: Pulse animation on skeleton loaders
- Execution progress: Linear progress bar with indeterminate animation
- NO flashy effects - maintain operational/military feel

---

## Images

**No large hero images** - This is a functional dashboard tool, not a marketing page.

**Icon-based visuals only**:
- Persona avatars: Simple geometric icons or initials in colored circles
- Status indicators: SVG icons from Heroicons (shield, alert, check, etc.)
- Method badges: Colored rectangles with text (GET, POST, etc.)

---

## Layout Specifications

**Dashboard Structure**:
```
┌─────────────┬───────────────────────────────────┐
│             │  Top Bar (breadcrumb, config)     │
│   Sidebar   ├───────────────────────────────────┤
│   (Nav)     │  Metrics Row (4 cards)            │
│             ├───────────────────────────────────┤
│             │  Main Content                      │
│             │  (Tabbed: Attacks | Personas)     │
│             │  - Attack Runner / Persona Grid   │
│             │  - Execution Display              │
└─────────────┴───────────────────────────────────┘
```

**Execution Runner Layout** (when attack selected):
- Left: Request configuration (50% width)
- Right: Response/logs viewer (50% width)
- Bottom: Execution history timeline

**Critical Design Principles**:
- Information density over whitespace (this is a technical tool)
- Color-coded status throughout (blocked=red, suspicious=amber, safe=green)
- Monospace fonts for all technical data (endpoints, JSON, IDs)
- Consistent card-based layout for scanability
- Clear visual hierarchy: metrics → controls → results