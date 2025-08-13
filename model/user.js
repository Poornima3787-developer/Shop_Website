const mongodb=require('mongodb');
const getdb=require('../utilis/db-connection').getdb;

const ObjectId=mongodb.ObjectId;

class User{
  constructor(username,email){
    this.username=username;
    this.email=email;
  }
  save(){
    const db=getdb();
    return db.collection('users').insertOne(this);
  }
  static findById(userId){
   const db=getdb;
   return db.collection('user').find({_id:new ObjectId(userId)}).next();
  }
}