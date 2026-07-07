import express from 'express';

const router = express.Router();

// POST /api/v1/voice/command
// Simulates processing a transcribed voice command via a RAG pipeline
router.post('/command', async (req, res) => {
  try {
    const { transcript, language } = req.body;
    
    // Simulate RAG Logic: Intent Classification & DB Lookup
    let reply = "I didn't quite catch that. Could you repeat?";
    
    if (transcript && (transcript.toLowerCase().includes("neem oil") || transcript.toLowerCase().includes("treatment"))) {
      reply = "I have logged a Neem Oil treatment for your crop. A reminder has been set for 7 days from now.";
    } else if (transcript && (transcript.toLowerCase().includes("price") || transcript.toLowerCase().includes("marketplace"))) {
      reply = "The current average price for Tomatoes on the marketplace is $450 per ton.";
    }

    res.json({
      intent_detected: "log_treatment",
      response: reply,
      language_detected: language || "en"
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
