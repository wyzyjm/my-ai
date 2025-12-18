
import { Suspense } from "react"
import { useRoutes } from "react-router-dom"
import { routes } from "@/router"
function App() {
  const routing = useRoutes(routes)
  return (
    <>
      <div>123</div>

      <Suspense fallback={<div>Loading...</div>}>
        {routing}
      </Suspense>
    </>
  )
}

export default App
