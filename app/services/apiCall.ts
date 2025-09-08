export async function apiCall() {
  try {
    const res = await fetch("http://localhost:3002/api/getFoodItems");
    const data = await res.json();
    return data;                  
  } catch (error) {
    console.error("Error fetching food items:", error);
    return []; 
  }
}

