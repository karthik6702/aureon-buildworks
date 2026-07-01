import { AlertCircle, HelpCircle, RefreshCw, WifiOff, Home as HomeIcon } from 'lucide-react';

interface ErrorPageProps {
  errorType: '404' | '500' | 'offline';
  onNavigate: (page: string) => void;
}

export default function ErrorPage({ errorType, onNavigate }: ErrorPageProps) {
  return (
    <div id="error-screen" className="bg-neutral-950 text-white pt-24 min-h-screen selection:bg-amber-500 selection:text-neutral-950 flex flex-col justify-center py-16">
      
      <div className="max-w-xl mx-auto px-4 sm:px-6 text-center space-y-8">
        
        {/* Animated Icon Frame */}
        <div className="inline-flex p-4 bg-neutral-900 border border-neutral-800 text-amber-500 rounded-full shadow-xl">
          {errorType === '404' && <HelpCircle className="w-10 h-10 animate-bounce" />}
          {errorType === '500' && <AlertCircle className="w-10 h-10 text-red-500 animate-pulse" />}
          {errorType === 'offline' && <WifiOff className="w-10 h-10 text-neutral-500 animate-pulse" />}
        </div>

        {/* Details and error content */}
        <div className="space-y-3">
          <span className="text-xs font-mono font-bold text-amber-500 uppercase tracking-widest block">
            {errorType === '404' && 'Error Code: 404_PAGE_NOT_FOUND'}
            {errorType === '500' && 'Error Code: 500_SYSTEM_COLLISION'}
            {errorType === 'offline' && 'Error Code: 000_OFFLINE_DETECTOR'}
          </span>
          <h1 className="text-2xl sm:text-3xl font-light uppercase tracking-tight text-white">
            {errorType === '404' && 'Blueprint Path Unavailable'}
            {errorType === '500' && 'Structural Code Calculation Collision'}
            {errorType === 'offline' && 'Connection Loss Detected'}
          </h1>
          <p className="text-xs text-neutral-400 leading-relaxed font-medium">
            {errorType === '404' && 'The structural sector or specification sheet you are attempting to review is currently unbuilt or undergoing draft updates.'}
            {errorType === '500' && 'An unexpected memory load or BIM parameters mismatch has disrupted our real-time page rendering.'}
            {errorType === 'offline' && 'Your internet route has completed unbinding. Re-authenticate your client connection to sync active construction reports.'}
          </p>
        </div>

        {/* 500 Error Diagnostic Log block */}
        {errorType === '500' && (
          <div className="bg-neutral-900 p-4 border border-neutral-850 text-left space-y-2 font-mono text-[9px] text-neutral-500">
            <span className="font-bold text-neutral-300 block border-b border-neutral-850 pb-1.5 uppercase">Simulated Diagnostic Report</span>
            <p>[ERROR] BIM COLLISION IN PORT 3000 ENTRY POINT</p>
            <p>[TIME] {new Date().toISOString()}</p>
            <p>[COORDS] STACK_OVERFLOW: ./src/pages/Services.tsx (LINE 24:12)</p>
            <p>[RECOVERY] RETRANSMITTING CLIENT STATE LOGS...</p>
          </div>
        )}

        {/* Offline cached instructions */}
        {errorType === 'offline' && (
          <div className="bg-neutral-900/60 p-4 border border-neutral-900 text-left text-[11px] text-neutral-400 font-medium space-y-2">
            <h4 className="font-bold uppercase text-amber-500 text-xs">Local Cache Advice</h4>
            <p>• Your estimates and search terms remain cached in your browser’s LocalStorage arrays.</p>
            <p>• When connection re-establishes, your saved quote dossier will automatically sync with the Aureon Global Bid Desk.</p>
          </div>
        )}

        {/* Navigation Action Buttons */}
        <div className="pt-4 flex justify-center gap-2">
          {errorType === 'offline' ? (
            <button
              onClick={() => window.location.reload()}
              className="bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold uppercase tracking-widest py-3.5 px-6 transition duration-300 cursor-pointer flex items-center gap-2"
            >
              <RefreshCw className="w-4 h-4" />
              <span>Retry Connection</span>
            </button>
          ) : (
            <button
              onClick={() => onNavigate('home')}
              className="bg-amber-500 hover:bg-amber-600 text-neutral-950 text-xs font-bold uppercase tracking-widest py-3.5 px-6 transition duration-300 cursor-pointer flex items-center gap-2"
            >
              <HomeIcon className="w-4 h-4" />
              <span>Return Home</span>
            </button>
          )}
        </div>

      </div>

    </div>
  );
}
