import { getAccounts } from '@/lib/firestore-data';
import { AddAccountSheet } from '@/components/accounts/add-account-sheet';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AccountActions } from '@/components/accounts/account-actions';
import type { Account } from '@/lib/types';


export default async function AccountsPage() {
  const accounts = await getAccounts();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Accounts</h1>
          <p className="text-muted-foreground">
            Manage your connected bank accounts, cash, and credit cards.
          </p>
        </div>
        <AddAccountSheet />
      </div>

      {accounts.length > 0 ? (
        <Card>
          <CardHeader>
            <CardTitle>Your Accounts</CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>Balance</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {accounts.map((account) => (
                  <TableRow key={account.id}>
                    <TableCell className="font-medium">{account.name}</TableCell>
                    <TableCell>{account.type}</TableCell>
                    <TableCell className="font-medium">
                      ${account.balance.toLocaleString()}
                    </TableCell>
                    <TableCell className="text-right">
                       <AccountActions account={account} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      ) : (
        <Card>
          <CardHeader>
            <CardTitle>No Accounts Found</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-10">
              <p className="text-muted-foreground mb-4">
                You haven't added any accounts yet.
              </p>
              <AddAccountSheet />
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
