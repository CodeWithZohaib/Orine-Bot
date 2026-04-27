import { useNavigate } from "react-router-dom";

export default function LoginPromptDialog({ open, onClose }) {
  const navigate = useNavigate();

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-lg flex items-center justify-center z-[9999]">
      <div className="bg-white/10 backdrop-blur-xl p-8 rounded-2xl border border-white/20 w-80 text-center">
        <h2 className="text-xl text-white font-light mb-4">Login Required</h2>
        <p className="text-white/70 mb-6">You must sign in to start chatting.</p>

        <button
          className="w-full py-3 bg-white/20 text-white rounded-xl mb-3"
          onClick={() => navigate("/login")}
        >
          Login
        </button>

        <button
          className="w-full py-3 bg-white/10 text-white rounded-xl"
          onClick={() => navigate("/register")}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
