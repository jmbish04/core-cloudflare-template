export const etagCache = () => async (c: any, next: any) => { await next(); };
