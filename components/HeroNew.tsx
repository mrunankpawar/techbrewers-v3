'use client';

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import Navbar from './Navbar';
import { ArrowButton } from './ui/ArrowButton';
import { DISCORD_URL } from '@/lib/constants';
import { COMMUNITY_STATS } from '@/data/site';
import { CountriesTrinket, EventsTrinket, GrowthTrinket, MembersTrinket } from './trinkets/HeroTrinkets';
import { useTrinketTrigger } from './trinkets/useTrinketTrigger';

const ease = [0.22, 1, 0.36, 1] as const;

const TILE_STYLE = [
  { tile: 'bg-flare text-ink', avatar: '/images/header/1.png', Trinket: MembersTrinket },
  { tile: 'bg-paper text-ink ring-1 ring-inset ring-ink/10', avatar: '/images/header/2.png', Trinket: EventsTrinket },
  { tile: 'bg-espresso text-paper', avatar: '/images/header/3.png', Trinket: CountriesTrinket },
  { tile: 'bg-ember text-paper', avatar: '/images/header/5.png', Trinket: GrowthTrinket },
];
const stats = COMMUNITY_STATS.map((s, i) => ({ ...s, ...TILE_STYLE[i] }));


type Stat = (typeof stats)[number];

/**
 * A stat card with a small Trinket object in its top-right corner that
 * performs its action on hover, tap or keyboard focus. The object is always
 * there at rest, so the card reads the same on touch screens and with reduced
 * motion; nothing else in the card moves.
 */
function StatTile({ stat, index, reduce }: { stat: Stat; index: number; reduce: boolean }) {
  const { active, handlers } = useTrinketTrigger();
  const { Trinket } = stat;

  return (
    <motion.div
      initial={reduce ? { opacity: 0 } : { opacity: 0, y: 24, rotate: index % 2 ? 1.5 : -1.5 }}
      animate={{ opacity: 1, y: 0, rotate: 0 }}
      transition={reduce ? { duration: 0 } : { duration: 0.7, delay: 0.2 + index * 0.08, ease }}
      tabIndex={0}
      {...handlers}
      className={`relative flex aspect-[5/4] select-none flex-col justify-between overflow-hidden rounded-[1.75rem] p-4 shadow-[0_18px_40px_-24px_rgba(26,18,11,0.5)] outline-none [-webkit-tap-highlight-color:transparent] focus-visible:ring-2 focus-visible:ring-ink focus-visible:ring-offset-2 focus-visible:ring-offset-paper sm:p-6 ${stat.tile} ${
        index % 2 ? 'sm:translate-y-6' : ''
      }`}
    >
      {/* Sized per breakpoint so it always clears the number below it */}
      <div className="pointer-events-none absolute right-2.5 top-2.5 aspect-square w-14 max-[379px]:right-2 max-[379px]:top-2 max-[379px]:w-9 sm:right-4 sm:top-4 sm:w-24 lg:w-16 xl:w-24">
        <Trinket active={active} />
      </div>
      <div className="relative z-10 h-10 w-10 overflow-hidden rounded-full ring-2 ring-white/70 sm:h-14 sm:w-14">
        <Image src={stat.avatar} alt="" fill sizes="56px" className="scale-110 object-cover" />
      </div>
      <div className="relative z-10">
        <div className="display text-3xl sm:text-5xl">{stat.value}</div>
        <div className="mt-1 text-xs font-medium opacity-80 sm:text-sm">{stat.label}</div>
      </div>
    </motion.div>
  );
}

const HeroNew = () => {
  const reduce = useReducedMotion();
  // Under reduced motion the entrance still runs, just instantly. (Dropping
  // the animation entirely would leave the server-rendered `opacity: 0`
  // starting state in place and the hero would never appear.)
  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: reduce ? 0 : 20 },
    animate: { opacity: 1, y: 0 },
    transition: reduce ? { duration: 0 } : { duration: 0.7, delay, ease },
  });

  return (
    <section className="relative overflow-hidden bg-paper text-ink">
      <div aria-hidden className="absolute inset-0 star-field fade-edges" />

      <Navbar />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-6 pb-20 pt-36 md:pt-44 lg:grid-cols-[1.15fr_1fr] lg:gap-10 lg:pb-28">
        {/* Copy */}
        <div>
          <motion.div {...fadeUp(0)}>
            <Link
              href="/talks"
              className="group mb-8 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 py-1 pl-1 pr-3 text-sm text-ink/80 shadow-sm backdrop-blur transition-colors hover:border-ember/40 hover:text-ink"
            >
              <span className="rounded-full bg-ember px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-paper">
                New
              </span>
              Apply to speak at TechThrusters Talks
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </motion.div>

          <motion.h1
            {...fadeUp(0.08)}
            className="display text-[3.4rem] sm:text-7xl lg:text-[6.5rem]"
          >
            Learn. Connect.
            <br />
            Build{' '}
            <span className="accent text-ember">
              together.
            </span>
          </motion.h1>

          <motion.p
            {...fadeUp(0.16)}
            className="mt-8 max-w-xl text-lg leading-relaxed text-ink-soft md:text-xl"
          >
            TechThrusters is a free, open community of developers, designers and makers.
            Join workshops, ship projects and meet people shaping what&apos;s next in tech.
          </motion.p>

          <motion.div {...fadeUp(0.24)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <ArrowButton href={DISCORD_URL} external>
              Join the Discord
            </ArrowButton>
            <Link
              href="/events/upcoming"
              className="group inline-flex items-center gap-1 text-sm font-semibold text-ink/80 transition-colors hover:text-ink"
            >
              Explore upcoming events
              <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </motion.div>
        </div>

        {/* Stat tiles */}
        <div className="relative">
        <div className="relative grid grid-cols-2 gap-3 sm:gap-4">
          {stats.map((s, i) => (
            <StatTile key={s.label} stat={s} index={i} reduce={!!reduce} />
          ))}
        </div>
        </div>
      </div>
    </section>
  );
};

export default HeroNew;
