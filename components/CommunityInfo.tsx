'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowButton } from './ui/ArrowButton';
import { SectionLabel } from './ui/Launch';
import { BuildTrinket, ConnectTrinket, LearnTrinket } from './trinkets/WhyTrinkets';

const ease = [0.22, 1, 0.36, 1] as const;

const features = [
  {
    Illustration: LearnTrinket,
    title: 'Learn',
    kicker: 'Workshops & webinars',
    description:
      'Hands-on sessions and resources to level up your tech skills and stay ahead of the curve.',
  },
  {
    Illustration: ConnectTrinket,
    title: 'Connect',
    kicker: 'Mentors & peers',
    description:
      'Meet industry professionals, mentors and fellow developers in a supportive, welcoming space.',
  },
  {
    Illustration: BuildTrinket,
    title: 'Build',
    kicker: 'Challenges & projects',
    description:
      'Take on monthly challenges, collaborate on projects and showcase your work to the community.',
  },
];

/** How long a tapped illustration keeps playing before it resets */
const TAP_MS = 1500;

/**
 * One "Learn / Connect / Build" row. Its illustration plays once while the
 * cursor is anywhere on the row and resets when it leaves, so coming back
 * replays it. The tile is a button: a tap or Enter/Space replays it, and
 * keyboard focus plays it too. The text never moves.
 */
function FeatureRow({ feature: f, index: i }: { feature: (typeof features)[number]; index: number }) {
  const [active, setActive] = useState(false);
  const timer = useRef<number>();
  const { Illustration } = f;

  useEffect(() => () => window.clearTimeout(timer.current), []);

  /** Restart from rest, then let it run for one play */
  const replay = () => {
    window.clearTimeout(timer.current);
    setActive(false);
    requestAnimationFrame(() => setActive(true));
    timer.current = window.setTimeout(() => setActive(false), TAP_MS);
  };

  return (
    <motion.div
      className="grid grid-cols-[auto_1fr] items-start gap-6 py-8 md:gap-8 md:py-10"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.5, delay: i * 0.06, ease }}
      onPointerEnter={(e) => {
        if (e.pointerType !== 'mouse') return;
        window.clearTimeout(timer.current);
        setActive(true);
      }}
      onPointerLeave={(e) => {
        if (e.pointerType === 'mouse') setActive(false);
      }}
    >
      <button
        type="button"
        onClick={replay}
        onFocus={(e) => {
          if (e.currentTarget.matches(':focus-visible')) setActive(true);
        }}
        onBlur={() => setActive(false)}
        aria-label={`Play the ${f.title} illustration`}
        className="h-20 w-20 overflow-hidden rounded-2xl border border-ink/10 bg-paper p-1.5 shadow-[0_1px_0_rgba(26,18,11,0.05)] outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ember focus-visible:ring-offset-2 focus-visible:ring-offset-paper-2 md:h-24 md:w-24"
      >
        <Illustration active={active} />
      </button>
      <div>
        <h3 className="display text-3xl md:text-4xl">{f.title}</h3>
        <p className="eyebrow mt-3 text-ink/50">{f.kicker}</p>
        <p className="mt-2 max-w-md leading-relaxed text-ink-soft">{f.description}</p>
      </div>
    </motion.div>
  );
}

const CommunityInfo = () => {
  return (
    <section className="border-y border-ink/10 bg-paper-2 text-ink">
      <div className="mx-auto grid max-w-7xl gap-14 px-6 py-20 md:py-28 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <motion.div
          className="lg:sticky lg:top-32 lg:self-start"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease }}
        >
          <SectionLabel className="mb-4">Why TechThrusters</SectionLabel>
          <h2 className="display text-4xl md:text-6xl">
            One community.
            <br />
            <span className="accent text-ember">Every</span> stage of
            your career.
          </h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            Whether you&apos;re writing your first line of code or shipping to millions, there&apos;s a
            place for you here. Learning, networking and building, all in one place.
          </p>
          <div className="mt-8">
            <ArrowButton href="/community" tone="ink">
              Our story
            </ArrowButton>
          </div>
        </motion.div>

        <div className="divide-y divide-ink/10 border-y border-ink/10">
          {features.map((f, i) => (
            <FeatureRow key={f.title} feature={f} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommunityInfo;
