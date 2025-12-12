import React, { useState } from 'react';
import { StudentMessage, MessageStatus, NeedType, UrgencyLevel } from '../types';
import { generateSmartReply } from '../services/geminiService';
import { 
  CheckCircle2, 
  CircleDashed, 
  AlertCircle, 
  Trash2, 
  MessageSquare, 
  Sparkles, 
  Search,
  Clock,
  Filter,
  AlertTriangle,
  Send,
  Copy,
  Hash
} from 'lucide-react';

interface TeacherDashboardProps {
  messages: StudentMessage[];
  onUpdateStatus: (id: string, status: MessageStatus) => void;
  onDelete: (id: string) => void;
  onUpdateReply: (id: string, reply: string) => void;
  onSendReply: (id: string) => void;
}

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({ 
  messages, 
  onUpdateStatus, 
  onDelete,
  onUpdateReply,
  onSendReply
}) => {
  const [filterStatus, setFilterStatus] = useState<MessageStatus | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [generatingId, setGeneratingId] = useState<string | null>(null);

  const filteredMessages = messages.filter(msg => {
    const matchesStatus = filterStatus === 'All' || msg.status === filterStatus;
    const matchesSearch = msg.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          msg.content.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesStatus && matchesSearch;
  });

  const handleGenerateReply = async (msg: StudentMessage) => {
    setGeneratingId(msg.id);
    const reply = await generateSmartReply(msg);
    onUpdateReply(msg.id, reply);
    setGeneratingId(null);
  };

  const handleSend = (msg: StudentMessage) => {
    if (!msg.teacherReply?.trim()) {
        alert("Please write a reply before sending.");
        return;
    }
    
    if(window.confirm(`Mark reply as sent for Student ID ${msg.studentNumber}?`)) {
        onSendReply(msg.id);
        alert(`Reply recorded for ${msg.studentName} (ID: ${msg.studentNumber}).`);
    }
  };

  const getStatusColor = (status: MessageStatus) => {
    switch(status) {
      case MessageStatus.NEW: return 'bg-blue-100 text-blue-800 border-blue-200';
      case MessageStatus.IN_PROGRESS: return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case MessageStatus.RESOLVED: return 'bg-green-100 text-green-800 border-green-200';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getNeedIcon = (need: NeedType) => {
    switch(need) {
        case NeedType.TECH_ISSUE: return <span className="p-1.5 bg-red-100 text-red-600 rounded-lg"><AlertCircle size={16}/></span>;
        case NeedType.PRIVATE_TALK: return <span className="p-1.5 bg-purple-100 text-purple-600 rounded-lg"><MessageSquare size={16}/></span>;
        default: return <span className="p-1.5 bg-indigo-100 text-indigo-600 rounded-lg"><CircleDashed size={16}/></span>;
    }
  };

  const getUrgencyBadge = (urgency: UrgencyLevel) => {
    // Handle undefined urgency for old messages
    const level = urgency || UrgencyLevel.MEDIUM;
    
    switch(level) {
      case UrgencyLevel.URGENT: 
        return <span className="flex items-center gap-1 bg-red-100 text-red-700 px-2 py-0.5 rounded text-xs font-bold border border-red-200"><AlertTriangle size={12} /> Urgent</span>;
      case UrgencyLevel.HIGH: 
        return <span className="flex items-center gap-1 bg-orange-100 text-orange-700 px-2 py-0.5 rounded text-xs font-bold border border-orange-200"><AlertCircle size={12} /> High</span>;
      case UrgencyLevel.LOW: 
        return <span className="flex items-center gap-1 bg-gray-100 text-gray-600 px-2 py-0.5 rounded text-xs font-bold border border-gray-200">Low</span>;
      default: 
        return <span className="flex items-center gap-1 bg-yellow-50 text-yellow-700 px-2 py-0.5 rounded text-xs font-bold border border-yellow-200">Medium</span>;
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      
      {/* Stats Header */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-sm font-medium">New Messages</p>
                <h3 className="text-3xl font-bold text-gray-800">{messages.filter(m => m.status === MessageStatus.NEW).length}</h3>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl">
                <MessageSquare className="text-blue-600 w-6 h-6"/>
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-sm font-medium">Pending Action</p>
                <h3 className="text-3xl font-bold text-gray-800">{messages.filter(m => m.status === MessageStatus.IN_PROGRESS).length}</h3>
            </div>
            <div className="bg-yellow-50 p-3 rounded-xl">
                <Clock className="text-yellow-600 w-6 h-6"/>
            </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-200 flex items-center justify-between">
            <div>
                <p className="text-gray-500 text-sm font-medium">Resolved</p>
                <h3 className="text-3xl font-bold text-gray-800">{messages.filter(m => m.status === MessageStatus.RESOLVED).length}</h3>
            </div>
            <div className="bg-green-50 p-3 rounded-xl">
                <CheckCircle2 className="text-green-600 w-6 h-6"/>
            </div>
        </div>
      </div>

      {/* Controls */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 flex flex-col sm:flex-row gap-4 justify-between items-center sticky top-4 z-10">
        <div className="relative w-full sm:w-96">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input 
            type="text" 
            placeholder="Search students or messages..." 
            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto overflow-x-auto">
          <Filter className="w-5 h-5 text-gray-500 hidden sm:block" />
          {(['All', ...Object.values(MessageStatus)] as const).map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                filterStatus === status 
                  ? 'bg-gray-800 text-white shadow-md' 
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Message List */}
      <div className="space-y-4">
        {filteredMessages.length === 0 ? (
          <div className="text-center py-20 bg-white rounded-2xl border border-dashed border-gray-300">
            <p className="text-gray-500">No messages found matching your criteria.</p>
          </div>
        ) : (
          filteredMessages.map((msg) => (
            <div key={msg.id} className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              
              {/* Card Header */}
              <div className="p-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center border-b border-gray-100">
                <div className="flex gap-4 items-start">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold shrink-0 ${
                     msg.status === MessageStatus.NEW ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {msg.studentName.charAt(0)}
                  </div>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h3 className="font-bold text-gray-900 text-lg">
                        {msg.studentName}
                        </h3>
                        {getUrgencyBadge(msg.urgency)}
                        <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">{msg.subject}</span>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3 text-sm text-gray-500 mt-1">
                      <div className="flex items-center gap-1 text-gray-500">
                          <Hash size={14} />
                          <span className="font-medium">ID: {msg.studentNumber}</span>
                      </div>
                      <span className="text-gray-300 hidden sm:inline">•</span>
                      <div className="flex items-center gap-1">
                         {getNeedIcon(msg.needType)}
                         <span className="font-medium">{msg.needType}</span>
                      </div>
                      <span className="text-gray-300 hidden sm:inline">•</span>
                      <span>{new Date(msg.timestamp).toLocaleString()}</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 w-full sm:w-auto mt-4 sm:mt-0">
                   <select
                    value={msg.status}
                    onChange={(e) => onUpdateStatus(msg.id, e.target.value as MessageStatus)}
                    className={`px-4 py-2 rounded-lg border text-sm font-semibold cursor-pointer outline-none focus:ring-2 focus:ring-indigo-500 ${getStatusColor(msg.status)}`}
                  >
                    {Object.values(MessageStatus).map(s => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                  <button 
                    onClick={() => onDelete(msg.id)}
                    className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 bg-gray-50/50">
                <div className="prose prose-sm max-w-none text-gray-700 mb-6">
                  <p className="whitespace-pre-wrap">{msg.content}</p>
                </div>

                {msg.bestTime && (
                   <div className="mb-6 flex items-center gap-2 text-sm text-gray-600 bg-white p-3 rounded-lg border border-gray-200 inline-block shadow-sm">
                      <Clock size={16} className="text-indigo-500"/>
                      <span className="font-medium">Preferred Reply Time:</span> {msg.bestTime}
                   </div>
                )}

                {/* Reply Section */}
                <div className="mt-4 border-t border-gray-200 pt-4">
                  <div className="flex justify-between items-center mb-3">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider flex items-center gap-2">
                        <MessageSquare size={14} />
                        Response
                    </label>
                    <button 
                      onClick={() => handleGenerateReply(msg)}
                      disabled={generatingId === msg.id}
                      className="flex items-center gap-1.5 text-xs font-semibold text-purple-700 bg-purple-100 hover:bg-purple-200 px-3 py-1.5 rounded-full transition-colors disabled:opacity-50"
                    >
                      {generatingId === msg.id ? (
                        <>Generating...</>
                      ) : (
                        <>
                          <Sparkles size={14} />
                          AI Suggestion
                        </>
                      )}
                    </button>
                  </div>
                  
                  {msg.replySentAt ? (
                    <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-2">
                        <div className="flex items-center gap-2 mb-2 text-green-800 text-sm font-bold">
                            <CheckCircle2 size={16} />
                            Reply Sent on {new Date(msg.replySentAt).toLocaleString()}
                        </div>
                        <p className="text-gray-700 text-sm">{msg.teacherReply}</p>
                    </div>
                  ) : (
                    <>
                        <textarea
                            value={msg.teacherReply || ''}
                            onChange={(e) => onUpdateReply(msg.id, e.target.value)}
                            placeholder="Draft your reply here..."
                            className="w-full p-4 rounded-xl border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 min-h-[100px] text-sm bg-white shadow-inner"
                        />
                        <div className="mt-3 flex justify-between items-center">
                            <span className="text-xs text-gray-500 italic">
                                Reply will be logged to student portal.
                            </span>
                            <div className="flex gap-2">
                                <button 
                                    className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-gray-600 hover:text-gray-900 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg transition-colors"
                                    onClick={() => {
                                        navigator.clipboard.writeText(msg.teacherReply || '');
                                        alert("Copied to clipboard!");
                                    }}
                                >
                                    <Copy size={14} />
                                    Copy
                                </button>
                                <button 
                                    className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg shadow-sm transition-colors"
                                    onClick={() => handleSend(msg)}
                                >
                                    <Send size={14} />
                                    Mark Sent
                                </button>
                            </div>
                        </div>
                    </>
                  )}
                </div>
              </div>

            </div>
          ))
        )}
      </div>
    </div>
  );
};