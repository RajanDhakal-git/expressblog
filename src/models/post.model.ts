import {
    HydratedDocument,
    model,
    Schema,
    Types
} from "mongoose";


// COMMENT INTERFACE
export interface IComment {
    owner: Types.ObjectId;
    content: string;
    likes: Types.ObjectId[];
    createdAt?: Date;
}


// POST INTERFACE
export interface IPost {
    title: string;
    content: string;

    // owner of post
    owner: Types.ObjectId;

    // users who liked post
    likes: Types.ObjectId[];

    // embedded comments
    comments: IComment[];
}


// TYPES
export type CommentDocument = HydratedDocument<IComment>;

export type PostDocument = HydratedDocument<IPost>;


// COMMENT SCHEMA
const commentSchema = new Schema<IComment>(
    {
        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        content: {
            type: String,
            required: true
        },

        likes: [
            {
                type: Schema.Types.ObjectId,
                ref: "User"
            }
        ]
    },
    {
        timestamps: true
    }
);


// POST SCHEMA
const postSchema = new Schema<IPost>(
    {
        title: {
            type: String,
            required: true
        },

        content: {
            type: String,
            required: true
        },

        owner: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        likes: [
            {
                type: Schema.Types.ObjectId,
                ref: "User"
            }
        ],

        comments: [commentSchema]
    },
    {
        timestamps: true
    }
);


// MODEL
const Post = model<IPost>(
    "Post",
    postSchema
);

export default Post;