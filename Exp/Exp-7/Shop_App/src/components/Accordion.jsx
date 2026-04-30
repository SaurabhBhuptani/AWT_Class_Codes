import { useState } from "react";
import { faqs } from "../data/faq";

export default function Accordion() {
  const [active, setActive] = useState(null);

  return (
    <section>
      <h2>FAQ</h2>
      {faqs.map((item, i) => (
        <div
          key={i}
          className="card"
          onClick={() => setActive(active === i ? null : i)}
          style={{ cursor: "pointer" }}
        >
          <strong>{item.question}</strong>
          {active === i && (
            <p style={{ marginTop: "10px" }}>{item.answer}</p>
          )}
        </div>
      ))}
    </section>
  );
}