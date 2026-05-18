
import { Types } from "mongoose";
import { jwtPayload } from "./src/service/auth.service";

declare global {
    namespace Express {
        interface Request {
            user?:  jwtPayload 
        }
    }
}