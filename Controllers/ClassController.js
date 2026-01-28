const Class = require('../Models/Class');
const {addClassSchema , updateClassValidtion } = require("../validations/ClassValidation")

class classController {

    static addclass = async (req, res) => {
        try {
            const { error } = addClassSchema.validate(req.body);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }

            // console.log(req.body)
        
            const { course , semester} = req.body;
            const existingClass = await Class.findOne( { course, semester});
            if(existingClass) {
                return res.status(400).json({ message: "Class already exists" });
            }
          
            const newclass = await Class.create({ course, semester})
            res.status(201).json({ message: "class added successfully", Class: newclass })
        } catch (error) {
            console.error("Error adding class:", error);
            res.status(500).json({ message: "Internal server error" });
        }
    }

    // get all classes
    static getAllClasses = async (req , res) => {
        try{
            const classes = await Class.find().sort({ course: 1 ,  semester: 1});
            res.status(200).json( classes);
        } catch (error) {
            res.status(500).json({ message: "server error"})
        }
    };

    // get single class
    static getClassById = async (req , res) => {
        try{
            const classData = await Class.findById(req.params.id);
            if(!classData) {
                return res.status(404).json({ message: "Class not found" });
            }
            res.status(200).json(classData);
        } catch (error) {
            res.status(500).json({ message: "server error"})
        }
    };

    static updateClass = async (req , res) => {
        try {
            const { error } = updateClassValidtion.validate(req.body);
            if (error) {
                return res.status(400).json({ message: error.details[0].message });
            }

            const { course , semester} = req.body;

            const classData = await Class.findByIdAndUpdate(req.params.id, req.body, { new: true });
            if (!classData) {
                return res.status(404).json({ message: "Class not found" });
            }
           
            if(course) classData.course = course;
            if(semester) classData.semester = semester;
            await classData.save();

            res.status(200).json({ message: "Class updated successfully", Class: classData });

        } catch (error) {

        }
    };

    static deleteClass = async (req , res) => {
        try{
            const classData = await Class.findByIdAndDelete(req.params.id);
            if(!classData) {
                return res.status(404).json({ message: "Class not found" });
            }
            res.status(200).json({ message: "Class deleted successfully" });
        } catch (error) {
            res.status(500).json({ message: "server error"})
        }
    }




}


module.exports = classController