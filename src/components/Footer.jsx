import logo from "../assets/logo.png";
import twit from "../assets/twit.png"
import face from "../assets/face.png";
import linkdin from "../assets/linkdin (2).png";
const Footer = () => {
  return (
    <footer className="footer bg-neutral text-white p-6 md:px-7">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="flex items-center gap-2">
          <img className="w-8 h-8" src={logo} alt="" />
          <span className="font-semibold text-lg">HERO.IO</span>
        </div>

        <div>
          <h4 className="font-semibold md:text-2xl text-center text-base md:mb-0 mb-5 py-4">
            social links
          </h4>
          <div className="flex gap-4">
            <a href="#" className="hover:text-primary">
              <img src={twit} alt="" />
            </a>
            <a href="#" className="hover:text-primary">
              <img src={linkdin} alt="" />
            </a>
            <a href="#" className="hover:text-primary">
              <img src={face} alt="" />
            </a>
          </div>
        </div>
      </div>

      <div className="text-center mx-auto mt-4 border-t border-gray-700 pt-3 text-sm ">
        Copyright © 2025 - All right reserved
      </div>
    </footer>
  );
};

export default Footer;
