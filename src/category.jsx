import { TiThSmallOutline } from "react-icons/ti";
import { MdOutlineFreeBreakfast } from "react-icons/md";
import { TbSoup } from "react-icons/tb";
import { CiBowlNoodles } from "react-icons/ci";
import { MdOutlineRestaurant } from "react-icons/md";
import { GiFullPizza } from "react-icons/gi";
import { GiHamburger } from "react-icons/gi";

const categories=[
    {
        id:1,
        name:"All",
        image:<TiThSmallOutline className="text-green-500 h-[60px] w-[60px]"/>
    },
    {
        id:2,
        name:"Breakfast",
        image:<MdOutlineFreeBreakfast className="text-green-500 h-[60px] w-[60px]"/>
    },
    {
        id:3,
        name:"Soups",
        image:<TbSoup className="text-green-500 h-[60px] w-[60px]"/>
    },
    {
        id:4,
        name:"Pasta",
        image:<CiBowlNoodles className="text-green-500 h-[60px] w-[60px]" />
    },
    {
        id:5,
        name:"Main_course",
        image:<MdOutlineRestaurant className="text-green-500 h-[60px] w-[60px]"/>
    },
    {
        id:6,
        name:"Pizza",
        image:<GiFullPizza className="text-green-500 h-[60px] w-[60px]"/>
    },
    {
        id:7,
        name:"Burger",
        image:<GiHamburger className="text-green-500 h-[60px] w-[60px]"/>
    },
];
export default categories;