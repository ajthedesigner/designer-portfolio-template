export function SectionHeading({ number, title, id, note }: {
  number: string;
  title: string;
  id: string;
  note?: string;
}) {
  return (
    <div className="section-heading">
      <div className="section-title-group"><span className="section-number" aria-hidden="true">{number}</span><h2 id={id}>{title}</h2></div>
      {note && <p className="section-note">{note}</p>}
    </div>
  );
}
