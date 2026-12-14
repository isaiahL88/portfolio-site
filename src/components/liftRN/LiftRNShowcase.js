import React from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import '../../css/LiftRN.css'
import liftLogo from './assets/lift-logo.png'
import { overview, screens, templates, dayExercises, highlights, architectureNotes, roadmap } from './liftRNData'

/*
 * Featured section for the React Native rendition of Lift.
 * Product first: the problem, the app's screens, then a short technical strip.
 * The deeper notes sit in a collapsed <details>. All copy lives in liftRNData.js.
 */

const STATUS_LABEL = { built: 'Built', wip: 'In progress', planned: 'Planned' }

const LiftRNShowcase = ({ darkLight }) => {
    const dark = darkLight === 'dark'
    const reduceMotion = useReducedMotion()
    const line = dark ? 'border-white/25' : 'border-black/20'

    const reveal = reduceMotion
        ? {}
        : {
              initial: { opacity: 0, y: 24 },
              whileInView: { opacity: 1, y: 0 },
              viewport: { once: true, amount: 0.2 },
              transition: { duration: 0.5, ease: 'easeOut' },
          }

    return (
        <section id='lift-rn' aria-labelledby='lift-rn-title' className='w-[92vw] lg:w-4/5 max-w-6xl my-10 lg:my-16 text-left'>
            {/* Story */}
            <div className='grid lg:grid-cols-[1.1fr_1fr] gap-6 lg:gap-12 items-end'>
                <div>
                    <p className='font-NF text-xs lg:text-sm tracking-widest lift-accent'>FEATURED PROJECT · MOBILE</p>
                    <h2 id='lift-rn-title' className='font-NFB text-4xl lg:text-6xl mt-2'>{overview.name}</h2>
                    <p className='font-NFB text-xl lg:text-3xl mt-4 leading-tight'>{overview.problem}</p>
                </div>
                <div>
                    <p className='lift-muted text-sm lg:text-base leading-relaxed'>{overview.pitch}</p>
                    <div className='flex flex-wrap items-center gap-3 mt-5'>
                        <a
                            href={overview.repo}
                            target='_blank'
                            rel='noreferrer'
                            className='lift-btn font-NF text-sm px-5 py-2.5 rounded-full'
                        >
                            View code on GitHub
                        </a>
                        <span className='lift-status font-NF text-xs px-3 py-1 rounded-full'>{overview.status}</span>
                    </div>
                </div>
            </div>

            {/* Screens */}
            <motion.div {...reveal} className={'lift-stage mt-8 lg:mt-12 rounded-3xl ' + (dark ? 'lift-stage-dark' : 'lift-stage-light')}>
                <ol
                    className='lift-screens flex lg:grid lg:grid-cols-3 gap-6 lg:gap-8 px-5 py-8 lg:p-12 overflow-x-auto snap-x snap-mandatory'
                    tabIndex={0}
                    aria-label='Lift app screens. Scroll sideways to see all three.'
                >
                    {screens.map((s) => (
                        <li key={s.id} className='snap-center shrink-0 flex flex-col items-center'>
                            <Phone label={s.title}>
                                {s.id === 'home' && <HomeScreen />}
                                {s.id === 'template' && <TemplateScreen />}
                                {s.id === 'day' && <DayScreen />}
                            </Phone>
                            <div className='mt-5 w-[200px] lg:w-[230px]'>
                                <p className='font-NF text-xs tracking-widest lift-accent'>{s.step}</p>
                                <p className='font-NFB text-base lg:text-lg'>{s.title}</p>
                                <p className='lift-muted text-sm mt-1'>{s.caption}</p>
                            </div>
                        </li>
                    ))}
                </ol>
                <p className='lg:hidden lift-muted text-xs text-center pb-5 -mt-2'>Swipe to see all three screens</p>
            </motion.div>

            {/* Technical highlights */}
            <ul className={'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 mt-8 lg:mt-10 border-t ' + line}>
                {highlights.map((h) => (
                    <li key={h.title} className={'py-4 lg:py-5 lg:pr-6 border-b lg:border-b-0 ' + line}>
                        <p className='font-NFB text-sm lg:text-base'>{h.title}</p>
                        <p className='lift-muted text-sm mt-1 leading-snug'>{h.body}</p>
                    </li>
                ))}
            </ul>
            <p className='lift-muted text-xs lg:text-sm mt-3'>
                {overview.stack.join(' · ')}
            </p>

            {/* Deep dive, collapsed */}
            <details className={'lift-details mt-8 border-t border-b ' + line}>
                <summary className='font-NF text-sm lg:text-base py-4 cursor-pointer'>How it's built and what's next</summary>
                <div className='grid lg:grid-cols-2 gap-8 pb-6'>
                    <div>
                        <p className='lift-muted text-sm mb-3'>{overview.origin}</p>
                        <ul className='flex flex-col gap-2 text-sm'>
                            {architectureNotes.map((n) => (
                                <li key={n} className='leading-snug'>{n}</li>
                            ))}
                        </ul>
                    </div>
                    <ul className='flex flex-col gap-2 text-sm'>
                        {roadmap.map((r) => (
                            <li key={r.item} className='flex items-center justify-between gap-3'>
                                <span>{r.item}</span>
                                <span className={'lift-badge lift-badge-' + r.status + ' text-[11px] font-NF px-2 py-0.5 rounded-full whitespace-nowrap'}>
                                    {STATUS_LABEL[r.status]}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </details>
        </section>
    )
}

/* ------------------------------------------------------------------ */
/* Phone mockups, drawn from the app's own styles (#F8F8FF, #5D4DE4,   */
/* Nunito). They're illustrations, so they're hidden from screen       */
/* readers and the caption carries the meaning.                         */
/* ------------------------------------------------------------------ */

const Phone = ({ label, children }) => (
    <div className='lift-phone w-[200px] lg:w-[230px] aspect-[9/18.5] rounded-[2.2rem] p-[7px]' role='img' aria-label={'Lift screen: ' + label}>
        <div className='lift-phone-screen relative w-full h-full rounded-[1.8rem] overflow-hidden flex flex-col' aria-hidden='true'>
            <div className='flex justify-between items-center px-5 pt-2 text-[10px] font-semibold'>
                <span>9:41</span>
                <span className='lift-phone-notch' />
                <span>●●●</span>
            </div>
            {children}
        </div>
    </div>
)

const TabBar = () => (
    <div className='mt-auto flex justify-around border-t border-black/10 py-2 text-[9px] lift-phone-muted bg-white'>
        <span>Friends</span>
        <span className='lift-phone-accent font-bold'>Home</span>
        <span>Search</span>
    </div>
)

const HomeScreen = () => (
    <>
        <img src={liftLogo} alt='' className='w-[110px] mx-auto mt-5' />
        <div className='flex justify-between gap-2 px-3 mt-5'>
            {['Create Routines', 'My Routines'].map((b) => (
                <div key={b} className='lift-phone-tile flex-1 aspect-square rounded-[22px] flex items-center justify-center text-center text-[11px] font-bold px-1'>
                    {b}
                </div>
            ))}
        </div>
        <p className='text-[13px] font-bold px-4 mt-4'>My Lifts</p>
        <div className='mx-3 mt-1 rounded-2xl border border-black/40 p-3'>
            <p className='text-[11px] font-bold'>Push Pull Legs</p>
            <p className='text-[9px] lift-phone-muted'>3 days · public</p>
            <div className='flex gap-1 mt-2'>
                {['Push', 'Pull', 'Legs'].map((d) => (
                    <span key={d} className='lift-phone-chip text-[9px] px-2 py-0.5 rounded-full'>{d}</span>
                ))}
            </div>
        </div>
        <TabBar />
    </>
)

const TemplateScreen = () => (
    <div className='flex-1 flex flex-col justify-center lift-phone-scrim px-3'>
        <div className='bg-white rounded-2xl p-3 shadow-lg'>
            <p className='text-[13px] font-bold text-center mb-2'>Routine Style</p>
            <ul className='flex flex-col gap-1.5'>
                {templates.map((t, i) => (
                    <li
                        key={t.name}
                        className={'flex justify-between rounded-lg px-2.5 py-1.5 text-[10px] ' + (i === 1 ? 'lift-phone-selected font-bold' : 'border border-black/15')}
                    >
                        <span className={i === 1 ? 'lift-phone-invert' : ''}>{t.name}</span>
                        <span className={i === 1 ? 'lift-phone-invert' : 'lift-phone-muted'}>{t.days} days</span>
                    </li>
                ))}
            </ul>
        </div>
    </div>
)

const DayScreen = () => (
    <>
        <div className='flex items-center justify-between px-4 mt-3'>
            <p className='text-[13px] font-bold'>Push Pull Legs</p>
            <span className='lift-phone-save text-[9px] font-bold px-2.5 py-1 rounded-full'>
                <span className='lift-phone-invert'>Save</span>
            </span>
        </div>
        <div className='flex mt-3 text-[10px] border-b border-black/10'>
            {['Push', 'Pull', 'Legs'].map((d, i) => (
                <span key={d} className={'flex-1 text-center pb-1.5 ' + (i === 0 ? 'lift-phone-accent font-bold lift-phone-tab-active' : 'lift-phone-muted')}>
                    {d}
                </span>
            ))}
        </div>
        <ul className='flex flex-col gap-2 px-3 mt-3'>
            {dayExercises.map((e) => (
                <li key={e.name} className='bg-white rounded-xl px-3 py-2 shadow-sm'>
                    <p className='text-[11px] font-bold'>{e.name}</p>
                    <p className={'text-[9px] ' + (e.note ? 'lift-phone-muted italic' : 'lift-phone-muted')}>{e.detail}</p>
                </li>
            ))}
        </ul>
        <div className='lift-phone-tile mx-auto mt-3 rounded-full px-4 py-1.5 text-[10px] font-bold'>+ Add Exercises</div>
    </>
)

export default LiftRNShowcase
