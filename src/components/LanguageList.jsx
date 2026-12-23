import { useCounter } from '../hooks/useCounter'
import Language from './Language'

function LanguageList() {
  const javascript = useCounter()
  const python = useCounter()
  const java = useCounter()

  const languages = [
    { id: 1, name: 'JavaScript', counter: javascript },
    { id: 2, name: 'Python', counter: python },
    { id: 3, name: 'Java', counter: java },
  ]

  function ResetLikes() {
    javascript.reset()
    python.reset()
    java.reset()
  }

  return (
    <section>
      <h2>Languages</h2>
      <button type="button" onClick={ResetLikes}>
        Reset de likes
      </button>
      <ul>
        {languages.map((language) => (
          <Language
            key={language.id}
            name={language.name}
            likes={language.counter.count}
            onLike={language.counter.sum}
          />
        ))}
      </ul>
    </section>
  )
}

export default LanguageList
