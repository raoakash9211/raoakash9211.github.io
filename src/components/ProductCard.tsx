import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { ProductItem } from '../data/products';
import { ProductVisual } from './ProductVisual';

interface ProductCardProps {
  product: ProductItem;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  return (
    <article className="group bg-white border border-slate-200 hover:border-[#0B1F3A] transition-colors duration-200 flex flex-col">
      <Link
        to={`/products/${product.slug}`}
        className="block overflow-hidden border-b border-slate-200"
        aria-label={`View details for ${product.name}`}
      >
        <ProductVisual product={product} className="w-full aspect-[4/3]" />
      </Link>

      <div className="p-6 flex-1 flex flex-col">
        <p className="text-xs font-medium text-slate-500 uppercase tracking-wider">
          {product.category}
        </p>

        <h3 className="mt-2 text-lg font-bold text-[#0B1F3A] tracking-tight">
          <Link to={`/products/${product.slug}`} className="hover:underline underline-offset-4">
            {product.name}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm text-slate-600 leading-relaxed flex-1">
          {product.shortDescription}
        </p>

        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
          <Link
            to={`/products/${product.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F3A] hover:text-[#1C3F6E] transition-colors whitespace-nowrap shrink-0"
          >
            <span>View Details</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </Link>

          <Link
            to={`/contact-us?product=${encodeURIComponent(product.name)}`}
            className="inline-flex items-center justify-center px-4 py-2 bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#122D52] transition-colors whitespace-nowrap shrink-0"
          >
            Enquire Now
          </Link>
        </div>
      </div>
    </article>
  );
};
