// import React from 'react'
// import Home from './components/Home'
// import Result from './components/Result'
// import { BrowserRouter,Routes,Route,NavLink } from 'react-router-dom'
// function App() {
//   return (
//     <BrowserRouter>
//       <nav>
//         <NavLink to="/" >Home</NavLink>
//       </nav>
//        <Routes>
//          <Route path="/" element={<Home/>}/>
//          <Route path="/result/:regno" element={<Result/>}/>
//        </Routes>
//     </BrowserRouter>
//   )
// }

// export default App

import React from 'react'
import Counter from './Redux/Counter'

function App() {
  return (
    <>
      <Counter/>
    </>
  )
}

export default App
