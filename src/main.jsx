import { StrictMode } from 'react'

import { createRoot } from 'react-dom/client'

import './index.css'

import React from 'react'

import App from './App.jsx'

import Trending from './Trending.jsx'

import { Route } from 'react-router-dom'

import { Routes } from 'react-router-dom'

import Popular from './Popular.jsx'

import Movie from './Movie.jsx'

import Tvshow from './Tvshow.jsx'

import People from './People.jsx'

import { Provider } from 'react-redux'

import { store } from './parts/store.jsx'

import Detailsmovie from './Detailsmovie.jsx'

import Detailstv from './Detailstv.jsx'



import { BrowserRouter } from 'react-router-dom'

import Trailer from './parts/Trailer.jsx'
import PeopleDetails from './PeopleDetails.jsx'
import About from './parts/About.jsx'
import ContactUs from './parts/ContactUs.jsx'


createRoot(document.getElementById('root')).render(

   <Provider store={store}>

  <BrowserRouter>
    <Routes>
    <Route path='/' element={<App/>}/>
    <Route path='/trending' element={<Trending />} />
    <Route path='/popular' element={<Popular />} />
    <Route path='/movie' element={<Movie />} />
    <Route path='/tv' element={<Tvshow />} />
    <Route path='/people' element={<People />} />
<Route path='/about' element={<About />} />
   
    <Route path='/trending/details/:id' element={<Detailsmovie />}>
        <Route path='trailer' element={<Trailer />} />
    </Route>
    
    <Route path='/popular/details/:id' element={<Detailsmovie />}>
        <Route path='trailer' element={<Trailer />} />
    </Route>

    <Route path='/movie/details/:id' element={<Detailsmovie />}>
    <Route path='trailer' element={<Trailer />} />
    </Route>

    <Route path='/tv/details/:id' element={<Detailstv />}>
        <Route path='trailer' element={<Trailer />} />
    </Route>
    
    <Route path='/person/details/:id' element={<PeopleDetails/>}></Route>
    <Route path='/ContactUs' element={<ContactUs/>}></Route>
   


</Routes>
  </BrowserRouter>

  </Provider>

  )