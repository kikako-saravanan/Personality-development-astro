/**
 * Complete Books Data - All 12 Categories
 * Phoenix Rising: 365-Day Transformation Blueprint
 */

export interface Book {
    id: number;
    title: string;
    author: string;
    week: string;
    why: string;
    corePrinciple: string;
    sequentialLogic: string;
}

export interface Category {
    id: string;
    letter: string;
    name: string;
    timeline: string;
    duration: string;
    bookCount: number;
    description: string;
    whyExists: string;
    whySequence: string[];
    books: Book[];
    recommendedBooks?: string[];
}

// CATEGORY A: MINDSET
export const categoryA: Category = {
    id: 'mindset',
    letter: 'A',
    name: 'MINDSET & MENTAL FOUNDATION',
    timeline: 'Weeks 1-8',
    duration: '2 months',
    bookCount: 10,
    description: 'Imagine your mind as the central operating system (OS) of your entire being. Every emotion, every relationship, every financial decision, every aspect of your health – its all software running on this core OS. If this operating system is riddled with bugs, corrupted files, or running at a glacial pace, then every other \'program\' in your life will malfunction, leading to frustration, stagnation, and self-sabotage. This initial phase is dedicated to a fundamental upgrade of your core mental architecture.',
    whyExists: 'Without a robust mental foundation, every other area of life will malfunction.',
    whySequence: [
        'Neuroplasticity Principle: Meaningful neurological changes must occur *before* sustainable behavioral shifts can take root.',
        'Cognitive Load Theory: Clears mental clutter to absorb advanced skills.',
        'Foundation Principle: Lasting personal growth demands a robust mental base.',
        'Interference Prevention: Addresses old thought patterns upfront to prevent sabotage.'
    ],
    books: [
        {
            id: 9,
            title: 'Mindset',
            author: 'Carol Dweck',
            week: 'Week 1',
            why: 'Establishes growth vs fixed mindset - the meta-skill for all learning.',
            corePrinciple: 'Belief that abilities can be developed through effort.',
            sequentialLogic: "Without growth mindset, you'll quit when other books get challenging."
        },
        {
            id: 10,
            title: 'The Practicing Mind',
            author: 'Thomas Sterner',
            week: 'Week 2',
            why: 'Teaches process-focused thinking vs outcome obsession.',
            corePrinciple: 'Focus on practice, not perfection.',
            sequentialLogic: 'After growth mindset, you need sustainable practice methodology.'
        },
        {
            id: 1,
            title: 'Think Straight',
            author: 'Darius Foroux',
            week: 'Week 3',
            why: 'Eliminates cognitive distortions and emotional reasoning.',
            corePrinciple: 'Clear thinking leads to better decisions.',
            sequentialLogic: "Now that you're committed to growth and practice, you need clear thinking."
        },
        {
            id: 73,
            title: "Don't Believe Everything You Think",
            author: 'Joseph Nguyen',
            week: 'Week 3',
            why: 'Challenges automatic belief in thoughts and mental narratives.',
            corePrinciple: 'Thoughts are not facts; awareness of this creates freedom.',
            sequentialLogic: 'After learning clear thinking, question the thoughts themselves.'
        },
        {
            id: 2,
            title: 'Dopamine Detox',
            author: 'Thibaut Meurisse',
            week: 'Week 4',
            why: 'Removes modern attention destroyers and instant gratification addiction.',
            corePrinciple: 'Delayed gratification creates sustained motivation.',
            sequentialLogic: 'Clear thinking requires freedom from dopamine hijacking.'
        },
        {
            id: 4,
            title: 'Thinking, Fast and Slow',
            author: 'Daniel Kahneman',
            week: 'Week 5-6',
            why: 'Understanding System 1 (automatic) vs System 2 (deliberate) thinking.',
            corePrinciple: 'Awareness of cognitive biases improves decision-making.',
            sequentialLogic: 'After detox, you can handle complex cognitive science.'
        },
        {
            id: 74,
            title: 'Clear Thinking',
            author: 'Shane Parrish',
            week: 'Week 6',
            why: 'Mental models and frameworks for better decision-making.',
            corePrinciple: 'Good decisions come from clear thinking and removing mental obstacles.',
            sequentialLogic: 'Complements Kahneman with practical decision frameworks.'
        },
        {
            id: 19,
            title: 'The Magic of Thinking Big',
            author: 'David Schwartz',
            week: 'Week 7',
            why: 'Expands mental limitations and possibility thinking.',
            corePrinciple: 'Bigger thinking creates bigger results.',
            sequentialLogic: 'With clear thinking established, now expand the scope.'
        },
        {
            id: 21,
            title: 'Attitude is Everything',
            author: 'Jeff Keller',
            week: 'Week 7',
            why: 'Solidifies positive mental attitude as default state.',
            corePrinciple: 'Attitude determines altitude in life.',
            sequentialLogic: 'Complements big thinking with positive orientation.'
        },
        {
            id: 37,
            title: 'The Power of Positive Thinking',
            author: 'Norman Vincent Peale',
            week: 'Week 8',
            why: 'Classic foundation for optimistic worldview.',
            corePrinciple: 'Positive mental attitude creates positive outcomes.',
            sequentialLogic: 'Reinforces and deepens positive thinking patterns.'
        },
        {
            id: 38,
            title: 'Stop Overthinking',
            author: 'Nick Trenton',
            week: 'Week 8',
            why: 'Eliminates analysis paralysis and mental loops.',
            corePrinciple: 'Action beats overthinking.',
            sequentialLogic: 'Prevents positive thinking from becoming mental masturbation.'
        },
        {
            id: 22,
            title: 'Memory',
            author: 'William Walker Atkinson',
            week: 'Week 8',
            why: 'Enhanced memory accelerates all future learning.',
            corePrinciple: 'Better memory = faster skill acquisition.',
            sequentialLogic: 'With mindset fixed, optimize the learning hardware.'
        }
    ]
};

