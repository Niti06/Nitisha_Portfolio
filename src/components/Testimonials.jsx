import { TESTIMONIALS } from "../constants";
import { motion, useReducedMotion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa6";

const Testimonials = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="testimonials"
      className="border-b border-neutral-800 bg-black
        px-6 py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl">

        {/* Section Heading */}
        <motion.div
          initial={
            shouldReduceMotion
              ? false
              : { opacity: 0, y: 20 }
          }
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <h2 className="font-['Cormorant_Garamond']
            text-5xl font-medium tracking-tight
            text-white md:text-6xl">
            What People Say
          </h2>
        </motion.div>

        {/* Testimonial Cards */}
        <div className="mx-auto grid max-w-4xl
          grid-cols-1 gap-6">

          {TESTIMONIALS.map((testimonial, index) => (
            <motion.article
              key={index}
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, y: 30 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.7,
                delay: shouldReduceMotion ? 0 : index * 0.15,
              }}
              className="group relative overflow-hidden
                rounded-2xl border border-neutral-800
                bg-neutral-950 p-7 transition-all duration-300
                hover:border-cyan-400/50 md:p-12"
            >
              {/* Subtle Background Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute
                  -right-20 -top-20 h-64 w-64 rounded-full
                  bg-cyan-400/[0.05] blur-3xl"
              />

              <div className="relative">

                {/* Quotation Icon */}
                <FaQuoteLeft
                  aria-hidden="true"
                  className="mb-6 text-4xl text-cyan-400"
                />

                {/* Testimonial Text */}
                <blockquote className="mb-8 text-lg
                  font-light leading-relaxed text-neutral-200
                  md:text-2xl">
                  “{testimonial.quote}”
                </blockquote>

                {/* Company Details */}
                <div className="flex items-center gap-4
                  border-t border-neutral-800 pt-6">

                  {testimonial.image ? (
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      loading="lazy"
                      className="h-16 w-16 shrink-0
                        rounded-xl border border-neutral-700
                        bg-neutral-900 object-cover"
                    />
                  ) : (
                    <div className="flex h-16 w-16 shrink-0
                      items-center justify-center rounded-xl
                      border border-neutral-700 bg-neutral-900
                      text-2xl font-semibold text-cyan-400">

                      {testimonial.name.charAt(0)}

                    </div>
                  )}

                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {testimonial.name}
                    </h3>

                    <p className="mt-1 text-sm text-neutral-400">
                      {testimonial.title}
                    </p>
                  </div>

                </div>
              </div>

              {/* Bottom Accent */}
              <div className="absolute bottom-0 left-0
                h-[2px] w-full bg-gradient-to-r
                from-transparent via-cyan-400/60
                to-transparent"
              />

            </motion.article>
          ))}

        </div>
      </div>
    </section>
  );
};

export default Testimonials;
