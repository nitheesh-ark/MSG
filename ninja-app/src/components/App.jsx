import '../style_sheets/App.css'
import Side_bar from './side_bar.jsx'
import Chatsection from './chat_section.jsx'
import ProfileBar from './profile_bar.jsx'
import { useState } from 'react'


function App() {

  const [user_chat_section, set_user_chat_section] = useState('nitheesh')

  return(
    <div className='main_app flex w-full'>
    <Side_bar set_selectedUser ={set_user_chat_section} />
    {console.log(user_chat_section)}
    <Chatsection selectedUser = {user_chat_section}/>

    <ProfileBar selectedUser={user_chat_section} />
    </div>
  )
}

export default App