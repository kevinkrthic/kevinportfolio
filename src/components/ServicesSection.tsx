import { Code, Database, Layout, Palette, Server, Smartphone } from "lucide-react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Tilt3DCard } from "./Tilt3DCard";

const services = [
  { icon: Layout, title: "Web Development", description: "Building responsive, modern websites and web applications using React, HTML5, CSS3, and JavaScript." },
  { icon: Palette, title: "UI/UX Design", description: "Creating intuitive and visually appealing user interfaces with a focus on user experience." },
  { icon: Server, title: "Backend Development", description: "Developing robust server-side solutions with Node.js, Python, and REST APIs." },
  { icon: Database, title: "Database Management", description: "Designing and managing databases with SQL and NoSQL solutions for efficient data handling." },
  { icon: Smartphone, title: "Responsive Design", description: "Ensuring seamless experiences across all devices with mobile-first development approach." },
  { icon: Code, title: "Data Science", description: "Analyzing data and building insights using Python, machine learning, and visualization tools." },
];

export const ServicesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="services" className="section-padding bg-secondary/30" ref={ref}>
      <div className="container mx-auto">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">What I Offer</span>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-6">
              Services I <span className="gradient-text">Provide</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              From concept to deployment, I offer end-to-end solutions to bring your ideas to life.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 50, rotateX: -10 }}
                animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.1, type: "spring", stiffness: 80 }}
              >
                <Tilt3DCard className="group h-full" intensity={12}>
                  <div className="glass-card rounded-2xl p-8 text-center h-full">
                    <motion.div
                      className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-5 group-hover:bg-primary/20 transition-colors"
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                    >
                      <service.icon className="h-7 w-7 text-primary" />
                    </motion.div>
                    <h3 className="font-display text-lg font-semibold mb-3">{service.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{service.description}</p>
                  </div>
                </Tilt3DCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
