<div align="center">
<img src="public/varendra.png" alt="Varendra University" width="310">

# CampusFlow

**Campus issue reporting and tracking · Varendra University, Rajshahi**

![React](https://img.shields.io/badge/React-19-087EA4) ![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6) ![Vite](https://img.shields.io/badge/Vite-8-646CFF) ![Status](https://img.shields.io/badge/Status-Interactive_prototype-AD5019)

[Features](#what-i-built) · [Run locally](#run-locally) · [Teacher walkthrough](#teacher-walkthrough) · [Source guide](#source-guide)
</div>

## The problem

A student reports a broken projector. Who received the complaint? Which department is handling it? Has anyone fixed it? CampusFlow gives the student a report ID and lets an administrator update the same report, so both sides can follow its progress.

## What I built

| Area | Working features |
| --- | --- |
| Student, teacher and staff app | Shared login, registration, department selection, English/Bangla interface and a personal report history |
| Classroom and lab reports | Building and room details, issue type, asset tag, priority, photos and inline validation |
| Lost & Found | Lost and Found tabs, search, location and category filters, item listings, ownership claims and claim status |
| Safety | Two-second emergency hold, confirmation, optional location sharing, permission-denied feedback and security evidence |
| Admin dashboard | Report counts, trend and category charts, filters, CSV export, assignment, rejection reasons and status updates |
| Campus management | User role assignment, department, building, room and equipment directories, and audience-specific announcements |
| Responsive design | Phone and desktop layouts, mobile report cards, collapsible navigation, labeled status icons and reduced-motion support |

### Report lifecycle

```mermaid
flowchart LR
  A[Pending] --> B[Verified] --> C[Assigned] --> D[In Progress] --> E[Resolved] --> F[Closed]
  A --> G[Rejected with reason]
```

This diagram illustrates a typical review path. The prototype lets an administrator change status without enforcing every intermediate step.

## Run locally

Use Node.js 22.12+ and pnpm. Repository access is required to clone this private project.

```bash
git clone https://github.com/AK329/CampusFlow.git
cd CampusFlow
pnpm install --frozen-lockfile
pnpm dev
```

Open the local URL printed by Vite. Use `pnpm build` to produce a production build.

## Teacher walkthrough

**Demo password for all four accounts:** `demo123` — use sample data only.

| Email | Initial access |
| --- | --- |
| `student@demo.test` | Student home |
| `teacher@demo.test` | Teacher home |
| `staff@demo.test` | Staff home |
| `admin@demo.test` | Admin dashboard and role management |

### Try a complete report in one browser tab

1. Sign in as the student. Open **Classroom** and report a projector problem in **West Hall, floor 2, room 204**. Add a distinctive description such as `Demo: HDMI input has no signal`.
2. Submit and note the generated **CF report ID**. Open **My Reports** and check that the new report is **Pending**.
3. Use **Profile → Log out**. Without refreshing, sign in as the admin. Find the same ID in **Recent reports** or search for it in **Reports**.
4. Open the report, check the description, select **Verify**, assign a department and change the status to **In Progress**.
5. Choose **Back to App → Profile → Log out**. Sign in as the same student and reopen the report. **Expected result:** the department and updated status appear on the student side.

**Other checks:** Switch to বাংলা in Profile. Try a report with a missing required field. As admin, open **Manage → Users** and change a demo user's role, then sign in as that user to check access.

> [!WARNING]
> Emergency submissions are simulated and do not dispatch responders. The **999** and **109** links open the device dialer. Do not call these numbers while testing. The Campus Security number is not configured.

## Source guide

| File | Responsibility |
| --- | --- |
| [App.tsx](src/App.tsx) | Mobile screens, forms, navigation and report tracking |
| [Admin.tsx](src/Admin.tsx) | Dashboard, charts, filters and administrative actions |
| [Campus.tsx](src/Campus.tsx) | Shared React state for accounts, permissions, reports and announcements |
| [University.tsx](src/University.tsx) | University identity, department list and Bangla translations |
| [Feedback.tsx](src/Feedback.tsx) | Status badges, sound controls and emergency hold interaction |
| [main.tsx](src/main.tsx) | Switching between the app and authorized admin view |

## Prototype boundaries

This is a **frontend academic prototype**, not a deployed university service. React Context connects the two views in one tab. Refreshing resets the demo; separate devices do not synchronize. Buildings and rooms are examples. Login and role checks run in the browser and are not production security controls.

The next steps would be a shared database, server-side authentication and authorization, protected evidence storage, and verified notification delivery.
