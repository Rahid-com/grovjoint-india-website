
import {Shell,PageHero} from '@/components/Site';
import {MapPin,Phone,Printer,Mail,Globe} from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Grooved Fittings Supplier in Tamil Nadu',
  description:
    'Contact Grovjoint India for grooved fittings, grooved couplings and ductile iron pipe fittings in Tamil Nadu and across India. Request product details or a quotation.',
  alternates: { canonical: 'https://grovejointindia.com/contact' },
};

export default function Contact(){
  const map='https://www.google.com/maps?q=8.773072,78.040936&z=17&output=embed';

  return (
    <Shell>
      <PageHero
        eyebrow="Contact Grovjoint India"
        title="Grooved Fittings Supplier in Tamil Nadu"
        copy="Reach our team for product information, technical queries, quotations and project enquiries."
      />

      <section className="section">
        <div className="container contact-grid">
          <div className="contact-card">
            <div className="eyebrow">Grovjoint India Pipe Fittings</div>
            <h2 style={{fontSize:30}}>Get in touch</h2>

            <div className="contact-line">
              <MapPin/>
              <span>1st Floor, 4/28 E-2, K.M.A Warehousing Complex, Harbour Bye Pass Road,Tuticorin – 628006, Tamil Nadu, India.</span>
            </div>

            <div className="contact-line">
              <Phone/>
              <span>Telephone: <a href="tel:+914612900568">0461-2900568</a></span>
            </div>

            <div className="contact-line">
              <Printer/>
              <span>Fax: 0461-2900568</span>
            </div>

            <div className="contact-line">
              <Mail/>
              <span><a href="mailto:info@grovejointindia.com">info@grovejointindia.com</a></span>
            </div>

            <div className="contact-line">
              <Globe/>
              <span>www.grovejointindia.com</span>
            </div>

            <a
              className="button"
              style={{display:'inline-flex',marginTop:18}}
              href="https://www.google.com/maps/dir/?api=1&destination=8.773072,78.040936"
              target="_blank"
              rel="noreferrer"
            >
              Get directions
            </a>
          </div>

          <div style={{border:'1px solid var(--line)',minHeight:490}}>
            <iframe
              className="map-frame"
              src={map}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Grovjoint India location on Google Maps"
            />
          </div>
        </div>
      </section>
    </Shell>
  );
}
