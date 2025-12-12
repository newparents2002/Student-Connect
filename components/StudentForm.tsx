import React, { useState } from 'react';
import { NeedType, Subject, StudentMessage, UrgencyLevel } from '../types';
import { Send, CheckCircle, Clock, AlertTriangle, Hash } from 'lucide-react';

interface StudentFormProps {
  onSubmit: (message: Omit<StudentMessage, 'id' | 'timestamp' | 'status'>) => void;
}

export const StudentForm: React.FC<StudentFormProps> = ({ onSubmit }) => {
  const [name, setName] = useState('');
  const [studentNumber, setStudentNumber] = useState('');
  const [subject, setSubject] = useState<string>(Subject.MATH);
  const [need, setNeed] = useState<NeedType>(NeedType.QUICK_HELP);
  const [urgency, setUrgency] = useState<UrgencyLevel>(UrgencyLevel.MEDIUM);
  const [message, setMessage] = useState('');
  const [bestTime, setBestTime] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit({
      studentName: name,
      studentNumber: studentNumber,
      subject: subject,
      needType: need,
      urgency: urgency,
      content: message,
      bestTime: bestTime || undefined
    });
    setSubmitted(true);
    
    // Reset form after 5 seconds
    setTimeout(() => {
        setName('');
        setStudentNumber('');
        setMessage('');
        setBestTime('');
        setUrgency(UrgencyLevel.MEDIUM);
        setSubmitted(false);
    }, 6000);
  };

  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center h-full p-8 text-center animate-in fade-in duration-500">
        <div className="bg-green-100 p-6 rounded-full mb-6">
          <CheckCircle className="w-16 h-16 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Message Sent!</h2>
        <p className="text-gray-600 max-w-md mb-4">
          Thanks, {name}. Your teacher has received your message.
        </p>

        <button 
            onClick={() => setSubmitted(false)}
            className="mt-4 text-indigo-600 font-medium hover:text-indigo-800 underline"
        >
            Send another message
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto p-4 sm:p-6 bg-white shadow-xl rounded-2xl border border-gray-100 my-8">
      <div className="mb-8 border-b pb-4">
        <h1 className="text-2xl font-bold text-gray-800">Student Check-In</h1>
        <p className="text-gray-500 text-sm mt-1">Let your teacher know what's on your mind.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Full Name <span className="text-red-500">*</span></label>
            <input
              required
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="Jane Doe"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Student Number <span className="text-red-500">*</span></label>
            <div className="relative">
              <Hash className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
              <input
                required
                type="text"
                value={studentNumber}
                onChange={(e) => setStudentNumber(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
                placeholder="Student ID #"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
                <div className="relative">
                <select
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 appearance-none bg-white"
                >
                    {Object.values(Subject).map((s) => (
                    <option key={s} value={s}>{s}</option>
                    ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20"><path d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" /></svg>
                </div>
                </div>
            </div>

            <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Urgency Level <span className="text-red-500">*</span></label>
                <div className="relative">
                <select
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 appearance-none bg-white"
                >
                    {Object.values(UrgencyLevel).map((u) => (
                    <option key={u} value={u}>{u}</option>
                    ))}
                </select>
                 <div className="absolute inset-y-0 right-0 flex items-center px-2 pointer-events-none text-gray-500">
                    <AlertTriangle className="w-4 h-4" />
                </div>
                </div>
            </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">What do you need? <span className="text-red-500">*</span></label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {Object.values(NeedType).map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setNeed(type)}
                className={`px-4 py-3 text-left rounded-lg border transition-all ${
                  need === type 
                    ? 'bg-indigo-50 border-indigo-500 text-indigo-700 ring-1 ring-indigo-500' 
                    : 'border-gray-200 hover:bg-gray-50 text-gray-700'
                }`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
          <textarea
            required
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
            placeholder="Type your question or message here..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Best Time to Reply (Optional)
          </label>
          <div className="relative">
             <Clock className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={bestTime}
              onChange={(e) => setBestTime(e.target.value)}
              className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 transition-colors"
              placeholder="e.g., During lunch, After 5th period"
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 rounded-xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 mt-4"
        >
          <Send className="w-5 h-5" />
          Send Message
        </button>
      </form>
    </div>
  );
};