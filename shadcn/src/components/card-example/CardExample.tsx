import { useEffect, useRef, useState } from "react"

import {
  Card,
  CardAction,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { EllipsisVertical, Eye, FileArchive, Trash } from "lucide-react"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"

const CardExample = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close the dropdown when the user clicks outside of the menu area
  useEffect(() => {
    if (!isMenuOpen) return

    const handleOutsideClick = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMenuOpen(false)
      }
    }

    document.addEventListener("mousedown", handleOutsideClick)
    return () => document.removeEventListener("mousedown", handleOutsideClick)
  }, [isMenuOpen])

  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        {/* <CardHeader className="flex-row items-center gap-2 border-b"> */}
        <CardTitle className="text-lg">Card Example</CardTitle>

        <CardAction>
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              aria-label="Open options"
              className="text-muted-foreground hover:bg-muted focus-visible:ring-ring inline-flex h-9 w-9 items-center justify-center rounded-full border transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2"
              onClick={() => setIsMenuOpen((prev) => !prev)}
            >
              <EllipsisVertical size={16} />
            </button>

            {isMenuOpen && (
              <div className="absolute right-0 top-11 z-10 w-40 rounded-md border bg-background text-sm shadow-lg">
                <button
                  type="button"
                  className="hover:bg-muted flex w-full items-center gap-2 px-3 py-2 text-left transition"
                >
                  <FileArchive size={14} />
                  Download zip
                </button>
                <button
                  type="button"
                  className="hover:bg-muted flex w-full items-center gap-2 px-3 py-2 text-left transition"
                >
                  <Eye size={14} />
                  Preview all
                </button>
                <button
                  type="button"
                  className="hover:bg-muted text-destructive flex w-full items-center gap-2 px-3 py-2 text-left transition"
                >
                  <Trash size={14} />
                  Delete all
                </button>
              </div>
            )}
          </div>
        </CardAction>
      </CardHeader>

      <CardContent className="flex flex-col gap-4">
        <div className="overflow-hidden rounded-xl border">
          <img
            src="https://raw.githubusercontent.com/mantinedev/mantine/master/.demo/images/bg-8.png"
            alt="Norway"
            className="h-40 w-full object-cover"
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-base font-semibold">Norway Fjord Adventures</p>
          </div>
          <Badge variant="default">On Sale</Badge>
        </div>

        <p className="text-muted-foreground text-sm leading-relaxed">
          With Fjord Tours you can explore more of the magical fjord landscapes
          with tours and activities on and around the fjords of Norway
        </p>
      </CardContent>

      <CardFooter className="border-t pt-6">
        <Button className="w-full">Book classic tour now</Button>
      </CardFooter>
    </Card>
  )
}

export default CardExample
