# OmniCloud | Unlimited Glassmorphic Photo Storage

OmniCloud is a high-end, premium online photo storage application built with **Next.js**, featuring a stunning **glassmorphic interface** and a robust, "unlimited" storage architecture.

![OmniCloud Banner](https://images.unsplash.com/photo-1544391496-1ca7c9745b9e?auto=format&fit=crop&q=80&w=2000)

## ✨ Features

- 🔐 **Advanced Authentication**: Secure login, registration, and session management using JWT and HttpOnly cookies.
- 🎨 **Glassmorphic Design**: A state-of-the-art UI with beautiful blurs, gradients, and micro-animations.
- 🚀 **Unlimited Storage Architecture**: Dynamic storage management with a professional overview of your cloud usage.
- 📸 **Smart Gallery**: Masonry grid layout with advanced search and multi-select deletion.
- 💖 **Favorites & Actions**: Mark your best memories as favorites and view them in a dedicated space.
- 🛠️ **Account Management**: Self-service account deletion and profile management.
- 📱 **Fully Responsive**: Experience your memories on any device with a fluid, mobile-first design.

## 🛠️ Technology Stack

- **Framework**: Next.js (App Router)
- **Styling**: Vanilla CSS (Custom Design System)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Auth**: Custom JWT session logic with `jose` and `bcryptjs`
- **State**: React Context API
- **Persistence**: Local Storage & File-based JSON Database

## 🚀 Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## 🔒 Security Features

- **JWT Sessions**: Tokens are signed and stored in secure, encrypted cookies.
- **Password Hashing**: Industry-standard bcrypt hashing for user credentials.
- **Route Protection**: Global middleware ensures your private photos stay private.
- **Account Deletion**: Complete cleanup of user data upon account closure.

## 📄 License

This project is licensed under the MIT License.
