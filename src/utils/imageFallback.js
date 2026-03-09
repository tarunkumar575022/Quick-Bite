// export const fallbackByDishName = (name = "") => {
//   const n = name.toLowerCase();

//   // burgers + fries
//   if (n.includes("burger"))
//     return "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80";
//   if (n.includes("fries"))
//     return "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80";

//   // dosa / idli / vada / upma / pongal
//   if (n.includes("dosa"))
//     return "https://images.unsplash.com/photo-1604908176997-125f25cc500f?auto=format&fit=crop&w=800&q=80";
//   if (n.includes("idli"))
//     return "https://images.unsplash.com/photo-1630383249896-424e482df921?auto=format&fit=crop&w=800&q=80";
//   if (n.includes("vada"))
//     return "https://images.unsplash.com/photo-1616084587441-ffb7e09a8c54?auto=format&fit=crop&w=800&q=80";
//   if (n.includes("upma"))
//     return "https://images.unsplash.com/photo-1642327775561-0f7b0f2e5a89?auto=format&fit=crop&w=800&q=80";
//   if (n.includes("pongal"))
//     return "https://images.unsplash.com/photo-1631898039995-9b01a4d6c7bb?auto=format&fit=crop&w=800&q=80";

//   // coffee / drinks
//   if (n.includes("coffee") || n.includes("cappuccino") || n.includes("shake"))
//     return "https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&w=800&q=80";

//   // biryani
//   if (n.includes("biryani"))
//     return "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=800&q=80";

//   // pizza
//   if (n.includes("pizza"))
//     return "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=800&q=80";
//   if (n.includes("garlic bread") || n.includes("dip") || n.includes("coke"))
//     return "https://images.unsplash.com/photo-1523986371872-9d3ba2e2f642?auto=format&fit=crop&w=800&q=80";

//   // north indian
//   if (n.includes("butter chicken") || n.includes("tandoori") || n.includes("paneer") || n.includes("dal") || n.includes("naan") || n.includes("rice"))
//     return "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=800&q=80";
//   if (n.includes("lassi"))
//     return "https://images.unsplash.com/photo-1529892485617-25f63cd7b1e9?auto=format&fit=crop&w=800&q=80";

//   // chinese
//   if (n.includes("noodles") || n.includes("manchurian") || n.includes("spring"))
//     return "https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&w=800&q=80";
//   if (n.includes("fried rice"))
//     return "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80";

//   // wraps
//   if (n.includes("roll") || n.includes("wrap") || n.includes("shawarma"))
//     return "https://images.unsplash.com/photo-1604908554027-96d0f1a27a3e?auto=format&fit=crop&w=800&q=80";

//   // salads / bowls
//   if (n.includes("salad") || n.includes("bowl") || n.includes("juice") || n.includes("smoothie"))
//     return "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";

//   // desserts
//   if (n.includes("brownie") || n.includes("waffle") || n.includes("ice") || n.includes("gulab") || n.includes("sundae"))
//     return "https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&w=800&q=80";

//   // final default
//   return "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=800&q=80";
// };



export function fallbackByDishName(name) {
  const n = name.toLowerCase();

  if (n.includes("dosa"))
    return "https://source.unsplash.com/400x400/?dosa";

  if (n.includes("idli"))
    return "https://source.unsplash.com/400x400/?idli";

  if (n.includes("vada"))
    return "https://source.unsplash.com/400x400/?vada";

  if (n.includes("biryani"))
    return "https://source.unsplash.com/400x400/?biryani";

  if (n.includes("pizza"))
    return "https://source.unsplash.com/400x400/?pizza";

  if (n.includes("burger"))
    return "https://source.unsplash.com/400x400/?burger";

  if (n.includes("coffee"))
    return "https://source.unsplash.com/400x400/?coffee";

  return "https://source.unsplash.com/400x400/?food";
}
