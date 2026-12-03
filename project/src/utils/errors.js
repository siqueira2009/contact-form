export function createError(status, message, extra) {
    const currError = new Error;

    currError.message = message;
    currError.status = status;
    if (extra) currError.extra = extra;

    return currError;
}