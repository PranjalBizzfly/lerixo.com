// Trust, engagement, support, contact and legal pages from the site-architecture set.
// Facts must match src/content/marketing.ts and src/content/docs.ts. Anything not yet published
// (certifications, policies, reporting channels, addresses) is marked with a 'pending' callout.
import type { ArchPage } from './types';

const PENDING_LEGAL = 'Pending legal review. This page will be published with the final policy text. The outline below describes what it will cover.';

const CONTACT = { label: 'Contact us', to: '/contact' };

const SPEAK_UP_PENDING = 'A dedicated confidential reporting channel has not been set up yet. Until it is, use the contact form, choose the "Other" category and start the subject with "Confidential". This page will be updated when the dedicated channel is available.';

const EMERGENCY = 'If you or someone else is in immediate danger, contact your local emergency services first. The contact form is not an emergency service.';

export const TRUST_PAGES: Record<string, ArchPage> = {
  // ---------------------------------------------------------------------------
  // Trust centre
  // ---------------------------------------------------------------------------
  '/trust': {
    eyebrow: 'Trust centre',
    title: 'Trust at Website Tester',
    subtitle: 'How we protect your workspace, handle personal data and report on security, privacy and compliance.',
    primaryCta: { label: 'Security overview', to: '/security' },
    secondaryCta: { label: 'Report a vulnerability', to: '/legal/responsible-disclosure' },
    blocks: [
      { type: 'h2', text: 'What we do today' },
      { type: 'features', items: [
        { icon: 'building', title: 'Isolated workspaces', text: 'Each company workspace is isolated, so data in one is not visible from another.' },
        { icon: 'users', title: 'Role-based access', text: 'Control who in your company can view, run and manage audits.' },
        { icon: 'lock', title: 'Sign-in options', text: 'Email and password, Google, GitHub, magic link or SSO, with two-factor authentication in your security settings.' },
        { icon: 'eye', title: 'No third-party tracking', text: 'Only first-party cookies: a single session cookie that keeps you signed in.' },
      ] },
      { type: 'h2', text: 'Explore the trust centre' },
      { type: 'links', items: [
        { label: 'Security practices', to: '/trust/security', text: 'Safeguards, access controls and how we look after your account.' },
        { label: 'Privacy practices', to: '/trust/privacy', text: 'How personal data and workspace content are handled.' },
        { label: 'Compliance', to: '/trust/compliance', text: 'Our compliance programme and the documents behind it.' },
        { label: 'Certifications', to: '/trust/certifications', text: 'Where verified certifications will be listed.' },
        { label: 'Security overview', to: '/security', text: 'A short summary of how we handle your data.' },
      ] },
      { type: 'h2', text: 'Policies and agreements' },
      { type: 'links', items: [
        { label: 'Privacy policy', to: '/legal/privacy' },
        { label: 'Data processing agreement', to: '/legal/dpa' },
        { label: 'Subprocessors', to: '/legal/subprocessors' },
        { label: 'Responsible disclosure', to: '/legal/responsible-disclosure' },
      ] },
      { type: 'cta', title: 'Need answers for a security review?', text: 'Send your questionnaire or questions through the contact form and choose "Security & procurement".', primary: CONTACT, secondary: { label: 'Enterprise', to: '/enterprise' } },
    ],
    faqs: [
      { q: 'What is the trust centre for?', a: 'It brings together everything about how Website Tester protects your data: security, privacy, compliance and how to report a vulnerability. Each section links to the detailed page or policy.' },
      { q: 'Is my company data visible to other customers?', a: 'No. Each company workspace is isolated, and data in one workspace is not visible from another, even for people who belong to several companies.' },
      { q: 'Where do I report a security vulnerability?', a: 'Follow the responsible disclosure page rather than the general contact form. If you need to reach us before the final policy is published, use the contact form and mark your message as a security report.' },
      { q: 'Can you complete our vendor security questionnaire?', a: 'Send it through the contact form and choose the "Security & procurement" category. We will reply by email.' },
      { q: 'Why are some trust centre sections marked as pending?', a: 'We only publish details that are confirmed. Sections such as certifications and detailed security documentation will be filled in once they are final.' },
    ],
  },

  '/trust/security': {
    eyebrow: 'Trust centre',
    title: 'Security practices',
    subtitle: 'The safeguards built into Website Tester today, and the controls you can use to protect your own workspace.',
    primaryCta: { label: 'Security settings guide', to: '/docs/account/security' },
    secondaryCta: { label: 'Report a vulnerability', to: '/legal/responsible-disclosure' },
    blocks: [
      { type: 'h2', text: 'Safeguards in the product' },
      { type: 'features', items: [
        { icon: 'building', title: 'Per-company isolation', text: 'Workspace data is strictly isolated per company account.' },
        { icon: 'code', title: 'Scoped API keys', text: 'Company API keys are scoped, so each key only does what it was created for.' },
        { icon: 'shield', title: 'Signed webhooks', text: 'Webhooks are signed with HMAC-SHA256 so you can verify each delivery came from us.' },
        { icon: 'eye', title: 'Minimal cookies', text: 'A single first-party session cookie and no third-party tracking.' },
      ] },
      { type: 'h2', text: 'Access controls you manage' },
      { type: 'list', items: [
        'Role-based access for team members, set when you invite them and managed under Team, Roles',
        'Two-factor authentication under Settings, Security',
        'Single sign-on through your identity provider under Settings, SSO',
        'Active sessions you can review under Settings, Sessions',
        'An audit log of workspace activity under Settings, Audit log',
      ] },
      { type: 'callout', tone: 'pending', text: 'Detailed documentation on infrastructure, encryption and internal monitoring will be published here once confirmed.' },
      { type: 'cta', title: 'Questions about our security?', primary: CONTACT, secondary: { label: 'Trust centre', to: '/trust' } },
    ],
    faqs: [
      { q: 'How do I turn on two-factor authentication?', a: 'Open Settings, Security in the app to manage two-factor authentication. Supported methods and recovery options will be documented in the two-factor guide.' },
      { q: 'Can I limit what a team member can do?', a: 'Yes. Team members get role-based access, so you choose who can view, run and manage audits.' },
      { q: 'How can I check that a webhook really came from Website Tester?', a: 'Every webhook is signed with HMAC-SHA256. Use the signing secret to verify each delivery before acting on it.' },
      { q: 'Can I see who is signed in to my account?', a: 'Yes. Settings, Sessions shows your active sessions, and Settings, Audit log records activity in your workspace.' },
      { q: 'Do you publish details about encryption and hosting?', a: 'Not yet. Infrastructure and encryption details will be added to this page once they are confirmed.' },
    ],
  },

  '/trust/privacy': {
    eyebrow: 'Trust centre',
    title: 'Privacy practices',
    subtitle: 'What we keep, how long we keep it and how you stay in control of your data.',
    primaryCta: { label: 'Privacy policy', to: '/legal/privacy' },
    secondaryCta: { label: 'Data retention', to: '/docs/account/data-retention' },
    blocks: [
      { type: 'h2', text: 'How we handle data today' },
      { type: 'list', items: [
        'Cookies: one first-party session cookie to keep you signed in, and no third-party tracking',
        'Isolation: each company workspace is isolated from every other workspace',
        'Retention: uptime pings are deleted after 90 days; audit history and resolved-issue trails are kept for the lifetime of the project',
        'AI: summaries and patches only run on the AI provider key you add, and no audit data is sent to an AI provider for them if you add no key',
        'Payments: processed by Stripe and Razorpay',
      ] },
      { type: 'h2', text: 'Staying in control' },
      { type: 'steps', items: [
        { title: 'Export your data', text: 'Use Settings, Data export, or download reports as PDF, JSON or CSV.' },
        { title: 'Control share links', text: 'Choose when a report share link expires. On the Free plan, links last 7 days.' },
        { title: 'Choose your AI provider', text: 'AI features are optional, and you decide which provider processes that content.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'The final privacy policy, data processing agreement and subprocessor list are pending legal review and will be published on their own pages.' },
      { type: 'links', items: [
        { label: 'Privacy policy', to: '/legal/privacy' },
        { label: 'Cookie policy', to: '/legal/cookies' },
        { label: 'GDPR', to: '/legal/gdpr' },
        { label: 'Privacy in the docs', to: '/docs/account/privacy' },
      ] },
      { type: 'cta', title: 'Have a data request?', text: 'Send it through the contact form and tell us which account it relates to.', primary: CONTACT },
    ],
    faqs: [
      { q: 'Does Website Tester track me across other websites?', a: 'No. We use only first-party cookies, a single session cookie, and no third-party tracking.' },
      { q: 'Is my audit data sent to an AI company?', a: 'Only if you add your own AI provider key and use AI summaries or patches. Without a key, no audit data is sent to an AI provider for those features.' },
      { q: 'How long do you keep uptime data?', a: 'Uptime pings from monitors are deleted after 90 days. Audit history and resolved-issue trails are kept for the lifetime of the project.' },
      { q: 'How do I get a copy of my workspace data?', a: 'Use Settings, Data export in the app. You can also download individual reports as PDF, JSON or CSV.' },
      { q: 'How do I ask about my personal data?', a: 'Use the contact form and describe your request. The final privacy policy will explain your rights and how to exercise them in full.' },
    ],
  },

  '/trust/compliance': {
    eyebrow: 'Trust centre',
    title: 'Compliance',
    subtitle: 'The documents and commitments behind how Website Tester meets its regulatory obligations.',
    primaryCta: { label: 'Data processing agreement', to: '/legal/dpa' },
    secondaryCta: CONTACT,
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Our compliance programme is being documented. Details of the standards we follow and the regulatory obligations that apply will be published here once confirmed.' },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'Data protection obligations, including our approach to the GDPR',
        'Our role as controller and processor, and the data processing agreement',
        'How we choose and review subprocessors',
        'Security standards we work to and how they are reviewed',
        'How customers can request compliance documents',
      ] },
      { type: 'h2', text: 'Documents in progress' },
      { type: 'links', items: [
        { label: 'GDPR', to: '/legal/gdpr', text: 'How we approach the EU General Data Protection Regulation.' },
        { label: 'Data processing agreement', to: '/legal/dpa', text: 'Terms for processing personal data on behalf of customers.' },
        { label: 'Subprocessors', to: '/legal/subprocessors', text: 'Third parties that process customer data on our behalf.' },
        { label: 'Acceptable use policy', to: '/legal/acceptable-use', text: 'What Website Tester may and may not be used for.' },
      ] },
      { type: 'cta', title: 'Need compliance documents for procurement?', text: 'Use the contact form and choose "Security & procurement".', primary: CONTACT, secondary: { label: 'Certifications', to: '/trust/certifications' } },
    ],
    faqs: [
      { q: 'Can I sign a data processing agreement with you?', a: 'The DPA is pending legal review. Contact us if you need one and we will follow up by email.' },
      { q: 'Which regulations does Website Tester comply with?', a: 'We have not yet published a list of regulations and standards. This page will set them out once they are confirmed, starting with our approach to the GDPR.' },
      { q: 'Where can I see who processes our data?', a: 'The subprocessors page will list each subprocessor with its purpose and location. Today we can confirm that payments are processed by Stripe and Razorpay.' },
      { q: 'Does auditing a website create compliance risks for us?', a: 'You should only audit websites you own or are authorised to test. The acceptable use policy will set out the rules in full.' },
      { q: 'Who do I contact about a compliance question?', a: 'Use the contact form and choose "Security & procurement". Include your company name and the documents you need.' },
    ],
  },

  '/trust/certifications': {
    eyebrow: 'Trust centre',
    title: 'Certifications',
    subtitle: 'Verified certifications and accredited standards, listed only once they are confirmed.',
    primaryCta: { label: 'Trust centre', to: '/trust' },
    secondaryCta: CONTACT,
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Website Tester has not published any certifications. Verified certifications will be listed here with their scope and dates once they are confirmed.' },
      { type: 'h2', text: 'What each listing will include' },
      { type: 'list', items: [
        'The name of the certification or standard',
        'What it covers and which parts of the service are in scope',
        'The issuing or accrediting body',
        'Date issued and when it is next reviewed',
        'How to request a copy of the certificate or report',
      ] },
      { type: 'h2', text: 'What you can review today' },
      { type: 'links', items: [
        { label: 'Security practices', to: '/trust/security' },
        { label: 'Privacy practices', to: '/trust/privacy' },
        { label: 'Compliance', to: '/trust/compliance' },
      ] },
      { type: 'cta', title: 'Need evidence for a vendor review?', primary: CONTACT, secondary: { label: 'Security overview', to: '/security' } },
    ],
    faqs: [
      { q: 'Is Website Tester certified to any security standard?', a: 'We have not published any certifications. Any we achieve will be listed on this page with their scope and dates.' },
      { q: 'Can I get a copy of a certificate or audit report?', a: 'Once certifications are listed, this page will explain how to request copies. Until then, contact us with your questions.' },
      { q: 'Why not list the standards you are working towards?', a: 'We only list certifications that have been verified. Plans can change, so we would rather show confirmed results than intentions.' },
      { q: 'What can I use for a vendor review without certifications?', a: 'The security and privacy practices pages describe the safeguards in the product today. For anything else, send your questions through the contact form.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Feedback
  // ---------------------------------------------------------------------------
  '/feedback': {
    eyebrow: 'Feedback',
    title: 'Share your feedback',
    subtitle: 'Ideas for new checks, product suggestions and anything else you want to tell us.',
    primaryCta: { label: 'Send feedback', to: '/contact' },
    secondaryCta: { label: 'See the roadmap', to: '/roadmap' },
    blocks: [
      { type: 'h2', text: 'What we would like to hear' },
      { type: 'list', items: [
        'Ideas for new audit checks or platform support',
        'Findings that seem wrong or unclear',
        'Suggestions for reports, alerts and monitoring',
        'Anything that slowed you down or confused you',
      ] },
      { type: 'h2', text: 'How to send feedback' },
      { type: 'steps', items: [
        { title: 'Open the contact form', text: 'Choose "Product question" for product ideas, or "Other" for general feedback.' },
        { title: 'Be specific', text: 'Tell us what you were trying to do, what happened and what would have helped.' },
        { title: 'Add context', text: 'Include the project or page URL if your feedback relates to a particular audit or finding.' },
      ] },
      { type: 'callout', tone: 'info', title: 'Want to make a complaint?', text: 'If something has gone wrong and you want it formally reviewed, use the complaints page instead.' },
      { type: 'links', items: [
        { label: 'Roadmap', to: '/roadmap', text: 'What is being worked on next.' },
        { label: 'Changelog', to: '/changelog', text: 'Every release, newest first.' },
        { label: 'Complaints', to: '/feedback/complaints', text: 'A formal route for things that went wrong.' },
      ] },
      { type: 'cta', title: 'Have an idea?', primary: { label: 'Send feedback', to: '/contact' }, secondary: { label: 'Read the docs', to: '/docs' } },
    ],
    faqs: [
      { q: 'Where do I suggest a new audit check?', a: 'Use the contact form and choose "Product question". Describe the check and the kind of site it would help with.' },
      { q: 'Can I see whether my idea is already planned?', a: 'The roadmap shows what is being worked on next, and the changelog lists every release.' },
      { q: 'What should I do if a finding looks wrong?', a: 'Open the issue and read its evidence first, then mark it Ignored if it genuinely does not apply. If a check is consistently wrong, tell us through the contact form with the issue details.' },
      { q: 'Will I get a reply to my feedback?', a: 'We read all feedback and reply by email when we need more detail or have an update to share.' },
      { q: 'Is feedback the same as a complaint?', a: 'No. Feedback helps shape the product, while a complaint asks us to review something that went wrong. Use the complaints page for the formal route.' },
    ],
  },

  '/feedback/complaints': {
    eyebrow: 'Feedback',
    title: 'Make a complaint',
    subtitle: 'A formal route for raising something that went wrong with our service, billing or the way we dealt with you.',
    primaryCta: { label: 'Raise a complaint', to: '/contact' },
    secondaryCta: { label: 'General feedback', to: '/feedback' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'A formal complaints procedure, including how complaints are reviewed and escalated, will be published here. Until then, raise complaints through the contact form as described below.' },
      { type: 'h2', text: 'How to raise a complaint today' },
      { type: 'steps', items: [
        { title: 'Open the contact form', text: 'Choose the category closest to your complaint, such as "Billing" or "Technical support".' },
        { title: 'Start the subject with "Complaint"', text: 'This makes sure your message is treated as a complaint and not general feedback.' },
        { title: 'Tell us what happened', text: 'Include the account email, dates, what went wrong and the outcome you are looking for.' },
      ] },
      { type: 'h2', text: 'What the published procedure will cover' },
      { type: 'list', items: [
        'What counts as a complaint',
        'How we acknowledge and investigate it',
        'How to escalate if you are not happy with our response',
        'How we record complaints and learn from them',
      ] },
      { type: 'cta', title: 'Something gone wrong?', primary: { label: 'Raise a complaint', to: '/contact' }, secondary: { label: 'Terms of service', to: '/legal/terms' } },
    ],
    faqs: [
      { q: 'What should I include in a complaint?', a: 'Your account email, the dates involved, what went wrong and what outcome you are looking for. Screenshots or report links help too.' },
      { q: 'How do I complain about a charge on my account?', a: 'Use the contact form, choose "Billing" and start the subject with "Complaint". Include the date and amount of the charge.' },
      { q: 'Can I escalate a complaint?', a: 'An escalation route will be part of the published complaints procedure. Until then, reply to our email if you are not happy with the response.' },
      { q: 'Should I report a security problem as a complaint?', a: 'No. Security vulnerabilities should follow the responsible disclosure process so they reach the right people quickly.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Speak up
  // ---------------------------------------------------------------------------
  '/speak-up': {
    eyebrow: 'Speak up',
    title: 'Speak up about a concern',
    subtitle: 'How to raise concerns about ethics, misconduct, fraud or the way people are treated.',
    primaryCta: { label: 'Raise a concern', to: '/contact' },
    secondaryCta: { label: 'Whistleblower reporting', to: '/speak-up/whistleblower' },
    blocks: [
      { type: 'callout', tone: 'warning', title: 'In immediate danger?', text: EMERGENCY },
      { type: 'callout', tone: 'pending', text: SPEAK_UP_PENDING },
      { type: 'h2', text: 'Choose the right page' },
      { type: 'links', items: [
        { label: 'Ethics concerns', to: '/speak-up/ethics', text: 'Fraud, bribery, conflicts of interest and other misconduct.' },
        { label: 'Workplace concerns', to: '/speak-up/workplace', text: 'Harassment, discrimination and how people are treated.' },
        { label: 'Whistleblower reporting', to: '/speak-up/whistleblower', text: 'Serious wrongdoing in the public interest.' },
        { label: 'Anonymous reports', to: '/speak-up/anonymous-report', text: 'What anonymous reporting will look like and what is possible today.' },
      ] },
      { type: 'h2', text: 'What to include' },
      { type: 'list', items: [
        'What happened, and when and where it happened',
        'Who was involved, if you know',
        'Any documents or evidence you have',
        'How we can reach you, if you are happy to be contacted',
      ] },
      { type: 'cta', title: 'Ready to raise a concern?', text: 'Use the contact form, choose "Other" and start the subject with "Confidential".', primary: { label: 'Raise a concern', to: '/contact' } },
    ],
    faqs: [
      { q: 'Who can use the speak-up pages?', a: 'Anyone with a concern about Website Tester, including customers, partners, suppliers and members of the public.' },
      { q: 'How do I raise a concern right now?', a: 'Use the contact form, choose the "Other" category and start the subject with "Confidential". A dedicated confidential channel has not been set up yet.' },
      { q: 'Is a speak-up concern the same as a complaint about the product?', a: 'No. Speak-up is for ethical concerns, misconduct and wrongdoing. Problems with the service or billing belong on the complaints page.' },
      { q: 'What should I do if someone is in danger?', a: 'Contact your local emergency services first. The contact form is not an emergency service.' },
      { q: 'Do I need proof before I speak up?', a: 'No. Tell us what you know and share any evidence you have, but you do not need to investigate yourself.' },
    ],
  },

  '/speak-up/anonymous-report': {
    eyebrow: 'Speak up',
    title: 'Anonymous reporting',
    subtitle: 'What anonymous reporting will look like, and what you can do today if you are worried about being identified.',
    primaryCta: { label: 'Speak up', to: '/speak-up' },
    secondaryCta: { label: 'Raise a concern', to: '/contact' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'An anonymous reporting tool is not available yet. The contact form asks for your name and email address so we can reply, so reports sent through it are not anonymous. This page will be updated when an anonymous option is available.' },
      { type: 'callout', tone: 'warning', title: 'In immediate danger?', text: EMERGENCY },
      { type: 'h2', text: 'What you can do today' },
      { type: 'list', items: [
        'Raise your concern through the contact form, choose "Other" and start the subject with "Confidential"',
        'Tell us in your message if you are worried about being identified, so we can take that into account',
        'Share only what you are comfortable sharing',
      ] },
      { type: 'h2', text: 'What this page will cover' },
      { type: 'list', items: [
        'How to submit a report without giving your name',
        'How to follow up on an anonymous report',
        'How confidentiality is handled during an investigation',
        'The limits of what we can investigate without being able to ask questions',
      ] },
      { type: 'cta', title: 'Want to raise a concern now?', primary: { label: 'Raise a concern', to: '/contact' }, secondary: { label: 'Speak up', to: '/speak-up' } },
    ],
    faqs: [
      { q: 'Can I report a concern anonymously today?', a: 'Not yet. The contact form asks for your name and email address so we can reply, so a report sent through it is not anonymous.' },
      { q: 'Will my name be shared with the person I report?', a: 'Tell us in your message if you are worried about being identified, and we will take that into account. Our confidentiality approach will be published here with the dedicated channel.' },
      { q: 'Why does the contact form need my name and email address?', a: 'We use it to reply to you and ask follow-up questions. It is how we can look into your concern properly.' },
      { q: 'When will an anonymous option be available?', a: 'We have not set a date. This page will be updated as soon as an anonymous reporting option is in place.' },
    ],
  },

  '/speak-up/ethics': {
    eyebrow: 'Speak up',
    title: 'Ethics concerns',
    subtitle: 'Raise concerns about fraud, bribery, conflicts of interest or other dishonest behaviour.',
    primaryCta: { label: 'Raise a concern', to: '/contact' },
    secondaryCta: { label: 'Speak up', to: '/speak-up' },
    blocks: [
      { type: 'callout', tone: 'pending', text: SPEAK_UP_PENDING },
      { type: 'h2', text: 'Examples of ethics concerns' },
      { type: 'list', items: [
        'Fraud, theft or misuse of money or company resources',
        'Offering or accepting bribes or improper gifts',
        'Conflicts of interest that have not been declared',
        'Misuse of customer data or confidential information',
        'Misleading customers, partners or the public',
      ] },
      { type: 'h2', text: 'How to raise an ethics concern' },
      { type: 'steps', items: [
        { title: 'Write down what you know', text: 'Note what happened, when, who was involved and any evidence you have.' },
        { title: 'Use the contact form', text: 'Choose "Other" and start the subject with "Confidential: ethics".' },
        { title: 'Keep your evidence safe', text: 'Do not try to investigate further yourself, and keep any documents you already have.' },
      ] },
      { type: 'callout', tone: 'warning', title: 'In immediate danger?', text: EMERGENCY },
      { type: 'cta', title: 'Concerned about wrongdoing?', primary: { label: 'Raise a concern', to: '/contact' }, secondary: { label: 'Whistleblower reporting', to: '/speak-up/whistleblower' } },
    ],
    faqs: [
      { q: 'What counts as an ethics concern?', a: 'Things like fraud, bribery, undeclared conflicts of interest, misuse of data or misleading people. If you are unsure, raise it anyway.' },
      { q: 'Should I investigate before reporting?', a: 'No. Report what you know and keep any evidence you already have, but do not try to gather more yourself.' },
      { q: 'Can I report a concern about a supplier or partner?', a: 'Yes. Concerns about anyone acting for or with Website Tester can be raised in the same way.' },
      { q: 'What subject line should I use?', a: 'Start the subject with "Confidential: ethics" and choose the "Other" category in the contact form.' },
    ],
  },

  '/speak-up/workplace': {
    eyebrow: 'Speak up',
    title: 'Workplace concerns',
    subtitle: 'Raise concerns about harassment, discrimination, bullying or unfair treatment.',
    primaryCta: { label: 'Raise a concern', to: '/contact' },
    secondaryCta: { label: 'Speak up', to: '/speak-up' },
    blocks: [
      { type: 'callout', tone: 'warning', title: 'In immediate danger?', text: EMERGENCY },
      { type: 'callout', tone: 'pending', text: SPEAK_UP_PENDING },
      { type: 'h2', text: 'Examples of workplace concerns' },
      { type: 'list', items: [
        'Harassment, including sexual harassment',
        'Discrimination because of who someone is',
        'Bullying, intimidation or threats',
        'Unsafe working conditions',
        'Being treated badly for raising a concern',
      ] },
      { type: 'h2', text: 'How to raise a workplace concern' },
      { type: 'steps', items: [
        { title: 'Note the details', text: 'Write down what happened, when, where and who was there.' },
        { title: 'Use the contact form', text: 'Choose "Other" and start the subject with "Confidential: workplace".' },
        { title: 'Get support', text: 'Consider talking to someone you trust or a local support service while your concern is looked at.' },
      ] },
      { type: 'cta', title: 'Need to raise something?', primary: { label: 'Raise a concern', to: '/contact' }, secondary: { label: 'Ethics concerns', to: '/speak-up/ethics' } },
    ],
    faqs: [
      { q: 'What kinds of workplace concerns can I raise?', a: 'Harassment, discrimination, bullying, unsafe conditions and being treated badly for speaking up are all examples.' },
      { q: 'Can I raise a concern on behalf of someone else?', a: 'Yes. Tell us what you saw or heard, and whether the person affected knows you are raising it.' },
      { q: 'Do I have to name the person involved?', a: 'It helps us look into the concern, but share only what you are comfortable sharing.' },
      { q: 'Is the contact form the right place for an urgent safety issue?', a: 'No. If anyone is in immediate danger, contact your local emergency services first.' },
    ],
  },

  '/speak-up/whistleblower': {
    eyebrow: 'Speak up',
    title: 'Whistleblower reporting',
    subtitle: 'How to report serious wrongdoing, and what our whistleblowing procedure will cover.',
    primaryCta: { label: 'Raise a concern', to: '/contact' },
    secondaryCta: { label: 'Speak up', to: '/speak-up' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Our whistleblowing procedure has not been published yet, and a dedicated confidential channel has not been set up. Until then, use the contact form, choose "Other" and start the subject with "Confidential: whistleblowing".' },
      { type: 'h2', text: 'What the procedure will cover' },
      { type: 'list', items: [
        'Who can make a report and what it can be about',
        'The channels available for reporting',
        'How reports are received, assessed and investigated',
        'How confidentiality is handled',
        'How we deal with retaliation against people who report',
        'How and when you will hear back',
      ] },
      { type: 'h2', text: 'Other places to report' },
      { type: 'p', text: 'Depending on where you are, you may also be able to report concerns to a regulator or other official body. Independent advice services can help you understand your options and any protections that apply to you.' },
      { type: 'callout', tone: 'warning', title: 'In immediate danger?', text: EMERGENCY },
      { type: 'cta', title: 'Need to report wrongdoing?', primary: { label: 'Raise a concern', to: '/contact' }, secondary: { label: 'Anonymous reporting', to: '/speak-up/anonymous-report' } },
    ],
    faqs: [
      { q: 'What is whistleblowing?', a: 'Reporting serious wrongdoing, such as fraud, danger to people or breaking the law, usually where it affects others or the public.' },
      { q: 'Is there a whistleblowing procedure I can read?', a: 'Not yet. This page outlines what the procedure will cover, and it will be published here once it is finalised.' },
      { q: 'What legal protections do whistleblowers have?', a: 'That depends on the law where you are. An independent advice service or a lawyer can tell you which protections apply to you.' },
      { q: 'Can I report directly to a regulator?', a: 'Depending on where you are and the issue, you may be able to. Independent advice services can help you find the right body.' },
      { q: 'How should I mark a whistleblowing report sent through the contact form?', a: 'Choose the "Other" category and start the subject with "Confidential: whistleblowing".' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Support
  // ---------------------------------------------------------------------------
  '/support': {
    eyebrow: 'Support',
    title: 'Support',
    subtitle: 'Find answers in the docs, check service status or get in touch with us.',
    primaryCta: { label: 'Help centre', to: '/support/help-centre' },
    secondaryCta: { label: 'Contact support', to: '/support/contact' },
    blocks: [
      { type: 'features', items: [
        { icon: 'file', title: 'Help centre', text: 'Guides for setup, audits, alerts, reports, the API and fixing common problems.' },
        { icon: 'gauge', title: 'Service status', text: 'Check whether Website Tester is running normally.' },
        { icon: 'users', title: 'Contact support', text: 'Send a message through the contact form and we reply by email.' },
      ] },
      { type: 'h2', text: 'Popular starting points' },
      { type: 'links', items: [
        { label: 'Quickstart', to: '/docs/getting-started/quickstart', text: 'Create a project and run your first audit.' },
        { label: 'The crawler is blocked', to: '/docs/troubleshooting/blocked-crawler', text: 'What to do when an audit cannot reach your pages.' },
        { label: 'Not receiving emails', to: '/docs/troubleshooting/email-delivery', text: 'Fix missing alerts, digests, invites and magic links.' },
        { label: 'FAQ', to: '/faq', text: 'Plans, audits, AI, data and billing.' },
      ] },
      { type: 'h2', text: 'Other ways we can help' },
      { type: 'links', items: [
        { label: 'Status', to: '/status' },
        { label: 'Changelog', to: '/changelog' },
        { label: 'Help and support in the app', to: '/app/help' },
        { label: 'Feedback', to: '/feedback' },
      ] },
      { type: 'cta', title: 'Still stuck?', primary: { label: 'Contact support', to: '/support/contact' }, secondary: { label: 'Open the docs', to: '/docs' } },
    ],
    faqs: [
      { q: 'Where should I look first when something is not working?', a: 'Check the status page, then the troubleshooting guides in the help centre. If that does not solve it, contact support.' },
      { q: 'Is support included on the Free plan?', a: 'Anyone can use the docs and the contact form. Priority support terms are part of the Enterprise plan.' },
      { q: 'Can I get help from inside the app?', a: 'Yes. Help and support in the app links to documentation, guides and support.' },
      { q: 'How do I find out what changed in a recent release?', a: 'The changelog lists every release, newest first.' },
    ],
  },

  '/support/help-centre': {
    eyebrow: 'Support',
    title: 'Help centre',
    subtitle: 'Self-service guides for getting started, understanding findings, automating audits and fixing common problems.',
    primaryCta: { label: 'Open the docs', to: '/docs' },
    secondaryCta: { label: 'Contact support', to: '/support/contact' },
    blocks: [
      { type: 'h2', text: 'Getting started and understanding results' },
      { type: 'links', items: [
        { label: 'Introduction', to: '/docs/getting-started/introduction' },
        { label: 'Quickstart', to: '/docs/getting-started/quickstart' },
        { label: 'Your first audit', to: '/docs/getting-started/first-audit' },
        { label: 'Inviting your team', to: '/docs/getting-started/inviting-team' },
        { label: 'Plans and limits', to: '/docs/getting-started/plans-and-limits' },
        { label: 'Severity levels', to: '/docs/concepts/severity-levels' },
        { label: 'Health score', to: '/docs/concepts/health-score' },
        { label: 'Alerts', to: '/docs/concepts/alerts' },
        { label: 'Reports', to: '/docs/concepts/reports' },
      ] },
      { type: 'h2', text: 'Troubleshooting' },
      { type: 'links', items: [
        { label: 'The crawler is blocked', to: '/docs/troubleshooting/blocked-crawler' },
        { label: 'Timeouts', to: '/docs/troubleshooting/timeouts' },
        { label: 'False positives', to: '/docs/troubleshooting/false-positives' },
        { label: 'Pages are missing from an audit', to: '/docs/troubleshooting/missing-pages' },
        { label: 'Not receiving emails', to: '/docs/troubleshooting/email-delivery' },
      ] },
      { type: 'h2', text: 'Account and automation' },
      { type: 'links', items: [
        { label: 'Account security', to: '/docs/account/security' },
        { label: 'Billing', to: '/docs/account/billing' },
        { label: 'Data retention', to: '/docs/account/data-retention' },
        { label: 'Run audits from CI/CD', to: '/docs/guides/ci-cd' },
        { label: 'REST API overview', to: '/docs/api/overview' },
      ] },
      { type: 'cta', title: 'Could not find your answer?', primary: { label: 'Contact support', to: '/support/contact' }, secondary: { label: 'Read the FAQ', to: '/faq' } },
    ],
    faqs: [
      { q: 'Why did my audit find only a few pages?', a: 'The crawler may be blocked, or the pages may not be linked or listed in your sitemap. The blocked crawler and missing pages guides walk through the fixes.' },
      { q: 'What should I fix first after an audit?', a: 'Start with anything marked Critical, then Major. The severity levels guide explains all five levels.' },
      { q: 'Why am I not getting alert emails?', a: 'Check spam, your alert rules and the address on your account. The email delivery guide has the full checklist.' },
      { q: 'How do I check how many audits I have left this month?', a: 'Open Billing, Usage in the app. The plans and limits guide explains what each plan includes.' },
      { q: 'Where are the API docs?', a: 'Start with the REST API overview, then the audits, webhooks and API keys pages in the docs.' },
    ],
  },

  '/support/contact': {
    eyebrow: 'Support',
    title: 'Contact support',
    subtitle: 'How to raise a support request so we can help you quickly.',
    primaryCta: { label: 'Open the contact form', to: '/contact' },
    secondaryCta: { label: 'Help centre', to: '/support/help-centre' },
    blocks: [
      { type: 'h2', text: 'Before you get in touch' },
      { type: 'list', items: [
        'Check the status page in case there is a known problem',
        'Look for your question in the help centre and FAQ',
        'Try the matching troubleshooting guide if an audit did not behave as expected',
      ] },
      { type: 'h2', text: 'How to raise a request' },
      { type: 'steps', items: [
        { title: 'Open the contact form', text: 'Choose "Technical support" for problems, "Billing" for payment questions or "Product question" for how-to help.' },
        { title: 'Describe the problem', text: 'Tell us what you expected, what happened and any error message you saw.' },
        { title: 'Add details', text: 'Include your account email, the project and the audit or page URL involved.' },
        { title: 'Watch your inbox', text: 'We reply by email to the address you give us.' },
      ] },
      { type: 'callout', tone: 'info', title: 'Reporting a vulnerability?', text: 'Please follow the responsible disclosure process instead of a support request.' },
      { type: 'cta', title: 'Ready to raise a request?', primary: { label: 'Open the contact form', to: '/contact' }, secondary: { label: 'Check status', to: '/status' } },
    ],
    faqs: [
      { q: 'Which category should I choose for a support request?', a: 'Use "Technical support" for problems, "Billing" for payments and "Product question" for how-to help.' },
      { q: 'What details help you solve my problem faster?', a: 'Your account email, the project, the audit or page URL, what you expected and any error message you saw.' },
      { q: 'How will you reply to my request?', a: 'We reply by email to the address you enter in the contact form.' },
      { q: 'Do Enterprise customers get faster support?', a: 'Priority support terms are part of the Enterprise plan. The SLA figures will be published on the SLA page.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Contact
  // ---------------------------------------------------------------------------
  '/contact/sales': {
    eyebrow: 'Contact',
    title: 'Talk to sales',
    subtitle: 'Questions about plans, Enterprise, custom audit volume or rolling Website Tester out to your team.',
    primaryCta: { label: 'Contact sales', to: '/contact' },
    secondaryCta: { label: 'Book a demo', to: '/demo' },
    blocks: [
      { type: 'h2', text: 'Plans at a glance' },
      { type: 'table', head: ['Plan', 'Price'], rows: [
        ['Free', '$0 forever'],
        ['Pro', '$19 / month'],
        ['Enterprise', '$200 / month'],
      ] },
      { type: 'h2', text: 'When to talk to us' },
      { type: 'list', items: [
        'You manage a large portfolio of sites and need up to 100 projects',
        'You want unlimited or custom audit volume',
        'You need the REST API, webhooks or multi-company role-based access',
        'You are running a security or procurement review',
      ] },
      { type: 'h2', text: 'How to reach sales' },
      { type: 'steps', items: [
        { title: 'Open the contact form', text: 'Choose the "Sales & Enterprise" category.' },
        { title: 'Tell us about your sites', text: 'Include how many sites you run, your team size and what you want to achieve.' },
        { title: 'Hear back by email', text: 'We reply by email and can arrange a demo if it helps.' },
      ] },
      { type: 'cta', title: 'Prefer to see it first?', primary: { label: 'Book a demo', to: '/demo' }, secondary: { label: 'Enterprise', to: '/enterprise' } },
    ],
    faqs: [
      { q: 'Which plan is right for my team?', a: 'Free suits trying things out, Pro suits a single team, and Enterprise suits large portfolios with API access and multi-company roles. The pricing page compares them in full.' },
      { q: 'Can I get a demo before buying?', a: 'Yes. Request one on the demo page and we will follow up by email to arrange a time.' },
      { q: 'Do you offer custom audit volumes?', a: 'Enterprise includes unlimited or custom audit volume, sized to how often you deploy.' },
      { q: 'How do I pay for a plan?', a: 'Payments are processed by Stripe and Razorpay, and pricing is set automatically for your country.' },
      { q: 'What should I include in a sales enquiry?', a: 'The number of sites you run, your team size and what you want to achieve. Mention any security or procurement requirements too.' },
    ],
  },

  '/contact/media': {
    eyebrow: 'Contact',
    title: 'Media enquiries',
    subtitle: 'For journalists, publishers and creators writing about Website Tester.',
    primaryCta: { label: 'Media enquiry', to: '/contact' },
    secondaryCta: { label: 'Press page', to: '/press' },
    blocks: [
      { type: 'h2', text: 'How to reach us' },
      { type: 'steps', items: [
        { title: 'Open the contact form', text: 'Choose the "Press" category.' },
        { title: 'Tell us what you need', text: 'Include your publication, your deadline and what you would like to cover.' },
        { title: 'Hear back by email', text: 'We reply by email to the address you give us.' },
      ] },
      { type: 'h2', text: 'Useful resources' },
      { type: 'links', items: [
        { label: 'Press', to: '/press', text: 'Company facts and product news.' },
        { label: 'Media', to: '/media', text: 'Media resources for Website Tester.' },
        { label: 'Changelog', to: '/changelog', text: 'Every release, newest first.' },
      ] },
      { type: 'callout', tone: 'pending', text: 'A downloadable media kit with logos and screenshots has not been published yet. Request brand assets through a media enquiry in the meantime.' },
      { type: 'cta', title: 'Writing about Website Tester?', primary: { label: 'Media enquiry', to: '/contact' }, secondary: { label: 'See features', to: '/features' } },
    ],
    faqs: [
      { q: 'Which contact form category is for journalists?', a: 'Choose the "Press" category so your enquiry reaches the right people.' },
      { q: 'Can I get logos and product screenshots?', a: 'The media kit is not published yet. Ask for brand assets in your media enquiry and we will follow up.' },
      { q: 'Where can I find key facts about the company?', a: 'The press page lists key facts, including that Website Tester is part of Ullaa.' },
      { q: 'Should I mention my deadline?', a: 'Yes. Include your deadline and publication so we can prioritise your enquiry.' },
    ],
  },

  '/contact/partners': {
    eyebrow: 'Contact',
    title: 'Partnership enquiries',
    subtitle: 'For agencies, consultants, platforms and resellers interested in working with Website Tester.',
    primaryCta: { label: 'Become a partner', to: '/partners/become-a-partner' },
    secondaryCta: { label: 'Partner programme', to: '/partners' },
    blocks: [
      { type: 'h2', text: 'Ways to work together' },
      { type: 'list', items: [
        'Service partners: agencies and consultants who audit, fix and report on client sites',
        'Technology partners: platforms that connect through the REST API and webhooks',
        'Referral partners: creators and educators who recommend tools to their audience',
        'Resellers: hosting providers and agencies that want to resell Website Tester',
      ] },
      { type: 'h2', text: 'How to get in touch' },
      { type: 'steps', items: [
        { title: 'Read about the programme', text: 'The partners page explains each model and what you can use with clients today.' },
        { title: 'Apply or ask a question', text: 'Apply through the partners page, or use the contact form and choose "Partnerships".' },
        { title: 'Hear back by email', text: 'We read every application and reply by email.' },
      ] },
      { type: 'links', items: [
        { label: 'Partners', to: '/partners' },
        { label: 'Become a partner', to: '/partners/become-a-partner' },
        { label: 'Affiliate programme', to: '/affiliates' },
        { label: 'For agencies', to: '/solutions/agencies' },
      ] },
      { type: 'cta', title: 'Have a partnership question?', primary: { label: 'Contact us', to: '/contact' }, secondary: { label: 'Partners', to: '/partners' } },
    ],
    faqs: [
      { q: 'What kinds of partnerships do you offer?', a: 'Service, technology, referral and reseller partnerships. The partners page describes who each one suits.' },
      { q: 'Where do I apply to become a partner?', a: 'Apply through the partners page. If you have a question first, use the contact form and choose "Partnerships".' },
      { q: 'Are partner tiers and benefits published?', a: 'Not yet. Partner tiers, benefits and a partner portal will appear on the partners page once confirmed.' },
      { q: 'Can I build an integration with Website Tester?', a: 'Yes. Technology partners can connect through the REST API and signed webhooks, starting with the API overview.' },
    ],
  },

  '/contact/locations': {
    eyebrow: 'Contact',
    title: 'Office locations',
    subtitle: 'Where to find us, and how to reach us while office details are being published.',
    primaryCta: { label: 'Contact us', to: '/contact' },
    secondaryCta: { label: 'About us', to: '/about' },
    blocks: [
      { type: 'callout', tone: 'pending', text: 'Office addresses and opening hours have not been published yet. They will be listed here once confirmed.' },
      { type: 'h2', text: 'What this page will list' },
      { type: 'list', items: [
        'Office addresses',
        'Opening hours',
        'Which teams work from each location',
        'How to arrange a visit',
      ] },
      { type: 'h2', text: 'Reach us today' },
      { type: 'p', text: 'The quickest way to reach us is the contact form. Choose the category that fits your enquiry and we will reply by email.' },
      { type: 'links', items: [
        { label: 'Locations', to: '/about/locations' },
        { label: 'Contact sales', to: '/contact/sales' },
        { label: 'Contact support', to: '/support/contact' },
      ] },
      { type: 'cta', title: 'Need to get in touch?', primary: CONTACT, secondary: { label: 'Read the FAQ', to: '/faq' } },
    ],
    faqs: [
      { q: 'Where are your offices?', a: 'Office addresses have not been published yet. They will be listed on this page once confirmed.' },
      { q: 'Can I visit an office in person?', a: 'Visits are not available to book yet. Use the contact form if you would like to meet us.' },
      { q: 'What are your opening hours?', a: 'Opening hours will be published here with the office addresses. The contact form is available at any time.' },
      { q: 'Do I need a local office to buy Website Tester?', a: 'No. You can sign up, pay and get support online, and pricing is set automatically for your country.' },
    ],
  },

  // ---------------------------------------------------------------------------
  // Legal
  // ---------------------------------------------------------------------------
  '/legal': {
    eyebrow: 'Legal',
    title: 'Legal centre',
    subtitle: 'All of Website Tester’s policies, agreements and notices in one place. Most are pending legal review and show an outline until the final text is published.',
    primaryCta: { label: 'Terms of service', to: '/legal/terms' },
    secondaryCta: { label: 'Privacy policy', to: '/legal/privacy' },
    blocks: [
      { type: 'h2', text: 'Agreements and policies' },
      { type: 'links', items: [
        { label: 'Terms of service', to: '/legal/terms', text: 'The agreement that governs your use of Website Tester.' },
        { label: 'Acceptable use policy', to: '/legal/acceptable-use', text: 'What you may and may not use Website Tester for.' },
        { label: 'Service level agreement', to: '/legal/sla', text: 'Service commitments for Enterprise accounts.' },
        { label: 'Disclaimer', to: '/legal/disclaimer', text: 'The limits of the information on this website.' },
      ] },
      { type: 'h2', text: 'Privacy and data' },
      { type: 'links', items: [
        { label: 'Privacy policy', to: '/legal/privacy', text: 'How we collect, use and protect personal data.' },
        { label: 'Cookie policy', to: '/legal/cookies', text: 'The cookies we set and why.' },
        { label: 'Data processing agreement', to: '/legal/dpa', text: 'Terms for processing personal data for customers.' },
        { label: 'Subprocessors', to: '/legal/subprocessors', text: 'Third parties that process customer data.' },
        { label: 'GDPR', to: '/legal/gdpr', text: 'Our approach to the EU General Data Protection Regulation.' },
      ] },
      { type: 'h2', text: 'Notices and statements' },
      { type: 'links', items: [
        { label: 'Responsible disclosure', to: '/legal/responsible-disclosure', text: 'How to report a security vulnerability.' },
        { label: 'Accessibility statement', to: '/legal/accessibility', text: 'Our approach to accessibility and how to report problems.' },
        { label: 'Legal notices', to: '/legal/notices', text: 'Copyright, trade mark and intellectual property notices.' },
        { label: 'Licences', to: '/legal/licenses', text: 'Software licences and open source notices.' },
      ] },
      { type: 'cta', title: 'Have a legal question?', primary: CONTACT, secondary: { label: 'Trust centre', to: '/trust' } },
    ],
    faqs: [
      { q: 'Which legal document applies to my account?', a: 'The terms of service govern your use of Website Tester, together with the acceptable use and privacy policies. Enterprise accounts also have SLA terms.' },
      { q: 'Why do legal pages show an outline instead of full text?', a: 'The final text is pending legal review. Each page lists what it will cover so you know what to expect.' },
      { q: 'Will you tell me when a policy changes?', a: 'Each policy will explain how changes are communicated once the final text is published.' },
      { q: 'Who do I contact with a legal question?', a: 'Use the contact form and choose the category closest to your question, or "Other" if none fits.' },
    ],
  },

  '/legal/accessibility': {
    eyebrow: 'Legal',
    title: 'Accessibility statement',
    subtitle: 'Our approach to making this website and the Website Tester app usable for everyone, and how to tell us about problems.',
    primaryCta: { label: 'Report a problem', to: '/contact' },
    secondaryCta: { label: 'Legal centre', to: '/legal' },
    blocks: [
      { type: 'callout', tone: 'pending', text: PENDING_LEGAL },
      { type: 'h2', text: 'What this statement will cover' },
      { type: 'list', items: [
        'The accessibility standard we aim to meet',
        'Which parts of the website and app the statement covers',
        'Known issues and our plans to fix them',
        'How we test for accessibility',
        'How to report a problem and what happens next',
      ] },
      { type: 'h2', text: 'Report an accessibility problem' },
      { type: 'steps', items: [
        { title: 'Open the contact form', text: 'Choose "Product question" and start the subject with "Accessibility".' },
        { title: 'Tell us where', text: 'Include the page address and what you were trying to do.' },
        { title: 'Tell us how you browse', text: 'If you are comfortable, mention the browser and any assistive technology you use.' },
      ] },
      { type: 'cta', title: 'Found a barrier?', primary: { label: 'Report a problem', to: '/contact' }, secondary: { label: 'Accessibility checks in audits', to: '/modules' } },
    ],
    faqs: [
      { q: 'Which accessibility standard does this website meet?', a: 'The standard we aim for and our current status will be stated here once the statement is published. We will not claim a level we have not verified.' },
      { q: 'How do I report an accessibility problem on this site?', a: 'Use the contact form, choose "Product question" and start the subject with "Accessibility". Include the page address and what went wrong.' },
      { q: 'Can I ask for information in a different format?', a: 'Yes. Tell us what you need through the contact form and we will reply by email.' },
      { q: 'Does Website Tester check other sites for accessibility?', a: 'Yes. Accessibility is one of the 20 audit modules. This statement is about the accessibility of our own website and app.' },
    ],
  },

  '/legal/notices': {
    eyebrow: 'Legal',
    title: 'Legal notices',
    subtitle: 'Copyright, trade mark and intellectual property notices for Website Tester.',
    primaryCta: { label: 'Legal centre', to: '/legal' },
    secondaryCta: CONTACT,
    blocks: [
      { type: 'callout', tone: 'pending', text: PENDING_LEGAL },
      { type: 'h2', text: 'What these notices will cover' },
      { type: 'list', items: [
        'Company information for Website Tester, part of Ullaa',
        'Copyright in the website, app and documentation',
        'Trade marks and how our name and logo may be used',
        'Third-party trade marks mentioned on the site',
        'How to report content you believe infringes your rights',
      ] },
      { type: 'links', items: [
        { label: 'Terms of service', to: '/legal/terms' },
        { label: 'Licences', to: '/legal/licenses' },
        { label: 'Disclaimer', to: '/legal/disclaimer' },
      ] },
      { type: 'cta', title: 'Want to report an infringement?', text: 'Use the contact form, choose "Other" and start the subject with "Legal notice".', primary: CONTACT },
    ],
    faqs: [
      { q: 'Which company is behind Website Tester?', a: 'Website Tester is part of Ullaa. Full company details will be included in these notices.' },
      { q: 'Can I use the Website Tester logo in an article?', a: 'Ask through a media enquiry first. Brand guidelines will be covered here and in the media kit once published.' },
      { q: 'How do I report content that infringes my copyright?', a: 'Use the contact form, choose "Other" and start the subject with "Legal notice". Include where the content appears and why you believe it infringes your rights.' },
      { q: 'Why are other companies’ names mentioned on the site?', a: 'We name platforms and services that Website Tester works with, such as WordPress or Stripe. Those names belong to their owners.' },
    ],
  },

  '/legal/disclaimer': {
    eyebrow: 'Legal',
    title: 'Disclaimer',
    subtitle: 'The limits of the information on this website and in audit results.',
    primaryCta: { label: 'Legal centre', to: '/legal' },
    secondaryCta: { label: 'Terms of service', to: '/legal/terms' },
    blocks: [
      { type: 'callout', tone: 'pending', text: PENDING_LEGAL },
      { type: 'h2', text: 'What this disclaimer will cover' },
      { type: 'list', items: [
        'General information on this website and in our blog and guides',
        'Automated audit findings and why they should be reviewed',
        'AI-generated summaries, patches and AI Visual Review findings',
        'Links to third-party websites',
        'Changes to the website and its content',
      ] },
      { type: 'h2', text: 'Using audit results' },
      { type: 'p', text: 'Automated checks can sometimes flag something that is intentional or does not apply. Every finding includes the evidence behind it, and AI output is labelled so you can review it before acting.' },
      { type: 'links', items: [
        { label: 'False positives', to: '/docs/troubleshooting/false-positives' },
        { label: 'AI summaries and code patches', to: '/docs/guides/ai-summaries' },
      ] },
      { type: 'cta', title: 'Questions about this disclaimer?', primary: CONTACT },
    ],
    faqs: [
      { q: 'Can I rely on audit findings without checking them?', a: 'You should review findings before acting on them. Every finding includes its evidence, and automated checks can occasionally flag something that does not apply.' },
      { q: 'Should I apply AI code patches straight to my site?', a: 'No. AI output can be wrong, so always review suggested patches before applying them.' },
      { q: 'Are you responsible for websites you link to?', a: 'How links to third-party websites are treated will be set out in the final disclaimer.' },
      { q: 'Is blog content professional advice?', a: 'The disclaimer will explain how to treat general information in our blog and guides once the final text is published.' },
    ],
  },

  '/legal/licenses': {
    eyebrow: 'Legal',
    title: 'Licences',
    subtitle: 'Software licences and third-party open source notices for Website Tester.',
    primaryCta: { label: 'Legal centre', to: '/legal' },
    secondaryCta: CONTACT,
    blocks: [
      { type: 'callout', tone: 'pending', text: 'The list of software licences and third-party open source notices will be published here once it has been reviewed.' },
      { type: 'h2', text: 'What this page will list' },
      { type: 'list', items: [
        'The licence that applies to your use of Website Tester',
        'Open source components used in the website and app',
        'The licence for each component and where to find its full text',
        'Required copyright notices and attributions',
      ] },
      { type: 'links', items: [
        { label: 'Terms of service', to: '/legal/terms' },
        { label: 'Legal notices', to: '/legal/notices' },
        { label: 'Acceptable use policy', to: '/legal/acceptable-use' },
      ] },
      { type: 'cta', title: 'Need licence information now?', text: 'Use the contact form, choose "Other" and tell us which component you are asking about.', primary: CONTACT },
    ],
    faqs: [
      { q: 'Does Website Tester use open source software?', a: 'Third-party components and their licences will be listed on this page once the review is complete.' },
      { q: 'What licence covers my use of the Website Tester service?', a: 'Your use of the service is governed by the terms of service, which are pending legal review.' },
      { q: 'How do I request the licence for a specific component?', a: 'Use the contact form, choose "Other" and name the component. We will reply by email.' },
      { q: 'Will this page be kept up to date?', a: 'Yes. Once published, the list will be updated when components are added or changed.' },
    ],
  },
};
