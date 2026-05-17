import { Response } from "express";

export default class ApiResponse {

    constructor(
        public statusCode: number,
        public message: string,
        public data: unknown = null,
        public success: boolean = true
    ) {}

    send(res: Response) {
        return res.status(this.statusCode).json({
            success: this.success,
            message: this.message,
            data: this.data
        });
    }

}