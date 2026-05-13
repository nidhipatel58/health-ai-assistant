// Sidebar.js

export default function Sidebar({
  setPageContent,
  setShowChatInput,
  setMessages,
}) {

  // =====================================
  // HEALTH SHORTCUT PAGES
  // =====================================
  const shortcutPages = [

    // =====================================
    // DIET PLAN
    // =====================================
    {
      title: "Diet Plan",
      icon: "🥗",

      content: `
🥗 COMPLETE HEALTHY DIET PLAN

A healthy diet helps your body stay active, improves immunity,
keeps digestion healthy, and supports mental wellness.

━━━━━━━━━━━━━━━━━━━

🌅 MORNING ROUTINE (6AM - 8AM)

• Start your day with warm water
• Add lemon or honey if preferred
• Eat soaked almonds and walnuts
• Fresh fruits like apple, banana, or papaya

Benefits:
✔ Better digestion
✔ Fresh mind
✔ Increased energy

━━━━━━━━━━━━━━━━━━━

🍳 BREAKFAST (8AM - 10AM)

Healthy options:
• Oats
• Poha
• Upma
• Brown bread
• Milk

Avoid:
✖ Fried food
✖ Cold drinks

━━━━━━━━━━━━━━━━━━━

🍛 LUNCH (1PM - 2PM)

Recommended meal:
• 2-3 Rotis
• Green vegetables
• Dal or beans
• Salad
• Curd

Benefits:
✔ Protein supply
✔ Strong immunity
✔ Good metabolism

━━━━━━━━━━━━━━━━━━━

☕ EVENING SNACKS

Healthy snacks:
• Green tea
• Dry fruits
• Sprouts
• Fruits

Avoid:
✖ Chips
✖ Soft drinks
✖ Excess sugar

━━━━━━━━━━━━━━━━━━━

🌙 DINNER (7PM - 9PM)

Keep dinner light:
• Soup
• Khichdi
• Salad
• Light vegetables

Avoid:
✖ Heavy oily food
✖ Fast food at night

━━━━━━━━━━━━━━━━━━━

💧 DAILY WATER INTAKE

Drink at least:
• 2-3 liters water daily

Benefits:
✔ Healthy skin
✔ Better digestion
✔ Detoxification

━━━━━━━━━━━━━━━━━━━

🏃 HEALTHY HABITS

• Sleep 7-8 hours
• Exercise daily
• Avoid stress
• Walk after meals
      `,
    },

    // =====================================
    // FEVER
    // =====================================
    {
      title: "Fever Diagnosis",
      icon: "🤒",

      content: `
🤒 FEVER DIAGNOSIS GUIDE

Fever is usually a sign that your body is fighting an infection.

━━━━━━━━━━━━━━━━━━━

🌡 COMMON SYMPTOMS

• High body temperature
• Weakness
• Body pain
• Chills
• Sweating
• Headache

━━━━━━━━━━━━━━━━━━━

🦠 COMMON CAUSES

• Viral infection
• Flu
• Cold
• Bacterial infection
• Food infection

━━━━━━━━━━━━━━━━━━━

✅ HOME CARE

• Drink plenty of water
• Take proper rest
• Eat light food
• Monitor body temperature
      `,
    },

    // =====================================
    // HEADACHE
    // =====================================
    {
      title: "Headache Advice",
      icon: "💊",

      content: `
💊 HEADACHE HEALTH GUIDE

Headaches are very common and may happen because of stress,
lack of sleep, dehydration, or health problems.

━━━━━━━━━━━━━━━━━━━

🧠 COMMON CAUSES

• Stress
• Anxiety
• Dehydration
• Lack of sleep
• Eye strain
• Migraine

━━━━━━━━━━━━━━━━━━━

✅ QUICK RELIEF TIPS

• Drink enough water
• Rest in quiet room
• Sleep properly
• Reduce screen time
      `,
    },

  ];

  // =====================================
  // NEW CHAT
  // =====================================
  const handleNewChat = () => {

    // OPEN CHAT SCREEN
    setShowChatInput(true);

    // CLEAR STATIC PAGE
    setPageContent("");

    // RESET CHAT WITH WELCOME MESSAGE
    setMessages([
      {
        sender: "bot",
        text:
          "👋 Hello! I am your Health AI Assistant.\n\nAsk me about symptoms, medicine, or health problems.",
      },
    ]);

  };

  // =====================================
  // OPEN STATIC PAGE
  // =====================================
  const handleOpenPage = (page) => {

    setShowChatInput(false);

    setPageContent(page.content);

  };

  return (

    <div className="sidebar">

      {/* NEW CHAT BUTTON */}
      <button
        className="new-chat-btn"
        onClick={handleNewChat}
      >
        + New Chat
      </button>

      {/* TITLE */}
      <div className="history-title">
        Health Guides
      </div>

      {/* SHORTCUT LIST */}
      <div className="history-list">

        {shortcutPages.map((page, index) => (

          <div
            key={index}
            className="history-item"
            onClick={() => handleOpenPage(page)}
          >

            <div className="history-left">

              <span className="history-icon">
                {page.icon}
              </span>

              <span className="history-text">
                {page.title}
              </span>

            </div>

          </div>

        ))}

      </div>

    </div>

  );
}