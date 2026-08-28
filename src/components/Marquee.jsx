import { MARQUEE_ITEMS } from "../data/content";

export default function Marquee() {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <section className="py-6 border-y border-white/5 bg-card/50 overflow-hidden">
      <div className="flex marquee-track gap-16 w-max text-gray-500 text-xl font-grotesk font-semibold whitespace-nowrap">
        {items.map((item, i) => (
          <span key={i}>
            <i className={`${item.icon} ${item.color} mr-2`}></i>
            {item.label}
          </span>
        ))}
      </div>
    </section>
  );
}
