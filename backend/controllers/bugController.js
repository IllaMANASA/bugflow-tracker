import Bug from '../models/Bug.js';

// Create Bug
export const createBug = async (req, res) => {
  try {
    const bugData = {
      ...req.body,
      reportedBy: req.user._id
    };

    const bug = await Bug.create(bugData);
    await bug.populate(['reportedBy', 'assignedTo']);

    res.status(201).json({
      message: 'Bug created successfully',
      bug
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to create bug',
      error: error.message
    });
  }
};

// Get All Bugs
export const getBugs = async (req, res) => {
  try {
    const { status, category, severity, assignedTo, search, page , limit  } = req.query;

    const filter = {};
    if (status) filter.status = status;
    if (category) filter.category = category;
    if (severity) filter.severity = severity;
    if (assignedTo) filter.assignedTo = assignedTo;

    // Add this block for search functionality
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const bugs = await Bug.find(filter)
      .populate('reportedBy', 'name email')
      .populate('assignedTo', 'name email')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await Bug.countDocuments(filter);

    res.json({
      bugs,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / parseInt(limit)),
        total
      }
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch bugs',
      error: error.message
    });
  }
};

// Get Bug By ID (with confidential access check)
export const getBugById = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id)
      .populate('reportedBy', 'name email')
      .populate('assignedTo', 'name email')
      .populate('statusHistory.changedBy', 'name email');

    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }

    const isAdmin = req.user.role === 'admin';
    const isManager = req.user.role === 'manager';
    const isAssigned = bug.assignedTo?.toString() === req.user._id.toString();

    // Restrict confidential bug visibility
    if (bug.confidential && !(isAdmin || isManager || isAssigned)) {
      return res.status(403).json({ message: 'This bug is confidential.' });
    }

    res.json({ bug });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch bug',
      error: error.message
    });
  }
};

// Update Bug with role-based restrictions
export const updateBug = async (req, res) => {
  try {
    const { id } = req.params;
    const updates = req.body;

    const bug = await Bug.findById(id);
    if (!bug) return res.status(404).json({ message: 'Bug not found' });

    const isAdmin = req.user.role === 'admin';
    const isManager = req.user.role === 'manager';
    const isReporter = bug.reportedBy.toString() === req.user._id.toString();
    const isAssigned = bug.assignedTo?.toString() === req.user._id.toString();

    if (!(isAdmin || isManager || isReporter || isAssigned)) {
      return res.status(403).json({ message: 'You are not authorized to edit this bug.' });
    }

    // Role-based status update checks
    if (updates.status && updates.status !== bug.status) {
      const from = bug.status;
      const to = updates.status;

      const isTechnical = ['Open', 'In Progress', 'Fixed'].includes(to);
      const isVerification = ['Closed', 'Reopened'].includes(to);

      if (isTechnical && !(isAssigned || isManager || isAdmin)) {
        return res.status(403).json({
          message: 'Only assigned developer, manager, or admin can mark as In Progress/Fixed'
        });
      }

      if (isVerification && !(isReporter || isManager || isAdmin)) {
        return res.status(403).json({
          message: 'Only reporter, manager, or admin can verify or reopen.'
        });
      }

      bug.statusHistory.push({
        status: updates.status,
        changedBy: req.user._id,
        timestamp: new Date(),
        comment: updates.statusComment || `Status changed to ${updates.status}`
      });
    }

    Object.assign(bug, updates);
    await bug.save();
    await bug.populate(['reportedBy', 'assignedTo']);

    res.json({
      message: 'Bug updated successfully',
      bug
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to update bug',
      error: error.message
    });
  }
};

// Delete Bug
export const deleteBug = async (req, res) => {
  try {
    const bug = await Bug.findById(req.params.id);
    if (!bug) {
      return res.status(404).json({ message: 'Bug not found' });
    }

    await Bug.findByIdAndDelete(req.params.id);
    res.json({ message: 'Bug deleted successfully' });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to delete bug',
      error: error.message
    });
  }
};

