const express = require('express');
const AuthController = require('../Controllers/Authcontroller');
const authmiddlewere = require('../Middlewere/authmiddlewere');
const studentcontroller = require('../Controllers/StudentController');
const classController = require('../Controllers/ClassController');
const subjectController = require('../Controllers/SubjectController');


const router = express.Router()

// auth controller
router.post('/register',AuthController.register)
router.post('/login',AuthController.login)
router.post('/logout',AuthController.logout)
router.post('/changepssword',authmiddlewere,AuthController.changepassword)
router .get('/profile',authmiddlewere,AuthController.profile)



// student controller
router.post('/addstudent',authmiddlewere,studentcontroller.addstudent)
router.get('/getallstudent',authmiddlewere,studentcontroller.getAllstudent);
router.get('/viewstudent/:id', authmiddlewere,studentcontroller.getstudentById);
router.put('/updatestudent/:id', authmiddlewere,studentcontroller.updateStudent);
router.delete('/deletestudent/:id', authmiddlewere,studentcontroller.deleteStudent);



// class controller
router.post('/addclass',authmiddlewere,classController.addclass)
router.get('/getallclass',authmiddlewere,classController.getAllClasses)
router.get('/getclass/:id',authmiddlewere,classController.getClassById)
router.put('/updateclass/:id',authmiddlewere,classController.updateClass)
router.delete('/deleteclass/:id',authmiddlewere,classController.deleteClass)



// add only subject add
router.post("/addsubject",authmiddlewere,subjectController.addSubject)
router.get("/addviewsubject",authmiddlewere,subjectController.getAllSubject)
router.get("/addviewsubject/:id",authmiddlewere,subjectController.getSubjectById)

module.exports = router