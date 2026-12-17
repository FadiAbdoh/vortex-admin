import mongoose, { Schema, Document, Model } from "mongoose";

export interface IProduct extends Document {
    title: string;
    desc: string;
    price: number;
    stock: number;
    img?: string;
    color?: string;
    size?: string;
    cat: "laptops" | "phones" | "audio" | "accessories";
    createdAt: Date;
    updatedAt: Date;
    createdBy?: mongoose.Types.ObjectId;
}

const productSchema = new Schema<IProduct>(
    {
        title: {
            type: String,
            required: [true, "Product title is required"],
            unique: true,
            trim: true,
        },
        desc: {
            type: String,
            required: [true, "Description is required"],
        },
        price: {
            type: Number,
            required: [true, "Price is required"],
            min: 0,
        },
        stock: {
            type: Number,
            required: [true, "Stock is required"],
            min: 0,
        },
        img: {
            type: String,
            default: "",
        },
        color: {
            type: String,
            default: "",
        },
        size: {
            type: String,
            default: "",
        },
        cat: {
            type: String,
            enum: ["laptops", "phones", "audio", "accessories"],
            required: [true, "Category is required"],
        },
        createdBy: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: false,
        },
    },
    { timestamps: true }
);

export const Product: Model<IProduct> =
    mongoose.models.Product || mongoose.model<IProduct>("Product", productSchema);