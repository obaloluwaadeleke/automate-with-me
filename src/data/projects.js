// Each project becomes a card on the home page and a case study at /work/:slug.
// `flow` drives the workflow diagram. Node kinds: trigger | ai | logic | data | action.
// A node with `branches` renders as a decision with labelled outcomes.
// Optional `gallery` (case study only): [{ src, alt, caption, phone? }]; `phone` marks a tall mobile screenshot.

export const projects = [
  {
    slug: 'booking-invoice',
    title: 'Booking & Invoice System',
    kicker: 'Private booking links, automatic emails, one-tap invoices',
    summary:
      'A booking system for Acmes Media’s event photography. Each client gets a private booking link, gets a branded email within seconds of asking, and gets a prefilled invoice one tap after the date is confirmed.',
    image: '/images/booking/bookings-list.webp',
    status: 'Live',
    links: {},
    stack: ['React', 'Supabase', 'Postgres triggers', 'Make', 'Resend', 'Webhooks'],
    flow: [
      { kind: 'trigger', label: 'Client submits', note: 'Private link, booking or enquiry' },
      { kind: 'data', label: 'Supabase', note: 'Token-checked, rate-limited insert' },
      { kind: 'action', label: 'DB trigger', note: 'Posts event to Make webhook' },
      { kind: 'logic', label: 'Make router', branches: ['Received → client + owner emails', 'Confirmed → date confirmed + deposit', 'Declined → polite decline'] },
      { kind: 'action', label: 'Resend email', note: 'Branded email to the client' },
      { kind: 'data', label: 'Create invoice', note: 'Prefilled from the booking' },
    ],
    gallery: [
      { src: '/images/booking/booking-page.webp', alt: 'Mobile view of a private booking page with a gold and black design, a booking request toggle and the Bronze package card.', caption: 'The private booking page a client opens on their phone.', phone: true },
      { src: '/images/booking/client-email.webp', alt: 'A confirmation email from Acmes Media with the reference, event, date, venue, package and estimate, and a note that nothing is charged yet.', caption: 'The email the client receives seconds after sending a request.' },
      { src: '/images/booking/bookings-list.webp', alt: 'Bookings dashboard showing three client requests with status badges, dates, packages and price estimates.', caption: 'Where requests land, with their status.' },
      { src: '/images/booking/enquiry-detail.webp', alt: 'A confirmed enquiry with client details and buttons to create an invoice, add to Google Calendar, WhatsApp or email the client.', caption: 'A confirmed enquiry, one tap from an invoice.' },
      { src: '/images/booking/invoice-prefilled.webp', alt: 'A new invoice prefilled with the client’s name, email, phone and event details beside a live invoice preview with a payment QR code.', caption: 'The invoice, prefilled from the booking, with a live preview.' },
    ],
    problem:
      'I accepted a client’s enquiry and nothing happened: no email, no invoice. The client was left waiting, not because anyone was slow but because every step after the enquiry was manual.',
    built: [
      'A private booking page per client, created from the admin app and shared by WhatsApp or email. Clients see the rate card, a live estimate with the 70% deposit, and choose between a booking request and a plain enquiry.',
      'A Postgres trigger in Supabase that posts every new request, and every Confirm or Decline, to a Make webhook.',
      'One Make scenario with a seven-route router that sends the matching branded email through Resend from hello@acmesmedia.com, plus an alert to the owner for every new request.',
      'A Bookings dashboard where each request can be confirmed, declined, added to Google Calendar, or turned into a deposit invoice with the client, event and date already filled in.',
    ],
    reliability: [
      'The public page never reads tables directly. It calls two token-checked functions, and a revoked or expired link stops working immediately.',
      'Submissions are size-checked and limited to five per link per hour.',
      'If the webhook fails, the booking still saves and the status still changes. The failure is logged and never reaches the client.',
      'Anything a client types is HTML-escaped in the database before it is sent to the email templates.',
      'Confirming a booking blocks that date for other clients.',
    ],
    outcome:
      'Every client hears back within seconds of asking, and gets a clear answer when the date is confirmed or declined. The invoice is one tap away instead of a retyping job.',
  },
  {
    slug: 'expense-iq',
    title: 'ExpenseIQ',
    kicker: 'AI expense categorisation & approval',
    summary:
      'An expense system for Naira spending. Staff file a claim in minutes, AI categorises and checks it, and larger claims go to a manager queue automatically.',
    image: '/images/expenseiq-app.webp',
    status: 'Live',
    links: {
      live: 'https://expense-categorisation-iq.lovable.app',
      code: 'https://github.com/obaloluwaadeleke/expense-categorisation-iq',
    },
    stack: ['Make', 'Airtable', 'AI model APIs', 'Webhooks', 'JSON', 'Lovable'],
    flow: [
      { kind: 'trigger', label: 'Expense submitted', note: 'Vendor, amount, purpose, receipt' },
      { kind: 'action', label: 'Make webhook', note: 'Receives JSON payload' },
      { kind: 'ai', label: 'AI categorise', note: 'Category + review notes' },
      { kind: 'logic', label: 'Validate output', note: 'Reject malformed responses' },
      { kind: 'data', label: 'Airtable record', note: 'Reference number issued' },
      { kind: 'logic', label: 'Amount check', branches: ['≥ ₦100k → manager queue', '< ₦100k → standard review'] },
    ],
    problem:
      'Expense claims in small businesses usually arrive as receipts in chat threads and spreadsheets nobody keeps up to date. Managers can’t see what was spent or why, and large claims get approved without a proper look.',
    built: [
      'An AI-assisted categorisation workflow in Make that receives each claim, sends it to an AI model and writes a structured record to Airtable.',
      'A live front end built with Lovable: employees file without logging in and get an instant reference number, while managers sign in to an approval queue.',
      'Threshold routing: claims of ₦100,000 and above are routed to manager approval automatically, with approve, decline or clarify actions.',
      'A manager view with the full record, AI notes, spend totals and approval rates in one place.',
    ],
    reliability: [
      'Fixed malformed HTTP requests by tightening the JSON payload structure between the app and Make.',
      'Added a guard for undefined AI message content, so an empty model response cannot become a blank record.',
      'Resolved content-type mismatches between the webhook and the AI API so requests are parsed the same way every time.',
    ],
    outcome:
      'Every claim is captured, categorised and traceable from one place, and anything above the threshold always reaches a human before it is approved.',
  },
  {
    slug: 'n8n-document-drive',
    title: 'AI Document Filing',
    kicker: 'n8n · summarise, convert, file to Google Drive',
    summary:
      'An n8n workflow that fetches content, summarises it with AI, converts it to a file and files it in the right Google Drive folder, creating the folder if it doesn’t exist yet.',
    image: null,
    status: 'Built & tested',
    links: {},
    stack: ['n8n', 'HTTP Request', 'AI summarisation', 'Google Drive', 'OAuth2', 'Binary data'],
    flow: [
      { kind: 'trigger', label: 'HTTP Request', note: 'Fetch source content' },
      { kind: 'ai', label: 'AI summarise', note: 'Condense to key points' },
      { kind: 'action', label: 'Convert to file', note: 'Binary output' },
      { kind: 'data', label: 'Search Drive', note: 'Look up target folder' },
      { kind: 'logic', label: 'Folder exists?', branches: ['Yes → use folder ID', 'No → create folder'] },
      { kind: 'logic', label: 'Merge', note: 'Rejoin both paths' },
      { kind: 'action', label: 'Upload to Drive', note: 'Dynamic folder ID' },
    ],
    problem:
      'Teams spend time reading long documents, writing summaries and filing them by hand. The files end up in duplicate folders with inconsistent names.',
    built: [
      'An n8n pipeline joining HTTP Request, AI summarisation, file conversion, Google Drive folder search, conditional routing, Merge and upload.',
      'Google OAuth2 credentials and Drive operations, using dynamic folder IDs so each file goes to the correct destination.',
      'Written documentation of the workflow logic, API usage, data movement and troubleshooting decisions.',
    ],
    reliability: [
      'A folder-existence check before upload, so repeated runs never create duplicate folders.',
      'A Merge node that brings the existing-folder and new-folder paths back into one upload step, so the logic isn’t duplicated.',
      'Binary data is handled explicitly between conversion and upload, so files arrive intact rather than as empty or corrupted uploads.',
    ],
    outcome:
      'Documents arrive summarised and filed in a consistent folder structure, with no manual sorting and no duplicate folders.',
  },
  {
    slug: 'lead-routing',
    title: 'Lead Capture & Routing',
    kicker: 'Make · Airtable · AI-assisted triage',
    summary:
      'Lead workflows that capture prospects into Airtable, categorise them by service, and trigger the right follow-up for each category.',
    image: null,
    status: 'Workflow design',
    links: {},
    stack: ['Make', 'Airtable', 'AI model APIs', 'Routers', 'Email'],
    flow: [
      { kind: 'trigger', label: 'New enquiry', note: 'Form or inbound message' },
      { kind: 'data', label: 'Airtable lead', note: 'Structured record' },
      { kind: 'ai', label: 'AI categorise', note: 'Service + intent' },
      { kind: 'logic', label: 'Route by service', branches: ['Service A → its owner', 'Service B → its owner', 'Unclear → human review'] },
      { kind: 'action', label: 'Follow-up', note: 'Notify + respond' },
    ],
    problem:
      'Enquiries arrive from several channels and sit unanswered until someone sorts them. The right specialist hears about a lead late, if at all.',
    built: [
      'Airtable lead records with routing logic that sorts prospects by service category.',
      'Make scenarios for lead capture, AI-assisted categorisation and business follow-up across connected apps.',
      'Downstream actions triggered per category, so each lead reaches the right person with its context attached.',
    ],
    reliability: [
      'A catch-all review route, so leads the AI can’t classify confidently go to a person instead of being dropped.',
      'Structured fields in Airtable keep every lead’s source, category and status traceable.',
    ],
    outcome:
      'Every enquiry is recorded and categorised, and reaches the right person without anyone sorting the inbox by hand.',
  },
]

export const getProject = (slug) => projects.find((p) => p.slug === slug)
