const joi = require("joi")

exports.addSubjectValidation = joi.object({
classId: joi.string().required(),
name: joi.string().min(3).required(),
code: joi.string().uppercase().required(),
maxMarks: joi.number().min(50).max(100).optional()
});


exports.updateSubjectValidation = joi.object({
name: joi.string().min(3).required(),
code: joi.string().uppercase().required(),
maxMarks: joi.number().min(50).max(100).optional()
});

