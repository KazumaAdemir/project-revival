import { Link, useLocation, useNavigate } from '@tanstack/react-router';
import { Gift, Search, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '@/lib/wishlist-utils';
import { Button } from './ui/Button';
import { useCatalog } from '@/lib/catalog';
import { CategoryIcon } from './CategoryIcon';
import { Dialog, DialogContent, DialogTitle, DialogDescription } from './ui/Dialog';
import { categoryStyle } from '@/lib/category-presentation';

export function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const { categoriesData } = useCatalog();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Navigate to products page with search query
      void navigate({ to: '/produtos', search: { search: searchQuery.trim() } });
      setIsSearchOpen(false); setIsMenuOpen(false);
    }
  };

  const navigationItems = [
    { label: 'Início', href: '/' },
    { label: 'Produtos', href: '/produtos' },
    { label: 'Categorias', href: '/categorias' },
    { label: 'Sobre', href: '/sobre' },
  ] as const;

  return (
    <header className="sticky top-0 z-40 bg-nb-off-white/95 backdrop-blur-sm border-b-2 border-nb-black">
      <nav className="nb-container" aria-label="Navegação principal">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2" aria-label="Wishlist do Tigas - Início">
              <div className="w-10 h-10 bg-nb-black rounded-nb flex items-center justify-center shadow-nb">
                <Gift className="w-6 h-6 text-nb-white" aria-hidden="true" />
              </div>
              <div className="hidden sm:block">
                <span className="nb-heading-sm leading-none">TIGAS</span>
                <p className="nb-caption leading-none">MINHA LISTA DE DESEJOS</p>
              </div>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navigationItems.filter(item => item.href !== "/categorias").map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className={cn(
                  'nb-body-sm font-semibold uppercase tracking-wide transition-colors duration-nb',
                  location.pathname === item.href
                    ? 'text-nb-black'
                    : 'text-nb-black/60 hover:text-nb-black'
                )}
              >
                {item.label}
              </Link>
            ))}

            {/* Category Dropdown */}
            <div className="relative group" onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setIsCategoryOpen(false); }}>
              <button onClick={() => setIsCategoryOpen(!isCategoryOpen)} aria-expanded={isCategoryOpen} aria-controls="header-categories" className="nb-body-sm font-semibold uppercase tracking-wide text-nb-black/60 hover:text-nb-black flex items-center gap-1.5">
                Categorias
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              <div id="header-categories" className={cn("absolute right-0 top-full w-64 max-h-[70dvh] overflow-y-auto transition-all duration-nb nb-card nb-card-sm shadow-nb-lg", isCategoryOpen ? "visible opacity-100" : "invisible opacity-0 group-hover:opacity-100 group-hover:visible group-focus-within:visible group-focus-within:opacity-100")}>
                <div className="p-2"><Link to="/categorias" className="flex items-center min-h-11 px-3 nb-body-sm font-semibold">Ver todas as categorias</Link>
                  {categoriesData.map((cat) => (
                    <Link
                      key={cat.slug}
                      to="/produtos" search={{ category: cat.slug }}
                      className="flex items-center gap-3 px-3 py-2 rounded-nb-sm hover:bg-nb-black/5 transition-colors duration-nb"
                    >
                      <span className="rounded-nb-sm p-1" style={categoryStyle(cat.color)}><CategoryIcon icon={cat.icon} /></span>
                      <span className="nb-body-sm">{cat.name}</span>
                      <span className="ml-auto nb-badge nb-badge-sm">{cat.product_count}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* Search Button */}
            <button
              onClick={() => setIsSearchOpen(true)}
              className="p-2 rounded-nb-sm hover:bg-nb-black/5 transition-colors duration-nb"
              aria-label="Pesquisar produtos"
            >
              <Search className="w-5 h-5 text-nb-black" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden p-2 rounded-nb-sm hover:bg-nb-black/5 transition-colors duration-nb"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto py-4 border-t border-nb-black animate-in slide-in-from-top-2">
            <div className="flex flex-col gap-2">
              {navigationItems.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className={cn(
                    'px-3 py-2 rounded-nb-sm nb-body-sm font-semibold uppercase tracking-wide',
                    location.pathname === item.href
                      ? 'bg-nb-black text-nb-white'
                      : 'text-nb-black hover:bg-nb-black/5'
                  )}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.label}
                </Link>
              ))}
              <div className="pt-2 border-t border-nb-black/10">
                <form onSubmit={handleSearch} className="flex gap-2">
                  <input
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Pesquisar produtos..."
                    className="flex-1 min-w-0 nb-input nb-input-sm"
                    aria-label="Pesquisar produtos"
                  />
                  <Button type="submit" variant="primary" size="sm">
                    Buscar
                  </Button>
                </form>
              </div>
            </div>
          </div>
        )}

        <Dialog open={isSearchOpen} onOpenChange={setIsSearchOpen}>
          <DialogContent>
            <DialogTitle>Pesquisa</DialogTitle>
            <DialogDescription>Encontre um presente na lista.</DialogDescription>
            <form onSubmit={handleSearch} className="flex flex-col gap-3 sm:flex-row">
              <input type="search" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} placeholder="Pesquisar produtos..." className="nb-input min-w-0" aria-label="Pesquisar produtos" autoFocus />
              <Button type="submit">Buscar</Button>
            </form>
          </DialogContent>
        </Dialog>
      </nav>
    </header>
  );
}