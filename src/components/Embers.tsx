/** Blue sparks drifting up off the fire. Decorative; fixed positions so the server and browser agree. */
const sparks = [
  [6, 0, 9, 3], [13, 2.4, 11, 2], [21, 5.1, 8, 4], [29, 1.2, 12, 2], [36, 6.3, 10, 3], [44, 3.3, 13, 2],
  [52, 0.8, 9, 3], [59, 4.6, 11, 2], [66, 2.1, 8, 4], [73, 5.7, 12, 2], [81, 1.7, 10, 3], [88, 3.9, 9, 2], [94, 6.8, 11, 3],
];

export default function Embers() {
  return (
    <div className="embers" aria-hidden="true">
      {sparks.map(([left, delay, dur, size], i) => (
        <span key={i} style={{ left: `${left}%`, animationDelay: `${delay}s`, animationDuration: `${dur}s`, width: size, height: size }} />
      ))}
    </div>
  );
}
