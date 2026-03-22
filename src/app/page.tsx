'use client';
import { useState } from 'react';
import ReactMarkdown from 'react-markdown';

export default function BrandAuditPage() {
  const [form, setForm] = useState({ brandName: '', guidelines: '', touchpoints: '' });
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: `Generate a comprehensive brand audit report for:

**Brand Name:** ${form.brandName}
**Existing Brand Guidelines:** ${form.guidelines}
**Touchpoints to Audit:** ${form.touchpoints}

Include:
1. Brand consistency scorecard (1-10 ratings across voice, visual, messaging)
2. Consistency violations identified
3. Voice and tone analysis
4. Visual identity audit observations
5. Messaging hierarchy review
6. Prioritized recommendations (quick wins vs. long-term)
7. Brand audit summary and next steps`,
      }),
    });
    const data = await res.json();
    setOutput(data.result || 'Error generating audit.');
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-950 via-slate-900 to-amber-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-3xl font-bold bg-gradient-to-r from-orange-400 to-amber-400 bg-clip-text text-transparent mb-2">AI Brand Audit Generator</h1>
        <p className="text-slate-400 mb-8">Generate brand audit reports with consistency scoring and recommendations</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-slate-300 mb-1">Brand Name</label>
                <input className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm" placeholder="e.g., Acme Brand" value={form.brandName} onChange={e => setForm({ ...form, brandName: e.target.value })} required />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Existing Brand Guidelines</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-20" placeholder="e.g., Primary color: #FF5500, Tone: professional, Tagline: Innovation First" value={form.guidelines} onChange={e => setForm({ ...form, guidelines: e.target.value })} />
              </div>
              <div>
                <label className="block text-sm text-slate-300 mb-1">Touchpoints to Audit</label>
                <textarea className="w-full bg-slate-900/80 border border-slate-600 rounded-lg p-3 text-white text-sm resize-y h-20" placeholder="e.g., Website homepage, Instagram, Facebook ads, email templates, packaging" value={form.touchpoints} onChange={e => setForm({ ...form, touchpoints: e.target.value })} />
              </div>
              <button type="submit" disabled={loading} className="w-full bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 disabled:opacity-50 text-white font-semibold py-3 rounded-lg transition-all">
                {loading ? 'Auditing Brand...' : 'Generate Brand Audit'}
              </button>
            </form>
          </div>
          <div className="bg-slate-800/60 backdrop-blur rounded-xl p-6 border border-slate-700">
            <h2 className="text-lg font-semibold mb-4 text-orange-300">Brand Audit Report</h2>
            <div className="h-[500px] overflow-y-auto">
              {output ? <div className="text-slate-200 leading-relaxed"><ReactMarkdown>{output}</ReactMarkdown></div> : <p className="text-slate-500 italic">Your brand audit report will appear here...</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
