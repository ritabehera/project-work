import mongoose from 'mongoose';
const { Schema } = mongoose;

const tasksSchema = new Schema({
  title: String, // String is shorthand for {type: String}
  description:String,
  status:String,
  body: String,
  
  user:{
    type:mongoose.Schema.
    type.objectId,
    ref:'Users',
    requried:true
  },

  Date:{type:Date,
    default:Date.now
  },
});
const Blog = mongoose.model('tasks', taskSchema);

export default tasks;