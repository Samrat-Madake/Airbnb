const mongoose = require("mongoose");

const initdata = require("./data.js");

const Listing = require("../models/listing.js");
main()
  .then(() => {
    console.log("MongoDB Connected");
  })
  .catch((err) => console.log(err));

async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/airbnb");
}


const initialiseDB = async()=>{
    await Listing.deleteMany({});
    initdata.data = initdata.data.map((obj)=>{
      return {
        ...obj, // Spread Operator to copy all properties of object
        owner : "68e0b9a6a0c46248e66cc40a" // Default Owner ID // sam
      };
    });
    await Listing.insertMany(initdata.data);
    console.log("Basics Data Initialsed");
}

initialiseDB();