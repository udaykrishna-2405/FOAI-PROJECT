
import React, { useState, useCallback } from 'react';
import PageShell from '../components/PageShell';
import Loader from '../components/Loader';
import { generatePlanner } from '../services/geminiService';
import { PlannerTopic } from '../types';

const SmartPlanner: React.FC = () => {
  const [period, setPeriod] = useState('Next 8 Days');
  const [types, setTypes] = useState('Blog Posts, Social Media');
  const [audience, setAudience] = useState('');
  const [plan, setPlan] = useState<PlannerTopic[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!audience.trim()) {
      setError('Please describe your target audience.');
      return;
    }
    setLoading(true);
    setError(null);
    setPlan([]);
    try {
      const result = await generatePlanner(period, types.split(',').map(t => t.trim()), audience);
      setPlan(result);
    } catch (err) {
      setError('Failed to generate plan. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [period, types, audience]);

  return (
    <PageShell
      title="Smart Content Planner"
      subtitle="Define your goals, and let our AI generate a strategic content schedule designed to resonate with your target audience."
    >
      <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg mb-8">
        <form onSubmit={handleGenerate} className="grid grid-cols-1 md:grid-cols-4 gap-6 items-end">
          <div className="md:col-span-2">
            <label htmlFor="audience" className="block text-sm font-medium text-gray-700">Target Audience</label>
            <input
              type="text"
              id="audience"
              value={audience}
              onChange={(e) => setAudience(e.target.value)}
              placeholder="e.g., Tech-savvy B2B professionals"
              className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm p-2"
              required
            />
          </div>
          <div>
            <label htmlFor="period" className="block text-sm font-medium text-gray-700">Time Period</label>
            <select id="period" value={period} onChange={(e) => setPeriod(e.target.value)} className="mt-1 block w-full p-2 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm">
              <option>Next 8 Days</option>
              <option>Next 2 Weeks</option>
            </select>
          </div>
          <div>
            <label htmlFor="types" className="block text-sm font-medium text-gray-700">Content Types</label>
            <input type="text" id="types" value={types} onChange={(e) => setTypes(e.target.value)} className="mt-1 block w-full p-2 rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm" />
          </div>
          <button type="submit" disabled={loading} className="md:col-span-4 bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition-all duration-300 disabled:bg-gray-400">
            {loading ? 'Generating Plan...' : 'Generate Plan'}
          </button>
        </form>
        {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
      </div>

      {loading && <Loader text="Building your content plan..." />}

      {plan.length > 0 && (
        <div className="bg-white/60 backdrop-blur-sm rounded-2xl shadow-lg overflow-hidden">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50/50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Day</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Topic</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Platform</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Content Type</th>
              </tr>
            </thead>
            <tbody className="bg-white/80 divide-y divide-gray-200">
              {plan.map((item, i) => (
                <tr key={i} className="hover:bg-primary/10 transition-colors duration-200">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.day}</td>
                  <td className="px-6 py-4 whitespace-normal text-sm text-gray-800">{item.topic}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{item.platform}</td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-highlight/20 text-green-800">{item.contentType}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </PageShell>
  );
};

export default SmartPlanner;
