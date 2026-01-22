"use client";

import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import type { Painting } from "@/lib/paintings";

interface PaintingCardProps {
  painting: Painting;
}

export function PaintingCard({ painting }: PaintingCardProps) {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Card className="group cursor-pointer overflow-hidden border-0 bg-transparent transition-all duration-500 hover:opacity-80">
          <CardContent className="p-0">
            <div className="relative aspect-[3/4] overflow-hidden bg-ink-100">
              <Image
                src={painting.image}
                alt={painting.title}
                fill
                className="object-cover grayscale transition-all duration-700 group-hover:grayscale-0"
              />
              {painting.sold && (
                <Badge className="absolute top-3 left-3 bg-ink-900 text-paper-50 text-[10px] tracking-[0.15em] font-normal rounded-none px-3 py-1">
                  SOLD
                </Badge>
              )}
            </div>
            <div className="py-4">
              <h3 className="text-sm font-light tracking-wide text-ink-900">
                {painting.title}
              </h3>
              <p className="text-xs text-ink-500 mt-1">{painting.medium}</p>
              <p className="text-sm font-light text-ink-800 mt-2">
                €{painting.price.toLocaleString()}
              </p>
            </div>
          </CardContent>
        </Card>
      </DialogTrigger>

      <DialogContent className="max-w-4xl bg-paper-50 border-ink-200 rounded-none p-0">
        <div className="grid md:grid-cols-2">
          <div className="relative aspect-[3/4] md:aspect-auto bg-ink-100">
            <Image
              src={painting.image}
              alt={painting.title}
              fill
              className="object-cover"
            />
          </div>
          <div className="p-8 flex flex-col justify-between">
            <div>
              <DialogHeader className="text-left">
                <DialogTitle className="text-2xl font-light tracking-wide text-ink-900">
                  {painting.title}
                </DialogTitle>
                <DialogDescription className="text-ink-500 text-sm mt-1">
                  {painting.year}
                </DialogDescription>
              </DialogHeader>
              <p className="text-ink-600 mt-6 leading-relaxed text-sm">
                {painting.description}
              </p>
              <div className="mt-6 space-y-2 text-sm text-ink-500">
                <p>{painting.medium}</p>
                <p>{painting.dimensions}</p>
              </div>
            </div>
            <div className="mt-8 pt-6 border-t border-ink-200">
              <p className="text-2xl font-light text-ink-900 mb-4">
                €{painting.price.toLocaleString()}
              </p>
              {painting.sold ? (
                <Button disabled className="w-full bg-ink-300 text-ink-500 rounded-none tracking-[0.15em] text-xs py-6">
                  SOLD
                </Button>
              ) : (
                <Button className="w-full bg-ink-900 hover:bg-blood-600 text-paper-50 rounded-none tracking-[0.15em] text-xs py-6 transition-colors duration-300">
                  INQUIRE
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
