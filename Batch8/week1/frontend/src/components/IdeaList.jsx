import { useEffect, useState } from "react";
import axios from "axios";
import "./IdeaList.css";

const IdeaList = () => {
  const [ideas, setIdeas] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5273/api/ideas/getIdeas")
      .then((res) => setIdeas(res.data))
      .catch((err) => console.error(err));
  }, []);

  // Function to convert raw text into structured HTML
  const formatAIResponse = (text) => {
    if (!text) return "";

    // Convert **Heading:** into strong + block
    let formatted = text
      .replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") // **bold**
      .replace(/`([^`]+)`/g, "<code>$1</code>") // inline code
      .replace(/```([^`]+)```/gs, "<pre>$1</pre>") // code block
      .replace(/\n\* (.+)/g, "<li>$1</li>"); // simple lists

    // Wrap lists with <ul>
    if (formatted.includes("<li>")) {
      formatted = formatted.replace(/(<li>.*<\/li>)/gs, "<ul>$1</ul>");
    }

    return formatted;
  };

  return (
    <div className="idea-container">
      <h2 className="idea-title">Generated Ideas</h2>
      {ideas.length === 0 ? (
        <p className="no-ideas">No ideas found.</p>
      ) : (
        ideas.map((idea) => (
          <div key={idea._id} className="idea-card">
            <div className="idea-section">
              <strong>Prompt:</strong>
              <p className="idea-text">{idea.prompt}</p>
            </div>
            <div className="idea-section">
              <strong>Response:</strong>
              <div
                className="idea-text"
                dangerouslySetInnerHTML={{
                  __html: formatAIResponse(idea.aiResponse),
                }}
              />
            </div>
            <div className="idea-section">
              <strong>Category:</strong>
              <span className="idea-category">{idea.category}</span>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default IdeaList;
