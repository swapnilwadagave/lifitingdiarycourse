"use client";

import { useState } from "react";
import { format } from "date-fns";
import { CalendarIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

interface Props {
  selectedDateStr: string; // "yyyy-MM-dd"
}

export function WorkoutDatePicker({ selectedDateStr }: Props) {
  const [open, setOpen] = useState(false);
  const router = useRouter();
  const selectedDate = new Date(selectedDateStr);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger className="flex w-full items-center justify-start gap-2 rounded-lg border bg-background px-3 py-2 text-sm font-normal text-foreground shadow-xs hover:bg-accent hover:text-accent-foreground">
        <CalendarIcon className="h-4 w-4 text-muted-foreground" />
        {format(selectedDate, "do MMM yyyy")}
      </PopoverTrigger>
      <PopoverContent className="w-auto p-0" align="start">
        <Calendar
          mode="single"
          selected={selectedDate}
          onSelect={(date) => {
            if (date) {
              router.push(`/dashboard?date=${format(date, "yyyy-MM-dd")}`);
              setOpen(false);
            }
          }}
        />
      </PopoverContent>
    </Popover>
  );
}
