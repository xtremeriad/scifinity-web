# SCIFINITY — Phase 6.2 Read-Only Favicon & Social-Preview Asset Inspection

**Date:** `2026-12-06`  
**Workspace:** `D:\SCIFINITY Website - Local Folder`  
**Mode:** **STRICT READ-ONLY INSPECTION — ZERO FILES MODIFIED OR GENERATED**  
**Confirmed Canonical Domain:** `https://scifinity.vercel.app`

---

## 1. Inspection Scope & Read-Only Confirmation

- Inspected all `9` image files in `public/assets/` (no other asset directories exist under `public/`).
- Verified binary headers (format, pixel dimensions, alpha channel), exact byte sizes, SHA-256 hashes, and visual composition (`scifinity-logo-web.webp`, `scifinity-logo-dark-web.webp`, `founder-web.jpg`).
- Zero files were modified, renamed, converted, compressed, or generated; zero Git operations or deployments occurred.

---

## 2. Complete `public/assets/` Inventory Table

| Filename (`public/assets/*`) | Format | Dimensions | Size (Bytes) | Alpha? | Ratio | Background / Visual |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| `scifinity-logo.png` *(Master `DEC-003`)* | PNG (RGB) | `4800×4800` | `20,738,057` | No | `1:1` | Solid white background; full wordmark + tagline |
| `scifinity-logo-web.webp` | WebP (`VP8L`) | `1200×1200` | `80,916` | Yes | `1:1` | Transparent; black wordmark + gold accents + tagline |
| `scifinity-logo-dark-web.webp` | WebP (`VP8L`) | `1200×1200` | `106,132` | Yes | `1:1` | Transparent; white wordmark + gold accents + tagline |
| `founder-web.jpg` | JPEG | `1200×1500` | `90,948` | No | `4:5` (`0.8`) | Solid blue background; founder portrait |
| `founder-signature-transparent-candidate-v2.png` | PNG (RGBA) | `1200×320` | `104,131` | Yes | `3.75:1` | Transparent; handwritten signature |
| `founder-signature-transparent-candidate.png` | PNG (RGBA) | `1200×320` | `138,490` | Yes | `3.75:1` | Transparent; superseded V1 signature |
| `founder-signature.png` | PNG (RGB) | `1200×320` | `223,182` | No | `3.75:1` | Light/white background; superseded signature |
| `scifinity-social-qr.png` | PNG (RGBA) | `1024×1024` | `80,227` | Yes | `1:1` | QR code |
| `adyanta-social-qr.png` | PNG (RGBA) | `1024×1024` | `314,595` | Yes | `1:1` | Adyanta QR code |

---

## 3. Favicon Candidate Comparison

| Candidate | 16×16 / 32×32 / 48×48 Legibility | Light & Dark Tab Contrast | Square (`1:1`)? | Format Compatibility | Verdict |
| :--- | :--- | :--- | :---: | :--- | :--- |
| **`scifinity-logo-web.webp`** | **Poor at 16–32px:** Wide `"SCIFINITY"` wordmark + `"WHERE INGENUITY MEETS CURIOSITY."` tagline shrinks too small to read clearly. | Good on light tabs; **poor on dark tabs** (black text blends into dark tab bar). | Yes (`1200×1200`) | WebP supported in modern Chromium/Firefox/Safari 14+; not `.ico`/`.png`. | **Strongest existing interim candidate** |
| `scifinity-logo-dark-web.webp` | Same small-scale text issue. | Good on dark tabs; **invisible on light tabs** (white text). | Yes (`1200×1200`) | WebP | Unsuitable (fails light mode) |
| `scifinity-logo.png` | Same small-scale text issue. | Opaque white square; **20.74 MB** size is completely unusable for a favicon. | Yes (`4800×4800`) | PNG | **Unsuitable** (`20.74 MB` + protected `DEC-003`) |
| `founder-web.jpg` / QRs / Signatures | Not brand icons; portrait/rectangular/QR. | N/A | Portrait / `3.75:1` / QR | JPEG / PNG | **Unsuitable** |

