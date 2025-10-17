import {randomUUID} from "node:crypto";
import {Account} from "./Account";
import {Accounts} from "./Accounts";

export class CreateAccount {

    constructor(private readonly accounts: Accounts) {

    }
    public async runExec(owner : string) {
        const accountId = `account-${randomUUID()}`;
        const newAccount = new Account(accountId, owner);
        await this.accounts.save(newAccount);
        return newAccount;
    }
}
