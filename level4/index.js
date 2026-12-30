import express from "express"
import "dotenv/config"
import { GoogleGenAI } from "@google/genai"

const app = express()
const port = 5000

app.use(express.json())

const ai = new GoogleGenAI({
    apiKey:process.env.GEMINI_API_KEY
})

app.post("/ai", async(req,res) => {
    const {input} = req.body
    const response = await ai.models.generateContent({
        model:"gemini-helium",
        contents:[
            {role:"system"}
        ]
    })

    return res.status(200).json({"ai":response.text})
})

app.get("/", (req,res) => {
    return res.json({message:"hello from level4"})
})

app.listen(port,() => {
    console.log(`server started on port ${port}`)
})