import { FileCard } from '../../components/ui/FileCard';
import { ProgressTracker } from '../../components/ui/ProgressTracker';
import { Button } from '../../components/ui/Button';
import { ExternalLink } from 'lucide-react';

export function MyProjects() {
  const steps = [
    { id: '1', label: 'Requirement Gathering', status: 'completed' as const },
    { id: '2', label: 'Architecture Design', status: 'completed' as const },
    { id: '3', label: 'Implementation', status: 'current' as const },
    { id: '4', label: 'Testing & QA', status: 'upcoming' as const },
    { id: '5', label: 'Final Delivery', status: 'upcoming' as const },
  ];

  return (
    <div className="space-y-8 max-w-6xl mx-auto pb-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black uppercase text-black mb-2">My Projects</h1>
          <p className="text-gray-600 font-bold uppercase tracking-widest text-sm">Track progress and access deliverables.</p>
        </div>
        <Button variant="primary">
          Request New Project
        </Button>
      </div>

      <div className="bg-white p-6 md:p-10 rounded-xl border-2 border-black brutal-shadow space-y-12">
        
        {/* Project Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 border-b-2 border-black pb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <h2 className="text-2xl font-black uppercase">AI Driven Medical Diagnosis</h2>
              <span className="bg-accent-yellow px-3 py-1 text-xs font-black uppercase border-2 border-black rounded-full">In Progress</span>
            </div>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-sm">Order ID: #JRN-2026-89A</p>
          </div>
          <div className="flex gap-4">
            <Button variant="outline" size="sm">View Details</Button>
            <Button variant="accent" size="sm">
              Message Mentor <ExternalLink className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>

        {/* Progress Tracker */}
        <div>
          <h3 className="font-black uppercase text-lg mb-8">Project Timeline</h3>
          <div className="px-4 md:px-12">
            <ProgressTracker steps={steps} />
          </div>
        </div>

        {/* Deliverables Section */}
        <div className="border-t-2 border-black pt-8">
          <h3 className="font-black uppercase text-lg mb-6">Deliverables & Resources</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FileCard 
              title="System Architecture"
              type="PDF Document"
              size="2.4 MB"
              onDownload={() => alert('Downloading Architecture...')}
            />
            <FileCard 
              title="Dataset Details"
              type="CSV / ZIP"
              size="45 MB"
              onDownload={() => alert('Downloading Dataset...')}
            />
            <FileCard 
              title="Source Code v1.0"
              type="ZIP Archive"
              size="12 MB"
              onDownload={() => alert('Downloading Source Code...')}
            />
            <FileCard 
              title="IEEE Draft Paper"
              type="PDF Document"
              size="1.1 MB"
              isLocked
            />
            <FileCard 
              title="Final PPT"
              type="PowerPoint"
              size="5.5 MB"
              isLocked
            />
            <FileCard 
              title="Plagiarism Report"
              type="PDF Document"
              size="-- MB"
              isLocked
            />
          </div>
        </div>
      </div>
    </div>
  );
}
