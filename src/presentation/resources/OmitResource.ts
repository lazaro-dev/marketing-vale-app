export class OmitResource {
    static excludeField<T, Key extends keyof T>(
        item: T | null,
        keys: Key[]
    ): Omit<T, Key> | null {

        if (!item) return null;

        for (let key of keys) {
            delete item[key]
        }

        return item;
    }

    static excludeFieldArray<T, Key extends keyof T>(
        items: T[],
        keys: Key[]
    ): Omit<T, Key>[] {

        for (let item of items) {
            for (let key of keys) {
                delete item[key]
            }
        }

        return items
    }
}