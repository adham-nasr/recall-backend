import { Attempt, type AttemptType } from "../models/attempt.js";


export const fetchAllAttempts = async(userId:string)=> {

    return await Attempt.find({userId:userId})

}

export const upsertAttempt = async(userId:string,attempt:AttemptType) => {
    return await Attempt.updateOne(
    {
        userId:userId,
        problemId:attempt.problemId
    },
    {
         $max: {
            state: attempt.state
        }
    },
    {
        upsert:true
    }
    )
}