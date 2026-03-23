"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-navy-900 border-b border-navy-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="text-xl font-bold text-white">
            Speaker Database
          </Link>
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="text-navy-200 hover:text-white transition">
              หน้าแรก
            </Link>
            <Link href="/events" className="text-navy-200 hover:text-white transition">
              อีเวนต์
            </Link>
            <Link href="/coming-events" className="text-navy-200 hover:text-white transition">
              อีเวนต์ที่กำลังจะมาถึง
            </Link>
            <Link
              href="/admin/dashboard"
              className="bg-navy-600 hover:bg-navy-500 text-white px-4 py-2 rounded-lg transition"
            >
              Admin
            </Link>
          </div>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-navy-200 hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link href="/" className="block text-navy-200 hover:text-white py-1" onClick={() => setIsOpen(false)}>
              หน้าแรก
            </Link>
            <Link href="/events" className="block text-navy-200 hover:text-white py-1" onClick={() => setIsOpen(false)}>
              อีเวนต์
            </Link>
            <Link href="/coming-events" className="block text-navy-200 hover:text-white py-1" onClick={() => setIsOpen(false)}>
              อีเวนต์ที่กำลังจะมาถึง
            </Link>
            <Link href="/admin/dashboard" className="block text-navy-200 hover:text-white py-1" onClick={() => setIsOpen(false)}>
              Admin
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}
