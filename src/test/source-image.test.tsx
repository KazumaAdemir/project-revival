import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { SourceImage } from '@/components/wishlist/SourceImage';

afterEach(cleanup);

describe('product image requests', () => {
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
    expect(screen.getByText('Imagem indisponível')).toBeInTheDocument();
    rerender(<SourceImage src=" https://example.com/book.jpg " alt="Livro" />);
    expect(screen.getByRole('img', { name: 'Livro' })).toHaveAttribute('src', 'https://example.com/book.jpg');
    expect(screen.queryByText('Imagem indisponível')).not.toBeInTheDocument();
  });
});