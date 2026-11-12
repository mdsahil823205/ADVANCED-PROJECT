import historyModel from "../model/history.model.js";

// <-------------------------------- get all history controller ----------------------------------------------------->
// @desc    Get All History for Logged-in User
// @route   GET /api/history
// @access  Private
export const historyController = async (req, res) => {
    try {
        // userid from middleware
        const userId = req.user?._id || req.user?.id;
        if (!userId) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        // no history found
        const history = await historyModel.find({ userId }).sort({ createdAt: -1 });
        if (!history || history.length === 0) {
            return res.status(404).json({ success: false, message: "No history found" });
        }

        res.status(200).json({
            success: true,
            count: history.length,
            data: history
        });
    } catch (error) {
        console.error("Get History Error:", error.message);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};


// <-------------------------------- get single history controller ----------------------------------------------------->
// @desc    Get Single History Item
// @route   GET /api/history/:id
// @access  Private
export const singleHistoryController = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id;
        const { id } = req.params;
        if (!userId) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        if (!id) {
            return res.status(400).json({ success: false, message: "History item ID is required" });
        }
        // single history get
        const history = await historyModel.findOne({ userId, _id: id });
        if (!history || history.length === 0) {
            return res.status(404).json({ success: false, message: "History item not found" });
        }
        res.status(200).json({
            success: true,
            message: "single history get successfully",
            data: history
        });
    } catch (error) {
        console.error("Get Single History Error:", error.message);
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};



// <-------------------------------- delete single history controller ----------------------------------------------------->
// @desc    Delete Single History Item
// @route   DELETE /api/history/:id
// @access  Private
export const deleteSingleHistoryController = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id;
        const { id } = req.params; // History item ki ID url se aayegi
        if (!userId) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        if (!id) {
            return res.status(400).json({ success: false, message: "History item ID is required" });
        }
        // delete history
        const history = await historyModel.deleteOne({ userId, _id: id });
        if (!history || history.deletedCount === 0) {
            return res.status(404).json({ success: false, message: "History item not found" });
        }

        res.status(200).json({ success: true, message: "Item deleted successfully", data: ` this single history ${id} deleted successfully` });
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};




// <-------------------------------- delete all history controller ----------------------------------------------------->
// @desc    Delete All History for a User
// @route   DELETE /api/history
// @access  Private
export const deleteAllHistoryController = async (req, res) => {
    try {
        const userId = req.user?._id || req.user?.id;
        if (!userId) {
            return res.status(401).json({ success: false, message: "Unauthorized" });
        }
        // delete all history
        const result = await historyModel.deleteMany({ userId });
        if (!result || result.deletedCount === 0) {
            return res.status(404).json({ success: false, message: "No history found" });
        }
        res.status(200).json({
            success: true,
            message: `${result.deletedCount} items cleared from history and delete all history successfully`
        });
    } catch (error) {
        res.status(500).json({ success: false, message: "Internal server error" });
    }
};
