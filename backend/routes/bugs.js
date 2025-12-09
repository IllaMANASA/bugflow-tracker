import express from 'express';
import { 
  createBug, 
  getBugs, 
  getBugById, 
  updateBug, 
  deleteBug, 
  getBugStats,
  getMyBugs
} from '../controllers/bugController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.use(authenticate); // All bug routes require authentication

router.post('/', createBug);
router.get('/', getBugs);
router.get('/stats', getBugStats);
router.get("/my-bugs", getMyBugs); 
router.get('/:id', getBugById);
router.put('/:id', updateBug);
router.delete('/:id', deleteBug);



export default router;