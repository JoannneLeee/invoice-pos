import * as React from "react";
import { Controller, type RegisterOptions } from "react-hook-form";
import { Loader2 } from "lucide-react";
import { useDebouncedCallback } from "use-debounce";
import { Button } from "@/components/ui/button";
import {
  Popover, PopoverContent, PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList,
} from "@/components/ui/command";
import { cn } from "@/lib/utils";
import { useInfiniteProducts } from "../../api/queries";

type ProductSelectProps<FormValues> = {
  control: any;
  name: keyof FormValues & string;
  label?: string;
  placeholder?: string;
  getValue?: (p: any) => string;
  getLabel?: (p: any) => string;
  disabled?: boolean;
  rules?: RegisterOptions;
};

export function ProductSelectField<FormValues>({
  control,
  name,
  label = "Product",
  placeholder = "Search product...",
  getValue = (p) => p.name,
  getLabel = (p) => p.name,
  disabled,
  rules,
}: ProductSelectProps<FormValues>) {
  const [open, setOpen] = React.useState(false);
  const [search, setSearch] = React.useState("");
  const debounced = useDebouncedCallback((v: string) => setSearch(v), 300);

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } =
    useInfiniteProducts({ search, limit: 10 });

  const products = React.useMemo(
    () => data?.pages.flatMap((p) => p) ?? [],
    [data]
  );

  const onScroll = React.useCallback(
    (e: React.UIEvent<HTMLDivElement>) => {
      const el = e.currentTarget;
      const nearBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 40;
      if (nearBottom && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    },
    [fetchNextPage, hasNextPage, isFetchingNextPage]
  );

  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field, fieldState }) => {
        const selected = products.find((p) => getValue(p) === field.value) || null;

        return (
          <div className="flex flex-col gap-2">
            <label className={cn("text-sm font-medium", fieldState.error && "text-red-500")}>
              {label}
            </label>

            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger asChild>
                <Button
                  type="button"
                  variant="outline"
                  role="combobox"
                  aria-invalid={!!fieldState.error}
                  className={cn(
                    "w-full justify-between",
                    disabled && "opacity-60",
                    fieldState.error && "border-red-500 focus-visible:ring-red-500"
                  )}
                  disabled={disabled}
                >
                  {selected ? getLabel(selected) : "Select product"}
                </Button>
              </PopoverTrigger>

              <PopoverContent className="w-[320px] p-0">
                <Command shouldFilter={false}>
                  <CommandInput
                    placeholder={placeholder}
                    onValueChange={(v) => debounced(v)}
                  />
                  <CommandList className="max-h-64 overflow-auto" onScroll={onScroll}>
                    {isLoading ? (
                      <div className="flex items-center justify-center py-6">
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Loading...
                      </div>
                    ) : (
                      <>
                        <CommandEmpty>No products found.</CommandEmpty>
                        <CommandGroup>
                          {products.map((p) => {
                            const value = getValue(p);
                            const labelTxt = getLabel(p);
                            const isSelected = field.value === value;
                            return (
                              <CommandItem
                                key={value}
                                value={labelTxt}
                                onSelect={() => {
                                  field.onChange(value);
                                  setOpen(false);
                                }}
                              >
                                <div className="flex w-full items-center justify-between">
                                  <span>{labelTxt}</span>
                                  {isSelected && <span className="text-xs">Selected</span>}
                                </div>
                              </CommandItem>
                            );
                          })}
                        </CommandGroup>

                        {hasNextPage && (
                          <div className="flex items-center justify-center py-2">
                            {isFetchingNextPage ? (
                              <div className="flex items-center text-xs">
                                <Loader2 className="mr-2 h-3 w-3 animate-spin" />
                                Loading more...
                              </div>
                            ) : (
                              <Button
                                type="button"
                                variant="ghost"
                                size="sm"
                                onClick={() => fetchNextPage()}
                              >
                                Load more
                              </Button>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </CommandList>
                </Command>
              </PopoverContent>
            </Popover>

            {fieldState.error && (
              <p className="text-sm text-red-500">{fieldState.error.message}</p>
            )}
          </div>
        );
      }}
    />
  );
}
