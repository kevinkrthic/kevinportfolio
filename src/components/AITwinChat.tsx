import { useState } from "react";
import { Zap, MessageCircle, Send, X, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const predefinedResponses: Record<string, string> = {
  // Greetings
  hello: "Hey there! 👋 I'm Kevin.I, a B.Tech Information Technology student at Panimalar Engineering College. Great to meet you! Feel free to ask me about my skills, projects, internship, or certifications!",
  hi: "Hi! 👋 Welcome to my portfolio! I'm Kevin.I, currently in my 3rd year of B.Tech IT. What would you like to know about me?",
  hey: "Hey! 👋 I'm Kevin, a passionate web developer and IT student. Ask me anything about my journey!",
  
  // About
  about: "I'm Kevin.I, a 3rd year B.Tech Information Technology student at Panimalar Engineering College, India. I'm passionate about building websites and learning new technologies. I enjoy debugging and fixing errors, and I'm constantly improving my skills!",
  who: "I'm Kevin.I, a B.Tech IT student with a strong interest in web development. I've completed an internship at Tek Pyramid and built projects like MUSIFY. I'm a consistent learner with a growth-oriented mindset!",
  name: "My name is Kevin.I! I'm a 3rd year B.Tech Information Technology student at Panimalar Engineering College in India.",
  
  // Skills
  skills: "My technical stack includes:\n• Programming: Python, JavaScript, HTML, CSS (learning Java)\n• Frontend: React.js, HTML5, CSS3, JavaScript\n• Backend: Node.js, Firebase\n\nMy strengths include consistent learning, strong problem-solving, and adaptability to new technologies!",
  programming: "I'm proficient in Python, JavaScript, HTML, and CSS. Currently, I'm learning Java to expand my skill set!",
  frontend: "For frontend development, I work with React.js, HTML5, CSS3, and JavaScript. I focus on creating responsive and user-friendly interfaces!",
  backend: "On the backend, I use Node.js and Firebase (Backend as a Service). I learned these during my internship at Tek Pyramid!",
  react: "Yes, I work with React.js! I built my MUSIFY project using React along with Firebase. It's one of my favorite technologies for building interactive UIs.",
  python: "I use Python, especially for data science! I completed an NPTEL course on 'Data Science Using Python' with a 76% score.",
  java: "I'm currently learning Java programming to expand my skill set and improve my problem-solving abilities!",
  
  // Projects
  project: "I built MUSIFY - a web application that allows users to upload and listen to music online! It was developed during my internship at Tek Pyramid using HTML, CSS, JavaScript, React.js, Node.js, and Firebase.",
  musify: "MUSIFY is my main project! 🎵 It's a web application for uploading and listening to music online. I built it during my internship at Tek Pyramid using React.js, Node.js, and Firebase. It gave me hands-on experience with real-world web development!",
  
  // Education
  education: "I'm currently a 3rd year B.Tech Information Technology student at Panimalar Engineering College, India. I'm focused on web development and constantly learning new technologies!",
  college: "I study at Panimalar Engineering College, pursuing B.Tech in Information Technology. Currently in my 3rd year!",
  study: "I'm studying B.Tech Information Technology at Panimalar Engineering College. I'm in my 3rd year and passionate about web development!",
  
  // Internship
  internship: "I completed an offline internship at Tek Pyramid (Unit of Test Yantra Software Solutions India Pvt. Ltd.) from Feb 27 - Apr 4, 2025 as a Web Application Development Intern. I learned HTML5, CSS3, JavaScript, React.js, Firebase, and application deployment. This is where I built MUSIFY!",
  experience: "I completed a Web Development internship at Tek Pyramid from February to April 2025. I gained industry exposure, worked on real-world applications, and developed the MUSIFY project. It greatly improved my teamwork and professional skills!",
  work: "My professional experience includes an internship at Tek Pyramid where I worked as a Web Application Development Intern. I developed MUSIFY and learned React.js, Firebase, and deployment practices!",
  tekpyramid: "Tek Pyramid is where I did my offline internship! It's a unit of Test Yantra Software Solutions India Pvt. Ltd. I worked there from Feb 27 - Apr 4, 2025 and built the MUSIFY web application.",
  
  // Certifications
  certifications: "I have several certifications:\n\n1. NPTEL/SWAYAM - Data Science Using Python (76%, 12 weeks)\n2. TCS iON Career Edge - Young Professional\n3. Oracle Data Platform 2025 Certified Foundations Associate\n4. Oracle Cloud Infrastructure 2025 AI Foundations Associate\n5. Oracle Cloud Infrastructure 2025 Developer Professional",
  nptel: "I completed the NPTEL/SWAYAM course on 'Data Science Using Python' with a 76% score! It was a 12-week program from Jul-Oct 2025, offered through Aligarh Muslim University via SWAYAM (Govt. of India).",
  oracle: "I have three Oracle certifications:\n• Oracle Data Platform 2025 Certified Foundations Associate\n• Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate\n• Oracle Cloud Infrastructure 2025 Certified Developer Professional",
  tcs: "I completed the TCS iON Career Edge - Young Professional certification, which covered Communication, Soft Skills, Resume Writing, Interview Skills, and an overview of AI!",
  certificate: "I have multiple certifications including NPTEL Data Science Using Python (76%), TCS iON Career Edge, and three Oracle Cloud certifications in Data Platform, AI Foundations, and Developer Professional!",
  
  // Goals
  goals: "Short-term: Secure a frontend/web development internship and strengthen my Java and full-stack skills.\nLong-term: Become a skilled software engineer and build impactful, user-friendly applications!",
  future: "My goal is to become a skilled software engineer! In the short term, I'm looking for frontend or web development opportunities while strengthening my Java and full-stack skills.",
  career: "I'm aiming to secure a frontend or web development role to start my career. Long-term, I want to become a skilled software engineer building impactful applications!",
  
  // Learning
  learning: "Currently, I'm learning Java programming, improving my problem-solving skills, and working on building more scalable web applications!",
  improving: "I'm constantly working on improving my consistency and workflow optimization. Currently focused on learning Java and building more scalable applications!",
  
  // Contact
  contact: "You can reach out through the contact section below, or connect with me on LinkedIn and GitHub! I'm always open to interesting opportunities and collaborations.",
  hire: "I'd love to connect! I'm open to internships, entry-level positions, and collaboration opportunities. Feel free to reach out through the contact section!",
  opportunity: "I'm actively looking for frontend or web development internships and entry-level roles. I'd be happy to discuss any opportunities - just reach out!",
  
  // Personality
  personality: "I'm passionate about building websites and enjoy learning by doing. I'm adaptable, growth-oriented, and always curious about technology and development!",
  strength: "My strengths include consistent learning, strong problem-solving mindset, enjoying debugging and fixing errors, and being flexible and adaptable to new technologies!",
  
  // Default
  default: "That's a great question! I'm still learning to respond to everything. Feel free to ask about my skills, projects, internship, certifications, education, or career goals!",
};

const getResponse = (input: string): string => {
  const lowered = input.toLowerCase();
  
  // Check for keywords in order of specificity
  const keywords = Object.keys(predefinedResponses).sort((a, b) => b.length - a.length);
  
  for (const key of keywords) {
    if (key !== 'default' && lowered.includes(key)) {
      return predefinedResponses[key];
    }
  }
  
  return predefinedResponses.default;
};

export const AITwinChat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Hey! 👋 I'm Kevin.I's AI Twin - a digital version of Kevin created for this portfolio. Ask me anything about my education, skills, projects, internship, or certifications!",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = input.trim();
    setInput("");
    setMessages((prev) => [...prev, { role: "user", content: userMessage }]);
    setIsTyping(true);

    // Simulate typing delay
    await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 500));

    const response = getResponse(userMessage);
    setMessages((prev) => [...prev, { role: "assistant", content: response }]);
    setIsTyping(false);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Chat Button - Changed to Zap icon for a more dynamic look */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg flex items-center justify-center hover:scale-110 transition-all duration-300 glow-effect ${
          isOpen ? "scale-0" : "scale-100"
        }`}
      >
        <Zap className="h-6 w-6" />
      </button>

      {/* Chat Window */}
      <div
        className={`fixed bottom-6 right-6 z-50 w-[360px] max-w-[calc(100vw-48px)] transition-all duration-300 ${
          isOpen ? "scale-100 opacity-100" : "scale-95 opacity-0 pointer-events-none"
        }`}
      >
        <div className="glass-card rounded-2xl overflow-hidden shadow-2xl">
          {/* Header */}
          <div className="bg-primary p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-primary-foreground/20 flex items-center justify-center">
                <Zap className="h-5 w-5 text-primary-foreground" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-primary-foreground text-sm">Kevin's AI Twin</h4>
                <div className="flex items-center gap-1 text-primary-foreground/80 text-xs">
                  <Sparkles className="h-3 w-3" />
                  <span>Always online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full hover:bg-primary-foreground/20 flex items-center justify-center transition-colors"
            >
              <X className="h-4 w-4 text-primary-foreground" />
            </button>
          </div>

          {/* Messages */}
          <div className="h-80 overflow-y-auto p-4 space-y-4">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`max-w-[80%] rounded-2xl px-4 py-2.5 text-sm whitespace-pre-line ${
                    msg.role === "user"
                      ? "bg-primary text-primary-foreground rounded-br-md"
                      : "bg-secondary text-secondary-foreground rounded-bl-md"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-secondary rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" />
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                    <span className="w-2 h-2 bg-muted-foreground/50 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder="Ask me anything..."
                className="flex-1 bg-secondary rounded-full px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              />
              <Button
                onClick={handleSend}
                disabled={!input.trim() || isTyping}
                size="icon"
                className="rounded-full shrink-0"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
            <p className="text-xs text-muted-foreground text-center mt-2">
              Try: "skills", "internship", "certifications", "goals"
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
