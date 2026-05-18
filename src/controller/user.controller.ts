import { Types } from "mongoose";


import ApiResponse from "../utils/ApiResponse";
import asyncHandler from "../utils/asyncHandler";
import userService from "../service/user.service";
import { ApiError } from "../utils/ApiError";


// CREATE POST
export const createPost = asyncHandler(
    async (req, res) => {

        const { title, content } = req.body;

        const owner = req.user!.sub as Types.ObjectId;

        const post =
            await userService.createPostService({
                title,
                content,
                owner
            });

        return new ApiResponse(
            201,
            "Post created successfully",
            post
        ).send(res);
    }
);


// UPDATE POST
export const updatePost = asyncHandler(
    async (req, res) => {

        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            throw new ApiError(
                404,
                "USER ID NOT FOUND in params!"
            );
        }

        const { title, content } = req.body;

        const updatedPost =
            await userService.updatePostService({
                id: new Types.ObjectId(id),
                title,
                content
            });

        return new ApiResponse(
            200,
            "Post updated successfully",
            updatedPost
        ).send(res);
    }
);


// DELETE POST
export const deletePost = asyncHandler(
    async (req, res) => {

        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            throw new ApiError(
                404,
                "USER ID NOT FOUND in params!"
            );
        }

        const deletedPost =
            await userService.deletePostService(
                new Types.ObjectId(id)
            );

        return new ApiResponse(
            200,
            "Post deleted successfully",
            deletedPost
        ).send(res);
    }
);


// GET ALL POSTS
export const getAllPost = asyncHandler(
    async (req, res) => {

        const posts =
            await userService.getALLPostService();

        return new ApiResponse(
            200,
            "Posts fetched successfully",
            posts
        ).send(res);
    }
);


// LIKE POST
export const likePost = asyncHandler(
    async (req, res) => {

        const { id } = req.params;
        if (!id || Array.isArray(id)) {
            throw new ApiError(
                404,
                "USER ID NOT FOUND in params!"
            );
        }

        const userId =
            req.user!.sub as Types.ObjectId;

        const post =
            await userService.likePostService(
                new Types.ObjectId(id),
                userId
            );

        return new ApiResponse(
            200,
            "Post liked successfully",
            post
        ).send(res);
    }
);


// COMMENT ON POST
export const commentPost = asyncHandler(
    async (req, res) => {

        const { id } = req.params;

        const { content } = req.body;

        if (!id || Array.isArray(id)) {
            throw new ApiError(
                404,
                "USER ID NOT FOUND in params!"
            );
        }

        const owner =
            req.user!.sub as Types.ObjectId;

        const post =
            await userService.commentPostService({
                postId: new Types.ObjectId(id),
                owner,
                content
            });

        return new ApiResponse(
            200,
            "Comment added successfully",
            post
        ).send(res);
    }
);