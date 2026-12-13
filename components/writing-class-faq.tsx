export function WritingClassFaq({items}: { items: readonly {question: string; answer: string}[] }) {
  return <section className="writing-class-faq-panel">
    <h2>자주 묻는 질문</h2>
    <div className="writing-class-faq">
      {items.map(({question, answer}) => <details key={question}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}
    </div>
  </section>;
}
