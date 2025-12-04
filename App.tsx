import React, { useState } from 'react';
import { AGENTS } from './constants';
import { AgentRole } from './types';
import { AgentCard } from './components/AgentCard';
import { ChatWindow } from './components/ChatWindow';
import { ScaleIcon, PhoneIcon } from './components/Icons';

function App() {
  const [activeAgent, setActiveAgent] = useState<AgentRole>(AgentRole.FRONT_DESK);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Navigation / Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
          <div className="flex items-center space-x-3">
             <div className="bg-legal-navy p-2 rounded-lg">
                <ScaleIcon className="w-6 h-6 text-legal-gold" />
             </div>
             <div>
               <h1 className="text-xl font-serif font-bold text-legal-navy leading-none">TrendSpot Media</h1>
               <span className="text-xs text-gray-500 uppercase tracking-widest">Scenic City Attorney Demo</span>
             </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <span className="text-sm font-medium text-gray-500">Serving TN & GA</span>
            <button className="bg-legal-navy hover:bg-slate-800 text-white px-5 py-2 rounded-md text-sm font-semibold transition shadow-md flex items-center">
              <PhoneIcon className="w-4 h-4 mr-2" />
              Book Audit
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        
        {/* Intro Section */}
        <div className="text-center mb-12 max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-legal-navy mb-4">
            AI Workforce for <span className="text-legal-gold">Personal Injury</span> Law
          </h2>
          <p className="text-lg text-gray-600">
            Experience the future of legal client intake. Test our specialized agents below designed specifically for Chattanooga, Tennessee, and Georgia Personal Injury practices.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Sidebar / Agent Selection */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-blue-50 border border-blue-100 p-5 rounded-xl">
              <h3 className="font-serif font-bold text-legal-navy text-lg mb-2">Select an Agent to Test</h3>
              <p className="text-sm text-gray-600 mb-4">
                Switch between agents to see how different personas handle client interactions, from initial volume to detailed qualification.
              </p>
              
              <div className="space-y-4">
                <AgentCard 
                  agent={AGENTS[AgentRole.FRONT_DESK]} 
                  isActive={activeAgent === AgentRole.FRONT_DESK}
                  onClick={() => setActiveAgent(AgentRole.FRONT_DESK)}
                />
                <AgentCard 
                  agent={AGENTS[AgentRole.INTAKE_SPECIALIST]} 
                  isActive={activeAgent === AgentRole.INTAKE_SPECIALIST}
                  onClick={() => setActiveAgent(AgentRole.INTAKE_SPECIALIST)}
                />
              </div>
            </div>

            {/* Educational Context Box */}
            <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
              <h4 className="font-bold text-gray-800 mb-3 flex items-center">
                <span className="w-2 h-2 bg-legal-gold rounded-full mr-2"></span>
                Why Two Agents?
              </h4>
              <p className="text-sm text-gray-600 mb-3">
                <strong>Ava (Front Desk)</strong> is built for speed and empathy. She handles the 2 AM calls, ensuring no lead is lost, and schedules appointments.
              </p>
              <p className="text-sm text-gray-600">
                <strong>Marcus (Intake)</strong> is built for ROI. He filters "tire kickers" from "high-value cases" by applying TN/GA statute knowledge (e.g., 1-year vs 2-year limitation limits).
              </p>
            </div>
          </div>

          {/* Chat Interface */}
          <div className="lg:col-span-8">
            <ChatWindow agent={AGENTS[activeAgent]} />
            
            <div className="mt-6 flex justify-between items-center text-sm text-gray-400">
              <p>Powered by TrendSpot Media & Gemini 2.5 Flash</p>
              <p className="hidden md:block">Privately trained on firm-specific data</p>
            </div>
          </div>

        </div>
      </main>

      <footer className="bg-white border-t border-gray-200 mt-12 py-10">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-legal-navy font-serif font-bold text-xl mb-2">TrendSpot Media</p>
          <p className="text-gray-500 text-sm">Helping Chattanooga Attorneys Dominate Their Market.</p>
          <div className="mt-8 pt-8 border-t border-gray-100 text-xs text-gray-400">
            © {new Date().getFullYear()} TrendSpot Media Agency. All rights reserved. | <span className="hover:text-legal-gold cursor-pointer">Privacy Policy</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;