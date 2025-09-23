Project: My Tunes - A Full-Stack Web Application
This project is a fully functional, full-stack web application built to fulfill the requirements of the SDC recruitment task. It consists of a static frontend landing page for a music service called "My Tunes" and a complete backend system with a database to handle a mailing list subscription feature.

Live Frontend Website: https://my-tunes-new-ver-frontend-git-main-jigyasa13s-projects.vercel.app?_vercel_share=QjrRZU9PVle2LIcIBOgnlSd3E0M0TfZU

Live Admin Panel: https://mytunes-new-ver-backend-1.onrender.com/subscribers

## Core Technologies Used
Frontend: HTML, CSS, JavaScript

Backend: Node.js with the Express.js framework

Database: SQLite for simple and persistent data storage

Version Control: Git and GitHub

Deployment:

Frontend deployed on Vercel.

Backend and Database deployed on Render.

## Key Features & Scenarios
This application demonstrates a complete Create, Read, and Delete (CRUD) workflow through its API endpoints and user interface.

### 1. Subscribing a New User (Create - POST)
This is the primary feature of the public-facing website.

How to Test:

Visit the live website: https://my-tunes-new-ver-frontend-git-main-jigyasa13s-projects.vercel.app?_vercel_share=QjrRZU9PVle2LIcIBOgnlSd3E0M0TfZU

Scroll down to the "Stay Updated!" section.

Enter a new email address into the input field and click "Subscribe".

Expected Scenarios:

Successful Subscription: If you enter a new, unique email, you will see a green success message: "Thank you for subscribing!". The email is now saved in the database.

Duplicate Email: If you try to subscribe with an email that is already in the database, you will see a red error message: "Error: This email is already subscribed.". This demonstrates proper error handling and data validation.

Server Not Connected: If the backend server is offline or unreachable, you will see a red error message: "Error: Could not connect to the server.".

### 2. Viewing All Subscribers (Read - GET)
This feature serves as an administrative panel to view all the data collected from the subscription form.

How to Test:

Visit the live admin panel URL: https://mytunes-new-ver-backend-1.onrender.com/subscribers

You will see a webpage listing every email that has successfully subscribed, with the most recent entries at the top.

### 3. Deleting a Subscriber (Delete - DELETE)
This feature completes the CRUD cycle by allowing the administrator to remove entries from the database directly from the admin panel.

How to Test:

Go to the admin panel: https://mytunes-new-ver-backend-1.onrender.com/subscribers

Click the red "Delete" button next to any email address.

A confirmation box will appear asking, "Are you sure?"

Click "OK".

Expected Result:

The email entry will be instantly removed from the webpage without a page reload.

The entry is now permanently deleted from the database.

This project successfully demonstrates the ability to build, deploy, and manage a full-stack application with a clear separation between a user-facing frontend and a data-handling backend.
