/*
 * Content for the Lift (React Native) showcase.
 *
 * Everything the section says lives in this file, so as the app is reworked
 * you can update the copy, statuses and diagrams here without touching the
 * layout in LiftRNShowcase.js.
 *
 * status values: 'built' | 'wip' | 'planned'
 */

export const overview = {
    name: 'Lift',
    edition: 'React Native rendition',
    tagline: 'Build, browse and run workout routines from one fast, cross-platform app.',
    status: 'In active development',
    summary:
        "Lift started life as a native Android app written in Java and Material 3. This rendition rebuilds it from the ground up in React Native with Expo so a single codebase targets both iOS and Android. Firebase still powers the backend: Firebase Auth handles accounts, and every routine a user builds is stored in Cloud Firestore under their own user document. The sections below walk through how the app is put together, straight from the code.",
    repo: 'https://github.com/isaiahL88/Lift-React-Native',
    stats: [
        { value: '1', label: 'codebase for iOS + Android' },
        { value: '6', label: 'routine templates' },
        { value: '34', label: 'exercises in the bundled library' },
        { value: '3', label: 'nested navigators' },
    ],
    stack: [
        { name: 'React Native 0.74', note: 'UI runtime' },
        { name: 'Expo SDK 51', note: 'build, fonts, OTA updates (EAS)' },
        { name: 'React Navigation 6', note: 'stack, bottom tabs, top tabs' },
        { name: 'Firebase Auth', note: 'email / password sessions' },
        { name: 'Cloud Firestore', note: 'per-user routine storage' },
        { name: 'React Context', note: 'shared screen state' },
        { name: 'React Native Paper', note: 'search bar, inputs' },
    ],
};

/*
 * Architecture diagram. Each layer is a row, each node a box. Clicking a box
 * shows its `detail`. `file` is optional and shown as a code tag.
 */
export const architecture = [
    {
        layer: 'Device',
        nodes: [
            {
                id: 'expo',
                title: 'Expo runtime',
                file: 'app.json / eas.json',
                detail: 'Expo SDK 51 boots the app, loads the Nunito font family with expo-font, and EAS handles builds plus over-the-air updates so new JS can ship without a store release.',
            },
        ],
    },
    {
        layer: 'App shell',
        nodes: [
            {
                id: 'auth',
                title: 'Auth gate',
                file: 'App.js',
                detail: 'App.js subscribes to onAuthStateChanged. While Firebase resolves the session a spinner shows; signed out users get the login form (signInWithEmailAndPassword); signed in users get the navigation tree.',
            },
            {
                id: 'nav',
                title: 'Navigation tree',
                file: 'components/Home.js',
                detail: 'A stack navigator owns every full screen. Its first route is a bottom tab navigator, and the routine screens nest top tab navigators that render one tab per workout day or exercise.',
            },
        ],
    },
    {
        layer: 'State',
        nodes: [
            {
                id: 'ctx',
                title: 'Routine Context',
                file: 'RoutineBrowse.js',
                detail: 'RoutineBrowse creates a React Context holding editMode, splitDays and activeTab. Every DayScreen tab reads and writes the same routine through it, so edits on one day are instantly visible to the rest.',
            },
            {
                id: 'params',
                title: 'Route params',
                file: 'navigation.setParams',
                detail: 'The routine object travels between screens as a route param. After a save, the screen overwrites its params with the fresh copy so Settings and Play always see the latest version, and Cancel can fall back to the untouched original.',
            },
        ],
    },
    {
        layer: 'Data',
        nodes: [
            {
                id: 'library',
                title: 'Exercise library',
                file: 'assets/raw/exercise_data.json',
                detail: 'A bundled JSON list of exercises (compound, isolation and cardio), generated from a CSV by a small Node script. Search filters it locally, so adding exercises needs no network.',
            },
            {
                id: 'firebase',
                title: 'Firebase',
                file: 'firebaseConfig.js',
                detail: 'One module initialises the Firebase app and exports the Auth and Firestore instances that every screen imports.',
            },
        ],
    },
    {
        layer: 'Cloud',
        nodes: [
            {
                id: 'fauth',
                title: 'Firebase Auth',
                detail: 'Issues the uid that scopes every read and write.',
            },
            {
                id: 'firestore',
                title: 'Cloud Firestore',
                file: 'users/{uid}/user-routines',
                detail: 'Each routine is a document in the signed-in user\'s user-routines subcollection. My Routines reads it with getDocs; RoutineBrowse writes with setDoc / updateDoc; Settings patches name and privacy.',
            },
        ],
    },
];

