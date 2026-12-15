import { useState } from 'react';
import { LuMail, LuLinkedin, LuGithub, LuMapPin, LuCar, LuSend, LuCheck } from 'react-icons/lu';
import './Contact.css';

const LINKS = [
  { icon: LuMail,     label: 'Email',        value: 'mambouenidreyves@gmail.com', href: 'mailto:mambouenidreyves@gmail.com', color: '#EA4335' },
  { icon: LuLinkedin, label: 'LinkedIn',     value: 'linkedin.com/in/dreyves-doukanda', href: 'https://linkedin.com/in/dreyves-doukanda', color: '#0A66C2' },
  { icon: LuGithub,   label: 'GitHub',       value: 'github.com/Dreyves-coder', href: 'https://github.com/Dreyves-coder', color: 'var(--text)' },
  { icon: LuMapPin,   label: 'Localisation', value: 'Nantes · Mobilité France', href: null, color: '#EF4444' },
  { icon: LuCar,      label: 'Mobilité',     value: 'Permis B + véhicule', href: null, color: '#06B6D4' },
];

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Contact portfolio – ${form.name}`);
    const body = encodeURIComponent(`Bonjour Dreyves,\n\n${form.message}\n\nCordialement,\n${form.name}\n${form.email}`);
    window.open(`mailto:mambouenidreyves@gmail.com?subject=${subject}&body=${body}`);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <section id="contact">
      <div className="container">
        <div className="section-head reveal">
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">Travaillons ensemble</h2>
          <p className="section-sub">Stage ou alternance · Disponible immédiatement · Mobilité France</p>
        </div>

        <div className="contact-layout">
          <div className="contact-info reveal">
            <p className="contact-intro">
              Vous recherchez un développeur Full Stack en stage ou en alternance ? Je suis disponible
              immédiatement et mobile partout en France. N'hésitez pas à me contacter.
            </p>
            <ul className="contact-links">
              {LINKS.map(({ icon: Icon, label, value, href, color }) => (
                <li key={label} className="contact-item">
                  <span className="icon-box" style={{ '--icon-color': color }}><Icon size={18} /></span>
                  <div>
                    <p className="contact-label">{label}</p>
                    {href
                      ? <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer" className="contact-value">{value}</a>
                      : <p className="contact-value">{value}</p>}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <form className="card contact-form reveal" onSubmit={handleSubmit}>
            <h3>Envoyer un message</h3>
            <div className="form-group">
              <label htmlFor="cf-name">Nom</label>
              <input id="cf-name" type="text" placeholder="Votre nom" value={form.name}
                onChange={e => setForm({ ...form, name: e.target.value })} required />
            </div>
            <div className="form-group">
              <label htmlFor="cf-email">Email</label>
              <input id="cf-email" type="email" placeholder="vous@entreprise.com" value={form.email}
                onChange={e => setForm({ ...form, email: e.target.value })} required />
            </div>
            <div className="form-group">
              <label htmlFor="cf-message">Message</label>
              <textarea id="cf-message" placeholder="Votre message" rows={5} value={form.message}
                onChange={e => setForm({ ...form, message: e.target.value })} required />
            </div>
            <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
              {sent ? <><LuCheck size={16} /> Message prêt à l'envoi</> : <><LuSend size={16} /> Envoyer le message</>}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
