import type {UserType} from './types/UserType'

interface ExampleComponentProps {
    user: UserType;
}
const ExampleComponent = ({ user }: ExampleComponentProps) => {

    console.log(user.links)

//    const linkedin = user.links[0]
//     const github = user.links[1]
    //     const gmail = user.links[2]
    
    // const [linkedin , github , gmail] = user.links
    const { linkedin, github, gmail } = user.links;


  return (
    <div>
      <h1>{user.name}</h1>
          <p>{user.email}</p>
          <ul>
              <li > {linkedin}</li>
              <li > {github}</li>
              <li > {gmail}</li>
          </ul>
    </div>
  )
}

export default ExampleComponent