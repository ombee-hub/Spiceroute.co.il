// Legal pages — English. Same structure as the Agrosoft site and the OMBee demo:
// title band, intro box with update date, "On this page" (built from the sections), sections with a side bar, contact cards.
// Accessibility & Privacy follow the Agrosoft wording, adapted to the Inn. Terms: the Inn's original English text.

const cards = rows => `<div class="lcards">${rows.map(([k, v, href]) =>
  `<div class="lcard"><span>${k}</span>${href ? `<a href="${href}"${/^https?:/.test(href) ? ' target="_blank" rel="noopener"' : ''}>${v}</a>` : `<b>${v}</b>`}</div>`).join('')}</div>`;
const checks = items => `<ul class="lchecks">${items.map(i => `<li>${i}</li>`).join('')}</ul>`;

const CONTACT = [
  ['Phone / WhatsApp', '+972-52-3666476', 'tel:+972523666476'],
  ['Email', 'inndesert@gmail.com', 'mailto:inndesert@gmail.com'],
  ['Address', 'Spice Route Inn, Moshav Tsofar, Israel'],
];

module.exports = {
  // ======================================================================
  accessibility: {
    title: 'Accessibility Statement',
    subtitle: 'Committed to full accessibility for everyone',
    updated: 'Last updated: December 2026',
    intro: 'Spice Route Inn believes that everyone should be able to use this website easily and comfortably, including people with disabilities. We keep improving the accessibility of the website and the Inn, and we welcome you to contact us with any issue or suggestion.',
    sections: [
      { id: 'level', title: 'Accessibility level', html: `
<p>The website was made accessible in accordance with the Israeli Equal Rights for Persons with Disabilities Regulations (Service Accessibility Adjustments), 5773-2013, and Israeli Standard 5568, which is based on the WCAG guidelines at level AA. The website is adapted to common browsers and to use on mobile phones and tablets, in Hebrew and English.</p>` },
      { id: 'done', title: 'What we did to make the website accessible', html: `
<ul>
  <li>A clear page structure, with headings and HTML tags used by meaning, so screen readers can navigate easily</li>
  <li>A "Skip to content" link at the top of every page, to bypass the menu</li>
  <li>Full keyboard navigation — Tab moves between links, Enter activates a link and Esc closes menus, galleries and windows</li>
  <li>Alternative text for images that convey information</li>
  <li>Sufficient color contrast between text and background</li>
  <li>A responsive website that can be zoomed in the browser without content being cut off</li>
  <li>Every field in the contact form has a clear label</li>
  <li>If "reduce motion" is set in the operating system, animations on the website are reduced automatically</li>
</ul>` },
      { id: 'widget', title: 'The accessibility menu', html: `
<p>Every page has a fixed accessibility button in the bottom-left corner. It opens the accessibility menu, where you can turn on the following adjustments:</p>
${checks(['Higher contrast (two levels, including inverted colors)', 'Highlight links', 'Bigger text (three levels)', 'Text spacing', 'Pause animations', 'Hide images', 'Simple, readable font (dyslexia support)', 'Big mouse cursor', 'Taller line height (two levels)', 'Text alignment', 'Grayscale display', 'Reading guide that follows the cursor'])}
<p>The menu can also be operated with the keyboard and closed with the Esc key. One button resets all settings, and your choices are saved in the browser and applied again on your next visit.</p>` },
      { id: 'zoom', title: 'Zooming in the browser', html: `
<p>To zoom in, press <b>Ctrl</b> and <b>+</b> together; to zoom out, press <b>Ctrl</b> and <b>-</b>. The <b>F11</b> key shows the website in full screen, and pressing it again returns to the normal view.</p>` },
      { id: 'limits', title: 'Known limitations', html: `
<p>Despite our efforts, some parts of the website may not yet be fully accessible. Some content is loaded from external services — fonts (Google Fonts), the directions map (Google Maps), the video (YouTube) and the room booking system — and we do not fully control how they are displayed. Found a problem? We would be glad to hear about it and fix it.</p>` },
      { id: 'onsite', title: 'Accessibility at the Inn', html: `
<ul>
  <li>Accessible parking — available</li>
  <li>Wheelchair access — available in the shared areas. Guests may ask the staff for mobility assistance if needed (a Club Car shuttle is available)</li>
  <li>Accessible restrooms — available</li>
  <li>The guest units do not meet accessibility standards — we are happy to answer individual inquiries and assist with adjustments where possible</li>
</ul>
<p>Coming with special needs? Let us know in advance and we will arrange whatever adjustments we can.</p>` },
      { id: 'contact', title: 'Contacting the accessibility coordinator', html: `
<p>Encountered an accessibility issue on the website or at the Inn, or have a suggestion for improvement? Contact us and we will handle it promptly. To help us, please mention the page where the problem occurred, what you were trying to do, and which browser and device you used.</p>
${cards([['Accessibility coordinator', 'Netta Israelovitz'], ['Phone', '+972-50-8229955', 'tel:+972508229955'], ['Email', 'nettaravins@gmail.com', 'mailto:nettaravins@gmail.com']])}` },
    ],
  },

  // ======================================================================
  privacy: {
    title: 'Privacy Policy',
    subtitle: 'Spice Route Inn Ltd.',
    updated: 'Last updated: December 2026',
    intro: 'This policy explains what information is collected on the Spice Route Inn website, how it is used and what rights you have.',
    sections: [
      { id: 'what', title: 'What is this privacy policy?', html: `
<p>Spice Route Inn Ltd. (hereinafter: "the Inn") respects the privacy of the users of its website, operating at <a href="https://spiceroute.co.il">spiceroute.co.il</a> and at any other address at the Inn's discretion (hereinafter: "the website").</p>
<p>These terms describe how the Inn uses the information you provide and the information collected about you when you use the website. In this policy, "personal information" means any information that can reasonably be used to identify you, including your name, phone number, email address and more.</p>
<p>This policy is an integral part of the Inn's <a href="terms.html">Terms &amp; Conditions</a>. By using the website, its services and its contact forms, you consent to this policy.</p>` },
      { id: 'report', title: 'Reporting a privacy concern', html: `
<p>If you believe your privacy has been compromised while using the website, please contact us:</p>
${cards(CONTACT)}` },
      { id: 'give', title: 'Personal information you provide', html: `
<p>Using the website does not require registration or providing details. However, some actions — such as sending an inquiry through the contact form, booking a stay or joining our WhatsApp group — involve providing details such as your full name, phone number, email address, arrival dates, number of guests and special requests.</p>
<p>The contact form on the website does not store your details on the website itself: it opens a ready-made WhatsApp message to us, and the details are sent only when you choose to send it. Room bookings are made in an external booking system.</p>
<p>You are not legally required to provide your details, and doing so depends on your consent and free will — however, without them we may not be able to handle your inquiry or complete your booking. Please provide only correct, accurate and complete details. When you provide details of other guests, you confirm that you have their consent to do so.</p>` },
      { id: 'collected', title: 'Information collected while using the website', html: `
<p>When you use the website, technical information about your use may be collected, such as the pages you viewed, time spent on the site, IP address, browser type, operating system and device type. The Inn may use third-party services (such as Google Analytics) to collect and analyze anonymous, statistical or aggregate information about the use of the website. This information does not identify you personally.</p>` },
      { id: 'external', title: 'Social networks and external services', html: `
<p>The website links to and uses external services: WhatsApp, Facebook, Instagram, YouTube (the Inn's video), Google Maps and Waze (directions and navigation), and the room booking system. Using these services is separate from the website and subject to their own privacy policies, which apply to you when you navigate to them.</p>
<p>Please note that information you share on social networks or in WhatsApp groups is not private or confidential. Use discretion when sharing information that may identify you or others.</p>` },
      { id: 'use', title: 'Use of information', html: `
<p>The details you provide and the information collected will be used solely for the following purposes:</p>
<ul>
  <li>To contact you and respond to inquiries submitted on the website</li>
  <li>To manage reservations and coordinate your stay at the Inn</li>
  <li>To improve the browsing experience, content and services on the website</li>
  <li>To send updates, promotions and marketing content — only if you have explicitly consented, for example by joining our WhatsApp group. You may unsubscribe at any time</li>
  <li>For analysis and statistics, using information that does not identify you personally</li>
  <li>For the proper operation and development of the website, and to comply with the law</li>
</ul>` },
      { id: 'third', title: 'Sharing information with third parties', html: `
<p>The Inn will not share the personal information you provided with third parties, except in the following cases:</p>
<ul>
  <li>Where necessary to complete your booking and provide the service — for example credit card clearing or the external booking system</li>
  <li>If a court order or a demand from a competent authority is received</li>
  <li>In any dispute, claim or legal proceedings between you and the Inn</li>
  <li>When the Inn believes sharing the information is necessary to prevent serious harm</li>
  <li>To share anonymous, aggregate and statistical information</li>
  <li>At your explicit request</li>
</ul>` },
      { id: 'storage', title: 'Where is the information stored?', html: `
<p>The information is stored with the Inn's service providers — including hosting, email, WhatsApp and the booking system — which may be located outside Israel. Your consent to this policy also constitutes consent to the storage of the information and its transfer outside Israel.</p>` },
      { id: 'cookies', title: 'Cookies', html: `
<p>The website uses cookies and local browser storage for its ongoing and proper operation, to collect statistical data, to adapt the website to your preferences and for information security. For example, your language choice, accessibility settings and your choice in the cookie banner are saved in your browser.</p>
<p>Cookies are small text files that your browser creates at the website's request. External services embedded in the website — such as YouTube and Google Maps — may create their own cookies.</p>
<p>If you do not want to receive cookies, you can choose "Decline" in the cookie banner or change your browser settings. Please note that disabling cookies may cause some features of the website not to work properly.</p>` },
      { id: 'security', title: 'Information security', html: `
<p>The Inn takes standard precautions to protect your information and minimize the risks of theft, damage, loss or unauthorized access. However, we cannot guarantee absolute immunity against intrusion or illegal exposure of information. By using the website, you acknowledge and accept these limitations.</p>` },
      { id: 'access', title: 'Right to review information', html: `
<p>Under the Israeli Protection of Privacy Law, 5741-1981, every person is entitled to review the information about them held in a database. A person who finds that the information is incorrect, incomplete, unclear or outdated may ask us to correct or delete it, at <a href="mailto:inndesert@gmail.com">inndesert@gmail.com</a>.</p>
<p>Please note that deleting information may prevent you from continuing to receive services from the Inn. Information the Inn is required to keep will be retained by law, but will no longer be used to contact you.</p>` },
      { id: 'changes', title: 'Changes to this policy', html: `
<p>The Inn may update this privacy policy from time to time. The binding version is the one published on the website at the time of use, and continued use of the website after a change indicates your consent to the updated policy.</p>` },
    ],
  },

  // ======================================================================
  terms: {
    title: 'Terms & Conditions',
    subtitle: 'Spice Route Inn',
    updated: 'Last updated: February 1, 2026',
    intro: 'Welcome to the Spice Route Inn! We are delighted you have chosen to stay with us. The purpose of these Terms and Conditions is to regulate the relationship between the Inn and our guests, ensuring a pleasant and safe experience for everyone. By making a reservation, you acknowledge and agree to the terms detailed below.',
    sections: [
      { id: 'booking', title: 'Booking and payment', html: `
<ul>
  <li>Reservations can be made via our website, by phone, or by email.</li>
  <li>A booking is only guaranteed once credit card details are provided for security purposes.</li>
  <li>Actual payment will be collected upon arrival at the Inn (in cash or by credit card), unless agreed otherwise in advance.</li>
  <li>Prices on the website include VAT as required by law (Note: Tourists holding a foreign passport and B2 tourist visa are legally exempt from VAT).</li>
</ul>` },
      { id: 'times', title: 'Check-in and check-out times', html: `
${cards([['Check-in', 'From 15:00 (3:00 PM)'], ['Check-out', 'Until 11:00 AM']])}
<ul>
  <li>Early check-in or late check-out is subject to prior arrangement and availability, and may incur an additional charge.</li>
  <li>On Saturdays (Shabbat) and holidays, check-in and check-out times may vary, subject to prior coordination.</li>
</ul>` },
      { id: 'cancel', title: 'Cancellation and modification policy', html: `
<p>Cancellations must be made in writing (via email or WhatsApp) and will only take effect upon confirmation of receipt by the Inn. Cancellation fees are calculated based on the date the cancellation notice is received:</p>
${cards([['Up to 7 days before arrival', 'Free of charge'], ['7 days to 48 hours before', '30% of the reservation'], ['Less than 48 hours before', '50% of the reservation'], ['No show', '50% of the reservation']])}` },
      { id: 'conduct', title: 'Code of conduct', html: `
<p>The Inn is a space of tranquility, nature, and community. To maintain this special atmosphere, we kindly ask that you adhere to the following:</p>
<ul>
  <li><b>Music and noise:</b> Loud music, amplified speakers, and karaoke systems are strictly prohibited on the premises at all times.</li>
  <li><b>Quiet hours:</b> Please maintain a quiet environment throughout the property, especially after 23:00 (11:00 PM).</li>
  <li><b>Smoking:</b> Smoking is permitted only in designated outdoor areas. Smoking inside the rooms, tents, and cabins is strictly prohibited due to fire hazards.</li>
  <li><b>Pets:</b> Bringing pets to the premises is subject to prior coordination and approval by the Inn's management.</li>
</ul>` },
      { id: 'pools', title: 'Pools and safety', html: `
<ul>
  <li>Swimming in the Inn’s pools is at the bathers' own risk. There is no lifeguard on duty.</li>
  <li>Children under the age of 12 or non-swimmers must be accompanied by a responsible adult at all times in the water.</li>
  <li>Glassware is strictly prohibited in the pool area.</li>
  <li>Guests must obey all safety instructions and signage on site.</li>
</ul>` },
      { id: 'liability', title: 'Liability and damages', html: `
<ul>
  <li>Guests are responsible for any damage or breakage to the Inn's equipment or property caused by negligent or malicious use. The Inn reserves the right to charge the guest's credit card for such damages.</li>
  <li>The Inn's management is not responsible for the loss, theft, or damage of guests' personal belongings. We recommend not leaving valuables unattended.</li>
</ul>` },
      { id: 'force', title: 'Force majeure', html: `
<p>In cases of force majeure (such as war, exceptional security situations, pandemics, or natural disasters) that prevent the hosting from taking place, the relevant legal provisions will apply. The Inn will act fairly to find an alternative solution (such as postponing the stay to a later date) or process a cancellation based on the circumstances.</p>` },
      { id: 'law', title: 'Jurisdiction', html: `
<p>These terms shall be governed by the laws of the State of Israel. Exclusive jurisdiction over any matter relating to these terms or reservations at the Inn shall be vested in the competent courts in the Southern District of Israel.</p>` },
      { id: 'service', title: 'Customer service and assistance', html: `
<p>Have a question about the terms? Need help making a reservation or clarification regarding billing? Our team is available to provide personal assistance and is happy to help, to make sure your vacation starts off on the right foot, right from the booking stage.</p>
${cards(CONTACT)}` },
    ],
  },
};
