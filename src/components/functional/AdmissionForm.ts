/* ==========================================================================
   FUNCTIONAL COMPONENT: ADMISSION APPLICATION FORM
   Source: 14_ADMISSION.md
   ========================================================================== */

import { ADMISSION_CONTENT } from '../../content/en/admission.ts';
import { validateAdmissionForm } from '../../utils/validation.ts';
import {
  submitAdmissionApplication,
  generateAdmissionReferenceId
} from '../../services/admissionService.ts';
import { SCIFINITY_OWNER_DATA } from '../../content/placeholders.ts';

export function renderAdmissionForm(): string {
  const specs = ADMISSION_CONTENT.formSpecs;

  return `
    <div class="card card-elevated" style="padding: var(--space-8); background: #FFFFFF;" id="admissionFormContainer">
      <div class="mb-6">
        <div class="flex items-center justify-between flex-wrap gap-2 mb-2">
          <span class="badge badge-primary">Admission Application</span>
        </div>
        <h3 class="text-h3" style="font-size: 24px; color: var(--color-ink); margin-top: 4px; margin-bottom: 6px;">Apply for SCIFINITY Batch Placement</h3>
        <p class="text-body text-muted" style="font-size: 14.5px; line-height: 1.6;">
          Small batches of 15 students ensure rigorous, personalized mentorship. Please complete all fields with sincerity.
        </p>
      </div>

      <form id="scifinityAdmissionForm" novalidate>
        <!-- Anti-Spam Honeypot Field (Hidden from humans) -->
        <div style="display: none !important;" aria-hidden="true">
          <label for="_website_hp">Leave this empty</label>
          <input type="text" id="_website_hp" name="_website_hp" tabindex="-1" autocomplete="off">
        </div>

        <!-- Full Name -->
        <div class="form-group">
          <label for="fullName" class="form-label">
            Full Name <span class="required-indicator">*</span>
          </label>
          <input type="text" id="fullName" name="fullName" class="form-input" placeholder="e.g. Tanvir Ahmed" required autocomplete="name">
          <div class="form-error-msg" id="fullNameError" role="alert" style="display: none;"></div>
        </div>

        <!-- Academic Program -->
        <div class="form-group">
          <label for="currentProgram" class="form-label">
            Target Academic Program <span class="required-indicator">*</span>
          </label>
          <select id="currentProgram" name="currentProgram" class="form-select" required>
            <option value="">-- Select Target Program --</option>
            ${specs.programs.map(p => `<option value="${p.value}">${p.label}</option>`).join('')}
          </select>
          <div class="form-error-msg" id="currentProgramError" role="alert" style="display: none;"></div>
        </div>

        <!-- Target Subjects (Checkbox Group) -->
        <fieldset class="form-group" id="targetSubjects" style="border: none; padding: 0; margin: 0 0 var(--space-4) 0;">
          <legend class="form-label" style="padding: 0;">
            Target Subjects of Focus <span class="required-indicator">*</span>
          </legend>
          <div class="grid grid-2 gap-2 mt-1">
            <label class="flex items-center gap-2" style="font-size: 14.5px; cursor: pointer; color: var(--color-ink);">
              <input type="checkbox" name="targetSubjects" value="Higher Mathematics" checked> Higher Mathematics
            </label>
            <label class="flex items-center gap-2" style="font-size: 14.5px; cursor: pointer; color: var(--color-ink);">
              <input type="checkbox" name="targetSubjects" value="Physics" checked> Physics
            </label>
            <label class="flex items-center gap-2" style="font-size: 14.5px; cursor: pointer; color: var(--color-ink);">
              <input type="checkbox" name="targetSubjects" value="Chemistry" checked> Chemistry
            </label>
            <label class="flex items-center gap-2" style="font-size: 14.5px; cursor: pointer; color: var(--color-ink);">
              <input type="checkbox" name="targetSubjects" value="General Mathematics"> General Mathematics (SSC only)
            </label>
          </div>
          <div class="form-error-msg" id="targetSubjectsError" role="alert" style="display: none;"></div>
        </fieldset>

        <!-- Phone Number & Email Address -->
        <div class="grid grid-2 gap-4">
          <div class="form-group">
            <label for="phoneNumber" class="form-label">
              Contact Phone Number <span class="required-indicator">*</span>
            </label>
            <input type="tel" id="phoneNumber" name="phoneNumber" class="form-input" placeholder="e.g. 01711 997941" required autocomplete="tel">
            <div class="form-error-msg" id="phoneNumberError" role="alert" style="display: none;"></div>
          </div>

          <div class="form-group">
            <label for="email" class="form-label">
              Email Address <span class="text-muted" style="font-weight: 400; font-size: 12px;">(Optional)</span>
            </label>
            <input type="email" id="email" name="email" class="form-input" placeholder="e.g. student@example.com" autocomplete="email">
            <div class="form-error-msg" id="emailError" role="alert" style="display: none;"></div>
          </div>
        </div>

        <div class="grid grid-2 gap-4">
          <!-- Preferred Location -->
          <div class="form-group">
            <label for="preferredLocation" class="form-label">
              Preferred Center <span class="required-indicator">*</span>
            </label>
            <select id="preferredLocation" name="preferredLocation" class="form-select" required>
              <option value="">-- Select Center --</option>
              ${specs.locations.map(l => `<option value="${l.value}">${l.label}</option>`).join('')}
            </select>
            <div class="form-error-msg" id="preferredLocationError" role="alert" style="display: none;"></div>
          </div>

          <!-- Preferred Batch -->
          <div class="form-group">
            <label for="preferredBatch" class="form-label">
              Preferred Batch <span class="required-indicator">*</span>
            </label>
            <select id="preferredBatch" name="preferredBatch" class="form-select" required>
              <option value="">-- Select Batch --</option>
              ${specs.batches.map(b => `<option value="${b.value}">${b.label}</option>`).join('')}
            </select>
            <div class="form-error-msg" id="preferredBatchError" role="alert" style="display: none;"></div>
          </div>
        </div>

        <!-- Reason for Applying -->
        <div class="form-group">
          <div class="flex items-center justify-between mb-1">
            <label for="reasonForApplying" class="form-label" style="margin-bottom: 0;">
              Why do you want to study at SCIFINITY? <span class="required-indicator">*</span>
            </label>
            <span class="text-small text-muted" id="charCount">0 / 15 min</span>
          </div>
          <textarea id="reasonForApplying" name="reasonForApplying" rows="4" class="form-textarea" aria-describedby="charCount" placeholder="Tell us about your learning goals, what you find difficult in current study routines, and why you want conceptual mentorship..." required></textarea>
          <div class="form-error-msg" id="reasonForApplyingError" role="alert" style="display: none;"></div>
          <p class="form-help-text">We read every statement carefully to understand your mindset and motivation.</p>
        </div>

        <div id="formErrorState" role="alert" class="p-4 mb-4" style="display: none; background: var(--color-error-bg); border: 1.5px solid #FECDCA; border-radius: var(--radius-sm); color: #B42318; font-size: 14px; line-height: 1.5;">
          <strong id="formErrorHeading" style="display: block; margin-bottom: 2px;">Submission Failed</strong>
          <span id="formErrorText"></span>
          <div class="mt-3 pt-3" style="border-top: 1px solid #FECDCA; font-size: 13px; color: #7A271A;">
            <strong>Need immediate assistance?</strong>
            Reach us via
            <a href="https://wa.me/88${SCIFINITY_OWNER_DATA.contact.whatsapp.replace(/\D/g, '')}" target="_blank" rel="noopener noreferrer" style="color: #7A271A; font-weight: 700; text-decoration: underline;">WhatsApp (${SCIFINITY_OWNER_DATA.contact.whatsapp})</a>,
            <a href="tel:${SCIFINITY_OWNER_DATA.contact.phoneFormatted.replace(/[^\d+]/g, '')}" style="color: #7A271A; font-weight: 700; text-decoration: underline;">Phone (${SCIFINITY_OWNER_DATA.contact.phone})</a>, or
            <a href="mailto:${SCIFINITY_OWNER_DATA.contact.email}" style="color: #7A271A; font-weight: 700; text-decoration: underline;">${SCIFINITY_OWNER_DATA.contact.email}</a>.
          </div>
        </div>

        <button type="submit" class="btn btn-primary btn-lg w-full" id="submitBtn">
          <span id="btnSpinner" style="display: none; width: 16px; height: 16px; border: 2px solid #FFFFFF; border-top-color: transparent; border-radius: 50%; animation: spin 0.8s linear infinite; margin-right: 8px;"></span>
          <span id="btnText">Submit Application for Evaluation</span>
        </button>
      </form>

      <!-- Success State Container -->
      <div id="formSuccessState" style="display: none; text-align: center; padding: var(--space-6);">
        <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--color-success-bg); color: var(--color-success); display: inline-flex; align-items: center; justify-content: center; font-size: 28px; margin-bottom: var(--space-4);">
          ✓
        </div>
        <h3 class="text-h3" id="successHeading" style="font-size: 22px; margin-bottom: 8px; color: var(--color-ink);">Application Received</h3>
        <p class="text-body text-muted mb-4" id="successApplicantText">
          Thank you. Your application details have been validated.
        </p>

        <div class="p-4 mb-6" style="background: #F0FDF4; border: 1.5px solid #BBF7D0; border-radius: var(--radius-sm); font-size: 13px; color: #166534; text-align: left; max-width: 480px; margin-left: auto; margin-right: auto;">
          <div class="flex items-center justify-between mb-1">
            <strong>Application Reference:</strong>
            <code id="successRefCode" style="font-weight: 700; background: #DCFCE7; padding: 2px 6px; border-radius: 4px;">SCF-DEMO</code>
          </div>
        </div>

        <button type="button" class="btn btn-secondary btn-sm" id="resetFormBtn">
          Submit Another Application
        </button>
      </div>

      <!-- Unverified Status Container (Neutral Treatment, No Green Checkmark, No Immediate Resubmit) -->
      <div id="formUnverifiedState" role="status" style="display: none; text-align: center; padding: var(--space-6);">
        <div style="width: 56px; height: 56px; border-radius: 50%; background: var(--color-surface-muted); border: 1px solid var(--color-border); color: var(--color-ink); display: inline-flex; align-items: center; justify-content: center; font-size: 24px; font-weight: 700; margin-bottom: var(--space-4);" aria-hidden="true">
          ?
        </div>
        <h3 class="text-h3" id="unverifiedHeading" style="font-size: 22px; margin-bottom: 8px; color: var(--color-ink);">Submission Status Uncertain</h3>
        <p class="text-body text-muted mb-4" id="unverifiedApplicantText" style="max-width: 520px; margin-left: auto; margin-right: auto; line-height: 1.65;">
          We could not verify whether your application was processed. Please contact SCIFINITY and provide your Reference ID before submitting again. This will help prevent duplicate applications.
        </p>

        <div class="p-4 mb-5" style="background: var(--color-surface-muted); border: 1.5px solid var(--color-border); border-radius: var(--radius-sm); font-size: 13px; color: var(--color-ink); text-align: left; max-width: 480px; margin-left: auto; margin-right: auto;">
          <div class="flex items-center justify-between mb-1">
            <strong>Application Reference:</strong>
            <code id="unverifiedRefCode" style="font-weight: 700; background: #FFFFFF; border: 1px solid var(--color-border); padding: 2px 8px; border-radius: 4px;">SCF-REF</code>
          </div>
        </div>

        <div class="p-4" style="background: #FAFBFD; border: 1px solid var(--color-border); border-radius: var(--radius-sm); font-size: 13.5px; color: var(--color-text-secondary); max-width: 480px; margin-left: auto; margin-right: auto; line-height: 1.6;">
          <strong style="color: var(--color-ink); display: block; margin-bottom: 4px;">Contact SCIFINITY to Confirm</strong>
          Reach us via
          <a href="https://wa.me/88${SCIFINITY_OWNER_DATA.contact.whatsapp.replace(/\D/g, '')}" target="_blank" rel="noopener noreferrer" style="color: var(--color-navy); font-weight: 700; text-decoration: underline;">WhatsApp (${SCIFINITY_OWNER_DATA.contact.whatsapp})</a>,
          <a href="tel:${SCIFINITY_OWNER_DATA.contact.phoneFormatted.replace(/[^\d+]/g, '')}" style="color: var(--color-navy); font-weight: 700; text-decoration: underline;">Phone (${SCIFINITY_OWNER_DATA.contact.phone})</a>, or
          <a href="mailto:${SCIFINITY_OWNER_DATA.contact.email}" style="color: var(--color-navy); font-weight: 700; text-decoration: underline;">${SCIFINITY_OWNER_DATA.contact.email}</a>.
        </div>
      </div>
    </div>

    <style>
      @keyframes spin {
        to { transform: rotate(360deg); }
      }
    </style>
  `;
}

