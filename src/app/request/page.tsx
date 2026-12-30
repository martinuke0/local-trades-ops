"use client";

import { useState } from "react";
import { addCustomer, addJob } from "@/lib/store";

export default function RequestPage() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: "",
    service: "Plumbing",
    description: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const customer = addCustomer({
      name: form.name,
      phone: form.phone,
      address: form.address,
    });
    addJob({
      customerId: customer.id,
      service: form.service,
      description: form.description,
      status: "pending",
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="bg-white p-8 rounded-lg shadow text-center">
        <h2 className="text-2xl font-bold text-green-600 mb-4">Request Received!</h2>
        <p>We'll contact you shortly to schedule. (In production this notifies the tradesperson.)</p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Request Service</h1>
      <form onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow max-w-lg space-y-4">
        <div>
          <label className="block text-sm font-medium">Name</label>
          <input required className="w-full border rounded px-3 py-2" value={form.name} onChange={e => setForm({...form, name: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium">Phone</label>
          <input required className="w-full border rounded px-3 py-2" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium">Address</label>
          <input required className="w-full border rounded px-3 py-2" value={form.address} onChange={e => setForm({...form, address: e.target.value})} />
        </div>
        <div>
          <label className="block text-sm font-medium">Service</label>
          <select className="w-full border rounded px-3 py-2" value={form.service} onChange={e => setForm({...form, service: e.target.value})}>
            <option>Plumbing</option>
            <option>HVAC / AC</option>
            <option>Electrical</option>
            <option>Garage Door</option>
            <option>General Repair</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Description</label>
          <textarea required className="w-full border rounded px-3 py-2" rows={3} value={form.description} onChange={e => setForm({...form, description: e.target.value})} />
        </div>
        <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded font-medium hover:bg-blue-700">Submit Request</button>
      </form>
    </div>
  );
}
