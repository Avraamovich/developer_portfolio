import { AppLayout } from "./components/AppLayout/AppLayout"



function App() {

  const navigationSidebar = [
    {name: "Overview"},
    {name: "About Me"},
    {name: "Tech Stack"},
    {name: "Projects"},
    {name: "Services"},
    {name: "Testimonials"},
    {name: "Future Goals"},
    {name: "Contact"},
  ]
  
  return (
    <>
      <AppLayout />
    </>
  )
}

export default App
