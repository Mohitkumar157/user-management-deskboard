import { z } from "zod";

export const userSchema = z.object({

  fullName: z.string().min(3),

  status: z.enum([
    "Active",
    "Not Active",
  ]),

  userType: z.enum([
    "Normal User",
    "Doctor",
    "Nurse",
  ]),

  email: z.string().email(),

  phoneNumber: z.string(),

  dateOfBirth: z.string(),

  gender: z.enum([
    "Male",
    "Female",
    "Other",
  ]),

  bloodGroup: z.string(),

  addresses: z.array(

    z.object({

      type: z.enum([
        "Home",
        "Office",
      ]),

      address: z.string(),

      city: z.string(),

      state: z.string(),

      pincode: z.string(),

      country: z.string(),
    })

  ),
});