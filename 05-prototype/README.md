# Snap & Fix UMT — Interactive Prototype

Interactive campus safety & hazard reporting web prototype for PKKPU UMT (CSF3134).

## Live Preview
- **PlayCode Live Link:** [TEMPEL LINK PUBLISH PLAYCODE DI SINI]

## Portals (Hash Routing)
Append the route below to the live URL (changes sync across open tabs on the same browser):
- Student Portal: `/#/student`
- Admin Console: `/#/admin`
- Supplier Portal: `/#/supplier`

## Demo Accounts
| Portal | ID | Email | Password |
| :--- | :--- | :--- | :--- |
| Student | `S88617` | `s88617@ocean.umt.edu.my` | `UMT@2026` |
| Student | `S89102` | `s89102@ocean.umt.edu.my` | `UMT@2026` |
| Admin | `OSH-04` | `osh04@umt.edu.my` | `PKKPU@2026` |
| Supplier | `VND-KAF01` | `kafeteria@umt.edu.my` | `KAF@2026` |

## Key Features
- Dark Obsidian & Light Glass theme switcher (semantic CSS variables)
- Full EN / MS / ZH language switching
- Interactive UMT Campus Risk Radar (pan & zoom) with SLA countdown
- Geo-fenced live camera reporting with 2-hour duplicate check (gallery disabled)
- 1.2s press-and-hold 24/7 SOS call screen
- 8-Permission Hardware Audit modal
- OSH Points Wallet, rewards catalogue, QR vouchers, and live Admin/Supplier workflows

## Notes
- Authentication 2FA OTP (6-digit, 5-minute timer) is simulated client-side.
- Data is stored locally in the browser (`localStorage` key: `snapfix_umt_shared_store_v7`) and synced across open windows via `BroadcastChannel` (`snapfix_umt_sync_v7`) and the `storage` event.
```[span_2](start_span)[span_2](end_span)

### 5. Buka Pull Request
Setelah keempat langkah di atas ter-commit, balik ke halaman utama repo → ketuk banner **`Compare & pull request`** (`feat/snapfix-prototype` → `main`), pakai judul **`feat: add Snap & Fix UMT prototype and live preview link`**, lalu ketuk **`Create pull request`**.

Pastikan nanti isi folder `05-prototype/` punya struktur `index.html`, `package.json`, `README.md`, dan `src/` (`App.jsx`, `index.jsx`, `styles.css`). Kabari kalau sudah muncul banner PR atau ada file yang kelewat!
