
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-gray-100 mt-16 py-10">
      <div className="max-w-1200px mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">

        <div>
          <h3 className="font-bold mb-4">ONLINE SHOPPING</h3>
          <ul className="text-gray-600 space-y-2 text-sm">
            <li><Link to="/products?category=Men">Men</Link></li>
            <li><Link to="/products?category=Women">Women</Link></li>
            <li><Link to="/products?category=Kids">Kids</Link></li>
            <li><Link to="/products?category=Beauty">Beauty</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">CUSTOMER POLICIES</h3>
          <ul className="text-gray-600 space-y-2 text-sm">
            <li>Contact Us</li>
            <li>FAQ</li>
            <li>Terms of Use</li>
            <li>Privacy Policy</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">USEFUL LINKS</h3>
          <ul className="text-gray-600 space-y-2 text-sm">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/orders">My Orders</Link></li>
            <li><Link to="/profile">My Account</Link></li>
            <li><Link to="/wishlist">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold mb-4">KEEP IN TOUCH</h3>
          <p className="text-gray-600 text-sm">
            Shop the latest fashion, clothing, shoes and accessories.
          </p>
          <p className="text-pink-600 font-bold mt-4">
            www.myntra.com
          </p>
        </div>

      </div>

      <div className="border-t mt-8 pt-5 text-center text-sm text-gray-500">
        © 2026 Myntra Clone. All Rights Reserved.
      </div>
    </footer>
  );
}

export default Footer;
