import React from "react";
import { Link } from "react-router-dom";

const Navigation = () => {
    return (
        <nav>
            <Link to='/'>Home</Link>
            <link to='/profile'>Profile</link>
            <link to='/contact'>Contact</link>
        </nav>
    )
}