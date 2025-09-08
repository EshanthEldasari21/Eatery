import { connectDB } from "@/app/lib/moongose";
import { Order } from "@/app/models/orders";

interface orderProps{
    quantity: number;
    name: string;
    image: string;
    restaurant: string;
    price: string;
    coupon : string;
    address : string;
  payment :string;
  userid :string
}

export async function POST(req:Request){
    try {
    await connectDB();
    const body:orderProps = await req.json();
    const newOrder = new Order(body);
    await newOrder.save();

    return new Response(JSON.stringify({ success: true, orderDetails : newOrder}), {status : 200, headers: { "Content-Type": "application/json" }}
);
    } catch (error:any) {
        return new Response(JSON.stringify({success : false, err: error.message}), {status: 500, headers: { "Content-Type": "application/json" } })
    }

}