// CATEGORY B: EMOTIONAL INTELLIGENCE  
export const categoryB: Category = {
    id: 'emotional',
    letter: 'B',
    name: 'EMOTIONAL INTELLIGENCE & SELF-AWARENESS',
    timeline: 'Weeks 9-20',
    duration: '3 months',
    bookCount: 18,
    description: 'You\'ve honed your mental operating system, achieved clarity in thought. But what drives 80% of human decisions? Emotions. Despite their profound influence, most of us receive virtually no formal emotional education. You can possess flawless logic (thanks to Category A), yet if you remain emotionally reactive, immature, or simply unconscious to your feelings, you will inevitably sabotage every conscious goal and intention. This crucial stage is dedicated to building true emotional mastery – the profound ability to experience the full spectrum of human emotion without being governed or overwhelmed by them.',
    whyExists: 'Without emotional maturity, you will sabotage every conscious goal.',
    whySequence: [
        'Hierarchy of Needs: Emotional safety and stability are fundamental prerequisites before we can genuinely pursue higher achievements.',
        'Relationship Prerequisite: Healthy connections are impossible without a bedrock of emotional maturity.',
        'Decision Quality: Understanding and managing emotions significantly improves the clarity and rationality of your decisions.',
        'Stress Management: Developing robust emotional skills provides a powerful shield against burnout',
        'Self-Sabotage Prevention: Unconscious emotional patterns are insidious architects of self-sabotage.'
    ],
    books: [
        {
            id: 75,
            title: 'Emotional Intelligence',
            author: 'Daniel Goleman',
            week: 'Week 9',
            why: 'Foundational text on EQ - the ability to recognize and manage emotions.',
            corePrinciple: 'EQ matters more than IQ for life success.',
            sequentialLogic: 'After mental foundation, start with THE definitive EQ framework.'
        },
        {
            id: 47,
            title: 'Master Your Emotions',
            author: 'Thibaut Meurisse',
            week: 'Week 10',
            why: 'Practical emotional regulation toolkit.',
            corePrinciple: 'You can observe and direct emotions rather than be controlled by them.',
            sequentialLogic: 'After mental foundation, you need emotional foundation.'
        },
        {
            id: 46,
            title: 'The Mountain is You',
            author: 'Brianna Wiest',
            week: 'Week 10',
            why: 'Identifies and eliminates self-sabotage patterns.',
            corePrinciple: 'You are your own biggest obstacle.',
            sequentialLogic: 'After learning emotional control, identify where you undermine yourself.'
        },
        {
            id: 76,
            title: 'Stop Lying to Yourself',
            author: 'Simon Gilham',
            week: 'Week 11',
            why: 'Identifies self-deception patterns that block growth.',
            corePrinciple: 'Self-honesty is the foundation of authentic change.',
            sequentialLogic: 'After identifying self-sabotage, address self-deception at its root.'
        },
        {
            id: 58,
            title: 'Six Pillars of Self-Esteem',
            author: 'Nathaniel Branden',
            week: 'Week 11',
            why: 'Builds genuine self-worth vs fake confidence.',
            corePrinciple: 'Self-esteem = self-efficacy + self-respect.',
            sequentialLogic: 'Stopping self-sabotage requires healthy self-regard.'
        },
        {
            id: 57,
            title: 'The Body Keeps the Score',
            author: 'Bessel van der Kolk',
            week: 'Week 12-13',
            why: "Understanding trauma's impact on behavior and relationships.",
            corePrinciple: 'Past trauma shapes present reactions.',
            sequentialLogic: 'Self-esteem work may surface trauma that needs addressing.'
        },
        {
            id: 77,
            title: 'Games People Play',
            author: 'Eric Berne M.D.',
            week: 'Week 13',
            why: 'Transactional analysis reveals unconscious psychological games in relationships.',
            corePrinciple: 'Most conflicts are repetitive psychological games, not real issues.',
            sequentialLogic: 'After trauma awareness, understand relational patterns and dynamics.'
        },
        {
            id: 54,
            title: 'Radical Acceptance',
            author: 'Tara Brach',
            week: 'Week 14',
            why: 'Learning to accept rather than resist difficult emotions.',
            corePrinciple: 'What you resist persists; what you accept transforms.',
            sequentialLogic: 'After trauma awareness, learn acceptance practices.'
        },
        {
            id: 31,
            title: 'Rewire Your Anxious Brain',
            author: 'Nick Trenton',
            week: 'Week 15',
            why: 'Neuroplasticity-based anxiety management.',
            corePrinciple: 'Anxiety is changeable brain patterns, not permanent personality.',
            sequentialLogic: "Acceptance alone isn't enough; you need rewiring techniques."
        },
        {
            id: 78,
            title: 'The Four Agreements',
            author: 'Don Miguel Ruiz',
            week: 'Week 16',
            why: 'Four simple principles for personal freedom and emotional peace.',
            corePrinciple: 'Be impeccable with your word, don\'t take things personally, don\'t make assumptions, always do your best.',
            sequentialLogic: 'After anxiety rewiring, adopt simple agreements for lasting freedom.'
        },
        {
            id: 55,
            title: 'You Can Heal Your Life',
            author: 'Louise Hay',
            week: 'Week 16',
            why: 'Mind-body connection and self-healing principles.',
            corePrinciple: 'Thoughts create physical and emotional reality.',
            sequentialLogic: 'After rewiring anxiety, expand to holistic healing.'
        },
        {
            id: 59,
            title: 'How to Do the Work',
            author: 'Nicole LePera',
            week: 'Week 17',
            why: 'Practical psychology for self-healing and growth.',
            corePrinciple: 'You can reparent yourself and heal childhood wounds.',
            sequentialLogic: "Builds on Hay's principles with modern psychology."
        },
        {
            id: 50,
            title: 'Mirror Work',
            author: 'Louise Hay',
            week: 'Week 18',
            why: 'Self-love and self-acceptance practices.',
            corePrinciple: 'Relationship with self determines all other relationships.',
            sequentialLogic: 'After inner work, develop positive self-relationship.'
        },
        {
            id: 79,
            title: 'Lighter',
            author: 'Yung Pueblo',
            week: 'Week 18',
            why: 'Modern poetry and wisdom on healing, self-love, and letting go.',
            corePrinciple: 'Release emotional burdens to become lighter and freer.',
            sequentialLogic: 'Complements mirror work with contemporary healing perspective.'
        },
        {
            id: 51,
            title: 'Opening Your Own Shadow',
            author: 'Robert A. Johnson',
            week: 'Week 18',
            why: 'Integrating rejected aspects of personality.',
            corePrinciple: 'What you deny in yourself controls you.',
            sequentialLogic: 'Mirror work may reveal shadow aspects needing integration.'
        },
        {
            id: 56,
            title: 'Difficult Emotions',
            author: 'Chris Irons',
            week: 'Week 19',
            why: 'Advanced emotional processing techniques.',
            corePrinciple: 'All emotions have intelligence and purpose.',
            sequentialLogic: 'After shadow work, learn to work skillfully with all emotions.'
        },
        {
            id: 48,
            title: 'The Anxious Generation',
            author: 'Jonathan Haidt',
            week: 'Week 19',
            why: 'Understanding modern anxiety epidemic and digital impact.',
            corePrinciple: 'Technology rewires brain for anxiety.',
            sequentialLogic: 'Contextualizes personal emotional work within cultural factors.'
        },
        {
            id: 49,
            title: 'Rising Strong',
            author: 'Brené Brown',
            week: 'Week 20',
            why: 'Resilience and recovery from failure/setbacks.',
            corePrinciple: 'Vulnerability + courage = resilience.',
            sequentialLogic: 'After emotional processing skills, learn resilience.'
        },
        {
            id: 45,
            title: 'The Art of Being Alone',
            author: 'Renuka Garvani',
            week: 'Week 20',
            why: 'Solitude skills and independence.',
            corePrinciple: 'Comfortable aloneness prevents codependency.',
            sequentialLogic: 'Emotional maturity includes enjoying your own company.'
        },
        {
            id: 34,
            title: 'The Subtle Art of Not Giving a F*ck',
            author: 'Mark Manson',
            week: 'Week 20',
            why: 'Prioritizing what matters and letting go of what doesn’t.',
            corePrinciple: 'Selective caring based on values.',
            sequentialLogic: 'After emotional skills, learn emotional boundaries.'
        },
        {
            id: 35,
            title: 'Let Them Theory',
            author: 'Mel Robbins',
            week: 'Week 20',
            why: "Releasing control over others' behavior.",
            corePrinciple: 'You can only control yourself.',
            sequentialLogic: "Complements Manson's boundary work."
        },
        {
            id: 60,
            title: 'The Inner Work',
            author: 'Various',
            week: 'Week 20',
            why: 'Continued depth psychology and personal development.',
            corePrinciple: 'Understanding and integrating subconscious patterns for holistic healing.',
            sequentialLogic: 'Synthesizes previous emotional and self-awareness work for deeper integration.'
        },
        {
            id: 62,
            title: 'And How Do You Feel About That?',
            author: 'Aruna Gopakumar',
            week: 'Week 20',
            why: 'Therapy insights and emotional intelligence within Indian cultural context.',
            corePrinciple: 'Self-reflection + professional guidance deepens emotional understanding.',
            sequentialLogic: 'Provides cultural and therapeutic grounding to emotional work.'
        },
        {
            id: 70,
            title: 'I Want to Die but I Want to Eat Tteokbokki',
            author: 'Bae Sehee',
            week: 'Week 20',
            why: 'Depression, suicidal ideation, and finding meaning in small pleasures.',
            corePrinciple: 'Mental health recovery through therapy and self-compassion.',
            sequentialLogic: 'After building emotional foundation, address serious mental health with professional support.'
        }
    ]

};

