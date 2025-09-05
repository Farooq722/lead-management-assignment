import { Dashboard } from "./pages/Dashboard"
import { Toaster } from "sonner";


function App() {

  return (
    <div className="max-w-6xl mx-auto bg-gray-100 min-h-screen">
      <Toaster position="top-right" richColors />
      <Dashboard />
    </div>
  )
}

export default App
