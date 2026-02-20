import { BrowserRouter, Routes, Route } from "react-router-dom"

import Home from "./pages/Home"
import Info from "./pages/Info"
import Stream from "./pages/Stream"

export default function App(){

return(

<BrowserRouter>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/info/:id" element={<Info/>}/>
<Route path="/stream/:id/:ep" element={<Stream/>}/>

</Routes>

</BrowserRouter>

)

}
