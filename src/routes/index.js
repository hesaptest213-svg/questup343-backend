import express from "express";

const router = express.Router();

router.get("/health", (req, res) => {
  res.json({
    success: true,
    message: "QuestUp API çalışıyor",
    timestamp: new Date().toISOString()
  });
});

router.get("/app/bootstrap", (req, res) => {
  res.json({
    success: true,
    data: {
      tasks: [],
      qrHunts: [],
      notifications: [],
      featureFlags: {},
      wallet: {
        coin: 0,
        xp: 0
      }
    }
  });
});

router.get("/qr-hunts", (req, res) => {
  res.json({
    success: true,
    data: []
  });
});

router.get("/tasks/daily", (req, res) => {
  res.json({
    success: true,
    data: []
  });
});

export default router;
