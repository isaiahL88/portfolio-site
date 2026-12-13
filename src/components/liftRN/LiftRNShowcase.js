import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import '../../css/LiftRN.css'
import {
    overview,
    architecture,
    screenMap,
    creationFlow,
    routineDoc,
    routineLogDoc,
    exerciseMix,
    exerciseKinds,
    editStates,
    roadmap,
    comparison,
} from './liftRNData'

/*
 * Featured, in-depth section for the React Native rendition of Lift.
 * All copy lives in liftRNData.js; this file is layout and visuals only.
 */

const ACCENT = '#5D3FD3'
const APP_ACCENT = '#5D4DE4' // the purple the app itself uses

const STATUS_LABEL = { built: 'Built', wip: 'In progress', planned: 'Planned' }

const fadeUp = {
    initial: { opacity: 0, y: 40 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.15 },
    transition: { duration: 0.6, ease: 'easeOut' },
}

const LiftRNShowcase = ({ darkLight, isSmallViewport }) => {
    const dark = darkLight === 'dark'
    const card = 'border-2 rounded-xl ' + (dark ? 'border-white/40 bg-white/5' : 'border-black bg-white/70')
    const softCard = 'border rounded-lg ' + (dark ? 'border-white/25 bg-white/5' : 'border-black/30 bg-white/60')

    return (
        <section id='lift-rn' className='w-[92vw] lg:w-4/5 max-w-6xl flex flex-col gap-16 lg:gap-24 my-10 lg:my-20 text-left'>
            <Hero card={card} softCard={softCard} dark={dark} isSmallViewport={isSmallViewport} />
            <Architecture card={card} softCard={softCard} dark={dark} />
            <ScreenMap card={card} />
            <CreationFlow card={card} softCard={softCard} dark={dark} />
            <SharedState card={card} softCard={softCard} dark={dark} />
            <DataModel card={card} softCard={softCard} dark={dark} />
            <Comparison card={card} dark={dark} />
            <Roadmap card={card} softCard={softCard} />
            <div className={'w-full h-0 border-t-2 ' + (dark ? 'border-white/40' : 'border-black')} />
        </section>
    )
}

/* ------------------------------------------------------------------ */
/* Shared bits                                                         */
/* ------------------------------------------------------------------ */

const SectionTitle = ({ index, title, subtitle }) => (
    <div className='mb-6 lg:mb-8'>
        <p className='font-NF text-xs lg:text-sm tracking-widest lift-accent'>{String(index).padStart(2, '0')} / LIFT RN</p>
        <h2 className='font-NFB text-2xl lg:text-4xl mt-1'>{title}</h2>
        {subtitle && <p className='lift-muted mt-2 max-w-3xl text-sm lg:text-base'>{subtitle}</p>}
    </div>
)

const StatusBadge = ({ status }) => (
    <span className={'lift-badge lift-badge-' + status + ' text-[10px] lg:text-xs font-NF px-2 py-0.5 rounded-full whitespace-nowrap'}>
        {STATUS_LABEL[status]}
    </span>
)

const Code = ({ children, className = '' }) => {
    const lines = String(children).split('\n')
    return (
        <pre className={'lift-code bg-[#17153c] rounded-lg p-4 text-[11px] lg:text-[13px] leading-relaxed overflow-x-auto ' + className}>
            <code>
                {lines.map((line, i) => (
                    <div key={i}>{highlight(line)}</div>
                ))}
            </code>
        </pre>
    )
}

// Tiny highlighter: comments, "keys":, "strings" and numbers.
function highlight(line) {
    const commentAt = line.indexOf('//')
    const body = commentAt >= 0 ? line.slice(0, commentAt) : line
    const comment = commentAt >= 0 ? line.slice(commentAt) : ''
    const out = []
    const re = /("(?:[^"\\]|\\.)*")(\s*:)?|\b(\d+)\b/g
    let last = 0
    let m
    while ((m = re.exec(body)) !== null) {
        if (m.index > last) out.push(body.slice(last, m.index))
        if (m[1]) {
            out.push(<span key={m.index} className={m[2] ? 'lift-tok-key' : 'lift-tok-str'}>{m[1]}</span>)
            if (m[2]) out.push(m[2])
        } else {
            out.push(<span key={m.index} className='lift-tok-num'>{m[3]}</span>)
        }
        last = re.lastIndex
    }
    out.push(body.slice(last))
    if (comment) out.push(<span key='c' className='lift-tok-com'>{comment}</span>)
    return out.length ? out : ' '
}

