const FAQ_ITEMS = [
  {
    id: 1,
    question: "How do I enroll in a course?",
    answer: "Simply navigate to the Courses page and click the 'Enroll Now' button on any course card! It will instantly be added to your learning list.",
  },
  {
    id: 2,
    question: "Are these courses free?",
    answer: "Yes, all basic courses on LearnHub are completely free to help students learn programming without any financial barriers.",
  },
  {
    id: 3,
    question: "Will I get a certificate upon completion?",
    answer: "Currently, LearnHub provides interactive projects and assessments, and we are working on introducing industry-recognized certificates soon.",
  },
];

function About({ expandedFaqId, setExpandedFaqId }) {
  const toggleFaq = (id) => {
    if (expandedFaqId === id) {
      setExpandedFaqId(null);
    } else {
      setExpandedFaqId(id);
    }
  };

  return (
    <div className="page about-page">
      <h1>About LearnHub</h1>
      <p className="about-desc">
        LearnHub is a modern, student-centric e-learning platform dedicated to making
        programming education accessible, engaging, and practical for everyone around the globe.
      </p>

      <div className="faq-section">
        <h2>Frequently Asked Questions</h2>
        <div className="faq-container">
          {FAQ_ITEMS.map((item) => {
            const isOpen = expandedFaqId === item.id;
            return (
              <div key={item.id} className={`faq-item ${isOpen ? "open" : ""}`}>
                <button className="faq-question" onClick={() => toggleFaq(item.id)}>
                  <span>{item.question}</span>
                  <span className="faq-icon">{isOpen ? "−" : "+"}</span>
                </button>
                <div className={`faq-answer ${isOpen ? "expanded" : ""}`}>
                  <p>{item.answer}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default About;