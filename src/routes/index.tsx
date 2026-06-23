import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import birthdayVideo from "@/assets/birthday-girl.mp4.asset.json";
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
  { title: "Birthday Girl Edition", desc: "Vogue-inspired editorial design for her special day.", badge: "Best Seller", img: "https://lh3.googleusercontent.com/aida/AP1WRLtUKRBCu61OmbQX1bxymu6WwEcvc67vgEfjttIMuSWd6mQyf_oLmyW0PtaH4dm9CpTY0mc9te7Az1Gmw-fI4v1nheKW-IVbfEzLNS-y2_5sVhO2CV7WYNx_cnvXOih9vxjaS5OaxXbVpz97PxMcZd9i9oiRk91aS-phH3pgVQyQM7b3A74gghfkahDSVAWu7TOZ-2Qx_u_Zcs-0uVPV-GTKL_ZbWTiiDId3dL4qdfrejP5sHsYfXeGO2Bk" },
  { title: "Birthday Boy Edition", desc: "Bold modern serif layout for the modern gentleman.", img: "https://lh3.googleusercontent.com/aida/AP1WRLt38cOcWp_KhM9flZdyKpECju3P4Ov4edgVJwsV8xbPWXS2wNX8WwpYcYVEOddCqJ_T2thZBtSCt6oNoqUC_S4pTTanIMCpmP4ezFroAFfg_Scyr5nl9IB7ImvgpfMSjzN6mI7mVwvH23S5z9jmH2XZBBUvkAVak4rhLeidTFEparLaoX_Eg6y0M0DD_f9UzvlpPsz5-GZuGgHWIXcbBqUHCyJ1xVHkE7y0B1DmiMRysL2lR_Hv4FlAK7g" },
  { title: "Our Story Edition", desc: "A romantic celebration of your unique journey together.", img: "https://lh3.googleusercontent.com/aida/AP1WRLu6rFtMfxB1UE-jS5_z66u8_ULBejKLLh7zwqRymIkgvkOncmibhG6ZTf3MjjtAtmi-9cXBB8KZt8D_bEvUqppa0-TweAWZiXctbEo4scZrrh0jxdBDYYu9oKAs4Hk5yaYYrkihmHma55sOfCpnVvtfsmZI740h6324pI-rwG4qPM81QYHYQZy0SkG9Njh_Ump1E5EHmJKS1Y52bsSwmmlo0FKAun46VMJJJG8Vz0ootZPR_hDzpmu5dUg" },
  { title: "Father's Special Edition", desc: "Classic legacy design honoring timeless wisdom.", img: "https://lh3.googleusercontent.com/aida/AP1WRLu7RBmdtQrt85n_imx9MK_9KCFeS-X4E_D2G2FcFuAelgZby2b34sIEVyrQ7WqEVDS9CFB__GUza5cqH-L0fAtRUxI45TDvTn4SH1wgsByg7qK4YgbHwXvLeSMYGRKQAVeXlPX9j4CFTZTPUts-0_wkSLGmoVMMRBmqI9fy8XgaB8uzN_9zBUfiKs2czrKJD1Z1fX2r4YzUdmS8RJzPdT0ZeJvy8Gt54Sn4_HU9EGbbzdX_-byedGWasWc" },
  { title: "Moments With Mom", desc: "Ethereal floral design for a personalized keepsake.", img: "https://lh3.googleusercontent.com/aida/AP1WRLtFTJna_E0-cCM4zYHZ1IUQpOsLlCsqQKChqozWCrgmBZmSRQLKjCLWUWKzKyiS5FeMAnx3b1__AbkxXfFVxCkRIwT4qtnM_bGATf7wE2afpn1uGug2F-_iDNez5RfOzkucH1Fe_uad9rO4gSqZQYgPc2BQ_arameEotZVSlIBgqEbuDPA_Hc_KStleH99tu73-NppX_XkUxpralJ5YoMJVZN0iDVyFcTrKgfN_NynAIeZYiolzpt0mJA" },
  { title: "The Bestie Edition", desc: "Fun and vibrant layout for the realest one.", img: "https://lh3.googleusercontent.com/aida/AP1WRLuc9mwiuDjUTpW3WpGdBJIn11PDd0APhv49y0YTSAXwK2b5kkpWToSK1Menv83NcZuV3T07gIuILZ5xRw-y5yHfsvUPagJSFVF6W_vBTefhWn_KBkMu7SAmMkDculspiNCiTdhHx-JcLV93LFl_8s6v8Ad2atb8-NVPOo7804g4O0wNUjVW2LjHJRVBtepFwmyBZQ-a8MQeScOZO9YbT9x_D6aPLZm6gf9HQPZUhuIW6rHn_Hnfk9xTe0k" },
];

