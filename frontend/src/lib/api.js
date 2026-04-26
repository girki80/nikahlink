const BASE = '/api';
const tok = () => localStorage.getItem('nl_token');
const req = async (method, path, body) => {
  const h = { 'Content-Type': 'application/json' };
  if (tok()) h['Authorization'] = 'Bearer ' + tok();
  const res = await fetch(BASE + path, { method, headers: h, body: body ? JSON.stringify(body) : undefined });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || 'Request failed');
  return data;
};
export const api = { get: p => req('GET',p), post: (p,b) => req('POST',p,b), patch: (p,b) => req('PATCH',p,b), delete: p => req('DELETE',p) };

export const authApi = {
  register: d  => api.post('/auth/register', d),
  login:    d  => api.post('/auth/login', d),
  me:       () => api.get('/auth/me'),
};
export const profileApi = {
  me:     ()  => api.get('/profiles/me'),
  create: d   => api.post('/profiles', d),
  update: d   => api.patch('/profiles/me', d),
  getById: id => api.get(`/profiles/${id}`),
};
export const matchApi   = { browse: p => api.get('/matches?' + new URLSearchParams(p)) };
export const interestApi = {
  send:    d  => api.post('/interests', d),
  list:    t  => api.get(`/interests?type=${t}`),
  respond: (id,d) => api.patch(`/interests/${id}`, d),
};
export const subApi = {
  plans:      ()  => api.get('/subscriptions/plans'),
  my:         ()  => api.get('/subscriptions/my'),
  initialize: pk  => api.post('/subscriptions/initialize', { planKey: pk }),
  verify:     ref => api.post('/subscriptions/verify', { reference: ref }),
};
export const notifApi = {
  list:    ()  => api.get('/notifications'),
  readAll: ()  => api.patch('/notifications/read-all'),
};
export const convoApi = {
  list:        ()         => api.get('/conversations'),
  messages:    id         => api.get(`/conversations/${id}/messages`),
  sendMessage: (id, content) => api.post(`/conversations/${id}/messages`, { content }),
};
export const adminApi = {
  stats:          ()      => api.get('/admin/stats'),
  pendingProfiles:()      => api.get('/admin/profiles/pending'),
  allProfiles:    s       => api.get(`/admin/profiles${s ? '?status='+s : ''}`),
  approveProfile: id      => api.patch(`/admin/profiles/${id}/approve`),
  rejectProfile:  (id,r)  => api.patch(`/admin/profiles/${id}/reject`, { reason: r }),
  editProfile:    (id,d)  => api.patch(`/admin/profiles/${id}`, d),
  users:          p       => api.get('/admin/users?' + new URLSearchParams(p)),
  suspend:        (id,r)  => api.patch(`/admin/users/${id}/suspend`, { reason: r }),
  unsuspend:      id      => api.patch(`/admin/users/${id}/unsuspend`),
};
