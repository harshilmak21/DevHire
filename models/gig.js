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

const gigSchema = new mongoose.Schema({
    Employer_id : {
        type : String,
        required : true
    },
    User_name : {
        type : String,
        required : true
    },
    University : {
        type : String,
        required : true
    },
    Tech_stack : {
        type : [String],
        required : true
    },
    Task : {
        type : String,
        required : true
    },
    Dead_line :{
        type : String,
        required : true
    },
    per_hour_pay :{
        type : Number,
        required : true
    },
    Status : {
        type : String,
        enum : ['pending','accepted','completed'],
        default : 'pending'
    },
    Dev_id : {
      type : String,
      default : null
    }

})

const Gig = mongoose.model('Gig',gigSchema)
module.exports = Gig;