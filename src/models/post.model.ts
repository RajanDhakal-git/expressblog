import { HydratedDocument, model, Schema, Types } from "mongoose";

export interface IPost {
    title: string;
    content: string;
    owner: Types.ObjectId;
    likes: Types.ObjectId[];
}

export type PostDocument = HydratedDocument<IPost>;

const postSchema = new Schema({
    user: {
        type: Schema.Types.ObjectId,
        ref: "User",
        required: true
    },
    username: {
        type: String,
        required: true
    },
    text: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
})

const Post = model<IPost>("Post", postSchema)

export default Post