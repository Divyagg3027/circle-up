
import { useState } from "react";

function Admin() {
    const [activeTab, setActiveTab] = useState("Overview");

    const stats = [
        { title: "Total Members", value: "1,250", icon: "👥" },
        { title: "Active Groups", value: "86", icon: "🌐" },
        { title: "Total Events", value: "142", icon: "📅" },
        { title: "Reported Issues", value: "08", icon: "⚠️" },
    ];

    const members = [
        { name: "Arun Kumar", email: "arun@gmail.com", role: "Member", status: "Active" },
        { name: "Priya S", email: "priya@gmail.com", role: "Admin", status: "Active" },
        { name: "Rahul M", email: "rahul@gmail.com", role: "Member", status: "Pending" },
        { name: "Divya R", email: "divya@gmail.com", role: "Member", status: "Active" },
    ];

    return (
        <div className="min-h-screen bg-slate-950 text-white flex">

            {/* Sidebar */}
            <aside className="w-64 bg-slate-900 p-6 hidden md:block">
                <h1 className="text-2xl font-bold text-violet-400 mb-10">
                    CircleUp
                </h1>

                <p className="text-xs text-slate-400 mb-4">
                    ADMIN PANEL
                </p>

                {["Overview", "Members", "Groups", "Reports", "Settings"].map(item => (
                    <button
                        key={item}
                        onClick={() => setActiveTab(item)}
                        className={`w-full text-left p-3 rounded-xl mb-2 ${
                            activeTab === item
                                ? "bg-violet-600 text-white"
                                : "text-slate-300 hover:bg-slate-800"
                        }`}
                    >
                        {item}
                    </button>
                ))}

                <button
                    onClick={() => window.location.href = "/dashboard"}
                    className="w-full text-left p-3 mt-10 text-red-400 hover:bg-slate-800 rounded-xl"
                >
                    ← Back to Dashboard
                </button>
            </aside>

            {/* Main content */}
            <main className="flex-1 p-5 md:p-10">

                <div className="flex flex-wrap justify-between items-center gap-4 mb-10">
                    <div>
                        <p className="text-slate-400 text-sm">
                            CircleUp / Admin
                        </p>
                        <h2 className="text-3xl font-bold mt-2">
                            {activeTab}
                        </h2>
                        <p className="text-slate-400 mt-2">
                            Manage your CircleUp community.
                        </p>
                    </div>

                    <div className="bg-slate-900 px-5 py-3 rounded-xl">
                        <span className="text-violet-400">●</span>
                        Admin
                    </div>
                </div>

                {activeTab === "Overview" && (
                    <>
                        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-10">
                            {stats.map(stat => (
                                <div
                                    key={stat.title}
                                    className="bg-slate-900 border border-slate-800 p-6 rounded-2xl"
                                >
                                    <div className="text-3xl mb-4">{stat.icon}</div>
                                    <p className="text-slate-400">{stat.title}</p>
                                    <h3 className="text-3xl font-bold mt-2">
                                        {stat.value}
                                    </h3>
                                </div>
                            ))}
                        </div>

                        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">
                            <h3 className="text-xl font-semibold mb-5">
                                Recent Members
                            </h3>

                            <div className="overflow-x-auto">
                                <table className="w-full text-left min-w-[550px]">
                                    <thead className="text-slate-400 border-b border-slate-700">
                                        <tr>
                                            <th className="p-3">Name</th>
                                            <th className="p-3">Email</th>
                                            <th className="p-3">Role</th>
                                            <th className="p-3">Status</th>
                                        </tr>
                                    </thead>

                                    <tbody>
                                        {members.map(member => (
                                            <tr
                                                key={member.email}
                                                className="border-b border-slate-800"
                                            >
                                                <td className="p-3">{member.name}</td>
                                                <td className="p-3 text-slate-400">
                                                    {member.email}
                                                </td>
                                                <td className="p-3">{member.role}</td>
                                                <td className="p-3">
                                                    <span className={
                                                        member.status === "Active"
                                                            ? "text-green-400"
                                                            : "text-yellow-400"
                                                    }>
                                                        {member.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </>
                  )}

                {activeTab !== "Overview" && (
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8">
                        <h3 className="text-xl font-semibold mb-3">
                            {activeTab} Management
                        </h3>
                        <p className="text-slate-400">
                            This section is ready for the next management feature.
                            Real data and management actions will be connected
                            when the backend APIs are available.
                        </p>
                    </div>
                )}

            </main>
        </div>
    );
}

export default Admin;
