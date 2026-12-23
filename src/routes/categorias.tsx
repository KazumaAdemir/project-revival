import {SourceImage} from '@/components/wishlist/SourceImage';
import { createFileRoute } from '@tanstack/react-router';
import { catalogOptions, useCatalog } from '@/lib/catalog';
import { pageHead, CatalogError, CatalogNotFound } from '@/lib/page-meta';
import { Link } from '@tanstack/react-router';
import { ArrowRight } from 'lucide-react';
import { CategoryCard } from '@/components/wishlist/CategoryCard';
import { CategoryIcon } from '@/components/wishlist/CategoryIcon';
import { categoryStyle } from '@/lib/category-presentation';
import { formatPrice } from '@/lib/wishlist-utils';
import { cn } from '@/lib/wishlist-utils';
import type { ProductStatus } from '@/types/wishlist';

function Categories() {
  const { productsData, categoriesData } = useCatalog();
  return (
    <div className="min-h-screen nb-section">
      <div className="nb-container">
        {/* Page Header */}
        <header className="mb-12 text-center">
          <h1 className="nb-heading-xl mb-4">CATEGORIAS</h1>
          <p className="nb-body-lg text-nb-black/60 max-w-2xl mx-auto">
            Explore os presentes organizados por tipo. Cada categoria tem sua própria personalidade 
            e seleção cuidadosa de produtos.
          </p>
        </header>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 sm:gap-6 mb-10 sm:mb-16">
          {categoriesData.map((cat) => {
            const count = productsData.filter(p => p.category === cat.slug).length;
            
            return (
              <CategoryCard
                key={cat.slug}
                name={cat.name}
                slug={cat.slug}
                color={cat.color}
                icon={cat.icon}
                count={count}
                description={cat.description}
              />
            );
          })}
        </div>

        {/* Category Details */}
        <section aria-labelledby="details-title">
          <h2 id="details-title" className="nb-heading-lg mb-8 text-center">DETALHES POR CATEGORIA</h2>
          
          <div className="space-y-6 sm:space-y-10 max-w-4xl mx-auto">
            {categoriesData.map((cat) => {
              const categoryProducts = productsData.filter(p => p.category === cat.slug);
              const availableProducts = categoryProducts.filter(p => p.status === 'available' as ProductStatus);
              const reservedProducts = categoryProducts.filter(p => p.status === 'reserved' as ProductStatus);
              const giftedProducts = categoryProducts.filter(p => p.status === 'gifted' as ProductStatus);
              
              return (
                <div key={cat.slug} className="nb-card p-4 sm:p-6 lg:p-8">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 shrink-0 rounded-nb flex items-center justify-center shadow-nb" style={categoryStyle(cat.color)}>
                        <CategoryIcon icon={cat.icon} className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="nb-heading-md">{cat.name}</h3>
                        <p className="nb-body-sm text-nb-black/60">{cat.description}</p>
                      </div>
                    </div>
                    <Link
                      to="/produtos" search={{ category: cat.slug }}
                      className="nb-btn nb-btn-outline nb-btn-md whitespace-nowrap"
                    >
                      Ver produtos
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </Link>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-6">
                    <div className="nb-card p-2 sm:p-4 text-center">
                      <p className="nb-heading-lg text-nb-green">{availableProducts.length}</p>
                      <p className="nb-caption">Disponíveis</p>
                    </div>
                    <div className="nb-card p-2 sm:p-4 text-center">
                      <p className="nb-heading-lg text-nb-yellow">{reservedProducts.length}</p>
                      <p className="nb-caption">Reservados</p>
                    </div>
                    <div className="nb-card p-2 sm:p-4 text-center">
                      <p className="nb-heading-lg text-nb-blue">{giftedProducts.length}</p>
                      <p className="nb-caption">Presenteados</p>
                    </div>
                  </div>

                  {/* Featured Products */}
                  {categoryProducts.length > 0 && (
                    <div>
                      <h4 className="nb-heading-sm mb-4">Destaques</h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                        {categoryProducts.slice(0, 3).map((product) => (
                          <Link
                            key={product.id}
                            to="/produtos/$id" params={{ id: product.id }}
                            className="nb-card p-4 flex items-start gap-4 group"
                          >
                            <div className="w-16 h-16 flex-shrink-0 rounded-nb-sm bg-nb-black/5 overflow-hidden">
                              <SourceImage
                                src={product.image_url}
                                alt={product.name}
                                className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                                loading="lazy"
                              />
                            </div>
                            <div className="flex-1 min-w-0">
                              <h5 className="nb-heading-sm mb-1 line-clamp-1">{product.name}</h5>
                              <p className="nb-body-sm text-nb-black/60 mb-2 line-clamp-1">
                                {product.brand || product.author || ''}
                              </p>
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="nb-heading-sm">
                                  {formatPrice(product.price)}
                                </span>
                                <span className="nb-badge nb-badge-sm" style={categoryStyle(cat.color)}>
                                  {product.status === 'available' ? 'Disponível' : product.status === 'reserved' ? 'Reservado' : 'Presenteado'}
                                </span>
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
export const Route = createFileRoute('/categorias')({ head: () => pageHead('Categorias', 'Wishlist do Tigas: presentes selecionados, categorias e reservas.'), loader: ({context}) => context.queryClient.ensureQueryData(catalogOptions), component: Categories, errorComponent: CatalogError, notFoundComponent: CatalogNotFound });
