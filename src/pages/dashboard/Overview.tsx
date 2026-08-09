import { ArrowRight, Clock, FileCheck2, MessageSquare } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '../../components/ui/Button';

export function Overview() {
  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl md:text-4xl font-black uppercase text-black mb-2">Welcome Back, Student</h1>
          <p className="text-gray-600 font-bold uppercase tracking-widest text-sm">Here is what's happening with your projects.</p>
        </div>
        <Button variant="primary" href="/dashboard/projects">
          Start New Request
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-accent-yellow p-6 rounded-xl border-2 border-black brutal-shadow-sm flex flex-col justify-between h-40 hover:-translate-y-1 transition-transform">
          <div className="flex justify-between items-start">
            <span className="font-black uppercase tracking-widest text-sm">Active Projects</span>
            <FileCheck2 className="w-6 h-6" />
          </div>
          <span className="text-5xl font-black">1</span>
        </div>
        
        <div className="bg-accent-cyan p-6 rounded-xl border-2 border-black brutal-shadow-sm flex flex-col justify-between h-40 hover:-translate-y-1 transition-transform">
          <div className="flex justify-between items-start">
            <span className="font-black uppercase tracking-widest text-sm">Pending Reviews</span>
            <Clock className="w-6 h-6" />
          </div>
          <span className="text-5xl font-black">0</span>
        </div>

        <div className="bg-accent-pink p-6 rounded-xl border-2 border-black brutal-shadow-sm flex flex-col justify-between h-40 hover:-translate-y-1 transition-transform">
          <div className="flex justify-between items-start">
            <span className="font-black uppercase tracking-widest text-sm">Unread Messages</span>
            <MessageSquare className="w-6 h-6" />
          </div>
          <span className="text-5xl font-black">2</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-xl border-2 border-black brutal-shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-black uppercase text-lg">Current Project Status</h3>
            <Link to="/dashboard/projects" className="text-accent-pink font-bold uppercase text-sm tracking-widest hover:underline">
              View All
            </Link>
          </div>
          
          <div className="p-5 border-2 border-black rounded-lg mb-4 hover:bg-gray-50 transition-colors">
            <div className="flex justify-between items-start mb-2">
              <h4 className="font-bold text-lg uppercase">AI Driven Medical Diagnosis</h4>
              <span className="bg-accent-yellow px-3 py-1 text-xs font-black uppercase border-2 border-black rounded-full">In Progress</span>
            </div>
            <p className="text-sm font-bold text-gray-500 uppercase tracking-widest mb-4">Domain: Machine Learning</p>
            <div className="w-full bg-gray-200 h-2 rounded-full overflow-hidden border border-black">
              <div className="bg-black h-full" style={{ width: '60%' }}></div>
            </div>
            <p className="text-right text-xs font-bold mt-2 uppercase">Step 3 of 5: Implementation</p>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl border-2 border-black brutal-shadow-sm">
          <h3 className="font-black uppercase text-lg mb-6">Recent Updates</h3>
          
          <div className="space-y-4">
            <div className="flex gap-4 p-4 border-l-4 border-accent-cyan bg-gray-50">
              <div className="w-2 h-2 mt-2 rounded-full bg-accent-cyan flex-shrink-0" />
              <div>
                <p className="font-bold text-sm uppercase mb-1">Source Code Uploaded</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Mentor pushed v1.0 of the diagnosis model. Ready for your review.</p>
                <p className="text-xs font-black mt-2">2 hours ago</p>
              </div>
            </div>
            <div className="flex gap-4 p-4 border-l-4 border-accent-yellow bg-gray-50">
              <div className="w-2 h-2 mt-2 rounded-full bg-accent-yellow flex-shrink-0" />
              <div>
                <p className="font-bold text-sm uppercase mb-1">Meeting Scheduled</p>
                <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Code walkthrough scheduled for Tomorrow, 4:00 PM.</p>
                <p className="text-xs font-black mt-2">1 day ago</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
