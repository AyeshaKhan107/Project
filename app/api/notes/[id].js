import dbConnect from '../../../lib/dbConnect';
import Note from '../../../models/Note';
export default async function handler(req, res){
  const { method } = req;
  const { id } = req.query;
  await dbConnect();
  if (method === 'GET'){
    const note = await Note.findById(id);
    if (!note) return res.status(404).json({ error: 'Not found' });
    res.status(200).json(note);
  } else if (method === 'PUT'){
    try {
      const note = await Note.findByIdAndUpdate(id, req.body, { new: true, runValidators: true });
      if (!note) return res.status(404).json({ error: 'Not found' });
      res.status(200).json(note);
    } catch (err){
      res.status(400).json({ error: err.message });
    }
  } else if (method === 'DELETE'){
    try {
      const note = await Note.findByIdAndDelete(id);
      if (!note) return res.status(404).json({ error: 'Not found' });
      res.status(200).json({ success: true });
    } catch (err){
      res.status(400).json({ error: err.message });
    }
  } else {
    res.setHeader('Allow', ['GET','PUT','DELETE']);
    res.status(405).end(`Method ${method} Not Allowed`);
  }
}
