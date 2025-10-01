"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar as CalendarIcon } from "lucide-react";
import { useState } from "react";

interface YearPickerProps {
  value?: number;
  onValueChange: (value: number | undefined) => void;
  placeholder?: string;
  label?: string;
  fromYear?: number;
  toYear?: number;
}

export function YearPicker({
  value,
  onValueChange,
  placeholder = "Select year",
  label,
  fromYear = 1900,
  toYear = new Date().getFullYear()
}: YearPickerProps) {
  const [open, setOpen] = useState(false);

  // Generate years array from fromYear to toYear (descending order)
  const years = Array.from(
    { length: toYear - fromYear + 1 },
    (_, i) => toYear - i
  );

  const handleYearSelect = (year: string) => {
    const yearNumber = parseInt(year);
    onValueChange(yearNumber);
    setOpen(false);
  };

  const handleClear = () => {
    onValueChange(undefined);
    setOpen(false);
  };

  return (
    <div className="space-y-2">
      {label && <Label>{label}</Label>}
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className="w-full justify-start text-left font-normal"
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {value ? value.toString() : placeholder}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-80 p-0" align="start">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-medium">Select Year</h4>
              {value && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleClear}
                  className="h-8 px-2"
                >
                  Clear
                </Button>
              )}
            </div>
            <div className="max-h-60 overflow-y-auto">
              <div className="grid grid-cols-4 gap-2">
                {years.map((year) => (
                  <Button
                    key={year}
                    variant={value === year ? "default" : "ghost"}
                    size="sm"
                    onClick={() => handleYearSelect(year.toString())}
                    className="h-8"
                  >
                    {year}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
