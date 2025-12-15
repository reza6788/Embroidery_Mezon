import React, { useState } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { Sparkles, Loader2, Palette, Scissors, Lightbulb, Shirt } from 'lucide-react';
import { DesignSuggestion } from '../types';

const AIStitchConsultant: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [suggestion, setSuggestion] = useState<DesignSuggestion | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateSuggestion = async () => {
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setSuggestion(null);

    try {
      const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
      
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: `I want to embroider this concept: "${prompt}". Suggest the best approach.`,
        config: {
          systemInstruction: "You are an expert embroidery digitizer and consultant. Analyze the user's concept and provide technical recommendations for embroidery. Suggest specific thread colors (with hex), stitch types (e.g., satin, tatami/fill, running, 3D puff), placement ideas, and technical advice for stability and aesthetics.",
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              threadColors: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    hex: { type: Type.STRING }
                  }
                }
              },
              recommendedStitch: { type: Type.STRING },
              placementIdea: { type: Type.STRING },
              technicalAdvice: { type: Type.STRING }
            }
          }
        }
      });

      if (response.text) {
        setSuggestion(JSON.parse(response.text) as DesignSuggestion);
      }
    } catch (err) {
      console.error("AI Error:", err);
      setError("Our stylist is currently busy stitching another idea. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto bg-white rounded-2xl shadow-xl overflow-hidden border border-slate-100">
      <div className="bg-navy-900 p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-32 h-32 bg-gold-500 rounded-full blur-3xl opacity-20"></div>
        <div className="relative z-10">
          <h3 className="text-2xl font-serif font-bold flex items-center gap-2 mb-2">
            <Sparkles className="w-6 h-6 text-gold-400" />
            AI Design Consultant
          </h3>
          <p className="text-slate-300">
            Describe your idea (e.g., "Minimalist mountain logo on a denim jacket") and get instant technical recommendations.
          </p>
        </div>
      </div>

      <div className="p-8">
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && generateSuggestion()}
            placeholder="What would you like to stitch?"
            className="flex-1 px-4 py-3 rounded-lg border border-slate-200 focus:border-navy-800 focus:ring-2 focus:ring-navy-800/20 outline-none transition-all"
          />
          <button
            onClick={generateSuggestion}
            disabled={loading || !prompt.trim()}
            className="bg-navy-900 hover:bg-navy-800 text-white px-8 py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Consult AI'}
          </button>
        </div>

        {error && (
          <div className="p-4 bg-red-50 text-red-600 rounded-lg text-sm mb-6">
            {error}
          </div>
        )}

        {suggestion && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in-up">
            {/* Colors */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
                <Palette className="w-5 h-5 text-gold-500" />
                Suggested Palette
              </h4>
              <div className="flex flex-wrap gap-3">
                {suggestion.threadColors.map((color, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-1">
                    <div 
                      className="w-12 h-12 rounded-full shadow-sm border border-slate-200"
                      style={{ backgroundColor: color.hex }}
                    ></div>
                    <span className="text-xs text-slate-500 font-medium">{color.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Stitch Type */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
                <Scissors className="w-5 h-5 text-gold-500" />
                Stitch Technique
              </h4>
              <p className="text-slate-700 leading-relaxed">
                {suggestion.recommendedStitch}
              </p>
            </div>

            {/* Placement */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
                <Shirt className="w-5 h-5 text-gold-500" />
                Placement Idea
              </h4>
              <p className="text-slate-700 leading-relaxed">
                {suggestion.placementIdea}
              </p>
            </div>

            {/* Technical Advice */}
            <div className="bg-slate-50 p-6 rounded-xl border border-slate-100">
              <h4 className="font-semibold text-navy-900 mb-4 flex items-center gap-2">
                <Lightbulb className="w-5 h-5 text-gold-500" />
                Pro Tip
              </h4>
              <p className="text-slate-700 leading-relaxed italic border-l-4 border-gold-400 pl-3">
                "{suggestion.technicalAdvice}"
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AIStitchConsultant;