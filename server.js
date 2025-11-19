import express from "express"
const app = express()

app.use(express.json())

app.post("/api/transform", (req,res) =>{
    const {sentence} = req.body

    if(!sentence) {
        res.status(400)
        res.send("Missing sentence")
    }
    
    if (typeof(sentence)!== "string"){
        res.status(400)
        res.send("Invalid sentence")
    }


    const inputWords = sentence.trim().split(/\s+/)
    const length = inputWords.length

    const lowercaseWord = inputWords.map(word=> word.toLowerCase())
    const uniqueLowercaseWords = [...new Set(lowercaseWord)]

    const reversedSentence =  inputWords.reverse().join(" ");

    res.send({
        "word_count": length,
        "unique_words": uniqueLowercaseWords,
        "reversed_sentence": reversedSentence
    })


})

const port=3000
app.listen(port,()=> console.log(`Server running on port ${port}`))