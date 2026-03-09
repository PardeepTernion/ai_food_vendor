import Link from "next/link";
import Image from "next/image";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-black/40 backdrop-blur-lg border-b border-white/10 transition-all duration-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16 md:h-20">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden shadow-lg group-hover:shadow-amber-500/30 transition-shadow">
              <Image 
                src="/logo.png" 
                alt="khiEats Logo" 
                fill 
                className="object-cover"
              />
            </div>
            <span className="font-extrabold text-2xl text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-500 tracking-tight drop-shadow-sm">
              khiEats
            </span>
          </Link>

          {/* Navigation Links - Desktop */}
          <div className="hidden md:flex items-center gap-8">
            <Link 
              href="/add-spot" 
              className="text-sm font-medium text-gray-200 hover:text-white transition-colors"
            >
              Add Food Spot
            </Link>
            <Link 
              href="/blog" 
              className="text-sm font-medium text-gray-200 hover:text-white transition-colors"
            >
              Blogging
            </Link>
            <Link 
              href="/order" 
              className="text-sm font-medium text-gray-200 hover:text-white transition-colors"
            >
              Order
            </Link>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-4">
            <Link 
              href="/login" 
              className="hidden sm:inline-flex text-sm font-medium text-white hover:text-amber-400 transition-colors"
            >
              Log in
            </Link>
            <Link 
              href="/signup" 
              className="inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-medium text-white bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-400 hover:to-orange-400 shadow-md hover:shadow-lg transition-all"
            >
              Sign up
            </Link>
          </div>

        </div>
      </div>
    </nav>
  );
}
