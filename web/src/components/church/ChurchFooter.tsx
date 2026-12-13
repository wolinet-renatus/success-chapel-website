import React from 'react'
import Link from 'next/link'
import { ExternalLink, MapPin, Radio, Youtube } from 'lucide-react'

export function ChurchFooter() {
  return (
    <footer className="border-t border-white/10 bg-[#08172C] text-slate-300 pb-24">
      <div className="container mx-auto grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Identity */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-md">
              <img
                src="/images/church/scc-logo.png"
                alt="Success of Christ Church Logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="font-bold text-white">Success Chapel</div>
              <div className="text-xs text-slate-400">Success of Christ Church</div>
            </div>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            &ldquo;All things are possible by faith&rdquo; — Luke 9:23. Raising a family of
            inclusive believers empowered to know Jesus in person and prosper spiritually,
            financially, and in health.
          </p>
          <p className="text-xs text-slate-500">
            Registered under CAP. 337 (Reg. No. 22292) · Member of CPCT
          </p>
        </div>

        {/* Service Times & Locations */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#F5D061]">
            Worship With Us
          </h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Dodoma HQ:</strong> Nzinje Zuzu, Dodoma, Tanzania
              </span>
            </li>
            <li className="flex items-start gap-2">
              <MapPin className="h-4 w-4 text-[#D4A017] shrink-0 mt-0.5" />
              <span>
                <strong className="text-white">Dar es Salaam Branch:</strong> Services Active
              </span>
            </li>
            <li className="text-xs text-slate-400 pt-1">
              Services: <strong className="text-slate-200">Wednesday · Friday · Sunday</strong>
            </li>
          </ul>
        </div>

        {/* Digital Channels */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#F5D061]">
            Digital Ministry
          </h3>
          <ul className="space-y-2.5 text-sm">
            <li>
              <a
                href="https://www.youtube.com/@rev.dr.sakomayrick4464"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition"
              >
                <Youtube className="h-4 w-4 text-red-400" />
                <span>Rev. Dr. Sako Mayrick — YouTube</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </li>
            <li>
              <a
                href="https://onlineradiobox.com/tz/success/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 hover:text-white transition"
              >
                <Radio className="h-4 w-4 text-[#F5D061]" />
                <span>Success Online Radio (24/7)</span>
                <ExternalLink className="h-3 w-3 opacity-60" />
              </a>
            </li>
          </ul>
        </div>

        {/* Quick Links */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#F5D061]">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/#visit" className="hover:text-white transition">
                Plan Your Visit
              </Link>
            </li>
            <li>
              <Link href="/about" className="hover:text-white transition">
                About Success Chapel
              </Link>
            </li>
            <li>
              <Link href="/events" className="hover:text-white transition">
                Events Calendar
              </Link>
            </li>
            <li>
              <Link href="/sermons" className="hover:text-white transition">
                Sermon Archive
              </Link>
            </li>
            <li>
              <Link href="/radio" className="hover:text-white transition">
                Success Online Radio
              </Link>
            </li>
            <li>
              <Link href="/give" className="hover:text-white transition">
                Online Giving
              </Link>
            </li>
            <li>
              <Link href="/#connect" className="hover:text-white transition">
                Prayer Requests &amp; Connection Card
              </Link>
            </li>
            <li>
              <Link href="/admin" className="text-xs text-slate-500 hover:text-slate-300 transition">
                Staff CMS Login
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 py-5 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} Success of Christ Church (Success Chapel). All rights reserved.</p>
          <p>www.successchapel.or.tz</p>
        </div>
      </div>
    </footer>
  )
}
