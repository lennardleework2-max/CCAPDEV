// const express = require('express');
// const session =  require('express-session');
// const cookieParser = require('cookie-parser');
// const path = require('path');

// const app = express();
// const hbs = require('hbs');
// app.set('view engine', 'hbs');

// const mongoose = require('mongoose');
// mongoose.connect('mongodb://localhost/blogDB');

// /* For file uploads */
// const fileUpload = require('express-fileupload');

// /* Initialize our Post */
// const Post = require("./database/models/Post")

// app.use(express.json()); // use json
// app.use(express.urlencoded({extended: true})); // files consist of more than strings
// app.use(express.static('public')); // serve static files from "public"
// app.use(fileUpload()); // for file uploads

// /*** ABOVE IS THE BLUEPRINT */

// /* Step 1: Object for your session */
// app.use(
//     session({
//         secret: "secret-key",
//         resave: false,
//         saveUninitialized: false,
//     })
// );

// /* Step 2: Configure your application to use session*/
// app.use(cookieParser());

// /* Authentication method: which is referred to constantly*/
// const isAuthenticated = (req, res, next) => {

//     //if session exists
//     if (req.session.user){
//         next();
//     }  else{
//         res.redirect('/login'); //redirect if no session exists
//     }
// }

// /* Hardcoded Users */
// const user1 = {
//     name: "Art",
//     description: "I am Art, I love Coding",
//     userID: 1
// }

// const user2 = {
//     name: "Charlie",
//     description: "woof! woof! arf! arf!",
//     userID: 2
// }

// app.get("/",(req, res) => {
//     if (req.session.user) {
//         const userData = req.session.user;
//         return res.render('homepage', { userData });
//     }
//     return res.sendFile(path.join(__dirname, 'index.html'));
// });

// app.get("/login", (req,res) => {
//     if(req.session.user) {
//         return res.redirect("/profile");
//     }
//     return res.sendFile(path.join(__dirname, 'login.html'));

// })

// app.post("/login",express.urlencoded({extended: true}), (req,res) => {
//     const {username, password} = req.body;

//     //Check if the provided credneitals are valid
//     if(username == "admin" && password == "password"){
//         req.session.user = user1;
//         res.cookie("sessionID", req.sessionID);

//         res.redirect("/profile");
//     }

//     //Check if the provided credneitals are valid
//     else if(username == "charlie" && password == "corgi"){
//         req.session.user = user2;
//         res.cookie("sessionID", req.sessionID);

//         res.redirect("/profile");
//     }
//     else{
//         res.send("<h1>INVALID CREDENTIALS KA!</h1>"
//             + "<a href='/login'>Go back to Login</a>"
//         )
//     }
// })


// app.get("/profile", isAuthenticated, (req,res) => {
//     const userData = req.session.user;
//     res.render('profile', {userData});
// })

// app.get("/logout", (req,res) => {
//     req.session.destroy(() => {
//         res.clearCookie("sessionID");
//         res.redirect("/");
//     })
// });


// app.get('/create-post', isAuthenticated, function (req, res){
//     const userData = req.session.user;
//     res.render('create', {userData});
// });


// app.post('/submit-post', isAuthenticated, function (req, res){

//     const userData = req.session.user;

//     const {image} = req.files
//     image.mv(path.resolve(__dirname, 'public/images',image.name), (error) => {
//         if(error){
//             console.log("Error!");
//         }else{
//             Post.create({
//                 ...req.body,
//                 image: '/images/' + image.name,
//                 userID: userData.userID
//             });
//             res.redirect('/view-post');
//         }
//     })
// })

// app.get('/view-post', isAuthenticated, async(req, res) => {
//     const userData = req.session.user
//     const posts = await Post.find({userID: userData.userID});
//     res.render('content', {posts});
// })


const mongoose = require('mongoose');
const express = require('express');
const session =  require('express-session');
const cookieParser = require('cookie-parser');
const path = require('path');
const {engine} = require('express-handlebars');

const app = express();


