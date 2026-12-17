function Footer() {
  return (
    <footer className="bg-gray-900 dark:bg-gray-950 text-white py-12" id="contact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">Nagorik Awaaz</h3>
            <p className="text-gray-400 dark:text-gray-300 mb-4 max-w-md">
              Civic Issues. Stronger Communities. Empowering citizens to report and track civic issues for a better tomorrow.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-400 dark:text-gray-300 hover:text-white transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-400 dark:text-gray-300 hover:text-white transition-colors">About</a></li>
              <li><a href="#how-it-works" className="text-gray-400 dark:text-gray-300 hover:text-white transition-colors">How It Works</a></li>
              <li><a href="#contact" className="text-gray-400 dark:text-gray-300 hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Contact</h4>
            <ul className="space-y-2 text-gray-400 dark:text-gray-300">
              <li>info@nagorikawaaz.org</li>
              <li>+91 123 456 7890</li>
              <li>Dhaka, Bangladesh</li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 dark:border-gray-700 pt-8 text-center text-gray-400 dark:text-gray-300">
          <p>&copy; {new Date().getFullYear()} Nagorik Awaaz. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
