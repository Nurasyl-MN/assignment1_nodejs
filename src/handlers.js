const { randomUUID } = require('node:crypto');
const { name, group, variant, resource } = require('./config');
const { readAll, writeAll } = require('./storage');
const { validate } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

function info(req, res) {
  const data = {
    name: name,
    group: group,
    variant: variant,
    resource: resource,
    endpoints: [
      'GET /',
      'GET /api/courses',
      'GET /api/courses/:id',
      'POST /api/courses',
      'PUT /api/courses/:id',
      'PATCH /api/courses/:id',
      'DELETE /api/courses/:id'
    ]
  };
  sendJson(res, 200, { data: data });
}

async function list(req, res, url) {
  let courses = await readAll();
  const level = url.searchParams.get('level');

  if (level !== null) {
    courses = courses.filter(course => course.level.toLowerCase() === level.toLowerCase());
  }

  sendJson(res, 200, { count: courses.length, data: courses });
}

async function getOne(req, res, id) {
  const courses = await readAll();
  const course = courses.find(course => course.id === id);

  if (!course) {
    return sendError(res, 404, 'Record not found');
  }

  sendJson(res, 200, { data: course });
}

async function getValidBody(req, res, partial) {
  const parsed = await parseBody(req);
  if (parsed.error) {
    sendError(res, 400, parsed.error);
    return null;
  }

  const result = validate(parsed.body, partial);
  if (result.errors.length > 0) {
    sendError(res, 400, 'Validation failed', result.errors);
    return null;
  }

  return result.data;
}

async function create(req, res) {
  const data = await getValidBody(req, res, false);
  if (data === null) return;

  const courses = await readAll();
  const now = new Date().toISOString();

  const course = {
    id: randomUUID(),
    ...data,
    createdAt: now,
    updatedAt: now
  };

  courses.push(course);
  await writeAll(courses);

  sendJson(res, 201, { data: course }, {
    Location: '/api/courses/' + course.id
  });
}

async function change(req, res, id, partial) {
  const courses = await readAll();
  const index = courses.findIndex(course => course.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Record not found');
  }

  const data = await getValidBody(req, res, partial);
  if (data === null) return;

  const old = courses[index];
  let course;

  if (partial) {
    // PATCH keeps fields that were not sent.
    course = { ...old, ...data };
  } else {
    // PUT replaces the old fields.
    course = { ...data };
  }

  course.id = old.id;
  course.createdAt = old.createdAt;
  course.updatedAt = new Date().toISOString();

  courses[index] = course;
  await writeAll(courses);

  sendJson(res, 200, { data: course });
}

async function remove(req, res, id) {
  const courses = await readAll();
  const index = courses.findIndex(course => course.id === id);

  if (index === -1) {
    return sendError(res, 404, 'Record not found');
  }

  courses.splice(index, 1);
  await writeAll(courses);
  sendJson(res, 204);
}

module.exports = { info, list, getOne, create, change, remove };
