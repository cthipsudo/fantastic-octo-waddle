const franc = require("franc");
const langs = require("langs");
const colors = require("colors");

const args = process.argv.slice(2);
const phrase = [];

console.log("Detecting language...".rainbow);

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
async function runDelay(interval) {
  for (let i = 0; i < interval; i++) {
    await wait(1000); // Waits 1 second between each loop
    console.log(".");
  }
  return `I got it!`;
}

async function program() {
  const phraseString = phrase.join(" ");
  const langCode = franc(phraseString);
  const language = langs.where("3", langCode) || "";
  let msg = await runDelay(4);
  console.log(msg);
  //console.log(language);
  console.log(
    `It's ${language.name ? language.name + "!" : "not something I understand :("}`,
  );
}

if (args.length === 0) {
  console.log("Please provide me text with a language to guess".yellow);
} else if (args.length <= 2) {
  console.log("Please provide at least 3 words!".red);
} else {
  for (let arg of args) {
    if (arg) {
      phrase.push(arg);
    }
  }
  program();
}
