import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import MovieApp from "./MovieApp";
import "./App.css";

function App() {
    return ( <
        Router >
        <
        div className = "app" >
        <
        nav className = "navbar" >
        <
        h1 > My Movie < /h1> <
        div >
        <
        Link to = "/"
        style = {
            { textDecoration: "none" } } >
        <
        button > Home < /button> <
        /Link> <
        Link to = "/favorites"
        style = {
            { textDecoration: "none" } } >
        <
        button > Favorites < /button> <
        /Link> <
        /div> <
        /nav>

        <
        Routes >
        <
        Route path = "/"
        element = { < MovieApp / > }
        /> <
        Route path = "/favorites"
        element = { < MovieApp showFavorites / > }
        /> <
        /Routes> <
        /div> <
        /Router>
    );
}

export default App;