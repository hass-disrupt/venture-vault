---
title: "[Phase Name] — User Experience Flows"
status: "template"
version: "1.0"
created: "2026-03-12"
updated: "2026-03-12"
owner: "Product Designer"
tags: ["phase", "ux", "flows", "user-journey"]
---

# [Phase Name] — User Experience Flows

<!-- GUIDANCE: Document user journeys and interaction flows for this phase.
Include: happy paths, edge cases, error states, and user journey maps.
This is the bridge between product requirements and UI/UX implementation.
Use this to guide frontend development and QA testing. -->

**Phase:** PX
**Updated:** 2026-03-12
**Design System:** See `05-Design/Design-System/`

## User Personas & Audience

<!-- GUIDANCE: Who are the users in this phase?
Reference ICP/ECP/Persona documents from 01-Concept/Target-Audience/. -->

- **Primary User:** [ICP/Persona name] — [1-2 sentence description]
  - Goals: [what do they want to achieve?]
  - Pain Points: [what frustrates them?]
  - Behaviors: [how do they currently work?]

- **Secondary User:** [Another persona]
  - [Same structure]

## Happy Path Flows

<!-- GUIDANCE: For each major feature, describe the happy path—the ideal user journey with no errors.
Use a step-by-step narrative or ASCII flow diagram. -->

### Flow 1: [Feature Name — Happy Path]

**User Goal:** [What is the user trying to accomplish?]

**Preconditions:** [What must be true before they start? Logged in? Data exists?]

**Steps:**

1. User [action] → System [response]
2. User [action] → System [response]
3. User [action] → System [response]
4. ...

**Success State:** [User and system are in what state when this flow completes?]

**Estimated Time:** [How long should this take from start to finish?]

**Example:**

```
Happy Path: Seller creates and publishes a product listing

1. Seller logs in
   → Sees inventory dashboard

2. Seller clicks "New Product"
   → Modal opens with form (Name, Description, SKU, Price, Images, Category)

3. Seller fills form
   → Form validates fields in real-time
   → Images upload to S3

4. Seller clicks "Publish"
   → Product saved to database with status="active"
   → Inventory record created with initial quantity
   → Toast notification: "Product published!"
   → Seller is redirected to product detail page

5. Seller sees product live on marketplace
   → Product visible to buyers
   → Seller can edit or manage inventory
```

### Flow 2: [Feature Name — Happy Path]

[Repeat structure above for each major feature]

## Edge Cases

<!-- GUIDANCE: What can go wrong? Document non-happy paths: retries, partial states, boundary conditions.
Example: "User starts creating product, loses connection, returns later." -->

### Edge Case 1: [Description]

**Scenario:** [What happens?]

**User Action:** [What does the user do?]

**System Behavior:** [How does the system respond?]

**Recovery:** [How does the user or system recover?]

**Example:**

```
Edge Case: User loses connection while uploading large image

Scenario:
- Seller uploading 10MB product image
- Network drops mid-upload

System Behavior:
- Upload pauses (not cancelled)
- Toast: "Connection lost. Retrying..."
- UI shows upload progress bar (paused)

Recovery:
- When connection restored: auto-resume upload
- If auto-resume fails: show "Retry" button
- Max 3 auto-retries before requiring manual action
```

### Edge Case 2: [Description]

[Repeat structure]

## Error States

<!-- GUIDANCE: What can fail from a user perspective?
Document: error messages, what caused them, and recovery steps. -->

### Error 1: [Error Type]

**Trigger:** [What causes this error?]

**User Impact:** [What does the user see/experience?]

**Error Message:** [Exact wording shown to user]

**Recovery Steps:**
1. [Step 1]
2. [Step 2]

**Example:**

```
Error: Insufficient Inventory

Trigger: User (buyer) tries to purchase 50 units of Product X, but only 20 are available.

User Impact: Can't complete checkout. Cart item shows alert.

Error Message: "Only 20 units of Product X are available. Please reduce your quantity and try again."

Recovery Steps:
1. User clicks on error message or product
2. System shows available quantity clearly
3. User adjusts quantity to 20
4. User retries checkout
```

### Error 2: [Error Type]

[Repeat structure]

## User Journey Map

<!-- GUIDANCE: High-level narrative of the user's journey through this phase's features.
Include: emotional ups/downs, pain points, delights, time estimates. -->

