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
    answers:[answerSchema]
})

const dataSchema = new Schema({
    category:{
        type:String,
        required:true
    },
    problems:[problemSchema],
    id:String
})


export const Data = mongoose.model('data',dataSchema,'data')
