import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
const birthdayVideo = { url: "/videos/birthday-girl.mp4" };
import catBestie from "@/assets/cat-bestie.jpg";
import catDad from "@/assets/cat-dad.jpg";
import catMom from "@/assets/cat-mom.jpg";
import catBoyfriend from "@/assets/cat-boyfriend.jpg";
import catGirlfriend from "@/assets/cat-girlfriend.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maison Édition — Personalized Magazines & Luxury Gift Hampers" },
      { name: "description", content: "Turn her birthday into a magazine cover moment. Bespoke personalized magazines and curated gift hampers crafted for unforgettable celebrations." },
      { property: "og:title", content: "Maison Édition — The Anniversary Edition" },
      { property: "og:description", content: "Bespoke personalized magazines and curated gift hampers for extraordinary celebrations." },
    ],
  }),
  component: Index,
});

const MIcon = ({ name, className = "" }: { name: string; className?: string }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
);

const BirthdayGirlVideo = () => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      { threshold: 0.35 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);
  return (
    <video
      ref={videoRef}
      src={birthdayVideo.url}
      className="w-full aspect-[0.67] object-cover rounded-[20px] block animate-[fade-in_0.6s_ease-out]"
      autoPlay
      muted
      loop
      playsInline
      preload="metadata"
      disablePictureInPicture
      controls={false}
      aria-label="Birthday Girl Edition preview"
    />
  );
};

const categories = [
  { label: "Bestie", img: catBestie },
  { label: "Dad", img: catDad },
  { label: "Mom", img: catMom },
  { label: "Boyfriend", img: catBoyfriend },
  { label: "Girlfriend", img: catGirlfriend },
];

const magazines = [
  { title: "Birthday Girl Edition", desc: "Vogue-inspired editorial design for her special day.", badge: "Best Seller", price: "₹999", rating: 4.9, reviews: 284, img: "/images/magzine1.jpg" },
  { title: "Birthday Boy Edition", desc: "Bold modern serif layout for the modern gentleman.", badge: "Most Gifted", price: "₹999", rating: 4.8, reviews: 196, img: "/images/magzine2.jpg" },
  { title: "Our Story Edition", desc: "A romantic celebration of your unique journey together.", price: "₹1,299", rating: 4.9, reviews: 152, img: "/images/youstory.webp" },
  { title: "Father's Special Edition", desc: "Classic legacy design honoring timeless wisdom.", price: "₹999", rating: 4.7, reviews: 98, img: "/images/magzine3-haldi.jpg" },
  { title: "Moments With Mom", desc: "Ethereal floral design for a personalized keepsake.", badge: "Limited Edition", price: "₹1,199", rating: 4.9, reviews: 221, img: "/images/gift-hamper-mom.jpg" },
  { title: "The Bestie Edition", desc: "Fun and vibrant layout for the realest one.", price: "₹999", rating: 4.8, reviews: 174, img: "/images/magzine-4-love.jpg" },
];

const hampers = [
  { title: "The Velvet Rose Suite", desc: "High-end beauty products and artisan chocolates in a dusty rose keepsake box.", price: "₹4,999", badge: "Limited Edition", rating: 4.9, reviews: 156, includes: ["Artisan Chocolates", "Rose Candle", "Silk Eye Mask"], img: "/images/giftHmper1.jpg" },
  { title: "The Bestie Glow Box", desc: "Pastel iridescent accessories and cute luxury treats for your favorite person.", price: "₹3,499", badge: "Customer Favorite", rating: 4.8, reviews: 203, includes: ["Glow Serum", "Face Roller", "Scented Candle"], img: "/images/gifyhamper2.jpg" },
  { title: "Eternal Romance Set", desc: "Preserved roses and gourmet pralines in a velvet-lined magnetic closure box.", price: "₹5,999", rating: 4.9, reviews: 89, includes: ["Preserved Roses", "Belgian Pralines", "Love Letter Kit"], img: "/images/hamper2.webp" },
  { title: "The Gala Collection", desc: "A curated selection of artisanal goods and high-fashion accessories.", price: "₹7,499", badge: "Most Loved Gift", rating: 4.8, reviews: 134, includes: ["Silk Scarf", "Artisan Perfume", "Gold Jewelry"], img: "/images/birthday%20box.webp" },
];

const igImages = [
  "/images/magzine1.jpg",
  "/images/hamper-3.jpg",
  "/images/magzine2.jpg",
  "/images/hamper-4.jpg",
  "/images/hampeer-5.jpg",
];

