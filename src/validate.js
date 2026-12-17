function validate(body, partial = false) {
  const errors = [];
  const data = {};

  // POST and PUT need a title and level. 
  if (!partial || Object.hasOwn(body, 'title')) {
    if (!Object.hasOwn(body, 'title')) {
      errors.push('title is required');
    } else if (typeof body.title !== 'string' || body.title.trim() === '') {
      errors.push('title must be a non-empty string');
    } else {
      data.title = body.title;
    }
  }

  if (!partial || Object.hasOwn(body, 'level')) {
    const levels = ['beginner', 'intermediate', 'advanced'];
    if (!Object.hasOwn(body, 'level')) {
      errors.push('level is required');
    } else if (!levels.includes(body.level)) {
      errors.push('level must be one of: beginner, intermediate, advanced');
    } else {
      data.level = body.level;
    }
  }

  if (Object.hasOwn(body, 'instructor')) {
    if (typeof body.instructor !== 'string') {
      errors.push('instructor must be a string');
    } else {
      data.instructor = body.instructor;
    }
  }

  if (Object.hasOwn(body, 'credits')) {
    if (!Number.isInteger(body.credits) || body.credits < 1 || body.credits > 10) {
      errors.push('credits must be an integer from 1 to 10');
    } else {
      data.credits = body.credits;
    }
  }
  return { data, errors };
}

module.exports = { validate };
