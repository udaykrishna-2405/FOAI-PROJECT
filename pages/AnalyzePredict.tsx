import React, { useState, useCallback } from 'react';
import PageShell from '../components/PageShell';
import Loader from '../components/Loader';
import { analyzeAndPredict } from '../services/geminiService';
import { AnalysisPrediction } from '../types';

const ScoreCircle: React.FC<{ score: number }> = ({ score }) => {
    const percentage = Math.round(score * 100);
    const circumference = 2 * Math.PI * 54;
    const strokeDashoffset = circumference - (percentage / 100) * circumference;

    return (
        <div className="relative w-40 h-40">
            <svg className="w-full h-full" viewBox="0 0 120 120">
                <circle className="text-gray-200" strokeWidth="12" stroke="currentColor" fill="transparent" r="54" cx="60" cy="60" />
                <circle
                    className="text-highlight"
                    strokeWidth="12"
                    strokeDasharray={circumference}
                    strokeDashoffset={strokeDashoffset}
                    strokeLinecap="round"
                    stroke="currentColor"
                    fill="transparent"
                    r="54"
                    cx="60"
                    cy="60"
                    transform="rotate(-90 60 60)"
                />
            </svg>
            <span className="absolute inset-0 flex items-center justify-center text-3xl font-extrabold text-gray-800">
                {percentage}%
            </span>
        </div>
    );
};

const AnalyzePredict: React.FC = () => {
  const [draft, setDraft] = useState('');
  const [prediction, setPrediction] = useState<AnalysisPrediction | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = useCallback(async () => {
    if (!draft.trim()) {
      setError('Please enter a draft to analyze.');
      return;
    }
    setLoading(true);
    setError(null);
    setPrediction(null);
    try {
      const result = await analyzeAndPredict(draft);
      setPrediction(result);
    } catch (err) {
      setError('Failed to analyze content. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [draft]);

  return (
    <PageShell
      title="Analyze & Predict"
      subtitle="Paste your draft to get a predictive performance score and actionable tips for optimization before you hit publish."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Your Content Draft</h3>
          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Paste your completed draft here..."
            className="w-full h-80 p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-primary transition duration-200 resize-none"
          />
          <button
            onClick={handleAnalyze}
            disabled={loading}
            className="mt-4 w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition-all duration-300 disabled:bg-gray-400 flex items-center justify-center"
          >
            {loading ? 'Analyzing...' : 'Predict Performance'}
          </button>
          {error && <p className="text-red-500 mt-2">{error}</p>}
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
            <h3 className="text-xl font-bold text-gray-800 mb-4">Performance Prediction</h3>
            {loading && <Loader text="Predicting performance..."/>}
            {prediction && (
                <div className="flex flex-col items-center text-center animate-fade-in">
                    <ScoreCircle score={prediction.score} />
                     <h4 className="font-semibold text-gray-600 mt-6 mb-2">Optimization Tips</h4>
                    <ul className="list-disc list-inside space-y-2 text-gray-700 text-left">
                        {prediction.optimizations.map((tip, i) => <li key={i}>{tip}</li>)}
                    </ul>
                </div>
            )}
            {!loading && !prediction && <div className="text-center text-gray-500 pt-16">Your performance score will appear here.</div>}
        </div>
      </div>
    </PageShell>
  );
};

export default AnalyzePredict;
