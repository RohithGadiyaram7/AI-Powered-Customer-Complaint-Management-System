import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import {
  setExtractedData,
  setExtracting,
  setExtractionProgress,
  addChatMessage,
} from '../redux/complaintSlice';
import { Upload, Send, Bot, FileText } from 'lucide-react';
import axios from 'axios';

export default function AIAssistantSection() {
  const dispatch = useDispatch();
  const { formData, isExtracting, extractionProgress, chatMessages } = useSelector(
    (state) => state.complaint
  );

  const [rawText, setRawText] = useState('');
  const [showPasteBox, setShowPasteBox] = useState(false);
  const [userQuery, setUserQuery] = useState('');

  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    dispatch(setExtracting(true));
    dispatch(setExtractionProgress(30));

    const formDataFile = new FormData();
    formDataFile.append('file', file);

    try {
      dispatch(setExtractionProgress(70));
      const response = await axios.post('http://127.0.0.1:8000/api/extract-file', formDataFile);
      dispatch(setExtractedData(response.data));
      dispatch(setExtractionProgress(100));
    } catch (err) {
      alert('Extraction failed. Check backend server logs.');
    } finally {
      dispatch(setExtracting(false));
    }
  };

  const handleTextExtract = async () => {
    if (!rawText.trim()) return;

    dispatch(setExtracting(true));
    dispatch(setExtractionProgress(40));

    try {
      dispatch(setExtractionProgress(80));
      const response = await axios.post('http://127.0.0.1:8000/api/extract-text', {
        raw_text: rawText,
      });
      dispatch(setExtractedData(response.data));
      dispatch(setExtractionProgress(100));
      setShowPasteBox(false);
    } catch (err) {
      alert('Text extraction failed.');
    } finally {
      dispatch(setExtracting(false));
    }
  };

  const handleSendChat = async () => {
    if (!userQuery.trim()) return;

    const query = userQuery;
    setUserQuery('');
    dispatch(addChatMessage({ sender: 'user', text: query }));

    try {
      const response = await axios.post('http://127.0.0.1:8000/api/chat', {
        complaint_data: formData,
        user_query: query,
      });
      dispatch(addChatMessage({ sender: 'ai', text: response.data.response }));
    } catch (err) {
      dispatch(addChatMessage({ sender: 'ai', text: 'Sorry, I failed to process your request.' }));
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6 flex flex-col justify-between">
      <div>
        {/* Header */}
        <div className="flex justify-between items-center border-b border-slate-100 pb-4 mb-4">
          <div className="flex items-center gap-2">
            <Bot className="w-5 h-5 text-blue-600" />
            <h2 className="text-lg font-bold text-slate-900">AI Complaint Intake Assistant</h2>
          </div>
          <span className="px-2 py-0.5 bg-blue-50 text-blue-600 rounded text-xs font-semibold">BETA</span>
        </div>

        {/* File Upload Box */}
        <div className="border-2 border-dashed border-slate-200 rounded-xl p-6 text-center hover:border-blue-400 transition cursor-pointer relative bg-slate-50/50">
          <input
            type="file"
            onChange={handleFileUpload}
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          />
          <Upload className="w-8 h-8 mx-auto text-slate-400 mb-2" />
          <p className="text-sm font-medium text-slate-700">
            Drag & drop complaint document here or <span className="text-blue-600 font-semibold">click to browse</span>
          </p>
        </div>

        <div className="text-center my-3 text-xs text-slate-400 font-semibold">OR</div>

        {/* Text Paste Toggle */}
        <button
          onClick={() => setShowPasteBox(!showPasteBox)}
          className="w-full py-2.5 border border-slate-200 rounded-xl text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-center gap-2"
        >
          <FileText className="w-4 h-4 text-slate-500" />
          Paste Complaint Text / Email
        </button>

        {showPasteBox && (
          <div className="mt-3 space-y-2">
            <textarea
              rows="4"
              value={rawText}
              onChange={(e) => setRawText(e.target.value)}
              placeholder="Paste email or complaint text here..."
              className="w-full text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-blue-500"
            />
            <button
              onClick={handleTextExtract}
              className="w-full py-2 bg-blue-600 text-white rounded-lg text-xs font-medium hover:bg-blue-700"
            >
              Extract Fields
            </button>
          </div>
        )}

        {/* Progress Bar */}
        <div className="mt-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
          <div className="flex justify-between text-xs font-bold text-slate-500 uppercase tracking-wider mb-2">
            <span>Extraction Progress</span>
            <span>{extractionProgress}%</span>
          </div>
          <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
            <div
              className="bg-blue-600 h-2 transition-all duration-300"
              style={{ width: `${extractionProgress}%` }}
            ></div>
          </div>
        </div>

        {/* Bonus Indicators */}
        <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 bg-emerald-50 border border-emerald-100 rounded-lg">
            <span className="font-semibold text-emerald-800 block">Completeness Score:</span>
            <span className="text-emerald-900 font-bold text-sm">{formData.completeness_score}</span>
          </div>
          <div className="p-3 bg-purple-50 border border-purple-100 rounded-lg">
            <span className="font-semibold text-purple-800 block">QMS Risk Classification:</span>
            <span className="text-purple-900 font-medium">{formData.risk_classification}</span>
          </div>
        </div>
      </div>

      {/* Chat Bot Section */}
      <div className="mt-6 border-t border-slate-100 pt-4">
        <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">AI Assistant</h3>
        <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 h-44 overflow-y-auto space-y-3">
          {chatMessages.map((msg, index) => (
            <div
              key={index}
              className={`flex gap-2 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[85%] text-xs p-3 rounded-xl ${
                  msg.sender === 'user'
                    ? 'bg-blue-600 text-white'
                    : 'bg-white text-slate-800 border border-slate-100 shadow-sm'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
        </div>

        <div className="flex gap-2 mt-3">
          <input
            type="text"
            value={userQuery}
            onChange={(e) => setUserQuery(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
            placeholder="Ask me anything about this complaint..."
            className="flex-grow text-xs p-2.5 border border-slate-200 rounded-lg focus:outline-blue-500"
          />
          <button
            onClick={handleSendChat}
            className="p-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}