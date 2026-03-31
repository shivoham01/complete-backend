const dotenv = require('dotenv').config();
const app = require('./src/app');
const connectToDB = require('./src/config/db')

// Port allocation and Database connection
const port = 3000
connectToDB();

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`)
})