"use client";
import { Camera } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-gray-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <a href="#" className="text-xl font-bold font-mono">
          <span className="text-[var(--cyan)]">DevX</span>
          <span className="text-white">Deploy</span>
        </a>
        <p className="text-gray-500">DevxDeploy © 2025</p>
        <div className="flex gap-4">
          <a href="https://instagram.com/devxdeploy.ai" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[var(--cyan)] transition-colors">
            <Camera className="w-5 h-5" />
          </a>
        </div>
      </div>
    </footer>
  );
}