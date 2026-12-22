function Language({ name, likes, onLike }) {
  return (
    <li>
      <span>
        {name}: {likes} likes
      </span>
      <button type="button" onClick={onLike}>
        +1
      </button>
    </li>
  )
}

export default Language