/* ==========================================================================
   SCIFINITY — Phase 5.15 Admission Hardening Unit Tests (Offline / Mocked)
   Tests phone preservation, formula injection, duplicate idempotency,
   15s AbortController timeout, notification try/catch isolation, and
   error recovery UI with ZERO live POST requests.
   ========================================================================== */

import {
  submitAdmissionApplication,
  generateAdmissionReferenceId,
  ADMISSION_REQUEST_TIMEOUT_MS
} from './services/admissionService.ts';
import { renderAdmissionForm } from './components/functional/AdmissionForm.ts';
import type { AdmissionFormData } from './content/types.ts';

let passed = 0;
let failed = 0;

function assert(condition: boolean, label: string) {
  if (condition) {
    console.log(`  [PASS] ${label}`);
    passed++;
  } else {
    console.error(`  [FAIL] ${label}`);
    failed++;
  }
}

/**
 * Mirrors the hardened Google Apps Script Code.gs sanitization logic
 * so we can verify every edge case locally before deploying Version 4.
 */
function sanitizeCellText(value: unknown, forceText = false): string {
  const str = String(value == null ? '' : value);
  if (!str) return '';
  if (forceText || /^[=+\-@\t\r]/.test(str)) {
    return str.charAt(0) === "'" ? str : `'${str}`;
  }
  return str;
}

/**
 * Mirrors hardened Code.gs doPost(e) idempotency + non-blocking MailApp.sendEmail.
 */
function simulateAppsScriptDoPost(
  payload: Record<string, unknown>,
  existingRefIds: Set<string>,
  mailSender: () => void
): { success: boolean; duplicate: boolean; storedPhone: string; emailSent: boolean } {
  const refId = String(payload.referenceId || '').trim();
  if (refId && existingRefIds.has(refId)) {
    return {
      success: true,
      duplicate: true,
      storedPhone: '',
      emailSent: false
    };
  }
  if (refId) existingRefIds.add(refId);

  const storedPhone = sanitizeCellText(payload.phoneNumber || payload.phone || '', true);

  let emailSent = false;
  try {
    mailSender();
    emailSent = true;
  } catch {
    emailSent = false;
  }

  return { success: true, duplicate: false, storedPhone, emailSent };
}

const basePayload: AdmissionFormData = {
  fullName: '[QA-TEST] Hardening Check',
  email: 'qa-test@example.com',
  currentProgram: 'HSC',
  targetSubjects: ['Higher Mathematics', 'Physics'],
  phoneNumber: '01700000000',
  preferredLocation: 'Uttara',
  preferredBatch: 'Dawn',
  reasonForApplying: 'Testing admission hardening safeguards offline.'
};

