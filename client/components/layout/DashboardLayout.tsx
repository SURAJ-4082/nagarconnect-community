// "use client";

// import { useSelector } from "react-redux";
// import { RootState } from "@/redux/store";
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";

// import Sidebar from "@/components/dashboard/Sidebar";
// import Navbar from "@/components/layout/Navbar";

// export default function DashboardLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const user = useSelector((state: RootState) => state.auth.user);

//   const isInitialized = useSelector(
//     (state: RootState) => state.auth.isInitialized,
//   );

//   const router = useRouter();

//   useEffect(() => {
//     if (!isInitialized) return;

//     if (!user) {
//       router.replace("/auth/login");
//     }
//   }, [user, isInitialized, router]);

//   // Prevent flash before auth initializes

//   if (!isInitialized) return null;

//   if (!user) return null;

//   return (
//     <div
//       className="
//         flex
//         min-h-screen
//         transition-colors
//         duration-300

//         bg-[#e8f1fb]
//         dark:bg-[#0f172a]
//       "
//     >
//       {/* SIDEBAR */}

//       <Sidebar />

//       {/* CONTENT */}

//       <div className="flex-1 flex flex-col">
//         <Navbar />

//         <div
//           className="
//             p-6
//             text-textDark
//             dark:text-white
//             transition-colors
//             duration-300
//           "
//         >
//           {children}
//         </div>
//       </div>
//     </div>
//   );
// }
