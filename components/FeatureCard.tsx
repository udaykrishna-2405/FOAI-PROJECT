
import React from 'react';
import { Link } from 'react-router-dom';

interface FeatureCardProps {
  title: string;
  description: string;
  link: string;
  icon: React.ReactNode;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ title, description, link, icon }) => {
  return (
    <Link to={link} className="block group">
      <div className="h-full bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-[1.01] hover:-translate-y-1">
        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-primary text-white mb-6">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-800">{title}</h3>
        <p className="mt-2 text-gray-600">{description}</p>
      </div>
    </Link>
  );
};

export default FeatureCard;
