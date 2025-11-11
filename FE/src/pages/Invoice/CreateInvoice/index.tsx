import { Link } from "react-router-dom";
import { Controller } from "react-hook-form";
import { format } from "date-fns";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import useCreateInvoice from "./hooks/useCreateInvoice";
import { ProductSelectField } from "./components/ProductSelect";

const CreateInvoice = () => {
  const { form, handleSubmitForm } = useCreateInvoice();

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6 flex flex-col gap-3 sm:mb-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Create Invoice
            </h1>
            <p className="text-sm text-muted-foreground">
              Fill the details below and submit to create a new invoice.
            </p>
          </div>
          <div className="flex gap-3">
            <Button asChild variant="ghost" className="hover:shadow">
              <Link to="/">Cancel</Link>
            </Button>
          </div>
        </div>

        <div className="grid gap-6">
          <Card className="md:col-span-2 border-border/60 shadow-sm">
            <CardContent className="pt-6">
              <Form {...form}>
                <form onSubmit={handleSubmitForm} className="space-y-6">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="invoice_no"
                      rules={{ required: "Invoice No is required" }}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormLabel>Invoice No</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Input Invoice No..."
                              {...field}
                              className={cn(
                                fieldState.invalid &&
                                  "border-red-500 focus-visible:ring-red-500"
                              )}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />

                    <Controller
                      control={form.control}
                      name="date"
                      rules={{ required: "Date is required" }}
                      render={({ field, fieldState }) => (
                        <FormItem className="flex flex-col">
                          <FormLabel>Date</FormLabel>
                          <Popover>
                            <PopoverTrigger asChild>
                              <FormControl>
                                <Button
                                  variant="outline"
                                  className={cn(
                                    "w-full justify-start text-left font-normal",
                                    !field.value && "text-muted-foreground",
                                    fieldState.invalid &&
                                      "border-red-500 focus-visible:ring-red-500"
                                  )}
                                  type="button"
                                >
                                  {field.value
                                    ? format(field.value, "PPP")
                                    : "Pick a date"}
                                </Button>
                              </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="p-0" align="start">
                              <Calendar
                                mode="single"
                                selected={field.value ?? undefined}
                                onSelect={(d) => field.onChange(d ?? null)}
                              />
                            </PopoverContent>
                          </Popover>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="customer"
                      rules={{ required: "Customer is required" }}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormLabel>Customer</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Input Customer..."
                              {...field}
                              className={cn(
                                fieldState.invalid &&
                                  "border-red-500 focus-visible:ring-red-500"
                              )}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="salesperson"
                      rules={{ required: "Salesperson is required" }}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormLabel>Salesperson</FormLabel>
                          <FormControl>
                            <Input
                              placeholder="Input Salesperson..."
                              {...field}
                              className={cn(
                                fieldState.invalid &&
                                  "border-red-500 focus-visible:ring-red-500"
                              )}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <FormField
                      control={form.control}
                      name="payment_type"
                      rules={{ required: "Payment type is required" }}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormLabel>Payment Type</FormLabel>
                          <Select
                            value={field.value}
                            onValueChange={field.onChange}
                          >
                            <FormControl>
                              <SelectTrigger
                                className={cn(
                                  fieldState.invalid && "border-red-500"
                                )}
                              >
                                <SelectValue placeholder="Select payment type" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="debit">Debit</SelectItem>
                              <SelectItem value="credit">Credit</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />

                    <ProductSelectField
                      control={form.control}
                      name="product"
                      label="Product"
                      getValue={(p) => p.name}
                      getLabel={(p) => `${p.name}`}
                      rules={{ required: "Product is required" }}
                    />
                  </div>
                  <div className="grid gap-4 sm:max-w-xs">
                    <FormField
                      control={form.control}
                      name="quantity"
                      rules={{
                        required: "Quantity is required",
                        validate: (value) =>
                          Number(value) > 0 ||
                          "Quantity must be greater than 0",
                      }}
                      render={({ field, fieldState }) => (
                        <FormItem>
                          <FormLabel>Quantity</FormLabel>
                          <FormControl>
                            <Input
                              type="number"
                              min={0}
                              placeholder="Input Quantity..."
                              {...field}
                              className={cn(
                                fieldState.error &&
                                  "border-red-500 focus-visible:ring-red-500"
                              )}
                            />
                          </FormControl>
                          <FormMessage className="text-red-500" />
                        </FormItem>
                      )}
                    />
                  </div>
                  <FormField
                    control={form.control}
                    name="notes"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Notes</FormLabel>
                        <FormControl>
                          <Textarea
                            placeholder="Input notes..."
                            rows={4}
                            className="resize-none"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <Button
                      type="submit"
                      className="rounded-md px-5 font-medium shadow-sm hover:shadow"
                    >
                      Submit
                    </Button>
                  </div>
                </form>
              </Form>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default CreateInvoice;
