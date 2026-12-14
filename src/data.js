const docmindStages = [
  {key: 'ingest', name: 'Ingest', steps: ['Upload document', 'Extract + chunk', 'Store embeddings'], label: 'HTTP 202 · PENDING → READY', caption: 'File intake returns immediately. A bounded worker extracts text, chunks it and creates embeddings in the background.'},
  {key: 'retrieve', name: 'Retrieve', steps: ['Embed question', 'Search pgvector', 'Rank passages'], label: 'HNSW · COSINE SIMILARITY', caption: 'Vector search retrieves relevant chunks. A similarity threshold filters out weak matches.'},
  {key: 'answer', name: 'Answer', steps: ['Ground the prompt', 'Stream response', 'Cite passages'], label: 'WEBFLUX · SERVER-SENT EVENTS', caption: 'Answers stream with citations. If no passage qualifies, the service returns a fallback.'},
];

const prismStages = [
  {key: 'admit', name: 'Admit', steps: ['Virtual API key', 'Model allowlist', 'Budget + rate limit'], label: 'PER-TEAM · SLIDING WINDOW', caption: 'Each request is checked against its team key: allowed models, monthly budget and a sliding-window rate limit, before any provider is called.'},
  {key: 'route', name: 'Route', steps: ['Semantic cache', 'Model mapping', 'Pick provider'], label: 'CACHE HIT → NO MODEL CALL', caption: 'Repeat questions are answered from the semantic cache. Misses are mapped to a provider model through configuration, not code.'},
  {key: 'recover', name: 'Recover', steps: ['Timeouts', 'Backoff retries', 'Cross-provider failover'], label: 'PRIMARY ⇄ FALLBACK PROVIDER', caption: 'Connect and read timeouts, retries with exponential backoff and per-provider connection limits; if a provider keeps failing, traffic fails over to the next.'},
];

export const diagrams = [
  {id: 'prism', title: 'Prism', subtitle: 'How an LLM call stays cheap and up', stages: prismStages},
  {id: 'docmind', title: 'DocMind', subtitle: 'How a question becomes a cited answer', stages: docmindStages},
];

export const snapshot = [
  {term: 'Looking for', value: 'Java full-stack or backend engineer roles'},
  {term: 'Experience', value: '3 years shipping and supporting production apps'},
  {term: 'Core stack', value: 'Java 21, Spring Boot, React, Next.js, SQL'},
  {term: 'Location', value: 'Coimbatore · open to Chennai, Bengaluru, Hyderabad or remote'},
  {term: 'Availability', value: 'Immediate joiner'},
];

export const work = [
  {
    id: 'prism', type: 'AI / LLM GATEWAY', name: 'Prism', span: 'Personal project, 2026',
    sub: 'One OpenAI-compatible API in front of many LLM providers, with budgets, caching and failover.',
    tags: ['Java 21', 'Spring Boot', 'Spring AI', 'React'], theme: 'amber',
    problem: 'Teams calling LLMs directly each handle provider outages, runaway costs and repeated identical prompts on their own, with no shared limits or visibility.',
    decision: 'An OpenAI-compatible gateway issues virtual API keys with per-team model allowlists, monthly budgets and sliding-window rate limits. Calls go through retries with exponential backoff, connect and read timeouts, per-provider connection limits and automatic cross-provider failover. A semantic cache answers repeat questions without a new model call. OpenRouter and Ollama are wired in through configuration-driven model mapping.',
    result: 'Verified with 24 unit and integration tests, an 18-check smoke test and a concurrency load test. Any OpenAI-compatible client can point at Prism without code changes.',
    ask: 'how backoff and failover work together, how the semantic cache decides a hit, and enforcing per-team budgets under concurrency.',
    repo: 'https://github.com/Karthicrajamo/AI_Prism',
  },
  {
    id: 'docmind', type: 'AI / DOCUMENT SEARCH', name: 'DocMind', span: 'About 3 months',
    sub: 'Ask questions about documents and see the passages behind each answer.',
    tags: ['Java 21', 'Spring AI', 'pgvector', 'WebFlux'], theme: 'blue',
    problem: 'Make uploaded PDFs, DOCX files and plain text searchable without tying up the upload request or answering from weak evidence.',
    decision: 'Text is extracted with Apache Tika and split into 500-token chunks. A bounded background executor creates BGE-M3 embeddings. An HNSW index in pgvector retrieves relevant passages. A similarity threshold and a fallback handle weak or empty results.',
    result: 'Uploads of PDF, DOCX and TXT return HTTP 202 and expose a PENDING-to-READY status. WebFlux streams grounded answers with inline citations. The configurable OpenAI-compatible provider layer supports Llama 3.1.',
    ask: 'why uploads are asynchronous, how the similarity threshold cuts unsupported answers, and streaming over SSE.',
    repo: 'https://github.com/Karthicrajamo/RAG_Doc_Mind',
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
    company: 'AI engineering', role: 'Upskilling and independent projects', dates: 'Jul 2026 – Present', location: 'Coimbatore',
    metric: '3', outcome: 'AI and backend projects built',
    points: [
      'Completing Airtribe’s AI-First Software Engineering program, focused on LLM integration in production backends.',
      'Built Prism, an OpenAI-compatible LLM gateway with budgets, rate limits, semantic caching and cross-provider failover.',
      'Built DocMind, a RAG document Q&A service on Spring AI and pgvector with cited, streamed answers.',
    ],
    stack: ['Java 21', 'Spring AI', 'pgvector', 'LLM integration'],
  },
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
    company: 'Neulancers', role: 'Full-stack Developer', dates: 'May 2023 – May 2024', location: 'Remote',
    metric: '25%', outcome: 'fewer production bugs',
    points: [
      'Owned Spring Boot and React features from design through testing and deployment in an Agile team.',
      'Fixed N+1 queries and unindexed lookups and refactored React components, improving end-to-end performance by 30%.',
      'Sped up pages further by optimizing REST payloads, memoizing expensive renders and deferring non-critical assets.',
      'Built CI/CD pipelines and Postman regression suites that reduced manual QA effort.',
    ],
    stack: ['Spring Boot', 'React', 'SQL', 'CI/CD', 'Postman'],
  },
];

export const principles = [
  {title: 'Keep requests fast; move slow work off the request path.', proof: 'DocMind returns HTTP 202 on upload and embeds documents on a bounded background executor; answers stream over SSE.'},
  {title: 'Measure the bottleneck before optimizing it.', proof: 'Tracked N+1 queries and missing indexes to their source, and used Core Web Vitals to target the 30% page-load improvement.'},
  {title: 'Plan for failure and for cost, not just the happy path.', proof: 'Prism wraps every model call in timeouts, backoff retries and cross-provider failover, and enforces per-team budgets and rate limits before a request leaves.'},
  {title: 'Let tests and reviews hold the contract, including for AI-generated code.', proof: 'Integration tests and Postman regression suites at both jobs; every Copilot or Claude Code suggestion is reviewed before it ships.'},
];
