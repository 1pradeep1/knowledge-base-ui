import { useState } from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import KnowledgeBaseContent from './components/KnowledgeBaseContent';
import CreateNewModal from './components/CreateNewModal';

export default function App() {
    const [showModal, setShowModal] = useState(false);

    return (
        <div className="flex flex-col h-screen overflow-hidden">
            <Navbar />
            <div className="flex flex-1 overflow-hidden">
                <Sidebar />
                <KnowledgeBaseContent onCreateNew={() => setShowModal(true)} />
            </div>
            {showModal && <CreateNewModal onClose={() => setShowModal(false)} />}
        </div>
    );
}