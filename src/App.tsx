import { SnakeGame } from './components/SnakeGame';
import { MusicPlayer } from './components/MusicPlayer';
import { TerminalSquare } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen w-full relative flex flex-col items-center justify-center p-4">
      <div className="scanlines"></div>
      <div className="crt-flicker"></div>
      
      {/* Background purely aesthetic noise */}
      <div className="absolute inset-0 -z-10 opacity-20 pointer-events-none mix-blend-screen"
           style={{
             backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
           }}>
      </div>

      <header className="absolute top-4 left-4 flex items-center gap-2 text-cyan-400 glow-text-cyan opacity-80 cursor-default">
        <TerminalSquare size={24} />
        <div>
          <div className="text-xs uppercase tracking-widest opacity-70">Secured Connection</div>
          <div className="font-display text-sm">ARCHIVE_NODE_88</div>
        </div>
      </header>

      <div className="w-full max-w-6xl mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start relative z-10">
        
        {/* Left Column: Music & Logs */}
        <div className="flex flex-col gap-6 order-2 lg:order-1 relative">
           {/* Decorative UI Line */}
          <div className="hidden lg:block absolute -right-4 top-0 w-px h-full bg-gradient-to-b from-cyan-500/0 via-cyan-500/50 to-cyan-500/0"></div>
          
          <MusicPlayer />
          
          {/* Dummy Technical Readout */}
          <div className="w-full h-48 border border-cyan-900/50 bg-black/40 p-3 overflow-hidden text-xs text-cyan-800 font-mono hidden md:block">
            <div className="mb-2 text-cyan-500 border-b border-cyan-900 pb-1">KERNEL_LOG</div>
            <div className="flex flex-col gap-1 leading-tight opacity-70">
              <span className="text-fuchsia-700">&gt; MEMORY ALLOC: 0x00FF8AA2</span>
              <span>&gt; NEURAL_LINK: ESTABLISHED</span>
              <span>&gt; BACKGROUND_NOISE_REDUCTION: ERR_FATAL</span>
              <span className="text-red-500 animate-pulse">&gt; WARNING: SYNAPTIC_OVERLOAD_DETECTED</span>
              <span>&gt; RE-ROUTING_AUDIO_BUS... DONE</span>
              <span>&gt; INITIATING_VISUAL_CORTEX_STIMULATION...</span>
              <span>&gt; AWAITING_USER_INPUT.</span>
            </div>
          </div>
        </div>

        {/* Center/Main Column: Game */}
        <div className="lg:col-span-2 flex justify-center order-1 lg:order-2">
          <SnakeGame />
        </div>

      </div>
      
      <footer className="absolute bottom-4 right-4 text-xs text-fuchsia-600 opacity-50 text-right">
        <div className="uppercase">Runtime: // {new Date().toISOString().split('T')[0]} //</div>
        <div>V 0.9.8.BETA</div>
      </footer>
    </div>
  );
}
