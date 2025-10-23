import React, { useState, useEffect, useCallback } from 'react';
import PageShell from '../components/PageShell';
import Loader from '../components/Loader';
import { fetchTrends } from '../services/geminiService';
import { TrendTopic } from '../types';

const industries = [
  'Financial Services & Insurance (BFSI)',
  'Retail & E-commerce',
  'Healthcare & Pharma',
  'Technology & SaaS',
  'Media & Entertainment',
  'Travel & Hospitality',
  'Education (EdTech)',
  'Real Estate & Construction',
  'Manufacturing & Industrials',
  'Food & Beverage (CPG)',
];

const TrendMiner: React.FC = () => {
  const [industry, setIndustry] = useState(industries[0]);
  const [trends, setTrends] = useState<TrendTopic[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const getTrends = useCallback(async () => {
    setLoading(true);
    setError(null);
    setTrends([]);
    try {
      const result = await fetchTrends(industry);
      setTrends(result);
    } catch (err) {
      setError('Failed to fetch trends. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [industry]);
  
  useEffect(() => {
    getTrends();
  }, [getTrends]);


  return (
    <PageShell
      title="Real-Time Trend Miner"
      subtitle="Discover the hottest topics in your industry right now. Our AI scans the web for emerging trends so you can create relevant content."
    >
      <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg mb-8 flex items-center gap-4">
        <label htmlFor="industry" className="text-sm font-medium text-gray-700">Select Industry:</label>
        <select
          id="industry"
          value={industry}
          onChange={(e) => setIndustry(e.target.value)}
          className="rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2"
        >
          {industries.map(ind => <option key={ind}>{ind}</option>)}
        </select>
      </div>

      {loading && <Loader text={`Mining ${industry} trends for 2025...`} />}
      {error && <p className="text-red-500 text-center">{error}</p>}

      {!loading && trends.length > 0 && (
        <div className="space-y-6">
          {trends.map((trend, i) => (
            <div key={i} className="bg-white/60 backdrop-blur-sm p-6 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-xl hover:scale-[1.01]">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-2">
                    <h3 className="text-xl font-bold text-gray-800">{trend.topic}</h3>
                    <div className="flex items-center gap-2 mt-2 sm:mt-0">
                        <span className="text-sm font-medium text-gray-600">Relevance:</span>
                        <div className="w-24 bg-gray-200 rounded-full h-2.5">
                            <div className="bg-highlight h-2.5 rounded-full" style={{ width: `${trend.relevance * 100}%` }}></div>
                        </div>
                    </div>
                </div>
              <p className="text-gray-700">{trend.summary}</p>
            </div>
          ))}
        </div>
      )}
    </PageShell>
  );
};

export default TrendMiner;
