import { ShoppingBag } from 'lucide-react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href='/' className="flex items-center gap-2">
              <ShoppingBag className="w-8 h-8 text-orange-600" />
              <span className="text-2xl font-bold bg-gradient-to-r from-orange-600 to-blue-600 bg-clip-text text-transparent">
                AmazonPro
              </span>
            </Link>
              <Link href='/history' className='font-bold'>
                History
              </Link>
          </div>
        </div>
      </nav>
  )
}

export default Navbar