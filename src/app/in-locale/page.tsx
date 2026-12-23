import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CalendarDays, Wallet, ShoppingBasket, Wine, Utensils, ClipboardCheck, NotebookPen, Bell, ChartNoAxesCombined, Users, MapPin, ShieldCheck, Smartphone, ArrowLeft, ArrowRight, MessageCircle, Mail, Phone } from "lucide-react";

export const metadata: Metadata = {
  title: "SuPeR InLocale | Organizzazione e gestione per la ristorazione",
  description: "Turni, cassa, acquisti, cantina, checklist, comunicazioni, scadenze e indicatori: otto moduli per organizzare il tuo ristorante. Scopri SuPeR InLocale e richiedi una demo.",
  alternates: { canonical: "/in-locale" },
  openGraph: {
    title: "SuPeR InLocale — Il locale sotto controllo",
    description: "Otto moduli, un unico ambiente, tutta la tua squadra. Scopri la piattaforma per la ristorazione.",
    url: "/in-locale",
    images: [{ url: "/inlocale-showcase.webp", width: 1672, height: 941, alt: "SuPeR InLocale su smartphone" }],
  },
};

const resources = [
  { icon: Wallet, name: "InCassa", title: "Ogni giornata, i suoi conti.", text: "Registra le chiusure giornaliere, suddividi gli incassi per metodo di pagamento, verifica le quadrature e consulta lo storico." },
  { icon: ShoppingBasket, name: "InSpesa", title: "Quello che manca, quando serve.", text: "Raccogli le richieste di acquisto per reparto e fornitore, organizza gli ordini e monitora le ricezioni." },
  { icon: Wine, name: "InCantina", title: "Una cantina organizzata.", text: "Gestisci vini, annate, giacenze, carichi e scarichi. Individua le sottoscorte e organizza il riordino tramite InSpesa." },
];
const operations = [
  { icon: ClipboardCheck, name: "InCheck", title: "Le cose importanti non si dimenticano.", text: "Checklist di apertura, servizio e chiusura: organizza le attività, verifica il completamento e raccogli le anomalie." },
  { icon: NotebookPen, name: "InDiario", title: "Le informazioni non finiscono con il turno.", text: "Condividi note, comunicazioni e passaggi di consegne, anche quando cambia la squadra." },
  { icon: Bell, name: "InScadenza", title: "Anticipare, anziché rincorrere.", text: "Organizza manutenzioni, verifiche, rinnovi e attività periodiche. Consulta le scadenze e lo storico." },
];
const moduleNames = ["InTurno","InCassa","InSpesa","InCantina","InCheck","InDiario","InScadenza","InControllo"];
const roles = [
  { icon: ShieldCheck, title: "Titolare", text: "Amministra la propria azienda, configura le sedi, invita i collaboratori e assegna i permessi." },
  { icon: Users, title: "Responsabile", text: "Coordina le attività operative delle sedi assegnate." },
  { icon: Smartphone, title: "Collaboratore", text: "Consulta i propri turni e utilizza esclusivamente le funzioni autorizzate." },
];

function ProjectImage({src,alt,hero=false}:{src:string;alt:string;hero?:boolean}) {
  return <figure className="il-visual"><Image src={src} alt={alt} width={1672} height={941} sizes="(max-width: 760px) 100vw, 58vw" priority={hero}/><figcaption>Mockup illustrativo da schermate DEMO di InLocale</figcaption></figure>;
}
function ModuleCard({item}:{item:typeof resources[number]}) {
  const Icon=item.icon;
  return <article className="il-module"><div className="il-module-icon"><Icon size={23} aria-hidden="true"/></div><div><h3>{item.name}</h3><h4>{item.title}</h4><p>{item.text}</p></div></article>;
}

