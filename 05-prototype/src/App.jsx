import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  Home,
  Camera,
  PhoneCall,
  Bell,
  ShieldCheck,
  ShieldAlert,
  AlertTriangle,
  CloudRain,
  Wind,
  Sun,
  Moon,
  Globe,
  MapPin,
  ThumbsUp,
  X,
  Check,
  CheckCircle2,
  Clock,
  Award,
  Gift,
  QrCode,
  Ticket,
  ExternalLink,
  LogOut,
  Lock,
  KeyRound,
  RefreshCw,
  Plus,
  Minus,
  Crosshair,
  Trash2,
  Edit3,
  Send,
  Video,
  Mic,
  Navigation,
  Image as ImageIcon,
  Phone,
  Bluetooth,
  MessageSquare,
  Radio,
  Sparkles,
  Eye,
  ChevronRight,
  ArrowLeft,
  User,
  Users,
  Building2,
  Store
} from 'lucide-react';

// ============================================================================
// CONSTANTS & KEYS
// ============================================================================
const THEME_KEY = 'snapfix_umt_theme';
const LANG_KEY = 'snapfix_umt_lang';
const STORE_KEY = 'snapfix_umt_shared_store_v7';
const SYNC_CHANNEL = 'snapfix_umt_sync_v7';

const SESSION_KEYS = {
  student: 'snapfix_session_student',
  admin: 'snapfix_session_admin',
  supplier: 'snapfix_session_supplier'
};

// ============================================================================
// ACCOUNTS
// ============================================================================
const ACCOUNTS = {
  student: [
    {
      id: 'S88617',
      email: 's88617@ocean.umt.edu.my',
      password: 'UMT@2026',
      name: 'Aiman Hakim',
      role: 'student',
      startingPoints: 180
    },
    {
      id: 'S89102',
      email: 's89102@ocean.umt.edu.my',
      password: 'UMT@2026',
      name: 'Nurul Aisyah',
      role: 'student',
      startingPoints: 120
    }
  ],
  admin: [
    {
      id: 'OSH-04',
      email: 'osh04@umt.edu.my',
      password: 'PKKPU@2026',
      name: 'Encik Razak Ismail',
      role: 'admin'
    }
  ],
  supplier: [
    {
      id: 'VND-KAF01',
      email: 'kafeteria@umt.edu.my',
      password: 'KAF@2026',
      name: 'Kafetaria & Koperasi UMT',
      role: 'supplier'
    }
  ]
};

// ============================================================================
// UMT KUALA NERUS CAMPUS ZONES (CoronaTracker-Inspired Radar Coordinates)
// ============================================================================
const CAMPUS_ZONES = [
  { id: 'kkc', label: 'Kompleks Kuliah Central', short: 'KKC', x: 255, y: 155, lat: 5.4084, lng: 103.0891 },
  { id: 'lab', label: 'Makmal Sains', short: 'Makmal', x: 345, y: 125, lat: 5.4092, lng: 103.0906 },
  { id: 'kolej', label: 'Kolej Kediaman', short: 'Kolej', x: 145, y: 235, lat: 5.4066, lng: 103.0865 },
  { id: 'blokb', label: 'Blok B', short: 'Blok B', x: 215, y: 210, lat: 5.4073, lng: 103.0882 },
  { id: 'psnz', label: 'Perpustakaan SNZ', short: 'PSNZ', x: 185, y: 120, lat: 5.4096, lng: 103.0878 },
  { id: 'dsm', label: 'Dewan Sultan Mizan', short: 'DSM', x: 315, y: 215, lat: 5.4075, lng: 103.0902 },
  { id: 'kafe', label: 'Kafetaria UMT', short: 'Kafe', x: 270, y: 268, lat: 5.4059, lng: 103.0894 }
];

// ============================================================================
// 100% SYNCHRONIZED MULTILINGUAL DICTIONARY (EN / MS / ZH)
// Strictly ONE language visible at a time — zero mixed bilingual labels.
// ============================================================================
const I18N = {
  en: {
    brandName: 'Snap & Fix UMT',
    brandSub: 'PKKPU Campus Safety & Emergency Platform',
    portalStudent: 'Student Portal',
    portalAdmin: 'Admin Console',
    portalSupplier: 'Supplier Portal',
    openStudentWin: 'Open Student Window',
    openAdminWin: 'Open Admin Window',
    openSupplierWin: 'Open Supplier Window',
    signInTitle: 'UMT Institutional Sign In',
    signInSub: 'Verify your UMT credentials for a fresh 5-minute 2FA security code',
    idLabel: 'Institutional ID',
    emailLabel: 'UMT Email Address',
    passwordLabel: 'Password',
    demoAutofill: 'Demo Autofill',
    requestOtpBtn: 'Verify & Request 6-Digit OTP',
    otpTitle: 'Two-Factor Verification',
    otpSub: 'Enter the fresh 6-digit code issued for this login attempt',
    otpIssuedBanner: 'UMT Authenticator Issued Code',
    otpExpiresIn: 'Expires in',
    otpExpired: 'Code expired. Please resend a new code.',
    otpInputLabel: '6-Digit Security Code',
    verifyEnterBtn: 'Verify & Enter Portal',
    resendOtpBtn: 'Resend New OTP',
    backToLogin: 'Back to Sign In',
    errInvalidCreds: 'Invalid ID, email, or password for this portal.',
    errInvalidOtp: 'Incorrect 6-digit code. Please try again.',
    hiPrefix: 'Hi',
    profileTitle: 'Profile & Preferences',
    themeLabel: 'Appearance',
    themeDark: 'Dark Obsidian',
    themeLight: 'Light Glass',
    langLabel: 'Language',
    sessionMeta: 'Session Active',
    logoutBtn: 'Sign Out',
    permAuditBtn: 'Hardware Audit',
    permAuditTitle: '8-Permission Hardware Audit',
    permAuditSub: 'Real browser permission states & native prompt triggers',
    permGrantBtn: 'Request',
    permTestBtn: 'Check',
    permGranted: 'Granted',
    permPrompt: 'Prompt',
    permDenied: 'Denied',
    permRestricted: 'Web-Restricted',
    permCamera: 'Camera',
    permLocation: 'Location',
    permMicrophone: 'Microphone',
    permNotifications: 'Notifications',
    permPhotos: 'Photo & Videos',
    permPhone: 'Phone',
    permNearby: 'Nearby Devices',
    permSms: 'SMS',
    permCameraDesc: 'Live in-app hazard photo & video capture',
    permLocationDesc: 'Auto geo-tag inside UMT Kuala Nerus campus',
    permMicDesc: 'Voice audio for 24/7 SOS VoIP emergency call',
    permNotifDesc: 'Instant SLA updates, +50 PTS & monsoon alerts',
    permPhotosDesc: 'Gallery uploads blocked; live capture buffer only',
    permPhoneDesc: 'Simulated WebRTC fallback for PKKPU hotline',
    permNearbyDesc: 'Bluetooth beacon check for indoor zone lock',
    permSmsDesc: 'Simulated SMS fallback when offline',
    notifTitle: 'Notifications',
    markAllRead: 'Mark all read',
    noNotifications: 'You are all caught up.',
    weatherTitle: 'Daily Weather Forecast',
    weatherDetail: 'Kuala Nerus Coast • 80% Rain Risk • Wind 28 km/h NE • Lightning Alert',
    weatherTemp: '28°C',
    monsoonTitle: 'Monsoon Season Safety Advisory',
    monsoonSub: 'Live emergency notices synced from PKKPU Admin',
    severityHigh: 'HIGH',
    severityAdvisory: 'ADVISORY',
    severityInfo: 'INFO',
    oshPointsTitle: 'OSH Points Wallet',
    oshPointsUnit: 'PTS',
    catalogueBtn: 'Catalogue',
    backDashboard: 'Back to Dashboard',
    catalogueTitle: 'Rewards Catalogue',
    catalogueSub: 'Redeem verified OSH Points at campus partners',
    redeemBtn: 'Claim Voucher',
    notEnoughPts: 'Need More PTS',
    myWalletTitle: 'My Claimed Vouchers',
    noVouchers: 'No vouchers claimed yet.',
    voucherPending: 'PENDING',
    voucherRedeemed: 'REDEEMED',
    presentCode: 'Show this code at Kafetaria or Koperasi UMT',
    rewardCafeTitle: 'Cafeteria RM5 Voucher',
    rewardCafeDesc: 'Valid for meals and beverages at Kafetaria UMT',
    rewardKopTitle: 'Koperasi UMT 15% Discount',
    rewardKopDesc: '15% off stationery and official UMT merchandise',
    rewardCertTitle: 'OSH Appreciation E-Certificate',
    rewardCertDesc: 'Official PKKPU co-curricular certificate for top reporters',
    mapTitle: 'UMT Campus Risk Radar',
    mapSub: 'Interactive pan & zoom live hazard telemetry',
    filterAll: 'All',
    filterHigh: 'High Risk',
    filterMedium: 'Medium',
    filterSolved: 'Solved',
    openHazards: 'Open Hazards',
    slaTarget: 'SLA Target',
    slaValue: '< 5 min',
    feedTitle: 'Active Hazard Feed',
    statusPending: 'PENDING',
    statusOtw: 'OTW',
    statusSolved: 'SOLVED',
    riskHigh: 'HIGH RISK',
    riskMedium: 'MEDIUM',
    riskLow: 'LOW',
    slaEscalated: 'ESCALATED TO BOS OSH',
    upvoteBtn: 'Me Too',
    upvotedBtn: 'Upvoted',
    previewTitle: 'Report Preview',
    previewReadOnly: 'Read-only preview. Toggle upvote without closing.',
    reportedBy: 'Reporter',
    closeBtn: 'Close',
    navHome: 'Home',
    navCamera: 'Camera',
    navSos: 'SOS',
    cameraTitle: 'Live Geo-Fenced Camera',
    galleryDisabled: 'Gallery & file upload disabled for anti-spam integrity',
    geoFenceOk: 'UMT Geo-Fence Verified',
    modePhoto: 'Photo',
    modeVideo: 'Video',
    captureBtn: 'Capture',
    retakeBtn: 'Retake',
    zoneLabel: 'Campus Zone',
    categoryLabel: 'Hazard Category',
    riskLevelLabel: 'Risk Level',
    descLabel: 'Hazard Description',
    descPlaceholder: 'Describe the safety hazard clearly...',
    submitReportBtn: 'Submit Hazard Report',
    dupWarningTitle: 'Similar Active Report Found',
    dupWarningBody: 'An active report in this zone & category was filed within the last 2 hours. Upvote it instead of creating a duplicate.',
    dupUpvoteAction: 'Upvote Existing Report',
    submitAnyway: 'Submit New Report',
    catElectrical: 'Electrical',
    catDrainage: 'Drainage',
    catSlippery: 'Slippery Floor',
    catLighting: 'Lighting',
    catStructural: 'Structural',
    catChemical: 'Lab Chemical',
    sosTitle: '24/7 PKKPU Emergency SOS',
    sosHoldPrompt: 'Press and hold for 1.2s to connect live VoIP & share GPS',
    sosConnecting: 'Hold to dispatch...',
    sosActiveTitle: 'Connected to PKKPU Operations',
    sosActiveSub: 'Live VoIP audio active • GPS coordinates transmitted',
    sosEndBtn: 'End Emergency Call',
    adminKpiPending: 'Pending Tickets',
    adminKpiHigh: 'High-Risk <5m',
    adminKpiEscalated: 'Escalated',
    adminKpiPoints: 'Points Issued',
    adminQueueTitle: 'Live Hazard Ticket Queue',
    acceptOtwBtn: 'Accept & OTW',
    validPtsBtn: 'VALID (+50 PTS)',
    verifiedBadge: 'Verified (+50)',
    markSolvedBtn: 'Mark Solved',
    solveNotePlaceholder: 'Brief repair proof note...',
    noticeManagerTitle: 'Emergency & Monsoon Notices',
    noticeTitlePh: 'Notice headline...',
    noticeMsgPh: 'Detailed safety instruction...',
    addNoticeBtn: 'Publish Notice',
    updateNoticeBtn: 'Save Changes',
    cancelEditBtn: 'Cancel',
    deleteBtn: 'Delete',
    editBtn: 'Edit',
    supKpiPending: 'Pending Vouchers',
    supKpiRedeemed: 'Redeemed Today',
    supKpiPts: 'Points Cleared',
    supSearchTitle: 'Verify & Redeem Voucher',
    supSearchPh: 'Enter voucher code (e.g. UMT-4821)',
    verifyRedeemBtn: 'Verify & Redeem',
    supTabAll: 'All',
    supTabPending: 'Pending',
    supTabRedeemed: 'Redeemed',
    supNotFound: 'Voucher code not found.',
    supAlreadyRedeemed: 'Voucher already redeemed.',
    supSuccess: 'Voucher verified and redeemed!',
    closeWindowHint: 'All three portals sync live across open windows.'
  },
  ms: {
    brandName: 'Snap & Fix UMT',
    brandSub: 'Platform Keselamatan & Kecemasan Kampus PKKPU',
    portalStudent: 'Portal Pelajar',
    portalAdmin: 'Konsol Admin',
    portalSupplier: 'Portal Pembekal',
    openStudentWin: 'Buka Tetingkap Pelajar',
    openAdminWin: 'Buka Tetingkap Admin',
    openSupplierWin: 'Buka Tetingkap Pembekal',
    signInTitle: 'Log Masuk Institusi UMT',
    signInSub: 'Sahkan kelayakan UMT untuk kod keselamatan 2FA 5 minit baharu',
    idLabel: 'ID Institusi',
    emailLabel: 'Alamat E-mel UMT',
    passwordLabel: 'Kata Laluan',
    demoAutofill: 'Isi Auto Demo',
    requestOtpBtn: 'Sahkan & Minta OTP 6-Digit',
    otpTitle: 'Pengesahan Dua Faktor',
    otpSub: 'Masukkan kod 6-digit baharu bagi cubaan log masuk ini',
    otpIssuedBanner: 'Kod Pengesah UMT Dikeluarkan',
    otpExpiresIn: 'Tamat dalam',
    otpExpired: 'Kod telah tamat tempoh. Sila hantar semula.',
    otpInputLabel: 'Kod Keselamatan 6-Digit',
    verifyEnterBtn: 'Sahkan & Masuk Portal',
    resendOtpBtn: 'Hantar OTP Baharu',
    backToLogin: 'Kembali ke Log Masuk',
    errInvalidCreds: 'ID, e-mel atau kata laluan tidak sah bagi portal ini.',
    errInvalidOtp: 'Kod 6-digit tidak tepat. Sila cuba lagi.',
    hiPrefix: 'Hai',
    profileTitle: 'Profil & Tetapan',
    themeLabel: 'Penampilan',
    themeDark: 'Obsidian Gelap',
    themeLight: 'Kaca Cerah',
    langLabel: 'Bahasa',
    sessionMeta: 'Sesi Aktif',
    logoutBtn: 'Log Keluar',
    permAuditBtn: 'Audit Perkakasan',
    permAuditTitle: 'Audit 8-Kebenaran Perkakasan',
    permAuditSub: 'Status kebenaran pelayar sebenar & pencetus asli',
    permGrantBtn: 'Mohon',
    permTestBtn: 'Semak',
    permGranted: 'Dibenarkan',
    permPrompt: 'Tanya',
    permDenied: 'Ditolak',
    permRestricted: 'Terhad Web',
    permCamera: 'Kamera',
    permLocation: 'Lokasi',
    permMicrophone: 'Mikrofon',
    permNotifications: 'Notifikasi',
    permPhotos: 'Foto & Video',
    permPhone: 'Telefon',
    permNearby: 'Peranti Berdekatan',
    permSms: 'SMS',
    permCameraDesc: 'Tangkapan foto & video bahaya secara langsung',
    permLocationDesc: 'Auto geo-tag di dalam kampus UMT Kuala Nerus',
    permMicDesc: 'Audio suara untuk panggilan kecemasan SOS VoIP 24/7',
    permNotifDesc: 'Kemas kini SLA, +50 mata & amaran monsun',
    permPhotosDesc: 'Muat naik galeri disekat; penimbal langsung sahaja',
    permPhoneDesc: 'Sandaran WebRTC simulasi untuk talian PKKPU',
    permNearbyDesc: 'Semakan suar Bluetooth untuk zon dalaman',
    permSmsDesc: 'Sandaran SMS simulasi semasa luar talian',
    notifTitle: 'Notifikasi',
    markAllRead: 'Tanda semua dibaca',
    noNotifications: 'Tiada notifikasi baharu.',
    weatherTitle: 'Ramalan Cuaca Harian',
    weatherDetail: 'Pesisir Kuala Nerus • 80% Peluang Hujan • Angin 28 km/j TL • Amaran Kilat',
    weatherTemp: '28°C',
    monsoonTitle: 'Nasihat Keselamatan Musim Monsun',
    monsoonSub: 'Notis kecemasan langsung dari Admin PKKPU',
    severityHigh: 'TINGGI',
    severityAdvisory: 'NASIHAT',
    severityInfo: 'INFO',
    oshPointsTitle: 'Dompet Mata OSH',
    oshPointsUnit: 'MATA',
    catalogueBtn: 'Katalog',
    backDashboard: 'Kembali ke Papan Pemuka',
    catalogueTitle: 'Katalog Ganjaran',
    catalogueSub: 'Tebus Mata OSH yang sah di rakan kampus',
    redeemBtn: 'Tuntut Baucar',
    notEnoughPts: 'Mata Tidak Cukup',
    myWalletTitle: 'Baucar Saya',
    noVouchers: 'Tiada baucar dituntut lagi.',
    voucherPending: 'MENUNGGU',
    voucherRedeemed: 'DITEBUS',
    presentCode: 'Tunjukkan kod ini di Kafetaria atau Koperasi UMT',
    rewardCafeTitle: 'Baucar Kafetaria RM5',
    rewardCafeDesc: 'Sah untuk makanan dan minuman di Kafetaria UMT',
    rewardKopTitle: 'Diskaun Koperasi UMT 15%',
    rewardKopDesc: 'Diskaun 15% alat tulis dan barangan rasmi UMT',
    rewardCertTitle: 'E-Sijil Penghargaan OSH',
    rewardCertDesc: 'Sijil kokurikulum rasmi PKKPU bagi pelapor terbaik',
    mapTitle: 'Radar Risiko Kampus UMT',
    mapSub: 'Telemetri bahaya interaktif dengan zum & sorot',
    filterAll: 'Semua',
    filterHigh: 'Risiko Tinggi',
    filterMedium: 'Sederhana',
    filterSolved: 'Selesai',
    openHazards: 'Bahaya Aktif',
    slaTarget: 'Sasaran SLA',
    slaValue: '< 5 min',
    feedTitle: 'Suapan Bahaya Aktif',
    statusPending: 'MENUNGGU',
    statusOtw: 'OTW',
    statusSolved: 'SELESAI',
    riskHigh: 'RISIKO TINGGI',
    riskMedium: 'SEDERHANA',
    riskLow: 'RENDAH',
    slaEscalated: 'DIESKALASI KE BOS OSH',
    upvoteBtn: 'Saya Juga',
    upvotedBtn: 'Disokong',
    previewTitle: 'Pratonton Laporan',
    previewReadOnly: 'Pratonton baca sahaja. Sokong tanpa menutup tetingkap.',
    reportedBy: 'Pelapor',
    closeBtn: 'Tutup',
    navHome: 'Utama',
    navCamera: 'Kamera',
    navSos: 'SOS',
    cameraTitle: 'Kamera Geo-Pagar Langsung',
    galleryDisabled: 'Muat naik galeri dimatikan bagi elak spam',
    geoFenceOk: 'Geo-Pagar UMT Disahkan',
    modePhoto: 'Foto',
    modeVideo: 'Video',
    captureBtn: 'Rakam',
    retakeBtn: 'Ulang',
    zoneLabel: 'Zon Kampus',
    categoryLabel: 'Kategori Bahaya',
    riskLevelLabel: 'Tahap Risiko',
    descLabel: 'Penerangan Bahaya',
    descPlaceholder: 'Terangkan bahaya keselamatan dengan jelas...',
    submitReportBtn: 'Hantar Laporan Bahaya',
    dupWarningTitle: 'Laporan Aktif Serupa Ditemui',
    dupWarningBody: 'Laporan aktif bagi zon & kategori ini wujud dalam 2 jam lepas. Sokong laporan tersebut.',
    dupUpvoteAction: 'Sokong Laporan Sedia Ada',
    submitAnyway: 'Hantar Laporan Baharu',
    catElectrical: 'Elektrik',
    catDrainage: 'Saliran',
    catSlippery: 'Lantai Licin',
    catLighting: 'Pencahayaan',
    catStructural: 'Struktur',
    catChemical: 'Kimia Makmal',
    sosTitle: 'SOS Kecemasan PKKPU 24/7',
    sosHoldPrompt: 'Tekan dan tahan 1.2s untuk panggilan VoIP & kongsi GPS',
    sosConnecting: 'Tahan untuk sambung...',
    sosActiveTitle: 'Disambungkan ke Bilik Gerakan',
    sosActiveSub: 'Audio VoIP aktif • Koordinat GPS dihantar',
    sosEndBtn: 'Tamat Panggilan Kecemasan',
    adminKpiPending: 'Tiket Menunggu',
    adminKpiHigh: 'Risiko Tinggi <5m',
    adminKpiEscalated: 'Dieskalasi',
    adminKpiPoints: 'Mata Diberi',
    adminQueueTitle: 'Barisan Tiket Bahaya Langsung',
    acceptOtwBtn: 'Terima & OTW',
    validPtsBtn: 'SAH (+50 MATA)',
    verifiedBadge: 'Disahkan (+50)',
    markSolvedBtn: 'Tanda Selesai',
    solveNotePlaceholder: 'Nota bukti pembaikan ringkas...',
    noticeManagerTitle: 'Notis Kecemasan & Monsun',
    noticeTitlePh: 'Tajuk notis...',
    noticeMsgPh: 'Arahan keselamatan terperinci...',
    addNoticeBtn: 'Siar Notis',
    updateNoticeBtn: 'Simpan Perubahan',
    cancelEditBtn: 'Batal',
    deleteBtn: 'Padam',
    editBtn: 'Sunting',
    supKpiPending: 'Baucar Menunggu',
    supKpiRedeemed: 'Ditebus Hari Ini',
    supKpiPts: 'Mata Diselesaikan',
    supSearchTitle: 'Sahkan & Tebus Baucar',
    supSearchPh: 'Masukkan kod baucar (cth: UMT-4821)',
    verifyRedeemBtn: 'Sahkan & Tebus',
    supTabAll: 'Semua',
    supTabPending: 'Menunggu',
    supTabRedeemed: 'Ditebus',
    supNotFound: 'Kod baucar tidak ditemui.',
    supAlreadyRedeemed: 'Baucar telah ditebus.',
    supSuccess: 'Baucar berjaya disahkan & ditebus!',
    closeWindowHint: 'Ketiga-tiga portal disegerakkan secara langsung.'
  },
  zh: {
    brandName: 'Snap & Fix UMT',
    brandSub: 'PKKPU 校园安全与应急报告平台',
    portalStudent: '学生端',
    portalAdmin: '管理控制台',
    portalSupplier: '商户核销端',
    openStudentWin: '打开学生窗口',
    openAdminWin: '打开管理窗口',
    openSupplierWin: '打开商户窗口',
    signInTitle: 'UMT 机构统一登录',
    signInSub: '验证您的 UMT 凭据以获取 5 分钟有效双重验证码',
    idLabel: '机构编号',
    emailLabel: 'UMT 官方邮箱',
    passwordLabel: '登录密码',
    demoAutofill: '演示自动填充',
    requestOtpBtn: '验证并获取 6 位验证码',
    otpTitle: '双重安全验证',
    otpSub: '请输入本次登录生成的全新 6 位数字验证码',
    otpIssuedBanner: 'UMT 验证器已签发验证码',
    otpExpiresIn: '剩余有效时间',
    otpExpired: '验证码已过期，请重新获取。',
    otpInputLabel: '6 位安全验证码',
    verifyEnterBtn: '验证并进入系统',
    resendOtpBtn: '重新发送验证码',
    backToLogin: '返回登录',
    errInvalidCreds: '该端点的编号、邮箱或密码不正确。',
    errInvalidOtp: '6 位验证码错误，请重试。',
    hiPrefix: '你好',
    profileTitle: '个人资料与偏好',
    themeLabel: '外观主题',
    themeDark: '深空黑曜',
    themeLight: '清透浅色',
    langLabel: '界面语言',
    sessionMeta: '当前会话',
    logoutBtn: '退出登录',
    permAuditBtn: '权限检测',
    permAuditTitle: '8 项硬件权限审计',
    permAuditSub: '读取真实浏览器权限状态并触发原生授权',
    permGrantBtn: '申请授权',
    permTestBtn: '重新检测',
    permGranted: '已授权',
    permPrompt: '待授权',
    permDenied: '已拒绝',
    permRestricted: '网页受限',
    permCamera: '相机',
    permLocation: '定位',
    permMicrophone: '麦克风',
    permNotifications: '通知',
    permPhotos: '照片与视频',
    permPhone: '电话',
    permNearby: '附近设备',
    permSms: '短信',
    permCameraDesc: '应用内实时拍摄隐患照片与视频',
    permLocationDesc: 'UMT 瓜拉尼鲁斯校区自动地理围栏定位',
    permMicDesc: '24/7 SOS 紧急语音通话麦克风',
    permNotifDesc: '实时 SLA 进度、+50 积分与季风预警',
    permPhotosDesc: '禁用相册上传，仅限实时取景缓存',
    permPhoneDesc: 'PKKPU 热线网页端模拟呼叫回退',
    permNearbyDesc: '蓝牙信标辅助室内区域定位检测',
    permSmsDesc: '离线环境短信紧急上报模拟回退',
    notifTitle: '通知中心',
    markAllRead: '全部已读',
    noNotifications: '暂无新通知。',
    weatherTitle: '每日天气预报',
    weatherDetail: '瓜拉尼鲁斯海岸 • 降雨概率 80% • 东北风 28 km/h • 雷电预警',
    weatherTemp: '28°C',
    monsoonTitle: '东北季风安全提醒',
    monsoonSub: '由 PKKPU 管理端实时同步的应急公告',
    severityHigh: '高危',
    severityAdvisory: '预警',
    severityInfo: '提示',
    oshPointsTitle: 'OSH 积分钱包',
    oshPointsUnit: '积分',
    catalogueBtn: '兑换目录',
    backDashboard: '返回首页',
    catalogueTitle: '积分奖励目录',
    catalogueSub: '使用已核实的 OSH 积分兑换校园礼券',
    redeemBtn: '领取礼券',
    notEnoughPts: '积分不足',
    myWalletTitle: '我的礼券卡包',
    noVouchers: '暂未领取任何礼券。',
    voucherPending: '待核销',
    voucherRedeemed: '已核销',
    presentCode: '请在 UMT 食堂或合作社出示此码核销',
    rewardCafeTitle: 'UMT 食堂 RM5 礼券',
    rewardCafeDesc: '可用于 UMT 食堂餐饮消费抵扣',
    rewardKopTitle: 'UMT 合作社 15% 折扣',
    rewardKopDesc: '文具及 UMT 官方周边享 85 折',
    rewardCertTitle: 'OSH 荣誉电子证书',
    rewardCertDesc: 'PKKPU 签发的官方课外活动履历证书',
    mapTitle: 'UMT 校园风险雷达',
    mapSub: '支持拖拽与缩放的实时隐患热力地图',
    filterAll: '全部',
    filterHigh: '高风险',
    filterMedium: '中风险',
    filterSolved: '已解决',
    openHazards: '待处理隐患',
    slaTarget: 'SLA 目标',
    slaValue: '< 5 分钟',
    feedTitle: '实时隐患动态',
    statusPending: '待处理',
    statusOtw: '前往中',
    statusSolved: '已解决',
    riskHigh: '高风险',
    riskMedium: '中风险',
    riskLow: '低风险',
    slaEscalated: '已上报 OSH 主管',
    upvoteBtn: '我也是',
    upvotedBtn: '已附议',
    previewTitle: '报告详情预览',
    previewReadOnly: '只读预览模式，点击附议不会关闭弹窗。',
    reportedBy: '报告人',
    closeBtn: '关闭',
    navHome: '首页',
    navCamera: '拍摄',
    navSos: '求救',
    cameraTitle: '实时地理围栏相机',
    galleryDisabled: '为防止垃圾报告，已禁用相册与文件上传',
    geoFenceOk: 'UMT 地理围栏已验证',
    modePhoto: '拍照',
    modeVideo: '录像',
    captureBtn: '拍摄取景',
    retakeBtn: '重拍',
    zoneLabel: '校园区域',
    categoryLabel: '隐患类别',
    riskLevelLabel: '风险等级',
    descLabel: '隐患描述',
    descPlaceholder: '请清晰描述现场安全隐患...',
    submitReportBtn: '提交隐患报告',
    dupWarningTitle: '发现相似活跃报告',
    dupWarningBody: '过去 2 小时内该区域已有同类别报告，建议直接附议避免重复。',
    dupUpvoteAction: '附议已有报告',
    submitAnyway: '仍要新建报告',
    catElectrical: '电气隐患',
    catDrainage: '排水堵塞',
    catSlippery: '地面湿滑',
    catLighting: '照明故障',
    catStructural: '结构破损',
    catChemical: '实验室化学品',
    sosTitle: '24/7 PKKPU 紧急求救',
    sosHoldPrompt: '长按 1.2 秒接通实时语音并共享 GPS 坐标',
    sosConnecting: '继续按住以呼叫...',
    sosActiveTitle: '已接通 PKKPU 行动室',
    sosActiveSub: '实时语音已建立 • GPS 坐标已发送',
    sosEndBtn: '结束紧急通话',
    adminKpiPending: '待处理工单',
    adminKpiHigh: '高危 <5 分钟',
    adminKpiEscalated: '已升级',
    adminKpiPoints: '已发放积分',
    adminQueueTitle: '实时隐患工单队列',
    acceptOtwBtn: '接单前往',
    validPtsBtn: '核实有效 (+50)',
    verifiedBadge: '已核实 (+50)',
    markSolvedBtn: '标记已解决',
    solveNotePlaceholder: '简短维修凭证说明...',
    noticeManagerTitle: '应急与季风公告管理',
    noticeTitlePh: '公告标题...',
    noticeMsgPh: '详细安全指引内容...',
    addNoticeBtn: '发布公告',
    updateNoticeBtn: '保存修改',
    cancelEditBtn: '取消',
    deleteBtn: '删除',
    editBtn: '编辑',
    supKpiPending: '待核销礼券',
    supKpiRedeemed: '今日已核销',
    supKpiPts: '已核销积分',
    supSearchTitle: '核验并核销礼券',
    supSearchPh: '输入礼券码（如 UMT-4821）',
    verifyRedeemBtn: '核验并核销',
    supTabAll: '全部',
    supTabPending: '待核销',
    supTabRedeemed: '已核销',
    supNotFound: '未找到该礼券码。',
    supAlreadyRedeemed: '该礼券已被核销。',
    supSuccess: '礼券核验并核销成功！',
    closeWindowHint: '三个窗口通过本地共享存储实时同步。'
  }
};

