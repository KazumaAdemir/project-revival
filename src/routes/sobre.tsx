import { createFileRoute } from '@tanstack/react-router';
import { catalogOptions, useCatalog } from '@/lib/catalog';
import { pageHead, CatalogError, CatalogNotFound } from '@/lib/page-meta';
import { Link } from '@tanstack/react-router';
import { Gift, Heart, Code, Palette, Shield, Globe, Sparkles } from 'lucide-react';
import { Button } from '@/components/wishlist/ui/Button';
import { cn } from '@/lib/wishlist-utils';

const techStack = [
  { name: 'React 19', icon: Code, color: 'nb-blue' },
  { name: 'TypeScript', icon: Code, color: 'nb-blue' },
  { name: 'Vite', icon: Code, color: 'nb-yellow' },
  { name: 'Tailwind CSS', icon: Palette, color: 'nb-blue' },
  { name: 'Lovable Cloud', icon: Shield, color: 'nb-green' },
  { name: 'TanStack Router', icon: Globe, color: 'nb-pink' },
];

const features = [
  {
    icon: Gift,
    title: 'Catálogo Completo',
    description: 'Todos os produtos organizados por categorias com imagens, preços e links diretos.',
  },
  {
    icon: Shield,
    title: 'Sistema de Reserva',
    description: 'Evite presentes duplicados com reserva por nome e controle de concorrência.',
  },
  {
    icon: Heart,
    title: 'Design Neobrutalista',
    description: 'Identidade visual única com bordas grossas, sombras sólidas e tipografia expressiva.',
  },
  {
    icon: Sparkles,
    title: 'Painel Administrativo',
    description: 'Gerencie produtos, reservas e estatísticas com autenticação segura.',
  },
  {
    icon: Globe,
    title: 'Totalmente Responsivo',
    description: 'Experiência perfeita em desktop, tablet e smartphone.',
  },
  {
    icon: Code,
    title: 'Código Aberto',
    description: 'Desenvolvido com tecnologias modernas e boas práticas de engenharia.',
  },
];

