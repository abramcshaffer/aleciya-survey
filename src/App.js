import React, { useState } from 'react';

const sections = [
  {
    title: "The Basics",
    icon: "✨",
    questions: [
      {
        id: "birthday_month",
        question: "Birthday month?",
        type: "single",
        options: [
          { emoji: "❄️", text: "Winter baby (Dec-Feb)" },
          { emoji: "🌸", text: "Spring baby (Mar-May)" },
          { emoji: "☀️", text: "Summer baby (Jun-Aug)" },
          { emoji: "🍂", text: "Fall baby (Sep-Nov)" }
        ]
      },
      {
        id: "zodiac",
        question: "Do you care about zodiac signs?",
        type: "single",
        options: [
          { emoji: "🔮", text: "Yes and I will judge you by yours" },
          { emoji: "🤷", text: "I know mine but that's about it" },
          { emoji: "😅", text: "I don't even know my own" },
          { emoji: "🚫", text: "Absolutely not" }
        ]
      },
      {
        id: "morning_night",
        question: "Morning person or night owl?",
        type: "single",
        options: [
          { emoji: "🌅", text: "Morning — I'm annoying and awake by 7am" },
          { emoji: "🌙", text: "Night — my brain turns on after 9pm" },
          { emoji: "☀️", text: "Afternoon — I peak around 2-5pm" },
          { emoji: "😴", text: "Neither — I'm perpetually tired" }
        ]
      }
    ]
  },
  {
    title: "Aesthetics & Favorites",
    icon: "🎨",
    questions: [
      {
        id: "colors",
        question: "Colors you're drawn to? (pick all that apply)",
        type: "multi",
        options: [
          { emoji: "🖤", text: "Black" },
          { emoji: "🤍", text: "White/Cream" },
          { emoji: "💗", text: "Pink/Blush" },
          { emoji: "❤️", text: "Red" },
          { emoji: "🧡", text: "Orange/Terracotta" },
          { emoji: "💛", text: "Yellow/Gold" },
          { emoji: "💚", text: "Green/Sage" },
          { emoji: "💙", text: "Blue/Navy" },
          { emoji: "💜", text: "Purple/Lavender" },
          { emoji: "🤎", text: "Brown/Neutral tones" }
        ]
      },
      {
        id: "flowers",
        question: "Favorite flowers? (pick your top ones)",
        type: "multi",
        options: [
          { emoji: "🌹", text: "Roses (classic for a reason)" },
          { emoji: "🌷", text: "Tulips" },
          { emoji: "🌻", text: "Sunflowers" },
          { emoji: "🌸", text: "Peonies" },
          { emoji: "🪻", text: "Lavender" },
          { emoji: "🌺", text: "Orchids" },
          { emoji: "🌼", text: "Daisies" },
          { emoji: "💐", text: "Wildflower mix" },
          { emoji: "🪷", text: "Lilies" },
          { emoji: "🥀", text: "Dried/preserved flowers" },
          { emoji: "🌿", text: "Actually prefer plants" },
          { emoji: "🚫", text: "Not really a flowers person" }
        ]
      },
      {
        id: "scents",
        question: "Scents you love?",
        type: "multi",
        options: [
          { emoji: "🌸", text: "Floral (rose, jasmine)" },
          { emoji: "🍊", text: "Citrus (orange, bergamot)" },
          { emoji: "🌲", text: "Woodsy (cedar, sandalwood)" },
          { emoji: "🍦", text: "Sweet (vanilla, caramel)" },
          { emoji: "🌊", text: "Fresh/Clean (linen, ocean)" },
          { emoji: "🔥", text: "Warm/Spicy (amber, cinnamon)" },
          { emoji: "🫖", text: "Earthy (tea, herbs)" }
        ]
      },
      {
        id: "aesthetic",
        question: "Your vibe/aesthetic leans toward:",
        type: "multi",
        options: [
          { emoji: "🖤", text: "Minimal/Clean" },
          { emoji: "🪴", text: "Cozy/Warm" },
          { emoji: "✨", text: "Glam/Luxe" },
          { emoji: "🌾", text: "Earthy/Natural" },
          { emoji: "🎨", text: "Bold/Colorful" },
          { emoji: "🏛️", text: "Classic/Timeless" },
          { emoji: "🌙", text: "Moody/Dark" }
        ]
      }
    ]
  },
  {
    title: "Food & Drinks",
    icon: "🍽️",
    questions: [
      {
        id: "cuisine",
        question: "Favorite cuisines? (pick your go-tos)",
        type: "multi",
        options: [
          { emoji: "🍝", text: "Italian" },
          { emoji: "🍣", text: "Japanese" },
          { emoji: "🌮", text: "Mexican" },
          { emoji: "🍜", text: "Thai/Vietnamese" },
          { emoji: "🍛", text: "Indian" },
          { emoji: "🥘", text: "Mediterranean" },
          { emoji: "🍔", text: "American comfort" },
          { emoji: "🥟", text: "Chinese" },
          { emoji: "🥗", text: "Healthy/Fresh" },
          { emoji: "🍖", text: "BBQ/Southern" }
        ]
      },
      {
        id: "dietary",
        question: "Any dietary things I should know?",
        type: "multi",
        options: [
          { emoji: "🥩", text: "I eat everything" },
          { emoji: "🌱", text: "Vegetarian" },
          { emoji: "🥬", text: "Vegan" },
          { emoji: "🚫", text: "Gluten-free" },
          { emoji: "🥛", text: "Dairy-free" },
          { emoji: "🦐", text: "Seafood allergy" },
          { emoji: "🥜", text: "Nut allergy" },
          { emoji: "🍽️", text: "Just picky lol" }
        ]
      },
      {
        id: "drink",
        question: "Drink of choice?",
        type: "multi",
        options: [
          { emoji: "🍷", text: "Wine (red)" },
          { emoji: "🥂", text: "Wine (white/rosé)" },
          { emoji: "🍸", text: "Cocktails" },
          { emoji: "🍺", text: "Beer/Cider" },
          { emoji: "🥃", text: "Whiskey/Bourbon" },
          { emoji: "🧋", text: "Boba/Tea" },
          { emoji: "☕", text: "Coffee" },
          { emoji: "🚰", text: "I don't drink alcohol" }
        ]
      },
      {
        id: "coffee_order",
        question: "Actual coffee order:",
        type: "single",
        options: [
          { emoji: "☕", text: "Black coffee" },
          { emoji: "🥛", text: "Latte (any milk)" },
          { emoji: "🧊", text: "Iced coffee/cold brew" },
          { emoji: "🍫", text: "Something sweet (mocha, etc)" },
          { emoji: "🍵", text: "Tea person actually" },
          { emoji: "🚫", text: "No caffeine for me" }
        ]
      },
      {
        id: "sweet_savory",
        question: "Sweet or savory?",
        type: "single",
        options: [
          { emoji: "🍰", text: "Sweet tooth 100%" },
          { emoji: "🧀", text: "Savory all day" },
          { emoji: "🤝", text: "Depends on my mood" },
          { emoji: "🍫🧀", text: "Both. Always both." }
        ]
      }
    ]
  },
  {
    title: "Date Ideas",
    icon: "💕",
    questions: [
      {
        id: "ideal_first_date",
        question: "Ideal first date vibe:",
        type: "single",
        options: [
          { emoji: "☕", text: "Coffee/drinks — low pressure, easy exit if needed" },
          { emoji: "🍽️", text: "Dinner — I want to actually talk and eat well" },
          { emoji: "🚶", text: "Activity — walking, exploring, doing something" },
          { emoji: "🎯", text: "Something unique — surprise me" }
        ]
      },
      {
        id: "date_activities",
        question: "Date activities you'd actually enjoy? (pick all)",
        type: "multi",
        options: [
          { emoji: "🍳", text: "Cooking together" },
          { emoji: "🎬", text: "Movies" },
          { emoji: "🎨", text: "Art museum/gallery" },
          { emoji: "🎤", text: "Live music/concert" },
          { emoji: "🎳", text: "Games (bowling, arcade, mini golf)" },
          { emoji: "🥾", text: "Hiking/nature" },
          { emoji: "🛍️", text: "Shopping/exploring" },
          { emoji: "🏠", text: "Staying in" },
          { emoji: "✈️", text: "Spontaneous trips" },
          { emoji: "📚", text: "Bookstore/coffee shop" },
          { emoji: "🍷", text: "Wine/cocktail tasting" },
          { emoji: "🎭", text: "Comedy show/theater" }
        ]
      },
      {
        id: "restaurant_vibe",
        question: "Restaurant vibe you prefer:",
        type: "single",
        options: [
          { emoji: "🕯️", text: "Intimate/romantic" },
          { emoji: "🎉", text: "Lively/energetic" },
          { emoji: "🌳", text: "Outdoor/patio" },
          { emoji: "🍜", text: "Casual/hole-in-the-wall" },
          { emoji: "✨", text: "Upscale/special occasion" },
          { emoji: "🤷", text: "Depends on my mood" }
        ]
      },
      {
        id: "planning",
        question: "When it comes to plans:",
        type: "single",
        options: [
          { emoji: "📋", text: "I like knowing the plan in advance" },
          { emoji: "🎲", text: "Spontaneous is better" },
          { emoji: "⚖️", text: "Mix of both" },
          { emoji: "🙋", text: "Just tell me where to show up" }
        ]
      }
    ]
  },
  {
    title: "Getting Deeper",
    icon: "🌙",
    questions: [
      {
        id: "love_language",
        question: "How do you prefer to receive love?",
        type: "multi",
        options: [
          { emoji: "💬", text: "Words of affirmation (tell me)" },
          { emoji: "⏰", text: "Quality time (be present)" },
          { emoji: "🎁", text: "Thoughtful gifts (show me)" },
          { emoji: "🤝", text: "Acts of service (help me)" },
          { emoji: "🫂", text: "Physical touch (hold me)" }
        ]
      },
      {
        id: "communication",
        question: "Communication style:",
        type: "single",
        options: [
          { emoji: "📱", text: "I like texting throughout the day" },
          { emoji: "📵", text: "Not a big texter, prefer in-person" },
          { emoji: "📞", text: "Phone/video calls > texting" },
          { emoji: "🔄", text: "Depends on the person/vibe" }
        ]
      },
      {
        id: "social_battery",
        question: "Social battery:",
        type: "single",
        options: [
          { emoji: "🔋", text: "Introvert (recharge alone)" },
          { emoji: "⚡", text: "Extrovert (recharge with people)" },
          { emoji: "🔌", text: "Ambivert (depends on the day)" }
        ]
      },
      {
        id: "conflict",
        question: "When something's bothering you:",
        type: "single",
        options: [
          { emoji: "🗣️", text: "I say it directly" },
          { emoji: "⏳", text: "I need time to process first" },
          { emoji: "🤐", text: "I tend to keep it in (working on it)" },
          { emoji: "📝", text: "I communicate better in writing" }
        ]
      },
      {
        id: "weekend",
        question: "Ideal weekend looks like:",
        type: "single",
        options: [
          { emoji: "🏃", text: "Packed with plans and people" },
          { emoji: "🛋️", text: "Low-key and relaxed" },
          { emoji: "⚖️", text: "One day out, one day in" },
          { emoji: "🎲", text: "No plan, see what happens" }
        ]
      }
    ]
  },
  {
    title: "Random but Important",
    icon: "🎲",
    questions: [
      {
        id: "music",
        question: "Music you're into? (pick your main ones)",
        type: "multi",
        options: [
          { emoji: "🎤", text: "R&B/Soul" },
          { emoji: "🎸", text: "Rock/Alternative" },
          { emoji: "🎹", text: "Pop" },
          { emoji: "🎺", text: "Hip-hop/Rap" },
          { emoji: "🪕", text: "Country" },
          { emoji: "🎷", text: "Jazz" },
          { emoji: "🎻", text: "Classical" },
          { emoji: "🔊", text: "Electronic/House" },
          { emoji: "🌍", text: "Latin/Reggaeton" },
          { emoji: "🎵", text: "Indie/Folk" }
        ]
      },
      {
        id: "shows",
        question: "What are you watching lately?",
        type: "multi",
        options: [
          { emoji: "😂", text: "Comedy/Sitcoms" },
          { emoji: "🔪", text: "True crime" },
          { emoji: "🎭", text: "Drama" },
          { emoji: "🏀", text: "Sports" },
          { emoji: "🤯", text: "Documentaries" },
          { emoji: "💕", text: "Reality TV (no shame)" },
          { emoji: "🦸", text: "Sci-fi/Fantasy" },
          { emoji: "😱", text: "Horror/Thriller" },
          { emoji: "📺", text: "Whatever's trending" }
        ]
      },
      {
        id: "pets",
        question: "Pets?",
        type: "single",
        options: [
          { emoji: "🐕", text: "Dog person" },
          { emoji: "🐈", text: "Cat person" },
          { emoji: "🐾", text: "Both" },
          { emoji: "🚫", text: "Not really a pet person" },
          { emoji: "🐠", text: "Other (exotic taste)" }
        ]
      },
      {
        id: "travel",
        question: "Travel style:",
        type: "single",
        options: [
          { emoji: "🏖️", text: "Beach/relaxation" },
          { emoji: "🏛️", text: "Culture/history" },
          { emoji: "🎢", text: "Adventure/activities" },
          { emoji: "🍜", text: "Food-focused" },
          { emoji: "🗺️", text: "All of the above depending on the trip" }
        ]
      },
      {
        id: "guilty_pleasure",
        question: "Guilty pleasure?",
        type: "single",
        options: [
          { emoji: "📺", text: "Trash TV" },
          { emoji: "🍫", text: "Specific snack I could eat forever" },
          { emoji: "🎵", text: "Music I pretend I don't listen to" },
          { emoji: "📱", text: "Doomscrolling" },
          { emoji: "🛏️", text: "Sleeping in way too late" },
          { emoji: "🤫", text: "I'll tell you in person" }
        ]
      }
    ]
  },
  {
    title: "The Final Questions",
    icon: "💭",
    questions: [
      {
        id: "thoughtful_gesture",
        question: "Small gesture that would make your day:",
        type: "single",
        options: [
          { emoji: "💐", text: "Flowers/something physical" },
          { emoji: "📝", text: "A thoughtful note or message" },
          { emoji: "🍪", text: "My favorite food/snack" },
          { emoji: "📍", text: "Planning something I mentioned wanting to do" },
          { emoji: "⏰", text: "Quality uninterrupted time" }
        ]
      },
      {
        id: "ick",
        question: "Biggest ick?",
        type: "single",
        options: [
          { emoji: "📵", text: "Bad communication" },
          { emoji: "🤥", text: "Dishonesty (even small lies)" },
          { emoji: "😤", text: "Arrogance" },
          { emoji: "📱", text: "Always on their phone" },
          { emoji: "🙄", text: "Not having opinions/personality" },
          { emoji: "🚩", text: "I have a list lol" }
        ]
      },
      {
        id: "green_flag",
        question: "Immediate green flag?",
        type: "single",
        options: [
          { emoji: "😂", text: "Makes me laugh" },
          { emoji: "👂", text: "Actually listens and remembers" },
          { emoji: "🎯", text: "Knows what they want" },
          { emoji: "💬", text: "Good communicator" },
          { emoji: "🤝", text: "Kind to strangers/service workers" },
          { emoji: "✨", text: "Confident but not cocky" }
        ]
      }
    ]
  }
];

