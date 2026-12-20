import { llmsIndex } from '@/utils/llms';

/** The same text as /llms.txt, served under a .md name for tools that look there. */
export async function GET() {
  return new Response(await llmsIndex(), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
}
