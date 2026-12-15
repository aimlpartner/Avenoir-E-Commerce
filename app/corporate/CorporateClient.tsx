'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronRight, ShoppingBag, CheckCircle2, Send, Minus, Plus } from 'lucide-react';
import { getProductById, ProductVariant, formatPrice } from '@/lib/products';
import { useCart } from '@/context/CartContext';
import BrandLogo from '@/components/BrandLogo';

const QUICK_QUANTITIES = [12, 25, 50, 100];

export default function CorporateClient() {
  const { addToCart } = useCart();
  const corporateProduct = getProductById('SB-CORPORATE-GLASS')!;

  const [selectedVariant, setSelectedVariant] = useState<ProductVariant>(
    corporateProduct.variants[1] || corporateProduct.variants[0]
  );
  const [quantityInput, setQuantityInput] = useState('12');
  const [companyName, setCompanyName] = useState('');
  const [labelMessage, setLabelMessage] = useState('Thank you for a wonderful year!');
  const [addedSuccess, setAddedSuccess] = useState(false);

  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [estimatedQty, setEstimatedQty] = useState('50+');
  const [inquiryNotes, setInquiryNotes] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquirySubmitting, setInquirySubmitting] = useState(false);
  const [inquiryError, setInquiryError] = useState<string | null>(null);

  const parsedQty = Math.max(1, parseInt(quantityInput, 10) || 1);
  const total = selectedVariant.price * parsedQty;

  const handleStepQty = (delta: number) => {
    const next = Math.max(1, parsedQty + delta);
    setQuantityInput(String(next));
  };

  const handleAddToBag = () => {
    const customLabel = companyName.trim()
      ? `${companyName.trim()} — "${labelMessage.trim()}"`
      : labelMessage.trim() || 'Personalized Corporate Label';
    addToCart(corporateProduct, parsedQty, selectedVariant, customLabel);
    setAddedSuccess(true);
    setTimeout(() => setAddedSuccess(false), 2500);
  };

  const handleInquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || inquirySubmitting) return;

    setInquirySubmitting(true);
    setInquiryError(null);

    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contactName,
          contactEmail,
          companyName,
          estimatedQty,
          inquiryNotes,
        }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setInquiryError(data.error || 'Unable to submit inquiry. Please try again.');
        return;
      }

      setInquirySubmitted(true);
    } catch {
      setInquiryError('Network error while submitting inquiry. Please try again.');
    } finally {
      setInquirySubmitting(false);
    }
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
        <span className="text-stone-900 font-semibold">Corporate Gifting</span>
      </nav>

      {/* Open Editorial Header */}
      <div className="pb-8 border-b border-stone-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="text-xs font-semibold tracking-wider text-[#5B8E33] uppercase block mb-1.5">
            Business &amp; Client Gifts
          </span>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-stone-900 tracking-tight">
            Personalized Corporate Gifting
          </h1>
          <p className="text-sm sm:text-base text-stone-500 font-serif mt-2 max-w-2xl">
            Clear glass bottles and jars filled with raw wildflower honey from Basking Ridge,
            personalized with your company name and message.
          </p>
        </div>
        <BrandLogo variant="seal" className="self-start sm:self-end" />
      </div>

      {/* Open 2-Column Layout (Zero Outer Card Boxes) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Real Photo + Simple Label Preview */}
        <div className="lg:col-span-5 space-y-6">
          <div className="relative w-full aspect-4/5 rounded-xl overflow-hidden bg-[#FDF9E4]">
            <Image
              src="/media/products/beeproduct_corporategifting.jpeg"
              alt="Personalized Corporate Honey Gift Box"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover object-[50%_52%]"
            />
          </div>

          {/* Clean Borderless Label Preview Strip */}
          <div className="pt-4 border-t border-stone-200 flex items-start gap-4">
            <BrandLogo variant="mark" className="w-8 h-8 shrink-0 mt-0.5" />
            <div className="space-y-1 min-w-0">
              <p className="text-xs uppercase tracking-wider text-[#7A5CD6] font-semibold">
                {companyName.trim() || 'Your Company Name'}
              </p>
              <p className="font-serif text-base text-stone-900 leading-snug">
                &ldquo;{labelMessage.trim() || 'Your custom label message'}&rdquo;
              </p>
              <p className="text-xs text-stone-400">
                Digital proof sent by email before label printing.
              </p>
            </div>
          </div>
        </div>

        {/* Right: Clean Unboxed Order Form */}
        <div className="lg:col-span-7 space-y-8">
          <div className="space-y-1">
            <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900">
              Configure Your Glass Bottle / Jar Order
            </h2>
            <p className="text-sm text-stone-500">
              Choose 1/2 lb or 1 lb jars, enter any quantity you need, and personalize your label.
            </p>
          </div>

          {/* 1. Select Jar Size — Segmented Switch Buttons */}
          <div className="space-y-2.5">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
              1. Select Jar Size
            </span>
            <div
              role="radiogroup"
              aria-label="Jar Size"
              className="p-1.5 rounded-xl bg-[#F5F1FD] border border-[#DFD5F7] grid grid-cols-2 gap-1.5"
            >
              {corporateProduct.variants.map((variant) => {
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

          {/* 2. Enter Custom Quantity */}
          <div className="space-y-3">
            <label
              htmlFor="corp-quantity"
              className="text-xs font-semibold uppercase tracking-wider text-stone-500 block"
            >
              2. Enter Quantity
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
                  id="corp-quantity"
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

          {/* 3. Personalization — Clean Underline Inputs */}
          <div className="space-y-5">
            <span className="text-xs font-semibold uppercase tracking-wider text-stone-500 block">
              3. Personalize Your Label
            </span>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label
                  htmlFor="corp-company"
                  className="text-xs font-medium text-stone-600 block mb-1.5"
                >
                  Company / Organization Name
                </label>
                <input
                  id="corp-company"
                  type="text"
                  maxLength={50}
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="e.g. Ridgefield Design Group"
                  className="w-full py-2 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0] transition"
                />
              </div>

              <div>
                <label
                  htmlFor="corp-message"
                  className="text-xs font-medium text-stone-600 block mb-1.5"
                >
                  Custom Label Message
                </label>
                <input
                  id="corp-message"
                  type="text"
                  maxLength={75}
                  value={labelMessage}
                  onChange={(e) => setLabelMessage(e.target.value)}
                  placeholder="e.g. Thank you for a wonderful year!"
                  className="w-full py-2 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0] transition"
                />
              </div>
            </div>
          </div>

          {/* Add to Bag Row */}
          <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-stone-200">
            <div>
              <span className="text-xs text-stone-500 block">Total ({parsedQty} jars)</span>
              <span className="font-serif text-3xl font-semibold text-stone-900">
                ${total.toFixed(2)}
              </span>
            </div>

            <button
              type="button"
              onClick={handleAddToBag}
              className="py-3.5 px-8 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] text-white font-semibold text-xs sm:text-sm uppercase tracking-wider transition cursor-pointer inline-flex items-center justify-center gap-2"
            >
              {addedSuccess ? <CheckCircle2 size={16} /> : <ShoppingBag size={16} />}
              <span>
                {addedSuccess ? 'Added to Bag' : `Add to Bag • $${total.toFixed(2)}`}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Custom / Large Volume Inquiry — Open Hairline Section (Zero Outer Box) */}
      <section className="pt-12 border-t border-stone-200 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
        <div className="lg:col-span-5 space-y-2.5">
          <span className="text-xs uppercase tracking-wider text-[#5B8E33] font-semibold block">
            Custom Orders &amp; Logo Printing
          </span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal text-stone-900">
            Need a Custom Quote or Logo File?
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">
            Ordering 50+ glass bottles, adding your company logo, or scheduling a bulk local pickup?
            Send a quick note and we&apos;ll reply within 1 business day.
          </p>
          <p className="text-xs text-stone-500 pt-1">
            hello@singingbeehoney.com &bull; Basking Ridge, NJ
          </p>
        </div>

        <div className="lg:col-span-7">
          {inquirySubmitted ? (
            <div className="py-6 border-l-2 border-[#78B448] pl-5 space-y-1">
              <h3 className="font-serif text-xl text-stone-900">Inquiry Received</h3>
              <p className="text-sm text-stone-600">
                Thanks, {contactName}. We&apos;ll reach out to {contactEmail} shortly with pricing
                and label proof details.
              </p>
            </div>
          ) : (
            <form onSubmit={handleInquirySubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  required
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  placeholder="Your name"
                  className="py-2.5 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
                />
                <input
                  type="email"
                  required
                  value={contactEmail}
                  onChange={(e) => setContactEmail(e.target.value)}
                  placeholder="Work email"
                  className="py-2.5 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Company name"
                  className="py-2.5 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0]"
                />
                <select
                  value={estimatedQty}
                  onChange={(e) => setEstimatedQty(e.target.value)}
                  className="py-2.5 border-b border-stone-300 bg-transparent text-sm text-stone-900 focus:outline-none focus:border-[#8B6FE0]"
                >
                  <option value="12-24">12 – 24 glass jars/bottles</option>
                  <option value="25-49">25 – 49 glass jars/bottles</option>
                  <option value="50+">50 – 100 glass jars/bottles</option>
                  <option value="100+">100+ glass jars/bottles</option>
                </select>
              </div>

              <textarea
                rows={3}
                value={inquiryNotes}
                onChange={(e) => setInquiryNotes(e.target.value)}
                placeholder="Target pickup date, jar size (1/2 lb or 1 lb), and custom logo details..."
                className="w-full py-2.5 border-b border-stone-300 bg-transparent text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#8B6FE0] resize-none"
              />

              {inquiryError && (
                <p
                  role="alert"
                  className="text-xs font-medium text-rose-700 bg-rose-50 border border-rose-200 rounded-md px-3 py-2"
                >
                  {inquiryError}
                </p>
              )}

              <button
                type="submit"
                disabled={inquirySubmitting}
                className="px-7 py-3 rounded-md bg-[#8B6FE0] hover:bg-[#7A5CD6] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold uppercase tracking-wider transition inline-flex items-center gap-2 cursor-pointer"
              >
                <Send size={14} />
                <span>{inquirySubmitting ? 'Sending...' : 'Send Inquiry'}</span>
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
