export const stages = [
  {key: 'ingest', name: 'Ingest', steps: ['Upload document', 'Extract + chunk', 'Store embeddings'], label: 'HTTP 202 · PENDING → READY', caption: 'File intake returns immediately. A bounded worker extracts text, chunks it and creates embeddings in the background.'},
  {key: 'retrieve', name: 'Retrieve', steps: ['Embed question', 'Search pgvector', 'Rank passages'], label: 'HNSW · COSINE SIMILARITY', caption: 'Vector search retrieves relevant chunks. A similarity threshold filters out weak matches.'},
  {key: 'answer', name: 'Answer', steps: ['Ground the prompt', 'Stream response', 'Cite passages'], label: 'WEBFLUX · SERVER-SENT EVENTS', caption: 'Answers stream with citations. If no passage qualifies, the service returns a fallback.'},
];

export const snapshot = [
  {term: 'Looking for', value: 'Java full-stack or backend engineer roles'},
  {term: 'Experience', value: '3 years shipping and supporting production apps'},
  {term: 'Core stack', value: 'Java 21, Spring Boot, React, Next.js, SQL'},
  {term: 'Location', value: 'Coimbatore, open to Bengaluru and Chennai'},
];

export const work = [
  {
    id: 'docmind', type: 'AI / DOCUMENT SEARCH', name: 'DocMind', span: 'About 3 months',
    sub: 'Ask questions about documents and see the passages behind each answer.',
    tags: ['Java 21', 'Spring AI', 'pgvector', 'WebFlux'], theme: 'blue',
    problem: 'Make uploaded PDFs, DOCX files and plain text searchable without tying up the upload request or answering from weak evidence.',
    decision: 'Text is extracted with Apache Tika and split into 500-token chunks. A bounded background executor creates BGE-M3 embeddings. An HNSW index in pgvector retrieves relevant passages. A similarity threshold and a fallback handle weak or empty results.',
    result: 'Uploads of PDF, DOCX and TXT return HTTP 202 and expose a PENDING-to-READY status. WebFlux streams grounded answers with inline citations. The configurable OpenAI-compatible provider layer supports Llama 3.1.',
    ask: 'why uploads are asynchronous, how the similarity threshold cuts unsupported answers, and streaming over SSE.',
  },
  {
    id: 'billing', type: 'BACKEND / BILLING', name: 'Subscription billing', span: 'About 4 months',
    sub: 'Handle plan changes, prorated charges, invoices and ledger entries in one backend.',
    tags: ['Spring Boot', 'PostgreSQL', 'JPA'], theme: 'violet',
    problem: 'An upgrade halfway through a billing period has to charge only for the relevant portion and leave an auditable record. For example, moving from a 20 to a 40 per month plan halfway through the cycle adds 10 before taxes or discounts.',
    decision: 'A state machine governs ACTIVE, PAST_DUE, CANCELED and SUSPENDED subscriptions. A transaction groups proration, itemized invoices and immutable ledger entries. Optimistic and pessimistic locking handle competing writes; JPA audit fields, PostgreSQL views and composite indexes support traceability and retrieval.',
    result: 'The backend supports recurring charges and subscription changes while keeping invoices and their ledger entries traceable.',
    ask: 'the subscription transition rules, when to choose optimistic over pessimistic locking, and keeping the ledger immutable.',
  },
  {
    id: 'table', type: 'OPEN SOURCE / MOBILE', name: 'React Native Simple Table', span: 'About 2 months, maintained since',
    sub: 'A configurable table component for iOS and Android, published on npm.',
    tags: ['React Native', 'TypeScript', 'npm'], theme: 'green',
    problem: 'Give React Native developers a reusable way to present and select tabular data without rebuilding the basic interactions.',
    decision: 'Built a backward-compatible declarative API with configurable headers and styling, highlighted rows, checkbox columns, a scrollable body and row-selection callbacks. Shipped TypeScript declarations and usage documentation.',
    result: 'The package is public on npm and used in multiple production apps. Its API is designed for consistent iOS and Android rendering.',
    ask: 'designing a component API that stays backward-compatible, and publishing typed packages.',
    links: true,
  },
];

export const jobs = [
  {
    company: 'Harness Digitech', role: 'Software Engineer', dates: 'Jun 2024 – Jul 2026', location: 'Coimbatore',
    metric: '30%', outcome: 'faster page loads',
    points: [
      'Designed versioned Spring Boot REST APIs on Oracle SQL, with authentication, authorization and integration tests guarding frontend–backend contracts.',
      'Improved Core Web Vitals on dynamic product pages with Next.js SSR/SSG, route-level code splitting, lazy loading and Redux normalization.',
      'Turned product requirements into technical designs and estimates, and supported releases by monitoring API health and resolving production issues from logs.',
      'Built a typed React component library and led code reviews and a modular refactor.',
    ],
    stack: ['Java', 'Spring Boot', 'Oracle SQL', 'Next.js', 'Redux', 'TypeScript'],
  },
  {
    company: 'Neulancers', role: 'Full Stack Developer', dates: 'May 2023 – May 2024', location: 'Chennai',
    metric: '25%', outcome: 'fewer production bugs',
    points: [
      'Owned Spring Boot and React features from design through testing and deployment in an Agile team.',
      'Fixed N+1 queries and unindexed lookups and refactored React components, improving end-to-end performance by 30%.',
      'Cut page load times by a further 20% with payload optimization, memoization and deferred assets.',
      'Built CI/CD pipelines and Postman regression suites that reduced manual QA effort.',
    ],
    stack: ['Spring Boot', 'React', 'SQL', 'CI/CD', 'Postman'],
  },
];

export const principles = [
  {title: 'Keep requests fast; move slow work off the request path.', proof: 'DocMind returns HTTP 202 on upload and embeds documents on a bounded background executor; answers stream over SSE.'},
  {title: 'Measure the bottleneck before optimizing it.', proof: 'Tracked N+1 queries and missing indexes to their source, and used Core Web Vitals to target the 30% page-load improvement.'},
  {title: 'Make data changes traceable and safe under concurrency.', proof: 'Immutable ledger entries, audit fields and optimistic/pessimistic locking in the billing engine.'},
  {title: 'Let tests and reviews hold the contract, including for AI-generated code.', proof: 'Integration tests and Postman regression suites at both jobs; every Copilot or Claude Code suggestion is reviewed before it ships.'},
];
