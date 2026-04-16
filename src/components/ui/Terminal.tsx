"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const commands = [
  "npm install ai-core-expertise",
  "initializing-ai-vectors...",
  "training-neural-layouts...",
  "optimizing-llm-latency [99.9%]",
  "yarn start yasirnoor-ai-engineer",
];

export default function Terminal() {
  const [text, setText] = useState("");
  const [commandIndex, setCommandIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);

  useEffect(() => {
    if (commandIndex >= commands.length) return;

    if (charIndex < commands[commandIndex].length) {
      const timeout = setTimeout(() => {
        setText((prev) => prev + commands[commandIndex][charIndex]);
        setCharIndex((prev) => prev + 1);
      }, 50);
      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setText((prev) => prev + "\n" + "> ");
        setCommandIndex((prev) => prev + 1);
        setCharIndex(0);
      }, 1000);
      return () => clearTimeout(timeout);
    }
  }, [charIndex, commandIndex]);

  return (
    <div className="w-full max-w-lg mx-auto bg-slate-950 rounded-xl border border-white/10 shadow-2xl overflow-hidden font-mono text-xs md:text-sm">
      {/* Header */}
      <div className="bg-slate-900 px-4 py-3 flex items-center gap-2 border-b border-white/5">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/50" />
          <div className="w-3 h-3 rounded-full bg-amber-500/50" />
          <div className="w-3 h-3 rounded-full bg-emerald-500/50" />
        </div>
        <span className="text-slate-500 ml-2">bash — yasirnoor-ai-engineer</span>
      </div>

      {/* Body */}
      <div className="p-6 text-slate-300 min-h-[200px] whitespace-pre-wrap">
        <span className="text-emerald-400">➜</span>{" "}
        <span className="text-indigo-400">~/yasirnoor-ai-engineer</span>{" "}
        <span className="text-slate-500">git:(</span>
        <span className="text-red-400">main</span>
        <span className="text-slate-500">)</span> {">"} {text}

        <motion.span
          animate={{ opacity: [1, 0] }}
          transition={{ repeat: Infinity, duration: 0.8 }}
          className="inline-block w-2 h-4 bg-primary ml-1 translate-y-0.5"
        />
      </div>
    </div>
  );
}
