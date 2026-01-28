const student = require('../Models/Student')
const user = require('../Models/User')
const bcrypt = require('bcrypt')


const { addStudentSchema, updateStudentValidtion } = require("../validations/Studentvalidation");
const User = require('../Models/User');

class studentcontroller {


  static addstudent = async (req, res) => {

    try {

      const { error } = addStudentSchema.validate(req.body);
      if (error) {
        return res.status(400).json({ message: error.details[0].message })
      }
      const { name, email, password, rollNo, course, semester, year } = req.body;

      // check if roll no already exists
      const exist = await student.findOne({ rollNo });
      if (exist) {
        return res.status(400).json({ message: "Roll number already exists" });
      }

      // hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // generate email if not provided
      const studentEmail = email || `${rollNo}@college.com`;

      // create user
      const newUser = await user.create({
        name,
        email: studentEmail,
        password: hashedPassword
      });

      // create student
      await student.create({
        user: newUser._id,
        rollNo,
        course,
        semester,

        year
      });

      res.status(201).json({ message: "Student added successfully" });

    } catch (error) {
      console.log(error);

      if (error.code === 11000 && error.keyPattern?.email) {
        return res.status(400).json({ message: "Email already exists" });
      }

      res.status(500).json({ message: "Server error" });
    }
  };

  // Get All students
  static getAllstudent = async (req, res) => {
    try {
      const students = await student.find()
        .populate("user", "name email role");

      res.status(200).json(students);
    } catch (error) {
      console.log("Student Fetch Error:", error);
      res.status(500).json({ message: "server error", error: error.message });
    }
  };

  static getstudentById = async (req, res) => {
    try {
      const { id } = req.params;
      // console.log(id)

      const students = await student.findById(id)
        .populate("user", "name email");

      if (!students)
        return res.status(400).json({ message: "student not found " })

      res.status(200).json({ students })
    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "server error" })
    }
  };

  static updateStudent = async (req, res) => {
    try {
      if (!req.body) {
        return res.status(400).json({ message: "Request body missing" });
      }

      const { id } = req.params;
      const { name, email, rollNo, course, semester, year, password } = req.body;

      // find student FIRST
      const students = await student.findById(id);
      if (!students) {
        return res.status(400).json({ message: "Student not found" });
      }

      // find linked user
      const user = await User.findById(students.user);
      // console.log(user)
      if (!user) {
        return res.status(400).json({ message: "User not found" });
      }

      // update user
      if (name) user.name = name;
      if (email && email !== user.email) {
        const existEmail = await User.findOne({ email });
        if (existEmail) {
          return res.status(400).json({ message: "Email already exists" });
        }
        user.email = email;
      }

      if (password) {
        user.password = await bcrypt.hash(password, 10);
      }
      await user.save();

      // update student
      if (course) student.course = course;
      if (semester) student.semester = semester;
      if (year) student.year = year;
      if (rollNo) student.rollNo = rollNo;

      await students.save();

      res.status(200).json({
        message: "Student updated successfully",
        students
      });

    } catch (error) {
      console.log(error);
      res.status(500).json({ message: "Server error", error: error.message });
    }
  };

  static deleteStudent = async (req, res) => {
  try {
    const { id } = req.params;

    // find student
    const students = await student.findById(id);
    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // delete linked user
    if (students.user) {
      await User.findByIdAndDelete(students.user);
    }

    // delete student
    await student.findByIdAndDelete(id);
    res.status(200).json({
      message: "Student deleted successfully"
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Server error",
      error: error.message
    });
  }
};






}
module.exports = studentcontroller


