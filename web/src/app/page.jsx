"use client";

import { useState } from "react";

export default function HomePage() {
  const problemStatements = [
    {
      category: "Forest & Animal Safety",
      problems: [
        "Design a forest fire risk prediction system using weather and environmental data.",
        "Design a system that identifies and maps safe movement paths for animals between forest areas.",
        "Create a forest monitoring dashboard to track forest cover changes over time.",
        "Design a digital system to connect shelters with people interested in adopting animals.",
      ],
    },
    {
      category: "Pollution",
      problems: [
        "Develop a simple air pollution monitoring and alert system for urban areas.",
        "Create a water pollution reporting and awareness platform for rivers and lakes.",
        "Create a system that tracks pollution sources rather than pollution levels.",
        "Develop a pollution awareness tool focused on behavioral change among citizens.",
        "Build a system that compares pollution levels before and after major public events or festivals.",
      ],
    },
    {
      category: "Social Awareness",
      problems: [
        "Build an App for women safety system focused on prevention rather than emergency response.",
        "Develop a safety confidence tracking system for women based on location and time.",
        "Develop a citizen-friendly Website for crime reporting and public awareness of Indian law and order services.",
        "Design a digital platform that help women identify safe public spaces in real time.",
        "Create a system that educates women about legal rights and safety resources interactively.",
      ],
    },
    {
      category: "Educational",
      problems: [
        "Develop an AI-powered solution that predicts student success and helps reduce academic failure rates.",
        "Create a digital platform to support peer learning and skill development in colleges.",
        "Build a campus navigation and information app for college students and visitors.",
        "Design a student feedback analysis system to improve teaching quality in colleges.",
        "Develop a smart attendance and academic tracking system for college students.",
      ],
    },
    {
      category: "Defense Sector",
      problems: [
        "Develop a basic informational platform to educate the public about Indian defense services, ranks, and recruitment processes.",
        "Develop a basic AI system that categorizes public safety or defence-related reports using text data.",
        "Develop a dashboard that summarizes public safety and defence-related incidents using basic analytics.",
        "Develop a basic emergency information system that displays defence and civil safety guidelines during emergencies.",
        "Develop a digital public service portal that provides citizens with clear information about government safety, emergency, and welfare services.",
      ],
    },
  ];

  const allProblems = problemStatements.flatMap((cat, catIndex) =>
    cat.problems.map((problem, probIndex) => ({
      id: `${catIndex}-${probIndex}`,
      category: cat.category,
      statement: problem,
      number:
        problemStatements
          .slice(0, catIndex)
          .reduce((sum, c) => sum + c.problems.length, 0) +
        probIndex +
        1,
    })),
  );

  const [flippedCards, setFlippedCards] = useState({});

  const toggleCard = (id) => {
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const categoryStyles = {
    "Forest & Animal Safety": {
      bg: "bg-[#E8F5F1]",
      text: "text-[#0D9488]",
      numberColor: "text-[#0D9488]",
    },
    Pollution: {
      bg: "bg-[#E8EAED]",
      text: "text-[#475569]",
      numberColor: "text-[#475569]",
    },
    "Social Awareness": {
      bg: "bg-[#FEF3E2]",
      text: "text-[#D97706]",
      numberColor: "text-[#D97706]",
    },
    Educational: {
      bg: "bg-[#EEF2FF]",
      text: "text-[#6366F1]",
      numberColor: "text-[#6366F1]",
    },
    "Defense Sector": {
      bg: "bg-[#FCE7F3]",
      text: "text-[#DB2777]",
      numberColor: "text-[#DB2777]",
    },
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-8 py-16">
        <div className="text-center mb-16">
          <h1 className="text-7xl md:text-8xl font-bold mb-2">
            <span className="text-black">Hackathon</span>
            <br />
            <span className="text-gray-400">Challenges</span>
          </h1>
          <p className="text-gray-500 text-lg mt-6 mb-2">
            Explore 25 carefully curated problem statements across 5 impactful
            domains.
          </p>
          <p className="text-gray-400 text-base">
            Click any card to reveal the challenge.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {allProblems.map((item) => {
            const style = categoryStyles[item.category];
            const isFlipped = flippedCards[item.id];

            return (
              <div
                key={item.id}
                className="perspective-1000 h-[280px] cursor-pointer"
                onClick={() => toggleCard(item.id)}
              >
                <div
                  className="relative w-full h-full transition-transform duration-700"
                  style={{
                    transformStyle: "preserve-3d",
                    transform: isFlipped ? "rotateY(180deg)" : "rotateY(0deg)",
                  }}
                >
                  {/* Front of Card */}
                  <div
                    className={`absolute w-full h-full ${style.bg} rounded-2xl p-6 backface-hidden flex flex-col justify-center items-center shadow-sm hover:shadow-md transition-shadow`}
                    style={{
                      backfaceVisibility: "hidden",
                    }}
                  >
                    <div
                      className={`${style.numberColor} font-bold text-7xl mb-6`}
                    >
                      {String(item.number).padStart(2, "0")}
                    </div>
                    <p className="text-gray-400 text-sm">Click to reveal</p>
                  </div>

                  {/* Back of Card */}
                  <div
                    className={`absolute w-full h-full ${style.bg} rounded-2xl p-6 backface-hidden flex flex-col justify-center items-center shadow-sm`}
                    style={{
                      backfaceVisibility: "hidden",
                      transform: "rotateY(180deg)",
                    }}
                  >
                    <p
                      className={`${style.numberColor} text-sm leading-relaxed font-medium text-center px-2`}
                    >
                      {item.statement}
                    </p>
                    <p className="text-gray-400 text-sm mt-6">
                      Click to flip back
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
