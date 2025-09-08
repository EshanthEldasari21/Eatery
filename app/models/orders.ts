import mongoose, { Schema, Document, Model } from "mongoose";

export interface OrdersType extends Document {
    quantity: number;
    name: string;
    image: string;
    restaurant: string;
    price: string;
    coupon: string;
    address: string;
    payment: string;
    userid: string;
}

const OrderSchema: Schema<OrdersType> = new Schema({
    quantity: { type: Number, required: true },
    name: { type: String, required: true },
    image: { type: String },
    restaurant: { type: String },
    price: { type: String },
    coupon: { type: String },
    address: { type: String },
    payment: { type: String },
    userid: { type: String, required: true }
});

// ✅ Use same name "Order" everywhere
export const Order: Model<OrdersType> =
    mongoose.models.Order || mongoose.model<OrdersType>("Order", OrderSchema);
