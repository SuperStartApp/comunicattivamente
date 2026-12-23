import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ShoppingBasket, Users, ShieldCheck, Smartphone, ArrowLeft, ArrowRight, MessageCircle, Mail, Phone, Layers, ClipboardCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "SuPeR Business Orders | Gestionale ordini B2B e raccolta ordini agenti",
  description: "Software ordini B2B per grossisti, distributori, produttori e reti commerciali: catalogo digitale, listini personalizzati, portale clienti e gestione agenti. Richiedi una demo.",
  alternates: { canonical: "/business-orders" },
  openGraph: {
    title: "SuPeR Business Orders — Meno messaggi. Meno errori. Più ordini.",
    description: "Il portale ordini B2B che collega aziende, agenti e clienti professionali.",
    url: "/business-orders",
    images: [{ url: "/business-orders.webp.png", width: 1672, height: 941, alt: "Visual illustrativo di SuPeR Business Orders" }],
  },
};

const customer = [
  { icon: Layers, name: "Catalogo digitale B2B", title: "Il prodotto giusto, più facilmente.", text: "Consulta prodotti e marchi, cerca e filtra il catalogo, salva i preferiti e ritrova gli articoli da riordinare." },
  { icon: ShieldCheck, name: "Listini personalizzati", title: "A ogni cliente, le sue condizioni.", text: "Prezzi, listini e sconti dedicati: il cliente consulta le condizioni commerciali riservate al proprio account." },
  { icon: ShoppingBasket, name: "Portale ordini", title: "Ordina quando ne hai bisogno.", text: "Componi l’ordine da smartphone o computer, verifica le quantità e consulta lo storico degli ordini inviati." },
];
const sales = [
  { icon: Users, name: "Agenti e rete vendita", title: "Il cliente al centro della visita.", text: "L’agente consulta il catalogo, lavora con i clienti assegnati e raccoglie gli ordini applicando le condizioni previste." },
  { icon: ClipboardCheck, name: "Gestione ordini", title: "Un flusso condiviso.", text: "L’azienda ritrova gli ordini ricevuti in un unico ambiente, consulta lo storico e organizza il lavoro commerciale." },
  { icon: ShieldCheck, name: "Business Studio", title: "Le persone giuste, le informazioni giuste.", text: "Organizza il catalogo, i clienti, gli agenti, i listini e i permessi di accesso; gestisci importazioni ed esportazioni dei dati." },
];
function Visual({src,alt,hero=false}:{src:string;alt:string;hero?:boolean}) {
  return <figure className="il-visual"><Image src={src} alt={alt} width={1672} height={941} sizes="(max-width: 850px) 100vw, 58vw" priority={hero}/><figcaption>{"Mockup illustrativo dell’applicazione"}</figcaption></figure>;
}
function Feature({item}:{item:typeof customer[number]}) {
  const Icon=item.icon;
  return <article className="il-module"><span className="il-module-icon"><Icon size={23} aria-hidden="true"/></span><div><h3>{item.name}</h3><h4>{item.title}</h4><p>{item.text}</p></div></article>;
}
export default function BusinessOrdersPage(){
  return <>
    <header className="site-header"><div className="wrap nav il-nav"><Link className="brand" href="/">comunic<span>Attivamente.</span></Link><nav aria-label="Navigazione del progetto"><Link href="/#progetti"><ArrowLeft size={15} aria-hidden="true"/> Progetti</Link><a href="#funzioni">Funzioni</a><a href="#settori">A chi si rivolge</a><a href="#demo">Richiedi demo</a></nav></div></header>
    <main className="inlocale-page sbo-page">
      <section className="wrap il-hero"><div className="il-hero-copy"><span className="il-product"><span className="il-brand-mark"><ShoppingBasket size={24} aria-hidden="true"/></span><span>SuPeR <strong>Business Orders</strong></span></span><h1>Meno messaggi.<br/>Meno errori.<br/><em>Più ordini.</em></h1><p>Il gestionale ordini B2B che collega aziende, agenti e clienti professionali. Cataloghi, prezzi riservati e ordini in un unico ambiente, anche da smartphone.</p><div className="actions il-actions"><a className="primary" href="#demo">Richiedi una demo <ArrowRight size={17} aria-hidden="true"/></a><a className="secondary" href="#funzioni">Scopri le funzioni</a></div></div><Visual src="/business-orders.webp.png" alt="Presentazione illustrativa di SuPeR Business Orders" hero/></section>
      <div className="il-principles"><div className="wrap"><span><Layers size={19} aria-hidden="true"/> Cataloghi e listini dedicati</span><span><Users size={19} aria-hidden="true"/> Aziende, agenti e clienti</span><span><Smartphone size={19} aria-hidden="true"/> Web app installabile</span></div></div>
      <section className="wrap section il-intro"><div><h2>Vendere, non rincorrere gli ordini.</h2></div><div><p>Telefonate, messaggi, Excel, prezzi diversi per cliente. Quando gli ordini passano da troppe mani, il tempo si perde nella ricopiatura e nelle verifiche.</p><p>SuPeR Business Orders nasce per semplificare questo passaggio: il cliente ordina, l’agente segue la vendita e l’azienda ritrova le informazioni in un unico ambiente.</p><p className="il-statement">Un ordine deve essere il risultato di una vendita, non l’inizio di un problema organizzativo.</p></div></section>
      <section className="il-soft" id="funzioni"><div className="wrap section">
        <div className="il-section-heading"><h2>Tre protagonisti. Un unico flusso commerciale.</h2><p>Le funzioni essenziali, pensate per il lavoro reale di chi vende e di chi acquista.</p></div>
        <div className="il-feature"><div className="il-feature-heading"><h2>Per chi acquista</h2><p>Il catalogo e i prezzi del proprio fornitore, sempre a disposizione.</p></div><Visual src="/sbo-clienti.webp" alt="Catalogo digitale B2B e carrello illustrati su smartphone e tablet"/><div className="il-module-list">{customer.map(item=><Feature key={item.name} item={item}/>)}</div></div>
        <div className="il-feature il-feature-reverse"><div className="il-feature-heading"><h2>Per chi vende e organizza</h2><p>La rete commerciale e il lavoro d’ufficio, nello stesso ambiente.</p></div><Visual src="/sbo-rete-vendita.webp" alt="Gestione ordini e clienti illustrata su laptop e smartphone"/><div className="il-module-list">{sales.map(item=><Feature key={item.name} item={item}/>)}</div></div>
        <article className="il-control"><div><span className="il-module-icon"><Smartphone size={25} aria-hidden="true"/></span><h3>Un ordine, meno passaggi.</h3><p>Dal catalogo alla raccolta dell’ordine: i passaggi fondamentali sono condivisi tra le persone coinvolte. Non è necessario sostituire tutto il gestionale aziendale per iniziare a organizzare meglio la raccolta ordini.</p></div><div className="il-control-grid">{["1. Consulta il catalogo","2. Verifica prezzi e quantità","3. Invia l’ordine","4. Consulta lo storico"].map(label=><span key={label}>{label}</span>)}</div></article>
      </div></section>
      <section className="wrap section" id="settori"><div className="il-section-heading"><h2>Non solo Ho.Re.Ca.</h2><p>Una soluzione per le imprese che vendono ad altre imprese, su appuntamento, attraverso agenti o con clienti ricorrenti.</p></div><div className="il-roles">{[
        {title:"Grossisti e distributori",text:"Alimentari, beverage, forniture, materiali di consumo e altri cataloghi professionali."},
        {title:"Produttori e marchi",text:"Un canale digitale di raccolta ordini per rivenditori e clienti professionali."},
        {title:"Reti commerciali e aziende B2B",text:"Agenti, rappresentanti e uffici commerciali con clienti e condizioni di vendita differenti."}
      ].map(({title,text})=><article key={title}><span className="il-module-icon"><Layers size={24} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="il-multisite"><div><h3>Ogni azienda, il proprio ambiente.</h3><p>Gestione multi-azienda, ruoli e accessi differenziati. L'applicazione è disponibile da computer, tablet e smartphone ed è installabile come web app sui dispositivi compatibili.</p></div><span className="il-module-icon"><ShieldCheck size={28} aria-hidden="true"/></span></div></section>
      <section className="il-cta" id="demo"><div className="wrap il-cta-inner"><div><h2>Dedica più tempo a vendere.</h2><p>Scopri Business Orders con una dimostrazione e valutiamo insieme come semplificare la raccolta ordini della tua azienda.</p></div><div className="il-contact"><a className="primary" href="https://wa.me/393934533500?text=Ciao%2C%20vorrei%20una%20demo%20di%20SuPeR%20Business%20Orders"><MessageCircle size={20} aria-hidden="true"/> Richiedi una demo su WhatsApp</a><a className="il-contact-link" href="mailto:info@superstart.it?subject=Richiesta%20demo%20SuPeR%20Business%20Orders"><Mail size={18} aria-hidden="true"/> info@superstart.it</a><a className="il-contact-link" href="tel:+393934533500"><Phone size={18} aria-hidden="true"/> 393 4533500</a><a className="il-contact-link" href="https://orders.superstart.it">Hai già un account? Accedi a Business Orders <ArrowRight size={16} aria-hidden="true"/></a></div></div></section>
    </main>
    <footer className="dark"><div className="wrap footer"><div><Link className="brand" href="/">comunic<span>Attivamente.</span></Link><p>Daniele Salvatori · Consulenza operativa</p><Link href="/#progetti">Torna ai progetti</Link></div><div><a href="https://superstart.it">Un progetto <b className="red">SuPeR</b> ↗</a><p>Ostinati per natura.</p></div></div></footer>
  </>;
}