function About() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="nb-section relative overflow-hidden" aria-labelledby="about-hero">
        <div className="nb-container">
          <div className="absolute top-0 right-0 w-96 h-96 bg-nb-yellow/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-nb-blue/20 rounded-full blur-3xl pointer-events-none" aria-hidden="true" />

          <div className="relative max-w-3xl mx-auto text-center py-12 lg:py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-nb-black rounded-nb shadow-nb-lg mb-8">
              <Gift className="w-10 h-10 text-nb-white" aria-hidden="true" />
            </div>

            <h1 id="about-hero" className="nb-heading-xl mb-6 text-balance">
              SOBRE A <span className="text-nb-blue">WISHLIST DO TIGAS</span>
            </h1>

            <p className="nb-body-lg text-nb-black/70 max-w-2xl mx-auto text-balance">
              Uma lista de presentes pessoal desenvolvida com tecnologias modernas, design neobrutalista 
              e foco na experiência do usuário. Não é apenas um site — é um projeto completo de engenharia 
              de software e design de produto.
            </p>
          </div>
        </div>
      </section>

      {/* Tech Stack */}
      <section className="nb-section bg-nb-white" aria-labelledby="tech-title">
        <div className="nb-container">
          <div className="text-center mb-12">
            <h2 id="tech-title" className="nb-heading-lg mb-4">TECNOLOGIAS</h2>
            <p className="nb-body text-nb-black/60 max-w-2xl mx-auto">
              Stack moderna, tipada e performática para uma experiência fluida.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            {techStack.map((tech) => (
              <div
                key={tech.name}
                className="nb-card px-6 py-3 flex items-center gap-3"
              >
                <tech.icon className={cn('w-5 h-5', `text-${tech.color}`)} aria-hidden="true" />
                <span className="nb-body-sm font-semibold">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="nb-section" aria-labelledby="features-title">
        <div className="nb-container">
          <div className="text-center mb-12">
            <h2 id="features-title" className="nb-heading-lg mb-4">FUNCIONALIDADES</h2>
            <p className="nb-body text-nb-black/60 max-w-2xl mx-auto">
              Cada detalhe pensado para tornar o presentear uma experiência simples e memorável.
            </p>
          </div>

          <div className="nb-grid nb-grid-cols-3 gap-6">
            {features.map((feature) => (
              <div key={feature.title} className="nb-card p-6">
                <div className="inline-flex items-center justify-center w-12 h-12 bg-nb-black rounded-nb shadow-nb mb-4">
                  <feature.icon className="w-6 h-6 text-nb-white" aria-hidden="true" />
                </div>
                <h3 className="nb-heading-sm mb-2">{feature.title}</h3>
                <p className="nb-body-sm text-nb-black/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Categories Summary */}
      <section className="nb-section bg-nb-white" aria-labelledby="categories-title">
        <div className="nb-container">
          <div className="text-center mb-12">
            <h2 id="categories-title" className="nb-heading-lg mb-4">O QUE TEM NA LISTA</h2>
            <p className="nb-body text-nb-black/60 max-w-2xl mx-auto">
              Uma curadoria eclética que reflete interesses variados — de filosofia clássica a ferramentas práticas.
            </p>
          </div>

          <div className="nb-grid nb-grid-cols-3 gap-6 max-w-5xl mx-auto">
            <div className="nb-card p-6 border-l-4 border-nb-blue">
              <h3 className="nb-heading-md mb-4 flex items-center gap-2">
                📚 Livros (33)
              </h3>
              <ul className="space-y-2 nb-body-sm text-nb-black/70">
                <li>• Estoicismo: 5 títulos essenciais</li>
                <li>• Filosofia: 10 clássicos ocidentais</li>
                <li>• Economia e Política: 15 obras fundamentais</li>
                <li>• + 2 sugestões de pesquisa</li>
              </ul>
            </div>

            <div className="nb-card p-6 border-l-4 border-nb-pink">
              <h3 className="nb-heading-md mb-4 flex items-center gap-2">
                🌸 Perfumes (6) + Higiene (1)
              </h3>
              <ul className="space-y-2 nb-body-sm text-nb-black/70">
                <li>• Noites frias: Strong Intense, The Real Commander</li>
                <li>• Dias quentes: Profondo, Brise Amalfi</li>
                <li>• Dia a dia: Extreme Alura, Hall Ury Sport</li>
                <li>• Higiene: O Aristocrata</li>
              </ul>
            </div>

            <div className="nb-card p-6 border-l-4 border-nb-yellow">
              <h3 className="nb-heading-md mb-4 flex items-center gap-2">
                📖 Mangás (10) + Ferramentas (3) + Diversos (4)
              </h3>
              <ul className="space-y-2 nb-body-sm text-nb-black/70">
                <li>• KonoSuba: Volumes 10 a 19 (NewPOP)</li>
                <li>• Ferramentas: Kit Amazon, Alicate crimpador, Soprador turbo</li>
                <li>• Diversos: Steam Gift Card, Camiseta FURIA, Aparador Kemei, Item misterioso</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Development Info */}
      <section className="nb-section" aria-labelledby="dev-title">
        <div className="nb-container">
          <div className="max-w-3xl mx-auto">
            <div className="nb-card p-8">
              <h2 id="dev-title" className="nb-heading-lg mb-6 text-center">DESENVOLVIMENTO</h2>
              
              <div className="space-y-6">
                <div>
                  <h3 className="nb-heading-sm mb-3">Arquitetura</h3>
                  <ul className="space-y-2 nb-body-sm text-nb-black/70 list-disc list-inside">
                    <li>Componentes reutilizáveis com TypeScript estrito</li>
                    <li>Tailwind CSS com design system neobrutalista customizado</li>
                    <li>Lovable Cloud para banco de dados PostgreSQL + Auth + RLS</li>
                    <li>TanStack Router para navegação</li>
                    <li>Radix UI para componentes acessíveis</li>
                  </ul>
                </div>

                <div>
                  <h3 className="nb-heading-sm mb-3">Banco de Dados</h3>
                  <ul className="space-y-2 nb-body-sm text-nb-black/70 list-disc list-inside">
                    <li>Tabela <code className="nb-caption bg-nb-black/5 px-1 rounded">products</code> com 20+ campos</li>
                    <li>Tabela <code className="nb-caption bg-nb-black/5 px-1 rounded">reservations</code> com controle de concorrência</li>
                    <li>Tabela <code className="nb-caption bg-nb-black/5 px-1 rounded">categories</code> para organização</li>
                    <li>Row Level Security para proteção de dados</li>
                    <li>Funções RPC para operações atômicas</li>
                  </ul>
                </div>

                <div>
                  <h3 className="nb-heading-sm mb-3">Qualidade</h3>
                  <ul className="space-y-2 nb-body-sm text-nb-black/70 list-disc list-inside">
                    <li>SEO otimizado com Open Graph</li>
                    <li>Acessibilidade WCAG 2.1 AA</li>
                    <li>Lazy loading de imagens</li>
                    <li>Skeleton loading states</li>
                    <li>Error boundaries e toast notifications</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="nb-section bg-nb-black text-nb-white" aria-labelledby="cta-title">
        <div className="nb-container text-center">
          <h2 id="cta-title" className="nb-heading-lg mb-4 text-nb-white">
            QUER VER A LISTA?
          </h2>
          <p className="nb-body text-nb-white/70 max-w-xl mx-auto mb-8">
            Explore todos os produtos, filtre por categoria e reserve seu presente.
          </p>
          <Button asChild variant="secondary" size="lg">
            <Link to="/produtos">
              IR PARA A LISTA
              <Sparkles className="w-5 h-5" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
export const Route = createFileRoute('/sobre')({ head: () => pageHead('Sobre', 'Wishlist do Tigas: presentes selecionados, categorias e reservas.'), loader: ({context}) => context.queryClient.ensureQueryData(catalogOptions), component: About, errorComponent: CatalogError, notFoundComponent: CatalogNotFound });
