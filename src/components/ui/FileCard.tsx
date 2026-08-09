import { Download, FileText, Lock } from 'lucide-react';
import { Button } from './Button';

interface FileCardProps {
  title: string;
  type: string;
  size: string;
  isLocked?: boolean;
  onDownload?: () => void;
}

export function FileCard({ title, type, size, isLocked = false, onDownload }: FileCardProps) {
  return (
    <div className="bg-white p-5 rounded-xl border-2 border-black brutal-shadow-sm flex items-center justify-between group hover:-translate-y-1 transition-transform">
      <div className="flex items-center gap-4">
        <div className={`
          w-12 h-12 flex items-center justify-center rounded-lg border-2 border-black brutal-shadow-sm
          ${isLocked ? 'bg-gray-100' : 'bg-accent-pink'}
        `}>
          {isLocked ? <Lock className="w-6 h-6 text-gray-500" /> : <FileText className="w-6 h-6 text-black" />}
        </div>
        <div>
          <h4 className="font-bold text-black uppercase tracking-wide">{title}</h4>
          <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mt-1">
            {type} • {size}
          </p>
        </div>
      </div>
      
      <Button 
        variant={isLocked ? 'outline' : 'primary'} 
        size="sm" 
        onClick={onDownload}
        className={isLocked ? 'opacity-50 cursor-not-allowed pointer-events-none' : ''}
      >
        <Download className="w-4 h-4" />
        {isLocked ? 'Locked' : 'Download'}
      </Button>
    </div>
  );
}
