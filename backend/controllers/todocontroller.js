const { Todo } = require('../models');

module.exports = {
  async getAll(req, res, next) {
    try {
      const todos = await Todo.findAll();
      res.json(todos);
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const { title, description } = req.body;
      if (!title || title.trim() === '') {
        return res.status(400).json({ error: 'Title is required' });
      }
      const todo = await Todo.create({ title, description });
      res.status(201).json(todo);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const { id } = req.params;
      const { title, description, completed } = req.body;
      const todo = await Todo.findByPk(id);
      if (!todo) return res.status(404).json({ error: 'Todo not found' });
      await todo.update({ title, description, completed });
      res.json(todo);
    } catch (err) {
      next(err);
    }
  },

  async remove(req, res, next) {
    try {
      const { id } = req.params;
      const todo = await Todo.findByPk(id);
      if (!todo) return res.status(404).json({ error: 'Todo not found' });
      await todo.destroy();
      res.status(204).send();
    } catch (err) {
      next(err);
    }
  },
};
