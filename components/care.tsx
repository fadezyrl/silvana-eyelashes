import { DICTIONARY } from "@/lib/dictionary";

export function Care() {
  return (
    <section className="care" id="care">
      <div>
        <h2>
          {DICTIONARY.care.titleBefore}
          <em>{DICTIONARY.care.titleEm}</em>
        </h2>
        <p className="note">{DICTIONARY.care.note}</p>
      </div>
      <div>
        {DICTIONARY.care.items.map((item) => (
          <details key={item.title} {...(item.open ? { open: true } : {})}>
            <summary>{item.title}</summary>
            <p>{item.body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
