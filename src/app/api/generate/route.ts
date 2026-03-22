import { NextRequest, NextResponse } from 'next/server';
export async function POST(req: NextRequest) {
  try {
    const { prompt } = await req.json();
    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Authorization': 'Bearer sk-48987c1a1dc246ecb1b52a01647e8b16', 'Content-Type': 'application/json' },
      body: JSON.stringify({ model: 'deepseek-chat', messages: [{ role: 'system', content: 'You are a brand strategy and identity expert. Create comprehensive brand audit reports with consistency scoring and actionable recommendations.' }, { role: 'user', content: prompt }], temperature: 0.7, max_tokens: 2000 }),
    });
    const data = await response.json();
    return NextResponse.json({ result: data.choices?.[0]?.message?.content || 'No response.' });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : 'Unknown error' }, { status: 500 });
  }
}
