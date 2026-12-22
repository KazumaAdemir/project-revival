import { useEffect, useRef, useState, type ImgHTMLAttributes } from 'react';
import { ImageOff } from 'lucide-react';

// A changed source starts a fresh request, rather than inheriting a prior error.
export function SourceImage(props: ImgHTMLAttributes<HTMLImageElement>) {
  return <ImageRequest key={JSON.stringify([props.src, props.srcSet])} {...props} />;
}

function ImageRequest({ src, srcSet, onLoad, onError, ...props }: ImgHTMLAttributes<HTMLImageElement>) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imageRef = useRef<HTMLImageElement>(null);
  const hasSource = Boolean(src?.trim() || srcSet?.trim());

  // Cached/server-rendered images may finish before React attaches onLoad.
  useEffect(() => {
    const image = imageRef.current;
    if (image?.complete && image.currentSrc) {
      setState(image.naturalWidth > 0 ? 'loaded' : 'error');
    }
  }, []);

  if (!hasSource) {
    return <div className="w-full h-full flex items-center justify-center bg-nb-off-white text-nb-black/30" role="img" aria-label={props.alt || 'Sem imagem'} data-image-state="empty"><ImageOff className="w-8 h-8" aria-hidden="true" /></div>;
  }

  if (state === 'error') {
    return <div className="w-full h-full flex flex-col items-center justify-center gap-3 bg-nb-off-white text-nb-black/50" role="img" aria-label={props.alt || 'Imagem indisponível'} data-image-state="error"><ImageOff className="w-8 h-8" /><span className="nb-caption">Imagem indisponível</span></div>;
  }

  return <img {...props} ref={imageRef} src={src?.trim()} srcSet={srcSet} data-image-state={state} onLoad={event => { setState('loaded'); onLoad?.(event); }} onError={event => { setState('error'); onError?.(event); }} />;
}
