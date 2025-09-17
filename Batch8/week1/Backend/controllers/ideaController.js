const { GoogleGenerativeAI } = require("@google/generative-ai");
const Idea = require('../models/Idea');


const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

exports.generateIdea = async (req, res) => {
  const { prompt, category } = req.body;

  try {
    
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    
    const result = await model.generateContent(prompt);
    const aiResponse = result.response.text();

    
    const newIdea = await Idea.create({ prompt, aiResponse, category });

    res.status(200).json(newIdea);
  } catch (error) {
    console.error(error);
    
    res.status(500).json({ error: 'AI generation failed', details: error.message });
  }
};

exports.getIdeas = async (req, res) => {
  try {
    const ideas = await Idea.find().sort({ createdAt: -1 });
    res.status(200).json(ideas);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch ideas' });
  }
};
