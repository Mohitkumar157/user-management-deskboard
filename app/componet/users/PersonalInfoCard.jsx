import {
  Mail,
  Phone,
  CalendarDays,
  User,
  Heart,
   SquarePen,
} from "lucide-react"


 
export default function PersonalInformationCard({ user}) {
  const personalInfo = [
    {
      icon: Mail,
      label: "Email",
      value: "",
    },
    {
      icon: Phone,
      label: "Phone",
      value: "user.phone",
    },
    {
      icon: CalendarDays,
      label: "Date of Birth",
      value: "user.dob",
    },
    {
      icon: User,
      label: "Gender",
      value: "user.gender",
    },
    {
      icon: Heart,
      label: "Blood Group",
      value: "user.bloodGroup",
    },
  ]

  return (
    <div className="rounded-3xl border bg-white p-6 h-fit">
      {/* Header */}
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-[16px] font-semibold text-[#1F2937]">
          Personal Information
        </h2>

        <button
          className="
            flex items-center gap-2
            rounded-xl border
            px-4 py-2
            text-base font-medium
            transition-all
            hover:bg-gray-50
          "
        >
          <SquarePen className="h-4 w-4" />
          Edit
        </button>
      </div>

      {/* Info */}
      <div className="flex flex-col gap-2">
        {personalInfo.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.label}
              className="flex items-center gap-4 mb-0"
            >
              <Icon className="h-4 w-4 text-[#0F9D58]" />

              <div className="flex items-center gap-3 text-lg">
                <span className="min-w-40 font-medium text-[#74B79A] text-[14px]">
                  {item.label}:
                </span>

                <span className="text-[#1F2937]">
                  {item.value}
                </span>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}