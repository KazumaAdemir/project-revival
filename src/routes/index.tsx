import {SourceImage} from '@/components/wishlist/SourceImage';
import { createFileRoute } from '@tanstack/react-router';
import { catalogOptions, useCatalog } from '@/lib/catalog';
import { pageHead, CatalogError, CatalogNotFound } from '@/lib/page-meta';
import { Link } from '@tanstack/react-router';
import { Gift, Heart, ArrowRight, Shield, Truck } from 'lucide-react';
import { Button } from '@/components/wishlist/ui/Button';
import { CategoryCard } from '@/components/wishlist/CategoryCard';
import { Badge } from '@/components/wishlist/ui/Badge';
import { CategoryIcon } from '@/components/wishlist/CategoryIcon';
import { categoryStyle } from '@/lib/category-presentation';
import { formatPrice } from '@/lib/wishlist-utils';
import type { ProductStatus } from '@/types/wishlist';

function Home() {
  const { productsData, categoriesData } = useCatalog();
  // Calculate stats from products data
  const stats = {
    total: productsData.length,
    categories: categoriesData.length,
    available: productsData.filter(p => p.status === 'available' as ProductStatus).length,
    reserved: productsData.filter(p => p.status === 'reserved' as ProductStatus).length,
  };

  const featuredProducts = productsData.slice(0, 6);

  const features = [
    {
      icon: Gift,
      title: 'Lista Curada',
      description: 'Produtos selecionados pessoalmente com links diretos para compra.',
    },
    {
      icon: Shield,
      title: 'Reserva Segura',
      description: 'Sistema de reserva para evitar presentes duplicados.',
    },
    {
      icon: Truck,
      title: 'Links Diretos',
      description: 'Redirecionamento para lojas oficiais e confiáveis.',
    },
    {
      icon: Heart,
      title: 'Feito com Carinho',
      description: 'Interface neobrutalista única e experiência memorável.',
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="nb-section relative overflow-hidden" aria-labelledby="hero-title">
        <div className="nb-container">
          {/* Background decorative elements */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-nb-yellow/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-nb-blue/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-nb-pink/10 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

          <div className="relative max-w-4xl mx-auto text-center py-4 sm:py-12 lg:py-20">
            {/* Logo */}
            <div className="inline-flex items-center justify-center w-20 h-20 bg-nb-black rounded-nb shadow-nb-lg mb-8">
              <Gift className="w-10 h-10 text-nb-white" aria-hidden="true" />
            </div>

            <h1 id="hero-title" className="nb-heading-xl mb-6 text-balance">
              SE QUISER ME PRESENTEAR,<br />
              <span className="text-nb-blue">COMEÇA POR AQUI.</span>
            </h1>

            <p className="nb-body-lg text-nb-black/70 max-w-2xl mx-auto mb-10 text-balance">
              Uma seleção de coisas que eu gostaria de ter. Alguns são úteis, outros são curiosidade, 
              e alguns são simplesmente porque eu quero.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-2 sm:gap-4 lg:gap-8 mb-8">
              <div className="nb-card px-2 sm:px-6 py-4 min-w-0">
                <p className="nb-heading-lg text-nb-blue">{stats.total}+</p>
                <p className="nb-caption">Presentes na lista</p>
              </div>
              <div className="nb-card px-2 sm:px-6 py-4 min-w-0">
                <p className="nb-heading-lg text-nb-green">{stats.categories}</p>
                <p className="nb-caption">Categorias</p>
              </div>
              <div className="nb-card px-2 sm:px-6 py-4 min-w-0">
                <p className="nb-heading-lg text-nb-yellow">{stats.available}</p>
                <p className="nb-caption">Disponíveis agora</p>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button asChild variant="primary" size="lg" className="w-full sm:w-auto">
                <Link to="/produtos">
                  EXPLORAR LISTA
                  <ArrowRight className="w-5 h-5" aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="w-full sm:w-auto">
                <Link to="/categorias">
                  VER CATEGORIAS
                </Link>
              </Button>
            </div>

            {/* Decorative stickers */}
            <div className="mt-16 flex flex-wrap justify-center gap-4" aria-hidden="true">
              {categoriesData.map(cat => <span key={cat.slug} className="nb-badge px-3 py-2 gap-2" style={categoryStyle(cat.color)}><CategoryIcon icon={cat.icon} />{cat.name}</span>)}
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="nb-section bg-nb-white" aria-labelledby="features-title">
        <div className="nb-container">
          <div className="text-center mb-12">
            <h2 id="features-title" className="nb-heading-lg mb-4">POR QUE ESTA LISTA?</h2>
            <p className="nb-body text-nb-black/60 max-w-2xl mx-auto">
              Não é apenas uma lista de compras. É uma experiência pensada para quem quer presentear com facilidade e estilo.
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="nb-card p-6 text-center group">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-nb-black rounded-nb shadow-nb mb-4 group-hover:shadow-nb-lg transition-shadow duration-nb">
                  <feature.icon className="w-7 h-7 text-nb-white" aria-hidden="true" />
                </div>
                <h3 className="nb-heading-sm mb-2">{feature.title}</h3>
                <p className="nb-body-sm text-nb-black/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="nb-section" aria-labelledby="categories-title">
        <div className="nb-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 id="categories-title" className="nb-heading-lg mb-2">CATEGORIAS</h2>
              <p className="nb-body text-nb-black/60">
                Explore por tipo de produto e encontre o presente perfeito.
              </p>
            </div>
            <Button asChild variant="outline" size="md">
              <Link to="/categorias">
                VER TODAS
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="nb-grid nb-grid-cols-4 gap-6">
            {categoriesData.map((cat) => (
              <CategoryCard
                key={cat.slug}
                name={cat.name}
                slug={cat.slug}
                color={cat.color}
                icon={cat.icon}
                count={productsData.filter(p => p.category === cat.slug).length}
                description={cat.description}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="nb-section bg-nb-white" aria-labelledby="featured-title">
        <div className="nb-container">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <h2 id="featured-title" className="nb-heading-lg mb-2">DESTAQUES</h2>
              <p className="nb-body text-nb-black/60">
                Alguns dos produtos mais interessantes da lista.
              </p>
            </div>
            <Button asChild variant="outline" size="md">
              <Link to="/produtos">
                VER TODOS
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-6">
            {featuredProducts.map((product) => (
              <div
                key={product.id}
                className="nb-card overflow-hidden group block"
              >
                <div className="relative aspect-square sm:aspect-[4/5] overflow-hidden bg-nb-black/5">
                  <SourceImage
                    src={product.image_url}
                    alt={product.name}
                    className="w-full h-full object-contain transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute top-3 left-3 right-3 flex justify-between">
                    <Badge variant="category" category={product.category}>{product.category}</Badge>
                    <span className="nb-badge nb-status-available">
                      {product.status === 'available' ? 'Disponível' : product.status === 'reserved' ? 'Reservado' : 'Presenteado'}
                    </span>
                  </div>
                </div>
                <div className="p-3 sm:p-5">
                  <h3 className="nb-heading-sm mb-2 line-clamp-2">{product.name}</h3>
                  <p className="nb-body-sm text-nb-black/60 mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="nb-heading-sm">
                      {formatPrice(product.price)}
                    </span>
                    <Button asChild variant="ghost" size="sm">
                      <Link to="/produtos/$id" params={{ id: product.id }}>
                        Ver detalhes
                        <ArrowRight className="w-3 h-3" aria-hidden="true" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="nb-section" aria-labelledby="how-title">
        <div className="nb-container">
          <div className="text-center mb-12">
            <h2 id="how-title" className="nb-heading-lg mb-4">COMO FUNCIONA</h2>
            <p className="nb-body text-nb-black/60 max-w-2xl mx-auto">
              Simples, direto e sem complicação.
            </p>
          </div>

          <div className="nb-grid nb-grid-cols-4 gap-6 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="nb-card w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="nb-heading-xl font-display">01</span>
              </div>
              <h3 className="nb-heading-sm mb-2">Explore</h3>
              <p className="nb-body-sm text-nb-black/60">Navegue pelas categorias ou use a pesquisa para encontrar o presente ideal.</p>
            </div>
            <div className="text-center">
              <div className="nb-card w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="nb-heading-xl font-display">02</span>
              </div>
              <h3 className="nb-heading-sm mb-2">Reserve</h3>
              <p className="nb-body-sm text-nb-black/60">Clique em "Marcar como Presente" e informe seu nome para reservar o item.</p>
            </div>
            <div className="text-center">
              <div className="nb-card w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="nb-heading-xl font-display">03</span>
              </div>
              <h3 className="nb-heading-sm mb-2">Compre</h3>
              <p className="nb-body-sm text-nb-black/60">Acesse o link da loja e finalize a compra por conta própria.</p>
            </div>
            <div className="text-center">
              <div className="nb-card w-16 h-16 mx-auto mb-4 flex items-center justify-center">
                <span className="nb-heading-xl font-display">04</span>
              </div>
              <h3 className="nb-heading-sm mb-2">Presenteie</h3>
              <p className="nb-body-sm text-nb-black/60">Entregue o presente e marque como recebido no painel admin.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="nb-section bg-nb-black text-nb-white" aria-labelledby="cta-title">
        <div className="nb-container text-center">
          <h2 id="cta-title" className="nb-heading-lg mb-4 text-nb-white">
            PRONTO PARA COMEÇAR?
          </h2>
          <p className="nb-body text-nb-white/70 max-w-xl mx-auto mb-8">
            Acesse a lista completa, escolha seu presente e faça alguém feliz hoje mesmo.
          </p>
          <Button asChild variant="secondary" size="lg">
            <Link to="/produtos">
              VER LISTA COMPLETA
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
export const Route = createFileRoute('/')({ head: () => pageHead('Início', 'Wishlist do Tigas: presentes selecionados, categorias e reservas.'), loader: ({context}) => context.queryClient.ensureQueryData(catalogOptions), component: Home, errorComponent: CatalogError, notFoundComponent: CatalogNotFound });
