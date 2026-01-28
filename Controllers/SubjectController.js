const Subject = require("../Models/subject")
const Class = require("../Models/Class")

const {addSubjectValidation , updateSubjectValidation  } = require("../validations/SubjectValidation")

class subjectController {
   static addSubject = async ( req , res) => {
    try {
        const { error } = addSubjectValidation.validate(req.body);
      if (error) {
        return res.status(400).json({ message: error.details[0].message })
      }

      const {classId, name, code, maxMarks } = req.body;


    //   check class exist
    // const classData = await Class.findById(classId);
    // if(!classData)
    //     return res.status(400).json({ message: "Class not found"})
        
    // create subject
    const subject = await Subject.create({
        class: classId,
        name,
        code,
        maxMarks
    });

    res.status(201).json({
        message: "Subject added successfully"
    })
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "server error"})
        
    }
   }; 

static getAllSubject = async (req, res) => {
  try {
    const subjects = await Subject.find()
      .populate("class", "course semester");

    res.status(200).json(subjects);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};


static  getSubjectById = async (req , res) => {
  try{
    const { id } = req.params

    const subjects = await Subject.findById(id)
    .populate("class", "course semester")

    if(!subjects)
      return res.status(400).json({ message: "subject not found"})

    res.status(200).json({message: "view successful"})
  } catch(error){
    res.status(500).json({ message: "server error"})
  }
};

static getUpdateSubject = async (req , res ) => {
  try{
      const { error } = updateSubjectValidation.validate(req.body);
      if (error) {
        return res.status(400).json({ message: error.details[0].message })
      }
      const { id } = req.params;
      const { name, code, maxMarks } = req.body;

      // find subject
      const subjects = await Subject.findById(id);
      if(!subjects)
        return res.status(400).json({ message: "Subject not found"})

      // update fields
      if(name) subjects.name = name;
      if(code) subjects.code = code;
       if(maxMarks) subjects.maxMarks = maxMarks;

 await Subject.save();

 res.status(200).json({
  message: "Subject update successfully", subjects
 })
  } catch(error){
    if (error.code === 11000) {
      return res.status(400).json({message: "Duplicate Subject code in same class"})
    }
    console.log(error);
    res.status(500).json({ message: "server error"})
  }
};




}

module.exports = subjectController