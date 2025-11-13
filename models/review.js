const mongoose = require("mongoose");
const { min, max } = require("../schema");
const Schema = mongoose.Schema;


const reviewSchema = new Schema({
  comment: {
    type: String,
    required: true,
    validate: {
      validator: function(v) {
        return /^(?=.*[A-Za-z])[A-Za-z0-9\s.,!?'"()-]+$/.test(v);
      },
      message: props => `${props.value} is not a valid comment!`
    }
  },
  rating: {
    type: Number,
    required: true,
    min: 1,
    max: 5
  },
  date: {
    type: Date,
    default: Date.now
  },
  author: {
    type : Schema.Types.ObjectId,
    ref : "User"
  }
  
});

module.exports = mongoose.model("Review", reviewSchema);