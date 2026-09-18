"use client";

import { motion } from "framer-motion";
import { Container } from "@/components/ui/container";
import { zeusEdit } from "@/data/homepage";

export function ZeusEdit() {
  return (
    <section className="border-b border-border bg-white py-20 md:py-28">
      <Container>
        <motion.div
          className="mx-auto max-w-4xl text-center"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.28em] text-accent">{zeusEdit.kicker}</p>
          <h2 className="mt-5 font-display text-3xl font-medium leading-tight sm:text-5xl md:text-6xl">
            {zeusEdit.title}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg">
            {zeusEdit.statement}
          </p>
        </motion.div>
      </Container>
    </section>
  );
}
