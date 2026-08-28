const Hello = (props) => {
  console.log("hello", props)
  return (
    <div>
      <p>Hello {props.name}. You are {props.age} years old</p>
    </div>
  )
}

const App = () => {
  const now = new Date()
  const a = 10
  const b = 20
  console.log(now, a+b)

  const age = 22
  return (
    <div>
      <h1>Greetings!</h1>
      <Hello name="Jari" age={age} />
    </div>
  )
}

export default App