/*
 * Screen map: the navigator hierarchy from components/Home.js and HomePage.js.
 */
export const screenMap = {
    name: 'Stack Navigator',
    kind: 'navigator',
    children: [
        {
            name: 'HomeScreen',
            kind: 'navigator',
            note: 'Bottom tabs',
            children: [
                { name: 'Friends', status: 'planned', note: 'Placeholder tab' },
                { name: 'Home', status: 'built', note: 'Create / My Routines hub' },
                { name: 'Search', status: 'planned', note: 'Placeholder tab' },
            ],
        },
        { name: 'MyRoutines', status: 'built', note: 'Lists saved routines, long press to delete' },
        {
            name: 'RoutineBrowse',
            kind: 'navigator',
            status: 'built',
            note: 'Top tabs, one DayScreen per day',
            children: [{ name: 'DayScreen ×N', status: 'built', note: 'View or edit a day' }],
        },
        { name: 'RoutineSettings', status: 'built', note: 'Rename, change privacy' },
        {
            name: 'RoutinePlay',
            kind: 'navigator',
            status: 'wip',
            note: 'Top tabs, one PlayScreen per exercise',
            children: [{ name: 'PlayScreen ×N', status: 'wip', note: 'Log sets while training' }],
        },
    ],
};

/*
 * Routine creation walkthrough. `screen` drives the little phone mockup:
 * title, optional list items, an optional highlighted button.
 */
export const creationFlow = [
    {
        title: 'Start a routine',
        caption: 'Tapping Create Routines opens RoutineBrowse in creation mode, which pops the New Routine modal.',
        code: 'navigation.navigate("RoutineBrowse", { context: "creation" })',
        screen: { header: 'New Routine', inputs: ['Push Pull Legs', 'Privacy: public'], button: 'Start!' },
    },
    {
        title: 'Pick a template',
        caption: 'Six split templates pre-fill the days. Custom Routine starts empty and jumps to Add Day.',
        code: 'setDays(item.daysArr); setSplitDays(item.splitDays); seteditMode(true)',
        screen: {
            header: 'Routine Style',
            list: ['Custom Routine · 0', 'Push Pull Legs · 3', 'Arnold Split · 3', 'Bro Split · 5', 'Upper Lower · 2', 'Leg Specialist · 5'],
            active: 1,
        },
    },
    {
        title: 'Fill each day',
        caption: 'The top tabs render one DayScreen per day. In edit mode each day gets an Add Exercises button.',
        code: '<Tab.Screen name={day} component={DayScreen} />',
        screen: { tabs: ['Push', 'Pull', 'Legs'], list: ['Bench Press · 4×8', 'Incline Bench Press · 3×10', '+ Add Exercises'] },
    },
    {
        title: 'Search the library',
        caption: 'A search bar filters the bundled exercise list on every keystroke, no network needed.',
        code: 'exerciseList.filter(e => e.name.toLowerCase().includes(query))',
        screen: { search: 'pre', list: ['Overhead Press', 'Leg Press', 'Bench Press'] },
    },
    {
        title: 'Set the details',
        caption: 'Each exercise is reps × sets, a timed hold, or a free-form note. Adding it stages the change.',
        code: 'setSplitDays({ ...splitDays, [day]: newExercises }); setstaged(true)',
        screen: { header: 'Overhead Press', chips: ['Reps 8', 'Sets 4'], toggles: ['Set Note', 'Set Time'], button: 'Add' },
    },
    {
        title: 'Save to Firestore',
        caption: 'Save writes the routine document, then stores Firestore\'s generated id back on it for later updates.',
        code: 'await setDoc(ref, routine); await updateDoc(ref, { id: ref.id })',
        screen: { header: 'Saved', cloud: true },
    },
];

