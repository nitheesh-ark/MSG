import '../style_sheets/side_bar.css';

import Common_user from './side_bar_comp/common_user.jsx'
import Call from './side_bar_comp/calls.jsx'
import Groups from './side_bar_comp/groups.jsx'
import Setting from './side_bar_comp/setting.jsx'

import { useState } from 'react';


function Side_bar({set_selectedUser}) {

    const [side_nav, set_side_nav] = useState('Common_user')
    const [activeTab, setActiveTab] = useState('Common_user');
    const [seach_user, set_search_user] = useState('')

    

    return (
        <div className="side_bar h-full w-full sm:w-1/4 md:w-[25%] flex flex-col border-r border-green_grass bg-white">
 
            <div className="border-b border-green_grass px-4 py-3 rounded-3xl">
                <h4 className="text-lg font-semibold text-green_grass ">Messenger</h4>
                <input
                    type="text"
                    placeholder="Search users..."
                    className="mt-3 w-full px-3 py-2 border border-green_grass/30 text-sm rounded-full placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-green_grass/30 transition"
                    onChange={(e) => set_search_user(e.target.value)}
                />
                
            
                <div className="flex justify-between mt-5 text-green_grass text-sm">
                    
                        <i
                            className={`text-xl bi bi-person cursor-pointer border-b-2 ${
                                activeTab === 'Common_user' ? 'border-green_grass' : 'border-transparent'
                            } hover:border-green_grass`}
                            onClick={() => {
                                set_side_nav('Common_user');
                                setActiveTab('Common_user');
                            }}
                        ></i>

                        <i
                            className={`text-xl bi bi-collection cursor-pointer border-b-2 ${
                                activeTab === 'groups' ? 'border-green_grass' : 'border-transparent'
                            } hover:border-green_grass`}
                            onClick={() => {
                                set_side_nav('groups');
                                setActiveTab('groups');
                            }}
                        ></i>

                        <i
                            className={`text-xl bi bi-telephone cursor-pointer border-b-2 ${
                                activeTab === 'call' ? 'border-green_grass' : 'border-transparent'
                            } hover:border-green_grass`}
                            onClick={() => {
                                set_side_nav('call');
                                setActiveTab('call');
                            }}
                        ></i>

                        <i
                            className={`text-xl bi bi-pencil-square cursor-pointer border-b-2 ${
                                activeTab === 'setting' ? 'border-green_grass' : 'border-transparent'
                            } hover:border-green_grass`}
                            onClick={() => {
                                set_side_nav('setting');
                                setActiveTab('setting');
                            }}>                     
                        </i>


                </div>
            </div>


            <div className="side_contents mt-2 flex-1 overflow-y-auto px-3 py-2 scrollbar-thin scrollbar-thumb-green_grass/40  scrollbar-track-transparent space-y-2">
                {side_nav === 'Common_user' && <Common_user set_sections = {set_selectedUser}/>}
                {side_nav === 'groups' && <Groups/>}
                {side_nav === 'call' && <Call/>}
                {side_nav === 'setting' && <Setting/>}
            </div>
            
            
        </div>
        
    );
}



export default Side_bar;