// ============================================================================
// REWARDS CATALOGUE
// ============================================================================
const REWARDS = [
  { id: 'rwd-cafe', cost: 50, titleKey: 'rewardCafeTitle', descKey: 'rewardCafeDesc', accent: '#FF4D1A' },
  { id: 'rwd-kop', cost: 80, titleKey: 'rewardKopTitle', descKey: 'rewardKopDesc', accent: '#0EA5E9' },
  { id: 'rwd-cert', cost: 150, titleKey: 'rewardCertTitle', descKey: 'rewardCertDesc', accent: '#10B981' }
];

// ============================================================================
// DEFAULT SHARED STORE SEED
// ============================================================================
function createInitialStore() {
  const now = Date.now();
  return {
    studentPoints: {
      S88617: 180,
      S89102: 120
    },
    reports: [
      {
        id: 'RPT-1042',
        zoneId: 'lab',
        zoneLabel: 'Makmal Sains',
        category: 'Electrical',
        risk: 'high',
        status: 'PENDING',
        title: {
          en: 'Exposed conduit near Lab 2 corridor',
          ms: 'Saluran kabel terdedah dekat koridor Makmal 2',
          zh: '2 号实验室走廊电缆线管外露'
        },
        description: {
          en: 'Water dripping beside an unsealed junction box outside Makmal Sains Level 2.',
          ms: 'Air menitis berhampiran kotak simpang tidak bertutup di luar Makmal Sains Aras 2.',
          zh: '科学实验室二楼外未密封接线盒旁有明显渗水。'
        },
        reporterId: 'S89102',
        reporterName: 'Nurul Aisyah',
        upvotes: ['S89102'],
        verified: false,
        createdAt: now - 110 * 1000,
        proofNote: '',
        photoData: null
      },
      {
        id: 'RPT-1041',
        zoneId: 'blokb',
        zoneLabel: 'Blok B',
        category: 'Drainage',
        risk: 'medium',
        status: 'OTW',
        title: {
          en: 'Blocked monsoon drain at Blok B walkway',
          ms: 'Longkang monsun tersumbat di laluan Blok B',
          zh: 'B 座步道排水沟暴雨后堵塞'
        },
        description: {
          en: 'Standing rainwater pooling across the pedestrian ramp after heavy coastal squalls.',
          ms: 'Air hujan bertakung di laluan pejalan kaki selepas hujan lebat pesisir.',
          zh: '强降雨后人行坡道出现明显积水影响通行。'
        },
        reporterId: 'S88617',
        reporterName: 'Aiman Hakim',
        upvotes: ['S88617', 'S89102'],
        verified: true,
        createdAt: now - 260 * 1000,
        proofNote: '',
        photoData: null
      },
      {
        id: 'RPT-1039',
        zoneId: 'psnz',
        zoneLabel: 'Perpustakaan SNZ',
        category: 'Lighting',
        risk: 'low',
        status: 'SOLVED',
        title: {
          en: 'Flickering stairwell light on PSNZ East wing',
          ms: 'Lampu tangga berkelip di sayap Timur PSNZ',
          zh: 'SNZ 图书馆东侧楼梯间照明闪烁'
        },
        description: {
          en: 'Replaced failing LED ballast and restored full night-time illumination.',
          ms: 'Balast LED rosak telah diganti dan pencahayaan malam dipulihkan.',
          zh: '已更换故障 LED 镇流器并恢复夜间照明。'
        },
        reporterId: 'S88617',
        reporterName: 'Aiman Hakim',
        upvotes: ['S88617'],
        verified: true,
        createdAt: now - 4200 * 1000,
        proofNote: 'LED fixture replaced & tested by PKKPU unit.',
        photoData: null
      }
    ],
    notices: [
      {
        id: 'NTC-01',
        severity: 'HIGH',
        zone: 'Pesisir UMT / Kolej Kediaman',
        title: {
          en: 'Northeast Monsoon Heavy Rain Warning',
          ms: 'Amaran Hujan Lebat Monsun Timur Laut',
          zh: '东北季风强降雨预警'
        },
        message: {
          en: 'Avoid low-lying drains near Blok B and coastal paths after 17:00. Report fallen branches immediately via Snap & Fix.',
          ms: 'Elakkan longkang rendah dekat Blok B dan laluan pantai selepas 17:00. Laporkan dahan tumbang segera melalui Snap & Fix.',
          zh: '17:00 后请避开 B 座低洼排水沟及海岸步道，如遇断枝请立即拍照上报。'
        },
        updatedAt: now - 1800 * 1000
      },
      {
        id: 'NTC-02',
        severity: 'ADVISORY',
        zone: 'Kompleks Kuliah Central',
        title: {
          en: 'Wet Corridor Caution — Slip Hazard',
          ms: 'Peringatan Koridor Basah — Risiko Licin',
          zh: '走廊湿滑注意防摔提醒'
        },
        message: {
          en: 'Use covered walkways around Kompleks Kuliah Central during coastal gusts.',
          ms: 'Gunakan laluan berbumbung di sekitar Kompleks Kuliah Central semasa angin kencang.',
          zh: '大风降雨期间请通行中央教学楼有顶连廊。'
        },
        updatedAt: now - 3600 * 1000
      }
    ],
    vouchers: [
      {
        code: 'UMT-4821',
        rewardId: 'rwd-cafe',
        cost: 50,
        studentId: 'S88617',
        studentName: 'Aiman Hakim',
        status: 'PENDING',
        claimedAt: now - 900 * 1000,
        redeemedAt: null,
        redeemedBy: null
      }
    ],
    notifications: [
      {
        id: 'NTF-01',
        targetStudentId: 'S88617',
        read: false,
        createdAt: now - 250 * 1000,
        text: {
          en: 'Report RPT-1041 verified! +50 OSH Points credited to your wallet.',
          ms: 'Laporan RPT-1041 disahkan! +50 Mata OSH dikreditkan ke dompet anda.',
          zh: '报告 RPT-1041 已核实！+50 OSH 积分已发放至您的钱包。'
        }
      },
      {
        id: 'NTF-02',
        targetStudentId: 'ALL',
        read: false,
        createdAt: now - 1800 * 1000,
        text: {
          en: 'Monsoon Advisory: Heavy coastal rain expected near UMT tonight.',
          ms: 'Amaran Monsun: Hujan lebat pesisir dijangka berhampiran UMT malam ini.',
          zh: '季风预警：预计今晚 UMT 附近沿海将有强降雨。'
        }
      }
    ]
  };
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) return JSON.parse(raw);
  } catch (e) {}
  return createInitialStore();
}

