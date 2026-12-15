'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import BrandLogo from '@/components/BrandLogo';

export default function Footer() {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState(false);
  const [newsletterSubmitting, setNewsletterSubmitting] = useState(false);
  const [newsletterError, setNewsletterError] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || newsletterSubmitting) return;

    setNewsletterSubmitting(true);
    setNewsletterError(null);

    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: newsletterEmail, source: 'footer' }),
      });
      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setNewsletterError(data.error || 'Unable to subscribe. Please try again.');
        return;
      }

      setNewsletterSubscribed(true);
      setNewsletterEmail('');
    } catch {
      setNewsletterError('Network error. Please try again.');
    } finally {
      setNewsletterSubmitting(false);
    }
  };

  return (
    <footer className="bg-[#141F0D] text-stone-300 text-xs border-t border-[#263A1A]">
      <div className="w-full max-w-(--breakpoint-2xl) 2xl:max-w-[1720px] mx-auto px-4 sm:px-8 xl:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-3 max-w-sm">
            <Link href="/" prefetch={true} className="inline-block group">
              <BrandLogo variant="pill" theme="dark" />
            </Link>
            <p className="text-stone-300 font-serif leading-relaxed text-xs">
              Raw wildflower honey from Madisonville Apiary, Basking Ridge, NJ.
            </p>
            <p className="text-stone-400 font-serif text-xs">
              <a
                href="mailto:hello@singingbeehoney.com"
                className="text-stone-200 hover:text-[#F0E454] transition"
              >
                hello@singingbeehoney.com
              </a>
            </p>
          </div>

          {/* Main Products */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#F0E454] block">
              Main Line
            </span>
            <ul className="space-y-2 font-serif text-xs">
              <li>
                <Link href="/products/SB-JAR-HALF-LB" prefetch={true} className="hover:text-[#F0E454] transition">
                  1/2 lb Honey Jar ($8.99)
                </Link>
              </li>
              <li>
                <Link href="/products/SB-JAR-ONE-LB" prefetch={true} className="hover:text-[#F0E454] transition">
                  1 lb Honey Jar ($17.99)
                </Link>
              </li>
              <li>
                <Link href="/products/SB-JAR-COMBO-3" prefetch={true} className="hover:text-[#F0E454] transition">
                  3-Jar Combo
                </Link>
              </li>
              <li>
                <Link href="/products/SB-HOLIDAY-BOX" prefetch={true} className="hover:text-[#F0E454] transition">
                  Holiday Gift Box
                </Link>
              </li>
              <li>
                <Link href="/products/SB-MONTHLY-SUB" prefetch={true} className="hover:text-[#F0E454] transition">
                  Monthly Subscription
                </Link>
              </li>
            </ul>
          </div>

          {/* Gifting & Family */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#F0E454] block">
              Gifts &amp; Specialty
            </span>
            <ul className="space-y-2 font-serif text-xs">
              <li>
                <Link href="/favors" prefetch={true} className="hover:text-[#F0E454] transition">
                  Favor Gifts (Events)
                </Link>
              </li>
              <li>
                <Link href="/products/SB-KIDS-BOTTLE" prefetch={true} className="hover:text-[#F0E454] transition">
                  Kids Honey Bottles
                </Link>
              </li>
              <li>
                <Link href="/corporate" prefetch={true} className="hover:text-[#F0E454] transition">
                  Corporate Glass Gifting
                </Link>
              </li>
              <li>
                <Link href="/shop" prefetch={true} className="hover:text-[#F0E454] transition">
                  Shop All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Harvest Updates */}
          <div className="space-y-3">
            <span className="text-xs font-semibold uppercase tracking-wider text-[#F0E454] block">
              Harvest Updates
            </span>
            {newsletterSubscribed ? (
              <p className="text-[#84B448] text-xs font-serif font-medium">You&apos;re on the list.</p>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Email address"
                  className="w-full px-3 py-2 bg-[#1D2C14] border border-[#2F4720] rounded text-xs text-stone-100 placeholder:text-stone-400 focus:outline-none focus:border-[#E4C024] transition"
                />
                <button
                  type="submit"
                  disabled={newsletterSubmitting}
                  className="w-full py-2 bg-[#8B6FE0] hover:bg-[#7A5CD6] disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-semibold uppercase tracking-wider rounded transition cursor-pointer"
                >
                  {newsletterSubmitting ? 'Joining...' : 'Join'}
                </button>
                {newsletterError && (
                  <p role="alert" className="text-[11px] text-rose-300">
                    {newsletterError}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#263A1A] py-5 px-4 sm:px-8 xl:px-12">
        <div className="w-full max-w-(--breakpoint-2xl) 2xl:max-w-[1720px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-400 font-serif">
          <div className="flex items-center gap-2.5">
            <span className="w-6 h-6 rounded-full bg-white/95 p-0.5 border border-[#E4C024] flex items-center justify-center shrink-0">
              <BrandLogo variant="mark" className="w-5 h-5" />
            </span>
            <p>&copy; {new Date().getFullYear()} Singing Bee Wildflower Honey &bull; Basking Ridge, NJ.</p>
          </div>
          <p className="text-stone-400">Madisonville Apiary &bull; Raw &amp; Unfiltered</p>
        </div>
      </div>
    </footer>
  );
}
