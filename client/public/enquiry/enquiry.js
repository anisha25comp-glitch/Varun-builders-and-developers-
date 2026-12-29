(() => {
  const form = document.querySelector('#whatsapp-enquiry-form');
  if (!form) return;

  const phoneField = form.elements.namedItem('phone');
  phoneField.addEventListener('input', () => {
    const digits = phoneField.value.replace(/\D/g, '');
    phoneField.setCustomValidity(
      digits.length === 10 ? '' : 'Enter a 10-digit Indian mobile number.'
    );
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!form.reportValidity()) return;

    const values = new FormData(form);
    const email = String(values.get('email') || '').trim();
    const lines = [
      'Hello Varun Builders & Developers, I would like to make an enquiry.',
      `Name: ${String(values.get('name')).trim()}`,
      `Mobile / WhatsApp: +91 ${String(values.get('phone')).trim()}`,
    ];
    if (email) lines.push(`Email: ${email}`);
    lines.push(
      `Project: ${String(values.get('project')).trim()}`,
      `Message: ${String(values.get('message')).trim()}`
    );

    const whatsappUrl = `https://wa.me/919004659331?text=${encodeURIComponent(lines.join('\n'))}`;
    window.location.assign(whatsappUrl);
  });
})();