// CATEGORY C: COMMUNICATION & RELATIONSHIPS
export const categoryC: Category = {
    id: 'communication', letter: 'C', name: 'COMMUNICATION & RELATIONSHIPS',
    timeline: 'Weeks 21-32', duration: '3 months', bookCount: 17,
    description: 'As social beings, our triumphs, our happiness, and our deepest fulfillment are inextricably linked to the quality of our relationships. Whether it\'s in love, friendship, career, or leadership, the ability to connect and communicate effectively is the invisible thread that weaves our successes. This category is designed to transform you into a socially intelligent individual, radiating magnetism and building meaningful, impactful connections.',
    whyExists: 'Transform into a socially intelligent, magnetic communicator.',
    whySequence: [
        'Emotional Prerequisite: True, healthy relationships are built on a bedrock of emotional maturity.',
        'Success Multiplier: Excellent relationships are powerful accelerators for all your other goals.',
        'Influence Foundation: You cannot genuinely lead, persuade, or inspire without first establishing rapport and trust.',
        'Feedback Loop: Our relationships act as vital mirrors, reflecting back areas for continued personal growth.',
        'Practical Application: This category provides the real-world arena to practice and solidify emotional intelligence skills.'
    ],
    books: [
        {
            id: 40,
            title: 'How to Win Friends and Influence People',
            author: 'Dale Carnegie',
            week: 'Week 21',
            why: 'Timeless foundation for all human interaction.',
            corePrinciple: 'Make others feel important and valued.',
            sequentialLogic: 'After inner work, learn outer relationship skills.'
        },
        {
            id: 25,
            title: 'Nonviolent Communication',
            author: 'Marshall Rosenberg',
            week: 'Week 22',
            why: 'Conflict resolution and empathetic communication.',
            corePrinciple: 'All behavior is an attempt to meet needs.',
            sequentialLogic: 'After basic influence, learn deeper communication.'
        },
        {
            id: 24,
            title: 'Read People Like a Book',
            author: 'Patrick King',
            week: 'Week 23',
            why: 'Body language, micro-expressions, and social reading.',
            corePrinciple: 'Nonverbal communication reveals true thoughts and feelings.',
            sequentialLogic: 'After learning to communicate, learn to read others.'
        },
        {
            id: 5,
            title: 'Men Are From Mars, Women Are From Venus',
            author: 'John Gray',
            week: 'Week 24',
            why: 'Understanding gender differences in communication.',
            corePrinciple: 'Men and women use different emotional languages.',
            sequentialLogic: 'After people-reading, understand gender dynamics.'
        },
        {
            id: 6,
            title: 'The Male Brain',
            author: 'Louann Brizendine',
            week: 'Week 25',
            why: 'Neuroscience of male psychology and behavior.',
            corePrinciple: 'Biology influences psychology.',
            sequentialLogic: "Provides scientific depth to complement Gray's insights."
        },
        {
            id: 7,
            title: 'The Female Brain',
            author: 'Louann Brizendine',
            week: 'Week 25',
            why: 'Neuroscience of female psychology and behavior.',
            corePrinciple: 'Hormones affect cognition and emotion.',
            sequentialLogic: 'Completes the neurological picture.'
        },
        {
            id: 8,
            title: 'Delusions of Gender',
            author: 'Cordelia Fine',
            week: 'Week 26',
            why: 'Critical examination of gender assumptions.',
            corePrinciple: 'Many gender differences are culturally constructed.',
            sequentialLogic: "Balances Brizendine's biological determinism."
        },
        {
            id: 53,
            title: 'Attached',
            author: 'Amir Levine',
            week: 'Week 27',
            why: 'Attachment styles in romantic relationships.',
            corePrinciple: 'Early childhood creates relationship templates.',
            sequentialLogic: 'After gender understanding, dive into attachment psychology.'
        },
        {
            id: 65,
            title: 'Surrounded by Narcissists',
            author: 'Thomas Erikson',
            week: 'Week 28',
            why: 'Identifying and dealing with narcissistic personalities.',
            corePrinciple: 'Protect yourself from emotional predators.',
            sequentialLogic: 'Healthy boundaries require recognizing unhealthy people.'
        },
        {
            id: 66,
            title: 'Surrounded by Psychopaths',
            author: 'Thomas Erikson',
            week: 'Week 28',
            why: 'Recognizing manipulative and antisocial personalities.',
            corePrinciple: 'Not everyone has good intentions.',
            sequentialLogic: 'Expands protective awareness.'
        },
        {
            id: 67,
            title: 'Surrounded by Idiots',
            author: 'Thomas Erikson',
            week: 'Week 29',
            why: 'DISC personality types and communication adaptation.',
            corePrinciple: 'Adapt communication style to personality type.',
            sequentialLogic: 'After spotting problematic people, learn to work with all types.'
        },
        {
            id: 32,
            title: 'Influence: The Psychology of Persuasion',
            author: 'Robert Cialdini',
            week: 'Week 30',
            why: 'Science of ethical persuasion and influence.',
            corePrinciple: 'Six principles of persuasion.',
            sequentialLogic: 'After relationship foundation, learn advanced influence.'
        },
        {
            id: 41,
            title: 'The Art of Communication',
            author: 'Thich Nhat Hanh',
            week: 'Week 31',
            why: 'Mindful and compassionate communication.',
            corePrinciple: 'Deep listening and loving speech.',
            sequentialLogic: 'Adds spiritual depth to communication skills.'
        },
        {
            id: 42,
            title: 'How to Talk to Anyone',
            author: 'Leil Lowndes',
            week: 'Week 31',
            why: 'Practical conversation skills and social confidence.',
            corePrinciple: 'Small talk leads to big opportunities.',
            sequentialLogic: 'Practical application of all communication learning.'
        },
        {
            id: 43,
            title: 'The Quick and Easy Way to Effective Speaking',
            author: 'Dale Carnegie',
            week: 'Week 32',
            why: 'Public speaking and presentation skills.',
            corePrinciple: 'Confidence comes from preparation and practice.',
            sequentialLogic: 'After personal conversation, learn group communication.'
        },
        {
            id: 44,
            title: 'How to Develop Self-Confidence',
            author: 'Dale Carnegie',
            week: 'Week 32',
            why: 'Build genuine confidence through competence.',
            corePrinciple: 'Confidence = preparation + practice + positive thinking.',
            sequentialLogic: 'Speaking skills require confidence foundation.'
        },
        {
            id: 39,
            title: 'Words That Work',
            author: 'Frank Luntz',
            week: 'Week 32',
            why: 'Power of language and effective word choice.',
            corePrinciple: 'How you say something matters more than what you say.',
            sequentialLogic: 'Essential for advanced language mastery.'
        },
        {
            id: 15,
            title: 'Quiet',
            author: 'Susan Cain',
            week: 'Week 32',
            why: 'Understanding and leveraging introversion.',
            corePrinciple: 'Introverts have unique strengths.',
            sequentialLogic: 'Honors different communication styles.'
        },
        {
            id: 68,
            title: 'All This Love',
            author: 'Ashish Bagrecha',
            week: 'Week 32',
            why: 'Poetry and emotional expression.',
            corePrinciple: 'Uses vulnerability and emotional depth as strength.',
            sequentialLogic: 'Adds artistic expression and emotional depth to relationships.'
        }
    ]

};