/* The routine document as it's written to Firestore. */
export const routineDoc = `users/{uid}/user-routines/{routineId}
{
  "id": "aB3k...",
  "name": "Push Pull Legs",
  "privacy": "public",        // private | public | friends
  "days": ["Push", "Pull", "Legs"],
  "splitDays": {
    "Push": [
      {
        "name": "Bench Press",
        "muscleTarget": "compound lift",
        "reps": 8, "sets": 4,
        "isTimed": null, "time": null, "timeUnit": null,
        "hasNote": false, "note": null
      }
    ],
    "Pull": [ ... ],
    "Legs": [ ... ]
  }
}`;

/* Planned workout log shape, from the comment in RoutinePlay.js. */
export const routineLogDoc = `routineLog = [
  {
    exercise: { ...exercise },
    exerciseLogs: [ { reps, value }, ... ],
    unit: "lbs" | "time" | "completion",
    sets: exerciseLogs.length
  }
]`;

/* Exercise types in the bundled library. Update counts if the JSON changes. */
export const exerciseMix = [
    { label: 'Isolation', count: 23 },
    { label: 'Compound', count: 6 },
    { label: 'Cardio', count: 5 },
];

/* The three ways an exercise can be configured in DayScreen. */
export const exerciseKinds = [
    { title: 'Reps × Sets', example: 'Bench Press · 4 × 8', detail: 'Two pickers for reps and sets. The default for strength work.' },
    { title: 'Timed', example: 'Plank · 60 s', detail: 'A value plus a unit picker (s, mins, hours) for holds and cardio.' },
    { title: 'Note', example: 'Farmer\'s Walk · "2 laps, heavy"', detail: 'Free text for anything that doesn\'t fit a number.' },
];

/* Edit / stage / save state machine in RoutineBrowse. */
export const editStates = [
    { id: 'view', title: 'View', detail: 'Play and Share buttons show. Tabs are read-only.' },
    { id: 'edit', title: 'Edit', detail: 'Add Day and Add Exercises appear. Changes live only in Context state.' },
    { id: 'staged', title: 'Staged', detail: 'Something changed, so a Save button appears. Cancel restores the routine from route params.' },
    { id: 'saved', title: 'Saved', detail: 'setDoc writes Firestore, params are refreshed, and the screen drops back to View.' },
];

/* What's done and what's next. */
export const roadmap = [
    { item: 'Email / password sign in with persistent sessions', status: 'built' },
    { item: 'Create routines from six split templates or from scratch', status: 'built' },
    { item: 'Add, remove and edit days and exercises with staged saves', status: 'built' },
    { item: 'My Routines list with long-press delete', status: 'built' },
    { item: 'Routine settings: rename and privacy', status: 'built' },
    { item: 'Workout play mode with per-exercise tabs', status: 'wip' },
    { item: 'Session logging (routineLog) and set history', status: 'wip' },
    { item: 'Personal records and weekly stats via Cloud Functions', status: 'planned' },
    { item: 'Sign up flow, profile and settings', status: 'planned' },
    { item: 'Friends, routine sharing and discovery search', status: 'planned' },
];

/* Android (original) vs React Native (this rendition). */
export const comparison = [
    { aspect: 'Platforms', android: 'Android only', rn: 'iOS + Android' },
    { aspect: 'Language / UI', android: 'Java, Material 3 XML', rn: 'JavaScript, React Native components' },
    { aspect: 'Navigation', android: 'Activities and fragments', rn: 'React Navigation stack + tabs' },
    { aspect: 'Day screens', android: 'Separate create and browse screens', rn: 'One DayScreen for both, toggled by edit mode' },
    { aspect: 'Shipping', android: 'Play Store releases', rn: 'EAS builds + over-the-air updates' },
    { aspect: 'Backend', android: 'Firebase Auth + Firestore', rn: 'Firebase Auth + Firestore (same model)' },
];
