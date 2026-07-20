import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Bot, X, Send, Sparkles, MessageCircle } from 'lucide-react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Flavours from './pages/Flavours';
import Specials from './pages/Specials';
import Points from './pages/Points';

const App = () => {
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'bot', text: "Hello! Welcome to Krish Bistro. How can I assist you with your culinary journey today?" }
  ]);
  const [inputVal, setInputVal] = useState('');

  // Handle chatbot messages
  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputVal.trim()) return;

    const userMsg = inputVal.trim();
    setChatMessages(prev => [...prev, { sender: 'user', text: userMsg }]);
    setInputVal('');

    // Simulate bot response
    setTimeout(() => {
      let botResponse = "I'm delighted to help! You can check our seasonal menu on the Flavors page, or look at the Specials page to book the Chef's Tasting Grand Menu.";
      
      const query = userMsg.toLowerCase();
      if (query.includes('hour') || query.includes('time') || query.includes('open')) {
        botResponse = "We are open Mon-Thu from 11:00 AM to 10:00 PM, and Fri-Sun from 11:00 AM to 11:30 PM. We look forward to serving you!";
      } else if (query.includes('reserve') || query.includes('book') || query.includes('table')) {
        botResponse = "To book a table, you can head to our Specials page to book the Grand Menu, or submit an inquiry on the Flavors page for Private Dining.";
      } else if (query.includes('menu') || query.includes('dish') || query.includes('eat')) {
        botResponse = "Our signature dishes include the Truffle Mushroom Risotto ($24.00), Saffron Butter Chicken ($28.50), and Seared Atlantic Salmon ($32.00). View them all under the Flavors tab!";
      } else if (query.includes('location') || query.includes('address') || query.includes('where')) {
        botResponse = "We are located at 742 Evergreen Terrace, Culinary District, Ste. 100, Mumbai. There is a map available at the bottom of our Home page!";
      }

      setChatMessages(prev => [...prev, { sender: 'bot', text: botResponse }]);
    }, 800);
  };

  return (
    <Router>
      <div className="flex flex-col min-h-screen bg-cream selection:bg-burgundy selection:text-white">
        
        {/* Navbar */}
        <Navbar />

        {/* Main Content Area */}
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/flavours" element={<Flavours />} />
            <Route path="/specials" element={<Specials />} />
            <Route path="/points" element={<Points />} />
            {/* Fallback route */}
            <Route path="*" element={<Home />} />
          </Routes>
        </main>

        {/* Footer */}
        <Footer />

        {/* Floating Chatbot Assistant (pictured in bottom right corner) */}
        <div className="fixed bottom-6 right-6 z-50">
          {chatOpen ? (
            <div className="bg-[#FDF8F7] w-80 sm:w-96 h-[450px] rounded-3xl shadow-2xl border border-burgundy/15 overflow-hidden flex flex-col animate-fade-in">
              {/* Chat Header */}
              <div className="bg-burgundy text-white p-4 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-accent-gold" />
                  <div>
                    <h4 className="font-serif font-bold text-sm">Bistro Assistant</h4>
                    <span className="text-[10px] text-white/70">Online &bull; Powered by AI</span>
                  </div>
                </div>
                <button
                  onClick={() => setChatOpen(false)}
                  className="p-1 hover:bg-white/10 rounded-full transition-colors cursor-pointer"
                  aria-label="Close chat"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Chat Messages */}
              <div className="flex-1 p-4 overflow-y-auto space-y-3.5 text-xs">
                {chatMessages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                  >
                    <div
                      className={`max-w-[75%] rounded-2xl px-3.5 py-2.5 shadow-sm leading-relaxed ${
                        msg.sender === 'user'
                          ? 'bg-burgundy text-white rounded-tr-none'
                          : 'bg-rose-light text-[#3F3335] rounded-tl-none border border-burgundy/5'
                      }`}
                    >
                      {msg.text}
                    </div>
                  </div>
                ))}
              </div>

              {/* Chat Input */}
              <form onSubmit={handleSendMessage} className="p-3 border-t border-burgundy/10 bg-white flex gap-2">
                <input
                  type="text"
                  value={inputVal}
                  onChange={(e) => setInputVal(e.target.value)}
                  placeholder="Ask about menu, hours, reservations..."
                  className="flex-1 px-4 py-2 text-xs rounded-full border border-burgundy/10 focus:outline-none focus:ring-1 focus:ring-burgundy focus:border-burgundy"
                />
                <button
                  type="submit"
                  className="p-2 bg-burgundy hover:bg-burgundy-dark text-white rounded-full transition-colors cursor-pointer"
                  aria-label="Send message"
                >
                  <Send className="h-4.5 w-4.5" />
                </button>
              </form>
            </div>
          ) : (
            <button
              onClick={() => setChatOpen(true)}
              className="w-14 h-14 bg-white hover:bg-[#FDF8F7] text-burgundy rounded-full flex items-center justify-center shadow-lg border border-burgundy/10 hover:border-burgundy/30 transform hover:scale-108 active:scale-95 transition-all duration-300 cursor-pointer group"
              aria-label="Open Bistro Assistant"
            >
              <Bot className="h-6 w-6 group-hover:rotate-6 transition-transform" />
              {/* Pulse notification badge */}
              <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-burgundy opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-burgundy border-2 border-white"></span>
              </span>
            </button>
          )}
        </div>

      </div>
    </Router>
  );
};

export default App;
