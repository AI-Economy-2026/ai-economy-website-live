'use client';

import { useEffect, useState } from 'react';

const FORM = 'https://api.leadconnectorhq.com/widget/form/YiMaMMk32YmHgpIMEHEH';

export function ContactForm() {
  // Pass the enquiry topic (e.g. ?enquiry=ai-ads-waitlist) through to a hidden GHL field for tagging.
  const [src, setSrc] = useState(FORM);
  useEffect(() => {
    const enquiry = new URLSearchParams(window.location.search).get('enquiry');
    if (enquiry && /^[a-z0-9-]{1,60}$/.test(enquiry)) setSrc(`${FORM}?enquiry=${enquiry}`);
  }, []);

  useEffect(() => {
    if (document.getElementById('leadconnector-form-script')) return;
    const script = document.createElement('script');
    script.src = 'https://link.msgsndr.com/js/form_embed.js';
    script.id = 'leadconnector-form-script';
    document.body.appendChild(script);
  }, []);

  return (
    <div style={{ width: '100%', height: '568px' }}>
      <iframe
        src={src}
        style={{ width: '100%', height: '100%', border: 'none', borderRadius: '8px' }}
        id="inline-YiMaMMk32YmHgpIMEHEH"
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name="Contact Us Form - AI Economy website"
        data-height="568"
        data-layout-iframe-id="inline-YiMaMMk32YmHgpIMEHEH"
        data-form-id="YiMaMMk32YmHgpIMEHEH"
        title="Contact Us Form - AI Economy website"
      />
    </div>
  );
}
