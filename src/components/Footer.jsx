import React from "react";
import logo from '../images/logo.png';

const Footer = () => {
  return (
    <footer className="bg-[#f6f0e5] text-[#3a3a3a] font-['Inter'] px-6 py-16">
      <div className="max-w-7xl mx-auto flex flex-col gap-16 md:flex-row md:justify-between">
        {/* Subscribe Section */}
        <div className="w-full md:w-1/3 max-w-sm">
          <h3 className="text-lg font-semibold mb-4">Subscribe</h3>
          <p className="mb-6">
            Sign up for exclusive offers, artisan stories, campaigns and more
          </p>
          <form className="flex flex-col gap-6">
            <input
              type="email"
              placeholder="Email"
              className="border-b border-[#3a3a3a] bg-transparent placeholder-[#3a3a3a] text-base focus:outline-none"
            />
            <button
              type="submit"
              className="w-48 py-3 rounded-lg border-2 border-[#9b0000] text-[#9b0000] font-semibold text-sm uppercase tracking-wide hover:bg-[#9b0000] hover:text-white transition"
            >
              Sign me up
            </button>
          </form>
        </div>

        {/* Need Help Section */}
        <div className="w-full md:w-1/3 flex justify-between gap-8">
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
            <a href="#" className="hover:underline">Wishlist</a>
            <a href="#" className="hover:underline">Collabs</a>
            <a href="#" className="hover:underline">Payments</a>
            <a href="#" className="hover:underline">Rewards</a>
            <a href="#" className="hover:underline">Guarantee</a>
          </div>
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-semibold mb-4 invisible">Hidden</h3>
            <a href="#" className="hover:underline">Careers</a>
            <a href="#" className="hover:underline">Shipping & Returns</a>
            <a href="#" className="hover:underline">Help & Conditions</a>
            <a href="#" className="hover:underline">FAQs</a>
            <a href="#" className="hover:underline">About</a>
          </div>
        </div>

        {/* Contact Section */}
        <div className="w-full md:w-1/3 max-w-sm">
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <div className="flex gap-4 mb-6 text-[#9b0000] text-xl">
            <a href="#" aria-label="Instagram" className="hover:text-[#6e0000]"><i className="fab fa-instagram"></i></a>
            <a href="#" aria-label="LinkedIn" className="hover:text-[#6e0000]"><i className="fab fa-linkedin-in"></i></a>
            <a href="#" aria-label="Facebook" className="hover:text-[#6e0000]"><i className="fab fa-facebook-f"></i></a>
          </div>
          <hr className="border-[#9b9b9b] mb-6" />
          <div className="flex items-start gap-3 mb-4">
            <i className="fas fa-phone-alt text-[#9b0000] text-lg mt-1"></i>
            <span>+(91)-90-519-38387</span>
          </div>
          <div className="flex items-start gap-3 mb-4">
            <i className="fas fa-envelope text-[#9b0000] text-lg mt-1"></i>
            <span className="break-words">urvilahoti@gmail.com</span>
          </div>
          <div className="flex items-start gap-3">
            <i className="fas fa-map-marker-alt text-[#9b0000] text-lg mt-1"></i>
            <span>
              Lahoti house 50/2<br />
              Beni Nandan Street<br />
              Kolkata 700025
            </span>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-[#9b9b9b] flex flex-col md:flex-row justify-between items-center text-sm gap-4">
        <div className="flex items-center gap-3 text-center md:text-left">
          <img
            src={logo}
            className="w-28 h-7"
          />
          <span>
            Ethically Sourced | Handmade | Made in India
          </span>
          <img
            src="https://storage.googleapis.com/a1aa/image/19a2740a-cac6-473d-db44-1e5b3ed8da84.jpg"
            alt="India Flag"
            className="w-6 h-4"
          />
        </div>
        <div className="text-center md:text-right">
          &copy; 2025 Haati | All Rights Reserved
        </div>
      </div>
    </footer>
  );
};

export default Footer;
