const mongoose = require('mongoose');

// "connectDB" is the name of the function
async function connectDB() {
    //await isiliye use kiye hai iska matlab ki, jab tk server database se connect nai krega tab tk wait krna hai
    await mongoose.connect("mongodb+srv://main_user01:f3mfhEq9GUX6dsfw@yt-complete-backend-clu.exoinwr.mongodb.net/halley") //halley is the name of the database, putting the name of the database directly here creates database in the cluster

    console.log("DB is connected")
}


// iss file mei bas logic likhna hai ki kaise kya connect hoga kaise hoga, baaki connect krne ka kaam server file mei hi hoga 
// aur isiliye last me module ko export kr liye
 
module.exports = connectDB;