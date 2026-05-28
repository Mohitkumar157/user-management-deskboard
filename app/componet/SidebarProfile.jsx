export default function SidebarProfile() {
  return (
    <div className="border-t border-[#ededed] p-4 flex items-center gap-3 absolute bottom-0 left-0 w-full">
      
      <div className="w-10 h-10 rounded-full bg-[#016A4D] text-white flex items-center justify-center">
        M
      </div>

      <div>
        <p className="font-medium text(--heading-color)">
          Mohit Kumar
        </p>

        <p className="text-sm text-gray-500">
          mohit@gmail.com
        </p>
      </div>
    </div>
  );
}