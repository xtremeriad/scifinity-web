/* ==========================================================================
   SCIFINITY SHARED ROUTE METADATA & NORMALIZATION
   Single source of truth for both client Router and scripts/prerender.mjs
   ========================================================================== */

export interface RouteMetadata {
  path: string;
  title: string;
  description: string;
}

export const ROUTE_METADATA_LIST: RouteMetadata[] = [
  {
    path: '/',
    title: 'SCIFINITY — Where Learning Becomes Understanding',
    description: 'SCIFINITY is a mentor-led educational ecosystem for SSC, HSC and Admission Test students—built to make learning meaningful, analytical and engaging.'
  },
  {
    path: '/why-scifinity',
    title: 'Why SCIFINITY — Educational Philosophy & Origin',
    description: 'Learn why SCIFINITY was founded in 2014 to replace rote-learning routines with first-principles comprehension and direct mentorship.'
  },
  {
    path: '/system',
    title: 'Our System — Student-Centered Learning & Debugging',
    description: 'Discover the 9-stage learning loop, 10-Minute Bridge, semicircular classroom architecture, and error debugging pedagogy at SCIFINITY.'
  },
  {
    path: '/programs',
    title: 'Academic Programs — SSC, HSC & Admission Test',
    description: 'Structured small-batch preparation (max 15 students) in General Mathematics, Higher Mathematics, Physics, and Chemistry.'
  },
  {
    path: '/programs/ssc',
    title: 'SSC Program (Classes 9–10) — SCIFINITY',
    description: 'Build robust conceptual foundations behind the SSC syllabus instead of memorizing formulas blindly.'
  },
  {
    path: '/programs/hsc',
    title: 'HSC Program (Classes 11–12) — SCIFINITY',
    description: 'Rigorous Higher Math, Physics, and Chemistry for HSC board excellence and early university admission integration.'
  },
  {
    path: '/programs/admission',
    title: 'Admission Test Program — SCIFINITY',
    description: 'Engineering university and university A-Unit admission preparation grounded in first-principles analytical intuition.'
  },
  {
    path: '/programs/final-sprint',
    title: 'FINAL SPRINT Batch (SSC & HSC) — SCIFINITY',
    description: 'Intensive final-stage preparation program for SSC and HSC candidates after Test Examinations. Revision, problem-solving, and exam strategy.'
  },
  {
    path: '/founder',
    title: 'Founder & Mentor — Leadership & Teaching Background',
    description: 'Meet the founder: BSc in EEE from IUT, mentoring Dhaka students since 2014 across core physics and mathematics.'
  },
  {
    path: '/success',
    title: 'Success & Stories — Evidence & Mastery Outcomes',
    description: 'How SCIFINITY defines genuine student mastery beyond raw test scores through understanding, diagnosis, and long-term independence.'
  },
  {
    path: '/golden-seat',
    title: 'The Golden Seat — Tuition Support Opportunity',
    description: 'Tuition support for one deserving, determined student in every batch through direct application or peer nomination.'
  },
  {
    path: '/vault',
    title: 'The Vault — Free Study, Exam, Physics & Math Tips',
    description: 'Free public repository of analytical frameworks, examination strategies, and problem-solving tips for secondary and higher-secondary learners.'
  },
  {
    path: '/collaboration',
    title: 'Collaboration — Academic & Institutional Partnerships',
    description: 'Fostering academic synergy between educators, institutions, guardians, and passionate learners.'
  },
  {
    path: '/connect',
    title: 'SCIFINITY Connect — Student & Guardian Consultation',
    description: 'A private consultation opportunity for students and guardians to discuss academic challenges, motivation, and study guidance with a mentor.'
  },
  {
    path: '/locations',
    title: 'Locations — Uttara & Patuatuli Centers (Dhaka)',
    description: 'Explore SCIFINITY’s dual Dhaka hubs operating on shared alternate-day schedules with strict 15-student batch limits.'
  },
  {
    path: '/admission',
    title: 'Admission Application — Apply for SCIFINITY Cohorts',
    description: 'Apply for a selective 15-student batch at our Uttara or Patuatuli centers. Mindset-driven application and evaluation.'
  },
  {
    path: '/privacy',
    title: 'Privacy Policy — SCIFINITY',
    description: 'Information management and student data privacy practices at SCIFINITY.'
  },
  {
    path: '/terms',
    title: 'Terms of Admission — SCIFINITY',
    description: 'Academic expectations, batch attendance, and code of conduct.'
  },
  {
    path: '/legal',
    title: 'Legal Information — SCIFINITY',
    description: 'Access SCIFINITY Privacy Policy and Terms & Conditions.'
  }
];

export const ROUTE_METADATA_MAP: Record<string, RouteMetadata> = Object.fromEntries(
  ROUTE_METADATA_LIST.map(entry => [entry.path, entry])
);

export const REDIRECT_MAP: Record<string, string> = {
  '/programs/admission-test': '/programs/admission'
};

export function normalizeRoutePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/';
  const trimmed = pathname.replace(/\/+$/, '');
  return trimmed || '/';
}
