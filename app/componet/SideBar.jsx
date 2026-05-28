
import Image from "next/image";
import Link from "next/link";
import SidebarProfile from "./SidebarProfile";

function SideBar(){
    const navItems  =[
        {
            title : "Dashboard",
            icon : "/sidebar-icons/Dashboard.png"
        },
        {   title : "Organization",
            icon :"/sidebar-icons/Organization.png"
        },
        {
            title :"User Management",
            icon : "/sidebar-icons/User.png"
        },
        {
            title : "Services",
            icon : "/sidebar-icons/service.png",
            downIcon : "/sidebar-icons/Down.svg"
        },
        {   title : "Consultation",
            icon :"/sidebar-icons/Consultation.png"
        },
        {
            title :"Lab test Booking",
            icon : "/sidebar-icons/Labtest.png"
        },
        {
            title : "Medicine Orders",
            icon :"/sidebar-icons/Medicine.png"
        },
        {
            title:"Ambulance booking",
            icon :"/sidebar-icons/Ambulance.png"
        },
        {
            title :"Vendor & Partners",
            icon : '/sidebar-icons/Vendor.png'
        },
        {
            title :"Report",
            icon : '/sidebar-icons/Report.png'
        },
        {
            title : 'User Access',
            icon : 'sidebar-icons/Useraccess.png'
        },
        {
            title : 'Setting',
            icon : "sidebar-icons/Setting.png"
        }
    ]
    return (
        <div className="min-w-65 max-w-auto h-screen bg-white text-black border-l border-[#ededed] relative">
            <div className="logo flex justify-center items-center border-[#ededed] border-b py-2 px-4 min-h-16.5">
                <Image
                src={"/logo.svg"}
                width={70}
                height={50}
                alt="Logo"
               

                 />
            </div>
            <div className="sidebar-menu p-4 flex flex-col gap-1 border-b border-[#ededed]">
                {navItems.map((item , idx) => (
                    <Link href={"#"} key={idx} className="flex gap-2 items-center px-2 py-1 rounded-sm hover:bg-[#efefef] transition-all duration-500">
                        <img src={item.icon} alt={item.title} className="w-5 h-5" />
                        <p className="flex justify-between items-center w-full text-(--heading-color)">{item.title} {item.downIcon && <img src={item.downIcon} alt="down-arrow"/>}</p>
                    </Link>
                ))}

            </div>
           
             <SidebarProfile />
         
        </div>
    )
}



export default SideBar;