# Stakeholder Interview Notes — Snap & Fix (UMT)

Raw interview records collected to validate requirements for **Snap & Fix: UMT Campus Safety & Risk Reporting Platform** (`CSF3143`). Evidence from this file is summarized in [`02-system-requirements/README.md`](../02-system-requirements/README.md) and attached in the **Final Report Appendices**.

## Interview Index
| Interview ID | Date & Time | Method | Stakeholder Role / Unit | Conducted By | Photo / Proof |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **INT-01** | `[18 Nov 2026, 4:15 PM]` | `[In-person]` | `[Pusat Keselamatan dan Kesihatan Pekerjaan Universiti ]` | `[Amar Haiqal]` | `[Not permitted]` |

---

## INT-01: `[Stakeholder Role / Unit, e.g., Maintenance Technician]`

* **Date & Time:** `18 November 2026, 04:15 PM`
* **Venue / Platform:** `[Face to face, Kompleks Makmal]`
* **Interviewer(s):** `[Amar Haiqal Bin Shaiful Rizal S88338]`
* **Interviewee:** `[Noralizna Binti Abdul Aziz]`
* **Role / Unit:** `[UMT Safety Staff]`
* **Consent:** `[Photo permitted: No]`
* **Supporting Proof:** `[""Written notes only (no photo per interviewee request)"]`

### Q&A Notes
**Q1. Are these features needed?**
> `[Need to delay response. Set as bird eye view to see every possible problem.]`

**Q2. What are the biggest challenges in operations, or the causes of delays in existing reports?**
> `[Need to sorting most important cases. Issues is to cover all UMT area. Student oreinted.]`

**Q3. How the status is updated and should be communicated to journalists and the campus community**
> `[No announcement has been made yet, as the SOP-related announcement requires confirmation from the Chancellor. There is a concern that any information released could be manipulated.]`

**Q4. Should the system automatically provide reports to the maintenance unit based on the campus location?**
> `[Yes, automatic report makes it easier for admins to select important cases.]`

**Q5. Does the reward system for each report submitted significantly help in reporting issues on the UMT campus??**
> `[A reward system carries a high risk of generating fake reports, as individuals might submit reports arbitrarily just to obtain the reward. The department’s recommendation is that rewards should only be granted once a report has been verified.]`

**Q6. Should students/staff be allowed to cast a supporting vote on hazard reports, in order to highlight issues such as high traffic or emergency situations?**
> `[Yes, it would be very helpful for the university's security department in providing a response.]`


### Key Takeaways & Requirement Mapping
| Finding | Summary of Interviewee Point | Impact on Requirements (`FR` / `NFR`) |
| :--- | :--- | :--- |
| `[e.g., INT-01-Q5]` | `Staff need a bird's-eye view covering all UMT areas and a way to review/prioritize urgent cases before acting (Q1, Q2).]` | `[Strengthens `FR-05` (zone coverage) and `FR-11` (Admin queue overview & priority sorting).]` |
| `[e.g., INT-01-B]` | `[Reporting must remain student-oriented (Q2).]` | `[Supports `NFR-02` (simple 4-step mobile-first submission).]` |
| `[e.g., INT-01-C]` | `[Public announcements require SOP approval from top management due to risk of information manipulation (Q3).]` | `[**Modify `FR-16`** — add approval/SOP safeguard or restrict broadcasts to authorized, pre-approved notices only.]` |
| `[e.g., INT-01-C]` | `[Auto-routing reports to the Maintenance Unit by campus location helps Admins triage important cases faster (Q4).]` | `[**Modify `FR-13`** — add automatic zone-based routing suggestion/assignment to the relevant Maintenance Unit.]` |
| `[e.g., INT-01-C]` | `[Unconditional rewards cause fake reports; rewards should only be given after verification (Q5).]` | `[Add to **Constraints / Future Enhancements** (do not implement reward-on-submission; verified-only policy).]` |
| `[e.g., INT-01-C]` | `[Supporting votes help UMT Security prioritize high-traffic or emergency hazards (Q6).]` | `[**Potential New `FR`** — Upvote / Support Priority]` |

---

*(Copy the exact `INT-01` block above for each additional interview—aim for at least 2–3 distinct interviews if possible.)*

---

## Summary of Requirement Changes Based on Interviews
Use this table to document any features your team added, updated, or dropped after speaking with real stakeholders:

| Change Type | Affected Req ID | Before Interview | After Interview (Updated) |
| :--- | :--- | :--- | :--- |
| `[Added / Modified / Unchanged]` | `[e.g., FR-12]` | `[Original draft wording]` | `[What changed & which INT-XX prompted it]` |
