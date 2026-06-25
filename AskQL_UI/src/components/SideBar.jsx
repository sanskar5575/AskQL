import React, { useState } from "react";
import { FiMessageCircle, FiMenu, FiChevronLeft } from "react-icons/fi";

const SideBar = ({ setSql, setExplanation, recentQueries }) => {
  const [isOpen, setIsOpen] = useState(true);

  const handleNewChat = () => {
    setSql("");
    setExplanation("");

    localStorage.removeItem("sql");
    localStorage.removeItem("explanation");
  };

  return (
    <aside
      className={`
        h-screen
        bg-[#111111]
        border-r
        border-zinc-800
        p-4
        flex
        flex-col
        shrink-0
        transition-all
        duration-300
        ${isOpen ? "w-50" : "w-20"}
      `}
    >
      {/* Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="
          mb-6
          p-2
          rounded-lg
          hover:bg-zinc-800
          self-end
          cursor-pointer
        "
      >
        {isOpen ? (
          <FiChevronLeft size={20} />
        ) : (
          <FiMenu size={20} />
        )}
      </button>

      {/* New Chat */}
      <button
        onClick={handleNewChat}
        className="
          flex items-center gap-3
          p-3
          rounded-xl
          hover:bg-zinc-800
          transition
          cursor-pointer
        "
      >
        <FiMessageCircle size={18} />
        {isOpen && <span>New Chat</span>}
      </button>

      <div className="my-6 border-t border-zinc-800"></div>
    </aside>
  );
};

export default SideBar;