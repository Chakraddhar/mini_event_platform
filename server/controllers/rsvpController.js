const Event = require("../models/Event");
const RSVP = require("../models/RSVP");

exports.joinEvent = async (req, res) => {
  const eventId = req.params.id;

  const session = await Event.startSession();
  session.startTransaction();

  try {
    const event = await Event.findById(eventId).session(session);

    if (!event) throw "Event not found";
    if (event.attendeesCount >= event.capacity)
      return res.status(400).json({ message: "Event full" });

    await RSVP.create([{ user: req.user.id, event: eventId }], { session });

    event.attendeesCount += 1;
    await event.save({ session });

    await session.commitTransaction();
    res.json({ message: "RSVP successful" });
  } catch (err) {
    await session.abortTransaction();
    res.status(400).json({ message: "RSVP failed" });
  } finally {
    session.endSession();
  }
};
