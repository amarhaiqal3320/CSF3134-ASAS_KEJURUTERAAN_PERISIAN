# 2. System Requirements — Snap & Fix (UMT Campus Safety & Risk Reporting Platform)

## 2.1 User Roles & Access Levels

| Role ID | User Role | Primary Access & Capabilities |
| :--- | :--- | :--- |
| UR-01 | Student / Staff (Reporter) | Authenticate via UMT account, capture/upload hazard photos, submit reports with location and risk tags, cast supporting votes on urgent/high-traffic hazard prompts, earn rewards only after verification, track personal report history only (no campus-wide active/resolved hazard view), and access emergency contacts. |
| UR-02 | Admin (UMT Safety Unit) | Access a campus-wide bird's-eye view dashboard, review prioritized incoming reports, verify or reject invalid/duplicate submissions, adjust risk levels, oversee auto-routed maintenance tasks, and draft/publish SOP-approved safety broadcasts. |
| UR-03 | Maintenance Unit | Receive location-based auto-routed repair tasks, view prioritized active work, update on-site progress, and upload post-repair ("after-fix") photo verification to close tickets. |

## 2.2 Functional Requirements (FR)

- **FR-01** (High) — UMT Account Login: Authenticate via valid UMT credentials or institutional email.
- **FR-02** (High) — Role-Based Redirection: Redirect to Reporter Mobile View, Safety Admin Dashboard, or Maintenance Task View.
- **FR-03** (Medium) — Session Management: Secure logout and session termination.
- **FR-04** (High) — Photo Capture & Upload: Live camera capture or JPG/PNG upload.
- **FR-05** (High) — Campus Location Tagging: Select predefined UMT zone + landmark details.
- **FR-06** (High) — Hazard Category & Risk Level: Classify hazard type and initial risk level (Low, Medium, High).
- **FR-07** (High) — Report Submission & ID Generation: Validate fields, persist report, generate unique ID, set initial status to Pending.
- **FR-08** (High) — Personal Report History: Show only the logged-in reporter's own submitted reports (no campus-wide active/resolved map or list).
- **FR-09** (Medium) — Report Detail & Proof View: View details, rejection remarks, and before/after photos for the user's own reports.
- **FR-10** (Medium) — Status Change Notification: Notify reporter when their own report status or proof changes.
- **FR-11** (High) — Bird's-Eye View Centralized Queue: Campus-wide overview across all UMT zones with priority sorting (risk, votes, time).
- **FR-12** (High) — Report Verification & Rejection: Verify valid reports (unlocking FR-19 eligibility) or reject with mandatory reason.
- **FR-13** (High) — Automated Location-Based Routing: Auto-route reports to Maintenance Unit by zone with Admin override/reassignment.
- **FR-14** (High) — Assigned Task List: Display auto-routed and assigned repair tasks with photos, location, vote indicators, and priority.
- **FR-15** (High) — After-Fix Photo Upload & Closure: Require completion photo and repair notes before marking Resolved.
- **FR-16** (Medium) — SOP-Controlled Safety Broadcast: Gate public/campus alerts behind SOP/Chancellor approval controls.
- **FR-17** (Medium) — Emergency Hotline Directory: One-tap access to UMT Security, Health Center, and Maintenance hotlines.
- **FR-18** (Medium) — Supporting Vote (Urgency Flag): Allow students/staff to upvote high-traffic or emergency hazards to aid Security response.
- **FR-19** (Medium) — Verification-Gated Reward System: Grant rewards only after Admin verification to deter fake/arbitrary reports.

## 2.3 Non-Functional Requirements (NFR)

- **NFR-01** (Performance): Report upload/compression under 5s for images up to 5 MB.
- **NFR-02** (Usability): Student-oriented, mobile-first flow in 4 steps or fewer.
- **NFR-03** (Security): HTTPS/TLS in transit, encrypted auth/tokens, 403 on unauthorized RBAC access.
- **NFR-04** (Reliability & Availability): 99% uptime with automated daily DB and media backups.
- **NFR-05** (Compatibility): Chrome, Safari, Edge, Android, and iOS viewports.
- **NFR-06** (Maintainability): Modular architecture with ERD, Use Case, and Activity diagrams.
- **NFR-07** (Privacy & Information Control): Strict RBAC/query scoping preventing UR-01 access to campus-wide active or resolved hazard logs/maps.

## 2.4 Constraints & Assumptions

1. Active campus Wi-Fi or mobile data required.
2. Allowed formats: JPG, JPEG, PNG.
3. Valid UMT credentials required.
4. Public/media announcements require SOP confirmation from the Chancellor (`INT-01-Q3`).
5. Public interactive map of active/resolved hazards is excluded from UR-01 (`INT-01-Q7`).
