import { useState } from 'react'
import Language from './Language'

const initialLanguages = [
  { id: 1, name: 'JavaScript', likes: 0 },
  { id: 2, name: 'Python', likes: 0 },
  { id: 3, name: 'Java', likes: 0 },
]

function LanguageList() {
  const [languages, setLanguages] = useState(initialLanguages)

  function LikeLanguage(id) {
    const newLanguages = languages.map((language) => {
      if (language.id === id) {
        return { ...language, likes: language.likes + 1 }
      }

      return language
    })

    setLanguages(newLanguages)
  }

  function ResetLikes() {
    const resetLanguages = languages.map((language) => {
      return { ...language, likes: 0 }
    })

    setLanguages(resetLanguages)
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
            likes={language.likes}
            onLike={() => LikeLanguage(language.id)}
          />
        ))}
      </ul>
    </section>
  )
}

export default LanguageList
