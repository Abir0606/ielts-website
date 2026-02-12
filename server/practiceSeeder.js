const mongoose = require('mongoose');
const dotenv = require('dotenv');
const PracticeSet = require('./models/PracticeSet');

dotenv.config();

mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected for Seeding Practice Sets'))
    .catch(err => console.log(err));

const listeningPracticeSets = [
    {
        skill: "listening",
        title: "IELTS Listening Practice Set 1",
        description: "A complete IELTS Listening practice with 4 sections and 40 questions.",
        difficulty: "medium",
        duration: 30,
        sections: [
            {
                sectionTitle: "Section 1: Hotel Reservation",
                sectionNumber: 1,
                contentType: "audio",
                content: "https://www2.cs.uic.edu/~i101/SoundFiles/BabyElephantWalk60.wav",
                questions: [
                    {
                        questionId: 1,
                        type: "fill-blank",
                        prompt: "The guest's surname is _______",
                        correctAnswer: ["Harrison", "harrison"],
                        points: 1,
                        explanation: "The guest clearly states 'My name is Harrison, H-A-R-R-I-S-O-N.'"
                    },
                    {
                        questionId: 2,
                        type: "mcq",
                        prompt: "How many nights will the guest stay?",
                        options: ["2 nights", "3 nights", "4 nights", "5 nights"],
                        correctAnswer: "3 nights",
                        points: 1
                    },
                    {
                        questionId: 3,
                        type: "fill-blank",
                        prompt: "The reservation is for a _______ room.",
                        correctAnswer: ["double", "Double"],
                        points: 1
                    },
                    {
                        questionId: 4,
                        type: "mcq",
                        prompt: "What is included in the room rate?",
                        options: ["Breakfast only", "Dinner only", "Breakfast and dinner", "No meals"],
                        correctAnswer: "Breakfast only",
                        points: 1
                    },
                    {
                        questionId: 5,
                        type: "fill-blank",
                        prompt: "The total cost is £_______",
                        correctAnswer: ["285", "285.00"],
                        points: 1
                    }
                ]
            },
            {
                sectionTitle: "Section 2: University Tour",
                sectionNumber: 2,
                contentType: "audio",
                content: "https://www2.cs.uic.edu/~i101/SoundFiles/StarWars60.wav",
                questions: [
                    {
                        questionId: 6,
                        type: "mcq",
                        prompt: "The university library opening hours on weekdays are:",
                        options: ["8am - 8pm", "9am - 9pm", "8am - 10pm", "24 hours"],
                        correctAnswer: "8am - 10pm",
                        points: 1
                    },
                    {
                        questionId: 7,
                        type: "true-false",
                        prompt: "Students can borrow up to 10 books at a time.",
                        options: ["True", "False", "Not Given"],
                        correctAnswer: "False",
                        points: 1,
                        explanation: "Students can borrow up to 15 books at a time."
                    },
                    {
                        questionId: 8,
                        type: "mcq",
                        prompt: "The sports center is located:",
                        options: ["Next to the library", "Behind the main building", "Near the parking lot", "Opposite the cafeteria"],
                        correctAnswer: "Behind the main building",
                        points: 1
                    },
                    {
                        questionId: 9,
                        type: "fill-blank",
                        prompt: "The student ID card costs £_______",
                        correctAnswer: ["15", "15.00"],
                        points: 1
                    },
                    {
                        questionId: 10,
                        type: "mcq",
                        prompt: "Free parking is available for:",
                        options: ["All students", "Staff only", "Students with permits", "No one"],
                        correctAnswer: "Students with permits",
                        points: 1
                    }
                ]
            }
        ]
    },
    {
        skill: "listening",
        title: "IELTS Listening Practice Set 2",
        description: "Focus on academic lectures and discussions.",
        difficulty: "hard",
        duration: 30,
        sections: [
            {
                sectionTitle: "Section 3: Tutorial Discussion",
                sectionNumber: 3,
                contentType: "audio",
                content: "https://www2.cs.uic.edu/~i101/SoundFiles/PinkPanther60.wav",
                questions: [
                    {
                        questionId: 1,
                        type: "mcq",
                        prompt: "The main topic of the discussion is:",
                        options: ["Climate change", "Marine biology", "Renewable energy", "Urban planning"],
                        correctAnswer: "Renewable energy",
                        points: 1
                    },
                    {
                        questionId: 2,
                        type: "matching",
                        prompt: "Match the energy source with the correct description: Solar power",
                        options: ["Most expensive", "Most reliable", "Fastest growing", "Oldest technology"],
                        correctAnswer: "Fastest growing",
                        points: 1
                    },
                    {
                        questionId: 3,
                        type: "fill-blank",
                        prompt: "Wind farms now produce _______% of the country's electricity.",
                        correctAnswer: ["12", "twelve"],
                        points: 1
                    },
                    {
                        questionId: 4,
                        type: "true-false",
                        prompt: "The professor recommends focusing on nuclear energy.",
                        options: ["True", "False", "Not Given"],
                        correctAnswer: "Not Given",
                        points: 1
                    },
                    {
                        questionId: 5,
                        type: "mcq",
                        prompt: "The assignment deadline is:",
                        options: ["Next Monday", "Next Friday", "In two weeks", "End of month"],
                        correctAnswer: "In two weeks",
                        points: 1
                    }
                ]
            }
        ]
    }
];

