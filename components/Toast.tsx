interface Props {
  message: { id: number; text: string } | null;
}

// Short guess feedback ("One away…"). The live region stays mounted so screen
// readers announce each new message; Photo Sharing V2 toast surface.
export default function Toast({ message }: Props) {
  return (
    <div
      role="status"
      aria-live="polite"
      className="pointer-events-none fixed inset-x-0 top-m z-10 flex justify-center px-m"
    >
      {message && (
        <p
          key={message.id}
          className="animate-reveal rounded-m bg-popup px-m py-s text-s font-medium text-neutral-10 shadow-m"
        >
          {message.text}
        </p>
      )}
    </div>
  );
}