// CATEGORY D: FINANCIAL LITERACY & WEALTH BUILDING
export const categoryD: Category = {
    id: 'financial', letter: 'D', name: 'FINANCIAL LITERACY & WEALTH BUILDING',
    timeline: 'Weeks 33-40', duration: '2 months', bookCount: 7,
    description: 'Money isn\'t just about numbers; it\'s stored life energy and a powerful key to freedom. Financial stress is a pervasive destroyer of mental health, relationships, and even our most cherished dreams. Conversely, financial independence grants you options, security, and the profound ability to help others and pursue your deepest passions without constraint. This category is dedicated to transforming your relationship with money, shifting it from a paradigm of scarcity to one of empowered abundance.',
    whyExists: 'Transform your relationship with money from scarcity to empowered abundance.',
    whySequence: [
        'Emotional Prerequisite: Rational financial decisions demand emotional maturity.',
        'Relationship Foundation: Money is a leading cause of conflict in relationships; communication skills help navigate this.',
        'Stress Reduction: Financial security is a significant contributor to mental well-being.',
        'Goal Achievement: Money, when understood and managed wisely, becomes a powerful tool for achieving your larger life goals.',
        'Delayed Gratification: Discipline and long-term thinking cultivated earlier are essential for successful investing.'
    ],
    books: [
        {
            id: 26,
            title: 'Rich Dad Poor Dad',
            author: 'Robert Kiyosaki',
            week: 'Week 33',
            why: 'Mindset shift from employee to investor thinking.',
            corePrinciple: 'Assets put money in your pocket; liabilities take money out.',
            sequentialLogic: 'After relationship skills, build wealth to support a stable life.'
        },
        {
            id: 20,
            title: 'The Richest Man in Babylon',
            author: 'George Clason',
            week: 'Week 34',
            why: 'Timeless wealth principles in parable form.',
            corePrinciple: 'Pay yourself first, live below means, invest wisely.',
            sequentialLogic: 'Ancient wisdom foundation for modern wealth building.'
        },
        {
            id: 29,
            title: 'The Psychology of Money',
            author: 'Morgan Housel',
            week: 'Week 35',
            why: 'Behavioral finance and emotional money management.',
            corePrinciple: 'Behavior matters more than knowledge when dealing with money.',
            sequentialLogic: 'After basic principles, understand psychological barriers.'
        },
        {
            id: 27,
            title: "Rich Dad's Guide to Investing",
            author: 'Robert Kiyosaki',
            week: 'Week 36',
            why: 'Advanced investment strategies and business-building perspectives.',
            corePrinciple: 'Create systems that generate passive income.',
            sequentialLogic: 'After learning psychology, move into advanced strategies.'
        },
        {
            id: 28,
            title: "Rich Dad's Retire Young Retire Rich",
            author: 'Robert Kiyosaki',
            week: 'Week 37',
            why: 'Accelerated wealth building and early retirement strategies.',
            corePrinciple: 'Leverage and velocity of money create exponential growth.',
            sequentialLogic: 'After investment basics, learn wealth acceleration techniques.'
        },
        {
            id: 30,
            title: "Let's Talk Money",
            author: 'Monika Halan',
            week: 'Week 38',
            why: 'Understanding the Indian financial system and investment options.',
            corePrinciple: 'Local financial knowledge matters for correct execution.',
            sequentialLogic: 'Apply global principles to your local context.'
        },
        {
            id: 80,
            title: 'How to Avoid Loss and Earn Consistency in the Stock Market',
            author: 'Prasenjit Paul',
            week: 'Week 38',
            why: 'Indian stock market strategies focused on risk management and consistency.',
            corePrinciple: 'Consistent returns through disciplined risk management.',
            sequentialLogic: 'After understanding Indian financial system, dive into equity market specifics.'
        },
        {
            id: 71,
            title: 'Think and Grow Rich',
            author: 'Napoleon Hill',
            week: 'Week 39-40',
            why: 'Classic wealth mindset and success principles.',
            corePrinciple: 'Thoughts become things through focused intention and persistent action.',
            sequentialLogic: 'Synthesizes wealth psychology and practical action.'
        }
    ]

};

