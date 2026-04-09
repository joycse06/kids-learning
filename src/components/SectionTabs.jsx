const SECTION_LABELS = {
  math: 'Math x Game',
  english: 'English',
  science: 'Science',
  stem: 'STEM',
  coloring: 'Color Lab',
}

function SectionTabs({ activeSection, onChange }) {
  return (
    <nav className="section-tabs" aria-label="Learning sections">
      {Object.entries(SECTION_LABELS).map(([id, label]) => (
        <button
          key={id}
          type="button"
          className={activeSection === id ? 'tab-button active' : 'tab-button'}
          onClick={() => onChange(id)}
        >
          {label}
        </button>
      ))}
    </nav>
  )
}

export default SectionTabs
