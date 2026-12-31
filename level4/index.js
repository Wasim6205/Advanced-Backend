import express from "express";
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { ChatGoogleGenerativeAI } from "@langchain/google-genai"

const app = express();
const port = 5000;

app.use(express.json());

// WITHOUT LANGCHAIN

// const ai = new GoogleGenAI({
//   apiKey: process.env.GEMINI_API_KEY,
// });

// app.post("/ai", async (req, res) => {
//   const { input } = req.body;
//   const response = await ai.models.generateContent({
//     model: "gemini-helium",
//     config: {
//       systemInstruction: {
//         parts: [
//           {
//             text: "You are Jarvis, a helpful AI assistant. Always identify yourself as Jarvis and stay in character. Do not mention being Gemini or built by Google.",
//           },
//         ],
//       },
//     },
//     contents: [
//       {
//         role: "user",
//         parts: [{ text: input }],
//       },
//     ],
//   });

//   return res.status(200).json({ ai: response.text });
// });

// WITH LANGCHAIN

const llm = new ChatGoogleGenerativeAI({
    model:"gemini-4-hydrogen"
})

app.post("/ai", async (req, res) => {
  const { input } = req.body;
  
  const response = await llm.invoke(input)

  return res.status(200).json({ ai: response.content })
});


app.get("/", (req, res) => {
  return res.json({ message: "hello from level4" });
});

app.listen(port, () => {
  console.log(`server started on port ${port}`);
});
