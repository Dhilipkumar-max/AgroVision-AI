import express from 'express';
import sqliteDb from '../config/sqliteDb.js';

const router = express.Router();

// GET /api/v1/chat/:farmId
// Retrieve chat history for a specific farm
router.get('/:farmId', (req, res) => {
  const { farmId } = req.params;
  
  sqliteDb.all(
    `SELECT * FROM chat_messages WHERE farm_id = ? ORDER BY timestamp ASC`,
    [farmId],
    (err, rows) => {
      if (err) {
        return res.status(500).json({ message: err.message });
      }
      res.json(rows);
    }
  );
});

// POST /api/v1/chat
// Save a new chat message and generate a simple AI reply
router.post('/', (req, res) => {
  const { farmId, message, sender } = req.body;
  
  if (!farmId || !message || !sender) {
    return res.status(400).json({ message: 'farmId, message, and sender are required' });
  }

  // Save the user's message
  sqliteDb.run(
    `INSERT INTO chat_messages (farm_id, sender, message) VALUES (?, ?, ?)`,
    [farmId, sender, message],
    function (err) {
      if (err) {
        return res.status(500).json({ message: err.message });
      }

      // Generate a mock AI response (in a real app, you would call an LLM here)
      const aiReply = generateMockAiResponse(message);
      
      // Save AI reply
      sqliteDb.run(
        `INSERT INTO chat_messages (farm_id, sender, message) VALUES (?, ?, ?)`,
        [farmId, 'AI', aiReply],
        function (err2) {
          if (err2) {
             return res.status(500).json({ message: err2.message });
          }
          
          res.status(201).json({
            userMessage: { id: this.lastID - 1, farm_id: farmId, sender, message },
            aiMessage: { id: this.lastID, farm_id: farmId, sender: 'AI', message: aiReply }
          });
        }
      );
    }
  );
});

function generateMockAiResponse(userMessage) {
  const lowerMsg = userMessage.toLowerCase();
  if (lowerMsg.includes('water') || lowerMsg.includes('irrigation')) {
    return "Based on the recent soil moisture readings, irrigation is recommended in the next 24 hours.";
  } else if (lowerMsg.includes('disease') || lowerMsg.includes('health')) {
    return "The crop health looks stable. No significant signs of disease detected in the latest satellite imagery.";
  } else if (lowerMsg.includes('harvest') || lowerMsg.includes('yield')) {
    return "Harvest window is approaching in approximately 3 weeks. Estimated yield is looking promising.";
  }
  return "I'm AgroVision AI. I can help you monitor this farm's health, water needs, and crop status. How can I assist you further?";
}

export default router;
