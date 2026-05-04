const Groq = require('groq-sdk');

exports.generateStudyPlan = async (req, res) => {
  try {
    const { topic, deadline } = req.body;

    if (!topic || !deadline) {
      return res.status(400).json({ success: false, message: 'Topic and deadline are required.' });
    }

    if (!process.env.GROQ_API_KEY) {
      return res.status(500).json({ success: false, message: 'GROQ_API_KEY is not configured on the server.' });
    }

    const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });
    
    const prompt = `
You are an expert academic planner. 
Create a step-by-step daily study schedule for the following topic: "${topic}".
The deadline is: ${deadline}.
Today's date is: ${new Date().toISOString().split('T')[0]}.

Calculate the number of days between today and the deadline, and distribute the work accordingly. 
If the deadline is very close, make it intensive. If it's far, pace it out.

Respond STRICTLY in the following JSON array format. Do not include markdown formatting or backticks.
[
  {
    "day": "Day 1 (YYYY-MM-DD)",
    "task": "Specific task description",
    "estimatedHours": 2
  }
]
`;

    const chatCompletion = await groq.chat.completions.create({
        messages: [{ role: 'user', content: prompt }],
        model: 'llama-3.1-8b-instant',
        temperature: 0.2,
    });

    const text = chatCompletion.choices[0]?.message?.content || '';
    
    // Extract JSON array using regex in case the model adds conversational text
    const jsonMatch = text.match(/\[[\s\S]*\]/);
    if (!jsonMatch) {
      throw new Error('Failed to parse AI response into a valid schedule.');
    }
    
    const plan = JSON.parse(jsonMatch[0]);

    res.status(200).json({ success: true, plan });

  } catch (error) {
    console.error('AI Generation Error:', error);
    let errorMsg = 'Failed to generate plan.';
    
    if (error.message) {
      errorMsg = error.message;
    }

    if (errorMsg.includes('429')) {
       errorMsg = 'The AI service is currently experiencing high demand. Please try again in a few seconds.';
    }

    res.status(500).json({ success: false, message: errorMsg });
  }
};
