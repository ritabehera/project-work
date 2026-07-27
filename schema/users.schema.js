import mongoose from 'mongoose';
const { Schema } = mongoose;

const usersSchema = new Schema({
  name:String,
  userName:String,
  password:String,

  date:{typr:date,
    default:Date.now}
});
const Blog = mongoose.model('users', usersSchema);

export default users;
