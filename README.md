# WhatsApp Booking UI (Salon & Spa)

A WhatsApp-style booking flow UI built using **Next.js**, inspired by real-world salon appointment systems.

This project simulates how customers can book salon services through a WhatsApp-like chat experience.

---

## 🚀 Features

- WhatsApp-style chat UI
- Greeting-based flow (Hi / Hello to start)
- Branch selection
- Services fetched from live backend API
- Staff selection
- Calendar-based date selection
- Time slot selection
- Booking success confirmation
- Fixed header & input (like real WhatsApp)
- Auto-scroll chat experience

---

## 🧩 Booking Flow

1. User types **Hi / Hello**
2. Bot welcomes the user
3. User selects **Branch**
4. Services load from API
5. User selects **Service**
6. Select **Staff**
7. Choose **Date from calendar**
8. Select **Time slot**
9. Booking confirmation message shown

---

## 🔗 API Used

https://cutpointbackend.onrender.com/api/customer/services/${branch.pincode}


---

## 🛠️ Tech Stack

- Next.js 16 (App Router)
- TypeScript
- Tailwind CSS
- React Hooks
- REST API integration

---

## 📱 UI Preview

- Mobile-sized WhatsApp layout
- Fixed header and input
- Scrollable chat body
- Real chat-like interaction

---

## ⚙️ Installation & Run

```bash
npm install
npm run dev

Open in browser:
http://localhost:3000/ws


📂 Project Structure
src/
 └── app/
     └── ws/
         └── page.tsx
