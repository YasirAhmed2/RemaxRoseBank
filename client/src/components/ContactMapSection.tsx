/**
 * Precision Workshop style reminder: The contact and location module should feel like a precise
 * handoff point — clear contact routes, a map, and a visible temporary-state label until final details arrive.
 */
import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone, RotateCcw } from "lucide-react";
import { motion } from "framer-motion";
import { toast } from "sonner";

const temporaryLocation = { lat: -26.1460, lng: 28.0410 };
const mapUrl = `https://www.google.com/maps/search/?api=1&query=${temporaryLocation.lat},${temporaryLocation.lng}`;
const mapEmbedUrl = `https://www.google.com/maps?q=${temporaryLocation.lat},${temporaryLocation.lng}&z=15&output=embed`;

export default function ContactMapSection() {
  return (
    <section id="contact" className="contact-section section-light relative overflow-hidden py-24 md:py-32">
      <div className="section-number">04</div>
      <div className="mx-auto max-w-[1440px] px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] as [number, number, number, number] }}
          className="grid gap-7 lg:grid-cols-[1fr_.8fr] lg:items-end"
        >
          <div>
            <div className="eyebrow"><span /> Contact + location</div>
            <h2 className="section-title mt-6">One shop.<br /><em>Every clear route.</em></h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-muted-foreground">Use the temporary map to preview the location experience. Replace the pin and the contact labels below with your exact shop details whenever you are ready.</p>
        </motion.div>

        <div className="contact-layout mt-14">
          <div className="contact-panel">
            <div className="contact-panel-header"><span>CONTACT ROUTES</span><span>STATUS / PLACEHOLDER</span></div>
            <div className="contact-list">
              <div className="contact-row"><Phone /><div><span>Call the shop</span><strong>Add phone number</strong></div><button onClick={() => toast("Replace this placeholder with the shop's public telephone number.")} aria-label="Add shop telephone number"><ArrowUpRight /></button></div>
              <div className="contact-row"><MessageCircle /><div><span>Message on WhatsApp</span><strong>Add WhatsApp number</strong></div><button onClick={() => toast("Replace this placeholder with a WhatsApp link or number.")} aria-label="Add shop WhatsApp number"><ArrowUpRight /></button></div>
              <div className="contact-row"><Mail /><div><span>Email the team</span><strong>Add email address</strong></div><button onClick={() => toast("Replace this placeholder with the shop's public email address.")} aria-label="Add shop email"><ArrowUpRight /></button></div>
              <div className="contact-row"><MapPin /><div><span>Visit in person</span><strong>Rosebank Mall · Johannesburg</strong></div><a href={mapUrl} target="_blank" rel="noreferrer" aria-label="Open temporary map location"><ArrowUpRight /></a></div>
            </div>
            <div className="contact-temporary"><RotateCcw className="h-3.5 w-3.5" /> Temporary details — replace with final shop information</div>
          </div>
          <div className="map-card">
            <iframe
              title="Temporary shop location map"
              src={mapEmbedUrl}
              className="contact-map"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="map-overlay-label"><MapPin className="h-4 w-4" /><div><strong>Temporary map pin</strong><span>Replace with exact shop entrance</span></div></div>
            <a href={mapUrl} target="_blank" rel="noreferrer" className="map-open-link">Open in Google Maps <ArrowUpRight className="h-4 w-4" /></a>
          </div>
        </div>
      </div>
    </section>
  );
}
