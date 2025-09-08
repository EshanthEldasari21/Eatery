import { connectDB } from "@/app/lib/moongose";
import { Order } from "@/app/models/orders";
import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/app/api/auth/[...nextauth]/route"; 

export async function GET() {
  try {
    const session = await getServerSession(authOptions); 
    if (!session) {
      return NextResponse.json({ success: false, message: "Not authenticated" }, { status: 401 });
    }

    const userID = session.user.id;

    await connectDB();
    const orders = await Order.find({ userid: userID });

    return NextResponse.json({ success: true, myorders: orders });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, error: "Internal Server Error" }, { status: 500 });
  }
}
