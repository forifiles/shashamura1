import Link from "next/link";
import { Leaf, Phone, Mail } from "lucide-react";

const CurrentYear = () => {
  return <span>{new Date().getFullYear()}</span>;
};

export default function Footer() {
  return (
    <footer className="bg-foreground text-gray-300">
      <div className="container mx-auto py-12 px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="footer-col">
            <Link href="/" className="text-xl font-bold text-primary flex items-center gap-2 mb-4">
              <Leaf />
              Shashamura
            </Link>
            <p className="text-sm">Strengthening rural agriculture through better trade, tools, and trust.</p>
          </div>
          <div className="footer-col">
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li><Link href="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link href="#" className="hover:text-primary transition-colors">Blog / Resources</Link></li>
              <li><Link href="/signup" className="hover:text-primary transition-colors">Partner with Us</Link></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4 className="font-bold text-white mb-4">Contact Farmers</h4>
            <p className="flex items-center gap-2 mb-2"><Phone size={16} /> +234 XXX XXX XXXX</p>
            <p className="flex items-center gap-2"><Mail size={16} /> farmers@shashamura.com</p>
          </div>
          <div className="footer-col">
            <h4 className="font-bold text-white mb-4">Contact Buyers</h4>
            <p className="flex items-center gap-2 mb-2"><Phone size={16} /> +234 XXX XXX XXXX</p>
            <p className="flex items-center gap-2"><Mail size={16} /> sales@shashamura.com</p>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-700 text-center text-sm">
          &copy; <CurrentYear /> Shashamura. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
