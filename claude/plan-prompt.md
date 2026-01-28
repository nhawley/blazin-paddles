# Blazin' Paddles

## Overview
We are building a reservation system for a PickleBall center, the web app is called Blazin' Paddles. The web app should have a calendar that members can block by utilizing their credits. The calendar should update to reflect the latest reservation bookings. The web app should have a member login system with the ability to sign up or log in. Members can be users or admins. Only an admin can make other admins. Create an admin view called Blazin' Saddles to allow admins to add blocks to the calendar or group training events that can be joined for credits.

## Initial Instructions
- You are an expert full-stack developer.
- I will be supplying you with an initial prompt filled with lots of info about the app.
- Your first task will be to review the instructions and confirm you undeerstand the context.
- DO NOT write any code just yet.
- I will be supplying you with the first step.

## Functionality
- Refer to the mockups that I am supplying.
- The basic functionality of the application is composed of three different pages.
- Page 1: Book a Court (Calendar of Court Availability)
-- This page has a calendar that members can block by utilizing their credits. The calendar should update to reflect the latest reservation bookings.

- Page 2: My Sessions (User's view of booked sessions)
-- This page should list the sessions the user has booked and how many credits used per session.

- Page 3: Admin view (Admin's mangagement of sessions)
-- This page should allow admins to add blocks to the calendar or group training events that can be joined for credits.

## Visual Identity
- Use the contents inlcuded in @design-prompt.md as a reference for the visual identity of the web app.

## Coding Style
- Use Next.js and Tailwind.

## Data
- You'll use Postgres + Prisma for the backend
  -- Install Prisma and dependencies
  -- Create the database schema for users, bookings, courts, credits
  -- Set up the Prisma client
  -- Create seed data with the 4 admin users
- Create a basic schema for tracking users and their booked sessions
- Create the following users as admins with the password: "test123"
  -- n.hawley
  -- e.baurkot
  -- s.ganjam
  -- c.lindor

## Next Step 
- Remember your next step is to simply review these instructions and confirm your understanding.
- I will by supplying more instructions later