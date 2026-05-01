import { motion } from "framer-motion";
import { ArrowRight, Shield, Star, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SearchBar from "@/components/SearchBar";
import CategoryCard from "@/components/CategoryCard";
import TechnicianCard from "@/components/TechnicianCard";
import { categories, technicians } from "@/data/mock-data";
import heroBg from "@/assets/hero-bg.webp";

// Preload the LCP hero background image with high priority so the browser
// fetches it in parallel with CSS instead of after stylesheet parsing.
if (typeof document !== "undefined" && !document.getElementById("hero-preload")) {
  const link = document.createElement("link");
  link.id = "hero-preload";
  link.rel = "preload";
  link.as = "image";
  link.href = heroBg;
  (link as HTMLLinkElement & { fetchPriority?: string }).fetchPriority = "high";
  document.head.appendChild(link);
}

const stats = [
  { icon: Users, label: "Technicians", value: "500+" },
  { icon: Star, label: "Average Rating", value: "4.8" },
  { icon: Shield, label: "Verified Pros", value: "350+" },
];

const Index = () => {
  const featured = technicians.filter((t) => t.verified).slice(0, 3);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden hero-gradient">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background" />

        <div className="container relative z-10 pb-20 pt-20 md:pt-28 md:pb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <span className="mb-4 inline-flex items-center gap-1.5 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-medium text-primary-foreground">
              <Shield className="h-3 w-3" />
              Trusted Technicians in Port Harcourt
            </span>
            <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-primary-foreground md:text-5xl lg:text-6xl">
              Find Skilled{" "}
              <span className="text-gradient">Technicians</span>{" "}
              Near You
            </h1>
            <p className="mt-4 text-base text-primary-foreground/70 md:text-lg">
              Connect with verified home service professionals across Port Harcourt.
              From plumbing to electrical — get it fixed right.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mx-auto mt-8 max-w-xl"
          >
            <SearchBar large />
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mx-auto mt-10 flex max-w-md justify-center gap-8"
          >
            {stats.map((s) => (
              <div key={s.label} className="text-center">
                <s.icon className="mx-auto h-5 w-5 text-accent" />
                <p className="mt-1 font-display text-xl font-bold text-primary-foreground">{s.value}</p>
                <p className="text-xs text-primary-foreground/60">{s.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold md:text-3xl">Browse by Category</h2>
              <p className="mt-1 text-sm text-muted-foreground">Find the right professional for your needs</p>
            </div>
            <Link to="/categories" className="hidden text-sm font-medium text-primary hover:underline md:inline-flex items-center gap-1">
              View all <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
            {categories.map((cat, i) => (
              <motion.div
                key={cat.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
              >
                <CategoryCard {...cat} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Technicians */}
      <section className="border-t bg-muted/40 py-16 md:py-20">
        <div className="container">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="font-display text-2xl font-bold md:text-3xl">Top Rated Technicians</h2>
              <p className="mt-1 text-sm text-muted-foreground">Verified professionals with excellent reviews</p>
            </div>
            <Button variant="outline" size="sm" asChild>
              <Link to="/browse">
                View all <ArrowRight className="ml-1 h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((tech, i) => (
              <motion.div
                key={tech.id}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <TechnicianCard technician={tech} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 md:py-20">
        <div className="container">
          <div className="rounded-2xl hero-gradient p-8 text-center md:p-14">
            <h2 className="font-display text-2xl font-bold text-primary-foreground md:text-3xl">
              Are You a Skilled Technician?
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm text-primary-foreground/70">
              Join Technician Hub PH and connect with customers across Port Harcourt. Grow your business with verified bookings.
            </p>
            <Button size="lg" className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90" asChild>
              <Link to="/register">
                Join as a Technician <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
};

export default Index;
