import { TiThSmallOutline } from "react-icons/ti";
import { MdFreeBreakfast } from "react-icons/md";
import { FaPizzaSlice } from "react-icons/fa";
import { MdFoodBank } from "react-icons/md";
import { CiBowlNoodles } from "react-icons/ci";
import { FaHamburger } from "react-icons/fa";
import { TbSoupFilled } from "react-icons/tb"


export const categories =[
    {
        id:1,
        name:"ALL",
        image:<TiThSmallOutline className="w-[60px] h-[60px] text-green-600" />
    },
    {
        id:2,
        name:"Breakfast",
        image:<MdFreeBreakfast className="w-[60px] h-[60px] text-green-600" />
    },
    {
        id:3,
        name:"Pizza",
        image:<FaPizzaSlice className="w-[60px] h-[60px] text-green-600" />
    },
    {
        id:4,
        name:"Maincourse",
        image:<MdFoodBank className="w-[60px] h-[60px] text-green-600"/>
    },
    {
        id:5,
        name:"Pasta",
        image:<CiBowlNoodles className="w-[60px] h-[60px] text-green-600" />
    },
    {
        id:6,
        name:"Burger",
        image:<FaHamburger className="w-[60px] h-[60px] text-green-600" />
    },
    {
        id:7,
        name:"Soups",
        image:<TbSoupFilled className="w-[60px] h-[60px] text-green-600"/>
    },
]

