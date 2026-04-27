import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Send } from "lucide-react";
import { chatApi } from "@/api/AxiosInstance";
import { useAuth } from "@/components/AuthContext";
import LoginDialog from "@/components/LoginPromptDialog";

const ChatInterface = ({ onClose, messages: propMessages, setChats, activeChatId }) => {
  const { accessToken } = useAuth();
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [messages, setMessages] = useState(propMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const isTitled = useRef(false); // ✅ tracks if this chat has been titled already

  // ✅ Sync messages when switching chats
  useEffect(() => {
    setMessages(propMessages);
    isTitled.current = propMessages.length > 0; // if chat already has messages, it's already titled
  }, [activeChatId]);

  // ✅ Scroll to bottom on new messages
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!accessToken) {
      setShowLoginDialog(true);
      return;
    }

    if (!input.trim() || isLoading) return;

    const userText = input.trim();

    const userMessage = {
      id: Date.now(),
      text: userText,
      sender: "user",
      timestamp: new Date().toISOString(),
    };

    // ✅ Auto title — only once per chat, using ref (not propMessages)
    if (!isTitled.current) {
      isTitled.current = true;
      setChats(prevChats =>
        prevChats.map(chat =>
          chat.id === activeChatId
            ? { ...chat, title: userText.slice(0, 20) }
            : chat
        )
      );
    }

    // ✅ Add user message to global state
    setChats(prevChats =>
      prevChats.map(chat =>
        chat.id === activeChatId
          ? { ...chat, messages: [...chat.messages, userMessage] }
          : chat
      )
    );

    // ✅ Add user message to local state for instant UI
    setMessages(prev => [...prev, userMessage]);

    setInput("");
    setIsLoading(true);

    try {
      const response = await chatApi.post(
        "/chat",
        { message: userText },
        { headers: { Authorization: `Bearer ${accessToken}` } }
      );

      const botText = response.data.bot || "No response from AI";

      const botMessage = {
        id: Date.now() + 1,
        text: botText,
        sender: "ai",
        agent: response.data?.meta?.used_agent || "AI",
        timestamp: new Date().toISOString(),
      };

      setChats(prevChats =>
        prevChats.map(chat =>
          chat.id === activeChatId
            ? { ...chat, messages: [...chat.messages, botMessage] }
            : chat
        )
      );

      setMessages(prev => [...prev, botMessage]);

    } catch (error) {
      console.error("Error sending message:", error);

      const errorMessage = {
        id: Date.now() + 1,
        text:
          error.response?.data?.error ||
          error.response?.data?.message ||
          "⚠️ Chat failed. Try again.",
        sender: "ai",
        isError: true,
        timestamp: new Date().toISOString(),
      };

      setChats(prevChats =>
        prevChats.map(chat =>
          chat.id === activeChatId
            ? { ...chat, messages: [...chat.messages, errorMessage] }
            : chat
        )
      );

      setMessages(prev => [...prev, errorMessage]);

    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey && !isLoading) {
      e.preventDefault();
      sendMessage();
    }
  };

  return (
    <>
      <LoginDialog
        open={showLoginDialog}
        onClose={() => setShowLoginDialog(false)}
        onLoginSuccess={() => setShowLoginDialog(false)}
      />

      <div className="w-full h-full flex flex-col bg-black/20 backdrop-blur-md text-white rounded-xl relative overflow-hidden">

        {/* Back button */}
        <motion.button
          onClick={onClose}
          className="absolute top-3 left-3 z-30 p-1 bg-white/15 hover:bg-white/25 rounded-full transition-colors border border-white/20"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          <ArrowLeft size={14} className="text-white" />
        </motion.button>

        {/* Header */}
        <div className="text-center pt-10 pb-2 flex-shrink-0">
          <motion.h2
            className="text-xl md:text-2xl font-bold text-white/90"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
Ciao          </motion.h2>
        </div>

        {/* ✅ FIXED: removed h-screen, now uses flex-1 to fill parent properly */}
        <div className="flex flex-col flex-1 min-h-0">

          {/* Message list */}
          <div className="flex-1 min-h-0 overflow-y-auto px-4 md:px-8">
            <div className="space-y-4 py-4">
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[75%] px-4 py-2 rounded-lg break-words text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-gradient-to-r from-white/15 to-white/25 border border-white/30 text-white ml-4 shadow-lg"
                        : msg.isError
                        ? "bg-red-500/20 border border-red-400/30 text-white mr-4"
                        : "bg-white/10 text-white/90 mr-4"
                    } backdrop-blur-sm`}
                  >
                    {msg.text}
                    {msg.agent && msg.sender === "ai" && !msg.isError && (
                      <div className="text-xs text-white/40 mt-1">via {msg.agent}</div>
                    )}
                  </div>
                </motion.div>
              ))}

              {/* Loading dots */}
              {isLoading && (
                <motion.div
                  className="flex justify-start"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <div className="bg-white/10 rounded-lg px-4 py-3">
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 rounded-full bg-white/70 animate-bounce" />
                      <div className="w-2 h-2 rounded-full bg-white/70 animate-bounce" style={{ animationDelay: "0.2s" }} />
                      <div className="w-2 h-2 rounded-full bg-white/70 animate-bounce" style={{ animationDelay: "0.4s" }} />
                    </div>
                  </div>
                </motion.div>
              )}

              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input area */}
          <div className="flex-shrink-0 bg-black/20 backdrop-blur-md border-t border-white/10 px-4 md:px-8 py-3">
            <div className="flex items-end bg-white/10 rounded-xl p-2 backdrop-blur-sm w-full gap-2">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyPress}
                placeholder={isLoading ? "Waiting for response..." : "Type your message..."}
                className="flex-1 bg-transparent outline-none resize-none overflow-hidden text-white placeholder-white/50 text-center px-2 py-1 max-h-32 min-h-[24px] text-sm"
                disabled={isLoading}
                rows={1}
                ref={(textarea) => {
                  if (textarea) {
                    textarea.style.height = "auto";
                    textarea.style.height = Math.min(textarea.scrollHeight, 128) + "px";
                  }
                }}
              />
              <motion.button
                onClick={sendMessage}
                disabled={!input.trim() || isLoading}
                className="flex-shrink-0 p-2 bg-purple-600/80 hover:bg-purple-600 disabled:bg-gray-600/50 disabled:cursor-not-allowed rounded-lg transition-colors duration-200"
                whileHover={{ scale: input.trim() && !isLoading ? 1.05 : 1 }}
                whileTap={{ scale: input.trim() && !isLoading ? 0.95 : 1 }}
              >
                <Send size={16} className="text-white" />
              </motion.button>
            </div>
          </div>

        </div>
      </div>
    </>
  );
};

export default ChatInterface;