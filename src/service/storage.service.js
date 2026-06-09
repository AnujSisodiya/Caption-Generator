const ImageKit = require('@imagekit/nodejs');

let client;
function getClient() {
    if (!client) {
        if (!process.env.IMAGEKIT_API_KEY || !process.env.IMAGEKIT_PUBLIC_KEY || !process.env.IMAGEKIT_URL_ENDPOINT) {
            throw new Error("ImageKit configuration keys (IMAGEKIT_API_KEY, IMAGEKIT_PUBLIC_KEY, IMAGEKIT_URL_ENDPOINT) are missing in environment variables.");
        }
        client = new ImageKit({
            publicKey: process.env.IMAGEKIT_PUBLIC_KEY,
            privateKey: process.env.IMAGEKIT_API_KEY,
            urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT
        });
    }
    return client;
}

async function uploadFile(file, filename) {
    const response = await getClient().upload({
        file: file,
        filename: filename
    });
    return response;
}

module.exports = uploadFile;