import React from 'react';

// Added className to the destructuring
function Dropdown({title, options, func, className}) {
return (
    // We use a template string `` to combine the base styles with the dynamic className
<div className={` select  bg-zinc-800 text-white p-2 rounded-md w-[150px] z-[100] border border-zinc-600 ${className}`}>
<select 
      className='bg-transparent outline-none w-full cursor-pointer' 
      defaultValue='0' 
      name='format' 
      id='format' 
      onChange={func}
    >
 <option value='0' disabled >{title}</option>
 {options.map((option, index) => (
 <option className='bg-zinc-800' key={index} value={option.toLowerCase()}>
                {option}
            </option>
))}
 </select>
</div>
 )}
export default Dropdown;