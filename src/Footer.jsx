export default function Footer(){
    return (
        <div>
                <footer className="bg-gray-900 text-white py-6 mt-10">
      <div className="max-w-6xl mx-auto px-4">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-center md:text-left">
          {/* Swiggy Logo */}
          <div>
            <h2 className="text-2xl font-bold">Swiggy</h2>
            <p className="text-gray-400 mt-2 text-sm">Delivering Happiness To Your Doorstep.</p>
          </div>

          {/* Company Links */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Company</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-500">About</a></li>
              <li><a href="#" className="hover:text-orange-500">Careers</a></li>
              <li><a href="#" className="hover:text-orange-500">Blog</a></li>
              <li><a href="#" className="hover:text-orange-500">Press</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Support</h3>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-orange-500">Help & Support</a></li>
              <li><a href="#" className="hover:text-orange-500">Partner with Us</a></li>
              <li><a href="#" className="hover:text-orange-500">Ride with Us</a></li>
            </ul>
          </div>

          {/* Social Media */}
          <div>
            <h3 className="text-lg font-semibold mb-2">Follow Us</h3>
            <div className="flex justify-center md:justify-start gap-4 text-xl">
              <a href="#" className="hover:text-orange-500"><i className="fa-brands fa-facebook"></i></a>
              <a href="#" className="hover:text-orange-500"><i className="fa-brands fa-instagram"></i></a>
              <a href="#" className="hover:text-orange-500"><i className="fa-brands fa-twitter"></i></a>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-6 pt-4 text-center text-gray-400 text-sm">
          <p>© {new Date().getFullYear()} Swiggy . All rights reserved.</p>
        </div>
      </div>
    </footer>
        </div>
    )
}