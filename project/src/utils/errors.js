// Function that creates an error with custom fields
export function createError(status, message, extra) {
    const currError = new Error; // Creates the error

    // Create the custom fields and return it
    currError.message = message;
    currError.status = status;
    if (extra) currError.extra = extra;
    return currError;
}