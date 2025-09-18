const express = require('express');
const router = express.Router();
const database = require('./database');

// --------- CRIAR ALUNO ----------
router.post('/alunos', (req, res) => {
  const { aluno, email, turma } = req.body;
  database.query(
    'INSERT INTO alunos (aluno, email, turma) VALUES (?, ?, ?)',
    [aluno, email, turma],
    (err, result) => {
      if (err) return res.status(500).json(err);
      res.status(201).json({ id: result.insertId, aluno, email, turma });
    }
  );
});

// --------- LER TODOS ALUNOS ----------
router.get('/alunos', (req, res) => {
  database.query('SELECT * FROM alunos', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// --------- LER UM ALUNO PELO ID ----------
router.get('/alunos/:id', (req, res) => {
  const { id } = req.params;
  database.query('SELECT * FROM alunos WHERE id = ?', [id], (err, results) => {
    if (err) return res.status(500).json(err);
    if (results.length === 0) return res.status(404).json({ msg: 'Aluno não encontrado' });
    res.json(results[0]);
  });
});

// --------- ATUALIZAR ALUNO ----------
router.put('/alunos/:id', (req, res) => {
  const { id } = req.params;
  const { aluno, email, turma } = req.body;
  database.query(
    'UPDATE alunos SET aluno = ?, email = ?, turma = ? WHERE id = ?',
    [aluno, email, turma, id],
    (err) => {
      if (err) return res.status(500).json(err);
      res.json({ id, aluno, email, turma });
    }
  );
});

// --------- DELETAR ALUNO ----------
router.delete('/alunos/:id', (req, res) => {
  const { id } = req.params;
  database.query('DELETE FROM alunos WHERE id = ?', [id], (err) => {
    if (err) return res.status(500).json(err);
    res.json({ msg: 'Aluno deletado', id });
  });
});

module.exports = router;
