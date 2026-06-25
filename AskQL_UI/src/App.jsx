import { useState, useEffect } from "react";
import PromptForm from "./components/PromptForm";
import SqlResult from "./components/SqlResult";
import { generateSQL, explainSQL } from "./services/api";
import { toast } from "react-toastify";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import HomePage from "./components/HomePage";
import QueryResponse from "./components/QueryResponse";

function App() {

  const handleExplain = async (sql) => {
    try {
      const response = await explainSQL(sql);
      setExplanation(response.sql);
      toast.success("✅ Explanation Generated")
    } catch {
      toast.error("Failed to explain query");
    }
  };

  const [sql, setSql] = useState(
    localStorage.getItem("sql") || ""
  );

  const [explanation, setExplanation] = useState(
    localStorage.getItem("explanation") || ""
  );
  const [loading, setLoading] = useState(false);
  const [recentQueries, setRecentQueries] = useState(
    JSON.parse(localStorage.getItem("recentQueries")) || []
  );

  const handleGenerate = async (prompt) => {
    try {
      setLoading(true);
      setExplanation("");

      const response = await generateSQL(prompt);

      setSql(response.sql);
      setRecentQueries(prev => {
        const updated = [
          prompt,
          ...prev.filter(q => q !== prompt)
        ].slice(0, 10); // keep last 10

        localStorage.setItem(
          "recentQueries",
          JSON.stringify(updated)
        );
        toast.success("✅ SQL Generated Successfully")
        return updated;
      });

    } catch (error) {
      if (!navigator.onLine) {
        toast.error("🌐 No Internet Connection");

      } else if (
        error.code === "ERR_NETWORK" ||
        error.message.includes("Network Error")
      ) {

        toast.error("🚀Unable to connect to Server");

      } else {

        toast.error("❌ Failed to generate SQL");
      }

      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    localStorage.setItem("sql", sql);
  }, [sql]);

  useEffect(() => {
    localStorage.setItem("explanation", explanation);
  }, [explanation]);

  return (
    <div className="h-screen bg-[#0A0A0A] text-white flex overflow-hidden">

      {/* Sidebar */}
      <SideBar setSql={setSql}
        setExplanation={setExplanation}
        recentQueries={recentQueries}
      />

      {/* Main Area */}
      <div className="flex-1 flex flex-col h-screen">
        <Header />

        {/* Scrollable Content */}
        <main
          className="
        flex-1
        overflow-y-auto
        px-8
        pb-22
      "
        >
          {!sql ?
            <HomePage /> :
            <QueryResponse sql={sql}
              explanation={explanation}
              onExplain={handleExplain}
            />}

        </main>

        {/* Fixed Bottom Prompt */}

        <PromptForm
          onGenerate={handleGenerate}
        />
      </div>

    </div>
  );
}

export default App;