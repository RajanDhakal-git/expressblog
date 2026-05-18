
import { Response } from "express"
import jwt from "jsonwebtoken"
import User from "../models/user.model"
import { ApiError } from "../utils/ApiError"
import { Types } from "mongoose"

interface logindata {
    email: string,
    password: string
}




export interface jwtPayload {
    sub: Types.ObjectId;
    role: string;
    email: string;
    username: string;
}

export interface LoginResponse extends jwtPayload { token: string; }

interface registerdata extends logindata {
    username: string
}


const authService = {


    loginService: async (value: logindata): Promise<LoginResponse> => {

        const user = await User.findOne({ email: value.email })
        if (!user) throw new ApiError(400, "Invalid credinatls!")

        const isvaid = await user.isPasswordMatch(value.password)
        if (!isvaid) throw new ApiError(400, "Invalid credinatls!")

        const payload = {
            username: user.username,
            role: user.role,
            email: user.email,
            sub: user._id
        }

        const token = jwt.sign(payload, process.env.JWT as string)

        return { ...payload, token }
    },

    registerService: async (value: registerdata) => {
        const user = await User.findOne({ email: value.email })
        if (user) throw new ApiError(400, "Email Already Registred!")
        await User.create(value)
    },

    logoutService: async (res: Response) => {
        res.clearCookie("token")
    }


}

export default authService