import { Schema, model, HydratedDocument } from "mongoose";
import bcrypt from "bcryptjs";

export interface IUser {
    username: string;
    email: string;
    password: string;
    role: "admin" | "user" | "guest";
    isPasswordMatch: (password: string) => Promise<boolean>
}

// Hydrated document type
export type UserDocument = HydratedDocument<IUser>;

const userSchema = new Schema<IUser>({
    username: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: {
        type: String,
        enum: ["admin", "user", "guest"],
        default: "guest"
    }
});


userSchema.pre("save", async function (this: UserDocument) {
    if (!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);
});

userSchema.methods.isPasswordMatch = async function (this: UserDocument, password: string): Promise<boolean> {
    return await bcrypt.compare(password, this.password)
}

const User = model<IUser>("User", userSchema);

export default User;