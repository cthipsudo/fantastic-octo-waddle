const args = process.argv.slice(2);

for (let arg of args) {
  if (arg) {
    console.log(`Hello! ${arg}`);
  }
}
