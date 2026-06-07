export default function Footer() {
  return (
    <footer className="bg-zinc-900 py-12">
      <div className="mx-auto max-w-6xl px-4">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h3 className="text-xl font-bold text-white">YOUR BRAND</h3>
            <p className="mt-4 text-gray-400">
              Premium diffraction glasses for the ultimate experience.
            </p>
          </div>
          
          <div>
            <h4 className="font-semibold text-white">Quick Links</h4>
            <ul className="mt-4 space-y-2">
              <li><a href="/shop" className="text-gray-400 hover:text-white">Shop</a></li>
              <li><a href="/about" className="text-gray-400 hover:text-white">About</a></li>
              <li><a href="/contacts" className="text-gray-400 hover:text-white">Contact</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-white">Follow Us</h4>
            <div className="mt-4 flex gap-4">
              <a href="#" className="text-gray-400 hover:text-white">Instagram</a>
              <a href="#" className="text-gray-400 hover:text-white">TikTok</a>
              <a href="#" className="text-gray-400 hover:text-white">Twitter</a>
            </div>
          </div>
        </div>
        
        <div className="mt-8 border-t border-zinc-800 pt-8 text-center text-gray-400">
          <p>© 2026 Your Brand. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}