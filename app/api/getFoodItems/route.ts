import { foodItems } from "@/app/lib/foodItems";
import { NextResponse } from "next/server";


export function GET(){
    return NextResponse.json(foodItems)
}