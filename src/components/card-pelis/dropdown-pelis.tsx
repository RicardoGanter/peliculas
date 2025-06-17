"use client"
import { ExternalLink } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

export const renderWatchButton = ({ movieData }: any) => {
 
  return (
    <div className="w-full">
      <Select onValueChange={(url) => window.open(url, '_blank')}>
        <SelectTrigger className="w-full bg-primary font-medium flex items-center justify-center gap-2">
          <ExternalLink className="w-4 h-4 text-primary-foreground" />
          <SelectValue placeholder="Ver Película" />
        </SelectTrigger>
        <SelectContent>
          {movieData.watchLinks.map((link: any, i: number) => (
            <SelectItem key={i} value={link.url}>
              {link.platform}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
};