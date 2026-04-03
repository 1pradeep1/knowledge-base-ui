import {
    Search, Plus, ChevronDown,
    ChevronFirst, ChevronLast, ChevronLeft, ChevronRight,
} from 'lucide-react';
import KnowledgeBaseCard from './KnowledgeBaseCard';

const CARDS = [
    {
        id: 1,
        title: 'Test',
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting " +
            "industry. Lorem Ipsum has been the industry's standard dummy",
        createdOn: '14/07/2025',
    },
    {
        id: 2,
        title: 'Test',
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting " +
            "industry. Lorem Ipsum has been the industry's standard dummy",
        createdOn: '14/07/2025',
    },
    {
        id: 3,
        title: 'Test',
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting " +
            "industry. Lorem Ipsum has been the industry's standard dummy",
        createdOn: '14/07/2025',
    },
    {
        id: 4,
        title: 'Test',
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting " +
            "industry. Lorem Ipsum has been the industry's standard dummy",
        createdOn: '14/07/2025',
    },
    {
        id: 5,
        title: 'Test',
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting " +
            "industry. Lorem Ipsum has been the industry's standard dummy",
        createdOn: '14/07/2025',
    },
    {
        id: 6,
        title: 'Test',
        description:
            "Lorem Ipsum is simply dummy text of the printing and typesetting " +
            "industry. Lorem Ipsum has been the industry's standard dummy",
        createdOn: '14/07/2025',
    },
];

export default function KnowledgeBaseContent({ onCreateNew }) {
    return (
        <div className="flex-1 flex flex-col overflow-hidden bg-gray-50">

            {/* Page header */}
            <div className="flex items-center justify-between px-6 py-4
                      bg-gray-50 border-b border-gray-200">
                <h1 className="text-xl font-semibold text-gray-900">
                    Knowledge Base
                </h1>
                <div className="flex items-center gap-3">

                    {/* Search input */}
                    <div className="flex items-center gap-2 border border-gray-300
                          rounded-md px-3 py-1.5 bg-white w-52">
                        <Search size={14} className="text-gray-400 shrink-0" />
                        <input
                            type="text"
                            placeholder="Search..."
                            className="text-sm text-gray-600 placeholder-gray-400
                         outline-none w-full bg-transparent"
                        />
                    </div>

                    {/* Create New button */}
                    <button
                        onClick={onCreateNew}
                        className="flex items-center gap-1.5 px-4 py-1.5 text-sm
                       font-medium text-white rounded-md transition-colors"
                        style={{ backgroundColor: '#4F46E5' }}
                        onMouseEnter={e =>
                            (e.currentTarget.style.backgroundColor = '#4338CA')
                        }
                        onMouseLeave={e =>
                            (e.currentTarget.style.backgroundColor = '#4F46E5')
                        }
                    >
                        <Plus size={16} />
                        Create New
                    </button>
                </div>
            </div>

            {/* Cards grid */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
                <div className="bg-white border border-gray-200 rounded-lg p-4">
                    <div className="grid grid-cols-3 gap-4">
                        {CARDS.map(card => (
                            <KnowledgeBaseCard
                                key={card.id}
                                title={card.title}
                                description={card.description}
                                createdOn={card.createdOn}
                            />
                        ))}
                    </div>
                </div>
            </div>

            {/* Pagination footer */}
            <div className="flex items-center justify-between px-6 py-3
                      bg-white border-t border-gray-200">
                <span className="text-sm text-gray-600">{CARDS.length} rows</span>

                <div className="flex items-center gap-6">
                    {/* Rows per page */}
                    <div className="flex items-center gap-2">
                        <span className="text-sm text-gray-600">Rows per page</span>
                        <div className="relative flex items-center">
                            <select className="appearance-none border border-gray-300
                                 rounded-md text-sm px-2 py-1 pr-6 bg-white
                                 text-gray-700 focus:outline-none cursor-pointer">
                                <option>10</option>
                                <option>25</option>
                                <option>50</option>
                            </select>
                            <ChevronDown
                                size={12}
                                className="absolute right-1.5 text-gray-400 pointer-events-none"
                            />
                        </div>
                    </div>

                    {/* Page info */}
                    <span className="text-sm text-gray-600">page 1 of 1</span>

                    {/* Arrow buttons */}
                    <div className="flex items-center gap-1">
                        {[
                            { Icon: ChevronFirst, label: 'First' },
                            { Icon: ChevronLeft, label: 'Prev' },
                            { Icon: ChevronRight, label: 'Next' },
                            { Icon: ChevronLast, label: 'Last' },
                        ].map(({ Icon, label }) => (
                            <button
                                key={label}
                                aria-label={label}
                                className="w-7 h-7 flex items-center justify-center
                           border border-gray-300 rounded text-gray-500
                           hover:bg-gray-100 hover:text-gray-700
                           transition-colors"
                            >
                                <Icon size={14} />
                            </button>
                        ))}
                    </div>
                </div>
            </div>

        </div>
    );
}