function getHashPortal() {
  const h = (window.location.hash || '').toLowerCase();
  if (h.startsWith('#/admin')) return 'admin';
  if (h.startsWith('#/supplier')) return 'supplier';
  return 'student';
}

function generateOtpCode() {
  return String(Math.floor(100000 + Math.random() * 900000));
}

function formatMMSS(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}

function getLocalizedText(val, lang) {
  if (!val) return '';
  if (typeof val === 'string') return val;
  return val[lang] || val.en || '';
}

function categoryToKey(cat) {
  switch (cat) {
    case 'Electrical':
      return 'catElectrical';
    case 'Drainage':
      return 'catDrainage';
    case 'Slippery Floor':
      return 'catSlippery';
    case 'Lighting':
      return 'catLighting';
    case 'Structural':
      return 'catStructural';
    case 'Lab Chemical':
      return 'catChemical';
    default:
      return 'catElectrical';
  }
}

// ============================================================================
// EXACT BRAND MASCOT LOGO (SVG)
// ============================================================================
function BrandLogo({ size = 48 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      style={{ display: 'block', flexShrink: 0 }}
      aria-label="Snap & Fix UMT Logo"
    >
      <rect x="0" y="0" width="100" height="100" rx="22" fill="#111111" />
      <path
        d="M15,82 L15,48 A35,35 0 0,1 85,48 L85,82 C85,86 82,88 78,88 L22,88 C18,88 15,86 15,82 Z"
        fill="#FF4D1A"
      />
      <circle cx="35" cy="45" r="10.5" fill="#FFFFFF" />
      <circle cx="50" cy="45" r="10.5" fill="#111111" />
      <circle cx="49" cy="46" r="2.2" fill="#FFFFFF" />
      <circle cx="65" cy="45" r="10.5" fill="#111111" />
      <circle cx="64" cy="45" r="4.2" fill="#FFFFFF" />
      <path
        d="M26,77 A24,24 0 0,1 74,77 L61,77 A11,11 0 0,0 39,77 Z"
        fill="#111111"
      />
    </svg>
  );
}

// ============================================================================
// STYLIZED HAZARD THUMBNAIL SVG (Crisp vector art when no live camera frame)
// ============================================================================
function HazardThumbnail({ report, height = 140 }) {
  if (report.photoData) {
    return (
      <img
        src={report.photoData}
        alt={report.id}
        style={{
          width: '100%',
          height,
          objectFit: 'cover',
          display: 'block',
          borderRadius: 16
        }}
      />
    );
  }
  const palette = {
    Electrical: { a: '#7C2D12', b: '#FF4D1A', icon: '⚡' },
    Drainage: { a: '#0C4A6E', b: '#38BDF8', icon: '💧' },
    'Slippery Floor': { a: '#1E3A5F', b: '#60A5FA', icon: '⚠' },
    Lighting: { a: '#3F3F46', b: '#FBBF24', icon: '✦' },
    Structural: { a: '#451A03', b: '#F97316', icon: '▲' },
    'Lab Chemical': { a: '#14532D', b: '#34D399', icon: '◈' }
  }[report.category] || { a: '#1E293B', b: '#FF4D1A', icon: '!' };

  return (
    <div
      style={{
        width: '100%',
        height,
        borderRadius: 16,
        overflow: 'hidden',
        position: 'relative',
        background: `linear-gradient(135deg, ${palette.a} 0%, #0F172A 100%)`,
        border: '1px solid var(--sf-border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <svg viewBox="0 0 320 140" style={{ width: '100%', height: '100%', position: 'absolute', inset: 0 }}>
        <circle cx="260" cy="24" r="76" fill={palette.b} opacity="0.18" />
        <circle cx="52" cy="128" r="64" fill={palette.b} opacity="0.12" />
        <path d="M0,110 Q90,82 175,108 T320,96 L320,140 L0,140 Z" fill="rgba(255,255,255,0.05)" />
      </svg>
      <div
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          padding: '8px 14px',
          borderRadius: 999,
          background: 'rgba(0,0,0,0.42)',
          border: '1px solid rgba(255,255,255,0.22)',
          color: '#FFFFFF',
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: '0.02em'
        }}
      >
        <MapPin size={14} color={palette.b} />
        <span>{report.zoneLabel}</span>
      </div>
    </div>
  );
}

// ============================================================================
// ISOLATED SLA COUNTDOWN COMPONENT (Prevents parent/modal 1s re-render flicker)
// ============================================================================
function SlaCountdown({ createdAt, status, t }) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    if (status !== 'PENDING') return undefined;
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, [status]);

  if (status === 'SOLVED') {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          fontSize: 11,
          fontWeight: 700,
          padding: '4px 10px',
          borderRadius: 999,
          background: 'rgba(16,185,129,0.16)',
          color: '#10B981',
          border: '1px solid rgba(16,185,129,0.32)'
        }}
      >
        <CheckCircle2 size={12} />
        {t.statusSolved}
      </span>
    );
  }

  if (status === 'OTW') {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          fontSize: 11,
          fontWeight: 700,
          padding: '4px 10px',
          borderRadius: 999,
          background: 'rgba(14,165,233,0.16)',
          color: '#38BDF8',
          border: '1px solid rgba(14,165,233,0.32)'
        }}
      >
        <Radio size={12} />
        {t.statusOtw}
      </span>
    );
  }

  const remaining = 300 - Math.floor((now - createdAt) / 1000);
  if (remaining <= 0) {
    return (
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 5,
          fontSize: 11,
          fontWeight: 800,
          padding: '4px 10px',
          borderRadius: 999,
          background: 'rgba(239,68,68,0.18)',
          color: '#F87171',
          border: '1px solid rgba(239,68,68,0.4)'
        }}
      >
        <AlertTriangle size={12} />
        {t.slaEscalated}
      </span>
    );
  }

  const urgent = remaining <= 90;
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        fontSize: 11,
        fontWeight: 700,
        fontVariantNumeric: 'tabular-nums',
        padding: '4px 10px',
        borderRadius: 999,
        background: urgent ? 'rgba(239,68,68,0.18)' : 'rgba(245,158,11,0.16)',
        color: urgent ? '#F87171' : '#F59E0B',
        border: urgent ? '1px solid rgba(239,68,68,0.38)' : '1px solid rgba(245,158,11,0.32)'
      }}
    >
      <Clock size={12} />
      {formatMMSS(remaining)}
    </span>
  );
}

// ============================================================================
// MINI QR SVG (For Student Voucher Wallet)
// ============================================================================
function MiniQr({ code }) {
  const hash = useMemo(() => {
    let h = 2166136261;
    for (let i = 0; i < code.length; i += 1) {
      h ^= code.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return Math.abs(h);
  }, [code]);

  const cells = [];
  for (let r = 0; r < 7; r += 1) {
    for (let c = 0; c < 7; c += 1) {
      const corner = (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
      const on = corner || ((hash >> ((r * 7 + c) % 24)) & 1) === 1;
      if (on) {
        cells.push(
          <rect key={`${r}-${c}`} x={c * 6 + 4} y={r * 6 + 4} width="5" height="5" rx="1" fill="#111111" />
        );
      }
    }
  }
  return (
    <svg
      width="50"
      height="50"
      viewBox="0 0 50 50"
      style={{ background: '#FFFFFF', borderRadius: 10, flexShrink: 0, display: 'block' }}
    >
      {cells}
    </svg>
  );
}

// ============================================================================
// APPLE SHIMMER SKELETON LOADER
// ============================================================================
function SkeletonScreen() {
  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: '20px 16px 100px' }}>
      <div className="sf-glass-card" style={{ padding: 16, borderRadius: 22, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div className="sf-skeleton" style={{ width: 42, height: 42, borderRadius: 14 }} />
          <div>
            <div className="sf-skeleton" style={{ width: 140, height: 14, borderRadius: 7, marginBottom: 8 }} />
            <div className="sf-skeleton" style={{ width: 90, height: 10, borderRadius: 5 }} />
          </div>
        </div>
        <div className="sf-skeleton" style={{ width: 88, height: 32, borderRadius: 999 }} />
      </div>
      <div className="sf-skeleton" style={{ width: '100%', height: 112, borderRadius: 24, marginBottom: 16 }} />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 14 }}>
        <div className="sf-skeleton" style={{ height: 220, borderRadius: 24 }} />
        <div className="sf-skeleton" style={{ height: 220, borderRadius: 24 }} />
      </div>
    </div>
  );
}

// ============================================================================
// PORTAL MODAL SHELL (Static single-pass scrim + opaque solid sheet)
// Zero animation flicker on iPadOS WebKit!
// ============================================================================
function PortalModal({ theme, onClose, maxWidth = 480, children }) {
  return createPortal(
    <div data-sf-theme={theme}>
      <div className="sf-scrim" onClick={onClose}>
        <div
          className="sf-modal-sheet"
          style={{
            width: '100%',
            maxWidth,
            maxHeight: '88vh',
            overflowY: 'auto',
            padding: 20
          }}
          onClick={(e) => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </div>,
    document.body
  );
}

// ============================================================================
// PREVIEW MODAL (Read-only preview + Upvote toggle WITHOUT closing modal)
// ============================================================================
function PreviewModal({ reportId, reports, currentUserId, lang, theme, t, onToggleUpvote, onClose }) {
  const report = useMemo(() => reports.find((r) => r.id === reportId), [reports, reportId]);
  if (!report) return null;

  const isUpvoted = (report.upvotes || []).includes(currentUserId);
  const riskColor = report.risk === 'high' ? '#F87171' : report.risk === 'medium' ? '#F59E0B' : '#10B981';

  return (
    <PortalModal theme={theme} onClose={onClose} maxWidth={480}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.previewTitle}</div>
          <div style={{ fontSize: 12, color: 'var(--sf-text-muted)' }}>{t.previewReadOnly}</div>
        </div>
        <button
          type="button"
          className="sf-btn"
          onClick={onClose}
          aria-label={t.closeBtn}
          style={{
            width: 34,
            height: 34,
            borderRadius: 999,
            background: 'var(--sf-surface-pill)',
            border: '1px solid var(--sf-border)',
            color: 'var(--sf-text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={16} />
        </button>
      </div>

      <HazardThumbnail report={report} height={190} />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 14, alignItems: 'center' }}>
        <span
          style={{
            fontSize: 11,
            fontWeight: 800,
            padding: '4px 10px',
            borderRadius: 999,
            background: `${riskColor}22`,
            color: riskColor,
            border: `1px solid ${riskColor}55`
          }}
        >
          {report.risk === 'high' ? t.riskHigh : report.risk === 'medium' ? t.riskMedium : t.riskLow}
        </span>
        <span
          style={{
            fontSize: 11,
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: 999,
            background: 'var(--sf-surface-pill)',
            color: 'var(--sf-text-secondary)',
            border: '1px solid var(--sf-border)'
          }}
        >
          {t[categoryToKey(report.category)]}
        </span>
        <SlaCountdown createdAt={report.createdAt} status={report.status} t={t} />
      </div>

      <h3 style={{ margin: '12px 0 6px', fontSize: 18, fontWeight: 800, color: 'var(--sf-text-primary)' }}>
        {getLocalizedText(report.title, lang)}
      </h3>
      <p style={{ margin: '0 0 14px', fontSize: 14, lineHeight: 1.55, color: 'var(--sf-text-secondary)' }}>
        {getLocalizedText(report.description, lang)}
      </p>

      <div
        style={{
          padding: '12px 14px',
          borderRadius: 16,
          background: 'var(--sf-surface-pill)',
          border: '1px solid var(--sf-border)',
          display: 'flex',
          justifyContent: 'space-between',
          fontSize: 12,
          color: 'var(--sf-text-secondary)',
          marginBottom: 16
        }}
      >
        <span>
          <strong style={{ color: 'var(--sf-text-primary)' }}>{t.reportedBy}:</strong> {report.reporterName} ({report.reporterId})
        </span>
        <span style={{ fontWeight: 700, color: 'var(--sf-brand-text)' }}>{report.id}</span>
      </div>

      {report.proofNote && (
        <div
          style={{
            padding: '10px 14px',
            borderRadius: 14,
            background: 'rgba(16,185,129,0.12)',
            border: '1px solid rgba(16,185,129,0.32)',
            color: '#10B981',
            fontSize: 13,
            marginBottom: 16
          }}
        >
          {report.proofNote}
        </div>
      )}

      <div style={{ display: 'flex', gap: 10 }}>
        <button
          type="button"
          className="sf-btn"
          onClick={() => onToggleUpvote(report.id)}
          style={{
            flex: 1,
            padding: '12px 16px',
            borderRadius: 16,
            border: isUpvoted ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border-strong)',
            background: isUpvoted ? 'var(--sf-brand)' : 'var(--sf-surface-pill)',
            color: isUpvoted ? '#FFFFFF' : 'var(--sf-text-primary)',
            fontSize: 14,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8
          }}
        >
          <ThumbsUp size={16} />
          <span>{isUpvoted ? t.upvotedBtn : t.upvoteBtn}</span>
          <span style={{ opacity: 0.9 }}>({report.upvotes.length})</span>
        </button>

        <button
          type="button"
          className="sf-btn"
          onClick={onClose}
          style={{
            padding: '12px 18px',
            borderRadius: 16,
            border: '1px solid var(--sf-border)',
            background: 'var(--sf-surface-pill)',
            color: 'var(--sf-text-primary)',
            fontSize: 14,
            fontWeight: 600
          }}
        >
          {t.closeBtn}
        </button>
      </div>
    </PortalModal>
  );
}

