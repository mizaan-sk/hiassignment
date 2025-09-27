import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin, Clock } from 'lucide-react';
import Image from 'next/image';

const Footer = () => {
  return (
    <footer className="bg-[#031B4E] text-white py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Digital Dental Forum Section */}
          <div className="col-span-1 lg:col-span-1">
            <div className="mb-1">
              <h2 className="text-2xl font-bold ">Digital</h2>
              <h2 className="text-2xl font-bold">DentalForum</h2>
              
              {/* Logo Image */}
              <div className="flex items-center">
                <Image
                  src="/images/f_logo2.png" 
                  alt="Digital Dental Forum Logo" 
                  className="w-35 h-26 object-contain mr-3 "
                  width={150}
                  height={150}
                />
              </div>
              
              <p className="text-[10px] text-blue-200 mb-4">
                by Digitent Training and Conferences LLP
              </p>
              
              {/* Social Media Icons */}
              <div className="flex space-x-3">
                <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#0071BD] transition-colors">
                  <Facebook size={16} />
                </a>
                <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#0071BD] transition-colors">
                  <Twitter size={16} />
                </a>
                <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#0071BD] transition-colors">
                  <Instagram size={16} />
                </a>
                <a href="#" className="w-8 h-8 bg-white rounded-full flex items-center justify-center text-[#0071BD] transition-colors">
                  <Linkedin size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links Section */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-[#93D4FF]">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white transition-colors flex items-center">
                  <span className="mr-2">▸</span>
                  About us
                </a>
              </li>
              <li>
                <a href="#" className="text-white transition-colors flex items-center">
                  <span className="mr-2">▸</span>
                  Privacy Policy
                </a>
              </li>
              <li>
                <a href="#" className="text-white transition-colors flex items-center">
                  <span className="mr-2">▸</span>
                  Terms & Conditions
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Us Section */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-[#93D4FF]">Contact Us</h3>
            <div className="space-y-3">
              <div className="flex items-start">
                <MapPin size={16} className="mr-2 mt-1 text-[#0071BD] flex-shrink-0" />
                <p className="text-sm text-white">
                  ROOM NO. 1, &quot;B&quot; BLOCK, CUSROW BAUG, SHAHID BHAGAT SINGH ROAD, COLABA, MUMBAI, 400001
                </p>
              </div>
              
              <div className="flex items-center">
                <Phone size={16} className="mr-2 text-[#0071BD] "/>
                <a href="tel:+919920061434" className="text-sm text-white transition-colors">
                  +91 99200 61434
                </a>
              </div>
              
              <div className="flex items-center">
                <Mail size={16} className="mr-2 text-[#0071BD]" />
                <a href="mailto:digitaldentalforum@gmail.com" className="text-sm text-white  transition-colors">
                  digitaldentalforum@gmail.com
                </a>
              </div>
            </div>
          </div>

          {/* Technical Partner Section */}
          <div className="col-span-1">
            <h3 className="text-lg font-semibold mb-4 text-[#93D4FF]">Technical Partner</h3>
            
            {/* AT Logics Logo */}
            <div >
              <Image
                src="/images/f_logo1.png" 
                alt="AT Logics Logo" 
                className="h-20 w-25 object-contain"
                width={90}
                height={90}
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center">
                <Phone size={16} className="mr-2 text-[#0071BD]" />
                <span className="text-sm text-white">0824 - 4250005 / 0824 - 3530800</span>
              </div>
              
              <div className="flex items-center">
                <Clock size={16} className="mr-2 text-[#0071BD]" />
                <span className="text-sm text-white">09:00 AM - 06:00 PM</span>
              </div>
            </div>
          </div>
        </div>

        {/* Copyright Section */}
        <div className="mt-3 pt-2 border-t border-blue-800">
          <div className="flex items-center text-sm text-blue-300">
            <span className="mr-2">©</span>
            <span>2025 Digital Dental Forum, All right reserved.</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;