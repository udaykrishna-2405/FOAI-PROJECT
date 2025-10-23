
import React, { useState, useCallback } from 'react';
import PageShell from '../components/PageShell';
import Loader from '../components/Loader';
import { generateDrafts } from '../services/geminiService';
import { ContentVariant } from '../types';

const DraftGenerator: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [type, setType] = useState('Blog Post');
  const [tone, setTone] = useState('Professional');
  const [drafts, setDrafts] = useState<ContentVariant[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) {
      setError('Please enter a prompt.');
      return;
    }
    setLoading(true);
    setError(null);
    setDrafts([]);
    try {
      const result = await generateDrafts(prompt, type, tone);
      setDrafts(result);
    } catch (err) {
      setError('Failed to generate drafts. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [prompt, type, tone]);

  return (
    <PageShell
      title="AI Draft Generator"
      subtitle="Describe your topic, select the content type and tone, and let AI generate three distinct drafts for you to build upon."
    >
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg mb-8">
        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div className="md:col-span-2">
            <label htmlFor="prompt" className="block text-sm font-medium text-gray-700">Prompt / Topic</label>
            <input
              type="text"
              id="prompt"
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., The impact of AI on small businesses"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2"
            />
          </div>
          <div>
            <label htmlFor="type" className="block text-sm font-medium text-gray-700">Content Type</label>
            <select
              id="type"
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2"
            >
              <option>Blog Post</option>
              <option>Social Media Update</option>
              <option>Email Newsletter</option>
            </select>
          </div>
          <div>
            <label htmlFor="tone" className="block text-sm font-medium text-gray-700">Tone</label>
            <select
              id="tone"
              value={tone}
              onChange={(e) => setTone(e.target.value)}
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2"
            >
              <option>Professional</option>
              <option>Casual</option>
              <option>Witty</option>
              <option>Inspirational</option>
            </select>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="md:col-start-4 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:bg-primary-dark transition-all duration-300 disabled:bg-gray-400"
          >
            {loading ? 'Generating...' : 'Generate Drafts'}
          </button>
        </form>
        {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
      </div>

      {loading && <Loader text="Drafting content..." />}

      {drafts.length > 0 && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {drafts.map((draft, i) => (
            <div key={i} className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.02] flex flex-col">
              <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold text-gray-800">{draft.title}</h3>
                  <span className="text-sm font-semibold text-white bg-highlight px-2 py-1 rounded-full">{draft.score.toFixed(2)}</span>
              </div>
              <p className="text-gray-700 flex-grow">{draft.content}</p>
              <button className="mt-4 bg-gray-200 text-gray-700 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 transition-colors duration-200 self-start">Copy Text</button>
            </div>
          ))}
        </div>
      )}
    </PageShell>
  );
};

export default DraftGenerator;
