/*
 * Copy for the Lift (React Native) case study card.
 *
 * Everything the card says lives here, so as the app is reworked you can
 * update the copy, stack and status without touching LiftRNShowcase.js.
 *
 * demoVideo: drop a short screen recording into src/assets (mp4 or webm, a
 * GIF also works as `demoImage`) and import it here. When either is set the
 * phone plays it instead of the click-through screen flow.
 */

export const lift = {
    name: 'Lift',
    subtitle: 'Cross-platform workout planner',
    status: 'In development',
    repo: 'https://github.com/isaiahL88/Lift-React-Native',
    demoVideo: null,
    demoImage: null,

    problem:
        'Lift was a Java app that only ran on Android. Anyone on an iPhone was locked out of planning a weekly split and following it at the gym.',
    built:
        'I rebuilt it in React Native with Expo, so one codebase ships to iOS and Android. Users sign in, start from one of six split templates, fill each day from a searchable exercise library, and save the routine to Firestore.',

    decisions: [
        'One screen handles viewing and editing a day, with staged edits so Cancel always restores the last saved routine.',
        'React Context shares the routine across nested tab navigators instead of drilling props through every screen.',
        'The exercise library ships with the app, so search is instant and works offline.',
    ],

    stack: ['React Native 0.88', 'Expo SDK 58', 'React 19', 'React Navigation 7', 'Firebase Auth', 'Cloud Firestore'],

    // Shown inside the "What's built and what's next" toggle.
    built_list: ['Sign in with persistent sessions', 'Routines from templates or from scratch', 'Edit days and exercises, then save', 'Rename, set privacy, delete'],
    next_list: ['Workout mode that logs each set', 'Personal records and weekly stats', 'Friends and routine sharing'],
};

/* Click-through screen flow shown in the phone until a recording exists. */
export const flow = [
    {
        label: 'Pick split',
        screen: {
            header: 'Routine Style',
            list: ['Custom Routine', 'Push Pull Legs', 'Arnold Split', 'Bro Split', 'Upper Lower'],
            active: 1,
        },
    },
    {
        label: 'Fill days',
        screen: {
            tabs: ['Push', 'Pull', 'Legs'],
            list: ['Bench Press · 4 × 8', 'Overhead Press · 3 × 10', 'Plank · 60 s'],
            add: '+ Add Exercises',
        },
    },
    {
        label: 'Save',
        screen: { header: 'Push Pull Legs', saved: true },
    },
];
