import { Types } from "mongoose";
import Post, {
    PostDocument,
    IComment
} from "../models/post.model";


// DTO
interface CreatePostBody {
    title: string;
    content: string;
    owner: Types.ObjectId;
}

interface UpdatePostBody {
    id: Types.ObjectId;
    title?: string;
    content?: string;
}

interface CreateCommentBody {
    postId: Types.ObjectId;
    owner: Types.ObjectId;
    content: string;
}


// SERVICE INTERFACE
interface UserService {

    createPostService: (
        data: CreatePostBody
    ) => Promise<PostDocument>;

    updatePostService: (
        data: UpdatePostBody
    ) => Promise<PostDocument | null>;

    deletePostService: (
        id: Types.ObjectId
    ) => Promise<PostDocument | null>;

    getALLPostService: () => Promise<PostDocument[]>;

    getALLPostServiceByUserId: (
        id: Types.ObjectId
    ) => Promise<PostDocument[]>;

    likePostService: (
        postId: Types.ObjectId,
        userId: Types.ObjectId
    ) => Promise<PostDocument | null>;

    commentPostService: (
        data: CreateCommentBody
    ) => Promise<PostDocument | null>;
}


const userService: UserService = {

    // CREATE POST
    createPostService: async (
        data
    ): Promise<PostDocument> => {

        return await Post.create({
            title: data.title,
            content: data.content,
            owner: data.owner
        });
    },


    // UPDATE POST
    updatePostService: async (
        data
    ): Promise<PostDocument | null> => {

        return await Post.findByIdAndUpdate(
            data.id,
            {
                title: data.title,
                content: data.content
            },
            {
                new: true
            }
        );
    },


    // DELETE POST
    deletePostService: async (
        id
    ): Promise<PostDocument | null> => {

        return await Post.findByIdAndDelete(id);
    },


    // GET ALL POSTS
    getALLPostService: async (): Promise<PostDocument[]> => {

        return await Post.find()
            .populate("owner", "username email")
            .populate("likes", "username")
            .populate("comments.owner", "username")
            .populate("comments.likes", "username");
    },


    // GET POSTS BY USER
    getALLPostServiceByUserId: async (
        id
    ): Promise<PostDocument[]> => {

        return await Post.find({
            owner: id
        })
            .populate("owner", "username email");
    },


    // LIKE POST
    likePostService: async (
        postId,
        userId
    ): Promise<PostDocument | null> => {

        return await Post.findByIdAndUpdate(
            postId,
            {
                $addToSet: {
                    likes: userId
                }
            },
            {
                new: true
            }
        );
    },


    // COMMENT ON POST
    commentPostService: async (
        data
    ): Promise<PostDocument | null> => {

        const comment: IComment = {
            owner: data.owner,
            content: data.content,
            likes: []
        };

        return await Post.findByIdAndUpdate(
            data.postId,
            {
                $push: {
                    comments: comment
                }
            },
            {
                new: true
            }
        );
    }
};

export default userService;