const Phone = ({ children, scale = 1, className = '' }) => (
    <div
        className={'lift-phone relative shrink-0 bg-[#F8F8FF] border-[7px] border-[#111] rounded-[2.4rem] overflow-hidden shadow-2xl ' + className}
        style={{ width: 230 * scale, height: 470 * scale, fontFamily: 'Nunito, sans-serif' }}
    >
        <div className='absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 bg-[#111] rounded-full z-10' />
        <div className='absolute inset-0 pt-10 px-3 pb-3 flex flex-col'>{children}</div>
    </div>
)

/* ------------------------------------------------------------------ */
/* 01 Hero                                                             */
/* ------------------------------------------------------------------ */

const Hero = ({ card, softCard, dark, isSmallViewport }) => (
    <motion.div {...fadeUp} className={card + ' p-6 lg:p-12 overflow-hidden relative'}>
        <div
            className='absolute -right-24 -top-24 w-96 h-96 rounded-full blur-3xl opacity-30 pointer-events-none'
            style={{ background: ACCENT }}
        />
        <div className='flex flex-col lg:flex-row gap-10 lg:gap-16 items-center relative'>
            <div className='flex-1'>
                <p className='font-NF text-xs lg:text-sm tracking-widest lift-accent'>FEATURED PROJECT</p>
                <h2 className='font-NFB text-5xl lg:text-8xl leading-none mt-2'>{overview.name}</h2>
                <p className='font-NF text-lg lg:text-2xl mt-2'>{overview.edition}</p>
                <div className='flex items-center gap-2 mt-4'>
                    <span className='relative flex h-3 w-3'>
                        <span className='animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75' />
                        <span className='relative inline-flex rounded-full h-3 w-3 bg-amber-500' />
                    </span>
                    <span className='font-NF text-xs lg:text-sm'>{overview.status}</span>
                </div>
                <p className='text-lg lg:text-xl font-semibold mt-6'>{overview.tagline}</p>
                <p className='lift-muted mt-3 text-sm lg:text-base leading-relaxed'>{overview.summary}</p>
                <div className='flex flex-wrap gap-2 mt-6'>
                    {overview.stack.map((s) => (
                        <span key={s.name} title={s.note} className={softCard + ' px-3 py-1 text-xs lg:text-sm font-NF'}>
                            {s.name}
                        </span>
                    ))}
                </div>
                <motion.a
                    href={overview.repo}
                    target='_blank'
                    rel='noreferrer'
                    className='inline-block mt-6 font-NF text-sm font-black lift-accent border-2 rounded-2xl px-4 py-2'
                    style={{ borderColor: dark ? '#a594f9' : ACCENT }}
                    whileHover={{ scale: 1.05 }}
                >
                    View the code on GitHub
                </motion.a>
            </div>
            <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            >
                <Phone scale={isSmallViewport ? 0.9 : 1.1}>
                    <HomeScreenMock />
                </Phone>
            </motion.div>
        </div>
        <div className='grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-4 mt-10 relative'>
            {overview.stats.map((s, i) => (
                <motion.div
                    key={s.label}
                    className={softCard + ' p-4 text-center'}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 * i, duration: 0.4 }}
                >
                    <p className='font-NFB text-3xl lg:text-5xl lift-accent'>{s.value}</p>
                    <p className='font-NF text-[11px] lg:text-xs mt-1'>{s.label}</p>
                </motion.div>
            ))}
        </div>
    </motion.div>
)