// CATEGORY E: SPIRITUALITY & PHILOSOPHY
export const categoryE: Category = {
    id: 'spirituality', letter: 'E', name: 'SPIRITUALITY & PHILOSOPHY',
    timeline: 'Weeks 41-48', duration: '2 months', bookCount: 6,
    description: 'We\'ve all heard tales of immense material success leading to profound emptiness. True fulfillment transcends bank accounts and accolades. This category is dedicated to discovering deeper purpose, cultivating wisdom for ethical decisions, and fostering a profound connection to something greater than the individual ego. Philosophy provides robust frameworks for living well and grappling with life\'s enduring questions.',
    whyExists: 'Discover deeper purpose and cultivate wisdom for ethical decisions.',
    whySequence: [
        'Meaning Foundation: Material success, without a spiritual or philosophical anchor, often leads to a sense of void.',
        'Ethical Framework: As you accumulate wealth and power, the ethical imperative becomes paramount.',
        'Perspective Maintenance: Spiritual practices provide a vital counterbalance, fostering humility.',
        'Stress Resilience: Spiritual practices and a philosophical worldview offer a profound wellspring of inner strength.',
        'Life Balance: This category helps prevent the insidious slide into workaholism or material obsession.'
    ],
    books: [
        {
            id: 3,
            title: 'Ikigai',
            author: 'Héctor García',
            week: 'Week 41',
            why: 'Japanese philosophy of life purpose and meaning.',
            corePrinciple: 'Ikigai = intersection of passion, mission, profession, vocation.',
            sequentialLogic: 'After wealth building, find deeper purpose.'
        },
        {
            id: 23,
            title: 'Meditations',
            author: 'Marcus Aurelius',
            week: 'Week 42',
            why: 'Stoic philosophy for resilience and virtue.',
            corePrinciple: 'Focus on what you can control; accept what you cannot.',
            sequentialLogic: 'After finding purpose, develop philosophical framework.'
        },
        {
            id: 18,
            title: 'Letters from a Stoic',
            author: 'Seneca',
            week: 'Week 43',
            why: 'Practical stoicism for daily life.',
            corePrinciple: 'Virtue is the only true good.',
            sequentialLogic: 'Deepens stoic understanding with practical application.'
        },
        {
            id: 11,
            title: 'The Complete Book of Yoga',
            author: 'Swami Vivekananda',
            week: 'Week 44-45',
            why: 'Classical yoga philosophy and practice.',
            corePrinciple: 'Union of individual consciousness with universal consciousness.',
            sequentialLogic: 'After Western philosophy, explore Eastern wisdom.'
        },
        {
            id: 12,
            title: 'Believe in Yourself',
            author: 'Swami Vivekananda',
            week: 'Week 46',
            why: 'Self-confidence from a spiritual perspective.',
            corePrinciple: 'Divine potential exists within everyone.',
            sequentialLogic: 'Spiritual foundation for unshakeable confidence.'
        },
        {
            id: 64,
            title: 'The Power of Your Subconscious Mind',
            author: 'Joseph Murphy',
            week: 'Week 47-48',
            why: 'Mind–spirit connection and manifestation principles.',
            corePrinciple: 'Subconscious mind creates reality based on beliefs.',
            sequentialLogic: 'Bridges spirituality with practical psychology.'
        }
    ]

};

// CATEGORY F: PERSONAL POWER & ADVANCED INFLUENCE
export const categoryF: Category = {
    id: 'power', letter: 'F', name: 'PERSONAL POWER & ADVANCED INFLUENCE',
    timeline: 'Weeks 49-56', duration: '2 months', bookCount: 5,
    description: 'Leadership, profound influence, and an undeniable personal magnetism are not inherent traits; they are advanced skills meticulously built upon all the preceding foundations. This category is dedicated to cultivating your innate ability to inspire, to lead with conviction, and to orchestrate positive change within your sphere of influence and beyond. This is where you evolve into a true force for good in the world.',
    whyExists: 'Cultivate ability to inspire, lead with conviction, and orchestrate positive change.',
    whySequence: [
        'Foundation Requirement: Power, when untethered from wisdom and self-mastery, can be dangerous.',
        'Ethical Grounding: Spiritual and philosophical journey provides the essential moral compass.',
        'Relationship Skills: Effective leadership and profound influence are fundamentally about inspiring and connecting with people.',
        'Emotional Maturity: You cannot genuinely lead others without first achieving a high degree of self-mastery.',
        'Purpose Clarity: Power without direction is aimless. Your newfound spiritual foundation guides your influence.'
    ],
    books: [
        {
            id: 13,
            title: 'Awaken the Giant Within',
            author: 'Anthony Robbins',
            week: 'Week 49-50',
            why: 'Personal power and life mastery system.',
            corePrinciple: 'You have the power to change any area of your life instantly.',
            sequentialLogic: 'After spiritual grounding, unleash personal power.'
        },
        {
            id: 81,
            title: 'Hidden Potential',
            author: 'Adam Grant',
            week: 'Week 50',
            why: 'Science-backed strategies for unlocking abilities you didn\'t know you had.',
            corePrinciple: 'Potential is not fixed; systems and environments unlock hidden capacities.',
            sequentialLogic: 'After awakening personal power, learn systematic potential development.'
        },
        {
            id: 72,
            title: 'The 48 Laws of Power',
            author: 'Robert Greene',
            week: 'Week 51-52',
            why: 'Understanding power dynamics and strategic behavior.',
            corePrinciple: 'Power follows consistent, learnable laws.',
            sequentialLogic: 'After personal power, learn social and strategic power dynamics.'
        },
        {
            id: 69,
            title: 'The Art of Seduction',
            author: 'Robert Greene',
            week: 'Week 53',
            why: 'Influence through attraction, charisma, and emotional pull.',
            corePrinciple: 'Seduction is about making others feel special and desired.',
            sequentialLogic: 'After understanding power, learn attractive and subtle influence.'
        },
        {
            id: 33,
            title: 'Dare to Lead',
            author: 'Brené Brown',
            week: 'Week 54',
            why: 'Vulnerable and authentic leadership principles.',
            corePrinciple: 'Courage + vulnerability + empathy = true leadership.',
            sequentialLogic: "Balances Greene's strategic power with human-centered leadership."
        },
        {
            id: 14,
            title: 'The Way of Superior Man',
            author: 'David Deida',
            week: 'Week 55-56',
            why: 'Masculine energy, purpose, polarity, and relationship dynamics.',
            corePrinciple: 'Masculine essence seeks freedom; feminine essence seeks love.',
            sequentialLogic: 'Integrates personal power with masculine development and relational mastery.'
        }
    ]

};