// ============================================================================
// NOTIFICATION MODAL
// ============================================================================
function NotificationModal({ notifications, lang, theme, t, onMarkAllRead, onClose }) {
  return (
    <PortalModal theme={theme} onClose={onClose} maxWidth={440}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <Bell size={18} color="var(--sf-brand)" />
          <span style={{ fontSize: 17, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.notifTitle}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="sf-btn"
            onClick={onMarkAllRead}
            style={{
              padding: '6px 10px',
              borderRadius: 999,
              border: '1px solid var(--sf-border)',
              background: 'var(--sf-surface-pill)',
              color: 'var(--sf-brand-text)',
              fontSize: 12,
              fontWeight: 700
            }}
          >
            {t.markAllRead}
          </button>
          <button
            type="button"
            className="sf-btn"
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              background: 'var(--sf-surface-pill)',
              border: '1px solid var(--sf-border)',
              color: 'var(--sf-text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {notifications.length === 0 ? (
        <div style={{ padding: 28, textAlign: 'center', color: 'var(--sf-text-muted)', fontSize: 14 }}>
          {t.noNotifications}
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {notifications.map((n) => (
            <div
              key={n.id}
              style={{
                padding: '12px 14px',
                borderRadius: 16,
                background: n.read ? 'var(--sf-surface-pill)' : 'var(--sf-brand-soft)',
                border: n.read ? '1px solid var(--sf-border)' : '1px solid var(--sf-brand)',
                display: 'flex',
                gap: 10,
                alignItems: 'flex-start'
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: 999,
                  marginTop: 6,
                  flexShrink: 0,
                  background: n.read ? 'var(--sf-text-muted)' : 'var(--sf-brand)'
                }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, lineHeight: 1.45, color: 'var(--sf-text-primary)', fontWeight: n.read ? 500 : 700 }}>
                  {getLocalizedText(n.text, lang)}
                </div>
                <div style={{ fontSize: 11, color: 'var(--sf-text-muted)', marginTop: 4 }}>
                  {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </PortalModal>
  );
}

// ============================================================================
// PROFILE MODAL (Theme Switch, Language Switch, Session Meta, Perm Audit, Logout)
// ============================================================================
function ProfileModal({ session, points, theme, setTheme, lang, setLang, t, onOpenPerms, onLogout, onClose }) {
  return (
    <PortalModal theme={theme} onClose={onClose} maxWidth={420}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.profileTitle}</div>
        <button
          type="button"
          className="sf-btn"
          onClick={onClose}
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            background: 'var(--sf-surface-pill)',
            border: '1px solid var(--sf-border)',
            color: 'var(--sf-text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={16} />
        </button>
      </div>

      <div
        style={{
          padding: 14,
          borderRadius: 18,
          background: 'var(--sf-surface-pill)',
          border: '1px solid var(--sf-border)',
          display: 'flex',
          alignItems: 'center',
          gap: 12,
          marginBottom: 16
        }}
      >
        <BrandLogo size={44} />
        <div style={{ flex: 1 }}>
          <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{session.name}</div>
          <div style={{ fontSize: 12, color: 'var(--sf-text-muted)' }}>{session.id} • {session.email}</div>
        </div>
        {typeof points === 'number' && (
          <div
            style={{
              padding: '6px 10px',
              borderRadius: 12,
              background: 'var(--sf-brand-soft)',
              color: 'var(--sf-brand-text)',
              fontSize: 12,
              fontWeight: 800
            }}
          >
            {points} {t.oshPointsUnit}
          </div>
        )}
      </div>

      {/* Theme Toggle */}
      <div style={{ marginBottom: 14 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--sf-text-muted)', marginBottom: 8 }}>{t.themeLabel}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setTheme('dark')}
            style={{
              padding: '10px 12px',
              borderRadius: 14,
              border: theme === 'dark' ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border)',
              background: theme === 'dark' ? 'var(--sf-brand-soft)' : 'var(--sf-surface-pill)',
              color: theme === 'dark' ? 'var(--sf-brand-text)' : 'var(--sf-text-primary)',
              fontSize: 13,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6
            }}
          >
            <Moon size={15} /> {t.themeDark}
          </button>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setTheme('light')}
            style={{
              padding: '10px 12px',
              borderRadius: 14,
              border: theme === 'light' ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border)',
              background: theme === 'light' ? 'var(--sf-brand-soft)' : 'var(--sf-surface-pill)',
              color: theme === 'light' ? 'var(--sf-brand-text)' : 'var(--sf-text-primary)',
              fontSize: 13,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: 6
            }}
          >
            <Sun size={15} /> {t.themeLight}
          </button>
        </div>
      </div>

      {/* Language Switch */}
      <div style={{ marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--sf-text-muted)', marginBottom: 8 }}>{t.langLabel}</div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
          {[
            { code: 'en', label: 'English' },
            { code: 'ms', label: 'Melayu' },
            { code: 'zh', label: '中文' }
          ].map((opt) => (
            <button
              key={opt.code}
              type="button"
              className="sf-btn"
              onClick={() => setLang(opt.code)}
              style={{
                padding: '9px 8px',
                borderRadius: 12,
                border: lang === opt.code ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border)',
                background: lang === opt.code ? 'var(--sf-brand)' : 'var(--sf-surface-pill)',
                color: lang === opt.code ? '#FFFFFF' : 'var(--sf-text-primary)',
                fontSize: 12,
                fontWeight: 700
              }}
            >
              {opt.label}
            </button>
          ))}
        </div>
      </div>

      {onOpenPerms && (
        <button
          type="button"
          className="sf-btn"
          onClick={() => {
            onClose();
            onOpenPerms();
          }}
          style={{
            width: '100%',
            padding: '12px 14px',
            borderRadius: 14,
            border: '1px solid var(--sf-border)',
            background: 'var(--sf-surface-pill)',
            color: 'var(--sf-text-primary)',
            fontSize: 13,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 10
          }}
        >
          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <ShieldCheck size={16} color="var(--sf-brand)" />
            {t.permAuditTitle}
          </span>
          <ChevronRight size={16} color="var(--sf-text-muted)" />
        </button>
      )}

      <div style={{ fontSize: 11, color: 'var(--sf-text-muted)', textAlign: 'center', marginBottom: 12 }}>
        {t.sessionMeta}: {session.role.toUpperCase()}
      </div>

      <button
        type="button"
        className="sf-btn"
        onClick={onLogout}
        style={{
          width: '100%',
          padding: '12px 16px',
          borderRadius: 14,
          border: '1px solid rgba(239,68,68,0.4)',
          background: 'rgba(239,68,68,0.14)',
          color: '#F87171',
          fontSize: 14,
          fontWeight: 700,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8
        }}
      >
        <LogOut size={16} />
        {t.logoutBtn}
      </button>
    </PortalModal>
  );
}

// ============================================================================
// 8-PERMISSION REAL HARDWARE AUDIT MODAL
// ============================================================================
function PermissionAuditModal({ perms, theme, t, onRequestPerm, onRefresh, onClose }) {
  const items = [
    { key: 'camera', label: t.permCamera, desc: t.permCameraDesc, Icon: Camera, restricted: false },
    { key: 'location', label: t.permLocation, desc: t.permLocationDesc, Icon: MapPin, restricted: false },
    { key: 'microphone', label: t.permMicrophone, desc: t.permMicDesc, Icon: Mic, restricted: false },
    { key: 'notifications', label: t.permNotifications, desc: t.permNotifDesc, Icon: Bell, restricted: false },
    { key: 'photos', label: t.permPhotos, desc: t.permPhotosDesc, Icon: ImageIcon, restricted: true },
    { key: 'phone', label: t.permPhone, desc: t.permPhoneDesc, Icon: Phone, restricted: true },
    { key: 'nearby', label: t.permNearby, desc: t.permNearbyDesc, Icon: Bluetooth, restricted: false },
    { key: 'sms', label: t.permSms, desc: t.permSmsDesc, Icon: MessageSquare, restricted: true }
  ];

  const stateBadge = (st) => {
    if (st === 'granted') return { label: t.permGranted, color: '#10B981', bg: 'rgba(16,185,129,0.15)' };
    if (st === 'denied') return { label: t.permDenied, color: '#F87171', bg: 'rgba(239,68,68,0.15)' };
    if (st === 'restricted') return { label: t.permRestricted, color: '#94A3B8', bg: 'rgba(148,163,184,0.15)' };
    return { label: t.permPrompt, color: '#F59E0B', bg: 'rgba(245,158,11,0.15)' };
  };

  return (
    <PortalModal theme={theme} onClose={onClose} maxWidth={520}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.permAuditTitle}</div>
          <div style={{ fontSize: 12, color: 'var(--sf-text-muted)' }}>{t.permAuditSub}</div>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="sf-btn"
            onClick={onRefresh}
            style={{
              padding: '6px 10px',
              borderRadius: 999,
              border: '1px solid var(--sf-border)',
              background: 'var(--sf-surface-pill)',
              color: 'var(--sf-text-primary)',
              fontSize: 12,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 4
            }}
          >
            <RefreshCw size={12} /> {t.permTestBtn}
          </button>
          <button
            type="button"
            className="sf-btn"
            onClick={onClose}
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              background: 'var(--sf-surface-pill)',
              border: '1px solid var(--sf-border)',
              color: 'var(--sf-text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <X size={16} />
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {items.map(({ key, label, desc, Icon, restricted }) => {
          const st = perms[key] || (restricted ? 'restricted' : 'prompt');
          const b = stateBadge(st);
          return (
            <div
              key={key}
              style={{
                padding: '10px 12px',
                borderRadius: 14,
                background: 'var(--sf-surface-pill)',
                border: '1px solid var(--sf-border)',
                display: 'flex',
                alignItems: 'center',
                gap: 10
              }}
            >
              <div
                style={{
                  width: 34,
                  height: 34,
                  borderRadius: 10,
                  background: 'var(--sf-input-bg)',
                  border: '1px solid var(--sf-border)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--sf-brand)',
                  flexShrink: 0
                }}
              >
                <Icon size={16} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--sf-text-primary)' }}>{label}</div>
                <div style={{ fontSize: 11, color: 'var(--sf-text-muted)' }}>{desc}</div>
              </div>
              <span
                style={{
                  fontSize: 11,
                  fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: 999,
                  background: b.bg,
                  color: b.color,
                  whiteSpace: 'nowrap'
                }}
              >
                {b.label}
              </span>
              {!restricted && st !== 'granted' && (
                <button
                  type="button"
                  className="sf-btn"
                  onClick={() => onRequestPerm(key)}
                  style={{
                    padding: '6px 10px',
                    borderRadius: 10,
                    border: 'none',
                    background: 'var(--sf-brand)',
                    color: '#FFFFFF',
                    fontSize: 11,
                    fontWeight: 700,
                    whiteSpace: 'nowrap'
                  }}
                >
                  {t.permGrantBtn}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </PortalModal>
  );
}

// ============================================================================
// CAMERA MODAL (Geo-fenced live viewfinder, gallery disabled, 2h dup check)
// ============================================================================
function CameraModal({ reports, theme, lang, t, onSubmit, onUpvoteExisting, onClose }) {
  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const [mode, setMode] = useState('photo');
  const [hasStream, setHasStream] = useState(false);
  const [captured, setCaptured] = useState(null);
  const [zoneId, setZoneId] = useState('kkc');
  const [category, setCategory] = useState('Electrical');
  const [risk, setRisk] = useState('high');
  const [description, setDescription] = useState('');
  const [ignoreDup, setIgnoreDup] = useState(false);

  useEffect(() => {
    let active = true;
    async function startCam() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) return;
      try {
        const s = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false });
        if (!active) {
          s.getTracks().forEach((tr) => tr.stop());
          return;
        }
        streamRef.current = s;
        if (videoRef.current) videoRef.current.srcObject = s;
        setHasStream(true);
      } catch (e) {
        setHasStream(false);
      }
    }
    startCam();
    return () => {
      active = false;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((tr) => tr.stop());
        streamRef.current = null;
      }
    };
  }, []);

  const duplicateMatch = useMemo(() => {
    const twoHours = 2 * 60 * 60 * 1000;
    const now = Date.now();
    return reports.find(
      (r) =>
        r.zoneId === zoneId &&
        r.category === category &&
        r.status !== 'SOLVED' &&
        now - r.createdAt < twoHours
    );
  }, [reports, zoneId, category]);

  const handleCapture = () => {
    if (hasStream && videoRef.current && videoRef.current.videoWidth > 0) {
      const c = document.createElement('canvas');
      c.width = 640;
      c.height = 360;
      const ctx = c.getContext('2d');
      ctx.drawImage(videoRef.current, 0, 0, c.width, c.height);
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      ctx.fillRect(0, 326, 640, 34);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = 'bold 14px sans-serif';
      const z = CAMPUS_ZONES.find((item) => item.id === zoneId);
      ctx.fillText(`UMT GEO-TAG • ${z.label} • ${new Date().toLocaleTimeString()}`, 14, 348);
      setCaptured(c.toDataURL('image/jpeg', 0.8));
    } else {
      setCaptured('SIMULATED');
    }
  };

  const handleSend = (e) => {
    e.preventDefault();
    if (!description.trim()) return;
    const z = CAMPUS_ZONES.find((item) => item.id === zoneId);
    onSubmit({
      zoneId,
      zoneLabel: z.label,
      category,
      risk,
      description: description.trim(),
      photoData: captured && captured !== 'SIMULATED' ? captured : null
    });
    onClose();
  };

  return (
    <PortalModal theme={theme} onClose={onClose} maxWidth={480}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.cameraTitle}</div>
          <div style={{ fontSize: 11, color: '#10B981', fontWeight: 700, display: 'flex', alignItems: 'center', gap: 4 }}>
            <ShieldCheck size={12} /> {t.geoFenceOk}
          </div>
        </div>
        <button
          type="button"
          className="sf-btn"
          onClick={onClose}
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            background: 'var(--sf-surface-pill)',
            border: '1px solid var(--sf-border)',
            color: 'var(--sf-text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={16} />
        </button>
      </div>

      <div
        style={{
          padding: '8px 12px',
          borderRadius: 12,
          background: 'rgba(255,77,26,0.12)',
          border: '1px solid rgba(255,77,26,0.3)',
          color: 'var(--sf-brand-text)',
          fontSize: 11,
          fontWeight: 700,
          marginBottom: 12,
          display: 'flex',
          alignItems: 'center',
          gap: 6
        }}
      >
        <Lock size={13} /> {t.galleryDisabled}
      </div>

      {/* Viewfinder */}
      <div
        style={{
          position: 'relative',
          height: 175,
          borderRadius: 18,
          overflow: 'hidden',
          background: '#090A0F',
          border: '1px solid var(--sf-border-strong)',
          marginBottom: 12,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}
      >
        {captured && captured !== 'SIMULATED' ? (
          <img src={captured} alt="Captured" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : hasStream ? (
          <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ) : (
          <div style={{ textAlign: 'center', color: '#CBD5E1', padding: 16 }}>
            <Camera size={32} color="#FF4D1A" style={{ margin: '0 auto 8px' }} />
            <div style={{ fontSize: 12, fontWeight: 700 }}>
              {captured === 'SIMULATED' ? 'Live Frame Locked' : 'UMT Geo-Viewfinder Ready'}
            </div>
          </div>
        )}
        <div
          style={{
            position: 'absolute',
            top: 10,
            left: 10,
            padding: '4px 10px',
            borderRadius: 999,
            background: 'rgba(0,0,0,0.6)',
            color: '#FFFFFF',
            fontSize: 10,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 5
          }}
        >
          <span style={{ width: 6, height: 6, borderRadius: 999, background: mode === 'video' ? '#EF4444' : '#10B981' }} />
          {mode === 'video' ? 'LIVE VIDEO' : 'LIVE PHOTO'}
        </div>
      </div>

      {/* Mode + Shutter */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
        <button
          type="button"
          className="sf-btn"
          onClick={() => setMode('photo')}
          style={{
            padding: '8px 12px',
            borderRadius: 12,
            border: mode === 'photo' ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border)',
            background: mode === 'photo' ? 'var(--sf-brand-soft)' : 'var(--sf-surface-pill)',
            color: mode === 'photo' ? 'var(--sf-brand-text)' : 'var(--sf-text-primary)',
            fontSize: 12,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 5
          }}
        >
          <Camera size={14} /> {t.modePhoto}
        </button>
        <button
          type="button"
          className="sf-btn"
          onClick={() => setMode('video')}
          style={{
            padding: '8px 12px',
            borderRadius: 12,
            border: mode === 'video' ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border)',
            background: mode === 'video' ? 'var(--sf-brand-soft)' : 'var(--sf-surface-pill)',
            color: mode === 'video' ? 'var(--sf-brand-text)' : 'var(--sf-text-primary)',
            fontSize: 12,
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: 5
          }}
        >
          <Video size={14} /> {t.modeVideo}
        </button>
        <button
          type="button"
          className="sf-btn"
          onClick={captured ? () => setCaptured(null) : handleCapture}
          style={{
            flex: 1,
            padding: '8px 14px',
            borderRadius: 12,
            border: 'none',
            background: 'var(--sf-brand)',
            color: '#FFFFFF',
            fontSize: 13,
            fontWeight: 700
          }}
        >
          {captured ? t.retakeBtn : t.captureBtn}
        </button>
      </div>

      {/* Form */}
      <form onSubmit={handleSend} style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--sf-text-muted)', marginBottom: 4 }}>
              {t.zoneLabel}
            </label>
            <select
              value={zoneId}
              onChange={(e) => {
                setZoneId(e.target.value);
                setIgnoreDup(false);
              }}
              className="sf-input"
            >
              {CAMPUS_ZONES.map((z) => (
                <option key={z.id} value={z.id}>{z.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--sf-text-muted)', marginBottom: 4 }}>
              {t.categoryLabel}
            </label>
            <select
              value={category}
              onChange={(e) => {
                setCategory(e.target.value);
                setIgnoreDup(false);
              }}
              className="sf-input"
            >
              {['Electrical', 'Drainage', 'Slippery Floor', 'Lighting', 'Structural', 'Lab Chemical'].map((c) => (
                <option key={c} value={c}>{t[categoryToKey(c)]}</option>
              ))}
            </select>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 6 }}>
          {[
            { id: 'high', label: t.riskHigh, color: '#F87171' },
            { id: 'medium', label: t.riskMedium, color: '#F59E0B' },
            { id: 'low', label: t.riskLow, color: '#10B981' }
          ].map((r) => (
            <button
              key={r.id}
              type="button"
              className="sf-btn"
              onClick={() => setRisk(r.id)}
              style={{
                padding: '7px 8px',
                borderRadius: 10,
                border: risk === r.id ? `1px solid ${r.color}` : '1px solid var(--sf-border)',
                background: risk === r.id ? `${r.color}22` : 'var(--sf-surface-pill)',
                color: risk === r.id ? r.color : 'var(--sf-text-secondary)',
                fontSize: 11,
                fontWeight: 800
              }}
            >
              {r.label}
            </button>
          ))}
        </div>

        {duplicateMatch && !ignoreDup && (
          <div
            style={{
              padding: 12,
              borderRadius: 14,
              background: 'rgba(245,158,11,0.14)',
              border: '1px solid rgba(245,158,11,0.4)'
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 800, color: '#F59E0B', marginBottom: 4 }}>
              {t.dupWarningTitle} ({duplicateMatch.id})
            </div>
            <div style={{ fontSize: 11, color: 'var(--sf-text-secondary)', marginBottom: 8 }}>
              {t.dupWarningBody}
            </div>
            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="sf-btn"
                onClick={() => {
                  onUpvoteExisting(duplicateMatch.id);
                  onClose();
                }}
                style={{
                  flex: 1,
                  padding: '8px 10px',
                  borderRadius: 10,
                  border: 'none',
                  background: '#F59E0B',
                  color: '#111111',
                  fontSize: 12,
                  fontWeight: 800
                }}
              >
                {t.dupUpvoteAction}
              </button>
              <button
                type="button"
                className="sf-btn"
                onClick={() => setIgnoreDup(true)}
                style={{
                  padding: '8px 10px',
                  borderRadius: 10,
                  border: '1px solid var(--sf-border)',
                  background: 'var(--sf-surface-pill)',
                  color: 'var(--sf-text-primary)',
                  fontSize: 12,
                  fontWeight: 700
                }}
              >
                {t.submitAnyway}
              </button>
            </div>
          </div>
        )}

        <div>
          <label style={{ display: 'block', fontSize: 11, fontWeight: 700, color: 'var(--sf-text-muted)', marginBottom: 4 }}>
            {t.descLabel}
          </label>
          <textarea
            rows={2}
            className="sf-input"
            placeholder={t.descPlaceholder}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button
          type="submit"
          className="sf-btn"
          style={{
            padding: '12px 16px',
            borderRadius: 14,
            border: 'none',
            background: 'var(--sf-brand)',
            color: '#FFFFFF',
            fontSize: 14,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8
          }}
        >
          <Send size={16} />
          {t.submitReportBtn}
        </button>
      </form>
    </PortalModal>
  );
}

// ============================================================================
// 1.2s PRESS-AND-HOLD SOS EMERGENCY MODAL
// ============================================================================
function SosModal({ theme, t, onConnected, onClose }) {
  const [progress, setProgress] = useState(0);
  const [connected, setConnected] = useState(false);
  const [callSec, setCallSec] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!connected) return undefined;
    const id = setInterval(() => setCallSec((s) => s + 1), 1000);
    return () => clearInterval(id);
  }, [connected]);

  const startHold = () => {
    if (connected) return;
    const start = Date.now();
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      const pct = Math.min(100, ((Date.now() - start) / 1200) * 100);
      setProgress(pct);
      if (pct >= 100) {
        clearInterval(timerRef.current);
        setConnected(true);
        onConnected();
      }
    }, 30);
  };

  const endHold = () => {
    if (connected) return;
    clearInterval(timerRef.current);
    setProgress(0);
  };

  const r = 56;
  const circ = 2 * Math.PI * r;
  const offset = circ - (progress / 100) * circ;

  return (
    <PortalModal theme={theme} onClose={onClose} maxWidth={380}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <span style={{ fontSize: 16, fontWeight: 800, color: '#F87171', display: 'flex', alignItems: 'center', gap: 6 }}>
          <PhoneCall size={18} /> {t.sosTitle}
        </span>
        <button
          type="button"
          className="sf-btn"
          onClick={onClose}
          style={{
            width: 32,
            height: 32,
            borderRadius: 999,
            background: 'var(--sf-surface-pill)',
            border: '1px solid var(--sf-border)',
            color: 'var(--sf-text-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={16} />
        </button>
      </div>

      {!connected ? (
        <div style={{ textAlign: 'center', padding: '12px 0' }}>
          <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto 18px' }}>
            <svg width="140" height="140" style={{ transform: 'rotate(-90deg)' }}>
              <circle cx="70" cy="70" r={r} fill="none" stroke="rgba(239,68,68,0.22)" strokeWidth="8" />
              <circle
                cx="70"
                cy="70"
                r={r}
                fill="none"
                stroke="#EF4444"
                strokeWidth="8"
                strokeDasharray={circ}
                strokeDashoffset={offset}
                strokeLinecap="round"
              />
            </svg>
            <button
              type="button"
              onMouseDown={startHold}
              onMouseUp={endHold}
              onMouseLeave={endHold}
              onTouchStart={startHold}
              onTouchEnd={endHold}
              style={{
                position: 'absolute',
                inset: 16,
                borderRadius: 999,
                border: 'none',
                background: 'linear-gradient(135deg, #EF4444, #B91C1C)',
                color: '#FFFFFF',
                fontSize: 18,
                fontWeight: 900,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 4,
                userSelect: 'none',
                WebkitUserSelect: 'none',
                cursor: 'pointer'
              }}
            >
              <PhoneCall size={28} />
              <span>SOS</span>
            </button>
          </div>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--sf-text-secondary)', lineHeight: 1.5 }}>
            {progress > 0 ? t.sosConnecting : t.sosHoldPrompt}
          </p>
          <div style={{ marginTop: 12, fontSize: 11, color: 'var(--sf-text-muted)' }}>
            GPS: 5.4084° N, 103.0891° E (UMT Kuala Nerus)
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '14px 0' }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 999,
              margin: '0 auto 14px',
              background: 'rgba(16,185,129,0.2)',
              border: '2px solid #10B981',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#10B981'
            }}
          >
            <PhoneCall size={30} />
          </div>
          <div style={{ fontSize: 17, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.sosActiveTitle}</div>
          <div style={{ fontSize: 13, color: 'var(--sf-text-secondary)', marginTop: 6 }}>{t.sosActiveSub}</div>
          <div style={{ fontSize: 24, fontWeight: 800, color: '#10B981', margin: '14px 0', fontVariantNumeric: 'tabular-nums' }}>
            {formatMMSS(callSec)}
          </div>
          <button
            type="button"
            className="sf-btn"
            onClick={onClose}
            style={{
              width: '100%',
              padding: '12px 16px',
              borderRadius: 14,
              border: 'none',
              background: '#EF4444',
              color: '#FFFFFF',
              fontSize: 14,
              fontWeight: 800
            }}
          >
            {t.sosEndBtn}
          </button>
        </div>
      )}
    </PortalModal>
  );
}