const faqs = [
  { q: "How long does personalization take?", a: "Typically, our design phase takes 2-3 business days. Once you approve the digital proof, printing and dispatch take another 48 hours." },
  { q: "Can I choose my own headlines?", a: "Absolutely! Each magazine is uniquely yours. You can customize all primary headlines and front-cover stories through our editor." },
  { q: "Do you offer international shipping?", a: "Yes, we ship our luxury magazines and hampers worldwide. Delivery times vary by region but generally range from 7-14 business days for international orders." },
];

const reviews = [
  { quote: "The magazine was the highlight of her 21st birthday. The print quality is unbelievable — it really looks and feels like a luxury publication from a boutique newsstand.", name: "Sarah M.", loc: "London, UK" },
  { quote: "Ordered a gift hamper for my mom and she cried during the unboxing. The level of detail in the personalized card and the premium packaging is unmatched.", name: "James L.", loc: "New York, NY" },
];

function useCarousel() {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: number) => {
    if (!ref.current) return;
    ref.current.scrollBy({ left: dir * ref.current.clientWidth * 0.8, behavior: "smooth" });
  };
  return { ref, scroll };
}

function Index() {
  const magCarousel = useCarousel();
  const hamperCarousel = useCarousel();
  const [activeStep, setActiveStep] = useState<number | null>(null);

  return (
    <div className="bg-background text-on-background min-h-screen">
      {/* Nav */}
      <header className="absolute top-0 left-0 right-0 z-50 px-margin-desktop py-6">
        <div className="max-w-container-max mx-auto flex items-center justify-between">
          <a href="#" className="font-display text-xl tracking-wide text-primary">Maison <span className="italic">Édition</span></a>
          <nav className="hidden md:flex items-center gap-8 font-label-caps text-on-surface-variant">
            <a href="#magazines" className="hover:text-primary transition-colors">Magazines</a>
            <a href="#hampers" className="hover:text-primary transition-colors">Hampers</a>
            <a href="#process" className="hover:text-primary transition-colors">Process</a>
            <a href="#faq" className="hover:text-primary transition-colors">FAQ</a>
          </nav>
          <button className="hidden md:inline-flex items-center gap-2 text-primary font-label-caps">
            <MIcon name="shopping_bag" className="text-base" /> Cart
          </button>
        </div>
      </header>

      <main>
        {/* 1. Hero */}
        <section className="relative min-h-[92vh] flex items-center justify-center pt-32 pb-20 px-margin-desktop overflow-hidden">
          <div className="max-w-container-max w-full mx-auto grid grid-cols-12 gap-gutter items-center relative">
            <div className="col-span-12 lg:col-span-5 z-20 space-y-stack-lg">
              <div className="space-y-stack-md">
                <span className="font-label-caps text-primary block">The Anniversary Edition</span>
                <h1 className="font-display-lg text-display-lg text-primary leading-[1.05] max-w-xl">
                  Turn Her Birthday Into A <span className="italic">Magazine Cover</span> Moment
                </h1>
                <p className="font-body-lg text-body-lg text-on-surface-variant max-w-lg">
                  Personalized magazines and curated gift hampers designed to make every celebration unforgettable. Experiences tailored for the extraordinary.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 pt-2">
                <button className="bg-primary text-white px-10 py-5 rounded-full font-label-caps gold-shimmer scale-100 active:scale-95 transition-all duration-300 shadow-xl">
                  Create My Magazine
                </button>
                <button className="border border-outline-variant text-primary px-10 py-5 rounded-full font-label-caps hover:bg-surface-container-low transition-all duration-300">
                  Explore Gift Hampers
                </button>
              </div>
            </div>
            <div className="col-span-12 lg:col-span-7 relative flex justify-center items-center h-[560px] lg:h-[700px]">
              <div className="relative z-10 w-full max-w-[450px] editorial-shadow transform -rotate-3 transition-transform hover:rotate-0 duration-700">
                <div className="bg-white p-2 rounded-sm ring-1 ring-black/5">
                  <img alt="Luxury personalized magazine cover" className="w-full h-auto object-cover" src="/images/loveMagzine.jpeg" />
                </div>
              </div>
              <div className="absolute top-10 -left-2 lg:-left-10 z-20 w-40 lg:w-48 floating-element">
                <div className="bg-surface p-1 rounded-lg editorial-shadow transform -rotate-12 hover:scale-110 transition-transform duration-500 overflow-hidden border border-white/50">
                  <img alt="Luxury gift hamper" className="w-full aspect-square object-cover" src="/images/giftHmper1.jpg" />
                </div>
              </div>
              <div className="absolute bottom-12 -right-2 lg:-right-4 z-20 w-48 lg:w-56 floating-element" style={{ animationDelay: "1.5s" }}>
                <div className="bg-surface p-1 rounded-lg editorial-shadow transform rotate-6 hover:scale-110 transition-transform duration-500 overflow-hidden border border-white/50">
                  <img alt="Pink gift basket" className="w-full aspect-square object-cover" src="/images/hamper2.webp" />
                </div>
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-secondary-container/40 via-primary-container/20 to-transparent rounded-full blur-[100px]" />
            </div>
          </div>
        </section>

        {/* 2. Shop By Category */}
        <section className="py-4 md:py-8 max-w-container-max mx-auto overflow-hidden">
          <div className="flex gap-2 overflow-x-auto hide-scrollbar snap-x-mandatory pb-2 px-4 md:px-margin-desktop">
            {categories.map((c, i) => (
              <motion.a
                key={c.label}
                href="#"
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06, duration: 0.35 }}
                whileTap={{ scale: 0.92 }}
                className="shrink-0 snap-start group"
              >
                <div className="category-pink-gradient w-[22vw] max-w-[100px] min-w-[82px] h-[105px] md:w-28 md:h-32 rounded-[24px] overflow-hidden shadow-[0_4px_14px_-4px_oklch(0.22_0.04_25/0.12)] group-hover:shadow-[0_8px_24px_-6px_oklch(0.22_0.04_25/0.18)] transition-shadow duration-300 flex flex-col items-center justify-center relative border border-white/40">
                  <div className="w-12 h-12 md:w-16 md:h-16 rounded-2xl overflow-hidden mb-1.5 shadow-sm">
                    <img src={c.img} alt={c.label} className="w-full h-full object-cover" loading="lazy" width={64} height={64} />
                  </div>
                  <span className="font-label-caps text-[9px] md:text-[10px] text-primary tracking-wider">{c.label}</span>
                </div>
              </motion.a>
            ))}
          </div>
        </section>

        {/* 3. Magazine Featured */}
        <section className="px-margin-desktop py-section-gap max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row gap-gutter items-center justify-center">
            <div className="hidden xl:flex flex-col gap-gutter shrink-0 w-64 opacity-60">
              <div className="magazine-shadow hover-lift bg-surface-container-lowest p-2 rounded-sm rotate-[-2deg]">
                <img alt="Couple Magazine" className="w-full aspect-[0.67] object-cover" src="/images/youstory.webp" />
              </div>
            </div>
            <div className="relative shrink-0 w-full md:w-[480px] group">
              <div className="absolute -inset-4 bg-primary/20 rounded-[28px] blur-2xl opacity-60 group-hover:opacity-80 transition-opacity pointer-events-none" />
              <div className="magazine-shadow hover-lift bg-white p-3 rounded-[24px] border border-outline-variant/20 relative z-10 overflow-hidden transition-transform duration-500 group-hover:scale-[1.02]">
                <div className="absolute top-6 right-6 z-20">
                  <span className="bg-primary text-white font-label-caps py-2 px-4 rounded-full shadow-lg">Featured Edition</span>
                </div>
                <div className="rounded-[20px] overflow-hidden">
                  <BirthdayGirlVideo />
                </div>
                <div className="mt-6 text-center">
                  <h3 className="font-headline-sm text-headline-sm text-primary mb-2">Birthday Girl Edition</h3>
                  <p className="font-body-md text-body-md text-on-surface-variant mb-4">High-fashion Vogue-inspired cover with gold serif typography.</p>
                  <div className="flex items-center justify-between border-t border-outline-variant/30 pt-4">
                    <span className="font-headline-sm text-primary text-xl">$89.00</span>
                    <button className="bg-primary text-white font-label-caps py-3 px-6 rounded-sm hover:bg-on-primary-fixed-variant transition-colors shadow-sm">Personalize Now</button>
                  </div>
                </div>
              </div>
            </div>
            <div className="hidden lg:flex flex-col gap-gutter shrink-0 w-64 opacity-80">
              <div className="magazine-shadow hover-lift bg-surface-container-lowest p-2 rounded-sm rotate-[2deg]">
                <img alt="Mother's Edition" className="w-full aspect-[0.67] object-cover" src="/images/gift-hamper-mom.jpg" />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Magazine Carousel — Premium Redesign */}
        <section id="magazines" className="py-section-gap bg-surface-container-low overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-desktop mb-10 md:mb-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
              <div className="space-y-3 md:space-y-4">
                <span className="font-label-caps text-primary block">Discover the Editions</span>
                <h2 className="font-display-lg text-headline-md italic">Explore Our Magazine Editions</h2>
                <p className="text-on-surface-variant max-w-lg text-body-lg hidden md:block">Each edition is a one-of-a-kind keepsake, designed with the same care as a luxury publication.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden md:flex items-center gap-1.5 mr-4">
                  <MIcon name="verified" className="text-primary text-sm" />
                  <span className="text-[10px] text-on-surface-variant font-medium">Premium Print</span>
                  <span className="mx-2 text-outline-variant">·</span>
                  <MIcon name="local_shipping" className="text-primary text-sm" />
                  <span className="text-[10px] text-on-surface-variant font-medium">Fast Delivery</span>
                </div>
                <button aria-label="Previous" onClick={() => magCarousel.scroll(-1)} className="w-11 h-11 md:w-12 md:h-12 rounded-full border border-outline-variant/50 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 active:scale-90">
                  <MIcon name="arrow_back" className="text-lg" />
                </button>
                <button aria-label="Next" onClick={() => magCarousel.scroll(1)} className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-on-primary-fixed-variant transition-all duration-300 active:scale-90 shadow-md">
                  <MIcon name="arrow_forward" className="text-lg" />
                </button>
              </div>
            </div>
          </div>

          <div ref={magCarousel.ref} className="flex gap-5 md:gap-7 overflow-x-auto hide-scrollbar snap-x-mandatory px-margin-desktop pb-8 md:pb-12 scroll-smooth">
            {magazines.map((m, i) => (
              <motion.div
                key={m.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="shrink-0 w-[78vw] max-w-[340px] md:w-[380px] md:max-w-none lg:w-[400px] snap-start"
              >
                <div className="group relative bg-white rounded-[20px] md:rounded-[24px] overflow-hidden shadow-[0_8px_30px_-8px_oklch(0.22_0.04_25/0.12)] hover:shadow-[0_20px_60px_-12px_oklch(0.22_0.04_25/0.25)] transition-all duration-500 hover:-translate-y-2 h-full flex flex-col cursor-pointer">
                  {/* Image area — 75% of card */}
                  <div className="relative overflow-hidden aspect-[0.72]">
                    <img
                      alt={m.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
                      src={m.img}
                      loading="lazy"
                    />
                    {/* Gradient overlay on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    {/* Badge */}
                    {m.badge && (
                      <div className="absolute top-4 left-4 z-10">
                        <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-md text-primary text-[10px] md:text-[11px] font-semibold tracking-wide px-3 py-1.5 rounded-full shadow-sm border border-white/50">
                          <MIcon name={m.badge === "Best Seller" ? "local_fire_department" : m.badge === "Most Gifted" ? "redeem" : "diamond"} className="text-xs" />
                          {m.badge}
                        </span>
                      </div>
                    )}

                    {/* Wishlist */}
                    <button className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm hover:bg-white hover:scale-110 transition-all duration-300 border border-white/50" aria-label="Add to wishlist">
                      <MIcon name="favorite_border" className="text-primary text-base" />
                    </button>

                    {/* Quick View on hover — desktop only */}
                    <div className="absolute bottom-4 left-4 right-4 z-10 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-400 hidden md:block">
                      <button className="w-full bg-white/95 backdrop-blur-md text-primary font-label-caps py-3 rounded-xl hover:bg-white transition-colors shadow-lg border border-white/50">
                        Quick View
                      </button>
                    </div>
                  </div>

                  {/* Content area */}
                  <div className="p-5 md:p-6 flex flex-col flex-grow">
                    <div className="flex items-center gap-1.5 mb-2">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, s) => (
                          <MIcon key={s} name="star" className={`text-xs ${s < Math.floor(m.rating) ? 'text-amber-500' : 'text-outline-variant/40'}`} />
                        ))}
                      </div>
                      <span className="text-[11px] text-on-surface-variant font-medium">{m.rating} ({m.reviews})</span>
                    </div>

                    <h3 className="font-headline-sm text-[15px] md:text-lg text-on-surface mb-1.5 leading-snug">{m.title}</h3>
                    <p className="text-on-surface-variant text-[13px] md:text-sm leading-relaxed mb-4 flex-grow line-clamp-2">{m.desc}</p>

                    <div className="flex items-center justify-between pt-3 border-t border-outline-variant/20">
                      <div>
                        <span className="text-primary font-semibold text-lg md:text-xl">{m.price}</span>
                        <span className="text-on-surface-variant text-[11px] block">Starting from</span>
                      </div>
                      <button className="bg-primary text-white font-label-caps text-[10px] md:text-[11px] px-5 py-2.5 md:px-6 md:py-3 rounded-full hover:bg-on-primary-fixed-variant active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg">
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Trust indicators — mobile */}
          <div className="flex md:hidden items-center justify-center gap-4 pt-2 px-4">
            <div className="flex items-center gap-1">
              <MIcon name="verified" className="text-primary text-sm" />
              <span className="text-[10px] text-on-surface-variant">Premium Print</span>
            </div>
            <div className="flex items-center gap-1">
              <MIcon name="local_shipping" className="text-primary text-sm" />
              <span className="text-[10px] text-on-surface-variant">Fast Delivery</span>
            </div>
            <div className="flex items-center gap-1">
              <MIcon name="favorite" className="text-primary text-sm" />
              <span className="text-[10px] text-on-surface-variant">Handmade</span>
            </div>
          </div>
        </section>

        {/* 5. Gift Hampers — Premium Redesign */}
        <section id="hampers" className="py-section-gap overflow-hidden">
          {/* Featured Hamper Hero */}
          <div className="max-w-container-max mx-auto px-margin-desktop mb-16 md:mb-24">
            <div className="relative bg-white rounded-[24px] md:rounded-[32px] overflow-hidden shadow-[0_12px_40px_-10px_oklch(0.22_0.04_25/0.12)]">
              <div className="grid grid-cols-1 lg:grid-cols-2">
                {/* Featured image */}
                <div className="relative aspect-square lg:aspect-auto overflow-hidden">
                  <img
                    alt={hampers[0].title}
                    src={hampers[0].img}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-5 left-5 md:top-8 md:left-8 z-10">
                    <motion.span
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      className="inline-flex items-center gap-1.5 bg-white/95 backdrop-blur-md text-primary text-[11px] font-semibold tracking-wide px-4 py-2 rounded-full shadow-md border border-white/50"
                    >
                      <MIcon name="auto_awesome" className="text-sm text-amber-500" />
                      Most Loved Gift
                    </motion.span>
                  </div>
                  {/* Thumbnail gallery */}
                  <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 flex gap-2">
                    {hampers.slice(0, 3).map((h, i) => (
                      <div key={i} className={`w-14 h-14 md:w-16 md:h-16 rounded-xl overflow-hidden border-2 ${i === 0 ? 'border-white shadow-lg' : 'border-white/50'} transition-all hover:border-white hover:scale-105`}>
                        <img src={h.img} alt={h.title} className="w-full h-full object-cover" loading="lazy" />
                      </div>
                    ))}
                  </div>
                </div>

                {/* Featured content */}
                <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center">
                  <span className="font-label-caps text-secondary mb-3 block">Featured Hamper</span>
                  <h2 className="font-display-lg text-2xl md:text-3xl lg:text-4xl text-primary leading-tight mb-4">{hampers[0].title}</h2>
                  <p className="text-on-surface-variant text-body-lg mb-6 leading-relaxed">{hampers[0].desc}</p>

                  {/* Rating */}
                  <div className="flex items-center gap-2 mb-6">
                    <div className="flex items-center">
                      {[...Array(5)].map((_, s) => (
                        <MIcon key={s} name="star" className={`text-sm ${s < Math.floor(hampers[0].rating) ? 'text-amber-500' : 'text-outline-variant/40'}`} />
                      ))}
                    </div>
                    <span className="text-sm text-on-surface-variant font-medium">{hampers[0].rating} · {hampers[0].reviews} reviews</span>
                  </div>

                  {/* Includes */}
                  <div className="mb-8">
                    <span className="text-[11px] font-label-caps text-on-surface-variant mb-3 block">Includes</span>
                    <div className="flex flex-wrap gap-2">
                      {hampers[0].includes.map((item) => (
                        <span key={item} className="inline-flex items-center gap-1 bg-surface-container-low text-on-surface text-xs font-medium px-3 py-1.5 rounded-full">
                          <MIcon name="check_circle" className="text-primary text-xs" />
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Delivery info */}
                  <div className="flex items-center gap-4 mb-8 py-4 border-y border-outline-variant/20">
                    <div className="flex items-center gap-1.5">
                      <MIcon name="local_shipping" className="text-primary text-base" />
                      <span className="text-xs text-on-surface-variant">Free delivery in 3-5 days</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <MIcon name="workspace_premium" className="text-primary text-base" />
                      <span className="text-xs text-on-surface-variant">Premium packaging</span>
                    </div>
                  </div>

                  {/* Price + CTAs */}
                  <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
                    <span className="text-primary font-semibold text-2xl md:text-3xl">{hampers[0].price}</span>
                    <div className="flex gap-3 w-full sm:w-auto">
                      <button className="flex-1 sm:flex-none bg-primary text-white font-label-caps text-[11px] px-7 py-3.5 rounded-full hover:bg-on-primary-fixed-variant active:scale-95 transition-all duration-300 shadow-lg hover:shadow-xl">
                        Add to Cart
                      </button>
                      <button className="flex-1 sm:flex-none border border-primary text-primary font-label-caps text-[11px] px-7 py-3.5 rounded-full hover:bg-primary hover:text-white active:scale-95 transition-all duration-300">
                        Customize
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Hamper Carousel */}
          <div className="pink-gradient-bg py-12 md:py-16">
            <div className="max-w-container-max mx-auto px-margin-desktop mb-10 md:mb-14">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                <div className="space-y-3">
                  <span className="font-label-caps text-secondary block">The Unboxing Experience</span>
                  <h2 className="font-display-lg text-headline-md italic">Curated Gift Hampers</h2>
                  <p className="text-on-surface-variant max-w-lg hidden md:block">Premium selections designed for discovery and delight.</p>
                </div>
                <div className="flex gap-3">
                  <button aria-label="Previous" onClick={() => hamperCarousel.scroll(-1)} className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-white/70 backdrop-blur-md border border-white/50 flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all duration-300 active:scale-90 shadow-sm">
                    <MIcon name="arrow_back" className="text-lg" />
                  </button>
                  <button aria-label="Next" onClick={() => hamperCarousel.scroll(1)} className="w-11 h-11 md:w-12 md:h-12 rounded-full bg-primary text-white flex items-center justify-center hover:bg-on-primary-fixed-variant transition-all duration-300 active:scale-90 shadow-md">
                    <MIcon name="arrow_forward" className="text-lg" />
                  </button>
                </div>
              </div>
            </div>

            <div ref={hamperCarousel.ref} className="flex gap-5 md:gap-7 overflow-x-auto hide-scrollbar snap-x-mandatory px-margin-desktop pb-8 md:pb-12 scroll-smooth">
              {hampers.map((h, i) => (
                <motion.div
                  key={h.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="shrink-0 w-[78vw] max-w-[340px] md:w-[400px] md:max-w-none lg:w-[420px] snap-start"
                >
                  <div className="group relative bg-white rounded-[20px] md:rounded-[24px] overflow-hidden shadow-[0_8px_30px_-8px_oklch(0.22_0.04_25/0.1)] hover:shadow-[0_24px_64px_-12px_oklch(0.22_0.04_25/0.2)] transition-all duration-500 hover:-translate-y-3 h-full flex flex-col">
                    {/* Image */}
                    <div className="relative overflow-hidden aspect-square">
                      <img
                        alt={h.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.08]"
                        src={h.img}
                        loading="lazy"
                      />
                      {/* Gradient */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                      {/* Badge */}
                      {h.badge && (
                        <div className="absolute top-4 left-4 z-10">
                          <span className="inline-flex items-center gap-1 bg-white/95 backdrop-blur-md text-secondary text-[10px] md:text-[11px] font-semibold tracking-wide px-3 py-1.5 rounded-full shadow-sm border border-white/50">
                            <MIcon name={h.badge === "Limited Edition" ? "diamond" : h.badge === "Most Loved Gift" ? "favorite" : "thumb_up"} className="text-xs" />
                            {h.badge}
                          </span>
                        </div>
                      )}

                      {/* Wishlist */}
                      <button className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center shadow-sm hover:bg-white hover:scale-110 transition-all duration-300 border border-white/50" aria-label="Add to wishlist">
                        <MIcon name="favorite_border" className="text-secondary text-base" />
                      </button>

                      {/* Quick view — desktop hover */}
                      <div className="absolute bottom-4 left-4 right-4 z-10 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-400 hidden md:block">
                        <button className="w-full bg-white/95 backdrop-blur-md text-primary font-label-caps py-3 rounded-xl hover:bg-white transition-colors shadow-lg border border-white/50">
                          Quick View
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 md:p-7 flex flex-col flex-grow">
                      {/* Rating */}
                      <div className="flex items-center gap-1.5 mb-2">
                        <div className="flex items-center">
                          {[...Array(5)].map((_, s) => (
                            <MIcon key={s} name="star" className={`text-xs ${s < Math.floor(h.rating) ? 'text-amber-500' : 'text-outline-variant/40'}`} />
                          ))}
                        </div>
                        <span className="text-[11px] text-on-surface-variant font-medium">{h.rating} ({h.reviews})</span>
                      </div>

                      <h3 className="font-headline-sm text-[15px] md:text-lg text-primary mb-1.5 leading-snug">{h.title}</h3>
                      <p className="text-on-surface-variant text-[13px] md:text-sm leading-relaxed mb-4 flex-grow line-clamp-2">{h.desc}</p>

                      {/* Includes pills */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {h.includes.slice(0, 2).map((item) => (
                          <span key={item} className="text-[10px] bg-surface-container-low text-on-surface-variant px-2 py-1 rounded-full">{item}</span>
                        ))}
                        {h.includes.length > 2 && (
                          <span className="text-[10px] bg-surface-container-low text-on-surface-variant px-2 py-1 rounded-full">+{h.includes.length - 2} more</span>
                        )}
                      </div>

                      {/* Price + CTA */}
                      <div className="flex items-center justify-between pt-4 border-t border-outline-variant/20">
                        <div>
                          <span className="text-primary font-semibold text-lg md:text-xl">{h.price}</span>
                          <span className="text-[10px] text-on-surface-variant block">Free delivery</span>
                        </div>
                        <button className="bg-primary text-white font-label-caps text-[10px] md:text-[11px] px-5 py-2.5 md:px-6 md:py-3 rounded-full hover:bg-on-primary-fixed-variant active:scale-95 transition-all duration-300 shadow-md hover:shadow-lg">
                          Add to Cart
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* 6. Personalized Gifts */}
        <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto text-center">
          <div className="max-w-3xl mx-auto space-y-8">
            <span className="font-label-caps text-primary block">Beyond Magazines</span>
            <h2 className="font-display-lg text-headline-md">Handcrafted With Your Details</h2>
            <p className="text-on-surface-variant text-body-lg">
              Explore our range of personalized keepsakes, from gold-foiled cards to bespoke unboxing experiences that tell your unique story.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-8">
              {[
                { icon: "edit_note", title: "Custom Headlines", desc: "Your names and dates etched in gold." },
                { icon: "auto_stories", title: "Photo Storylines", desc: "Curated layouts for your best photos." },
                { icon: "verified", title: "Quality Proofs", desc: "Digital review before we go to print." },
              ].map((f) => (
                <div key={f.title} className="p-8 bg-surface-container-low rounded-xl">
                  <MIcon name={f.icon} className="text-primary text-4xl mb-4" />
                  <h4 className="font-headline-sm text-headline-sm mb-2">{f.title}</h4>
                  <p className="text-sm text-on-surface-variant">{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 7. How it works */}
        <section id="process" className="py-8 md:py-section-gap max-w-container-max mx-auto px-margin-desktop">
          <h2 className="font-display-lg text-xl md:text-headline-md text-center mb-6 md:mb-16">Creating Your Legacy</h2>

          {/* Mobile: single-line timeline */}
          <div className="lg:hidden">
            <div className="flex justify-between items-start relative">
              {/* Horizontal connector line */}
              <div className="absolute top-[7px] left-[10%] right-[10%] h-[1px] bg-primary/25" />
              {[
                { label: "Select", desc: "Pick Edition" },
                { label: "Upload", desc: "Upload Photos" },
                { label: "Details", desc: "Add Details" },
                { label: "Approve", desc: "Approve" },
                { label: "Deliver", desc: "Delivered" },
              ].map((step, i) => (
                <div key={step.label} className="flex flex-col items-center relative z-10 w-10">
                  <button
                    onClick={() => setActiveStep(activeStep === i ? null : i)}
                    className={`w-3.5 h-3.5 rounded-full transition-all ${activeStep === i ? 'bg-primary scale-110' : 'bg-primary/30'}`}
                  />
                  <span className="text-[10px] font-semibold mt-1.5 text-center leading-tight">{step.label}</span>
                  {activeStep === i && (
                    <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 bg-primary text-white text-[10px] px-2 py-1 rounded shadow-lg whitespace-nowrap z-20">
                      {step.desc}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Desktop: keep existing */}
          <div className="hidden lg:block relative">
            <div className="absolute top-6 left-0 w-full h-[1px] bg-outline-variant/40 z-0" />
            <div className="flex justify-between gap-gutter relative z-10">
              {[
                ["Select Magazine", "Choose from our curated edition templates."],
                ["Upload Photos", "Share your high-res memories with us."],
                ["Add Personal Details", "Tell us the stories and headlines you want."],
                ["Approve Design", "Review the digital proof of your magazine."],
                ["Print & Deliver", "We ship your premium physical magazine."],
              ].map(([title, desc], i) => (
                <div key={title} className="flex flex-col items-center text-center flex-1">
                  <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center font-display text-lg mb-6 shadow-md">{i + 1}</div>
                  <h5 className="font-label-caps text-primary mb-2">{title}</h5>
                  <p className="text-on-surface-variant text-sm px-4">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8. Reviews */}
        <section className="py-section-gap bg-surface-container overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-desktop text-center">
            <h2 className="font-display-lg text-headline-md italic mb-16">Stories From Our Community</h2>
            <div className="flex gap-8 overflow-x-auto hide-scrollbar snap-x-mandatory pb-8">
              {reviews.map((r) => (
                <div key={r.name} className="min-w-full md:min-w-[600px] snap-center px-4">
                  <div className="bg-white p-12 rounded-2xl shadow-xl space-y-8">
                    <div className="flex justify-center text-primary">
                      <MIcon name="format_quote" className="text-4xl" />
                    </div>
                    <p className="font-display text-headline-sm text-2xl italic leading-snug">&ldquo;{r.quote}&rdquo;</p>
                    <div className="space-y-1">
                      <p className="font-label-caps text-primary">{r.name}</p>
                      <p className="text-xs text-on-surface-variant uppercase tracking-widest">{r.loc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 9. IG Gallery */}
        <section className="py-section-gap px-margin-desktop max-w-container-max mx-auto">
          <div className="text-center mb-12 space-y-3">
            <span className="font-label-caps text-primary block">@maison.edition</span>
            <h2 className="font-display-lg text-headline-md italic">From The Atelier</h2>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            {igImages.map((src, i) => (
              <div key={i} className="aspect-square overflow-hidden rounded-lg group cursor-pointer relative">
                <img alt="Instagram post" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={src} />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <MIcon name="photo_camera" className="text-white text-3xl" />
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 10. FAQ */}
        <section id="faq" className="py-section-gap bg-surface-container-low">
          <div className="max-w-3xl mx-auto px-margin-desktop">
            <h2 className="font-display-lg text-headline-md text-center mb-16 italic">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {faqs.map((f, i) => (
                <details key={f.q} className="group bg-white rounded-xl shadow-sm overflow-hidden" open={i === 0}>
                  <summary className="flex justify-between items-center p-6 cursor-pointer list-none">
                    <span className="font-headline-sm text-lg">{f.q}</span>
                    <MIcon name="expand_more" className="group-open:rotate-180 transition-transform" />
                  </summary>
                  <div className="px-6 pb-6 text-on-surface-variant border-t border-outline-variant/10 pt-4">
                    <p>{f.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="px-margin-desktop py-section-gap max-w-container-max mx-auto">
          <div className="cta-gradient rounded-xl p-12 md:p-24 text-center text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black/10 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2" />
            <h2 className="font-display-lg text-display-lg mb-8 relative z-10 leading-tight text-white">Become The Cover Story Of Someone&apos;s Special Day</h2>
            <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
              <button className="bg-white text-primary font-label-caps px-10 py-5 rounded-sm hover:bg-secondary-fixed transition-all shadow-xl">Create My Magazine</button>
              <button className="border-2 border-white/40 text-white font-label-caps px-10 py-5 rounded-sm hover:bg-white/10 transition-all">View All Editions</button>
            </div>
          </div>
        </section>
      </main>

      <footer className="px-margin-desktop py-12 border-t border-outline-variant/30">
        <div className="max-w-container-max mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-display text-lg text-primary">Maison <span className="italic">Édition</span></p>
          <p className="text-xs text-on-surface-variant font-label-caps">© 2026 Maison Édition. Crafted in Paris.</p>
        </div>
      </footer>
    </div>
  );
}