// CATEGORY G: MENTAL HEALTH & STRESS MANAGEMENT
export const categoryG: Category = {
    id: 'mental-health', letter: 'G', name: 'MENTAL HEALTH & STRESS MANAGEMENT',
    timeline: 'Weeks 57-60', duration: '1 month', bookCount: 4,
    description: 'The journey of transformation, while rewarding, also brings new levels of challenge and stress. Without proactive mental health maintenance, even the most profound achievements can lead to burnout or relapse into old patterns. This category equips you with essential tools for ongoing psychological wellness and building robust stress resilience, ensuring your growth is not just rapid but sustainable.',
    whyExists: 'Ensure sustainable growth without burnout or relapse.',
    whySequence: [
        'Foundation Dependency: Addressing mental health challenges becomes significantly more effective with emotional intelligence.',
        'Success Protection: Prevents the ironically destructive potential of success itself.',
        'Integration Support: Provides the crucial psychological space and tools to integrate all prior learning.',
        'Sustainability: Strong mental health practices are the bedrock of long-term transformation.'
    ],
    books: [
        {
            id: 70,
            title: 'I Want to Die but I Want to Eat Tteokbokki',
            author: 'Bae Sehee',
            week: 'Week 57',
            why: 'Depression, suicidal ideation, and the therapy process.',
            corePrinciple: 'Mental health recovery happens through professional help and self-compassion.',
            sequentialLogic: 'After building personal power, address serious mental health issues.'
        },
        {
            id: 16,
            title: 'How to Stop Worrying and Start Living',
            author: 'Dale Carnegie',
            week: 'Week 58',
            why: 'Practical worry management and anxiety reduction.',
            corePrinciple: 'Most worries never happen; focus on what you can control.',
            sequentialLogic: 'After depression awareness, tackle everyday anxiety.'
        },
        {
            id: 17,
            title: 'How to Enjoy Your Life and Your Job',
            author: 'Dale Carnegie',
            week: 'Week 59',
            why: 'Finding satisfaction in daily activities and work.',
            corePrinciple: 'Happiness is a choice and a skill, not a circumstance.',
            sequentialLogic: 'After worry management, build positive daily experiences.'
        },
        {
            id: 63,
            title: 'When the Body Says No',
            author: 'Gabor Maté',
            week: 'Week 60',
            why: 'Understanding the stress-illness connection.',
            corePrinciple: 'Repressed emotions and chronic stress contribute to physical illness.',
            sequentialLogic: 'Understand mind-body connection for complete health.'
        }
    ]

};

// CATEGORY H: PRODUCTIVITY & TIME MANAGEMENT
export const categoryH: Category = {
    id: 'productivity', letter: 'H', name: 'PRODUCTIVITY & TIME MANAGEMENT',
    timeline: 'Weeks 61-64', duration: '1 month', bookCount: 4,
    description: 'You possess a wealth of knowledge, a robust mindset, and refined emotional and social intelligence. But what transforms knowledge into tangible results? Effective systems for implementation. Time is your most precious, non-renewable resource. This category provides the essential frameworks and methodologies to maximize your productivity, ensuring every insight gained is translated into impactful action and accelerated achievement.',
    whyExists: 'Maximize productivity and translate every insight into action.',
    whySequence: [
        'Implementation Focus: Provides the practical "how-to" for putting knowledge into motion.',
        'Efficiency Multiplier: Productivity skills don\'t just add to your capabilities; they *multiply* them.',
        'Goal Achievement: A systematic approach to time and tasks is the most reliable path to results.',
        'Overwhelm Prevention: Organization and efficient systems prevent information overload.'
    ],
    books: [
        {
            id: 101,
            title: 'Atomic Habits',
            author: 'James Clear',
            week: 'Week 61',
            why: 'Habit formation and behavior change.',
            corePrinciple: 'Small changes lead to big results.',
            sequentialLogic: 'Provides the fundamental framework for building consistent daily routines necessary to implement all other learnings.'
        },
        {
            id: 102,
            title: 'Deep Work',
            author: 'Cal Newport',
            week: 'Week 62',
            why: 'Focus, concentration, and distraction-free productivity.',
            corePrinciple: 'Focused intensity produces high-value output.',
            sequentialLogic: 'Teaches deep focus required to absorb complex ideas and execute a sustainable daily ritual.'
        },
        {
            id: 103,
            title: 'Getting Things Done',
            author: 'David Allen',
            week: 'Week 63',
            why: 'A comprehensive productivity and workflow system.',
            corePrinciple: 'Capture, clarify, organize, reflect, and engage.',
            sequentialLogic: 'Provides systems to manage tasks and projects efficiently so insights turn into consistent action.'
        },
        {
            id: 104,
            title: 'The 7 Habits of Highly Effective People',
            author: 'Stephen Covey',
            week: 'Week 64',
            why: 'Character-based personal and interpersonal effectiveness.',
            corePrinciple: 'Inside-out approach to habits and leadership.',
            sequentialLogic: 'Synthesizes personal habits, productivity, and interpersonal effectiveness into a holistic life framework.'
        }
    ]

};

