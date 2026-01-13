/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import router from '@adonisjs/core/services/router'
import { HTTP_STATUS, ERROR_CODES, ERROR_MESSAGES, API_ENDPOINTS } from '@repo/constants'

router.get('/', async () => {
  return {
    hello: 'world',
    message: 'AdonisJS v6 API with shared constants',
    status: HTTP_STATUS.OK,
    endpoints: {
      users: API_ENDPOINTS.USERS,
      meetings: API_ENDPOINTS.MEETINGS,
    },
  }
})

// Example route using constants
router.get('/example', async ({ response }) => {
  return response.status(HTTP_STATUS.OK).json({
    message: 'Example route using shared constants',
    constants: {
      httpStatus: {
        ok: HTTP_STATUS.OK,
        notFound: HTTP_STATUS.NOT_FOUND,
        internalError: HTTP_STATUS.INTERNAL_SERVER_ERROR,
      },
      errorCodes: {
        notFound: ERROR_CODES.NOT_FOUND,
        authRequired: ERROR_CODES.AUTH_REQUIRED,
      },
    },
  })
})

// Example error route
router.get('/error-example', async ({ response }) => {
  return response.status(HTTP_STATUS.NOT_FOUND).json({
    error: ERROR_MESSAGES[ERROR_CODES.NOT_FOUND],
    code: ERROR_CODES.NOT_FOUND,
  })
})
