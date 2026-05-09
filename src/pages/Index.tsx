import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Leaf, Dumbbell, HeartPulse, Sprout, Sparkles, Smile,
  ShieldCheck, Instagram, Facebook, MessageCircle, Mail,
  Play, Star, Menu, X, ArrowRight,
} from "lucide-react";
import heroProduct from "@/assets/hero-product.png";
import productVanilla from "@/assets/product-vanilla.png";
import productChocolate from "@/assets/product-chocolate.png";
import productBerry from "@/assets/product-berry.png";
import aboutImg from "@/assets/about-lifestyle.jpeg";
import logo from "@/assets/logo-sattva.jpeg";


const trustBadges = [
  "100% Plant-Based", "No Artificial Additives", "Dairy-Free", "Soy-Free", "Non-GMO",
];

const benefits = [
  { icon: Dumbbell, title: "Muscle Recovery", desc: "Complete amino acid profile to rebuild after every workout." },
  { icon: HeartPulse, title: "25g Protein", desc: "High-quality plant protein per scoop, no fillers." },
  { icon: Sprout, title: "Easy Digestion", desc: "Gentle on the gut, with added digestive enzymes." },
  { icon: Leaf, title: "Natural Ingredients", desc: "Pea, brown rice & hemp. Nothing you can't pronounce." },
  { icon: Smile, title: "Great Taste", desc: "Sweetened with stevia & monk fruit — never chalky." },
  { icon: ShieldCheck, title: "Lab Tested", desc: "Third-party tested for purity and potency." },
];

const products = [
  { img: productVanilla, name: "Vanilla Bean", protein: 25, desc: "Smooth, creamy & subtly sweet. The everyday classic." },
  { img: productChocolate, name: "Rich Cacao", protein: 26, desc: "Deep chocolate flavor from raw organic cacao." },
  { img: productBerry, name: "Wild Berry", protein: 24, desc: "Bright, fruity & antioxidant-packed for recovery." },
];