// CATEGORY I: HEALTH & PHYSICAL WELLNESS
export const categoryI: Category = {
    id: 'health', letter: 'I', name: 'HEALTH & PHYSICAL WELLNESS',
    timeline: 'Weeks 65-68', duration: '1 month', bookCount: 4,
    description: 'Think of your body as the ultimate vessel for your life\'s journey. Without robust energy, vibrant vitality, and profound physical well-being, even the most impressive mental, emotional, and financial achievements can feel hollow or become unsustainable. This category is dedicated to optimizing your physical vessel, ensuring it\'s a peak-performing engine that supports every aspiration and allows you to truly enjoy the fruits of your transformation.',
    whyExists: 'Ensure peak physical performance supports all achievements.',
    whySequence: [

        'Energy Foundation: Physical health is the primary source of sustained energy.',
        'Longevity Focus: Ensures you can enjoy your achievements for a long, fulfilling life.',
        'Confidence Building: Physical fitness profoundly impacts self-image and overall confidence.',
        'Stress Resilience: A healthy body provides a powerful buffer against mental and emotional stress.'
    ],
    books: [
        {
            id: 105,
            title: 'Why We Sleep',
            author: 'Matthew Walker',
            week: 'Week 65',
            why: 'Sleep optimization for performance and longevity.',
            corePrinciple: 'Rest is the foundation of health, cognition, and emotional stability.',
            sequentialLogic: 'Establishes the foundational energy and mental clarity needed for all other transformation work.'
        },
        {
            id: 106,
            title: 'The 4-Hour Body',
            author: 'Tim Ferriss',
            week: 'Week 66',
            why: 'Body optimization and biohacking.',
            corePrinciple: 'Experimental protocols for rapid physical transformation.',
            sequentialLogic: 'Builds on foundational health by offering practical optimization strategies.'
        },
        {
            id: 107,
            title: 'Breath',
            author: 'James Nestor',
            week: 'Week 67',
            why: 'Breathing techniques for performance and well-being.',
            corePrinciple: 'Optimal breathing is a core pillar of vitality.',
            sequentialLogic: 'Enhances energy, stress management, and physiological balance.'
        },
        {
            id: 108,
            title: 'Becoming a Supple Leopard',
            author: 'Kelly Starrett',
            week: 'Week 68',
            why: 'Movement, mobility, and injury prevention.',
            corePrinciple: 'Functional mobility ensures long-term physical resilience.',
            sequentialLogic: 'Supports a physically capable and injury-free body for a demanding growth journey.'
        }
    ]

};

// CATEGORY J: BUSINESS & ENTREPRENEURSHIP
export const categoryJ: Category = {
    id: 'business', letter: 'J', name: 'BUSINESS & ENTREPRENEURSHIP',
    timeline: 'Weeks 69-72', duration: '1 month', bookCount: 6,
    description: 'Business skills empower you to not only create immense value but also to serve others on a larger scale and build substantial wealth. Entrepreneurship, in particular, represents the ultimate application of all your preceding learning. It\'s where your upgraded psychology, refined communication, sharp financial acumen, potent leadership, and disciplined productivity converge to create tangible impact in the world.',
    whyExists: 'Entrepreneurship is ultimate application of transformation.',
    whySequence: [
        'Integration Pinnacle: Running a successful business demands a masterful command of all previous categories.',
        'Value Creation: Your personal transformation translates into a powerful capacity to solve problems for others.',
        'Wealth Building: Entrepreneurship often represents the fastest and most scalable path to significant wealth.',
        'Legacy Building: Building a sustainable business creates a lasting impact that extends far beyond your individual self.'
    ],
    books: [
        {
            id: 61,
            title: 'Rework',
            author: 'Jason Fried',
            week: 'Week 69',
            why: 'Minimalist approach to business and productivity.',
            corePrinciple: 'Less is more; simplicity drives effectiveness.',
            sequentialLogic: 'Aligns with earlier productivity principles for efficient business building.'
        },
        {
            id: 36,
            title: 'Who Moved My Cheese?',
            author: 'Spencer Johnson',
            week: 'Week 69',
            why: 'Mindset for adapting to change.',
            corePrinciple: 'Embrace change proactively.',
            sequentialLogic: 'Prepares mindset for entrepreneurial adaptability.'
        },
        {
            id: 109,
            title: 'The Lean Startup',
            author: 'Eric Ries',
            week: 'Week 70',
            why: 'Modern entrepreneurship and innovation framework.',
            corePrinciple: 'Agile, iterative, scientific business building.',
            sequentialLogic: 'Introduces validated learning for effective startup creation.'
        },
        {
            id: 110,
            title: 'Zero to One',
            author: 'Peter Thiel',
            week: 'Week 71',
            why: 'Breakthrough innovation and monopoly-building.',
            corePrinciple: 'Create something truly new rather than competing.',
            sequentialLogic: 'Expands entrepreneurial thinking into market creation.'
        },
        {
            id: 111,
            title: 'The E-Myth Revisited',
            author: 'Michael Gerber',
            week: 'Week 71',
            why: 'Systems-dependent business development.',
            corePrinciple: 'Build systems, not jobs.',
            sequentialLogic: 'Teaches how to build scalable businesses beyond founder dependence.'
        },
        {
            id: 112,
            title: 'Good to Great',
            author: 'Jim Collins',
            week: 'Week 72',
            why: 'Analyzing why great companies achieve superior results.',
            corePrinciple: 'Discipline, focus, and leadership drive greatness.',
            sequentialLogic: 'Teaches long-term excellence in business and leadership.'
        }
    ]

};

// CATEGORY K: CREATIVITY & INNOVATION
export const categoryK: Category = {
    id: 'creativity', letter: 'K', name: 'CREATIVITY & INNOVATION',
    timeline: 'Weeks 73-76', duration: '1 month', bookCount: 4,
    description: 'In an increasingly automated world, creativity is the uniquely human attribute that sets us apart. Innovation is the engine that drives progress, generating breakthrough solutions and forging competitive advantages in every domain of life. This category is dedicated to unlocking your inherent creative potential and cultivating the ability to think divergently, problem-solve unconventionally, and manifest novel ideas.',
    whyExists: 'Creativity is the uniquely human differentiator in automated world.',
    whySequence: [
        'Differentiation: Your unique creative expression and innovative thinking will set you apart.',
        'Problem Solving: Creative thinking is a powerful tool for solving complex problems.',
        'Innovation Advantage: Creative individuals and teams are the architects of the future.',
        'Fulfillment: Engaging in creative expression provides a profound sense of satisfaction, joy, and purpose.'
    ],
    books: [
        {
            id: 113,
            title: 'Big Magic',
            author: 'Elizabeth Gilbert',
            week: 'Week 73',
            why: 'Creative courage and inspiration.',
            corePrinciple: 'Embrace a creative, fearless life.',
            sequentialLogic: 'Builds the courage needed to begin creative pursuits.'
        },
        {
            id: 114,
            title: 'The War of Art',
            author: 'Steven Pressfield',
            week: 'Week 74',
            why: 'Overcoming internal resistance to creative work.',
            corePrinciple: 'Defeat the force that blocks creative expression.',
            sequentialLogic: 'Directly follows courage-building by addressing internal creative blocks.'
        },
        {
            id: 115,
            title: 'Steal Like an Artist',
            author: 'Austin Kleon',
            week: 'Week 75',
            why: 'Practical approach to creativity and inspiration.',
            corePrinciple: 'Nothing is original; creativity builds on existing ideas.',
            sequentialLogic: 'Makes creativity accessible, practical, and fun.'
        },
        {
            id: 116,
            title: 'A Whack on the Side of the Head',
            author: 'Roger von Oech',
            week: 'Week 76',
            why: 'Creative thinking techniques and idea-generation tools.',
            corePrinciple: 'Break habitual patterns of thinking.',
            sequentialLogic: 'Enhances creativity by teaching unconventional thinking.'
        }
    ]

};