// A faithful sketch of components/HomeScreen.js
const HomeScreenMock = () => (
    <div className='flex flex-col items-center h-full'>
        <div className='self-end w-7 h-7 rounded-full border border-gray-400 bg-white -mt-1' />
        <p className='lift-phone-accent text-3xl font-black tracking-tight -mt-1' style={{ fontFamily: 'Nunito, sans-serif' }}>LIFT</p>
        <div className='flex gap-2 w-full mt-3'>
            {['Create Routines', 'My Routines'].map((t) => (
                <div
                    key={t}
                    className='flex-1 aspect-square rounded-[1.4rem] bg-[#F9F9FB] border flex items-center justify-center text-center text-sm font-black leading-tight p-2 shadow-sm'
                    style={{ borderColor: APP_ACCENT + '88' }}
                >
                    {t}
                </div>
            ))}
        </div>
        <p className='self-start font-black text-lg mt-3'>My Lifts</p>
        <div className='w-full h-20 rounded-xl border border-gray-500/50 p-2 flex items-end gap-1'>
            {[40, 65, 50, 80, 60, 90, 75].map((h, i) => (
                <motion.div
                    key={i}
                    className='flex-1 rounded-sm'
                    style={{ background: APP_ACCENT, opacity: 0.25 + i * 0.1 }}
                    initial={{ height: 0 }}
                    whileInView={{ height: h + '%' }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + i * 0.08, duration: 0.5 }}
                />
            ))}
        </div>
        <p className='self-start font-black text-lg mt-3'>Featured</p>
        <div className='w-full border-t border-gray-500/50' />
        <div className='mt-auto w-full flex justify-around border-t border-gray-300 pt-2 text-[10px] lift-phone-muted'>
            <span>Friends</span>
            <span className='lift-phone-accent font-bold'>Home</span>
            <span>Search</span>
        </div>
    </div>
)

/* ------------------------------------------------------------------ */
/* 02 Architecture                                                     */
/* ------------------------------------------------------------------ */

const Architecture = ({ card, softCard, dark }) => {
    const allNodes = architecture.flatMap((l) => l.nodes)
    const [selected, setSelected] = useState('ctx')
    const node = allNodes.find((n) => n.id === selected)

    return (
        <motion.div {...fadeUp}>
            <SectionTitle
                index={1}
                title='How it fits together'
                subtitle='Five layers, from the Expo runtime down to Firestore. Click any block to see what it does and where it lives in the code.'
            />
            <div className={card + ' p-4 lg:p-8 flex flex-col lg:flex-row gap-6 lg:gap-10'}>
                <div className='flex-1 flex flex-col items-stretch'>
                    {architecture.map((layer, li) => (
                        <React.Fragment key={layer.layer}>
                            <div className='flex items-center gap-3'>
                                <p className='font-NF text-[10px] lg:text-xs w-16 lg:w-24 shrink-0 text-right lift-muted'>{layer.layer.toUpperCase()}</p>
                                <div className='flex-1 flex gap-2 lg:gap-3'>
                                    {layer.nodes.map((n) => {
                                        const active = n.id === selected
                                        return (
                                            <motion.button
                                                key={n.id}
                                                onClick={() => setSelected(n.id)}
                                                onMouseEnter={() => setSelected(n.id)}
                                                className={'flex-1 text-left rounded-lg border-2 px-3 py-2 lg:py-3 transition-colors ' + (active ? '' : dark ? 'border-white/30' : 'border-black/40')}
                                                style={active ? { borderColor: ACCENT, background: ACCENT + (dark ? '55' : '22') } : {}}
                                                whileHover={{ scale: 1.03 }}
                                                whileTap={{ scale: 0.98 }}
                                            >
                                                <p className='font-NFB text-xs lg:text-sm'>{n.title}</p>
                                                {n.file && <p className='font-mono text-[9px] lg:text-[11px] lift-muted truncate'>{n.file}</p>}
                                            </motion.button>
                                        )
                                    })}
                                </div>
                            </div>
                            {li < architecture.length - 1 && <FlowConnector dark={dark} delay={li * 0.3} />}
                        </React.Fragment>
                    ))}
                </div>
                <div className='lg:w-[38%]'>
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={node.id}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.25 }}
                            className={softCard + ' p-5 lg:p-6 lg:sticky lg:top-6'}
                        >
                            <p className='font-NF text-[10px] tracking-widest lift-accent'>
                                {architecture.find((l) => l.nodes.includes(node)).layer.toUpperCase()}
                            </p>
                            <h3 className='font-NFB text-xl lg:text-2xl mt-1'>{node.title}</h3>
                            {node.file && <p className='font-mono text-xs mt-1 lift-muted'>{node.file}</p>}
                            <p className='mt-4 text-sm lg:text-base leading-relaxed'>{node.detail}</p>
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    )
}

