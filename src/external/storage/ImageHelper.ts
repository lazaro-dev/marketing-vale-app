
export class ImageHelper {
    static getRandomFileName() {
        const timestamp = new Date().toISOString().replace(/[-:.]/g, "");
        const random = ("" + Math.random()).substring(2, 8);

        return timestamp + random;
    }
}