import { HydratedDocument, model, Schema, Types } from "mongoose";

export interface IComment {
    title: string;
    content: string;
    owner: Types.ObjectId;
    likes: Types.ObjectId[];
}

export type CommentDocument = HydratedDocument<IComment>;

const commentSchema = new Schema({
    owner: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    title: {
        type: String,
        required: true
    },
    content: {
        type: String,
        required: true
    },
    likes: [{
        type: Schema.Types.ObjectId,
        ref:"User"
    }]
})

const Comment = model<IComment>("Post", commentSchema)

export default Comment