import { toast } from "react-toastify";

function SqlResult({ sql, onExplain }) {

  const copySql = () => {

    navigator.clipboard.writeText(sql);
    toast.success("📋 SQL Copied")
  };

  return (

    <div
      className="
      bg-white/5
      backdrop-blur-xl
      border
      border-white/10
      rounded-3xl
      p-6
      shadow-2xl
    "
    >

      <div className="flex justify-between items-center mb-4">

        <h2 className="text-2xl font-bold">
          Generated SQL
        </h2>

        <div className="flex gap-3">

          <button
            onClick={copySql}
            className="
            px-4
            py-2
            rounded-xl
            bg-indigo-600
            hover:bg-indigo-700
            transition
            cursor-pointer
          "
          >
            Copy SQL
          </button>

          <button
            onClick={() => onExplain(sql)}
            className="
            px-4
            py-2
            rounded-xl
            bg-emerald-600
            hover:bg-emerald-700
            transition
            cursor-pointer
          "
          >
            Explain SQL
          </button>

        </div>

      </div>

      <pre
        className="
        bg-[#111111]
        border
        border-zinc-800
        rounded-2xl
        p-6
        text-green-400
        font-mono
        overflow-x-auto
        text-sm
        leading-7
      "
      >
        {sql}
      </pre>

    </div>
  );
}

export default SqlResult;