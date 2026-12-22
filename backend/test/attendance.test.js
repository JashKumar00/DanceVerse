const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const express = require('express');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Class = require('../models/Class');
const Attendance = require('../models/Attendance');
const attendance = require('../routes/attendance');

let server;
process.env.JWT_SECRET = require('node:crypto').randomBytes(32).toString('hex');
before(async () => {
  const app = express();
  app.use(express.json());
  app.use('/attendance', attendance);
  server = app.listen(0, '127.0.0.1');
  await require('node:events').once(server, 'listening');
});
after(() => server.close());

const cases = [
  ['anonymous request', null, {}, 401],
  ['unrelated instructor', 'other', {}, 403],
  ['missing status', 'owner', { status: '' }, 400],
  ['unknown status', 'owner', { status: 'late' }, 400],
  ['unenrolled student', 'admin', { studentId: 'unknown' }, 400],
  ['class owner', 'owner', {}, 200],
  ['administrator', 'admin', { status: 'excused' }, 200]
];

for (const [name, id, overrides, expected] of cases) {
  test('mark attendance | ' + name, async t => {
    // Exercise the real Express route and token middleware, replacing only database calls.
    t.mock.method(User, 'findById', key => ({
      select: async () => ({ _id: key, role: key === 'admin' ? 'admin' : 'instructor' })
    }));
    t.mock.method(Class, 'findById', async () => ({
      createdBy: 'owner', enrolledStudents: ['student']
    }));
    const write = t.mock.method(Attendance, 'findOneAndUpdate', async (_, update) => update);
    const headers = { 'Content-Type': 'application/json' };
    if (id) headers.Authorization = 'Bearer ' + jwt.sign({ id }, process.env.JWT_SECRET);
    const body = { classId: 'class', studentId: 'student', status: 'present', ...overrides };
    const res = await fetch('http://127.0.0.1:' + server.address().port + '/attendance/mark', {
      method: 'POST', headers, body: JSON.stringify(body)
    });
    const result = await res.json();
    assert.equal(res.status, expected);
    assert.equal(write.mock.callCount(), expected === 200 ? 1 : 0);
    if (expected === 200) {
      assert.equal(result.data.status, body.status);
      assert.equal(result.data.markedBy, id);
    }
  });
}