const app = require('./src/app')
const connectDB = require('./src/db/db')


connectDB(); //calling the function created in db file


app.listen(3000, ()=>{
    console.log("Server is running on port 3000")
})