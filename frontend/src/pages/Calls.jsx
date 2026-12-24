
import { useState } from "react";

function Calls() {
    const [isMuted, setIsMuted] = useState(false);
    const [cameraOn, setCameraOn] = useState(true);
    const [callStarted, setCallStarted] = useState(false);

    return (
        <div className="min-h-screen bg-slate-950 text-white p-5 md:p-10">

            <div className="max-w-7xl mx-auto">

                {/* Header */}
                <div className="flex justify-between items-center mb-8">
                    <div>
                        <p className="text-cyan-400 font-semibold">
                            CIRCLEUP / CONNECT
                        </p>

                        <h1 className="text-3xl md:text-4xl font-bold mt-2">
                            Group Calls 🎥
                        </h1>

                        <p className="text-slate-400 mt-2">
                            Connect with your friends, wherever they are.
                        </p>
                    </div>

                    <div className="bg-green-500/10 text-green-400 px-4 py-2 rounded-full text-sm">
                        ● Call interface
                    </div>
                </div>

                {/* Call area */}
                <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5">

                    <div className="flex justify-between items-center mb-5">
                        <div>
                            <h2 className="font-bold text-xl">
                                CircleUp Friends Room
                            </h2>
                            <p className="text-slate-400 text-sm mt-1">
                                Demo call screen
                            </p>
                        </div>

                        <span className="text-sm text-cyan-300">
                            {callStarted ? "Call started" : "Waiting to start"}
                        </span>
                    </div>

                    {/* Video participants */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                        <div className="h-72 bg-gradient-to-br from-violet-900 to-slate-800 rounded-2xl flex flex-col items-center justify-center">
                            <div className="w-24 h-24 bg-violet-500 rounded-full flex items-center justify-center text-4xl">
                                👤
                            </div>

                            <h3 className="font-semibold mt-4">You</h3>

                            <p className="text-slate-300 text-sm">
                                {isMuted ? "Microphone muted" : "Microphone on"}
                            </p>

                            {!cameraOn && (
                                <p className="text-yellow-300 text-sm mt-2">
                                    Camera is off
                                </p>
                            )}
                        </div>

                        <div className="h-72 bg-gradient-to-br from-cyan-900 to-slate-800 rounded-2xl flex flex-col items-center justify-center">
                            <div className="w-24 h-24 bg-cyan-500 rounded-full flex items-center justify-center text-4xl">
                                👥
                            </div>

                            <h3 className="font-semibold mt-4">Friend</h3>

                            <p className="text-slate-300 text-sm">
                                Waiting for participant
                            </p>
                        </div>

                    </div>

                    {/* Call controls */}
                    <div className="flex flex-wrap justify-center gap-4 mt-8">

                        <button
                            onClick={() => setIsMuted(!isMuted)}
                            className={`px-6 py-4 rounded-xl font-semibold ${
                                isMuted
                                    ? "bg-yellow-600"
                                    : "bg-slate-700 hover:bg-slate-600"
                            }`}
                        >
                            {isMuted ? "🔇 Unmute" : "🎤 Mute"}
                        </button>

                        <button
                            onClick={() => setCameraOn(!cameraOn)}
                            className={`px-6 py-4 rounded-xl font-semibold ${
                                !cameraOn
                                    ? "bg-yellow-600"
                                    : "bg-slate-700 hover:bg-slate-600"
                            }`}
                        >
                            {cameraOn ? "📷 Camera Off" : "📷 Camera On"}
                        </button>

                        {!callStarted ? (
                            <button
                                onClick={() => setCallStarted(true)}
                                className="px-6 py-4 bg-green-600 hover:bg-green-700 rounded-xl font-semibold"
                            >
                                Start Call
                            </button>
                        ) : (
                            <button
                                onClick={() => setCallStarted(false)}
                                className="px-6 py-4 bg-red-600 hover:bg-red-700 rounded-xl font-semibold"
                            >
                                📞 End Call
                            </button>
                        )}

                    </div>
                </div>

                <button
                    onClick={() => window.location.href = "/dashboard"}
                    className="mt-8 px-6 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-xl font-semibold"
                >
                    ← Back to Dashboard
                </button>

            </div>
        </div>
    );
}

export default Calls;
