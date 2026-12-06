# 06 — Wave 3 Owner Decision Register

**Date:** 2026-12-06  
**Status:** **OPEN — Awaiting Owner Decisions Before Wave 3 Implementation**

---

## Unresolved Owner Decisions Required Prior to Wave 3 Implementation

| ID | Topic | Context & Current State | Options for Owner Decision | Default Recommendation |
| :---: | :--- | :--- | :--- | :--- |
| **W3-D1** | **Founder Portrait on `/founder` (`founder-web.jpg` vs. Editorial Placeholder)** | `FounderPage.ts` currently displays `/assets/founder-web.jpg` (passport-style blue backdrop). Phase 4.0 noted `P4-D3` (authentic 4-shot photography supply) and suggested a `4:5` editorial portrait slot. | **Option A:** Keep `/assets/founder-web.jpg` inside the clean `4:5` editorial frame until a new authentic photograph is supplied.<br>**Option B:** Replace with an honest `[DEV PLACEHOLDER • 4:5]` architectural/editorial frame.<br>**Option C:** Supply a new genuine portrait WebP before Wave 3. | **Option A** (keeps the verified real founder photograph visible while upgrading the frame, and never uses AI-generated imagery). |
| **W3-D2** | **`/why-scifinity` Sticky-Rail Interactivity** | Phase 4.0 suggested an `IntersectionObserver` chapter tracker (matching `/system`) for `/why-scifinity`, which requires an `onMount` cleanup hook in `src/router/index.ts`. | **Option A:** Pure CSS sticky left-rail (`position: sticky`) with zero router changes.<br>**Option B:** Add lightweight `IntersectionObserver` active-chapter indicator with `onMount` cleanup in `src/router/index.ts`. | **Option A** (keeps `router/index.ts` untouched and zero-JS overhead unless interactive rail highlighting is explicitly desired). |
| **W3-D3** | **`/why-scifinity` & `/founder` Notebook/Visual Placeholders** | Phase 4.0 mentioned an optional `3:2` notebook slot on `/why-scifinity`. Currently `/why-scifinity` has no image slots (text-only + founder signature). | **Option A:** Keep `/why-scifinity` purely typographic + founder signature (no empty image placeholder).<br>**Option B:** Add an honest `[DEV PLACEHOLDER • 3:2]` frame for future classroom/notebook photography. | **Option A** (avoids adding unrequested placeholder boxes where clean editorial typography + signature already shine). |
| **W3-D4** | **Wave 3 Implementation Authorization** | Wave 2 is visually accepted and closed. Wave 3 covers `/founder`, `/why-scifinity`, `/golden-seat`, and `/success`. | **Approve** Wave 3 implementation under `04_WAVE_3_IMPLEMENTATION_PLAN.md` with owner selections for `W3-D1`–`W3-D3`. | **Approve Option A** across `W3-D1`–`W3-D3` and authorize Wave 3. |
