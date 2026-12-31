/** "10:00 AM – 1:30 PM, 5:00 – 9:00 PM": breaks between the two times, never inside one. */
export function Hours({ text }: { text: string }) {
  return text.split(/(?<=,) /).map((part, i) => (
    <span key={i} className="inline-block">
      {i > 0 && '\u00a0'}
      {part}
    </span>
  ))
}
