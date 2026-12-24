const CARE_ITEMS = [
  {
    title: "The first day",
    body: "Keep new extensions dry and away from steam for as long as your artist advises.",
    open: true,
  },
  {
    title: "Daily care",
    body: "Cleanse gently with a lash-safe, oil-free product and brush with a clean spoolie. Avoid rubbing or pulling.",
    open: false,
  },
  {
    title: "Removal",
    body: "Never pick or pull extensions off. Book a professional removal.",
    open: false,
  },
  {
    title: "If something feels wrong",
    body: "For pain, swelling or irritation, contact your artist and seek medical advice.",
    open: false,
  },
] as const;

export function Care() {
  return (
    <section className="care" id="care">
      <div>
        <h2>
          Beautiful Lashes, <em>Thoughtfully Maintained.</em>
        </h2>
        <p className="note">General guidance, pending Silvana’s approval.</p>
      </div>
      <div>
        {CARE_ITEMS.map((item) => (
          <details key={item.title} {...(item.open ? { open: true } : {})}>
            <summary>{item.title}</summary>
            <p>{item.body}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