const readingPracticeSets = [
    {
        skill: "reading",
        title: "IELTS Reading Practice Set 1",
        description: "Academic reading passages with varied question types.",
        difficulty: "medium",
        duration: 20,
        sections: [
            {
                sectionTitle: "Passage 1: The Rise of Urban Farming",
                sectionNumber: 1,
                contentType: "text",
                content: `Urban farming, also known as urban agriculture, is the practice of cultivating, processing, and distributing food in or around urban areas. This practice has gained significant momentum in recent years as cities around the world face challenges related to food security, environmental sustainability, and public health.

The concept of growing food in cities is not new. During World War II, "victory gardens" were planted in urban areas across the United States and United Kingdom to supplement food rations. Today's urban farming movement, however, is driven by different motivations. Modern urban farmers are often concerned with reducing the environmental impact of food transportation, improving access to fresh produce in urban "food deserts," and building stronger community connections.

Urban farms take many forms. Rooftop gardens utilize otherwise unused space atop buildings, while vertical farms use stacked layers to maximize production in limited square footage. Community gardens bring together neighborhood residents to cultivate shared plots, fostering social bonds while producing fresh vegetables. Some urban farms even incorporate aquaponics systems, which combine fish farming with plant cultivation in a symbiotic environment.

The benefits of urban farming extend beyond food production. Green spaces in cities help reduce the urban heat island effect, improve air quality, and manage stormwater runoff. Studies have shown that access to gardening can improve mental health and reduce stress levels among urban residents. Furthermore, urban farms can provide educational opportunities for children who might otherwise have little exposure to where their food comes from.

Despite these benefits, urban farming faces significant challenges. Land in cities is expensive and often contaminated from previous industrial use. Zoning regulations may restrict agricultural activities in urban areas. Water access and quality can be problematic, and the intensive nature of urban farming requires careful management to avoid pest problems and soil depletion.

The economic viability of urban farming remains a subject of debate. While some urban farms have developed successful business models selling to restaurants and farmers' markets, many rely on grants, donations, or volunteer labor to survive. Critics argue that urban farming cannot realistically contribute significantly to urban food supplies and that resources might be better spent improving distribution systems for rural agriculture.

Nevertheless, the urban farming movement continues to grow. Cities around the world are revising regulations to accommodate urban agriculture, and innovative technologies are making it possible to produce more food in less space with fewer resources. As urban populations continue to expand, finding sustainable ways to feed city dwellers will become increasingly important, and urban farming is likely to play a role in that future.`,
                questions: [
                    {
                        questionId: 1,
                        type: "true-false",
                        prompt: "Victory gardens were planted during World War II to supplement food rations.",
                        options: ["True", "False", "Not Given"],
                        correctAnswer: "True",
                        points: 1
                    },
                    {
                        questionId: 2,
                        type: "true-false",
                        prompt: "Modern urban farmers are primarily motivated by profit.",
                        options: ["True", "False", "Not Given"],
                        correctAnswer: "False",
                        points: 1,
                        explanation: "The passage states they are motivated by environmental impact, food access, and community building."
                    },
                    {
                        questionId: 3,
                        type: "mcq",
                        prompt: "Which of the following is NOT mentioned as a form of urban farming?",
                        options: ["Rooftop gardens", "Vertical farms", "Underground farms", "Community gardens"],
                        correctAnswer: "Underground farms",
                        points: 1
                    },
                    {
                        questionId: 4,
                        type: "fill-blank",
                        prompt: "Aquaponics systems combine fish farming with _______ cultivation.",
                        correctAnswer: ["plant", "Plant"],
                        points: 1
                    },
                    {
                        questionId: 5,
                        type: "mcq",
                        prompt: "According to the passage, green spaces in cities help with all of the following EXCEPT:",
                        options: ["Reducing urban heat", "Improving air quality", "Increasing property values", "Managing stormwater"],
                        correctAnswer: "Increasing property values",
                        points: 1
                    },
                    {
                        questionId: 6,
                        type: "true-false",
                        prompt: "All urban farms have developed successful business models.",
                        options: ["True", "False", "Not Given"],
                        correctAnswer: "False",
                        points: 1,
                        explanation: "Many rely on grants, donations, or volunteer labor."
                    },
                    {
                        questionId: 7,
                        type: "fill-blank",
                        prompt: "Land in cities may be contaminated from previous _______ use.",
                        correctAnswer: ["industrial", "Industrial"],
                        points: 1
                    },
                    {
                        questionId: 8,
                        type: "mcq",
                        prompt: "What is the author's overall tone regarding urban farming?",
                        options: ["Entirely negative", "Cautiously optimistic", "Completely enthusiastic", "Indifferent"],
                        correctAnswer: "Cautiously optimistic",
                        points: 1
                    }
                ]
            }
        ]
    },
    {
        skill: "reading",
        title: "IELTS Reading Practice Set 2",
        description: "Focus on scientific and technical passages.",
        difficulty: "hard",
        duration: 20,
        sections: [
            {
                sectionTitle: "Passage 1: The Science of Sleep",
                sectionNumber: 1,
                contentType: "text",
                content: `Sleep is one of the most important yet least understood aspects of human physiology. Despite spending approximately one-third of our lives asleep, scientists are still unraveling the mysteries of why we sleep and what happens in our brains during this seemingly inactive state.

The human sleep cycle consists of several distinct stages that repeat throughout the night. Non-REM (Rapid Eye Movement) sleep comprises three stages, moving from light sleep to deep sleep. During deep sleep, the body repairs tissues, builds bone and muscle, and strengthens the immune system. REM sleep, characterized by rapid eye movements and vivid dreams, is crucial for cognitive functions including memory consolidation and emotional processing.

Research has revealed that sleep deprivation has profound effects on both physical and mental health. Chronic lack of sleep is associated with increased risk of obesity, diabetes, cardiovascular disease, and weakened immune function. Cognitively, sleep deprivation impairs attention, decision-making, and reaction times. Studies have shown that being awake for 17 hours produces impairments equivalent to having a blood alcohol level of 0.05%.

The circadian rhythm, our internal biological clock, plays a central role in regulating sleep patterns. This 24-hour cycle is primarily influenced by light exposure, which affects the production of melatonin, a hormone that promotes sleep. Modern lifestyles, with artificial lighting and screen exposure, can disrupt these natural rhythms, leading to what researchers call "social jet lag."

Recent advances in neuroscience have shed light on the brain's activity during sleep. The glymphatic system, discovered in 2012, appears to clear metabolic waste from the brain during sleep, including proteins associated with Alzheimer's disease. This discovery has reinforced the importance of adequate sleep for long-term brain health.

Sleep requirements vary across the lifespan. Newborns may sleep up to 17 hours per day, while adults typically need 7-9 hours. Older adults often experience changes in sleep architecture, with less deep sleep and more frequent awakenings, though their overall sleep need may not decrease significantly.`,
                questions: [
                    {
                        questionId: 1,
                        type: "fill-blank",
                        prompt: "Non-REM sleep comprises _______ stages.",
                        correctAnswer: ["three", "3"],
                        points: 1
                    },
                    {
                        questionId: 2,
                        type: "mcq",
                        prompt: "During which sleep stage does the body repair tissues?",
                        options: ["Light sleep", "REM sleep", "Deep sleep", "All stages equally"],
                        correctAnswer: "Deep sleep",
                        points: 1
                    },
                    {
                        questionId: 3,
                        type: "true-false",
                        prompt: "Being awake for 17 hours is equivalent to a blood alcohol level of 0.08%.",
                        options: ["True", "False", "Not Given"],
                        correctAnswer: "False",
                        points: 1,
                        explanation: "The passage states 0.05%, not 0.08%."
                    },
                    {
                        questionId: 4,
                        type: "fill-blank",
                        prompt: "The _______ rhythm is our internal biological clock.",
                        correctAnswer: ["circadian", "Circadian"],
                        points: 1
                    },
                    {
                        questionId: 5,
                        type: "mcq",
                        prompt: "The glymphatic system was discovered in:",
                        options: ["2002", "2008", "2012", "2015"],
                        correctAnswer: "2012",
                        points: 1
                    },
                    {
                        questionId: 6,
                        type: "fill-blank",
                        prompt: "Adults typically need _______-9 hours of sleep.",
                        correctAnswer: ["7", "seven"],
                        points: 1
                    },
                    {
                        questionId: 7,
                        type: "true-false",
                        prompt: "Older adults need significantly less sleep than younger adults.",
                        options: ["True", "False", "Not Given"],
                        correctAnswer: "False",
                        points: 1,
                        explanation: "The passage states their overall sleep need 'may not decrease significantly.'"
                    },
                    {
                        questionId: 8,
                        type: "mcq",
                        prompt: "Which hormone promotes sleep?",
                        options: ["Cortisol", "Melatonin", "Adrenaline", "Dopamine"],
                        correctAnswer: "Melatonin",
                        points: 1
                    }
                ]
            }
        ]
    }
];

