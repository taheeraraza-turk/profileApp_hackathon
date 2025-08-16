import express from "express";
import cors from "cors";

const app = express();
app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(express.json());

// In-memory store for profile
let userProfile = {
  name: "Demo User",
  bio: "Demo bio",
  skills: ["HTML","CSS","JS"],
  slug: "demo-user",
  avatarUrl: "https://avatars.githubusercontent.com/u/9919?v=4",
  headline: "Frontend Developer",
  location: "Pakistan",
  projects: [
    { title: "Portfolio Builder", description: "A portfolio builder app", link: "#" },
    { title: "Task Tracker", description: "Trello inspired app", link: "#" }
  ]
};

// Router
const router = express.Router();

// Auth routes
router.post("/auth/register", (req, res) => {
  const { name, email, password } = req.body;
  res.json({ success: true, message: "User registered", user: { name, email } });
});

router.post("/auth/login", (req, res) => {
  const { email, password } = req.body;
  res.json({ success: true, message: "User logged in", user: { email } });
});

// Profile routes
router.post("/profile/upsert", (req, res) => {
  userProfile = { ...userProfile, ...req.body }; // merge update
  res.json({ success: true, message: "Profile updated", profile: userProfile });
});

router.put("/profile/upsert", (req, res) => {
  userProfile = { ...userProfile, ...req.body }; // merge update
  res.json({ success: true, message: "Profile updated (PUT)", profile: userProfile });
});

router.get("/profile/me", (req, res) => {
  res.json({ profile: userProfile }); // always return latest data
});

router.get("/profile/public", (req, res) => {
  const { slug } = req.query;
  res.json({ profile: { ...userProfile, name: `Public User ${slug}` } });
});

// Mount router under /api
app.use("/api", router);

// Root
app.get("/", (req, res) => res.send("Welcome to the backend"));

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));

export default app;
