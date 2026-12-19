# Stakeholder Interview Notes — Snap & Fix (UMT)

Raw interview record collected to validate requirements for **Snap & Fix: UMT Campus Safety & Risk Reporting Platform** (`CSF3143`). Evidence from this file is traced directly to [`02-system-requirements/README.md`](../02-system-requirements/README.md) and attached in the **Final Report Appendices**.

## Interview Index
| Interview ID | Date & Time | Method | Stakeholder Role / Unit | Conducted By | Photo / Proof |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **INT-01** | 18 Nov 2026, 4:15 PM | In-person | Pusat Keselamatan dan Kesihatan Pekerjaan Universiti, UMT | Amar Haiqal Bin Shaiful Rizal (`S88338`) | Not permitted (written notes only) |

---

## INT-01: Pusat Keselamatan dan Kesihatan Pekerjaan Universiti, UMT

* **Date & Time:** 18 November 2026, 4:15 PM
* **Venue / Platform:** Face-to-face, Kompleks Makmal, UMT
* **Interviewer:** Amar Haiqal Bin Shaiful Rizal (`S88338`)
* **Interviewee:** Noralizna Binti Abdul Aziz *(confirm consent to display full name publicly; otherwise replace with "Staff Representative")*
* **Role / Unit:** UMT Safety Staff — Pusat Keselamatan dan Kesihatan Pekerjaan Universiti
* **Consent:** Notes recorded for academic documentation *(confirm approval)* | Photo permitted: No
* **Supporting Proof:** Written notes only (no photo per interviewee request)

### Q&A Notes

**Q1. Are these features needed?**
> A delayed/controlled response is preferred. Set up a bird's-eye view so staff can see every potential problem across campus before responding.

**Q2. What are the biggest challenges in operations, or the causes of delays in existing reports?**
> Prioritizing the most important cases, covering all UMT campus areas, and keeping the reporting process student-oriented.

**Q3. How is the status updated, and should it be communicated to reporters and the campus community?**
> *(Confirm "reporters" vs. "journalists" and "Chancellor" vs. "Vice-Chancellor" against raw notes.)*  
> No announcement procedure has been made yet, as SOP-related announcements require confirmation from the Chancellor. There is concern that any information released could be manipulated.

**Q4. Should the system automatically provide reports to the maintenance unit based on campus location?**
> Yes. Automatic location-based routing makes it easier for Admins to select the most important cases.

**Q5. Does a reward system for each report submitted significantly help in reporting issues on the UMT campus?**
> A reward system carries a high risk of generating fake reports, as individuals might submit reports arbitrarily just to obtain the reward. The department recommends that rewards should only be granted once a report has been verified.

**Q6. Should students/staff be allowed to cast a supporting vote on hazard reports to highlight issues such as high-traffic or emergency situations?**
> Yes. It would be very helpful for the university's security department in prioritizing a response.

**Q7. Should students/staff be able to view an interactive campus map or notifications that display both active hazards and hazards that have already been addressed?**
> No. Students or staff do not need to view hazards that are currently active or have already been addressed.

---

### Key Takeaways & Requirement Mapping

| Finding ID | Summary of Interviewee Point | Mapped Requirement(s) |
| :--- | :--- | :--- |
| **INT-01-Q1** | Controlled/delayed response with a bird's-eye view across all potential campus problems. | `FR-11` (Bird's-Eye View Centralized Queue), `UR-02` |
| **INT-01-Q2** | Prioritize important cases, cover all UMT areas, and keep reporting student-oriented. | `FR-05` (zone coverage), `FR-11` (priority sorting), `NFR-02` (4-step mobile UX) |
| **INT-01-Q3** | Public/SOP announcements require Chancellor confirmation due to manipulation risk. | `FR-16` (SOP-Controlled Safety Broadcast), `2.4` #4 |
| **INT-01-Q4** | Auto-route reports to Maintenance by campus zone so Admins can select important cases faster. | `FR-13` (Automated Location-Based Routing), `FR-14`, `UR-03` |
| **INT-01-Q5** | Unconditional rewards risk fake reports; grant rewards only after verification. | `FR-12` (verification gate), `FR-19` (Verification-Gated Reward System) |
| **INT-01-Q6** | Supporting votes help UMT Security prioritize high-traffic or emergency hazards. | `FR-18` (Supporting Vote), `FR-11` (sorted by votes), `FR-14` (vote indicators) |
| **INT-01-Q7** | Students/staff should not view active or resolved hazards on a campus map or public list. | `FR-08` (personal history only), `2.4` #5 (Visibility Exclusion) |

> **Design Note (`INT-01-Q6` vs. `INT-01-Q7`):** While `FR-18` supports urgency voting, `FR-08` and `2.4` #5 exclude any campus-wide active/resolved hazard map or detailed list from the `UR-01` interface. Urgency voting is limited to restricted prompts so both requirements remain aligned.

---

## Summary of Requirement Changes Based on `INT-01`

| Change Type | Affected Req ID(s) | Before Interview (Initial Draft) | After Interview (Current `02-system-requirements`) |
| :--- | :--- | :--- | :--- |
| **Modified** | `FR-11` | Basic filterable report queue sorted by time and risk level. | Expanded to campus-wide bird's-eye view sorted by risk level, votes, and time (`INT-01-Q1`, `Q2`, `Q6`). |
| **Modified** | `FR-13` | Manual Admin assignment of Maintenance tasks. | Automated location-based routing by campus zone with Admin override and reassignment (`INT-01-Q4`). |
| **Modified** | `FR-16`, `2.4` #4 | Direct Admin broadcast of urgent safety alerts. | Gated behind SOP and Chancellor approval controls prior to release (`INT-01-Q3`). |
| **Restricted** | `FR-08`, `2.4` #5 | Personal report history list without explicit map restriction. | Explicitly limited to logged-in user's own reports; interactive active/resolved hazard map excluded (`INT-01-Q7`). |
| **Added** | `FR-18` | Not included in initial draft. | Added Supporting Vote (Urgency Flag) to aid Security prioritization (`INT-01-Q6`). |
| **Added / Gated** | `FR-19`, `FR-12` | No reward mechanism in initial draft. | Added reward eligibility only after Admin verification to deter fake reports (`INT-01-Q5`). |
