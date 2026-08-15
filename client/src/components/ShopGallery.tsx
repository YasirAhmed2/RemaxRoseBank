/**
 * Precision Workshop style reminder: Treat shop photography as a documented workspace, using
 * calibrated frames and gallery labels rather than generic retail tiles.
 */
import { ImagePlus } from "lucide-react";
import { motion } from "framer-motion";

const gallerySlots = [
  { number: "01", label: "Storefront", description: "Exterior / mall-facing view", className: "gallery-slot--large" },
  { number: "02", label: "Repair bench", description: "Craft / diagnostic detail", className: "gallery-slot--tall" },
  { number: "03", label: "Accessory wall", description: "Products / interior detail", className: "gallery-slot--wide" },
];

export default function ShopGallery() {
  return (
    <section id="gallery" className="gallery-section section-light relative overflow-hidden py-24 md:py-32">
      <div className="section-number section-number--right">03</div>
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.22 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] }}
          className="grid gap-7 lg:grid-cols-[1fr_.8fr] lg:items-end"
        >
          <div>
            <div className="eyebrow"><span /> The shop, in focus</div>
            <h2 className="section-title mt-6">Your space,<br /><em>framed properly.</em></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">A dedicated editorial gallery ready for your own shop photography. Each frame is clearly marked so you can replace it with a real image when it is available.</p>
        </motion.div>

        <div className="gallery-grid mt-14">
          {gallerySlots.map((slot, index) => (
            <motion.article
              key={slot.number}
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{ duration: 0.52, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] }}
              className={`gallery-slot ${slot.className}`}
            >
              <div className="gallery-placeholder" aria-label={`${slot.label} image placeholder`}>
                <div className="gallery-placeholder-grid" />
                <div className="gallery-placeholder-device gallery-placeholder-device--one" />
                <div className="gallery-placeholder-device gallery-placeholder-device--two" />
                <div className="gallery-placeholder-glow" />
                <div className="gallery-upload-note"><ImagePlus className="h-4 w-4" /> Replace with shop image</div>
              </div>
              <div className="gallery-caption">
                <span>{slot.number} / {slot.label}</span>
                <p>{slot.description}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
