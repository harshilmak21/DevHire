const express = require('express')
const app = express();
const path = require('path');
const bodyParser = require('body-parser');
const Gig = require('./models/gig');
const methodOverride = require('method-override')

const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/HireDev')
.then(()=>{
    console.log('MONGODB CONNECTION OPEN!!')
})
.catch(err=>{
    console.log("ERROR!!",err);
})

app.use(bodyParser.urlencoded({extended: true}));
app.set('views',path.join(__dirname,'views'));
app.set('view engine','ejs');
app.use(express.urlencoded({extended: true}))
app.use(methodOverride('_method'))

app.get('/home',async (req,res)=>{
    res.render('page/home')
})
app.get('/home/creategig' ,async(req,res)=>{
    res.render('page/creategig')
})
app.get('/home/Dev',async (req,res)=>{
    const allgigs = await Gig.find({Status:'pending'});
    console.log(allgigs)
    res.render('page/Dev',{allgigs})
})

app.get('/home/Dev/search', async (req, res) => {
    try {
        const { tech } = req.query;
        console.log("Search Term Received:", tech); // This should show in your terminal

        const allgigs = await Gig.find({ 
            Status: 'pending',
            Tech_stack: { $regex: tech, $options: 'i' } 
        });

        res.render('page/Dev', { allgigs });
    } catch (err) {
        console.error(err);
        res.status(500).send("Search Error");
    }
});


app.patch('/gigs/:id/accept', async (req, res) => {
    try {
        const { id } = req.params;
        const { developer_id } = req.body; 

      
        await Gig.findByIdAndUpdate(id, { 
            Status: 'accepted', 
            Dev_id: developer_id 
        });

       
        res.redirect('/home/Dev');
    } catch (err) {
        res.status(500).send("Error accepting gig: " + err.message);
    }
});


app.post('/home', async(req,res)=>{
   try{
    const newGig = new Gig({
        Employer_id : req.body.Employer_id,
        User_name : req.body.name,
        University : req.body.university,
        Tech_stack : req.body.tech_stack,
        Task : req.body.p_statement,
        Dead_line : req.body.dead_line,
        per_hour_pay : req.body.pay,
        Status : req.body.status

        
    });
    await newGig.save();
    res.send("SUCCESFUL!!");
   }
   catch(err){
    res.status(400).send("error saveing to database :" + err.message);
   }
});

app.get('/home/:id',async(req,res)=>{
    const {id} = req.params;
    const gigs = await Gig.find({Employer_id : req.params.id})
    console.log(gigs)
    res.render('page/show' , {gigs})
})

app.get('/home/:id/edit',async(req,res)=>{
    const {id} = req.params;
    const gigs = await Gig.find({Employer_id : id});

    console.log("ID from URL:",id)
    console.log("Gigs found in DB:",gigs)
    res.render('page/edit',{gigs})
})
app.put('/home/:id',async(req,res)=>{
    const {id} = req.params;

    await Gig.findOneAndUpdate({Employer_id:id},{
            University: req.body.university,
            per_hour_pay: req.body.pay,
            Status: req.body.status,
            Dead_line: req.body.dead_line,
            Task: req.body.p_statement,
            Tech_stack: req.body.tech_stack
    },{new : true});
    res.redirect(`/home/${id}`)
});



app.listen(3000,()=>{
    console.log("APP IS LISTENING")
})