// ============================================================================
// CORONATRACKER-INSPIRED INTERACTIVE UMT CAMPUS RADAR MAP
// ============================================================================
function CampusRadarMap({ reports, t }) {
  const [filter, setFilter] = useState('all');
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [selectedZoneId, setSelectedZoneId] = useState('lab');
  const dragRef = useRef({ active: false, startX: 0, startY: 0, origX: 0, origY: 0 });

  const filteredReports = useMemo(() => {
    if (filter === 'high') return reports.filter((r) => r.risk === 'high' && r.status !== 'SOLVED');
    if (filter === 'medium') return reports.filter((r) => r.risk === 'medium' && r.status !== 'SOLVED');
    if (filter === 'solved') return reports.filter((r) => r.status === 'SOLVED');
    return reports;
  }, [reports, filter]);

  const zoneStats = useMemo(() => {
    const map = {};
    CAMPUS_ZONES.forEach((z) => {
      const zr = filteredReports.filter((r) => r.zoneId === z.id);
      const open = zr.filter((r) => r.status !== 'SOLVED');
      const high = open.some((r) => r.risk === 'high');
      const med = open.some((r) => r.risk === 'medium');
      map[z.id] = {
        total: zr.length,
        openCount: open.length,
        color: high ? '#FF4D1A' : med ? '#F59E0B' : zr.length > 0 ? '#10B981' : '#38BDF8'
      };
    });
    return map;
  }, [filteredReports]);

  const selectedZone = CAMPUS_ZONES.find((z) => z.id === selectedZoneId) || CAMPUS_ZONES[0];
  const selectedStat = zoneStats[selectedZone.id] || { total: 0, openCount: 0, color: '#38BDF8' };

  const onPointerDown = (e) => {
    dragRef.current = { active: true, startX: e.clientX, startY: e.clientY, origX: pan.x, origY: pan.y };
  };
  const onPointerMove = (e) => {
    if (!dragRef.current.active) return;
    setPan({
      x: Math.max(-110, Math.min(110, dragRef.current.origX + (e.clientX - dragRef.current.startX))),
      y: Math.max(-80, Math.min(80, dragRef.current.origY + (e.clientY - dragRef.current.startY)))
    });
  };
  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <div className="sf-glass-card" style={{ padding: 16, borderRadius: 24, marginBottom: 18 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 12 }}>
        <div>
          <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--sf-text-primary)', display: 'flex', alignItems: 'center', gap: 7 }}>
            <Navigation size={16} color="var(--sf-brand)" />
            {t.mapTitle}
          </div>
          <div style={{ fontSize: 12, color: 'var(--sf-text-muted)' }}>{t.mapSub}</div>
        </div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {[
            { id: 'all', label: t.filterAll },
            { id: 'high', label: t.filterHigh },
            { id: 'medium', label: t.filterMedium },
            { id: 'solved', label: t.filterSolved }
          ].map((f) => (
            <button
              key={f.id}
              type="button"
              className="sf-btn"
              onClick={() => setFilter(f.id)}
              style={{
                padding: '6px 11px',
                borderRadius: 999,
                border: filter === f.id ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border)',
                background: filter === f.id ? 'var(--sf-brand)' : 'var(--sf-surface-pill)',
                color: filter === f.id ? '#FFFFFF' : 'var(--sf-text-secondary)',
                fontSize: 11,
                fontWeight: 700
              }}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      <div
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerLeave={onPointerUp}
        style={{
          position: 'relative',
          height: 255,
          borderRadius: 18,
          overflow: 'hidden',
          border: '1px solid var(--sf-border)',
          background: 'linear-gradient(135deg, #071625 0%, #0C243C 60%, #0A1D2F 100%)',
          touchAction: 'none',
          cursor: 'grab'
        }}
      >
        <svg
          viewBox="0 0 480 320"
          style={{
            width: '100%',
            height: '100%',
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
            transformOrigin: 'center center'
          }}
        >
          {/* South China Sea shoreline */}
          <path d="M360,0 Q420,90 400,190 T430,320 L480,320 L480,0 Z" fill="rgba(56,189,248,0.18)" />
          <path d="M360,0 Q420,90 400,190 T430,320" fill="none" stroke="rgba(125,211,252,0.4)" strokeWidth="2" />
          {/* Campus land mass & roads */}
          <rect x="78" y="68" width="298" height="218" rx="34" fill="rgba(255,255,255,0.05)" stroke="rgba(255,255,255,0.14)" />
          <path d="M90,155 L368,155 M185,78 L185,274 M270,78 L270,278 M120,235 L340,215" stroke="rgba(255,255,255,0.14)" strokeWidth="2" />
          <text x="415" y="42" fill="rgba(125,211,252,0.72)" fontSize="9" fontWeight="700" textAnchor="middle">
            SOUTH CHINA SEA
          </text>

          {CAMPUS_ZONES.map((z) => {
            const st = zoneStats[z.id];
            const rad = st.openCount > 0 ? 16 + Math.min(18, st.openCount * 7) : 11;
            const selected = z.id === selectedZoneId;
            return (
              <g key={z.id} onClick={() => setSelectedZoneId(z.id)} style={{ cursor: 'pointer' }}>
                <circle cx={z.x} cy={z.y} r={rad + 6} fill={st.color} opacity={st.openCount > 0 ? 0.16 : 0.08} />
                <circle
                  cx={z.x}
                  cy={z.y}
                  r={rad}
                  fill={st.color}
                  opacity={0.38}
                  stroke={selected ? '#FFFFFF' : st.color}
                  strokeWidth={selected ? 2.5 : 1.5}
                />
                <circle cx={z.x} cy={z.y} r={5} fill="#FFFFFF" />
                <text x={z.x} y={z.y - rad - 6} fill="#F8FAFC" fontSize="10" fontWeight="700" textAnchor="middle">
                  {z.short}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Zoom Controls */}
        <div style={{ position: 'absolute', right: 10, bottom: 10, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setZoom((z) => Math.min(2, Number((z + 0.25).toFixed(2))))}
            aria-label="Zoom in"
            style={{ width: 30, height: 30, borderRadius: 9, background: 'rgba(15,23,42,0.86)', border: '1px solid rgba(255,255,255,0.2)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Plus size={14} />
          </button>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setZoom((z) => Math.max(0.8, Number((z - 0.25).toFixed(2))))}
            aria-label="Zoom out"
            style={{ width: 30, height: 30, borderRadius: 9, background: 'rgba(15,23,42,0.86)', border: '1px solid rgba(255,255,255,0.2)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Minus size={14} />
          </button>
          <button
            type="button"
            className="sf-btn"
            onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
            aria-label="Reset map"
            style={{ width: 30, height: 30, borderRadius: 9, background: 'rgba(15,23,42,0.86)', border: '1px solid rgba(255,255,255,0.2)', color: '#FFFFFF', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Crosshair size={14} />
          </button>
        </div>

        {/* Selected Zone Callout */}
        <div
          style={{
            position: 'absolute',
            left: 10,
            bottom: 10,
            padding: '8px 12px',
            borderRadius: 12,
            background: 'rgba(15,23,42,0.88)',
            border: '1px solid rgba(255,255,255,0.2)',
            color: '#F8FAFC',
            fontSize: 11
          }}
        >
          <div style={{ fontWeight: 800, color: '#FFFFFF' }}>{selectedZone.label}</div>
          <div style={{ color: '#CBD5E1', marginTop: 2 }}>
            {t.openHazards}: <strong style={{ color: selectedStat.color }}>{selectedStat.openCount}</strong> • {t.slaTarget}: {t.slaValue}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// LOGIN PORTAL (Strict Credential Check + Fresh 5-Minute 2FA OTP)
// ============================================================================
function LoginPortal({ portal, onSwitchPortal, onLoginSuccess, theme, setTheme, lang, setLang, t }) {
  const [id, setId] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [step, setStep] = useState('creds'); // creds | otp
  const [pendingUser, setPendingUser] = useState(null);
  const [issuedOtp, setIssuedOtp] = useState('');
  const [otpInput, setOtpInput] = useState('');
  const [otpDeadline, setOtpDeadline] = useState(0);
  const [otpLeft, setOtpLeft] = useState(0);

  useEffect(() => {
    setStep('creds');
    setError('');
    setId('');
    setEmail('');
    setPassword('');
    setOtpInput('');
  }, [portal]);

  useEffect(() => {
    if (step !== 'otp') return undefined;
    const tick = () => setOtpLeft(Math.max(0, Math.floor((otpDeadline - Date.now()) / 1000)));
    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [step, otpDeadline]);

  const portalLabel = portal === 'admin' ? t.portalAdmin : portal === 'supplier' ? t.portalSupplier : t.portalStudent;
  const portalAccounts = ACCOUNTS[portal] || [];

  const handleAutofill = (acc) => {
    setId(acc.id);
    setEmail(acc.email);
    setPassword(acc.password);
    setError('');
  };

  const issueOtp = () => {
    const code = generateOtpCode();
    setIssuedOtp(code);
    setOtpDeadline(Date.now() + 5 * 60 * 1000);
    setOtpInput('');
    setError('');
  };

  const handleCredSubmit = (e) => {
    e.preventDefault();
    const match = portalAccounts.find(
      (a) =>
        a.id.toLowerCase() === id.trim().toLowerCase() &&
        a.email.toLowerCase() === email.trim().toLowerCase() &&
        a.password === password
    );
    if (!match) {
      setError(t.errInvalidCreds);
      return;
    }
    setPendingUser(match);
    issueOtp();
    setStep('otp');
  };

  const handleOtpSubmit = (e) => {
    e.preventDefault();
    if (Date.now() > otpDeadline) {
      setError(t.otpExpired);
      return;
    }
    if (otpInput.trim() !== issuedOtp) {
      setError(t.errInvalidOtp);
      return;
    }
    onLoginSuccess(pendingUser);
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '24px 16px', position: 'relative', zIndex: 1 }}>
      {/* Top Bar: Portal Switcher + Language + Theme Toggle */}
      <div style={{ width: '100%', maxWidth: 440, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {['student', 'admin', 'supplier'].map((p) => {
            const active = portal === p;
            return (
              <button
                key={p}
                type="button"
                className="sf-btn"
                onClick={() => onSwitchPortal(p)}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: active ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border)',
                  background: active ? 'var(--sf-brand)' : 'var(--sf-surface-pill)',
                  color: active ? '#FFFFFF' : 'var(--sf-text-primary)',
                  fontSize: 12,
                  fontWeight: 700
                }}
              >
                #/{p}
              </button>
            );
          })}
        </div>

        <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setLang(lang === 'en' ? 'ms' : lang === 'ms' ? 'zh' : 'en')}
            style={{
              height: 32,
              padding: '0 10px',
              borderRadius: 999,
              border: '1px solid var(--sf-border)',
              background: 'var(--sf-surface-pill)',
              color: 'var(--sf-text-primary)',
              fontSize: 11,
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 5
            }}
          >
            <Globe size={13} color="var(--sf-brand)" />
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            aria-label="Toggle theme"
            style={{
              width: 32,
              height: 32,
              borderRadius: 999,
              border: '1px solid var(--sf-border)',
              background: 'var(--sf-surface-pill)',
              color: 'var(--sf-text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {theme === 'dark' ? <Sun size={15} color="#FBBF24" /> : <Moon size={15} color="#0F172A" />}
          </button>
        </div>
      </div>

      {/* Main Glass Card */}
      <div className="sf-glass-card" style={{ width: '100%', maxWidth: 440, borderRadius: 30, padding: '28px 24px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', marginBottom: 20 }}>
          <BrandLogo size={64} />
          <span
            style={{
              marginTop: 14,
              padding: '4px 12px',
              borderRadius: 999,
              background: 'var(--sf-brand-soft)',
              color: 'var(--sf-brand-text)',
              border: '1px solid rgba(255,77,26,0.35)',
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: '0.06em',
              textTransform: 'uppercase'
            }}
          >
            {portalLabel}
          </span>
          <h1 style={{ margin: '10px 0 6px', fontSize: 22, fontWeight: 800, color: 'var(--sf-text-primary)', letterSpacing: '-0.02em' }}>
            {step === 'creds' ? t.signInTitle : t.otpTitle}
          </h1>
          <p style={{ margin: 0, fontSize: 13, color: 'var(--sf-text-secondary)', lineHeight: 1.45 }}>
            {step === 'creds' ? t.signInSub : t.otpSub}
          </p>
        </div>

        {step === 'creds' ? (
          <form onSubmit={handleCredSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Demo Autofill Pills */}
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center', marginBottom: 4 }}>
              {portalAccounts.map((acc) => (
                <button
                  key={acc.id}
                  type="button"
                  className="sf-btn"
                  onClick={() => handleAutofill(acc)}
                  style={{
                    padding: '6px 12px',
                    borderRadius: 999,
                    border: '1px solid var(--sf-border-strong)',
                    background: 'var(--sf-surface-pill)',
                    color: 'var(--sf-text-primary)',
                    fontSize: 12,
                    fontWeight: 700,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 5
                  }}
                >
                  <Sparkles size={12} color="var(--sf-brand)" />
                  {t.demoAutofill}: {acc.id}
                </button>
              ))}
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--sf-text-secondary)', marginBottom: 5 }}>
                {t.idLabel}
              </label>
              <input
                className="sf-input"
                type="text"
                value={id}
                onChange={(e) => setId(e.target.value)}
                placeholder={portalAccounts[0]?.id || 'S88617'}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--sf-text-secondary)', marginBottom: 5 }}>
                {t.emailLabel}
              </label>
              <input
                className="sf-input"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={portalAccounts[0]?.email || 'name@umt.edu.my'}
                required
              />
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--sf-text-secondary)', marginBottom: 5 }}>
                {t.passwordLabel}
              </label>
              <input
                className="sf-input"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
            </div>

            {error && (
              <div
                style={{
                  padding: '9px 12px',
                  borderRadius: 12,
                  background: 'rgba(239,68,68,0.14)',
                  border: '1px solid rgba(239,68,68,0.35)',
                  color: '#F87171',
                  fontSize: 12,
                  fontWeight: 700
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="sf-btn"
              style={{
                marginTop: 4,
                padding: '13px 16px',
                borderRadius: 15,
                border: 'none',
                background: 'var(--sf-brand)',
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 8,
                boxShadow: '0 10px 26px rgba(255,77,26,0.32)'
              }}
            >
              <KeyRound size={16} />
              {t.requestOtpBtn}
            </button>
          </form>
        ) : (
          <form onSubmit={handleOtpSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Simulated UMT Authenticator Banner */}
            <div
              style={{
                padding: '12px 14px',
                borderRadius: 16,
                background: 'var(--sf-brand-soft)',
                border: '1px solid rgba(255,77,26,0.4)',
                textAlign: 'center'
              }}
            >
              <div style={{ fontSize: 11, fontWeight: 700, color: 'var(--sf-brand-text)', marginBottom: 4 }}>
                {t.otpIssuedBanner}
              </div>
              <div style={{ fontSize: 28, fontWeight: 900, letterSpacing: '0.24em', color: 'var(--sf-text-primary)', fontVariantNumeric: 'tabular-nums' }}>
                {issuedOtp}
              </div>
              <div style={{ fontSize: 12, color: otpLeft > 0 ? 'var(--sf-text-secondary)' : '#F87171', marginTop: 4, fontVariantNumeric: 'tabular-nums' }}>
                {otpLeft > 0 ? `${t.otpExpiresIn}: ${formatMMSS(otpLeft)}` : t.otpExpired}
              </div>
            </div>

            <div>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--sf-text-secondary)', marginBottom: 5 }}>
                {t.otpInputLabel}
              </label>
              <input
                className="sf-input"
                type="text"
                inputMode="numeric"
                maxLength={6}
                value={otpInput}
                onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ''))}
                placeholder="000000"
                style={{ textAlign: 'center', fontSize: 20, fontWeight: 800, letterSpacing: '0.25em' }}
                required
              />
            </div>

            {error && (
              <div
                style={{
                  padding: '9px 12px',
                  borderRadius: 12,
                  background: 'rgba(239,68,68,0.14)',
                  border: '1px solid rgba(239,68,68,0.35)',
                  color: '#F87171',
                  fontSize: 12,
                  fontWeight: 700
                }}
              >
                {error}
              </div>
            )}

            <button
              type="submit"
              className="sf-btn"
              style={{
                padding: '13px 16px',
                borderRadius: 15,
                border: 'none',
                background: 'var(--sf-brand)',
                color: '#FFFFFF',
                fontSize: 14,
                fontWeight: 800
              }}
            >
              {t.verifyEnterBtn}
            </button>

            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
              <button
                type="button"
                className="sf-btn"
                onClick={() => setStep('creds')}
                style={{
                  padding: '8px 12px',
                  borderRadius: 12,
                  border: '1px solid var(--sf-border)',
                  background: 'var(--sf-surface-pill)',
                  color: 'var(--sf-text-primary)',
                  fontSize: 12,
                  fontWeight: 700
                }}
              >
                {t.backToLogin}
              </button>
              <button
                type="button"
                className="sf-btn"
                onClick={issueOtp}
                style={{
                  padding: '8px 12px',
                  borderRadius: 12,
                  border: '1px solid var(--sf-border)',
                  background: 'var(--sf-surface-pill)',
                  color: 'var(--sf-brand-text)',
                  fontSize: 12,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5
                }}
              >
                <RefreshCw size={12} /> {t.resendOtpBtn}
              </button>
            </div>
          </form>
        )}

        {/* Quick Multi-Window Launchers */}
        <div style={{ borderTop: '1px solid var(--sf-border)', marginTop: 20, paddingTop: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, justifyContent: 'center' }}>
            {[
              { role: 'student', label: t.openStudentWin },
              { role: 'admin', label: t.openAdminWin },
              { role: 'supplier', label: t.openSupplierWin }
            ].map((w) => (
              <button
                key={w.role}
                type="button"
                className="sf-btn"
                onClick={() => window.open(`#/${w.role}`, '_blank')}
                style={{
                  padding: '6px 12px',
                  borderRadius: 999,
                  border: '1px solid var(--sf-border)',
                  background: 'var(--sf-surface-pill)',
                  color: 'var(--sf-text-secondary)',
                  fontSize: 11,
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 5
                }}
              >
                <ExternalLink size={12} color="var(--sf-brand)" />
                {w.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// STUDENT PORTAL (#/student)
// ============================================================================
function StudentPortal({
  session,
  store,
  updateStore,
  theme,
  setTheme,
  lang,
  setLang,
  t,
  perms,
  onRequestPerm,
  onRefreshPerms,
  onLogout,
  setModalOpen
}) {
  const [view, setView] = useState('dashboard'); // dashboard | catalogue
  const [previewReportId, setPreviewReportId] = useState(null);
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showPerms, setShowPerms] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const [showSos, setShowSos] = useState(false);

  const anyModal = Boolean(previewReportId || showNotif || showProfile || showPerms || showCamera || showSos);
  useEffect(() => {
    setModalOpen(anyModal);
  }, [anyModal, setModalOpen]);

  const myPoints = store.studentPoints[session.id] ?? 0;
  const myNotifs = useMemo(
    () => store.notifications.filter((n) => n.targetStudentId === 'ALL' || n.targetStudentId === session.id),
    [store.notifications, session.id]
  );
  const unreadCount = myNotifs.filter((n) => !n.read).length;
  const myVouchers = useMemo(
    () => store.vouchers.filter((v) => v.studentId === session.id),
    [store.vouchers, session.id]
  );
  const permScore = Object.values(perms).filter((v) => v === 'granted').length;

  const handleToggleUpvote = useCallback((reportId) => {
    updateStore((prev) => ({
      ...prev,
      reports: prev.reports.map((r) => {
        if (r.id !== reportId) return r;
        const exists = r.upvotes.includes(session.id);
        return {
          ...r,
          upvotes: exists ? r.upvotes.filter((uid) => uid !== session.id) : [...r.upvotes, session.id]
        };
      })
    }));
  }, [session.id, updateStore]);

  const handleSubmitReport = useCallback((payload) => {
    const newId = `RPT-${Math.floor(1045 + Math.random() * 8900)}`;
    const now = Date.now();
    const newReport = {
      id: newId,
      zoneId: payload.zoneId,
      zoneLabel: payload.zoneLabel,
      category: payload.category,
      risk: payload.risk,
      status: 'PENDING',
      title: { en: `${payload.category} hazard at ${payload.zoneLabel}`, ms: `Bahaya ${payload.category} di ${payload.zoneLabel}`, zh: `${payload.zoneLabel} ${payload.category}隐患` },
      description: { en: payload.description, ms: payload.description, zh: payload.description },
      reporterId: session.id,
      reporterName: session.name,
      upvotes: [session.id],
      verified: false,
      createdAt: now,
      proofNote: '',
      photoData: payload.photoData
    };
    updateStore((prev) => ({
      ...prev,
      reports: [newReport, ...prev.reports],
      notifications: [
        {
          id: `NTF-${now}`,
          targetStudentId: session.id,
          read: false,
          createdAt: now,
          text: {
            en: `Report ${newId} sent to PKKPU Duty Officer.`,
            ms: `Laporan ${newId} dihantar ke Pegawai PKKPU.`,
            zh: `报告 ${newId} 已发送至 PKKPU 值班官。`
          }
        },
        ...prev.notifications
      ]
    }));
  }, [session.id, session.name, updateStore]);

  const handleClaimReward = (reward) => {
    if (myPoints < reward.cost) return;
    const code = `UMT-${Math.floor(1000 + Math.random() * 9000)}`;
    const now = Date.now();
    updateStore((prev) => ({
      ...prev,
      studentPoints: {
        ...prev.studentPoints,
        [session.id]: (prev.studentPoints[session.id] ?? 0) - reward.cost
      },
      vouchers: [
        {
          code,
          rewardId: reward.id,
          cost: reward.cost,
          studentId: session.id,
          studentName: session.name,
          status: 'PENDING',
          claimedAt: now,
          redeemedAt: null,
          redeemedBy: null
        },
        ...prev.vouchers
      ],
      notifications: [
        {
          id: `NTF-${now}`,
          targetStudentId: session.id,
          read: false,
          createdAt: now,
          text: {
            en: `Voucher ${code} claimed! Show at Supplier Terminal.`,
            ms: `Baucar ${code} dituntut! Tunjukkan di Terminal Pembekal.`,
            zh: `礼券 ${code} 领取成功！请在商户终端出示核销。`
          }
        },
        ...prev.notifications
      ]
    }));
  };

  const handleMarkAllRead = () => {
    updateStore((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.targetStudentId === 'ALL' || n.targetStudentId === session.id ? { ...n, read: true } : n
      )
    }));
  };

  const handleSosConnected = () => {
    const now = Date.now();
    updateStore((prev) => ({
      ...prev,
      notifications: [
        {
          id: `NTF-SOS-${now}`,
          targetStudentId: session.id,
          read: false,
          createdAt: now,
          text: {
            en: '24/7 SOS Call connected to PKKPU Operations with live GPS.',
            ms: 'Panggilan SOS 24/7 disambung ke Bilik Gerakan PKKPU dengan GPS.',
            zh: '24/7 SOS 求救已接通 PKKPU 行动室并共享实时定位。'
          }
        },
        ...prev.notifications
      ]
    }));
  };

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: '14px 16px 120px', position: 'relative', zIndex: 1 }}>
      {/* Top Header */}
      <header className="sf-glass-card" style={{ padding: '12px 16px', borderRadius: 24, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10 }}>
        <button
          type="button"
          className="sf-btn"
          onClick={() => setShowProfile(true)}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            background: 'transparent',
            border: 'none',
            padding: 0,
            color: 'var(--sf-text-primary)',
            textAlign: 'left'
          }}
        >
          <BrandLogo size={38} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--sf-text-primary)' }}>
              {t.hiPrefix}, {session.name.split(' ')[0]}
            </div>
            <div style={{ fontSize: 11, color: 'var(--sf-text-muted)' }}>{t.brandName}</div>
          </div>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setShowPerms(true)}
            style={{
              padding: '7px 11px',
              borderRadius: 999,
              border: '1px solid var(--sf-border)',
              background: 'var(--sf-surface-pill)',
              color: 'var(--sf-text-primary)',
              fontSize: 12,
              fontWeight: 700,
              display: 'flex',
              alignItems: 'center',
              gap: 6
            }}
          >
            <span style={{ width: 8, height: 8, borderRadius: 999, background: permScore >= 4 ? '#10B981' : permScore >= 2 ? '#F59E0B' : '#F87171' }} />
            <span>{permScore}/8</span>
          </button>

          <button
            type="button"
            className="sf-btn"
            onClick={() => setShowNotif(true)}
            aria-label={t.notifTitle}
            style={{
              position: 'relative',
              width: 38,
              height: 38,
              borderRadius: 999,
              border: '1px solid var(--sf-border)',
              background: 'var(--sf-surface-pill)',
              color: 'var(--sf-text-primary)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <Bell size={18} />
            {unreadCount > 0 && (
              <span
                style={{
                  position: 'absolute',
                  top: -2,
                  right: -2,
                  minWidth: 18,
                  height: 18,
                  borderRadius: 999,
                  background: 'var(--sf-brand)',
                  color: '#FFFFFF',
                  fontSize: 10,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '0 4px'
                }}
              >
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      </header>

      {view === 'catalogue' ? (
        /* REWARDS CATALOGUE & WALLET VIEW */
        <div>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setView('dashboard')}
            style={{
              padding: '8px 14px',
              borderRadius: 999,
              border: '1px solid var(--sf-border)',
              background: 'var(--sf-surface-pill)',
              color: 'var(--sf-text-primary)',
              fontSize: 13,
              fontWeight: 700,
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              marginBottom: 14
            }}
          >
            <ArrowLeft size={15} /> {t.backDashboard}
          </button>

          <div className="sf-glass-card" style={{ padding: 18, borderRadius: 24, marginBottom: 18, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.catalogueTitle}</h2>
              <p style={{ margin: '4px 0 0', fontSize: 13, color: 'var(--sf-text-secondary)' }}>{t.catalogueSub}</p>
            </div>
            <div style={{ padding: '10px 16px', borderRadius: 16, background: 'var(--sf-brand-soft)', border: '1px solid rgba(255,77,26,0.35)', color: 'var(--sf-brand-text)', fontSize: 18, fontWeight: 900 }}>
              {myPoints} {t.oshPointsUnit}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: 14, marginBottom: 22 }}>
            {REWARDS.map((rwd) => {
              const canClaim = myPoints >= rwd.cost;
              return (
                <div key={rwd.id} className="sf-glass-card" style={{ padding: 18, borderRadius: 22, display: 'flex', flexDirection: 'column', gap: 10 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div style={{ width: 42, height: 42, borderRadius: 14, background: `${rwd.accent}22`, color: rwd.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <Gift size={20} />
                    </div>
                    <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--sf-brand-text)' }}>
                      {rwd.cost} {t.oshPointsUnit}
                    </span>
                  </div>
                  <div style={{ fontSize: 16, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t[rwd.titleKey]}</div>
                  <div style={{ fontSize: 13, color: 'var(--sf-text-secondary)', flex: 1 }}>{t[rwd.descKey]}</div>
                  <button
                    type="button"
                    className="sf-btn"
                    disabled={!canClaim}
                    onClick={() => handleClaimReward(rwd)}
                    style={{
                      padding: '10px 14px',
                      borderRadius: 14,
                      border: 'none',
                      background: canClaim ? 'var(--sf-brand)' : 'var(--sf-surface-pill)',
                      color: canClaim ? '#FFFFFF' : 'var(--sf-text-muted)',
                      fontSize: 13,
                      fontWeight: 700,
                      cursor: canClaim ? 'pointer' : 'not-allowed'
                    }}
                  >
                    {canClaim ? t.redeemBtn : t.notEnoughPts}
                  </button>
                </div>
              );
            })}
          </div>

          <h3 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.myWalletTitle}</h3>
          {myVouchers.length === 0 ? (
            <div className="sf-glass-card" style={{ padding: 24, borderRadius: 20, textAlign: 'center', color: 'var(--sf-text-muted)', fontSize: 13 }}>
              {t.noVouchers}
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              {myVouchers.map((v) => {
                const rwd = REWARDS.find((r) => r.id === v.rewardId);
                const redeemed = v.status === 'REDEEMED';
                return (
                  <div key={v.code} className="sf-glass-card" style={{ padding: 14, borderRadius: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
                    <MiniQr code={v.code} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--sf-text-primary)' }}>
                        {rwd ? t[rwd.titleKey] : v.code}
                      </div>
                      <div style={{ fontSize: 15, fontWeight: 900, color: 'var(--sf-brand-text)', letterSpacing: '0.06em', marginTop: 2 }}>
                        {v.code}
                      </div>
                      <div style={{ fontSize: 11, color: 'var(--sf-text-muted)', marginTop: 2 }}>{t.presentCode}</div>
                    </div>
                    <span
                      style={{
                        fontSize: 11,
                        fontWeight: 800,
                        padding: '5px 10px',
                        borderRadius: 999,
                        background: redeemed ? 'rgba(16,185,129,0.16)' : 'rgba(245,158,11,0.16)',
                        color: redeemed ? '#10B981' : '#F59E0B',
                        border: redeemed ? '1px solid rgba(16,185,129,0.35)' : '1px solid rgba(245,158,11,0.35)'
                      }}
                    >
                      {redeemed ? t.voucherRedeemed : t.voucherPending}
                    </span>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      ) : (
        /* MAIN DASHBOARD */
        <>
          {/* Daily Weather Reminder */}
          <div
            className="sf-glass-card"
            style={{
              padding: '14px 18px',
              borderRadius: 22,
              marginBottom: 14,
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              gap: 12
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 42, height: 42, borderRadius: 14, background: 'rgba(56,189,248,0.16)', color: '#38BDF8', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CloudRain size={22} />
              </div>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.weatherTitle}</div>
                <div style={{ fontSize: 12, color: 'var(--sf-text-secondary)', marginTop: 2 }}>{t.weatherDetail}</div>
              </div>
            </div>
            <div style={{ fontSize: 22, fontWeight: 900, color: 'var(--sf-text-primary)', flexShrink: 0 }}>{t.weatherTemp}</div>
          </div>

          {/* Monsoon Season Advisories (Synced live from Admin Console) */}
          <div className="sf-glass-card" style={{ padding: 16, borderRadius: 24, marginBottom: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--sf-text-primary)', display: 'flex', alignItems: 'center', gap: 7 }}>
                <Wind size={16} color="#F59E0B" /> {t.monsoonTitle}
              </div>
              <span style={{ fontSize: 11, color: 'var(--sf-text-muted)' }}>{t.monsoonSub}</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {store.notices.map((n) => {
                const c = n.severity === 'HIGH' ? '#F87171' : n.severity === 'ADVISORY' ? '#F59E0B' : '#38BDF8';
                const lbl = n.severity === 'HIGH' ? t.severityHigh : n.severity === 'ADVISORY' ? t.severityAdvisory : t.severityInfo;
                return (
                  <div key={n.id} style={{ padding: '10px 12px', borderRadius: 14, background: 'var(--sf-surface-pill)', border: `1px solid ${c}44` }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
                      <span style={{ fontSize: 10, fontWeight: 800, padding: '2px 7px', borderRadius: 999, background: `${c}22`, color: c }}>{lbl}</span>
                      <span style={{ fontSize: 13, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{getLocalizedText(n.title, lang)}</span>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--sf-text-secondary)', lineHeight: 1.45 }}>{getLocalizedText(n.message, lang)}</div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* OSH Points Wallet Card (Rewards accessible here — NOT in bottom bar) */}
          <div className="sf-glass-card" style={{ padding: '16px 18px', borderRadius: 24, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
              <div style={{ width: 46, height: 46, borderRadius: 16, background: 'var(--sf-brand-soft)', color: 'var(--sf-brand)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Award size={24} />
              </div>
              <div>
                <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--sf-text-muted)' }}>{t.oshPointsTitle}</div>
                <div style={{ fontSize: 26, fontWeight: 900, color: 'var(--sf-text-primary)', lineHeight: 1.1 }}>
                  {myPoints} <span style={{ fontSize: 13, color: 'var(--sf-brand-text)' }}>{t.oshPointsUnit}</span>
                </div>
              </div>
            </div>
            <button
              type="button"
              className="sf-btn"
              onClick={() => setView('catalogue')}
              style={{
                padding: '10px 16px',
                borderRadius: 14,
                border: 'none',
                background: 'var(--sf-brand)',
                color: '#FFFFFF',
                fontSize: 13,
                fontWeight: 800,
                display: 'flex',
                alignItems: 'center',
                gap: 7
              }}
            >
              <Ticket size={15} /> {t.catalogueBtn}
            </button>
          </div>

          {/* CoronaTracker-Inspired Interactive Campus Radar Map */}
          <CampusRadarMap reports={store.reports} t={t} />

          {/* Active Hazard Feed */}
          <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.feedTitle}</h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))', gap: 14 }}>
            {store.reports.map((report) => {
              const isUpvoted = report.upvotes.includes(session.id);
              const riskColor = report.risk === 'high' ? '#F87171' : report.risk === 'medium' ? '#F59E0B' : '#10B981';
              return (
                <div
                  key={report.id}
                  className="sf-glass-card sf-card-clickable"
                  onClick={() => setPreviewReportId(report.id)}
                  style={{ padding: 14, borderRadius: 24, cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: 10 }}
                >
                  <HazardThumbnail report={report} height={135} />
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                    <span style={{ fontSize: 10, fontWeight: 800, padding: '3px 8px', borderRadius: 999, background: `${riskColor}22`, color: riskColor }}>
                      {report.risk === 'high' ? t.riskHigh : report.risk === 'medium' ? t.riskMedium : t.riskLow}
                    </span>
                    <SlaCountdown createdAt={report.createdAt} status={report.status} t={t} />
                  </div>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--sf-text-primary)' }}>
                      {getLocalizedText(report.title, lang)}
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--sf-text-secondary)', marginTop: 3 }}>
                      {report.zoneLabel} • {t[categoryToKey(report.category)]}
                    </div>
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 'auto', paddingTop: 4 }}>
                    <span style={{ fontSize: 11, color: 'var(--sf-text-muted)' }}>{report.reporterId}</span>
                    <button
                      type="button"
                      className="sf-btn"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleToggleUpvote(report.id);
                      }}
                      style={{
                        padding: '7px 12px',
                        borderRadius: 999,
                        border: isUpvoted ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border)',
                        background: isUpvoted ? 'var(--sf-brand)' : 'var(--sf-surface-pill)',
                        color: isUpvoted ? '#FFFFFF' : 'var(--sf-text-primary)',
                        fontSize: 12,
                        fontWeight: 700,
                        display: 'flex',
                        alignItems: 'center',
                        gap: 6
                      }}
                    >
                      <ThumbsUp size={13} />
                      <span>{isUpvoted ? t.upvotedBtn : t.upvoteBtn}</span>
                      <span>({report.upvotes.length})</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </>
      )}

      {/* Strictly 3-Item Lowered Docked Bottom Navigation Bar (Home | Camera | SOS) */}
      <nav
        style={{
          position: 'fixed',
          left: '50%',
          bottom: 14,
          transform: 'translateX(-50%)',
          zIndex: 800,
          width: 'min(340px, calc(100% - 32px))',
          padding: '8px 14px',
          borderRadius: 28,
          background: 'var(--sf-dock-bg)',
          backdropFilter: 'blur(24px) saturate(180%)',
          WebkitBackdropFilter: 'blur(24px) saturate(180%)',
          border: '1px solid var(--sf-border-strong)',
          boxShadow: 'var(--sf-shadow)',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr 1fr',
          alignItems: 'center'
        }}
      >
        <button
          type="button"
          className="sf-btn"
          onClick={() => {
            setView('dashboard');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          style={{
            background: 'transparent',
            border: 'none',
            color: view === 'dashboard' ? 'var(--sf-brand)' : 'var(--sf-text-secondary)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            fontSize: 11,
            fontWeight: 700
          }}
        >
          <Home size={20} />
          <span>{t.navHome}</span>
        </button>

        <div style={{ display: 'flex', justifyContent: 'center' }}>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setShowCamera(true)}
            aria-label={t.navCamera}
            style={{
              width: 56,
              height: 56,
              marginTop: -24,
              borderRadius: 20,
              border: '3px solid var(--sf-bg)',
              background: 'linear-gradient(135deg, #FF6233, #FF4D1A)',
              color: '#FFFFFF',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 10px 24px rgba(255,77,26,0.45)'
            }}
          >
            <Camera size={24} />
          </button>
        </div>

        <button
          type="button"
          className="sf-btn"
          onClick={() => setShowSos(true)}
          style={{
            background: 'transparent',
            border: 'none',
            color: '#F87171',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 3,
            fontSize: 11,
            fontWeight: 800
          }}
        >
          <PhoneCall size={20} />
          <span>{t.navSos}</span>
        </button>
      </nav>

      {/* Modals via ReactDOM.createPortal */}
      {previewReportId && (
        <PreviewModal
          reportId={previewReportId}
          reports={store.reports}
          currentUserId={session.id}
          lang={lang}
          theme={theme}
          t={t}
          onToggleUpvote={handleToggleUpvote}
          onClose={() => setPreviewReportId(null)}
        />
      )}
      {showNotif && (
        <NotificationModal
          notifications={myNotifs}
          lang={lang}
          theme={theme}
          t={t}
          onMarkAllRead={handleMarkAllRead}
          onClose={() => setShowNotif(false)}
        />
      )}
      {showProfile && (
        <ProfileModal
          session={session}
          points={myPoints}
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          t={t}
          onOpenPerms={() => setShowPerms(true)}
          onLogout={onLogout}
          onClose={() => setShowProfile(false)}
        />
      )}
      {showPerms && (
        <PermissionAuditModal
          perms={perms}
          theme={theme}
          t={t}
          onRequestPerm={onRequestPerm}
          onRefresh={onRefreshPerms}
          onClose={() => setShowPerms(false)}
        />
      )}
      {showCamera && (
        <CameraModal
          reports={store.reports}
          theme={theme}
          lang={lang}
          t={t}
          onSubmit={handleSubmitReport}
          onUpvoteExisting={handleToggleUpvote}
          onClose={() => setShowCamera(false)}
        />
      )}
      {showSos && (
        <SosModal
          theme={theme}
          t={t}
          onConnected={handleSosConnected}
          onClose={() => setShowSos(false)}
        />
      )}
    </div>
  );
}

// ============================================================================
// ADMIN CONSOLE (#/admin)
// ============================================================================
function AdminPortal({ session, store, updateStore, theme, setTheme, lang, setLang, t, onLogout, setModalOpen }) {
  const [showProfile, setShowProfile] = useState(false);
  const [solveNotes, setSolveNotes] = useState({});
  const [editId, setEditId] = useState(null);
  const [nSeverity, setNSeverity] = useState('HIGH');
  const [nTitle, setNTitle] = useState('');
  const [nMessage, setNMessage] = useState('');

  useEffect(() => {
    setModalOpen(showProfile);
  }, [showProfile, setModalOpen]);

  const pendingCount = store.reports.filter((r) => r.status === 'PENDING').length;
  const highRiskCount = store.reports.filter((r) => r.risk === 'high' && r.status !== 'SOLVED').length;
  const escalatedCount = store.reports.filter((r) => r.status === 'PENDING' && Date.now() - r.createdAt > 300000).length;
  const pointsIssued = store.reports.filter((r) => r.verified).length * 50;

  const handleAcceptOtw = (rpt) => {
    const now = Date.now();
    updateStore((prev) => ({
      ...prev,
      reports: prev.reports.map((r) => (r.id === rpt.id ? { ...r, status: 'OTW' } : r)),
      notifications: [
        {
          id: `NTF-${now}`,
          targetStudentId: rpt.reporterId,
          read: false,
          createdAt: now,
          text: {
            en: `Report ${rpt.id} accepted! PKKPU officer is OTW.`,
            ms: `Laporan ${rpt.id} diterima! Pegawai PKKPU sedang OTW.`,
            zh: `报告 ${rpt.id} 已接单！PKKPU 人员正在前往现场。`
          }
        },
        ...prev.notifications
      ]
    }));
  };

  const handleValidPoints = (rpt) => {
    if (rpt.verified) return;
    const now = Date.now();
    updateStore((prev) => ({
      ...prev,
      studentPoints: {
        ...prev.studentPoints,
        [rpt.reporterId]: (prev.studentPoints[rpt.reporterId] ?? 0) + 50
      },
      reports: prev.reports.map((r) => (r.id === rpt.id ? { ...r, verified: true } : r)),
      notifications: [
        {
          id: `NTF-${now}`,
          targetStudentId: rpt.reporterId,
          read: false,
          createdAt: now,
          text: {
            en: `Report ${rpt.id} verified VALID! +50 OSH Points credited.`,
            ms: `Laporan ${rpt.id} disahkan SAH! +50 Mata OSH dikreditkan.`,
            zh: `报告 ${rpt.id} 核实有效！已发放 +50 OSH 积分。`
          }
        },
        ...prev.notifications
      ]
    }));
  };

  const handleSolve = (rpt) => {
    const now = Date.now();
    const note = (solveNotes[rpt.id] || '').trim() || 'Resolved by PKKPU response unit.';
    updateStore((prev) => ({
      ...prev,
      reports: prev.reports.map((r) => (r.id === rpt.id ? { ...r, status: 'SOLVED', proofNote: note } : r)),
      notifications: [
        {
          id: `NTF-${now}`,
          targetStudentId: rpt.reporterId,
          read: false,
          createdAt: now,
          text: {
            en: `Report ${rpt.id} marked SOLVED: ${note}`,
            ms: `Laporan ${rpt.id} ditanda SELESAI: ${note}`,
            zh: `报告 ${rpt.id} 已解决：${note}`
          }
        },
        ...prev.notifications
      ]
    }));
  };

  const handleSaveNotice = (e) => {
    e.preventDefault();
    if (!nTitle.trim() || !nMessage.trim()) return;
    const now = Date.now();
    if (editId) {
      updateStore((prev) => ({
        ...prev,
        notices: prev.notices.map((n) =>
          n.id === editId
            ? {
                ...n,
                severity: nSeverity,
                title: { en: nTitle.trim(), ms: nTitle.trim(), zh: nTitle.trim() },
                message: { en: nMessage.trim(), ms: nMessage.trim(), zh: nMessage.trim() },
                updatedAt: now
              }
            : n
        )
      }));
      setEditId(null);
    } else {
      updateStore((prev) => ({
        ...prev,
        notices: [
          {
            id: `NTC-${now}`,
            severity: nSeverity,
            zone: 'UMT Campus',
            title: { en: nTitle.trim(), ms: nTitle.trim(), zh: nTitle.trim() },
            message: { en: nMessage.trim(), ms: nMessage.trim(), zh: nMessage.trim() },
            updatedAt: now
          },
          ...prev.notices
        ],
        notifications: [
          {
            id: `NTF-${now}`,
            targetStudentId: 'ALL',
            read: false,
            createdAt: now,
            text: { en: `Admin Notice: ${nTitle.trim()}`, ms: `Notis Admin: ${nTitle.trim()}`, zh: `管理公告：${nTitle.trim()}` }
          },
          ...prev.notifications
        ]
      }));
    }
    setNTitle('');
    setNMessage('');
  };

  const handleDeleteNotice = (id) => {
    updateStore((prev) => ({ ...prev, notices: prev.notices.filter((n) => n.id !== id) }));
  };

  return (
    <div style={{ maxWidth: 980, margin: '0 auto', padding: '14px 16px 60px', position: 'relative', zIndex: 1 }}>
      <header className="sf-glass-card" style={{ padding: '12px 16px', borderRadius: 24, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          type="button"
          className="sf-btn"
          onClick={() => setShowProfile(true)}
          style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'transparent', border: 'none', padding: 0, color: 'var(--sf-text-primary)', textAlign: 'left' }}
        >
          <BrandLogo size={38} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.portalAdmin}</div>
            <div style={{ fontSize: 11, color: 'var(--sf-text-muted)' }}>{session.name} ({session.id})</div>
          </div>
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="sf-btn"
            onClick={() => window.open('#/student', '_blank')}
            style={{ padding: '7px 12px', borderRadius: 999, border: '1px solid var(--sf-border)', background: 'var(--sf-surface-pill)', color: 'var(--sf-text-primary)', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}
          >
            <ExternalLink size={13} color="var(--sf-brand)" /> #/student
          </button>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            style={{ width: 34, height: 34, borderRadius: 999, border: '1px solid var(--sf-border)', background: 'var(--sf-surface-pill)', color: 'var(--sf-text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {theme === 'dark' ? <Sun size={15} color="#FBBF24" /> : <Moon size={15} color="#0F172A" />}
          </button>
        </div>
      </header>

      {/* KPI Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px, 1fr))', gap: 12, marginBottom: 18 }}>
        {[
          { label: t.adminKpiPending, val: pendingCount, color: '#F59E0B' },
          { label: t.adminKpiHigh, val: highRiskCount, color: '#F87171' },
          { label: t.adminKpiEscalated, val: escalatedCount, color: '#EF4444' },
          { label: t.adminKpiPoints, val: pointsIssued, color: '#10B981' }
        ].map((k) => (
          <div key={k.label} className="sf-glass-card" style={{ padding: 16, borderRadius: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--sf-text-muted)' }}>{k.label}</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: k.color, marginTop: 4 }}>{k.val}</div>
          </div>
        ))}
      </div>

      {/* Live Ticket Queue */}
      <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.adminQueueTitle}</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
        {store.reports.map((rpt) => (
          <div key={rpt.id} className="sf-glass-card" style={{ padding: 16, borderRadius: 22 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 8 }}>
              <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--sf-text-primary)' }}>
                {rpt.id} — {getLocalizedText(rpt.title, lang)}
              </div>
              <SlaCountdown createdAt={rpt.createdAt} status={rpt.status} t={t} />
            </div>
            <div style={{ fontSize: 13, color: 'var(--sf-text-secondary)', marginBottom: 8 }}>
              {getLocalizedText(rpt.description, lang)}
            </div>
            <div style={{ fontSize: 12, color: 'var(--sf-text-muted)', marginBottom: 12 }}>
              {rpt.zoneLabel} • {t[categoryToKey(rpt.category)]} • {t.reportedBy}: {rpt.reporterName} ({rpt.reporterId}) • 👍 {rpt.upvotes.length}
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
              {rpt.status === 'PENDING' && (
                <button
                  type="button"
                  className="sf-btn"
                  onClick={() => handleAcceptOtw(rpt)}
                  style={{ padding: '8px 12px', borderRadius: 12, border: 'none', background: '#0EA5E9', color: '#FFFFFF', fontSize: 12, fontWeight: 700 }}
                >
                  {t.acceptOtwBtn}
                </button>
              )}
              <button
                type="button"
                className="sf-btn"
                disabled={rpt.verified}
                onClick={() => handleValidPoints(rpt)}
                style={{
                  padding: '8px 12px',
                  borderRadius: 12,
                  border: 'none',
                  background: rpt.verified ? 'rgba(16,185,129,0.2)' : 'var(--sf-brand)',
                  color: rpt.verified ? '#10B981' : '#FFFFFF',
                  fontSize: 12,
                  fontWeight: 800,
                  cursor: rpt.verified ? 'default' : 'pointer'
                }}
              >
                {rpt.verified ? t.verifiedBadge : t.validPtsBtn}
              </button>
              {rpt.status !== 'SOLVED' && (
                <>
                  <input
                    className="sf-input"
                    style={{ flex: 1, minWidth: 160, padding: '7px 10px', fontSize: 12 }}
                    placeholder={t.solveNotePlaceholder}
                    value={solveNotes[rpt.id] || ''}
                    onChange={(e) => setSolveNotes((prev) => ({ ...prev, [rpt.id]: e.target.value }))}
                  />
                  <button
                    type="button"
                    className="sf-btn"
                    onClick={() => handleSolve(rpt)}
                    style={{ padding: '8px 12px', borderRadius: 12, border: 'none', background: '#10B981', color: '#FFFFFF', fontSize: 12, fontWeight: 700 }}
                  >
                    {t.markSolvedBtn}
                  </button>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Notice Manager */}
      <div className="sf-glass-card" style={{ padding: 18, borderRadius: 24 }}>
        <h2 style={{ margin: '0 0 12px', fontSize: 16, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.noticeManagerTitle}</h2>
        <form onSubmit={handleSaveNotice} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: 8 }}>
            <select className="sf-input" value={nSeverity} onChange={(e) => setNSeverity(e.target.value)}>
              <option value="HIGH">{t.severityHigh}</option>
              <option value="ADVISORY">{t.severityAdvisory}</option>
              <option value="INFO">{t.severityInfo}</option>
            </select>
            <input className="sf-input" placeholder={t.noticeTitlePh} value={nTitle} onChange={(e) => setNTitle(e.target.value)} required />
          </div>
          <textarea className="sf-input" rows={2} placeholder={t.noticeMsgPh} value={nMessage} onChange={(e) => setNMessage(e.target.value)} required />
          <div style={{ display: 'flex', gap: 8 }}>
            <button
              type="submit"
              className="sf-btn"
              style={{ padding: '10px 16px', borderRadius: 12, border: 'none', background: 'var(--sf-brand)', color: '#FFFFFF', fontSize: 13, fontWeight: 800 }}
            >
              {editId ? t.updateNoticeBtn : t.addNoticeBtn}
            </button>
            {editId && (
              <button
                type="button"
                className="sf-btn"
                onClick={() => { setEditId(null); setNTitle(''); setNMessage(''); }}
                style={{ padding: '10px 16px', borderRadius: 12, border: '1px solid var(--sf-border)', background: 'var(--sf-surface-pill)', color: 'var(--sf-text-primary)', fontSize: 13, fontWeight: 700 }}
              >
                {t.cancelEditBtn}
              </button>
            )}
          </div>
        </form>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {store.notices.map((n) => (
            <div key={n.id} style={{ padding: 12, borderRadius: 14, background: 'var(--sf-surface-pill)', border: '1px solid var(--sf-border)', display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontSize: 13, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{getLocalizedText(n.title, lang)}</div>
                <div style={{ fontSize: 12, color: 'var(--sf-text-secondary)', marginTop: 3 }}>{getLocalizedText(n.message, lang)}</div>
              </div>
              <div style={{ display: 'flex', gap: 6, flexShrink: 0 }}>
                <button
                  type="button"
                  className="sf-btn"
                  onClick={() => {
                    setEditId(n.id);
                    setNSeverity(n.severity);
                    setNTitle(getLocalizedText(n.title, lang));
                    setNMessage(getLocalizedText(n.message, lang));
                  }}
                  style={{ width: 30, height: 30, borderRadius: 9, border: '1px solid var(--sf-border)', background: 'var(--sf-input-bg)', color: 'var(--sf-text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Edit3 size={14} />
                </button>
                <button
                  type="button"
                  className="sf-btn"
                  onClick={() => handleDeleteNotice(n.id)}
                  style={{ width: 30, height: 30, borderRadius: 9, border: '1px solid rgba(239,68,68,0.35)', background: 'rgba(239,68,68,0.12)', color: '#F87171', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {showProfile && (
        <ProfileModal
          session={session}
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          t={t}
          onLogout={onLogout}
          onClose={() => setShowProfile(false)}
        />
      )}
    </div>
  );
}

// ============================================================================
// SUPPLIER PORTAL (#/supplier)
// ============================================================================
function SupplierPortal({ session, store, updateStore, theme, setTheme, lang, setLang, t, onLogout, setModalOpen }) {
  const [showProfile, setShowProfile] = useState(false);
  const [searchCode, setSearchCode] = useState('');
  const [feedback, setFeedback] = useState(null);
  const [tab, setTab] = useState('all');

  useEffect(() => {
    setModalOpen(showProfile);
  }, [showProfile, setModalOpen]);

  const pending = store.vouchers.filter((v) => v.status === 'PENDING');
  const redeemed = store.vouchers.filter((v) => v.status === 'REDEEMED');
  const totalPtsCleared = redeemed.reduce((sum, v) => sum + v.cost, 0);

  const visibleVouchers = store.vouchers.filter((v) => {
    if (tab === 'pending') return v.status === 'PENDING';
    if (tab === 'redeemed') return v.status === 'REDEEMED';
    return true;
  });

  const redeemByCode = (rawCode) => {
    const code = rawCode.trim().toUpperCase();
    const target = store.vouchers.find((v) => v.code.toUpperCase() === code);
    if (!target) {
      setFeedback({ ok: false, msg: t.supNotFound });
      return;
    }
    if (target.status === 'REDEEMED') {
      setFeedback({ ok: false, msg: t.supAlreadyRedeemed });
      return;
    }
    const now = Date.now();
    updateStore((prev) => ({
      ...prev,
      vouchers: prev.vouchers.map((v) =>
        v.code === target.code ? { ...v, status: 'REDEEMED', redeemedAt: now, redeemedBy: session.id } : v
      ),
      notifications: [
        {
          id: `NTF-${now}`,
          targetStudentId: target.studentId,
          read: false,
          createdAt: now,
          text: {
            en: `Voucher ${target.code} has been redeemed at ${session.name}.`,
            ms: `Baucar ${target.code} telah ditebus di ${session.name}.`,
            zh: `礼券 ${target.code} 已在 ${session.name} 成功核销。`
          }
        },
        ...prev.notifications
      ]
    }));
    setFeedback({ ok: true, msg: `${t.supSuccess} (${target.code})` });
    setSearchCode('');
  };

  return (
    <div style={{ maxWidth: 920, margin: '0 auto', padding: '14px 16px 60px', position: 'relative', zIndex: 1 }}>
      <header className="sf-glass-card" style={{ padding: '12px 16px', borderRadius: 24, marginBottom: 16, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <button
          type="button"
          className="sf-btn"
          onClick={() => setShowProfile(true)}
          style={{ display: 'flex', alignItems: 'center', gap: 10, background: 'transparent', border: 'none', padding: 0, color: 'var(--sf-text-primary)', textAlign: 'left' }}
        >
          <BrandLogo size={38} />
          <div>
            <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--sf-text-primary)' }}>{t.portalSupplier}</div>
            <div style={{ fontSize: 11, color: 'var(--sf-text-muted)' }}>{session.name} ({session.id})</div>
          </div>
        </button>
        <div style={{ display: 'flex', gap: 8 }}>
          <button
            type="button"
            className="sf-btn"
            onClick={() => window.open('#/student', '_blank')}
            style={{ padding: '7px 12px', borderRadius: 999, border: '1px solid var(--sf-border)', background: 'var(--sf-surface-pill)', color: 'var(--sf-text-primary)', fontSize: 12, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 5 }}
          >
            <ExternalLink size={13} color="var(--sf-brand)" /> #/student
          </button>
          <button
            type="button"
            className="sf-btn"
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            style={{ width: 34, height: 34, borderRadius: 999, border: '1px solid var(--sf-border)', background: 'var(--sf-surface-pill)', color: 'var(--sf-text-primary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
          >
            {theme === 'dark' ? <Sun size={15} color="#FBBF24" /> : <Moon size={15} color="#0F172A" />}
          </button>
        </div>
      </header>

      {/* KPI Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 12, marginBottom: 18 }}>
        {[
          { label: t.supKpiPending, val: pending.length, color: '#F59E0B' },
          { label: t.supKpiRedeemed, val: redeemed.length, color: '#10B981' },
          { label: t.supKpiPts, val: totalPtsCleared, color: '#38BDF8' }
        ].map((k) => (
          <div key={k.label} className="sf-glass-card" style={{ padding: 16, borderRadius: 20 }}>
            <div style={{ fontSize: 12, fontWeight: 700, color: 'var(--sf-text-muted)' }}>{k.label}</div>
            <div style={{ fontSize: 28, fontWeight: 900, color: k.color, marginTop: 4 }}>{k.val}</div>
          </div>
        ))}
      </div>

      {/* Search & Redeem Box */}
      <div className="sf-glass-card" style={{ padding: 18, borderRadius: 24, marginBottom: 18 }}>
        <div style={{ fontSize: 15, fontWeight: 800, color: 'var(--sf-text-primary)', marginBottom: 10 }}>{t.supSearchTitle}</div>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <input
            className="sf-input"
            style={{ flex: 1, minWidth: 200 }}
            placeholder={t.supSearchPh}
            value={searchCode}
            onChange={(e) => setSearchCode(e.target.value)}
          />
          <button
            type="button"
            className="sf-btn"
            onClick={() => redeemByCode(searchCode)}
            style={{ padding: '10px 18px', borderRadius: 14, border: 'none', background: 'var(--sf-brand)', color: '#FFFFFF', fontSize: 13, fontWeight: 800 }}
          >
            {t.verifyRedeemBtn}
          </button>
        </div>
        {feedback && (
          <div
            style={{
              marginTop: 10,
              padding: '9px 12px',
              borderRadius: 12,
              background: feedback.ok ? 'rgba(16,185,129,0.14)' : 'rgba(239,68,68,0.14)',
              border: feedback.ok ? '1px solid rgba(16,185,129,0.35)' : '1px solid rgba(239,68,68,0.35)',
              color: feedback.ok ? '#10B981' : '#F87171',
              fontSize: 12,
              fontWeight: 700
            }}
          >
            {feedback.msg}
          </div>
        )}
      </div>

      {/* Filter Tabs */}
      <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
        {[
          { id: 'all', label: t.supTabAll },
          { id: 'pending', label: t.supTabPending },
          { id: 'redeemed', label: t.supTabRedeemed }
        ].map((item) => (
          <button
            key={item.id}
            type="button"
            className="sf-btn"
            onClick={() => setTab(item.id)}
            style={{
              padding: '7px 14px',
              borderRadius: 999,
              border: tab === item.id ? '1px solid var(--sf-brand)' : '1px solid var(--sf-border)',
              background: tab === item.id ? 'var(--sf-brand)' : 'var(--sf-surface-pill)',
              color: tab === item.id ? '#FFFFFF' : 'var(--sf-text-primary)',
              fontSize: 12,
              fontWeight: 700
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {visibleVouchers.map((v) => {
          const rwd = REWARDS.find((r) => r.id === v.rewardId);
          const isRedeemed = v.status === 'REDEEMED';
          return (
            <div key={v.code} className="sf-glass-card" style={{ padding: 14, borderRadius: 20, display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
              <div>
                <div style={{ fontSize: 15, fontWeight: 900, color: 'var(--sf-brand-text)' }}>{v.code}</div>
                <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--sf-text-primary)' }}>
                  {rwd ? t[rwd.titleKey] : v.rewardId} • {v.cost} {t.oshPointsUnit}
                </div>
                <div style={{ fontSize: 11, color: 'var(--sf-text-muted)' }}>
                  {v.studentName} ({v.studentId})
                </div>
              </div>
              {isRedeemed ? (
                <span style={{ fontSize: 11, fontWeight: 800, padding: '5px 12px', borderRadius: 999, background: 'rgba(16,185,129,0.16)', color: '#10B981' }}>
                  {t.voucherRedeemed}
                </span>
              ) : (
                <button
                  type="button"
                  className="sf-btn"
                  onClick={() => redeemByCode(v.code)}
                  style={{ padding: '9px 14px', borderRadius: 12, border: 'none', background: '#10B981', color: '#FFFFFF', fontSize: 12, fontWeight: 800 }}
                >
                  {t.verifyRedeemBtn}
                </button>
              )}
            </div>
          );
        })}
      </div>

      {showProfile && (
        <ProfileModal
          session={session}
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          t={t}
          onLogout={onLogout}
          onClose={() => setShowProfile(false)}
        />
      )}
    </div>
  );
}

// ============================================================================
// MAIN APP (Hash Routing + Shared Store + Zero-Dark-Prefix Theme Engine)
// ============================================================================
export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'light' || saved === 'dark') return saved;
    } catch (e) {}
    return 'dark'; // Default Obsidian Liquid Glass
  });

  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY);
      if (saved === 'en' || saved === 'ms' || saved === 'zh') return saved;
    } catch (e) {}
    return 'en';
  });

  const [portal, setPortal] = useState(() => {
    if (!window.location.hash) window.location.hash = '#/student';
    return getHashPortal();
  });

  const [store, setStore] = useState(loadStore);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const channelRef = useRef(null);

  const [sessions, setSessions] = useState(() => {
    const out = { student: null, admin: null, supplier: null };
    Object.keys(SESSION_KEYS).forEach((k) => {
      try {
        const raw = sessionStorage.getItem(SESSION_KEYS[k]);
        if (raw) out[k] = JSON.parse(raw);
      } catch (e) {}
    });
    return out;
  });

  const [perms, setPerms] = useState({
    camera: 'prompt',
    location: 'prompt',
    microphone: 'prompt',
    notifications: 'prompt',
    photos: 'restricted',
    phone: 'restricted',
    nearby: 'prompt',
    sms: 'restricted'
  });

  // Sync theme to localStorage & <html>
  useEffect(() => {
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
    document.documentElement.setAttribute('data-sf-theme', theme);
    document.documentElement.style.colorScheme = theme;
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch (e) {}
  }, [lang]);

  // Hash routing listener
  useEffect(() => {
    const onHash = () => setPortal(getHashPortal());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  // Cross-window live store sync (BroadcastChannel + storage event)
  useEffect(() => {
    let bc = null;
    if (typeof BroadcastChannel !== 'undefined') {
      bc = new BroadcastChannel(SYNC_CHANNEL);
      channelRef.current = bc;
      bc.onmessage = (ev) => {
        if (ev.data && ev.data.type === 'STORE_SYNC') {
          setStore(ev.data.payload);
        }
      };
    }
    const onStorage = (ev) => {
      if (ev.key === STORE_KEY && ev.newValue) {
        try {
          setStore(JSON.parse(ev.newValue));
        } catch (e) {}
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.removeEventListener('storage', onStorage);
      if (bc) bc.close();
    };
  }, []);

  const updateStore = useCallback((updater) => {
    setStore((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(next));
      } catch (e) {}
      if (channelRef.current) {
        try {
          channelRef.current.postMessage({ type: 'STORE_SYNC', payload: next });
        } catch (e) {}
      }
      return next;
    });
  }, []);

  // Real browser permission audit
  const refreshPerms = useCallback(async () => {
    const next = {
      camera: 'prompt',
      location: 'prompt',
      microphone: 'prompt',
      notifications: typeof Notification !== 'undefined' ? (Notification.permission === 'default' ? 'prompt' : Notification.permission) : 'restricted',
      photos: 'restricted',
      phone: 'restricted',
      nearby: navigator.bluetooth ? 'prompt' : 'restricted',
      sms: 'restricted'
    };

    if (navigator.permissions && navigator.permissions.query) {
      for (const name of ['camera', 'microphone', 'geolocation']) {
        try {
          const status = await navigator.permissions.query({ name });
          const key = name === 'geolocation' ? 'location' : name;
          next[key] = status.state;
          status.onchange = () => {
            setPerms((p) => ({ ...p, [key]: status.state }));
          };
        } catch (e) {}
      }
    }
    setPerms(next);
  }, []);

  useEffect(() => {
    refreshPerms();
  }, [refreshPerms]);

  const handleRequestPerm = async (key) => {
    try {
      if (key === 'camera' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const s = await navigator.mediaDevices.getUserMedia({ video: true });
        s.getTracks().forEach((tr) => tr.stop());
        setPerms((p) => ({ ...p, camera: 'granted' }));
      } else if (key === 'microphone' && navigator.mediaDevices && navigator.mediaDevices.getUserMedia) {
        const s = await navigator.mediaDevices.getUserMedia({ audio: true });
        s.getTracks().forEach((tr) => tr.stop());
        setPerms((p) => ({ ...p, microphone: 'granted' }));
      } else if (key === 'location' && navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
          () => setPerms((p) => ({ ...p, location: 'granted' })),
          () => setPerms((p) => ({ ...p, location: 'denied' }))
        );
      } else if (key === 'notifications' && typeof Notification !== 'undefined') {
        const res = await Notification.requestPermission();
        setPerms((p) => ({ ...p, notifications: res === 'default' ? 'prompt' : res }));
      } else if (key === 'nearby' && navigator.bluetooth && navigator.bluetooth.requestDevice) {
        await navigator.bluetooth.requestDevice({ acceptAllDevices: true });
        setPerms((p) => ({ ...p, nearby: 'granted' }));
      }
    } catch (e) {
      refreshPerms();
    }
  };

  const handleSwitchPortal = (nextPortal) => {
    window.location.hash = `#/${nextPortal}`;
    setPortal(nextPortal);
  };

  const handleLoginSuccess = (account) => {
    setLoading(true);
    try {
      sessionStorage.setItem(SESSION_KEYS[portal], JSON.stringify(account));
    } catch (e) {}
    setSessions((prev) => ({ ...prev, [portal]: account }));
    setTimeout(() => setLoading(false), 550);
  };

  const handleLogout = () => {
    try {
      sessionStorage.removeItem(SESSION_KEYS[portal]);
    } catch (e) {}
    setSessions((prev) => ({ ...prev, [portal]: null }));
    setModalOpen(false);
  };

  const t = I18N[lang] || I18N.en;
  const activeSession = sessions[portal];

  return (
    <div
      data-sf-theme={theme}
      data-modal-open={modalOpen ? 'true' : 'false'}
      style={{
        minHeight: '100vh',
        background: 'var(--sf-bg)',
        color: 'var(--sf-text-primary)',
        position: 'relative',
        overflowX: 'hidden'
      }}
    >
      {/* Semantic Theme CSS Custom Properties (ZERO Tailwind dark: classes!) */}
      <style>{`
        [data-sf-theme="dark"] {
          color-scheme: dark;
          --sf-bg: #090A0F;
          --sf-orb-1: rgba(255, 77, 26, 0.24);
          --sf-orb-2: rgba(56, 189, 248, 0.16);
          --sf-surface: rgba(20, 22, 30, 0.86);
          --sf-surface-elevated: rgba(28, 31, 42, 0.94);
          --sf-surface-pill: rgba(255, 255, 255, 0.08);
          --sf-surface-pill-hover: rgba(255, 255, 255, 0.14);
          --sf-input-bg: rgba(11, 13, 19, 0.90);
          --sf-modal-bg: #151720;
          --sf-border: rgba(255, 255, 255, 0.14);
          --sf-border-strong: rgba(255, 255, 255, 0.24);
          --sf-text-primary: #F8FAFC;
          --sf-text-secondary: #CBD5E1;
          --sf-text-muted: #94A3B8;
          --sf-brand: #FF4D1A;
          --sf-brand-hover: #FF6233;
          --sf-brand-soft: rgba(255, 77, 26, 0.18);
          --sf-brand-text: #FF8562;
          --sf-dock-bg: rgba(18, 20, 28, 0.88);
          --sf-scrim: rgba(4, 5, 8, 0.72);
          --sf-shadow: 0 20px 50px rgba(0, 0, 0, 0.55);
          --sf-specular: inset 0 1px 0 rgba(255, 255, 255, 0.18);
        }

        [data-sf-theme="light"] {
          color-scheme: light;
          --sf-bg: #EDF1F7;
          --sf-orb-1: rgba(255, 77, 26, 0.16);
          --sf-orb-2: rgba(14, 165, 233, 0.16);
          --sf-surface: rgba(255, 255, 255, 0.88);
          --sf-surface-elevated: rgba(255, 255, 255, 0.96);
          --sf-surface-pill: rgba(15, 23, 42, 0.06);
          --sf-surface-pill-hover: rgba(15, 23, 42, 0.11);
          --sf-input-bg: #F8FAFC;
          --sf-modal-bg: #FFFFFF;
          --sf-border: rgba(15, 23, 42, 0.14);
          --sf-border-strong: rgba(15, 23, 42, 0.24);
          --sf-text-primary: #0F172A;
          --sf-text-secondary: #334155;
          --sf-text-muted: #475569;
          --sf-brand: #FF4D1A;
          --sf-brand-hover: #E54112;
          --sf-brand-soft: rgba(255, 77, 26, 0.12);
          --sf-brand-text: #C8340A;
          --sf-dock-bg: rgba(255, 255, 255, 0.90);
          --sf-scrim: rgba(15, 23, 42, 0.52);
          --sf-shadow: 0 18px 44px rgba(15, 23, 42, 0.10);
          --sf-specular: inset 0 1px 0 rgba(255, 255, 255, 0.95);
        }

        html, body {
          margin: 0;
          padding: 0;
          background: var(--sf-bg);
          color: var(--sf-text-primary);
          font-family: -apple-system, BlinkMacSystemFont, "SF Pro Display", "SF Pro Text", "Inter", system-ui, sans-serif;
          -webkit-font-smoothing: antialiased;
        }

        * { box-sizing: border-box; }

        .sf-glass-card {
          background: var(--sf-surface);
          backdrop-filter: blur(22px) saturate(165%);
          -webkit-backdrop-filter: blur(22px) saturate(165%);
          border: 1px solid var(--sf-border);
          box-shadow: var(--sf-shadow), var(--sf-specular);
          color: var(--sf-text-primary);
        }

        [data-modal-open="true"] .sf-orb {
          animation-play-state: paused !important;
        }

        [data-modal-open="true"] .sf-glass-card {
          backdrop-filter: none !important;
          -webkit-backdrop-filter: none !important;
          background: var(--sf-surface-elevated) !important;
        }

        .sf-scrim {
          position: fixed;
          inset: 0;
          z-index: 9000;
          background: var(--sf-scrim);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          transform: translate3d(0, 0, 0);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 16px;
        }

        .sf-modal-sheet {
          background: var(--sf-modal-bg);
          border: 1px solid var(--sf-border-strong);
          color: var(--sf-text-primary);
          border-radius: 28px;
          box-shadow: var(--sf-shadow);
        }

        .sf-input {
          width: 100%;
          padding: 11px 14px;
          border-radius: 14px;
          border: 1px solid var(--sf-border);
          background: var(--sf-input-bg);
          color: var(--sf-text-primary);
          font-size: 14px;
          font-family: inherit;
          outline: none;
        }

        .sf-input::placeholder {
          color: var(--sf-text-muted) !important;
          opacity: 1;
        }

        .sf-input:focus {
          border-color: var(--sf-brand);
        }

        .sf-btn {
          font-family: inherit;
          cursor: pointer;
          transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1), background-color 180ms ease;
        }

        .sf-btn:active {
          transform: scale(0.96);
        }

        @media (hover: hover) and (pointer: fine) {
          .sf-card-clickable:hover {
            transform: translateY(-2px);
            border-color: var(--sf-border-strong);
          }
        }

        @keyframes sfOrbDrift {
          0%, 100% { transform: translate3d(0, 0, 0); }
          50% { transform: translate3d(24px, -18px, 0); }
        }

        .sf-orb {
          position: fixed;
          border-radius: 999px;
          filter: blur(80px);
          pointer-events: none;
          z-index: 0;
          animation: sfOrbDrift 14s ease-in-out infinite;
        }

        @keyframes sfShimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        .sf-skeleton {
          background: linear-gradient(90deg, var(--sf-surface-pill) 25%, var(--sf-surface-pill-hover) 50%, var(--sf-surface-pill) 75%);
          background-size: 200% 100%;
          animation: sfShimmer 1.4s ease-in-out infinite;
        }
      `}</style>

      {/* Ambient Liquid Glass Light Orbs */}
      <div className="sf-orb" style={{ width: 380, height: 380, top: -90, left: -80, background: 'var(--sf-orb-1)' }} />
      <div className="sf-orb" style={{ width: 360, height: 360, bottom: -80, right: -80, background: 'var(--sf-orb-2)', animationDelay: '-6s' }} />

      {!activeSession ? (
        <LoginPortal
          portal={portal}
          onSwitchPortal={handleSwitchPortal}
          onLoginSuccess={handleLoginSuccess}
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          t={t}
        />
      ) : loading ? (
        <SkeletonScreen />
      ) : portal === 'admin' ? (
        <AdminPortal
          session={activeSession}
          store={store}
          updateStore={updateStore}
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          t={t}
          onLogout={handleLogout}
          setModalOpen={setModalOpen}
        />
      ) : portal === 'supplier' ? (
        <SupplierPortal
          session={activeSession}
          store={store}
          updateStore={updateStore}
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          t={t}
          onLogout={handleLogout}
          setModalOpen={setModalOpen}
        />
      ) : (
        <StudentPortal
          session={activeSession}
          store={store}
          updateStore={updateStore}
          theme={theme}
          setTheme={setTheme}
          lang={lang}
          setLang={setLang}
          t={t}
          perms={perms}
          onRequestPerm={handleRequestPerm}
          onRefreshPerms={refreshPerms}
          onLogout={handleLogout}
          setModalOpen={setModalOpen}
        />
      )}
    </div>
  );
}
