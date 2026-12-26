import { StructuredData } from "./structured-data";
export function WritingClassFaq({items}: { items: readonly {question: string; answer: string}[] }) {
  return <section className="writing-class-faq-panel">
    <StructuredData data={{"@context":"https://schema.org","@type":"FAQPage",mainEntity:items.map(({question,answer})=>({"@type":"Question",name:question,acceptedAnswer:{"@type":"Answer",text:answer}}))}} />
    <h2>자주 묻는 질문</h2>
    <div className="writing-class-faq">
      {items.map(({question, answer}) => <details key={question}>
        <summary>{question}</summary><p>{answer}</p>
      </details>)}
    </div>
  </section>;
}
