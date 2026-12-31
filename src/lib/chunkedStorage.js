// Some iOS releases refuse SecureStore values over ~2048 bytes; 600 chars stays under it even at 3 bytes each.
const CHUNK = 600;

export function createChunkedStorage(store) {
    const count = async (key) => Number(await store.getItemAsync(key)) || 0;

    const removeFrom = async (key, start, end) => {
        for (let i = start; i < end; i++) await store.deleteItemAsync(`${key}.${i}`);
    };

    return {
        async getItem(key) {
            const total = await count(key);
            if (!total) return null;

            const parts = [];
            for (let i = 0; i < total; i++) parts.push(await store.getItemAsync(`${key}.${i}`));

            return parts.includes(null) ? null : parts.join("");
        },

        async setItem(key, value) {
            const oldTotal = await count(key);
            const total = Math.ceil(value.length / CHUNK);

            for (let i = 0; i < total; i++) {
                await store.setItemAsync(`${key}.${i}`, value.slice(i * CHUNK, (i + 1) * CHUNK));
            }
            await store.setItemAsync(key, String(total));
            await removeFrom(key, total, oldTotal);
        },

        async removeItem(key) {
            const total = await count(key);
            await store.deleteItemAsync(key);
            await removeFrom(key, 0, total);
        },
    };
}
