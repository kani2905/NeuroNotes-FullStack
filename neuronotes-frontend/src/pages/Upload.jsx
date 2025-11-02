import { useState } from "react";

export default function Upload() {
  const [file, setFile] = useState(null);
  const [youtubeLink, setYoutubeLink] = useState("");

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white px-6">
      <div className="bg-gray-800 p-8 rounded-2xl shadow-xl w-full max-w-lg space-y-6">
        
        {/* Heading */}
        <h2 className="text-3xl font-bold text-center text-blue-400">
          Upload Your Lecture 🎥
        </h2>
        <p className="text-center text-gray-300">
          Choose a file or paste a YouTube link to get AI-generated notes.
        </p>

        {/* File Upload */}
        <div className="border-2 border-dashed border-gray-600 p-6 rounded-xl text-center hover:border-blue-400 transition">
          <input
            type="file"
            accept="audio/*,video/*"
            onChange={(e) => setFile(e.target.files[0])}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="cursor-pointer text-blue-400 font-semibold"
          >
            {file ? file.name : "Click to upload audio/video file"}
          </label>
        </div>

        {/* OR Divider */}
        <div className="flex items-center gap-4">
          <hr className="flex-grow border-gray-700" />
          <span className="text-gray-400">OR</span>
          <hr className="flex-grow border-gray-700" />
        </div>

        {/* YouTube Link Input */}
        <input
          type="text"
          placeholder="Paste YouTube link here"
          value={youtubeLink}
          onChange={(e) => setYoutubeLink(e.target.value)}
          className="w-full p-3 rounded-lg bg-gray-700 border border-gray-600 focus:border-blue-400 focus:ring focus:ring-blue-300 focus:outline-none"
        />

        {/* Upload Button */}
        <button
          className="w-full py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition"
          onClick={() => alert("Upload feature will connect to backend soon 🚀")}
        >
          Generate Notes ✨
        </button>
      </div>
    </div>
  );
}
