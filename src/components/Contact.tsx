import { Phone, MapPin, MessageCircle } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="contact section-padding">
      <div className="container">
        <div className="contact-wrapper glass-card">
          <div className="contact-info">
            <h2 className="section-title">Visit Farouji</h2>
            <p className="contact-intro">Available for dine-in, takeout, and fast delivery across the city.</p>
            
            <div className="contact-details">
              <div className="contact-item">
                <div className="contact-icon">
                  <Phone size={24} className="text-yellow" />
                </div>
                <div>
                  <h4 className="contact-label">Call for Delivery</h4>
                  <p>0661 151 769 (Main WhatsApp)</p>
                  <p>0700 786 679 (Darb Ghallef)</p>
                  <p>0668 985 799 (Ain Sebaa)</p>
                  <p>0782 813 725 (Darb Sultan)</p>
                </div>
              </div>
              
              <div className="contact-item">
                <div className="contact-icon">
                  <MapPin size={24} className="text-yellow" />
                </div>
                <div>
                  <h4 className="contact-label">Locations</h4>
                  <p>Darb Ghallef, Casablanca</p>
                  <p>Ain Sebaa, Casablanca</p>
                  <p>Darb Sultan, Casablanca</p>
                </div>
              </div>
            </div>

            <a href="https://wa.me/212661151769" target="_blank" rel="noreferrer" className="btn btn-primary whatsapp-btn">
              <MessageCircle size={20} /> Order via WhatsApp
            </a>
          </div>
          
          <div className="contact-map">
            {/* Generic Map iframe placeholder pointing to Casablanca */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d106376.56000720496!2d-7.66939316413247!3d33.573110480000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xda7cd4778aa113b%3A0xb06c1d84f310fd3!2sCasablanca%2C%20Morocco!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              title="Farouji Locations Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
