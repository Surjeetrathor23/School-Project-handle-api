const mongoose = require('mongoose');

const classSchema = new mongoose.Schema({
    course:{
        type: String,
        enum: ["BTECH", "BCA", "MBA", "MTECH", "MBA", "BBA"],
        required: true
    },
    semester: {
        type: Number,
        min: 1,
        max: 8,
        required: true
    }
}, {timestamps: true});

// one course + semester only once 
classSchema.index({course: 1, semester: 1 }, {unique: true})
// har course aur semester ka combination sirf ek hi baar database ki andar ho sakta hai 
// matlab duplicate entries allowed nahi hai 

module.exports = mongoose.model("class", classSchema);
