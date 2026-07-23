import React from 'react';
import FormSection from './components/FormSection';
import AIAssistantSection from './components/AIAssistantSection';

function App() {
  return (
    <div className="min-h-screen bg-slate-100 p-6 flex justify-center items-start">
      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-6">
        <FormSection />
        <AIAssistantSection />
      </div>
    </div>
  );
}

export default App;