import { Bell, ChevronDown, Search } from 'lucide-react';

export default function Navbar() {
    return (
        <nav
            className="flex items-center justify-between px-4 h-14 shrink-0"
            style={{ backgroundColor: '#1E1B4B' }}
        >
            {/* Left: Logo + Workspace dropdown */}
            <div className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                    <div
                        className="w-8 h-8 rounded-lg flex items-center justify-center
                       text-white font-bold text-sm"
                        style={{ backgroundColor: '#4F46E5' }}
                    >
                        a
                    </div>
                    <span className="text-white font-semibold text-base">Worcspace</span>
                </div>

                <button className="flex items-center gap-1 text-sm text-white/80
                           hover:text-white px-3 py-1.5 rounded-md
                           hover:bg-white/10 transition-colors">
                    Worcspace 1
                    <ChevronDown size={14} />
                </button>
            </div>

            {/* Center: Search */}
            <div className="flex-1 max-w-md mx-8">
                <div className="flex items-center gap-2 bg-white/10 hover:bg-white/15
                        rounded-md px-3 py-1.5 cursor-text transition-colors">
                    <Search size={14} className="text-white/50" />
                    <span className="text-white/50 text-sm flex-1">Search...</span>
                    <span className="text-white/30 text-xs border border-white/20
                           rounded px-1 py-0.5">
                        ⌘K
                    </span>
                </div>
            </div>

            {/* Right: Bell + Avatar */}
            <div className="flex items-center gap-3">
                <button className="text-white/70 hover:text-white transition-colors
                           p-1 rounded-md hover:bg-white/10">
                    <Bell size={18} />
                </button>
                <div
                    className="w-8 h-8 rounded-full flex items-center justify-center
                     text-white text-xs font-semibold cursor-pointer"
                    style={{ backgroundColor: '#4F46E5' }}
                >
                    GK
                </div>
            </div>
        </nav>
    );
}