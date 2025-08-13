require('dotenv').config();

const mongodb=require('mongodb');
const MongoClient=mongodb.MongoClient;

let db;
const mongoConnect=callback=>{
  MongoClient.connect(process.env.URL)
  .then(client=>{
    console.log('Connected');
    db=client.db();
    callback();
  }).catch(err=>{
    console.log(err);
    throw err;
  })
}

const getdb=()=>{
  if(db){
    return db;
  }
  throw 'No database found';
}
exports.mongoConnect=mongoConnect;
exports.getdb=getdb;