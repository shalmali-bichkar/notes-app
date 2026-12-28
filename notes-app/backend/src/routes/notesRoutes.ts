import { Router } from 'express';
import { getNotes, createNote, updateNote, deleteNote, updateNoteTag, deleteNoteTag, updateAndDeleteNoteTags } from '../controllers/notesController.js'

const router = Router();

router.get('/', getNotes);
router.post('/', createNote);
router.patch('/:id', updateNote);
router.delete('/:id', deleteNote);
router.patch('/:noteId/tags', updateAndDeleteNoteTags)
router.patch('/:noteId/:tagId', updateNoteTag )
router.delete('/:noteId/:tagId', deleteNoteTag )
export default router;