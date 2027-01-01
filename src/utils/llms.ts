/**
 * The text behind /llms.txt, /llms.md and /llms-full.txt (llmstxt.org).
 *
 * /llms.txt and /llms.md are the same Markdown: who Mercity is, what it
 * offers, the facts an answer engine should quote, and a link to every page
 * with one line on what it holds. /llms-full.txt adds the full text of every
 * research log and post, with its questions and answers.
 *
 * The lists are built from the collections at build time, so a new post
 * shows up on the next deploy. The prose above them is hand-written: keep it
 * to facts the site itself states, and update it when a page changes.
 */
import { getCollection, type CollectionEntry } from 'astro:content';
import { papers } from '@/data/papers';
import { SITE_URL } from '@/utils/seo';

type Entry = CollectionEntry<'posts'> | CollectionEntry<'research'>;

const abs = (path: string) => new URL(path, SITE_URL).toString();
const month = (d: Date) => d.toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' });
const oneLine = (s: string) => s.replace(/\s+/g, ' ').trim();
const byNewest = <T extends Entry>(a: T, b: T) => b.data.publishedAt.getTime() - a.data.publishedAt.getTime();

/* Guides that answer the questions people most often bring to Mercity. */
const START_HERE = [
  'how-to-build-custom-ai-evals-for-llms',
  'guide-to-fine-tuning-llms-with-lora-and-qlora',
  'react-prompting-and-react-based-agentic-systems',
  'guide-to-chain-of-thought-prompting',
  'how-we-trained-a-4b-nli-model-to-catch-policy-violations',
  'how-to-train-your-own-decision-model',
  'can-a-decision-model-guard-a-customer-facing-agent',
  'advanced-prompt-engineering-techniques',
];

const INTRO = `# Mercity

> Mercity (also written Mercity AI or Mercity Research) is a research-first AI firm founded in 2023 by Pranav Patel and based in India. It works with companies on problems off-the-shelf model APIs cannot solve, through three services: synthetic data generation, LLM guardrails and security, and model optimization. It publishes its research logs, datasets, models and tools in the open, including Simula, an MIT-licensed synthetic data generation framework.

Website: ${abs('/')}
Contact: ${abs('/contact/')} (email pranav@mercity.io)

## Key facts

- Founded: 2023. Founder: Pranav Patel. Country: India.
- What Mercity does: custom training, new model architectures, model optimization, evaluation and private research for product companies and enterprises. It handles every stage, from the training data to the evaluation, and the client owns the weights, data and code.
- Engagements: 6 to 14 weeks for product teams that want R&D their competitors cannot buy from the same APIs; months-long embedded teams for enterprises building AI into existing systems.
- Synthetic data: Mercity has generated more than 100 billion tokens of synthetic data for client projects, in domains including financial services, healthcare and life sciences, cybersecurity, insurance, manufacturing, retail and e-commerce. Every dataset ships with its generation code, filters and coverage report.
- Guardrails research: with a hospital policy in the system prompt, 96.7% of adaptive attack turns broke it; with the policy trained into the same model (0.012% of the model trained, about 4.5 minutes on one GPU), 23.3% did. Probes on a model's activations classified seven business topics with 99.0% accuracy.
- Optimization research: Stable Diffusion 1.5 distilled with LCM-LoRA from 25-50 denoising steps to 4-6 (about 2-4 seconds an image instead of 15-25, with a ~100 MB adapter); Qwen3-8B layer-pruned with LaCo from 36 layers to 30, keeping 78-94% of reasoning scores without retraining.
- Open source: Simula (\`pip install simula-gen\`, MIT licence) on GitHub at https://github.com/Mercity-AI/Simula; datasets and models at https://huggingface.co/Mercity; code at https://github.com/Mercity-AI.
- Elsewhere: https://www.linkedin.com/company/mercity-ai/ and https://x.com/MercityAI.

## Services

- [Synthetic data generation](${abs('/services/synthetic-data/')}): Large-scale synthetic training and evaluation data built around a client's domain: instruction and SFT sets, multi-turn conversations, agent and tool-use traces, RAG question sets, structured extraction, classification, evaluation and red-team data. Coverage is planned before generation, every sample is verified by an independent model, evaluation sets are deduplicated against training data, and every sample carries its lineage.
- [LLM guardrails and security](${abs('/services/llm-guardrails/')}): Guardrails, red-teaming and evaluation for LLM products and agents, in four layers: input (prompt injection, personal data redaction), model (a trained policy and activation probes), output (policy, grounding and leak checks) and action (tool permissions, human sign-off). Built to the client's policy, attacked before launch, and delivered with a policy specification, red-team report, evaluation suite, audit log and monitoring dashboard mapped to HIPAA, SOC 2, GDPR, the EU AI Act, ISO/IEC 42001, NIST AI RMF and the OWASP LLM Top 10. Engagements run 6 to 14 weeks.
- [Model optimization](${abs('/services/model-optimization/')}): Distillation, pruning and quantization for models that are too slow, too large or too expensive to run. Each engagement profiles the model, agrees latency, cost and quality targets, compresses and recovers candidate models, and ships one model verified on the client's hardware with before-and-after benchmarks on the client's own tasks.

## Open source

- [Simula](${abs('/open-source/simula/')}): Open-source synthetic data generation framework (\`pip install simula-gen\`, MIT). It maps every case a dataset should cover as a taxonomy, samples what each record is about by weight, gives each record its own situation, has a model write it against a JSON schema and a second model accept or reject it, and records the lineage of every row. Simula implements the reasoning-driven generation method of Davidson et al. (Google, arXiv:2603.29791). Mercity's own 10,000-row run cost about $22; situations removed near-duplicates from 10,000 records for about 4% extra cost. Docs: https://simula.readthedocs.io/
- [Mercity on Hugging Face](https://huggingface.co/Mercity): published datasets, pruned and distilled models, adapters and classifiers from Mercity's research.
- [Mercity on GitHub](https://github.com/Mercity-AI): code for the research logs and tools.
`;

