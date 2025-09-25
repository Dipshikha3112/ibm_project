const quotes = [
    "The only way to do great work is to love what you do. - Steve Jobs",
    "Success is not final, failure is not fatal: It is the courage to continue that counts. - Winston Churchill",
    "Believe you can and you're halfway there. - Theodore Roosevelt",
    "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
    "It does not matter how slowly you go as long as you do not stop. - Confucius",
    "You miss 100% of the shots you don't take. - Wayne Gretzky",
    "The best time to plant a tree was 20 years ago. The second best time is now. - Chinese Proverb",
    "Your time is limited, don't waste it living someone else's life. - Steve Jobs",
    "An unexamined life is not worth living. - Socrates",
    "Strive not to be a success, but rather to be of value. - Albert Einstein",
    "The only limit to our realization of tomorrow is our doubts of today. - Franklin D. Roosevelt",
    "Education is the most powerful weapon which you can use to change the world. - Nelson Mandela",
    "The mind is everything. What you think you become. - Buddha",
    "Hard work beats talent when talent doesn’t work hard. - Tim Notke",
    "Don’t watch the clock; do what it does. Keep going. - Sam Levenson",
    "You are never too old to set another goal or to dream a new dream. - C.S. Lewis",
    "The secret of getting ahead is getting started. - Mark Twain",
    "Learning is a treasure that will follow its owner everywhere. - Chinese Proverb",
    "Success is walking from failure to failure with no loss of enthusiasm. - Winston Churchill",
    "The beautiful thing about learning is that no one can take it away from you. - B.B. King",
    "I find that the harder I work, the more luck I seem to have. - Thomas Jefferson",
    "Education is not the filling of a pail, but the lighting of a fire. - W.B. Yeats",
    "The best way to predict the future is to create it. - Peter Drucker",
    "What we learn with pleasure we never forget. - Alfred Mercier",
    "Genius is 1% inspiration and 99% perspiration. - Thomas Edison",
    "The more that you read, the more things you will know. - Dr. Seuss",
    "Knowledge is power. - Francis Bacon",
    "Live as if you were to die tomorrow. Learn as if you were to live forever. - Mahatma Gandhi",
    "The journey of a thousand miles begins with one step. - Lao Tzu",
    "A dream doesn’t become reality through magic; it takes sweat, determination, and hard work. - Colin Powell",
    "The expert in anything was once a beginner. - Helen Hayes",
    "You don’t have to be great to start, but you have to start to be great. - Zig Ziglar",
    "Learning never exhausts the mind. - Leonardo da Vinci",
    "The only place where success comes before work is in the dictionary. - Vidal Sassoon",
    "Education is the key to unlock the golden door of freedom. - George Washington Carver",
    "Persistence can change failure into extraordinary achievement. - Matt Biondi",
    "The greatest enemy of knowledge is not ignorance, it is the illusion of knowledge. - Stephen Hawking",
    "Do what you can, with what you have, where you are. - Theodore Roosevelt",
    "Success is not how high you have climbed, but how you make a positive difference to the world. - Roy T. Bennett",
    "The more you know yourself, the more you forgive yourself. - Confucius",
    "He who asks a question is a fool for five minutes; he who does not ask remains a fool forever. - Chinese Proverb",
    "The capacity to learn is a gift; the ability to learn is a skill; the willingness to learn is a choice. - Brian Herbert",
    "To teach is to learn twice. - Joseph Joubert",
    "Education is not preparation for life; education is life itself. - John Dewey",
    "The roots of education are bitter, but the fruit is sweet. - Aristotle",
    "Learning is not attained by chance, it must be sought for with ardor and attended to with diligence. - Abigail Adams",
    "The whole purpose of education is to turn mirrors into windows. - Sydney J. Harris",
    "A person who never made a mistake never tried anything new. - Albert Einstein",
    "Teach me and I forget. Involve me and I learn. - Benjamin Franklin",
    "The art of teaching is the art of assisting discovery. - Mark Van Doren",
    "Education is the passport to the future, for tomorrow belongs to those who prepare for it today. - Malcolm X",
    "The more you study, the more you discover your ignorance. - Plato",
    "Learning is a continuous process of growth and discovery. - Unknown",
    "The key to success is to focus on goals, not obstacles. - Unknown",
    "Every expert was once a beginner. Keep learning! - Unknown",
    "Knowledge is the foundation of all achievements. - Unknown",
    "The best investment is in your own education. - Unknown",
    "Success is the sum of small efforts repeated day in and day out. - Robert Collier",
    "Learn from yesterday, live for today, hope for tomorrow. - Albert Einstein",
    "The greatest glory in living lies not in never falling, but in rising every time we fall. - Nelson Mandela",
    "Education is not the learning of facts, but the training of the mind to think. - Albert Einstein",
    "The only source of knowledge is experience. - Albert Einstein",
    "A good education is a foundation for a better future. - Unknown",
    "The more I learn, the more I realize how much I don’t know. - Aristotle",
    "Education is the movement from darkness to light. - Allan Bloom",
    "To acquire knowledge, one must study; but to acquire wisdom, one must observe. - Marilyn vos Savant",
    "Learning is like rowing upstream: not to advance is to drop back. - Chinese Proverb",
    "The beautiful thing about learning is that it never ends. - Unknown",
    "Education is the most powerful weapon you can use to change the world. - Nelson Mandela",
    "The purpose of education is to replace an empty mind with an open one. - Malcolm Forbes",
    "Knowledge speaks, but wisdom listens. - Jimi Hendrix",
    "The best way to learn is to do. - Unknown",
    "Education is the bridge between possibility and achievement. - Unknown"
];

let currentQuoteIndex = 0;
const quoteInterval = 5000; // 5 seconds

function initQuotes() {
    displayQuote();
    setInterval(() => {
        currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
        displayQuote();
    }, quoteInterval);
}

function displayQuote() {
    const quoteDisplay = document.getElementById('quote-display');
    quoteDisplay.innerHTML = `<p>"${quotes[currentQuoteIndex]}"</p>`;
}

document.addEventListener('DOMContentLoaded', initQuotes);