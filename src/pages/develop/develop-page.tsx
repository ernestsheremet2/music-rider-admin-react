import { Play, Loader2 } from 'lucide-react';
import PageHeader from '@/components/page-header';
import { useState } from 'react';

export default function DevelopPage() {
  const [isRunning, setIsRunning] = useState(false);

  const handleStartScript = async () => {
    setIsRunning(true);
    try {
      console.log('Starting script...');
      await setTimeout(() => {}, 1000); // Simulate delay
      console.log('Script completed.');
        // +      await updateEquipments();
    } catch (error) {
      console.error('Script error:', error);
    } finally {
      setIsRunning(false);
    }
  };

  return (
    <div>
      <PageHeader
        title="Develop"
        subtitle="Development tools and utilities"
      />

      <div className="flex items-start mt-8">
        <button
          onClick={handleStartScript}
          disabled={isRunning}
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isRunning ? (
            <Loader2 size={20} className="animate-spin" />
          ) : (
            <Play size={20} />
          )}
          {isRunning ? 'Running...' : 'Start Script'}
        </button>
      </div>

      {isRunning && (
        <div className="mt-4 p-4 bg-blue-50 text-blue-700 rounded-lg">
          Script is running... Check the console for progress.
        </div>
      )}
    </div>
  );
}