import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Search, Trash2, MessageSquare, LogOut } from "lucide-react";
import { useAuth } from "../AuthContext"; 
import { useNavigate } from "react-router-dom";

const Sidebar = ({ chats, onNewChat, onDeleteChat, onSelectChat, onClose }) => {
  const [searchTerm, setSearchTerm] = useState("");

  const navigate = useNavigate();
  const { logout } = useAuth();

  // ---- LOGOUT LOGIC (EXACT SAME AS YOUR REFERENCE) ----
  const handleLogout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("token");

    logout();
    navigate("/");
  };

  // Filter chats
  const filteredChats = chats.filter(chat =>
    chat.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleNewChat = () => {
    onNewChat();
    if (onClose) onClose();
  };

  const handleDeleteChat = (id) => {
    onDeleteChat(id);
    if (onClose) onClose();
  };

  const handleSelectChat = (id) => {
    onSelectChat(id);
    if (onClose) onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="h-full w-64 text-white flex flex-col relative pt-16"
    >

      {/* Main Glass Container */}
      <div className="absolute top-16 inset-x-0 bottom-0 bg-white/3 backdrop-blur-3xl rounded-3xl border border-white/10 shadow-[0_8px_32px_0_rgba(31,38,135,0.25)]">
        <div className="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/3 rounded-3xl"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col p-6">
        {/* Top Section with Profile */}
        <div className="flex flex-col items-center mb-6">
          <motion.div whileHover={{ scale: 1.05 }} className="mb-4"></motion.div>
          
          <div className="flex items-center justify-between w-full">
            <h1 className="text-xl font-light text-white tracking-wide">Conversations</h1>
            <motion.button
              onClick={handleNewChat}
              className="p-2.5 rounded-2xl bg-white/5 hover:bg-white/10 backdrop-blur-xl border border-white/20 transition-all duration-300"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Plus size={18} className="text-white" />
            </motion.button>
          </div>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <motion.div 
            className="relative"
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.2 }}
          >
            <div className="flex items-center bg-white/5 backdrop-blur-2xl rounded-2xl px-4 py-3 border border-white/20 hover:border-white/30 transition-all duration-300 shadow-[0_4px_16px_0_rgba(31,38,135,0.2)]">
              <Search size={18} className="text-white/60" />
              <input
                type="text"
                placeholder="Search chats..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="flex-1 bg-transparent outline-none px-3 text-sm placeholder-white/40 text-white font-light tracking-wide"
              />
            </div>
          </motion.div>
        </div>

        {/* Chat List */}
        <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
          {filteredChats.length > 0 ? (
            <div className="space-y-2">
              {filteredChats.map((chat, index) => (
                <motion.div
                  key={chat.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.05 }}
                  className="flex items-center justify-between px-4 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 cursor-pointer group transition-all duration-300 border border-white/10 hover:border-white/30 backdrop-blur-xl shadow-[0_4px_16px_0_rgba(31,38,135,0.15)]"
                  whileHover={{ scale: 1.02, x: 4 }}
                  onClick={() => handleSelectChat(chat.id)}
                >
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="p-2 bg-white/5 rounded-xl backdrop-blur-xl border border-white/10 group-hover:bg-white/10 group-hover:border-white/20 transition-all duration-300">
                      <MessageSquare size={16} className="text-white/70" />
                    </div>
                    <p className="truncate text-sm text-neutral-200 font-light tracking-wide group-hover:text-white transition-colors duration-300">
                      {chat.title}
                    </p>
                  </div>
                  <motion.button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteChat(chat.id);
                    }}
                    className="opacity-0 group-hover:opacity-100 text-white/60 hover:text-red-400 transition-all duration-300 p-2 rounded-xl hover:bg-red-500/10 backdrop-blur-xl"
                    whileTap={{ scale: 0.9 }}
                  >
                    <Trash2 size={14} />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          ) : (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center justify-center h-40 text-center bg-white/5 rounded-2xl backdrop-blur-2xl border border-white/20 shadow-[0_4px_16px_0_rgba(31,38,135,0.15)]"
            >
              <div className="p-4 bg-white/5 rounded-2xl backdrop-blur-xl border border-white/10 mb-3">
                <MessageSquare size={28} className="text-white/40" />
              </div>
              <p className="text-sm text-neutral-300 font-light tracking-wide">No conversations yet</p>
            </motion.div>
          )}
        </div>

        {/* ---- LOGOUT BUTTON (UI untouched) ---- */}
        <button
          onClick={handleLogout}
          className="mt-4 w-full flex items-center justify-center gap-2 text-white/80 hover:text-red-400 hover:bg-white/10 transition-all duration-300 py-3 rounded-2xl border border-white/10 backdrop-blur-xl"
        >
          <LogOut size={16} />
          <span className="text-sm">Logout</span>
        </button>

      </div>
    </motion.div>
  );
};

export default Sidebar;
