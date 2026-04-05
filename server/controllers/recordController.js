import Record from "../models/RecordsModel.js";

export const createRecord = async (req, res) => {
  try {
    const { amount, recordType, category, date, description } = req.body;

    if (!amount || !recordType || !category || !date) {
      return res
        .status(400)
        .json({
          success: false,
          message: "Amount, recordType, category, and date are required",
        });
    }

    const newRecord = new Record({
      amount,
      recordType,
      category,
      date,
      description,
      createdBy: req.user.id,
    });

    await newRecord.save();
    res
      .status(201)
      .json({
        success: true,
        record: newRecord,
        message: "Record created successfully",
      });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getAllRecords = async (req, res) => {
  try {
    const { type, category, startDate, endDate, sortBy, order } = req.query;
    let query = {};

    if (type) query.recordType = type;
    if (category) query.category = category;
    if (startDate || endDate) {
      query.date = {};
      if (startDate) query.date.$gte = new Date(startDate);
      if (endDate) query.date.$lte = new Date(endDate);
    }

    let sortOption = { date: -1 };
    if (sortBy) {
      sortOption = { [sortBy]: order === "asc" ? 1 : -1 };
    }

    const records = await Record.find(query)
      .sort(sortOption)
      .populate("createdBy", "name email");

    res.status(200).json({ success: true, count: records.length, records });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getRecordById = async (req, res) => {
  try {
    const record = await Record.findById(req.params.id).populate(
      "createdBy",
      "name email",
    );
    if (!record) {
      return res
        .status(404)
        .json({ success: false, message: "Record not found" });
    }
    res.status(200).json({ success: true, record });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const updateRecord = async (req, res) => {
  try {
    const updatedRecord = await Record.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true },
    );
    if (!updatedRecord) {
      return res
        .status(404)
        .json({ success: false, message: "Record not found" });
    }
    res
      .status(200)
      .json({
        success: true,
        record: updatedRecord,
        message: "Record updated successfully",
      });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const deleteRecord = async (req, res) => {
  try {
    const record = await Record.findByIdAndDelete(req.params.id);
    if (!record) {
      return res
        .status(404)
        .json({ success: false, message: "Record not found" });
    }
    res
      .status(200)
      .json({ success: true, message: "Record deleted successfully" });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
