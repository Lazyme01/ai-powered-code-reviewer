import { useState } from "react";
import "prismjs/themes/prism-tomorrow.css";
import Editor from "react-simple-code-editor";
import prism from "prismjs";

/* Prism language support */
import "prismjs/components/prism-clike";
import "prismjs/components/prism-c";
import "prismjs/components/prism-cpp";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-python";
import "prismjs/components/prism-java";

import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";
import axios from "axios";
import "./App.css";

function App() {
  const [code, setCode] = useState(`function sum(a, b) {
  return a + b;
}`);

  const [review, setReview] = useState("");
  const [language, setLanguage] = useState("auto");

  async function reviewCode() {
    try {
      const response = await axios.post(
    `${import.meta.env.VITE_API_URL}/ai/get-review`,
    { code, language }
  );


      setReview(response.data.review);
    } catch (error) {
      console.error("Error reviewing code:", error);
      setReview("AI service temporarily unavailable.");
    }
  }

  //  Safe Highlight Logic
  const getHighlightLanguage = () => {
    if (language === "auto") return prism.languages.javascript;
    return prism.languages[language] || prism.languages.javascript;
  };

  return (
    <main>
      <div className="left">
        {/* Hybrid Dropdown */}
        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{
            marginBottom: "10px",
            padding: "8px",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          <option value="auto">Auto Detect</option>
          <option value="javascript">JavaScript</option>
          <option value="cpp">C++</option>
          <option value="python">Python</option>
          <option value="java">Java</option>
        </select>

        {/* Code Editor */}
        <div className="code">
          <Editor
            value={code}
            onValueChange={setCode}
            highlight={(code) => {
              try {
                return prism.highlight(
                  code,
                  getHighlightLanguage(),
                  language === "auto" ? "javascript" : language
                );
              } catch {
                return code;
              }
            }}
            padding={10}
            style={{
              fontFamily: '"Fira Code", monospace',
              fontSize: 16,
              height: "100%",
              width: "100%",
            }}
          />
        </div>

        {/* Review Button */}
        <div onClick={reviewCode} className="review">
          Review
        </div>
      </div>

      {/* Review Output */}
      <div className="right">
        <Markdown rehypePlugins={[rehypeHighlight]}>
          {review}
        </Markdown>
      </div>
    </main>
  );
}

export default App;
