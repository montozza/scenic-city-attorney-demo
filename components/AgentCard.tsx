import React from 'react';
import { AgentConfig } from '../types';

interface AgentCardProps {
  agent: AgentConfig;
  isActive: boolean;
  onClick: () => void;
}

export const AgentCard: React.FC<AgentCardProps> = ({ agent, isActive, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={`relative w-full text-left p-4 rounded-xl transition-all duration-300 border-2 ${
        isActive
          ? 'bg-white border-legal-gold shadow-lg transform scale-[1.02]'
          : 'bg-white/50 border-transparent hover:bg-white hover:border-gray-200 hover:shadow'
      }`}
    >
      <div className="flex items-start space-x-4">
        <div className={`w-12 h-12 rounded-full flex items-center justify-center shrink-0 shadow-sm text-white font-bold text-xl ${agent.avatarColor}`}>
          {agent.name[0]}
        </div>
        <div>
          <h3 className={`font-serif font-bold text-lg ${isActive ? 'text-legal-navy' : 'text-gray-600'}`}>
            {agent.name}
          </h3>
          <p className="text-xs uppercase tracking-wider font-semibold text-legal-gold mb-1">
            {agent.title}
          </p>
          <p className="text-sm text-gray-500 leading-snug">
            {agent.description}
          </p>
        </div>
      </div>
      {isActive && (
        <div className="absolute -top-3 -right-3 bg-legal-navy text-white text-xs px-3 py-1 rounded-full shadow-md font-semibold">
          Active
        </div>
      )}
    </button>
  );
};