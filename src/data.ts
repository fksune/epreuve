export const generalInstructions = [
  {
    id: 1,
    title: "Total Duration & Timing",
    content: "The total duration of the examination is <strong>180 minutes</strong>. The clock will be set at the server. The countdown timer in the top right corner of screen will display the remaining time available for you to complete the examination. When the timer reaches zero, the examination will end by itself. You will not be required to end or submit your examination."
  },
  {
    id: 2,
    title: "Question Palette Guide",
    content: "The Question Palette displayed on the right side of screen will show the status of each question using one of the following symbols:",
    hasPalette: true, // Flag to render the palette guide
    postContent: "The Marked for Review status for a question simply indicates that you would like to look at that question again. <strong>If a question is answered and Marked for Review, your answer for that question will be considered in the evaluation.</strong>"
  },
  {
    id: 3,
    title: "Navigating Sections",
    content: "Sections in this question paper are displayed on the top bar of the screen. Questions in a section can be viewed by clicking on the section name. The section you are currently viewing is highlighted. After clicking the Save & Next button on the last question for a section, you will automatically be taken to the first question of the next section."
  }
];

export const paletteGuide = [
  { count: 6, bgClass: 'bg-white', textClass: 'text-gray-800', borderClass: 'border-gray-300', text: 'You have not visited the question yet.' },
  { count: 47, bgClass: 'bg-[#ff6a6a]', textClass: 'text-white', borderClass: 'border-transparent', text: 'You have not answered the question.' },
  { count: 53, bgClass: 'bg-[#c1c5cb]', textClass: 'text-gray-800', borderClass: 'border-transparent', text: 'You have <strong>not</strong> answered the question, but have marked the question for review.' },
  { count: 100, bgClass: 'bg-[#c1c5cb]', textClass: 'text-gray-800', borderClass: 'border-transparent', text: 'You have answered the question, but marked it for review.' },
  { count: 8, bgClass: 'bg-[#1cba64]', textClass: 'text-white', borderClass: 'border-transparent', text: 'You have answered the question.' }
];