const FlowConnector = ({ dark, delay }) => (
    <div className='flex items-center gap-3'>
        <div className='w-16 lg:w-24 shrink-0' />
        <div className='flex-1 flex justify-center'>
            <div className={'relative w-[2px] h-7 ' + (dark ? 'bg-white/30' : 'bg-black/30')}>
                <motion.div
                    className='absolute left-1/2 -translate-x-1/2 w-2 h-2 rounded-full'
                    style={{ background: ACCENT }}
                    animate={{ top: ['-10%', '90%'], opacity: [0, 1, 0] }}
                    transition={{ duration: 1.4, repeat: Infinity, delay, ease: 'easeInOut' }}
                />
            </div>
        </div>
    </div>
)

/* ------------------------------------------------------------------ */
/* 03 Screen map                                                       */
/* ------------------------------------------------------------------ */

const ScreenMap = ({ card }) => (
    <motion.div {...fadeUp}>
        <SectionTitle
            index={2}
            title='Screen map'
            subtitle='Every screen and how the navigators nest. Routine screens are top tab navigators that build one tab per workout day, or per exercise in play mode.'
        />
        <div className={card + ' p-4 lg:p-8 flex flex-col lg:flex-row gap-6'}>
            <div className='lift-tree flex-1 -ml-6 text-sm lg:text-base'>
                <ul>
                    <TreeNode node={screenMap} depth={0} />
                </ul>
            </div>
            <div className='lg:w-56 flex lg:flex-col lg:items-start gap-2 lg:gap-3 flex-wrap'>
                <p className='font-NF text-xs w-full'>LEGEND</p>
                {Object.keys(STATUS_LABEL).map((s) => (
                    <StatusBadge key={s} status={s} />
                ))}
                <span className='text-xs flex items-center gap-1'>
                    <span className='inline-block w-3 h-3 rounded-sm' style={{ background: ACCENT }} /> Navigator
                </span>
            </div>
        </div>
    </motion.div>
)

const TreeNode = ({ node, depth }) => (
    <motion.li
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ delay: depth * 0.15, duration: 0.4 }}
        className='py-1.5'
    >
        <div className='flex flex-wrap items-center gap-2 min-h-[1.8rem]'>
            {node.kind === 'navigator' ? (
                <span className='lift-badge text-xs lg:text-sm font-NFB px-2.5 py-1 rounded-md' style={{ background: ACCENT, color: '#fff' }}>
                    <span style={{ color: '#fff' }}>{node.name}</span>
                </span>
            ) : (
                <span className='font-NFB text-xs lg:text-sm'>{node.name}</span>
            )}
            {node.status && <StatusBadge status={node.status} />}
            {node.note && <span className='lift-muted text-xs lg:text-sm'>{node.note}</span>}
        </div>
        {node.children && (
            <ul>
                {node.children.map((c) => (
                    <TreeNode key={c.name} node={c} depth={depth + 1} />
                ))}
            </ul>
        )}
    </motion.li>
)

/* ------------------------------------------------------------------ */
/* 04 Routine creation flow                                            */
/* ------------------------------------------------------------------ */

