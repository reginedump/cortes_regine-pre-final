const { DataTypes } = require("sequelize");
const sequelize=require("../config/database");

const Passenger=sequelize.define("Passenger",{
    firstName:{
    type:DataTypes.STRING,
    allowNull:false
},
lastName: {
    type:DataTypes.STRING,
    allowNull:false
},
email:{
    type:DataTypes.STRING,
    allowNull:false
},


});

module.exports=Passenger;