# 2. System Requirements — Snap & Fix (UMT Campus Safety & Risk Reporting Platform)

> Updated against stakeholder interview **INT-01** (PKKPU / UMT Safety Staff) to resolve role-visibility boundaries, urgency-vote scoping, broadcast governance, and documentation conflicts.

## 2.1 User Roles & Access Levels

| Role ID | User Role | Primary Access & Capabilities |
| :--- | :--- | :--- |
| **UR-01** | **Student / Staff** *(Reporter)* | Authenticate via UMT account; capture/upload hazard photos; submit reports with location and risk tags; cast supporting votes **only on system-surfaced urgent/high-traffic hazard prompts** (no campus-wide active/resolved hazard map or list); earn rewards *only after verification*; track **personal report history only**; access emergency contacts. |
| **UR-02** | **Admin** *(UMT Safety Unit)* | Access a campus-wide bird's-eye view dashboard across all UMT zones; review incoming reports prioritized by risk level, votes, and time; verify or reject invalid/duplicate submissions with a mandatory reason; adjust risk levels; override or reassign auto-routed maintenance tasks; draft safety broadcasts and submit them for SOP/Chancellor confirmation prior to release. |
| **UR-03** | **Maintenance Unit** | Receive location-based auto-routed repair tasks; view prioritized active work with vote indicators; update on-site progress; upload post-repair ("after-fix") photo verification and notes to close tickets. |

---

## 2.2 Functional Requirements (FR)

| Req ID | Requirement Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-01** | UMT Account Login | Authenticate via valid UMT credentials or institutional email. | High |
| **FR-02** | Role-Based Redirection | Redirect users to Reporter Mobile View, Safety Admin Dashboard, or Maintenance Task View based on role. | High |
| **FR-03** | Session Management | Provide secure logout and active session termination. | Medium |
| **FR-04** | Photo Capture & Upload | Support live camera capture or JPG/PNG image upload (up to 5 MB) as hazard evidence. | High |
| **FR-05** | Campus Location Tagging | Select a predefined UMT campus zone covering all campus areas and enter specific landmark details. | High |
| **FR-06** | Hazard Category & Risk Level | Classify hazard type and select an initial risk level (Low, Medium, High). | High |
| **FR-07** | Report Submission & ID Generation | Validate required fields, persist the report, generate a unique Report ID, and set initial status to *Pending*. | High |
| **FR-08** | Personal Report History | Display only the logged-in reporter's own submitted reports (excludes any campus-wide active/resolved map or detailed list). | High |
| **FR-09** | Report Detail & Proof View | Display full details, rejection remarks, and before/after photos for the user's own reports. | Medium |
| **FR-10** | Status Change Notification | Notify the reporter whenever their own report status changes or proof is uploaded. | Medium |
| **FR-11** | Bird's-Eye View Centralized Queue | Provide a campus-wide overview across all UMT zones supporting controlled/delayed triage with priority sorting (risk level, votes, time). | High |
| **FR-12** | Report Verification & Rejection | Allow Admins to verify valid reports (unlocking **FR-19** eligibility) or reject invalid/duplicate ones with a mandatory reason. | High |
| **FR-13** | Automated Location-Based Routing | Auto-route incoming reports to the Maintenance Unit by campus zone, with Admin override and reassignment controls. | High |
| **FR-14** | Assigned Task List | Display auto-routed and assigned repair tasks with photos, location, vote indicators, and priority tags. | High |
| **FR-15** | After-Fix Photo Upload & Closure | Require a completion photo and repair notes before marking a report as *Resolved*. | High |
| **FR-16** | SOP-Controlled Safety Broadcast | Gate public/campus alerts behind SOP and Chancellor confirmation controls prior to release to prevent manipulation. | Medium |
| **FR-17** | Emergency Hotline Directory | Provide one-tap access to UMT Security, Health Center, and Maintenance hotlines. | Medium |
| **FR-18** | Supporting Vote *(Urgency Flag)* | Allow students/staff to upvote restricted urgent/high-traffic hazard prompts surfaced by the system (without exposing a campus-wide hazard list) to aid Security prioritization. | Medium |
| **FR-19** | Verification-Gated Reward System | Grant rewards only after Admin verification to deter fake or arbitrary submissions. | Medium |

---

## 2.3 Non-Functional Requirements (NFR)

| NFR ID | Category | Requirement & Target Metric |
| :--- | :--- | :--- |
| **NFR-01** | **Performance** | Report upload and compression completed in less than 5 seconds for images up to 5 MB. |
| **NFR-02** | **Usability** | Student-oriented, mobile-first reporting flow completed in 4 steps or fewer. |
| **NFR-03** | **Security** | HTTPS/TLS in transit, encrypted auth/tokens, and `403 Forbidden` on unauthorized RBAC access. |
| **NFR-04** | **Reliability & Availability** | 99% uptime (excluding scheduled maintenance windows) with automated daily database and media backups. |
| **NFR-05** | **Compatibility** | Full support for Chrome, Safari, Edge, Android, and iOS viewports. |
| **NFR-06** | **Maintainability** | Modular architecture documented with ERD, Use Case, and Activity diagrams. |

---

## 2.4 Constraints & Assumptions

1. **Connectivity:** Requires active campus Wi-Fi or mobile data.
2. **File Formats:** Allowed image formats are restricted to `JPG`, `JPEG`, and `PNG` (up to 5 MB).
3. **Authentication:** Valid UMT institutional credentials are required for access.
4. **Public Announcements (`INT-01-Q3`):** Public, SOP-related, or media-facing announcements require confirmation from the Chancellor prior to release.
5. **Reporter Scope Boundary (`INT-01-Q6` / `FR-08`):** No campus-wide active/resolved hazard map or detailed list is exposed in the `UR-01` interface; urgency voting is restricted to system-provided prompts.

---

## 2.5 Interview Record Cleanup Notes (Before Final Appendix Submission)

* **Metadata discrepancy in raw notes:** The Interview Index lists *Amar Haiqal Bin Shaiful Rizal (S88338)* as conductor, while the `INT-01` block lists *Fernando Matthew Ling (S88617)* and *Noralizna Binti Abdul Aziz* (with consent/public-name confirmation pending). Align both blocks before freezing the appendix.
* **Terminology checks:** Confirm `"reporters"` vs. `"journalists"` and `"Chancellor"` vs. `"Vice-Chancellor"` against the original written notes.
