"use client";

import { useEffect, useMemo, useState } from "react";

const services = [
  { id: "manucure", name: "Manucure signature", duration: 45, price: 35, description: "Soin des mains & vernis impeccable" },
  { id: "semi", name: "Vernis semi-permanent", duration: 60, price: 45, description: "Tenue brillante jusqu'à 3 semaines" },
  { id: "pedicure", name: "Pédicure douceur", duration: 60, price: 50, description: "Un vrai moment de légèreté" },
  { id: "complete", name: "Mains & pieds", duration: 105, price: 80, description: "Le rituel complet" }
];

type Booking = { service: string; date: string; time: string; name: string; email: string; phone: string; status: "En attente" | "Confirmé" };
const slots = ["09:30", "10:45", "12:00", "14:00", "15:15", "16:30", "17:45"];
const paypalLink = process.env.NEXT_PUBLIC_PAYPAL_LINK || "https://www.paypal.com/paypalme/votrecompte/15EUR";

function frenchDate(value: string) {
  return new Intl.DateTimeFormat("fr-FR", { weekday: "long", day: "numeric", month: "long" }).format(new Date(`${value}T12:00:00`));
}

export default function Home() {
  const [step, setStep] = useState(1);
  const [serviceId, setServiceId] = useState("semi");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "" });
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [showAdmin, setShowAdmin] = useState(false);
  const [sent, setSent] = useState(false);
  const service = services.find((item) => item.id === serviceId)!;

  useEffect(() => {
    const saved = localStorage.getItem("studio-eclat-bookings");
    if (saved) setBookings(JSON.parse(saved));
    const today = new Date();
    today.setDate(today.getDate() + 1);
    setDate(today.toISOString().slice(0, 10));
  }, []);

  function isTaken(candidate: string) { return bookings.some((booking) => booking.date === date && booking.time === candidate); }
  function reserve() {
    const next = [...bookings, { service: service.name, date, time, ...form, status: "En attente" as const }];
    setBookings(next); localStorage.setItem("studio-eclat-bookings", JSON.stringify(next)); setStep(4);
  }
  function confirmDemo() {
    const next = bookings.map((booking, index) => index === bookings.length - 1 ? { ...booking, status: "Confirmé" as const } : booking);
    setBookings(next); localStorage.setItem("studio-eclat-bookings", JSON.stringify(next)); setSent(true);
  }
  const dates = useMemo(() => Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() + i + 1); return d.toISOString().slice(0, 10); }), []);

  return <main>
    <nav><a className="brand" href="#top">studio <i>éclat</i></a><button className="admin-link" onClick={() => setShowAdmin(!showAdmin)}>{showAdmin ? "Réservation" : "Mon planning"}</button></nav>
    {showAdmin ? <section className="admin"><p className="eyebrow">ESPACE PROFESSIONNEL</p><h1>Votre planning</h1><p className="muted">Les rendez-vous en attente ne sont validés qu’après l’acompte.</p><div className="booking-list">{bookings.length ? bookings.map((booking, index) => <article className="booking" key={`${booking.email}-${index}`}><div><strong>{booking.time} · {booking.name}</strong><span>{booking.service} — {frenchDate(booking.date)}</span><small>{booking.email} · {booking.phone}</small></div><b className={booking.status === "Confirmé" ? "confirmed" : "pending"}>{booking.status}</b></article>) : <div className="empty">Votre planning est prêt. Les prochaines réservations apparaîtront ici.</div>}</div></section> : <>
      <header id="top"><div><p className="eyebrow">VOTRE MOMENT BEAUTÉ</p><h1>Des mains soignées,<br /><em>un esprit léger.</em></h1><p>Réservez votre soin en ligne. Votre créneau est confirmé après un acompte de 15 €.</p><a className="scroll" href="#booking">Prendre rendez-vous ↓</a></div><div className="hero-card"><span>✦</span><p>Une parenthèse<br />rien que pour vous.</p></div></header>
      <section id="booking" className="booking-panel"><div className="steps"><span className={step >= 1 ? "active" : ""}>1. Soin</span><span className={step >= 2 ? "active" : ""}>2. Créneau</span><span className={step >= 3 ? "active" : ""}>3. Vos coordonnées</span><span className={step >= 4 ? "active" : ""}>4. Acompte</span></div>
        {step === 1 && <div><p className="eyebrow">CHOISISSEZ VOTRE SOIN</p><h2>De quoi avez-vous envie ?</h2><div className="service-grid">{services.map((item) => <button className={`service ${serviceId === item.id ? "selected" : ""}`} key={item.id} onClick={() => setServiceId(item.id)}><strong>{item.name}</strong><span>{item.description}</span><small>{item.duration} min · {item.price} €</small></button>)}</div><button className="primary" onClick={() => setStep(2)}>Choisir un créneau</button></div>}
        {step === 2 && <div><p className="eyebrow">CHOISISSEZ LA DATE ET L’HEURE</p><h2>Quand souhaitez-vous venir ?</h2><div className="date-grid">{dates.map((item) => <button key={item} onClick={() => setDate(item)} className={date === item ? "date selected" : "date"}><b>{new Intl.DateTimeFormat("fr-FR", { weekday: "short" }).format(new Date(`${item}T12:00:00`))}</b><span>{new Date(`${item}T12:00:00`).getDate()}</span></button>)}</div><div className="time-grid">{slots.map((item) => <button disabled={isTaken(item)} key={item} onClick={() => setTime(item)} className={time === item ? "selected" : ""}>{isTaken(item) ? "Indisponible" : item}</button>)}</div><div className="actions"><button className="back" onClick={() => setStep(1)}>Retour</button><button className="primary" disabled={!time} onClick={() => setStep(3)}>Continuer</button></div></div>}
        {step === 3 && <div><p className="eyebrow">PRESQUE TERMINÉ</p><h2>Vos coordonnées</h2><div className="summary"><b>{service.name}</b><span>{frenchDate(date)} à {time} · {service.duration} min</span></div><div className="form"><label>Nom et prénom<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Votre nom" /></label><label>Adresse e-mail<input required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="vous@exemple.fr" /></label><label>Téléphone<input required value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="06 00 00 00 00" /></label></div><div className="actions"><button className="back" onClick={() => setStep(2)}>Retour</button><button className="primary" disabled={!form.name || !form.email || !form.phone} onClick={reserve}>Passer au paiement</button></div></div>}
        {step === 4 && <div className="payment"><div className="payment-icon">✓</div><p className="eyebrow">CRÉNEAU MIS DE CÔTÉ</p><h2>Plus qu’une étape.</h2><p>Réglez l’acompte de <strong>15 €</strong> via PayPal pour confirmer votre rendez-vous. Vous recevrez votre confirmation dès réception du paiement.</p><a className="paypal" href={paypalLink} target="_blank" rel="noreferrer">Payer 15 € avec PayPal</a><button className="demo" onClick={confirmDemo}>J’ai effectué le paiement</button>{sent && <div className="success">Votre rendez-vous est confirmé. Un e-mail de confirmation a été préparé pour {form.email}.</div>}<small>Solde à régler sur place : {service.price - 15} €</small></div>}
      </section>
    </>}
    <footer>Studio Éclat · Soins des mains et des pieds · Sur rendez-vous</footer>
  </main>;
}