const CreationFlow = ({ card, softCard, dark }) => {
    const [step, setStep] = useState(0)
    const [auto, setAuto] = useState(true)

    useEffect(() => {
        if (!auto) return
        const t = setTimeout(() => setStep((s) => (s + 1) % creationFlow.length), 4000)
        return () => clearTimeout(t)
    }, [step, auto])

    const pick = (i) => {
        setAuto(false)
        setStep(i)
    }
    const current = creationFlow[step]

    return (
        <motion.div {...fadeUp}>
            <SectionTitle
                index={3}
                title='Building a routine'
                subtitle='The core loop of the app, step by step. One screen, RoutineBrowse, handles both creating and browsing a routine; modals guide the first run.'
            />
            <div className={card + ' p-4 lg:p-10 flex flex-col lg:flex-row gap-8 lg:gap-12 items-center lg:items-start'}>
                <div className='flex flex-col items-center gap-4'>
                    <Phone>
                        <AnimatePresence mode='wait'>
                            <motion.div
                                key={step}
                                className='h-full flex flex-col'
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -30 }}
                                transition={{ duration: 0.3 }}
                            >
                                <FlowScreen screen={current.screen} />
                            </motion.div>
                        </AnimatePresence>
                    </Phone>
                    <div className='flex gap-1.5'>
                        {creationFlow.map((_, i) => (
                            <button
                                key={i}
                                aria-label={'Step ' + (i + 1)}
                                onClick={() => pick(i)}
                                className='h-2 rounded-full transition-all'
                                style={{ width: i === step ? 24 : 8, background: i === step ? ACCENT : dark ? '#ffffff55' : '#00000033' }}
                            />
                        ))}
                    </div>
                </div>
                <div className='flex-1 w-full flex flex-col gap-2'>
                    {creationFlow.map((s, i) => {
                        const active = i === step
                        return (
                            <motion.button
                                key={s.title}
                                onClick={() => pick(i)}
                                className={'text-left rounded-lg border-2 p-3 lg:p-4 transition-colors ' + (active ? '' : dark ? 'border-white/20' : 'border-black/20')}
                                style={active ? { borderColor: ACCENT, background: ACCENT + (dark ? '40' : '14') } : {}}
                                layout
                            >
                                <div className='flex items-center gap-3'>
                                    <span
                                        className='lift-badge w-7 h-7 shrink-0 rounded-full flex items-center justify-center font-NFB text-xs'
                                        style={{ background: active ? ACCENT : dark ? '#ffffff22' : '#00000011' }}
                                    >
                                        <span style={active || dark ? { color: '#fff' } : {}}>{i + 1}</span>
                                    </span>
                                    <span className='font-NFB text-sm lg:text-base'>{s.title}</span>
                                </div>
                                <AnimatePresence initial={false}>
                                    {active && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className='overflow-hidden'
                                        >
                                            <p className='text-sm mt-3 ml-10'>{s.caption}</p>
                                            <div className='ml-10 mt-3'>
                                                <Code className='!p-3'>{s.code}</Code>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.button>
                        )
                    })}
                </div>
            </div>
        </motion.div>
    )
}

// Renders the mini-screen described by a creationFlow step.
const FlowScreen = ({ screen }) => (
    <div className='flex flex-col h-full gap-2'>
        {screen.tabs && (
            <div className='flex border-b border-gray-300 text-xs'>
                {screen.tabs.map((t, i) => (
                    <div key={t} className={'flex-1 text-center pb-1.5 ' + (i === 0 ? 'font-bold border-b-2' : 'lift-phone-muted')} style={i === 0 ? { borderColor: APP_ACCENT } : {}}>
                        {t}
                    </div>
                ))}
            </div>
        )}
        {screen.search && (
            <div className='rounded-full bg-[#ece9f7] px-3 py-2 text-xs flex items-center gap-2'>
                <span className='lift-phone-muted'>⌕</span>
                <span>{screen.search}</span>
                <motion.span className='w-[1px] h-3 bg-gray-800' animate={{ opacity: [1, 0] }} transition={{ repeat: Infinity, duration: 0.8 }} />
            </div>
        )}
        {screen.header && <p className='font-black text-xl text-center mt-2'>{screen.header}</p>}
        {screen.inputs &&
            screen.inputs.map((t) => (
                <div key={t} className='rounded-full border border-gray-400 px-3 py-2 text-xs'>
                    {t}
                </div>
            ))}
        {screen.list &&
            screen.list.map((t, i) => {
                const isAdd = t.startsWith('+')
                const active = screen.active === i
                return (
                    <motion.div
                        key={t}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.06 * i }}
                        className={'rounded-xl border px-3 py-2 text-xs ' + (isAdd ? 'text-center lift-phone-accent font-bold border-dashed' : 'bg-white')}
                        style={{ borderColor: active || isAdd ? APP_ACCENT : '#5D4DE455', background: active ? '#5D4DE41a' : undefined }}
                    >
                        {t}
                    </motion.div>
                )
            })}
        {screen.chips && (
            <div className='flex justify-center gap-2 mt-2'>
                {screen.chips.map((c) => (
                    <div key={c} className='rounded-lg border border-gray-400 px-3 py-3 text-sm font-bold bg-white'>
                        {c}
                    </div>
                ))}
            </div>
        )}
        {screen.toggles && (
            <div className='flex justify-around mt-2 text-[11px]'>
                {screen.toggles.map((t) => (
                    <div key={t} className='flex flex-col items-center gap-1'>
                        <span>{t}</span>
                        <span className='w-8 h-4 rounded-full bg-gray-400 relative'>
                            <span className='absolute left-0.5 top-0.5 w-3 h-3 rounded-full bg-white' />
                        </span>
                    </div>
                ))}
            </div>
        )}
        {screen.cloud && (
            <div className='flex-1 flex flex-col items-center justify-center gap-3'>
                <motion.div
                    className='w-16 h-16 rounded-full flex items-center justify-center text-3xl'
                    style={{ background: APP_ACCENT }}
                    initial={{ scale: 0 }}
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.5 }}
                >
                    <span className='lift-phone-invert'>✓</span>
                </motion.div>
                <p className='text-xs text-center lift-phone-muted px-4'>users/&#123;uid&#125;/user-routines/&#123;id&#125;</p>
            </div>
        )}
        {screen.button && (
            <div className='mt-auto mx-auto rounded-full border px-6 py-2 text-sm' style={{ borderColor: APP_ACCENT }}>
                {screen.button}
            </div>
        )}
    </div>
)

