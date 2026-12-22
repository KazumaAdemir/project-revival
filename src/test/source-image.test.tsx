import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SourceImage } from '@/components/wishlist/SourceImage';

afterEach(() => { cleanup(); vi.restoreAllMocks(); });

describe('product image requests', () => {
  it('recognizes an image that finished before hydration', () => {
    vi.spyOn(HTMLImageElement.prototype, 'complete', 'get').mockReturnValue(true);
    vi.spyOn(HTMLImageElement.prototype, 'currentSrc', 'get').mockReturnValue('https://example.com/cached.jpg');
    vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(600);
    render(<SourceImage src="https://example.com/cached.jpg" alt="Livro" />);
    expect(screen.getByRole('img', { name: 'Livro' })).toHaveAttribute('data-image-state', 'loaded');
  });

  it('keeps a loading image until its request succeeds', () => {
    const onLoad = vi.fn();
    render(<SourceImage src="https://example.com/book.jpg" alt="Livro" onLoad={onLoad} />);
    const image = screen.getByRole('img', { name: 'Livro' });
    expect(image).toHaveAttribute('data-image-state', 'loading');
    expect(screen.queryByText('Imagem indisponível')).not.toBeInTheDocument();
    fireEvent.load(image);
    expect(image).toHaveAttribute('data-image-state', 'loaded');
    expect(onLoad).toHaveBeenCalledOnce();
  });

  it('shows fallback only after a failed request', () => {
    const onError = vi.fn();
    render(<SourceImage src="https://example.com/missing.jpg" alt="Livro" onError={onError} />);
    fireEvent.error(screen.getByRole('img', { name: 'Livro' }));
    expect(screen.getByText('Imagem indisponível')).toBeInTheDocument();
    expect(onError).toHaveBeenCalledOnce();
  });

  it('tries the corrected source after a previous source failed', () => {
    const { rerender } = render(<SourceImage src="https://example.com/missing.jpg" alt="Livro" />);
    fireEvent.error(screen.getByRole('img', { name: 'Livro' }));
    rerender(<SourceImage src="https://example.com/correct.jpg" alt="Livro" />);
    expect(screen.queryByText('Imagem indisponível')).not.toBeInTheDocument();
    const image = screen.getByRole('img', { name: 'Livro' });
    expect(image).toHaveAttribute('src', 'https://example.com/correct.jpg');
    fireEvent.load(image);
    expect(image).toHaveAttribute('data-image-state', 'loaded');
  });

  it('does not request an empty source and recovers when one is supplied', () => {
    const { rerender } = render(<SourceImage src="  " alt="Livro" />);
    expect(screen.getByRole('img', { name: 'Livro' })).toHaveAttribute('data-image-state', 'empty');
    expect(document.querySelector('img')).toBeNull();
    rerender(<SourceImage src=" https://example.com/book.jpg " alt="Livro" />);
    expect(screen.getByRole('img', { name: 'Livro' })).toHaveAttribute('src', 'https://example.com/book.jpg');
    expect(screen.queryByText('Imagem indisponível')).not.toBeInTheDocument();
  });
});