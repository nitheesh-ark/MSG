import User_bar from "../users_bars"




function Common_user({set_sections}){
    const fake_datas = [{name: "nitheesh"},{name:"sha x 110"},{name:"sangether"},{name:"rossith"}]

    return(
        <>
        {fake_datas.map((users, indx)=>{return(<User_bar key = {indx} name={users.name} onclicks={set_sections} />);})}
        </>
    )
}
export default Common_user