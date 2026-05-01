"use client";

import React, { useState } from "react";
import type { Dictionary } from "@/dictionaries";

export default function DuplicateRemover({ dict }: { dict: Dictionary['remover'] }) {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState("");
  
  // Options
  const [ignoreCase, setIgnoreCase] = useState(false);
  const [removeEmpty, setRemoveEmpty] = useState(true);
  const [trimWhitespace, setTrimWhitespace] = useState(true);
  const [sortAlphabetical, setSortAlphabetical] = useState(false);
  const [reverseLines, setReverseLines] = useState(false);

  // Stats
  const [stats, setStats] = useState({ total: 0, unique: 0, removed: 0 });
  const [copied, setCopied] = useState(false);

  const processText = () => {
    if (!input) {
      setOutput("");
      setStats({ total: 0, unique: 0, removed: 0 });
      return;
    }

    let lines = input.split(/\r?\n/);
    const initialCount = lines.length;

    if (trimWhitespace) {
      lines = lines.map(line => line.trim());
    }

    if (removeEmpty) {
      lines = lines.filter(line => line.length > 0);
    }

    const seen = new Set<string>();
    const uniqueLines: string[] = [];

    for (const line of lines) {
      const key = ignoreCase ? line.toLowerCase() : line;
      if (!seen.has(key)) {
        seen.add(key);
        uniqueLines.push(line);
      }
    }

    if (sortAlphabetical) {
      uniqueLines.sort((a, b) => {
        const aKey = ignoreCase ? a.toLowerCase() : a;
        const bKey = ignoreCase ? b.toLowerCase() : b;
        return aKey.localeCompare(bKey);
      });
    }

    if (reverseLines) {
      uniqueLines.reverse();
    }

    const finalCount = uniqueLines.length;

    setOutput(uniqueLines.join("\n"));
    setStats({
      total: initialCount,
      unique: finalCount,
      removed: initialCount - finalCount
    });
    setCopied(false);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(output);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy text: ", err);
    }
  };

  const handleDownload = () => {
    const blob = new Blob([output], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "unique_lines.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const handleClear = () => {
    setInput("");
    setOutput("");
    setStats({ total: 0, unique: 0, removed: 0 });
    setCopied(false);
  };

  return (
    <div className="w-full max-w-7xl mx-auto flex flex-col gap-8">
      {/* Options Panel */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 shadow-sm border border-slate-200 dark:border-slate-800">
        <h3 className="text-lg font-semibold mb-4 text-slate-800 dark:text-slate-100">{dict.optionsTitle}</h3>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          <label className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input type="checkbox" checked={ignoreCase} onChange={(e) => setIgnoreCase(e.target.checked)} className="peer sr-only" />
              <div className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 peer-checked:bg-indigo-500 peer-checked:border-indigo-500 transition-all flex items-center justify-center">
                <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{dict.ignoreCase}</span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input type="checkbox" checked={removeEmpty} onChange={(e) => setRemoveEmpty(e.target.checked)} className="peer sr-only" />
              <div className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 peer-checked:bg-indigo-500 peer-checked:border-indigo-500 transition-all flex items-center justify-center">
                <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{dict.removeEmpty}</span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input type="checkbox" checked={trimWhitespace} onChange={(e) => setTrimWhitespace(e.target.checked)} className="peer sr-only" />
              <div className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 peer-checked:bg-indigo-500 peer-checked:border-indigo-500 transition-all flex items-center justify-center">
                <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{dict.trimWhitespace}</span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input type="checkbox" checked={sortAlphabetical} onChange={(e) => setSortAlphabetical(e.target.checked)} className="peer sr-only" />
              <div className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 peer-checked:bg-indigo-500 peer-checked:border-indigo-500 transition-all flex items-center justify-center">
                <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{dict.sortAlphabetical}</span>
          </label>

          <label className="flex items-center space-x-3 cursor-pointer group">
            <div className="relative flex items-center">
              <input type="checkbox" checked={reverseLines} onChange={(e) => setReverseLines(e.target.checked)} className="peer sr-only" />
              <div className="w-5 h-5 rounded border-2 border-slate-300 dark:border-slate-600 peer-checked:bg-indigo-500 peer-checked:border-indigo-500 transition-all flex items-center justify-center">
                <svg className="w-3 h-3 text-white opacity-0 peer-checked:opacity-100" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
              </div>
            </div>
            <span className="text-sm font-medium text-slate-600 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">{dict.reverseLines}</span>
          </label>
        </div>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Input Section */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center h-8">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{dict.inputText}</h2>
            <button 
              onClick={handleClear}
              className="text-sm px-3 py-1.5 rounded-lg text-slate-600 hover:bg-slate-200 dark:text-slate-400 dark:hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-slate-400"
            >
              {dict.clearInput}
            </button>
          </div>
          <div className="relative flex-grow">
            <textarea
              className="w-full h-[500px] p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-700/50 bg-white dark:bg-slate-900/80 focus:ring-0 focus:border-indigo-500 dark:focus:border-indigo-500 outline-none resize-none transition-all dark:text-slate-300 font-mono text-[15px] leading-relaxed shadow-sm hover:border-slate-300 dark:hover:border-slate-600"
              placeholder={dict.inputPlaceholder}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              spellCheck="false"
            />
          </div>
        </div>

        {/* Output Section */}
        <div className="flex flex-col gap-3">
          <div className="flex justify-between items-center h-8">
            <h2 className="text-xl font-bold text-slate-800 dark:text-slate-100">{dict.result}</h2>
            <div className="flex gap-2">
              <button 
                onClick={handleCopy}
                disabled={!output}
                className="text-sm px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                {copied ? (
                  <>
                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path></svg>
                    {dict.copied}
                  </>
                ) : (
                  <>
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                    {dict.copy}
                  </>
                )}
              </button>
              <button 
                onClick={handleDownload}
                disabled={!output}
                className="text-sm px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-1.5 focus:outline-none focus:ring-2 focus:ring-slate-400"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path></svg>
                {dict.saveTxt}
              </button>
            </div>
          </div>
          <div className="relative flex-grow">
            <textarea
              className="w-full h-[500px] p-5 rounded-2xl border-2 border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/40 focus:ring-0 focus:border-indigo-500 dark:focus:border-indigo-500 outline-none resize-none transition-all dark:text-slate-300 font-mono text-[15px] leading-relaxed shadow-inner"
              placeholder={dict.outputPlaceholder}
              value={output}
              readOnly
              spellCheck="false"
            />
          </div>
        </div>

      </div>

      {/* Action Button & Stats */}
      <div className="flex flex-col sm:flex-row justify-between items-center gap-6 bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800">
        <button
          onClick={processText}
          className="w-full sm:w-auto px-10 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-lg rounded-xl shadow-lg shadow-indigo-200 dark:shadow-indigo-900/20 transition-all transform hover:-translate-y-0.5 active:translate-y-0 focus:outline-none focus:ring-4 focus:ring-indigo-500/50"
        >
          {dict.removeDuplicatesBtn}
        </button>
        
        <div className="flex gap-8 md:gap-12 w-full sm:w-auto justify-around sm:justify-end">
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-bold text-slate-500 uppercase tracking-widest mb-1">{dict.totalLines}</span>
            <span className="text-3xl font-black text-slate-800 dark:text-slate-100">{stats.total.toLocaleString()}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-bold text-emerald-500 uppercase tracking-widest mb-1">{dict.unique}</span>
            <span className="text-3xl font-black text-emerald-600 dark:text-emerald-400">{stats.unique.toLocaleString()}</span>
          </div>
          <div className="flex flex-col items-center">
            <span className="text-[11px] font-bold text-rose-500 uppercase tracking-widest mb-1">{dict.removed}</span>
            <span className="text-3xl font-black text-rose-600 dark:text-rose-400">{stats.removed.toLocaleString()}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
