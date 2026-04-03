import { useState } from 'react';
import { X, ChevronDown } from 'lucide-react';

export default function CreateNewModal({ onClose }) {
    const [formData, setFormData] = useState({
        name: '',
        description: '',
        vectorStore: 'Qdrant',
        llmModel: 'text-embedding-ada-002',
    });

    const handleChange = e =>
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleCreate = () => {
        if (!formData.name.trim()) return;
        alert(`Knowledge Base "${formData.name}" created!`);
        onClose();
    };

    const focusRing = e => (e.target.style.boxShadow = '0 0 0 2px #4F46E5');
    const blurRing = e => (e.target.style.boxShadow = 'none');

    return (
        <div
            className="fixed inset-0 z-50 flex justify-end"
            style={{ backgroundColor: 'rgba(0,0,0,0.35)' }}
            onClick={e => e.target === e.currentTarget && onClose()}
        >
            <div className="bg-white w-full max-w-md h-full flex flex-col shadow-xl">

                {/* Header */}
                <div className="px-6 pt-6 pb-4 border-b border-gray-200">
                    <div className="flex items-start justify-between">
                        <div>
                            <h2 className="text-base font-semibold text-gray-900">
                                Create New Knowledge Base
                            </h2>
                            <p className="text-sm text-gray-500 mt-0.5">
                                Best for quick answers from documents, websites and text files.
                            </p>
                        </div>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors
                         p-1 rounded-md hover:bg-gray-100 ml-3 shrink-0"
                        >
                            <X size={18} />
                        </button>
                    </div>
                </div>

                {/* Form */}
                <div className="flex-1 overflow-y-auto px-6 py-6 flex flex-col gap-5">

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-gray-700">
                            Name (Cannot be edited later)
                            <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <input
                            type="text"
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Name"
                            onFocus={focusRing}
                            onBlur={blurRing}
                            className="w-full border border-gray-300 rounded-md px-3 py-2
                         text-sm text-gray-900 placeholder-gray-400
                         focus:outline-none transition"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-gray-700">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Description"
                            rows={4}
                            onFocus={focusRing}
                            onBlur={blurRing}
                            className="w-full border border-gray-300 rounded-md px-3 py-2
                         text-sm text-gray-900 placeholder-gray-400
                         focus:outline-none resize-none transition"
                        />
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-gray-700">
                            Vector Store
                            <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <div className="relative">
                            <select
                                name="vectorStore"
                                value={formData.vectorStore}
                                onChange={handleChange}
                                onFocus={focusRing}
                                onBlur={blurRing}
                                className="w-full appearance-none border border-gray-300
                           rounded-md px-3 py-2 text-sm text-gray-900
                           focus:outline-none bg-white pr-8 cursor-pointer"
                            >
                                <option>Qdrant</option>
                                <option>Pinecone</option>
                                <option>Weaviate</option>
                                <option>Chroma</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                        <label className="text-sm font-medium text-gray-700">
                            LLM Embedding Model
                            <span className="text-red-500 ml-0.5">*</span>
                        </label>
                        <div className="relative">
                            <select
                                name="llmModel"
                                value={formData.llmModel}
                                onChange={handleChange}
                                onFocus={focusRing}
                                onBlur={blurRing}
                                className="w-full appearance-none border border-gray-300
                           rounded-md px-3 py-2 text-sm text-gray-900
                           focus:outline-none bg-white pr-8 cursor-pointer"
                            >
                                <option>text-embedding-ada-002</option>
                                <option>text-embedding-3-small</option>
                                <option>text-embedding-3-large</option>
                            </select>
                            <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                </div>

                {/* Footer */}
                <div className="px-6 py-4 border-t border-gray-200 flex justify-end">
                    <button
                        onClick={handleCreate}
                        className="px-6 py-2 text-sm font-medium text-white rounded-md transition-colors"
                        style={{ backgroundColor: '#4F46E5' }}
                        onMouseEnter={e => (e.currentTarget.style.backgroundColor = '#4338CA')}
                        onMouseLeave={e => (e.currentTarget.style.backgroundColor = '#4F46E5')}
                    >
                        Create
                    </button>
                </div>

            </div>
        </div>
    );
}