export default function Survey() {
  const [currentSection, setCurrentSection] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [isComplete, setIsComplete] = useState(false);
  const [started, setStarted] = useState(false);
  const [showingSummary, setShowingSummary] = useState(false);

  const totalQuestions = sections.reduce((acc, s) => acc + s.questions.length, 0);
  const answeredQuestions = Object.keys(answers).length;

  const handleAnswer = (questionId, answer, isMulti) => {
    if (isMulti) {
      setAnswers(prev => {
        const current = prev[questionId] || [];
        const exists = current.find(a => a.text === answer.text);
        if (exists) {
          return { ...prev, [questionId]: current.filter(a => a.text !== answer.text) };
        } else {
          return { ...prev, [questionId]: [...current, answer] };
        }
      });
    } else {
      setAnswers(prev => ({ ...prev, [questionId]: answer }));
      setTimeout(() => goNext(), 300);
    }
  };

  const goNext = () => {
    const section = sections[currentSection];
    if (currentQuestion < section.questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else if (currentSection < sections.length - 1) {
      setCurrentSection(prev => prev + 1);
      setCurrentQuestion(0);
    } else {
      setIsComplete(true);
    }
  };

  const goBack = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    } else if (currentSection > 0) {
      setCurrentSection(prev => prev - 1);
      setCurrentQuestion(sections[currentSection - 1].questions.length - 1);
    }
  };

  const progress = (answeredQuestions / totalQuestions) * 100;

  if (!started) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center">
            <div className="text-6xl mb-6">📋✨</div>
            <h1 className="text-2xl font-semibold text-gray-800 mb-3">
              The "Getting to Know You" Survey
            </h1>
            <p className="text-gray-500 mb-6 leading-relaxed">
              {totalQuestions} questions across {sections.length} sections.<br />
              Your answers = better dates, better gifts, better everything.
            </p>
            <div className="text-left bg-gray-50 rounded-2xl p-4 mb-6">
              <p className="text-sm text-gray-400 mb-2">What we're covering:</p>
              <div className="flex flex-wrap gap-2">
                {sections.map((s, i) => (
                  <span key={i} className="text-xs bg-white px-3 py-1 rounded-full text-gray-600">
                    {s.icon} {s.title}
                  </span>
                ))}
              </div>
            </div>
            <button
              onClick={() => setStarted(true)}
              className="w-full bg-gradient-to-r from-rose-400 to-amber-400 text-white font-medium py-4 px-8 rounded-2xl hover:opacity-90 transition-all transform hover:scale-[1.02] active:scale-[0.98] shadow-lg"
            >
              Let's do this →
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (isComplete || showingSummary) {
    const getSectionAnswers = (section) => {
      return section.questions.map(q => {
        const answer = answers[q.id];
        if (!answer) return null;
        return {
          question: q.question,
          answer: Array.isArray(answer) ? answer : [answer],
          type: q.type
        };
      }).filter(Boolean);
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 p-4 py-8">
        <div className="max-w-2xl mx-auto">
          <div className="bg-white rounded-3xl shadow-xl p-8">
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎉</div>
              <h2 className="text-2xl font-semibold text-gray-800 mb-2">
                All done!
              </h2>
              <p className="text-gray-500">
                Here's the full picture. Screenshot it or we can go through it together.
              </p>
            </div>
            
            {sections.map((section, sIdx) => {
              const sectionAnswers = getSectionAnswers(section);
              if (sectionAnswers.length === 0) return null;
              
              return (
                <div key={sIdx} className="mb-6">
                  <h3 className="text-lg font-semibold text-gray-700 mb-3 flex items-center gap-2">
                    <span>{section.icon}</span> {section.title}
                  </h3>
                  <div className="space-y-3">
                    {sectionAnswers.map((item, idx) => (
                      <div key={idx} className="bg-gray-50 rounded-xl p-4">
                        <p className="text-xs text-gray-400 uppercase tracking-wide mb-2">
                          {item.question.replace(':', '').replace('?', '')}
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {item.answer.map((a, aIdx) => (
                            <span key={aIdx} className="inline-flex items-center bg-white px-3 py-1 rounded-full text-sm text-gray-700 border border-gray-100">
                              {a.emoji} {a.text}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}

            <div className="mt-8 pt-6 border-t border-gray-100 text-center">
              <p className="text-gray-400 text-sm mb-4">
                Now I've got no excuse for getting things wrong 😉
              </p>
              {!isComplete && (
                <button
                  onClick={() => setShowingSummary(false)}
                  className="text-rose-400 hover:text-rose-500 text-sm font-medium"
                >
                  ← Back to questions
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const section = sections[currentSection];
  const q = section.questions[currentQuestion];
  const isMulti = q.type === 'multi';
  const currentAnswers = answers[q.id] || (isMulti ? [] : null);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-amber-50 flex items-center justify-center p-4">
      <div className="max-w-md w-full">
        {/* Progress bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>{section.icon} {section.title}</span>
            <span>{answeredQuestions}/{totalQuestions}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-rose-400 to-amber-400 transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Section indicators */}
        <div className="flex justify-center gap-1 mb-6">
          {sections.map((s, i) => (
            <div
              key={i}
              className={`w-8 h-1 rounded-full transition-colors ${
                i < currentSection ? 'bg-rose-400' : 
                i === currentSection ? 'bg-amber-400' : 'bg-gray-200'
              }`}
            />
          ))}
        </div>

        {/* Question card */}
        <div className="bg-white rounded-3xl shadow-xl p-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-2 text-center">
            {q.question}
          </h2>
          {isMulti && (
            <p className="text-sm text-gray-400 text-center mb-4">
              Pick all that apply
            </p>
          )}

          <div className="space-y-2 max-h-80 overflow-y-auto">
            {q.options.map((option, idx) => {
              const isSelected = isMulti 
                ? currentAnswers.some(a => a.text === option.text)
                : currentAnswers?.text === option.text;
              
              return (
                <button
                  key={idx}
                  onClick={() => handleAnswer(q.id, option, isMulti)}
                  className={`w-full text-left p-3 rounded-xl border-2 transition-all duration-200 hover:border-rose-300 hover:bg-rose-50 active:scale-[0.98] ${
                    isSelected
                      ? 'border-rose-400 bg-rose-50' 
                      : 'border-gray-100 bg-gray-50'
                  }`}
                >
                  <span className="text-lg mr-2">{option.emoji}</span>
                  <span className="text-gray-700 text-sm">{option.text}</span>
                </button>
              );
            })}
          </div>

          {/* Multi-select continue button */}
          {isMulti && currentAnswers.length > 0 && (
            <button
              onClick={goNext}
              className="w-full mt-4 bg-gradient-to-r from-rose-400 to-amber-400 text-white font-medium py-3 px-6 rounded-xl hover:opacity-90 transition-all"
            >
              Continue →
            </button>
          )}
        </div>

        {/* Navigation */}
        <div className="flex justify-between mt-4">
          <button
            onClick={goBack}
            disabled={currentSection === 0 && currentQuestion === 0}
            className="text-gray-400 hover:text-gray-600 text-sm py-2 transition-colors disabled:opacity-30"
          >
            ← Back
          </button>
          <button
            onClick={() => setShowingSummary(true)}
            className="text-gray-400 hover:text-gray-600 text-sm py-2 transition-colors"
          >
            See answers so far
          </button>
        </div>
      </div>
    </div>
  );
}