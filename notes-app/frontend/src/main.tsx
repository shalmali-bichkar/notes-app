import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Provider} from 'react-redux'
import {store} from './app/store'
import './index.css'
import App from './App.tsx'
import { Layout } from './Layout.tsx'
import Editor from './components/Editor.tsx'
import {Route, RouterProvider, createBrowserRouter, createRoutesFromElements} from 'react-router-dom'

const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path = "/" element = {<Layout/>}>
      <Route path = '' element ={<App/>}/>
      <Route path = 'editor/:id' element ={<Editor/>}/>
      
    </Route>
  )
)
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store=  {store}>
      <RouterProvider router = {router}/>
    {/* <App /> */}
    </Provider>
    
  </StrictMode>,
)
