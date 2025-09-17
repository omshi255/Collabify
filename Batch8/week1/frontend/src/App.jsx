import React from "react";
import IdeaInput from "./components/IdeaInput";
import IdeaList from "./components/IdeaList";
import Navbar from "./components/Navbar/Navbar.jsx";
const App = () => {
  return (
    <div className="container">
      <Navbar />
      <h1>AI Idea Generator</h1>
      <IdeaInput />
      <IdeaList />
    </div>
  );
};

export default App;
