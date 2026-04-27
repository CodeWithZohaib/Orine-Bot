// const tiers = [
//   {
//     name: "Free",
//     features: ["Basic access", "Community support"],
//     price: "₹0",
//   },
//   {
//     name: "Individual",
//     features: ["All Free features", "Priority support"],
//     price: "₹299/month",
//   },
//   {
//     name: "Enterprise",
//     features: ["All Individual features", "Dedicated agent", "Custom APIs"],
//     price: "₹999/month",
//   },
// ];

// export default function Pricing() {
//   return (
//     <div className="p-6 min-h-screen bg-black dark:text-white">
//       <h2 className="text-3xl font-bold mb-6 text-center">Pricing</h2>
//       <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
//         {tiers.map((tier) => (
//           <div
//             key={tier.name}
//             className="border rounded-xl shadow-md p-6 hover:shadow-lg transition bg-black text-white"
//           >
//             <h3 className="text-xl font-semibold mb-2">{tier.name}</h3>
//             <p className="text-lg font-bold text-blue-600 mb-4">{tier.price}</p>
//             <ul className="text-sm space-y-1">
//               {tier.features.map((feature, i) => (
//                 <li key={i}>✅ {feature}</li>
//               ))}
//             </ul>
//           </div>
//         ))}
//       </div>
//     </div>
//   );
// }
