import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, Check, Copy, ExternalLink } from 'lucide-react';

const SHARE_TEMPLATES = [
  "Just secured my seat at Elite Premiere—an exclusive experience awaits. Join me on [Date].",
  "I'm in. Elite Premiere event confirmed for [Date]. The countdown begins.",
  "Reserved my spot for the upcoming Elite Premiere. See you there."
];

export default function SocialShare({ booking, anonymizeOptions, setAnonymizeOptions }) {
  const [selectedTemplate, setSelectedTemplate] = useState(0);
  const [copied, setCopied] = useState(false);
  const [shareText, setShareText] = useState(
    SHARE_TEMPLATES[0].replace('[Date]', new Date(booking.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }))
  );

  const handleTemplateChange = (idx) => {
    setSelectedTemplate(idx);
    setShareText(
      SHARE_TEMPLATES[idx].replace('[Date]', new Date(booking.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric' }))
    );
  };

  const shareUrl = `https://elitepremiere.app/share/${booking.id}`; // mock URL for Open Graph

  const handleCopy = () => {
    navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Mock social share window openings
  const shareToPlatform = (platform) => {
    const text = encodeURIComponent(shareText);
    const url = encodeURIComponent(shareUrl);
    
    let shareLink = '';
    if (platform === 'twitter') shareLink = `https://twitter.com/intent/tweet?text=${text}&url=${url}`;
    if (platform === 'linkedin') shareLink = `https://www.linkedin.com/sharing/share-offsite/?url=${url}`;
    // Instagram normally requires native app sharing for images/stories. We mock it here.
    if (platform === 'instagram') return alert('In a real environment, this would trigger the Web Share API for Instagram Stories.');

    window.open(shareLink, '_blank', 'width=600,height=400');
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.6, duration: 0.8 }}
      className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/10 mt-8 relative overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-64 h-64 bg-violet-neon/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="flex items-center gap-3 mb-6">
        <Share2 className="text-gold-400 w-6 h-6" />
        <h3 className="font-serif text-2xl text-white">Share Your Elite Experience</h3>
      </div>

      <div className="flex flex-col xl:flex-row gap-8">
        
        {/* Left: Message Customization */}
        <div className="flex-1 space-y-6">
          
          <div>
            <label className="block text-xs text-gray-400 uppercase tracking-widest mb-3">Select Message</label>
            <div className="flex gap-2 overflow-x-auto pb-2 custom-scrollbar">
              {SHARE_TEMPLATES.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => handleTemplateChange(idx)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-all text-sm
                    ${selectedTemplate === idx ? 'bg-gold-500 border-gold-400 text-midnight-900 font-bold' : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
            <textarea
              className="w-full mt-3 bg-midnight-900/50 border border-white/10 rounded-xl p-4 text-white resize-none focus:outline-none focus:border-gold-400/50 transition-colors"
              rows={3}
              value={shareText}
              onChange={(e) => setShareText(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
             <button
               onClick={() => shareToPlatform('twitter')}
               className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-[#1DA1F2]/20 border border-white/10 hover:border-[#1DA1F2]/50 text-white transition-all group"
             >
               <ExternalLink className="w-5 h-5 group-hover:text-[#1DA1F2] transition-colors" />
               <span className="hidden sm:inline">X / Twitter</span>
             </button>
             <button
               onClick={() => shareToPlatform('linkedin')}
               className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-[#0A66C2]/20 border border-white/10 hover:border-[#0A66C2]/50 text-white transition-all group"
             >
               <ExternalLink className="w-5 h-5 group-hover:text-[#0A66C2] transition-colors" />
               <span className="hidden sm:inline">LinkedIn</span>
             </button>
             <button
               onClick={() => shareToPlatform('instagram')}
               className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 hover:bg-[#E1306C]/20 border border-white/10 hover:border-[#E1306C]/50 text-white transition-all group"
             >
               <ExternalLink className="w-5 h-5 group-hover:text-[#E1306C] transition-colors" />
               <span className="hidden sm:inline">Instagram</span>
             </button>
             <button 
               onClick={handleCopy}
               className="w-12 h-12 flex items-center justify-center rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors shrink-0"
               title="Copy to clipboard"
             >
               {copied ? <Check className="w-5 h-5 text-green-400" /> : <Copy className="w-5 h-5 text-gray-400" />}
             </button>
          </div>

        </div>

        {/* Right: Anonymization & Rewards */}
        <div className="flex-1 flex flex-col gap-6 justify-center border-t xl:border-t-0 xl:border-l border-white/10 pt-6 xl:pt-0 xl:pl-8">
          
          <div className="bg-gradient-to-r from-gold-500/10 to-transparent p-4 rounded-xl border border-gold-400/20">
            <h4 className="flex items-center gap-2 text-gold-400 font-serif text-lg mb-2">
              <SparklesIcon className="w-5 h-5" />
              Share & Earn Rewards
            </h4>
            <p className="text-sm text-gray-300">
              When a friend books through your shared link, you'll instantly receive a <span className="font-bold text-white">15% discount code</span> for your next premium event.
            </p>
          </div>

          <div>
             <h5 className="text-xs text-gray-400 uppercase tracking-widest mb-4">Privacy Options</h5>
             <div className="space-y-3">
               <label className="flex items-center gap-3 cursor-pointer group">
                 <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${anonymizeOptions.hideRef ? 'bg-gold-500 border-gold-400' : 'bg-transparent border-gray-600 group-hover:border-white/50'}`}>
                   {anonymizeOptions.hideRef && <Check className="w-3 h-3 text-midnight-900" strokeWidth={3} />}
                 </div>
                 <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Hide Booking Reference</span>
                 <input type="checkbox" className="hidden" checked={anonymizeOptions.hideRef} onChange={(e) => setAnonymizeOptions(p => ({...p, hideRef: e.target.checked}))} />
               </label>
               
               <label className="flex items-center gap-3 cursor-pointer group">
                 <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${anonymizeOptions.hideSeats ? 'bg-gold-500 border-gold-400' : 'bg-transparent border-gray-600 group-hover:border-white/50'}`}>
                   {anonymizeOptions.hideSeats && <Check className="w-3 h-3 text-midnight-900" strokeWidth={3} />}
                 </div>
                 <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Anonymize Exact Seats</span>
                 <input type="checkbox" className="hidden" checked={anonymizeOptions.hideSeats} onChange={(e) => setAnonymizeOptions(p => ({...p, hideSeats: e.target.checked}))} />
               </label>
               
               <label className="flex items-center gap-3 cursor-pointer group">
                 <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${anonymizeOptions.hidePrice ? 'bg-gold-500 border-gold-400' : 'bg-transparent border-gray-600 group-hover:border-white/50'}`}>
                   {anonymizeOptions.hidePrice && <Check className="w-3 h-3 text-midnight-900" strokeWidth={3} />}
                 </div>
                 <span className="text-sm text-gray-300 group-hover:text-white transition-colors">Hide Total Price</span>
                 <input type="checkbox" className="hidden" checked={anonymizeOptions.hidePrice} onChange={(e) => setAnonymizeOptions(p => ({...p, hidePrice: e.target.checked}))} />
               </label>
             </div>
          </div>

        </div>
      </div>
    </motion.div>
  );
}

function SparklesIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </svg>
  );
}
