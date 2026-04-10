// <!-- INFO TO CREATE A GIG
//     -User Name
//     -University
//     -Required Tech Stack
//     -Problem Statement
//     -Dead Line
//     -per Hour pay
//     -STATUS (enum) : ACCEPTED OR PENDING
//     -developer id when assigned -->


const mongoose = require('mongoose');
const Gig = require('./models/gig');

mongoose.connect('mongodb://127.0.0.1:27017/HireDev')
.then(()=>{
    console.log("MONGODB CONNECTION OPEN!!")
})
.catch(err=>{
    console.log("ERROR!!",err);
})

const seedGigs = [
    {   
        Employer_id : 'a123',
        User_name: "Harshil",
        University: "Gujarat Technological University",
        Tech_stack: "MERN, Tailwind CSS",
        Task: "Fixing authentication middleware bugs in a student portal project.",
        Dead_line: "2026-04-15",
        per_hour_pay: 15,
        Status: "pending",
        Dev_id: '507f1f77bcf86cd799439011'
      },
      {
        Employer_id : 'a123',
        User_name: "Aarav Shah",
        University: "Nirma University",
        Tech_stack: "Python, BeautifulSoup",
        Task: "Web scraping script to collect research papers from academic journals.",
        Dead_line: "2026-04-10",
        per_hour_pay: 12,
        Status: "accepted",
        Dev_id: '608f1f77bcf86cd799439011'
      },
      {
        Employer_id : 'b123',
        User_name: "Priya Mehta",
        University: "IIT Bombay",
        Tech_stack: "Figma, React, EJS",
        Task: "Convert a 5-page Figma wireframe into responsive EJS templates.",
        Dead_line: "2026-05-01",
        per_hour_pay: 20,
        Status: "pending",
        Dev_id: '907f1f77bcf86cd799439011'
      }
]

Gig.insertMany(seedGigs).then(res=>{
    console.log(res)
})
.catch(err=>{
    console.log(err)
})