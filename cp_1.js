// ============================================================
//  USF Feedback Form — cp_1.js
//  Author : Luis Victor Buriti | luisvictor@usf.edu
//  Course : Web Development / Event-Driven Programming
// ============================================================

// ── 1. ELEMENT REFERENCES ───────────────────────────────────
const pageWrapper      = document.getElementById('page-wrapper');
const fieldsContainer  = document.getElementById('fields-container');
const submitBtn        = document.getElementById('submit-btn');
const feedbackDisplay  = document.getElementById('feedback-display');
const tooltipBox       = document.getElementById('tooltip-box');

const nameInput        = document.getElementById('name');
const emailInput       = document.getElementById('email');
const commentsInput    = document.getElementById('comments');

const nameCount        = document.getElementById('name-count');
const emailCount       = document.getElementById('email-count');
const commentsCount    = document.getElementById('comments-count');

const nameError        = document.getElementById('name-error');
const emailError       = document.getElementById('email-error');
const commentsError    = document.getElementById('comments-error');


// ── 2. UTILITY: UPDATE CHAR COUNTER ─────────────────────────
function updateCharCount(input, counterEl) {
  const current = input.value.length;
  const max     = input.maxLength;

  counterEl.textContent = `${current} / ${max}`;

  counterEl.classList.remove('near-limit', 'at-limit');

  const pct = current / max;
  if (pct >= 1)         counterEl.classList.add('at-limit');
  else if (pct >= 0.80) counterEl.classList.add('near-limit');
}


// ── 3. REAL-TIME CHARACTER COUNT ────────────────────────────
nameInput.addEventListener('input', () => updateCharCount(nameInput, nameCount));
emailInput.addEventListener('input', () => updateCharCount(emailInput, emailCount));
commentsInput.addEventListener('input', () => updateCharCount(commentsInput, commentsCount));


// ── 4. TOOLTIP LOGIC ─────────────────────────────────────────
function showTooltip(text, mouseX, mouseY) {
  tooltipBox.textContent = text;
  tooltipBox.classList.remove('hidden');

  let top  = mouseY + 14;
  let left = mouseX + 8;

  // Keep tooltip inside the viewport
  if (left + 250 > window.innerWidth - 10) {
    left = window.innerWidth - 260;
  }

  tooltipBox.style.top  = `${top}px`;
  tooltipBox.style.left = `${left}px`;
}

function hideTooltip() {
  tooltipBox.classList.add('hidden');
}

// Event delegation — one listener on the parent handles all field-groups
fieldsContainer.addEventListener('mouseover', (e) => {
  const fieldGroup = e.target.closest('.field-group');
  if (fieldGroup && fieldGroup.dataset.tooltip) {
    showTooltip(fieldGroup.dataset.tooltip, e.clientX, e.clientY);
  }
});

fieldsContainer.addEventListener('mouseout', (e) => {
  const fieldGroup = e.target.closest('.field-group');
  if (fieldGroup) hideTooltip();
});

fieldsContainer.addEventListener('mousemove', (e) => {
  if (!tooltipBox.classList.contains('hidden')) {
    let top  = e.clientY + 14;
    let left = e.clientX + 8;
    if (left + 250 > window.innerWidth - 10) left = window.innerWidth - 260;
    tooltipBox.style.top  = `${top}px`;
    tooltipBox.style.left = `${left}px`;
  }
});


// ── 5. VALIDATION HELPERS ────────────────────────────────────
function showError(input, msgEl, message) {
  msgEl.textContent = message;
  input.classList.add('input-error');
  input.classList.remove('input-valid');
}

function clearError(input, msgEl) {
  msgEl.textContent = '';
  input.classList.remove('input-error');
  input.classList.add('input-valid');
}

function isValidEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

