import React from 'react'
import {
  Mail,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-[#F1E8DA] pt-16">
        <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-14">
          <div className="grid gap-12 border-b border-[#DCCDB8] pb-14 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
            <div>
              <a
                href="#home"
                className="inline-flex items-center gap-3"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D5B47A]/30 text-[#79591F]">
                  <Mail size={24} />
                </div>

                <span className="font-serif text-xl font-bold text-[#302217]">
                  Digital Invitation
                </span>
              </a>

              <p className="mt-6 max-w-xs text-sm leading-7 text-[#817366]">
                Beautiful digital invitations for life's
                most meaningful moments. Celebrate together,
                wherever you are.
              </p>
            </div>

            {[
              {
                title: "Explore",
                links: ["Features", "Templates", "Pricing", "How It Works"],
              },
              {
                title: "Occasions",
                links: ["Weddings", "Birthdays", "Engagements", "Corporate"],
              },
              {
                title: "Company",
                links: ["About Us", "Contact", "Privacy Policy", "Terms"],
              },
            ].map((column) => (
              <div key={column.title}>
                <h3 className="mb-6 font-serif text-lg text-[#302217]">
                  {column.title}
                </h3>

                <ul className="space-y-4">
                  {column.links.map((link) => (
                    <li key={link}>
                      <a
                        href="#"
                        className="text-sm text-[#817366] transition-colors hover:text-[#A4772E]"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="flex flex-col items-center justify-between gap-4 py-7 text-center sm:flex-row sm:text-left">
            <p className="text-xs text-[#8C7A68]">
              © 2027 Digital Invitation.
              All rights reserved.
            </p>

            <p className="font-serif text-sm italic text-[#9B8063]">
              Made for moments that matter.
            </p>
          </div>
        </div>
      </footer>
  )
}

export default Footer