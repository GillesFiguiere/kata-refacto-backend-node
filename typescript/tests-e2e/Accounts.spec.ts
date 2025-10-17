import {describe, expect, it} from "vitest";
import {Application} from "../src/Application";
import supertest from "supertest";


describe("Accounts", () => {
    const app = new Application();
    const supertestApp = supertest(app.expressApp);

    async function createAccount() {
        return await supertestApp
            .post("/accounts")
            .set("Accept", "application/json") // use set() to add headers to the request
            .set("Content-Type", "application/json")
            .send({
                // request body
            });
    }

    it('should create a new account', async () => {
        const response = await createAccount();

        // Make assertions on 'response.status' and 'response.body'
        // Response body example:
        // {
        //     accountId: '6645b7ae2d4e3ffe018f0ba2',
        //     message: 'Account created.'
        // }
        expect(response.status).toEqual(200);
        expect(response.body.message).toEqual("Account created.");
        expect(response.body.accountId).not.empty;
    });

    it('should get an existing account', async () => {
        // Implement this test
        // Response body example:
        // {
        //     "owner": "John Doe",
        //     "balance": 2.5,
        //     "currency": "EUR"
        // }
        const response = await createAccount();
        const accountResponse = await supertestApp
            .get(`/accounts/${response.body.accountId}`)
            .set("Accept", "application/json") // use set() to add headers to the request
            .set("Content-Type", "application/json")
            .send({
                // request body
            });
        expect(accountResponse.status).toEqual(200);
        expect(accountResponse.body).toEqual({
            "owner": "Jérémy Sorant",
            "balance": 0,
            "currency": "EUR"
        });

    });

    it('should return error if the account does not exist', async () => {
        const accountResponse = await supertestApp
            .get(`/accounts/000000000000000000000000`)
            .set("Accept", "application/json") // use set() to add headers to the request
            .set("Content-Type", "application/json")
            .send({
                // request body
            });
        expect(accountResponse.status).toEqual(500);
        expect(accountResponse.body).toEqual({
            "owner": "Jérémy Sorant",
            "balance": 0,
            "currency": "EUR"
        });
    });
});
