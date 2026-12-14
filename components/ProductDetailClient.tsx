'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  Plus,
  Minus,
  ShoppingBag,
  CheckCircle2,
  ChevronRight,
  RefreshCw,
  MapPin,
} from 'lucide-react';
import { ProductItem, ProductVariant, formatPrice } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import ProductCard from '@/components/ProductCard';

const CORPORATE_QUICK_QUANTITIES = [12, 25, 50, 100];

interface ProductDetailClientProps {
  product: ProductItem;
  relatedProducts: ProductItem[];
}

export default function ProductDetailClient({
  product,
  relatedProducts,
}: ProductDetailClientProps) {
  const { addToCart } = useCart();
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(product.variants[0]);
  const [activeImage, setActiveImage] = useState<string>(
    product.variants[0]?.imageUrl || product.imageUrl
  );
  const [quantity, setQuantity] = useState<number>(product.isCustomOrder ? 12 : 1);
  const [quantityInput, setQuantityInput] = useState<string>(product.isCustomOrder ? '12' : '1');
  const [customNote, setCustomNote] = useState('');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const gallery =
    product.galleryImages && product.galleryImages.length > 0
      ? product.galleryImages
      : [product.imageUrl];

  const effectiveQuantity = product.isCustomOrder
    ? Math.max(1, parseInt(quantityInput, 10) || 1)
    : quantity;
  const unitPrice = selectedVariant.price;
  const lineTotal = unitPrice * effectiveQuantity;

  const handleSelectVariant = (variant: ProductVariant) => {
    setSelectedVariant(variant);
    if (variant.imageUrl) {
      setActiveImage(variant.imageUrl);
    }
  };

  const handleStepCustomQty = (delta: number) => {
    const next = Math.max(1, effectiveQuantity + delta);
    setQuantityInput(String(next));
  };

  const handleAdd = () => {
    addToCart(product, effectiveQuantity, selectedVariant, customNote);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-8 xl:px-12 2xl:px-16 w-full max-w-(--breakpoint-2xl) 2xl:max-w-[1720px] mx-auto space-y-14">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
        <Link href="/" prefetch={true} className="hover:text-stone-900 transition">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link href="/shop" prefetch={true} className="hover:text-stone-900 transition font-medium">
          Shop
        </Link>
        <ChevronRight size={12} />
        <span className="text-stone-900 font-semibold truncate max-w-xs">{product.name}</span>
      </nav>

      {/* Main 2-Column Stage */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 text-left">
        {/* Left: Real Product Photography + Thumbnails */}
        <div className="lg:col-span-6 space-y-3">
          <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#FDF9E4]">
            <Image
              src={activeImage}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className={`object-cover ${
                activeImage === product.imageUrl
                  ? product.imagePosition || 'object-center'
                  : 'object-center'
              }`}
            />
          </div>

          {gallery.length > 1 && (
            <div className="flex items-center gap-3">
              {gallery.map((src) => {
                const isSelected = activeImage === src;
                return (
                  <button
                    key={src}
                    type="button"
                    onClick={() => setActiveImage(src)}
                    className={`relative w-20 h-20 rounded-lg overflow-hidden border-2 transition cursor-pointer bg-[#FDF9E4] ${
                      isSelected
                        ? 'border-[#8B6FE0]'
                        : 'border-transparent opacity-70 hover:opacity-100'
                    }`}
                  >
                    <Image src={src} alt={product.name} fill sizes="80px" className="object-cover" />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Clean Unboxed Options & Purchase */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-1.5">
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-stone-900 tracking-tight leading-tight">
              {product.name}
            </h1>
            <p className="text-sm text-stone-500 font-serif">{product.subtitle}</p>
          </div>

          {/* Price */}
          <div className="flex items-baseline gap-2.5 pb-4 border-b border-stone-200">
            <span className="font-serif text-3xl sm:text-4xl font-semibold text-stone-900">
              ${unitPrice.toFixed(2)}
            </span>
            {product.isSubscription && (
              <span className="text-sm font-medium text-[#7A5CD6]">/ month</span>
            )}
            {product.isCustomOrder && (
              <span className="text-sm font-medium text-[#7A5CD6]">/ jar</span>
            )}
            <span className="text-xs text-stone-500 ml-1">&bull; {selectedVariant.weight}</span>
          </div>

          <p className="text-sm text-stone-700 leading-relaxed">{product.description}</p>

          {/* Cross-size link for standalone 1/2 lb and 1 lb jars */}
          {product.id === 'SB-JAR-HALF-LB' && (
            <Link
              href="/products/SB-JAR-ONE-LB"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5CD6] hover:underline"
            >
              Looking for the larger 1 lb (16 oz) jar — $17.99 &rarr;
            </Link>
          )}
          {product.id === 'SB-JAR-ONE-LB' && (
            <Link
              href="/products/SB-JAR-HALF-LB"
              prefetch={true}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7A5CD6] hover:underline"
            >
              Looking for the smaller 1/2 lb (8 oz) jar — $8.99 &rarr;
            </Link>
          )}

          {/* Custom Size Switch Buttons (Corporate) or Hairline Option Selector (Multi-variant) */}
          {product.isCustomOrder ? (
            <div className="space-y-2.5">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
                Select Jar Size
              </span>
              <div
                role="radiogroup"
                aria-label="Jar Size"
                className="p-1.5 rounded-xl bg-[#F5F1FD] border border-[#DFD5F7] grid grid-cols-2 gap-1.5"
              >
                {product.variants.map((variant) => {
                  const isSelected = selectedVariant.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => handleSelectVariant(variant)}
                      className={`py-3 px-4 rounded-lg text-left transition cursor-pointer flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 ${
                        isSelected
                          ? 'bg-[#8B6FE0] text-white shadow-xs'
                          : 'bg-transparent text-stone-700 hover:bg-white/70'
                      }`}
                    >
                      <span className="text-sm font-semibold">{variant.shortLabel}</span>
                      <span
                        className={`text-xs font-semibold ${
                          isSelected ? 'text-[#F0E454]' : 'text-[#6E52C4]'
                        }`}
                      >
                        {formatPrice(variant.price)} / jar
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : product.variants.length > 1 ? (
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
                {product.id === 'SB-HOLIDAY-BOX'
                  ? 'Select Holiday Edition'
                  : product.isSubscription
                  ? 'Select Monthly Plan'
                  : 'Select Option'}
              </span>
              <div className="divide-y divide-stone-200 border-y border-stone-200">
                {product.variants.map((variant) => {
                  const isSelected = selectedVariant.id === variant.id;
                  return (
                    <button
                      key={variant.id}
                      type="button"
                      onClick={() => handleSelectVariant(variant)}
                      className={`w-full py-3.5 px-2 text-left transition cursor-pointer flex items-center justify-between gap-3 ${
                        isSelected ? 'bg-[#F5F1FD]' : 'hover:bg-[#FDF9E4]/60'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-[#8B6FE0]' : 'border-stone-300'
                          }`}
                        >
                          {isSelected && <span className="w-2 h-2 rounded-full bg-[#8B6FE0]" />}
                        </span>
                        <div className="min-w-0">
                          <span className="text-sm font-medium text-stone-900 block">
                            {variant.label}
                          </span>
                          {variant.badge && (
                            <span className="text-[11px] font-semibold text-[#5B8E33] block">
                              {variant.badge}
                            </span>
                          )}
                        </div>
                      </div>
                      <span className="text-sm font-semibold text-stone-900 shrink-0">
                        {formatPrice(variant.price)}
                        {product.isSubscription ? '/mo' : ''}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Optional Custom Note — Clean Underline Input */}
          {product.allowsCustomNote && (
            <div>
              <label
                htmlFor="product-custom-note"
                className="text-xs font-medium text-stone-600 block mb-1.5"
              >
                {product.customNoteLabel || 'Personalization (Optional)'}
              </label>
              <input
                id="product-custom-note"
                type="text"
                maxLength={90}
                value={customNote}
                onChange={(e) => setCustomNote(e.target.value)}
                placeholder={product.customNotePlaceholder || 'Add your custom text...'}
                className="w-full py-2 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
              />
            </div>
          )}

          {/* Quantity & Add to Bag */}
          <div className="pt-1 space-y-3">
            {product.isCustomOrder && (
              <div className="space-y-2">
                <label
                  htmlFor="detail-custom-quantity"
                  className="text-xs font-semibold uppercase tracking-wider text-stone-500 block"
                >
                  Quantity
                </label>
                <div className="flex flex-wrap items-center gap-1.5">
                  {CORPORATE_QUICK_QUANTITIES.map((qty) => {
                    const isMatch = effectiveQuantity === qty;
                    return (
                      <button
                        key={qty}
                        type="button"
                        onClick={() => setQuantityInput(String(qty))}
                        className={`px-3 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                          isMatch
                            ? 'bg-[#8B6FE0] text-white shadow-2xs'
                            : 'bg-[#F5F1FD] text-stone-700 hover:bg-[#EAE2FB] hover:text-[#6E52C4]'
                        }`}
                      >
                        {qty} jars
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              {product.isCustomOrder ? (
                <div className="flex items-center justify-between border border-stone-300 rounded-md px-2 sm:w-40 h-12">
                  <button
                    type="button"
                    onClick={() => handleStepCustomQty(-1)}
                    className="w-8 h-8 flex items-center justify-center text-stone-600 hover:text-stone-950 transition cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>
                  <input
                    id="detail-custom-quantity"
                    type="number"
                    min={1}
                    max={10000}
                    inputMode="numeric"
                    value={quantityInput}
                    onChange={(e) => setQuantityInput(e.target.value)}
                    onBlur={() => setQuantityInput(String(effectiveQuantity))}
                    className="w-16 text-center font-semibold text-sm text-stone-900 bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                  />
                  <button
                    type="button"
                    onClick={() => handleStepCustomQty(1)}
                    className="w-8 h-8 flex items-center justify-center text-stone-600 hover:text-stone-950 transition cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              ) : (
                <div className="flex items-center justify-between border border-stone-300 rounded-md px-2 sm:w-32 h-12">
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                    className="w-8 h-8 flex items-center justify-center text-stone-600 hover:text-stone-950 transition cursor-pointer"
                    aria-label="Decrease quantity"
                  >
                    <Minus size={15} />
                  </button>
                  <span className="font-semibold text-sm text-stone-900 px-2">{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity((prev) => prev + 1)}
                    className="w-8 h-8 flex items-center justify-center text-stone-600 hover:text-stone-950 transition cursor-pointer"
                    aria-label="Increase quantity"
                  >
                    <Plus size={15} />
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 py-3.5 px-6 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white font-semibold text-xs sm:text-sm uppercase tracking-wider transition cursor-pointer flex items-center justify-center gap-2 min-h-[48px]"
              >
                {product.isSubscription ? <RefreshCw size={16} /> : <ShoppingBag size={16} />}
                <span>
                  {addedSuccess
                    ? 'Added to Bag!'
                    : product.isSubscription
                    ? `Subscribe • $${lineTotal.toFixed(2)}/mo`
                    : `Add to Bag • $${lineTotal.toFixed(2)}`}
                </span>
              </button>
            </div>

            {addedSuccess && (
              <p className="text-xs font-semibold text-[#5B8E33] flex items-center gap-1.5">
                <CheckCircle2 size={14} className="text-[#78B448]" />
                <span>Added to your shopping bag.</span>
              </p>
            )}

            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <MapPin size={13} className="text-[#5B8E33] shrink-0" />
              <span>
                Local pickup only at Madisonville Apiary, Basking Ridge, NJ &mdash; choose your
                pickup time slot at checkout.
              </span>
            </p>

            {product.id === 'SB-CORPORATE-GLASS' && (
              <p className="text-xs text-stone-500">
                Need 50+ personalized glass jars or custom logo printing?{' '}
                <Link href="/corporate" className="text-[#7A5CD6] font-semibold hover:underline">
                  Corporate Order Page &rarr;
                </Link>
              </p>
            )}

            {product.id === 'SB-FAVOR-GIFTS' && (
              <p className="text-xs text-stone-500">
                Want to select an occasion and preview your custom tag?{' '}
                <Link href="/favors" className="text-[#7A5CD6] font-semibold hover:underline">
                  Event Favors Page &rarr;
                </Link>
              </p>
            )}
          </div>

          {/* Details */}
          <ul className="pt-5 border-t border-stone-200 space-y-2 text-xs sm:text-sm text-stone-600">
            {product.details.map((detail, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <CheckCircle2 size={15} className="text-[#78B448] shrink-0 mt-0.5" />
                <span>{detail}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* More Products */}
      {relatedProducts.length > 0 && (
        <section className="space-y-6 text-left pt-6 border-t border-stone-200">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900">
              More from Singing Bee
            </h2>
            <Link
              href="/shop"
              prefetch={true}
              className="text-xs font-semibold text-stone-700 hover:text-[#7A5CD6] flex items-center gap-1"
            >
              <span>View All</span>
              <ChevronRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <ProductCard key={rel.id} product={rel} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