// CATEGORY L: ADVANCED FINANCIAL STRATEGY
export const categoryL: Category = {
    id: 'advanced-financial', letter: 'L', name: 'ADVANCED FINANCIAL STRATEGY',
    timeline: 'Weeks 77-80', duration: '1 month', bookCount: 4,
    description: 'While basic financial literacy (Category D) provides a crucial foundation, true wealth generation and long-term financial independence demand sophisticated strategies. This category delves into advanced investment techniques, wealth preservation, and the nuanced knowledge required to build and manage significant assets for generations.',
    whyExists: 'True wealth requires advanced investment knowledge.',
    whySequence: [
        'Advanced Application: Builds directly upon your foundational financial knowledge.',
        'Wealth Acceleration: Sophisticated strategies for faster and more substantial wealth building.',
        'Risk Management: Advanced understanding of investment risks for effective mitigation.',
        'Legacy Planning: Wealth preservation and transfer strategies for lasting impact.'
    ],
    books: [
        {
            id: 117,
            title: 'The Intelligent Investor',
            author: 'Benjamin Graham',
            week: 'Week 77',
            why: 'Value investing foundations.',
            corePrinciple: 'Invest with a margin of safety and long-term discipline.',
            sequentialLogic: 'Builds on financial literacy with deep investing wisdom.'
        },
        {
            id: 118,
            title: 'A Random Walk Down Wall Street',
            author: 'Burton Malkiel',
            week: 'Week 78',
            why: 'Efficient market theory and passive investing philosophy.',
            corePrinciple: 'Markets are largely efficient; indexing is powerful.',
            sequentialLogic: 'Balances active investing with market theory perspective.'
        },
        {
            id: 119,
            title: 'The Millionaire Next Door',
            author: 'Thomas Stanley',
            week: 'Week 79',
            why: 'Research on millionaire habits and behaviors.',
            corePrinciple: 'Wealth grows from discipline, frugality, and consistency.',
            sequentialLogic: 'Reinforces wealth-building habits from real-world data.'
        },
        {
            id: 120,
            title: 'Your Money or Your Life',
            author: 'Vicki Robin',
            week: 'Week 80',
            why: 'Financial independence and money–life alignment.',
            corePrinciple: 'Money should serve life purpose, not the opposite.',
            sequentialLogic: 'Transitions mindset from accumulation to FI and purpose alignment.'
        }
    ]

};

// CATEGORY M: CULTURAL & LITERARY ENRICHMENT
export const categoryM: Category = {
    id: 'cultural', letter: 'M', name: 'CULTURAL & LITERARY ENRICHMENT',
    timeline: 'Week 81+', duration: 'Ongoing', bookCount: 5,
    description: 'While the previous categories equipped you with practical skills for success and well-being, true transformation culminates in the cultivation of a well-rounded character. Cultural depth and literary appreciation provide wisdom, empathy, and perspective that pure self-help alone cannot offer. This final, ongoing category adds richness, sophistication, and a profound connection to the vast tapestry of human experience.',
    whyExists: 'Add richness, wisdom, and connection to human experience.',
    whySequence: [
        'Enrichment Focus: Dedicated to the sheer joy and enrichment of cultural and literary exploration.',
        'Perspective Broadening: Great literature and historical insights expose you to diverse viewpoints.',
        'Empathy Development: Engaging with compelling narratives profoundly deepens emotional intelligence.',
        'Wisdom Tradition: Connect with the timeless human wisdom across various cultures.'
    ],
    books: [
        {
            id: 52,
            title: 'Parva',
            author: 'S.L. Bhyrappa',
            week: 'Week 81+',
            why: 'Cultural and philosophical depth through literature.',
            corePrinciple: 'Explores complex human nature and moral dilemmas.',
            sequentialLogic: 'Broadens perspective with rich cultural and existential insight.'
        },
        {
            id: 121,
            title: 'Sapiens',
            author: 'Yuval Noah Harari',
            week: 'Week 81+',
            why: 'Grand narrative of human history.',
            corePrinciple: 'Human progress shaped by cognitive, agricultural, and scientific revolutions.',
            sequentialLogic: 'Provides macro-perspective on humanity and societal evolution.'
        },
        {
            id: 122,
            title: 'The Alchemist',
            author: 'Paulo Coelho',
            week: 'Week 81+',
            why: 'Follow your dreams and trust your path.',
            corePrinciple: 'Pursue your Personal Legend.',
            sequentialLogic: 'Reinforces spiritual and purpose-aligned lessons.'
        },
        {
            id: 123,
            title: "Man's Search for Meaning",
            author: 'Viktor Frankl',
            week: 'Week 81+',
            why: 'Finding meaning even in suffering.',
            corePrinciple: 'Logotherapy: meaning is the primary human drive.',
            sequentialLogic: 'Deepens philosophical understanding of purpose and resilience.'
        },
        {
            id: 124,
            title: 'The Prophet',
            author: 'Kahlil Gibran',
            week: 'Week 81+',
            why: 'Poetic wisdom on life’s universal themes.',
            corePrinciple: 'Reflects on love, work, joy, sorrow, and more.',
            sequentialLogic: 'Provides contemplative integration of all life lessons.'
        },
        {
            id: 82,
            title: 'You Can Win',
            author: 'Shiv Khera',
            week: 'Week 81+',
            why: 'Indian perspective on attitude, motivation, and winning mindset.',
            corePrinciple: 'Winners don\'t do different things; they do things differently.',
            sequentialLogic: 'Ongoing enrichment with culturally relevant success philosophy.'
        }
    ]

};

export const categories: Category[] = [categoryA, categoryB, categoryC, categoryD, categoryE, categoryF, categoryG, categoryH, categoryI, categoryJ, categoryK, categoryL, categoryM];

export function getCategoryById(id: string): Category | undefined {
    return categories.find(cat => cat.id === id);
}

export function getTotalBooks(): number {
    return categories.reduce((sum, cat) => sum + cat.bookCount, 0);
}

export function getCategoryByLetter(letter: string): Category | undefined {
    return categories.find(cat => cat.letter === letter);
}