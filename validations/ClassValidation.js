const joi = require('joi');

// Add student
const addClassSchema = joi.object({
  
    course: joi.string().valid("BTECH", "BCA", "MBA").required(),
    semester: joi.number().min(1).max(8).required(),
   
});

// update student (partial allowed)
const updateClassValidtion = joi.object({
    
    course: joi.string().valid("BTECH", "BCA", "MBA").optional(),
    semester: joi.number().min(1).max(8).optional(),
   
});

module.exports = {addClassSchema, updateClassValidtion}