---

## 4. Social-Preview (`og:image`) Candidate Comparison

| Candidate | `1200×630` (`1.91:1`) Fit | Brand & Preview Readability | Format & File Size | Verdict |
| :--- | :--- | :--- | :--- | :--- |
| **`scifinity-logo-web.webp`** | **Mismatch (`1:1` vs `1.91:1`):** Landscape cards crop top/bottom or add sidebars; transparent black text **disappears on dark-mode share sheets**. | Brand wordmark visible on light surfaces, but not sized for `1.91:1` cards. | WebP (`80.9` KB) — weaker compatibility on some older OG scrapers (JPEG/PNG preferred). | **Least-bad existing interim brand asset, with major limitations** |
| `scifinity-logo-dark-web.webp` | Same `1:1` mismatch + **invisible on light share cards**. | Invisible on white/light cards. | WebP (`106.1` KB) | Unsuitable |
| `founder-web.jpg` | **Mismatch (`4:5` portrait vs `1.91:1` landscape):** Aggressive top/bottom crop; lacks SCIFINITY brand/logo context for non-founder pages. | Portrait only. | JPEG (`90.9` KB) — good format/size. | Unsuitable as sitewide OG image |
| `scifinity-logo.png` | `1:1` mismatch. | Clear on white background, but **`20.74 MB` exceeds platform `5–8 MB` OG limits** and would be rejected/timed out. | PNG (`20,738,057` B) | **Unsuitable** |

---

## 5. Recommendations & Dedicated Asset Assessment

1. **Recommended Existing Favicon Candidate:** `public/assets/scifinity-logo-web.webp` (`80,916` B) is the strongest **existing** asset if an interim `<link rel="icon" type="image/webp" href="/assets/scifinity-logo-web.webp">` is desired without creating new files. **Limitation:** wordmark + tagline is too detailed at `16×16`/`32×32`, black text has low contrast on dark browser tabs, and `.ico`/`.png` has broader legacy support.
2. **Recommended Existing Social-Preview Candidate:** **No existing asset is truly suitable for production `og:image`.** `scifinity-logo-web.webp` is the only lightweight (`80.9` KB) brand-bearing existing option, but its `1:1` ratio, transparent background (black text on dark cards), and WebP format create real social-preview limitations.
3. **Dedicated Asset Recommendation:** **Yes — dedicated assets are strongly preferable:**
   - A dedicated **`1200×630` PNG or JPEG** Open Graph image (`< 300` KB, opaque branded background with SCIFINITY logo + tagline).
   - A dedicated compact square **favicon** (`favicon.png` / `favicon.ico` / `apple-touch-icon.png`) without small tagline text.

---

## 6. SHA-256 Hashes (Protected Master Logo & Key Candidates)

| Asset | SHA-256 Hash |
| :--- | :--- |
| `public/assets/scifinity-logo.png` *(Protected Master — Byte-Identical)* | `BDD8284A3F87C151E5AC8CA1613CA5CFCCBADF9A81B60E4CDD8213ED0B81F0D7` |
| `public/assets/scifinity-logo-web.webp` | `03BD3B217949CE9D5509259D8F891F91C3ACE3E08FF789DAC532CBB9E1A9D310` |
| `public/assets/scifinity-logo-dark-web.webp` | `82627C83AFF8D6FD2EFF78F94628F9E1A6429EF40398E8DDA7DD2026A9B745AE` |
| `public/assets/founder-web.jpg` | `D74511A234E8C1E1158294042CBA18F3D05BA1F5F52165E3BD5850A6D2EA83E3` |

---

## 7. Read-Only & Cleanliness Confirmation

Zero application, configuration, asset, or dependency files were modified or generated, `public/assets/scifinity-logo.png` remains byte-identical, and no Git operations or deployments occurred.