// getting the lab schema
const Lab = require("./database/models/Lab");
const User = require("./database/models/User");
const LabReservation = require("./database/models/LabReservation");
const ReservationSeat = require("./database/models/ReservationSeat");


//connecting to database
mongoose.connect("mongodb://127.0.0.1:27017/CCAPDEV_MCO_DB")



// Seting up handlebar top part
app.engine('hbs', engine({
    extname: '.hbs',
    defaultLayout: false,
    helpers: {
        json: (context) => JSON.stringify(context)  // ← add this
    },
    partialsDir: path.join(__dirname, 'views')
}))

app.set('view engine', 'hbs');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(
    session({
        secret: 'secret-key',
        resave: false,
        saveUninitialized: false
    })
);

app.use('/css', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/css')));
app.use('/js', express.static(path.join(__dirname, 'node_modules/bootstrap/dist/js')));

function getNext7Days() {
    const today = new Date();
    const next7Days = [];

    for (let i = 0; i < 7; i++) {
        const date = new Date(today);
        date.setDate(today.getDate() + i);

        next7Days.push({
            full: date.toISOString().split('T')[0],
            weekday: date.toLocaleDateString('en-US', { weekday: 'long' }),
            day: date.toLocaleDateString('en-US', { day: 'numeric' }),
            month: date.toLocaleDateString('en-US', { month: 'long' }),
            display: date.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'long',
                day: 'numeric'
            })
        });
    }

    return next7Days;
}

//creating the server
const PORT = 3000;
app.listen(PORT, () => {
    console.log("Listening at port 3000");
})

// the first page it goes to
app.get('/', (req, res) => {
    const next7Days = getNext7Days();
    res.render('reserve', { next7Days });
});


//this function gets the next seven days
app.get('/reserve', (req, res) => {
    const next7Days = getNext7Days();
    res.render('reserve', { next7Days });
})


app.get("/getLabs", async (req, res) => {

    try {
        const labs = await Lab.find();
        res.json(labs);
    } catch (error) {
        res.status(500).send(error);
    }

});

//this function happens after the date is pressed like continue is pressed
app.post('/reserve/date', (req, res) => {
    req.session.selectedDate = req.body.date;  // save to session
    console.log('Selected date:', req.session.selectedDate); // check terminal
    res.redirect('/reserve/time');  // go to next step
});


app.post("/submitReservation", async (req, res)=> {
    const req_date = req.body.date;
    const req_time_from = req.body.time_from;
    const req_time_to = req.body.time_to;
    const req_labID = req.body.labID;
    const req_seats_save = req.body.seats_save;

    // TESTING THE CONSOLE LOG
    // console.log("DATE: "+date);
    // console.log("TIME FROM: "+time_from);
    // console.log("TIME TO: "+time_to);
    // console.log("LABID:"+labID);
    // console.log("SEATS ARRAY ",seats_save);

    const req_userID = 1;

    //gets the latest reservation then increments by 1
    const latestReservationObj= await LabReservation.findOne().sort({ reservationSeatID: -1 });


    let nextReservationSeatID = 1;
    if (latestReservationObj) {
        nextReservationSeatID = latestReservationObj.reservationSeatID + 1;
    }

    console.log("RETURNED" +latestReservationObj.reservationSeatID);
    console.log("INCREMENTED BY 1" +nextReservationSeatID);


    //insert into the student reservation
    await LabReservation.create({
        LabID: req_labID,
        //CHANGE HERE TO SAVE THE ACTUAL STUDENT ID
        userID: req_userID,
        date: req_date,
        timeFrom: req_time_from,
        timeTo: req_time_to,
        reservationSeatID: nextReservationSeatID,
        isAnonymous: false
    });


    // inserts into the reservationseat
    for (const s of req_seats_save) {
        await ReservationSeat.create({
            reservationSeatID: nextReservationSeatID,
            SeatRow: s.row,
            SeatColumn: s.column
        });
    }


    return res.status(200).json({
        success: true,
        message: "Reservation saved"
    });
    

});
