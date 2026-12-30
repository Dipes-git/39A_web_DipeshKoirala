// import "dotenv/config";
// import express from "express";
// import studentsRoutes from "./src/routes/studentRoute.js";
// import { logger } from "./src/middleware/logger.js";
// import { notFound } from "./src/middleware/notFound.js";
// import { errorHandler } from "./src/middleware/errorHandler.js";
// import cookieParser from "cookie-parser";
// import authRoutes from "./src/routes/authRoutes.js";
// import { initDb } from "./src/config/initDb.js";
// import cors from "cors";
// import path from "node:path";
// import { UPLOADS_ROOT } from "./src/config/path.js";
// import profileRoutes from "./src/routes/profileRoutes.js";
// import courseRoutes from "./src/routes/courseRoutes.js";

// import { protect } from "./src/middleware/authMiddleware.js";
// const app = express();
// const PORT = process.env.PORT || 8000;

// app.use(cors({
//     origin: process.env.CLIENT_URL,
//     //origin ma gayera * garna ni pauxa 
//     credentials: true,
// })
// );

// app.use(express.json());
// //req.body is undefined unless we use express.json() middleware
// app.use(cookieParser());
// app.use(logger);
// app.use("/uploads/avatars", express.static(path.join(UPLOADS_ROOT, "avatars"), { maxAge: "7d" }));





// app.get("/",(req,res)=>{
//     res.send("backend says hello")
// });

// app.get("/api/health",(req,res)=>{
//     res.json({
//         status:"OK",
//         message:"Server is healthy"
//     });
// });
// // app.use("/api/students",studentsRoutes);

// app.use("/api/students",protect,studentsRoutes);
// app.use("/api/auth", authRoutes);
// app.use("/api/profile",protect, profileRoutes);
// app.use("/api/courses", protect,courseRoutes);

// app.get("/api/about",(req,res)=>{
//     res.json({
//         project:"class",
//         version:"v1.1.0"
//     });
// });
// app.use(notFound);
// app.use(errorHandler);
// // app.listen((PORT),()=>{
// //     console.log(`server started on ${PORT}`);
// // });

// async function start(){
//     try{
//         await initDb();
//         app.listen(PORT,()=>{
//             console.log(`server started on ${PORT}`);
//         });
//     } catch (error) {
//         console.error("Error starting server:", error);
//     }
// }

// start();