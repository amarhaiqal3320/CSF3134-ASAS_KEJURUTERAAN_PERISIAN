# 2. System Requirements — Snap & Fix (UMT Campus Safety & Risk Reporting Platform)

## 2.1 User Roles & Access Levels

| Role ID | User Role | Primary Access & Capabilities |
| :--- | :--- | :--- |
| **UR-01** | **Student / Staff** *(Reporter)* | Authenticate via UMT account; capture/upload hazard photos; submit reports with location and risk tags; cast supporting votes on urgent/high-traffic hazard prompts; earn rewards *only after verification*; track **personal report history only** (no campus-wide active/resolved hazard view); access emergency contacts. |
| **UR-02** | **Admin** *(UMT Safety Unit)* | Access a campus-wide bird's-eye view dashboard; review prioritized incoming reports; verify or reject invalid/duplicate submissions; adjust risk levels; oversee auto-routed maintenance tasks; draft and publish SOP-approved safety broadcasts. |
| **UR-03** | **Maintenance Unit** | Receive location-based auto-routed repair tasks; view prioritized active work; update on-site progress; upload post-repair ("after-fix") photo verification to close tickets. |

---

## 2.2 Functional Requirements (FR)

| Req ID | Requirement Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-01** | UMT Account Login | Authenticate via valid UMT credentials or institutional email. | High |
| **FR-02** | Role-Based Redirection | Redirect users to Reporter Mobile View, Safety Admin Dashboard, or Maintenance Task View based on role. | High |
| **FR-03** | Session Management | Provide secure logout and active session termination. | Medium |
| **FR-04** | Photo Capture & Upload | Support live camera capture or JPG/PNG image upload as hazard evidence. | High |
| **FR-05** | Campus Location Tagging | Select a predefined UMT campus zone and enter specific landmark details. | High |
| **FR-06** | Hazard Category & Risk Level | Classify hazard type and select an initial risk level (Low, Medium, High). | High |
| **FR-07** | Report Submission & ID Generation | Validate required fields, persist the report, generate a unique Report ID, and set initial status to *Pending*. | High |
| **FR-08** | Personal Report History | Display only the logged-in reporter's own submitted reports (excludes campus-wide active/resolved map or list). | High |
| **FR-09** | Report Detail & Proof View | Display full details, rejection remarks, and before/after photos for the user's own reports. | Medium |
| **FR-10** | Status Change Notification | Notify the reporter whenever their own report status changes or proof is uploaded. | Medium |
| **FR-11** | Bird's-Eye View Centralized Queue | Provide a campus-wide overview across all UMT zones with priority sorting (risk level, votes, time). | High |
| **FR-12** | Report Verification & Rejection | Allow Admins to verify valid reports (unlocking **FR-19** eligibility) or reject invalid/duplicate ones with a mandatory reason. | High |
| **FR-13** | Automated Location-Based Routing | Auto-route incoming reports to the Maintenance Unit by campus zone, with Admin override and reassignment controls. | High |
| **FR-14** | Assigned Task List | Display auto-routed and assigned repair tasks with photos, location, vote indicators, and priority tags. | High |
| **FR-15** | After-Fix Photo Upload & Closure | Require a completion photo and repair notes before marking a report as *Resolved*. | High |
| **FR-16** | SOP-Controlled Safety Broadcast | Gate public/campus alerts behind SOP and Chancellor approval controls prior to release. | Medium |
| **FR-17** | Emergency Hotline Directory | Provide one-tap access to UMT Security, Health Center, and Maintenance hotlines. | Medium |
| **FR-18** | Supporting Vote *(Urgency Flag)* | Allow students/staff to upvote high-traffic or emergency hazards to assist Security response prioritization. | Medium |
| **FR-19** | Verification-Gated Reward System | Grant rewards only after Admin verification to deter fake or arbitrary submissions. | Medium |

---

## 2.3 Non-Functional Requirements (NFR)

| NFR ID | Category | Requirement & Target Metric |
| :--- | :--- | :--- |
| **NFR-01** | **Performance** | Report upload and compression completed in less than 5 seconds for images up to 5 MB. |
| **NFR-02** | **Usability** | Student-oriented, mobile-first reporting flow completed in 4 steps or fewer. |
| **NFR-03** | **Security** | HTTPS/TLS in transit, encrypted auth/tokens, and `403 Forbidden` on unauthorized RBAC access. |
| **NFR-04** | **Reliability & Availability** | 99% uptime with automated daily database and media backups. |
| **NFR-05** | **Compatibility** | Full support for Chrome, Safari, Edge, Android, and iOS viewports. |
| **NFR-06** | **Maintainability** | Modular architecture documented with ERD, Use Case, and Activity diagrams. |
| **NFR-07** | **Privacy & Information Control** | Strict RBAC/query scoping preventing **UR-01** access to campus-wide active or resolved hazard logs/maps. |

---

## 2.4 Constraints & Assumptions

1. **Connectivity:** Requires active campus Wi-Fi or mobile data.
2. **File Formats:** Allowed image formats are restricted to `JPG`, `JPEG`, and `PNG`.
3. **Authentication:** Valid UMT institutional credentials are required for access.
4. **Public Announcements (`INT-01-Q3`):** Public or media-facing announcements require SOP confirmation from the Chancellor.
5. **Visibility Exclusion (`INT-01-Q7`):** An interactive campus map displaying active or resolved hazards is excluded from the **UR-01** interface.
