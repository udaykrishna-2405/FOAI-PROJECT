import React, { useState, useCallback } from 'react';
import PageShell from '../components/PageShell';
import Loader from '../components/Loader';
import { processAnalytics } from '../services/geminiService';
import { AnalyticsInsight } from '../types';
import { UploadCloudIcon } from '../components/icons';

const AnalyticsLearner: React.FC = () => {
  const [file, setFile] = useState<File | null>(null);
  const [insights, setInsights] = useState<AnalyticsInsight[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setFile(event.target.files[0]);
    }
  };

  const handleProcess = useCallback(async () => {
    if (!file) {
      setError('Please select a file to process.');
      return;
    }
    setLoading(true);
    setError(null);
    setInsights([]);
    try {
      const result = await processAnalytics(file);
      setInsights(result);
    } catch (err) {
      const error = err as Error;
      setError(error.message || 'Failed to process analytics. Please try again.');
    } finally {
      setLoading(false);
    }
  }, [file]);

  return (
    <PageShell
      title="Analytics Learner"
      subtitle="Upload your analytics data, documents, or images. Our AI will analyze it and deliver human-readable insights."
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Upload Your Data</h3>
          <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-300 border-dashed rounded-md">
            <div className="space-y-1 text-center">
              <UploadCloudIcon className="mx-auto h-12 w-12 text-gray-400" />
              <div className="flex text-sm text-gray-600">
                <label htmlFor="file-upload" className="relative cursor-pointer bg-white rounded-md font-medium text-primary hover:text-primary-dark focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-primary">
                  <span>Upload a file</span>
                  <input id="file-upload" name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept=".csv,.json,.jpeg,.jpg,.png,.pdf,.doc,.docx" />
                </label>
                <p className="pl-1">or drag and drop</p>
              </div>
              <p className="text-xs text-gray-500">Images, Docs, CSV, JSON up to 10MB</p>
            </div>
          </div>
          {file && <p className="mt-4 text-center text-sm text-gray-600">Selected file: <span className="font-medium">{file.name}</span></p>}
          <button
            onClick={handleProcess}
            disabled={loading || !file}
            className="mt-6 w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary-dark transition-all duration-300 disabled:bg-gray-400 flex items-center justify-center"
          >
            {loading ? 'Processing...' : 'Generate Insights'}
          </button>
          {error && <p className="text-red-500 mt-2 text-center">{error}</p>}
        </div>

        <div className="bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg">
          <h3 className="text-xl font-bold text-gray-800 mb-4">AI-Generated Insights</h3>
          {loading && <Loader text="Uncovering insights..." />}
          {insights.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 animate-fade-in">
              {insights.map((insight, index) => (
                <div key={index} className="bg-gray-100/50 p-4 rounded-lg">
                    <p className="font-semibold text-sm text-primary">{insight.title}</p>
                    <p className="text-2xl font-bold text-gray-800 my-1">{insight.metric}</p>
                    <p className="text-sm text-gray-600">{insight.description}</p>
                </div>
              ))}
            </div>
          )}
          {!loading && insights.length === 0 && <div className="text-center text-gray-500 pt-16">Your insights will appear here.</div>}
        </div>
      </div>
    </PageShell>
  );
};

export default AnalyticsLearner;