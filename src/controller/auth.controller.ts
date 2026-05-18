import authService from "../service/auth.service"
import ApiResponse from "../utils/ApiResponse"
import asyncHandler from "../utils/asyncHandler"

export const registerController = asyncHandler(async (req, res) => {
    const { email, password, username } = req.body
    await authService.registerService({ email, password, username })
    return new ApiResponse(200, "Register Success").send(res)

})


export const loginController = asyncHandler(async (req, res) => {
    const { email, password } = req.body
    const payload = await authService.loginService({ email, password })

    res.cookie("token", payload.token, {
        httpOnly: true,
        secure: true,
        sameSite: "strict",
        maxAge: 24 * 60 * 60 * 1000 // 1 day
    });

    return new ApiResponse(200, "Login Success",payload).send(res)
})



export const logoutController = asyncHandler(async (req, res) => {
    authService.logoutService(res)
    return new ApiResponse(200, "logout Success").send(res)
}) 