import z from "zod";

export const leadSchema = z.object({
    name: z.string().min(3, "Name should be at least 3 characters long"),
    email: z.string().email("Invalid email address"),
    phoneNumber: z.string().min(10, "Phone number should be at least 10 characters long"),
    jobTitle: z.string().min(3, "Job title should be at least 3 characters long"),
    organization: z.string().min(3, "Organization should be at least 3 characters long"),
    location: z.string().min(3, "Location should be at least 3 characters long"),
    interestedService: z.string().min(3, "Interested service should be at least 3 characters long")
});

export const leadID = z.object({
    id: z.string()
});

export const updateLeadSchema = z.object({
    name: z.string().min(3, "Name should be at least 3 characters long").optional(),
    email: z.string().email("Invalid email address").optional(),
    phoneNumber: z.string().min(10, "Phone number should be at least 10 characters long").optional(),
    jobTitle: z.string().min(3, "Job title should be at least 3 characters long").optional(),
    organization: z.string().min(3, "Organization should be at least 3 characters long").optional(),
    location: z.string().min(3, "Location should be at least 3 characters long").optional(),
    interestedService: z.string().min(3, "Interested service should be at least 3 characters long").optional()
});