const writingPracticeSets = [
    {
        skill: "writing",
        title: "IELTS Writing Practice Set 1",
        description: "Task 1 (Bar Chart) and Task 2 (Opinion Essay)",
        difficulty: "medium",
        duration: 60,
        sections: [
            {
                sectionTitle: "Task 1: Bar Chart",
                contentType: "text",
                imageUrl: "https://www.ielts-mentor.com/images/graphs/ielts-bar-chart-sample-answer-1.png", // Example Chart
                content: `You should spend about 20 minutes on this task.

The chart below shows the total number of minutes (in billions) of telephone calls in the UK, divided into three categories, from 1995-2002.

Summarise the information by selecting and reporting the main features, and make comparisons where relevant.

Write at least 150 words.`,
                questions: [] // No specific questions for writing, just the task
            },
            {
                sectionTitle: "Task 2: Essay",
                contentType: "text",
                content: `You should spend about 40 minutes on this task.

Write about the following topic:

Some people believe that unpaid community service should be a compulsory part of high school programs (for example working for a charity, improving the neighborhood or teaching sports to younger children).

To what extent do you agree or disagree?

Give reasons for your answer and include any relevant examples from your own knowledge or experience.

Write at least 250 words.`,
                questions: []
            }
        ]
    }
];

const speakingPracticeSets = [
    {
        skill: "speaking",
        title: "IELTS Speaking Practice Set 1",
        description: "Full mock speaking test topics.",
        difficulty: "medium",
        duration: 15,
        sections: [
            {
                sectionTitle: "Part 1: Introduction",
                contentType: "text",
                questions: [
                    { questionId: 1, type: "short-answer", prompt: "What is your name?" },
                    { questionId: 2, type: "short-answer", prompt: "Do you maintain a healthy lifestyle?" },
                    { questionId: 3, type: "short-answer", prompt: "Is it important to have hobbies?" }
                ]
            },
            {
                sectionTitle: "Part 2: Cue Card",
                contentType: "text",
                questions: [
                    {
                        questionId: 4,
                        type: "short-answer",
                        prompt: "Describe a book you recently read that you enjoyed.",
                        options: [
                            "What the book is",
                            "Who wrote it",
                            "What it is about",
                            "Explain why you enjoyed reading it"
                        ]
                    }
                ]
            },
            {
                sectionTitle: "Part 3: Discussion",
                contentType: "text",
                questions: [
                    { questionId: 5, type: "short-answer", prompt: "How do reading habits change as people get older?" },
                    { questionId: 6, type: "short-answer", prompt: "Do you think paper books will disappear in the future?" }
                ]
            }
        ]
    }
];

const importData = async () => {
    try {
        await PracticeSet.deleteMany();
        await PracticeSet.insertMany([
            ...listeningPracticeSets,
            ...readingPracticeSets,
            ...writingPracticeSets,
            ...speakingPracticeSets
        ]);
        console.log('✅ Practice Sets Imported!');
        process.exit();
    } catch (err) {
        console.error(`❌ Error: ${err.message}`);
        process.exit(1);
    }
};

importData();
