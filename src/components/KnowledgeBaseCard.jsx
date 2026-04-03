import { MoreVertical } from 'lucide-react';

export default function KnowledgeBaseCard({ title, description, createdOn }) {
    return (
        <div className="bg-white border border-gray-200 rounded-lg p-4
                    flex flex-col gap-3 hover:shadow-sm transition-shadow">
            {/* Card header */}
            <div className="flex items-start justify-between">
                <h3 className="text-sm font-semibold text-gray-900">{title}</h3>
                <button className="text-gray-400 hover:text-gray-600
                           transition-colors p-0.5 rounded">
                    <MoreVertical size={16} />
                </button>
            </div>

            {/* Description */}
            <p className="text-sm text-gray-500 leading-relaxed flex-1">
                {description}
            </p>

            {/* Footer */}
            <p className="text-xs text-gray-400 mt-auto">
                Created On:{' '}
                <span className="font-medium text-gray-600">{createdOn}</span>
            </p>
        </div>
    );
}