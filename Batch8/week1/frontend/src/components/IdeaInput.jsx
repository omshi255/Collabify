// import { useState } from "react";
// import axios from "axios";
// import './input.css'
// const IdeaInput = () => {
//   const [prompt, setPrompt] = useState("");
//   const [category, setCategory] = useState("");

//   const handleSubmit = async (e) => {

import { useState } from "react";
import axios from "axios";
import './input.css';

const IdeaInput = () => {
  const [prompt, setPrompt] = useState("");
  const [category, setCategory] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!prompt) return;

    await axios.post("http://localhost:5273/api/ideas/generateIdea", {
      prompt,
      category,
    });
    setPrompt("");
    setCategory("");
  };

  return (
    <div className="formContainer">    <form className="idea-form" onSubmit={handleSubmit}>
      <h2 className="idea-title">💡 Generate a New Idea</h2>
      
      <input
        className="idea-input"
        value={prompt}
        onChange={(e) => setPrompt(e.target.value)}
        placeholder="Enter your idea prompt"
      />
      
      <input
        className="idea-input"
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        placeholder="Enter category"
      />
      
      <button className="idea-button" type="submit">Generate</button>
    </form>
    </div>

  );
};

export default IdeaInput;
