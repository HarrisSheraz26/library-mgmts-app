import { menuItems } from '@/utils/constant'
import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

const Navigation = () => {
    const [currentIndex, setCurrentIndex] = useState(-1);
    const {pathname} = useLocation();
    const navigate = useNavigate();
    console.log({pathname});

    const handleClick = ({ index, path}) => {
        setCurrentIndex(index);
        navigate(path);
    };

  return (
    <ul className='p-2'>
        {menuItems.map(({ title, path }, index) => (
            <li key={title}
            className={`my-2 p-2 rounded-md cursor-pointer hover:bg-[#0EA5E9] hover:text-white ${
                currentIndex === index || pathname === path ? "bg-[#0EA5E9] text-white" : ""
                }`} onClick={() => handleClick({index, path})}>
                <Link to={path}>{title}</Link>
            </li>
        ))}
    </ul>
  )
}

export default Navigation