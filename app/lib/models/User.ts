
import mongoose, { Schema, Document, Model } from "mongoose";


export interface IUser extends Document {
    username: string;
    email: string;
    password: string;
    img?: string;
    isAdmin: boolean;
    isActive: boolean;
    phone?: string;
    address?: string;
    createdAt: Date;
    updatedAt: Date;
}

const userSchema = new Schema<IUser>({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true,
        trim: true,
        minlength: 3,
        maxlength: 20,
    }, email: {
        type: String,
        required: [true, "Email is required"],
        unique: true,
        trim: true,
        lowercase: true,
    }, password: {
        type: String,
        required: [true, "Password is required"],
    },
    img: {
        type: String,
        default: "",
    }, isAdmin: {
        type: Boolean,
        default: false,
    },
    isActive: {
        type: Boolean,
        default: true,
    },
    phone: {
        type: String,
        default: "",
    },
    address: {
        type: String,
        default: "",
    },
},
    { timestamps: true }
);

export const User: Model<IUser> =
    mongoose.models.User || mongoose.model<IUser>("User", userSchema);