**Journey: [User Type] — [Goal]**

| Stage | Action | System Response | User Feeling | Time |
|-------|--------|-----------------|--------------|------|
| Discovery | User learns about feature | Feature is visible/promoted | Curious | — |
| Onboarding | User creates first item | Guided form / tour | Confident | 2-5 min |
| Active Use | User manages items regularly | Easy dashboard, shortcuts | Productive | 1 min/action |
| Advanced | User discovers bulk operations | Bulk import, API, webhooks | Powerful | 5+ min |

## Accessibility Requirements

<!-- GUIDANCE: WCAG 2.1 AA compliance details for this phase.
Include: keyboard navigation, screen reader support, color contrast, form labels. -->

- **Keyboard Navigation:** [Which flows must be keyboard-accessible? Tab order?]
- **Screen Reader Support:** [ARIA labels, semantic HTML, key announcements]
- **Color Contrast:** [WCAG AA minimum 4.5:1 for text]
- **Form Labels:** [All inputs have explicit labels]
- **Alternative Text:** [Images, icons, complex visualizations]
- **Motion:** [Respect prefers-reduced-motion]

## Mobile / Responsive Design

<!-- GUIDANCE: How do flows adapt for mobile? Touch targets, layout, workflow changes? -->

**Mobile Breakpoint:** [e.g., <640px]

**Adaptations:**
- [Layout change: e.g., "Modal → Full-screen form on mobile"]
- [Interaction change: e.g., "Desktop hover → Mobile tap or swipe"]
- [Navigation change: e.g., "Sidebar → Hamburger menu"]
- [Input change: e.g., "Date picker → Native mobile date picker"]

## Performance & Responsiveness

<!-- GUIDANCE: UX expectations around response times and latency.
Example: "Form submission should complete within 2 seconds." -->

- **Page Load:** [Target: e.g., "< 2 seconds to interactive"]
- **User Input → Response:** [Target: e.g., "< 500ms to show feedback"]
- **Modal/Dialog Open:** [Target: e.g., "< 300ms"]
- **Data Table Sort/Filter:** [Target: e.g., "< 1 second for 10K rows"]
- **File Upload:** [Target: e.g., "Progress bar updates every 100ms"]

## Help & Guidance

<!-- GUIDANCE: Where do users get help?
Include: tooltips, help text, documentation links, support contact. -->

- **Inline Guidance:** [Placeholder text, labels, helper text examples]
- **Tooltips:** [Hover targets, content]
- **Help Links:** [Where in the UI do help links go?]
- **Support Contact:** [How do users contact support if stuck?]
- **Documentation:** [Links to knowledge base or guides]

## Internationalization (i18n) Notes

<!-- GUIDANCE: If supporting multiple languages/regions, document UI/UX impact.
Example: "German translations are 30% longer—adjust button widths." -->

- **Supported Languages:** [List]
- **Date/Time Format:** [Localization approach]
- **Number Format:** [Localization approach]
- **Text Expansion:** [Longest supported language character count/expansion factor]
- **RTL Support:** [If needed: right-to-left languages]

## Design System Compliance

<!-- GUIDANCE: Reference the design system. Which components are used? Any custom implementations? -->

**Design System:** `05-Design/Design-System/`

**Component Usage:**
- [Component Name] — [where used in flow]
- [Component Name] — [where used in flow]

**Custom Components:** [Any UI elements not in design system? Why? Plan to add to system?]

---

## Flow Diagrams (ASCII or reference to Figma)

<!-- GUIDANCE: If helpful, embed ASCII flow diagrams here, or reference design mockups. -->

```
[Optional: ASCII flow diagram]

Example:
       ┌─────────────┐
       │  Dashboard  │
       └──────┬──────┘
              │ "New Item"
       ┌──────▼──────────┐
       │  Create Form    │
       └──────┬──────────┘
              │ "Submit"
       ┌──────▼──────────┐
       │ Validation      │
       └──────┬──────────┘
              │ valid
       ┌──────▼──────────┐
       │ Item Created ✓  │
       └─────────────────┘
```

---

**Related Documents:**
- **07-frontend.md** — UI implementation details
- **04-Product/PRDs/** — Feature requirements
- **05-Design/Design-System/** — Design tokens and components
