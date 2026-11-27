"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight, Plus } from "lucide-react";
import { useState } from "react";
import { useQuote } from "@/components/quote-provider";
import { buildWhatsAppUrl, siteDetails } from "@/lib/content";
import type { Product } from "@/lib/products";
import { formatRupees } from "@/lib/products";

export function EditorialImage({
  src,
  alt,
  className = "",
  loading,
  sizes = "(max-width: 760px) 100vw, (max-width: 1200px) 60vw, 50vw",
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: "eager" | "lazy";
  sizes?: string;
}) {
  const fallbackSrc = "/images/heroimage.jpg";
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const imageSrc = failedSrc === src ? fallbackSrc : src;

  return (
    <div className={`image-frame ${className}`}>
      <Image
        src={imageSrc}
        alt={imageSrc === fallbackSrc ? "Event production image" : alt}
        fill
        loading={loading}
        sizes={sizes}
        unoptimized={src.startsWith("https://")}
        onError={imageSrc === fallbackSrc ? undefined : () => setFailedSrc(src)}
        className="cover-image"
      />
    </div>
  );
}

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const { add } = useQuote();
  return (
    <article className="product-card">
      <Link className="product-image-link" href={`/catalogue/${product.slug}`}>
        <EditorialImage src={product.image} alt={product.imageAlt} />
        <span className="product-index">0{index + 1}</span>
        <span className="image-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
      </Link>
      <div className="product-card-meta">
        <span className="eyebrow">{product.category}</span>
        <h3><Link href={`/catalogue/${product.slug}`}>{product.name}</Link></h3>
        <p className="product-price">
          {formatRupees(product.priceMin)}–{formatRupees(product.priceMax)}
          <span> / {product.priceUnit === "day" ? "day" : "sq ft"}</span>
        </p>
        <p className="product-card-description">{product.description}</p>
        <button className="add-button" onClick={() => add(product.id)}>
          <Plus size={15} /> Add to quote
        </button>
      </div>
    </article>
  );
}

export function LightingShowcase() {
  const examples = [
    {
      image: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=960&q=85",
      alt: "Lighting truss and production lighting above an event stage",
      title: "Stage and effect lighting",
      description: "Lighting options for event stages and productions. Ask the team to confirm a suitable setup.",
    },
    {
      image: "https://images.unsplash.com/photo-1540039155733-5bb30b53aa14?auto=format&fit=crop&w=960&q=85",
      alt: "Live event stage with lighting and screens",
      title: "Moving-head lighting",
      description: "Moving-head lights are listed in the event information. Confirm current options and availability.",
    },
  ];

  return (
    <div className="lighting-showcase">
      <div className="product-grid catalogue-grid lighting-showcase-grid">
        {examples.map((example, index) => (
          <article className="product-card" key={example.title}>
            <Link className="product-image-link" href="/contact" aria-label={`Ask about ${example.title}`}>
              <EditorialImage src={example.image} alt={example.alt} />
              <span className="product-index">0{index + 1}</span>
              <span className="image-arrow" aria-hidden="true"><ArrowUpRight size={18} /></span>
            </Link>
            <div className="product-card-meta">
              <span className="eyebrow">Lighting</span>
              <h3><Link href="/contact">{example.title}</Link></h3>
              <p className="product-price">Enquire for current rates</p>
              <p className="product-card-description">{example.description}</p>
              <Link className="add-button" href="/contact"><Plus size={15} /> Ask about lighting</Link>
            </div>
          </article>
        ))}
      </div>
      <p className="lighting-showcase-note">
        Images are illustrative and do not confirm inventory. Ask the team about current availability.
      </p>
    </div>
  );
}

export function SectionHeading({
  label,
  title,
  description,
  light = false,
}: {
  label: string;
  title: string;
  description?: string;
  light?: boolean;
}) {
  return (
    <div className={`section-heading ${light ? "text-light" : ""}`}>
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function PageIntro({
  label,
  title,
  intro,
}: {
  label: string;
  title: string;
  intro: string;
}) {
  return (
    <section className="page-intro">
      <div className="page-intro-inner">
        <span className="eyebrow">{label}</span>
        <h1>{title}</h1>
        <p>{intro}</p>
      </div>
      <ArrowDownRight className="intro-mark" size={64} strokeWidth={1} aria-hidden="true" />
    </section>
  );
}

export function FinalCta() {
  return (
    <section className="final-cta">
      <EditorialImage
        src="https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1800&q=85"
        alt="Live event stage illuminated by concert lighting"
        className="cta-backdrop"
      />
      <div className="cta-shade" />
      <div className="final-cta-content">
        <span className="eyebrow">LET’S TALK ABOUT YOUR EVENT</span>
        <h2>Let’s make your next event sound and look exceptional.</h2>
        <p>Tell us your venue, date and audience. We’ll help shape the right AV setup.</p>
        <div className="cta-actions">
          <Link className="button button-lime" href="/contact">Request a quote <ArrowUpRight size={16} /></Link>
          <a className="button button-glass" href={buildWhatsAppUrl("Hello Event Swash, I'd like to discuss an event.")} target="_blank" rel="noopener noreferrer">WhatsApp us <ArrowUpRight size={16} /></a>
          <a className="button button-glass" href={`tel:${siteDetails.phone.replaceAll(" ", "")}`}>Call the team <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </section>
  );
}
