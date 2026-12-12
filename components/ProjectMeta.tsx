type ProjectLink = {
  label: string;
  // Leave empty until the page exists; the link then shows as "coming soon"
  href?: string;
};

type ProjectMetaProps = {
  course: string;
  team: string[];
  role: string;
  links: ProjectLink[];
  genre: string[];
  themes: string[];
};

const mono = { fontFamily: "var(--font-jetbrains)" };

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[7rem_1fr] md:grid-cols-[9rem_1fr] gap-4 py-3 border-b border-black/10">
      <dt className="text-xs md:text-sm uppercase tracking-[0.15em] text-black/45 pt-[2px]" style={mono}>
        {label}
      </dt>
      <dd className="text-sm md:text-base text-black/80">{children}</dd>
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <span className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <span key={tag} className="px-3 py-1 rounded-full border border-black/20 text-xs md:text-sm" style={mono}>
          {tag}
        </span>
      ))}
    </span>
  );
}

export default function ProjectMeta({ course, team, role, links, genre, themes }: ProjectMetaProps) {
  return (
    <dl className="max-w-2xl border-t border-black/10" style={{ fontFamily: "var(--font-serif)" }}>
      <Row label="Course">{course}</Row>
      <Row label="Team">{team.join(" · ")}</Row>
      <Row label="My role">{role}</Row>
      <Row label="Play & code">
        <span className="flex flex-wrap gap-x-6 gap-y-2" style={mono}>
          {links.map(({ label, href }) =>
            href ? (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-4 hover:opacity-60 transition-opacity"
              >
                {label} →
              </a>
            ) : (
              <span key={label} className="text-black/40">
                {label} (coming soon)
              </span>
            )
          )}
        </span>
      </Row>
      <Row label="Genre">
        <Tags tags={genre} />
      </Row>
      <Row label="Themes">
        <Tags tags={themes} />
      </Row>
    </dl>
  );
}
