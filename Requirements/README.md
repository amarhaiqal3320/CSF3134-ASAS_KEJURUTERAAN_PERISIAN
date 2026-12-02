# 2. System Requirements — Snap & Fix (UMT Campus Safety & Risk Reporting Platform)

## 2.1 User Roles & Access Levels
The system enforces role-based access control across three primary user groups within Universiti Malaysia Terengganu (UMT):

| Role ID | User Role | Primary Access & Capabilities |
| :--- | :--- | :--- |
| **UR-01** | **Student / Staff (Reporter)** | Authenticate via UMT account, capture/upload hazard photos, submit reports with location and risk tags, track personal report history, view campus alerts, and access emergency contacts. |
| **UR-02** | **Admin (UMT Safety Unit)** | Review incoming reports, verify or reject invalid/duplicate submissions, adjust risk levels, assign verified hazards to maintenance staff, and publish campus-wide safety alerts. |
| **UR-03** | **Maintenance Unit** | View assigned repair tasks, update on-site work progress, and upload post-repair ("after-fix") photo verification to close tickets. |

---

## 2.2 Functional Requirements (FR)

### Module 1: User Authentication & Profile
| Req ID | Requirement Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-01** | UMT Account Login | The system shall allow students, staff, safety admins, and maintenance personnel to log in using valid UMT credentials or institutional email. | High |
| **FR-02** | Role-Based Redirection | Upon login, the system shall automatically direct users to their respective interface (Reporter Mobile View, Safety Admin Dashboard, or Maintenance Task View). | High |
| **FR-03** | Session Management | The system shall allow authenticated users to log out securely and terminate active sessions. | Medium |

### Module 2: Hazard Reporting (Snap & Submit)
| Req ID | Requirement Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-04** | Photo Capture & Upload | The system shall allow reporters to capture a live photo via device camera or upload an existing image (`JPG`/`PNG`) as visual evidence of a hazard. | High |
| **FR-05** | Campus Location Tagging | The system shall allow reporters to select a predefined UMT campus zone (e.g., academic block, *Kolej Kediaman*, walkway, parking area) and enter specific landmark details. | High |
| **FR-06** | Hazard Category & Risk Level | The system shall require reporters to classify the hazard category (e.g., Electrical, Infrastructure, Environmental, Slip/Trip) and select an initial risk level (`Low`, `Medium`, `High`). | High |
| **FR-07** | Report Submission & ID Generation | Upon submission, the system shall validate all required fields, store the report in the database, generate a unique Report ID, and set the initial status to `Pending`. | High |

### Module 3: Report Tracking & Notifications
| Req ID | Requirement Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-08** | Personal Report History | The system shall display a chronological list of all reports submitted by the logged-in reporter along with current status badges (`Pending`, `In Progress`, `Resolved`, `Rejected`). | High |
| **FR-09** | Report Detail & Proof View | The system shall allow reporters to view full report details, including Admin remarks (if rejected) and before-and-after repair photos (once resolved). | Medium |
| **FR-10** | Status Change Notification | The system shall notify the reporter whenever their report status changes or when a resolution photo is uploaded. | Medium |

### Module 4: Admin Verification & Task Assignment
| Req ID | Requirement Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-11** | Centralized Report Queue | The system shall provide the UMT Safety Unit with a filterable dashboard displaying all incoming reports sorted by submission time and risk level. | High |
| **FR-12** | Report Verification & Rejection | The system shall allow Admins to verify valid reports or mark duplicate/invalid submissions as `Rejected` with a mandatory reason remark. | High |
| **FR-13** | Maintenance Task Assignment | The system shall allow Admins to assign verified hazard reports to the Maintenance Unit and update the report status to `In Progress`. | High |

### Module 5: Maintenance Resolution
| Req ID | Requirement Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-14** | Assigned Task List | The system shall display all active repair tasks assigned to the Maintenance Unit with hazard photos, location details, and priority tags. | High |
| **FR-15** | After-Fix Photo Upload & Closure | The system shall require the Maintenance Unit to upload an "after-fix" completion photo and repair notes before marking a report as `Resolved`. | High |

### Module 6: Campus Safety Alerts & Emergency Contacts
| Req ID | Requirement Name | Description | Priority |
| :--- | :--- | :--- | :--- |
| **FR-16** | High-Risk Safety Broadcast | The system shall allow the UMT Safety Unit to publish urgent safety alerts (e.g., fallen trees, flooded pathways, electrical hazards) visible on all users' home screens. | Medium |
| **FR-17** | Emergency Hotline Directory | The system shall provide one-tap access to critical UMT emergency numbers (UMT Security Office, Campus Health Center, and Maintenance Hotline). | Medium |

---

## 2.3 Non-Functional Requirements (NFR)

| NFR ID | Category | Requirement Description | Target Metric / Standard |
| :--- | :--- | :--- | :--- |
| **NFR-01** | **Performance** | Hazard report submissions (including image compression and upload) must complete quickly over campus Wi-Fi or mobile data. | Report submission completed in less than 5 seconds for images up to 5 MB. |
| **NFR-02** | **Usability** | The reporter interface must follow a mobile-first layout so users can submit a hazard report with minimal typing. | New users can submit a complete hazard report in 4 steps or fewer. |
| **NFR-03** | **Security** | All user passwords and session tokens must be encrypted, and API endpoints must enforce strict role-based authorization. | HTTPS/TLS encryption for all data in transit; unauthorized role access blocked (`403 Forbidden`). |
| **NFR-04** | **Reliability & Availability** | The platform must remain accessible during campus operating hours and preserve uploaded evidence without data loss. | 99% system uptime with automated daily database and media backups. |
| **NFR-05** | **Compatibility** | The web/mobile application must render properly across common smartphones and desktop browsers used on campus. | Compatible with Chrome, Safari, Edge, Android, and iOS viewports. |
| **NFR-06** | **Maintainability** | Codebase and database schema must follow modular structure and documented standards for future feature expansion. | Modular architecture with documented ERD, Use Case, and Activity diagrams in repository. |

---

## 2.4 System Constraints & Assumptions
1. **Network Connectivity:** Users require an active internet connection (UMT Wi-Fi or mobile data) to upload hazard photos and retrieve real-time status updates.
2. **Image Format Limits:** Uploaded hazard and resolution photos are restricted to standard image formats (`JPG`, `JPEG`, `PNG`) to ensure fast loading and storage efficiency.
3. **Institutional Scope:** Only users with valid UMT credentials can submit reports to prevent external spam and ensure accountability.