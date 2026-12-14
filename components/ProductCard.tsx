'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, Check } from 'lucide-react';
import { ProductItem, formatPrice } from '@/lib/products';
import { useCart } from '@/context/CartContext';

interface ProductCardProps {
  product: ProductItem;
}

export default function ProductCard({ product }: ProductCardProps) {
  const { addToCart, setIsCartOpen } = useCart();
  const [added, setAdded] = useState(false);

  const defaultVariant = product.variants[0];
  const isInstantAdd =
    product.variants.length === 1 && !product.allowsCustomNote && !product.isCustomOrder;
  const cardHref = product.isCustomOrder ? '/corporate' : `/products/${product.id}`;

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, 1, defaultVariant);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
      setIsCartOpen(true);
    }, 450);
  };

  const priceDisplay = product.isSubscription
    ? `From ${formatPrice(product.price)}/mo`
    : product.isCustomOrder && product.maxPrice
    ? `${formatPrice(product.price)} – ${formatPrice(product.maxPrice)} / jar`
    : product.maxPrice && product.maxPrice > product.price
    ? `${formatPrice(product.price)} – ${formatPrice(product.maxPrice)}`
    : formatPrice(product.price);

  return (
    <div className="group text-left flex flex-col justify-between">
      <div>
        <Link
          href={cardHref}
          prefetch={true}
          className="block relative aspect-square w-full overflow-hidden rounded-xl cursor-pointer mb-3 border border-[#E8E0C8] bg-[#FDF9E4] group-hover:border-[#A890E4] transition-colors"
        >
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={`object-cover ${product.imagePosition || 'object-center'} group-hover:scale-104 transition-transform duration-500 ease-out`}
          />

          {product.sizeBadge && (
            <span className="absolute top-3 left-3 z-10 bg-white/92 backdrop-blur-xs text-stone-900 border border-[#E8E0C8] text-[11px] font-semibold px-2.5 py-1 rounded-full shadow-2xs">
              {product.sizeBadge}
            </span>
          )}

          {/* Desktop Quick Add on Hover for multi-variant non-custom products */}
          {!isInstantAdd && !product.isCustomOrder && (
            <div className="absolute inset-x-3 bottom-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200 hidden sm:block z-20">
              <button
                type="button"
                onClick={handleQuickAdd}
                className={`w-full py-2.5 px-4 rounded-md text-xs font-semibold uppercase tracking-wider transition shadow-sm flex items-center justify-center gap-1.5 cursor-pointer ${
                  added
                    ? 'bg-[#78B448] text-white'
                    : 'bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white'
                }`}
              >
                {added ? (
                  <>
                    <Check size={14} className="text-white" />
                    <span>Added</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={13} className="text-[#F0E454]" />
                    <span>
                      {product.isSubscription ? 'Subscribe' : 'Quick Add'} &bull;{' '}
                      {formatPrice(defaultVariant.price)}
                    </span>
                  </>
                )}
              </button>
            </div>
          )}
        </Link>

        <div className="space-y-1">
          <Link href={cardHref} prefetch={true} className="block group/title">
            <h3 className="font-serif text-base font-normal text-stone-900 group-hover/title:text-[#7A5CD6] transition leading-snug">
              {product.name}
            </h3>
          </Link>
          <p className="text-xs text-stone-500 line-clamp-1">{product.subtitle}</p>
          <p className="text-sm font-semibold text-stone-900 pt-0.5">{priceDisplay}</p>
        </div>
      </div>

      {isInstantAdd ? (
        <button
          type="button"
          onClick={handleQuickAdd}
          className={`mt-3 w-full py-2.5 px-3 rounded-md text-xs font-semibold uppercase tracking-wider transition flex items-center justify-center gap-1.5 cursor-pointer shadow-2xs ${
            added
              ? 'bg-[#78B448] text-white'
              : 'bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white'
          }`}
        >
          {added ? (
            <>
              <Check size={14} className="text-white" />
              <span>Added</span>
            </>
          ) : (
            <>
              <ShoppingBag size={13} className="text-[#F0E454]" />
              <span>Add to Cart &bull; {formatPrice(defaultVariant.price)}</span>
            </>
          )}
        </button>
      ) : product.isCustomOrder ? (
        <Link
          href="/corporate"
          prefetch={true}
          className="mt-3 py-2.5 px-3 rounded-md bg-[#F5F1FD] hover:bg-[#EAE2FB] text-[#6E52C4] text-xs font-semibold uppercase tracking-wider transition flex items-center justify-center"
        >
          Customize Size &amp; Qty
        </Link>
      ) : (
        <Link
          href={cardHref}
          prefetch={true}
          className="sm:hidden mt-2.5 py-2 px-3 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white text-xs font-semibold transition flex items-center justify-center"
        >
          Choose Options
        </Link>
      )}
    </div>
  );
}
