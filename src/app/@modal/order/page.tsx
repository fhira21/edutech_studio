"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

const SERVICE_TYPES = [
    "Website / Web App",
    "Mobile App",
    "Academic Task",
    "Thesis / Final Project",
    "Proposal / Report",
    "Other",
];

export default function OrderModal() {
    const router = useRouter();

    const [step, setStep] = useState(1);
    const [form, setForm] = useState({
        name: "",
        service: "",
        description: "",
        tools: "",
        requirements: "",
        deadline: "",
        contactMethod: "",
    });

    // 🔹 Build message dynamically
    const buildMessage = () => {
        let msg = `Hello, my name is ${form.name || "—"}.\n\n`;

        if (form.service) {
            msg += `I would like to get help with *${form.service}*.\n`;
        }

        if (form.description) {
            msg += `\nDescription:\n${form.description}`;
        }

        if (form.tools) {
            msg += `\n\nFramework / Tools:\n${form.tools}`;
        }

        if (form.requirements) {
            msg += `\n\nAdditional requirements:\n${form.requirements}`;
        }

        if (form.deadline) {
            msg += `\n\nDeadline:\n${form.deadline}`;
        }

        return msg;
    };

    const handleSubmit = () => {
        const message = encodeURIComponent(buildMessage());

        if (form.contactMethod === "whatsapp") {
            window.location.href = `https://wa.me/6285176700253?text=${message}`;
        }

        if (form.contactMethod === "telegram") {
            window.location.href = `https://t.me/USERNAME?text=${message}`;
        }

        if (form.contactMethod === "email") {
            window.location.href = `mailto:studioedutech@gmail.com?subject=Project Inquiry&body=${message}`;
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm px-4">
            <div className="w-full max-w-xl bg-white rounded-3xl p-8 shadow-xl relative">

                {/* Close */}
                <button
                    onClick={() => router.back()}
                    className="absolute top-5 right-5 text-gray-400 hover:text-gray-600 text-lg"
                >
                    ✕
                </button>

                {/* STEP 1 – FORM */}
                {step === 1 && (
                    <>
                        <div className="mb-6">
                            <h2 className="text-2xl font-extrabold mb-2">
                                Project Details
                            </h2>
                            <p className="text-sm text-gray-500">
                                Tell us briefly about your project or academic task.
                            </p>
                        </div>

                        <div className="space-y-5">

                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Your Name <span className="text-red-500">*</span>
                                </label>
                                <input
                                    type="text"
                                    placeholder="e.g. John Doe"
                                    className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                    value={form.name}
                                    onChange={(e) =>
                                        setForm({ ...form, name: e.target.value })
                                    }
                                />
                            </div>

                            {/* Description */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Project Description
                                </label>
                                <textarea
                                    placeholder="Describe what you need help with (optional)"
                                    rows={4}
                                    className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                    value={form.description}
                                    onChange={(e) =>
                                        setForm({ ...form, description: e.target.value })
                                    }
                                />
                            </div>

                            {/* Tools */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Framework / Tools
                                </label>
                                <input
                                    type="text"
                                    placeholder="React, Flutter, SPSS, Excel, or 'not sure'"
                                    className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                    value={form.tools}
                                    onChange={(e) =>
                                        setForm({ ...form, tools: e.target.value })
                                    }
                                />
                            </div>

                            {/* Requirements */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Additional Requirements
                                </label>
                                <textarea
                                    placeholder="Revisions, campus format, presentation-ready, etc. (optional)"
                                    rows={2}
                                    className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                    value={form.requirements}
                                    onChange={(e) =>
                                        setForm({ ...form, requirements: e.target.value })
                                    }
                                />
                            </div>

                            {/* Deadline */}
                            <div>
                                <label className="block text-sm font-medium mb-1">
                                    Deadline
                                </label>
                                <input
                                    type="date"
                                    className="w-full border rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-primary/40"
                                    value={form.deadline}
                                    onChange={(e) =>
                                        setForm({ ...form, deadline: e.target.value })
                                    }
                                />
                            </div>
                        </div>

                        {/* CTA */}
                        <div className="mt-8 flex justify-end">
                            <button
                                disabled={!form.name}
                                onClick={() => setStep(2)}
                                className="bg-primary text-white px-8 py-3 rounded-xl font-semibold disabled:opacity-40 hover:opacity-90 transition"
                            >
                                Continue
                            </button>
                        </div>
                    </>
                )}

                {/* STEP 2 – CONTACT METHOD */}
                {step === 2 && (
                    <>
                        <div className="mb-8 text-center">
                            <h2 className="text-2xl font-extrabold mb-2">
                                Choose Contact Method
                            </h2>
                            <p className="text-sm text-gray-500">
                                We will send your project details automatically.
                            </p>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                            <button
                                onClick={() => {
                                    setForm({ ...form, contactMethod: "whatsapp" });
                                    handleSubmit();
                                }}
                                className="border rounded-2xl px-4 py-5 text-sm font-semibold hover:bg-green-50 hover:border-green-400 transition"
                            >
                                WhatsApp
                            </button>

                            <button
                                onClick={() => {
                                    setForm({ ...form, contactMethod: "telegram" });
                                    handleSubmit();
                                }}
                                className="border rounded-2xl px-4 py-5 text-sm font-semibold hover:bg-blue-50 hover:border-blue-400 transition"
                            >
                                Telegram
                            </button>

                            <button
                                onClick={() => {
                                    setForm({ ...form, contactMethod: "email" });
                                    handleSubmit();
                                }}
                                className="border rounded-2xl px-4 py-5 text-sm font-semibold hover:bg-slate-50 hover:border-slate-400 transition"
                            >
                                Email
                            </button>
                        </div>

                        <div className="mt-6 text-center">
                            <button
                                onClick={() => setStep(1)}
                                className="text-sm text-gray-500 hover:underline"
                            >
                                ← Back to form
                            </button>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
}