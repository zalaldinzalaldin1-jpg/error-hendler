export const successResponse = (res, data, message = 'Completed', statusCode = 200) => {
    return res.status(statusCode).json({
        statusCode,
        message: `${message} successfully`,
        data
    })
}