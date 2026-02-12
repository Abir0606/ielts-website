const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Test = require('./models/Test');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected for Seeding'))
    .catch(err => console.log(err));

const seedTests = [
    {
        title: "IELTS Academic Mock Test 1",
        category: "Academic",
        isPublished: true,
        modules: {
            listening: [
                {
                    sectionTitle: "Section 1: Telephone Conversation",
                    contentType: "audio",
                    content: "https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav", // Placeholder audio
                    questions: [
                        {
                            questionId: 1,
                            type: "mcq",
                            prompt: "What is the caller's name?",
                            options: ["John Smith", "Jane Doe", "David Miller", "Sarah Jones"],
                            correctAnswer: "David Miller",
                            points: 1
                        },
                        {
                            questionId: 2,
                            type: "mcq",
                            prompt: "What is the purpose of the call?",
                            options: ["To book a flight", "To inquire about a course", "To report a crime", "To order pizza"],
                            correctAnswer: "To inquire about a course",
                            points: 1
                        }
                    ]
                }
            ],
            reading: [
                {
                    sectionTitle: "Passage 1: The History of Honey",
                    contentType: "text",
                    content: "Honey is a sweet, viscous food substance made by honey bees and some related insects. Bees produce honey from the sugary secretions of plants (floral nectar) or from secretions of other insects (such as honeydew), by regurgitation, enzymatic activity, and water evaporation. Honey is stored in wax structures called honeycombs. The variety of honey produced by honey bees (the genus Apis) is the one most commonly referred to, as it is the type of honey collected by most beekeepers and consumed by people. Honey is distinct from other sweeteners because of its complex chemical composition and antibacterial properties.",
                    questions: [
                        {
                            questionId: 3,
                            type: "mcq",
                            prompt: "Honey is produced from:",
                            options: ["Floral nectar", "Honeycombs", "Wax", "Water"],
                            correctAnswer: "Floral nectar",
                            points: 1
                        },
                        {
                            questionId: 4,
                            type: "true-false",
                            prompt: "Honey is only produced by honey bees.",
                            options: ["True", "False", "Not Given"],
                            correctAnswer: "False",
                            points: 1
                        }
                    ]
                }
            ]
        }
    }
];

const importData = async () => {
    try {
        await Test.deleteMany(); // Clear existing tests
        await Test.insertMany(seedTests);
        console.log('✅ Data Imported!');
        process.exit();
    } catch (err) {
        console.error(`❌ Error: ${err.message}`);
        process.exit(1);
    }
};

importData();