// Get Dashboard Bug Stats
export const getBugStats = async (req, res) => {
  try {
    const statusStats = await Bug.aggregate([
      { $group: { _id: '$status', count: { $sum: 1 } } }
    ]);

    const categoryStats = await Bug.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } }
    ]);

    const severityStats = await Bug.aggregate([
      { $group: { _id: '$severity', count: { $sum: 1 } } }
    ]);

    const totalBugs = await Bug.countDocuments();
    const openBugs = await Bug.countDocuments({ status: 'Open' });
    const inProgressBugs = await Bug.countDocuments({ status: 'In Progress' });
    const fixedBugs = await Bug.countDocuments({ status: 'Fixed' });

    res.json({
      statusStats,
      categoryStats,
      severityStats,
      summary: {
        total: totalBugs,
        open: openBugs,
        inProgress: inProgressBugs,
        fixed: fixedBugs
      }
    });
  } catch (error) {
    res.status(500).json({
      message: 'Failed to fetch bug statistics',
      error: error.message
    });
  }
};

// export const getMyBugs = async (req, res) => {
//   try {
//     console.log("👉 Current user:", req.user);

//     if (!req.user || !req.user._id) {
//       return res.status(401).json({ message: "Unauthorized" });
//     }

//     const bugs = await Bug.find({
//       $or: [
//         { reportedBy: req.user._id },
//         { assignedTo: req.user._id }
//       ]
//     }).populate("reportedBy assignedTo", "name email");

//     console.log("👉 Found bugs:", bugs.length);

//     res.json({ bugs });
//   } catch (error) {
//     console.error("❌ Error in getMyBugs:", error);
//     res.status(500).json({ message: "Internal Server Error" });
//   }
// };


// export const getMyBugs = async (req, res) => {
//   try {
//     const { status } = req.query;

//     // ✅ Only use assignedTo + reportedBy
//     const filter = {
//       $or: [
//         { assignedTo: req.user._id },
//         { reportedBy: req.user._id }
//       ]
//     };

//     if (status && status !== "All") {
//       filter.status = status;
//     }

//     console.log("👉 Filter being used:", filter);

//     const bugs = await Bug.find(filter)
//       .populate("assignedTo", "name email")
//       .populate("reportedBy", "name email")
//       .sort({ createdAt: -1 });

//     // Split into "Assigned to me" vs "Reported by me"
//     const assignedBugs = bugs.filter(bug =>
//       bug.assignedTo && bug.assignedTo._id.toString() === req.user._id.toString()
//     );
//     const reportedBugs = bugs.filter(bug =>
//       bug.reportedBy && bug.reportedBy._id.toString() === req.user._id.toString()
//     );

//     console.log(`👉 Assigned: ${assignedBugs.length} 👉 Reported: ${reportedBugs.length}`);

//     res.json({ assignedBugs, reportedBugs });
//   } catch (error) {
//     console.error("❌ Error in getMyBugs:", error);
//     res.status(500).json({ message: "Server error" });
//   }
// };

export const getMyBugs = async (req, res) => {
  try {
    const { status, view } = req.query;

    let filter = {};
    if (view === "Assigned") {
      filter.assignedTo = req.user._id;
    } else if (view === "Reported") {
      filter.reportedBy = req.user._id;
    } else {
      filter.$or = [
        { assignedTo: req.user._id },
        { reportedBy: req.user._id }
      ];
    }

    if (status && status !== "All") {
      filter.status = status;
    }

    console.log("👉 Final Filter:", filter);

    const bugs = await Bug.find(filter)
      .populate("assignedTo", "name email")
      .populate("reportedBy", "name email")
      .sort({ createdAt: -1 });

    res.json(bugs);
  } catch (error) {
    console.error("❌ Error in getMyBugs:", error);
    res.status(500).json({ message: "Server error" });
  }
};
