import mongoose from 'mongoose'
import dotenv from 'dotenv'
import Exercise from './models/Exercise.js'

dotenv.config()
const exercises = [
    {
        name: 'Barbell Bench Press',
        image: '/images/exercises/barbell-bench-press.jpg',
        musclesWorked: ['chest', 'triceps', 'deltoids'],
        primaryMuscles: ['chest'],
        secondaryMuscles: ['triceps', 'deltoids'],
        description: 'A compound upper-body exercise performed with a barbell on a flat bench. It primarily targets the chest, with assistance from the triceps and front shoulders.'
    },
    {
        name: 'Incline Bench Press',
        image: '/images/exercises/incline-barbell-bench-press.jpg',
        musclesWorked: ['chest', 'deltoids', 'triceps'],
        primaryMuscles: ['chest'],
        secondaryMuscles: ['deltoids', 'triceps'],
        description: 'A barbell pressing exercise performed on an inclined bench that emphasizes the upper chest. The front shoulders and triceps also contribute to the movement.'
    },
    {
        name: 'Dumbbell Bench Press',
        image: '/images/exercises/dumbbell-bench-press.jpg',
        musclesWorked: ['chest', 'triceps', 'deltoids'],
        primaryMuscles: ['chest'],
        secondaryMuscles: ['triceps', 'deltoids'],
        description: 'A compound chest exercise performed with two dumbbells on a flat bench. Each arm works independently, allowing more freedom of movement than a barbell.'
    },
    {
        name: 'Incline Dumbbell Bench Press',
        image: '/images/exercises/incline-dumbbell-bench-press.jpg',
        musclesWorked: ['chest', 'deltoids', 'triceps'],
        primaryMuscles: ['chest'],
        secondaryMuscles: ['deltoids', 'triceps'],
        description: 'A dumbbell pressing exercise performed on an inclined bench that emphasizes the upper chest. It also works the front shoulders and triceps while allowing each arm to move independently.'
    },
    {
        name: 'Chest Press',
        image: '/images/exercises/chest-press.jpg',
        musclesWorked: ['chest', 'triceps', 'deltoids'],
        primaryMuscles: ['chest'],
        secondaryMuscles: ['triceps', 'deltoids'],
        description: 'A machine-based pressing exercise that targets the chest, triceps, and front shoulders. The machine provides a guided movement path and support for the torso.'
    },
    {
        name: 'Pec Deck Fly',
        image: '/images/exercises/pec-deck-fly.jpg',
        musclesWorked: ['chest', 'deltoids'],
        primaryMuscles: ['chest'],
        secondaryMuscles: ['deltoids'],
        description: 'A machine-based isolation exercise that primarily targets the chest. It uses a hugging motion to bring the arms together against resistance.'
    },
    {
        name: 'Cable Chest Fly',
        image: '/images/exercises/cable-chest-fly.jpg',
        musclesWorked: ['chest', 'deltoids'],
        primaryMuscles: ['chest'],
        secondaryMuscles: ['deltoids'],
        description: 'A chest-focused isolation exercise performed with cable handles. The cables provide resistance as the arms move together, with different pulley positions allowing different movement angles.'
    },
    {
        name: 'Push Up',
        image: '/images/exercises/push-up.jpg',
        musclesWorked: ['chest', 'triceps', 'deltoids', 'abs'],
        primaryMuscles: ['chest'],
        secondaryMuscles: ['triceps', 'deltoids', 'abs'],
        description: 'A bodyweight pressing exercise that works the chest, triceps, and front shoulders. The core also helps support the body throughout the movement.'
    },
    {
        name: 'Dip',
        image: '/images/exercises/dip.jpg',
        musclesWorked: ['triceps', 'chest', 'deltoids'],
        primaryMuscles: ['triceps', 'chest'],
        secondaryMuscles: ['deltoids'],
        description: 'A compound bodyweight exercise performed on parallel bars that works the triceps, chest, and front shoulders. Body position can change the emphasis between the chest and triceps.'
    },
    {
        name: 'Barbell Overhead Press',
        image: '/images/exercises/barbell-overhead-press.jpg',
        musclesWorked: ['deltoids', 'triceps', 'trapezius', 'abs'],
        primaryMuscles: ['deltoids'],
        secondaryMuscles: ['triceps', 'trapezius', 'abs'],
        description: 'A compound pressing exercise that moves a barbell overhead. It primarily develops the shoulders and triceps, with the core helping stabilize the body.'
    },
    {
        name: 'Dumbbell Overhead Press',
        image: '/images/exercises/dumbbell-overhead-press.jpg',
        musclesWorked: ['deltoids', 'triceps', 'trapezius'],
        primaryMuscles: ['deltoids'],
        secondaryMuscles: ['triceps', 'trapezius'],
        description: 'A shoulder-focused pressing exercise performed with two dumbbells. It works the shoulders and triceps while allowing each arm to move independently.'
    },
    {
        name: 'Bar Tricep Pushdown',
        image: '/images/exercises/bar-tricep-pushdown.jpg',
        musclesWorked: ['triceps'],
        primaryMuscles: ['triceps'],
        secondaryMuscles: [],
        description: 'A cable isolation exercise performed with a straight or angled bar attachment. It targets the triceps through elbow extension.'
    },
    {
        name: 'Rope Tricep Pushdown',
        image: '/images/exercises/rope-tricep-pushdown.jpg',
        musclesWorked: ['triceps'],
        primaryMuscles: ['triceps'],
        secondaryMuscles: [],
        description: 'A cable isolation exercise that targets the triceps using a rope attachment. The rope allows the hands to move independently during the movement.'
    },
    {
        name: 'Overhead Tricep Extension',
        image: '/images/exercises/overhead-tricep-extension.jpg',
        musclesWorked: ['triceps'],
        primaryMuscles: ['triceps'],
        secondaryMuscles: [],
        description: 'A triceps isolation exercise performed with the arms overhead. This position places the long head of the triceps in a more lengthened position.'
    },
    {
        name: 'Dumbbell Lateral Raise',
        image: '/images/exercises/dumbbell-lateral-raise.jpg',
        musclesWorked: ['deltoids', 'trapezius'],
        primaryMuscles: ['deltoids'],
        secondaryMuscles: ['trapezius'],
        description: 'A shoulder isolation exercise performed with dumbbells. It primarily targets the side portions of the shoulders, contributing to shoulder width.'
    },
    {
        name: 'Cable Lateral Raise',
        image: '/images/exercises/cable-lateral-raise.jpg',
        musclesWorked: ['deltoids', 'trapezius'],
        primaryMuscles: ['deltoids'],
        secondaryMuscles: ['trapezius'],
        description: 'A shoulder isolation exercise that uses cable resistance to target the side deltoids. The pulley position changes the direction of resistance throughout the movement.'
    },
    {
        name: 'Rear Delt Fly',
        image: '/images/exercises/rear-delt-fly.jpg',
        musclesWorked: ['deltoids', 'upper-back', 'trapezius'],
        primaryMuscles: ['deltoids'],
        secondaryMuscles: ['upper-back', 'trapezius'],
        description: 'An isolation exercise that emphasizes the rear shoulders, with assistance from the upper-back muscles. It can be performed with dumbbells, cables, or a reverse pec deck machine.'
    },
    {
        name: 'Lat Pulldown',
        image: '/images/exercises/lat-pulldown.jpg',
        musclesWorked: ['upper-back', 'biceps', 'forearm', 'trapezius'],
        primaryMuscles: ['upper-back'],
        secondaryMuscles: ['biceps', 'forearm', 'trapezius'],
        description: 'A cable-machine pulling exercise that primarily targets the lats. The biceps and other upper-back muscles assist as the resistance is pulled toward the upper body.'
    },
    {
        name: 'Pull Up',
        image: '/images/exercises/pull-up.jpg',
        musclesWorked: ['upper-back', 'biceps', 'forearm', 'abs', 'obliques'],
        primaryMuscles: ['upper-back'],
        secondaryMuscles: ['biceps', 'forearm', 'abs', 'obliques'],
        description: 'A compound bodyweight exercise that involves lifting the body toward an overhead bar. It primarily works the lats and upper back, with assistance from the biceps and forearms.'
    },
    {
        name: 'Barbell Row',
        image: '/images/exercises/barbell-row.jpg',
        musclesWorked: ['upper-back', 'trapezius', 'biceps', 'deltoids', 'forearm', 'lower-back', 'abs'],
        primaryMuscles: ['upper-back', 'trapezius'],
        secondaryMuscles: ['biceps', 'deltoids', 'forearm', 'lower-back', 'abs'],
        description: 'A compound pulling exercise performed with a barbell that develops the back. It works the lats, upper back, rear shoulders, and biceps, while the trunk muscles help maintain body position.'
    },
    {
        name: 'Seated Row',
        image: '/images/exercises/seated-row.jpg',
        musclesWorked: ['upper-back', 'trapezius', 'deltoids', 'biceps', 'forearm'],
        primaryMuscles: ['upper-back', 'trapezius'],
        secondaryMuscles: ['deltoids', 'biceps', 'forearm'],
        description: 'A horizontal pulling exercise commonly performed on a cable or rowing machine. It targets the lats and upper back, with assistance from the rear shoulders and biceps.'
    },
    {
        name: 'Dumbbell Row',
        image: '/images/exercises/dumbbell-row.jpg',
        musclesWorked: ['upper-back', 'trapezius', 'biceps', 'deltoids', 'forearm'],
        primaryMuscles: ['upper-back', 'trapezius'],
        secondaryMuscles: ['biceps', 'deltoids', 'forearm'],
        description: 'A compound back exercise commonly performed one arm at a time with a dumbbell. It targets the lats and upper back while also involving the biceps and rear shoulders.'
    },
    {
        name: 'Barbell Curl',
        image: '/images/exercises/barbell-curl.jpg',
        musclesWorked: ['biceps', 'forearm'],
        primaryMuscles: ['biceps'],
        secondaryMuscles: ['forearm'],
        description: 'An arm isolation exercise performed with a barbell that primarily targets the biceps. The forearm and other elbow-flexor muscles also assist.'
    },
    {
        name: 'Dumbbell Curl',
        image: '/images/exercises/dumbbell-curl.jpg',
        musclesWorked: ['biceps', 'forearm'],
        primaryMuscles: ['biceps'],
        secondaryMuscles: ['forearm'],
        description: 'A biceps-focused isolation exercise performed with dumbbells. It allows each arm to work independently and provides flexibility in wrist position.'
    },
    {
        name: 'Incline Dumbbell Curl',
        image: '/images/exercises/incline-dumbbell-curl.jpg',
        musclesWorked: ['biceps', 'forearm'],
        primaryMuscles: ['biceps'],
        secondaryMuscles: ['forearm'],
        description: 'A dumbbell biceps exercise performed while seated against an inclined bench. The upper arms sit behind the torso, placing the biceps in a more lengthened position.'
    },
    {
        name: 'Hammer Curl',
        image: '/images/exercises/hammer-curl.jpg',
        musclesWorked: ['biceps', 'forearm'],
        primaryMuscles: ['biceps', 'forearm'],
        secondaryMuscles: [],
        description: 'A dumbbell curl performed with a neutral, palms-facing grip. It works the biceps, brachialis, and brachioradialis, developing the upper arms and forearms.'
    },
    {
        name: 'Wrist Curl',
        image: '/images/exercises/wrist-curl.jpg',
        musclesWorked: ['forearm'],
        primaryMuscles: ['forearm'],
        secondaryMuscles: [],
        description: 'A forearm isolation exercise that targets the wrist flexors on the palm side of the forearm. It involves bending the wrist against resistance.'
    },
    {
        name: 'Reverse Wrist Curl',
        image: '/images/exercises/reverse-wrist-curl.jpg',
        musclesWorked: ['forearm'],
        primaryMuscles: ['forearm'],
        secondaryMuscles: [],
        description: 'A forearm isolation exercise that targets the wrist extensors on the back of the forearm. It complements wrist curls by training the opposite wrist movement.'
    },
    {
        name: 'Barbell Back Squat',
        image: '/images/exercises/barbell-back-squat.jpg',
        musclesWorked: ['quadriceps', 'gluteal', 'adductors', 'lower-back', 'abs'],
        primaryMuscles: ['quadriceps', 'gluteal'],
        secondaryMuscles: ['adductors', 'lower-back', 'abs'],
        description: 'A compound lower-body exercise performed with a barbell supported across the upper back. It primarily works the quadriceps and glutes, with the trunk muscles helping stabilize the load.'
    },
    {
        name: 'Leg Press',
        image: '/images/exercises/leg-press.jpg',
        musclesWorked: ['quadriceps', 'gluteal', 'adductors'],
        primaryMuscles: ['quadriceps', 'gluteal'],
        secondaryMuscles: ['adductors'],
        description: 'A machine-based compound exercise that primarily targets the quadriceps and glutes. It trains lower-body pressing strength while providing support for the back and torso.'
    },
    {
        name: 'Standing Calf Raise',
        image: '/images/exercises/standing-calf-raise.jpg',
        musclesWorked: ['calves'],
        primaryMuscles: ['calves'],
        secondaryMuscles: [],
        description: 'A lower-leg isolation exercise that targets the calves, particularly the gastrocnemius. It involves raising the heels against bodyweight or additional resistance.'
    },
    {
        name: 'Goblet Squat',
        image: '/images/exercises/goblet-squat.jpg',
        musclesWorked: ['quadriceps', 'gluteal', 'adductors', 'abs', 'upper-back'],
        primaryMuscles: ['quadriceps', 'gluteal'],
        secondaryMuscles: ['adductors', 'abs', 'upper-back'],
        description: 'A squat variation performed while holding a dumbbell or kettlebell in front of the chest. It primarily works the quadriceps and glutes, with the core supporting the front-held weight.'
    },
    {
        name: 'Deadlift',
        image: '/images/exercises/deadlift.jpg',
        musclesWorked: ['gluteal', 'hamstring', 'quadriceps', 'abs', 'obliques', 'lower-back', 'trapezius', 'forearm'],
        primaryMuscles: ['gluteal', 'hamstring'],
        secondaryMuscles: ['quadriceps', 'abs', 'obliques', 'lower-back', 'trapezius', 'forearm'],
        description: 'A compound exercise that involves lifting a barbell from the floor to a standing position. It works the glutes, quadriceps, hamstrings, and back, while also challenging grip strength.'
    },
    {
        name: 'Romanian Deadlift',
        image: '/images/exercises/romanian-deadlift.jpg',
        musclesWorked: ['hamstring', 'gluteal', 'lower-back', 'abs', 'forearm'],
        primaryMuscles: ['hamstring', 'gluteal'],
        secondaryMuscles: ['lower-back', 'abs', 'forearm'],
        description: 'A barbell hip-hinge exercise that emphasizes the hamstrings and glutes. Compared with a conventional deadlift, it generally uses less knee bend and begins from a standing position.'
    },
    {
        name: 'Dumbbell Romanian Deadlift',
        image: '/images/exercises/dumbbell-romanian-deadlift.jpg',
        musclesWorked: ['hamstring', 'gluteal', 'lower-back', 'abs', 'forearm'],
        primaryMuscles: ['hamstring', 'gluteal'],
        secondaryMuscles: ['lower-back', 'abs', 'forearm'],
        description: 'A hip-hinge exercise performed with dumbbells that primarily targets the hamstrings and glutes. The separate weights allow more flexibility in their position alongside the body.'
    },
    {
        name: 'Bulgarian Split Squat',
        image: '/images/exercises/bulgarian-split-squat.jpg',
        musclesWorked: ['quadriceps', 'gluteal', 'adductors', 'hamstring', 'abs'],
        primaryMuscles: ['quadriceps', 'gluteal'],
        secondaryMuscles: ['adductors', 'hamstring', 'abs'],
        description: 'A split-squat variation performed with the rear foot elevated. It primarily trains the quadriceps and glutes of the front leg while also challenging balance.'
    },
    {
        name: 'Lunges',
        image: '/images/exercises/lunges.jpg',
        musclesWorked: ['quadriceps', 'gluteal', 'hamstring', 'adductors', 'calves', 'abs'],
        primaryMuscles: ['quadriceps', 'gluteal'],
        secondaryMuscles: ['hamstring', 'adductors', 'calves', 'abs'],
        description: 'A lower-body exercise involving a step into a split stance. Lunges primarily work the quadriceps and glutes while training each leg separately and challenging balance.'
    },
    {
        name: 'Leg Extension',
        image: '/images/exercises/leg-extension.jpg',
        musclesWorked: ['quadriceps'],
        primaryMuscles: ['quadriceps'],
        secondaryMuscles: [],
        description: 'A machine-based isolation exercise that targets the quadriceps at the front of the thighs. Resistance is applied as the knees straighten.'
    },
    {
        name: 'Hip Thrust',
        image: '/images/exercises/hip-thrust.jpg',
        musclesWorked: ['gluteal', 'hamstring', 'quadriceps', 'abs'],
        primaryMuscles: ['gluteal'],
        secondaryMuscles: ['hamstring', 'quadriceps', 'abs'],
        description: 'A hip-extension exercise performed with the upper back supported on a bench. It primarily targets the glutes and can be loaded with a barbell, dumbbell, or dedicated machine.'
    },
    {
        name: 'Hamstring Curl',
        image: '/images/exercises/hamstring-curl.jpg',
        musclesWorked: ['hamstring', 'calves'],
        primaryMuscles: ['hamstring'],
        secondaryMuscles: ['calves'],
        description: 'A machine-based isolation exercise that targets the hamstrings by bending the knees against resistance. Common versions include seated, lying, and standing leg curls.'
    },
    {
        name: 'Crunch',
        image: '/images/exercises/crunch.jpg',
        musclesWorked: ['abs', 'obliques'],
        primaryMuscles: ['abs'],
        secondaryMuscles: ['obliques'],
        description: 'A bodyweight abdominal exercise that involves curling the upper torso toward the pelvis. It primarily targets the rectus abdominis, commonly known as the six-pack muscles.'
    },
    {
        name: 'Plank',
        image: '/images/exercises/plank.jpg',
        musclesWorked: ['abs', 'obliques', 'deltoids', 'gluteal'],
        primaryMuscles: ['abs', 'obliques'],
        secondaryMuscles: ['deltoids', 'gluteal'],
        description: 'A static bodyweight exercise that trains the core to maintain a stable body position. It engages the abdominal muscles, with support from the shoulders and glutes.'
    },
    {
        name: 'Side Plank',
        image: '/images/exercises/side-plank.jpg',
        musclesWorked: ['obliques', 'abs', 'deltoids', 'gluteal'],
        primaryMuscles: ['obliques'],
        secondaryMuscles: ['abs', 'deltoids', 'gluteal'],
        description: 'A static bodyweight exercise that emphasizes the obliques along the sides of the abdomen. The supporting shoulder and hip muscles also help maintain stability.'
    },
    {
        name: 'Leg Raise',
        image: '/images/exercises/leg-raise.jpg',
        musclesWorked: ['abs', 'obliques'],
        primaryMuscles: ['abs'],
        secondaryMuscles: ['obliques'],
        description: 'A bodyweight exercise involving lifting the legs against gravity. It works the hip flexors while engaging the abdominal muscles to control the position of the pelvis and torso.'
    }
]

const seed = async () => {
    await mongoose.connect(process.env.MONGO_URI)
    await Exercise.deleteMany()
    await Exercise.insertMany(exercises)
    console.log('Exercises seeded successfully')
    await mongoose.disconnect()
}

seed()
