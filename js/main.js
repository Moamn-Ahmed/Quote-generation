var quotes = [
  "Be yourself; everyone else is already taken.",
  "I'm selfish, impatient and a little insecure. I make mistakes, I am out of control and at times hard to handle. But if you can't handle me at my worst, then you sure as hell don't deserve me at my best.",
  "So many books, so little time.",
  "Two things are infinite: the universe and human stupidity; and I'm not sure about the universe.",
  "A room without books is like a body without a soul",
  "Be who you are and say what you feel, because those who mind don't matter, and those who matter don't mind.",
  "You know you're in love when you can't fall asleep because reality is finally better than your dreams",
  "You only live once, but if you do it right, once is enough.",
  "Be the change that you wish to see in the world.",
  "In three words I can sum up everything I've learned about life: it goes on.",
  "If you tell the truth, you don't have to remember anything.",
  "A friend is someone who knows all about you and still loves you",
  "Good friends, good books, and a sleepy conscience: this is the ideal life.",
  "Life is what happens to us while we are making other plans.",
  "I have not failed. I've just found 10,000 ways that won't work.",
  "The man who does not read has no advantage over the man who cannot read.",
  "A day without sunshine is like, you know, night.",
  "That which does not kill us makes us stronger",
  "For every minute you are angry you lose sixty seconds of happiness.",
  "Everything you can imagine is real.",
];
var names = [
  "― Oscar Wilde",
  "― Marilyn Monroe",
  "― Frank Zappa",
  "― Albert Einstein",
  "― Marcus Tullius Cicero",
  "― Bernard M. Baruch",
  "― Dr. Seuss",
  "― Mae West",
  "― Mahatma Gandhi",
  "― Robert Frost",
  "― Mark Twain",
  "― Elbert Hubbard",
  "― Mark Twain",
  "― Allen Saunders",
  "― Thomas A. Edison",
  "― Mark Twain",
  "― Steve Martin",
  "― Friedrich Nietzsche",
  "― Ralph Waldo Emerson",
  "― Pablo Picasso",
];

// نعمل نسخة من الاندكسات كلها
var availableIndexes = [...Array(quotes.length).keys()];

function showQuote() {
  // لو خلصت الاندكسات نرجع نعيدها تاني
  if (availableIndexes.length === 0) {
    availableIndexes = [...Array(quotes.length).keys()];
  }

  // نجيب اندكس عشوائي من اللي فاضلين
  var randomPos = Math.floor(Math.random() * availableIndexes.length);
  var randomIndex = availableIndexes[randomPos];

  // نعرض الكوت + الكاتب
  document.getElementById("quote").innerText = quotes[randomIndex];
  document.getElementById("author").innerText = names[randomIndex];

  // نشيل الاندكس اللي اتعرض عشان ميجيش تاني
  availableIndexes.splice(randomPos, 1);
}