/* ------------------------------------------------------------------ */
/* 05 Shared state                                                     */
/* ------------------------------------------------------------------ */

const SharedState = ({ card, softCard, dark }) => {
    const [state, setState] = useState(0)
    const line = dark ? '#ffffff66' : '#00000055'
    const days = ['Push', 'Pull', 'Legs']
    const paths = ['M300 92 C300 140 100 130 100 180', 'M300 92 L300 180', 'M300 92 C300 140 500 130 500 180']

    return (
        <motion.div {...fadeUp}>
            <SectionTitle
                index={4}
                title='One routine, many screens'
                subtitle='Each day of a routine is its own tab, yet they all edit the same object. RoutineBrowse lifts that state into a React Context so every DayScreen reads and writes one shared copy.'
            />
            <div className='grid lg:grid-cols-5 gap-6'>
                <div className={card + ' p-4 lg:p-6 lg:col-span-3'}>
                    <svg viewBox='0 0 600 260' className='w-full h-auto'>
                        {paths.map((d, i) => (
                            <g key={i}>
                                <path id={'lift-ctx-' + i} d={d} fill='none' stroke={line} strokeWidth='2' strokeDasharray='6 6' />
                                <circle r='6' fill={ACCENT}>
                                    <animateMotion dur='2.4s' repeatCount='indefinite' begin={i * 0.4 + 's'}>
                                        <mpath href={'#lift-ctx-' + i} />
                                    </animateMotion>
                                </circle>
                                <circle r='5' fill='#14b8a6'>
                                    <animateMotion dur='2.4s' repeatCount='indefinite' begin={1.2 + i * 0.4 + 's'} keyPoints='1;0' keyTimes='0;1' calcMode='linear'>
                                        <mpath href={'#lift-ctx-' + i} />
                                    </animateMotion>
                                </circle>
                            </g>
                        ))}
                        <rect x='150' y='12' width='300' height='80' rx='14' fill={ACCENT} />
                        <text x='300' y='40' textAnchor='middle' fill='#fff' fontSize='17' fontWeight='700'>RoutineBrowse · Context.Provider</text>
                        <text x='300' y='66' textAnchor='middle' fill='#e0dbff' fontSize='14' fontFamily='monospace'>editMode · splitDays · activeTab</text>
                        {days.map((d, i) => (
                            <g key={d}>
                                <rect x={30 + i * 200} y='180' width='140' height='62' rx='12' fill={dark ? '#1e1b4b' : '#ffffff'} stroke={dark ? '#a594f9' : '#111'} strokeWidth='2' />
                                <text x={100 + i * 200} y='206' textAnchor='middle' fill={dark ? '#fff' : '#111'} fontSize='15' fontWeight='700'>DayScreen</text>
                                <text x={100 + i * 200} y='228' textAnchor='middle' fill={dark ? '#cbd5e1' : '#555'} fontSize='13'>{d}</text>
                            </g>
                        ))}
                        <text x='175' y='132' textAnchor='end' fill={ACCENT} fontSize='12' fontWeight='700'>useContext(Context)</text>
                        <text x='425' y='132' fill='#14b8a6' fontSize='12' fontWeight='700'>setSplitDays(...)</text>
                    </svg>
                    <p className='lift-muted text-xs lg:text-sm mt-3'>
                        Each DayScreen also reports itself as the <span className='font-mono'>activeTab</span> when focused, so the Play button knows which day to start.
                    </p>
                </div>
                <div className={card + ' p-4 lg:p-6 lg:col-span-2 flex flex-col'}>
                    <p className='font-NFB text-base lg:text-lg'>Edit → stage → save</p>
                    <p className='lift-muted text-xs lg:text-sm mt-1'>Nothing touches Firestore until Save, so a whole session of edits can be cancelled.</p>
                    <div className='flex items-center justify-between mt-5'>
                        {editStates.map((s, i) => (
                            <React.Fragment key={s.id}>
                                <motion.button
                                    onClick={() => setState(i)}
                                    onMouseEnter={() => setState(i)}
                                    className='w-14 h-14 lg:w-16 lg:h-16 rounded-full border-2 flex items-center justify-center font-NF text-[9px] lg:text-[10px]'
                                    style={{
                                        borderColor: i === state ? ACCENT : line,
                                        background: i === state ? ACCENT : 'transparent',
                                    }}
                                    whileHover={{ scale: 1.08 }}
                                >
                                    <span style={i === state ? { color: '#fff' } : {}}>{s.title.toUpperCase()}</span>
                                </motion.button>
                                {i < editStates.length - 1 && <span className='lift-muted text-lg'>→</span>}
                            </React.Fragment>
                        ))}
                    </div>
                    <AnimatePresence mode='wait'>
                        <motion.div
                            key={state}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }}
                            className={softCard + ' p-4 mt-5 text-sm flex-1'}
                        >
                            <p className='font-NFB lift-accent text-xs mb-1'>{editStates[state].title.toUpperCase()}</p>
                            {editStates[state].detail}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    )
}

