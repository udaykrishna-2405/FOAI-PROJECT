import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Header from './components/Header';
import Dashboard from './pages/Dashboard';
import BrandVoiceAnalyzer from './pages/BrandVoiceAnalyzer';
import DraftGenerator from './pages/DraftGenerator';
import SmartPlanner from './pages/SmartPlanner';
import TrendMiner from './pages/TrendMiner';
import AnalyticsLearner from './pages/AnalyticsLearner';
import AnalyzePredict from './pages/AnalyzePredict';
import RepurposeStudio from './pages/RepurposeStudio';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="min-h-screen bg-gradient-to-br from-gray-100 to-gray-200 text-gray-800">
        <Header />
        <main className="p-4 sm:p-6 lg:p-8">
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/brand-voice" element={<BrandVoiceAnalyzer />} />
            <Route path="/draft-generator" element={<DraftGenerator />} />
            <Route path="/smart-planner" element={<SmartPlanner />} />
            <Route path="/trend-miner" element={<TrendMiner />} />
            <Route path="/analytics-learner" element={<AnalyticsLearner />} />
            <Route path="/analyze-predict" element={<AnalyzePredict />} />
            <Route path="/repurpose-studio" element={<RepurposeStudio />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
