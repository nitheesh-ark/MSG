import user_img from '../../assets/user_img.jpeg'

function Call_fun(prop){
    return(
        <div className='p-2 hover:bg-green_grass/10 rounded-xl'>
             <div className="flex items-center gap-2 overflow-hidden justify-between">
                        <div className='flex gap-3 '>
                            <div className="flex-shrink-0">
                                <img
                                    className="w-9 h-9 rounded-full object-cover"
                                    src={user_img}
                                    alt="User"
                                />
                            </div>
                
                
                            <div className="flex flex-col overflow-hidden i ">
                                <p className="text-sm font-medium truncate text-gray-800">{prop.name}</p>
                                <div className='flex'>
                                    <i class=" text-sm bi bi-arrow-up-right "></i>
                                    <time dateTime="" className="text-xs text-gray-400 whitespace-nowrap pl-2"> 2:30 PM </time>
                                </div>
                                
                            </div>
                        </div>
                        <i class="bi bi-telephone cursor-pointer"></i>
                </div>
            
        </div>
    )
}

function Call(){
    const fake_datas = [
    {name: "nitheesh"},{name:"sha x 110"},{name:"sangether"},{name:"rossith"}]
    const req_datas = fake_datas.map((elements, ind) => <Call_fun name = {elements.name} key = {ind}/>)

    return(
        <>
        {req_datas}
        </>
    );

}
export default Call