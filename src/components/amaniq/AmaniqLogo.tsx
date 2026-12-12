export function AmaniqLogo({ className = "size-10" }: { className?: string }) {
  return (
    <span className={`logo-glow ${className}`} aria-hidden="true">
      <img src="/assets/amaniq-logo.png" alt="" />
    </span>
  );
}
