import React from "react";
import { useState } from "react";
import './navbar.css';
import { AnimatePresence, motion } from "framer-motion";
import { Link } from "react-router-dom";



export function Navbar() {
    const [expandMenu, setexpandMenu] = useState(false);

    function handleNav() {
        setexpandMenu(!expandMenu);
    }

    const width = window.innerWidth;
    const breakpoint = 720;
    console.log(width);
    if (width >= 720) {
        return (
            <div>
                <nav className="navbar">
                    <img src="src\assets\Binary Logo.png" alt="logo" className="navbar-logo"></img>
                    {/* <h1 className="title"> Binary Notes</h1> */}
                    {/* <label>Search your notes: </label>
                    <input type="search" className="input"></input> */}
                    <div className="navbar-links">
                        <p className="link">Binary Notes</p>
                        <p className="link">Discover</p>
                        <Link to={'/notes'}>
                            <p className="link">Notes</p>
                        </Link>
                        <Link to='/chat'>
                            <p className="link">Chat</p>
                        </Link>
                        <p className="link">Binary Docs</p>
                        <p className="link">Downloads</p>
                        <p className="link"> Contact</p>
                    </div>
                </nav>
            </div>
        );
    }
    else {
        return (
            <div>
                <nav className="navbar">
                    {/* <h1 className="title"> Binary Notes</h1> */}
                    {/* <label>Search your notes: </label>
                    <input type="search" className="input"></input> */}

                    <div className="navbar-links">
                        {!expandMenu &&
                            <div className="dropdown">
                                <p className="link" onClick={handleNav}> ||| </p>
                            </div>

                        }
                        {expandMenu &&
                            <AnimatePresence>
                                <motion.div className="dropdown-content"
                                    initial={{ opacity: 0, y: -100 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: 100 }}
                                    transition={{ type: 'string', duration: 0.2 }}
                                >
                                    <p className="link" onClick={handleNav}> X </p>
                                    <p className="link">Binary Notes</p>
                                    <p className="link">Discover</p>
                                    <Link to={'/notes'}>
                                        <p className="link">Notes</p>
                                    </Link>
                                    <Link to='/chat'>
                                        <p className="link">Chat</p>
                                    </Link>
                                    <p className="link">Binary Docs</p>
                                    <p className="link">Downloads</p>
                                    <p className="link"> Contact</p>
                                </motion.div>
                            </AnimatePresence>
                        }

                    </div>
                </nav>
            </div>
        );
    }
}

export default Navbar;