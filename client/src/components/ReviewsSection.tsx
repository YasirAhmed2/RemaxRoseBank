/**
 * Precision Workshop style reminder: Client feedback is handled with trust and restraint.
 * Never fabricate reviews; keep empty review slots visibly ready for verified content.
 */
import { ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

const reviewSlots = ["01", "02", "03"];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="reviews-section relative overflow-hidden bg-[#18191b] py-24 text-white md:py-32">
      <div className="reviews-grid-backdrop absolute inset-0" />
      <div className="relative mx-auto max-w-[1440px] px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[.78fr_1.22fr] lg:gap-24">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] }}
          >
            <div className="eyebrow eyebrow--light"><span /> Client feedback ledger</div>
            <h2 className="section-title section-title--light mt-6">Trust is<br /><em>earned in store.</em></h2>
            <p className="mt-7 max-w-md text-sm leading-7 text-white/65">This area is ready for real, permissioned customer reviews. No testimonials are displayed until authentic feedback is supplied.</p>
            <div className="reviews-verified-note mt-9"><ShieldCheck className="h-4 w-4 text-[#f58289]" /> Verified-content only</div>
          </motion.div>
          <div className="reviews-ledger">
            {reviewSlots.map((slot, index) => (
              <motion.article
                key={slot}
                initial={{ opacity: 0, x: 18 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.48, delay: index * 0.08, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] }}
                className="review-slot"
              >
                <div className="flex items-start justify-between"><span>REVIEW / {slot}</span><span className="review-slot-status">Awaiting verified feedback</span></div>
                <p>“Your customer’s authentic review will appear here.”</p>
                <div className="review-slot-footer"><span>Client name / initials</span><span>Rating / source</span></div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
