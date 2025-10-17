export interface RateProvider {
    getJPYRate(): Promise<number>;
}

export class Frankfurter implements RateProvider {
    async getJPYRate() : Promise<number> {
        const host = 'api.frankfurter.dev';
        const resp = await fetch(`https://${host}/v1/latest?amount=1&from=EUR&to=JPY`);
        const data = await resp.json();
        return data.rates.JPY;
    }

}
