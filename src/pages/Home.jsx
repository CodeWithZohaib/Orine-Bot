import { useState, useEffect } from "react";
import { Menu } from "lucide-react";
import MarsOrb from "../components/home/MarsOrb";
import OrineText from "../components/OrineText";
import ChatInterface from "../components/home/ChatInterface";
import ParticlesBg from "../components/home/ParticlesBg";
import Sidebar from "../components/home/SideBar";

export default function Home() {
  const [showChat, setShowChat] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ✅ STEP 6: Load from localStorage on mount
  const [chats, setChats] = useState(() => {
    const saved = localStorage.getItem("chats");
    return saved ? JSON.parse(saved) : [];
  });
  const [activeChatId, setActiveChatId] = useState(null);

  // ✅ STEP 6: Persist chats to localStorage on every change
  useEffect(() => {
    localStorage.setItem("chats", JSON.stringify(chats));
  }, [chats]);

  const handleCloseChat = () => {
    setShowChat(false);
    setActiveChatId(null);
  };

  // ✅ STEP 1: New chat with messages array
  const handleNewChat = () => {
    const newChat = {
      id: Date.now(),
      title: "New Chat",
      messages: [],
    };
    setChats(prev => [newChat, ...prev]);
    setActiveChatId(newChat.id);
    setShowChat(true);
  };

  // ✅ STEP 1: Delete chat
  const handleDeleteChat = (id) => {
    setChats(prev => prev.filter(chat => chat.id !== id));
    if (activeChatId === id) {
      setActiveChatId(null);
      setShowChat(false);
    }
  };

  // ✅ STEP 1: Select chat
  const handleSelectChat = (id) => {
    setActiveChatId(id);
    setShowChat(true);
  };

  // ✅ STEP 3: Get active chat object
  const activeChat = chats.find(chat => chat.id === activeChatId);

  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <ParticlesBg />

      {/* Hamburger Button */}
      <button
        className="absolute top-4 left-4 z-50 p-2 bg-white/10 hover:bg-white/20 rounded-md"
        onClick={() => setSidebarOpen(!sidebarOpen)}
      >
        <Menu size={24} className="text-white" />
      </button>

      {/* Sidebar */}
      <div
        className={`fixed top-0 left-0 h-full w-64 transform transition-transform duration-300 z-40 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* ✅ STEP 2: Pass correct props */}
        <Sidebar
          chats={chats}
          onNewChat={handleNewChat}
          onDeleteChat={handleDeleteChat}
          onSelectChat={handleSelectChat}
          onClose={() => setSidebarOpen(false)}
        />
      </div>

      {/* Orb & Chat */}
      <div className="flex items-center justify-center h-screen">
        {showChat ? (
          <MarsOrb showChat={showChat} setShowChat={setShowChat}>
            {/* ✅ STEP 3: Pass messages and setChats to ChatInterface */}
            <ChatInterface
              onClose={handleCloseChat}
              messages={activeChat?.messages || []}
              setChats={setChats}
              activeChatId={activeChatId}
            />
          </MarsOrb>
        ) : (
          <MarsOrb
            showChat={showChat}
            setShowChat={() => {
              handleNewChat();
            }}
          />
        )}
      </div>
    </div>
  );
}