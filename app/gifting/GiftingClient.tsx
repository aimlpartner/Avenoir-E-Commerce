'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ShoppingBag, CheckCircle2, ChevronRight, ArrowRight, MapPin } from 'lucide-react';
import { getProductById, ProductVariant, formatPrice } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import BrandLogo from '@/components/BrandLogo';

export default function GiftingClient() {
  const { addToCart } = useCart();

  const holidayProduct = getProductById('SB-HOLIDAY-BOX')!;
  const holidayGallery = holidayProduct.galleryImages || [holidayProduct.imageUrl];

  const [holidayVariant, setHolidayVariant] = useState<ProductVariant>(holidayProduct.variants[0]);
  const [activeHolidayImage, setActiveHolidayImage] = useState<string>(holidayProduct.imageUrl);
  const [holidayNote, setHolidayNote] = useState('');
  const [holidayAdded, setHolidayAdded] = useState(false);

  const handleSelectHolidayVariant = (v: ProductVariant) => {
    setHolidayVariant(v);
    if (v.imageUrl) {
      setActiveHolidayImage(v.imageUrl);
    }
  };

  const handleAddHoliday = () => {
    addToCart(holidayProduct, 1, holidayVariant, holidayNote);
    setHolidayAdded(true);
    setTimeout(() => setHolidayAdded(false), 2500);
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
        <span className="text-stone-900 font-semibold">Holiday Gift Boxes</span>
      </nav>

      {/* Open Header */}
      <div className="pb-8 border-b border-stone-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-[#5B8E33] uppercase block mb-1.5">
            Seasonal Gift Boxes
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-stone-900 tracking-tight">
            Holiday Special Gift Boxes
          </h1>
          <p className="text-sm sm:text-base text-stone-500 font-serif mt-2 max-w-xl">
            Gift-ready seasonal raw wildflower honey from Basking Ridge, dressed with festive
            ribbon and holiday tags for Christmas, Thanksgiving, and New Year.
          </p>
        </div>
        <BrandLogo variant="seal" className="self-start sm:self-end" />
      </div>

      {/* Holiday Special Gift Box — Open 2-Column Layout */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        <div className="lg:col-span-5 space-y-3">
          <div className="relative aspect-square w-full rounded-xl overflow-hidden bg-[#FDF9E4]">
            <Image
              src={activeHolidayImage}
              alt={holidayProduct.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-center"
            />
          </div>

          <div className="grid grid-cols-4 gap-2.5">
            {holidayGallery.map((src, idx) => {
              const isSelected = activeHolidayImage === src;
              return (
                <button
                  key={src}
                  type="button"
                  onClick={() => setActiveHolidayImage(src)}
                  className={`relative aspect-square rounded-lg overflow-hidden border-2 transition cursor-pointer ${
                    isSelected
                      ? 'border-[#8B6FE0]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                  aria-label={`Holiday edition photo ${idx + 1}`}
                >
                  <Image src={src} alt="" fill sizes="96px" className="object-cover" />
                </button>
              );
            })}
          </div>
        </div>

        <div className="lg:col-span-7 space-y-6">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-wider text-[#5B8E33] font-semibold block">
              Holiday Special
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-stone-900">
              {holidayProduct.name}
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed max-w-xl">
              {holidayProduct.description}
            </p>
          </div>

          {/* Clean Hairline Edition List */}
          <div className="space-y-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
              Choose Holiday Edition
            </span>
            <div className="divide-y divide-stone-200 border-y border-stone-200">
              {holidayProduct.variants.map((v) => {
                const selected = holidayVariant.id === v.id;
                return (
                  <button
                    key={v.id}
                    type="button"
                    onClick={() => handleSelectHolidayVariant(v)}
                    className={`w-full py-3.5 px-2 text-left transition cursor-pointer flex items-center justify-between gap-4 ${
                      selected ? 'bg-[#F5F1FD]' : 'hover:bg-[#FDF9E4]/60'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          selected ? 'border-[#8B6FE0]' : 'border-stone-300'
                        }`}
                      >
                        {selected && <span className="w-2 h-2 rounded-full bg-[#8B6FE0]" />}
                      </span>
                      <span className="text-sm font-medium text-stone-900">{v.label}</span>
                    </div>
                    <span className="text-sm font-semibold text-stone-900 shrink-0">
                      {formatPrice(v.price)}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Underline Gift Note */}
          <div>
            <label
              htmlFor="holiday-gift-note"
              className="text-xs font-medium text-stone-600 block mb-1.5"
            >
              Gift Card Message (Optional)
            </label>
            <input
              id="holiday-gift-note"
              type="text"
              maxLength={90}
              value={holidayNote}
              onChange={(e) => setHolidayNote(e.target.value)}
              placeholder="e.g. Happy Holidays from the Miller family!"
              className="w-full py-2 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
            />
          </div>

          <div className="pt-2 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="font-serif text-3xl font-semibold text-stone-900">
                  ${holidayVariant.price.toFixed(2)}
                </span>
                <span className="text-xs text-stone-500 block">{holidayVariant.weight}</span>
              </div>
              <button
                type="button"
                onClick={handleAddHoliday}
                className="py-3.5 px-8 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white font-semibold text-xs uppercase tracking-wider transition cursor-pointer inline-flex items-center justify-center gap-2"
              >
                {holidayAdded ? <CheckCircle2 size={16} /> : <ShoppingBag size={16} />}
                <span>{holidayAdded ? 'Added to Bag' : 'Add Gift Box to Bag'}</span>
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
      </section>

      {/* Explore More Gifting — Compact 2-Column Link Strip */}
      <section className="pt-12 border-t border-stone-200 space-y-6">
        <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
          Explore More Gifting
        </span>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 md:pb-0 md:pr-8 border-b md:border-b-0 md:border-r border-stone-200">
            <div className="space-y-1">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#5B8E33] block">
                Weddings, Parties &amp; Celebrations
              </span>
              <h3 className="font-serif text-2xl font-normal text-stone-900">
                Custom Event Favors
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 font-serif">
                Order 1/2 lb or 1 lb custom-tagged favor jars in any quantity.
              </p>
            </div>
            <Link
              href="/favors"
              prefetch={true}
              className="px-5 py-2.5 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white text-xs font-semibold uppercase tracking-wider transition shrink-0 inline-flex items-center gap-1.5 self-start sm:self-center"
            >
              <span>Event Favors</span>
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
                Add your company name and message in any custom quantity.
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
        </div>
      </section>
    </div>
  );
}
