"use client";

import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BadgeCheck, CalendarDays,
  CarFront, Check, ChevronDown, Clock3, Compass, Headphones, MapPin,
  Menu, MessageCircle, Navigation, Plane, Search, ShieldCheck, Sparkles,
  Star, Users, X, Zap
} from "lucide-react";

const destinations = [
  { city: "Ooty", region: "Tamil Nadu", distance: "85 km", time: "3 hrs", type: "Hill escape", image: "https://images.unsplash.com/photo-1566837497312-7be4f6f3c5c5?auto=format&fit=crop&w=1000&q=85", tag: "Most loved" },
  { city: "Munnar", region: "Kerala", distance: "160 km", time: "5 hrs", type: "Hill escape", image: "https://images.unsplash.com/photo-1562649843-6c7f7b4a2c4d?auto=format&fit=crop&w=1000&q=85", tag: "Scenic route" },
  { city: "Kochi", region: "Kerala", distance: "190 km", time: "5 hrs", type: "City & airport", image: "https://images.unsplash.com/photo-1590123732197-e7079d8ebab3?auto=format&fit=crop&w=1000&q=85", tag: "Popular" },
  { city: "Bengaluru", region: "Karnataka", distance: "240 km", time: "6 hrs", type: "City & airport", image: "https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=1000&q=85", tag: "Business trip" },
  { city: "Kodaikanal", region: "Tamil Nadu", distance: "175 km", time: "5 hrs", type: "Hill escape", image: "https://images.unsplash.com/photo-1581791534721-e599c9b4b0a2?auto=format&fit=crop&w=1000&q=85", tag: "Weekend pick" },
  { city: "Chennai", region: "Tamil Nadu", distance: "500 km", time: "8 hrs", type: "City & airport", image: "https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1000&q=85", tag: "Long distance" },
];

const fleet = [
  { name: "Economy Sedan", seats: "4 seats", detail: "Comfortable everyday rides", price: "Best value", icon: "01" },
  { name: "Premium Sedan", seats: "4 seats", detail: "Extra comfort for long journeys", price: "Premium comfort", icon: "02" },
  { name: "SUV / Ertiga", seats: "6–7 seats", detail: "Room for family and luggage", price: "Family favourite", icon: "03" },
  { name: "Tempo Traveller", seats: "12–17 seats", detail: "Group trips made easy", price: "Group travel", icon: "04" },
];

const wa = "https://wa.me/919788289050";