async function runTests() {
  console.log('\n=== Phase 5.15 Admission Hardening Tests ===');

  // 1. Phone number preservation
  assert(
    sanitizeCellText('01700000000', true) === "'01700000000",
    'Leading zero BD phone number is prefixed with apostrophe for Plain text storage'
  );
  assert(
    sanitizeCellText('+880 1711-997941', true) === "'+880 1711-997941",
    'International +880 phone number is prefixed with apostrophe'
  );
  assert(
    sanitizeCellText("'01700000000", true) === "'01700000000",
    'Already-prefixed phone number is not double-prefixed'
  );

  // 2. Formula injection protection
  assert(sanitizeCellText('=1+1') === "'=1+1", 'Formula starting with = is neutralized');
  assert(sanitizeCellText('+cmd|calc') === "'+cmd|calc", 'Formula starting with + is neutralized');
  assert(sanitizeCellText('-1+1') === "'-1+1", 'Formula starting with - is neutralized');
  assert(sanitizeCellText('@SUM(A1)') === "'@SUM(A1)", 'Formula starting with @ is neutralized');
  assert(sanitizeCellText('\t=1') === "'\t=1", 'Formula starting with tab is neutralized');
  assert(sanitizeCellText('\r=1') === "'\r=1", 'Formula starting with CR is neutralized');
  assert(
    sanitizeCellText('Tanvir Ahmed') === 'Tanvir Ahmed',
    'Legitimate applicant name is preserved without modification'
  );

  // 3. Duplicate submission idempotency key (frontend + simulated backend)
  const preGeneratedId = generateAdmissionReferenceId();
  assert(preGeneratedId.startsWith('SCF-'), 'Reference ID can be generated before sending');

  const originalFetch = globalThis.fetch;
  const capturedBodies: Array<Record<string, unknown>> = [];
  globalThis.fetch = (async (_url: unknown, init?: RequestInit) => {
    if (typeof init?.body === 'string') {
      capturedBodies.push(JSON.parse(init.body));
    }
    return new Response(JSON.stringify({ success: true }), { status: 200 });
  }) as typeof fetch;

  const firstAttempt = await submitAdmissionApplication(basePayload, '', preGeneratedId);
  const secondAttempt = await submitAdmissionApplication(basePayload, '', preGeneratedId);
  assert(
    firstAttempt.success &&
      secondAttempt.success &&
      capturedBodies.length === 2 &&
      capturedBodies[0].referenceId === preGeneratedId &&
      capturedBodies[1].referenceId === preGeneratedId,
    'Retry with same pre-generated referenceId sends identical idempotency key'
  );

  const existingIds = new Set<string>();
  const firstBackend = simulateAppsScriptDoPost(capturedBodies[0], existingIds, () => {});
  const secondBackend = simulateAppsScriptDoPost(capturedBodies[1], existingIds, () => {});
  assert(
    firstBackend.success &&
      !firstBackend.duplicate &&
      firstBackend.storedPhone === "'01700000000" &&
      secondBackend.success &&
      secondBackend.duplicate &&
      existingIds.size === 1,
    'Simulated backend deduplicates repeated request with identical referenceId'
  );

  // 4. Notification failure isolation
  const failedEmailBackend = simulateAppsScriptDoPost(
    { referenceId: 'SCF-MAIL-FAIL', phoneNumber: '01812345678' },
    existingIds,
    () => {
      throw new Error('MailApp daily quota exceeded');
    }
  );
  assert(
    failedEmailBackend.success &&
      !failedEmailBackend.emailSent &&
      failedEmailBackend.storedPhone === "'01812345678",
    'Notification email failure does not invalidate saved Sheet row'
  );

  // 5. AbortController timeout vs server rejection distinction
  assert(ADMISSION_REQUEST_TIMEOUT_MS === 15000, 'Configured request timeout is 15000 ms');

  globalThis.fetch = (async () => {
    const abortErr = new Error('The operation was aborted.');
    abortErr.name = 'AbortError';
    throw abortErr;
  }) as typeof fetch;

  const timeoutResult = await submitAdmissionApplication(basePayload, '', 'SCF-TIMEOUT-TEST');
  assert(
    !timeoutResult.success &&
      timeoutResult.timedOut === true &&
      timeoutResult.error === 'REQUEST_TIMEOUT' &&
      timeoutResult.referenceId === 'SCF-TIMEOUT-TEST' &&
      timeoutResult.message.includes('may already have been saved'),
    'AbortError returns REQUEST_TIMEOUT with non-blind-resubmission guidance and referenceId'
  );

  // 6. Three-state response semantics (Confirmed / Unverified / Rejected) & Timeout distinction
  globalThis.fetch = (async () => ({ ok: false, status: 0, text: async () => '' } as Response)) as typeof fetch;
  const statusZeroResult = await submitAdmissionApplication(basePayload, '', 'SCF-ZERO-TEST');
  assert(
    statusZeroResult.success === true &&
      statusZeroResult.unverifiedResponse === true &&
      statusZeroResult.referenceId === 'SCF-ZERO-TEST',
    'HTTP status 0 returns Unverified with referenceId preserved'
  );

  globalThis.fetch = (async () => new Response(JSON.stringify({ ok: true }), { status: 200 })) as typeof fetch;
  const confirmedResult = await submitAdmissionApplication(basePayload, '', 'SCF-OK-TEST');
  assert(
    confirmedResult.success === true &&
      confirmedResult.unverifiedResponse === false &&
      confirmedResult.referenceId === 'SCF-OK-TEST',
    'HTTP 200 with explicit JSON success returns Confirmed with referenceId preserved'
  );

  globalThis.fetch = (async () => new Response('', { status: 200 })) as typeof fetch;
  const empty200Result = await submitAdmissionApplication(basePayload, '', 'SCF-EMPTY200-TEST');
  assert(
    empty200Result.success === true &&
      empty200Result.unverifiedResponse === true &&
      empty200Result.referenceId === 'SCF-EMPTY200-TEST',
    'HTTP 200 with empty body returns Unverified'
  );

  globalThis.fetch = (async () => new Response('<html>not json</html>', { status: 200 })) as typeof fetch;
  const malformed200Result = await submitAdmissionApplication(basePayload, '', 'SCF-HTML200-TEST');
  assert(
    malformed200Result.success === true &&
      malformed200Result.unverifiedResponse === true &&
      malformed200Result.referenceId === 'SCF-HTML200-TEST',
    'HTTP 200 with malformed/non-JSON body returns Unverified'
  );

  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ success: false, error: 'INVALID_PAYLOAD', message: 'Rejected by backend' }), { status: 400 })) as typeof fetch;
  const rejected400Result = await submitAdmissionApplication(basePayload, '', 'SCF-REJ400-TEST');
  assert(
    rejected400Result.success === false &&
      rejected400Result.unverifiedResponse === false &&
      rejected400Result.error === 'INVALID_PAYLOAD' &&
      rejected400Result.message === 'Rejected by backend' &&
      rejected400Result.referenceId === 'SCF-REJ400-TEST',
    'HTTP 400 with explicit JSON rejection returns Rejected with referenceId preserved'
  );

  globalThis.fetch = (async () => new Response('Forbidden', { status: 403 })) as typeof fetch;
  const unverified403Result = await submitAdmissionApplication(basePayload, '', 'SCF-403-TEST');
  assert(
    unverified403Result.success === true &&
      unverified403Result.unverifiedResponse === true &&
      unverified403Result.referenceId === 'SCF-403-TEST',
    'HTTP 403 with plain-text body returns Unverified with referenceId preserved'
  );

  globalThis.fetch = (async () => new Response('', { status: 500 })) as typeof fetch;
  const unverified500Result = await submitAdmissionApplication(basePayload, '', 'SCF-500-TEST');
  assert(
    unverified500Result.success === true &&
      unverified500Result.unverifiedResponse === true &&
      unverified500Result.referenceId === 'SCF-500-TEST',
    'HTTP 500 with empty body returns Unverified with referenceId preserved'
  );

  globalThis.fetch = (async () =>
    new Response(JSON.stringify({ status: 'error', error: 'SHEET_WRITE_FAILED', message: 'Backend error' }), { status: 500 })) as typeof fetch;
  const rejected500Result = await submitAdmissionApplication(basePayload, '', 'SCF-REJ500-TEST');
  assert(
    rejected500Result.success === false &&
      rejected500Result.unverifiedResponse === false &&
      rejected500Result.error === 'SHEET_WRITE_FAILED' &&
      rejected500Result.referenceId === 'SCF-REJ500-TEST',
    'HTTP 500 with explicit JSON rejection returns Rejected with referenceId preserved'
  );

  globalThis.fetch = originalFetch;

  // 7. Error recovery & unverified fallback UI
  const formHtml = renderAdmissionForm();
  assert(
    formHtml.includes('id="formErrorState"') &&
      formHtml.includes('id="formErrorHeading"') &&
      formHtml.includes('id="formUnverifiedState"') &&
      formHtml.includes('Submission Status Uncertain') &&
      formHtml.includes('https://wa.me/8801711997941') &&
      formHtml.includes('tel:+8801711997941') &&
      formHtml.includes('mailto:team.scifinity@gmail.com'),
    'Admission form error and unverified states include expected headings and contact fallback links'
  );

  console.log(`\nSummary: ${passed} passed, ${failed} failed\n`);
  if (failed > 0) throw new Error(`${failed} hardening test(s) failed`);
}

runTests();
