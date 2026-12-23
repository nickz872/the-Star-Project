import {faqEntries} from "@/lib/seo";
export function FAQ(){
  return <section className="section alt" id="faq"><div className="wrap"><div className="section-heading"><p className="eyebrow">Questions &amp; answers</p><h2>Learn about the project.</h2></div><div className="faq-list">
    {faqEntries.map(([question,answer])=><details key={question}><summary>{question}</summary><p>{answer}</p></details>)}
  </div></div></section>;
}
