Mini Event Platform

This is a full stack event management application built using React, Node.js, Express, and MongoDB.
Users can register, login, create events, and RSVP to events with proper capacity control.

Features
User Authentication

User registration

User login

Passwords are encrypted using bcrypt

JWT is used for authentication

Protected routes for logged-in users

Event Management

Authenticated users can:

Create events

View all upcoming events

Upload an image for an event

Edit and delete only the events they created

Each event contains:

Title

Description

Date & Time

Location

Capacity

Image

RSVP System

Users can RSVP to events

Capacity is strictly enforced

One user can RSVP only once per event

Overbooking is prevented

Users can join and leave events

Frontend

Built using React.js

Responsive design

Works on desktop, tablet, and mobile

Tech Stack

Frontend

React.js

React Router

Axios

CSS

Backend

Node.js

Express.js

MongoDB

Mongoose

JWT

bcrypt

Multer

Folder Structure
mini_event_platform
│
├── client
│   └── src
│       ├── components
│       ├── pages
│       ├── api.js
│       ├── App.jsx
│       └── main.jsx
│
├── server
│   ├── config
│   ├── controllers
│   ├── middleware
│   ├── models
│   ├── routes
│   ├── uploads
│   └── server.js
│
└── README.md
