# Snap & Fix UMT — Pseudocode Specification

> Derived from `App.jsx` (`snapfix_umt_shared_store_v7`, hash-routed `#/student`, `#/admin`, `#/supplier`, 100% localized `en` / `ms` / `zh`, and `BroadcastChannel` + `localStorage` cross-window sync)[cite: 1].

## 1. Constants & Data Structures

```text
CONSTANTS:
  THEME_KEY    = "snapfix_umt_theme"            // "dark" | "light"
  LANG_KEY     = "snapfix_umt_lang"             // "en" | "ms" | "zh"
  STORE_KEY    = "snapfix_umt_shared_store_v7"
  SYNC_CHANNEL = "snapfix_umt_sync_v7"
  SESSION_KEYS = { student, admin, supplier }

  OTP_TTL_MS   = 5 * 60 * 1000                // 300 seconds
  SLA_LIMIT_S  = 300                          // 5-minute escalation threshold
  DUP_WINDOW_MS = 2 * 60 * 60 * 1000            // 2-hour duplicate check
  SOS_HOLD_MS  = 1200                         // 1.2s press-and-hold dispatch
  VERIFY_REWARD_PTS = 50

  ACCOUNTS = {
    student:  [S88617, S89102],
    admin:    [OSH-04],
    supplier: [VND-KAF01]
  }
  CAMPUS_ZONES = [kkc, lab, kolej, blokb, psnz, dsm, kafe]
  REWARDS = [
    { id: "rwd-cafe", cost: 50 },
    { id: "rwd-kop",  cost: 80 },
    { id: "rwd-cert", cost: 150 }
  ]

STORE_SCHEMA:
  studentPoints: Map<studentId, number>
  reports: Array<{
    id, zoneId, zoneLabel, category, risk ("high" | "medium" | "low"),
    status ("PENDING" | "OTW" | "SOLVED"), title{en,ms,zh}, description{en,ms,zh},
    reporterId, reporterName, upvotes: Array<studentId>, verified: boolean,
    createdAt: epochMs, proofNote: string, photoData: base64|null
  }>
  notices: Array<{
    id, severity ("HIGH" | "ADVISORY" | "INFO"), zone,
    title{en,ms,zh}, message{en,ms,zh}, updatedAt: epochMs
  }>
  vouchers: Array<{
    code ("UMT-XXXX"), rewardId, cost, studentId, studentName,
    status ("PENDING" | "REDEEMED"), claimedAt, redeemedAt, redeemedBy
  }>
  notifications: Array<{
    id, targetStudentId ("ALL" | studentId), read: boolean,
    createdAt, text{en,ms,zh}
  }>
```[cite: 1]

## 2. Shared Store & Cross-Window Sync

```text
FUNCTION loadStore():
  TRY
    raw <- localStorage.getItem(STORE_KEY)
    IF raw IS NOT NULL THEN RETURN JSON.parse(raw)
  CATCH
    IGNORE
  RETURN createInitialStore()

FUNCTION updateStore(updater):
  SET store <- updater(currentStore)
  TRY
    localStorage.setItem(STORE_KEY, JSON.stringify(store))
  CATCH
    IGNORE
  IF broadcastChannel IS OPEN:
    broadcastChannel.postMessage({ type: "STORE_SYNC", payload: store })

ON mount:
  LISTEN BroadcastChannel(SYNC_CHANNEL) -> IF msg.type == "STORE_SYNC": SET store <- msg.payload
  LISTEN window "storage" -> IF event.key == STORE_KEY AND event.newValue: SET store <- JSON.parse(event.newValue)
  LISTEN window "hashchange" -> SET portal <- parseHashPortal()   // #/admin | #/supplier | #/student
```[cite: 1]

## 3. Authentication & 2FA OTP Flow

```text
FUNCTION generateOtpCode():
  RETURN 6-digit zero-padded/random integer string in [100000, 999999]

FUNCTION handleCredSubmit(portal, id, email, password):
  pool <- ACCOUNTS[portal]
  match <- FIND acc IN pool WHERE
    LOWER(acc.id) == LOWER(TRIM(id))
    AND LOWER(acc.email) == LOWER(TRIM(email))
    AND acc.password == password
  IF match IS NULL:
    SET error <- t.errInvalidCreds
    RETURN
  SET pendingUser <- match
  CALL issueOtp()
  SET step <- "otp"

FUNCTION issueOtp():
  SET issuedOtp   <- generateOtpCode()
  SET otpDeadline <- NOW() + OTP_TTL_MS
  SET otpInput    <- ""
  SET error       <- ""

FUNCTION handleOtpSubmit(otpInput):
  IF NOW() > otpDeadline:
    SET error <- t.otpExpired
    RETURN
  IF TRIM(otpInput) != issuedOtp:
    SET error <- t.errInvalidOtp
    RETURN
  sessionStorage.setItem(SESSION_KEYS[portal], JSON.stringify(pendingUser))
  SET sessions[portal] <- pendingUser
  TRIGGER brief skeleton loader -> ENTER portal view
```[cite: 1]

## 4. Hardware Permission Audit (8 Permissions)

