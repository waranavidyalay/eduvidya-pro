'use client';

import { useState, useRef } from 'react';
import { 
  Camera, Upload, Send, Image, Loader2, Bot,
  CheckCircle, AlertCircle, Download, FileText,
  ZoomIn, ZoomOut, RotateCcw, X
} from 'lucide-react';

interface Solution {
  id: string;
  step: string;
  explanation: string;
}

interface DoubtResult {
  id: string;
  question: string;
  answer: string;
  solutions: Solution[];
  relatedTopics: string[];
  confidence: number;
}

export default function HomeworkHelpPage() {
  const [image, setImage] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<DoubtResult | null>(null);
  const [textQuery, setTextQuery] = useState('');
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [showImageModal, setShowImageModal] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setImage(reader.result as string);
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image && !textQuery.trim()) return;
    
    setIsProcessing(true);
    setIsAnalyzing(true);
    
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setResult({
      id: '1',
      question: image ? 'Solve: 2x + 5 = 15' : textQuery,
      answer: 'x = 5',
      solutions: [
        { id: '1', step: 'Step 1', explanation: 'Subtract 5 from both sides: 2x = 15 - 5 = 10' },
        { id: '2', step: 'Step 2', explanation: 'Divide both sides by 2: x = 10 ÷ 2 = 5' },
        { id: '3', step: 'Answer', explanation: 'Therefore, x = 5' },
      ],
      relatedTopics: ['Linear Equations', 'Algebra Basics', 'Variables'],
      confidence: 95,
    });
    
    setIsProcessing(false);
    setIsAnalyzing(false);
  };

  const handleTextSubmit = () => {
    if (!textQuery.trim()) return;
    handleAnalyze();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">Homework Help</h1>
          <p className="text-slate-400">Upload a photo of your doubt or type your question</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500/20 rounded-lg flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">89%</p>
                <p className="text-sm text-slate-400">Solved</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                <Bot className="w-5 h-5 text-purple-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">&lt; 3s</p>
                <p className="text-sm text-slate-400">Avg Response</p>
              </div>
            </div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                <Camera className="w-5 h-5 text-blue-400" />
              </div>
              <div>
                <p className="text-2xl font-bold text-white">12K+</p>
                <p className="text-sm text-slate-400">Photos Solved</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 p-6 mb-6">
          <div className="flex gap-2 mb-4">
            <button className="px-4 py-2 bg-purple-600 text-white rounded-lg">Photo Upload</button>
            <button className="px-4 py-2 bg-slate-700 text-slate-400 rounded-lg hover:text-white">Type Question</button>
          </div>

          <div className="border-2 border-dashed border-slate-600 rounded-xl p-8 text-center mb-4">
            {image ? (
              <div className="relative inline-block">
                <img src={image} alt="Uploaded" className="max-h-64 rounded-lg" />
                <button
                  onClick={() => setImage(null)}
                  className="absolute top-2 right-2 p-1 bg-red-500 text-white rounded-full"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Camera className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-400 mb-2">Upload a photo of your question</p>
                <p className="text-slate-500 text-sm mb-4">Supports JPG, PNG (max 10MB)</p>
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleImageUpload}
                  accept="image/*"
                  className="hidden"
                />
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="px-4 py-2 bg-slate-700 text-white rounded-lg hover:bg-slate-600"
                >
                  Browse Files
                </button>
              </>
            )}
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={textQuery}
              onChange={(e) => setTextQuery(e.target.value)}
              placeholder="Or type your question here..."
              className="flex-1 px-4 py-2 bg-slate-900/50 border border-slate-600 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:border-purple-500"
            />
            <button
              onClick={handleAnalyze}
              disabled={isProcessing || (!image && !textQuery.trim())}
              className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-500 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isProcessing ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Send className="w-4 h-4" />
              )}
              {isProcessing ? 'Analyzing...' : 'Solve'}
            </button>
          </div>
        </div>

        {result && (
          <div className="bg-slate-800/50 backdrop-blur rounded-xl border border-slate-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-white">Solution</h2>
              <div className="flex items-center gap-2 text-green-400">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm">{result.confidence}% confidence</span>
              </div>
            </div>

            <div className="bg-slate-900/50 rounded-lg p-4 mb-4">
              <p className="text-sm text-slate-400 mb-1">Question:</p>
              <p className="text-lg font-medium text-white">{result.question}</p>
            </div>

            <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4 mb-4">
              <p className="text-sm text-slate-400 mb-1">Answer:</p>
              <p className="text-xl font-bold text-purple-400">{result.answer}</p>
            </div>

            <div className="space-y-3 mb-4">
              <p className="text-sm font-medium text-slate-400">Step-by-step Solution:</p>
              {result.solutions.map(sol => (
                <div key={sol.id} className="bg-slate-900/50 rounded-lg p-3">
                  <p className="text-sm font-medium text-purple-400 mb-1">{sol.step}</p>
                  <p className="text-sm text-slate-300">{sol.explanation}</p>
                </div>
              ))}
            </div>

            <div>
              <p className="text-sm font-medium text-slate-400 mb-2">Related Topics:</p>
              <div className="flex flex-wrap gap-2">
                {result.relatedTopics.map(topic => (
                  <span key={topic} className="px-3 py-1 bg-slate-700 text-slate-300 text-sm rounded-full">
                    {topic}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