/* ------------------------------------------------------------------ */
/* 06 Data model                                                       */
/* ------------------------------------------------------------------ */

const DataModel = ({ card, softCard, dark }) => {
    const total = exerciseMix.reduce((a, b) => a + b.count, 0)
    const mixColors = [ACCENT, '#14b8a6', '#f59e0b']
    return (
        <motion.div {...fadeUp}>
            <SectionTitle
                index={5}
                title='Data model'
                subtitle='A routine is one Firestore document: an ordered list of day names plus a map from each day to its exercises. Keeping order and content separate makes adding, renaming and removing days cheap.'
            />
            <div className='grid lg:grid-cols-2 gap-6'>
                <div className={card + ' p-4 lg:p-6'}>
                    <p className='font-NFB text-base lg:text-lg mb-3'>Routine document</p>
                    <Code>{routineDoc}</Code>
                </div>
                <div className='flex flex-col gap-6'>
                    <div className={card + ' p-4 lg:p-6'}>
                        <p className='font-NFB text-base lg:text-lg'>Three kinds of exercise</p>
                        <div className='grid sm:grid-cols-3 gap-3 mt-4'>
                            {exerciseKinds.map((k, i) => (
                                <motion.div
                                    key={k.title}
                                    className={softCard + ' p-3'}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <p className='font-NFB text-sm lift-accent'>{k.title}</p>
                                    <p className='font-mono text-[11px] mt-1'>{k.example}</p>
                                    <p className='lift-muted text-xs mt-2'>{k.detail}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                    <div className={card + ' p-4 lg:p-6'}>
                        <div className='flex justify-between items-baseline'>
                            <p className='font-NFB text-base lg:text-lg'>Bundled exercise library</p>
                            <p className='font-NF text-xs'>{total} exercises</p>
                        </div>
                        <div className={'flex h-6 rounded-full overflow-hidden mt-4 ' + (dark ? 'bg-white/10' : 'bg-black/10')}>
                            {exerciseMix.map((m, i) => (
                                <motion.div
                                    key={m.label}
                                    style={{ background: mixColors[i % mixColors.length] }}
                                    initial={{ width: 0 }}
                                    whileInView={{ width: (m.count / total) * 100 + '%' }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: i * 0.2 }}
                                />
                            ))}
                        </div>
                        <div className='flex gap-4 mt-3 flex-wrap'>
                            {exerciseMix.map((m, i) => (
                                <span key={m.label} className='text-xs flex items-center gap-1.5'>
                                    <span className='w-3 h-3 rounded-sm inline-block' style={{ background: mixColors[i % mixColors.length] }} />
                                    {m.label} · {m.count}
                                </span>
                            ))}
                        </div>
                        <p className='lift-muted text-xs mt-3'>Converted from a CSV by a small Node script and searched entirely on device.</p>
                    </div>
                    <div className={card + ' p-4 lg:p-6'}>
                        <div className='flex items-center gap-2'>
                            <p className='font-NFB text-base lg:text-lg'>Workout log</p>
                            <StatusBadge status='wip' />
                        </div>
                        <p className='lift-muted text-xs lg:text-sm mt-1 mb-3'>
                            Play mode opens a tab per exercise. Each PlayScreen will append its sets to a shared routineLog through Context.
                        </p>
                        <Code>{routineLogDoc}</Code>
                    </div>
                </div>
            </div>
        </motion.div>
    )
}

/* ------------------------------------------------------------------ */
/* 07 Android vs React Native                                          */
/* ------------------------------------------------------------------ */

const Comparison = ({ card, dark }) => (
    <motion.div {...fadeUp}>
        <SectionTitle
            index={6}
            title='Rebuilt from Android'
            subtitle='The original Lift is a native Java app on the Play Store. Here is what changed in the rewrite and what stayed the same.'
        />
        <div className={card + ' overflow-hidden'}>
            <div className={'grid grid-cols-3 font-NFB text-xs lg:text-sm p-3 lg:p-4 ' + (dark ? 'bg-white/10' : 'bg-black/5')}>
                <span />
                <span>Android (Java)</span>
                <span className='lift-accent'>React Native</span>
            </div>
            {comparison.map((row, i) => (
                <motion.div
                    key={row.aspect}
                    className={'grid grid-cols-3 gap-2 p-3 lg:p-4 text-xs lg:text-sm border-t ' + (dark ? 'border-white/15' : 'border-black/10')}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                >
                    <span className='font-NF'>{row.aspect}</span>
                    <span className='lift-muted'>{row.android}</span>
                    <span>{row.rn}</span>
                </motion.div>
            ))}
        </div>
    </motion.div>
)

/* ------------------------------------------------------------------ */
/* 08 Roadmap                                                          */
/* ------------------------------------------------------------------ */

const Roadmap = ({ card, softCard }) => (
    <motion.div {...fadeUp}>
        <SectionTitle
            index={7}
            title="Where it's headed"
            subtitle="I'm actively reworking the app. This is the current state of each feature, taken from the code."
        />
        <div className='grid lg:grid-cols-3 gap-4 lg:gap-6'>
            {Object.keys(STATUS_LABEL).map((status) => (
                <div key={status} className={card + ' p-4 lg:p-6'}>
                    <div className='flex items-center justify-between mb-4'>
                        <p className='font-NFB text-base lg:text-lg'>{STATUS_LABEL[status]}</p>
                        <StatusBadge status={status} />
                    </div>
                    <div className='flex flex-col gap-2'>
                        {roadmap
                            .filter((r) => r.status === status)
                            .map((r, i) => (
                                <motion.div
                                    key={r.item}
                                    className={softCard + ' p-3 text-xs lg:text-sm'}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.08 }}
                                >
                                    {r.item}
                                </motion.div>
                            ))}
                    </div>
                </div>
            ))}
        </div>
    </motion.div>
)

export default LiftRNShowcase
