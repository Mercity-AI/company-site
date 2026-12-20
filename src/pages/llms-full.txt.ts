import { llmsFull } from '@/utils/llms';

/** /llms.txt plus the full text of every research log and post. */
export async function GET() {
  return new Response(await llmsFull(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
