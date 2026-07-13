import React from "react";

const Footer = () => {
  return (
    <div className="text-[#737373] px-8 md:px-16 lg:px-24 py-8">
        <div className="py-12">
            <p className="font-semibold">Developed by Sayan</p>
            <p>Read about Netflix TV shows and movies and watch bonus videos on Tudum.com</p>

        </div>
        <p className="pb-5">Questions? Contact us.</p>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-40 text-sm pb-10 w-full">
        <ul className="flex flex-col space-y-4">
          <li>FAQ</li>
          <li>Inverstor Relations</li>
          <li>Privacy</li>
          <li>Speed Test</li>
        </ul>
        <ul className="flex flex-col space-y-4">
          <li>Help Center</li>
          <li>Jobs</li>
          <li>Cookie Preferences</li>
          <li>Legal Notices</li>
        </ul>
        <ul className="flex flex-col space-y-4">
          <li>Account</li><li>Ways to Watch</li>
          <li>Corporate Information</li>
          <li>Only on Netflix</li>
        </ul>
        <ul className="flex flex-col space-y-4">
          <li>Media Center</li>
          <li>Terms of Use</li>
          <li>Contact Us</li>
        </ul>
      </div>
    </div>
  );
};

export default Footer;

//watch youtube video from 01:03 minutes