const hampers = [
  { title: "The Velvet Rose Suite", desc: "High-end beauty products and artisan chocolates in a dusty rose keepsake box.", price: "$145.00", badge: "Limited Edition", img: "https://lh3.googleusercontent.com/aida/AP1WRLuDhHC8NDdRkoqhQaP1-dGTOyKr-RBs-ch_aVvc8Mvkb6ON3kYqPi4c2lG0spPjL__R0k2zaDenWfOMVitbKiQNbB-MRPmlfzOSkcXTR2a7O58niT0tz539K2bu9Y0Mrj-O1mflAV-Bs4tyC6XWrwKZzbs6QBtXyUhbsUVuUNKMRlefBPIjQwkdGTJPF9FFCtqykUmgjoEi9rIl5zqC4AD8mQ4WdAb6iXPKL-U5EQ0BM3JhbYl0RvxXWIg" },
  { title: "The Bestie Glow Box", desc: "Pastel iridescent accessories and cute luxury treats for your favorite person.", price: "$110.00", img: "https://lh3.googleusercontent.com/aida/AP1WRLvN0YBss2J5DoV0iy06m6OiWlLJY-9kU9cRy7eketZJ1foDnW17AkZO-LbmDlwpuivHPOijzA1eDMshxEoCLe8KgP04yGQeaaSsSuqL7eOcZl02BUV_W9a4e-13iPdNRH29I2g9aYSIEqHejekbBngoqT0txmGyfTBAYIki4CPExk2Ri3h2f8mZZouRrPgboyj4YuTOyGAb55DWpp0x1mAmo6xePHPrOHT-r9pQW_oRzCGk_vlOX6gs5Q" },
  { title: "Eternal Romance Set", desc: "Preserved roses and gourmet pralines in a velvet-lined magnetic closure box.", price: "$180.00", img: "https://lh3.googleusercontent.com/aida/AP1WRLtF3EI2f70b_IHkx6kOiBkVfhn5LEy4iPWM_-A4nXrBGqbrKJJl2dPAZC-tWFioNkVVRTYtRXlUHKMwEdakf7KRWizzqhi9LrTAvzPAdbfxIlYizaN8t3DTXG1MwgyQx2mxBxNZtK9RBJR1P2Uc2hXsVn77z01e-1alB4WKPBAlLFd6szPHVfpT1nQENQfQAGNcuTIt-oE9sRjWVe_bxcrb-kiO8-slh8kcKp77zTRcmW4xJY6KvNyCtuk" },
  { title: "The Gala Collection", desc: "A curated selection of artisanal goods and high-fashion accessories.", price: "$210.00", img: "https://lh3.googleusercontent.com/aida/AP1WRLsa2_cTgIVaKogFtoIaRXXiJk02QFzQZIISTFMqvJgzdmjx-nUC9A3w43m3b540FXVX98wi3eiLqROTNV4ousR75m6shixZRos5e3Qt_b1bnVr7PNHXF1ADWSgAPOPYup9jK4m-T6q_2B_QIXQ4U9TKIFQyWS_y8DrsbGsZ6PuPqJ2V1E1gDrhWmXBc3M_YBPY3eP7ykdGzpfUvV1pErgTz5XhLSrj-5O3OJrY9z3R_7kua6436cUxvog" },
];

const igImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuB4zuPYiLXobJQQ99UvHaNK6VB2Fw-gCGS1Pqy9FaxEa24zMYf4i0ErackNdtk4ayq1mNQfdxPNLBNsgnFrCMNbN8sWPO-6N7a_aiSxYb_ZJRyoSObjdQMgNSgvdWa0uXaWJ9NGAeRyKqG-KLbqGg9gSmJ8NfEqwhHCoz0aZByEs4OSZnBAvhLhb4FZgrg4KnSom4OKqvY_6u0sNByoSEolMOD2IxGdHmkcye1d0ozGnYEloScmCjuExsCJCfwta-VUDepxOnCMu5s",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCZYQ7GwtXrHF2x-dAlqNcq_flZEUXpTDZTS1gv3IK5nWRx_HBJY5vhRY7r2A8EHXnHkvveq_9aawa0sV-MTw53Dp5jR8X5le6mPrTT2O0LcM807VZb5rRXGS3c_cEAF4UHZqIMX4qSRqObCOqxeb4vs-xdGdc-3TwoY8PsXpFROLmYADsujGFVGCIKo5Ag5NmUid2nEmqyVwC-oo6bu56EKO0wGFBOoxDxXzoHTPjh36kZuVFsgFS1qq0YPCDhgUcpobPUn6FiMFc",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDxWA9XhPmlcYwZLEG4F4sMyLleI6YavKpwoXIbbtfqZIHctkXGu8usNfeMkjw4wLxffL2LjiWaayiSri9UKiw_Q6aV2G06ziQ_9QBuD6QCt1SZX5QwVwyUzYjIR5uXLGaPaoMnjxFMBBxAlxNISYkYcf_u0BdV5OdlkmGzEPP-FrEH2i5YwG6eXrSyiJUo49GDM1iAsRTKlckD5tEPkXqLNOhU1695FD6nr5sAt6qtYnz8EBxifNjEDsFlKCsE-Xztx3wnbwHWE0o",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDcc0d1g20m4nPLVngFJ89Zn8-DAH_0UkqInquZEagcwonB2sOYnx3uJgQeXEDUPmDSzMs1XqfVhKwNk2SBQnz2Vnh4PJfajPLwpTB187SgTbKojJMYSTZRemnWK4NH6kRhgdc7gE1Q9Qdo7roDCg3Dh9qFhYvzPnQFtdGg3XcQFunLXcDIP8bOXE8XqrmPV7PNoYYbDxoEXtjME0Fbp0z90tvGwnEMWryjSVsxTL40XpnQWm0LmHacJkMhil2GCMZEzN0jrO3fNB0",
  "https://lh3.googleusercontent.com/aida-public/AB6AXuDMjZAEwZKIGUuqa6AsAMp2NBJS3uvsDjprJgL291OdtCqENzLnip6eEjy9HZtKw9x5c0u8DqTlwHdieGZUbIdzefhnQFm2lznATpgEqT3O8B8dv4G6Yv0aUXofcGNmOChL3IDLx-6KAm8ZcMbbtHDhLEkDwk22UkT5CdG6Xi29K3DpJQ4Sh09uENEEOEs_nRdGTssKTPOclilA5EeWCbfI_RKvLllJq5V7jtzNJ5CU1E6uj9i57UTnnLdU8JgTkwhPIyxUSiytsPQ",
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
                  <img alt="Luxury personalized magazine cover" className="w-full h-auto object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB1AUu-SpbCJszSRxlCgKdvD1lVztB6eecHDUlCkBIlbeBT8A4b5acFvUom3_qXMicYOe29LoL8rti1cJBVPxLc2BckADBCCYWb9FWEVEiC2KvfLfvqmHQZ2-ov9FGJSMuD_ITKgxdQe213qii2wsuvfL_JPGgw1rpdj1i8FKP4XqW7MwkyNSQgBK6l2OGZNnv5LAr5KMiJB3D_kZRVLeJjGqqjSYZb6CI7z_5_AIxuHC0yP3HsQV9dog8EUAY5t27sHt8JYySLN34" />
                </div>
              </div>
              <div className="absolute top-10 -left-2 lg:-left-10 z-20 w-40 lg:w-48 floating-element">
                <div className="bg-surface p-1 rounded-lg editorial-shadow transform -rotate-12 hover:scale-110 transition-transform duration-500 overflow-hidden border border-white/50">
                  <img alt="Luxury gift hamper" className="w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8nkgxCi_zqzjY7v-TtZlyicpUB8FfZ6llBSWkmU0_EnIxbIaHLNdaAiogXuTjVE7rGZgBWBy3GwFqaMuSU3qZzy_AeA1I5QdYUPxSCcLYWh6jW1pFnZu3L8xj0cavXggEI_FgxVloVC33IN7C-hXQtFvHkFxns_9yqBU9gA3qRb7yVfXTCQCJS182lPlecUTnpyzqcLGIZzMgcXGiJi7zOYpPtz8FaF4pknQ9Qu-XmtBbFW4nB41PCBAo2GC_WorFVTEiWZd38j8" />
                </div>
              </div>
              <div className="absolute bottom-12 -right-2 lg:-right-4 z-20 w-48 lg:w-56 floating-element" style={{ animationDelay: "1.5s" }}>
                <div className="bg-surface p-1 rounded-lg editorial-shadow transform rotate-6 hover:scale-110 transition-transform duration-500 overflow-hidden border border-white/50">
                  <img alt="Pink gift basket" className="w-full aspect-square object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAF2MTksMIzYzI2R5qV_pupVQyesuD-X1-zkts1Yk63Nx2u8Fh5DRhAmsDv8FVsSdtsWZcD7tX4QFP4ZWKtc7usaOknGBFAYSEO7TTua2wM3bM1h5fSl_WHlLHBhvZBAt0-iTRkWJBiDgtcARW1tDef7KSyYHeFLlrgAq10a8IPYck5dpxJ01Qg5xthZvYUpXYcSz33vqKvCSNge9YHXqZ6GSye0cp8dbe333njdg5u59CgTaoFLF_zxSmfkxAJRwpqSlaF4YtK7Pw" />
                </div>
              </div>
              <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-gradient-to-tr from-secondary-container/40 via-primary-container/20 to-transparent rounded-full blur-[100px]" />
            </div>
          </div>
        </section>

        {/* 2. Shop By Category */}
        <section className="py-4 md:py-8 max-w-container-max mx-auto">
          <div className="px-4 md:px-margin-desktop overflow-hidden">
            <div className="flex gap-3 overflow-x-auto hide-scrollbar snap-x-mandatory pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0">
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
                  <div className="category-pink-gradient w-[29vw] max-w-[120px] min-w-[90px] h-[110px] md:w-32 md:h-36 rounded-[24px] overflow-hidden shadow-[0_4px_14px_-4px_oklch(0.22_0.04_25/0.12)] group-hover:shadow-[0_8px_24px_-6px_oklch(0.22_0.04_25/0.18)] transition-shadow duration-300 flex flex-col items-center justify-center relative border border-white/40">
                    <div className="w-14 h-14 md:w-20 md:h-20 rounded-2xl overflow-hidden mb-2 shadow-sm">
                      <img src={c.img} alt={c.label} className="w-full h-full object-cover" loading="lazy" width={80} height={80} />
                    </div>
                    <span className="font-label-caps text-[9px] md:text-[10px] text-primary tracking-wider">{c.label}</span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Magazine Featured */}
        <section className="px-margin-desktop py-section-gap max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row gap-gutter items-center justify-center">
            <div className="hidden xl:flex flex-col gap-gutter shrink-0 w-64 opacity-60">
              <div className="magazine-shadow hover-lift bg-surface-container-lowest p-2 rounded-sm rotate-[-2deg]">
                <img alt="Couple Magazine" className="w-full aspect-[0.67] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAfrc1EDj2_hApB-RSAZM49fKs2PvmGMcF9xzvyuBtp7zKpNERfGfEuEJk6QTeN95EkaXZ3pR-ImQePlm1YI_4kVTdWPaN3TQMm0NVLRC0p5x7SyQDPx0JlE8WyMaGSqAcP7fcwKcKtTUxvvE8k7NKxCWwo4fe-mkVGhJTo-P4-AuCQ2Kw8wTwmxXIsB-E856P6oFVboM1LNrTDT8VUblXZ-tTXEq-shmX9hBDeSU6ozzVWsRGYPEAqb-BjP7WFOcJxqn5HfVgg21_KXw" />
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
                <img alt="Mother's Edition" className="w-full aspect-[0.67] object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfoPY0bagAcg0Y_w2FwMDkMUjDYr4IIe2gzqNH64ZwhP34_jIE5Hxe6ZkyFUBJmP_U_vGanQQmRO1om8cLkLHaPqcB2vwN6LMGUQT79FuzUt0yum79-D08Kjk3rSqUk88DidElYqJIH_JvNf5ssYr0nHZYHcr7NFtpPhf7qosZVwrtmVyI_HcoF46V_CsjEB5Pho2Wu0jwph10JbDYdX7cJH5ne68TV4bcIxGH8i8vYewho7PAEhY6SOf_VtlqnXk0Yr3cqstjuQvmbg" />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Magazine Carousel */}
        <section id="magazines" className="py-section-gap bg-surface-container-low overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-desktop mb-12 flex justify-between items-end">
            <div className="space-y-4">
              <span className="font-label-caps text-primary block">Discover the Editions</span>
              <h2 className="font-display-lg text-headline-md italic">Explore Our Magazine Editions</h2>
            </div>
            <div className="flex gap-4 mb-2">
              <button aria-label="Previous" onClick={() => magCarousel.scroll(-1)} className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <MIcon name="arrow_back" />
              </button>
              <button aria-label="Next" onClick={() => magCarousel.scroll(1)} className="w-12 h-12 rounded-full border border-outline-variant flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <MIcon name="arrow_forward" />
              </button>
            </div>
          </div>
          <div ref={magCarousel.ref} className="flex gap-3 md:gap-8 overflow-x-auto hide-scrollbar snap-x-mandatory px-4 md:px-margin-desktop pb-8 md:pb-12">
            {magazines.map((m) => (
              <div key={m.title} className="shrink-0 w-[29vw] max-w-[140px] md:w-auto md:max-w-none md:min-w-[380px] snap-start">
                <div className="magazine-shadow hover-lift bg-white p-2 md:p-4 rounded-sm border border-outline-variant/20 group cursor-pointer h-full flex flex-col">
                  <div className="relative overflow-hidden mb-2 md:mb-6">
                    {m.badge && (
                      <div className="absolute top-1.5 left-1.5 md:top-4 md:left-4 z-10">
                        <span className="bg-primary text-white text-[8px] md:text-[10px] font-label-caps px-2 py-0.5 md:px-3 md:py-1 rounded-full">{m.badge}</span>
                      </div>
                    )}
                    <img alt={m.title} className="w-full aspect-[0.7] object-cover transition-transform duration-500 group-hover:scale-105" src={m.img} />
                  </div>
                  <h3 className="font-headline-sm text-[11px] leading-tight md:text-headline-sm text-on-surface mb-1 md:mb-2 line-clamp-2">{m.title}</h3>
                  <p className="hidden md:block text-on-surface-variant text-sm mb-6 flex-grow">{m.desc}</p>
                  <div className="flex md:hidden items-center justify-between mt-1 mb-1.5">
                    <span className="text-primary text-[11px] font-semibold">₹999</span>
                  </div>
                  <button className="w-full border border-primary text-primary font-label-caps text-[10px] py-1.5 md:text-sm md:py-3 hover:bg-primary hover:text-white transition-all">View</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. Hamper Carousel */}
        <section id="hampers" className="py-section-gap pink-gradient-bg overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-desktop mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
            <div className="space-y-4">
              <span className="font-label-caps text-secondary block">The Unboxing Experience</span>
              <h2 className="font-display-lg text-headline-md italic">Curated Gift Hampers</h2>
              <p className="text-on-surface-variant max-w-xl">Premium selections designed for discovery and delight.</p>
            </div>
            <div className="flex gap-4">
              <button aria-label="Previous" onClick={() => hamperCarousel.scroll(-1)} className="w-12 h-12 rounded-full bg-white/50 backdrop-blur-md border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <MIcon name="arrow_back" />
              </button>
              <button aria-label="Next" onClick={() => hamperCarousel.scroll(1)} className="w-12 h-12 rounded-full bg-white/50 backdrop-blur-md border border-outline-variant/30 flex items-center justify-center hover:bg-primary hover:text-white transition-all">
                <MIcon name="arrow_forward" />
              </button>
            </div>
          </div>
          <div ref={hamperCarousel.ref} className="flex gap-3 md:gap-8 overflow-x-auto hide-scrollbar snap-x-mandatory px-4 md:px-margin-desktop pb-8 md:pb-12">
            {hampers.map((h) => (
              <div key={h.title} className="shrink-0 w-[29vw] max-w-[140px] md:w-auto md:max-w-none md:min-w-[420px] snap-start">
                <div className="bg-white rounded-lg md:rounded-xl overflow-hidden shadow-md md:shadow-lg group hover:-translate-y-2 transition-all duration-500 h-full flex flex-col">
                  <div className="aspect-square overflow-hidden relative">
                    {h.badge && (
                      <div className="absolute top-1.5 right-1.5 md:top-4 md:right-4 z-10">
                        <span className="bg-secondary text-white text-[8px] md:text-[10px] font-label-caps px-2 py-0.5 md:px-4 md:py-1.5 rounded-full">{h.badge}</span>
                      </div>
                    )}
                    <img alt={h.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" src={h.img} />
                  </div>
                  <div className="p-2 md:p-8 space-y-1 md:space-y-4 flex-grow flex flex-col">
                    <h3 className="font-headline-sm text-[11px] leading-tight md:text-headline-sm text-primary line-clamp-2">{h.title}</h3>
                    <p className="hidden md:block text-on-surface-variant text-sm">{h.desc}</p>
                    <div className="pt-1 md:pt-4 mt-auto flex items-center justify-between gap-1">
                      <span className="font-headline-sm text-primary text-[11px] md:text-xl font-semibold">{h.price}</span>
                      <button className="bg-primary text-white font-label-caps text-[9px] px-2 py-1 md:text-sm md:px-6 md:py-3 rounded-full hover:bg-on-primary-fixed-variant transition-colors">Add</button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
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
