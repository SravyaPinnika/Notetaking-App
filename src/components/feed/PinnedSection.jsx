{/* <div className="bg-surface p-6 rounded-lg border border-surface-highest editorial-shadow relative">

  <div className="absolute left-0 top-0 w-1 h-full bg-primary"></div>

  <span className="text-[10px] font-bold bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full uppercase tracking-wider">
    High Priority
  </span>

  <h3 className="font-bold text-lg text-on-surface mt-2">
    {title}
  </h3>

  <p className="text-on-surface-variant text-sm">
    Important note content
  </p>
</div> */}

export default function PinnedCard({ title }) {
  return (
    <article className="bg-surface p-6 rounded-lg editorial-shadow relative border border-surface-highest">

      {/* Left strip */}
      <div className="absolute top-0 left-0 w-1 h-full bg-primary"></div>

      {/* Tag */}
      <div className="mb-4">
        <span className="text-[10px] font-bold bg-primary-container text-on-primary-container px-2 py-0.5 rounded-full uppercase tracking-wider">
          High Priority
        </span>
      </div>

      {/* Title */}
      <h3 className="font-bold text-lg mb-2 text-on-surface">
        {title}
      </h3>

      {/* Text */}
      <p className="text-on-surface-variant text-sm">
        Important pinned note content.
      </p>

      {/* Time */}
      <div className="mt-4 text-[10px] text-on-surface-variant/50">
        2 hours ago
      </div>
    </article>
  );
}