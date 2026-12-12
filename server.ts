import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import dotenv from 'dotenv';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  if (process.env.NODE_ENV === 'production') {
    throw new Error('CRITICAL ERROR: JWT_SECRET environment variable is missing in production.');
  } else {
    console.warn('WARNING: JWT_SECRET not set. Using dev default.');
  }
}
const secretKey = JWT_SECRET || 'dev_secret_key_smart_wall_paint';
const PORT = process.env.PORT || 3000;

// Ensure upload directory exists
const uploadDir = path.resolve(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + '-' + file.originalname.replace(/\s+/g, '_'));
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    const allowedTypes = ['image/jpeg', 'image/png', 'image/jpg'];
    if (allowedTypes.includes(file.mimetype)) {
      cb(null, true);
    } else {
      cb(new Error('Invalid file type. Only JPEG, JPG and PNG images are allowed.'));
    }
  }
});

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '50mb' }));
  app.use(express.urlencoded({ extended: true, limit: '50mb' }));
  app.use('/uploads', express.static(uploadDir));

  // Connect to MongoDB
  let isMongoConnected = false;
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri && process.env.NODE_ENV === 'production') {
    throw new Error('CRITICAL ERROR: MONGODB_URI environment variable is missing in production.');
  }

  if (mongoUri) {
    try {
      await mongoose.connect(mongoUri);
      isMongoConnected = true;
      console.log('Connected to MongoDB Atlas successfully.');
    } catch (err) {
      console.error('MongoDB connection failed:', err);
      if (process.env.NODE_ENV === 'production') {
        throw err;
      }
    }
  } else {
    console.warn('WARNING: MONGODB_URI not provided. Database operations may fail if persistence is required.');
  }

  // Define Mongoose Schemas & Models
  const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    role: { type: String, enum: ['user', 'admin'], default: 'user' },
    isActive: { type: Boolean, default: true },
    createdAt: { type: Date, default: Date.now }
  });

  const projectSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    projectName: { type: String, required: true },
    originalImage: { type: String, required: true },
    finalImage: { type: String },
    wallSelections: { type: Array, default: [] },
    appliedColors: { type: Array, default: [] },
    finishSettings: { type: Object, default: { finish: 'matte', opacity: 1, brightness: 1, intensity: 1 } },
    patterns: { type: Array, default: [] },
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
  });

  const colorSchema = new mongoose.Schema({
    name: { type: String, required: true },
    hexCode: { type: String, required: true },
    rgbCode: { type: String, required: true },
    category: { type: String, required: true },
    finishTypes: { type: Array, default: ['matte', 'glossy', 'satin'] },
    isActive: { type: Boolean, default: true }
  });

  const patternSchema = new mongoose.Schema({
    name: { type: String, required: true },
    description: { type: String },
    category: { type: String },
    imageUrl: { type: String },
    isActive: { type: Boolean, default: true }
  });

  const favoriteSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    colorIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Color' }],
    patternIds: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Pattern' }]
  });

  const User = mongoose.models.User || mongoose.model('User', userSchema);
  const Project = mongoose.models.Project || mongoose.model('Project', projectSchema);
  const Color = mongoose.models.Color || mongoose.model('Color', colorSchema);
  const Pattern = mongoose.models.Pattern || mongoose.model('Pattern', patternSchema);
  const Favorite = mongoose.models.Favorite || mongoose.model('Favorite', favoriteSchema);

  // Seed default colors, patterns & environment-based admin account if empty
  async function seedDefaults() {
    try {
      const colorCount = await Color.countDocuments();
      if (colorCount === 0) {
        await Color.insertMany([
          { name: 'Pure Alabaster', hexCode: '#F4F4F0', rgbCode: '244, 244, 240', category: 'White', finishTypes: ['matte', 'satin'] },
          { name: 'Warm Cashmere', hexCode: '#EADBC8', rgbCode: '234, 219, 200', category: 'Cream', finishTypes: ['matte', 'glossy'] },
          { name: 'Desert Sand', hexCode: '#D6C0B3', rgbCode: '214, 192, 179', category: 'Beige', finishTypes: ['matte', 'satin'] },
          { name: 'Coastal Horizon', hexCode: '#A0C4DF', rgbCode: '160, 196, 223', category: 'Blue', finishTypes: ['matte', 'glossy'] },
          { name: 'Sage Sanctuary', hexCode: '#84A98C', rgbCode: '132, 169, 140', category: 'Green', finishTypes: ['matte', 'satin'] },
          { name: 'Forest Canopy', hexCode: '#354F52', rgbCode: '53, 79, 82', category: 'Green', finishTypes: ['matte', 'glossy'] },
          { name: 'Sunlit Amber', hexCode: '#F4A261', rgbCode: '244, 162, 97', category: 'Yellow', finishTypes: ['matte', 'satin'] },
          { name: 'Blush Petal', hexCode: '#F6BDC0', rgbCode: '246, 189, 192', category: 'Pink', finishTypes: ['matte', 'satin'] },
          { name: 'Urban Pewter', hexCode: '#6C757D', rgbCode: '108, 117, 125', category: 'Grey', finishTypes: ['matte', 'glossy'] },
          { name: 'Terracotta Clay', hexCode: '#E76F51', rgbCode: '231, 111, 81', category: 'Red', finishTypes: ['matte', 'satin'] },
          { name: 'Royal Amethyst', hexCode: '#5C4033', rgbCode: '92, 64, 51', category: 'Brown', finishTypes: ['matte', 'glossy'] },
          { name: 'Lavender Mist', hexCode: '#D8B4FE', rgbCode: '216, 180, 254', category: 'Purple', finishTypes: ['matte', 'satin'] }
        ]);
      }
      const patternCount = await Pattern.countDocuments();
      if (patternCount === 0) {
        await Pattern.insertMany([
          { name: 'Modern Geometric Stripe', description: 'Clean contemporary vertical lines', category: 'Geometric', imageUrl: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?w=600' },
          { name: 'Botanical Leaf Print', description: 'Subtle tropical botanical texture', category: 'Nature', imageUrl: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600' },
          { name: 'Classic Brick Veneer', description: 'Rustic exposed brick pattern', category: 'Industrial', imageUrl: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=600' }
        ]);
      }

      // Ensure environment-based admin account exists
      const adminEmail = process.env.ADMIN_EMAIL || 'admin@wallpaint.com';
      const adminPassword = process.env.ADMIN_PASSWORD || 'admin123';
      const adminExists = await User.findOne({ email: adminEmail });
      if (!adminExists) {
        const hashedPassword = await bcrypt.hash(adminPassword, 10);
        await User.create({
          name: 'System Administrator',
          email: adminEmail,
          passwordHash: hashedPassword,
          role: 'admin',
          isActive: true
        });
      }
    } catch (e) {
      console.error('Seeding error:', e);
    }
  }

  if (isMongoConnected) {
    await seedDefaults();
  }

  // Auth Middleware
  const authenticateToken = (req: any, res: any, next: any) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];
    if (!token) return res.status(401).json({ error: 'Access token required' });
    jwt.verify(token, secretKey, (err: any, user: any) => {
      if (err) return res.status(403).json({ error: 'Invalid or expired token' });
      req.user = user;
      next();
    });
  };

  const requireAdmin = (req: any, res: any, next: any) => {
    if (!req.user || req.user.role !== 'admin') {
      return res.status(403).json({ error: 'Admin privileges required' });
    }
    next();
  };

  // --- API ROUTES ---

  // Register
  app.post('/api/auth/register', async (req, res) => {
    try {
      const { name, email, password } = req.body;
      if (!name || !email || !password) {
        return res.status(400).json({ error: 'All fields are required' });
      }
      if (!isMongoConnected) {
        return res.status(503).json({ error: 'Database connection not available. Please try again later.' });
      }
      const existing = await User.findOne({ email });
      if (existing) {
        return res.status(400).json({ error: 'Email already registered' });
      }
      const passwordHash = await bcrypt.hash(password, 10);
      const user = await User.create({ name, email, passwordHash, role: 'user' });
      const token = jwt.sign({ userId: user._id, email: user.email, role: user.role }, secretKey, { expiresIn: '7d' });
      res.status(201).json({
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Login
  app.post('/api/auth/login', async (req, res) => {
    try {
      const { email, password } = req.body;
      if (!isMongoConnected) {
        return res.status(503).json({ error: 'Database connection not available.' });
      }
      const user = await User.findOne({ email });
      if (!user) {
        return res.status(400).json({ error: 'Invalid email or password' });
      }
      const validPassword = await bcrypt.compare(password, user.passwordHash);
      if (!validPassword) {
        return res.status(400).json({ error: 'Invalid email or password' });
      }
      if (!user.isActive) {
        return res.status(403).json({ error: 'Account has been deactivated' });
      }
      const token = jwt.sign({ userId: user._id, email: user.email, role: user.role }, secretKey, { expiresIn: '7d' });
      res.json({
        token,
        user: { id: user._id, name: user.name, email: user.email, role: user.role }
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Get current user
  app.get('/api/auth/me', authenticateToken, async (req: any, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable' });
      const user = await User.findById(req.user.userId).select('-passwordHash');
      if (!user) return res.status(404).json({ error: 'User not found' });
      res.json(user);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Upload room photo
  app.post('/api/uploads/room', authenticateToken, upload.single('image'), (req: any, res) => {
    if (!req.file) {
      return res.status(400).json({ error: 'No image file uploaded or invalid file format' });
    }
    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ imageUrl, filename: req.file.filename });
  });

  // Projects CRUD
  app.get('/api/projects', authenticateToken, async (req: any, res) => {
    try {
      if (!isMongoConnected) return res.json([]);
      const filter = req.user.role === 'admin' ? {} : { userId: req.user.userId };
      const projects = await Project.find(filter).sort({ updatedAt: -1 });
      res.json(projects);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/projects', authenticateToken, async (req: any, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable for saving project' });
      const { projectName, originalImage, finalImage, wallSelections, appliedColors, finishSettings, patterns } = req.body;
      const project = await Project.create({
        userId: req.user.userId,
        projectName: projectName || 'Untitled Room Design',
        originalImage,
        finalImage,
        wallSelections: wallSelections || [],
        appliedColors: appliedColors || [],
        finishSettings: finishSettings || { finish: 'matte', opacity: 1, brightness: 1, intensity: 1 },
        patterns: patterns || []
      });
      res.status(201).json(project);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/projects/:id', authenticateToken, async (req: any, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable' });
      const project = await Project.findById(req.params.id);
      if (!project) return res.status(404).json({ error: 'Project not found' });
      if (req.user.role !== 'admin' && project.userId.toString() !== req.user.userId) {
        return res.status(403).json({ error: 'Unauthorized access to project' });
      }
      res.json(project);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/projects/:id', authenticateToken, async (req: any, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable' });
      const project = await Project.findById(req.params.id);
      if (!project) return res.status(404).json({ error: 'Project not found' });
      if (req.user.role !== 'admin' && project.userId.toString() !== req.user.userId) {
        return res.status(403).json({ error: 'Unauthorized to modify project' });
      }
      const updatedData = { ...req.body, updatedAt: new Date() };
      const updated = await Project.findByIdAndUpdate(req.params.id, updatedData, { new: true });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/projects/:id', authenticateToken, async (req: any, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable' });
      const project = await Project.findById(req.params.id);
      if (!project) return res.status(404).json({ error: 'Project not found' });
      if (req.user.role !== 'admin' && project.userId.toString() !== req.user.userId) {
        return res.status(403).json({ error: 'Unauthorized to delete project' });
      }
      await Project.findByIdAndDelete(req.params.id);
      res.json({ message: 'Project deleted successfully' });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Colors API
  app.get('/api/colors', async (req, res) => {
    try {
      if (!isMongoConnected) return res.json([]);
      const colors = await Color.find({ isActive: true });
      res.json(colors);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/colors', authenticateToken, requireAdmin, async (req, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable' });
      const { name, hexCode, rgbCode, category, finishTypes } = req.body;
      const color = await Color.create({ name, hexCode, rgbCode, category, finishTypes });
      res.status(201).json(color);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.put('/api/colors/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable' });
      const updated = await Color.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.json(updated);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/colors/:id', authenticateToken, requireAdmin, async (req, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable' });
      await Color.findByIdAndUpdate(req.params.id, { isActive: false });
      res.json({ message: 'Color deactivated successfully' });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Patterns API
  app.get('/api/patterns', async (req, res) => {
    try {
      if (!isMongoConnected) return res.json([]);
      const patterns = await Pattern.find({ isActive: true });
      res.json(patterns);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Favorites API
  app.get('/api/favorites', authenticateToken, async (req: any, res) => {
    try {
      if (!isMongoConnected) return res.json({ colorIds: [], patternIds: [] });
      let fav = await Favorite.findOne({ userId: req.user.userId }).populate('colorIds').populate('patternIds');
      if (!fav) {
        fav = await Favorite.create({ userId: req.user.userId, colorIds: [], patternIds: [] });
      }
      res.json(fav);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.post('/api/favorites', authenticateToken, async (req: any, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable' });
      const { colorId, patternId } = req.body;
      let fav = await Favorite.findOne({ userId: req.user.userId });
      if (!fav) {
        fav = await Favorite.create({ userId: req.user.userId, colorIds: [], patternIds: [] });
      }
      if (colorId && !fav.colorIds.includes(colorId)) {
        fav.colorIds.push(colorId);
      }
      if (patternId && !fav.patternIds.includes(patternId)) {
        fav.patternIds.push(patternId);
      }
      await fav.save();
      res.json(fav);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.delete('/api/favorites', authenticateToken, async (req: any, res) => {
    try {
      if (!isMongoConnected) return res.status(503).json({ error: 'Database unavailable' });
      const { colorId, patternId } = req.body;
      let fav = await Favorite.findOne({ userId: req.user.userId });
      if (fav) {
        if (colorId) {
          fav.colorIds = fav.colorIds.filter((id: any) => id.toString() !== colorId);
        }
        if (patternId) {
          fav.patternIds = fav.patternIds.filter((id: any) => id.toString() !== patternId);
        }
        await fav.save();
      }
      res.json(fav);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Admin Dashboard API
  app.get('/api/admin/dashboard', authenticateToken, requireAdmin, async (req, res) => {
    try {
      if (!isMongoConnected) return res.json({ totalUsers: 0, totalProjects: 0, totalColors: 0, recentProjects: [] });
      const totalUsers = await User.countDocuments();
      const totalProjects = await Project.countDocuments();
      const totalColors = await Color.countDocuments({ isActive: true });
      const recentProjects = await Project.find().populate('userId', 'name email').sort({ createdAt: -1 }).limit(5);
      res.json({
        totalUsers,
        totalProjects,
        totalColors,
        recentProjects
      });
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  app.get('/api/admin/users', authenticateToken, requireAdmin, async (req, res) => {
    try {
      if (!isMongoConnected) return res.json([]);
      const users = await User.find().select('-passwordHash').sort({ createdAt: -1 });
      res.json(users);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  });

  // Vite middleware in development or static serving in production
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(distPath, 'index.html'));
    });
  }

  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`Smart Wall Paint Visualizer server running on port ${PORT} [${isProd ? 'Production' : 'Development'}]`);
  });
}

startServer();