function validateForm() {
  let isValid = true;

  if (nameInput.value.trim() === '') {
    showError(nameInput, nameError, 'Please enter your full name.');
    isValid = false;
  } else {
    clearError(nameInput, nameError);
  }

  if (emailInput.value.trim() === '') {
    showError(emailInput, emailError, 'Please enter your email address.');
    isValid = false;
  } else if (!isValidEmail(emailInput.value.trim())) {
    showError(emailInput, emailError, 'Please enter a valid email (e.g. you@usf.edu).');
    isValid = false;
  } else {
    clearError(emailInput, emailError);
  }

  if (commentsInput.value.trim() === '') {
    showError(commentsInput, commentsError, 'Please enter a comment before submitting.');
    isValid = false;
  } else {
    clearError(commentsInput, commentsError);
  }

  return isValid;
}

// Clear errors as the user fixes each field
nameInput.addEventListener('input', () => {
  if (nameInput.value.trim() !== '') clearError(nameInput, nameError);
});

emailInput.addEventListener('input', () => {
  if (isValidEmail(emailInput.value.trim())) clearError(emailInput, emailError);
});

commentsInput.addEventListener('input', () => {
  if (commentsInput.value.trim() !== '') clearError(commentsInput, commentsError);
});


// ── 6. SUBMIT HANDLER ────────────────────────────────────────
submitBtn.addEventListener('click', (e) => {
  e.stopPropagation(); // Prevent click from bubbling to page-wrapper

  if (!validateForm()) return;

  const now       = new Date();
  const timestamp = now.toLocaleString('en-US', {
    month: 'short', day: 'numeric', year: 'numeric',
    hour: '2-digit', minute: '2-digit'
  });

  const submittedName    = nameInput.value.trim();
  const submittedEmail   = emailInput.value.trim();
  const submittedComment = commentsInput.value.trim();

  appendFeedbackEntry(submittedName, submittedEmail, submittedComment, timestamp);
  resetForm();
});


// ── 7. APPEND FEEDBACK ENTRY ─────────────────────────────────
function appendFeedbackEntry(name, email, comment, timestamp) {
  // Remove the empty-state placeholder if it exists
  const emptyMsg = feedbackDisplay.querySelector('.feedback-empty');
  if (emptyMsg) emptyMsg.remove();

  const entry = document.createElement('div');
  entry.classList.add('feedback-entry');

  const header = document.createElement('div');
  header.classList.add('entry-header');

  const nameEl = document.createElement('span');
  nameEl.classList.add('entry-name');
  nameEl.textContent = name;

  const emailEl = document.createElement('span');
  emailEl.classList.add('entry-email');
  emailEl.textContent = email;

  const timeEl = document.createElement('span');
  timeEl.classList.add('entry-timestamp');
  timeEl.textContent = timestamp;

  header.appendChild(nameEl);
  header.appendChild(emailEl);
  header.appendChild(timeEl);

  const commentEl = document.createElement('p');
  commentEl.classList.add('entry-comment');
  commentEl.textContent = comment;

  entry.appendChild(header);
  entry.appendChild(commentEl);

  // Newest entries appear at the top
  feedbackDisplay.prepend(entry);
}


// ── 8. FORM RESET ────────────────────────────────────────────
function resetForm() {
  nameInput.value     = '';
  emailInput.value    = '';
  commentsInput.value = '';

  updateCharCount(nameInput,     nameCount);
  updateCharCount(emailInput,    emailCount);
  updateCharCount(commentsInput, commentsCount);

  [nameInput, emailInput, commentsInput].forEach(el => {
    el.classList.remove('input-valid', 'input-error');
  });
}


// ── 9. EVENT DELEGATION — focus highlight ────────────────────
// focusin/focusout bubble up, so one listener on the parent catches all inputs
fieldsContainer.addEventListener('focusin', (e) => {
  if (e.target.classList.contains('field-input')) {
    e.target.closest('.field-group').classList.add('field-focused');
  }
});

fieldsContainer.addEventListener('focusout', (e) => {
  if (e.target.classList.contains('field-input')) {
    e.target.closest('.field-group').classList.remove('field-focused');
  }
});


// ── 10. stopPropagation — background click guard ─────────────
// Clicks on the page background won't accidentally trigger form logic
pageWrapper.addEventListener('click', (e) => {
  if (e.target === pageWrapper) {
    e.stopPropagation();
    hideTooltip();
  }
});