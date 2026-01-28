const express = require('express')
const app = express()
const dotenv = require('dotenv');
const conntectDB = require('./DB/ConnectDB');
const web = require('./Routes/Web');
const cookieParser = require('cookie-parser');
const cors = require("cors")

dotenv.config();
conntectDB()
app.use(express.json())
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));


//  cors fix (cookie jwt ke liye )
app.use( 
cors({
  origin: "http://localhost:5173",
  credentials: true
})
)




app.use('/api',web)

app.listen(process.env.PORT, () => {
  console.log(`started on port ${process.env.PORT}`)
})