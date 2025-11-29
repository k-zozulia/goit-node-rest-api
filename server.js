import app from "./app.js";

console.log("APP:", app);


const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

console.log("APP:", app);