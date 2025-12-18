import express from "express";
import fetch from "node-fetch";

const app = express();
app.use(express.json());

const DEEPSEEK_KEY = process.env.DEEPSEEK_KEY;

app.post("/ask", async (req, res) => {
  const prompt = req.body.prompt;

  const r = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${DEEPSEEK_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "deepseek-chat",
      messages: [{ role: "user", content: prompt }]
    })
  });

  const data = await r.json();
  res.json({ reply: data.choices[0].message.content });
});

app.listen(3000);
