import mongoose from 'mongoose';

const {Schema, model} =  mongoose;

const userSchema = Schema({
    _id : {
        type : String, required : true
    },
    username : {
        type : String, required : true
    },
    email : {
        type : String, required : true
    },
    role : {
        type : String, enum : ["user", "hotelOwner"],
        default : "user"
    },
    image : {
        type : String,  required : true
    },
    recentSearchedCities : [{
        type : String, required : true
    }]
}, {timestamps : true});

const User = model('User', userSchema);

export default User;