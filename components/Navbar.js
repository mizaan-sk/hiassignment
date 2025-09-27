import Image from "next/image";
import { Phone, Mail } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="w-full bg-[#0a1b2e] text-white py-2 px-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="hidden md:flex items-center space-x-2">
          <a href="tel:+91 9920061434">
            <Phone className="md:w-6 w-5 md:h-6 h-5 text-white" />
          </a>

          <div>
            <p className="text-xs">Call Now</p>
            <a href="tel:+91 9920061434" className="text-sm font-semibold">
              +91 99200 61434
            </a>
          </div>
        </div>
        <div className="flex md:hidden">
          <Phone className="w-6 h-6 text-white" />
        </div>

        <div className="flex items-center justify-center">
          <Image
            src="/images/nav_logo.png"
            alt="Digital Dental Forum"
            width={120}
            height={50}
            className="object-contain"
          />
        </div>

        <div className="hidden md:flex items-center space-x-2">
          <a href="mailto:digitaldentalforum@gmail.com">
            {" "}
            <Mail className="md:w-6 w-5 md:h-6 h-5 text-white" />
          </a>
          <div>
            <p className="text-xs">Mail Now</p>
            <a
              href="mailto:digitaldentalforum@gmail.com"
              className="text-sm font-semibold"
            >
              digitaldentalforum@gmail.com
            </a>
          </div>
        </div>
        <div className="flex md:hidden">
          <Mail className="w-6 h-6 text-white" />
        </div>
      </div>
    </nav>
  );
}
