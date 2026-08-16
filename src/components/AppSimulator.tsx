import React, { useState } from 'react';
import { 
  Sparkles, 
  Droplet, 
  Moon, 
  Pill, 
  Send, 
  Smile, 
  AlertCircle, 
  CheckCircle2, 
  Flame, 
  Printer, 
  RefreshCw, 
  Heart, 
  ChevronRight,
  TrendingUp,
  Volume2,
  Calendar,
  Award,
  ThermometerSnowflake,
  Activity
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { mascotImg } from '../assets/images';
import { ChatMessage } from '../types';

export const AppSimulator: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'chat' | 'checkin' | 'insights' | 'summary'>('chat');
  
  // Gamified Check-in State
  const [waterGlasses, setWaterGlasses] = useState(7);
  const [targetGlasses] = useState(10);
  const [selectedMood, setSelectedMood] = useState<string>('happy');
  const [painLevel, setPainLevel] = useState<number>(1);
  const [painZones, setPainZones] = useState<string[]>(['Knees']);
  const [medsTaken, setMedsTaken] = useState<{ [key: string]: boolean }>({
    'Folic Acid (5mg)': true,
    'Hydroxyurea (500mg)': true,
    'Penicillin V (Prophylactic)': false,
  });
  const [streakDays, setStreakDays] = useState(14);
  const [points, setPoints] = useState(350);
  const [isCheckinSubmitted, setIsCheckinSubmitted] = useState(false);

  // Chatbot State with eMuN Doctor Mascot
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'doctor',
      text: "Oli otya! I'm Dr. eMuN, your daily health companion. How are your joints feeling this morning?",
      timestamp: '9:00 AM',
      suggestions: ['Feeling energized today 😊', 'Mild knee stiffness 🦵', 'Logged my morning water 💧', 'What is my VOC risk score?']
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const toggleZone = (zone: string) => {
    setPainZones(prev => 
      prev.includes(zone) ? prev.filter(z => z !== zone) : [...prev, zone]
    );
  };

  const handleSendMessage = (textToSend?: string) => {
    const message = textToSend || inputText;
    if (!message.trim()) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    if (!textToSend) setInputText('');
    setIsTyping(true);

    // Dynamic empathetic responses from eMuN Doctor
    setTimeout(() => {
      let botResponse = "Thank you for checking in! Consistent logging is our strongest shield against pain episodes.";
      let newSuggestions: string[] = ['Check my weekly hydration', 'Show tips for cold evenings', 'Log medication'];

      const lower = message.toLowerCase();
      if (lower.includes('stiff') || lower.includes('pain') || lower.includes('knee') || lower.includes('joint')) {
        botResponse = "I've noted that mild stiffness in your knees. Let's aim for 2 extra glasses of warm water today and do 5 minutes of gentle elevation. If pain rises above level 4, notify your caregiver.";
        newSuggestions = ['Log 2 warm glasses', 'Set gentle reminder in 2 hours', 'Open pain map'];
      } else if (lower.includes('water') || lower.includes('hydrat')) {
        botResponse = "Fantastic job! Proper hydration keeps your red blood cells round and moving smoothly through micro-vessels. You are at 7/10 glasses for the day!";
        newSuggestions = ['+1 glass now', 'Show hydration curve', 'View my streak'];
      } else if (lower.includes('risk') || lower.includes('voc') || lower.includes('score')) {
        botResponse = "Your Vaso-Occlusive Risk is currently LOW (14%). Note: Tonight's forecast shows temperature dropping to 17°C in Kampala. Remember to wear cozy layers before sleeping!";
        newSuggestions = ['Set temperature alert', 'Check sleep schedule', 'View 30-day insights'];
      } else if (lower.includes('energiz') || lower.includes('great') || lower.includes('good')) {
        botResponse = "That warms my heart! Great energy days are wonderful milestones. Keep up your hydration momentum and stay on track with your routine!";
        newSuggestions = ['Complete daily check-in', 'Log activity', 'Explore badges'];
      }

      setMessages(prev => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: 'doctor',
          text: botResponse,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          suggestions: newSuggestions
        }
      ]);
      setIsTyping(false);
    }, 900);
  };

  const handleCheckinSubmit = () => {
    setIsCheckinSubmitted(true);
    setStreakDays(prev => prev + 1);
    setPoints(prev => prev + 50);

    // Fire Confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#0D9488', '#00B4B6', '#F59E0B', '#10B981']
    });

    setTimeout(() => {
      setIsCheckinSubmitted(false);
      setActiveTab('insights');
    }, 1800);
  };

  return (
    <div className="w-full max-w-md mx-auto bg-slate-900 p-3 sm:p-4 rounded-[40px] shadow-2xl border-4 border-slate-800 relative">
      {/* Phone Hardware Notch & Status Bar */}
      <div className="flex items-center justify-between px-6 pt-2 pb-3 text-slate-400 text-xs font-medium">
        <span>9:41</span>
        <div className="w-20 h-4 bg-slate-800 rounded-full flex items-center justify-center">
          <div className="w-2.5 h-2.5 rounded-full bg-slate-700" />
        </div>
        <div className="flex items-center gap-1.5 text-[11px]">
          <span>5G</span>
          <span className="w-3.5 h-2 rounded-xs border border-slate-400 flex items-center p-0.5">
            <span className="w-full h-full bg-teal-400 rounded-2xs" />
          </span>
        </div>
      </div>

      {/* Screen Inner Canvas */}
      <div className="bg-[#F8FAFC] rounded-[32px] overflow-hidden min-h-[580px] flex flex-col justify-between border border-slate-200">
        
        {/* App Top Header */}
        <div className="bg-white px-4 py-3 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="relative w-8 h-8 rounded-full overflow-hidden bg-teal-50 border border-teal-500">
              <img
                src={mascotImg}
                alt="eMuN Doctor"
                className="w-full h-full object-cover object-top"
                referrerPolicy="no-referrer"
              />
              <span className="absolute bottom-0 right-0 w-2 h-2 bg-emerald-500 rounded-full ring-1 ring-white" />
            </div>
            <div>
              <div className="text-xs font-bold text-slate-900 flex items-center gap-1 font-outfit">
                eMuN Doctor <span className="text-[9px] px-1 py-0.2 rounded-sm bg-teal-100 text-teal-800 font-sans">AI</span>
              </div>
              <div className="text-[10px] text-emerald-600 font-medium flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" /> Online Companion
              </div>
            </div>
          </div>

          {/* Gamified Streak & Points Counter */}
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-bold">
              <Flame className="w-3 h-3 text-amber-500 fill-amber-500" />
              <span>{streakDays}d Streak</span>
            </div>
            <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-teal-50 border border-teal-200 text-teal-800 text-[10px] font-bold">
              <Award className="w-3 h-3 text-teal-600" />
              <span>{points} XP</span>
            </div>
          </div>
        </div>

        {/* Tab Content Display Area */}
        <div className="flex-1 p-3.5 overflow-y-auto max-h-[460px] space-y-3">
          
          {/* TAB 1: AI CHAT WITH EMUN DOCTOR */}
          {activeTab === 'chat' && (
            <div className="space-y-3 flex flex-col h-full justify-between">
              <div className="space-y-2.5">
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-teal-600 text-white rounded-br-xs'
                          : 'bg-white text-slate-800 border border-slate-200 shadow-xs rounded-bl-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[9px] text-slate-400 px-1 mt-0.5">{msg.timestamp}</span>

                    {/* Interactive suggestions for quick tap */}
                    {msg.suggestions && msg.suggestions.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {msg.suggestions.map((sug, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={() => handleSendMessage(sug)}
                            className="text-[10px] font-semibold text-teal-700 bg-white hover:bg-teal-50 border border-teal-200/80 px-2.5 py-1 rounded-full shadow-2xs transition-all cursor-pointer text-left"
                          >
                            {sug}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ))}

                {isTyping && (
                  <div className="flex items-center gap-1.5 p-2 bg-white rounded-2xl border border-slate-200 w-20">
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-bounce [animation-delay:0.4s]" />
                  </div>
                )}
              </div>

              {/* Chat Input Box */}
              <div className="pt-2">
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 shadow-xs"
                >
                  <input
                    type="text"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Ask Dr. eMuN or tap a suggestion..."
                    className="flex-1 px-3 py-1.5 text-xs text-slate-900 focus:outline-hidden"
                  />
                  <button
                    type="submit"
                    className="p-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white transition-colors cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>
          )}

          {/* TAB 2: GAMIFIED DAILY CHECK-IN */}
          {activeTab === 'checkin' && (
            <div className="space-y-3">
              <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white p-3 rounded-2xl shadow-xs">
                <div className="flex justify-between items-center">
                  <div>
                    <h4 className="text-xs font-bold font-outfit">Today's Health Check-In</h4>
                    <p className="text-[10px] text-teal-100">Earn +50 XP and protect your 14-day streak!</p>
                  </div>
                  <Sparkles className="w-5 h-5 text-amber-300" />
                </div>
              </div>

              {/* Hydration Tracker */}
              <div className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800 flex items-center gap-1.5">
                    <Droplet className="w-4 h-4 text-cyan-600" />
                    Hydration Goal
                  </span>
                  <span className="text-cyan-700 font-bold">{waterGlasses * 250}ml / 2500ml</span>
                </div>
                <div className="w-full bg-slate-100 h-2.5 rounded-full overflow-hidden">
                  <div 
                    className="bg-cyan-500 h-full rounded-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (waterGlasses / targetGlasses) * 100)}%` }}
                  />
                </div>
                <div className="flex items-center justify-between pt-1">
                  <button
                    onClick={() => setWaterGlasses(Math.max(0, waterGlasses - 1))}
                    className="w-7 h-7 rounded-lg bg-slate-100 text-slate-700 font-bold text-xs flex items-center justify-center hover:bg-slate-200"
                  >
                    -
                  </button>
                  <span className="text-xs font-semibold text-slate-700">{waterGlasses} of 10 Glasses</span>
                  <button
                    onClick={() => setWaterGlasses(waterGlasses + 1)}
                    className="px-2.5 py-1 rounded-lg bg-cyan-600 text-white font-bold text-xs flex items-center gap-1 hover:bg-cyan-700 shadow-2xs"
                  >
                    <span>+1 Glass</span>
                  </button>
                </div>
              </div>

              {/* Mood & Pain Intensity Slider */}
              <div className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-center text-xs font-bold text-slate-800">
                  <span className="flex items-center gap-1.5">
                    <Smile className="w-4 h-4 text-amber-500" />
                    Current Feeling & Pain Scale
                  </span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] ${
                    painLevel <= 2 ? 'bg-emerald-100 text-emerald-800' : painLevel <= 5 ? 'bg-amber-100 text-amber-800' : 'bg-rose-100 text-rose-800'
                  }`}>
                    Level {painLevel} / 10
                  </span>
                </div>

                <div className="flex justify-between gap-1 pt-1">
                  {[
                    { id: 'happy', label: '😊 Great', level: 0 },
                    { id: 'neutral', label: '😐 Okay', level: 2 },
                    { id: 'mild', label: '😣 Mild', level: 4 },
                    { id: 'severe', label: '🤒 Pain', level: 7 },
                  ].map((m) => (
                    <button
                      key={m.id}
                      onClick={() => {
                        setSelectedMood(m.id);
                        setPainLevel(m.level);
                      }}
                      className={`flex-1 py-1.5 text-[10px] font-semibold rounded-xl border transition-all ${
                        selectedMood === m.id
                          ? 'bg-teal-50 border-teal-500 text-teal-800 font-bold'
                          : 'bg-slate-50 border-slate-200 text-slate-600'
                      }`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>

                {/* Body Sensation Zones */}
                <div className="pt-2">
                  <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider block mb-1">
                    Select Areas of Discomfort:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {['Knees', 'Lower Back', 'Chest', 'Arms', 'Feet / Toes'].map((zone) => {
                      const active = painZones.includes(zone);
                      return (
                        <button
                          key={zone}
                          onClick={() => toggleZone(zone)}
                          className={`text-[10px] px-2.5 py-1 rounded-lg border transition-all ${
                            active
                              ? 'bg-amber-100 border-amber-400 text-amber-900 font-bold'
                              : 'bg-white border-slate-200 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {zone} {active && '✓'}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Medication Tracker */}
              <div className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2">
                <div className="text-xs font-bold text-slate-800 flex items-center gap-1.5">
                  <Pill className="w-4 h-4 text-emerald-600" />
                  Prescribed Medication Routine
                </div>
                <div className="space-y-1.5">
                  {Object.entries(medsTaken).map(([med, taken]) => (
                    <button
                      key={med}
                      onClick={() => setMedsTaken(prev => ({ ...prev, [med]: !taken }))}
                      className="w-full flex items-center justify-between p-2 rounded-xl bg-slate-50 border border-slate-100 text-left cursor-pointer hover:bg-slate-100"
                    >
                      <span className="text-[11px] font-medium text-slate-800">{med}</span>
                      <span className={`w-4 h-4 rounded-md flex items-center justify-center text-[10px] text-white ${
                        taken ? 'bg-emerald-600' : 'border border-slate-300 bg-white'
                      }`}>
                        {taken && '✓'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Submit Button */}
              <button
                id="submit-daily-checkin-btn"
                onClick={handleCheckinSubmit}
                className="w-full py-3 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-md shadow-teal-600/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>{isCheckinSubmitted ? 'Saving & Calculating...' : 'Submit Daily Check-In (+50 XP)'}</span>
              </button>
            </div>
          )}

          {/* TAB 3: HEALTH JOURNEY & BIOMARKER INSIGHTS */}
          {activeTab === 'insights' && (
            <div className="space-y-3">
              {/* Early Risk Index Card */}
              <div className="bg-white p-3.5 rounded-2xl border border-teal-200 shadow-xs space-y-2.5">
                <div className="flex justify-between items-center">
                  <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-teal-600" />
                    VOC Crisis Risk Forecast
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[10px] font-extrabold">
                    Low Risk (14%)
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2 text-center pt-1">
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <div className="text-[10px] text-slate-500">Hydration</div>
                    <div className="text-xs font-bold text-cyan-700">84% Optimal</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <div className="text-[10px] text-slate-500">Sleep Rest</div>
                    <div className="text-xs font-bold text-indigo-700">7.6 hrs</div>
                  </div>
                  <div className="bg-slate-50 p-2 rounded-xl border border-slate-100">
                    <div className="text-[10px] text-slate-500">Adherence</div>
                    <div className="text-xs font-bold text-emerald-700">96%</div>
                  </div>
                </div>
              </div>

              {/* Weather & Environmental Trigger Warning */}
              <div className="bg-amber-50 border border-amber-200 p-3 rounded-2xl space-y-1.5 text-amber-950">
                <div className="flex items-center gap-1.5 text-xs font-bold text-amber-900">
                  <ThermometerSnowflake className="w-4 h-4 text-amber-600" />
                  Kampala Evening Weather Alert
                </div>
                <p className="text-[11px] leading-tight text-amber-800">
                  Temperatures forecast to drop from 24°C to 16°C at 8:00 PM. Cold air causes peripheral vasoconstriction in sickle cell.
                </p>
                <div className="text-[10px] font-bold text-amber-900 bg-amber-100/70 px-2 py-1 rounded-md">
                  💡 eMuN Advice: Keep warm sweater ready and drink warm herbal tea.
                </div>
              </div>

              {/* 7-Day Biomarker Mini Chart Simulation */}
              <div className="bg-white p-3 rounded-2xl border border-slate-200 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="font-bold text-slate-800">7-Day Hydration vs Sleep</span>
                  <span className="text-[10px] text-slate-500">Past Week</span>
                </div>
                
                <div className="flex items-end justify-between h-20 pt-2 px-1 gap-1.5">
                  {[
                    { day: 'M', h: 80, s: 70 },
                    { day: 'T', h: 90, s: 85 },
                    { day: 'W', h: 75, s: 60 },
                    { day: 'T', h: 95, s: 90 },
                    { day: 'F', h: 85, s: 80 },
                    { day: 'S', h: 100, s: 95 },
                    { day: 'S', h: 90, s: 85 },
                  ].map((d, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <div className="w-full flex items-end justify-center gap-0.5 h-14">
                        <div 
                          className="w-2 bg-cyan-400 rounded-t-xs"
                          style={{ height: `${d.h}%` }}
                        />
                        <div 
                          className="w-2 bg-indigo-400 rounded-t-xs"
                          style={{ height: `${d.s}%` }}
                        />
                      </div>
                      <span className="text-[9px] font-semibold text-slate-400">{d.day}</span>
                    </div>
                  ))}
                </div>

                <div className="flex justify-center gap-4 text-[9px] text-slate-500 pt-1 border-t border-slate-100">
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-xs bg-cyan-400" /> Hydration (ml)</span>
                  <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-xs bg-indigo-400" /> Sleep (hrs)</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 4: CLINICIAN SUMMARY REPORT */}
          {activeTab === 'summary' && (
            <div className="space-y-3">
              <div className="bg-white p-3.5 rounded-2xl border border-slate-300 shadow-xs space-y-2 text-slate-900">
                <div className="flex justify-between items-start border-b border-slate-200 pb-2">
                  <div>
                    <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Mulago Sickle Cell Clinic</div>
                    <div className="text-xs font-extrabold text-slate-900 font-outfit">Longitudinal Patient Summary</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 text-[9px] font-semibold">
                    30-Day Window
                  </span>
                </div>

                <div className="text-[11px] space-y-1.5 text-slate-700">
                  <div className="flex justify-between py-0.5 border-b border-slate-100">
                    <span className="text-slate-500">Medication Adherence:</span>
                    <span className="font-bold text-emerald-700">96.4% (27/28 Days)</span>
                  </div>
                  <div className="flex justify-between py-0.5 border-b border-slate-100">
                    <span className="text-slate-500">Avg Daily Fluid Intake:</span>
                    <span className="font-bold text-cyan-700">2.45 Liters / Day</span>
                  </div>
                  <div className="flex justify-between py-0.5 border-b border-slate-100">
                    <span className="text-slate-500">Pain Episode Frequency:</span>
                    <span className="font-bold text-amber-700">2 Mild (Resolved at home)</span>
                  </div>
                  <div className="flex justify-between py-0.5">
                    <span className="text-slate-500">Emergency Visits:</span>
                    <span className="font-bold text-emerald-700">0 Admissions</span>
                  </div>
                </div>

                <div className="p-2 bg-slate-50 rounded-xl text-[10px] text-slate-600 border border-slate-200">
                  <strong className="text-slate-800">AI Clinical Note:</strong> Stable baseline maintained. Mild knee stiffness reported during cold weather fluctuations; resolved with oral hydration.
                </div>
              </div>

              <button
                onClick={() => alert("Report downloaded! In the live eMuN app, this exports a verified PDF/FHIR summary for your hematologist or clinic officer.")}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Export PDF for Clinic Visit</span>
              </button>
            </div>
          )}

        </div>

        {/* Bottom Mobile Tab Navigation Bar */}
        <div className="bg-white border-t border-slate-200 grid grid-cols-4 p-1.5 text-slate-600">
          <button
            id="tab-chat-btn"
            onClick={() => setActiveTab('chat')}
            className={`flex flex-col items-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
              activeTab === 'chat' ? 'text-teal-600 bg-teal-50' : 'hover:text-slate-900'
            }`}
          >
            <Sparkles className="w-4 h-4 mb-0.5" />
            <span>AI Doctor</span>
          </button>
          
          <button
            id="tab-checkin-btn"
            onClick={() => setActiveTab('checkin')}
            className={`flex flex-col items-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
              activeTab === 'checkin' ? 'text-teal-600 bg-teal-50' : 'hover:text-slate-900'
            }`}
          >
            <Smile className="w-4 h-4 mb-0.5" />
            <span>Check-in</span>
          </button>

          <button
            id="tab-insights-btn"
            onClick={() => setActiveTab('insights')}
            className={`flex flex-col items-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
              activeTab === 'insights' ? 'text-teal-600 bg-teal-50' : 'hover:text-slate-900'
            }`}
          >
            <TrendingUp className="w-4 h-4 mb-0.5" />
            <span>Biomarkers</span>
          </button>

          <button
            id="tab-summary-btn"
            onClick={() => setActiveTab('summary')}
            className={`flex flex-col items-center py-1.5 rounded-xl text-[10px] font-semibold transition-all ${
              activeTab === 'summary' ? 'text-teal-600 bg-teal-50' : 'hover:text-slate-900'
            }`}
          >
            <Calendar className="w-4 h-4 mb-0.5" />
            <span>Clinic Doc</span>
          </button>
        </div>

      </div>
    </div>
  );
};
