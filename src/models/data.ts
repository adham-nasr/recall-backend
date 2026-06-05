import { Schema } from "mongoose";
import mongoose from "mongoose";

const answerSchema = new Schema({
    content:String,
    isCorrect:Boolean
})

const problemSchema = new Schema({
    statement:String,
    explanation:String,
    topic:String,
    category_id:{
        type:mongoose.Types.ObjectId,
        ref:'category'
    },
    answers:[answerSchema]
})


const categorySchema = new Schema({
    category:{
        type:String,
        required:true
    }
})



export const Problem = mongoose.model('problem',problemSchema,'problem')

// export const Answer = mongoose.model('answer',answerSchema,'answer')

export const Category = mongoose.model('category',categorySchema,'category')
