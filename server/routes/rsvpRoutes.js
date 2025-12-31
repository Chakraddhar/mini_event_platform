const express = require("express");
const mongoose = require("mongoose");
const Event = require("../models/Event");
const RSVP = require("../models/RSVP");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/:eventId", auth, async (req, res) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    const event = await Event.findById(req.params.eventId).session(session);
    if (!event) throw "Event not found";

    if (event.attendees.length >= event.capacity)
      return res.status(400).json({ message: "Event full" });

    const existing = await RSVP.findOne({
      user: req.user.id,
      event: event._id
    }).session(session);

    if (existing)
      return res.status(400).json({ message: "Already RSVP'd" });

    await RSVP.create([{ user: req.user.id, event: event._id }], { session });

    event.attendees.push(req.user.id);
    await event.save({ session });

    await session.commitTransaction();
    res.json({ message: "RSVP successful" });

  } catch (err) {
    await session.abortTransaction();
    res.status(400).json({ message: "RSVP failed" });
  } finally {
    session.endSession();
  }
});

module.exports = router;
