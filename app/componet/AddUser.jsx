"use client";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

import { Input } from "@/components/ui/input";

import { Label } from "@/components/ui/label";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

import { Button } from "@/components/ui/button";

import { useUser } from "../context/UserContext";

import { useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";

import { userSchema } from "../schema/userSchema";

export default function AddUserModal({
  setIsOpen,
}) {

  const { addUser , allUsers } = useUser();
  console.log("ALL", allUsers);
  
  const form = useForm({
    resolver: zodResolver(userSchema),

    defaultValues: {
      fullName: "",

      status: "Active",

      userType: "Normal User",

      email: "",

      phoneNumber: "",

      dateOfBirth: "",

      gender: "",

      bloodGroup: "",

      addresses: [
        {
          type: "Home",

          address: "",

          city: "",

          state: "",

          pincode: "",

          country: "India",
        },
      ],
    },
  });

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors },
  } = form;

  // SUBMIT
  const onSubmit = (data) => {

    const finalUser = {

      _id: crypto.randomUUID(),

      ...data,

      joinedDate: new Date()
        .toISOString()
        .split("T")[0],

      lastActive: "Just now",

      totalOrders: 0,

      totalBookingAndAppointments: 0,

      totalFamilyMembers: 0,

      totalSpent: 0,
    };

    addUser(finalUser);

    reset();

    setIsOpen(false);

    console.log(finalUser);
  };

  return (
    <Dialog
      open
      onOpenChange={setIsOpen}
    >
      <DialogContent className="w-160! rounded-3xl border-0 p-0 shadow-2xl">

        <div className="p-6">

          {/* HEADER */}
          <DialogHeader className="mb-4 gap-1">

            <DialogTitle className="text-[18px] font-semibold text-zinc-900">
              Add New User
            </DialogTitle>

            <DialogDescription className="mt-1 text-sm text-zinc-500">
              Create a new user account
            </DialogDescription>

          </DialogHeader>

          {/* FORM */}
          <form
            onSubmit={handleSubmit(onSubmit)}
          >

            <div className="grid grid-cols-2 gap-4">

              {/* FULL NAME */}
              <div className="space-y-2">

                <Label>
                  Full Name
                </Label>

                <Input
                  {...register("fullName")}
                  placeholder="John Smith"
                />

                {
                  errors.fullName && (
                    <p className="text-sm text-red-500">
                      {
                        errors.fullName
                          .message
                      }
                    </p>
                  )
                }

              </div>

              {/* EMAIL */}
              <div className="space-y-2">

                <Label>
                  Email
                </Label>

                <Input
                  {...register("email")}
                  placeholder="john@email.com"
                />

              </div>

              {/* PHONE */}
              <div className="space-y-2">

                <Label>
                  Phone Number
                </Label>

                <Input
                  {...register("phoneNumber")}
                  placeholder="+91 9876543210"
                />

              </div>

              {/* DOB */}
              <div className="space-y-2">

                <Label>
                  Date of Birth
                </Label>

                <Input
                  type="date"
                  {...register("dateOfBirth")}
                />

              </div>

              {/* STATUS */}
              <div className="space-y-2">

                <Label>
                  Status
                </Label>

                <Select
                  onValueChange={(value) =>
                    setValue(
                      "status",
                      value
                    )
                  }
                >

                  <SelectTrigger>
                    <SelectValue placeholder="Select Status" />
                  </SelectTrigger>

                  <SelectContent>

                    <SelectItem value="Active">
                      Active
                    </SelectItem>

                    <SelectItem value="Not Active">
                      Not Active
                    </SelectItem>

                  </SelectContent>

                </Select>

              </div>

              {/* USER TYPE */}
              <div className="space-y-2">

                <Label>
                  User Type
                </Label>

                <Select
                  onValueChange={(value) =>
                    setValue(
                      "userType",
                      value
                    )
                  }
                >

                  <SelectTrigger>
                    <SelectValue placeholder="Select User Type" />
                  </SelectTrigger>

                  <SelectContent>

                    <SelectItem value="Normal User">
                      Normal User
                    </SelectItem>

                    <SelectItem value="Doctor">
                      Doctor
                    </SelectItem>

                    <SelectItem value="Nurse">
                      Nurse
                    </SelectItem>

                  </SelectContent>

                </Select>

              </div>

              {/* GENDER */}
              <div className="space-y-2">

                <Label>
                  Gender
                </Label>

                <Select
                  onValueChange={(value) =>
                    setValue(
                      "gender",
                      value
                    )
                  }
                >

                  <SelectTrigger>
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>

                  <SelectContent>

                    <SelectItem value="Male">
                      Male
                    </SelectItem>

                    <SelectItem value="Female">
                      Female
                    </SelectItem>

                    <SelectItem value="Other">
                      Other
                    </SelectItem>

                  </SelectContent>

                </Select>

              </div>

              {/* BLOOD GROUP */}
              <div className="space-y-2">

                <Label>
                  Blood Group
                </Label>

                <Select
                  onValueChange={(value) =>
                    setValue(
                      "bloodGroup",
                      value
                    )
                  }
                >

                  <SelectTrigger>
                    <SelectValue placeholder="Select Blood Group" />
                  </SelectTrigger>

                  <SelectContent>

                    <SelectItem value="A+">
                      A+
                    </SelectItem>

                    <SelectItem value="A-">
                      A-
                    </SelectItem>

                    <SelectItem value="B+">
                      B+
                    </SelectItem>

                    <SelectItem value="O+">
                      O+
                    </SelectItem>

                  </SelectContent>

                </Select>

              </div>

              {/* ADDRESS */}
              <div className="col-span-2 space-y-2">

                <Label>
                  Address
                </Label>

                <Input
                  {...register(
                    "addresses.0.address"
                  )}
                  placeholder="House no, street..."
                />

              </div>

              {/* PINCODE */}
              <div className="space-y-2">

                <Label>
                  Pincode
                </Label>

                <Input
                  {...register(
                    "addresses.0.pincode"
                  )}
                  placeholder="400001"
                />

              </div>

              {/* CITY */}
              <div className="space-y-2">

                <Label>
                  City
                </Label>

                <Input
                  {...register(
                    "addresses.0.city"
                  )}
                  placeholder="Mumbai"
                />

              </div>

              {/* STATE */}
              <div className="space-y-2">

                <Label>
                  State
                </Label>

                <Select
                  onValueChange={(value) =>
                    setValue(
                      "addresses.0.state",
                      value
                    )
                  }
                >

                  <SelectTrigger>
                    <SelectValue placeholder="Select State" />
                  </SelectTrigger>

                  <SelectContent>

                    <SelectItem value="Maharashtra">
                      Maharashtra
                    </SelectItem>

                    <SelectItem value="Delhi">
                      Delhi
                    </SelectItem>

                    <SelectItem value="Karnataka">
                      Karnataka
                    </SelectItem>

                  </SelectContent>

                </Select>

              </div>

              {/* COUNTRY */}
              <div className="space-y-2">

                <Label>
                  Country
                </Label>

                <Input
                  {...register(
                    "addresses.0.country"
                  )}
                  value="India"
                  readOnly
                />

              </div>

            </div>

            {/* FOOTER */}
            <div className="mt-8 flex justify-end gap-3">

              <Button
                type="button"
                variant="outline"
                onClick={() =>
                  setIsOpen(false)
                }
              >
                Cancel
              </Button>

              <Button type="submit">
                Add User
              </Button>

            </div>

          </form>

        </div>

      </DialogContent>
    </Dialog>
  );
}