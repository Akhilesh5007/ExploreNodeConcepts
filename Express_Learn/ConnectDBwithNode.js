import express from "express";
import {MongoClient} from "mongo";  // mongo ko node se connect ke liye use kiya hai, make sure mongo install.

const dbname="userDB"; //this is the name of db;
const mongoURL="mongodb://localhost:27017"; //mongodb me jake url check kro aur yha paste kro.
const mongo_client= new MongoClient( mongoURL);
async function dbConnection(){
    await mongo_client.connect(); //connect return promise
    const db=mongo_client.db(dbname);
    const collection=db.collection('shopusers');
}