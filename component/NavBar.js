
import { Headset } from "lucide-react";

export default function NavBar(){
    return(
        <header className="py-2 px-2 sm:px-16">
  <nav aria-label="Main" className="mx-auto flex w-full px-8 items-center justify-between gap-4 rounded-full border border-white/25 bg-white/15 py-2 pl-5 pr-2 backdrop-blur-md">
    <a href="/" className="flex items-center">
      <img src="https://713ac12e.delivery.rocketcdn.me/wp-content/uploads/2026/02/logo-1.svg" alt="Home" width={140} height={60} className="h-8 w-auto sm:h-10" priority />
    </a>
    <button
      type="button"
      aria-haspopup="dialog"
      className="open-enquiry rounded-full bg-[#f76e19] flex items-center gap-2 px-8 py-3 text-sm text-[#fff] font-sans transition hover:bg-[#e2533b] cursor-pointer sm:px-7 shadow-[inset_0_2px_6px_rgba(255,255,255,0.45),inset_0_-4px_8px_rgba(0,0,0,0.3)]"
    >
      Enquire now <Headset size={16} />
    </button>
  </nav>
</header>
    )
}