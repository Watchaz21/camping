"use server";

import { imageSchema, landmarkSchema, profileSchema, ValidateWithZod } from "@/utils/schemas";
import { clerkClient, currentUser } from "@clerk/nextjs/server";
import db from "@/utils/db";
import { redirect } from "next/navigation";
import { uploadFile } from "@/utils/supabase";

const getAuthUser = async () => {
  //code body
  const user = await currentUser();

  if (!user) {
    throw new Error("You must logged!!!");
  }
  if (!user.privateMetadata.hasProfile) redirect("/profile/create");
  return user;
};

const renderError = (error: unknown): { message: string } => {
  //code body
  return {
    message: error instanceof Error ? error.message : "An error !!!",
  };
};

export const CreateProfileAction = async (
  prevState: any,
  formData: FormData
) => {
  try {
    const user = await getAuthUser();

    const rawData = Object.fromEntries(formData);
    const validatedField = ValidateWithZod(profileSchema, rawData);
    console.log("validated", validatedField);

    await db.profile.create({
      data: {
        clerkId: user.id,
        email: user.emailAddresses[0].emailAddress,
        profileImage: user.imageUrl ?? "",
        ...validatedField,
      },
    });
    const client = await clerkClient();
    await client.users.updateUserMetadata(user.id, {
      privateMetadata: {
        hasProfile: true,
      },
    });

    // return { message: "Created Profile Successfully!!!!" };
  } catch (error) {
    // console.log(error);
    return renderError(error);
  }
  redirect("/");
};

export const CreateLandmarkAction = async (
  prevState: any,
  formData: FormData
): Promise<{ message: string }> => {
  try {
    const user = await currentUser();
    if (!user) throw new Error("Please login !!!!");
    const rawData = Object.fromEntries(formData);
    const file = formData.get("image") as File;
    
    // step 1 Validate data
    const validatedFile = ValidateWithZod(imageSchema,{ image:file})
    const validatedField = ValidateWithZod(landmarkSchema, rawData);
    // console.log("validated", validatedFile);
    // console.log("validated", validatedField);

    // step 2 Upload image to Supabase
    const fullPath = await uploadFile(validatedFile.image)
    console.log(fullPath);
    
    // step 3 Inser to DB
    await db.landmark.create({
      data: {
        ...validatedField,
        image: fullPath,
        profileId: user.id
      }
    })

    // return { message: "Created Landmark Successfully!!!!" };
  } catch (error) {
    // console.log(error);
    return renderError(error);
  }
  redirect("/");
};

export const fetchLandmarks = async ( ) => {
  //search query
  const landmarks = await db.landmark.findMany({
    orderBy : {
      createdAt : "desc"
    }
  })
  return landmarks;
}