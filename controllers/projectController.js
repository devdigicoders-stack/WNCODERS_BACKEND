const Project = require('../models/Project');

// Helper to strip API domain/port from uploaded image paths so only clean relative path is stored
const sanitizeImageUrl = (url) => {
  if (!url || typeof url !== 'string') return url;
  const match = url.match(/^(?:https?:\/\/[^\/]+)?(\/uploads\/.+)$/i);
  return match ? match[1] : url;
};

// @desc    Get all projects
// @route   GET /api/projects
// @access  Public
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find().populate('category').sort({ order: 1, createdAt: -1 });
    res.status(200).json(projects);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single project
// @route   GET /api/projects/:id
// @access  Public
const getProjectById = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id).populate('category');

    if (project) {
      res.status(200).json(project);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Create a project
// @route   POST /api/projects
// @access  Private
const createProject = async (req, res) => {
  try {
    const { title, description, imageUrl, projectLink, technologies, status, category, order } = req.body;

    if (!title || !description || !imageUrl || !projectLink || !technologies || !category) {
      return res.status(400).json({ message: 'Please provide all fields' });
    }

    const project = await Project.create({
      title,
      description,
      imageUrl: sanitizeImageUrl(imageUrl),
      projectLink,
      technologies,
      status,
      category,
      order: order !== undefined && order !== '' ? Number(order) : 0,
    });

    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a project
// @route   PUT /api/projects/:id
// @access  Private
const updateProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      project.title = req.body.title || project.title;
      project.description = req.body.description || project.description;
      if (req.body.imageUrl !== undefined) {
        project.imageUrl = sanitizeImageUrl(req.body.imageUrl);
      }
      project.projectLink = req.body.projectLink || project.projectLink;
      project.technologies = req.body.technologies || project.technologies;
      project.status = req.body.status || project.status;
      project.category = req.body.category || project.category;
      if (req.body.order !== undefined) {
        project.order = Number(req.body.order);
      }

      const updatedProject = await project.save();
      res.status(200).json(updatedProject);
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a project
// @route   DELETE /api/projects/:id
// @access  Private
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);

    if (project) {
      await project.deleteOne();
      res.status(200).json({ message: 'Project removed' });
    } else {
      res.status(404).json({ message: 'Project not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  getProjects,
  getProjectById,
  createProject,
  updateProject,
  deleteProject,
};
