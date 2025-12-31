const express = require("express");
const multer = require("multer");
const Event = require("../models/Event");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

/* Multer config */
const storage = multer.diskStorage({
  destination: "uploads/",
  filename: (req, file, cb) =>
    cb(null, Date.now() + "-" + file.originalname),
});
const upload = multer({ storage });

/* View events */
router.get("/", async (req, res) => {
  const events = await Event.find({ date: { $gte: new Date() } });
  res.json(events);
});

/* Create event */
router.post("/", auth, upload.single("image"), async (req, res) => {
  const event = await Event.create({
    ...req.body,
    image: req.file?.filename,
    createdBy: req.user.id,
    attendees: []
  });

  res.status(201).json(event);
});

/* Edit event */
router.put("/:id", auth, async (req, res) => {
  const event = await Event.findOneAndUpdate(
    { _id: req.params.id, createdBy: req.user.id },
    req.body,
    { new: true }
  );
  res.json(event);
});

/* Delete event */
router.delete("/:id", auth, async (req, res) => {
  await Event.findOneAndDelete({
    _id: req.params.id,
    createdBy: req.user.id
  });
  res.json({ message: "Event deleted" });
});

module.exports = router;
