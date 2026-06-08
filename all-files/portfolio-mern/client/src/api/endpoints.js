import api from './client';

export const Projects = {
  list:   (params)         => api.get('/projects', { params }).then(r => r.data),
  get:    (id)             => api.get(`/projects/${id}`).then(r => r.data),
  create: (payload)        => api.post('/projects', payload).then(r => r.data),
  update: (id, payload)    => api.put(`/projects/${id}`, payload).then(r => r.data),
  remove: (id)             => api.delete(`/projects/${id}`).then(r => r.data),
};

export const Certs = {
  list:   ()              => api.get('/certifications').then(r => r.data),
  create: (p)             => api.post('/certifications', p).then(r => r.data),
  update: (id, p)         => api.put(`/certifications/${id}`, p).then(r => r.data),
  remove: (id)            => api.delete(`/certifications/${id}`).then(r => r.data),
};

export const Skills = {
  list:   ()              => api.get('/skills').then(r => r.data),
  create: (p)             => api.post('/skills', p).then(r => r.data),
  update: (id, p)         => api.put(`/skills/${id}`, p).then(r => r.data),
  remove: (id)            => api.delete(`/skills/${id}`).then(r => r.data),
};

export const Contact = {
  send:   (p)             => api.post('/contact', p).then(r => r.data),
  list:   ()              => api.get('/contact').then(r => r.data),
  markRead: (id)          => api.patch(`/contact/${id}/read`).then(r => r.data),
  remove: (id)            => api.delete(`/contact/${id}`).then(r => r.data),
};

export const Visitor = {
  hit:    ()              => api.get('/visitor').then(r => r.data),
};

export const GitHub = {
  activity: (user)        => api.get(`/github/${user}`).then(r => r.data),
};
