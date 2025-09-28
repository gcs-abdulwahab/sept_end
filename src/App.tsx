import './App.css'
import ExampleComponent from './ExampleComponent'
import type {UserType} from './types/UserType'

function App() {

  const user: UserType = {
    id: 1,
    name: "John Doe",
    email: "abc@gmail.com",
    // links: ["http://linkedin.com/in/johndoe", "http://github.com/johndoe", "http://twitter.com/johndoe"]
    links: {
      linkedin: "http://linkedin.com/in/johndoe",
      github: "http://github.com/johndoe",
      gmail: "http://twitter.com/johndoe"
    }
  }

  return (
    <>
      <ExampleComponent user={user} />
    </>
  )
}

export default App
