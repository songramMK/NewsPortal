import React from 'react'

import { BrowserRouter as Routers , Routes , Route } from "react-router";
import SignInForms from './auth/forms/SignInForms';
import SignUpForms from './auth/forms/SignUpForms';
import Home from './pages/Home';
import About from './pages/About';
import Dashboard from './pages/Dashboard';
import NewsArticle from './pages/NewsArticle';
import Header from './component/shared/Header';


const App = () => {
  return (
    <Routers>
      <Header></Header>
      <Routes>
        <Route path="/sign-in" element={<SignInForms></SignInForms>}></Route>
        <Route path="/sign-up" element={<SignUpForms></SignUpForms>}></Route>
        <Route path="/" element={<Home></Home>}></Route>
        <Route path="/about" element={<About></About>}></Route>
        <Route path="/dashboard" element={<Dashboard></Dashboard>}></Route>
        <Route path="/news" element={<NewsArticle></NewsArticle>}></Route>
      </Routes>
    </Routers>
  );
}

export default App