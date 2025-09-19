import { getAccounts } from '@/lib/firestore-data';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import type { Account } from '@/lib/types';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { AddAccountSheet } from '@/components/accounts/add-account-sheet';

function AccountRow({ account }: { account: Account }) {
  return (
    <TableRow>
      <TableCell className="font-medium">{account.name}</TableCell>
      <TableCell>{account.type}</TableCell>
      <TableCell className="text-right font-medium">
        ${account.balance.toLocaleString()}
      </TableCell>
    </TableRow>
  );
}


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
                  <TableHead className="text-right">Balance</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {accounts.map((account) => (
                  <AccountRow key={account.id} account={account} />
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
