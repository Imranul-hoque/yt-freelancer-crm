import Logo from "./logo";

const Footer = () => {
  return (
    <div className="py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-8">
          <div className="space-y-4">
            <Logo />
            <p className="text-gray-400 pt-2">
              The all-in-one solution for freelancer who want to grow their
              business
            </p>
          </div>

          <div>
            <h4
            className="text-lg font-semibold text-white mb-4"
            >Product</h4>

            <ul className="space-y-4 text-gray-400">
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#features">Feature</a>
              </li>
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#pricing">Pricing</a>
              </li>
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#integration">Integration</a>
              </li>
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#api">Api</a>
              </li>
            </ul>
          </div>
          <div>
            <h4
            className="text-lg font-semibold text-white mb-4"
            >Company</h4>

            <ul className="space-y-4 text-gray-400">
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#">About</a>
              </li>
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#">Blog</a>
              </li>
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#">Career</a>
              </li>
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#">Contact</a>
              </li>
            </ul>
          </div>
          <div>
            <h4
            className="text-lg font-semibold text-white mb-4"
            >Support</h4>

            <ul className="space-y-4 text-gray-400">
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#">Help center</a>
              </li>
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#">Documentation</a>
              </li>
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#">Status</a>
              </li>
              <li>
                <a className="hover:text-[#f97316] transition-colors" href="#">Privacy</a>
              </li>
            </ul>
          </div>


        </div>
        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Imran all rights reserved.</p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
