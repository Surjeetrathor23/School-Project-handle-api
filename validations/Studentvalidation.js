const joi = require('joi');

// Add student
const addStudentSchema = joi.object({
    name: joi.string().min(2).required(),
    rollNo: joi.string().required(),
    course: joi.string().valid("BTECH", "BCA", "MBA").required(),
    semester: joi.number().min(1).max(8).required(),
    year: joi.number().min(2020).max(2030).required(),
    password: joi.string().min(6).required(),
    email: joi.string().optional()
});

// update student (partial allowed)
const updateStudentValidtion = joi.object({
    name: joi.string().min(2).optional(),
    course: joi.string().valid("BTECH", "BCA", "MBA").optional(),
    semester: joi.number().min(1).max(8).optional(),
    year: joi.number().min(2020).max(2030).optional(),
    password: joi.string().min(6).optional(),
    email: joi.string().optional()
});

module.exports = {addStudentSchema, updateStudentValidtion}