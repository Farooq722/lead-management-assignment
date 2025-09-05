import { Router } from "express";
import { leadID, leadSchema, updateLeadSchema } from "../validation";
import { leadModel } from "../models/leadModel";

export const leadRouter = Router();

leadRouter.post("/", async (req, res) => {
  const parseData = leadSchema.safeParse(req.body);
  if (!parseData.success) {
    res.status(403).json({ msg: "Validation failed" });
    return;
  }

  const isUserExist = await leadModel.findOne({ email: parseData.data.email });
  if (isUserExist) {
    res.status(409).json({ msg: "User already Exists" });
    return;
  }

  try {
    const newUser = new leadModel({
      name: parseData.data.name,
      email: parseData.data.email,
      phoneNumber: parseData.data.phoneNumber,
      jobTitle: parseData.data.jobTitle,
      organization: parseData.data.organization,
      location: parseData.data.location,
      interestedService: parseData.data.interestedService,
    });

    await newUser.save();
    res
      .status(200)
      .json({ msg: "User created successfully", success: true, error: false });
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Internal server error", error: true, success: false });
  }
});

leadRouter.get("/", async (req, res) => {
  try {
    const allLeads = await leadModel.find();
    res.status(200).json({
      msg: "Leads fetched successfully",
      data: allLeads,
      success: true,
      error: false,
    });
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Internal server error", error: true, success: false });
    return;
  }
});

leadRouter.put("/:id", async (req, res) => {
  //checking id related data is present in db or not
  const parseID = leadID.safeParse(req.params);
  if (!parseID.success) {
    res.status(403).json({ msg: "Validation failed" });
    return;
  }

  const isIdExist = await leadModel.findById(parseID.data.id);
  if (!isIdExist) {
    res
      .status(404)
      .json({ msg: "Lead not found", success: false, error: true });
    return;
  }

  const parseUpdateData = updateLeadSchema.safeParse(req.body);
  if (!parseUpdateData.success) {
    res.status(403).json({ msg: "Validation failed" });
    return;
  }

  try {
    await leadModel.findByIdAndUpdate(parseID.data.id, parseUpdateData.data);
    res
      .status(200)
      .json({ msg: "Lead updated successfully", success: true, error: false });
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Internal server error", error: true, success: false });
  }
});

leadRouter.delete("/:id", async (req, res) => {
  const parseDataId = leadID.safeParse(req.params);
  if (!parseDataId.success) {
    res.status(403).json({ msg: "Validation failed" });
    return;
  }

  try {
    await leadModel.findByIdAndDelete(parseDataId.data.id);
    res
      .status(200)
      .json({ msg: "Lead deleted successfully", success: true, error: false });
  } catch (error) {
    res
      .status(500)
      .json({ msg: "Internal server error", error: true, success: false });
  }
});
