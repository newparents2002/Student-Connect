import React, { useState, useEffect } from 'react';
import { StudentForm } from './components/StudentForm';
import { TeacherDashboard } from './components/TeacherDashboard';
import { StudentMessage, MessageStatus, ViewMode } from './types';
import { GraduationCap, Users } from 'lucide-react';

const STORAGE_KEY = 'classconnect_messages_v1';

const App: React.FC = () => {
  const [viewMode, setViewMode] = useState<ViewMode>('student');
  const [messages, setMessages] = useState<StudentMessage[]>([]);

  // Load from local storage on mount
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        setMessages(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load messages", e);
      }
    }
  }, []);

  // Save to local storage on change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  }, [messages]);

  const handleStudentSubmit = (data: Omit<StudentMessage, 'id' | 'timestamp' | 'status'>) => {
    const newMessage: StudentMessage = {
      ...data,
      id: crypto.randomUUID(),
      timestamp: Date.now(),
      status: MessageStatus.NEW
    };
    setMessages(prev => [newMessage, ...prev]);
  };

  const handleStatusUpdate = (id: string, status: MessageStatus) => {
    setMessages(prev => prev.map(msg => 
      msg.id === id ? { ...msg, status } : msg
    ));
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this message?")) {
      setMessages(prev => prev.filter(msg => msg.id !== id));
    }
  };

  const handleReplyUpdate = (id: string, reply: string) => {
    setMessages(prev => prev.map(msg => 
      msg.id === id ? { ...msg, teacherReply: reply } : msg
    ));
  };

  const handleSendReply = (id: string) => {
    setMessages(prev => prev.map(msg => 
        msg.id === id ? { ...msg, replySentAt: Date.now(), status: MessageStatus.RESOLVED } : msg
    ));
  };

  const pendingCount = messages.filter(m => m.status === MessageStatus.NEW).length;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation Header */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-lg">
                <GraduationCap className="text-white w-6 h-6" />
            </div>
            <span className="font-bold text-xl text-gray-900 tracking-tight">ClassConnect</span>
          </div>

          <div className="flex bg-gray-100 p-1 rounded-lg">
            <button
              onClick={() => setViewMode('student')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                viewMode === 'student'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              Student View
            </button>
            <button
              onClick={() => setViewMode('teacher')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2 ${
                viewMode === 'teacher'
                  ? 'bg-white text-gray-900 shadow-sm'
                  : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              <Users size={16} />
              Teacher View
              {pendingCount > 0 && (
                <span className="bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">
                  {pendingCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {viewMode === 'student' ? (
          <div className="bg-gradient-to-b from-indigo-50/50 to-white min-h-[calc(100vh-4rem)]">
             <StudentForm onSubmit={handleStudentSubmit} />
          </div>
        ) : (
          <div className="bg-gray-50 min-h-[calc(100vh-4rem)]">
             <TeacherDashboard 
               messages={messages}
               onUpdateStatus={handleStatusUpdate}
               onDelete={handleDelete}
               onUpdateReply={handleReplyUpdate}
               onSendReply={handleSendReply}
             />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-auto">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} ClassConnect. Educational Demo.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;