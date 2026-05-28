import { Mail, Phone, CalendarDays, Eye, SquarePen, Crown } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"


export default function UserCard({userData}) {
  console.log("current user id", userData._id);
  
  return (
    <div className="border border-[#0000001A] flex items-center justify-between p-6 rounded-[12px]">
      <div className="userprofile flex items-center gap-4">
        <div className="rounded-full bg-[#155DFC] w-12 h-12 flex justify-center items-center text-white p-4"> EL</div>
        <div className="user-info flex flex-col items-start gap-2">
          <h6>{userData.fullName}</h6>
          <div className="status flex gap-2">
            <span className="text-[12px] text-[#1E2939] bg-[#F3F4F6] px-3 py-1 rounded-xl">Patient</span>
            <span className="text-[12px] text-[#016630] bg-[#DCFCE7] px-3 py-1 rounded-xl">{userData.status}</span>
          </div>
          <div className="user-type">
            <p className="border border-[#0000001A] py-1 px-3 rounded-full text-[12px] text-[#4A5565]">{userData.userType}</p>
          </div>
        </div>
      </div>


      <div className="contact-details">
        <p className="flex items-center gap-2 text-[#4A5565]"><Mail className="w-4 h-4 " />  {userData.email} </p>
        <p className="flex items-center gap-2 text-[#4A5565]"><Phone className="w-4 h-4" />  {userData.phoneNumber}</p>
      </div>

      <div className="joined-date">
        <p className="text-[#6A7282] flex items-center gap-2"><CalendarDays className="w-4 h-4" /> Joined</p>
        <p>{userData.joinedDate}</p>
        <p className="text-[#4A5565]">Last: 2026-03-21</p>
      </div>

      <div className="appointment">
        <p className="text-(--text-color) text-[14px]">Appointments</p>
        <span className="text-[#155DFC] text-2xl">{userData.totalBookingAndAppointments}</span>
      </div>

      <div className="view-and-edit flex items-center gap-4">
        <div className="flex cursor-pointer items-center gap-2 px-2 py-1.5 bg-linear-to-r from-[#FE9A00] to-[#E17100] rounded-md">
          <Crown className="w-4 h-4 text-white" />
          <span className="text-[14px] text-white">Upgrade to Prime</span>
        </div>
        <Link href={`/details/${userData._id}`}>
        <Button className="flex cursor-pointer gap-1 p-2 items-center border border-[#0000001A] bg-white text-(--heading-color)">
          <Eye className="w-4 h-4" /> View
        </Button>
        </Link>

        <Button className="flex cursor-pointer gap-1 p-2 items-center border border-[#0000001A] bg-white text-(--heading-color)">
          <SquarePen className="w-4 h-4" /> Edit
        </Button>

      </div>
    </div>
  )
}