/**
 * Binds query-param pre-population, live character count, validation,
 * mocked/live submission, and reset handlers for #scifinityAdmissionForm.
 * Guarded with dataset.bound so repeated renders never register duplicate listeners.
 */
export function bindAdmissionFormEvents(): void {
  const form = document.getElementById('scifinityAdmissionForm') as HTMLFormElement | null;
  if (!form || form.dataset.bound === 'true') return;
  form.dataset.bound = 'true';

  const urlParams = new URLSearchParams(window.location.search);
  const progParam = urlParams.get('prog');
  const locParam = urlParams.get('loc');
  const typeParam = urlParams.get('type');

  const programSelect = document.getElementById('currentProgram') as HTMLSelectElement | null;
  const locationSelect = document.getElementById('preferredLocation') as HTMLSelectElement | null;
  const reasonTextarea = document.getElementById('reasonForApplying') as HTMLTextAreaElement | null;

  if (progParam && programSelect) {
    if (progParam === 'ssc') programSelect.value = 'SSC';
    else if (progParam === 'hsc') programSelect.value = 'HSC';
    else if (progParam === 'admission') programSelect.value = 'Admission Test';
  }

  if (locParam && locationSelect) {
    if (locParam === 'uttara') locationSelect.value = 'Uttara';
    else if (locParam === 'patuatuli') locationSelect.value = 'Patuatuli';
  }

  if (typeParam === 'golden-seat' && reasonTextarea) {
    reasonTextarea.placeholder = 'Please explain your financial context and personal passion for learning (Golden Seat Application)...';
  } else if (typeParam === 'nomination' && reasonTextarea) {
    reasonTextarea.placeholder = 'Please specify the name of the peer you are nominating, why they deserve the Golden Seat, and their academic diligence...';
  } else if (typeParam === 'consultation' && reasonTextarea) {
    reasonTextarea.placeholder = 'Please describe the topics, study issues, or academic guidance you would like to discuss in your 30-minute consultation (Students & Parents/Guardians welcome)...';
  }

  const reasonInput = document.getElementById('reasonForApplying') as HTMLTextAreaElement | null;
  const charCount = document.getElementById('charCount');

  if (reasonInput && charCount) {
    reasonInput.addEventListener('input', () => {
      const len = reasonInput.value.length;
      charCount.textContent = `${len} / 15 min`;
      charCount.style.color = len >= 15 ? 'var(--color-success)' : 'var(--color-text-muted)';
    });
  }

  const clearFieldError = (field: string) => {
    const errorEl = document.getElementById(`${field}Error`);
    const inputEl = document.getElementById(field);
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.style.display = 'none';
    }
    if (inputEl) {
      inputEl.classList.remove('is-invalid');
      inputEl.removeAttribute('aria-invalid');
      const remaining = (inputEl.getAttribute('aria-describedby') || '')
        .split(/\s+/)
        .filter(id => id && id !== `${field}Error`);
      if (remaining.length > 0) {
        inputEl.setAttribute('aria-describedby', remaining.join(' '));
      } else {
        inputEl.removeAttribute('aria-describedby');
      }
    }
  };

  const readPayload = () => {
    const formData = new FormData(form);
    return {
      fullName: (formData.get('fullName') as string) || '',
      email: (formData.get('email') as string) || '',
      currentProgram: (formData.get('currentProgram') as any) || '',
      targetSubjects: formData.getAll('targetSubjects') as string[],
      phoneNumber: (formData.get('phoneNumber') as string) || '',
      preferredLocation: (formData.get('preferredLocation') as any) || '',
      preferredBatch: (formData.get('preferredBatch') as any) || '',
      reasonForApplying: (formData.get('reasonForApplying') as string) || ''
    };
  };

  const formFields = ['fullName', 'email', 'currentProgram', 'targetSubjects', 'phoneNumber', 'preferredLocation', 'preferredBatch', 'reasonForApplying'] as const;
  formFields.forEach(field => {
    if (field === 'targetSubjects') {
      form.querySelectorAll('input[name="targetSubjects"]').forEach(cb => {
        cb.addEventListener('change', () => {
          const { errors } = validateAdmissionForm(readPayload());
          if (!errors.targetSubjects) {
            clearFieldError('targetSubjects');
          }
        });
      });
      return;
    }
    const el = document.getElementById(field);
    if (!el) return;
    const onEdit = () => {
      if (!el.classList.contains('is-invalid')) return;
      const { errors } = validateAdmissionForm(readPayload());
      if (!errors[field]) {
        clearFieldError(field);
      }
    };
    el.addEventListener('input', onEdit);
    el.addEventListener('change', onEdit);
  });

  let activeReferenceId: string | null = null;
  form.addEventListener('input', () => {
    activeReferenceId = null;
  });

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const formData = new FormData(form);
    const honeypot = (formData.get('_website_hp') as string) || '';
    const payload = readPayload();

    const { isValid, errors } = validateAdmissionForm(payload);

    // Reset errors
    formFields.forEach(clearFieldError);

    if (!isValid) {
      let firstInvalid: HTMLElement | null = null;
      Object.entries(errors).forEach(([field, msg]) => {
        const errorEl = document.getElementById(`${field}Error`);
        const inputEl = document.getElementById(field);
        if (errorEl && msg) {
          errorEl.textContent = msg;
          errorEl.style.display = 'block';
        }
        if (inputEl) {
          const focusTarget = field === 'targetSubjects'
            ? (inputEl.querySelector('input[type="checkbox"]') as HTMLElement | null) || inputEl
            : inputEl;
          if (!firstInvalid) firstInvalid = focusTarget;
          inputEl.classList.add('is-invalid');
          inputEl.setAttribute('aria-invalid', 'true');
          const describedBy = (inputEl.getAttribute('aria-describedby') || '')
            .split(/\s+/)
            .filter(Boolean);
          if (!describedBy.includes(`${field}Error`)) {
            describedBy.push(`${field}Error`);
          }
          inputEl.setAttribute('aria-describedby', describedBy.join(' '));
        }
      });
      (firstInvalid as HTMLElement | null)?.focus();
      return;
    }

    // Show Loading State on Button
    const submitBtn = document.getElementById('submitBtn') as HTMLButtonElement | null;
    const btnSpinner = document.getElementById('btnSpinner');
    const btnText = document.getElementById('btnText');

    if (submitBtn && btnSpinner && btnText) {
      submitBtn.disabled = true;
      btnSpinner.style.display = 'inline-block';
      btnText.textContent = 'Submitting Application...';
    }

    const errorState = document.getElementById('formErrorState');
    const errorHeading = document.getElementById('formErrorHeading');
    const errorText = document.getElementById('formErrorText');
    if (errorState) errorState.style.display = 'none';

    // Generate idempotency referenceId before sending; reuse if retrying unchanged form
    if (!activeReferenceId) {
      activeReferenceId = generateAdmissionReferenceId();
    }

    try {
      const result = await submitAdmissionApplication(payload, honeypot, activeReferenceId);

      if (!result.success) {
        if (errorHeading) {
          errorHeading.textContent = result.timedOut
            ? 'Submission Status Uncertain (Timed Out)'
            : 'Submission Failed';
        }
        if (errorState && errorText) {
          errorText.textContent = result.message || 'Submission could not be completed. Please try again.';
          errorState.style.display = 'block';
        }
        return;
      }

      const formContainer = document.getElementById('admissionFormContainer');
      const successState = document.getElementById('formSuccessState');
      const unverifiedState = document.getElementById('formUnverifiedState');
      const successHeadingEl = document.getElementById('successHeading');
      const refCodeEl = document.getElementById('successRefCode');
      const applicantTextEl = document.getElementById('successApplicantText');
      const unverifiedRefCodeEl = document.getElementById('unverifiedRefCode');
      const unverifiedApplicantTextEl = document.getElementById('unverifiedApplicantText');

      if (form && formContainer && result.unverifiedResponse) {
        if (errorState) errorState.style.display = 'none';
        if (successState) successState.style.display = 'none';
        form.style.display = 'none';

        if (unverifiedState) {
          unverifiedState.style.display = 'block';
        }
        if (unverifiedRefCodeEl && result.referenceId) {
          unverifiedRefCodeEl.textContent = result.referenceId;
        }
        if (unverifiedApplicantTextEl) {
          unverifiedApplicantTextEl.textContent = 'We could not verify whether your application was processed. Please contact SCIFINITY and provide your Reference ID before submitting again. This will help prevent duplicate applications.';
        }
      } else if (form && successState && formContainer) {
        if (errorState) errorState.style.display = 'none';
        if (unverifiedState) unverifiedState.style.display = 'none';
        form.style.display = 'none';
        successState.style.display = 'block';

        if (successHeadingEl) {
          successHeadingEl.textContent = 'Application Received';
        }
        if (refCodeEl && result.referenceId) {
          refCodeEl.textContent = result.referenceId;
        }
        if (applicantTextEl) {
          applicantTextEl.textContent = `Thank you, ${result.applicantName || 'Applicant'}. Your application has been logged.`;
        }

        const resetBtn = document.getElementById('resetFormBtn');
        if (resetBtn && resetBtn.dataset.bound !== 'true') {
          resetBtn.dataset.bound = 'true';
          resetBtn.addEventListener('click', () => {
            activeReferenceId = null;
            form.reset();
            formFields.forEach(clearFieldError);
            if (successHeadingEl) {
              successHeadingEl.textContent = 'Application Received';
            }
            if (charCount) {
              charCount.textContent = '0 / 15 min';
              charCount.style.color = 'var(--color-text-muted)';
            }
            if (errorState) errorState.style.display = 'none';
            if (unverifiedState) unverifiedState.style.display = 'none';
            form.style.display = 'block';
            successState.style.display = 'none';
          });
        }
      }
    } catch {
      if (errorHeading) errorHeading.textContent = 'Submission Failed';
      if (errorState && errorText) {
        errorText.textContent = 'Submission could not be completed. Please try again.';
        errorState.style.display = 'block';
      }
    } finally {
      if (submitBtn && btnSpinner && btnText) {
        submitBtn.disabled = false;
        btnSpinner.style.display = 'none';
        btnText.textContent = 'Submit Application for Evaluation';
      }
    }
  });
}
