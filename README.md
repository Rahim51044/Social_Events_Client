# Social Events Platform

A full-stack web application for discovering, creating, managing, and joining social events. Designed to connect people through local events like conferences, workshops, art exhibitions, and more.

## 🌐 Live URL
[https://your-live-site-url.vercel.app](https://social-events-e0c92.web.app/)

> Replace the above link with your actual deployed URL on Vercel or other hosting platform.

---

## 🎯 Purpose

The purpose of this project is to create a dynamic platform where users can:
- Explore upcoming events
- Create and manage their own events
- Join events organized by others
- View and update event details securely

---

## 🚀 Key Features

- 🔐 **Authentication**: Firebase + JWT for secure user login/registration
- 🔒 **Private Routes**: Access control based on user login status
- 📅 **Event Management**: CRUD operations for events (create, read, update, delete)
- 🔍 **Dynamic Routing**: With `react-router` to access individual event details
- 🎨 **Theming**: Light and dark mode using DaisyUI and TailwindCSS
- 📈 **Filtering/Search**: Find events by type, keyword, or date
- 🧾 **Error Handling**: Custom 404 page for undefined routes

---

## 📦 NPM Packages Used

| Package                     | Purpose                                |
|----------------------------|----------------------------------------|
| `react-router-dom`         | Client-side routing                    |
| `firebase`                 | Authentication and token management    |
| `axios`                    | HTTP requests to backend               |
| `sweetalert2`              | Alert modals for user interaction      |
| `jsonwebtoken`             | Token creation and verification (Backend) |
| `cors`, `dotenv`           | Backend security and environment setup |
| `express`, `mongodb`       | Server and database (Node.js backend)  |
| `tailwindcss`, `daisyui`   | Styling and UI components              |

---

## 🗂️ Project Structure

