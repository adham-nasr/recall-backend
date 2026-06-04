import mongoose from "mongoose";
import type { InferSchemaType } from "mongoose";

const attemptSchema = new mongoose.Schema({
    problemId: {
        type: mongoose.Schema.Types.ObjectId,
        required:true
    },
    userId: {
        type:mongoose.Schema.Types.ObjectId,
        required: true
    },
    state: {
        type: Boolean,
        required:true
    },
},
    {timestamps:true}
)

export type AttemptType = InferSchemaType<typeof attemptSchema>

export const Attempt = mongoose.model('attempt',attemptSchema,'attempt')