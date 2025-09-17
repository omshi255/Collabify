require("dotenv").config();
const fetch = require("node-fetch"); 

const API_KEY = process.env.GEMINI_API_KEY;

const listModels = async () => {
  const url = `https://generativelanguage.googleapis.com/v1/models?key=${API_KEY}`;

  const response = await fetch(url, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok) {
    const errText = await response.text();
    throw new Error(`HTTP error! ${response.status} - ${errText}`);
  }

  const data = await response.json();
  console.log(JSON.stringify(data, null, 2));
};

listModels();