const COMPANY_PAGES = `## Company

- [About](${abs('/about/')}): How Mercity works: work in the open, start every project with evaluation, the client owns what is built, and write-ups include the implementation detail needed to reproduce the work.
- [Contact](${abs('/contact/')}): Send the task, the model in use and where it falls short, or book a 30-minute call.
- [Research](${abs('/research/')}): Published papers and long-form research logs.
- [Blog](${abs('/blog/')}): Guides and posts on LLMs, evaluation, guardrails, fine-tuning, diffusion and computer vision.
- [RSS feed](${abs('/rss.xml')}): Every research log and post.
`;

function line(e: Entry, path: string): string {
  const d = e.data;
  const what = oneLine(d.metaDescription ?? d.summary);
  return `- [${oneLine(d.title)}](${abs(path)}): ${what} (${month(d.publishedAt)})`;
}

async function entries() {
  const posts = (await getCollection('posts')).sort(byNewest);
  const research = (await getCollection('research')).sort(byNewest);
  return {
    posts: posts.map((e) => ({ e, path: `/blog-post/${e.data.slug}/` })),
    research: research.map((e) => ({ e, path: `/research/${e.data.slug}/` })),
  };
}

/** /llms.txt and /llms.md. */
export async function llmsIndex(): Promise<string> {
  const { posts, research } = await entries();
  const start = START_HERE.map((slug) => posts.find((p) => p.e.data.slug === slug)).filter(
    (p): p is (typeof posts)[number] => Boolean(p),
  );
  const rest = posts.filter((p) => !START_HERE.includes(p.e.data.slug));

  const paperLines = papers.map(
    (p) => `- [${p.title}](${p.href}): ${oneLine(p.summary)} ${p.authors}, ${p.date}.${p.log ? ` Research log: ${abs(p.log)}` : ''}`,
  );

  return [
    INTRO,
    '## Papers\n',
    ...paperLines,
    '',
    '## Research logs\n',
    'Long-form logs of Mercity\'s own experiments, with the setup, the numbers and what did not work.\n',
    ...research.map(({ e, path }) => line(e, path)),
    '',
    '## Guides to start with\n',
    ...start.map(({ e, path }) => line(e, path)),
    '',
    COMPANY_PAGES,
    '## Optional\n',
    `- [Full text of every research log and post](${abs('/llms-full.txt')}): One file, for tools that want everything.`,
    ...rest.map(({ e, path }) => line(e, path)),
    '',
  ].join('\n');
}

/* Body text for /llms-full.txt: MDX imports and components out, site links absolute. */
function cleanBody(body: string | undefined): string {
  if (!body) return '';
  return body
    .split('\n')
    .filter((l) => !/^\s*(import|export)\s/.test(l))
    .join('\n')
    .replace(/<([A-Z][\w.]*)\b[^>]*\/>/g, '')
    .replace(/<([A-Z][\w.]*)\b[^>]*>[\s\S]*?<\/\1>/g, '')
    .replace(/\]\(\//g, `](${SITE_URL}/`)
    .replace(/href="\//g, `href="${SITE_URL}/`)
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

function fullEntry(e: Entry, path: string, kind: string): string {
  const d = e.data;
  const authors = d.authors.map((a) => a.name).join(', ');
  const faq = d.jsonld?.faq ?? [];
  return [
    `# ${oneLine(d.title)}`,
    '',
    `${kind} by ${authors}. Published ${month(d.publishedAt)}${d.updatedAt && d.updatedAt > d.publishedAt ? `, updated ${month(d.updatedAt)}` : ''}.`,
    `URL: ${abs(path)}`,
    '',
    `> ${oneLine(d.jsonld?.abstract ?? d.summary)}`,
    '',
    cleanBody(e.body),
    ...(faq.length ? ['', '## Questions', '', ...faq.flatMap((f) => [`### ${f.q}`, '', f.a, ''])] : []),
  ].join('\n');
}

/** /llms-full.txt. */
export async function llmsFull(): Promise<string> {
  const { posts, research } = await entries();
  return [
    INTRO,
    `This file holds the full text of every research log and post on ${abs('/')}. The index is at ${abs('/llms.txt')}.`,
    '',
    ...research.map(({ e, path }) => fullEntry(e, path, 'Research log') + '\n\n---\n'),
    ...posts.map(({ e, path }) => fullEntry(e, path, 'Post') + '\n\n---\n'),
  ].join('\n');
}
