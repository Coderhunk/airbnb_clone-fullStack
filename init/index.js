const mongoose = require('mongoose');
const initData = require('./data.js');
const Listing = require('../models/listing.js');

// Connect to MongoDB
const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>{
  console.log("Database connected successfully");
}).catch(err=>{
  console.log("Database connection failed");
  console.log(err);
});
async function main() {
  await mongoose.connect(mongo_url);
  console.log("Connected to MongoDB");
}

const initDb = async () => {
    await Listing.deleteMany({});
    await Listing.insertMany(initData.data);
    console.log("Database initialized with sample data");
};

initDb()