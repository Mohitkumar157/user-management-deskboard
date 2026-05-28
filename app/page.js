import UserManagement from "./componet/userManagement/UserManagement";



export default function Home() {
  return (
   <div className="container p-4 flex flex-col gap-6">
   <UserManagement />
   </div>
  );
}
