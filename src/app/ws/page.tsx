"use client";

import { useEffect, useState } from "react";

 
type Service = {
  serviceId: string;
  serviceName: string;
  price: string;
  duration: string;
};

const branches = [
  { name: "Andheri West", pincode: "400058" },
  { name: "Andheri East", pincode: "400069" },
  { name: "Bandra West", pincode: "400050" },
];

const staffList = ["Rahul", "Amit", "Neha"];

const timeSlots = ["10:00 AM", "11:00 AM", "1:00 PM", "3:00 PM", "5:00 PM"];

export default function WhatsAppBookingFlow() {

const [selectedDate, setSelectedDate] = useState("");
  const [step, setStep] = useState<
    "start" | "branch" | "service" | "staff" | "date" | "time" | "done"
  >("start");

  const [services, setServices] = useState<Service[]>([]);
  const [selected, setSelected] = useState<any>({});
  const [messages, setMessages] = useState<any[]>([]);
  const [input, setInput] = useState("");

  // ---------------- SEND MESSAGE ----------------
  const sendMessage = () => {
    if (!input.trim()) return;

    const text = input.toLowerCase();

    setMessages((p) => [...p, { from: "user", text: input }]);
    setInput("");

    // greeting detection
    if (
      step === "start" &&
      ["hi", "hello", "hey", "hii", "helo"].some((w) =>
        text.includes(w)
      )
    ) {
      setMessages((p) => [
        ...p,
        { from: "bot", text: "👋 Welcome to GlowBiz" },
        { from: "bot", text: "Please select a branch 📍" },
      ]);

      setStep("branch");
    } else if (step === "start") {
      setMessages((p) => [
        ...p,
        { from: "bot", text: "Please type *hi* to start booking 🙂" },
      ]);
    }
  };

  // ---------------- SELECT BRANCH ----------------
  const selectBranch = (branch: any) => {
    setMessages((p) => [...p, { from: "user", text: branch.name }]);

    fetch(
      `https://cutpointbackend.onrender.com/api/customer/services/${branch.pincode}`
    )
      .then((res) => res.json())
      .then((data) => {
        setServices(data.services || []);
        setSelected({ branch });

        setMessages((p) => [
          ...p,
          { from: "bot", text: "Please select a service 👇" },
        ]);

        setStep("service");
      });
  };

  const selectService = (service: Service) => {
    setSelected((p: any) => ({ ...p, service }));

    setMessages((p) => [
      ...p,
      { from: "user", text: service.serviceName },
      { from: "bot", text: "Please select staff 👇" },
    ]);

    setStep("staff");
  };

  const selectStaff = (staff: string) => {
    setSelected((p: any) => ({ ...p, staff }));

    setMessages((p) => [
      ...p,
      { from: "user", text: staff },
      { from: "bot", text: "Please select date 📅" },
    ]);

    setStep("date");
  };

const selectDate = (date: string) => {
  setSelected((p: any) => ({ ...p, date }));

  const formattedDate = new Date(date).toDateString();

  setMessages((p) => [
    ...p,
    { from: "user", text: formattedDate },
    { from: "bot", text: "Please select time ⏰" },
  ]);

  setStep("time");
};


  const selectTime = (time: string) => {
    setSelected((p: any) => ({ ...p, time }));

    setMessages((p) => [
      ...p,
      { from: "user", text: time },
      {
        from: "bot",
        text:
          `✅ Booking Successful!\n\n` +
          `📍 Branch: ${selected.branch.name}\n` +
          `💇 Service: ${selected.service.serviceName}\n` +
          `👤 Staff: ${selected.staff}\n` +
          `📅 Date: ${selected.date}\n` +
          `⏰ Time: ${time}\n\n` +
          `Thank you for choosing GlowBiz 💛`,
      },
    ]);

    setStep("done");
  };

  return (
    <div className="max-w-md mx-auto h-screen bg-[#efeae2] flex flex-col">

      {/* HEADER */}
      <div className="bg-[#075E54] text-white p-3 font-semibold">
        GlowBiz WhatsApp Booking
      </div>

      {/* CHAT */}
      <div className="flex-1 overflow-y-auto p-3 space-y-2">

        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[75%] p-2 rounded text-sm whitespace-pre-line
              ${m.from === "user" ? "bg-[#dcf8c6] ml-auto" : "bg-white"}`}
          >
            {m.text}
          </div>
        ))}

        {step === "branch" &&
          branches.map((b) => (
            <button
              key={b.pincode}
              onClick={() => selectBranch(b)}
              className="w-full bg-white border rounded p-2 text-left"
            >
              📍 {b.name}
            </button>
          ))}

        {step === "service" &&
          services.map((s) => (
            <button
              key={s.serviceId}
              onClick={() => selectService(s)}
              className="w-full bg-white border rounded p-2 text-left"
            >
              {s.serviceName} — ₹{s.price}
            </button>
          ))}

        {step === "staff" &&
          staffList.map((s) => (
            <button
              key={s}
              onClick={() => selectStaff(s)}
              className="w-full bg-white border rounded p-2 text-left"
            >
              👤 {s}
            </button>
          ))}

        {step === "date" && (
  <div className="bg-white p-3 rounded border">
    <label className="text-sm text-gray-600 mb-1 block">
      📅 Select appointment date
    </label>

    <input
      type="date"
      value={selectedDate}
      min={new Date().toISOString().split("T")[0]}
      onChange={(e) => {
        const date = e.target.value;
        setSelectedDate(date);
        selectDate(date);
      }}
      className="w-full border rounded px-3 py-2 text-sm"
    />
  </div>
)}


        {step === "time" &&
          timeSlots.map((t) => (
            <button
              key={t}
              onClick={() => selectTime(t)}
              className="w-full bg-white border rounded p-2 text-left"
            >
              ⏰ {t}
            </button>
          ))}
      </div>

      {/* INPUT */}
      <div className="p-2 bg-white flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message"
          className="flex-1 border rounded px-3 py-2 text-sm"
        />
        <button
          onClick={sendMessage}
          className="bg-[#075E54] text-white px-4 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
}
