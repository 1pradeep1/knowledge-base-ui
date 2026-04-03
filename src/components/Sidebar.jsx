import {
    Bot, BrainCircuit, Library, Globe, Monitor,
    ListOrdered, Zap, Briefcase, Play, ShieldCheck,
    BookOpen, KeyRound, Building2, Plug,
} from 'lucide-react';

const SectionLabel = ({ label }) => (
    <p className="text-xs font-semibold tracking-widest text-gray-400
                uppercase px-4 pt-4 pb-1">
        {label}
    </p>
);

const NavItem = ({ icon: Icon, label, active = false }) => (
    <button
        className={`w-full flex items-center gap-3 px-4 py-2 text-sm
                transition-colors relative
                ${active
                ? 'text-indigo-600 font-medium'
                : 'text-gray-600 hover:text-gray-900 hover:bg-gray-50'
            }`}
        style={
            active
                ? { backgroundColor: '#EEF2FF', borderLeft: '3px solid #4F46E5' }
                : { borderLeft: '3px solid transparent' }
        }
    >
        <Icon size={16} className={active ? 'text-indigo-600' : 'text-gray-400'} />
        {label}
    </button>
);

export default function Sidebar() {
    return (
        <aside className="w-56 shrink-0 bg-white border-r border-gray-200
                      flex flex-col overflow-y-auto">
            <SectionLabel label="My Projects" />
            <NavItem icon={Bot} label="Agents" />
            <NavItem icon={BrainCircuit} label="AI Models" />
            <NavItem icon={Library} label="Library" />

            <SectionLabel label="Orchestrator" />
            <NavItem icon={Globe} label="Published" />
            <NavItem icon={Monitor} label="Machines" />
            <NavItem icon={ListOrdered} label="Queues" />
            <NavItem icon={Zap} label="Triggers" />
            <NavItem icon={Briefcase} label="Jobs" />
            <NavItem icon={Play} label="Executions" />
            <NavItem icon={ShieldCheck} label="Vault" />

            <div className="mt-1" />
            <NavItem icon={BookOpen} label="Knowledge Base" active />
            <NavItem icon={KeyRound} label="Key Store" />

            <SectionLabel label="Admin" />
            <NavItem icon={Building2} label="Tenant" />
            <NavItem icon={Plug} label="Integrations" />
        </aside>
    );
}