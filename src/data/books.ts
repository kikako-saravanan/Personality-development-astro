/**
 * Books Data Structure
 * 
 * This file contains all book data structured by category.
 * 
 * Why separate data from UI?
 * - Easier to update book information
 * - Can be used across multiple components
 * - Could eventually come from a CMS or API
 * - Makes code cleaner and more maintainable
 */

/**
 * TypeScript interface for a single book
 * This defines the shape of our data
 */
export interface Book {
    id: number;              // Unique book number
    title: string;           // Book title
    author: string;          // Author name
    week: string;            // Which week(s) to read it
    why: string;             // Why read this book
    corePrinciple: string;   // Main takeaway
    sequentialLogic: string; // Why it comes at this point
}

/**
 * Interface for a category of books
 */
export interface Category {
    id: string;              // Unique category ID (e.g., 'mindset')
    letter: string;          // Category letter (A, B, C...)
    name: string;            // Category name
    timeline: string;        // When to read (e.g., "Weeks 1-8")
    duration: string;        // Duration (e.g., "2 months")
    bookCount: number;       // Number of books
    description: string;     // What this category is about
    whyExists: string;       // Why this category matters
    whySequence: string[];   // Why it comes at this point (array of reasons)
    books: Book[];           // Array of books in this category
}

/**
 * CATEGORY A: MINDSET & MENTAL FOUNDATION
 * The foundation of all transformation
 */
export const categoryA: Category = {
    id: 'mindset',
    letter: 'A',
    name: 'MINDSET & MENTAL FOUNDATION',
    timeline: 'Weeks 1-8',
    duration: '2 months',
    bookCount: 10,
    description: 'Imagine your mind as the central operating system (OS) of your entire being. Every emotion, every relationship, every financial decision, every aspect of your health – it\'s all software running on this core OS.',
    whyExists: 'If this operating system is riddled with bugs, corrupted files, or running at a glacial pace, then every other \'program\' in your life will malfunction, leading to frustration, stagnation, and self-sabotage.',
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
            sequentialLogic: 'Without growth mindset, you\'ll quit when other books get challenging.'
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
            sequentialLogic: 'Now that you\'re committed to growth and practice, you need clear thinking.'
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

/**
 * Export all categories
 * We'll add more categories in the next batch of files
 */
export const categories: Category[] = [
    categoryA,
    // categoryB, categoryC, etc. will be added
];

/**
 * Helper function to get a category by ID
 */
export function getCategoryById(id: string): Category | undefined {
    return categories.find(cat => cat.id === id);
}

/**
 * Helper function to get total book count
 */
export function getTotalBooks(): number {
    return categories.reduce((sum, cat) => sum + cat.bookCount, 0);
}