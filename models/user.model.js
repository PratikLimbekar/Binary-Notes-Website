const mongoose = require('mongoose');

const UserSchema = mongoose.Schema(
   { 
        name: {
            type: String,
            required: [true, "Please enter your name"],
        },

        email: {
            type: String,
            required: true
        },
        profile_id: {
            type: String,
            required: false
        }
   },
   {
    timestamps: true,
   }
);

const User = mongoose.model("User", UserSchema);

module.exports = User;