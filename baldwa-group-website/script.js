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

<<<<<<< HEAD
// Fabric cards open a detail panel. The enquiry button carries the selected
// fabric into the existing enquiry form.
const fabricDialog = document.getElementById('fabricDialog');
const fabricCards = document.querySelectorAll('.product-card[data-fabric]');
const fabricInfo = {
  twill: { title: 'Twill', description: 'A weave recognized by its diagonal wale or rib. Twill constructions are valued for their distinctive surface, flexible drape and practical durability.', character: 'Diagonal rib pattern', uses: 'Chinos, uniforms and workwear' },
  drill: { title: 'Drill', description: 'A durable twill-based fabric construction commonly selected where a firm handle and hard-wearing performance are important.', character: 'Pronounced diagonal weave; often a firm handle', uses: 'Utility garments, industrial clothing and uniforms' },
  plain: { title: 'Plain', description: 'A foundational weave in which warp and weft yarns interlace in a simple over-one, under-one sequence, creating a balanced and versatile fabric.', character: 'Simple, balanced interlacement', uses: 'Shirting, linings and base fabrics' },
  matty: { title: 'Matty', description: 'A textured basket-style construction with a more visible surface than a basic plain weave. The exact texture depends on the selected yarn and weave specification.', character: 'Basket-like, textured surface', uses: 'Smart-casual and summer apparel' },
  oxford: { title: 'Oxford', description: 'A basket-weave shirting construction that creates a subtle, textured surface and a balance of softness and everyday durability.', character: 'Basket weave with a visible grain', uses: 'Formal and semi-formal shirting, uniforms' },
  herringbone: { title: 'Herringbone', description: 'A variation of twill in which the diagonal direction reverses at intervals, creating a recognizable V-shaped zigzag pattern.', character: 'Repeating V-shaped / zigzag pattern', uses: 'Premium shirting, jackets and trousers' },
  satin: { title: 'Satin', description: 'A weave structure that uses longer yarn floats to create a smoother face and a more lustrous appearance. The finish depends on yarn and finishing choices.', character: 'Smooth face with a refined sheen', uses: 'Dress shirting, linings and occasion wear' }
};

function openFabricDetails(card) {
  if (!fabricDialog) return;
  const key = card.dataset.fabric;
  const info = fabricInfo[key];
  if (!info) return;
  const image = card.querySelector('.swatch img');
  document.getElementById('fabricDialogTitle').textContent = info.title;
  document.getElementById('fabricDialogDescription').textContent = info.description;
  document.getElementById('fabricDialogCharacter').textContent = info.character;
  document.getElementById('fabricDialogUses').textContent = info.uses;
  const dialogImage = document.getElementById('fabricDialogImage');
  dialogImage.src = image ? image.src : '';
  dialogImage.alt = image ? image.alt : `${info.title} fabric texture`;
  fabricDialog.dataset.selectedFabric = info.title;
  fabricDialog.showModal();
}

fabricCards.forEach((card) => {
  card.addEventListener('click', (event) => {
    event.preventDefault();
    openFabricDetails(card);
  });
  card.addEventListener('keydown', (event) => {
    if (event.target !== card) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openFabricDetails(card);
    }
  });
});

const closeFabricDialog = document.getElementById('closeFabricDialog');
if (closeFabricDialog && fabricDialog) closeFabricDialog.addEventListener('click', () => fabricDialog.close());
if (fabricDialog) {
  fabricDialog.addEventListener('click', (event) => {
    if (event.target === fabricDialog) fabricDialog.close();
  });
}

const fabricEnquireButton = document.getElementById('fabricEnquireButton');
if (fabricEnquireButton) {
  fabricEnquireButton.addEventListener('click', () => {
    const selectedFabric = fabricDialog ? fabricDialog.dataset.selectedFabric : '';
    const typeSelect = enquiryForm ? enquiryForm.querySelector('[name="enquiryType"]') : null;
    const specificationsField = enquiryForm ? enquiryForm.querySelector('[name="specifications"]') : null;
    if (typeSelect) typeSelect.value = 'Fabric order / sourcing';
    if (specificationsField && selectedFabric) {
      const existing = specificationsField.value.trim();
      const line = `Selected fabric: ${selectedFabric}`;
      if (!existing.includes(line)) specificationsField.value = existing ? `${line}\n${existing}` : line;
    }
    if (fabricDialog) fabricDialog.close();
    const contactSection = document.getElementById('contact');
    if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      const nameField = enquiryForm ? enquiryForm.querySelector('[name="name"]') : null;
      if (nameField) nameField.focus({ preventScroll: true });
    }, 450);
  });
}


=======
>>>>>>> 00bf678fe7168e3742b227055d3173b33a5c1996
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

<<<<<<< HEAD
    const selectedFabricMatch = String(specifications).match(/Selected fabric: ([^\n]+)/i);
    const subject = `Website enquiry - ${enquiryType}${selectedFabricMatch ? ` - ${selectedFabricMatch[1]}` : ''}`;
=======
    const subject = `Website enquiry - ${enquiryType}`;
>>>>>>> 00bf678fe7168e3742b227055d3173b33a5c1996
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
