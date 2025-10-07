import { Play } from 'lucide-react';
import PageHeader from '@/components/page-header';

export default function DevelopPage() {
  const handleStartScript = () => {
    // TODO: Implement script execution
    console.log('Starting script...');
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
          className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors shadow-md hover:shadow-lg"
        >
          <Play size={20} />
          Start Script
        </button>
      </div>
    </div>
  );
}