export default function InLocalePage(){
  return <>
    <header className="site-header"><div className="wrap nav il-nav"><Link className="brand" href="/">comunic<span>Attivamente.</span></Link><nav aria-label="Navigazione del progetto"><Link href="/#progetti"><ArrowLeft size={15} aria-hidden="true"/> Progetti</Link><a href="#moduli">Moduli</a><a href="#organizzazione">Organizzazione</a><a href="#demo">Richiedi demo</a></nav></div></header>
    <main className="inlocale-page">
      <section className="wrap il-hero">
        <div className="il-hero-copy"><span className="il-product"><span className="il-brand-mark"><Utensils size={24} aria-hidden="true"/></span> <span>SuPeR <strong>InLocale</strong></span></span><h1>Il locale sotto controllo.<br/><em>Senza complicarti la vita.</em></h1><p>La piattaforma digitale che riunisce persone, risorse e attività quotidiane della ristorazione. Otto moduli, un unico ambiente, tutta la tua squadra.</p><div className="actions il-actions"><a className="primary" href="#demo">Richiedi una demo <ArrowRight size={17} aria-hidden="true"/></a><a className="secondary" href="#moduli">Scopri i moduli</a></div></div>
        <ProjectImage src="/inlocale-showcase.webp" alt="Tre smartphone con moduli InLocale, home collaboratore e cantina" hero/>
      </section>
      <div className="il-principles"><div className="wrap"><span><MapPin size={19} aria-hidden="true"/> Multi-sede</span><span><Users size={19} aria-hidden="true"/> Ruoli e permessi individuali</span><span><Smartphone size={19} aria-hidden="true"/> Web app installabile</span></div></div>
      <section className="wrap section il-intro"><div><h2>Fare il ristoratore.<br/><em>Non il coordinatore di emergenze.</em></h2></div><div><p>Turni da organizzare, prodotti da ordinare, bottiglie da contare, incassi da verificare, comunicazioni da condividere. Spesso le informazioni si disperdono tra fogli di lavoro, messaggi e comunicazioni verbali.</p><p>InLocale nasce per dare ordine al lavoro quotidiano: distribuire le responsabilità, rendere le informazioni accessibili alle persone giuste e aiutare il titolare a gestire la propria attività anche quando non è in sede.</p><p className="il-statement">Non un altro gestionale da imparare. Un modo migliore di gestire il proprio locale.</p></div></section>
      <section className="il-soft" id="moduli"><div className="wrap section">
        <div className="il-section-heading"><h2>Otto moduli. Un unico ambiente.</h2><p>Ogni funzione nasce da un'esigenza del lavoro reale, senza aggiungere complessità.</p></div>
        <div className="il-module-index" aria-label="Moduli InLocale">{moduleNames.map(name=><a href={name==="InTurno"?"#persone":name==="InControllo"?"#controllo":resources.some(x=>x.name===name)?"#risorse":"#quotidiano"} key={name}>{name}</a>)}</div>
        <div className="il-people" id="persone"><div className="il-people-copy"><span className="il-module-icon"><CalendarDays size={23} aria-hidden="true"/></span><h3>InTurno</h3><h4>Il tuo personale, finalmente organizzato.</h4><p>Pianifica i turni, assegna le fasce orarie e controlla le presenze nelle diverse sedi.</p><ul><li>Pianificazione settimanale e fasce orarie.</li><li>Timbratura digitale di entrata e uscita.</li><li>Ore programmate ed effettive, stampa ed esportazione.</li></ul></div><div className="il-personal"><Smartphone size={30} aria-hidden="true"/><h3>La home del collaboratore</h3><p>Dal proprio smartphone ogni persona consulta il turno di oggi, registra le presenze e ritrova tutte le attività assegnate.</p><strong>Meno telefonate. Meno messaggi. Più chiarezza.</strong></div></div>
        <div className="il-feature" id="risorse"><div className="il-feature-heading"><h2>Le risorse del locale</h2><p>Cassa, acquisti e cantina: le informazioni essenziali, finalmente in ordine.</p></div><ProjectImage src="/inlocale-risorse.webp" alt="InCassa, InSpesa e InCantina su tre smartphone ambientati in un ristorante"/><div className="il-module-list">{resources.map(item=><ModuleCard key={item.name} item={item}/>)}</div></div>
        <div className="il-feature il-feature-reverse" id="quotidiano"><div className="il-feature-heading"><h2>Il lavoro quotidiano</h2><p>Trasforma le buone abitudini in procedure condivise.</p></div><ProjectImage src="/inlocale-squadra.webp" alt="InCheck, InDiario e InScadenza su tre smartphone, con attività e consegne dimostrative"/><div className="il-module-list">{operations.map(item=><ModuleCard key={item.name} item={item}/>)}</div></div>
        <article className="il-control" id="controllo"><div><span className="il-module-icon"><ChartNoAxesCombined size={25} aria-hidden="true"/></span><h3>InControllo</h3><h4>Dalle informazioni alle decisioni.</h4><p>Una panoramica degli indicatori dei moduli autorizzati, per individuare le criticità e intervenire dove necessario.</p></div><div className="il-control-grid">{["Incassi e quadrature","Ore di lavoro","Situazione degli acquisti","Giacenze e sottoscorte","Attività e anomalie","Consegne e scadenze"].map(label=><span key={label}>{label}</span>)}</div></article>
      </div></section>
      <section className="wrap section" id="organizzazione"><div className="il-section-heading"><h2>Ogni persona, le proprie responsabilità.</h2><p>Il titolare decide quali funzioni assegnare ai collaboratori. Le informazioni restano accessibili solo a chi è autorizzato.</p></div><div className="il-roles">{roles.map(({icon:Icon,title,text})=><article key={title}><span className="il-module-icon"><Icon size={24} aria-hidden="true"/></span><h3>{title}</h3><p>{text}</p></article>)}</div><div className="il-multisite"><div><h3>Un locale o più locali. La stessa semplicità.</h3><p>Gestione multi-azienda e multi-sede, dati separati e accesso da computer, tablet o smartphone. InLocale è installabile come web app sui dispositivi compatibili.</p></div><div className="il-module-icon"><MapPin size={28} aria-hidden="true"/></div></div></section>
      <section className="il-cta" id="demo"><div className="wrap il-cta-inner"><div><h2>Riprendi il controllo del tuo tempo.</h2><p>Scopri InLocale con una dimostrazione e valutiamo insieme come adattarlo alle esigenze del tuo locale.</p></div><div className="il-contact"><a className="primary" href="https://wa.me/393934533500?text=Ciao%2C%20vorrei%20una%20demo%20di%20SuPeR%20InLocale"><MessageCircle size={20} aria-hidden="true"/> Richiedi una demo su WhatsApp</a><a className="il-contact-link" href="mailto:info@superstart.it?subject=Richiesta%20demo%20SuPeR%20InLocale"><Mail size={18} aria-hidden="true"/> info@superstart.it</a><a className="il-contact-link" href="tel:+393934533500"><Phone size={18} aria-hidden="true"/> 393 4533500</a><a className="il-contact-link" href="https://inlocale.superstart.it">Hai già un account? Accedi a InLocale <ArrowRight size={16} aria-hidden="true"/></a></div></div></section>
    </main>
    <footer className="dark"><div className="wrap footer"><div><Link className="brand" href="/">comunic<span>Attivamente.</span></Link><p>Daniele Salvatori · Consulenza operativa</p><Link href="/#progetti">Torna ai progetti</Link></div><div><a href="https://superstart.it">Un progetto <b className="red">SuPeR</b> ↗</a><p>Ostinati per natura.</p></div></div></footer>
  </>;
}
