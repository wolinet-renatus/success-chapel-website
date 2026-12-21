'use client'

import React from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ExternalLink, Mail, MapPin, Phone, Radio, Youtube } from 'lucide-react'
import type { CmsNavItem } from './ChurchHeader'

export interface FooterChurchData {
  churchName: string
  tagline: string
  registrationInfo: string
  visionText: string
  youtubeChannelUrl: string
  onlineRadioBoxUrl: string
  radioStationName: string
  contactEmail?: string
  contactPhone?: string
  whatsapp?: string
}

export interface FooterBranchItem {
  id: string | number
  name: string
  address: string
  city: string
  status: string
}

interface ChurchFooterProps {
  navItemsEn: CmsNavItem[]
  navItemsSw: CmsNavItem[]
  churchEn: FooterChurchData
  churchSw: FooterChurchData
  branchesEn: FooterBranchItem[]
  branchesSw: FooterBranchItem[]
}

export function ChurchFooter({
  navItemsEn,
  navItemsSw,
  churchEn,
  churchSw,
  branchesEn,
  branchesSw,
}: ChurchFooterProps) {
  const searchParams = useSearchParams()
  const lang = searchParams.get('lang') === 'sw' ? 'sw' : 'en'

  const navItems = lang === 'sw' && navItemsSw.length > 0 ? navItemsSw : navItemsEn
  const church = lang === 'sw' ? churchSw : churchEn
  const branches = lang === 'sw' && branchesSw.length > 0 ? branchesSw : branchesEn

  return (
    <footer className="border-t-4 border-[#ED8D37] bg-[#0B5190] text-[#FFFFFF] pb-24">
      <div className="container mx-auto grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-4">
        {/* Identity (CMS ChurchSettings) */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-xl bg-[#FFFFFF] p-1.5 shadow-md">
              <img
                src="/images/church/scc-logo.png"
                alt={church.churchName}
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <div className="font-extrabold text-[#FFFFFF]">Success Chapel</div>
              <div className="text-xs text-[#F7E31D]">{church.churchName}</div>
            </div>
          </div>
          {church.tagline && (
            <p className="text-sm font-semibold text-[#F7E31D]/95">{church.tagline}</p>
          )}
          {church.visionText && (
            <p className="text-sm leading-relaxed text-[#FFFFFF]/85 line-clamp-4">
              {church.visionText}
            </p>
          )}
          {church.registrationInfo && (
            <p className="text-xs text-[#B8BCC1]">{church.registrationInfo}</p>
          )}
        </div>

        {/* Service Times & Campuses (CMS ChurchBranches) */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#F7E31D]">
            {lang === 'sw' ? 'Abudu Nasi' : 'Worship With Us'}
          </h3>
          <ul className="space-y-2.5 text-sm text-[#FFFFFF]/90">
            {branches.map((branch) => (
              <li key={branch.id} className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-[#ED8D37] shrink-0 mt-0.5" />
                <span>
                  <strong className="text-[#FFFFFF]">{branch.name}:</strong>{' '}
                  {branch.address || branch.city}
                </span>
              </li>
            ))}
            {church.contactPhone && (
              <li className="flex items-center gap-2 pt-1 text-xs text-[#FFFFFF]/85">
                <Phone className="h-3.5 w-3.5 text-[#F7E31D] shrink-0" />
                <a href={`tel:${church.contactPhone}`} className="hover:text-[#F7E31D] transition">
                  {church.contactPhone}
                </a>
              </li>
            )}
            {church.contactEmail && (
              <li className="flex items-center gap-2 text-xs text-[#FFFFFF]/85">
                <Mail className="h-3.5 w-3.5 text-[#F7E31D] shrink-0" />
                <a
                  href={`mailto:${church.contactEmail}`}
                  className="hover:text-[#F7E31D] transition"
                >
                  {church.contactEmail}
                </a>
              </li>
            )}
          </ul>
        </div>

        {/* Digital Channels (CMS ChurchSettings & RadioSettings) */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#F7E31D]">
            {lang === 'sw' ? 'Huduma ya Kidijitali' : 'Digital Ministry'}
          </h3>
          <ul className="space-y-2.5 text-sm text-[#FFFFFF]/90">
            {church.youtubeChannelUrl && (
              <li>
                <a
                  href={church.youtubeChannelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F7E31D] transition"
                >
                  <Youtube className="h-4 w-4 text-[#ED2027]" />
                  <span>Rev. Dr. Sako Mayrick — YouTube</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              </li>
            )}
            {church.onlineRadioBoxUrl && (
              <li>
                <a
                  href={church.onlineRadioBoxUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 hover:text-[#F7E31D] transition"
                >
                  <Radio className="h-4 w-4 text-[#F7E31D]" />
                  <span>{church.radioStationName} (24/7)</span>
                  <ExternalLink className="h-3 w-3 opacity-70" />
                </a>
              </li>
            )}
          </ul>
        </div>

        {/* Quick Links (100% Payload CMS Footer Global) */}
        <div className="space-y-3">
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#F7E31D]">
            {lang === 'sw' ? 'Viungo vya Haraka' : 'Quick Links'}
          </h3>
          <ul className="space-y-2 text-sm text-[#FFFFFF]/90">
            {navItems.map((item) => (
              <li key={`${item.label}-${item.url}`}>
                {item.newTab ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#F7E31D] transition"
                  >
                    {item.label}
                  </a>
                ) : (
                  <Link href={item.url} className="hover:text-[#F7E31D] transition">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
            <li>
              <Link href="/admin" className="text-xs text-[#B8BCC1] hover:text-[#F7E31D] transition">
                {lang === 'sw' ? 'Ingia CMS (Wafanyakazi)' : 'Staff CMS Login'}
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#3086BA]/40">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 py-5 text-xs text-[#B8BCC1]">
          <p>
            © {new Date().getFullYear()} {church.churchName}.{' '}
            {lang === 'sw' ? 'Haki zote zimehifadhiwa.' : 'All rights reserved.'}
          </p>
          <p className="text-[#FFFFFF]/80">www.successchapel.or.tz</p>
        </div>
      </div>
    </footer>
  )
}
