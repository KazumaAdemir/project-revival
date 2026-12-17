import { Link } from '@tanstack/react-router';
import { Gift, Heart, ExternalLink, Mail } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-nb-black text-nb-white border-t-2 border-nb-black">
      <div className="nb-container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-nb-white rounded-nb flex items-center justify-center shadow-nb">
                <Gift className="w-7 h-7 text-nb-black" aria-hidden="true" />
              </div>
              <div>
                <h2 className="nb-heading-sm leading-none">TIGAS</h2>
                <p className="nb-caption leading-none">MINHA LISTA DE DESEJOS</p>
              </div>
            </div>
            <p className="nb-body text-nb-white/70 max-w-xs">
              Uma seleção de coisas que eu gostaria de ter. Alguns são úteis, outros são curiosidade, 
              e alguns são simplesmente porque eu quero.
            </p>
          </div>

          {/* Quick Links */}
          <nav aria-label="Links rápidos">
            <h3 className="nb-heading-sm mb-4">NAVEGAÇÃO</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/" className="nb-body text-nb-white/70 hover:text-nb-yellow transition-colors duration-nb flex items-center gap-2">
                  Início
                </Link>
              </li>
              <li>
                <Link to="/produtos" className="nb-body text-nb-white/70 hover:text-nb-yellow transition-colors duration-nb flex items-center gap-2">
                  Todos os Produtos
                </Link>
              </li>
              <li>
                <Link to="/categorias" className="nb-body text-nb-white/70 hover:text-nb-yellow transition-colors duration-nb flex items-center gap-2">
                  Categorias
                </Link>
              </li>
              <li>
                <Link to="/sobre" className="nb-body text-nb-white/70 hover:text-nb-yellow transition-colors duration-nb flex items-center gap-2">
                  Sobre
                </Link>
              </li>
            </ul>
          </nav>

          {/* Categories */}
          <nav aria-label="Categorias">
            <h3 className="nb-heading-sm mb-4">CATEGORIAS</h3>
            <ul className="space-y-3">
              <li>
                <Link to="/produtos" search={{ category: "livros" }} className="nb-body text-nb-white/70 hover:text-nb-blue transition-colors duration-nb flex items-center gap-2">
                  Livros
                </Link>
              </li>
              <li>
                <Link to="/produtos" search={{ category: "perfumes" }} className="nb-body text-nb-white/70 hover:text-nb-pink transition-colors duration-nb flex items-center gap-2">
                  Perfumes
                </Link>
              </li>
              <li>
                <Link to="/produtos" search={{ category: "higiene" }} className="nb-body text-nb-white/70 hover:text-nb-green transition-colors duration-nb flex items-center gap-2">
                  Higiene e Autocuidado
                </Link>
              </li>
              <li>
                <Link to="/produtos" search={{ category: "mangas" }} className="nb-body text-nb-white/70 hover:text-nb-yellow transition-colors duration-nb flex items-center gap-2">
                  Mangás
                </Link>
              </li>
              <li>
                <Link to="/produtos" search={{ category: "ferramentas" }} className="nb-body text-nb-white/70 hover:text-nb-white transition-colors duration-nb flex items-center gap-2">
                  Ferramentas
                </Link>
              </li>
              <li>
                <Link to="/produtos" search={{ category: "diversos" }} className="nb-body text-nb-white/70 hover:text-nb-pink/50 transition-colors duration-nb flex items-center gap-2">
                  Diversos
                </Link>
              </li>
            </ul>
          </nav>

          {/* Contact / Info */}
          <div>
            <h3 className="nb-heading-sm mb-4">CONTATO</h3>
            <ul className="space-y-3">
              <li>
                <a href="mailto:tigas@wishlist.com" className="nb-body text-nb-white/70 hover:text-nb-yellow transition-colors duration-nb flex items-center gap-2">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  tigas@wishlist.com
                </a>
              </li>
              <li>
                <p className="nb-body text-nb-white/70 flex items-center gap-2">
                  <Heart className="w-4 h-4 text-nb-pink" aria-hidden="true" />
                  Feito com carinho
                </p>
              </li>
            </ul>
            
            <div className="mt-8 pt-8 border-t border-nb-white/10">
              <p className="nb-caption text-nb-white/50">
                Os links de compra direcionam para lojas externas. 
                Preços e disponibilidade podem variar.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-nb-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="nb-body-sm text-nb-white/50">
            © {currentYear} Wishlist do Tigas. Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-4">
            <a 
              href="https://github.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-nb-white/50 hover:text-nb-yellow transition-colors duration-nb"
              aria-label="GitHub"
            >
              <ExternalLink className="w-5 h-5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}