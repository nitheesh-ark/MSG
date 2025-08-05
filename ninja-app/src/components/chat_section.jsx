import user_img from "../assets/user_img.jpeg";
import { useEffect } from "react";

const fake_data = 
    [
        {name : "nitheesh", sent: "message_ send by me nitheeh kuamr ", receive : "mesage send by you"},
        {name : "sha x 110", sent: "message_ send by 110", receive : "message_resived from 110"},
        {name : "sangether", sent: "message_ send by sangether", receive : "mesage send by you"},
        {name : "rossith", sent: "message_ send by rossith", receive : "mesage send by you"}

    ]  



function Chatsection({selectedUser}) {

    const clicked_user = fake_data.find((u) => selectedUser === u.name );


    useEffect(() => {
        const user_message = document.getElementById("ins");
        const main_section = document.querySelector(".main_section");
        const times =  "time"

        if (user_message) {
            user_message.addEventListener("keypress", function (event) {
                if (event.key === "Enter") {
                    event.preventDefault();
                    const message = user_message.value.trim();
                    if (message) {
                        main_section.innerHTML += `<div class="max-w-[70%] flex gap-3 bg-green_grass text-white rounded-2xl px-5 py-3 self-end shadow-md">
  <p class="text-base leading-relaxed break-words">
    ${message}
  </p>
  <span class="self-end text-[11px] text-white/70">
    10:11
  </span>
</div>

`
                        user_message.value = "";
                    }
                    main_section.scrollTop = main_section.scrollHeight; 

                }
            });
        }
    }, []);

    return (
        <div className="flex flex-col h-full sm:w-[60%] border-r border-green_grass bg-white">
       
            <nav className="flex items-center px-4 py-2 shadow-sm border-b border-green_grass justify-between">
                <div>
                 <div className="flex items-center gap-2">
                    <img
                        className="w-8 h-8 rounded-full object-cover ring-1 ring-green_grass"
                        src={user_img}
                        alt="User"
                    />
                <div className="flex flex-col">
                    <p className="text-sm font-medium leading-none">{clicked_user.name}</p>
                    <span className="text-xs text-green_grass/70">● online</span>
                </div>
                </div>
                </div>
                <div className="flex gap-6" >
                <i class="bi bi-search text-xl"></i>
                
                <i class="bi bi-three-dots-vertical text-xl"></i>
                </div>
            </nav>

            <div className="main_section flex-1 overflow-y-auto p-4 flex flex-col gap-4 scrollbar-thin scrollbar-thumb-green_grass/40 scrollbar-track-transparent">
                
               
                <div className="max-w-[80%] self-start bg-green_grass/10 text-green_grass rounded-2xl px-4 py-2 pb-5 shadow-md relative">
                <p className="text-base leading-relaxed break-words pr-10">
                    {clicked_user.sent}
                </p>
                <span className="absolute bottom-1 right-4 text-[11px] text-green_grass/70">
                    10:11
                </span>
                </div>
                

                <div className="max-w-[80%] self-end bg-green_grass text-white rounded-2xl px-4 py-2 pb-5 shadow-md relative">
                <p className="text-base leading-relaxed break-words pr-10">
                    {clicked_user.sent}
                </p>
                <span className="absolute bottom-1 right-4 text-[11px] text-white/70">
                    10:11
                </span>
                </div>


            </div>

            {/* Input Section */}
            <div className="border-t border-green_grass bg-white px-4 py-3">
                <input
                    id="ins"
                    className="w-full px-4 py-2 rounded-full border border-green_grass/40 text-green_grass placeholder-green_grass/40 focus:outline-none focus:ring-2 focus:ring-green_grass/40 shadow-sm transition"
                    type="text"
                    placeholder="type a message"
                />
            </div>
        </div>
    );
}

export default Chatsection;
