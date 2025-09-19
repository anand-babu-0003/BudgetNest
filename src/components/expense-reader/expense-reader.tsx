"use client";

import { useState, useRef, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Upload, Scan, CheckCircle, XCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import Image from "next/image";
import { readExpenseReceipt } from "@/lib/actions";
import { ReadExpenseReceiptOutput } from "@/ai/flows/read-expense-receipt";
import { categories } from "@/lib/data";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";


export function ExpenseReader() {
  const [receiptImage, setReceiptImage] = useState<string | null>(null);
  const [extractedData, setExtractedData] = useState<ReadExpenseReceiptOutput | null>(null);
  const [fileName, setFileName] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (e) => {
        setReceiptImage(e.target?.result as string);
        setExtractedData(null); // Reset extracted data when new image is selected
      };
      reader.readAsDataURL(file);
    }
  };

  const handleProcessReceipt = async () => {
    if (!receiptImage) {
      toast({
        variant: "destructive",
        title: "No Image",
        description: "Please select a receipt image first.",
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await readExpenseReceipt(receiptImage);
      if (result.data) {
        setExtractedData(result.data);
        toast({
          title: "Success",
          description: "Receipt details extracted successfully.",
        });
      } else {
        throw new Error(result.error || "Failed to extract details.");
      }
    } catch (error: any) {
      setExtractedData(null);
      toast({
        variant: "destructive",
        title: "Extraction Failed",
        description: error.message || "An unexpected error occurred.",
      });
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleSaveTransaction = () => {
    if (!extractedData) return;
    // Here you would typically call an action to save the transaction to your database
    console.log("Saving transaction:", extractedData);
    toast({
      title: "Transaction Saved",
      description: `${extractedData.description} for $${extractedData.amount} has been saved.`,
    });
    // Reset state after saving
    setReceiptImage(null);
    setExtractedData(null);
    setFileName(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const handleCategoryChange = (category: string) => {
    if (extractedData) {
        setExtractedData({...extractedData, category});
    }
  }


  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Upload Receipt</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="receipt-upload">Receipt Image</Label>
            <div
              className="relative flex justify-center items-center w-full h-64 border-2 border-dashed border-muted-foreground/50 rounded-lg cursor-pointer hover:bg-muted/50"
              onClick={() => fileInputRef.current?.click()}
            >
              {receiptImage ? (
                <Image src={receiptImage} alt="Receipt preview" fill className="object-contain rounded-lg p-2" />
              ) : (
                <div className="text-center text-muted-foreground">
                  <Upload className="mx-auto h-12 w-12" />
                  <p>Click to upload or drag and drop</p>
                  <p className="text-xs">PNG, JPG, or WEBP</p>
                </div>
              )}
            </div>
            <Input
              id="receipt-upload"
              type="file"
              ref={fileInputRef}
              className="hidden"
              onChange={handleFileChange}
              accept="image/png, image/jpeg, image/webp"
            />
             {fileName && <p className="text-sm text-muted-foreground">File: {fileName}</p>}
          </div>
          <Button onClick={handleProcessReceipt} disabled={isLoading || !receiptImage} className="w-full">
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Scan className="mr-2 h-4 w-4" />
            )}
            Process Receipt
          </Button>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Extracted Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {isLoading ? (
             <div className="flex flex-col items-center justify-center h-full text-muted-foreground">
                <Loader2 className="h-12 w-12 animate-spin text-primary" />
                <p className="mt-4">Analyzing your receipt...</p>
             </div>
          ) : extractedData ? (
            <div className="space-y-4">
                 <div>
                    <Label htmlFor="description">Description</Label>
                    <Input id="description" value={extractedData.description} readOnly />
                </div>
                <div>
                    <Label htmlFor="amount">Amount ($)</Label>
                    <Input id="amount" type="number" value={extractedData.amount} readOnly />
                </div>
                <div>
                    <Label htmlFor="category">Category</Label>
                     <Select onValueChange={handleCategoryChange} value={extractedData.category}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                        </SelectTrigger>
                        <SelectContent>
                        {categories.map((cat) => (
                            <SelectItem key={cat} value={cat}>{cat}</SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
              <XCircle className="h-12 w-12" />
              <p className="mt-4">No data extracted yet.</p>
              <p className="text-sm">Upload a receipt and click "Process Receipt" to see the results.</p>
            </div>
          )}
        </CardContent>
        {extractedData && !isLoading && (
            <CardFooter>
                 <Button onClick={handleSaveTransaction} className="w-full">
                    <CheckCircle className="mr-2 h-4 w-4" />
                    Save Transaction
                </Button>
            </CardFooter>
        )}
      </Card>
    </div>
  );
}
