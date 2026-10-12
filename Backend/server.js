const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { connectDB, sequelize } = require("./Config/db.js"); 
const bannerRoutes = require("./Routes/banner.routes.js");
const faqRoutes = require("./Routes/faqRoutes");
const categoryRoutes = require("./Routes/categoryRoutes");
const blogRoutes=require("./Routes/blogRoutes.js")
const contactRoutes=require("./Routes/contact.routes.js")
const soluationRoutes=require("./Routes/soluationcategory.routes.js")
const partnerRoutes=require("./Routes/PartnerRoutes.js")
const VideoRoutes=require("./Routes/VideoRoute.js")
const feedbackRoutes=require("./Routes/feedbackRoutes.js")
const EmailOtp=require("./Routes/OTPRoutes.js")
const GetallUser=require("./Routes/GetalluserRoute.js")
const authRoutes=require("./Routes/auth.routes.js")
const AdminRoutes=require("./Routes/adminRoute.js")
const clientRoutes=require("./Routes/ClientRoute.js")
const LeadsRoutes=require("./Routes/lead.routes.js")
// server.js

const billingRoutes = require('./Routes/billing.routes.js');


const whmcsRoutes = require("./Routes/whmcs.routes");



const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Server is running",
  });
});

// Banner routes
app.use("/api/banners", bannerRoutes);
app.use("/api/faqs", faqRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/contact",contactRoutes)
app.use("/apis/categories",soluationRoutes)
app.use("/api/whmcs", whmcsRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/email", EmailOtp);
app.use("/api/pass",GetallUser)
app.use("/api/video", VideoRoutes);
app.use("/api/partners",partnerRoutes)
app.use("/api/auth",authRoutes)
app.use("/api/clients", clientRoutes);    
app.use("/api/admin/auth",AdminRoutes)
app.use("/api/leads",LeadsRoutes)

app.use('/api/billing', 
  billingRoutes
);



// Error handling middleware for multer
app.use((err, req, res, next) => {
  if (err.code === "FILE_TOO_LARGE") {
    return res.status(400).json({
      success: false,
      message: "File is too large. Max size is 5MB",
    });
  }
  if (err.message === "Only image files are allowed!") {
    return res.status(400).json({
      success: false,
      message: err.message,
    });
  }
  res.status(500).json({
    success: false,
    message: err.message || "Something went wrong",
  });
});


const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Connect
    // { alter: true }
    await connectDB();
    await sequelize.sync();
    console.log("Database synchronized (alter: true)");
    app.listen(PORT, () => {
      console.log(` Server running on port ${PORT}`);
    });
  } catch (error) {
    console.error("Failed to start server:", error);
    process.exit(1);
  }
};

startServer();