/* ==========================================================================
   FOOTER COMPONENT
   Source: 15_GLOBAL_SHELL_COMPONENTS_AND_DESIGN.md
   SCIFINITY Design System V2.0 — Modern Tech Ecosystem Footer
   ========================================================================== */

import { SITE_CONFIG } from '../../content/site-config.ts';
import { SCIFINITY_OWNER_DATA } from '../../content/placeholders.ts';
import { store } from '../../state/store.ts';

export function renderFooter(_currentRoute?: string): string {
  const isBn = store.language === 'bn';
  const c = SCIFINITY_OWNER_DATA.contact;
  const loc = SCIFINITY_OWNER_DATA.locations;
  const logoDarkUrl = SCIFINITY_OWNER_DATA.assets.logoDarkPath;
  const qrCodeUrl = '/assets/scifinity-social-qr.png';

  return `
    <footer class="site-footer proto-footer" role="contentinfo" lang="${isBn ? 'bn' : 'en'}">
      <div class="container">
        <div class="footer-top-grid">
          <!-- Identity Column with Social QR -->
          <div>
            <a href="/" class="footer-brand-link" data-route="/" aria-label="SCIFINITY Home">
              <img src="${logoDarkUrl}" alt="" class="footer-dark-logo" width="120" height="120" loading="lazy" decoding="async" />
            </a>
            <p class="text-small" style="color: #94A3B8; margin-bottom: var(--space-4); max-width: 320px; line-height: 1.6;">
              ${isBn ? 'এসএসসি, এইচএসসি এবং অ্যাডমিশন টেস্ট শিক্ষার্থীদের জন্য একটি মেন্টর-পরিচালিত শিক্ষামূলক ইকোসিস্টেম।' : 'A mentor-led educational ecosystem for SSC, HSC and Admission Test students—built to make learning meaningful, analytical and engaging.'}
            </p>
            
            <!-- Dark-Harmonized Editorial QR Connect Frame -->
            <div class="proto-qr-frame">
              <div class="proto-qr-img-wrap">
                <img
                  src="${qrCodeUrl}"
                  alt="Connect with SCIFINITY QR Code"
                  width="92"
                  height="92"
                  loading="lazy"
                  decoding="async"
                  style="width: 92px; height: 92px; object-fit: contain; display: block;"
                />
              </div>
              <div>
                <span style="font-size: 11px; font-weight: 800; text-transform: uppercase; letter-spacing: 0.08em; color: #93C5FD; display: block; margin-bottom: 4px;">
                  ${isBn ? 'সংযুক্ত থাকুন' : 'Connect With Us'}
                </span>
                <p class="text-small" style="color: #CBD5E1; margin: 0; font-size: 12.5px; line-height: 1.45; max-width: 150px;">
                  Scan to access official channels &amp; updates.
                </p>
              </div>
            </div>
          </div>

          <!-- Explore Column -->
          <div>
            <h3 class="footer-col-title">${isBn ? 'অন্বেষণ' : 'Explore'}</h3>
            <ul class="footer-link-list">
              <li><a href="/why-scifinity" class="footer-link" data-route="/why-scifinity">${isBn ? 'কেন সাইফিনিটি' : 'Why SCIFINITY'}</a></li>
              <li><a href="/system" class="footer-link" data-route="/system">${isBn ? 'আমাদের পদ্ধতি' : 'Our System'}</a></li>
              <li><a href="/programs" class="footer-link" data-route="/programs">${isBn ? 'প্রোগ্রামসমূহ' : 'Programs'}</a></li>
              <li><a href="/founder" class="footer-link" data-route="/founder">${isBn ? 'প্রতিষ্ঠাতা ও মেন্টর' : 'Founder & Mentor'}</a></li>
              <li><a href="/success" class="footer-link" data-route="/success">${isBn ? 'সাফল্য ও গল্প' : 'Success & Stories'}</a></li>
            </ul>
          </div>

          <!-- Opportunities Column -->
          <div>
            <h3 class="footer-col-title">${isBn ? 'সুযোগ' : 'Opportunities'}</h3>
            <ul class="footer-link-list">
              <li><a href="/golden-seat" class="footer-link" data-route="/golden-seat">${isBn ? 'গোল্ডেন সিট' : 'The Golden Seat'}</a></li>
              <li><a href="/admission" class="footer-link" data-route="/admission">${isBn ? 'ভর্তি আবেদন' : 'Admission'}</a></li>
              <li><a href="/programs/ssc" class="footer-link" data-route="/programs/ssc">${isBn ? 'এসএসসি প্রোগ্রাম' : 'SSC Batch'}</a></li>
              <li><a href="/programs/hsc" class="footer-link" data-route="/programs/hsc">${isBn ? 'এইচএসসি প্রোগ্রাম' : 'HSC Batch'}</a></li>
              <li><a href="/programs/admission" class="footer-link" data-route="/programs/admission">${isBn ? 'অ্যাডমিশন টেস্ট' : 'Admission Batch'}</a></li>
              <li><a href="/programs/final-sprint" class="footer-link" data-route="/programs/final-sprint">${isBn ? 'ফাইনাল স্প্রিন্ট ব্যাচ' : 'FINAL SPRINT Batch'}</a></li>
            </ul>
          </div>

          <!-- Resources Column -->
          <div>
            <h3 class="footer-col-title">${isBn ? 'রিসোর্স' : 'Resources'}</h3>
            <ul class="footer-link-list">
              <li><a href="/vault" class="footer-link" data-route="/vault">${isBn ? 'দ্য ভল্ট' : 'The Vault (Free)'}</a></li>
              <li><a href="/collaboration" class="footer-link" data-route="/collaboration">${isBn ? 'সহযোগিতা' : 'Collaboration'}</a></li>
              <li><a href="/vault?cat=study-tips" class="footer-link" data-route="/vault?cat=study-tips">${isBn ? 'স্টাডি টিপস' : 'Study Tips'}</a></li>
              <li><a href="/vault?cat=physics-tips" class="footer-link" data-route="/vault?cat=physics-tips">${isBn ? 'ফিজিক্স টিপস' : 'Physics Tips'}</a></li>
              <li><a href="/vault?cat=math-tricks" class="footer-link" data-route="/vault?cat=math-tricks">${isBn ? 'ম্যাথ ট্রিকস' : 'Math Tricks'}</a></li>
            </ul>
          </div>

          <!-- Locations Column -->
          <div>
            <h3 class="footer-col-title">${isBn ? 'লোকেশন' : 'Locations'}</h3>
            <ul class="footer-link-list">
              <li>
                <a href="/locations" class="footer-link" data-route="/locations">
                  <strong style="color: #FFFFFF;">${isBn ? 'উত্তরা সেন্টার' : 'Uttara Center'}</strong>
                  <span style="display: block; font-size: 13px; color: #94A3B8; margin-top: 2px;">${loc.uttara.fullLocation}</span>
                </a>
              </li>
              <li style="margin-top: 6px;">
                <a href="/locations" class="footer-link" data-route="/locations">
                  <strong style="color: #FFFFFF;">${isBn ? 'পাটুয়াটুলী সেন্টার' : 'Patuatuli Center'}</strong>
                  <span style="display: block; font-size: 13px; color: #94A3B8; margin-top: 2px;">${loc.patuatuli.fullLocation}</span>
                </a>
              </li>
            </ul>
          </div>

          <!-- Contact & Official Channels Column -->
          <div>
            <h3 class="footer-col-title">${isBn ? 'যোগাযোগ' : 'Contact'}</h3>
            <ul class="footer-link-list">
              <li><a href="tel:${c.phone}" class="footer-link footer-contact-link" style="color: #CBD5E1;">📞 ${c.phone}</a></li>
              <li><a href="https://wa.me/88${c.whatsapp.replace(/\D/g, '')}" target="_blank" rel="noopener noreferrer" class="footer-link footer-contact-link" style="color: #4ADE80; font-weight: 600;">💬 ${c.whatsapp}</a></li>
              <li><a href="mailto:${c.email}" class="footer-link footer-contact-link" style="color: #CBD5E1;">✉️ ${c.email}</a></li>
              <li style="margin-top: 6px;">
                <a href="${c.facebookUrl}" target="_blank" rel="noopener noreferrer" class="footer-link" style="color: #60A5FA; font-weight: 600;">Facebook</a>
                <span style="color: #475569; margin: 0 4px;">&bull;</span>
                <a href="${c.instagramUrl}" target="_blank" rel="noopener noreferrer" class="footer-link" style="color: #F472B6; font-weight: 600;">Instagram</a>
              </li>
            </ul>
          </div>
        </div>

        <!-- Adyanta Business Separation Notice -->
        <div class="adyanta-separation-box" lang="en">
          <strong>Independent Ecosystem Notice:</strong> ${SITE_CONFIG.adyantaNotice.textEn}
        </div>

        <!-- Bottom Copyright & Legal Links -->
        <div class="footer-bottom flex items-center justify-between flex-wrap gap-4" lang="en">
          <div>
            &copy; 2014–2026 SCIFINITY. All rights reserved. Precision with Curiosity.
          </div>
          <div class="flex items-center gap-4 flex-wrap">
            <a href="/privacy" class="footer-link" data-route="/privacy">Privacy Policy</a>
            <a href="/terms" class="footer-link" data-route="/terms">Terms &amp; Conditions</a>
            <a href="/legal" class="footer-link" data-route="/legal">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  `;
}
