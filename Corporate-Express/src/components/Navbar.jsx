
import { Link, NavLink } from 'react-router-dom'
import logoUrl from '../assets/logo.png'

const navItem = 'px-3 py-2 rounded-lg hover:bg-gray-100 text-sm font-medium'

export default function Navbar() {
  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3">
          <img src={logoUrl} alt="Corporate Express" className="h-16 w-auto" />
          <div className="flex flex-col leading-tight">
            <span className="font-bold text-brand-navy text-lg">Business Formation</span>
            <span className="text-sm text-brand-gray">Your Fast Track to Incorporation</span>
          </div>
        </Link>
        <nav className="flex items-center gap-1">
          <NavLink to="/" end className={({isActive}) => isActive ? `${navItem} text-brand-teal` : navItem}>Home</NavLink>
          <NavLink to="/services" className={({isActive}) => isActive ? `${navItem} text-brand-teal` : navItem}>Services</NavLink>
          <NavLink to="/pricing" className={({isActive}) => isActive ? `${navItem} text-brand-teal` : navItem}>Pricing</NavLink>
          <NavLink to="/blog" className={({isActive}) => isActive ? `${navItem} text-brand-teal` : navItem}>Blog</NavLink>
          <NavLink to="/contact" className={({isActive}) => isActive ? `${navItem} text-brand-teal` : navItem}>Contact</NavLink>
          <NavLink to="/intake" className={({isActive}) => isActive ? `${navItem} text-brand-teal` : navItem}>Intake Form</NavLink>
        </nav>
      </div>
    </header>
  )
}
