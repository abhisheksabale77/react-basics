
import Card from './components/Card'
import NavBar from './components/NavBar'

function App() {
  return (
    <div className='parent'>
      <Card user='Sarthak' age={18} />
      <Card user='Aditya' />
      <Card user='Rohit' />
    </div>
  )
}

export default App