import React, { useState } from 'react'
import { motion, AnimatePresence, MotionConfig } from 'framer-motion'
import '../../css/LiftRN.css'
import { lift, flow } from './liftRNData'

/*
 * Featured case study card for the React Native rendition of Lift.
 * Built to be read in under a minute: problem, what was built, key
 * decisions, stack, links, and a short screen flow. Copy is in liftRNData.js.
 */

const LiftRNShowcase = ({ darkLight, isSmallViewport }) => {
    const dark = darkLight === 'dark'

    return (
        <MotionConfig reducedMotion='user'>
            <motion.section
                id='lift-rn'
                aria-labelledby='lift-rn-title'
                className={'lift-card w-[92vw] lg:w-4/5 max-w-6xl my-10 lg:my-16 text-left rounded-2xl border-2 p-5 sm:p-8 lg:p-12 ' + (dark ? 'border-white/40 bg-white/5' : 'border-black bg-white/70')}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
            >
                <div className='flex flex-col lg:flex-row gap-10 lg:gap-14'>
                    <div className='flex-1 min-w-0'>
                        <Header />
                        <div className='mt-6 lg:mt-8 flex flex-col gap-5'>
                            <Block label='The problem'>{lift.problem}</Block>
                            <Block label='What I built'>{lift.built}</Block>
                            <Block label='Key decisions'>
                                <ul className='flex flex-col gap-2'>
                                    {lift.decisions.map((d) => (
                                        <li key={d} className='flex gap-2'>
                                            <span aria-hidden='true' className='lift-accent font-NFB'>→</span>
                                            <span>{d}</span>
                                        </li>
                                    ))}
                                </ul>
                            </Block>
                        </div>
                        <ul className='flex flex-wrap gap-2 mt-6' aria-label='Tech stack'>
                            {lift.stack.map((s) => (
                                <li key={s} className={'font-NF text-[11px] lg:text-xs px-2.5 py-1 rounded-md border ' + (dark ? 'border-white/30' : 'border-black/30')}>
                                    {s}
                                </li>
                            ))}
                        </ul>
                        <div className='flex flex-wrap items-center gap-3 mt-7'>
                            <a href={lift.repo} target='_blank' rel='noreferrer' className='lift-btn font-NF text-sm px-5 py-2.5 rounded-xl'>
                                View the code on GitHub
                            </a>
                        </div>
                        <Roadmap dark={dark} />
                    </div>
                    <Demo isSmallViewport={isSmallViewport} />
                </div>
            </motion.section>
        </MotionConfig>
    )
}

const Header = () => (
    <div>
        <div className='flex flex-wrap items-center gap-x-3 gap-y-1 font-NF text-[11px] lg:text-xs tracking-widest'>
            <span className='lift-accent'>FEATURED PROJECT</span>
            <span className='flex items-center gap-1.5 lift-muted'>
                <span aria-hidden='true' className='inline-block h-2 w-2 rounded-full bg-amber-500' />
                {lift.status.toUpperCase()}
            </span>
        </div>
        <h2 id='lift-rn-title' className='font-NFB text-4xl lg:text-6xl leading-none mt-3'>
            {lift.name}
        </h2>
        <p className='font-NF text-base lg:text-xl mt-2'>{lift.subtitle}</p>
    </div>
)

const Block = ({ label, children }) => (
    <div className='grid sm:grid-cols-[8.5rem_1fr] gap-1 sm:gap-4'>
        <p className='font-NF text-[11px] lg:text-xs tracking-widest lift-accent pt-0.5'>{label.toUpperCase()}</p>
        <div className='text-sm lg:text-base leading-relaxed'>{children}</div>
    </div>
)

const Roadmap = ({ dark }) => (
    <details className={'lift-details mt-7 border-t pt-4 ' + (dark ? 'border-white/25' : 'border-black/25')}>
        <summary className='font-NF text-xs lg:text-sm cursor-pointer select-none'>What's built and what's next</summary>
        <div className='grid sm:grid-cols-2 gap-4 mt-4 text-sm'>
            <List title='Working now' items={lift.built_list} dot='bg-green-500' />
            <List title='Up next' items={lift.next_list} dot='bg-amber-500' />
        </div>
    </details>
)

