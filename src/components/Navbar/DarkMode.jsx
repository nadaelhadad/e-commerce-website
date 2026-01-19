import React from 'react'
import LightButton from "../../assets/website/light-mode-button.png"
import DarktButton from "../../assets/website/dark-mode-button.png"

const DarkMode = () => {
    const [them,setTheme] = React.useState(localStorage.getItem("theme")? localStorage.getItem("theme"):"light")
    
    const element = document.documentElement
    console.log(element)
    return (
        <div className='relative'>
            <img src={LightButton} alt='light mode' className='w-12 cursor-pointer drop-shadow[1px_1px_1px_rgba(1,777,0,0.9)] absolute right-0 z-10'></img>
            <img src={DarktButton} alt='dark mode' className='w-12 cursor-pointer drop-shadow[1px_1px_1px_rgba(1,777,0,0.9)]'></img>
        </div>
    )
}

export default DarkMode