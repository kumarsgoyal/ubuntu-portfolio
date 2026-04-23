import React from 'react';
import $ from 'jquery';
import { useTheme } from '../../contexts/ThemeContext';

export function Settings(props) {
    const { theme, toggleTheme } = useTheme();
    const wallpapers = {
        "wall-1": "./images/wallpapers/wall-1.webp",
        "wall-2": "./images/wallpapers/wall-2.webp",
        "wall-3": "./images/wallpapers/wall-3.webp",
        "wall-4": "./images/wallpapers/wall-4.webp",
        "wall-5": "./images/wallpapers/wall-5.webp",
        "wall-6": "./images/wallpapers/wall-6.webp",
        "wall-7": "./images/wallpapers/wall-7.webp",
        "wall-8": "./images/wallpapers/wall-8.webp",
    };

    let changeBackgroundImage = (e) => {
        props.changeBackgroundImage($(e.target).data("path"));
    }

    return (
        <div className={"w-full flex-col flex-grow z-20 max-h-full overflow-y-auto windowMainScreen select-none bg-ub-cool-grey dark:bg-gray-900"}>
            {/* Theme Toggle Section */}
            <div className="border-b border-gray-900 dark:border-gray-700 p-6">
                <h2 className="text-white text-xl font-bold mb-4">Appearance</h2>
                <div className="flex items-center justify-between bg-gray-800 dark:bg-gray-950 p-4 rounded-lg">
                    <div className="flex items-center space-x-3">
                        <span className="text-2xl">{theme === 'dark' ? '🌙' : '☀️'}</span>
                        <div>
                            <p className="text-white font-semibold">Theme</p>
                            <p className="text-gray-400 text-sm">Switch between light and dark mode</p>
                        </div>
                    </div>
                    <button
                        onClick={toggleTheme}
                        className="px-4 py-2 rounded-lg bg-ub-orange hover:bg-orange-600 text-white font-semibold transition-colors"
                    >
                        {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    </button>
                </div>
            </div>

            {/* Wallpaper Section */}
            <div className="p-6">
                <h2 className="text-white text-xl font-bold mb-4">Wallpaper</h2>
                <div className=" md:w-2/5 w-2/3 h-1/3 m-auto my-4" style={{ backgroundImage: `url(${wallpapers[props.currBgImgName]})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center center" }}>
                </div>
            </div>
            <div className="flex flex-wrap justify-center items-center border-t border-gray-900">
                {
                    Object.keys(wallpapers).map((name, index) => {
                        return (
                            <div key={index} tabIndex="1" onFocus={changeBackgroundImage} data-path={name} className={((name === props.currBgImgName) ? " border-yellow-700 " : " border-transparent ") + " md:px-28 md:py-20 md:m-4 m-2 px-14 py-10 outline-none border-4 border-opacity-80"} style={{ backgroundImage: `url(${wallpapers[name]})`, backgroundSize: "cover", backgroundRepeat: "no-repeat", backgroundPosition: "center center" }}></div>
                        );
                    })
                }
            </div>
        </div>
    )
}

export default Settings


export const displaySettings = () => {
    return <Settings> </Settings>;
}
