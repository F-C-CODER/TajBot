require("dotenv").config();
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static("public"));


app.post("/ask", async (req, res) => {

    const question = req.body.question.toLowerCase();

    let answer = "";

    if(question.includes("history")){

        answer = "The Taj Mahal was commissioned by Mughal Emperor Shah Jahan in memory of his beloved wife Mumtaz Mahal. Construction began in 1632 and was completed around 1653.";

    } else if(question.includes("shah jahan")){

        answer = "Shah Jahan was the fifth Mughal emperor. He built the Taj Mahal as a symbol of love and remembrance for Mumtaz Mahal.";

    } else if(question.includes("mumtaz")){

        answer = "Mumtaz Mahal was the wife of Shah Jahan. Her death inspired the construction of the Taj Mahal.";

    } else if(question.includes("architecture")){

        answer = "The Taj Mahal combines Persian, Islamic, and Indian architectural styles. Its perfect symmetry and white marble design make it one of the world's most admired monuments.";

    } else if(question.includes("marble")){

        answer = "The Taj Mahal is made primarily of white Makrana marble, which was transported from Rajasthan.";

    } else if(question.includes("minaret")){

        answer = "The Taj Mahal has four minarets surrounding the main mausoleum. They were built slightly outward to protect the tomb during earthquakes.";

    } else if(question.includes("garden")){

        answer = "The gardens follow the Mughal Charbagh layout, symbolizing paradise with pathways, fountains, and water channels.";

    } else if(question.includes("unesco")){

        answer = "The Taj Mahal became a UNESCO World Heritage Site in 1983 and is recognized as a masterpiece of world heritage.";

    } else if(question.includes("where")){

        answer = "The Taj Mahal is located in Agra, Uttar Pradesh, India, on the banks of the Yamuna River.";

    } else if(question.includes("fact")){

        answer = "Interesting fact: The color of the Taj Mahal appears to change throughout the day—pinkish in the morning, white during the day, and golden under moonlight.";

    } else {

        answer = "I am TajGuide AI and specialize in information about the Taj Mahal. Please ask me anything related to its history, architecture, construction, cultural significance, or visitor information.";

    }

    res.json({
        answer: answer
    });

});

app.listen(3000, () => console.log("Running on port 3000"));
