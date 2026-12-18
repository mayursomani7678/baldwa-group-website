const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

if (menuToggle && mainNav) {
  menuToggle.addEventListener('click', () => {
    const isOpen = mainNav.classList.toggle('is-open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
    menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  mainNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mainNav.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
      menuToggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const enquiryForm = document.getElementById('enquiryForm');
const formNote = document.getElementById('formNote');

if (enquiryForm) {
  enquiryForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!enquiryForm.reportValidity()) return;

    const formData = new FormData(enquiryForm);
    const name = formData.get('name') || '';
    const company = formData.get('company') || 'Not provided';
    const email = formData.get('email') || '';
    const phone = formData.get('phone') || 'Not provided';
    const enquiryType = formData.get('enquiryType') || '';
    const specifications = formData.get('specifications') || 'Not provided';
    const message = formData.get('message') || 'Not provided';

    const subject = `Website enquiry - ${enquiryType}`;
    const body = [
      'Hello Baldwa Group,',
      '',
      'I would like to enquire about your textile manufacturing services.',
      '',
      `Name: ${name}`,
      `Company: ${company}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Enquiry type: ${enquiryType}`,
      '',
      `Fabric / construction details: ${specifications}`,
      '',
      `Additional message: ${message}`,
      '',
      'Regards,',
      name
    ].join('\n');

    // Open Gmail's web compose window instead of relying on the visitor's
    // computer having a default mail application configured for mailto: links.
    const gmailUrl = new URL('https://mail.google.com/mail/');
    gmailUrl.searchParams.set('view', 'cm');
    gmailUrl.searchParams.set('fs', '1');
    gmailUrl.searchParams.set('to', 'baldwagroup7@gmail.com');
    gmailUrl.searchParams.set('su', subject);
    gmailUrl.searchParams.set('body', body);

    const gmailTab = window.open(gmailUrl.toString(), '_blank');

    if (gmailTab) {
      // Prevent the newly opened tab from controlling this website tab.
      gmailTab.opener = null;
      if (formNote) {
        formNote.textContent = 'Gmail has opened in a new tab with your enquiry filled in. Please review it and click Send. This form does not send the email automatically.';
      }
    } else if (formNote) {
      // Give visitors a visible fallback in case their browser blocks pop-ups.
      formNote.textContent = 'Your browser blocked the new tab. ';
      const fallbackLink = document.createElement('a');
      fallbackLink.href = gmailUrl.toString();
      fallbackLink.target = '_blank';
      fallbackLink.rel = 'noopener noreferrer';
      fallbackLink.textContent = 'Click here to open your Gmail enquiry';
      formNote.appendChild(fallbackLink);
      formNote.append(' and then click Send.');
    }
  });
}
