import { FaGithub, FaLinkedin, FaInstagram, FaHeart } from "react-icons/fa";

const Footer = () => (
  <footer className="m-5 text-center text-[1.3rem] text-white">
    <p>
      Made With <FaHeart color="red" className="inline align-middle mx-1" /> by <b>State Of Minds</b>.
    </p>
    <div className="w-full my-5 mx-auto flex justify-center gap-8">
      <a href="https://github.com/" className="hover:text-[#060003]" target="_blank"><FaGithub size={28} /></a>
      <a href="https://www.linkedin.com/" className="hover:text-[#3949c6]" target="_blank"><FaLinkedin size={28} /></a>
      <a href="https://www.instagram.com" className="hover:text-[#9229FF]" target="_blank"><FaInstagram size={28} /></a>
    </div>
  </footer>
);

export default Footer;