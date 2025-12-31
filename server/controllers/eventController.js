const Event = require("../models/Event");

exports.createEvent = async (req, res) => {
  const event = await Event.create({
    ...req.body,
    createdBy: req.user.id
  });
  res.status(201).json(event);
};

exports.getEvents = async (req, res) => {
  const events = await Event.find({ date: { $gte: new Date() } });
  res.json(events);
};
