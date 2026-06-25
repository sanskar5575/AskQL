import { useState } from "react";
import { toast } from "react-toastify";
import { FiArrowDownRight, FiArrowRight } from "react-icons/fi";

function PromptForm({ onGenerate }) {

  const [prompt, setPrompt] = useState("");

  const handleSubmit = (e) => {

    e.preventDefault();

    if (!prompt.trim()) {
      toast.error("Please enter a prompt");
      return;
    }

    onGenerate(prompt);
    setPrompt("");
  };

  return (

    <div
      className="
        fixed
        bottom-0
        left-64
        right-0
        bg-[#0A0A0A]
        border-zinc-800
        p-6
      "
    >

      <form
        onSubmit={handleSubmit}
        className="
    w-full
    max-w-4xl
    mx-auto
    rounded-3xl
    p-3
  "
      >
        <div className="flex items-center gap-3">

          <input
            type="text"
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Ask SQL"
            className="
      bg-[rgb(60,60,60)]
        flex-1
        text-white
        px-4
        py-4
        rounded-4xl
        outline-none
        focus:border-indigo-500
      "
          />

          <button
            type="submit"
            className="
        bg-indigo-600
        hover:bg-indigo-500
        px-4
        py-3
        rounded-4xl
        font-semibold
        transition
        cursor-pointer
        whitespace-nowrap
      "
          >
            <FiArrowRight size={20} />
          </button>

        </div>
      </form>
    </div>

  );
}

export default PromptForm;