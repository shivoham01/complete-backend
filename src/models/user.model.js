const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
    email: {
        type: String,
        required: [true, "Email is required for creating a user"],
        trim: true,
        unique: [true, 'Email already exists'],
        lowercase: true,
        match: [/^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/,
            'Please add a valid email address.']
    },
    name: {
        type: String,
        required: [true, "Name is required for creating an account"]
    },
    password: {
        type: String,
        required: [true, "Password is required for creating any accout"],
        minlength: [6, "Password should contain more than 6 character"],
        select: false
    }
}, {
    timestamps: true
});

// Password Hashing
userSchema.pre("save", async function () {
    if(!this.isModified('password')){
        return next()
    }

    const hash = await bcrypt.hash(this.password, 10)
    this.password = hash

    return;
})

// Password Compair
userSchema.methods.comparePassword = async function (password){
    return await bcrypt.compare(password, this.password)
}

const userModel = mongoose.model("user", userSchema);
module.exports = userModel;