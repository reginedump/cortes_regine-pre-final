const {DataTypes}=require("sequelize");
const sequelize=require("../config/database");

const Flight=sequelize.define("Flight",{
    flightNumber:{
    type:DataTypes.STRING,
    allowNull:false
},
origin: {
    type:DataTypes.STRING,
    allowNull:false
},
destination:{
    type:DataTypes.STRING,
    allowNull:false
},
departureTime:{
    type:DataTypes.DATE,
    allowNull:false
},
arrivalTime:{
    type:DataTypes.DATE,
    allowNull:false
}
availableSeats:{
    type:DataTypes.INTEGER,
    allowNull:false
},



});

module.exports=flight;