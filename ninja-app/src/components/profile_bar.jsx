import profile_img from '../assets/user_img.jpeg';

function ProfileBar() {
    return (
        <div className="w-full sm:w-1/4 md:w-[23%] p-4 h-screen bg-white rounded-2xl shadow-xl flex flex-col overflow-y-auto">

            <div className="flex justify-between items-center mb-3">
                <h4 className="font-semibold text-lg">Profile</h4>
                <i className="bi bi-x-lg text-green_grass cursor-pointer text-base hover:scale-105 transition-transform"></i>
            </div>


            <div className="relative w-full mb-5">
                <img
                    className="w-full h-[160px] rounded-2xl object-cover"
                    src={profile_img}
                    alt="Cover"
                />
                <p className="absolute left-5 bottom-4 text-white font-semibold text-lg drop-shadow">
                    Nitheesh Kumar E
                </p>
            </div>

            
            <div className="mb-4">
                <div className="flex justify-between items-center mb-1">
                    <p className=" font-medium">Information</p>
                    <i className="bi bi-chevron-compact-down text-green_grass text-lg"></i>
                </div>
                <p className="text-sm text-gray-400 mb-3">Battery is about to die</p>

                <div className="border-t border-green_grass pt-4 flex flex-col gap-5">
                    <div className="flex items-center gap-4">
                        <i className="bi bi-telephone text-xl text-green_grass"></i>
                        <div>
                            <p className="text-sm text-gray-800">1234567891</p>
                            <p className="text-xs text-gray-500">Phone</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <i className="bi bi-instagram text-xl text-green_grass"></i>
                        <div>
                            <p className="text-sm text-gray-800">ninja@125</p>
                            <p className="text-xs text-gray-500">Instagram</p>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <i className="bi bi-bell text-xl text-green_grass"></i>
                        <div>
                            <p className="text-sm text-gray-800">Notification</p>
                        </div>
                    </div>
                </div>
            </div>

          
            <div className="mb-4">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-green_grass font-medium">Images</p>
                    <i className="bi bi-chevron-compact-down text-green_grass text-lg"></i>
                </div>
                <div className="flex flex-wrap gap-2 justify-between">
                    {[1, 2, 3, 4].map((_, idx) => (
                        <img
                            key={idx}
                            className="w-[30%] h-[30%] object-cover rounded-md"
                            src={profile_img}
                            alt={`img-${idx}`}
                        />
                    ))}
                </div>
            </div>


            <div className="mb-2">
                <div className="flex justify-between items-center mb-2">
                    <p className="text-green_grass font-medium">Files</p>
                    <i className="bi bi-chevron-compact-down text-green_grass text-lg"></i>
                </div>
                <div className="flex flex-col gap-1 text-sm text-gray-700 pl-1">
                    <p className="hover:text-green_grass cursor-pointer">file_1</p>
                    <p className="hover:text-green_grass cursor-pointer">file_2</p>
                </div>
            </div>
        </div>
    );
}

export default ProfileBar;
