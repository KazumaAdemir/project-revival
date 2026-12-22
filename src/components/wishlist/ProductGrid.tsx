import { useSearch, useNavigate } from '@tanstack/react-router';
import { Package, Search, Filter, ChevronDown, ChevronUp } from 'lucide-react';
import { useState, useMemo } from 'react';
import { Button } from './ui/Button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/Select';
import { ProductCard } from './ProductCard';
import { Badge } from './ui/Badge';
import { useCatalog } from '@/lib/catalog';
import { CategoryIcon } from './CategoryIcon';
import type { Product, ProductCategory } from '@/types/wishlist';

interface ProductGridProps {
  products: Product[];
  onReserve?: ((productId: string) => void) | undefined;
  showFilters?: boolean | undefined;
  initialCategory?: ProductCategory | undefined;
}

export function ProductGrid({ 
  products, 
  onReserve, 
  showFilters = true,
  initialCategory 
}: ProductGridProps) {
  const search = useSearch({ from: '/produtos' });
  const navigate = useNavigate({ from: '/produtos' });
  const update = (values: Record<string, string | number | boolean | undefined>) => { void navigate({ to: '/produtos', search: (prev) => ({ ...prev, ...values }), replace: true }); };
  const searchQuery = search.search || '';
  const selectedCategory = search.category || initialCategory || 'all';
  const priceRange: [number, number] = [search.min ?? 0, search.max ?? 10000];
  const sortBy = search.sort || 'name';
  const sortOrder = search.order || 'asc';
  const showOnlyAvailable = search.available || false;
  const setSearchQuery = (v: string) => update({ search: v || undefined });
  const setSelectedCategory = (v: string) => update({ category: v === 'all' ? undefined : v });
  const setPriceRange = (v: [number,number]) => update({ min: v[0], max: v[1] });
  const setSortBy = (v: string) => update({ sort: v });
  const setSortOrder = (v: string) => update({ order: v });
  const setShowOnlyAvailable = (v: boolean) => update({ available: v || undefined });
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  const { categoriesData } = useCatalog();
  const categories = [{ value: 'all', label: 'Todas', icon: 'package' }, ...categoriesData.map(c => ({ value: c.slug, label: c.name, icon: c.icon }))];

  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.brand?.toLowerCase().includes(query) ||
        p.author?.toLowerCase().includes(query) ||
        p.store?.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter(p => p.category === selectedCategory);
    }

    // Price filter
    result = result.filter(p => {
      const price = p.price || 0;
      return price >= priceRange[0] && price <= priceRange[1];
    });

    // Availability filter
    if (showOnlyAvailable) {
      result = result.filter(p => p.status === 'available');
    }

    // Sort
    result.sort((a, b) => {
      let aVal: string | number = '';
      let bVal: string | number = '';

      switch (sortBy) {
        case 'name':
          aVal = a.name.toLowerCase();
          bVal = b.name.toLowerCase();
          break;
        case 'price':
          aVal = a.price || 0;
          bVal = b.price || 0;
          break;
        case 'created_at':
          aVal = new Date(a.created_at).getTime();
          bVal = new Date(b.created_at).getTime();
          break;
      }

      if (aVal < bVal) return sortOrder === 'asc' ? -1 : 1;
      if (aVal > bVal) return sortOrder === 'asc' ? 1 : -1;
      return 0;
    });

    return result;
  }, [products, searchQuery, selectedCategory, priceRange, sortBy, sortOrder, showOnlyAvailable]);

  const stats = useMemo(() => ({
    total: products.length,
    available: products.filter(p => p.status === 'available').length,
    reserved: products.filter(p => p.status === 'reserved').length,
    gifted: products.filter(p => p.status === 'gifted').length,
  }), [products]);

  const handleClearFilters = () => { void navigate({ to: '/produtos', search: {}, replace: true }); };

  const hasActiveFilters = searchQuery || selectedCategory !== 'all' || 
    priceRange[0] > 0 || priceRange[1] < 10000 || showOnlyAvailable;

  return (
    <div className="space-y-6">
      {/* Filters */}
      {showFilters && (
        <div className="nb-card p-4 lg:p-6">
          {/* Search Bar */}
          <div className="grid grid-cols-[minmax(0,1fr)_auto] gap-2 mb-2 sm:gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-nb-black/40" aria-hidden="true" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Pesquisar por nome, marca, autor, loja..."
                className="nb-input pl-10"
                aria-label="Pesquisar produtos"
              />
            </div>
            
            <Button
              variant="outline"
              size="md"
              aria-expanded={isFilterOpen}
              aria-controls="catalog-filters"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="whitespace-nowrap gap-2"
            >
              <Filter className="w-4 h-4" aria-hidden="true" />
              Filtros
              {hasActiveFilters && (
                <span className="nb-badge nb-badge-sm nb-badge-perfumes">
                  {(
                    (selectedCategory !== 'all' ? 1 : 0) +
                    (priceRange[0] > 0 || priceRange[1] < 10000 ? 1 : 0) +
                    (showOnlyAvailable ? 1 : 0)
                  )}
                </span>
              )}
              {isFilterOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </Button>
          </div>

          {/* Advanced Filters */}
          {isFilterOpen && (
            <div id="catalog-filters" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-4 border-t border-nb-black/10 animate-in slide-in-from-top-2">
              <div>
                <Select value={selectedCategory} onValueChange={(v) => setSelectedCategory(v as ProductCategory | 'all')}>
                  <SelectTrigger aria-label="Categoria">
                    <SelectValue placeholder="Categoria" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map(cat => (
                      <SelectItem key={cat.value} value={cat.value}>
                        <span className="flex items-center gap-2"><CategoryIcon icon={cat.icon} />{cat.label}</span>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Select value={sortBy} onValueChange={(v) => setSortBy(v as 'name' | 'price' | 'created_at')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Ordenar por" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="name">Nome (A-Z)</SelectItem>
                    <SelectItem value="price">Preço</SelectItem>
                    <SelectItem value="created_at">Data de cadastro</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Select value={sortOrder} onValueChange={(v) => setSortOrder(v as 'asc' | 'desc')}>
                  <SelectTrigger>
                    <SelectValue placeholder="Ordem" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="asc">Crescente</SelectItem>
                    <SelectItem value="desc">Decrescente</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <label className="flex items-center gap-2 cursor-pointer w-full min-h-11">
                  <input
                    type="checkbox"
                    checked={showOnlyAvailable}
                    onChange={(e) => setShowOnlyAvailable(e.target.checked)}
                    className="w-4 h-4 rounded-nb-sm border-nb-black border-2 text-nb-black focus:ring-2 focus:ring-nb-black"
                  />
                  <span className="nb-body-sm">Apenas disponíveis</span>
                </label>
              </div>
            </div>
          )}

          {/* Active Filters Tags */}
          {(hasActiveFilters || searchQuery) && (
            <div className="flex flex-wrap gap-2 mt-4">
              {searchQuery && (
                <Badge variant="category" className="gap-1" onClick={() => setSearchQuery('')}>
                  <span>"{searchQuery}"</span>
                  <button type="button" className="ml-1 hover:text-nb-pink" aria-label="Remover filtro de pesquisa">×</button>
                </Badge>
              )}
              {selectedCategory !== 'all' && (
                <Badge variant="category" category={selectedCategory} className="gap-1" onClick={() => setSelectedCategory('all')}>
                  {categories.find(c => c.value === selectedCategory)?.label}
                  <button type="button" className="ml-1 hover:text-nb-pink" aria-label="Remover filtro de categoria">×</button>
                </Badge>
              )}
              {showOnlyAvailable && (
                <Badge variant="status" status="available" className="gap-1" onClick={() => setShowOnlyAvailable(false)}>
                  Disponíveis
                  <button type="button" className="ml-1 hover:text-nb-pink" aria-label="Remover filtro de disponibilidade">×</button>
                </Badge>
              )}
              {hasActiveFilters && (
                <Button variant="ghost" size="sm" onClick={handleClearFilters} className="text-nb-pink">
                  Limpar todos
                </Button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Results Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Package className="w-6 h-6 text-nb-black" aria-hidden="true" />
          <div>
            <p className="nb-heading-sm">{filteredProducts.length} de {stats.total} produtos</p>
            <p className="nb-caption text-nb-black/50">
              {stats.available} disponíveis • {stats.reserved} reservados • {stats.gifted} presenteados
            </p>
          </div>
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="nb-grid nb-grid-cols-4" role="list" aria-label="Lista de produtos">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onReserve={onReserve}
            />
          ))}
        </div>
      ) : (
        <div className="nb-card p-12 text-center">
          <Package className="w-16 h-16 mx-auto text-nb-black/20 mb-4" aria-hidden="true" />
          <h3 className="nb-heading-md mb-2">Nenhum produto encontrado</h3>
          <p className="nb-body text-nb-black/50 mb-6">
            {searchQuery || selectedCategory !== 'all' 
              ? 'Tente ajustar seus filtros ou termos de pesquisa.' 
              : 'Nenhum produto cadastrado ainda.'}
          </p>
          {(searchQuery || selectedCategory !== 'all') && (
            <Button variant="outline" onClick={handleClearFilters}>
              Limpar filtros
            </Button>
          )}
        </div>
      )}
    </div>
  );
}