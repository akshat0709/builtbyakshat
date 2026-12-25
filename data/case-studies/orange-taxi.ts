import type { CaseStudy } from "./types";

// Written from public information and the previous site. Rewrite from the source once it is available.
export const orangeTaxi: CaseStudy = {
  overview: {
    intro: [
      "Orange Taxi runs electric rides with chauffeurs in Delhi NCR. Riders see the fare before booking, follow the car on the way, and give the chauffeur a code at pickup. Chauffeurs have their own app, and the operations team manages the service from a dashboard.",
      "I built the dispatch platform that connects them during my internship.",
    ],
    why: "A chauffeur service with its own fleet needs booking, dispatch and operations to work as one system.",
    users: "Riders, chauffeurs, the operations team, and companies that book travel for staff.",
    approach: ["The database holds the current state of each ride. Phones subscribe to changes over Supabase Realtime, so the rider, the chauffeur and the operator see the same state without repeatedly asking for it."],
    contribution: {
      summary: "I was the software developer intern on this platform, from September to December 2026.",
      items: ["Dispatch on Supabase Realtime: ride requests, live driver location and in-ride chat", "In-app UPI payment flow with generated QR codes for driver cash handovers", "Row-level security for rider and dispatch records"],
    },
  },
  stack: [
    { area: "Frontend", items: [{ name: "React, TypeScript, Tailwind CSS", why: "Shared across the rider and driver experiences." }, { name: "TanStack Start", why: "Server rendering for the public pages, with typed routes. Installable as a web app." }] },
    { area: "Backend and database", items: [
      { name: "PostgreSQL on Supabase", why: "Rides, users and payments are closely related data, and row-level security limits who can read each record." },
      { name: "Supabase Realtime", why: "Pushes ride changes, location and chat to phones over one connection." },
    ] },
    { area: "Payments", items: [{ name: "UPI QR codes", why: "Riders pay with the app they already use, with the amount filled in." }] },
  ],
  architecture: {
    title: "How the parts relate",
    caption: "A high-level view. It leaves out internal services and provider details.",
    width: 1000,
    height: 440,
    boundaries: [{ label: "Supabase", x: 370, y: 20, w: 270, h: 400 }],
    nodes: [
      { id: "rider", label: "Rider app", short: "Rider", sub: "Book, track, pay", x: 40, y: 80, w: 200, h: 80, detail: "Shows the fare, tracks the car, holds the ride code and takes payment." },
      { id: "driver", label: "Driver app", short: "Driver", sub: "Accept, navigate, complete", x: 40, y: 280, w: 200, h: 80, detail: "Receives ride requests, shares location during a ride and checks the rider's code." },
      { id: "rt", label: "Realtime", sub: "Requests, location, chat", key: true, x: 405, y: 85, w: 200, h: 90, detail: "Sends each change to the people on that ride." },
      { id: "db", label: "PostgreSQL", short: "Database", sub: "Rides and access rules", x: 405, y: 275, w: 200, h: 90, detail: "Holds the ride record that every app agrees on. Row-level security limits each role to its own records." },
      { id: "admin", label: "Operations dashboard", short: "Operations", sub: "Rides, drivers, pricing", x: 760, y: 280, w: 210, h: 80, detail: "Used by the operations team." },
      { id: "upi", label: "UPI payment", short: "UPI", sub: "Generated QR code", x: 760, y: 90, w: 210, h: 80, detail: "The code carries the amount to pay." },
    ],
    edges: [
      { from: "rider", to: "rt", out: "r", in: "l-20" },
      { from: "driver", to: "rt", out: "r", in: "l+22" },
      { from: "db", to: "rt", out: "t", in: "b", label: "Changes" },
      { from: "admin", to: "db", out: "l+20", in: "r+20" },
      { from: "db", to: "upi", out: "r-25", in: "l", label: "Fare" },
    ],
  },
  implementation: [
    { title: "Three apps, one ride", body: ["The central problem is agreement. A rider can cancel at the moment a driver accepts, a phone can lose signal during a trip, and the operator still needs to know what is true. Keeping the ride's state in the database and pushing changes outward gives all three one answer."] },
    { title: "Payment", body: ["The app generates a UPI QR code with the amount already filled in, so nobody types it. That removes a common source of wrong payments."] },
  ],
  decisions: [],
  shots: [],
  shipped: ["Ride booking with the fare shown first", "Live tracking and in-ride chat", "UPI payment", "Rider and driver apps on both app stores"],
  planned: [],
  limitations: [],
};
