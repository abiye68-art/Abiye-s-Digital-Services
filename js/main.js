// ============================================================
//  Abiye's Digital Services — main.js
// ============================================================

// Auto copyright year
document.getElementById('year').textContent = new Date().getFullYear();

// ── MOBILE NAV ──
function toggleNav() {
  document.getElementById('mobile-nav').classList.toggle('open');
}
function closeNav() {
  document.getElementById('mobile-nav').classList.remove('open');
}

// Close mobile nav when clicking outside
document.addEventListener('click', function (e) {
  const nav    = document.getElementById('mobile-nav');
  const burger = document.querySelector('.burger');
  if (nav.classList.contains('open') && !nav.contains(e.target) && !burger.contains(e.target)) {
    nav.classList.remove('open');
  }
});

// ── FORM SUBMISSION via Formspree ──
async function handleSubmit(e) {
  e.preventDefault();

  const form     = document.getElementById('support-form');
  const btn      = form.querySelector('.submit-btn');
  const original = btn.innerHTML;

  // Grab all values
  const name     = document.getElementById('name').value.trim();
  const phone    = document.getElementById('phone').value.trim();
  const email    = document.getElementById('email').value.trim();
  const business = document.getElementById('business').value.trim() || 'Not provided';
  const service  = document.getElementById('service').value         || 'Not specified';
  const budget   = document.getElementById('budget').value          || 'Not specified';
  const urgency  = document.querySelector('input[name="urgency"]:checked')?.value || 'Not specified';
  const issue    = document.getElementById('issue').value.trim();
  const contact  = document.getElementById('contact-time').value    || 'No preference';

  // Show loading state
  btn.innerHTML   = '⏳ &nbsp;Sending...';
  btn.disabled    = true;

  try {
    const response = await fetch('https://formspree.io/f/xlgpbper', {
      method:  'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name,
        phone,
        email,
        business,
        service,
        budget,
        urgency,
        contact_time: contact,
        message:      issue,
        _subject:     `[Abiye Digital Services] New Request — ${service} — ${name}`,
        _replyto:     email
      })
    });

    if (response.ok) {
      // Success — show modal and reset
      document.getElementById('success-name').textContent = name.split(' ')[0];
      document.getElementById('success').classList.add('show');
      form.reset();
    } else {
      const data = await response.json();
      alert('Something went wrong sending your request. Please email abiyejackuk@yahoo.co.uk directly.');
      console.error('Formspree error:', data);
    }
  } catch (err) {
    alert('Could not send your request — please check your internet connection and try again.');
    console.error('Network error:', err);
  }

  // Restore button
  btn.innerHTML = original;
  btn.disabled  = false;
}

// Close modal on backdrop click
document.getElementById('success').addEventListener('click', function (e) {
  if (e.target === this) this.classList.remove('show');
});

// Close modal on Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') document.getElementById('success').classList.remove('show');
});

// ── SMOOTH SCROLL with sticky header offset ──
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 70;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── COPYRIGHT ──
console.log(
  '%c© Abiye\'s Digital Services — All rights reserved.\nUnauthorised copying of this website is prohibited.',
  'color: #008751; font-weight: bold; font-size: 13px;'
);
