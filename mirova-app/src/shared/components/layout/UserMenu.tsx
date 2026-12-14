"use client";

import Link from "next/link";
import { ChevronDown, LogOut, Settings2, UserRound } from "lucide-react";

import { LetterAvatar } from "@/shared/components/common/LetterAvatar";
import { Button } from "@/shared/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/shared/components/ui/dropdown-menu";
import { ROUTES } from "@/shared/constants/routes";
import { CURRENT_USER } from "@/shared/data/current-user";

export function UserMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="sm"
          className="h-9 gap-1.5 rounded-full pr-2 pl-1"
          aria-label="Hesab menyusu"
        >
          <LetterAvatar name={CURRENT_USER.name} size="sm" />
          <ChevronDown className="size-4 text-muted-foreground" aria-hidden="true" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <div className="flex items-center gap-3 px-2.5 py-2">
          <LetterAvatar name={CURRENT_USER.name} />
          <div className="min-w-0">
            <p className="truncate text-sm font-medium">{CURRENT_USER.name}</p>
            <p className="truncate text-xs text-muted-foreground">{CURRENT_USER.email}</p>
          </div>
        </div>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href={ROUTES.settings}>
            <UserRound aria-hidden="true" />
            Profil
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href={ROUTES.settings}>
            <Settings2 aria-hidden="true" />
            Parametrlər
          </Link>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild variant="destructive">
          <Link href={ROUTES.login}>
            <LogOut aria-hidden="true" />
            Çıxış
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
