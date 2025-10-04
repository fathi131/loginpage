const express=require('express');
const app=express();
const hbs=require('hbs');
const nocache=require('nocache')
const session=require('express-session');
const { message } = require('statuses');
app.use(express.static('public'));
app.set('view engine','hbs');
const username="admin"
const password="12345"
app.use(express.urlencoded({extended:true}));
app.use(express.json())

app.use(session({
    secret:'keyboard cat',
    resave:false,
    saveUninitialized:true,
    cookie:{maxAge: 1000*60*5}
}))

app.use(nocache())

function isAuth(req,res,next){
    if(req.session.user){
        next();
    }else{
        res.redirect('/');
    }
}

app.get('/',(req,res)=>{

    if(req.session.user){
       return res.redirect('/home')
    }
        
            res.render('login',{msg:req.session.error})
            req.session.error=null;
        
        
    
});
app.post('/verify',(req,res)=>{
    console.log(req.body)
    if(req.body.username===username&&req.body.password===password){
        req.session.user=req.body.username
        res.redirect('/home')
    }else{
        req.session.error="Invalid Credentials"
        return res.redirect('/')
    }

})
app.get('/home',isAuth,(req,res)=>{
   
        res.render('home',{user:req.session.user})
        
    
});

app.get('/logout',(req,res)=>{
    req.session.destroy((err)=>{
        if(err)console.log(err);
        res.redirect('/')
    })
  
})
app.listen(3000,()=>console.log('Server running on port 3000'));