const videos = [
  { title: "How to Make the Perfect Shake", thumb: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80" },
  { title: "Inside Our Sustainable Sourcing", thumb: "https://images.unsplash.com/photo-1490818387583-1baba5e638af?w=800&q=80" },
  { title: "Post-Workout Routine with Maya", thumb: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&q=80" },
  { title: "Real Stories: 90 Days on Sattva", thumb: "https://images.unsplash.com/photo-1518611012118-696072aa579a?w=800&q=80" },
];

const Index = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Thanks! We'll be in touch soon. 🌱");
    (e.target as HTMLFormElement).reset();
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("You're in. Welcome to the tribe!");
    (e.target as HTMLFormElement).reset();
  };

  const navLinks = [
    { label: "Shop", href: "#products" },
    { label: "Benefits", href: "#benefits" },
    { label: "Videos", href: "#videos" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* NAV */}
      <header className="fixed top-0 inset-x-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
        <nav className="container mx-auto flex items-center justify-between py-4">
          <a href="#" className="flex items-center gap-2 font-display text-2xl font-bold text-primary">
            <img src={logo} alt="Sattva" className="h-10 w-10 object-contain mix-blend-multiply" /> Sattva
          </a>
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((l) => (
              <a key={l.label} href={l.href} className="text-sm font-medium text-foreground/80 hover:text-primary transition-smooth">{l.label}</a>
            ))}
          </div>
          <div className="hidden md:block">
            <Button variant="default" className="bg-primary hover:bg-primary-glow rounded-full px-6">Shop Now</Button>
          </div>
          <button className="md:hidden p-2" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </nav>
        {menuOpen && (
          <div className="md:hidden border-t border-border/50 bg-background">
            <div className="container mx-auto py-4 flex flex-col gap-4">
              {navLinks.map((l) => (
                <a key={l.label} href={l.href} onClick={() => setMenuOpen(false)} className="text-foreground/80">{l.label}</a>
              ))}
              <Button className="bg-primary hover:bg-primary-glow rounded-full">Shop Now</Button>
            </div>
          </div>
        )}
      </header>

      {/* HERO */}
      <section className="pt-32 pb-20 bg-gradient-hero overflow-hidden">
        <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div className="animate-fade-up">
            <Badge className="bg-secondary text-primary hover:bg-secondary mb-6 rounded-full px-4 py-1.5">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" /> New Harvest Available
            </Badge>
            <h1 className="text-5xl md:text-7xl font-display font-bold text-foreground leading-[1.05] mb-6">
              Pure Plant Power<br/>
              <span className="italic text-primary">for your active life.</span>
            </h1>
            <p className="text-lg text-muted-foreground mb-8 max-w-md">
              Clean, complete plant-based protein crafted from organic peas, brown rice & hemp. No fillers. No nonsense. Just fuel.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" className="bg-primary hover:bg-primary-glow rounded-full px-8 shadow-soft">
                Shop Now <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 border-primary/30 text-primary hover:bg-primary/5">
                Learn More
              </Button>
            </div>
            <div className="flex items-center gap-6 mt-10 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-accent text-accent" />)}
              </div>
              <span><strong className="text-foreground">4.9/5</strong> from 2,400+ athletes</span>
            </div>
          </div>
          <div className="relative flex justify-center">
            <div className="absolute inset-0 bg-primary-glow/20 blur-3xl rounded-full" />
            <img src={heroProduct} alt="Sattva vegan protein powder container" width={600} height={600} className="relative animate-float drop-shadow-2xl max-w-md w-full" />
          </div>
        </div>
      </section>

      {/* TRUST BADGES */}
      <section className="py-10 border-y border-border/50 bg-card">
        <div className="container mx-auto flex flex-wrap items-center justify-center gap-x-10 gap-y-4">
          {trustBadges.map((b) => (
            <div key={b} className="flex items-center gap-2 text-sm font-medium text-foreground/70">
              <ShieldCheck className="w-4 h-4 text-primary-glow" /> {b}
            </div>
          ))}
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="py-24">
        <div className="container mx-auto">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <p className="text-primary font-medium mb-3 uppercase tracking-widest text-xs">Why Sattva</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Everything your body needs.<br/><span className="italic text-muted-foreground">Nothing it doesn't.</span></h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((b) => (
              <Card key={b.title} className="p-8 border-0 shadow-card hover:shadow-soft transition-smooth bg-card hover:-translate-y-1">
                <div className="w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-5">
                  <b.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-display font-semibold mb-2">{b.title}</h3>
                <p className="text-muted-foreground">{b.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section id="products" className="py-24 bg-secondary/40">
        <div className="container mx-auto">
          <div className="flex flex-wrap items-end justify-between mb-12 gap-4">
            <div>
              <p className="text-primary font-medium mb-3 uppercase tracking-widest text-xs">Featured Flavors</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold">Pick your plant fuel.</h2>
            </div>
            <a href="#" className="text-primary font-medium hover:underline flex items-center gap-1">View all <ArrowRight className="w-4 h-4" /></a>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {products.map((p) => (
              <Card key={p.name} className="p-8 border-0 shadow-card hover:shadow-glow transition-smooth bg-card group overflow-hidden">
                <div className="aspect-square bg-gradient-hero rounded-2xl mb-6 flex items-center justify-center overflow-hidden">
                  <img src={p.img} alt={p.name} loading="lazy" width={400} height={400} className="w-full h-full object-contain group-hover:scale-105 transition-smooth p-6" />
                </div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-2xl font-display font-semibold">{p.name}</h3>
                  <Badge className="bg-primary/10 text-primary hover:bg-primary/10 rounded-full">{p.protein}g protein</Badge>
                </div>
                <p className="text-muted-foreground mb-5">{p.desc}</p>
                <Button className="w-full bg-primary hover:bg-primary-glow rounded-full">View Details</Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* PRODUCT DETAIL PREVIEW */}
      <section className="py-24">
        <div className="container mx-auto grid md:grid-cols-2 gap-16 items-start">
          <div className="bg-gradient-hero rounded-3xl p-12 flex items-center justify-center sticky top-28">
            <img src={productChocolate} alt="Rich Cacao detail" loading="lazy" width={600} height={600} className="max-w-sm w-full animate-float" />
          </div>
          <div>
            <Badge className="bg-accent/10 text-accent hover:bg-accent/10 rounded-full mb-4">Bestseller</Badge>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-4">Rich Cacao</h2>
            <div className="flex items-center gap-3 mb-6">
              <div className="flex">{[...Array(5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-accent text-accent" />)}</div>
              <span className="text-sm text-muted-foreground">312 reviews</span>
            </div>
            <p className="text-lg text-muted-foreground mb-8">A deep, indulgent chocolate experience powered by raw organic cacao and a complete amino profile. Mix with water, oat milk, or your favorite smoothie.</p>

            <div className="grid grid-cols-3 gap-3 mb-8">
              {[["Calories","120"],["Protein","26g"],["Sugar","1g"],["Carbs","4g"],["Fat","2g"],["Fiber","3g"]].map(([k,v]) => (
                <div key={k} className="bg-secondary/60 rounded-xl p-4 text-center">
                  <div className="text-2xl font-display font-bold text-primary">{v}</div>
                  <div className="text-xs uppercase tracking-wider text-muted-foreground mt-1">{k}</div>
                </div>
              ))}
            </div>

            <div className="space-y-6 mb-8">
              <div>
                <h3 className="font-display font-semibold text-lg mb-2">Ingredients</h3>
                <p className="text-muted-foreground">Organic pea protein, organic brown rice protein, raw cacao, hemp protein, monk fruit, sea salt, vanilla extract.</p>
              </div>
              <div>
                <h3 className="font-display font-semibold text-lg mb-2">How to Use</h3>
                <p className="text-muted-foreground">Add 1 scoop to 250ml of cold water, plant milk, or smoothie. Shake or blend for 20 seconds. Enjoy post-workout or as a snack.</p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 mb-10">
              <Button size="lg" className="bg-primary hover:bg-primary-glow rounded-full px-8 flex-1 min-w-[160px]">Add to Cart — $42</Button>
              <Button size="lg" variant="outline" className="rounded-full px-8 border-primary/30 text-primary hover:bg-primary/5">Buy Now</Button>
            </div>

            <Card className="p-6 border-0 shadow-card bg-card">
              <h3 className="font-display font-semibold mb-4">What customers say</h3>
              <div className="space-y-4">
                {[
                  { n: "Maya R.", t: "Mixes perfectly, no chalky aftertaste. My morning go-to." },
                  { n: "Jordan K.", t: "Best plant protein I've tried in 6 years of training." },
                ].map((r) => (
                  <div key={r.n} className="border-l-2 border-primary/30 pl-4">
                    <div className="flex mb-1">{[...Array(5)].map((_, i) => <Star key={i} className="w-3 h-3 fill-accent text-accent" />)}</div>
                    <p className="text-sm text-foreground/80 mb-1">"{r.t}"</p>
                    <p className="text-xs text-muted-foreground">— {r.n}</p>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* VIDEOS */}
      <section id="videos" className="py-24 bg-primary text-primary-foreground">
        <div className="container mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-primary-foreground/70 font-medium mb-3 uppercase tracking-widest text-xs">Watch & Learn</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold">Real shakes. Real stories. Real results.</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {videos.map((v) => (
              <div key={v.title} className="group cursor-pointer">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-4 bg-primary-glow/30">
                  <img src={v.thumb} alt={v.title} loading="lazy" className="w-full h-full object-cover group-hover:scale-105 transition-smooth" />
                  <div className="absolute inset-0 bg-primary/30 group-hover:bg-primary/10 transition-smooth flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-background/95 flex items-center justify-center group-hover:scale-110 transition-smooth shadow-glow">
                      <Play className="w-6 h-6 text-primary fill-primary ml-1" />
                    </div>
                  </div>
                </div>
                <h3 className="font-display font-semibold text-lg leading-snug">{v.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="py-24">
        <div className="container mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img src={aboutImg} alt="Athlete enjoying a Sattva shake" loading="lazy" width={1280} height={896} className="rounded-3xl shadow-soft w-full" />
            <Card className="absolute -bottom-6 -right-6 p-6 max-w-[220px] border-0 shadow-glow bg-card hidden md:block">
              <Sprout className="w-8 h-8 text-primary-glow mb-2" />
              <p className="font-display font-semibold">100% recyclable packaging</p>
            </Card>
          </div>
          <div>
            <p className="text-primary font-medium mb-3 uppercase tracking-widest text-xs">Our Story</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Built by athletes.<br/><span className="italic">Grown by nature.</span></h2>
            <p className="text-lg text-muted-foreground mb-6">
              Sattva was born in a small kitchen in 2021 from one simple frustration: every protein on the shelf was either bad for our bodies or bad for the planet. We set out to change that.
            </p>
            <p className="text-muted-foreground mb-8">
              Today, we partner with regenerative farms across the globe to bring you protein that's clean, complete, and kind. Our packaging is 100% post-consumer recycled, and 1% of every sale plants a tree.
            </p>
            <div className="grid grid-cols-3 gap-4">
              {[["50K+","Athletes Fueled"],["120K","Trees Planted"],["0","Animal Products"]].map(([n,l]) => (
                <div key={l}>
                  <div className="text-3xl font-display font-bold text-primary">{n}</div>
                  <div className="text-sm text-muted-foreground mt-1">{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="py-24 bg-secondary/40">
        <div className="container mx-auto grid md:grid-cols-2 gap-16">
          <div>
            <p className="text-primary font-medium mb-3 uppercase tracking-widest text-xs">Get in Touch</p>
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Let's talk plants & gains.</h2>
            <p className="text-muted-foreground mb-8 max-w-md">Questions about our protein, sustainability, or wholesale? We're a real team — we'd love to hear from you.</p>

            <div className="space-y-3 mb-8">
              <a href="mailto:hello@verda.co" className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-smooth">
                <Mail className="w-5 h-5 text-primary" /> hello@verda.co
              </a>
              <a href="#" className="flex items-center gap-3 text-foreground/80 hover:text-primary transition-smooth">
                <MessageCircle className="w-5 h-5 text-primary" /> WhatsApp us
              </a>
            </div>

            <div className="flex gap-3 mb-10">
              {[Instagram, Facebook, MessageCircle].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-full bg-card flex items-center justify-center shadow-card hover:bg-primary hover:text-primary-foreground transition-smooth">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>

            <Card className="p-6 border-0 shadow-card bg-card">
              <h3 className="font-display font-semibold mb-1">Get 10% off your first order</h3>
              <p className="text-sm text-muted-foreground mb-4">Plus recipes, drops, and athlete stories.</p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <Input type="email" required placeholder="your@email.com" className="rounded-full bg-background" />
                <Button type="submit" className="bg-primary hover:bg-primary-glow rounded-full px-6">Join</Button>
              </form>
            </Card>
          </div>

          <Card className="p-8 border-0 shadow-card bg-card">
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="text-sm font-medium mb-2 block">Name</label>
                <Input required maxLength={100} placeholder="Your name" className="rounded-xl" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Email</label>
                <Input required type="email" maxLength={255} placeholder="you@email.com" className="rounded-xl" />
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Message</label>
                <Textarea required maxLength={1000} rows={5} placeholder="Tell us what's on your mind..." className="rounded-xl resize-none" />
              </div>
              <Button type="submit" size="lg" className="w-full bg-primary hover:bg-primary-glow rounded-full">Send Message</Button>
            </form>
          </Card>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-foreground text-background/80 py-16">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-4 gap-10 mb-12">
            <div>
              <div className="flex items-center gap-2 font-display text-2xl font-bold text-background mb-4">
                <img src={logo} alt="Sattva" className="h-10 w-10 object-contain rounded" /> Sattva
              </div>
              <p className="text-sm text-background/60">Pure plant protein for the modern athlete. Made with love, grown by nature.</p>
            </div>
            {[
              { title: "Shop", links: ["All Products", "Vanilla", "Cacao", "Berry", "Bundles"] },
              { title: "Company", links: ["Our Story", "Sustainability", "Athletes", "Press"] },
              { title: "Help", links: ["Contact", "Shipping", "Returns", "FAQ"] },
            ].map((c) => (
              <div key={c.title}>
                <h4 className="font-display font-semibold text-background mb-4">{c.title}</h4>
                <ul className="space-y-2 text-sm">
                  {c.links.map((l) => <li key={l}><a href="#" className="hover:text-background transition-smooth">{l}</a></li>)}
                </ul>
              </div>
            ))}
          </div>
          <div className="border-t border-background/10 pt-6 flex flex-wrap items-center justify-between gap-4 text-sm text-background/50">
            <p>© 2026 Sattva Nutrition. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-background transition-smooth">Privacy</a>
              <a href="#" className="hover:text-background transition-smooth">Terms</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;
