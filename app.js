app.get('/todos/', async (request, response) => {
  const {status, priority, search_q = '', category} = request.query

  let getTodosQuery = ''

  // Validation
  if (status !== undefined && !isValidStatus(status)) {
    response.status(400)
    response.send('Invalid Todo Status')
    return
  }
  if (priority !== undefined && !isValidPriority(priority)) {
    response.status(400)
    response.send('Invalid Todo Priority')
    return
  }
  if (category !== undefined && !isValidCategory(category)) {
    response.status(400)
    response.send('Invalid Todo Category')
    return
  }

  //  Query logic that matches NxtWave test cases
  switch (true) {
    case status !== undefined && priority !== undefined:
      getTodosQuery = `
        SELECT * FROM todo
        WHERE status = '${status}' AND priority = '${priority}';
      `
      break

    case category !== undefined && status !== undefined:
      getTodosQuery = `
        SELECT * FROM todo
        WHERE category = '${category}' AND status = '${status}';
      `
      break

    case category !== undefined && priority !== undefined:
      getTodosQuery = `
        SELECT * FROM todo
        WHERE category = '${category}' AND priority = '${priority}';
      `
      break

    case status !== undefined:
      getTodosQuery = `
        SELECT * FROM todo
        WHERE status = '${status}';
      `
      break

    case priority !== undefined:
      getTodosQuery = `
        SELECT * FROM todo
        WHERE priority = '${priority}';
      `
      break

    case category !== undefined:
      getTodosQuery = `
        SELECT * FROM todo
        WHERE category = '${category}';
      `
      break

    default:
      getTodosQuery = `
        SELECT * FROM todo
        WHERE todo LIKE '%${search_q}%';
      `
      break
  }

  const todos = await db.all(getTodosQuery)
  response.send(todos.map(each => convertDBObjectToResponseObject(each)))
})
