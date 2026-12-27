/**
 * Mobile and tablet hero background: the ribbon colours as a soft, blurred wash in the top-right corner,
 * drifting on their own. It sits far behind the text and fades out well before the content ends.
 */
export function MobileGlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-0 z-0 h-[620px] overflow-hidden lg:hidden"
      style={{
        WebkitMaskImage: "linear-gradient(to bottom, #000 35%, transparent 100%)",
        maskImage: "linear-gradient(to bottom, #000 35%, transparent 100%)",
      }}
    >
      <div className="absolute -right-24 -top-28 h-[440px] w-[440px] opacity-[0.55] blur-[70px]">
        <div className="glow-blob absolute right-0 top-0 h-[260px] w-[260px] rounded-full bg-[#8A2BFF]" />
        <div className="glow-blob glow-blob-2 absolute right-24 top-32 h-[220px] w-[220px] rounded-full bg-[#2F7BFF]" />
        <div className="glow-blob glow-blob-3 absolute right-6 top-48 h-[200px] w-[200px] rounded-full bg-[#FF6A2D]" />
      </div>
    </div>
  );
}
