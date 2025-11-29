const express = require('express');
const  mongoose  = require('mongoose');
const ProductModel = require('./models/Products.model')
const session = require('express-session');
const bodyParser = require("body-parser")
const UserModel = require('./models/users.model');

const app = express();
app.use(express.static(__dirname+"/Public"))
app.set("view engine", "pug");
app.use(bodyParser.urlencoded({extended:false}));
app.use(bodyParser.json())
app.use(session({ secret:"keyboard cat",
    resave : false,
    saveUninitialized: false,
    cookie:{ maxAge :1000*60*60}
}));
    

//mongodb database url
var mongooseurl="mongodb+srv://vijaythotireddy:hima143@cluster0.jedr8qd.mongodb.net/Ecommerce?retryWrites=true&w=majority";

//connecting database to server...
mongoose.connect(mongooseurl)
.then(()=>{
    console.log("connected")
})
.catch(()=>{
    console.log("Not Connected")
})


app.post('/login',async (req,res)=>{
    var data = await UserModel.find({
        username: req.body.username,
        password: req.body.password,
    });
    if (data.length === 0){
        res.send("Yooo chusikno login kaa baa")
    }
    else{
        req.session.username = req.body.username;
        req.session.password = req.body.password;
        req.session.uid =data[0]['_id'];
        req.session.cartItems =data[0]["cartItems"];
        res.redirect("/");
        console.log("login:",req.session);
    }
})

//main route
app.get('/', async (req,res)=>{
    var products = await ProductModel.find().limit(100);
    console.log(products)
    res.render("Home",{products})
})


app.get("/knowmore/:id",async (req,res)=>{
    var data = await ProductModel.findById(req.params.id);
    var x = req.session.cartItems?.find((ci)=>{
        if(ci.id === req.params.id){
            return true;
        }
    });
    console.log("cart find:",x);
    if(x===undefined){
        res.render("ProductDetials",{data,incart:false});
    }
    else{
        res.render("ProductDetials",{data,incart:true})
    }
})


app.get('/gotocart', async(req,res)=>{
 try{
    if (!req.session.uid){
        return res.redirect('/login.html')
    }
    var user = await UserModel
    .findById(req.session.uid)
    
    if(!user){
        return re.redirect('/login.html');
    }
    
    res.render("cart",{
        cartItems: user.cartItems})
}
catch(error){
    console.error("ERROR IN /gotocart:",error);
    res.status(500).send("Internal Server Error");
}
});

app.get('/addtocart/:id',async(req,res)=>{
    if(req.session.username){
        await UserModel.findOneAndUpdate(
            {username: req.session.username},
            {
                $push: {
                    cartItems : {
                        id:req.params.id,
                        count:1, 
                        timestamp:Date.now()}
                }
            }

        )
        .then((data)=>{
           return  res.redirect('/gotocart')
        })
        .catch((err)=>{
            console.log("err::",err)
        })
    }
    else{
        
        res.redirect('/login.html')
    }
})



//listen
app.listen(3500,()=>{
    console.log("server is running on port no : 3500")
})