import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

/**
 * Design Philosophy: Luxury Minimalism with Organic Elegance
 * - Warm ivory and charcoal palette (#F5F1ED, #1A1614, #D4AF7A)
 * - Playfair Display for headings, Inter for body
 * - Asymmetric layouts with generous whitespace
 * - Subtle animations and layered depth
 */

export default function Home() {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);

  const toggleSection = (id: string) => {
    setExpandedSection(expandedSection === id ? null : id);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="container flex items-center justify-between py-4">
          <div className="text-2xl font-bold text-accent">Myanmar White</div>
          <div className="hidden md:flex gap-8">
            <a href="#heritage" className="text-sm hover:text-accent transition-colors">
              Heritage
            </a>
            <a href="#types" className="text-sm hover:text-accent transition-colors">
              Pearl Types
            </a>
            <a href="#qualities" className="text-sm hover:text-accent transition-colors">
              Qualities
            </a>
            <a href="#buying" className="text-sm hover:text-accent transition-colors">
              Buying Guide
            </a>
          </div>
          <Button variant="outline" className="hidden md:block">
            Contact
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-amber-50 to-amber-100/30">
        <div className="container py-24 md:py-32">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block">
                <span className="text-sm font-semibold text-accent tracking-widest">
                  MERGUI ARCHIPELAGO
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold leading-tight text-foreground">
                Discover the Luminous Beauty of Myanmar Pearls
              </h1>
              <p className="text-lg text-foreground/70 leading-relaxed max-w-lg">
                Exquisite South Sea pearls cultivated in pristine waters for over 70 years. Each gem represents nature's artistry and Myanmar's rich pearl-diving heritage.
              </p>
              <div className="flex gap-4 pt-4">
                <Button size="lg" className="bg-accent hover:bg-accent/90">
                  Explore Collection
                </Button>
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </div>
            </div>
            <div className="relative h-96 md:h-full">
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663636345760/C9i8LutdLeBodBirzDbVW2/pearl_hero_main-P6LywHNpgBqaB4XT2NAzeq.webp"
                alt="Golden South Sea Pearl from Myanmar"
                className="w-full h-full object-cover rounded-lg shadow-2xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Heritage Section */}
      <section id="heritage" className="py-20 md:py-28 bg-background">
        <div className="container">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-4xl font-bold mb-6">Myanmar's Rich Pearl Heritage</h2>
            <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
              The history of pearling in Myanmar stretches back thousands of years, with the indigenous Salangs of the Mergui Archipelago being celebrated pearl divers. This remote and untouched region, comprising over 800 islands in the Andaman Sea, provides the ideal environment for the cultivation of some of the world's finest South Sea pearls.
            </p>
            <p className="text-lg text-foreground/70 leading-relaxed">
              The unique marine ecosystem, with its nutrient-rich waters and stable temperatures, contributes significantly to the pearls' distinctive qualities. Myanmar has been a producer of white and golden South Sea cultured pearls from the Pinctada maxima oyster since the 1950s, establishing itself as a premier source for luxury pearls.
            </p>
          </div>
        </div>
      </section>

      {/* Pearl Collection Display */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-slate-50 to-slate-100/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663636345760/C9i8LutdLeBodBirzDbVW2/pearl_collection_display-9yuz2ACijez2JUo6ZHjYP.webp"
                alt="Collection of Myanmar Pearls in various sizes and shades"
                className="w-full rounded-lg shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">Types of Myanmar Pearls</h2>
              <p className="text-foreground/70 leading-relaxed">
                Myanmar is primarily known for its South Sea cultured pearls, predominantly harvested from the Pinctada maxima oyster. These oysters produce two main varieties that captivate with their distinct hues.
              </p>
              <div className="space-y-4">
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-semibold mb-2 text-accent">Golden South Sea Pearls</h3>
                  <p className="text-sm text-foreground/70">
                    Often considered the rarest and most valuable, Myanmar Golden South Sea pearls are celebrated for their rich, warm tones ranging from light champagne to deep, iridescent gold.
                  </p>
                </Card>
                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <h3 className="text-xl font-semibold mb-2 text-accent">White South Sea Pearls</h3>
                  <p className="text-sm text-foreground/70">
                    While golden pearls often steal the spotlight, Myanmar also produces stunning White South Sea pearls with soft, satiny luster and overtones of silver, rose, or cream.
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Unique Qualities Section */}
      <section id="qualities" className="py-20 md:py-28 bg-background">
        <div className="container">
          <h2 className="text-4xl font-bold mb-12 text-center">What Makes Myanmar Pearls Unique</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 bg-gradient-to-br from-amber-50 to-transparent border-amber-200">
              <div className="text-4xl mb-4">✨</div>
              <h3 className="text-2xl font-semibold mb-3">Exceptional Luster</h3>
              <p className="text-foreground/70 leading-relaxed">
                Myanmar pearls are known for their deep, calm luster, a characteristic that distinguishes them from pearls from other regions. This soft glow is a testament to the thick nacre layers that form over time.
              </p>
            </Card>
            <Card className="p-8 bg-gradient-to-br from-emerald-50 to-transparent border-emerald-200">
              <div className="text-4xl mb-4">🌿</div>
              <h3 className="text-2xl font-semibold mb-3">Natural Colors</h3>
              <p className="text-foreground/70 leading-relaxed">
                The colors of Myanmar pearls are entirely natural, a direct result of the specific oyster species and the unique marine environment. No dyes or treatments are used to enhance their hues.
              </p>
            </Card>
            <Card className="p-8 bg-gradient-to-br from-blue-50 to-transparent border-blue-200">
              <div className="text-4xl mb-4">💎</div>
              <h3 className="text-2xl font-semibold mb-3">Size and Shape</h3>
              <p className="text-foreground/70 leading-relaxed">
                South Sea pearls from Myanmar are generally larger than other pearl types, often ranging from 9mm to 20mm. While perfectly round pearls are most coveted, baroque shapes possess their own charm.
              </p>
            </Card>
            <Card className="p-8 bg-gradient-to-br from-rose-50 to-transparent border-rose-200">
              <div className="text-4xl mb-4">🌍</div>
              <h3 className="text-2xl font-semibold mb-3">Ethical Sourcing</h3>
              <p className="text-foreground/70 leading-relaxed">
                Many pearl farms in Myanmar are committed to sustainable and ethical practices, ensuring the health of the marine ecosystem and the well-being of local communities.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Buying Guide Section */}
      <section id="buying" className="py-20 md:py-28 bg-gradient-to-br from-slate-50 to-slate-100/30">
        <div className="container max-w-3xl">
          <h2 className="text-4xl font-bold mb-12">Buying Myanmar Pearls: A Guide for Connoisseurs</h2>
          <div className="space-y-4">
            {[
              {
                id: "luster",
                title: "Luster",
                description:
                  "This is the most important factor. Look for a deep, inner glow that appears to emanate from within the pearl. Myanmar pearls are renowned for their exceptional luster that sets them apart.",
              },
              {
                id: "surface",
                title: "Surface Quality",
                description:
                  "While natural pearls may have minor imperfections, aim for a smooth surface with minimal blemishes. The surface should feel silky and show no signs of damage.",
              },
              {
                id: "shape",
                title: "Shape",
                description:
                  "Choose the shape that appeals to you, whether it's a classic round, an elegant drop, or a unique baroque. Each shape offers distinct aesthetic qualities.",
              },
              {
                id: "color",
                title: "Color",
                description:
                  "Select a color that complements your skin tone and personal style. Remember that golden pearls are often rarer and more valuable than white pearls.",
              },
              {
                id: "size",
                title: "Size",
                description:
                  "Larger pearls are generally more valuable, but personal preference plays a significant role. Consider what size feels right for your jewelry collection.",
              },
              {
                id: "certification",
                title: "Certification",
                description:
                  "Always request a certificate of authenticity from a reputable gemological laboratory to verify the pearl's origin and characteristics.",
              },
            ].map((item) => (
              <div
                key={item.id}
                className="border border-border rounded-lg overflow-hidden hover:shadow-md transition-shadow"
              >
                <button
                  onClick={() => toggleSection(item.id)}
                  className="w-full px-6 py-4 flex items-center justify-between bg-background hover:bg-muted transition-colors"
                >
                  <h3 className="text-lg font-semibold text-foreground">{item.title}</h3>
                  <ChevronDown
                    size={20}
                    className={`transition-transform ${
                      expandedSection === item.id ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {expandedSection === item.id && (
                  <div className="px-6 py-4 bg-muted/30 border-t border-border">
                    <p className="text-foreground/70 leading-relaxed">{item.description}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Care Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container max-w-3xl">
          <h2 className="text-4xl font-bold mb-6">Caring for Your Myanmar Pearls</h2>
          <p className="text-lg text-foreground/70 mb-6 leading-relaxed">
            Pearls are organic gemstones and require special care to maintain their beauty. Always put your pearls on after applying makeup, perfume, and hairspray. Clean them with a soft, damp cloth after each wear and store them separately from other jewelry to prevent scratching.
          </p>
          <div className="bg-gradient-to-br from-amber-50 to-amber-100/30 p-8 rounded-lg border border-amber-200">
            <h3 className="text-xl font-semibold mb-4">Pearl Care Tips</h3>
            <ul className="space-y-3 text-foreground/70">
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>Apply cosmetics before wearing pearls to avoid residue buildup</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>Clean with a soft, damp cloth after each wear</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>Store in a soft pouch or separate compartment</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>Avoid exposure to harsh chemicals and extreme temperatures</span>
              </li>
              <li className="flex gap-3">
                <span className="text-accent font-bold">•</span>
                <span>Have pearls professionally cleaned and restrung annually</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Mergui Waters Section */}
      <section className="py-20 md:py-28 bg-gradient-to-br from-teal-50 to-teal-100/30">
        <div className="container">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663636345760/C9i8LutdLeBodBirzDbVW2/mergui_archipelago_waters-bJszguUUi27hTAjNds8chZ.webp"
                alt="Pristine waters of Mergui Archipelago where Myanmar pearls are cultivated"
                className="w-full rounded-lg shadow-xl"
              />
            </div>
            <div className="space-y-6">
              <h2 className="text-4xl font-bold">The Mergui Archipelago</h2>
              <p className="text-lg text-foreground/70 leading-relaxed">
                Located in the Andaman Sea off the coast of Myanmar, the Mergui Archipelago is a pristine marine environment comprising over 800 islands. The region's unique geography and oceanographic conditions create the perfect habitat for cultivating exceptional South Sea pearls.
              </p>
              <p className="text-lg text-foreground/70 leading-relaxed">
                The nutrient-rich waters, stable temperatures, and minimal pollution make this region ideal for pearl cultivation. The deep connection between Myanmar's pearl farming heritage and this natural paradise ensures that every pearl carries the essence of its origin.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28 bg-gradient-to-r from-accent/10 to-accent/5">
        <div className="container text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">Ready to Own a Piece of Myanmar's Treasure?</h2>
          <p className="text-lg text-foreground/70 mb-8 max-w-2xl mx-auto">
            Explore our exclusive collection of Myanmar pearls and discover the timeless elegance that has captivated collectors for generations.
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <Button size="lg" className="bg-accent hover:bg-accent/90">
              Browse Collection
            </Button>
            <Button size="lg" variant="outline">
              Schedule Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground/5 border-t border-border py-12">
        <div className="container">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <h4 className="font-semibold mb-4">Myanmar White</h4>
              <p className="text-sm text-foreground/70">
                Premium South Sea pearls from the Mergui Archipelago.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-foreground/70">
                <li>
                  <a href="#heritage" className="hover:text-accent transition-colors">
                    Heritage
                  </a>
                </li>
                <li>
                  <a href="#types" className="hover:text-accent transition-colors">
                    Pearl Types
                  </a>
                </li>
                <li>
                  <a href="#buying" className="hover:text-accent transition-colors">
                    Buying Guide
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <p className="text-sm text-foreground/70">Email: info@myanmarwhite.com</p>
              <p className="text-sm text-foreground/70">Phone: +1 (555) 123-4567</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4 text-sm text-foreground/70">
                <a href="#" className="hover:text-accent transition-colors">
                  Instagram
                </a>
                <a href="#" className="hover:text-accent transition-colors">
                  Facebook
                </a>
              </div>
            </div>
          </div>
          <div className="border-t border-border pt-8 text-center text-sm text-foreground/60">
            <p>&copy; 2026 Myanmar White. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
