const express = require('express');
const app = express();
const mongoose = require('mongoose');
const ejs = require('ejs');
const port = 3000;
const listing = require('./models/listing.js');
const path = require('path');
const methodOverride = require('method-override');
const ejsMate = require('ejs-mate');
app.use(methodOverride('_method'));
const wrapAsync = require("./utils/wrapAsync.js")
const expressError = require("./utils/expressError.js")
const {listingSchema} = require("./schema.js")


// Connect to MongoDB
const mongo_url = "mongodb://127.0.0.1:27017/wanderlust";

main().then(()=>{
  console.log("Database connected successfully");
}).catch(err=>{
  console.log("Database connection failed");
  console.log(err);
});
async function main() {
  await mongoose.connect(mongo_url);
  console.log("Connected to MongoDB");
}

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, '/public')));
app.use(express.urlencoded({ extended: true }));  // for form data
app.use(express.json());                          // for JSON data
app.engine('ejs', ejsMate);



app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});

// index route
app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.get('/listings', wrapAsync (async (req, res) => {
   
    const allListings = await listing.find({})
    res.render("listings/index",{allListings})
        
    }));

// new route
app.get('/listings/new', (req, res) => {
    res.render("listings/new");
});

const validateListing = (req,res,next)=>{
  let {error} = listingSchema.validate(req.body);
  if(error){
    throw new expressError(404,result.error)
  }else{
    next();
  }
}
    
    
// show route
app.get('/listings/:id', wrapAsync (async (req, res) => {
    const {id} = req.params;
    const foundListing = await listing.findById(id);
    res.render("listings/show",{listing: foundListing})
}));

// create route
app.post('/listings',validateListing, wrapAsync (async (req, res,next) => {
  let result = listingSchema.validate(req.body);
  console.log(result);
  if(result.error){
    throw new expressError(404,error)
  }
  const newListing = new listing(req.body.listing);
    await newListing.save();
    res.redirect("/listings");  
  }
));

// edit route
app.get('/listings/:id/edit', wrapAsync (async (req, res) => {
    const {id} = req.params;
    const foundListing = await listing.findById(id);
    res.render("listings/edit",{listing: foundListing})
}));

// update route
app.put('/listings/:id',validateListing, wrapAsync (async (req, res) => {
  if(!req.body.listing){
    throw new expressError(400,"Send valid data for listing!")
  }
    const {id} = req.params;
    const updatedListing = await listing.findByIdAndUpdate(id, req.body.listing, {new: true});
    res.redirect(`/listings/${updatedListing._id}`);
}));

// delete route
app.delete('/listings/:id', wrapAsync (async (req, res) => {
    const {id} = req.params;
    await listing.findByIdAndDelete(id);
    res.redirect("/listings");
}));


app.all(/.*/,(req,res,next)=>{
  next(new expressError("page not found!"))
})

app.use((err,req,res,next)=>{
  let {statusCode=500,message="Something went wrong!"} = err;
res.status(statusCode).render("error",{message})
})