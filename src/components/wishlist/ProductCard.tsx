import {SourceImage} from './SourceImage';
import {validateVisitorName,canReserve} from '@/lib/wishlist-rules';
import { ExternalLink, CheckCircle, Clock, Truck } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Button } from './ui/Button';
import { Badge } from './ui/Badge';
import { Card, CardContent, CardFooter } from './ui/Card';
import { formatPrice } from '@/lib/wishlist-utils';
import type { Product } from '@/types/wishlist';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogTrigger } from './ui/Dialog';
import { Input } from './ui/Input';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';
import { useQueryClient } from '@tanstack/react-query';

interface ProductCardProps {
  product: Product;
  variant?: 'default' | 'compact' | undefined;
  onReserve?: ((productId: string) => void) | undefined;
}

interface ReserveRpcResult {
  success: boolean;
  reservation_id: string | null;
  error: string | null;
}

export function ProductCard({ product, variant = 'default', onReserve }: ProductCardProps) {
  const queryClient = useQueryClient();
  const [ready,setReady]=useState(false);useEffect(()=>setReady(true),[]);
  const [isReserving, setIsReserving] = useState(false);
  const [reserveDialogOpen, setReserveDialogOpen] = useState(false);
  const [visitorName, setVisitorName] = useState('');
  const [reserveError, setReserveError] = useState('');

  const handleReserve = async () => {
    const nameError = validateVisitorName(visitorName);
    if (nameError) {
      setReserveError(nameError);
      return;
    }

    setIsReserving(true);
    setReserveError('');

    try {
      {
        const { data, error } = await supabase.rpc('reserve_product', {
          p_product_id: product.id,
          p_visitor_name: visitorName.trim(),
        });

        const result = data as unknown as ReserveRpcResult[];
        
        if (error || !result?.[0]?.success) {
          throw new Error(result?.[0]?.error || 'Erro ao reservar produto');
        }

        toast.success('Produto reservado com sucesso!');
        setReserveDialogOpen(false);
        setVisitorName('');
        onReserve?.(product.id);
        await queryClient.invalidateQueries({ queryKey: ['catalog'] });
      }
    } catch (error) {
      setReserveError(error instanceof Error ? error.message : 'Erro ao reservar produto');
    } finally {
      setIsReserving(false);
    }
  };

  const handleOpenReserve = () => {
    setReserveDialogOpen(true);
    setReserveError('');
  };

  const statusConfig = {
    available: { label: 'Disponível', icon: CheckCircle, color: 'success' },
    reserved: { label: 'Reservado', icon: Clock, color: 'warning' },
    gifted: { label: 'Presenteado', icon: Truck, color: 'accent' },
  };

  const currentStatus = statusConfig[product.status];

  if (variant === 'compact') {
    return (
      <div className="nb-card p-4 flex items-center gap-4">
        <div className="w-20 h-20 flex-shrink-0 rounded-nb-sm bg-nb-black/5 overflow-hidden">
          <SourceImage 
            src={product.image_url} 
            alt={product.name} 
            className="w-full h-full object-contain"
            loading="lazy"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 mb-1">
            <h3 className="nb-heading-sm truncate">{product.name}</h3>
            <Badge variant="category" category={product.category}>
              {product.category}
            </Badge>
          </div>
          <p className="nb-body-sm text-nb-black/60 truncate">{product.brand || product.author || ''}</p>
          <p className="nb-body font-semibold">{formatPrice(product.price)}</p>
        </div>
        <Badge variant="status" status={product.status} className="flex-shrink-0">
          {currentStatus.label}
        </Badge>
      </div>
    );
  }

  return (
    <Card variant="interactive" className="h-full flex flex-col">
      {ready && <span data-testid="gift-ready" className="sr-only">Presente pronto</span>}
      {/* Image */}
      <div className="relative aspect-square sm:aspect-[4/5] overflow-hidden bg-nb-black/5">
        <SourceImage
          src={product.image_url}
          alt={product.name}
          className="w-full h-full object-contain transition-transform duration-300 hover:scale-105"
          loading="lazy"
        />
        {/* Status Badge on Image */}
        <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
          <Badge variant="status" status={product.status} className="shadow-nb">
            {currentStatus.label}
          </Badge>
        </div>
        {/* Category Badge on Image */}
        <div className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 max-w-[70%]">
          <Badge variant="category" category={product.category} className="shadow-nb">
            {product.category}
          </Badge>
        </div>
        {/* Volume indicator for manga */}
        {product.volume && (
          <div className="absolute bottom-3 left-3 bg-nb-black/80 text-nb-white px-2 py-1 rounded-nb-sm text-caption">
            Vol. {product.volume}
          </div>
        )}
      </div>

      {/* Content */}
      <CardContent className="flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="nb-heading-sm flex-1 pr-1 sm:pr-2 line-clamp-2">{product.name}</h3>
        </div>
        
        {(product.brand || product.author) && (
          <p className="nb-body-sm text-nb-black/60 mb-2">
            {product.brand || product.author}
          </p>
        )}

        <p className="nb-body-sm text-nb-black/70 line-clamp-2 sm:line-clamp-3 mb-3 sm:mb-4 flex-1">
          {product.description}
        </p>

        {/* Price & Store */}
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <span className="nb-heading-sm">{formatPrice(product.price)}</span>
          {product.store && (
            <span className="nb-caption text-nb-black/50">{product.store}</span>
          )}
        </div>

        {/* Notes */}
        {product.notes && (
          <p className="nb-caption text-nb-pink mb-3 flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-nb-pink" aria-hidden="true" />
            {product.notes}
          </p>
        )}
      </CardContent>

      {/* Actions */}
      <CardFooter className="flex flex-col gap-3">
        <Dialog open={reserveDialogOpen} onOpenChange={setReserveDialogOpen}>
          <DialogTrigger asChild>
            <Button 
              variant={product.status === 'available' ? 'primary' : 'outline'} 
              size="lg" 
              className="w-full"
              disabled={!canReserve(product.status) || isReserving}
              onClick={handleOpenReserve}
            >
              {product.status === 'available' 
                ? (isReserving ? 'Reservando...' : 'MARCAR COMO PRESENTE')
                : product.status === 'reserved' 
                  ? 'JÁ RESERVADO' 
                  : 'PRESENTEADO'}
            </Button>
          </DialogTrigger>

          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>RESERVAR PRESENTE</DialogTitle>
              <DialogDescription>
                Confirme que você pretende presentear <strong>{product.name}</strong>.
              </DialogDescription>
            </DialogHeader>
            <div className="py-4">
              <Input
                label="Seu primeiro nome"
                placeholder="Ex: João"
                value={visitorName}
                onChange={(e) => setVisitorName(e.target.value)}
                error={reserveError}
                maxLength={50}
                autoFocus
              />
              <p className="nb-caption text-nb-black/50 mt-2">
                Ao reservar, você se compromete a acessar a loja e concluir a compra por conta própria.
                Esta reserva não garante a compra.
              </p>
            </div>
            <DialogFooter>
              <Button variant="ghost" size="md" onClick={() => setReserveDialogOpen(false)}>
                Cancelar
              </Button>
              <Button variant="primary" size="md" onClick={handleReserve} disabled={isReserving}>
                {isReserving ? 'Reservando...' : 'CONFIRMAR RESERVA'}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

        <a
          href={product.purchase_url}
          target="_blank"
          rel="noopener noreferrer"
          className="nb-btn nb-btn-outline nb-btn-md w-full justify-center gap-2"
        >
          <ExternalLink className="w-4 h-4" aria-hidden="true" />
          VER PRODUTO
        </a>

        {product.original_url && product.original_url !== product.purchase_url && (
          <a
            href={product.original_url}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn nb-btn-ghost nb-btn-sm w-full justify-center gap-2 text-caption"
          >
            Link original
          </a>
        )}
      </CardFooter>
    </Card>
  );
}