const router=require('express').Router();
const auth=require('../middleware/authMiddleware');
const tasks=require('../controllers/taskController');
router.use(auth);
router.route('/').get(tasks.list).post(tasks.create);
router.route('/:id').put(tasks.update).delete(tasks.remove);
module.exports=router;
