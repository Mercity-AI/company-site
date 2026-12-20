import { llmsIndex } from '@/utils/llms';

/** https://llmstxt.org: a Markdown map of the site for language models. */
export async function GET() {
  return new Response(await llmsIndex(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
