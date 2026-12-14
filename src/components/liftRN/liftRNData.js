/*
 * Content for the Lift (React Native) showcase.
 *
 * Everything the section says lives in this file, so as the app is reworked
 * you can update the copy and statuses here without touching the layout in
 * LiftRNShowcase.js.
 *
 * status values: 'built' | 'wip' | 'planned'
 */

export const overview = {
    name: 'Lift',
    status: 'In active development',
    problem: "Planning a training split shouldn't take a spreadsheet.",
    pitch:
        'Lift lets you build a workout routine in about a minute and carry it into the gym. Pick a split, fill in each day, and it syncs to your account on iOS and Android.',
    origin: 'A ground-up React Native rebuild of my original Java / Android app.',
    repo: 'https://github.com/isaiahL88/Lift-React-Native',
    stack: ['React Native 0.88', 'Expo SDK 58', 'React 19', 'React Navigation 7', 'Firebase Auth', 'Cloud Firestore'],
};

/*
 * The three phone screens, in the order a user meets them. `id` picks the
 * mockup drawn in LiftRNShowcase.js.
 */
export const screens = [
    { id: 'home', step: '01', title: 'Start from home', caption: 'Create a routine, or open one you have saved.' },
    { id: 'template', step: '02', title: 'Pick a split', caption: 'Six templates pre-fill the days, or start blank.' },
    { id: 'day', step: '03', title: 'Fill each day', caption: 'Add exercises as reps × sets, a timed hold or a note.' },
];

/* Template list shown in the "Pick a split" mockup (from RoutineBrowse.js). */
export const templates = [
    { name: 'Custom Routine', days: 0 },
    { name: 'Push Pull Legs', days: 3 },
    { name: 'Arnold Split', days: 3 },
    { name: 'Bro Split', days: 5 },
    { name: 'Upper Lower', days: 2 },
    { name: 'Leg Specialist', days: 5 },
];

/* Exercises shown in the "Fill each day" mockup: one of each kind. */
export const dayExercises = [
    { name: 'Bench Press', detail: '4 sets x 8 reps' },
    { name: 'Overhead Press', detail: '3 sets x 10 reps' },
    { name: 'Plank', detail: '60 s' },
    { name: "Farmer's Walk", detail: '2 laps, heavy', note: true },
];

/* The short technical strip under the screens. */
export const highlights = [
    { title: 'One codebase', body: 'iOS and Android from a single Expo app, with over-the-air updates through EAS.' },
    { title: 'Instant search', body: 'The exercise library ships with the app, so search filters locally with no network wait.' },
    { title: 'Safe edits', body: 'Edits are staged in shared React Context. Cancel restores the saved copy; Save writes once.' },
    { title: 'Private by default', body: 'Firebase Auth scopes every routine to the signed-in user in Cloud Firestore.' },
];

/* Collapsed "how it's built" panel. */
export const architectureNotes = [
    'App.js gates on Firebase Auth, then hands off to a stack navigator with bottom tabs and per-day top tabs.',
    'RoutineBrowse owns one routine in React Context, so every day tab reads and edits the same object.',
    'Routines are documents in users/{uid}/user-routines; Save uses setDoc, Settings patches with updateDoc.',
];

export const roadmap = [
    { item: 'Sign in with persistent sessions', status: 'built' },
    { item: 'Build routines from templates or from scratch', status: 'built' },
    { item: 'Edit days and exercises with staged saves', status: 'built' },
    { item: 'Workout play mode and set logging', status: 'wip' },
    { item: 'Personal records and weekly stats', status: 'planned' },
    { item: 'Friends and routine sharing', status: 'planned' },
];
