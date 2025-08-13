import './App.css'
import { Home } from './pages/home'
import Chat from './pages/chat'
import Notes from './pages/notes'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'


function App() {

  return (
    <>
      <Router>
        <Routes>
          <Route path='/' element={<Home></Home>}></Route>
          <Route path='/chat' element={<Chat></Chat>}></Route>
          <Route path='/notes' element={<Notes></Notes>}></Route>
          <Route path='*' element={<h1>404: PAGE NOT FOUND</h1>}></Route>
        </Routes>
      </Router>
      {/* <Chat></Chat> */}
      {/* <Notes></Notes> */}
    </>
  )
}

export default App
