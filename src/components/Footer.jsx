import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-[#1e3a5f] text-[#94a3b8] pt-10 px-8">
      <div className="flex flex-wrap gap-8 max-w-[900px] mx-auto">
        {/* Col 1 */}
        <div className="flex-[1_1_160px]">
          <div className="text-lg font-bold text-white mb-2">
            NEWTOWN INTERNATIONAL SCHOOL
          </div>
          <p className="text-[13px] leading-[1.7] text-[#99a2af]">
            Inspiring students to learn, grow, and lead since 1999.
          </p>
        </div>

        {/* Col 2 */}
        <div className="flex-[1_1_160px]">
          <h4 className="text-[13px] font-semibold text-white uppercase tracking-[0.07em] mb-3">
            Links
          </h4>
          <Link to="/" className="block text-sm text-[#94a3b8] no-underline mb-2 hover:text-[#e2e8f0]">Home</Link>
          <Link to="/about" className="block text-sm text-[#94a3b8] no-underline mb-2 hover:text-[#e2e8f0]">About Us</Link>
          <Link to="/event" className="block text-sm text-[#94a3b8] no-underline mb-2 hover:text-[#e2e8f0]">Event</Link>
          <Link to="/program" className="block text-sm text-[#94a3b8] no-underline mb-2 hover:text-[#e2e8f0]">Program</Link>
        </div>

        {/* Col 3 */}
        <div className="flex-[1_1_160px]">
          <h4 className="text-[13px] font-semibold text-white uppercase tracking-[0.07em] mb-3">
            Contact
          </h4>
          <p className="text-[13px] leading-[1.7] text-[#99a2af] mb-2">
            Peanichkam, Roka Thom, Chbarmon<br />Kampong Spue, Cambodia.
          </p>
          <a
            href="https://t.me/Kuzxxa"
            className="block text-sm text-[#94a3b8] no-underline mb-2 mt-2 hover:text-[#e2e8f0]"
          >
            +(855) 1234567
          </a>
          <a
            href="mailto:nis@gmail.com"
            className="block text-sm text-[#94a3b8] no-underline mb-2 hover:text-[#e2e8f0]"
          >
            nis@gmail.com
          </a>
        </div>
      </div>

      <hr className="max-w-[900px] mx-auto mt-8 border-none border-t border-[#2d4d7a]" />

      <div className="max-w-[900px] mx-auto py-4 flex justify-between items-center flex-wrap gap-2">
        <span className="text-xs text-[#8f9eb3]">© 2026 NIS. All rights reserved.</span>
        <div className="flex gap-4">
          <a href="#" className="text-xs text-[#8f9eb3] no-underline hover:text-[#94a3b8]">Privacy</a>
          <a href="#" className="text-xs text-[#8f9eb3] no-underline hover:text-[#94a3b8]">Terms</a>
          <a href="#" className="text-xs text-[#8f9eb3] no-underline hover:text-[#94a3b8]">Sitemap</a>
        </div>
      </div>
    </footer>
  );
}
