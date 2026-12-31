import { useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { technologies } from '../data/technologies'
import '../styles/TechnologyPage.css'

function TechnologyPage() {
  const { technologyId, topicId } = useParams()
  const [searchParams] = useSearchParams()
  const [menuOpen, setMenuOpen] = useState(false)
  const technology = technologies.find((item) => item.id === technologyId)
  const topic = technology?.topics.find((item) => item.id === (topicId || technology.defaultTopicId || technology.topics[0].id))

  if (!technology || !topic) {
    return (
      <main className="technology-not-found">
        <h1>Topic not found</h1>
        <p>We couldn&apos;t find that technology or topic.</p>
        <Link to="/">Back to technologies</Link>
      </main>
    )
  }

  const requestedGroup = searchParams.get('guide')
  const activeGroup = technology.groups?.find((group) => group.id === requestedGroup && group.topicIds.includes(topic.id))
    || technology.groups?.find((group) => group.topicIds.includes(topic.id))
  const visibleTopics = activeGroup
    ? activeGroup.topicIds.map((id) => technology.topics.find((item) => item.id === id)).filter(Boolean)
    : technology.topics
  const topicIndex = visibleTopics.indexOf(topic)
  const nextTopic = visibleTopics[topicIndex + 1]
  const topicUrl = (id) => `/technologies/${technology.id}/${id}${activeGroup ? `?guide=${activeGroup.id}` : ''}`

  return (
    <div className="technology-page">
      <header className="technology-header">
        <div className="technology-header-navigation">
          <Link to="/" className="technology-home">← All technologies</Link>
          {technology.groups && (
            <nav className="technology-groups" aria-label="Hosting providers">
              {technology.groups.map((group) => (
                <Link
                  key={group.id}
                  to={`/technologies/${technology.id}/${group.topicIds[0]}`}
                  className={`technology-group-link ${activeGroup?.id === group.id ? 'is-active' : ''}`}
                  aria-current={activeGroup?.id === group.id ? 'page' : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {group.label}
                </Link>
              ))}
            </nav>
          )}
        </div>
        <span className="technology-brand">my-tech</span>
      </header>

      <div className="technology-layout">
        <aside className="technology-sidebar">
          <div className="technology-sidebar-heading">
            <span className="technology-icon" aria-hidden="true">{technology.icon}</span>
            <div>
              <span className="technology-label">Learning path</span>
              <h1>{technology.name}</h1>
            </div>
          </div>
          <button
            type="button"
            className="technology-menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="technology-topics"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? 'Hide topics' : 'Show topics'}
          </button>
          <nav
            id="technology-topics"
            className={`technology-topics ${menuOpen ? 'is-open' : ''}`}
            aria-label={`${technology.name} topics`}
            tabIndex={0}
          >
            <p className="technology-nav-title">Topics</p>
            {visibleTopics.map((item, index) => (
              <Link
                key={item.id}
                to={topicUrl(item.id)}
                className={`technology-topic-link ${item.id === topic.id ? 'is-active' : ''}`}
                aria-current={item.id === topic.id ? 'page' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                <span className="technology-topic-number">{String(index + 1).padStart(2, '0')}</span>
                {item.title}
              </Link>
            ))}
          </nav>
        </aside>

        <main className="technology-content">
          <p className="technology-breadcrumb">{technology.name} / {topic.title}</p>
          <article className="technology-article">
            <p className="technology-label">Topic {topicIndex + 1} of {visibleTopics.length}</p>
            <h2>{topic.title}</h2>
            <p className="technology-description">{topic.content}</p>
            {topic.sections?.map((section) => (
              <section className="technology-guide" key={section.title}>
                <h3>{section.title}</h3>
                <ol>
                  {section.steps.map((step) => <li key={step}>{step}</li>)}
                </ol>
                {section.code && <pre><code>{section.code}</code></pre>}
              </section>
            ))}
            {topic.example && (
              <section className="technology-example" aria-label="Code example">
                <h3>Example</h3>
                <p>{technology.exampleInstructions || 'Try this as your React app component:'}</p>
                <pre><code>{topic.example}</code></pre>
              </section>
            )}
            <div className="technology-resource">
              <h3>Keep learning</h3>
              <p>{technology.resourceLabel ? 'See the provider documentation for current details.' : `Explore the official ${technology.name} documentation for examples and more detail.`}</p>
              <a href={topic.docsUrl || technology.docsUrl} target="_blank" rel="noreferrer">{technology.resourceLabel || 'Read the documentation ↗'}</a>
            </div>
            {nextTopic && (
              <Link className="technology-next" to={topicUrl(nextTopic.id)}>
                Next: {nextTopic.title} →
              </Link>
            )}
          </article>
        </main>
      </div>
    </div>
  )
}

export default TechnologyPage
