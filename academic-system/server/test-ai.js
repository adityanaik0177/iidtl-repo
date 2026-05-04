require('dotenv').config();
const Groq = require('groq-sdk');

async function testAI() {
  try {
    if (!process.env.GROQ_API_KEY) {
      console.log('Error: GROQ_API_KEY is not defined in .env');
      return;
    }

    console.log('Testing Groq API...');
    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    
    const prompt = `Create a tiny 1-day study schedule for "React Basics". Deadline is tomorrow. 
Respond STRICTLY in the following JSON array format:
[
  {
    "day": "Day 1",
    "task": "Specific task",
    "estimatedHours": 2
  }
]`;

    const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama-3.1-8b-instant',
        temperature: 0.2,
    });

    console.log('Response received from Groq API:');
    console.log(chatCompletion.choices[0]?.message?.content);
    console.log('\n✅ AI Planner is working!');
  } catch (error) {
    console.error('❌ AI Generation Error:', error.message);
  }
}

testAI();
