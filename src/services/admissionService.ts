/* ==========================================================================
   ADMISSION & CONTACT SUBMISSION SERVICE
   ==========================================================================
   Decoupled API service layer for handling student applications & contact inquiries.
   Connected to Google Apps Script Web App endpoint.
   Sends exact required fields: name, phone, email, subject, message, source.
   Supports Honeypot anti-spam, payload sanitization, async loading states,
   and clean fallback handling.
   ========================================================================== */

import type { AdmissionFormData } from '../content/types.ts';
import { SCIFINITY_OWNER_DATA } from '../content/placeholders.ts';

export const ADMISSION_REQUEST_TIMEOUT_MS = 15000;

export interface SubmissionResponse {
  success: boolean;
  mode: 'LIVE_ENDPOINT' | 'UNCONFIGURED_PROTOTYPE';
  message: string;
  applicantName?: string;
  referenceId?: string;
  error?: string;
  timedOut?: boolean;
  unverifiedResponse?: boolean;
}

export function generateAdmissionReferenceId(): string {
  return `SCF-${Date.now().toString(36).toUpperCase()}-${Math.floor(Math.random() * 899 + 100)}`;
}

export async function submitAdmissionApplication(
  data: AdmissionFormData,
  honeypotField: string = '',
  providedReferenceId?: string
): Promise<SubmissionResponse> {
  // 1. Anti-spam / Honeypot verification
  if (honeypotField && honeypotField.trim().length > 0) {
    console.warn('[Security] Honeypot trap triggered. Silent rejection.');
    return {
      success: false,
      mode: 'LIVE_ENDPOINT',
      message: 'Automated submission rejected.',
      error: 'SPAM_DETECTED'
    };
  }

  const endpoint = SCIFINITY_OWNER_DATA.api.admissionEndpoint;
  const isConfigured = SCIFINITY_OWNER_DATA.api.isConfigured && Boolean(endpoint);

  // Generate or reuse client idempotency reference token before sending
  const referenceId =
    providedReferenceId && providedReferenceId.trim().length > 0
      ? providedReferenceId.trim()
      : generateAdmissionReferenceId();

  // Construct structured subject and message
  const subjectText = data.currentProgram
    ? `${data.currentProgram} Application — ${data.preferredLocation || 'SCIFINITY'} (${data.preferredBatch || 'Batch'})`
    : 'SCIFINITY Contact / Admission Inquiry';

  const fullMessage = [
    data.reasonForApplying,
    '',
    '--- Academic Placement Details ---',
    `Target Program: ${data.currentProgram || 'General Inquiry'}`,
    `Subjects: ${data.targetSubjects && data.targetSubjects.length ? data.targetSubjects.join(', ') : 'None specified'}`,
    `Preferred Center: ${data.preferredLocation || 'Not specified'}`,
    `Preferred Batch: ${data.preferredBatch || 'Not specified'}`,
    `Reference ID: ${referenceId}`
  ].join('\n');

  // Exact required payload structure for Google Apps Script Web App:
  // name, phone, email, subject, message, source
  const payload = {
    name: data.fullName,
    phone: data.phoneNumber,
    email: data.email || '',
    subject: subjectText,
    message: fullMessage,
    source: 'Website',
    // Supplementary metadata for comprehensive logging
    fullName: data.fullName,
    phoneNumber: data.phoneNumber,
    currentProgram: data.currentProgram,
    targetSubjects: data.targetSubjects,
    preferredLocation: data.preferredLocation,
    preferredBatch: data.preferredBatch,
    reasonForApplying: data.reasonForApplying,
    referenceId,
    submittedAt: new Date().toISOString()
  };

  // 2. If endpoint is configured in production, perform POST request
  if (isConfigured && endpoint) {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), ADMISSION_REQUEST_TIMEOUT_MS);

    try {
      // Use Content-Type text/plain;charset=utf-8 to ensure CORS simple-request compatibility with Google Apps Script
      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'text/plain;charset=utf-8'
        },
        body: JSON.stringify(payload),
        signal: controller.signal
      });

      if (response.status === 0) {
        return {
          success: true,
          mode: 'LIVE_ENDPOINT',
          unverifiedResponse: true,
          message: 'We could not verify whether your application was processed. Please contact SCIFINITY and provide your Reference ID before submitting again. This will help prevent duplicate applications.',
          applicantName: data.fullName,
          referenceId
        };
      }

      // Inspect readable response body before classifying 2xx vs non-2xx responses
      let explicitConfirmation = false;
      try {
        const rawText = typeof response.text === 'function' ? await response.text() : '';
        const trimmed = rawText.trim();
        if (trimmed) {
          const parsed = JSON.parse(trimmed) as {
            success?: boolean;
            ok?: boolean;
            status?: string;
            message?: string;
            error?: string;
          };
          if (parsed.success === false || parsed.ok === false || parsed.status === 'error') {
            return {
              success: false,
              mode: 'LIVE_ENDPOINT',
              unverifiedResponse: false,
              referenceId,
              message: parsed.message || 'Unable to process application at this moment. Please try again or contact us directly below.',
              error: parsed.error || 'SERVER_REJECTED'
            };
          }
          if (
            parsed.success === true ||
            parsed.ok === true ||
            parsed.status === 'success' ||
            parsed.status === 'ok'
          ) {
            explicitConfirmation = true;
          }
        }
      } catch {
        explicitConfirmation = false;
      }

      if (!response.ok || !explicitConfirmation) {
        return {
          success: true,
          mode: 'LIVE_ENDPOINT',
          unverifiedResponse: true,
          message: 'We could not verify whether your application was processed. Please contact SCIFINITY and provide your Reference ID before submitting again. This will help prevent duplicate applications.',
          applicantName: data.fullName,
          referenceId
        };
      }

      return {
        success: true,
        mode: 'LIVE_ENDPOINT',
        unverifiedResponse: false,
        message: 'Your application has been received. Our mentorship team will contact you shortly.',
        applicantName: data.fullName,
        referenceId
      };
    } catch (err) {
      console.error('[Admission Service] API Error:', err);
      const isTimeout = err instanceof Error && err.name === 'AbortError';
      return {
        success: false,
        mode: 'LIVE_ENDPOINT',
        timedOut: isTimeout,
        referenceId,
        message: isTimeout
          ? `The request timed out after 15 seconds (Reference: ${referenceId}). Your application may already have been saved—please contact us below to confirm before submitting again.`
          : 'Unable to submit application at this moment. Please try again or contact us directly below.',
        error: isTimeout ? 'REQUEST_TIMEOUT' : (err instanceof Error ? err.message : 'UNKNOWN_ERROR')
      };
    } finally {
      clearTimeout(timeoutId);
    }
  }

  // 3. Fallback: Prototype Mode
  await new Promise(resolve => setTimeout(resolve, 600));

  console.info('[SCIFINITY Diagnostic] Application submitted in prototype mode:', {
    referenceId,
    currentProgram: data.currentProgram,
    preferredLocation: data.preferredLocation,
    preferredBatch: data.preferredBatch,
    targetSubjectsCount: data.targetSubjects?.length ?? 0,
    hasEmail: Boolean(data.email)
  });

  return {
    success: true,
    mode: 'UNCONFIGURED_PROTOTYPE',
    message: 'Application captured in local prototype mode.',
    applicantName: data.fullName,
    referenceId
  };
}
