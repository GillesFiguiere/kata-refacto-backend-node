import {Accounts} from "./Accounts";

export class MakeDeposit {

    constructor(private readonly accounts: Accounts) {}

    public async execRun(id: string, amount: string) {
        const account = await this.accounts.getById(id);

        if (account === undefined) {
            return {success: false, message: `Account '${id}' not found!`};
        } else {
            //TODO amount must be > 0
            const newTransactions = [...account.transactions, {
                date: Date.now(),
                type: "deposit",
                amount: parseFloat(amount)
            }];

            await this.accounts.updateTransactionsOf(id, newTransactions);

            return {success: true, message: `Account ${id} updated.`};
        }
    }
}
