import Record from "../models/RecordsModel.js";

export const getSummary = async (req, res) => {
  try {
    const summary = await Record.aggregate([
      {
        $group: {
          _id: null,
          totalIncome: {
            $sum: {
              $cond: [{ $eq: ["$recordType", "income"] }, "$amount", 0],
            },
          },
          totalExpense: {
            $sum: {
              $cond: [{ $eq: ["$recordType", "expenditure"] }, "$amount", 0],
            },
          },
        },
      },
    ]);

    const result =
      summary.length > 0 ? summary[0] : { totalIncome: 0, totalExpense: 0 };

    result.netBalance = result.totalIncome - result.totalExpense;
    delete result._id;

    res.status(200).json({ success: true, summary: result });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getTrends = async (req, res) => {
  try {
    const trends = await Record.aggregate([
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m", date: "$date" } },
          income: {
            $sum: { $cond: [{ $eq: ["$recordType", "income"] }, "$amount", 0] },
          },
          expense: {
            $sum: {
              $cond: [{ $eq: ["$recordType", "expenditure"] }, "$amount", 0],
            },
          },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    res.status(200).json({ success: true, trends });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getCategoryBreakdown = async (req, res) => {
  try {
    const breakdown = await Record.aggregate([
      {
        $group: {
          _id: "$category",
          totalAmount: { $sum: "$amount" },
          count: { $sum: 1 },
        },
      },
    ]);

    res.status(200).json({ success: true, breakdown });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};

export const getRecentActivity = async (req, res) => {
  try {
    const recentRecords = await Record.find()
      .sort({ date: -1 })
      .limit(5)
      .populate("createdBy", "name email");

    res.status(200).json({ success: true, recentActivity: recentRecords });
  } catch (err) {
    console.error("Error: ", err);
    res.status(500).json({ success: false, message: "Internal server error" });
  }
};