const List = ({ title, items, dot }) => (
    <div>
        <p className='font-NF text-[11px] tracking-widest lift-muted mb-2'>{title.toUpperCase()}</p>
        <ul className='flex flex-col gap-1.5'>
            {items.map((i) => (
                <li key={i} className='flex items-start gap-2'>
                    <span aria-hidden='true' className={'mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full ' + dot} />
                    {i}
                </li>
            ))}
        </ul>
    </div>
)

/* ------------------------------------------------------------------ */
/* Demo: a recording when one exists, otherwise a 3-step screen flow   */
/* ------------------------------------------------------------------ */

const Demo = ({ isSmallViewport }) => {
    const [step, setStep] = useState(0)
    const scale = isSmallViewport ? 0.85 : 1
    const hasRecording = lift.demoVideo || lift.demoImage

    return (
        <figure className='flex flex-col items-center shrink-0 m-0'>
            <Phone scale={scale}>
                {lift.demoVideo ? (
                    <video src={lift.demoVideo} className='w-full h-full object-cover' autoPlay muted loop playsInline aria-label='Screen recording of Lift' />
                ) : lift.demoImage ? (
                    <img src={lift.demoImage} className='w-full h-full object-cover' alt='Screen recording of Lift' />
                ) : (
                    <div className='absolute inset-0 pt-10 px-3 pb-3 flex flex-col'>
                        <AnimatePresence mode='wait' initial={false}>
                            <motion.div
                                key={step}
                                className='flex flex-col h-full'
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <Screen {...flow[step].screen} />
                            </motion.div>
                        </AnimatePresence>
                    </div>
                )}
            </Phone>
            {!hasRecording && (
                <figcaption className='mt-5 flex flex-col items-center gap-2'>
                    <div className='flex gap-1.5' role='group' aria-label='Screen flow'>
                        {flow.map((f, i) => (
                            <button
                                key={f.label}
                                type='button'
                                onClick={() => setStep(i)}
                                aria-pressed={i === step}
                                className={'lift-step whitespace-nowrap font-NF text-[11px] px-2.5 py-1.5 rounded-lg border ' + (i === step ? 'lift-step-on' : '')}
                            >
                                {i + 1}. {f.label}
                            </button>
                        ))}
                    </div>
                    <span className='font-NF text-[10px] lift-muted tracking-wide'>Mockup of the app's screens · recording coming soon</span>
                </figcaption>
            )}
        </figure>
    )
}

const Phone = ({ children, scale }) => (
    <div
        className='lift-phone relative bg-[#F8F8FF] border-[7px] border-[#111] rounded-[2.2rem] overflow-hidden shadow-xl'
        style={{ width: 230 * scale, height: 460 * scale, fontFamily: 'Nunito, sans-serif' }}
    >
        <div className='absolute top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#111] rounded-full z-10' />
        {children}
    </div>
)

const Screen = ({ header, list = [], active, tabs, add, saved }) => (
    <>
        {header && <p className='font-black text-base text-center mb-3'>{header}</p>}
        {tabs && (
            <div className='flex justify-around border-b border-gray-300 mb-3 text-xs font-bold'>
                {tabs.map((t, i) => (
                    <span key={t} className={'pb-1.5 ' + (i === 0 ? 'lift-phone-accent border-b-2 border-[#5D4DE4]' : 'lift-phone-muted')}>
                        {t}
                    </span>
                ))}
            </div>
        )}
        {saved ? (
            <div className='flex-1 flex flex-col items-center justify-center gap-3 text-center'>
                <div className='w-14 h-14 rounded-full bg-[#5D4DE4] flex items-center justify-center'>
                    <span className='lift-phone-invert text-2xl font-black'>✓</span>
                </div>
                <p className='font-black text-sm'>Routine saved</p>
                <p className='lift-phone-muted text-[11px] px-3'>3 days · 9 exercises<br />synced to your account</p>
            </div>
        ) : (
            <div className='flex flex-col gap-2'>
                {list.map((item, i) => (
                    <div
                        key={item}
                        className={'rounded-xl border px-3 py-2.5 text-xs font-bold ' + (i === active ? 'border-[#5D4DE4] bg-[#5D4DE4]/10 lift-phone-accent' : 'border-gray-300 bg-white')}
                    >
                        {item}
                    </div>
                ))}
                {add && <div className='rounded-xl border border-dashed border-[#5D4DE4] px-3 py-2.5 text-xs font-bold text-center lift-phone-accent'>{add}</div>}
            </div>
        )}
    </>
)

export default LiftRNShowcase
