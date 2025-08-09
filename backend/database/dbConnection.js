import mongoose from "mongoose";


export const dbConnection=()=>{
    mongoose.connect("mongodb+srv://khansasajid639:z2zei62nKwwDN3He@cluster0event.unmxbsc.mongodb.net/",{dbName:"MERN_STACK_EVENT_MESSAGE"}).then(()=>{
        console.log ("Connected to database!")
    }).catch(err=>{
        console.log("Some error occured while connected database" , err)
    })


}