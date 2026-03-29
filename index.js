const express= require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const authRoutes = require('./routes/auth');
const app= express()
const path = require("path");
const Interact = require("./models/Interact")

app.use(cors())
app.use(express.json())
app.use('/auth', authRoutes);

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

mongoose.connect('mongodb://localhost:27017/todolist')
.then(() => console.log('MongoDB connected'))
.catch(err => console.error('MongoDB connection error:', err));


const Task = mongoose.model('Task',{
    text:String,
    truc:String
})

// ...existing code...

// Récupérer toutes les tâches
app.get('/tasks', async (req, res) => {
    const tasks = await Task.find();
    res.json(tasks);
});
app.get('/interacts', async (req, res) => {
    const inter = await Interact.find();
    res.json(inter);
})

const Music = mongoose.model('Music', {
    titre: String,
    artist: String,
    main: String,
    album: String,
    cover: String
});

// Récupérer toutes les musiques
app.get('/musics', async (req, res) => {
    const musics = await Music.find();
    res.json(musics);
});

// Ajouter une nouvelle musique
app.post('/musics', async (req, res) => {
    const { titre, artist,main, album, cover } = req.body;
    const newMusic = new Music({ titre, artist,main, album, cover });
    await newMusic.save();
    res.status(201).json(newMusic);
});
// Ajouter une nouvelle tâche
app.post('/tasks', async (req, res) => {
    const { text } = req.body;
    const newTask = new Task({ text: req.body.text,truc:req.body.truc });
    await newTask.save();
    res.status(201).json(newTask);
});

// Supprimer une tâche
app.delete('/tasks/:id', async (req, res) => {
    const { id } = req.params;
    await Task.findByIdAndDelete(id);
    res.status(204).send();
});

// Modifier une tâche
app.put('/tasks/:id', async (req, res) => {
    const { id } = req.params;
    const { text } = req.body;
    const updatedTask = await Task.findByIdAndUpdate(id, { text }, { new: true });
    res.json(updatedTask);
});

// Démarrer le serveur
app.listen(3001, () => {
    console.log('Server running on port 3001');
});

// ...existing code...