'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ChevronRight,
  ShoppingBag,
  CheckCircle2,
  Minus,
  Plus,
  MapPin,
  ArrowRight,
} from 'lucide-react';
import { getProductById, ProductVariant, formatPrice } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import BrandLogo from '@/components/BrandLogo';

const QUICK_QUANTITIES = [12, 24, 50, 100];

export default function FavorsClient() {
  const { addToCart } = useCart();
  const favorProduct = getProductById('SB-FAVOR-GIFTS')!;

  const [favorOccasion, setFavorOccasion] = useState<'Wedding' | 'Party' | 'Special Event'>(
    'Wedding'
  );
  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(favorProduct.variants[0]);
  const [quantityInput, setQuantityInput] = useState('24');
  const [favorTagText, setFavorTagText] = useState('');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const parsedQty = Math.max(1, parseInt(quantityInput, 10) || 1);
  const total = selectedVariant.price * parsedQty;

  const handleStepQty = (delta: number) => {
    const next = Math.max(1, parsedQty + delta);
    setQuantityInput(String(next));
  };

  const handleAddFavors = () => {
    const note = favorTagText.trim()
      ? `${favorOccasion} Favors · Tag: "${favorTagText.trim()}"`
      : `${favorOccasion} Favors`;
    addToCart(favorProduct, parsedQty, selectedVariant, note);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  return (
    <div className="py-8 sm:py-12 px-4 sm:px-8 xl:px-12 2xl:px-16 w-full max-w-(--breakpoint-2xl) 2xl:max-w-[1720px] mx-auto space-y-16 text-left">
      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-stone-500">
        <Link href="/" prefetch={true} className="hover:text-stone-900 transition">
          Home
        </Link>
        <ChevronRight size={12} />
        <Link href="/shop" prefetch={true} className="hover:text-stone-900 transition">
          Shop
        </Link>
        <ChevronRight size={12} />
        <span className="text-stone-900 font-semibold">Event Favors</span>
      </nav>

      {/* Open Editorial Header */}
      <div className="pb-8 border-b border-stone-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-[#5B8E33] uppercase block mb-1.5">
            Wedding &bull; Party &bull; Special Events
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-stone-900 tracking-tight">
            {favorProduct.name}
          </h1>
          <p className="text-sm sm:text-base text-stone-500 font-serif mt-2 max-w-2xl">
            {favorProduct.description}
          </p>
        </div>
        <BrandLogo variant="seal" className="self-start sm:self-end" />
      </div>

      {/* Open 2-Column Custom Favor Configurator */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Real Photo + Live Custom Tag Preview Strip */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative aspect-4/3 w-full rounded-xl overflow-hidden bg-[#FDF9E4]">
            <Image
              src={favorProduct.imageUrl}
              alt={favorProduct.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
          </div>

          <div className="pt-4 border-t border-stone-200 flex items-start gap-4">
            <BrandLogo variant="mark" className="w-8 h-8 shrink-0 mt-0.5" />
            <div className="space-y-1 min-w-0">
              <p className="text-xs uppercase tracking-wider text-[#7A5CD6] font-semibold">
                {favorOccasion} Favor Tag Preview
              </p>
              <p className="font-serif text-base text-stone-900 leading-snug">
                &ldquo;
                {favorTagText.trim() || 'Sweetest Thank You · Maya & Daniel · June 14'}
                &rdquo;
              </p>
              <p className="text-xs text-stone-400">
                Includes twine tie, wooden dipper, and custom tag on every jar.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Custom Configurator */}
        <div className="lg:col-span-7 space-y-7">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900">
              Customize Your Event Favor Order
            </h2>
            <p className="text-sm text-stone-500">
              Choose your occasion, select 1/2 lb or 1 lb jars, and enter the exact quantity your
              guest list needs.
            </p>
          </div>

          {/* 1. Occasion */}
          <div className="space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
              1. Occasion
            </span>
            <div className="flex flex-wrap gap-2">
              {(['Wedding', 'Party', 'Special Event'] as const).map((occ) => (
                <button
                  key={occ}
                  type="button"
                  onClick={() => setFavorOccasion(occ)}
                  className={`px-4 py-2 rounded-full text-xs font-semibold transition cursor-pointer ${
                    favorOccasion === occ
                      ? 'bg-[#8B6FE0] text-white shadow-2xs'
                      : 'bg-[#F5F1FD] text-stone-700 hover:bg-[#EAE2FB] hover:text-[#6E52C4]'
                  }`}
                >
                  {occ}
                </button>
              ))}
            </div>
          </div>

          {/* 2. Select Jar Size — Segmented Switch Buttons */}
          <div className="space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
              2. Select Jar Size
            </span>
            <div
              role="radiogroup"
              aria-label="Favor Jar Size"
              className="p-1.5 rounded-xl bg-[#F5F1FD] border border-[#DFD5F7] grid grid-cols-2 gap-1.5"
            >
              {favorProduct.variants.map((variant) => {
                const selected = selectedVariant.id === variant.id;
                return (
                  <button
                    key={variant.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSelectedVariant(variant)}
                    className={`py-3 px-4 rounded-lg text-left transition cursor-pointer flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 ${
                      selected
                        ? 'bg-[#8B6FE0] text-white shadow-xs'
                        : 'bg-transparent text-stone-700 hover:bg-white/70'
                    }`}
                  >
                    <span className="text-sm font-semibold">{variant.shortLabel}</span>
                    <span
                      className={`text-xs font-semibold ${
                        selected ? 'text-[#F0E454]' : 'text-[#6E52C4]'
                      }`}
                    >
                      {formatPrice(variant.price)} / jar
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* 3. Enter Quantity */}
          <div className="space-y-3">
            <label
              htmlFor="favor-quantity"
              className="text-xs font-semibold uppercase tracking-wider text-stone-500 block"
            >
              3. Enter Quantity
            </label>

            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center border border-stone-300 rounded-md h-11 px-1.5 bg-white">
                <button
                  type="button"
                  onClick={() => handleStepQty(-1)}
                  className="w-8 h-8 flex items-center justify-center text-stone-600 hover:text-stone-950 transition cursor-pointer"
                  aria-label="Decrease quantity"
                >
                  <Minus size={15} />
                </button>
                <input
                  id="favor-quantity"
                  type="number"
                  min={1}
                  max={10000}
                  inputMode="numeric"
                  value={quantityInput}
                  onChange={(e) => setQuantityInput(e.target.value)}
                  onBlur={() => setQuantityInput(String(parsedQty))}
                  className="w-16 text-center text-sm font-semibold text-stone-900 bg-transparent focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  type="button"
                  onClick={() => handleStepQty(1)}
                  className="w-8 h-8 flex items-center justify-center text-stone-600 hover:text-stone-950 transition cursor-pointer"
                  aria-label="Increase quantity"
                >
                  <Plus size={15} />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {QUICK_QUANTITIES.map((qty) => {
                  const isMatch = parsedQty === qty;
                  return (
                    <button
                      key={qty}
                      type="button"
                      onClick={() => setQuantityInput(String(qty))}
                      className={`px-3 py-2 rounded-md text-xs font-semibold transition cursor-pointer ${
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

            <p className="text-xs text-stone-500">
              {parsedQty} &times; {selectedVariant.shortLabel} @ {formatPrice(selectedVariant.price)}{' '}
              each
            </p>
          </div>

          {/* 4. Custom Tag Text */}
          <div>
            <label
              htmlFor="favor-tag-text"
              className="text-xs font-semibold uppercase tracking-wider text-stone-500 block mb-1.5"
            >
              4. Custom Tag Text (Optional)
            </label>
            <input
              id="favor-tag-text"
              type="text"
              maxLength={80}
              value={favorTagText}
              onChange={(e) => setFavorTagText(e.target.value)}
              placeholder="e.g. Sweetest Thank You · Maya & Daniel · June 14"
              className="w-full py-2 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
            />
          </div>

          {/* Add to Bag Row */}
          <div className="pt-4 space-y-3 border-t border-stone-200">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs text-stone-500 block">Total ({parsedQty} jars)</span>
                <span className="font-serif text-3xl font-semibold text-stone-900">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                type="button"
                onClick={handleAddFavors}
                className="py-3.5 px-8 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white font-semibold text-xs sm:text-sm uppercase tracking-wider transition cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {addedSuccess ? <CheckCircle2 size={16} /> : <ShoppingBag size={16} />}
                <span>
                  {addedSuccess ? 'Added to Bag' : `Add to Bag • $${total.toFixed(2)}`}
                </span>
              </button>
            </div>

            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <MapPin size={13} className="text-[#5B8E33] shrink-0" />
              <span>
                Local pickup only at Madisonville Apiary, Basking Ridge, NJ &mdash; choose your
                pickup time slot at checkout.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Cross-Link Strip */}
      <section className="pt-12 border-t border-stone-200 grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 md:pb-0 md:pr-8 border-b md:border-b-0 md:border-r border-stone-200">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5B8E33] block">
              Seasonal Boxes
            </span>
            <h3 className="font-serif text-2xl font-normal text-stone-900">
              Holiday Special Gift Boxes
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 font-serif">
              Christmas, Thanksgiving, New Year &amp; 3-Jar Holiday Boxes.
            </p>
          </div>
          <Link
            href="/gifting"
            prefetch={true}
            className="px-5 py-2.5 rounded-md bg-[#F5F1FD] hover:bg-[#EAE2FB] text-[#6E52C4] text-xs font-semibold uppercase tracking-wider transition shrink-0 inline-flex items-center gap-1.5 self-start sm:self-center"
          >
            <span>Gift Boxes</span>
            <ArrowRight size={13} />
          </Link>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#5B8E33] block">
              Business &amp; Client Gifting
            </span>
            <h3 className="font-serif text-2xl font-normal text-stone-900">
              Personalized Corporate Glass
            </h3>
            <p className="text-xs sm:text-sm text-stone-500 font-serif">
              Custom company labels on 1/2 lb or 1 lb glass jars in any quantity.
            </p>
          </div>
          <Link
            href="/corporate"
            prefetch={true}
            className="px-5 py-2.5 rounded-md bg-[#F5F1FD] hover:bg-[#EAE2FB] text-[#6E52C4] text-xs font-semibold uppercase tracking-wider transition shrink-0 inline-flex items-center gap-1.5 self-start sm:self-center"
          >
            <span>Corporate Gifting</span>
            <ArrowRight size={13} />
          </Link>
        </div>
      </section>
    </div>
  );
}
