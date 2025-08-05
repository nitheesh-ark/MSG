import user_img from '../assets/user_img.jpeg';

function User_bar({ name = "user_name", onclicks }) {
    // Truncate long names
    if (name.length > 11) {
        name = name.slice(0, 9) + "...";
    }

    return (
        <div
            className="h-14 user_bar flex items-center justify-between gap-3 px-2 py-1 rounded-xl cursor-pointer hover:bg-green_grass/10 transition-all"
            onClick={() => onclicks(name)}
        >
            <div className="flex items-center gap-2 overflow-hidden">
                <div className="flex-shrink-0">
                    <img
                        className="w-9 h-9 rounded-full object-cover"
                        src={user_img}
                        alt="User"
                    />
                </div>

                <div className="flex flex-col overflow-hidden items-center">
                    <p className="text-sm font-medium truncate text-gray-800">{name}</p>
                    <span className="text-xs text-gray-500 truncate">few lines....</span>
                </div>
            </div>

            <time
                dateTime=""
                className="text-xs text-gray-400 whitespace-nowrap pl-2"
            >
                2:30 PM
            </time>
        </div>
    );
}

export default User_bar;