```text
PERMISSION_KEYS = [camera, location, microphone, notifications, photos, phone, nearby, sms]
WEB_RESTRICTED  = { photos, phone, sms }

FUNCTION refreshPerms():
  next <- {
    camera: "prompt", location: "prompt", microphone: "prompt",
    notifications: browserNotificationStateOrRestricted(),
    photos: "restricted", phone: "restricted",
    nearby: HAS navigator.bluetooth ? "prompt" : "restricted",
    sms: "restricted"
  }
  IF navigator.permissions.query EXISTS:
    FOR EACH name IN ["camera", "microphone", "geolocation"]:
      TRY
        status <- AWAIT navigator.permissions.query({ name })
        key <- (name == "geolocation") ? "location" : name
        next[key] <- status.state
        ATTACH status.onchange -> update perms[key]
      CATCH
        IGNORE
  SET perms <- next

FUNCTION handleRequestPerm(key):
  TRY
    SWITCH key:
      CASE "camera":       stream <- getUserMedia({ video: true }); stopTracks(stream); perms.camera <- "granted"
      CASE "microphone":   stream <- getUserMedia({ audio: true }); stopTracks(stream); perms.microphone <- "granted"
      CASE "location":     geolocation.getCurrentPosition(onOk -> "granted", onErr -> "denied")
      CASE "notifications": res <- AWAIT Notification.requestPermission(); perms.notifications <- normalize(res)
      CASE "nearby":         AWAIT bluetooth.requestDevice({ acceptAllDevices: true }); perms.nearby <- "granted"
  CATCH
    CALL refreshPerms()
```[cite: 1]

## 5. Student Portal (`#/student`)

```text
FUNCTION toggleUpvote(reportId, studentId):
  updateStore(prev -> prev WITH reports: MAP r ->
    IF r.id != reportId THEN r
    ELSE r WITH upvotes:
      studentId IN r.upvotes ? REMOVE studentId : APPEND studentId)

FUNCTION findDuplicateReport(reports, zoneId, category):
  RETURN FIND r IN reports WHERE
    r.zoneId == zoneId
    AND r.category == category
    AND r.status != "SOLVED"
    AND (NOW() - r.createdAt) < DUP_WINDOW_MS

FUNCTION submitHazardReport(payload, session):
  newId <- "RPT-" + randomInt(1045, 9944)
  report <- {
    id: newId, zoneId: payload.zoneId, zoneLabel: payload.zoneLabel,
    category: payload.category, risk: payload.risk, status: "PENDING",
    reporterId: session.id, reporterName: session.name,
    upvotes: [session.id], verified: false, createdAt: NOW(),
    proofNote: "", photoData: payload.photoData
  }
  updateStore(prev -> {
    ...prev,
    reports: [report, ...prev.reports],
    notifications: [notifForStudent(session.id, newId), ...prev.notifications]
  })

FUNCTION claimReward(reward, session):
  balance <- store.studentPoints[session.id] ?? 0
  IF balance < reward.cost THEN RETURN
  code <- "UMT-" + randomInt(1000, 9999)
  updateStore(prev -> {
    ...prev,
    studentPoints: { ...prev.studentPoints, [session.id]: balance - reward.cost },
    vouchers: [newVoucher(code, reward, session), ...prev.vouchers],
    notifications: [notifVoucherClaimed(session.id, code), ...prev.notifications]
  })

FUNCTION slaCountdown(createdAt, status):
  IF status == "SOLVED" THEN RETURN badge(SOLVED)
  IF status == "OTW"    THEN RETURN badge(OTW)
  remaining <- SLA_LIMIT_S - FLOOR((NOW() - createdAt) / 1000)
  IF remaining <= 0     THEN RETURN badge(ESCALATED_TO_BOS_OSH)
  RETURN badge(formatMMSS(remaining), urgent = (remaining <= 90))

FUNCTION sosHoldDispatch():
  ON pointerDown:
    start <- NOW()
    EVERY 30ms:
      progress <- MIN(100, ((NOW() - start) / SOS_HOLD_MS) * 100)
      IF progress >= 100:
        STOP timer; SET connected <- TRUE
        updateStore -> APPEND SOS notification + GPS telemetry log
  ON pointerUp / pointerLeave:
    IF NOT connected: STOP timer; SET progress <- 0
```[cite: 1]

## 6. Admin Console (`#/admin`)

```text
FUNCTION acceptOtw(report):
  updateStore -> SET report.status <- "OTW"
                 APPEND notification to report.reporterId

FUNCTION verifyValidPoints(report):
  IF report.verified THEN RETURN
  updateStore ->
    studentPoints[report.reporterId] += VERIFY_REWARD_PTS
    SET report.verified <- TRUE
    APPEND "+50 PTS" notification to report.reporterId

FUNCTION markSolved(report, note):
  proof <- TRIM(note) || "Resolved by PKKPU response unit."
  updateStore ->
    SET report.status <- "SOLVED", report.proofNote <- proof
    APPEND solved notification to report.reporterId

FUNCTION saveNotice(editId, severity, title, message):
  IF TRIM(title) == "" OR TRIM(message) == "" THEN RETURN
  IF editId IS NOT NULL:
    updateStore -> UPDATE notice WHERE id == editId
  ELSE:
    updateStore ->
      PREPEND new notice(severity, title, message)
      PREPEND broadcast notification (targetStudentId = "ALL")

FUNCTION deleteNotice(noticeId):
  updateStore -> REMOVE notice WHERE id == noticeId
```[cite: 1]

## 7. Supplier Portal (`#/supplier`)

```text
FUNCTION redeemVoucherByCode(rawCode, supplierSession):
  code <- UPPER(TRIM(rawCode))
  target <- FIND v IN store.vouchers WHERE UPPER(v.code) == code
  IF target IS NULL:
    RETURN feedback(ok = FALSE, message = t.supNotFound)
  IF target.status == "REDEEMED":
    RETURN feedback(ok = FALSE, message = t.supAlreadyRedeemed)
  updateStore ->
    SET voucher.status <- "REDEEMED",
        voucher.redeemedAt <- NOW(),
        voucher.redeemedBy <- supplierSession.id
    APPEND notification to target.studentId
  RETURN feedback(ok = TRUE, message = t.supSuccess + " (" + target.code + ")")
```[cite: 1]