export default function Home() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filter, setFilter] = useState("All trips");
  const [query, setQuery] = useState("");
  const [trip, setTrip] = useState({ from: "Coimbatore", to: "", date: "", passengers: "2 passengers", tripType: "One way" });
  const [assistant, setAssistant] = useState("");
  const [assistantSent, setAssistantSent] = useState(false);

  const filtered = useMemo(() => destinations.filter((d) =>
    (filter === "All trips" || d.type === filter) &&
    (d.city + " " + d.region).toLowerCase().includes(query.toLowerCase())
  ), [filter, query]);

  const bookingUrl = (to = trip.to) => {
    const message = `Hello YAA Travels! I'd like to enquire about a taxi.\nPickup: ${trip.from}\nDestination: ${to || "Please suggest"}\nDate: ${trip.date || "Flexible"}\nPassengers: ${trip.passengers}\nTrip: ${trip.tripType}\nPlease share availability and fare.`;
    return `${wa}?text=${encodeURIComponent(message)}`;
  };

  const askConcierge = () => {
    const message = `Hello YAA Travels! Please help plan my trip: ${assistant}. Please suggest a suitable vehicle, route and quote.`;
    window.open(`${wa}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer");
    setAssistantSent(true);
  };

  return (
    <main className="yaa-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="site-nav">
        <a href="#home" className="brand"><span className="brand-mark"><CarFront size={23}/></span><span><b>YAA<span>TRAVELS</span></b><small>GO BEYOND THE ORDINARY</small></span></a>
        <nav className={mobileOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#services" onClick={() => setMobileOpen(false)}>Services</a><a href="#fleet" onClick={() => setMobileOpen(false)}>Our fleet</a><a href="#destinations" onClick={() => setMobileOpen(false)}>Destinations</a><a href="#why" onClick={() => setMobileOpen(false)}>Why YAA</a>
          <a className="mobile-call" href="tel:+919788289050">Call +91 97882 89050</a>
        </nav>
        <div className="nav-actions"><a className="nav-phone" href="tel:+919788289050">+91 97882 89050</a><a className="btn btn-small btn-primary" href={bookingUrl()} target="_blank" rel="noreferrer">Book a ride <ArrowUpRight size={16}/></a></div>
        <button className="menu-toggle" aria-label="Toggle navigation" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="live-dot"/> COIMBATORE · TAMIL NADU · SOUTH INDIA</div>
          <h1>Your journey.<br/><em>Our priority.</em></h1>
          <p className="hero-lede">Thoughtful journeys, dependable drivers and the freedom to explore South India at your own pace.</p>
          <div className="hero-actions"><a href="#booking" className="btn btn-primary btn-large">Plan your journey <ArrowUpRight size={18}/></a><a href="#destinations" className="text-link">Explore destinations <ArrowDownRight size={17}/></a></div>
          <div className="trust-row"><div className="avatar-stack"><span>Y</span><span>A</span><span>A</span><span>+</span></div><div><div className="stars"><Star/><Star/><Star/><Star/><Star/></div><small>Your local travel partner, every mile of the way</small></div></div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo"><div className="photo-shade"/><div className="photo-caption"><span>THE ROAD IS YOURS</span><b>Find your kind of getaway.</b></div></div>
          <div className="floating-note note-top"><span className="note-icon"><ShieldCheck size={19}/></span><span><b>Travel with confidence</b><small>Reliable local support</small></span><BadgeCheck className="note-check"/></div>
          <div className="floating-note note-bottom"><span className="route-icon"><Navigation size={18}/></span><span><b>Coimbatore & beyond</b><small>TN · KL · KA routes</small></span></div>
          <div className="hero-orbit">YAA · TRAVEL WELL · YAA · TRAVEL WELL ·</div>
        </div>
      </section>

      <section className="booking-wrap" id="booking">
        <div className="booking-heading"><div><span className="section-kicker">LET'S GET YOU THERE</span><h2>Where to next?</h2></div><span className="booking-secure"><ShieldCheck size={15}/> No booking fees</span></div>
        <div className="booking-grid">
          <label className="booking-field"><span> PICKUP LOCATION</span><div><MapPin size={18}/><input value={trip.from} onChange={e=>setTrip({...trip,from:e.target.value})} aria-label="Pickup location"/></div></label>
          <label className="booking-field"><span>YOUR DESTINATION</span><div><Navigation size={18}/><input placeholder="Where are you headed?" value={trip.to} onChange={e=>setTrip({...trip,to:e.target.value})} aria-label="Destination"/></div></label>
          <label className="booking-field"><span>TRAVEL DATE</span><div><CalendarDays size={18}/><input type="date" value={trip.date} onChange={e=>setTrip({...trip,date:e.target.value})} aria-label="Travel date"/></div></label>
          <label className="booking-field"><span>PASSENGERS</span><div><Users size={18}/><select value={trip.passengers} onChange={e=>setTrip({...trip,passengers:e.target.value})}><option>1 passenger</option><option>2 passengers</option><option>3 passengers</option><option>4 passengers</option><option>5–7 passengers</option><option>8+ passengers</option></select><ChevronDown size={15}/></div></label>
          <button className="btn btn-primary booking-submit" onClick={()=>window.open(bookingUrl(),"_blank","noopener,noreferrer")}>Find my ride <ArrowUpRight size={18}/></button>
        </div>
        <div className="trip-type"><span>TRIP TYPE</span>{["One way","Round trip","Airport transfer"].map(t=><button key={t} className={trip.tripType===t?"trip-chip active":"trip-chip"} onClick={()=>setTrip({...trip,tripType:t})}>{trip.tripType===t&&<Check size={13}/ >}{t}</button>)}</div>
      </section>

      <section className="stats-strip" id="why"><div><strong>24<span>/7</span></strong><small>Booking assistance</small></div><i/><div><strong>3</strong><small>States connected</small></div><i/><div><strong>4</strong><small>Vehicle categories</small></div><i/><div><strong>1:1</strong><small>Personal trip support</small></div></section>

      <section className="section-block" id="destinations">
        <div className="section-top"><div><span className="section-kicker">A LITTLE INSPIRATION</span><h2>Go where you <em>feel alive.</em></h2><p>From misty hill stations to buzzing cities, your next story starts here.</p></div><a href={bookingUrl("I'd like destination suggestions")} target="_blank" rel="noreferrer" className="text-link">Plan a custom trip <ArrowUpRight size={17}/></a></div>
        <div className="destination-tools"><div className="search-box"><Search size={17}/><input placeholder="Search destinations..." value={query} onChange={e=>setQuery(e.target.value)}/></div><div className="filter-chips">{["All trips","Hill escape","City & airport"].map(f=><button key={f} className={filter===f?"filter-chip selected":"filter-chip"} onClick={()=>setFilter(f)}>{f}</button>)}</div></div>
        <div className="destination-grid">{filtered.map((d,i)=><motion.article className="destination-card" key={d.city} initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.45,delay:i*.07}}><div className="destination-image" style={{backgroundImage:`url("${d.image}")`}}><span className="destination-tag">{d.tag}</span><span className="destination-distance">{d.distance} from Coimbatore</span></div><div className="destination-info"><div><small>{d.region.toUpperCase()} · {d.type.toUpperCase()}</small><h3>{d.city}</h3></div><a href={bookingUrl(d.city)} target="_blank" rel="noreferrer" aria-label={`Enquire about ${d.city}`}><ArrowUpRight size={19}/></a></div><div className="destination-meta"><span><Clock3 size={14}/>{d.time} approx.</span><span>Custom pickup available</span></div></motion.article>)}</div>
        {filtered.length===0&&<div className="empty-state">No destinations match that search. Try another place.</div>}
      </section>

      <section className="fleet-section" id="fleet"><div className="section-top"><div><span className="section-kicker">THE RIGHT RIDE FOR EVERY ROAD</span><h2>Meet your <em>travel companion.</em></h2><p>Choose the space and comfort that suit your journey.</p></div><a href={bookingUrl("Please recommend a vehicle")} target="_blank" rel="noreferrer" className="text-link">Help me choose <ArrowUpRight size={17}/></a></div><div className="fleet-grid">{fleet.map((v,i)=><motion.div className="fleet-card glass-card" key={v.name} whileHover={{y:-7}} transition={{type:"spring",stiffness:250}}><div className="fleet-number">{v.icon}</div><div className="fleet-illustration"><CarFront size={42}/></div><span className="fleet-price">{v.price}</span><h3>{v.name}</h3><p>{v.detail}</p><div className="fleet-foot"><span><Users size={14}/>{v.seats}</span><a href={bookingUrl(v.name)} target="_blank" rel="noreferrer">Enquire <ArrowUpRight size={15}/></a></div></motion.div>)}</div></section>

      <section className="concierge-section" id="services"><div className="concierge-copy"><span className="section-kicker">YOUR TRIP, YOUR WAY</span><h2>Not sure where<br/>to <em>begin?</em></h2><p>Tell us what you're imagining. Our travel team can help shape the route, pick a vehicle and work out the details with you.</p><div className="concierge-points"><span><Check size={15}/> Route suggestions</span><span><Check size={15}/> Vehicle recommendations</span><span><Check size={15}/> Personalised quote via WhatsApp</span></div></div><div className="concierge-panel glass-card"><div className="concierge-head"><span className="sparkle-icon"><Sparkles size={18}/></span><div><b>YAA Trip Concierge</b><small>Tell us a little about your plans</small></div><span className="online-pill"><i/> ONLINE</span></div><div className="concierge-message"><span className="concierge-avatar"><Sparkles size={16}/></span><p>Hi there! 👋 Where are you dreaming of going? Share your plan and our team will help you find the right ride.</p></div><div className="suggestions">{["A weekend in the hills","Airport pickup","Family road trip"].map(s=><button key={s} onClick={()=>setAssistant(s)}>{s}</button>)}</div><textarea value={assistant} onChange={e=>{setAssistant(e.target.value);setAssistantSent(false)}} placeholder="E.g. 4 people, Coimbatore to Ooty this weekend..."/><button className="btn btn-primary concierge-send" disabled={!assistant.trim()} onClick={askConcierge}>Send trip brief <ArrowUpRight size={17}/></button><small className="concierge-disclaimer">{assistantSent?"Your trip brief is ready in WhatsApp.":"Opens WhatsApp to connect you with our travel team."}</small></div></section>

      <section className="promise-section"><div className="promise-intro"><span className="section-kicker">THE YAA DIFFERENCE</span><h2>Good journeys<br/>start with <em>good people.</em></h2></div><div className="promise-grid"><div><span><ShieldCheck/></span><h3>Travel with peace of mind</h3><p>Clear communication and dependable support from enquiry to drop-off.</p></div><div><span><Compass/></span><h3>Local route knowledge</h3><p>Thoughtful travel planning across Tamil Nadu, Kerala and Karnataka.</p></div><div><span><Headphones/></span><h3>A real person to help</h3><p>Speak directly with our team for booking help and trip coordination.</p></div><div><span><Zap/></span><h3>Simple booking</h3><p>Share your details on WhatsApp and get your journey moving.</p></div></div></section>

      <section className="final-cta"><div className="cta-glow"/><span className="section-kicker">YOUR NEXT JOURNEY STARTS HERE</span><h2>Let's make the miles<br/><em>worth remembering.</em></h2><p>One message is all it takes to start planning.</p><div><a className="btn btn-primary btn-large" href={bookingUrl()} target="_blank" rel="noreferrer"><MessageCircle size={18}/> Talk to our team <ArrowUpRight size={17}/></a><a className="cta-phone" href="tel:+919788289050">+91 97882 89050</a></div></section>

      <footer className="footer"><a href="#home" className="brand"><span className="brand-mark"><CarFront size={22}/></span><span><b>YAA<span>TRAVELS</span></b><small>GO BEYOND THE ORDINARY</small></span></a><p>Thoughtful journeys across South India.</p><div><a href="#services">Services</a><a href="#fleet">Fleet</a><a href="#destinations">Destinations</a><a href="tel:+919788289050">Contact</a></div><small>© {new Date().getFullYear()} YAA Travels. All rights reserved.</small></footer>
    </main>
  );
}
