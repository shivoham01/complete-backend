const dotenv = require('dotenv').config();
const app = require('./src/app');
const connectToDB = require('./src/config/db')

const port = 'http://localhost:3000'
connectToDB();

app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.listen(port, () => {
  console.log(`Server is listening on port ${port}`)
})