import * as dotenv from "dotenv";
dotenv.config();
console.log("TOKEN:", process.env.BOT_TOKEN ? "FOUND" : "NOT FOUND");
setTimeout(() => {
    console.log("Done waiting");
}, 5000);
