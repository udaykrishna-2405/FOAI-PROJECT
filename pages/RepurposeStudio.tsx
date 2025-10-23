import React, { useState, useCallback } from 'react';
import PageShell from '../components/PageShell';
import Loader from '../components/Loader';
import { repurposeContent } from '../services/geminiService';
import { RepurposedContent } from '../types';

const RepurposeStudio: React.FC = () => {
  const [content, setContent] = useState('');
  const [repurposed, setRepurposed] = useState<RepurposedContent[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleRepurpose = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) {
      setError('Please enter some content to repurpose.');
      return;
    }
    setLoading(true);
    setError(null);
    setRepurposed([]);
    try {
      const result = await repurposeContent(content);
      setRepurposed(result);
    } catch (err) {
      setError('Failed to repurpose content. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [content]);

  return (
    <PageShell
      title="Repurpose Studio"
      subtitle="Maximize your content's reach. Paste one long-form piece, and our AI will generate unique, tailored versions for multiple platforms."
    >
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg mb-8">
        <form onSubmit={handleRepurpose}>
          <h3 className="text-xl font-bold text-gray-800 mb-4">Original Long-Form Content</h3>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your blog post or article here..."
            className="w-full h-60 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition duration-200 resize-none"
          />
          <button
            type="submit"
            disabled={loading}
            className="mt-4 w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition-all duration-300 disabled:bg-gray-400"
          >
            {loading ? 'Repurposing...' : 'Repurpose Content'}
          </button>
        </form>
        {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
      </div>

      {loading && <Loader text="Generating content variants..." />}

      {repurposed.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
          {repurposed.map((item, i) => (
            <div key={i} className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl">
              <h3 className="text-lg font-bold text-gray-800 mb-2">{item.platform}</h3>
              <p className="text-gray-700 whitespace-pre-wrap">{item.content}</p>
              <button className="mt-4 bg-gray-200 text-gray-700 font-bold py-1 px-3 text-sm rounded-lg hover:bg-gray-300 transition-colors duration-200 self-start">Copy</button>
            </div>
          ))}
        </div>
      )}
    </PageShell>
  );
};

export default RepurposeStudio;
