const Project = require('../models/Project')

exports.createProject = async (req, res) => {
  const { title, description, members } = req.body;

  const owner = req.user._id;

  console.log(" createProject req.user", title, description, members, owner);
  try {
    const project = await Project.create({
      title,
      description,
      members,
      owner,
    });

    res.status(200).json(project);
  } catch (error) {
    res.status(500).json({ message: "Server error", error: error.message });
  }
};

// exports.getProjects = async(req,res)=>{
//     try {
//         //if you want to show the roles to specific people only
//         const projects = await Project.find().populate('owner', 'name email');
//         res.json(projects)
//     } catch (error) {
//         res.status(500).json({message: 'Server error', error: error.message})
//     }
// }
exports.getProjects = async (req, res) => {
  try {
    // sirf logged-in user ke projects
    const projects = await Project.find({ owner: req.user._id })
      .populate("owner", "name email")
      .populate("members", "name email");

    res.json(projects);
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};

exports.updateProject = async(req,res)=>{
    try {
        const project = await Project.findById(req.params.id);
        if(!project) return res.status(404).json({message: 'project not found'})

        //allow the owner || admin || the manager to edit
        const canEdit = project.owner.equals(req.user._id)||['admin','manager'].includes(req.user.role);
        if(!canEdit) return res.status(403).json({message: 'Forbidden'})

        project.title = req.body.title ?? project.title;
        project.description = req.body.description ?? project.description;
        project.members  = req.body.members ?? project.members;

        await project.save();
        res.json(project);
    } catch (error) {
        res.status(500).json({message: 'Server error', error: error.message})
    }
}

// exports.deleteProject = async(req,res)=>{
//     try {
       
//         const project = await Project.findById(req.params.id);
//          console.log("got it", project)
//         if(!project) return res.status(404).json({message: 'project not found'})

//         const canEdit = project.owner.equals(req.user._id)||['admin','manager'].includes(req.user.role);
//         if(!canEdit) return res.status(403).json({message: 'Forbidden'})

//         await project.remove();
//         res.status(200).json({message: 'Project deleted successfully'})
//     } catch (error) {
//         res.status(500).json({message: 'Server error', error: error.message})
//     }
// }
exports.deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    console.log("got it", project);
    if (!project) return res.status(404).json({ message: "project not found" });

    // allow the owner || admin || manager
    const canEdit =
      project.owner.equals(req.user._id) ||
      ["admin", "manager"].includes(req.user.role);
    if (!canEdit) return res.status(403).json({ message: "Forbidden" });

    // ✅ instead of project.remove()
    await project.deleteOne();

    res.status(200).json({ message: "Project deleted successfully" });
  } catch (error) {
    res
      .status(500)
      .json({ message: "Server error", error: error.message });
  }
};
