
import React, { useState, useCallback } from 'react';
import PageShell from '../components/PageShell';
import Loader from '../components/Loader';
import { analyzeBrandVoice } from '../services/geminiService';
import { BrandVoiceAnalysis } from '../types';

const BrandVoiceAnalyzer: React.FC = () => {
  const [content, setContent] = useState('');
  const [analysis, setAnalysis] = useState<BrandVoiceAnalysis | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!content.trim()) {
      setError('Please enter some content to analyze.');
      return;
    }
    setLoading(true);
    setError(null);
    setAnalysis(null);
    try {
      const result = await analyzeBrandVoice(content);
      setAnalysis(result);
    } catch (err) {
      const error = err as Error;
      setError(error.message || 'Failed to analyze content. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [content]);

  return (
    <PageShell
      title="Brand Voice AI"
      subtitle="Paste your content below to receive an AI-powered analysis of its tone, style, and get actionable suggestions."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Your Content</h3>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Paste your blog post, email, or social media update here..."
            className="w-full h-80 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition duration-200 resize-none"
          />
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="mt-4 w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition-all duration-300 disabled:bg-gray-400 flex items-center justify-center"
          >
            {loading ? 'Analyzing...' : 'Analyze Voice'}
          </button>
          {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4">AI Analysis</h3>
            {loading && <Loader text="Analyzing brand voice..."/>}
            {analysis && (
                <div className="space-y-6 animate-fade-in">
                    <div>
                        <h4 className="font-semibold text-gray-600">Tone</h4>
                        <p className="text-2xl font-bold text-primary">{analysis.tone}</p>
                    </div>
                     <div>
                        <h4 className="font-semibold text-gray-600">Style</h4>
                        <p className="text-lg text-gray-800">{analysis.style}</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-600">Confidence Score</h4>
                        <div className="w-full bg-gray-200 rounded-full h-4">
                            <div className="bg-highlight h-4 rounded-full" style={{ width: `${analysis.confidence * 100}%` }}></div>
                        </div>
                        <p className="text-right text-sm text-gray-500">{Math.round(analysis.confidence * 100)}% Match</p>
                    </div>
                    <div>
                        <h4 className="font-semibold text-gray-600">Suggestions</h4>
                        <ul className="list-disc list-inside space-y-2 text-gray-700 mt-2">
                           {analysis.suggestions.map((s, i) => <li key={i}>{s}</li>)}
                        </ul>
                    </div>
                </div>
            )}
            {!loading && !analysis && <div className="text-center text-gray-500 pt-16">Your analysis will appear here.</div>}
        </div>
      </div>
    </PageShell>
  );
};

export default BrandVoiceAnalyzer;