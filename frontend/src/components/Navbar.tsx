import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function Navbar() {
  return (
    <motion.nav
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed top-0 left-0 right-0 z-50 backdrop-blur bg-black/30 border-b border-muted"
    >
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="text-lg font-semibold text-primary">
          Smart E‑Commerce
        </Link>
        <div className="flex gap-6 text-sm">
          <NavLink to="/catalog" className={({ isActive }) => isActive ? 'text-primary' : 'text-foreground/80'}>
            Catalog
          </NavLink>
          <NavLink to="/wishlist" className={({ isActive }) => isActive ? 'text-primary' : 'text-foreground/80'}>
            Wishlist
          </NavLink>
          <NavLink to="/cart" className={({ isActive }) => isActive ? 'text-primary' : 'text-foreground/80'}>
            Cart
          </NavLink>
        </div>
      </div>
    </motion.nav>
  );
}
